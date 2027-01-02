// La carrera de Basauri a Pagaigoikoa (Three.js, licencia MIT). Aquí se junta todo; los botones y los textos están en public/carrera.js.
import {AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, DirectionalLight, FogExp2, Group, HemisphereLight, InstancedMesh, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Points, PointsMaterial, Scene, SRGBColorSpace, SphereGeometry, Vector3, WebGLRenderer} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {at, datos, FINISH, LENGTH, zoneAt, zones} from './pista.js';
import {buildWorld} from './mundo.js';
import {buildTraffic} from './coches.js';
import {buildKart, karts, order} from './karts.js';
import {buildCouple} from './personas.js';
import {buildFarmhouse} from './caserio.js';
import {createRules, a8, START, TRAFFIC} from './reglas.js';
import {createSound} from './sonido.js';
import {createFinish, LEVELS} from './luz.js';
import {buildObjects, gallop, objects, paintIcons} from './objetos.js';
import {blob, canvas as draw, rand, setAnisotropy} from './texturas.js';
const {lerp, clamp, damp} = MathUtils;
export {FINISH, START, zones};
export {score, VALUES} from './reglas.js';
export {objects};
export const garage = order.map(id => ({id, name: karts[id].name, about: karts[id].about}));
// Trazado en miniatura para el mapa de la pantalla (0 a 1)
export function outline() { const x = datos.x.filter((_, i) => i % 12 === 0), y = datos.y.filter((_, i) => i % 12 === 0), x0 = Math.min(...x), y1 = Math.max(...y), k = Math.max(...x) - x0; return {points: x.map((v, i) => [(v - x0) / k, (y1 - y[i]) / k]), height: (y1 - Math.min(...y)) / k, where: s => { const q = at(s); return [(q.x - x0) / k, (y1 + q.z) / k]; }}; }



