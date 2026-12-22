// ../export/Codigo/worker/abstagram.js
var photoLimit = 54e4;
var retiredChallenges = /* @__PURE__ */ new Set([3, 5, 13, 14, 15, 16]);
var headers = { "Cache-Control": "no-store" };
var json = (data, status = 200) => Response.json(data, { status, headers });
function isJPEG(photo) {
  if (typeof photo !== "string" || photo.length > photoLimit || !/^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(photo)) return false;
  try {
    return atob(photo).endsWith("\xFF\xD9");
  } catch {
    return false;
  }
}
async function readJSON(request, limit) {
  if (Number(request.headers.get("Content-Length")) > limit) throw new RangeError();
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) return JSON.parse(body + decoder.decode());
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new RangeError();
    }
    body += decoder.decode(value, { stream: true });
  }
}
var cookie = "abstagram_session";
function sessionToken(request) {
  return request.headers.get("Cookie")?.match(/(?:^|;\s*)abstagram_session=([0-9a-f]{64})(?:;|$)/)?.[1];
}
async function tokenID(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function profileFor(request, db) {
  const token = sessionToken(request);
  if (!token) return null;
  return db.prepare("SELECT id, name, can_post, invited_by, relationship, bio, avatar IS NOT NULL AS has_avatar FROM abstagram_profiles WHERE id = ? AND archived_at IS NULL").bind(await tokenID(token)).first();
}
function newToken() {
  return crypto.randomUUID().replaceAll("-", "") + crypto.randomUUID().replaceAll("-", "");
}
function sessionCookie(token) {
  return `${cookie}=${token}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`;
}
function viewerData(profile) {
  return profile ? {
    id: profile.id,
    name: profile.name,
    canPost: !!profile.can_post,
    hasAvatar: !!profile.has_avatar,
    invitedBy: profile.invited_by,
    relationship: profile.relationship,
    bio: profile.bio,
    complete: !!profile.invited_by
  } : null;
}
function attendancePhoneKey(phone) {
  const digits = phone.replace(/[^0-9]/g, "").replace(/^00/, "");
  return digits.length === 11 && digits.startsWith("34") ? digits.slice(2) : digits;
}
async function getGuestAttendance(request, db) {
  const token = sessionToken(request);
  if (!token) return null;
  const payload = await db.prepare("SELECT payload FROM guest_attendance WHERE profile_id = ?").bind(await tokenID(token)).first("payload");
  return payload ? JSON.parse(payload) : null;
}
async function saveGuestProfile(request, db, guest) {
  const profile = await profileFor(request, db);
  const token = profile ? sessionToken(request) : newToken();
  const id = profile?.id ?? await tokenID(token);
  const phoneKey = attendancePhoneKey(guest.phone);
  await db.batch([
    db.prepare(`INSERT INTO abstagram_profiles (id, name, can_post) VALUES (?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET name = excluded.name, can_post = excluded.can_post`).bind(id, guest.name, Number(guest.attendance === "yes")),
    db.prepare("UPDATE abstagram_profiles SET can_post = 0 WHERE id IN (SELECT profile_id FROM guest_attendance WHERE phone_key = ? AND profile_id != ?)").bind(phoneKey, id),
    db.prepare("DELETE FROM guest_attendance WHERE phone_key = ? AND profile_id != ?").bind(phoneKey, id),
    db.prepare(`INSERT INTO guest_attendance (profile_id,phone_key,payload,updated_at) VALUES (?,?,?,?)
      ON CONFLICT(profile_id) DO UPDATE SET phone_key=excluded.phone_key,payload=excluded.payload,updated_at=excluded.updated_at`).bind(id, phoneKey, JSON.stringify(guest), Date.now())
  ]);
  return { session: sessionCookie(token), needsProfile: !profile?.invited_by };
}
function withChallenges({ challengeJSON, ...post }) {
  return { ...post, challengeIds: challengeJSON ? JSON.parse(challengeJSON) : post.challengeId ? [post.challengeId] : [] };
}
function jpegResponse(image) {
  return new Response(Uint8Array.from(atob(image), (character) => character.charCodeAt(0)), {
    headers: { ...headers, "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff" }
  });
}
async function abstagram(request, url, db) {
  if (!db) return json({ ok: false }, 503);
  const base2 = "/api/abstagram";
  try {
    if (request.method === "GET") {
      const match = url.pathname.match(/^\/api\/abstagram\/photo\/([1-9]\d{0,14})$/);
      if (match) {
        const image = await db.prepare("SELECT photo FROM abstagram_posts WHERE id = ?").bind(Number(match[1])).first("photo");
        return image ? jpegResponse(image) : json({ ok: false }, 404);
      }
    }
    const profile = await profileFor(request, db);
    const directory = url.pathname === base2 + "/people";
    const personPath = url.pathname.match(/^\/api\/abstagram\/people\/([0-9a-f]{64})$/);
    const photo = url.pathname.match(/^\/api\/abstagram\/people\/([0-9a-f]{64})\/photo$/);
    const thread = url.pathname.match(/^\/api\/abstagram\/messages\/([0-9a-f]{64})$/);
    if (url.pathname === base2 + "/profile" && request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin) return json({ ok: false }, 403);
      const input2 = await readJSON(request, photoLimit + 8192);
      const name = profile?.can_post ? profile.name : typeof input2?.name === "string" ? input2.name.trim() : "";
      const bio = typeof input2?.bio === "string" ? input2.bio.trim() : "";
      if (!name || name.length > 200 || !bio || bio.length > 500 || !["borja", "ainhoa"].includes(input2.invitedBy) || !["family", "friends", "work", "other"].includes(input2.relationship) || (input2.avatar ? !isJPEG(input2.avatar) : !profile?.has_avatar && !profile?.invited_by)) return json({ ok: false }, 400);
      const token = profile ? sessionToken(request) : newToken();
      const id = profile?.id ?? await tokenID(token);
      await db.prepare(`INSERT INTO abstagram_profiles (id,name,avatar,can_post,invited_by,relationship,bio)
        VALUES (?,?,?,0,?,?,?) ON CONFLICT(id) DO UPDATE SET
        name=CASE WHEN can_post THEN abstagram_profiles.name ELSE excluded.name END,
        avatar=COALESCE(excluded.avatar,abstagram_profiles.avatar),
        invited_by=excluded.invited_by, relationship=excluded.relationship, bio=excluded.bio`).bind(id, name, input2.avatar || null, input2.invitedBy, input2.relationship, bio).run();
      return Response.json({ ok: true }, { headers: { ...headers, "Set-Cookie": sessionCookie(token) } });
    }
    if (directory || personPath || photo || thread) {
      if (!profile?.invited_by) return json({ ok: false }, 403);
      if (directory && request.method === "GET") {
        const { results } = await db.prepare(`SELECT id,name,invited_by AS invitedBy,relationship,bio,
          avatar IS NOT NULL AS hasAvatar,
          (SELECT MAX(m.id) FROM abstagram_messages m WHERE
            (m.sender = ? AND m.recipient = p.id) OR (m.sender = p.id AND m.recipient = ?)) AS lastMessage
          FROM abstagram_profiles p WHERE invited_by IS NOT NULL AND archived_at IS NULL AND id != ?
          ORDER BY lastMessage DESC,name COLLATE NOCASE,id`).bind(profile.id, profile.id, profile.id).all();
        return json({ people: results });
      }
      if (personPath && request.method === "GET") {
        const id = personPath[1];
        const before = Number(url.searchParams.get("before") ?? Number.MAX_SAFE_INTEGER);
        if (!Number.isSafeInteger(before) || before < 1) return json({ ok: false }, 400);
        const person = await db.prepare(`SELECT id,name,invited_by AS invitedBy,relationship,bio,
          avatar IS NOT NULL AS hasAvatar FROM abstagram_profiles WHERE id=? AND invited_by IS NOT NULL AND archived_at IS NULL`).bind(id).first();
        if (!person) return json({ ok: false }, 404);
        const { results } = await db.prepare("SELECT id,caption,challenge_id AS challengeId,challenge_ids AS challengeJSON FROM abstagram_posts WHERE profile_id=? AND id<? ORDER BY id DESC LIMIT 25").bind(id, before).all();
        return json({ person, posts: results.slice(0, 24).map(withChallenges), more: results.length === 25 });
      }
      if (photo && request.method === "GET") {
        const image = await db.prepare("SELECT avatar FROM abstagram_profiles WHERE id=? AND invited_by IS NOT NULL AND archived_at IS NULL").bind(photo[1]).first("avatar");
        return image ? jpegResponse(image) : json({ ok: false }, 404);
      }
      if (!thread || thread[1] === profile.id) return json({ ok: false }, 404);
      const other = await db.prepare("SELECT id FROM abstagram_profiles WHERE id=? AND invited_by IS NOT NULL AND archived_at IS NULL").bind(thread[1]).first();
      if (!other) return json({ ok: false }, 404);
      if (request.method === "GET") {
        const before = Number(url.searchParams.get("before") ?? Number.MAX_SAFE_INTEGER);
        if (!Number.isSafeInteger(before) || before < 1) return json({ ok: false }, 400);
        const { results } = await db.prepare(`SELECT id, sender = ? AS mine, body, created_at AS createdAt
          FROM abstagram_messages WHERE id < ? AND ((sender=? AND recipient=?) OR (sender=? AND recipient=?))
          ORDER BY id DESC LIMIT 51`).bind(profile.id, before, profile.id, other.id, other.id, profile.id).all();
        return json({ messages: results.slice(0, 50).reverse(), more: results.length === 51 });
      }
      if (request.method !== "POST") return json({ ok: false }, 405);
      if (request.headers.get("Origin") !== url.origin) return json({ ok: false }, 403);
      const input2 = await readJSON(request, 4096);
      const body = typeof input2?.body === "string" ? input2.body.trim() : "";
      if (!body || body.length > 500) return json({ ok: false }, 400);
      const createdAt = Date.now();
      const row = await db.prepare("INSERT INTO abstagram_messages(sender,recipient,body,created_at) VALUES (?,?,?,?) RETURNING id").bind(profile.id, other.id, body, createdAt).first();
      return json({ message: { id: row.id, mine: true, body, createdAt } }, 201);
    }
    const interaction = url.pathname.match(/^\/api\/abstagram\/([1-9]\d{0,14})\/(likes|comments)$/);
    if (request.method === "GET") {
      if (url.pathname === base2 + "/profile-photo") {
        if (!profile?.has_avatar) return json({ ok: false }, 404);
        const image = await db.prepare("SELECT avatar FROM abstagram_profiles WHERE id = ?").bind(profile.id).first("avatar");
        return jpegResponse(image);
      }
      if (interaction?.[2] === "comments") {
        if (!profile?.invited_by) return json({ ok: false }, 403);
        const after = Number(url.searchParams.get("after") ?? 0);
        if (!Number.isSafeInteger(after) || after < 0) return json({ ok: false }, 400);
        const { results: results2 } = await db.prepare(`SELECT c.id, p.name, c.body FROM abstagram_comments c
          JOIN abstagram_profiles p ON p.id = c.profile_id
          WHERE c.post_id = ? AND c.id > ? ORDER BY c.id LIMIT 51`).bind(Number(interaction[1]), after).all();
        return json({ comments: results2.slice(0, 50), more: results2.length === 51 });
      }
      if (url.pathname !== base2) return json({ ok: false }, 404);
      if (!profile?.invited_by) return json({ posts: [], more: false, viewer: viewerData(profile) });
      const before = Number(url.searchParams.get("before") ?? Number.MAX_SAFE_INTEGER);
      if (!Number.isSafeInteger(before) || before < 1) return json({ ok: false }, 400);
      const { results } = await db.prepare(`SELECT p.id, p.author, p.caption, p.challenge_id AS challengeId,p.challenge_ids AS challengeJSON, (SELECT a.id FROM abstagram_profiles a WHERE a.id=p.profile_id AND a.archived_at IS NULL) AS authorId, COALESCE(p.profile_id = ?, 0) AS canDelete,
        (SELECT COUNT(*) FROM abstagram_likes l WHERE l.post_id = p.id) AS likes,
        EXISTS(SELECT 1 FROM abstagram_likes l WHERE l.post_id = p.id AND l.profile_id = ?) AS liked
        FROM abstagram_posts p WHERE p.id < ? ORDER BY p.id DESC LIMIT 13`).bind(profile?.id ?? "", profile?.id ?? "", before).all();
      const viewer = viewerData(profile);
      return json({ posts: results.slice(0, 12).map(withChallenges), more: results.length === 13, viewer });
    }
    if (request.method === "DELETE") {
      const match = url.pathname.match(/^\/api\/abstagram\/([1-9]\d{0,14})$/);
      if (!match) return json({ ok: false }, 404);
      if (request.headers.get("Origin") !== url.origin) return json({ ok: false }, 403);
      if (!profile) return json({ ok: false }, 401);
      const deleted = await db.prepare("DELETE FROM abstagram_posts WHERE id = ? AND profile_id = ? RETURNING id").bind(Number(match[1]), profile.id).first();
      return deleted ? json({ ok: true }) : json({ ok: false }, 404);
    }
    if (request.method !== "POST") return json({ ok: false }, 405);
    if (request.headers.get("Origin") !== url.origin) return json({ ok: false }, 403);
    if (!profile) return json({ ok: false }, 401);
    if (!profile.invited_by) return json({ ok: false }, 403);
    if (interaction) {
      const id = Number(interaction[1]);
      if (!await db.prepare("SELECT id FROM abstagram_posts WHERE id = ?").bind(id).first()) return json({ ok: false }, 404);
      const input2 = await readJSON(request, 4096);
      if (interaction[2] === "likes") {
        if (typeof input2?.liked !== "boolean") return json({ ok: false }, 400);
        const statement = input2.liked ? "INSERT OR IGNORE INTO abstagram_likes (post_id, profile_id) VALUES (?, ?)" : "DELETE FROM abstagram_likes WHERE post_id = ? AND profile_id = ?";
        await db.prepare(statement).bind(id, profile.id).run();
        const likes = await db.prepare("SELECT COUNT(*) AS total FROM abstagram_likes WHERE post_id = ?").bind(id).first("total");
        return json({ likes, liked: input2.liked });
      }
      const body = typeof input2?.body === "string" ? input2.body.trim() : "";
      if (!body || body.length > 500) return json({ ok: false }, 400);
      const comment = await db.prepare("INSERT INTO abstagram_comments (post_id, profile_id, body) VALUES (?, ?, ?) RETURNING id").bind(id, profile.id, body).first();
      return json({ comment: { id: comment.id, name: profile.name, body } }, 201);
    }
    if (url.pathname !== base2) return json({ ok: false }, 404);
    if (!profile.can_post) return json({ ok: false }, 403);
    const input = await readJSON(request, photoLimit + 4096);
    const caption = typeof input?.caption === "string" ? input.caption.trim() : "";
    const selection = input?.challengeIds ?? (input?.challengeId == null ? [] : [input.challengeId]);
    if (!Array.isArray(selection) || selection.length > 20 || selection.some((id) => !Number.isInteger(id) || id < 1 || id > 20 || retiredChallenges.has(id))) return json({ ok: false }, 400);
    const challengeIds = [...new Set(selection)];
    const challengeId = challengeIds[0] ?? null;
    if (!caption || caption.length > 500 || !isJPEG(input.photo)) return json({ ok: false }, 400);
    const post = await db.prepare(`INSERT INTO abstagram_posts (id, author, caption, photo, profile_id, challenge_id,challenge_ids)
      SELECT MAX(COALESCE(MAX(id), 0) + 1, ?), ?, ?, ?, ?, ?, ? FROM abstagram_posts RETURNING id`).bind(Date.now() * 100, profile.name, caption, input.photo, profile.id, challengeId, JSON.stringify(challengeIds)).first();
    return json({ post: { id: post.id, author: profile.name, authorId: profile.id, caption, challengeId, challengeIds, likes: 0, liked: false, canDelete: true } }, 201);
  } catch (error) {
    return json({ ok: false }, error instanceof RangeError ? 413 : error instanceof SyntaxError ? 400 : 500);
  }
}

