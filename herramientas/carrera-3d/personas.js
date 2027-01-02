// Ainhoa, Borja y Lea, modelados a partir de sus fotos de fiestas de Basauri (public/historia/fotos/fiestas.jpg).
import {BoxGeometry, CapsuleGeometry, CircleGeometry, CylinderGeometry, DoubleSide, Group, MathUtils, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector3} from 'three';
import {canvas, rand} from './texturas.js';
import {createBody, dress, pose, skeletonOf, V, UP} from './figura.js';
const {lerp, clamp, smoothstep, damp} = MathUtils, bump = (x, y, sx, sy) => Math.exp(-(x * x) / (sx * sx) - (y * y) / (sy * sy));

/* ---------- Cabeza ---------- */
// (az, el) → punto de la cara. az = 0 mira al frente; las medidas van en radios de cabeza
function headShape(o) {
  return (az, el, out) => {
    const ce = Math.cos(el), x = Math.sin(az) * ce, y = Math.sin(el), z = Math.cos(az) * ce, low = Math.max(0, -y), f = Math.max(0, z);
    let px = x * .83 * (1 - o.jaw * smoothstep(low, .25, .95)), py = y * (y > 0 ? 1.02 : 1.08), pz = z * .95 + (z > 0 ? -.03 : -.06 * (1 - low)); const ax = Math.abs(px);
    pz += f * (.07 * bump(px, py + .98, .3, .2) - .055 * bump(ax - .31, py - .06, .17, .12) + .035 * bump(ax - .28, py - .29, .22, .09) + o.cheek * bump(ax - .42, py + .26, .24, .22) + .035 * bump(px, py + .46, .24, .14) - .03 * bump(px, py + .66, .2, .06));
    px += Math.sign(px) * f * o.cheek * .7 * bump(ax - .55, py + .22, .22, .26);
    pz += f * (o.nose * bump(px, py + .15, .1, .085) + o.nose * .62 * bump(px, py + .01, .07, .16) + .05 * bump(ax - .1, py + .17, .05, .05)); py -= f * .02 * bump(px, py + .15, .1, .08);
    return out.set(px, py, pz);
  };
}
const FACE = (x, y) => [.5 + x / 2.2, .5 + y / 2.4];
function paintFace(o) {
  return canvas(1024, 1024, (g, W, H) => {
    const X = v => (.5 + v / 2.2) * W, Y = v => (.5 - v / 2.4) * H, k = W / 2.2, soft = (x, y, r, c, sy = 1) => { g.save(); g.translate(X(x), Y(y)); g.scale(1, sy); const f = g.createRadialGradient(0, 0, 0, 0, 0, r * k); f.addColorStop(0, c); f.addColorStop(1, c.slice(0, 7) + '00'); g.fillStyle = f; g.fillRect(-r * k, -r * k, r * k * 2, r * k * 2); g.restore(); };
    g.fillStyle = o.skin; g.fillRect(0, 0, W, H); for (const d of [-1, 1]) { soft(d * .46, -.24, .3, '#d9624a55'); soft(d * .31, .1, .26, '#8a4a3340', .6); soft(d * .3, .17, .16, o.lid, .5); } soft(0, -.17, .15, '#cf5f4850'); soft(0, -.27, .13, '#7a3a2855', .35);
    if (o.beard) { const r = rand(5); for (let i = 0; i < 17000; i++) { const x = (r() - .5) * 1.9, y = -.2 - r() * .95, edge = -.2 - .34 * Math.max(0, 1 - Math.abs(x) / .62) * (Math.abs(x) > .2 ? 1 : .3); if (y > edge && !(Math.abs(x) < .36 && y < -.29 && y > -.36)) continue; g.strokeStyle = '#1d131059'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(x), Y(y)); g.lineTo(X(x + (r() - .5) * .02), Y(y - .03)); g.stroke(); } }
    // Cejas, pelo a pelo
    const r = rand(8); for (const d of [-1, 1]) for (let i = 0; i < 260; i++) { const t = r(), x = lerp(.12, .52, t), arch = o.brow.y + Math.sin(t * 2.5) * o.brow.arch - t * .02, w = o.brow.w * (1 - t * .55), y = arch + (r() - .5) * w; g.strokeStyle = o.hair + 'd0'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(X(d * x), Y(y)); g.lineTo(X(d * (x + .045)), Y(y + .022 - t * .05)); g.stroke(); }
    // Línea de pestañas
    for (const d of [-1, 1]) { g.strokeStyle = '#1c100c'; g.lineCap = 'round'; g.lineWidth = o.lash; g.beginPath(); for (let i = 0; i <= 14; i++) { const t = i / 14, x = .31 + Math.cos(Math.PI * (1 - t)) * .172, y = .055 + Math.sin(Math.PI * t) * .105 + (t > .9 ? .012 : 0); i ? g.lineTo(X(d * x), Y(y)) : g.moveTo(X(d * x), Y(y)); } g.stroke(); }
    // Sonrisa abierta: labios, dientes y comisuras
    const m = o.mouth, lip = (top, bottom) => { g.beginPath(); g.moveTo(X(-m.w), Y(m.y + m.up)); g.bezierCurveTo(X(-m.w * .45), Y(m.y + top), X(-m.w * .2), Y(m.y + top * .9), X(0), Y(m.y + top * .62)); g.bezierCurveTo(X(m.w * .2), Y(m.y + top * .9), X(m.w * .45), Y(m.y + top), X(m.w), Y(m.y + m.up)); g.bezierCurveTo(X(m.w * .6), Y(m.y + bottom), X(-m.w * .6), Y(m.y + bottom), X(-m.w), Y(m.y + m.up)); g.fill(); };
    g.fillStyle = m.lip; lip(.062, -.19); g.fillStyle = '#4a1216'; g.save(); g.translate(0, 0); const w = m.w; m.w = w * .86; lip(.012, -.125); g.save(); g.clip(); g.fillStyle = '#fbf6ec'; g.fillRect(X(-w), Y(m.y + .1), w * 2 * k, .145 * k); g.fillStyle = '#00000012'; for (let i = -5; i <= 5; i++) g.fillRect(X(i * .052), Y(m.y + .1), 2, .15 * k); g.restore(); m.w = w; g.restore();
    for (const d of [-1, 1]) { soft(d * (m.w + .03), m.y + m.up, .07, '#6d30206a'); g.strokeStyle = '#8a4a3455'; g.lineWidth = 6; g.beginPath(); g.moveTo(X(d * .2), Y(-.2)); g.quadraticCurveTo(X(d * .36), Y(-.27), X(d * (m.w + .1)), Y(m.y + .03)); g.stroke(); }
  }, {repeat: false});
}
const iris = tone => canvas(256, 256, (g, W) => { g.fillStyle = '#fbf8f2'; g.fillRect(0, 0, W, W); const c = W / 2, ring = (r, col) => { g.fillStyle = col; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill(); }; ring(66, '#24130c'); ring(61, tone); for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2; g.strokeStyle = i % 2 ? '#a86a3a90' : '#2c160d80'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(c + Math.cos(a) * 28, c + Math.sin(a) * 28); g.lineTo(c + Math.cos(a) * 58, c + Math.sin(a) * 58); g.stroke(); } ring(29, '#0b0605'); g.fillStyle = '#fff'; g.beginPath(); g.arc(c - 24, c - 26, 15, 0, 7); g.fill(); g.globalAlpha = .7; g.beginPath(); g.arc(c + 23, c + 23, 7, 0, 7); g.fill(); }, {repeat: false});
const strands = (base, tones, seed) => canvas(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rand(seed); for (let i = 0; i < 900; i++) { g.strokeStyle = tones[i % tones.length]; g.globalAlpha = .25 + r() * .4; g.lineWidth = .8 + r() * 2.4; const x = r() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + r() * 10 - 5, h * .3, x + r() * 14 - 7, h * .6, x + r() * 10 - 5, h); g.stroke(); } g.globalAlpha = 1; });

