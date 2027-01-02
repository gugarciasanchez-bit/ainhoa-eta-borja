// Los regalos del camino y lo que llevan dentro. Cada objeto sale de algo de Ainhoa y Borja: la nieve, Lea, la caravana Celeste,
// el cine, el colegio, las fiestas, los superhéroes y la galaxia.
import {AdditiveBlending, BufferAttribute, BoxGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, IcosahedronGeometry, Mesh, MeshStandardMaterial, MeshBasicMaterial, PerspectiveCamera, Scene, DirectionalLight, HemisphereLight, Shape, SphereGeometry, TorusGeometry, WebGLRenderTarget, Box3, Vector3} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeLea} from './personas.js';
import {sharp} from './karts.js';
const tint = (g, tone, k = 1) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const c = new Color(tone).multiplyScalar(k), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g; };
const slab = (w, h, d, x, y, z, r = .03) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)).translate(x, y, z), drum = (r, h, x, y, z, r2 = r, n = 20) => new CylinderGeometry(r2, r, h, n).translate(x, y, z), ball = (r, x, y, z, n = 14) => new SphereGeometry(r, n, n * .7 | 0).translate(x, y, z);

export const objects = {
  nieve: {name: 'Bola de nieve', about: 'Se lanza hacia delante y deja patinando a quien pille.'},
  lea: {name: 'Lea', about: 'Sale corriendo a por el kart que llevas delante.'},
  tintero: {name: 'Tintero', about: 'Deja una mancha detrás. Quien la pise, resbala.'},
  cohete: {name: 'Cohete de fiestas', about: 'Un acelerón. A veces vienen tres.'},
  escudo: {name: 'Escudo de héroe', about: 'Te protege del primer golpe.'},
  espada: {name: 'Espada de luz', about: 'Corres más y apartas a quien toques.'},
  claqueta: {name: '¡Corten!', about: 'Los demás se quedan a cámara lenta.'},
  celeste: {name: 'Celeste', about: 'La caravana te lleva sola y a toda velocidad.'},
};
function heartGeometry(size = 1) { const s = new Shape(); s.moveTo(0, -.52); s.bezierCurveTo(-.25, -.28, -.62, -.02, -.56, .28); s.bezierCurveTo(-.5, .56, -.14, .58, 0, .28); s.bezierCurveTo(.14, .58, .5, .56, .56, .28); s.bezierCurveTo(.62, -.02, .25, -.28, 0, -.52); return new ExtrudeGeometry(s, {depth: .1, bevelEnabled: true, bevelThickness: .13, bevelSize: .09, bevelSegments: 5, curveSegments: 12}).translate(0, 0, -.05).scale(size, size, size); }

