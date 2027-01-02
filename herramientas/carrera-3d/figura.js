// Personas con esqueleto: huesos, piel que se dobla con ellos y poses calculadas a partir de dónde van las manos y los pies.
import {Bone, BufferGeometry, Color, Float32BufferAttribute, Group, Matrix4, Quaternion, Skeleton, SkinnedMesh, SphereGeometry, Uint16BufferAttribute, Vector3, MathUtils} from 'three';
const {clamp, smoothstep} = MathUtils, V = (x, y, z) => new Vector3(x, y, z);
const UP = V(0, 1, 0), FRONT = V(0, 0, 1);

// Añade anillos intermedios siguiendo una curva suave
function refine(rings, fine) {
  const out = [], n = rings.length, cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < fine; k++) { const t = k / fine, [p, a, b, q] = [rings[Math.max(0, i - 1)], rings[i], rings[i + 1], rings[Math.min(n - 1, i + 2)]], w = new Map(); for (const [list, f] of [[a.w, 1 - t], [b.w, t]]) { const sum = list.reduce((s, x) => s + x[1], 0); for (const [name, v] of list) w.set(name, (w.get(name) ?? 0) + v / sum * f); }
    out.push({...a, c: a.c.map((_, j) => cr(p.c[j], a.c[j], b.c[j], q.c[j], t)), a: cr(p.a, a.a, b.a, q.a, t), b: cr(p.b, a.b, b.b, q.b, t), gap: a.gap === undefined ? undefined : cr(p.gap, a.gap, b.gap, q.gap, t), w: [...w].sort((x, y) => y[1] - x[1]).slice(0, 2)}); }
  out.push(rings[n - 1]); return out;
}
// Malla que se va llenando por partes; cada vértice sabe qué huesos lo mueven (hasta dos)
export function createBody(bones) {   // bones: {nombre: [padre, [x, y, z]]} en reposo, en coordenadas del cuerpo
  const names = Object.keys(bones), index = Object.fromEntries(names.map((n, i) => [n, i])), parts = new Map();
  const part = key => parts.get(key) ?? parts.set(key, {pos: [], uv: [], si: [], sw: [], col: [], idx: []}).get(key), tone = new Color();
  const vertex = (p, x, y, z, w, c, u = 0, v = 0) => { p.pos.push(x, y, z); p.uv.push(u, v); const a = w[0], b = w[1] ?? [a[0], 0], t = a[1] + b[1]; p.si.push(index[a[0]], index[b[0]], 0, 0); p.sw.push(a[1] / t, b[1] / t, 0, 0); tone.set(c); p.col.push(tone.r, tone.g, tone.b); };
  const body = {
    names, bones, index, parts,
    // Tubo por anillos: {c: centro, a: radio a lo ancho, b: radio en profundidad, w: huesos, t: color, dir?}
    tube(key, rings, seg = 18, {cap = [true, true], hide = null, power = 1, tone: base = '#ffffff', fine = 1} = {}) {
      if (fine > 1) rings = refine(rings, fine);
      const p = part(key), start = p.pos.length / 3, n = rings.length, d = V(), u = V(), f = V(), A = V(), B = V();
      rings.forEach((r, i) => {
        A.fromArray(rings[Math.max(0, i - 1)].c); B.fromArray(rings[Math.min(n - 1, i + 1)].c); d.copy(r.dir ?? B.sub(A)).normalize(); if (Math.abs(d.z) > .92) u.set(1, 0, 0); else u.crossVectors(d, FRONT).normalize(); if (u.x < 0) u.negate(); f.crossVectors(u, d).normalize(); if (f.z < 0 || Math.abs(d.z) > .92 && f.y < 0) f.negate();
        for (let j = 0; j <= seg; j++) { const a = (r.gap ?? 0) + j / seg * (Math.PI * 2 - 2 * (r.gap ?? 0)), s = Math.sin(a), c = Math.cos(a), q = r.k ? r.k(a) : 1, S = Math.sign(s) * Math.abs(s) ** power * q, C = Math.sign(c) * Math.abs(c) ** power * q; vertex(p, r.c[0] + u.x * r.a * S + f.x * r.b * C, r.c[1] + u.y * r.a * S + f.y * r.b * C, r.c[2] + u.z * r.a * S + f.z * r.b * C, typeof r.w === 'function' ? r.w(a) : r.w, r.t ?? base, j / seg, i / (n - 1)); }
      });
      // El sentido de las caras se decide con la primera, para que siempre miren hacia fuera
      const row = seg + 1, out = (a, b, c) => { const g = (i, t) => t.fromArray(p.pos, (start + i) * 3); const P = g(a, V()), Q = g(b, V()), R = g(c, V()), N = Q.sub(P).cross(R.sub(P)); const mid = V().fromArray(rings[Math.floor(a / row)].c).add(V().fromArray(rings[Math.min(n - 1, Math.floor(a / row) + 1)].c)).multiplyScalar(.5); return N.dot(P.sub(mid)) > 0; };
      const k = Math.floor((n - 1) / 2) * row, flip = !out(k, k + 1, k + row), tri = (a, b, c) => flip ? p.idx.push(start + a, start + c, start + b) : p.idx.push(start + a, start + b, start + c);
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { if (hide && hide((j + .5) / seg * Math.PI * 2, i, i / (n - 1))) continue; const a = i * row + j; tri(a, a + 1, a + row); tri(a + 1, a + row + 1, a + row); }
      cap.forEach((on, e) => { if (!on) return; const i = e ? n - 1 : 0, r = rings[i], m = p.pos.length / 3 - start; vertex(p, ...r.c, typeof r.w === 'function' ? r.w(0) : r.w, r.t ?? base, .5, e); for (let j = 0; j < seg; j++) e ? tri(i * row + j, i * row + j + 1, m) : tri(i * row + j + 1, i * row + j, m); });
      return body;
    },
    // Cualquier geometría, pegada a un hueso
    add(key, g, bone, c = '#ffffff') { const p = part(key), start = p.pos.length / 3, a = g.attributes, w = typeof bone === 'function' ? bone : () => [[bone, 1]]; for (let i = 0; i < a.position.count; i++) { const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i); vertex(p, x, y, z, w(x, y, z), c, a.uv?.getX(i) ?? 0, a.uv?.getY(i) ?? 0); } if (g.index) for (const i of g.index.array) p.idx.push(start + i); else for (let i = 0; i < a.position.count; i++) p.idx.push(start + i); return body; },
    // Superficie (u, v) → punto, para la cabeza y el pelo
    sheet(key, nu, nv, fn, bone, c = '#ffffff', uvOf = (u, v) => [u, v], skip = null) { const p = part(key), start = p.pos.length / 3, q = V(), w = typeof bone === 'function' ? bone : () => [[bone, 1]]; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { fn(i / nu, j / nv, q); vertex(p, q.x, q.y, q.z, w(i / nu, j / nv, q), c, ...uvOf(i / nu, j / nv, q)); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (skip?.((i + .5) / nu, (j + .5) / nv)) continue; const a = start + j * (nu + 1) + i, b = a + 1, d = a + nu + 1, e = d + 1; p.idx.push(a, d, b, b, d, e); } return body; },
    geometry(keys = [...parts.keys()]) {
      const pos = [], uv = [], si = [], sw = [], col = [], idx = []; for (const k of keys) { const p = parts.get(k), o = pos.length / 3; for (const [a, b] of [[pos, p.pos], [uv, p.uv], [si, p.si], [sw, p.sw], [col, p.col]]) for (const v of b) a.push(v); for (const i of p.idx) idx.push(i + o); }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.setIndex(idx); g.computeVertexNormals(); seams(g); return g;
    },
    rig() {
      const list = names.map(n => { const b = new Bone(); b.name = n; return b; }), map = Object.fromEntries(names.map((n, i) => [n, list[i]])), root = new Group();
      for (const n of names) { const [parent, at] = bones[n], from = parent ? bones[parent][1] : [0, 0, 0]; map[n].position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]); (parent ? map[parent] : root).add(map[n]); }
      root.updateMatrixWorld(true); return {root, list, map, skeleton: new Skeleton(list), rest: Object.fromEntries(names.map(n => [n, map[n].position.clone()]))};
    },
    build(materials) { const rig = body.rig(); for (const key of parts.keys()) { const m = new SkinnedMesh(body.geometry([key]), materials[key]); m.castShadow = !materials[key].transparent; m.receiveShadow = true; m.frustumCulled = false; rig.root.add(m); m.bind(rig.skeleton, new Matrix4()); } return rig; },
  };
  return body;
}
// Iguala las normales de los vértices repetidos en las costuras
function seams(g) { const p = g.attributes.position, n = g.attributes.normal, map = new Map(); for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 5e3)},${Math.round(p.getY(i) * 5e3)},${Math.round(p.getZ(i) * 5e3)}`; (map.get(k) ?? map.set(k, []).get(k)).push(i); } const s = V(), q = V(); for (const l of map.values()) if (l.length > 1) { const c = g.attributes.color; s.set(0, 0, 0); for (const i of l) s.add(q.fromBufferAttribute(n, i)); if (s.lengthSq() < .2) continue; s.normalize(); for (const i of l) if (q.fromBufferAttribute(n, i).dot(s) > .3) n.setXYZ(i, s.x, s.y, s.z); } }

/* ---------- Proporciones y huesos de una persona ---------- */
const A0 = .84;   // los brazos, en reposo, separados 48 grados
export function skeletonOf({h = 1.75, shoulder = .19, hip = .1, arm = 1, hair = false}) {
  const s = Math.sin(A0), c = Math.cos(A0), sy = .812 * h, ua = .165 * h * arm, fa = .15 * h * arm, b = {
    hips: [null, [0, .525 * h, 0]], spine: ['hips', [0, .59 * h, 0]], chest: ['spine', [0, .69 * h, 0]], neck: ['chest', [0, .842 * h, -.004]], head: ['neck', [0, .882 * h, .004]]};
  for (const [n, d] of [['L', 1], ['R', -1]]) {
    b['clav' + n] = ['chest', [d * .03, sy + .01, 0]]; b['arm' + n] = ['clav' + n, [d * shoulder, sy, -.005]]; b['fore' + n] = ['arm' + n, [d * (shoulder + s * ua), sy - c * ua, -.005]]; b['hand' + n] = ['fore' + n, [d * (shoulder + s * (ua + fa)), sy - c * (ua + fa), -.005]];
    b['leg' + n] = ['hips', [d * hip * .9, .505 * h, 0]]; b['shin' + n] = ['leg' + n, [d * hip * .92, .275 * h, .005]]; b['foot' + n] = ['shin' + n, [d * hip * .95, .048 * h, -.01]];
  }
  if (hair) { b.hair1 = ['head', [0, .86 * h, -.09]]; b.hair2 = ['hair1', [0, .78 * h, -.11]]; }
  return b;
}

/* ---------- Poses ---------- */
// Dos huesos que llegan a un punto (brazo o pierna); `pole` dice hacia dónde apunta el codo o la rodilla
const t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = new Quaternion(), q2 = new Quaternion();
function limb(upper, lower, rest1, rest2, from, target, pole) {
  const a = rest1.length(), b = rest2.length(); t1.subVectors(target, from); const d = clamp(t1.length(), Math.abs(a - b) + .01, (a + b) * .997); t1.normalize();
  t2.copy(pole).addScaledVector(t1, -pole.dot(t1)).normalize(); const k = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), s = Math.sqrt(1 - k * k);
  t3.copy(t1).multiplyScalar(k).addScaledVector(t2, s);                              // dirección del primer hueso
  t4.copy(t1).multiplyScalar(d).addScaledVector(t3, -a).normalize();                 // y del segundo
  const r1 = rest1.clone().normalize(), r2 = rest2.clone().normalize(); q1.setFromUnitVectors(r1, t3); upper.quaternion.copy(q1); q2.setFromUnitVectors(r2, t4.applyQuaternion(q1.invert())); lower.quaternion.copy(q2);
}
// p: {hips: [x, y, z], turn, lean: [x, z], chest: [x, y, z], head: [x, y, z], L/R: {at, pole, hand}, footL/footR: [x, y, z]} en metros y radianes
export function pose(rig, p) {
  const m = rig.map, r = rig.rest; m.hips.position.copy(r.hips); m.hips.position.x += p.hips[0]; m.hips.position.y += p.hips[1]; m.hips.position.z += p.hips[2]; m.hips.rotation.set(p.tilt?.[0] ?? 0, p.turn ?? 0, p.tilt?.[1] ?? 0);
  m.spine.rotation.set(p.chest[0] * .45, p.chest[1] * .4, p.chest[2] * .45); m.chest.rotation.set(p.chest[0] * .55, p.chest[1] * .6, p.chest[2] * .55); m.neck.rotation.set(p.head[0] * .35, p.head[1] * .35, p.head[2] * .4); m.head.rotation.set(p.head[0] * .65, p.head[1] * .65, p.head[2] * .6);
  for (const n of ['L', 'R']) { const a = p[n], up = p['lift' + n] ?? 0; m['clav' + n].rotation.set(0, 0, (n === 'L' ? 1 : -1) * up); limb(m['arm' + n], m['fore' + n], r['fore' + n], r['hand' + n], r['arm' + n].clone().add(r['clav' + n]), t4.fromArray(a.at).clone(), t3.fromArray(a.pole).clone()); const e = a.hand ?? [0, 0, 0]; m['hand' + n].rotation.set(...e); }
  m.hips.updateMatrix(); const inv = new Matrix4().copy(m.hips.matrix).invert();
  for (const n of ['L', 'R']) { const f = p['foot' + n], target = V(f[0], f[1], f[2]).applyMatrix4(inv); limb(m['leg' + n], m['shin' + n], r['shin' + n], r['foot' + n], r['leg' + n].clone(), target, V(f[4] ?? (n === 'L' ? .18 : -.18), 0, 1)); const foot = m['foot' + n]; foot.quaternion.copy(m.hips.quaternion).multiply(m['leg' + n].quaternion).multiply(m['shin' + n].quaternion).invert(); foot.rotateX(f[3] ?? 0); }
}
export {V, UP};

/* ---------- Cuerpo: torso, brazos, manos y piernas ---------- */
const mixW = (y, list) => { let i = 0; while (i < list.length - 1 && y > list[i + 1][1]) i++; const [a, ya] = list[i], n = list[i + 1]; if (!n) return [[a, 1]]; const t = smoothstep(y, ya, n[1]); return [[a, 1 - t + 1e-4], [n[0], t]]; };
export function dress(body, o) {
  const {h, shoulder: S, hip: P, waist = .14, depth = .11, belly = 0, bust = 0, armR = .05, legR = .075, seg = 20, cloth = 'ropa', skin = 'piel', sleeve = 1, tones, skirt = null, hands = true} = o, b = body.bones, W = y => mixW(y / h, [['hips', .54], ['spine', .62], ['chest', .72], ['chest', .84]]);
  const torso = (grow = 0) => [[.475, P * 1.0, depth * .98], [.5, P * 1.3, depth * 1.06], [.535, P * 1.34, depth * 1.08], [.57, P * 1.2 + waist * .12, depth * 1.03 + belly * .7], [.61, waist, depth * .98 + belly], [.655, waist * 1.04, depth * 1.0 + belly * .7], [.7, (waist + S) * .53, depth * 1.06 + bust * .7], [.74, S * .9, depth * 1.08 + bust], [.775, S * .93, depth * 1.03 + bust * .5], [.8, S * .9, depth * .94], [.824, S * .74, depth * .78], [.843, S * .45, depth * .62]].map(([y, a, d], i) => ({c: [0, y * h, (i > 3 && i < 9 ? belly * .35 + bust * .3 : 0)], a: a + grow, b: d + grow, w: W(y * h), t: tones.top, dir: UP}));
  const arms = (key, tone, from, to, grow = 0, segs = Math.max(8, seg * .6 | 0)) => { for (const [n, d] of [['L', 1], ['R', -1]]) { const A = V(...b['arm' + n][1]), E = V(...b['fore' + n][1]), H = V(...b['hand' + n][1]), total = [[-.2, .5, 0], [-.15, .86, 0], [-.06, 1.08, 0], [.08, 1.12, 0], [.25, 1.02, 0], [.42, .94, .06], [.5, .92, .5], [.58, .94, .94], [.7, .86, 1], [.85, .7, 1], [1, .6, 1]]; const list = total.filter(v => v[0] >= from && v[0] <= to).map(([t, r, k]) => { const c = t < .5 ? A.clone().lerp(E, t * 2) : E.clone().lerp(H, (t - .5) * 2); const w = t < -.12 ? [['chest', .55], ['arm' + n, .45]] : t < .06 ? [['clav' + n, .45], ['arm' + n, .55]] : [['arm' + n, 1 - k + 1e-4], ['fore' + n, k]]; return {c: c.toArray(), a: armR * r + grow, b: armR * r * .96 + grow, w, t: tone, dir: H.clone().sub(A).normalize()}; }); body.tube(key, list, segs, {fine: seg > 20 ? 3 : 1}); } };
  const handsUp = () => { for (const [n, d] of [['L', 1], ['R', -1]]) { const H = V(...b['hand' + n][1]), A = V(...b['arm' + n][1]), dir = H.clone().sub(A).normalize(), side = V(0, 0, 1), flat = V().crossVectors(dir, side).normalize(), at = (l, s, f = 0) => H.clone().addScaledVector(dir, l).addScaledVector(side, s).addScaledVector(flat, f).toArray(), k = h / 1.75 * (o.handK ?? 1), w = [['hand' + n, 1]], R = (l, s, a, bb, f = 0) => ({c: at(l * k, s * k, f * k), a: bb * k, b: a * k, w, t: tones.skin, dir});
      body.tube(skin, [R(-.03, 0, .026, .023), R(.01, 0, .031, .02), R(.045, .002, .041, .018), R(.085, .002, .042, .017), R(.1, .002, .038, .014)], 10);
      if (hands) { [-.031, -.01, .011, .031].forEach((s, i) => { const len = [.058, .072, .07, .055][i], r = .0098; body.tube(skin, [R(.088, s, r, r), R(.1 + len * .45, s * 1.07, r * .98, r, -.004 * d), R(.1 + len * .85, s * 1.12, r * .88, r * .9, -.011 * d), R(.1 + len, s * 1.13, r * .5, r * .5, -.015 * d)], 7); }); body.tube(skin, [R(.012, .03, .013, .014), R(.045, .05, .012, .012), R(.075, .062, .0105, .0105), R(.092, .066, .006, .006)], 7); }
      else body.tube(skin, [R(.1, 0, .034, .014), R(.15, 0, .03, .012), R(.175, 0, .016, .008)], 7); } };
  const legs = (key, tone, from, to, r0 = 1, grow = 0) => { for (const n of ['L', 'R']) { const T = V(...b['leg' + n][1]), K = V(...b['shin' + n][1]), F = V(...b['foot' + n][1]); const list = [[-.06, 1.02, 0], [.1, 1.1, 0], [.28, 1, 0], [.43, .86, .08], [.5, .8, .5], [.57, .78, .92], [.68, .8, 1], [.82, .66, 1], [.94, .5, 1], [1.02, .48, 1]].filter(v => v[0] >= from && v[0] <= to).map(([t, r, k]) => { const c = t < .5 ? T.clone().lerp(K, t * 2) : K.clone().lerp(F, (t - .5) * 2); return {c: c.toArray(), a: legR * r * r0 + grow, b: legR * r * r0 * 1.04 + grow, w: t < 0 ? [['hips', .7], ['leg' + n, .3]] : [['leg' + n, 1 - k + 1e-4], ['shin' + n, k]], t: tone, dir: UP}; }); body.tube(key, list, Math.max(8, seg * .7 | 0), {fine: seg > 20 ? 3 : 1}); } };
  const shoes = (key, tone, k = h / 1.75) => { for (const n of ['L', 'R']) { const F = b['foot' + n][1], d = n === 'L' ? 1 : -1, w = [['foot' + n, 1]], R = (z, y, a, hh) => ({c: [F[0] + d * z * .12, y * k, F[2] + z * k], a: a * k, b: hh * k, w, t: tone, dir: FRONT}); body.tube(key, [R(-.075, .04, .022, .026), R(-.06, .046, .036, .043), R(-.01, .046, .042, .045), R(.05, .038, .046, .037), R(.11, .031, .049, .03), R(.155, .027, .04, .025), R(.18, .025, .02, .015)], Math.max(8, seg * .6 | 0)); } };
  const skirtAt = (key, tone, top, bottom, flare, stripes = null) => { const n = 9, rings = Array.from({length: n}, (_, i) => { const t = i / (n - 1), y = (top + (bottom - top) * t) * h; return {c: [0, y, 0], a: P * 1.3 + flare * t + .008, b: depth * 1.08 + flare * .9 * t + .008, k: a => 1 + Math.sin(a * 11) * .035 * t, w: a => [['hips', 1 - t * .55], [Math.sin(a) > 0 ? 'legL' : 'legR', t * .55]], t: stripes && (i === n - 2 || i === n - 4) ? stripes : tone, dir: UP}; }); body.tube(key, rings, Math.max(12, seg * 1.6 | 0), {cap: [false, false]}); };
  const neck = (key = skin) => { const y = .842 * h, r = o.neck ?? .055; body.tube(key, [{c: [0, y - .03, -.006], a: r * 1.25, b: r * 1.15, w: [['chest', .8], ['neck', .2]]}, {c: [0, y + .01, -.004], a: r, b: r, w: [['neck', .8], ['chest', .2]]}, {c: [0, y + .05, .002], a: r * .95, b: r * .98, w: [['neck', .5], ['head', .5]]}, {c: [0, y + .09, .006], a: r * .95, b: r, w: [['head', 1]]}].map(q => ({...q, t: tones.skin, dir: UP})), Math.max(9, seg * .6 | 0), {cap: [false, false]}); };
  return {torso, arms, handsUp, legs, shoes, skirtAt, neck, W};
}