function addHead(body, o) {
  const at = body.bones.head[1], R = o.size, shape = headShape(o.shape), C = [0, at[1] + R * .86, at[2] + R * .1], place = q => { q.multiplyScalar(R); q.x += C[0]; q.y += C[1]; q.z += C[2]; return q; }, p = V(), seg = o.fine ? [80, 64] : [20, 14];
  const ang = (u, v) => [(u - .5) * Math.PI * 2, (v - .5) * -Math.PI];
  body.sheet('cara', ...seg, (u, v, q) => place(shape(...ang(u, v), q)), 'head', '#ffffff', (u, v) => { shape(...ang(u, v), p); return p.z > -.05 ? FACE(p.x, p.y) : [.02, .98]; });
  for (const d of [-1, 1]) {   // orejas
    const g = new SphereGeometry(.2, 16, 12).scale(.34, 1, .62); g.rotateY(d * -.35).rotateZ(d * -.12).translate(d * .82, -.04, -.1).scale(R, R, R).translate(...C); body.add('piel', g, 'head', o.skin);
    const inner = new TorusGeometry(.105, .03, 6, 14, 4.4).rotateZ(1).scale(.7, 1.15, 1).rotateY(d * 1.25).translate(d * .885, -.02, -.055).scale(R, R, R).translate(...C); body.add('piel', inner, 'head', o.skin);
  }
  return {C, R, shape, place, ang};
}
// Pelo y barba: la misma superficie de la cabeza, un poco por fuera
function shell(body, head, key, nu, nv, thick, tone) { const p = V(); body.sheet(key, nu, nv, (u, v, q) => { const [az, el] = head.ang(u, v); head.shape(az, el, q); p.copy(q).normalize(); q.addScaledVector(p, thick(az, Math.sin(el), q, el)); head.place(q); }, 'head', tone, (u, v) => [u * 5, v * 2]); }