// Modelos. Se apoyan en y = 0, con el frente hacia +z
function snowball() { const g = new IcosahedronGeometry(.48, 4), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 1 + .05 * Math.sin(x * 15 + y * 9) * Math.cos(z * 14) + .035 * Math.sin(y * 31 + z * 23); a.setXYZ(i, x * k, y * k + .5, z * k); } g.computeVertexNormals(); return tint(g, '#f4faff'); }
function inkwell() {
  const s = new Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 1.05 + .2 * Math.sin(a * 3 + 1) + .13 * Math.sin(a * 7) + .07 * Math.sin(a * 11 + 2); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const pool = new ExtrudeGeometry(s, {depth: .01, bevelEnabled: true, bevelThickness: .03, bevelSize: .05, bevelSegments: 3}).rotateX(-Math.PI / 2).translate(0, .03, 0), tip = g => g.rotateZ(1.35).rotateY(.5).translate(.3, .34, 0);
  return mergeGeometries([tint(pool, '#14224d'), ...[[slab(.56, .46, .56, 0, 0, 0, .12), '#2f6f9d'], [drum(.15, .16, 0, .29, 0), '#2f6f9d'], [drum(.2, .09, 0, .38, 0), '#e0b45c'], [slab(.4, .26, .01, 0, 0, .285), '#f6efdc']].map(([g, c]) => tint(tip(g), c))]);
}
function rocket() {
  const t = [[drum(.17, .62, 0, .95, 0), '#d22b36'], [drum(.175, .1, 0, 1.16, 0), '#fff6e6'], [drum(.175, .1, 0, .9, 0), '#fff6e6'], [drum(.175, .05, 0, .67, 0), '#e0b45c'], [new ConeGeometry(.24, .36, 20).translate(0, 1.43, 0), '#2f8f5b'], [drum(.022, 1.15, .14, .38, 0), '#b98d55'], [drum(.012, .16, 0, .57, 0), '#3a3128']];
  for (let i = 0; i < 5; i++) { const a = i * 1.257; t.push([ball(.035, Math.cos(a) * .05, .47 - (i % 2) * .07, Math.sin(a) * .05, 8), '#ffc44d']); } return mergeGeometries(t.map(([g, c]) => tint(g, c)));
}
function clapper() {
  const t = [[slab(1.25, .82, .09, 0, .42, 0), '#1d2126'], [slab(1.25, .15, .11, 0, .93, 0, .02), '#f4f0e6']]; const bar = []; for (let i = 0; i < 5; i++) { const s = g => g.applyMatrix4({elements: [1, 0, 0, 0, .5, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]}); t.push([s(new BoxGeometry(.13, .152, .112)).translate(-.5 + i * .25, .93, 0), '#1d2126']); bar.push([new BoxGeometry(.13, .152, .112).translate(.12 + i * .25, 0, 0), '#1d2126']); }
  bar.push([slab(1.25, .15, .11, .62, 0, 0, .02), '#f4f0e6']); for (const [g, c] of bar) t.push([g.rotateZ(.42).translate(-.62, 1.06, 0), c]);
  for (const [w, y] of [[1, .62], [1, .42], [1, .22]]) t.push([new BoxGeometry(w, .025, .1).translate(0, y, 0), '#f4f0e6']); t.push([new BoxGeometry(.025, .2, .1).translate(0, .52, 0), '#f4f0e6']); t.push([heartGeometry(.13).translate(-.3, .52, .05), '#e0505a']); return mergeGeometries(t.map(([g, c]) => tint(g, c)));
}
function hero() { const t = [[drum(.62, .08, 0, 0, 0, .58, 36), '#b9202b'], [drum(.47, .1, 0, .012, 0, .45, 32), '#e0a93b'], [drum(.36, .12, 0, .02, 0, .34, 32), '#b9202b']]; const g = t.map(([x, c]) => tint(x.rotateX(Math.PI / 2).translate(0, .66, 0), c)); g.push(tint(new TorusGeometry(.62, .045, 8, 40).translate(0, .66, 0), '#e0a93b'), tint(heartGeometry(.42).translate(0, .66, .1), '#8feaff', 1.6)); return mergeGeometries(g); }
const hilt = () => mergeGeometries([[drum(.055, .36, 0, .18, 0), '#c3c9ce'], [drum(.066, .05, 0, .05, 0), '#22262b'], [drum(.066, .05, 0, .16, 0), '#22262b'], [drum(.066, .05, 0, .27, 0), '#22262b'], [drum(.075, .05, 0, .36, 0), '#e0b45c'], [ball(.02, 0, .22, .06, 8), '#d22b36']].map(([g, c]) => tint(g, c)));
const blade = () => mergeGeometries([new CylinderGeometry(.04, .04, 1.35, 10).translate(0, 1.05, 0), new SphereGeometry(.04, 10, 6).translate(0, 1.725, 0)].map(g => tint(g, '#b9ffd0', 2.4)));
// La caravana de verdad: blanca por arriba, turquesa por abajo, ventanas ahumadas y una rueda a cada lado
function caravan() {
  const top = '#f6f4ec', low = '#57c4bd', t = [[slab(2.1, 1.28, 3.5, 0, 1.88, -.15, .34), top], [slab(2.14, .8, 3.54, 0, .98, -.15, .12), low], [slab(2.17, .07, 3.57, 0, 1.4, -.15, .02), '#d9dcda'], [slab(1.75, .1, 3, 0, 2.55, -.15, .05), '#e9e6dc'], [slab(.55, .14, .6, 0, 2.64, -.3, .05), '#cfd3d2'], [slab(1.5, .55, .05, 0, 1.92, 1.6, .05), '#39312c'], [slab(1.3, .5, .05, 0, 1.95, -1.91, .05), '#39312c'], [slab(1.62, .66, .03, 0, 1.92, 1.59, .05), '#c9cecd'], [slab(1.42, .61, .03, 0, 1.95, -1.9, .05), '#c9cecd']];
  for (const e of [-1, 1]) { for (const z of [-1.15, .75]) t.push([slab(.03, .6, .92, e * 1.045, 1.95, z, .05), '#c9cecd'], [slab(.05, .48, .8, e * 1.05, 1.95, z, .05), '#39312c']); t.push([slab(.06, 1.6, .66, e * 1.055, 1.52, -.22, .05), e > 0 ? '#eceae1' : top], [slab(.05, .05, .12, e * 1.1, 1.45, -.02, .02), '#8d9497'], [new CylinderGeometry(.43, .43, .26, 24).rotateZ(Math.PI / 2).translate(e * .96, .43, -.25), '#1b1d20'], [new CylinderGeometry(.26, .26, .28, 20).rotateZ(Math.PI / 2).translate(e * .97, .43, -.25), '#e8e6de'], [ball(.1, e * .8, .8, -1.94, 10), '#d22b36'], [ball(.07, e * .8, 1.08, -1.94, 10), '#f0a030']); }
  for (const e of [-1, 1]) t.push([new CylinderGeometry(.045, .045, 1.25, 8).rotateX(Math.PI / 2).rotateY(e * -.42).translate(e * .26, .55, 2.05), '#9aa1a5']); t.push([ball(.1, 0, .58, 2.62), '#9aa1a5'], [new CylinderGeometry(.09, .09, .5, 12).translate(0, .42, 2.35), '#9aa1a5']);
  for (let i = 0; i < 9; i++) t.push([ball(.075, -.9 + i * .225, 2.5 - .18 * Math.sin(i / 8 * Math.PI), 1.68, 8), ['#e0505a', '#f2c14e', '#fff6e6'][i % 3]]);
  return mergeGeometries(t.map(([g, c]) => tint(g, c)));
}
function gift() {
  const t = [[slab(.96, .8, .96, 0, .4, 0, .05), '#f3ead6'], [slab(1.06, .24, 1.06, 0, .88, 0, .05), '#fbf6ea'], [slab(.2, .82, .98, 0, .4, 0, .01), '#c99a45'], [slab(.98, .82, .2, 0, .4, 0, .01), '#c99a45'], [slab(.2, .255, 1.08, 0, .88, 0, .01), '#d9ab52'], [slab(1.08, .255, .2, 0, .88, 0, .01), '#d9ab52'], [ball(.1, 0, 1.06, 0), '#d9ab52']];
  for (const e of [-1, 1]) t.push([new TorusGeometry(.19, .055, 8, 18).scale(1, .72, 1.5).rotateZ(e * .35).translate(e * .21, 1.14, 0), '#d9ab52'], [new TorusGeometry(.16, .05, 8, 18).scale(1, .72, 1.5).rotateY(Math.PI / 2).translate(0, 1.14, e * .17), '#d9ab52']); return mergeGeometries(t.map(([g, c]) => tint(g, c)));
}
// La galopada de Lea: patas delanteras y traseras se cruzan y el lomo sube y baja
export function gallop(rig, t) { const m = rig.map, w = t * 21, S = Math.sin; m.body.position.copy(rig.rest.body); m.body.position.y += .07 + S(w) * .06; m.body.rotation.x = S(w + .6) * .16; for (const [n, ph] of [['FL', 0], ['FR', .5], ['BL', 2.7], ['BR', 3.2]]) { const a = S(w + ph), b = n[0] === 'B'; m['up' + n].rotation.x = a * .95; m['lo' + n].rotation.x = b ? -Math.max(0, S(w + ph + 1.3)) * .9 : Math.max(0, S(w + ph + 1.3)) * 1.1; } m.neck.rotation.x = .25 - S(w + .4) * .14; m.head.rotation.x = -.15; m.tail1.rotation.set(.5, 0, S(w * .5) * .2); m.tail2.rotation.x = .2; }