// ../export/Codigo/worker/quiz.js
var bank = [];
var base = "/api/quiz/";
var reply = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
function chooseQuestions() {
  const available = Array.from({ length: bank.length }, (_, index) => index);
  for (let i = 0; i < 10; i++) {
    const j = i + Math.floor(Math.random() * (available.length - i));
    [available[i], available[j]] = [available[j], available[i]];
  }
  return available.slice(0, 10).map((index) => bank[index]);
}
function publicQuestions(questions) {
  return questions.map(({ es, eu }) => ({ es, eu }));
}
async function quiz(request, url, db) {
  const route = url.pathname.slice(base.length);
  if (route === "status" && request.method === "GET") return reply({ enabled: bank.length === 150 });
  if (bank.length !== 150) return reply({ ok: false }, 503);
  try {
    const attendance = await getGuestAttendance(request, db);
    if (attendance?.attendance !== "yes") return reply({ ok: false }, 403);
    const guest = attendancePhoneKey(attendance.phone);
    if (route === "ranking" && request.method === "GET") {
      const { results } = await db.prepare(`WITH ranked AS (
        SELECT name, score, finished_at-started_at AS duration, finished_at,
          ROW_NUMBER() OVER (PARTITION BY guest_key ORDER BY score DESC,finished_at-started_at ASC,finished_at ASC) AS best
        FROM quiz_attempts WHERE finished_at IS NOT NULL)
        SELECT name,score,duration FROM ranked WHERE best=1 ORDER BY score DESC,duration ASC,finished_at ASC LIMIT 50`).all();
      return reply({ ranking: results });
    }
    if (request.method !== "POST" || request.headers.get("Origin") !== url.origin) return reply({ ok: false }, 403);
    if (route === "start") {
      const active = await db.prepare("SELECT id,questions FROM quiz_attempts WHERE guest_key=? AND finished_at IS NULL ORDER BY started_at DESC LIMIT 1").bind(guest).first();
      if (active) return reply({ id: active.id, questions: publicQuestions(JSON.parse(active.questions)) });
      const questions = chooseQuestions();
      const id = crypto.randomUUID();
      const result = await db.prepare(`INSERT INTO quiz_attempts(id,guest_key,name,questions,started_at)
        SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM quiz_attempts WHERE guest_key=?)<3
        AND NOT EXISTS (SELECT 1 FROM quiz_attempts WHERE guest_key=? AND finished_at IS NULL) RETURNING id`).bind(id, guest, attendance.name, JSON.stringify(questions), Date.now(), guest, guest).first();
      return result ? reply({ id, questions: publicQuestions(questions) }) : reply({ ok: false }, 409);
    }
    if (route === "finish") {
      const input = await readJSON(request, 2048);
      if (typeof input?.id !== "string" || input.id.length !== 36 || !Array.isArray(input.answers) || input.answers.length !== 10 || input.answers.some((answer) => !Number.isInteger(answer) || answer < 0)) return reply({ ok: false }, 400);
      const attempt = await db.prepare("SELECT questions,started_at,finished_at,score FROM quiz_attempts WHERE id=? AND guest_key=?").bind(input.id, guest).first();
      if (!attempt) return reply({ ok: false }, 404);
      if (attempt.finished_at !== null) return reply({ score: attempt.score, duration: attempt.finished_at - attempt.started_at });
      const questions = JSON.parse(attempt.questions);
      if (input.answers.some((answer, index) => answer >= questions[index].es.options.length)) return reply({ ok: false }, 400);
      const score = questions.reduce((total, question, index) => total + Number(question.correct === input.answers[index]), 0);
      const finished = await db.prepare("UPDATE quiz_attempts SET finished_at=?,score=? WHERE id=? AND guest_key=? AND finished_at IS NULL RETURNING finished_at,score").bind(Math.max(Date.now(), attempt.started_at), score, input.id, guest).first();
      if (!finished) return reply({ ok: false }, 409);
      return reply({ score: finished.score, duration: finished.finished_at - attempt.started_at });
    }
    return reply({ ok: false }, 404);
  } catch {
    return reply({ ok: false }, 500);
  }
}

