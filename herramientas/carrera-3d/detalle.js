// Lo pequeño que da cuerpo al paisaje: hierba que se mueve, flores, helechos, rocas, vallas, bancos, bolardos y sombrillas.
import {BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, IcosahedronGeometry, InstancedMesh, MeshLambertMaterial, Object3D, SphereGeometry, TorusGeometry} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {canvas, rand} from './texturas.js';
import {solid} from './relieve.js';

// Una mata: briznas curvas, oscuras abajo y claras arriba
function tuft(blades, height, spread, width, seed, dark, light) {
  const r = rand(seed), pos = [], col = [], nor = [], a = new Color(dark), b = new Color(light), c = new Color();
  for (let i = 0; i < blades; i++) {
    const t = i / blades * 6.28 + r(), h = height * (.6 + r() * .5), lean = spread * (.5 + r() * .7), x = Math.cos(t), z = Math.sin(t), px = -z * width, pz = x * width, at = (k, s) => [x * lean * k * k + x * .04 + px * s, h * (k - k * k * .22), z * lean * k * k + z * .04 + pz * s];
    const rows = [[0, 1], [.5, .8], [1, 0]], q = rows.flatMap(([k, s]) => s ? [[at(k, s), k], [at(k, -s), k]] : [[at(k, 0), k]]);
    for (const f of [[0, 1, 2], [1, 3, 2], [2, 3, 4]]) for (const n of f) { const [p, k] = q[n]; pos.push(...p); c.copy(a).lerp(b, k); col.push(c.r, c.g, c.b); nor.push(x * .25, .95, z * .25); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); return g;
}
const tinted = (g, tone) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const c = new Color(tone), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new Float32BufferAttribute(a, 3)); return g; };