/* ---------- Animación facial: ojos y párpados ---------- */
function addEyes(rig, head, o) {
  const bone = rig.map.head, off = new Vector3(...head.C).sub(new Vector3(...o.headAt)), eyes = [], lids = [], ball = new MeshPhysicalMaterial({map: iris(o.iris), roughness: .12, clearcoat: 1, clearcoatRoughness: .04}), lid = new MeshStandardMaterial({color: o.lidTone, roughness: .6}), dark = new MeshStandardMaterial({color: '#1a0f0b', roughness: .7}), r = head.R * .172;
  for (const d of [-1, 1]) { const g = new Group(); g.position.set(off.x + d * .31 * head.R, off.y + .055 * head.R, off.z + .715 * head.R); g.rotation.y = d * .1; bone.add(g);
    const geo = new SphereGeometry(r, 24, 18), uv = geo.attributes.uv, a = geo.attributes.position; for (let i = 0; i < uv.count; i++) { const z = a.getZ(i) / r; uv.setXY(i, z > 0 ? .5 + a.getX(i) / r * .5 : 0, z > 0 ? .5 + a.getY(i) / r * .5 : 0); } const e = new Mesh(geo, ball); g.add(e); eyes.push(e);
    const L = new Group(); L.add(new Mesh(new SphereGeometry(r * 1.06, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), lid)); const lash = new Mesh(new TorusGeometry(r * 1.07, r * o.lashW, 6, 22, Math.PI).rotateX(Math.PI / 2), dark); L.add(lash); g.add(L); lids.push(L); }
  return (look, closed) => { eyes.forEach((e, i) => { e.rotation.set(-look[1], look[0] - (i ? .1 : -.1), 0); }); for (const l of lids) l.rotation.x = lerp(-.62, .42, closed); };
}

const skinOf = (map, tone) => new MeshPhysicalMaterial({map, color: '#ffffff', vertexColors: !map, roughness: .56, sheen: .35, sheenRoughness: .5, sheenColor: '#ff9a78', side: DoubleSide});
const fabric = o => new MeshPhysicalMaterial({vertexColors: true, roughness: .86, sheen: .25, sheenRoughness: .8, sheenColor: '#ffffff', side: DoubleSide, ...o});
// Abarkas con calcetín blanco y cordones
function feet(body, d, h) { d.legs('ropa', '#f6f3ec', .55, 1.02, .98, .004); d.shoes('ropa', '#1d1a1a'); for (const n of ['L', 'R']) { const K = V(...body.bones['shin' + n][1]), F = V(...body.bones['foot' + n][1]); for (let i = 0; i < 4; i++) { const t = .55 + i * .11, c = K.clone().lerp(F, t), r = .0415 - i * .002; for (const e of [-1, 1]) body.add('ropa', new TorusGeometry(r, .0036, 5, 16).rotateX(Math.PI / 2 + e * .42).translate(c.x, c.y, c.z), 'shin' + n, '#1d1a1a'); } } }
// Pañuelo de fiestas: el rollo del cuello, el pico y el nudo
function scarf(body, h, r, tone, knot = .1) { const y = .842 * h, w = [['chest', .7], ['neck', .3]]; body.add('ropa', new TorusGeometry(r, .019, 9, 28).rotateX(Math.PI / 2 + .22).scale(1, 1.1, .95).translate(0, y + .004, .005), () => w, tone); body.add('ropa', new SphereGeometry(.021, 10, 8).scale(1, .9, .8).translate(.012, y - .028, knot), () => w, tone); for (const [dx, len] of [[-.03, .1], [.035, .085]]) body.tube('ropa', [{c: [0, y - .03, knot + .004], a: .01, b: .005}, {c: [dx * .7, y - .03 - len * .5, knot + .018], a: .021, b: .005}, {c: [dx * 1.35, y - .03 - len, knot + .014], a: .008, b: .004}].map(q => ({...q, w, t: tone, dir: UP})), 10); body.tube('ropa', [{c: [0, y + .012, -r - .01], a: .1, b: .012}, {c: [0, y - .06, -r - .045], a: .088, b: .01}, {c: [0, y - .15, -r - .055], a: .03, b: .008}, {c: [0, y - .175, -r - .052], a: .006, b: .005}].map(q => ({...q, w: [['chest', 1]], t: tone, dir: UP})), 14); }