// ../export/Codigo/worker/admin.js
var headers2 = { "Cache-Control": "no-store" };
var reply2 = (data, status = 200) => Response.json(data, { status, headers: headers2 });
async function checkAdmin(request, env) {
  const match = request.headers.get("Authorization")?.match(/^Bearer ([!-~]{1,128})$/);
  if (!env.ADMIN_KEY || !match) return 401;
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const windowSize = 15 * 60 * 1e3;
  const expires = (Math.floor(Date.now() / windowSize) + 1) * windowSize;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(expires + ":" + ip)));
  const bucket = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const db = env.DB;
  const failures = await db.prepare("SELECT failures FROM admin_attempts WHERE bucket=? AND expires=?").bind(bucket, expires).first("failures");
  if (failures >= 5) return 429;
  const key = env.ADMIN_KEY;
  const candidate = match[1];
  let difference = key.length ^ candidate.length;
  for (let i = 0; i < key.length; i++) difference |= key.charCodeAt(i) ^ (candidate.charCodeAt(i) || 0);
  if (!difference) return 200;
  await db.batch([
    db.prepare("DELETE FROM admin_attempts WHERE expires<=?").bind(Date.now()),
    db.prepare(`INSERT INTO admin_attempts(bucket,expires,failures) VALUES (?,?,1)
      ON CONFLICT(bucket) DO UPDATE SET failures=failures+1`).bind(bucket, expires)
  ]);
  return 401;
}
async function resetInvitations(request, env) {
  if (!env.RSVP_SECRET || !env.RSVP_URL) return reply2({ ok: false, stage: "sheet" }, 503);
  const input = await readJSON(request, 1024);
  if (input?.confirmation !== "BORRAR TODO") return reply2({ ok: false }, 400);
  const db = env.DB;
  const started = Date.now();
  const lock = started + 18e4;
  const acquired = await db.prepare("UPDATE wedding_reset SET locked_until=? WHERE id=1 AND locked_until<? RETURNING id").bind(lock, started).first();
  if (!acquired) return reply2({ ok: false, stage: "busy" }, 409);
  let stage = "sheet";
  try {
    const response = await fetch(env.RSVP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.RSVP_SECRET, action: "admin-reset", resetAt: started }),
      signal: AbortSignal.timeout(45e3)
    });
    const data = response.ok ? await response.json() : null;
    if (!data?.ok || data.reset !== true) return reply2({ ok: false, stage }, 502);
    stage = "app";
    const tables = [
      "abstagram_messages",
      "abstagram_comments",
      "abstagram_likes",
      "abstagram_posts",
      "quiz_attempts",
      "guest_attendance",
      "abstagram_profiles"
    ];
    await db.batch([
      ...tables.map((table) => db.prepare("DELETE FROM " + table)),
      db.prepare("UPDATE wedding_reset SET last_reset=? WHERE id=1").bind(started)
    ]);
    return reply2({ ok: true });
  } catch {
    return reply2({ ok: false, stage }, 502);
  } finally {
    await db.prepare("UPDATE wedding_reset SET locked_until=0 WHERE id=1 AND locked_until=?").bind(lock).run();
  }
}
async function administer(request, url, env) {
  let access;
  try {
    access = await checkAdmin(request, env);
  } catch {
    return reply2({ ok: false }, 503);
  }
  if (access === 429) return Response.json({ ok: false }, { status: 429, headers: { ...headers2, "Retry-After": "900" } });
  if (access !== 200) return reply2({ ok: false }, access);
  if (request.method !== "GET" && request.headers.get("Origin") !== url.origin) return reply2({ ok: false }, 403);
  const db = env.DB;
  const path = url.pathname.slice("/api/admin/".length);
  try {
    if (path === "reset" && request.method === "POST") return await resetInvitations(request, env);
    if (path === "reset" && request.method === "GET") {
      const row = await db.prepare("SELECT last_reset AS lastReset, locked_until AS lockedUntil FROM wedding_reset WHERE id=1").first();
      return reply2({ lastReset: row.lastReset, busy: row.lockedUntil > Date.now() });
    }
    if (path === "posts" && request.method === "GET") {
      const before = Number(url.searchParams.get("before") ?? Number.MAX_SAFE_INTEGER);
      if (!Number.isSafeInteger(before) || before < 1) return reply2({ ok: false }, 400);
      const { results } = await db.prepare("SELECT id, author, caption FROM abstagram_posts WHERE id < ? ORDER BY id DESC LIMIT 25").bind(before).all();
      return reply2({ items: results.slice(0, 24), more: results.length === 25 });
    }
    const post = path.match(/^posts\/([1-9]\d{0,14})$/);
    if (post && request.method === "DELETE") {
      const row = await db.prepare("DELETE FROM abstagram_posts WHERE id = ? RETURNING id").bind(Number(post[1])).first();
      return reply2({ ok: !!row }, row ? 200 : 404);
    }
    if (path === "overview" && request.method === "GET") {
      const row = await db.prepare(`SELECT
        (SELECT COUNT(*) FROM abstagram_profiles WHERE archived_at IS NULL AND invited_by IS NOT NULL) AS completed,
        (SELECT COUNT(*) FROM abstagram_profiles WHERE archived_at IS NULL AND invited_by IS NULL) AS pending,
        (SELECT COUNT(*) FROM abstagram_profiles WHERE archived_at IS NOT NULL) AS archived`).first();
      return reply2(row);
    }
    if (path === "profiles" && request.method === "GET") {
      const { results } = await db.prepare(`SELECT p.id,p.name,p.avatar IS NOT NULL AS hasAvatar,
        p.invited_by AS invitedBy,p.relationship,p.bio,p.archived_at AS archivedAt,p.can_post AS canPost,
        json_extract(g.payload,'$.attendance') AS attendance,
        (SELECT COUNT(*) FROM abstagram_posts WHERE profile_id=p.id) AS posts
        FROM abstagram_profiles p LEFT JOIN guest_attendance g ON g.profile_id=p.id
        ORDER BY p.archived_at IS NOT NULL,p.name COLLATE NOCASE,p.id`).all();
      return reply2({ items: results });
    }
    const profile = path.match(/^profiles\/([0-9a-f]{64})$/);
    if (profile && ["POST", "DELETE"].includes(request.method)) {
      const id = profile[1];
      if (request.method === "DELETE") {
        const row2 = await db.prepare("UPDATE abstagram_profiles SET archived_at=? WHERE id=? AND archived_at IS NULL RETURNING id").bind(Date.now(), id).first();
        return reply2({ ok: !!row2 }, row2 ? 200 : 404);
      }
      const input = await readJSON(request, 8192);
      if (input?.restore === true) {
        const row2 = await db.prepare("UPDATE abstagram_profiles SET archived_at=NULL WHERE id=? AND archived_at IS NOT NULL RETURNING id").bind(id).first();
        return reply2({ ok: !!row2 }, row2 ? 200 : 404);
      }
      const name = typeof input?.name === "string" ? input.name.trim() : "";
      const bio = typeof input?.bio === "string" ? input.bio.trim() : "";
      const invitedBy = input?.invitedBy || null;
      const relationship = input?.relationship || null;
      if (!name || name.length > 200 || bio.length > 500 || invitedBy && !["borja", "ainhoa"].includes(invitedBy) || relationship && !["family", "friends", "work", "other"].includes(relationship) || (invitedBy || relationship || bio) && !(invitedBy && relationship && bio)) return reply2({ ok: false }, 400);
      const row = await db.prepare(`UPDATE abstagram_profiles SET name=?,invited_by=?,relationship=?,bio=?
        WHERE id=? AND archived_at IS NULL RETURNING id`).bind(name, invitedBy, relationship, bio || null, id).first();
      return reply2({ ok: !!row }, row ? 200 : 404);
    }
    const avatar = path.match(/^profiles\/([0-9a-f]{64})\/photo$/);
    if (avatar) {
      const id = avatar[1];
      if (request.method === "GET") {
        const image = await db.prepare("SELECT avatar FROM abstagram_profiles WHERE id = ?").bind(id).first("avatar");
        if (!image) return reply2({ ok: false }, 404);
        return new Response(Uint8Array.from(atob(image), (ch) => ch.charCodeAt(0)), { headers: { ...headers2, "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff" } });
      }
      if (request.method === "POST" || request.method === "DELETE") {
        const photo = request.method === "POST" ? (await readJSON(request, photoLimit + 128))?.photo : null;
        if (request.method === "POST" && !isJPEG(photo)) return reply2({ ok: false }, 400);
        const row = await db.prepare("UPDATE abstagram_profiles SET avatar = ? WHERE id = ? RETURNING id").bind(photo, id).first();
        return reply2({ ok: !!row }, row ? 200 : 404);
      }
    }
    if (path === "confirmations" && ["GET", "DELETE"].includes(request.method)) {
      const deleting = request.method === "DELETE";
      const revision = deleting ? (await readJSON(request, 1024))?.revision : void 0;
      if (deleting && !/^[\w=-]{40,100}$/.test(revision ?? "")) return reply2({ ok: false }, 400);
      if (env.RSVP_SECRET && env.RSVP_URL) {
        try {
          const result = await fetch(env.RSVP_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ secret: env.RSVP_SECRET, action: deleting ? "admin-delete" : "admin-list", revision })
          });
          const data = result.ok ? await result.json() : null;
          if (!deleting && data?.ok && Array.isArray(data.items)) {
            const { results: results2 } = await db.prepare("SELECT phone_key,payload FROM guest_attendance").all();
            const cached = new Map(results2.map((row) => [row.phone_key, JSON.parse(row.payload)]));
            return reply2({ items: data.items.map((item) => {
              const extra = cached.get(attendancePhoneKey(item.phone || ""));
              return { ...item, origin: item.origin ?? extra?.origin, dietaryNotes: item.dietaryNotes ?? extra?.dietaryNotes, notes: item.notes ?? extra?.notes };
            }) });
          }
          if (deleting && data?.ok) {
            if (typeof data.phone === "string") {
              const key = attendancePhoneKey(data.phone);
              await db.batch([
                db.prepare("UPDATE abstagram_profiles SET can_post=0 WHERE id IN (SELECT profile_id FROM guest_attendance WHERE phone_key=?)").bind(key),
                db.prepare("DELETE FROM guest_attendance WHERE phone_key=?").bind(key)
              ]);
            }
            return reply2({ ok: true });
          }
          if (deleting && data?.stale) return reply2({ ok: false }, 409);
        } catch {
        }
      }
      if (deleting) return reply2({ ok: false }, 503);
      const { results } = await db.prepare("SELECT payload,updated_at FROM guest_attendance ORDER BY updated_at DESC").all();
      const attendanceNames = { yes: "S\xED", no: "No", unsure: "A\xFAn no lo s\xE9" };
      return reply2({ partial: true, items: results.map(({ payload, updated_at }) => {
        const { name, phone, attendance, bus, stay, diet, origin, dietaryNotes, notes } = JSON.parse(payload);
        return {
          name,
          phone,
          origin,
          dietaryNotes,
          notes,
          attendance: attendanceNames[attendance],
          bus: attendanceNames[bus],
          stay: attendanceNames[stay],
          diet: attendanceNames[diet],
          date: new Date(updated_at).toLocaleDateString("es-ES", { timeZone: "Europe/Madrid" })
        };
      }) });
    }
    return reply2({ ok: false }, 404);
  } catch (error) {
    return reply2({ ok: false }, error instanceof RangeError ? 413 : error instanceof SyntaxError ? 400 : 500);
  }
}

