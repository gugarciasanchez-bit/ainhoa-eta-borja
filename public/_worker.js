// Pages no responde a las peticiones por trozos (Range), y Safari las necesita para reproducir y saltar en un vídeo.
async function videoRange(request, env) {
  const headers = new Headers(request.headers);
  const range = /^bytes=(\d*)-(\d*)$/.exec(headers.get("Range"));
  for (const name of ["Range", "If-Range", "If-None-Match", "If-Modified-Since"]) headers.delete(name);
  const asset = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
  if (asset.status !== 200 || request.method !== "GET" || !range || !range[1] && !range[2]) return asset;
  const file = await asset.arrayBuffer();
  const size = file.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  const result = new Headers(asset.headers);
  result.set("Accept-Ranges", "bytes");
  if (start > end) {
    result.set("Content-Range", `bytes */${size}`);
    result.delete("Content-Length");
    return new Response(null, { status: 416, headers: result });
  }
  result.set("Content-Range", `bytes ${start}-${end}/${size}`);
  result.set("Content-Length", String(end - start + 1));
  return new Response(file.slice(start, end + 1), { status: 206, headers: result });
}
// Sesiones de invitados (cookie y tabla heredadas de ABstagram; se mantienen para no perder confirmaciones)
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
  return questions.map(({ es }) => ({ es }));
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