/* ---------- Borja ---------- */
function makeBorja() {
  const h = 1.8, skin = '#dfa482', hair = '#17110f', body = createBody(skeletonOf({h, shoulder: .213, hip: .104})), d = dress(body, {h, shoulder: .213, hip: .108, waist: .172, depth: .128, belly: .03, armR: .057, legR: .083, neck: .066, seg: 30, handK: 1.08, tones: {skin, top: '#fbfaf5'}});
  body.tube('ropa', d.torso().slice(2), 32, {cap: [false, false], fine: 3});
  d.arms('ropa', '#fbfaf5', -.2, .72, .013); d.arms('piel', skin, .58, 1); d.handsUp(); d.neck();
  for (const n of ['L', 'R']) { const E = V(...body.bones['fore' + n][1]), H = V(...body.bones['hand' + n][1]), dir = H.clone().sub(E).normalize(); body.tube('ropa', [.3, .34, .46, .5].map((t, i) => ({c: E.clone().lerp(H, t).toArray(), a: i % 3 ? .066 : .058, b: i % 3 ? .066 : .058, w: [['fore' + n, 1]], t: '#f1efe8', dir})), 18); }   // mangas remangadas
  // Chaleco negro abierto, con su chapa; faja roja con flecos; pantalón oscuro
  const vest = d.torso(.0135).slice(2, 11).map((r, i) => ({...r, t: '#17181b', gap: [.3, .26, .22, .22, .25, .31, .4, .5, .66][i]})); body.tube('ropa', vest, 48, {cap: [false, false], fine: 3});
  body.add('ropa', new CylinderGeometry(.043, .043, .008, 24).rotateX(Math.PI / 2).rotateY(.5).translate(.105, .7 * h, .158), 'chest', '#e7d9ae'); body.add('ropa', new CylinderGeometry(.028, .028, .01, 20).rotateX(Math.PI / 2).rotateY(.5).translate(.106, .7 * h, .159), 'chest', '#b9854a');
  const hipTone = d.torso(.016).slice(0, 5).map(r => ({...r, t: '#26272c'})); body.tube('ropa', hipTone, 28, {cap: [true, false], fine: 2}); d.legs('ropa', '#26272c', -.1, .7, 1, .008); feet(body, d, h);
  body.tube('ropa', d.torso(.021).slice(2, 5).map((r, i) => ({...r, t: '#b5202c'})), 28, {cap: [false, false], fine: 3}); for (let i = 0; i < 7; i++) body.tube('ropa', [[0, .008], [-.1, .008], [-.23, .006], [-.25, .003]].map(([y, r]) => ({c: [-.155 - i * .004, .555 * h + y, .075 + i * .011 + y * .04], a: r, b: r, w: [['hips', 1]], t: '#c4232f', dir: UP})), 6);
  scarf(body, h, .083, '#cf2430', .108);
  const o = {fine: true, size: .137, skin, shape: {jaw: .1, cheek: .07, nose: .25}}, head = addHead(body, o), r = rand(3), noise = (a, b) => Math.sin(a * 23 + b * 17) * Math.sin(a * 9 - b * 31);
  // Pelo corto hacia arriba y barba cerrada
  const line = az => { const a = Math.abs(az); return a < .62 ? .6 + a * .04 : a < 1.12 ? lerp(.62, .12, smoothstep(a, .62, 1.0)) : a < 1.38 ? lerp(.12, .02, smoothstep(a, 1.12, 1.3)) : a < 1.9 ? lerp(.02, .2, smoothstep(a, 1.36, 1.5)) - smoothstep(a, 1.7, 1.9) * .35 : lerp(-.15, -.52, smoothstep(a, 1.9, 2.4)); };
  shell(body, head, 'pelo', 110, 80, (az, y) => { const t = smoothstep(y, line(az) - .02, line(az) + .1), top = smoothstep(y, .45, .85), front = Math.max(0, Math.cos(az)); return t * (.055 + top * (.075 + front * .07)) - .035 + t * noise(az * 2, y * 4) * (.008 + top * .018); }, hair);
  shell(body, head, 'barba', 110, 90, (az, y, q) => { const a = Math.abs(az), x = Math.abs(q.x), yy = q.y; if (q.z < -.2 || a > 1.5) return -.05; const cheek = lerp(-.3, -.02, smoothstep(x, .5, .84)) - .05 * bump(x - .5, 0, .16, 1), low = a < 1.45 ? 1 : 0, edge = smoothstep(cheek + .06 - yy, 0, .09) * smoothstep(1.46 - a, 0, .14) * low, mouth = bump(x, yy + .42, .32, .125), lipGap = bump(x, yy + .56, .13, .035) * .45; return -.03 + .07 * edge * clamp(1 - mouth * 1.7, 0, 1) * (1 - lipGap) + edge * noise(az * 3, y * 5) * .006 - (x < .1 && yy > -.27 ? .05 : 0); }, hair);
  // Gafas de sol en la cabeza
  const G = head.R; for (const e of [-1, 1]) { body.add('lente', new SphereGeometry(.27, 18, 12).scale(1.05, .78, .22).rotateX(-.62).rotateY(e * .2).translate(e * .3, .86, .67).scale(G, G, G).translate(...head.C), 'head'); body.add('montura', new TorusGeometry(.265, .026, 7, 24).scale(1.06, .8, 1).rotateX(-.62).rotateY(e * .2).translate(e * .3, .86, .68).scale(G, G, G).translate(...head.C), 'head', '#141416'); body.add('montura', new BoxGeometry(.035, .05, .95).rotateX(.42).translate(e * .74, .62, .18).scale(G, G, G).translate(...head.C), 'head', '#141416'); }
  const lens = canvas(128, 64, (g, w, hh) => { const f = g.createLinearGradient(0, 0, w, hh); ['#ff5f4e', '#ffb13d', '#61d8a0', '#3aa7ff', '#8a4bff'].forEach((c, i) => f.addColorStop(i / 4, c)); g.fillStyle = f; g.fillRect(0, 0, w, hh); });
  const face = paintFace({skin, hair, lid: '#a8654a38', beard: true, brow: {y: .285, arch: .03, w: .1}, lash: 7, mouth: {w: .26, y: -.4, up: .06, lip: '#c06c5f'}});
  const rig = body.build({ropa: fabric(), piel: skinOf(null, skin), cara: skinOf(face), pelo: new MeshStandardMaterial({map: strands('#5a5048', ['#2a2420', '#8a7a6c', '#1a1512'], 3), vertexColors: true, roughness: .62}), barba: new MeshStandardMaterial({color: '#221916', roughness: .85}), lente: new MeshPhysicalMaterial({map: lens, metalness: .75, roughness: .08, clearcoat: 1, emissive: '#402010', emissiveIntensity: .25}), montura: new MeshStandardMaterial({color: '#141416', roughness: .3})});
  const eyes = addEyes(rig, head, {headAt: body.bones.head[1], iris: '#4a2a18', lidTone: '#cf9272', lashW: .045}); return {rig, eyes, h};
}

