// La gente que anima, y Ainhoa, Borja y Lea esperando en el caserío.
import {BufferAttribute, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, Group, InstancedMesh, LatheGeometry, Mesh, MeshLambertMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, DoubleSide, SphereGeometry, TorusGeometry, Vector2, BoxGeometry, IcosahedronGeometry} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const paint = (g, tone) => { g = g.index ? g.toNonIndexed() : g; const c = new Color(tone), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const limb = (r0, r1, len, x, y, z, rz = 0, rx = 0) => new CylinderGeometry(r0, r1, len, 7).translate(0, -len / 2, 0).rotateX(rx).rotateZ(rz).translate(x, y, z);
// `up`: brazos en alto
function person({skin = '#d9a583', hair = '#2e211b', top, legs, skirt, scarf, vest, stripe, hat}, up) {
  const parts = [paint(new SphereGeometry(.115, 9, 8).scale(.92, 1.15, 1).translate(0, 1.6, 0), skin), paint(new SphereGeometry(.125, 9, 6, 0, 7, 0, 1.75).scale(.98, 1.1, 1.05).rotateX(-.35).translate(0, 1.63, -.012), hair), paint(new CapsuleGeometry(.165, .32, 3, 9).scale(1.1, 1, .72).translate(0, 1.22, 0), vest ?? top)];
  if (vest) parts.push(paint(new BoxGeometry(.13, .42, .05).translate(0, 1.27, .105), top));
  if (skirt) { parts.push(paint(new CylinderGeometry(.16, .34, .55, 12).translate(0, .82, 0), skirt), paint(limb(.055, .045, .55, .08, .58, 0), skin), paint(limb(.055, .045, .55, -.08, .58, 0), skin)); if (stripe) for (const y of [.62, .7]) parts.push(paint(new TorusGeometry(.345 - (y - .6) * .33, .014, 4, 14).rotateX(Math.PI / 2).translate(0, y, 0), stripe)); }
  else parts.push(paint(limb(.085, .06, .9, .09, .93, 0), legs), paint(limb(.085, .06, .9, -.09, .93, 0), legs));
  for (const d of [-1, 1]) { const a = up === 2 || up === 1 && d > 0 ? [d * 2.65, -.1] : [d * .25, -.35]; parts.push(paint(limb(.055, .042, .54, d * .2, 1.4, 0, a[0], a[1]), top)); const e = .56; parts.push(paint(new SphereGeometry(.05, 6, 5).translate(d * .2 + Math.sin(a[0]) * e, 1.4 - Math.cos(a[0]) * e, 0), skin)); }
  if (scarf) parts.push(paint(new ConeGeometry(.17, .2, 8).rotateX(Math.PI).translate(0, 1.41, .03), scarf));
  if (hat) parts.push(paint(new CylinderGeometry(.24, .26, .02, 14).translate(0, 1.71, 0), hat), paint(new CylinderGeometry(.11, .125, .12, 10).translate(0, 1.77, 0), hat));
  return mergeGeometries(parts);
}
export function buildCrowd(people, r, size, chunkAt) {
  const party = [{top: '#f4f0e6', vest: '#20242a', legs: '#23272d', scarf: '#b62f38'}, {top: '#f4f0e6', skirt: '#6a7f9c', stripe: '#1f2d42', scarf: '#f4f0e6', vest: '#8d98a6', hair: '#3a2519'}, {top: '#f4f0e6', vest: '#3b5a86', legs: '#2c3038', scarf: '#3b6fb0', hair: '#77573a'}, {top: '#f2ece0', skirt: '#a7353d', stripe: '#26201f', scarf: '#f4f0e6', vest: '#26282c', hair: '#251813'}];
  const wedding = [{top: '#2c3e50', vest: '#2c3e50', legs: '#26333f'}, {top: '#d9a583', vest: '#8fb3a2', skirt: '#8fb3a2', hair: '#3a2519'}, {top: '#d9a583', vest: '#d8a24a', skirt: '#d8a24a', hair: '#6a4427', hat: '#e7d3a4'}, {top: '#8a7f6e', vest: '#8a7f6e', legs: '#6f6657', hair: '#8c8379'}, {top: '#d9a583', vest: '#b65d6e', skirt: '#b65d6e', hair: '#221713'}];
  const time = {value: 0}, material = new MeshLambertMaterial({vertexColors: true, side: DoubleSide});
  material.onBeforeCompile = s => { s.uniforms.crowdTime = time; s.vertexShader = 'uniform float crowdTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7;transformed.y+=abs(sin(crowdTime*(5.+fract(ph)*2.)+ph))*.16*step(.3,fract(ph*.37));transformed.x+=sin(crowdTime*6.+ph)*.05*max(position.y-1.3,0.);'); };
  const models = [party, wedding].map(set => set.flatMap(o => [1, 2].map(up => person(o, up)))), groups = new Map(), dummy = new Object3D();
  for (const o of people) { const set = o.wedding ? 1 : 0, m = Math.floor(r() * models[set].length), k = `${set}-${m}-${Math.floor(o.s / size)}`; (groups.get(k) ?? groups.set(k, {g: models[set][m], s: o.s, list: []}).get(k)).list.push(o); }
  for (const {g, s, list} of groups.values()) { const mesh = new InstancedMesh(g, material, list.length); list.forEach((o, i) => { dummy.position.set(o.x, o.y, o.z); dummy.rotation.y = o.face + (r() - .5) * .7; dummy.scale.setScalar(.94 + r() * .16); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); }); mesh.computeBoundingSphere(); mesh.castShadow = true; chunkAt(s).add(mesh); }
  return {tick: t => { time.value = t; }};
}