// Notificaciones push (Web Push, RFC 8291 + VAPID RFC 8292)
var pushTopics = ["general", "quiz", "galeria", "autobus"];
var pushHosts = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^([a-z0-9-]+\.)*push\.apple\.com$/, /^([a-z0-9-]+\.)*notify\.windows\.com$/];
var pushBatch = 30;
var pushReply = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
var pushTableReady = false;
var b64u = {
  encode(bytes) {
    let text = "";
    for (const byte of new Uint8Array(bytes)) text += String.fromCharCode(byte);
    return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  },
  decode(value) {
    const text = atob(value.replaceAll("-", "+").replaceAll("_", "/") + "===".slice((value.length + 3) % 4));
    return Uint8Array.from(text, (ch) => ch.charCodeAt(0));
  }
};
var concatBytes = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
};
var utf8 = (text) => new TextEncoder().encode(text);
async function hmac(key, data) {
  const imported = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", imported, data));
}
async function ensurePushTable(db) {
  if (pushTableReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS push_subscriptions (
    endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL,
    topics TEXT NOT NULL DEFAULT '[]', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`).run();
  pushTableReady = true;
}
function vapidKeys(env) {
  try {
    const jwk = JSON.parse(env.VAPID_PRIVATE_JWK || "");
    if (jwk.kty !== "EC" || jwk.crv !== "P-256" || !jwk.d || !jwk.x || !jwk.y) return null;
    return { jwk, publicKey: b64u.encode(concatBytes(Uint8Array.of(4), b64u.decode(jwk.x), b64u.decode(jwk.y))) };
  } catch {
    return null;
  }
}
async function vapidAuthorization(endpoint, keys) {
  const header = b64u.encode(utf8(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u.encode(utf8(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: "https://www.ainhoaetaborja.es" })));
  const key = await crypto.subtle.importKey("jwk", { ...keys.jwk, key_ops: ["sign"], ext: true }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, utf8(header + "." + claims));
  return `vapid t=${header}.${claims}.${b64u.encode(signature)}, k=${keys.publicKey}`;
}
async function encryptPush(subscription, payload) {
  const clientPublic = b64u.decode(subscription.p256dh);
  const authSecret = b64u.decode(subscription.auth);
  const local = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const localPublic = new Uint8Array(await crypto.subtle.exportKey("raw", local.publicKey));
  const remote = await crypto.subtle.importKey("raw", clientPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: remote }, local.privateKey, 256));
  const prkKey = await hmac(authSecret, shared);
  const ikm = await hmac(prkKey, concatBytes(utf8("WebPush: info\0"), clientPublic, localPublic, Uint8Array.of(1)));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, concatBytes(utf8("Content-Encoding: aes128gcm\0"), Uint8Array.of(1)))).slice(0, 16);
  const nonce = (await hmac(prk, concatBytes(utf8("Content-Encoding: nonce\0"), Uint8Array.of(1)))).slice(0, 12);
  const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, concatBytes(utf8(payload), Uint8Array.of(2))));
  const recordSize = new Uint8Array(4);
  new DataView(recordSize.buffer).setUint32(0, 4096);
  return concatBytes(salt, recordSize, Uint8Array.of(localPublic.length), localPublic, cipher);
}
async function sendPush(subscription, payload, keys) {
  const response = await fetch(subscription.endpoint, {
    method: "POST",
    headers: {
      Authorization: await vapidAuthorization(subscription.endpoint, keys),
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: "604800",
      Urgency: "normal"
    },
    body: await encryptPush(subscription, payload)
  });
  return response.status;
}
function validSubscription(input) {
  const endpoint = input?.endpoint;
  const p256dh = input?.keys?.p256dh;
  const auth = input?.keys?.auth;
  if (typeof endpoint !== "string" || endpoint.length > 1024 || typeof p256dh !== "string" || typeof auth !== "string") return null;
  if (!/^[A-Za-z0-9_-]{86,88}$/.test(p256dh) || !/^[A-Za-z0-9_-]{21,24}$/.test(auth)) return null;
  let url;
  try { url = new URL(endpoint); } catch { return null; }
  if (url.protocol !== "https:" || !pushHosts.some((host) => host.test(url.hostname))) return null;
  return { endpoint: url.href, p256dh, auth };
}
async function notifications(request, url, env) {
  const db = env.DB;
  const route = url.pathname.slice("/api/notificaciones".length);
  try {
    if (route === "/clave" && request.method === "GET") {
      const keys = vapidKeys(env);
      return keys ? pushReply({ publicKey: keys.publicKey }) : pushReply({ ok: false }, 503);
    }
    if (route !== "" && route !== "/") return pushReply({ ok: false }, 404);
    if (!["POST", "DELETE"].includes(request.method)) return pushReply({ ok: false }, 405);
    if (request.headers.get("Origin") !== url.origin) return pushReply({ ok: false }, 403);
    const input = await readJSON(request, 4096);
    const subscription = validSubscription(input?.subscription);
    if (!subscription) return pushReply({ ok: false }, 400);
    await ensurePushTable(db);
    const existing = await db.prepare("SELECT topics FROM push_subscriptions WHERE endpoint=?").bind(subscription.endpoint).first("topics");
    const topics = new Set(existing ? JSON.parse(existing) : []);
    const topic = pushTopics.includes(input?.topic) ? input.topic : null;
    if (request.method === "DELETE") {
      if (topic) topics.delete(topic); else topics.clear();
      if (!topics.size) await db.prepare("DELETE FROM push_subscriptions WHERE endpoint=?").bind(subscription.endpoint).run();
      else await db.prepare("UPDATE push_subscriptions SET topics=?,updated_at=? WHERE endpoint=?").bind(JSON.stringify([...topics]), Date.now(), subscription.endpoint).run();
      return pushReply({ ok: true, topics: [...topics] });
    }
    const requested = Array.isArray(input?.topics) ? input.topics.filter((t) => pushTopics.includes(t)) : topic ? [topic] : [];
    if (!requested.length) return pushReply({ ok: false }, 400);
    const now = Date.now();
    // Une los temas en la propia consulta para que dos peticiones a la vez no se pisen.
    const row = await db.prepare(`INSERT INTO push_subscriptions (endpoint,p256dh,auth,topics,created_at,updated_at) VALUES (?,?,?,?,?,?)
      ON CONFLICT(endpoint) DO UPDATE SET p256dh=excluded.p256dh,auth=excluded.auth,updated_at=excluded.updated_at,
        topics=(SELECT json_group_array(value) FROM (SELECT value FROM json_each(push_subscriptions.topics) UNION SELECT value FROM json_each(excluded.topics)))
      RETURNING topics`)
      .bind(subscription.endpoint, subscription.p256dh, subscription.auth, JSON.stringify([...new Set(requested)]), now, now).first("topics");
    return pushReply({ ok: true, topics: JSON.parse(row) });
  } catch (error) {
    return pushReply({ ok: false }, error instanceof RangeError ? 413 : error instanceof SyntaxError ? 400 : 500);
  }
}
async function pushSummary(db) {
  await ensurePushTable(db);
  const row = await db.prepare(`SELECT COUNT(*) AS total,
    SUM(EXISTS (SELECT 1 FROM json_each(topics) WHERE value='quiz')) AS quiz,
    SUM(EXISTS (SELECT 1 FROM json_each(topics) WHERE value='galeria')) AS galeria,
    SUM(EXISTS (SELECT 1 FROM json_each(topics) WHERE value='autobus')) AS autobus
    FROM push_subscriptions`).first();
  return { notifications: { total: row.total || 0, quiz: row.quiz || 0, galeria: row.galeria || 0, autobus: row.autobus || 0 } };
}
async function sendPushBatch(db, keys, aviso, after, only = null) {
  const { results } = only ? await db.prepare("SELECT endpoint,p256dh,auth FROM push_subscriptions WHERE endpoint=?").bind(only).all() : await db.prepare(`SELECT endpoint,p256dh,auth FROM push_subscriptions
    WHERE endpoint > ? AND (? IS NULL OR EXISTS (SELECT 1 FROM json_each(topics) WHERE value=?))
    ORDER BY endpoint LIMIT ?`).bind(after || "", aviso.topic, aviso.topic, pushBatch).all();
  const payload = JSON.stringify({ title: aviso.title, body: aviso.body, url: aviso.url });
  let sent = 0, failed = 0;
  const gone = [];
  await Promise.all(results.map(async (subscription) => {
    try {
      const status = await sendPush(subscription, payload, keys);
      if (status >= 200 && status < 300) sent++;
      else { failed++; if (status === 404 || status === 410) gone.push(subscription.endpoint); }
    } catch {
      failed++;
    }
  }));
  if (gone.length) await db.batch(gone.map((endpoint) => db.prepare("DELETE FROM push_subscriptions WHERE endpoint=?").bind(endpoint)));
  return { found: results.length, sent, failed, removed: gone.length, next: !only && results.length === pushBatch ? results.at(-1).endpoint : null };
}
async function pushBroadcast(request, env) {
  const keys = vapidKeys(env);
  if (!keys) return { ok: false, reason: "keys" };
  const input = await readJSON(request, 4096);
  const aviso = avisoInput(input);
  if (aviso.error) return { ok: false, reason: aviso.error };
  const only = typeof input?.endpoint === "string" ? input.endpoint : null;
  const db = env.DB;
  await ensurePushTable(db);
  const result = await sendPushBatch(db, keys, aviso, typeof input?.after === "string" ? input.after : "", only);
  if (only && !result.found) return { ok: false, reason: "device" };
  return { ok: true, ...result };
}

// Avisos programados: se guardan aquí y un Worker con cron llama cada minuto a /api/cron/avisos
var programadosReady = false;
async function ensureProgramadosTable(db) {
  if (programadosReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS avisos_programados (
    id INTEGER PRIMARY KEY AUTOINCREMENT, enviar_en INTEGER NOT NULL, topic TEXT, title TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '', url TEXT NOT NULL DEFAULT '/', estado TEXT NOT NULL DEFAULT 'pendiente',
    cursor TEXT NOT NULL DEFAULT '', sent INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0,
    lease INTEGER NOT NULL DEFAULT 0, creado INTEGER NOT NULL, terminado INTEGER)`).run();
  programadosReady = true;
}
function avisoInput(input) {
  const topic = input?.topic === "todos" ? null : input?.topic;
  if (topic !== null && !pushTopics.includes(topic)) return { error: "topic" };
  const title = typeof input?.title === "string" ? input.title.trim().slice(0, 80) : "";
  const body = typeof input?.body === "string" ? input.body.trim().slice(0, 240) : "";
  const url = typeof input?.url === "string" && /^\/[\w/-]{0,80}$/.test(input.url) ? input.url : "/";
  if (!title) return { error: "title" };
  return { topic, title, body, url };
}
async function programados(request, url, env, path) {
  const db = env.DB;
  await ensureProgramadosTable(db);
  if (path === "programados" && request.method === "GET") {
    const { results } = await db.prepare(`SELECT id,enviar_en AS sendAt,topic,title,body,url,estado,sent,failed,terminado AS finishedAt
      FROM avisos_programados WHERE estado IN ('pendiente','enviando') OR terminado > ? ORDER BY enviar_en LIMIT 50`).bind(Date.now() - 30 * 864e5).all();
    return reply2({ items: results });
  }
  if (path === "programados" && request.method === "POST") {
    const input = await readJSON(request, 4096);
    const aviso = avisoInput(input);
    if (aviso.error) return reply2({ ok: false, reason: aviso.error }, 400);
    const sendAt = Number(input?.sendAt);
    if (!Number.isSafeInteger(sendAt) || sendAt < Date.now() + 30000 || sendAt > Date.now() + 400 * 864e5) return reply2({ ok: false, reason: "date" }, 400);
    const row = await db.prepare(`INSERT INTO avisos_programados (enviar_en,topic,title,body,url,creado) VALUES (?,?,?,?,?,?) RETURNING id`)
      .bind(sendAt, aviso.topic, aviso.title, aviso.body, aviso.url, Date.now()).first();
    return reply2({ ok: true, id: row.id }, 201);
  }
  const one = path.match(/^programados\/(\d{1,12})$/);
  if (one && request.method === "DELETE") {
    const row = await db.prepare("UPDATE avisos_programados SET estado='cancelado', terminado=? WHERE id=? AND estado='pendiente' RETURNING id").bind(Date.now(), Number(one[1])).first();
    return reply2({ ok: !!row }, row ? 200 : 409);
  }
  return null;
}
async function runProgramados(request, env) {
  const match = request.headers.get("Authorization")?.match(/^Bearer ([!-~]{20,200})$/);
  if (!env.CRON_SECRET || !match || match[1].length !== env.CRON_SECRET.length) return pushReply({ ok: false }, 401);
  let diff = 0;
  for (let i = 0; i < match[1].length; i++) diff |= match[1].charCodeAt(i) ^ env.CRON_SECRET.charCodeAt(i);
  if (diff) return pushReply({ ok: false }, 401);
  const keys = vapidKeys(env);
  if (!keys) return pushReply({ ok: false, reason: "keys" }, 503);
  const db = env.DB;
  await ensureProgramadosTable(db);
  await ensurePushTable(db);
  const now = Date.now();
  // Reserva un aviso vencido durante 2 minutos para que dos ejecuciones no envíen lo mismo.
  const job = await db.prepare(`UPDATE avisos_programados SET estado='enviando', lease=?
    WHERE id=(SELECT id FROM avisos_programados WHERE estado IN ('pendiente','enviando') AND enviar_en<=? AND lease<? ORDER BY enviar_en LIMIT 1)
    RETURNING id,topic,title,body,url,cursor,sent,failed`).bind(now + 120000, now, now).first();
  if (!job) return pushReply({ ok: true, more: false });
  const result = await sendPushBatch(db, keys, { topic: job.topic, title: job.title, body: job.body, url: job.url }, job.cursor);
  const done = !result.next;
  await db.prepare(`UPDATE avisos_programados SET cursor=?, sent=sent+?, failed=failed+?, lease=0, estado=?, terminado=? WHERE id=?`)
    .bind(result.next || "", result.sent, result.failed, done ? "enviado" : "enviando", done ? Date.now() : null, job.id).run();
  const pending = await db.prepare("SELECT COUNT(*) AS n FROM avisos_programados WHERE estado IN ('pendiente','enviando') AND enviar_en<=?").bind(Date.now()).first("n");
  return pushReply({ ok: true, more: pending > 0 });
}

// Galería: fotos de invitados y del fotógrafo. Se publican al subirlas; desde el panel se pueden eliminar.
var galeriaReady = false;
// porHora es por conexión, y en la finca muchos invitados pueden compartir la misma.
// La galería comparte base de datos (500 MB) con las confirmaciones: al llegar a baseLlena no admite más fotos.
var galeriaLimits = { foto: 700000, mini: 90000, porHora: 500, lista: 5000, baseLlena: 450e6 };
// Lo que se hizo en este rato es «La boda». Lo anterior, o lo que se sube antes, es «Fotos del pasado».
var galeriaBoda = { inicio: Date.parse("2027-06-19T00:00:00+02:00"), fin: Date.parse("2027-06-20T12:00:00+02:00") };
var galeriaReply = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
async function ensureGaleriaTable(db) {
  if (galeriaReady) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS galeria_fotos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, origen TEXT NOT NULL DEFAULT 'invitado',
      estado TEXT NOT NULL DEFAULT 'pendiente', ancho INTEGER NOT NULL, alto INTEGER NOT NULL,
      foto BLOB NOT NULL, mini BLOB NOT NULL, ip TEXT, creada INTEGER NOT NULL, revisada INTEGER)`),
    db.prepare("CREATE INDEX IF NOT EXISTS galeria_estado ON galeria_fotos(estado, id)"),
    db.prepare("CREATE INDEX IF NOT EXISTS galeria_ip ON galeria_fotos(ip, creada)")
  ]);
  const { results } = await db.prepare("SELECT name FROM pragma_table_info('galeria_fotos')").all();
  const columns = new Set(results.map((column) => column.name));
  for (const [name, type] of [["hecha", "INTEGER"], ["apartado", "TEXT NOT NULL DEFAULT 'boda'"]]) {
    if (columns.has(name)) continue;
    // Si otra petición la ha añadido a la vez, no pasa nada.
    await db.prepare(`ALTER TABLE galeria_fotos ADD COLUMN ${name} ${type}`).run().catch((error) => {
      if (!/duplicate column/i.test(String(error))) throw error;
    });
  }
  // Tiene todo lo que pide la lista, para no leer las fotos enteras.
  await db.prepare("CREATE INDEX IF NOT EXISTS galeria_lista ON galeria_fotos(estado, id, origen, apartado, nombre, ancho, alto, hecha, creada)").run();
  galeriaReady = true;
}
function isJPEGBytes(bytes) {
  return bytes.length > 4 && bytes[0] === 255 && bytes[1] === 216 && bytes[bytes.length - 2] === 255 && bytes[bytes.length - 1] === 217;
}
function blobBytes(value) {
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  return Uint8Array.from(value);
}
async function readGaleriaUpload(request) {
  if (Number(request.headers.get("Content-Length")) > galeriaLimits.foto + galeriaLimits.mini + 4096) throw new RangeError();
  const form = await request.formData();
  const foto = form.get("foto");
  const mini = form.get("mini");
  const nombre = String(form.get("nombre") ?? "").trim().slice(0, 60);
  const ancho = Number(form.get("ancho"));
  const alto = Number(form.get("alto"));
  if (!(foto instanceof Blob) || !(mini instanceof Blob) || foto.size > galeriaLimits.foto || mini.size > galeriaLimits.mini) return null;
  if (!Number.isInteger(ancho) || !Number.isInteger(alto) || ancho < 1 || alto < 1 || ancho > 4000 || alto > 4000) return null;
  const fotoBytes = new Uint8Array(await foto.arrayBuffer());
  const miniBytes = new Uint8Array(await mini.arrayBuffer());
  if (!isJPEGBytes(fotoBytes) || !isJPEGBytes(miniBytes)) return null;
  // La hora de la cámara. Si la foto no la trae (WhatsApp la quita), la del archivo, salvo que sea posterior a la boda:
  // entonces solo dice cuándo se guardó.
  const instant = (name) => {
    const value = Number(form.get(name));
    return Number.isSafeInteger(value) && value > 0 && value < Date.now() + 864e5 ? value : null;
  };
  const archivo = instant("archivo");
  const hecha = instant("hecha") ?? (archivo && archivo < galeriaBoda.fin ? archivo : null);
  const pasado = Date.now() < galeriaBoda.inicio || (hecha ? hecha < galeriaBoda.inicio : form.get("apartado") === "pasado");
  return { nombre, ancho, alto, hecha, apartado: pasado ? "pasado" : "boda", fotoBytes, miniBytes };
}
// La lista se guarda unos segundos para que muchos móviles a la vez no agoten la base de datos.
var galeriaListaKey = (url) => new Request(new URL("/api/galeria", url.origin));
async function galeriaLista(url, db) {
  const key = galeriaListaKey(url);
  const saved = await caches.default.match(key);
  if (saved) return galeriaReply(await saved.json());
  const { results } = await db.prepare(`SELECT id,nombre,origen,apartado,ancho,alto,hecha FROM galeria_fotos INDEXED BY galeria_lista
    WHERE estado='aprobada' ORDER BY id DESC LIMIT ?`).bind(galeriaLimits.lista).all();
  const data = { fotos: results, boda: galeriaBoda };
  await caches.default.put(key, Response.json(data, { headers: { "Cache-Control": "public, max-age=20" } }));
  return galeriaReply(data);
}
async function ipKey(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", utf8("galeria:" + ip)));
  return Array.from(digest.slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}
function galeriaImage(row, kind, cache) {
  return new Response(blobBytes(row[kind]), { headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": cache } });
}
async function saveGaleriaFoto(db, url, upload, origen, ip) {
  const now = Date.now();
  await db.prepare(`INSERT INTO galeria_fotos (nombre,origen,estado,ancho,alto,foto,mini,ip,creada,revisada,hecha,apartado) VALUES (?,?,'aprobada',?,?,?,?,?,?,?,?,?)`)
    .bind(upload.nombre, origen, upload.ancho, upload.alto, upload.fotoBytes, upload.miniBytes, ip, now, now, upload.hecha, upload.apartado).run();
  await caches.default.delete(galeriaListaKey(url));
}
async function galeria(request, url, env) {
  const db = env.DB;
  const route = url.pathname.slice("/api/galeria".length);
  try {
    await ensureGaleriaTable(db);
    if ((route === "" || route === "/") && request.method === "GET") {
      return await galeriaLista(url, db);
    }
    const image = route.match(/^\/(\d{1,12})\/(foto|mini)$/);
    if (image && request.method === "GET") {
      const row = await db.prepare(`SELECT ${image[2]} FROM galeria_fotos WHERE id=? AND estado='aprobada'`).bind(Number(image[1])).first();
      return row ? galeriaImage(row, image[2], "public, max-age=2592000") : galeriaReply({ ok: false }, 404);
    }
    if ((route === "" || route === "/") && request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin) return galeriaReply({ ok: false }, 403);
      const upload = await readGaleriaUpload(request);
      if (!upload || !upload.nombre) return galeriaReply({ ok: false }, 400);
      const ip = await ipKey(request);
      const recent = await db.prepare("SELECT COUNT(*) AS n FROM galeria_fotos WHERE ip=? AND creada>?").bind(ip, Date.now() - 3600000).all();
      if (recent.results[0].n >= galeriaLimits.porHora) return galeriaReply({ ok: false }, 429);
      if (recent.meta?.size_after > galeriaLimits.baseLlena) return galeriaReply({ ok: false }, 507);
      await saveGaleriaFoto(db, url, upload, "invitado", ip);
      return galeriaReply({ ok: true, apartado: upload.apartado }, 201);
    }
    return galeriaReply({ ok: false }, 404);
  } catch (error) {
    return galeriaReply({ ok: false }, error instanceof RangeError ? 413 : 500);
  }
}
async function adminGaleria(request, url, env, path) {
  const db = env.DB;
  await ensureGaleriaTable(db);
  if (path === "galeria" && request.method === "GET") {
    const before = Number(url.searchParams.get("antes") || Number.MAX_SAFE_INTEGER);
    const { results, meta } = await db.prepare(`SELECT id,nombre,origen,apartado,ancho,alto,hecha,creada FROM galeria_fotos INDEXED BY galeria_lista
      WHERE estado='aprobada' AND id<? ORDER BY id DESC LIMIT 49`).bind(before).all();
    const total = await db.prepare("SELECT COUNT(*) AS n FROM galeria_fotos WHERE estado='aprobada'").first("n");
    return reply2({ items: results.slice(0, 48), more: results.length > 48, total, ocupado: meta?.size_after / galeriaLimits.baseLlena || 0 });
  }
  if (path === "galeria" && request.method === "POST") {
    const upload = await readGaleriaUpload(request);
    if (!upload) return reply2({ ok: false }, 400);
    await saveGaleriaFoto(db, url, { ...upload, nombre: upload.nombre || "Fotógrafo" }, "oficial", null);
    return reply2({ ok: true }, 201);
  }
  const one = path.match(/^galeria\/(\d{1,12})(?:\/(mini|foto))?$/);
  if (!one) return null;
  const id = Number(one[1]);
  if (one[2] && request.method === "GET") {
    const row = await db.prepare(`SELECT ${one[2]} FROM galeria_fotos WHERE id=?`).bind(id).first();
    return row ? galeriaImage(row, one[2], "private, max-age=3600") : reply2({ ok: false }, 404);
  }
  if (!one[2] && request.method === "DELETE") {
    const row = await db.prepare("DELETE FROM galeria_fotos WHERE id=? RETURNING id").bind(id).first();
    await caches.default.delete(galeriaListaKey(url));
    return reply2({ ok: !!row }, row ? 200 : 404);
  }
  return null;
}

// Cápsula del tiempo: un mensaje por invitado (según el teléfono de su confirmación).
// Se escribe, se cambia y se borra hasta el 18 de junio a las 00:01; el panel solo enseña quién ha escrito hasta la noche antes de la boda.
var capsulaCierre = Date.parse("2027-06-18T00:01:00+02:00");
var capsulaApertura = Date.parse("2027-06-18T20:00:00+02:00");
var capsulaLimite = 1500;
var capsulaReady = false;
async function ensureCapsulaTable(db) {
  if (capsulaReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS capsula_mensajes (
    guest_key TEXT PRIMARY KEY, nombre TEXT NOT NULL, mensaje TEXT NOT NULL,
    creado INTEGER NOT NULL, actualizado INTEGER NOT NULL)`).run();
  capsulaReady = true;
}
async function capsula(request, url, db) {
  try {
    await ensureCapsulaTable(db);
    const abierta = Date.now() < capsulaCierre;
    if (request.method === "GET") {
      const guest = await getGuestAttendance(request, db);
      if (!guest) return reply2({ abierta, invitado: false });
      const mensaje = await db.prepare("SELECT mensaje FROM capsula_mensajes WHERE guest_key=?").bind(attendancePhoneKey(guest.phone)).first("mensaje");
      return reply2({ abierta, invitado: true, nombre: guest.name, mensaje: mensaje ?? "" });
    }
    if (!["POST", "DELETE"].includes(request.method)) return reply2({ ok: false }, 405);
    if (request.headers.get("Origin") !== url.origin) return reply2({ ok: false }, 403);
    if (!abierta) return reply2({ ok: false }, 410);
    if (request.method === "DELETE") {
      const guest = await getGuestAttendance(request, db);
      if (!guest) return reply2({ ok: false }, 403);
      await db.prepare("DELETE FROM capsula_mensajes WHERE guest_key=?").bind(attendancePhoneKey(guest.phone)).run();
      return reply2({ ok: true });
    }
    const input = await readJSON(request, 12000);
    const mensaje = typeof input?.mensaje === "string" ? input.mensaje.replaceAll("\r\n", "\n").trim() : "";
    if (!mensaje || mensaje.length > capsulaLimite) return reply2({ ok: false }, 400);
    const guest = await getGuestAttendance(request, db);
    if (!guest) return reply2({ ok: false }, 403);
    const now = Date.now();
    await db.prepare(`INSERT INTO capsula_mensajes (guest_key,nombre,mensaje,creado,actualizado) VALUES (?,?,?,?,?)
      ON CONFLICT(guest_key) DO UPDATE SET nombre=excluded.nombre,mensaje=excluded.mensaje,actualizado=excluded.actualizado`)
      .bind(attendancePhoneKey(guest.phone), guest.name, mensaje, now, now).run();
    return reply2({ ok: true });
  } catch (error) {
    return reply2({ ok: false }, error instanceof RangeError ? 413 : error instanceof SyntaxError ? 400 : 500);
  }
}
async function adminCapsula(db) {
  await ensureCapsulaTable(db);
  if (Date.now() < capsulaApertura) {
    // Antes de la apertura solo se dice quién ha escrito, nunca el texto.
    const { results } = await db.prepare("SELECT nombre,actualizado FROM capsula_mensajes").all();
    return reply2({ apertura: capsulaApertura, enviados: results, mensajes: null });
  }
  const { results } = await db.prepare("SELECT nombre,mensaje FROM capsula_mensajes ORDER BY creado").all();
  return reply2({ apertura: capsulaApertura, mensajes: results });
}