/* ---------- Ainhoa ---------- */
function makeAinhoa() {
  const h = 1.66, skin = '#e3aa88', hair = '#2a1a13', grey = '#8d929b', body = createBody(skeletonOf({h, shoulder: .168, hip: .094, hair: true})), d = dress(body, {h, shoulder: .168, hip: .104, waist: .118, depth: .096, bust: .032, armR: .043, legR: .07, neck: .048, seg: 30, handK: .92, tones: {skin, top: grey}});
  // Blusón gris, suelto por abajo
  const t = d.torso(.012).slice(2); body.tube('ropa', t, 34, {cap: [false, false], fine: 3}); body.tube('ropa', [[.62, .0, 0], [.56, .018, .0], [.5, .036, 0], [.455, .046, 0]].map(([y, g], i) => ({c: [0, y * h, .004], a: .128 + g * 1.25, b: .112 + g, k: a => 1 + Math.sin(a * 13) * .016 * i, w: a => [['hips', .8], [i > 1 ? Math.sin(a) > 0 ? 'legL' : 'legR' : 'spine', .2]], t: i === 3 ? '#737882' : grey, dir: UP})), 44, {cap: [false, false]});
  d.arms('ropa', grey, -.2, .86, .014); for (const n of ['L', 'R']) { const E = V(...body.bones['fore' + n][1]), H = V(...body.bones['hand' + n][1]), dir = H.clone().sub(E).normalize(); body.tube('ropa', [.62, .66, .8, .84].map((v, i) => ({c: E.clone().lerp(H, v).toArray(), a: i % 3 ? .05 : .04, b: i % 3 ? .05 : .04, w: [['fore' + n, 1]], t: '#7d828c', dir})), 16); }
  for (let i = 0; i < 5; i++) body.add('ropa', new SphereGeometry(.0075, 8, 6).translate(0, (.79 - i * .048) * h, .118 + (i === 1 || i === 2 ? .03 : i === 0 ? .008 : .018)), (x, y) => d.W(y), '#3c4048');
  d.arms('piel', skin, .7, 1); d.handsUp(); d.neck(); d.skirtAt('ropa', '#262c3c', .5, .27, .085, '#a82a34'); d.legs('piel', skin, .4, .7); feet(body, d, h); scarf(body, h, .066, '#f7f4ec', .088);
  for (const [x, y, c] of [[.07, .735, '#d9473d'], [.05, .7, '#f0c53f'], [.085, .7, '#3f8f5a']]) body.add('ropa', new CylinderGeometry(.013, .013, .006, 16).rotateX(Math.PI / 2).rotateY(.3).translate(x, y * h, .131), 'chest', c);   // chapas
  for (const n of ['L', 'R']) { const H = V(...body.bones['hand' + n][1]); }
  const o = {fine: true, size: .129, skin, shape: {jaw: .26, cheek: .085, nose: .2}}, head = addHead(body, o);
  for (const e of [-1, 1]) body.add('oro', new TorusGeometry(.135, .016, 7, 24).rotateY(.35 * e).translate(e * .86, -.36, -.03).scale(head.R, head.R, head.R).translate(...head.C), 'head');
  // Melena larga y lisa con raya en medio
  const line = az => { const a = Math.abs(az); return a < .95 ? lerp(.64, .5, smoothstep(a, .1, .95)) : lerp(.5, -.75, smoothstep(a, .95, 1.3)); };
  shell(body, head, 'pelo', 110, 80, (az, y, q) => { const a = smoothstep(y, line(az) - .02, line(az) + .09), part = Math.exp(-((q.x / .035) ** 2)) * (q.z > -.35 ? 1 : 0); return a * (.1 + .035 * Math.sin(Math.abs(az) * 1.3) - part * .055 + Math.sin(az * 46) * .0035) - .035; }, hair);
  const C = head.C, R = head.R, prof = [[.35, .9, .86], [-.1, 1.02, .95], [-.55, 1.04, .93], [-1, .98, .84], [-1.45, .93, .78], [-1.95, 1.06, .84], [-2.5, 1.1, .88], [-3.05, 1.06, .88], [-3.6, .94, .84]], look = (t, j) => { const f = t * (prof.length - 1), i = Math.min(prof.length - 2, Math.floor(f)), k = f - i, s = k * k * (3 - 2 * k); return lerp(prof[i][j], prof[i + 1][j], s); };
  body.sheet('melena', 96, 34, (u, v, q) => { const a = lerp(1.02, Math.PI * 2 - 1.02, u), edge = Math.min(u, 1 - u) * 2, front = 1 - smoothstep(edge, 0, .36), y = look(v, 0) * (1 - v * .09 * (Math.sin(u * 61) * .35 + Math.sin(u * 23) * .5)), rx = look(v, 1) * (1 - front * .12 * smoothstep(v, .3, .8)) + Math.sin(u * 150) * .012 + Math.sin(u * 37 + v * 4) * .022 * v, rz = look(v, 2) + Math.sin(u * 130) * .012, drape = smoothstep(v, .3, .62) * (1 - smoothstep(edge, .34, .5)), side = Math.sin(a) > 0 ? 1 : -1, k = edge / .42, back = -(1 - front) * smoothstep(v, .4, .7) * .12; q.set(Math.sin(a) * rx, y, Math.cos(a) * rz - .1 + back); q.x = lerp(q.x, side * (lerp(.46, 1.2, k) - .1 * smoothstep(v, .7, 1)) + Math.sin(u * 150) * .012, drape); q.z = lerp(q.z, lerp(.9, .35, k * k) + .1 * Math.sin(k * 3.1) + .1 * smoothstep(v, .62, .85) + Math.sin(u * 210) * .012, drape); q.multiplyScalar(R); q.x += C[0]; q.y += C[1]; q.z += C[2]; }, (u, v) => { const edge = Math.min(u, 1 - u) * 2, t = smoothstep(v, .15, .55), low = smoothstep(v, .55, 1); return v < .35 ? [['head', 1 - t + .001], ['hair1', t]] : edge < .4 ? [['hair1', 1 - low * .5], ['chest', low * .6 + .15]] : [['hair1', 1 - low + .001], ['hair2', low]]; }, hair, (u, v) => [u * 3, v]);
  const face = paintFace({skin, hair, lid: '#9a5c4a50', brow: {y: .275, arch: .05, w: .062}, lash: 13, mouth: {w: .29, y: -.42, up: .075, lip: '#c4555a'}}), streaks = strands('#9a8a80', ['#5a4a42', '#d8c4b2', '#6e5a50', '#3c2f2a'], 7);
  const rig = body.build({ropa: fabric(), piel: skinOf(null, skin), cara: skinOf(face), pelo: new MeshPhysicalMaterial({map: streaks, vertexColors: true, roughness: .42, sheen: .5, sheenColor: '#8a5a3c', sheenRoughness: .35}), melena: new MeshPhysicalMaterial({map: streaks, vertexColors: true, roughness: .42, sheen: .5, sheenColor: '#8a5a3c', sheenRoughness: .35, side: DoubleSide}), oro: new MeshStandardMaterial({color: '#e0b45c', metalness: .95, roughness: .2})});
  const eyes = addEyes(rig, head, {headAt: body.bones.head[1], iris: '#3d2213', lidTone: '#c98d72', lashW: .075}); return {rig, eyes, h};
}