export function buildObjects() {
  const paint = (o = {}) => new MeshStandardMaterial({vertexColors: true, roughness: .5, ...o}), glow = () => new MeshBasicMaterial({vertexColors: true});
  const models = {
    regalo: [[gift(), paint({roughness: .35, emissive: '#7a5a22', emissiveIntensity: .35})]], corazon: [[heartGeometry(), new MeshStandardMaterial({color: '#ffc44d', metalness: .9, roughness: .18, emissive: '#ff9a1f', emissiveIntensity: 1.1})]],
    nieve: [[snowball(), paint({roughness: .9, emissive: '#9fc4dd', emissiveIntensity: .25})]], tintero: [[inkwell(), paint({roughness: .12, metalness: .1})]], cohete: [[rocket(), paint()]], escudo: [[hero(), paint({metalness: .5, roughness: .25})]], claqueta: [[clapper(), paint()]], celeste: [[caravan(), sharp(paint({roughness: .32}))]], espada: [[hilt(), paint({metalness: .6, roughness: .3})], [blade(), glow()]],
    halo: [[new SphereGeometry(1, 28, 18), new MeshBasicMaterial({color: '#ffd98a', transparent: true, opacity: .15, depthWrite: false, blending: AdditiveBlending})]],
  };
  const dogs = [0, 1, 2].map(() => { const d = makeLea().rig; d.root.scale.setScalar(1.55); return d; });
  return {models, dogs};
}
// Dibujo de cada objeto para los botones, sacado del propio modelo
export function paintIcons(renderer, {models, dogs}, size = 256) {
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, .1, 60), target = new WebGLRenderTarget(size, size, {samples: 4}), sun = new DirectionalLight('#fff3dc', 3.4), out = {}, px = new Uint8Array(size * size * 4), box = new Box3(), c = new Vector3(), d = new Vector3(), clear = renderer.getClearAlpha(); sun.position.set(-2, 4, 5); scene.add(sun, new HemisphereLight('#ffffff', '#b9a98c', 2.2)); scene.environment = renderer.userData?.env ?? null;
  const pass = (v) => { const x = v / 255; return Math.round(255 * (x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055)); };
  for (const id of [...Object.keys(objects), 'corazon', 'regalo']) {
    const g = new Group(), turn = {lea: -.85, celeste: -.75, tintero: .3, espada: 0, cohete: 0}[id] ?? -.35, dog = id === 'lea' ? dogs[0] : null, home = dog?.root.parent; if (dog) { dog.root.position.set(0, 0, 0); dog.root.rotation.set(0, 0, 0); g.add(dog.root); dog.root.visible = true; } else for (const [geo, m] of models[id]) g.add(new Mesh(geo, m)); const spin = new Group(); spin.add(g); g.rotation.y = turn; if (id === 'espada' || id === 'cohete') spin.rotation.z = -.6; scene.add(spin); spin.updateMatrixWorld(true);
    if (dog) { const s = 1.55; box.min.set(-.25 * s, 0, -.5 * s); box.max.set(.25 * s, .8 * s, .52 * s); box.applyMatrix4(g.matrixWorld); } else box.setFromObject(spin); box.getCenter(c); box.getSize(d); const R = Math.max(d.x, d.y * 1.05) * .55 + d.z * .12; camera.position.set(c.x, c.y + R * 1.5, c.z + R / Math.tan(12 * Math.PI / 180)); camera.lookAt(c);
    renderer.setRenderTarget(target); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, camera); renderer.readRenderTargetPixels(target, 0, 0, size, size, px);
    const k = document.createElement('canvas'); k.width = k.height = size; const q = k.getContext('2d'), img = q.createImageData(size, size); const solid = id === 'celeste'; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const a = ((size - 1 - y) * size + x) * 4, b = (y * size + x) * 4, al = solid ? (px[a] + px[a + 1] + px[a + 2] > 12 ? 255 : 0) : px[a + 3], u = al ? 255 / al : 0; for (let i = 0; i < 3; i++) img.data[b + i] = pass(Math.min(255, px[a + i] * u)); img.data[b + 3] = al; } q.putImageData(img, 0, 0);
    let a0 = size, a1 = 0, b0 = size, b1 = 0; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (img.data[(y * size + x) * 4 + 3] > 20) { a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y); }   // se recorta para que todos llenen el botón
    const e = document.createElement('canvas'), span = Math.max(a1 - a0, b1 - b0, 8) + 4; e.width = e.height = 144; e.getContext('2d').drawImage(k, (a0 + a1 - span) / 2, (b0 + b1 - span) / 2, span, span, 0, 0, 144, 144); out[id] = e.toDataURL();
    scene.remove(spin); if (dog) { g.remove(dog.root); home?.add(dog.root); }
  }
  renderer.setRenderTarget(null); renderer.setClearAlpha(clear); target.dispose(); return out;
}