/* ---------- Ainhoa, Borja y Lea ---------- */
const lathe = (points, seg = 32) => new LatheGeometry(points.map(([a, b]) => new Vector2(a, b)), seg);
export function buildCouple() {
  const m = (color, o = {}) => new MeshStandardMaterial({color, roughness: .75, ...o}), skin = m('#dca888', {roughness: .6}), gown = m('#fbf5ea', {roughness: .55, side: DoubleSide}), suit = m('#24384c'), hair = m('#2b1b14', {roughness: .5}), shirt = m('#fffdf7'), gold = m('#c8a05a', {metalness: .6, roughness: .35});
  const add = (to, g, mat, x = 0, y = 0, z = 0) => { const o = new Mesh(g, mat); o.position.set(x, y, z); o.castShadow = true; to.add(o); return o; };
  const arm = (to, mat, x, y, rz, rx) => { const a = new Group(); a.position.set(x, y, 0); a.rotation.set(rx, 0, rz); add(a, new CapsuleGeometry(.05, .46, 4, 10), mat, 0, -.27, 0); add(a, new SphereGeometry(.052, 10, 8), skin, 0, -.56, 0); to.add(a); return a; };
  const face = (h, lips) => { add(h, new SphereGeometry(.125, 24, 20), skin).scale.set(.9, 1.14, .96); for (const d of [-1, 1]) { add(h, new SphereGeometry(.0165, 10, 8), m('#fffaf2'), d * .043, .018, .108); add(h, new SphereGeometry(.0105, 8, 6), m('#2a1710'), d * .043, .017, .1195); add(h, new BoxGeometry(.04, .008, .01), hair, d * .043, .052, .112); add(h, new SphereGeometry(.022, 8, 6), skin, d * .114, 0, 0); } add(h, new ConeGeometry(.016, .045, 8), skin, 0, -.012, .122); const s = add(h, new TorusGeometry(.03, .0065, 6, 14, Math.PI), m(lips), 0, -.046, .108); s.rotation.z = Math.PI; };
  // Ainhoa
  const ainhoa = new Group(); add(ainhoa, lathe([[.62, 0], [.56, .12], [.42, .42], [.27, .78], [.155, 1.02], [.16, 1.1], [.185, 1.24], [.15, 1.36], [.0, 1.37]], 48), gown); add(ainhoa, new TorusGeometry(.157, .012, 8, 30), gold, 0, 1.03).rotation.x = Math.PI / 2; add(ainhoa, new CylinderGeometry(.045, .055, .14, 12), skin, 0, 1.43);
  add(ainhoa, new SphereGeometry(.15, 18, 10, 0, 7, 0, 1.2), skin, 0, 1.28).scale.set(1.15, .72, .75);
  const ha = new Group(); ha.position.set(0, 1.61, 0); ainhoa.add(ha); face(ha, '#b8434c');
  add(ha, new SphereGeometry(.138, 24, 16, 0, 7, 0, 1.85), hair, 0, .014, -.012).rotation.x = -.62; add(ha, new CapsuleGeometry(.1, .24, 6, 14), hair, 0, -.13, -.085).scale.set(1.15, 1, .6);
  const veil = new PlaneGeometry(.62, 1.5, 10, 14), v = veil.attributes.position; for (let i = 0; i < v.count; i++) { const k = .5 - v.getY(i) / 1.5; v.setXYZ(i, v.getX(i) * (.35 + k * 1.25), v.getY(i), -Math.cos(v.getX(i) * 4) * .12 - k * k * .45 + Math.sin(v.getX(i) * 26) * .012 * k); } veil.computeVertexNormals(); add(ha, veil, new MeshStandardMaterial({color: '#fffaf0', transparent: true, opacity: .55, side: DoubleSide, depthWrite: false}), 0, -.66, -.02).castShadow = false;
  for (let i = 0; i < 7; i++) add(ha, new SphereGeometry(.02, 7, 6), i % 2 ? gold : shirt, Math.sin((i - 3) * .42) * .125, .1 + Math.cos((i - 3) * .42) * .035, -.01);
  const wave1 = arm(ainhoa, skin, .18, 1.33, 2.5, 0); arm(ainhoa, skin, -.18, 1.33, -.35, -.5);
  // Borja
  const borja = new Group(); for (const d of [-1, 1]) { add(borja, new CapsuleGeometry(.082, .78, 4, 12), suit, d * .1, .5); add(borja, new SphereGeometry(.085, 12, 8), m('#1a1310', {roughness: .35}), d * .1, .05, .06).scale.set(.85, .6, 1.5); }
  add(borja, lathe([[.0, .82], [.2, .82], [.19, 1.02], [.235, 1.36], [.16, 1.47], [.06, 1.5]], 28), suit).scale.z = .68; add(borja, new ConeGeometry(.088, .4, 3), shirt, 0, 1.3, .118).rotation.set(Math.PI - .12, 0, 0); add(borja, new BoxGeometry(.036, .25, .02), m('#8fb3a2'), 0, 1.31, .165); add(borja, new IcosahedronGeometry(.03, 0), m('#f0dfc0'), .12, 1.35, .15);
  add(borja, new CylinderGeometry(.056, .062, .12, 12), skin, 0, 1.53); const hb = new Group(); hb.position.set(0, 1.715, 0); borja.add(hb); face(hb, '#a5584f');
  add(hb, new SphereGeometry(.135, 24, 14, 0, 7, 0, 1.5), hair, 0, .03, -.014).rotation.x = -.4; const beard = add(hb, new SphereGeometry(.127, 24, 14, 0, 7, 1.85, 1.3), hair, 0, .004, .008); beard.scale.set(.93, 1.16, 1); beard.rotation.x = -.16; add(hb, new CapsuleGeometry(.011, .055, 4, 8), hair, 0, -.032, .121).rotation.z = Math.PI / 2;
  const wave2 = arm(borja, suit, -.25, 1.4, -2.5, 0); arm(borja, suit, .25, 1.4, .3, -.3);
  // Lea, con su pañuelo rojo
  const lea = new Group(), fur = m('#a9642f'), pale = m('#e8cfae'); add(lea, new CapsuleGeometry(.11, .34, 5, 12), fur, 0, .4, 0).rotation.x = Math.PI / 2; for (const x of [-.06, .06]) for (const z of [-.17, .18]) { add(lea, new CylinderGeometry(.034, .024, .34, 8), fur, x, .18, z); add(lea, new SphereGeometry(.032, 8, 6), pale, x, .025, z + .012); }
  add(lea, new SphereGeometry(.1, 14, 10), fur, 0, .6, .3); add(lea, new ConeGeometry(.055, .15, 10), fur, 0, .58, .41).rotation.x = Math.PI / 2; add(lea, new SphereGeometry(.02, 8, 6), hair, 0, .6, .485); for (const d of [-1, 1]) { add(lea, new SphereGeometry(.05, 8, 8), fur, d * .09, .6, .28).scale.set(.35, 1.3, .8); add(lea, new SphereGeometry(.013, 6, 6), hair, d * .045, .63, .385); } add(lea, new ConeGeometry(.12, .17, 12), m('#b62f38'), 0, .46, .25).rotation.x = .5; const tail = add(lea, new CapsuleGeometry(.018, .24, 4, 8), fur, 0, .54, -.33); tail.rotation.x = -.8;
  ainhoa.position.x = -.42; borja.position.x = .48; lea.position.set(1.35, 0, .25); lea.rotation.y = -.25;
  const all = new Group(); all.add(ainhoa, borja, lea);
  return {all, tick(t) { wave1.rotation.z = 2.5 + Math.sin(t * 7) * .32; wave2.rotation.z = -2.5 + Math.sin(t * 6.4 + 1) * .3; ainhoa.position.y = Math.abs(Math.sin(t * 3.2)) * .05; borja.position.y = Math.abs(Math.sin(t * 3 + .8)) * .05; tail.rotation.z = Math.sin(t * 16) * .7; lea.position.y = Math.abs(Math.sin(t * 5)) * .06; }};
}