// El ramo: clasificación del juego. Jugar es libre; para guardar la puntuación hace falta haber rellenado Confirmar.
// Cada invitado tiene una fila, con su mejor partida y el apodo que elija. La web solo enseña el apodo.
// La hora de salida y el resultado viajan firmados, así no hace falta guardar nada de quien juega sin confirmar.
var ramoReady = false;
async function ensureRamoTable(db) {
  if (ramoReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS ramo_puntos (
    guest_key TEXT PRIMARY KEY, nombre TEXT NOT NULL, apodo TEXT NOT NULL, apodo_key TEXT NOT NULL UNIQUE,
    puntos INTEGER NOT NULL, partida TEXT NOT NULL UNIQUE, creado INTEGER NOT NULL)`).run();
  ramoReady = true;
}
// Lo máximo que se puede sacar en ese tiempo. El ritmo es el de herramientas/ramo-3d/reglas.js.
function ramoMaximo(seconds) {
  let next = 1.5, total = 0;
  for (let n = 0; next + Math.max(0.78, 1.7 * 0.945 ** n) <= seconds; n++) {
    total += n > 5 ? 30 : 15;
    next += Math.max(0.42, 0.52 - n * 0.001, 1.7 * 0.915 ** n);
  }
  return total;
}
async function ramoSign(env, purpose, text) {
  return b64u.encode(await hmac(utf8("ramo:" + env.RSVP_SECRET), utf8(purpose + ":" + text)));
}
async function ramoOpen(env, purpose, value) {
  if (typeof value !== "string" || value.length > 200) return null;
  const cut = value.lastIndexOf(".");
  if (cut < 1 || value.slice(cut + 1) !== await ramoSign(env, purpose, value.slice(0, cut))) return null;
  return value.slice(0, cut).split(".");
}
async function ramo(request, url, env) {
  const db = env.DB;
  const route = url.pathname.slice("/api/ramo/".length);
  try {
    await ensureRamoTable(db);
    const guest = await getGuestAttendance(request, db);
    const guestKey = guest ? attendancePhoneKey(guest.phone) : "";
    const mine = () => guest ? db.prepare("SELECT apodo,puntos FROM ramo_puntos WHERE guest_key=?").bind(guestKey).first() : null;
    if (request.method === "GET") {
      if (route === "clasificacion") {
        const { results } = await db.prepare("SELECT apodo,puntos,guest_key FROM ramo_puntos ORDER BY puntos DESC,creado LIMIT 50").all();
        return reply2({ ranking: results.map((row) => ({ apodo: row.apodo, puntos: row.puntos, yo: !!guest && row.guest_key === guestKey })) });
      }
      if (route === "yo") {
        const row = await mine();
        return reply2({ guest: !!guest, apodo: row?.apodo ?? "", puntos: row?.puntos ?? 0 });
      }
      return reply2({ ok: false }, 404);
    }
    if (request.method !== "POST") return reply2({ ok: false }, 405);
    if (request.headers.get("Origin") !== url.origin) return reply2({ ok: false }, 403);
    if (!env.RSVP_SECRET) return reply2({ ok: false }, 503);
    const input = await readJSON(request, 1024);
    const now = Date.now();
    if (route === "inicio") {
      const text = `${now}.${crypto.randomUUID()}`;
      return reply2({ ticket: `${text}.${await ramoSign(env, "inicio", text)}` });
    }
    if (route === "fin") {
      const ticket = await ramoOpen(env, "inicio", input?.ticket);
      const puntos = input?.puntos;
      const elapsed = ticket ? (now - Number(ticket[0])) / 1e3 : -1;
      if (!Number.isSafeInteger(puntos) || puntos < 1 || puntos % 5 || elapsed < 0 || elapsed > 6 * 3600 || puntos > ramoMaximo(elapsed + 5)) return reply2({ ok: false }, 400);
      const text = `${ticket[1]}.${puntos}`;
      const row = await mine();
      return reply2({ result: `${text}.${await ramoSign(env, "fin", text)}`, guest: !!guest, apodo: row?.apodo ?? "", puntos: row?.puntos ?? 0 });
    }
    if (route === "guardar") {
      const result = await ramoOpen(env, "fin", input?.result);
      const apodo = typeof input?.apodo === "string" ? input.apodo.normalize("NFC").replace(/[\p{C}\p{Z}]+/gu, " ").trim() : "";
      const apodoKey = apodo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
      if (!result || !apodoKey || apodo.length > 20) return reply2({ ok: false }, 400);
      if (!guest) return reply2({ ok: false }, 403);
      const taken = await db.prepare("SELECT 1 AS x FROM ramo_puntos WHERE apodo_key=? AND guest_key!=?").bind(apodoKey, guestKey).first();
      if (taken) return reply2({ ok: false, reason: "apodo" }, 409);
      const used = await db.prepare("SELECT 1 AS x FROM ramo_puntos WHERE partida=? AND guest_key!=?").bind(result[0], guestKey).first();
      if (used) return reply2({ ok: false }, 409);
      const puntos = Number(result[1]);
      await db.prepare(`INSERT INTO ramo_puntos (guest_key,nombre,apodo,apodo_key,puntos,partida,creado) VALUES (?,?,?,?,?,?,?)
        ON CONFLICT(guest_key) DO UPDATE SET nombre=excluded.nombre,apodo=excluded.apodo,apodo_key=excluded.apodo_key,puntos=excluded.puntos,partida=excluded.partida,creado=excluded.creado
        WHERE excluded.puntos>ramo_puntos.puntos`).bind(guestKey, guest.name, apodo, apodoKey, puntos, result[0], now).run();
      const puesto = await db.prepare(`SELECT COUNT(*)+1 AS n FROM ramo_puntos AS otro, ramo_puntos AS yo
        WHERE yo.guest_key=? AND (otro.puntos>yo.puntos OR otro.puntos=yo.puntos AND otro.creado<yo.creado)`).bind(guestKey).first("n");
      return reply2({ ok: true, puesto });
    }
    return reply2({ ok: false }, 404);
  } catch (error) {
    return reply2({ ok: false }, error instanceof RangeError ? 413 : error instanceof SyntaxError ? 400 : 500);
  }
}
async function adminRamo(request, db) {
  await ensureRamoTable(db);
  if (request.method === "GET") {
    const { results } = await db.prepare("SELECT apodo,nombre,puntos,creado,partida FROM ramo_puntos ORDER BY puntos DESC,creado").all();
    return reply2({ puntuaciones: results });
  }
  if (request.method !== "DELETE") return reply2({ ok: false }, 405);
  const partida = (await readJSON(request, 1024))?.partida;
  if (typeof partida !== "string") return reply2({ ok: false }, 400);
  const row = await db.prepare("DELETE FROM ramo_puntos WHERE partida=? RETURNING apodo").bind(partida).first();
  return reply2({ ok: !!row }, row ? 200 : 404);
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
    await ensurePushTable(db);
    await ensureRamoTable(db);
    tables.push("push_subscriptions", "ramo_puntos");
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
    if (path === "overview" && request.method === "GET") return reply2(await pushSummary(db));
    if (path === "notificaciones" && request.method === "POST") return reply2(await pushBroadcast(request, env));
    if (path.startsWith("programados")) { const r = await programados(request, url, env, path); if (r) return r; }
    if (path.startsWith("galeria")) { const r = await adminGaleria(request, url, env, path); if (r) return r; }
    if (path === "capsula" && request.method === "GET") return await adminCapsula(db);
    if (path === "ramo") return await adminRamo(request, db);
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
    const guestWrite = request.method !== "GET" && request.method !== "HEAD" && (url.pathname === "/api/confirmacion" || url.pathname === "/api/ramo/guardar" || url.pathname.startsWith("/api/quiz/"));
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
    if (url.pathname === "/api/notificaciones" || url.pathname.startsWith("/api/notificaciones/")) return notifications(request, url, env);
    if (url.pathname === "/api/cron/avisos" && request.method === "POST") return runProgramados(request, env);
    if (url.pathname === "/api/galeria" || url.pathname.startsWith("/api/galeria/")) return galeria(request, url, env);
    if (url.pathname.startsWith("/api/ramo/")) return ramo(request, url, env);
    if (url.pathname === "/api/capsula") return capsula(request, url, env.DB);
    if (url.pathname.startsWith("/videos/instalar/") && request.headers.has("Range")) return videoRange(request, env);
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