export async function createGame(canvas, {onEvent = () => {}, calm = false, quality = 1} = {}) {
  const renderer = new WebGLRenderer({canvas, antialias: false, powerPreference: 'high-performance'});
  renderer.outputColorSpace = SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const finish = createFinish(renderer), weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  setAnisotropy(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  const scene = new Scene(), camera = new PerspectiveCamera(64, 1, .3, 1600); scene.fog = new FogExp2('#c3d8e0', .0021);
  const small = Math.min(screen.width, screen.height) < 800, FAR = small ? 560 : 760; let level = quality < 1 ? Math.round(quality * 3) : small ? weak ? 1 : 2 : 3;
  const pause = () => new Promise(r => setTimeout(r));
  await pause();
  const world = buildWorld(scene, {density: small ? .8 : 1.15}); await pause();
  // Sol cálido con sombra, cielo por arriba y suelo por abajo, y un contraluz frío que recorta las siluetas
  const sun = new DirectionalLight('#fff', 3), hemi = new HemisphereLight('#cfe2ee', '#8d7f55', 1), rim = new DirectionalLight('#a8cdff', .8); sun.castShadow = true; sun.shadow.mapSize.setScalar(LEVELS[level].shadow); Object.assign(sun.shadow.camera, {left: -52, right: 52, top: 52, bottom: -52, near: 1, far: 260}); sun.shadow.bias = -.0005; sun.shadow.normalBias = .07; sun.shadow.radius = LEVELS[level].soft; scene.add(sun, sun.target, hemi, rim, rim.target);
  // Reflejos del cielo en la pintura, para tres momentos de la tarde
  const pmrem = new PMREMGenerator(renderer), env = [0, zones.find(z => z.id === 'subida').start, FINISH].map(s => { const q = at(s); camera.position.set(q.x, q.y + 30, q.z); world.update(s, camera, 0); const t = pmrem.fromScene(scene, .02, 1, 1500).texture; return [s, t]; }); pmrem.dispose(); await pause();

  /* ---------- Coches, recogidas y meta ---------- */
  let mine = null, kind = '', chosen = 0;
  // Corren los diez karts: el de quien juega, con todo lo que se mueve, y los otros nueve
  const grid = Object.fromEntries(order.map(k => { const g = new Group(); g.add(buildKart(k, {live: false}).car); scene.add(g); return [k, g]; })); let rivalSet = [];
  function choose(k) { if (!karts[k]) k = order[0]; if (k === kind) return; if (mine) { scene.remove(mine.car); mine.car.traverse(x => { x.geometry?.dispose(); if (x.material?.map) { x.material.map.dispose(); x.material.dispose(); } }); } kind = k; chosen = clock; mine = buildKart(k); scene.add(mine.car); for (const o of order) grid[o].visible = false; rivalSet = order.filter(o => o !== k).map(o => grid[o]); }
  const traffic = buildTraffic(TRAFFIC + 12, rand(5)); scene.add(traffic.group);
  // Corazones, regalos y lo que sale de ellos
  const kit = buildObjects(), LIMIT = {corazon: 60, regalo: 30, nieve: 12, tintero: 24, escudo: 4, espada: 10, halo: 10, claqueta: 10, celeste: 2}, pools = {}; for (const [k, n] of Object.entries(LIMIT)) pools[k] = kit.models[k].map(([g, m]) => { const x = new InstancedMesh(g, m, n); x.frustumCulled = false; x.castShadow = k !== 'halo'; x.count = 0; scene.add(x); return x; });
  for (const d of kit.dogs) { d.root.visible = false; scene.add(d.root); } const icons = paintIcons(renderer, kit);
  const place = (k, x, y, z, turn = 0, size = 1, pitch = 0, roll = 0) => { const list = pools[k]; if (list[0].count >= LIMIT[k]) return; o.position.set(x, y, z); o.rotation.set(pitch, turn, roll, 'YXZ'); o.scale.setScalar(size); o.updateMatrix(); for (const m of list) m.setMatrixAt(m.count++, o.matrix); };
  // Sombras de contacto de los coches y de lo que se recoge
  const shade = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({map: blob(), color: '#05070c', transparent: true, opacity: .72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, fog: false}), 160); shade.frustumCulled = false; shade.renderOrder = 1; scene.add(shade); let shades = 0;
  const shadow = (x, y, z, angle, pitch, w, d) => { if (shades >= 160) return; o.position.set(x, y + .035, z); o.rotation.set(-pitch, angle, 0, 'YXZ'); o.scale.set(w, 1, d); o.updateMatrix(); shade.setMatrixAt(shades++, o.matrix); };
  const end = at(FINISH), frame = (object, s, l = 0, turn = 0) => { const q = at(s, l); object.position.set(q.x, q.y, q.z); object.rotation.y = q.angle + turn; scene.add(object); return object; };
  const couple = buildCouple(); couple.all.scale.setScalar(1.12); frame(couple.all, FINISH + 27, 0, Math.PI); const house = frame(buildFarmhouse(), FINISH + 52, 0, Math.PI);
  { // Arco de meta con flores
    const arch = new Group(), timber = new MeshStandardMaterial({color: '#5d4331', roughness: .9}), w = end.half + .7; for (const d of [-1, 1]) { const m = new Mesh(new BoxGeometry(.35, 6.4, .35), timber); m.position.set(d * w, 3.2, 0); arch.add(m); } const beam = new Mesh(new BoxGeometry(w * 2 + .8, .35, .4), timber); beam.position.y = 6.3; arch.add(beam);
    const r = rand(9), tones = ['#f6ead9', '#e8a7a0', '#d8a24a', '#8fb3a2', '#c8808f'], flowers = tones.map(() => []), leaves = []; for (let i = 0; i < 210; i++) { const t = r() * 2 - 1, post = Math.abs(t) > .72, x = post ? Math.sign(t) * w : t / .72 * w, y = post ? 6.3 - (Math.abs(t) - .72) * 15 : 6.3; (i % 3 ? flowers[i % 5] : leaves).push(new SphereGeometry(i % 3 ? .16 + r() * .13 : .25, 7, 5).translate(x + (r() - .5) * .6, y + (r() - .5) * .6, (r() - .5) * .7)); }
    flowers.forEach((l, i) => arch.add(new Mesh(mergeGeometries(l), new MeshStandardMaterial({color: tones[i], roughness: .8})))); arch.add(new Mesh(mergeGeometries(leaves), new MeshStandardMaterial({color: '#4d6c3f', roughness: .9})));
    const text = new Mesh(new PlaneGeometry(7.6, 1.5), new MeshStandardMaterial({map: draw(1024, 202, (g, W, H) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c8a05a'; g.lineWidth = 8; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = '#2c3e50'; g.font = 'italic 600 104px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Ainhoa y Borja', W / 2, H / 2 + 6); }, {repeat: false}), roughness: .8})); text.position.set(0, 5.1, -.1); text.rotation.y = Math.PI; arch.add(text); arch.traverse(o => { o.castShadow = true; }); frame(arch, FINISH);
  }
  { // Línea de salida
    const q = at(START + 41), m = new Mesh(new PlaneGeometry(q.half * 1.9, 1.6).rotateX(-Math.PI / 2), new MeshStandardMaterial({map: draw(512, 64, (g, W, H) => { for (let x = 0; x < 16; x++) for (let y = 0; y < 2; y++) { g.fillStyle = (x + y) % 2 ? '#f5f2ea' : '#1d2226'; g.fillRect(x * 32, y * 32, 32, 32); } }, {repeat: false}), polygonOffset: true, polygonOffsetFactor: -2})); m.receiveShadow = true; frame(m, START + 41); m.position.y += .05;
  }
  const flame = new Mesh(mergeGeometries([-.3, .3].map(x => new SphereGeometry(.12, 10, 8).scale(1, 1, 4).translate(x, .36, -.3))), new MeshBasicMaterial({color: '#ffb347', transparent: true, opacity: .9, blending: AdditiveBlending, depthWrite: false})); scene.add(flame);
  // Confeti en la llegada; polvo y chispas durante la carrera
  const CONFETTI = 420, conf = new InstancedMesh(new PlaneGeometry(.16, .1), new MeshBasicMaterial({side: 2}), CONFETTI), bits = Array.from({length: CONFETTI}, () => ({p: new Vector3(), v: new Vector3(), a: Math.random() * 7, w: Math.random() * 9 + 3})); conf.frustumCulled = false; conf.visible = false; bits.forEach((_, i) => conf.setColorAt(i, new Color(['#f6ead9', '#d8a24a', '#8fb3a2', '#e08a8a', '#5b86ad'][i % 5]))); scene.add(conf);
  const DUST = 90, dustPos = new Float32Array(DUST * 3).fill(-999), dustGeo = new BufferGeometry().setAttribute('position', new BufferAttribute(dustPos, 3)), dustMat = new PointsMaterial({size: .5, color: '#e9dcc0', transparent: true, opacity: .5, depthWrite: false, map: draw(64, 64, g => { const f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, '#fff'); f.addColorStop(1, '#fff0'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); }, {repeat: false})}), dust = new Points(dustGeo, dustMat); dust.frustumCulled = false; scene.add(dust); let dustAt = 0; const dustV = Array.from({length: DUST}, () => new Vector3());

  const sound = createSound(), p = {}, q = {}, o = new Object3D(), look = new Vector3(), ahead = new Vector3(), eye = new Vector3(), eye2 = new Vector3(), input = {steer: 0, gas: false, brake: false, drift: false, item: false};
  const smooth = k => k * k * (3 - 2 * k), cave = new Color('#a3927a'), softSky = new Color('#fff3e4'), lampTone = new Color('#ffe9c9');
  let rules = null, mode = 'menu', clock = 0, arrived = 0, shake = 0, fov = 64, ratio = 1, width = 1, height = 1, slow = 0, frames = 0, settle = 0, acc = 0, envNow = null, lastBoost = false;
  const emit = e => { if (e.type === 'cuenta') sound.play(e.n ? 'cuenta' : 'ya'); else sound.play(e.type === 'usa' ? e.id : e.type); if (e.type === 'golpe') shake = e.car ? .14 : .32; if (e.type === 'tocado') shake = .5; if (e.type === 'impacto') puff(e.s, e.l, e.kind === 'nieve' ? 16 : 7); if (e.type === 'meta') { arrived = clock; conf.visible = true; bits.forEach(b => { at(FINISH + 4 + Math.random() * 34, (Math.random() * 2 - 1) * 10, q); b.p.set(q.x, q.y + 7 + Math.random() * 9, q.z); b.v.set(Math.random() - .5, -1 - Math.random(), Math.random() - .5); }); } onEvent(e); };
  // Nubecilla al chocar un objeto
  function puff(s, l, n) { at(s, l, p); for (let i = 0; i < n; i++) { const k = dustAt++ % DUST; dustPos.set([p.x, p.y + .5, p.z], k * 3); dustV[k].set((Math.random() - .5) * 7, Math.random() * 4, (Math.random() - .5) * 7); } }
  function resize() { width = canvas.clientWidth || 1; height = canvas.clientHeight || 1; const px = Math.min(devicePixelRatio || 1, 2), cap = Math.sqrt((small ? 1.5e6 : 2.6e6) / (width * height)); const k = Math.min(px, cap) * ratio; renderer.setPixelRatio(k); renderer.setSize(width, height, false); finish.size(width * k, height * k, level); camera.aspect = width / height; camera.updateProjectionMatrix(); }
  function pose(body, s, l, psi, slide, lift = 0) { at(s, l, p); body.position.set(p.x, p.y + .03 + lift, p.z); body.rotation.set(-p.pitch, p.angle + psi, 0, 'YXZ'); body.userData.slide = slide; const wide = body.userData.wide ??= 2.35; shadow(p.x, p.y + (lift ? 0 : .01), p.z, p.angle + psi, p.pitch, wide, 4.1); }
  // Chispas del derrape: azules, naranjas y rosas, como el acelerón que se está cargando
  const SPARKS = 70, sparkPos = new Float32Array(SPARKS * 3).fill(-999), sparkV = Array.from({length: SPARKS}, () => new Vector3()), sparkGeo = new BufferGeometry().setAttribute('position', new BufferAttribute(sparkPos, 3)), sparkMat = new PointsMaterial({size: .34, color: '#5fc8ff', transparent: true, depthWrite: false, blending: AdditiveBlending, map: dustMat.map}), sparks = new Points(sparkGeo, sparkMat), sparkTone = ['#fff2d0', '#58c4ff', '#ffa23a', '#ff66c4'].map(c => new Color(c).multiplyScalar(1.8)); sparks.frustumCulled = false; scene.add(sparks); let sparkAt = 0;
  function paintSparks(me, dt) {
    sparks.visible = !!me.drift || sparkPos.some(v => v > -900); const level = rules?.level ?? 0; sparkMat.color.copy(sparkTone[level]);
    if (me.drift && !calm) for (const e of [-1, 1]) for (let i = 0; i < 1 + (level > 0); i++) { const k = sparkAt++ % SPARKS; eye2.set(e * .8, .12, mine.rear + .35).applyEuler(mine.car.rotation).add(mine.car.position); sparkPos.set([eye2.x, eye2.y, eye2.z], k * 3); sparkV[k].set((Math.random() - .5) * 5, 1.5 + Math.random() * 3.5, (Math.random() - .5) * 5); }
    const floor = mine.car.position.y - .3; for (let i = 0; i < SPARKS; i++) { sparkV[i].y -= 15 * dt; for (let j = 0; j < 3; j++) sparkPos[i * 3 + j] += sparkV[i].getComponent(j) * dt; if (sparkPos[i * 3 + 1] < floor) sparkPos[i * 3 + 1] = -999; } sparkGeo.attributes.position.needsUpdate = true;
  }
  function paintObjects(me, t) {
    for (const g of rules.hearts) { if (g.taken && rules.time - g.taken > .35 || g.s < me.s - 20 || g.s > me.s + 330) continue; const k = g.taken ? (rules.time - g.taken) / .35 : 0; at(g.s, g.l, p); if (!k && g.s < me.s + 110) shadow(p.x, p.y, p.z, 0, p.pitch, 1.1, 1.1); place('corazon', p.x, p.y + 1.15 + Math.sin(t * 3 + g.s) * .1 + k * 2, p.z, t * 2.2 + g.s, (1 - k) * 1.1); }
    for (const b of rules.boxes) { const since = rules.time - b.taken; if (b.s < me.s - 20 || b.s > me.s + 330 || since < 2.5 && since > .25) continue; at(b.s, b.l, p); const k = since < .25 ? since / .25 : 0, grow = Math.min(1, (since - 2.5) * 3); if (!k && b.s < me.s + 110) shadow(p.x, p.y, p.z, 0, p.pitch, 1.9, 1.9); place('regalo', p.x, p.y + .42 + Math.sin(t * 2.4 + b.n) * .12 + k, p.z, t * 1.3 + b.n, k ? 1.25 * (1 + k) * (1 - k) : 1.25 * Math.max(.01, grow), .12); }
    let dogs = 0; for (const x of rules.shots) { if (Math.abs(x.s - me.s) > 300) continue; at(x.s, x.l, p); if (x.kind === 'lea') { const d = kit.dogs[dogs++]; if (!d) continue; d.root.visible = true; d.root.position.set(p.x, p.y + .04, p.z); d.root.rotation.set(-p.pitch, p.angle, 0, 'YXZ'); gallop(d, t); shadow(p.x, p.y, p.z, p.angle, p.pitch, .9, 1.9); continue; } shadow(p.x, p.y, p.z, 0, p.pitch, 1.5, 1.5); if (x.kind === 'nieve') place('nieve', p.x, p.y + .05, p.z, p.angle, 1.15, x.age * 14); else place('tintero', p.x, p.y + .03, p.z, p.angle, Math.min(1.2, .3 + x.age * 4)); }
    for (; dogs < kit.dogs.length; dogs++) kit.dogs[dogs].root.visible = false;
    // Lo que lleva puesto cada kart
    [me, ...rules.rivals].forEach((x, i) => { const body = i ? rivalSet[i - 1] : mine.car; if (i && !body.visible) return; const b = body.position, turn = body.rotation.y;
      if (x.van > 0) { const k = Math.min(1, x.van * 3, (5 - x.van) * 4); place('celeste', b.x, b.y + Math.abs(Math.sin(t * 15)) * .07, b.z, turn, .3 + k * .75, 0, Math.sin(t * 9) * .025); }
      if (x.sword > 0) place('espada', b.x + Math.cos(turn) * 1.15, b.y + .72, b.z - Math.sin(turn) * 1.15, turn, 1, .5 + Math.sin(t * 13) * .75, -.35);
      if (x.shield > 0 && (x.shield > 2 || Math.sin(t * 22) > 0)) place('halo', b.x, b.y + .75, b.z, turn, 1.95 + Math.sin(t * 5) * .04);
      if (x.slow > 0) place('claqueta', b.x, b.y + 2.1 + Math.sin(t * 4 + i) * .06, b.z, turn + Math.PI, .8);
      if (x === me && x.item && x.wait <= 0 && !(x.van > 0) && pools[x.item] && ['nieve', 'tintero'].includes(x.item)) { eye2.set(0, .55, mine.rear - .75).applyEuler(body.rotation).add(b); place(x.item, eye2.x, eye2.y, eye2.z, turn, x.item === 'nieve' ? .6 : .55); }
    });
    for (const list of Object.values(pools)) for (const m of list) m.instanceMatrix.needsUpdate = true;
  }
  let rush = 0;
  function paint(dt) {
    shades = 0;
    const me = rules?.me ?? {s: START, l: 0, v: 0, psi: 0, slide: 0, steer: 0}, t = clock;
    const whirl = x => x.spin > 0 ? (1 - x.spin / 1.15) * Math.PI * 4 : 0, hop = Math.sin(Math.min(1, (me.hop ?? 0) / .26) * Math.PI) * .32;
    for (const list of Object.values(pools)) for (const m of list) m.count = 0;
    pose(mine.car, me.s, me.l, me.psi * 1.05 - me.slide * .8 + whirl(me), me.slide, hop); mine.car.visible = !(me.van > 0);
    mine.shell.rotation.z = damp(mine.shell.rotation.z, clamp(me.slide * .17 + me.steer * .03, -.09, .09), 8, dt); mine.shell.position.y = Math.sin(t * 31) * .004 * Math.min(1, me.v / 12) + (me.off ? Math.sin(t * 47) * .035 : 0); for (const w of mine.wheels) { w.spin.rotation.x += me.v / w.radius * dt; if (w.front) w.pivot.rotation.y = damp(w.pivot.rotation.y, me.steer * .32, 10, dt); }
    mine.tick(t, me.steer, me.slide, me.v); if (mode === 'menu') mine.car.rotation.y += 1.95 + (calm ? 0 : (t - chosen) * .5);
    rivalSet.forEach((g, i) => { const r = rules?.rivals[i] ?? {s: START + 7 + Math.floor(i / 2) * 7 + (i % 2) * 3, l: i % 2 ? 2.6 : -2.6, psi: 0, slide: 0}; const d = Math.abs(r.s - me.s); g.visible = d < 420 && (mode !== 'menu' || d > 15); if (g.visible && g.userData.close !== d < 50) { g.userData.close = d < 50; g.traverse(x => { if (x.isMesh) x.castShadow = d < 50 && !x.material.map; }); } if (g.visible) pose(g, r.s, r.l, r.psi * 1.1 - r.slide * .5 + whirl(r), 0); });
    if (rules) paintObjects(me, t);
    const onway = me.s > a8.start - 500 && me.s < a8.end + 200; traffic.group.visible = onway;
    if (onway) { for (let i = 0; i < TRAFFIC; i++) { const c = rules.traffic[i]; at(c.s, c.l, p); traffic.set(i, p.x, p.y + .03, p.z, p.angle, p.pitch); if (Math.abs(c.s - me.s) < 180) shadow(p.x, p.y + .01, p.z, p.angle, p.pitch, 2.6, 5.6); } const span = a8.end - a8.start - 60; for (let i = 0; i < 12; i++) { const s = a8.end - 30 - ((i * span / 12 + t * (31 + i % 3)) % span); at(s, 0, p); const l = p.half + 1 + [2.4, 5.8, 9][i % 3]; at(s, l, p); traffic.set(TRAFFIC + i, p.x, p.y + .03, p.z, p.angle + Math.PI, -p.pitch); if (Math.abs(s - me.s) < 180) shadow(p.x, p.y + .02, p.z, p.angle, p.pitch, 2.6, 5.6); } traffic.flush(); }
    flame.visible = !!me.boosting; if (me.boosting) { flame.position.copy(mine.car.position); flame.rotation.copy(mine.car.rotation); flame.translateZ(mine.rear); flame.scale.set(1, 1, .7 + Math.random() * .7); }
    if (me.van > 0) flame.visible = false; paintSparks(me, dt);
    if (me.boosting && !lastBoost) sound.play('turbo'); lastBoost = !!me.boosting;
    // Polvo
    if (me.v > 8 && (me.off || Math.abs(me.slide) > .3) && !calm) for (let i = 0; i < 2; i++) { const k = dustAt++ % DUST; at(me.s - 1.2, me.l + (i ? .6 : -.6), p); dustPos.set([p.x, p.y + .2, p.z], k * 3); dustV[k].set((Math.random() - .5) * 2, .8 + Math.random(), (Math.random() - .5) * 2); } for (let i = 0; i < DUST; i++) { dustPos[i * 3] += dustV[i].x * dt; dustPos[i * 3 + 1] += dustV[i].y * dt; dustPos[i * 3 + 2] += dustV[i].z * dt; if (dustPos[i * 3 + 1] > at(me.s, 0, p).y + 2.2) dustPos[i * 3 + 1] = -999; } dustGeo.attributes.position.needsUpdate = true;
    // Cámara
    const tall = height > width; shake = Math.max(0, shake - dt);
    if (mode === 'menu') { const a = Math.sin(t * .16) * .14 + 2.5, c = mine.car.position, d = tall ? 6.9 : 6.2; at(START, 0, p); eye.set(c.x + Math.sin(p.angle + a) * d, c.y + 2.1, c.z + Math.cos(p.angle + a) * d); look.set(c.x, c.y + (tall ? -1.25 : 1.05), c.z); if (!tall) { look.x += Math.cos(p.angle + a) * 2.2; look.z -= Math.sin(p.angle + a) * 2.2; } camera.position.copy(eye); camera.lookAt(look); fov = tall ? 58 : 46; settle = 0; }
    else if (rules?.state === 'llegada') { const k = clamp((clock - arrived - .7) / 3.4, 0, 1), e = k * k * (3 - 2 * k), sway = Math.sin((clock - arrived) * .22) * 2; at(lerp(me.s - 7, FINISH + (tall ? 20.6 : 20.2), e), lerp(me.l, .5 + sway * .55, e), q); eye.set(q.x, q.y + lerp(2.7, 1.55, e), q.z); at(FINISH + 27, tall ? -.3 : -1.75, q); look.set(q.x, q.y + lerp(1.3, tall ? -.55 : 1.15, e), q.z); camera.position.lerp(eye, 1 - Math.exp(-5 * dt)); camera.lookAt(look); fov = damp(fov, tall ? 54 : 42, 2, dt); }
    else { const back = me.van > 0 ? 9.5 : tall ? 6.7 : 5.8, sway = Math.sin(me.psi) * .62; at(me.s - back, me.l * .94 - sway * back, q); eye.set(q.x, q.y + (me.van > 0 ? 4.2 : tall ? 2.95 : 2.5), q.z); at(me.s + 10, me.l * .8 + sway * 10, q); look.set(q.x, q.y + 1.1, q.z); if (!settle) { camera.position.copy(eye); settle = 1; } camera.position.lerp(eye, 1 - Math.exp(-14 * dt)); if (shake && !calm) camera.position.y += Math.sin(shake * 90) * shake * .35; camera.lookAt(look); if (!calm) camera.rotateZ(clamp(-me.slide * .1, -.035, .035)); fov = damp(fov, (tall ? 68 : 58) + Math.min(13, me.v * .2) * (calm ? .4 : 1) + (me.boosting && !calm ? 7 : 0), 4, dt); }
    camera.fov = fov; camera.updateProjectionMatrix();
    // Desenfoque de velocidad hacia el punto al que se avanza
    { const racing = mode === 'carrera' && rules?.state !== 'llegada'; rush = damp(rush, racing && !calm ? me.v * (me.boosting ? .036 : .021) : 0, 5, dt); at(me.s + 42, me.l * .8, q); camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); ahead.set(q.x, q.y + 1.5, q.z).project(camera); if (ahead.z < 1) finish.look.focus.value.set(clamp(ahead.x * .5 + .5, .1, .9), clamp(ahead.y * .5 + .5, .2, .8)); finish.look.rush.value = rush; }
    // Luz según el tramo
    world.update(me.s, camera, FAR); const st = world.state, tunnel = zones.find(z => z.id === 'tunel'), eyeS = me.s - 6, dark = smooth(clamp(Math.min(eyeS - tunnel.start + 6, tunnel.end - eyeS) / 26, 0, 1)), open = 1 - dark; scene.fog.color.copy(st.mood.low).lerp(st.mood.haze, .6).lerp(cave, dark * .85); scene.background = null; sun.color.copy(st.light); sun.intensity = st.power; hemi.intensity = lerp(st.ambient, 3.1, dark); hemi.color.copy(st.mood.low).lerp(softSky, .62).lerp(lampTone, dark); hemi.groundColor.set('#8d7f55').lerp(lampTone, dark * .8); at(me.s + 20, 0, q); const grid = 104 / sun.shadow.mapSize.x * 4; sun.target.position.set(Math.round(q.x / grid) * grid, q.y, Math.round(q.z / grid) * grid); sun.position.copy(sun.target.position).addScaledVector(st.mood.sun, 130);
    rim.target.position.copy(sun.target.position); rim.position.copy(rim.target.position).addScaledVector(st.mood.sun, -60); rim.position.y = q.y + 34; rim.intensity = .9 * open;
    finish.look.sun.value.copy(st.mood.sun); finish.look.warm.value.copy(st.mood.glow); finish.look.inside.value = dark; finish.look.exposure.value = lerp(1.5, 1.6, dark);
    const e = env.reduce((a, b) => Math.abs(b[0] - me.s) < Math.abs(a[0] - me.s) ? b : a)[1]; if (e !== envNow) scene.environment = envNow = e; scene.environmentIntensity = lerp(.5, .16, dark);
    shade.count = shades; shade.instanceMatrix.needsUpdate = true;
    const near = me.s > FINISH - 700; couple.all.visible = house.visible = near; if (near) couple.tick(t, rules?.state === 'llegada' ? clock - arrived : -1); world.wind.value = calm ? 0 : t;
    if (conf.visible) { bits.forEach((b, i) => { b.p.addScaledVector(b.v, dt); b.p.x += Math.sin(t * 2 + b.a) * dt * .6; if (b.p.y < end.y + .05) b.p.y += 12; o.position.copy(b.p); o.rotation.set(t * b.w, b.a, t * b.w * .6); o.scale.setScalar(Math.min(1, b.p.distanceTo(camera.position) / 9)); o.updateMatrix(); conf.setMatrixAt(i, o.matrix); }); conf.instanceMatrix.needsUpdate = true; }
    sound.set(me.v, me.boosting, mode === 'carrera' && rules?.state !== 'llegada');
    finish.render(scene, camera);
  }
  choose(order[0]); resize();
  return {
    choose, resize, sound,
    start() { rules = createRules(emit); mode = 'carrera'; settle = 0; conf.visible = false; Object.assign(input, {steer: 0, gas: false, brake: false, drift: false, item: false}); },
    menu() { rules = null; mode = 'menu'; conf.visible = false; for (const list of Object.values(pools)) for (const m of list) m.count = 0; for (const d of kit.dogs) d.root.visible = false; },
    icons, jump() { settle = 0; },
    input, get rules() { return rules; }, renderer, camera,
    hud() { const r = rules; return r && {speed: r.me.v * 3.6, time: r.time, place: r.place, boosting: r.me.boosting, item: r.me.item, uses: r.me.uses, waiting: r.me.wait, drift: r.me.drift ? r.level : -1, hearts: r.got, progress: r.me.s, rivals: r.rivals.map(x => x.s), points: r.points, level}; },
    frame(ms) {   // segundos reales entre fotogramas; la conducción va a pasos fijos
      const dt = Math.min(ms, .1); clock += dt;
      if (rules) { acc += dt; while (acc >= 1 / 120) { rules.step(1 / 120, input); acc -= 1 / 120; } }
      paint(dt);
      // Si el móvil no llega, primero se baja un poco la resolución y después los efectos
      if (++frames > 40 && ms < .25) { slow = slow * .96 + ms * .04; if (slow > .0245 && (ratio > .6 || level)) { if (level && (ratio < .9 || slow > .04)) { level--; sun.shadow.radius = LEVELS[level].soft; if (sun.shadow.mapSize.x !== LEVELS[level].shadow) { sun.shadow.mapSize.setScalar(LEVELS[level].shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; } } else ratio *= .87; frames = 0; slow = .016; resize(); } }
    },
    dispose() { sound.close(); finish.dispose(); scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose(); } }); env.forEach(e => e[1].dispose()); renderer.dispose(); },
  };
}