export function scatter({at, ground, clearance, zoneAt, zone, CHUNK, chunks, chunkAt, put, place, box, mat, r, density, marks, inBuilding, cover, wall, FINISH}) {
  const wind = {value: 0}, sway = new MeshLambertMaterial({vertexColors: true, side: DoubleSide}), plain = solid({vertexColors: true, roughness: .95}), p = {}, dummy = new Object3D(), tone = new Color();
  sway.onBeforeCompile = s => { s.uniforms.wind = wind; s.vertexShader = 'uniform float wind;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position;{vec3 o=instanceMatrix[3].xyz;float k=position.y*position.y;transformed.x+=k*(sin(wind*1.9+o.x*.35+o.z*.2)*.22+sin(wind*4.7+o.x*1.3)*.06);transformed.z+=k*cos(wind*1.5+o.z*.4)*.14;}'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
  const rock = (() => { const g = new IcosahedronGeometry(.5, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = .8 + .28 * Math.sin(x * 9 + y * 5) * Math.cos(z * 8 - y * 3); a.setXYZ(i, x * k * 1.25, y * k * .8, z * k); } g.computeVertexNormals(); return tinted(g, '#9a958a'); })();
  const flower = mergeGeometries([tinted(new CylinderGeometry(.008, .012, .34, 4).translate(0, .17, 0), '#5f8a3c'), ...[0, 1, 2, 3, 4].map(i => tinted(new SphereGeometry(.055, 4, 2).scale(1, .35, .6).translate(.06, 0, 0).rotateY(i * 1.257).translate(0, .35, 0), '#ffffff')), tinted(new SphereGeometry(.034, 4, 2).translate(0, .365, 0), '#f2b62b')]);
  const kinds = {hierba: [tuft(8, .46, .24, .022, 3, '#3c5a22', '#a9c45c'), sway], alta: [tuft(9, .85, .38, .026, 8, '#46602a', '#cfc476'), sway], helecho: [tuft(11, .8, .75, .07, 5, '#24421d', '#6da043'), sway], flor: [flower, sway], roca: [rock, plain]}, sown = new Map();
  const sow = (kind, s, l, size, color) => { const k = Math.floor(s / CHUNK), id = k + kind; at(s, l, p); const c = clearance(p.x, p.z, 30); if (c.edge < .35 || marks.some(m => Math.hypot(m.x - p.x, m.z - p.z) < m.d * .8) || inBuilding.some(b => Math.abs(b[0] - p.x) < b[2] - 2 && Math.abs(b[1] - p.z) < b[2] - 2)) return; (sown.get(id) ?? sown.set(id, {k, kind, list: []}).get(id)).list.push([p.x, p.y + ground(s, l) - .04, p.z, size, r() * 7, color]); };
  const start = zone('ariz').end, petals = ['#ffffff', '#f6d24a', '#e77fa6', '#b38be0', '#f08a4b', '#ffffff'];
  for (let s = start; s < FINISH + 40; s += .1 / density) {
    const z = zoneAt(s), c = at(s), woods = z.id === 'bosque', d = r() < .5 ? -1 : 1; if (z.id === 'tunel' && s > z.start - 2 && s < z.end + 2) continue; if (z.id === 'a8' && d > 0) continue; if (z.id === 'finca' && Math.abs(s - FINISH - 40) < 24) continue;
    const near = .7 + Math.pow(r(), 2.3) * (woods ? 9 : 11), l = d * (c.half + near), q = r();
    if (woods && q < .3) sow('helecho', s, l + d * .5, .6 + r() * .7); else if (q < .74) sow('hierba', s, l, .7 + r() * .7); else if (q < .9) sow('alta', s, l + d * 1.2, .7 + r() * .6); else if (q < .985) { const t = petals[Math.floor(s / 9 + r() * 1.6) % petals.length]; for (let i = 0; i < 3; i++) sow('flor', s + r() * .9, l + d * (.4 + r()), .8 + r() * .5, t); } else sow('roca', s, l + d * (1.5 + r() * 3), .5 + r() * r() * 2.4);
  }
  for (const {k, kind, list} of sown.values()) { const c = chunks[Math.min(k, chunks.length - 1)]; if (!c.userData.near) { c.userData.near = new Group(); c.add(c.userData.near); } const [g, m] = kinds[kind], mesh = new InstancedMesh(g, m, list.length); list.forEach(([x, y, z, size, t, color], i) => { dummy.position.set(x, y, z); dummy.rotation.set(0, t, 0); dummy.scale.setScalar(size); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, color ? tone.set(color) : tone.setHSL(.17 + (t * 3.3 % 1) * .1, .2, .78 + (t * 5.1 % 1) * .2)); }); mesh.castShadow = kind === 'roca'; mesh.receiveShadow = true; mesh.computeBoundingSphere(); c.userData.near.add(mesh); }

  /* ---------- Vallas, muros de piedra y pacas ---------- */
  const forest = zone('bosque'), turn = zone('desvio'), climb = zone('subida');
  const fence = (from, to, d) => { for (let s = from; s < to; s += 3) { const l = d * (at(s).half + 1.35); put(s, mat.wood, place(new CylinderGeometry(.075, .09, 1.25, 7), s, l, .55)); for (const y of [.55, .98]) { const e = d * (at(s + 3).half + 1.35), g = new CylinderGeometry(.045, .05, 3.1, 6).rotateX(Math.PI / 2).rotateZ(r() * 3); put(s, mat.wood, place(g, s + 1.5, (l + e) / 2, y + (r() - .5) * .05)); } } };
  for (const d of [-1, 1]) { fence(forest.start + 44, forest.start + 300, d); fence(forest.end - 250, forest.end - 20, d); }
  const dry = (from, to, d) => { for (let s = from; s < to; s += .8) { const l = d * (at(s).half + 1.5); for (let y = 0; y < 3; y++) { const g = new IcosahedronGeometry(.34 + r() * .08, 0).scale(1.05, .58, 1.25).rotateY(r() * 3), a = g.attributes, n = a.position.count; for (let i = 0; i < n; i++) a.uv.setXY(i, a.position.getX(i) * .6 + r() * 0, a.position.getY(i) * .6 + a.position.getZ(i) * .3); put(s, mat.stone, place(g, s + (y % 2) * .4, l + (r() - .5) * .12, .12 + y * .34)); } } };
  dry(forest.start + 310, forest.start + 480, -1); dry(forest.start + 310, forest.start + 480, 1); dry(turn.end - 110, turn.end - 34, -1);
  for (let i = 0; i < 16; i++) { const s = (i < 8 ? climb.start + 120 + i * 44 : FINISH - 120 + (i - 8) * 20), l = (i % 2 ? 1 : -1) * (at(s).half + 14 + r() * 14); at(s, l, p); if (clearance(p.x, p.z, 30).edge < 8) continue; put(s, mat.straw ??= solid({map: canvas(128, 128, (g, w, h) => { g.fillStyle = '#c9a452'; g.fillRect(0, 0, w, h); const q = rand(4); for (let j = 0; j < 1500; j++) { g.strokeStyle = ['#e6c778', '#a98336', '#d8b560'][j % 3]; const x = q() * w, y = q() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10, y + q() * 6 - 3); g.stroke(); } }), relief: 1.4}), place(new CylinderGeometry(.95, .95, 1.5, 18).rotateZ(Math.PI / 2), s, l, ground(s, l) + .9, r() * 3)); }

  /* ---------- Mobiliario de las calles ---------- */
  const post = (s, l) => { put(s, mat.dark, place(new CylinderGeometry(.085, .11, .95, 10), s, l, .62)); put(s, mat.metal, place(new TorusGeometry(.095, .02, 5, 12).rotateX(Math.PI / 2), s, l, .96)); put(s, mat.dark, place(new SphereGeometry(.1, 8, 6), s, l, 1.1)); };
  const bench = (s, l) => { const d = Math.sign(l); for (let i = 0; i < 4; i++) put(s, mat.wood, place(box(.11, .05, 1.9, 1), s, l + d * i * .13, .62)); for (let i = 0; i < 3; i++) put(s, mat.wood, place(box(.05, .11, 1.9, 1), s, l + d * (.46 + i * .03), .78 + i * .15)); for (const e of [-.75, .75]) { put(s, mat.dark, place(box(.5, .46, .07), s + e, l + d * .2, .4)); put(s, mat.dark, place(box(.06, .62, .07), s + e, l + d * .5, .86)); } };
  const bin = (s, l) => { put(s, mat.green, place(new CylinderGeometry(.24, .2, .72, 12), s, l, .68)); put(s, mat.dark, place(new CylinderGeometry(.27, .27, .07, 12), s, l, 1.06)); };
  const shade = (s, l, k) => { const a = mat.awnings[k % mat.awnings.length]; put(s, mat.wood, place(new CylinderGeometry(.035, .035, 2.5, 7), s, l, 1.35)); put(s, a, place(new ConeGeometry(1.45, .55, 8, 1, true), s, l, 2.65)); };
  const barrel = (s, l) => { put(s, mat.wood, place(new CylinderGeometry(.3, .3, .95, 14), s, l, .64)); put(s, mat.wood, place(new SphereGeometry(.35, 14, 6).scale(1, 1.2, 1), s, l, .64)); for (const y of [.4, .9]) put(s, mat.metal, place(new TorusGeometry(.335, .018, 5, 18).rotateX(Math.PI / 2), s, l, y)); };
  const bars = zone('bares'), plaza = zone('arizgoiti'), down = zone('lehendakari');
  for (let s = plaza.start + 8; s < bars.end - 4; s += 3.1) for (const d of [-1, 1]) if (Math.abs(at(s).curve) < .03) post(s, d * (at(s).half + .32));
  for (let s = plaza.start + 20; s < plaza.end - 10; s += 24) { bench(s, at(s).half + 1.7); bench(s + 12, -at(s).half - 1.7); bin(s + 3, at(s).half + 1.5); }
  for (let s = down.start + 14; s < down.end - 6; s += 30) { bench(s, -at(s).half - 2); bin(s + 2.2, -at(s).half - 1.7); bin(s + 15, at(s).half + 1.7); }
  for (let s = bars.start + 8, k = 0; s < bars.end - 8; s += 8.5, k++) { const c = at(s), d = Math.floor((s - bars.start) / 34) % 2 ? 1 : -1; if (Math.abs(c.curve) > .02) continue; if (k % 2) shade(s, -d * (c.half + 3.4), k); barrel(s + 2, -d * (c.half + 2.5)); if (k % 3 === 0) barrel(s + 2.8, -d * (c.half + 2.9)); }
  for (let s = 8; s < plaza.start; s += 3.4) post(s, -at(s).half - .35);
  return {wind};
}