/* ---------- Lea ---------- */
function makeLea() {
  const fur = '#b56a30', light = '#f3e4cf', b = {body: [null, [0, .42, 0]], neck: ['body', [0, .5, .2]], head: ['neck', [0, .66, .31]], tail1: ['body', [0, .48, -.27]], tail2: ['tail1', [0, .53, -.39]], tail3: ['tail2', [0, .61, -.47]]};
  for (const [n, x, z] of [['FL', .065, .17], ['FR', -.065, .17], ['BL', .07, -.2], ['BR', -.07, -.2]]) { const front = n[0] === 'F'; b['up' + n] = ['body', [x, .4, z]]; b['lo' + n] = ['up' + n, [x, .22, z + (front ? -.01 : -.05)]]; b['paw' + n] = ['lo' + n, [x, .035, z + .0]]; }
  const body = createBody(b), R = (c, a, bb, w, t = fur, dir) => ({c, a, b: bb, w: typeof w === 'string' ? [[w, 1]] : w, t, dir}), Z = new Vector3(0, 0, 1);
  body.tube('pelo', [R([0, .46, -.3], .035, .045, 'body', fur, Z), R([0, .445, -.25], .082, .095, 'body', fur, Z), R([0, .445, -.14], .085, .095, 'body', fur, Z), R([0, .43, 0], .09, .105, 'body', fur, Z), R([0, .415, .12], .1, .128, 'body', fur, Z), R([0, .43, .2], .092, .115, 'body', fur, Z), R([0, .47, .25], .06, .07, [['body', .7], ['neck', .3]], fur, Z)], 20);
  body.tube('pelo', [R([0, .43, .17], .078, .09, 'body'), R([0, .52, .22], .066, .07, [['body', .5], ['neck', .5]]), R([0, .61, .28], .052, .056, 'neck'), R([0, .67, .31], .05, .05, [['neck', .5], ['head', .5]])], 16);
  body.add('pelo', new SphereGeometry(.075, 20, 16).scale(.94, .88, 1.05).translate(0, .7, .33), 'head', fur); body.tube('pelo', [R([0, .692, .36], .05, .048, 'head', fur, Z), R([0, .68, .42], .034, .032, 'head', fur, Z), R([0, .674, .475], .025, .024, 'head', '#c98a52', Z), R([0, .672, .5], .016, .016, 'head', '#c98a52', Z)], 14);
  body.add('pelo', new SphereGeometry(.06, 12, 10).scale(.75, 1.5, .35).rotateX(-.3).translate(0, .41, .285), 'body', light);
  for (const e of [-1, 1]) { body.tube('pelo', [R([e * .045, .745, .3], .03, .009, 'head'), R([e * .078, .75, .29], .036, .008, 'head'), R([e * .1, .715, .3], .03, .007, 'head'), R([e * .104, .675, .315], .012, .005, 'head')], 10); body.add('negro', new SphereGeometry(.0125, 12, 10).translate(e * .036, .712, .392), 'head', '#1a0d08'); body.add('negro', new SphereGeometry(.0035, 6, 5).translate(e * .036 + .004, .717, .403), 'head', '#ffffff'); }
  body.add('negro', new SphereGeometry(.0165, 12, 10).scale(1.1, .85, .9).translate(0, .684, .503), 'head', '#1d1412'); body.tube('negro', [R([0, .655, .44], .013, .004, 'head', '#d96a72', Z), R([0, .648, .475], .015, .004, 'head', '#e07880', Z), R([0, .636, .497], .01, .003, 'head', '#e07880', Z)], 8);
  for (const n of ['FL', 'FR', 'BL', 'BR']) { const A = b['up' + n][1], K = b['lo' + n][1], F = b['paw' + n][1], front = n[0] === 'F'; body.tube('pelo', [R([A[0] * .8, A[1] + .05, A[2]], front ? .04 : .05, front ? .05 : .07, 'body'), R([A[0], A[1] - .05, A[2]], front ? .032 : .042, front ? .038 : .055, 'up' + n), R([K[0], K[1] + .03, K[2]], .023, .026, [['up' + n, .7], ['lo' + n, .3]]), R([K[0], K[1] - .03, K[2] + .01], .02, .022, 'lo' + n), R([F[0], .1, F[2] - .005], .0165, .018, 'lo' + n, '#d9a878'), R([F[0], .05, F[2]], .0175, .019, [['lo' + n, .5], ['paw' + n, .5]], light)], 12); body.add('pelo', new SphereGeometry(.028, 12, 8).scale(.9, .7, 1.35).translate(F[0], .02, F[2] + .018), 'paw' + n, light); }
  body.tube('pelo', [R([0, .47, -.25], .022, .022, 'body'), R([0, .485, -.3], .019, .019, 'tail1'), R([0, .53, -.39], .016, .016, [['tail1', .5], ['tail2', .5]]), R([0, .6, -.465], .014, .014, [['tail2', .5], ['tail3', .5]]), R([0, .67, -.5], .012, .012, 'tail3', light), R([0, .71, -.505], .005, .005, 'tail3', light)], 10);
  const ring = new TorusGeometry(.073, .014, 8, 22).rotateX(Math.PI / 2 - .55).translate(0, .545, .232); body.add('tela', ring, 'neck', '#cf2430'); body.tube('tela', [R([0, .55, .297], .07, .01, 'neck'), R([0, .48, .318], .05, .012, [['neck', .5], ['body', .5]]), R([0, .41, .312], .006, .005, 'body')].map(r => ({...r, t: '#cf2430', dir: UP})), 14);
  const rig = body.build({pelo: new MeshPhysicalMaterial({vertexColors: true, roughness: .75, sheen: .6, sheenRoughness: .5, sheenColor: '#ffc98a', side: DoubleSide}), negro: new MeshStandardMaterial({vertexColors: true, roughness: .18}), tela: fabric()});
  return {rig};
}