// ../export/Codigo/worker/index.js
var editDeadline = Date.parse("2027-05-21T00:00:00+02:00");
var maxBody = 12e3;
var fields = { name: 200, phone: 40, origin: 200, attendance: 10, bus: 10, stay: 10, diet: 10, dietaryNotes: 1500, notes: 1500 };
function reply3(ok, status = 200, extra = {}) {
  return Response.json({ ok }, { status, headers: { ...extra, "Cache-Control": "no-store" } });
}
function busDetails(attendance, env) {
  if (attendance?.attendance !== "yes" || attendance.bus !== "yes" || !env.BUS_ROUTES) return null;
  try {
    const routes = JSON.parse(env.BUS_ROUTES);
    const origin = attendance.origin.trim().toLocaleLowerCase("es");
    return Object.hasOwn(routes, origin) ? routes[origin] : null;
  } catch {
    return null;
  }
}
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const guestWrite = request.method !== "GET" && request.method !== "HEAD" && (url.pathname === "/api/confirmacion" || url.pathname.startsWith("/api/quiz/") || url.pathname === "/api/abstagram" || url.pathname.startsWith("/api/abstagram/"));
    const requestStarted = Date.now();
    if (guestWrite) {
      try {
        const state = await env.DB.prepare("SELECT locked_until FROM wedding_reset WHERE id=1").first();
        if (state.locked_until > requestStarted) return reply3(false, 503);
      } catch {
        return reply3(false, 503);
      }
    }
    if (url.pathname.startsWith("/api/quiz/")) return quiz(request, url, env.DB);
    if (url.pathname.startsWith("/api/admin/")) return administer(request, url, env);
    if (url.pathname === "/api/abstagram" || url.pathname.startsWith("/api/abstagram/")) return abstagram(request, url, env.DB);
    if (url.pathname !== "/api/confirmacion") return env.ASSETS.fetch(request);
    if (request.method === "GET") {
      try {
        const attendance = await getGuestAttendance(request, env.DB);
        return Response.json({ attendance, editable: Date.now() < editDeadline, bus: busDetails(attendance, env) }, { headers: { "Cache-Control": "no-store" } });
      } catch {
        return reply3(false, 503);
      }
    }
    if (request.method !== "POST") return reply3(false, 405);
    if (request.headers.get("Origin") !== url.origin) return reply3(false, 403);
    if (!env.RSVP_SECRET || !env.RSVP_URL) return reply3(false, 503);
    let data;
    let overwrite;
    try {
      const input = await readJSON(request, maxBody);
      if (!input || typeof input !== "object") return reply3(false, 400);
      overwrite = typeof input.overwrite === "string" ? input.overwrite.slice(0, 100) : "";
      data = Object.fromEntries(Object.entries(fields).map(([key, max]) => [key, typeof input[key] === "string" ? input[key].trim().slice(0, max) : ""]));
      if (data.diet !== "yes") data.dietaryNotes = "";
      if (!data.name || !attendancePhoneKey(data.phone) || !data.origin || !["yes", "no", "unsure"].includes(data.attendance) || [data.bus, data.stay, data.diet].some((value) => !["yes", "no"].includes(value)) || data.diet === "yes" && !data.dietaryNotes) return reply3(false, 400);
    } catch (error) {
      return reply3(false, error instanceof RangeError ? 413 : 400);
    }
    try {
      const existing = await getGuestAttendance(request, env.DB);
      if (existing && Date.now() >= editDeadline) return reply3(false, 410);
      const samePhone = existing && attendancePhoneKey(existing.phone) === attendancePhoneKey(data.phone);
      const previousPhone = existing?.phone;
      for (let attempt = 0; attempt < 2; attempt++) {
        const result = await fetch(env.RSVP_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, previousPhone, overwrite, requestStarted, secret: env.RSVP_SECRET })
        });
        if (!result.ok) break;
        const outcome = await result.json();
        if (outcome.ok === true) {
          const state = await env.DB.prepare("SELECT locked_until,last_reset FROM wedding_reset WHERE id=1").first();
          if (state.locked_until > Date.now() || state.last_reset >= requestStarted) return reply3(false, 503);
          const { session, needsProfile } = await saveGuestProfile(request, env.DB, data);
          return Response.json({ ok: true, attendance: data, needsProfile, bus: busDetails(data, env) }, { headers: { "Set-Cookie": session, "Cache-Control": "no-store" } });
        }
        if (outcome.phoneConflict) {
          return Response.json({ phoneConflict: true }, { status: 409, headers: { "Cache-Control": "no-store" } });
        }
        if (!outcome.duplicate || typeof outcome.revision !== "string") break;
        if (Date.now() >= editDeadline) return reply3(false, 410);
        if ((samePhone || previousPhone && outcome.matchesPrevious) && !overwrite) {
          overwrite = outcome.revision;
          continue;
        }
        return Response.json({ revision: outcome.revision }, { status: 409, headers: { "Cache-Control": "no-store" } });
      }
    } catch {
    }
    return reply3(false, 502);
  }
};
export {
  index_default as default
};