/* ---------- La escena de la puerta ---------- */
export function buildCouple() {
  const a = makeAinhoa(), b = makeBorja(), lea = makeLea(), all = new Group(); a.rig.root.position.set(-.33, 0, 0); a.rig.root.rotation.y = .12; b.rig.root.position.set(.36, 0, -.03); b.rig.root.rotation.y = -.1; lea.rig.root.position.set(1.16, 0, .28); lea.rig.root.rotation.y = -.35; all.add(a.rig.root, b.rig.root, lea.rig.root);
  // Cada postura es un objetivo; los muelles llevan el cuerpo de una a otra sin saltos
  const state = new Map(), soft = (key, goal, k, dt) => { const s = state.get(key); if (!s || dt <= 0) { state.set(key, {x: [...goal], v: goal.map(() => 0)}); return state.get(key).x; } for (let i = 0; i < goal.length; i++) { const n = Math.max(1, Math.ceil(dt * 90)), q = dt / n; for (let j = 0; j < n; j++) { s.v[i] += ((goal[i] - s.x[i]) * k * k - s.v[i] * 1.55 * k) * q; s.x[i] += s.v[i] * q; } } return s.x; };
  let before = null, blinkA = 1, blinkB = 2.4;
  return {all, tick(t, arrived = -1) {   // `arrived`: segundos desde la llegada, o negativo si aún esperan
    const dt = before === null ? 0 : clamp(t - before, 0, .1); before = t; const party = arrived >= 0 && arrived < 3.1, hug = arrived >= 3.1, S = Math.sin, breathe = S(t * 1.9);
    const act = (who, o, key, d, ph, cheer) => {   // d = 1: su brazo libre es el izquierdo
      const h = o.h, sway = S(t * 1.15 + ph), beat = party ? Math.abs(S(t * 5.4 + ph)) : 0, jump = party ? Math.max(0, S(t * 5.4 * 2 + ph)) * .11 : 0, free = d > 0 ? 'L' : 'R', other = d > 0 ? 'R' : 'L', R = o.reach;
      const wave = [d * (o.w + .25 + S(t * 6.2 + ph) * .1), (.41 + S(t * 6.2 + ph + 1) * .025) * R, .16], rest = [-d * (o.w + .06 + S(t * 1.15 + ph) * .006), -.3 * R + breathe * .004, .07], up = [d * (o.w + .15 + S(t * 5.4 + ph) * .06), (.63 - beat * .12) * R, .1 + S(t * 5.4) * .05], up2 = [-d * (o.w + .15 - S(t * 5.4 + ph) * .06), (.61 - beat * .14) * R, .12];
      const hip = soft(key + 'hip', [sway * .024 + (hug ? -d * .035 : 0), (party ? -.035 - beat * .03 : -.012) + jump, 0, party ? S(t * 5.4 + ph) * .12 : sway * .05, -sway * .035], party ? 26 : 9, dt), chest = soft(key + 'chest', [.02 + breathe * .012 - (party ? .1 : 0), hip[3] * -.6 + (hug ? -d * .1 : 0), sway * .05 + (hug ? d * .05 : 0)], 10, dt), head = soft(key + 'head', [party ? -.14 : -.02 + S(t * .9 + ph) * .03, S(t * .53 + ph) * .12 + (hug ? -d * (.18 + S(t * .7) * .16) : 0), -sway * .07 + (hug ? d * .1 : 0) + S(t * 2.1 + ph) * .02], 7, dt);
      const fa = soft(key + 'free', party ? up : wave, party ? 20 : 15, dt), oa = soft(key + 'other', party ? up2 : hug ? o.hug : o.rest ?? rest, party ? 20 : 9, dt), lift = soft(key + 'lift', [.3, party ? .3 : hug ? o.lift : 0], 9, dt), flap = S(t * 6.2 + ph - .6) * .38;
      const foot = n => { const s = n === 'L' ? 1 : -1, tip = jump > .012 ? .45 : 0, y = .048 * h + Math.max(0, hip[1] + .0) * .95; return [s * (o.hip + .025) + (n === free ? d * .02 : 0), y + (tip ? .015 : 0), n === free ? .05 : -.02, tip, s * .22]; };
      pose(who.rig, {hips: [hip[0], hip[1], hip[2]], turn: hip[3], tilt: [0, hip[4]], chest, head, [free]: {at: fa, pole: party ? [d, -.2, -.4] : [d * .9, -.75, -.25], hand: [0, 0, party ? 0 : flap]}, [other]: {at: oa, pole: hug ? o.hugPole : [-d * .6, -.1, -1], hand: [0, 0, 0]}, ['lift' + free]: lift[0], ['lift' + other]: lift[1], footL: foot('L'), footR: foot('R')});
      return {head, hip, chest};
    };
    // En el abrazo, el brazo de Borja pasa por los hombros de Ainhoa y el de ella por su espalda
    const pa = act(a, {h: a.h, w: .17, hip: .094, reach: .93, hug: [.34, -.06, -.19], hugPole: [.3, -.8, -.6], lift: .05}, 'a', -1, 0), pb = act(b, {h: b.h, w: .215, hip: .104, reach: 1, hug: [-.52, .1, -.14], hugPole: [-.2, .2, -1], lift: .18}, 'b', 1, 1.7);
    const hair = soft('hair', [pa.head[0] * -.5 + (pa.hip[1]) * -1.2, pa.head[1] * -.35, -pa.head[2] * .7 + S(t * 1.6) * .03], 8, dt), m = a.rig.map; m.hair1.rotation.set(hair[0], hair[1], hair[2]); m.hair2.rotation.set(hair[0] * .6 + S(t * 2.1) * .025, hair[1] * .5, hair[2] * .8);
    if (t > blinkA + .16) blinkA = t + 1.6 + Math.random() * 2.8; if (t > blinkB + .16) blinkB = t + 1.8 + Math.random() * 3; const lid = (at, base) => t > at ? Math.max(base, S(clamp((t - at) / .16, 0, 1) * Math.PI)) : base, ax = hug ? .22 : S(t * .5) * .1;
    a.eyes([ax - pa.head[1] * .5, .02], lid(blinkA, party ? .3 : .12)); b.eyes([(hug ? -.2 : S(t * .47 + 1) * .1) - pb.head[1] * .5, -.02], lid(blinkB, party ? .36 : .2));
    // Lea: mueve el rabo, ladea la cabeza y salta cuando llegan
    const L = lea.rig, l = L.map, hop = (party ? 1 : .0) * Math.max(0, S(t * 9)) * .13, sit = soft('lea', [hop, S(t * .8) * .3 + (party ? 0 : .2), S(t * 1.3) * .14, party ? -.16 * S(t * 9 + .8) : 0], 18, dt), wag = S(t * (party ? 21 : 13)); l.body.position.y = L.rest.body.y + sit[0] + S(t * 4.2) * .004; l.body.rotation.set(sit[3], wag * .05, 0); l.neck.rotation.set(-.05 + S(t * 4.2) * .012, sit[1] * .4, 0); l.head.rotation.set(.04, sit[1] * .6, sit[2]); l.tail1.rotation.set(-.1, wag * .5, 0); l.tail2.rotation.set(0, S(t * (party ? 21 : 13) - .7) * .55, 0); l.tail3.rotation.set(0, S(t * (party ? 21 : 13) - 1.4) * .5, 0);
    for (const n of ['FL', 'FR', 'BL', 'BR']) { const k = clamp(sit[0] * 5, 0, .7), f = n[0] === 'F' ? 1 : -1; l['up' + n].rotation.x = -f * k * .7 - sit[3]; l['lo' + n].rotation.x = f * k * 1.1; l['paw' + n].rotation.x = -f * k * .3; }
  }};
}
