// El paisaje: carretera, terreno, edificios, árboles, monumentos del recorrido, cielo y montes.
import {
  BackSide, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, InstancedMesh, LatheGeometry, MathUtils,
  Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, ShaderMaterial, Shape, ExtrudeGeometry, SphereGeometry, Vector2, Vector3,
} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {at, clearance, datos, FINISH, ground, LENGTH, RIVER, zoneAt, zones} from './pista.js';
import * as T from './texturas.js';
import {buildCrowd} from './publico.js';
import {buildLandmarks, plots} from './monumentos.js';
const {lerp, clamp, smoothstep} = MathUtils;
const CHUNK = 150;
const zone = id => zones.find(z => z.id === id);

export function buildWorld(scene, {density = 1} = {}) {
  const chunks = Array.from({length: Math.ceil(LENGTH / CHUNK)}, (_, i) => { const g = new Group(), c = at(i * CHUNK + CHUNK / 2); g.userData = {x: c.x, z: c.z}; scene.add(g); return g; });
  const chunkAt = s => chunks[clamp(Math.floor(s / CHUNK), 0, chunks.length - 1)];
  const r = T.rand(2027), pools = new Map();
  // Las piezas quietas se juntan por material y tramo, para dibujar muchas de una vez
  const put = (s, material, geometry, shadow = true) => {
    const c = chunkAt(s), key = material.uuid + chunks.indexOf(c);
    if (!pools.has(key)) pools.set(key, {c, material, shadow, list: []});
    if (geometry.index) geometry = geometry.toNonIndexed();
    for (const name of Object.keys(geometry.attributes)) if (!['position', 'normal', 'uv', ...material.vertexColors ? ['color'] : []].includes(name)) geometry.deleteAttribute(name);
    pools.get(key).list.push(geometry);
  };
  const std = (o) => new MeshStandardMaterial({roughness: .88, metalness: 0, ...o});
  const mat = {
    grass: new MeshLambertMaterial({map: T.grass(), side: DoubleSide}), pavement: std({map: T.pavement()}), square: std({map: T.pavement(), color: '#dcd8cf', side: DoubleSide}), concrete: std({map: T.concrete()}), kerb: std({color: '#b9b5ab'}),
    roofFlat: std({color: '#8a8680'}), tiles: std({map: T.roofTiles()}), stone: std({map: T.stone()}), wood: std({map: T.wood()}), white: std({color: '#eee9dd'}), plaster: std({color: '#f1ece0', roughness: .95}),
    metal: std({color: '#b9bfc3', metalness: .65, roughness: .42}), dark: std({color: '#25292d', roughness: .7}), blue: std({color: '#1f5c8c', roughness: .5}), awning: std({color: '#23262a', side: DoubleSide}), red: std({color: '#a4323c'}), cream: std({color: '#ead9bd'}),
    green: std({color: '#54764f'}), screen: std({color: '#a9c4aa', side: DoubleSide}), glass: std({color: '#40586a', metalness: .5, roughness: .18}), lamp: new MeshBasicMaterial({color: '#fff0c8'}), redFence: std({color: '#c4473a'}), flower: std({color: '#c04f86'}), tint: std({vertexColors: true, side: DoubleSide}),
    water: std({color: '#3f6660', roughness: .3, metalness: .1}), shops: std({map: T.shops(), emissive: '#ffcf8a', emissiveIntensity: .05}), farm: std({map: T.farmhouse()}), shed: std({map: T.shed(), roughness: .6}), facades: T.facades.map(f => { const map = f(), shine = T.shine(map.image); return std({map, roughnessMap: shine, metalnessMap: shine, roughness: 1, metalness: 1}); }),
  };
  const roads = Object.fromEntries(Object.entries(T.roads).map(([k, f]) => [k, std({map: f(), roughness: k === 'camino' ? .95 : .82})]));
  const style = {kareaga: 'calle', arizgoiti: 'plaza', bares: 'baldosa', lehendakari: 'calle', ariz: 'calle', enlace: 'carretera', a8: 'autopista', salida: 'carretera', subida: 'carretera', tunel: 'carretera', desvio: 'carretera', bosque: 'camino', finca: 'patio'};
  const urban = new Set(['kareaga', 'arizgoiti', 'bares', 'lehendakari', 'ariz']);

  /* ---------- Cintas a lo largo de la carretera ---------- */
  const p = {}, strip = (from, to, step, sides, uv, lift = 0) => {
    const pos = [], tex = [], idx = [], k = sides(at(from), from).length, rows = Math.max(1, Math.ceil((to - from) / step));
    for (let i = 0; i <= rows; i++) {
      const s = from + (to - from) * i / rows, c = at(s), o = sides(c, s);
      for (const [l, y = 0, u = null] of o) { at(s, l, p); pos.push(p.x, c.y + y + lift, p.z); tex.push(...uv(l, s, c, u)); }
      if (i) for (let j = 1; j < k; j++) { const a = (i - 1) * k + j - 1, b = a + 1, d = i * k + j - 1, e = d + 1; idx.push(a, b, d, b, e, d); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(tex, 2)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  };
  const spans = (from, to, size, fn) => { for (let a = from; a < to - .01;) { const b = Math.min(to, (Math.floor(a / size + 1e-6) + 1) * size); fn(a, b); a = b; } };
  const receive = (s, g, m) => { const o = new Mesh(g, m); o.receiveShadow = true; chunkAt(s).add(o); return o; };
  for (const z of zones) {
    spans(z.start, z.end, CHUNK, (a, b) => receive((a + b) / 2, strip(a, b, 3, c => [[c.half, 0, 0], [0, .03, .5], [-c.half, 0, 1]], (l, s, c, u) => [u, s / 12]), roads[style[z.id]]));
    // Bordillo y acera en las calles
    if (urban.has(z.id) || z.id === 'finca') for (const d of [-1, 1]) spans(z.start, z.end, CHUNK, (a, b) => {
      const wide = z.id === 'finca' ? 1.2 : z.id === 'ariz' ? 2.6 : 5;
      const row = c => [[d * c.half, 0], [d * (c.half + .02), .15], [d * (c.half + wide), .17]];
      const list = d > 0 ? c => row(c).reverse() : row;
      receive((a + b) / 2, strip(a, b, 3, list, (l, s) => [l / 2, s / 2]), mat.pavement);
    });
  }
  // Terreno: cada lado llega hasta donde no estorba a otro tramo
  const offsets = [0, 1.5, 4, 9, 18, 34, 60, 100, 165];
  for (const d of [-1, 1]) spans(0, LENGTH, CHUNK, (a, b) => {
    const reach = new Map(), row = (c, s) => {
      let list = reach.get(s);
      if (!list) {
        let last = c.half; list = [];
        for (const o of offsets) {
          const l = c.half + o; at(s, d * l, p);
          if (o > 4 && clearance(p.x, p.z, Math.min(l + 6, 170)).distance < l * .93) { list.push([d * last, list.at(-1)[1]]); continue; }
          last = l; list.push([d * l, ground(s, d * l) - (o === 0 ? .03 : 0)]);
        }
        if (d > 0) list.reverse(); reach.set(s, list);
      }
      return list;
    };
    const paved = b <= zone('ariz').start + 30 || a >= zone('finca').start && false;
    receive((a + b) / 2, strip(a, b, 7.5, row, (l, s) => paved ? [l / 3, s / 3] : [l / 11, s / 11]), paved ? mat.square : mat.grass);
  });

  /* ---------- Piezas ---------- */
  const q = new Object3D();
  const place = (g, s, l, y = 0, turn = 0, tilt = 0) => { at(s, l, p); q.position.set(p.x, p.y + y, p.z); q.rotation.set(0, 0, 0); q.rotation.order = 'YXZ'; q.rotation.y = p.angle + turn; q.rotation.x = tilt; q.updateMatrix(); return g.applyMatrix4(q.matrix); };
  // Cajas con la textura a escala: uno de ancho por cada `u` metros y uno de alto por cada `v`
  const box = (w, h, d, u = 0, v = u) => { const g = new BoxGeometry(w, h, d).toNonIndexed(); if (u) { const a = g.attributes; for (let i = 0; i < a.position.count; i++) { const nx = Math.abs(a.normal.getX(i)), ny = Math.abs(a.normal.getY(i)); a.uv.setXY(i, (nx > .5 ? a.position.getZ(i) + d / 2 : a.position.getX(i) + w / 2) / u, (ny > .5 ? a.position.getZ(i) : a.position.getY(i) + h / 2) / v); } } return g; };
  const colored = (g, tone) => { const c = new Color(tone), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g; };
  const hip = (w, d, h, over = .6) => {   // tejado a cuatro aguas
    const a = w / 2 + over, b = d / 2 + over, k = Math.max(0, w > d ? a - b : 0), j = Math.max(0, d > w ? b - a : 0), v = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b], [-k, h, j], [k, h, j], [k, h, -j], [-k, h, -j]], pos = [], uv = [];
    const face = (...ids) => { for (const t of [[0, 1, 2], [0, 2, 3]]) for (const i of t) { const c = v[ids[i]]; pos.push(...c); } const len = Math.hypot(v[ids[1]][0] - v[ids[0]][0], v[ids[1]][2] - v[ids[0]][2]) / 4; uv.push(0, 0, len, 0, len * .75, 1.3, 0, 0, len * .75, 1.3, len * .25, 1.3); };
    face(0, 1, 5, 4); face(1, 2, 6, 5); face(2, 3, 7, 6); face(3, 0, 4, 7);
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
  };
  const gable = (w, d, h, over = .8, thick = .25) => { const s = new Shape(), a = w / 2 + over; s.moveTo(-a, -over * h / (w / 2)); s.lineTo(0, h); s.lineTo(a, -over * h / (w / 2)); s.lineTo(a, -over * h / (w / 2) + thick); s.lineTo(0, h + thick); s.lineTo(-a, -over * h / (w / 2) + thick); const g = new ExtrudeGeometry(s, {depth: d + over * 2, bevelEnabled: false}); g.translate(0, 0, -d / 2 - over); const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getZ(i) / 4, pos.getX(i) / 4); return g; };

  /* ---------- Edificios del mapa ---------- */
  const marks = plots.map(([s, l, d]) => ({...at(s, l, {}), d}));
  const facadeUV = (g, w, h, d, shift) => { const a = g.attributes; for (let i = 0; i < a.position.count; i++) { const nx = Math.abs(a.normal.getX(i)) > .5; a.uv.setXY(i, (nx ? a.position.getZ(i) + d / 2 : a.position.getX(i) + w / 2) / (nx ? d : w) * Math.max(1, Math.round((nx ? d : w) / 3.5)) / 4 + shift, (a.position.getY(i) + h / 2) / 12); } return g; };
  const shopUV = (g, w, h, d, shift) => { const a = g.attributes; for (let i = 0; i < a.position.count; i++) { const nx = Math.abs(a.normal.getX(i)) > .5, size = nx ? d : w, across = (nx ? -Math.sign(a.normal.getX(i)) * a.position.getZ(i) : (Math.sign(a.normal.getZ(i)) || 1) * a.position.getX(i)) + size / 2; a.uv.setXY(i, across / size * Math.max(1, Math.round(size / 5)) / 8 + shift, a.position.getY(i) / h + .5); } return g; };
  // Qué cara del edificio mira a la calle
  const turnSide = (c, X, Z, angle) => { const dx = c.x - X, dz = c.z - Z, a = dx * Math.cos(angle) - dz * Math.sin(angle), b = dx * Math.sin(angle) + dz * Math.cos(angle); return Math.abs(a) > Math.abs(b) ? {x: Math.sign(a), z: 0, flip: false} : {x: 0, z: Math.sign(b), flip: false}; };
  datos.casas.forEach(([x, y, w, d, angle, floors, zi, s], i) => {
    const X = x, Z = -y; if (marks.some(m => Math.hypot(m.x - X, m.z - Z) < m.d)) return;
    const id = zones[zi].id, town = zi <= 4, near = clearance(X, Z, 120), c = at(near.s), side = Math.cos(c.angle) * (X - c.x) - Math.sin(c.angle) * (Z - c.z), base = c.y + Math.min(0, ground(near.s, side)) - .3, top = c.y + Math.max(ground(near.s, side), 0);
    const turn = g => { q.position.set(X, 0, Z); q.rotation.set(0, angle, 0); q.updateMatrix(); return g.applyMatrix4(q.matrix); }, cheap = near.edge > 70;
    if (town && floors > 2.5) {
      const h = Math.round(floors) * 3, shop = 4, m = mat.facades[id === 'lehendakari' && i % 5 === 1 ? 3 : id === 'lehendakari' && i % 7 === 2 ? 4 : [0, 1, 2, 5][i % 4]];
      put(s, mat.shops, turn(shopUV(box(w, shop + 1, d), w, shop + 1, d, (i % 8) / 8).translate(0, base + shop / 2 + .2, 0)));
      put(s, m, turn(facadeUV(box(w + .5, h, d + .5), w, h, d, 0).translate(0, base + shop + h / 2 + .6, 0)));
      put(s, mat.roofFlat, turn(box(w + 1.2, .5, d + 1.2).translate(0, base + shop + h + .8, 0))); put(s, mat.cream, turn(box(w + .9, .3, d + .9).translate(0, base + shop + .7, 0)));
      if (near.edge < 34) { const kind = mat.facades.indexOf(m), cols = T.balconies[kind], along = turnSide(c, X, Z, angle), long = along.z ? w : d, n = Math.max(1, Math.round(long / 3.5)), out = (along.z ? d : w) / 2 + .25; for (let f = 0; f < Math.round(floors); f++) { const y = base + shop + .6 + f * 3; for (let j = 0; j < n; j++) { const u = ((along.flip ? n - 1 - j : j) + .5) * long / n - long / 2, set = (g, mt) => { if (!along.z) g.rotateY(Math.PI / 2); g.translate(along.z ? u : along.x * (out + .45), 0, along.z ? along.z * (out + .45) : u); put(s, mt, turn(g)); }; if (cols.includes(j % 4)) { set(box(3, .16, 1.1).translate(0, y + .14, 0), mat.cream); set(box(3, .07, .07).translate(0, y + 1.1, (along.z || along.x) * .5), mat.dark); for (let b = -6; b <= 6; b++) set(box(.035, .9, .035).translate(b * .24, y + .65, (along.z || along.x) * .5), mat.dark); } else set(box(1.9, .12, .4).translate(0, y + .52, -(along.z || along.x) * .3), mat.cream); } } }
      if (!cheap) put(s, mat.concrete, turn(box(Math.min(5, w * .4), 2.6, Math.min(5, d * .4), 4).translate(w * .15, base + shop + h + 2, 0)));
    } else if (floors > 2.5 || w * d > 520) {
      const h = 7.5; put(s, mat.shed, turn(facadeUV(box(w, h + 2, d), w, h, d, 0).translate(0, top + h / 2 - 1, 0))); put(s, mat.roofFlat, turn(box(w + .8, .4, d + .8).translate(0, top + h, 0)));
    } else {
      const h = 6; put(s, mat.farm, turn(facadeUV(box(w, h + 3, d), w, h + 3, d, 0).translate(0, top + h / 2 - 1.5, 0))); put(s, mat.tiles, turn(hip(w, d, Math.min(w, d) * .24).translate(0, top + h, 0)));
    }
  });

  /* ---------- Mobiliario ---------- */
  const rail = (from, to, l, m, height = .75, post = 4) => spans(from, to, CHUNK, (a, b) => {
    const d = Math.sign(l(at(a))); put((a + b) / 2, m, strip(a, b, 4, c => d > 0 ? [[l(c) + .06, height + .15], [l(c), height + .15], [l(c), height - .15]] : [[l(c), height - .15], [l(c), height + .15], [l(c) - .06, height + .15]], (q, s) => [q, s]));
    for (let s = a; s < b; s += post) put(s, m, place(box(.1, height + .3, .1), s, l(at(s)) + d * .1, height / 2 - .1));
  });
  const wall = (from, to, l, m, h, thick = .35, u = 3) => spans(from, to, CHUNK, (a, b) => put((a + b) / 2, m, strip(a, b, 4, c => { const x = l(c); return [[x + thick, -.4], [x + thick * .7, h], [x - thick * .7, h], [x - thick, -.4]]; }, (q, s) => [s / u, Math.abs(q % 1) * h / u])));
  const lampPost = (s, l, m = mat.dark, h = 7) => { const d = Math.sign(l); put(s, m, place(new CylinderGeometry(.06, .11, h, 7), s, l, h / 2)); put(s, m, place(box(1.9, .1, .12), s, l - d * .85, h)); put(s, mat.lamp, place(box(.7, .07, .24), s, l - d * 1.6, h - .09)); };
  const oldLamp = (s, l) => { put(s, mat.blue, place(box(.8, .7, .8), s, l, .35)); put(s, mat.blue, place(new CylinderGeometry(.07, .15, 4.6, 8), s, l, 2.9)); put(s, mat.blue, place(box(1.5, .07, .07), s, l, 4.9)); for (const e of [-.72, .72]) { put(s, mat.lamp, place(new CylinderGeometry(.24, .14, .5, 6), s, l + e, 5.25)); put(s, mat.blue, place(new ConeGeometry(.32, .3, 6), s, l + e, 5.65)); } };
  const board = (s, l, y, w, h, lines, options, {posts = true, turn = Math.PI} = {}) => {
    const map = T.sign(lines, {w: 512, h: Math.round(512 * h / w), ...options}), m = new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({map, roughness: .6})); at(s, l, p); m.position.set(p.x, p.y + y, p.z); m.rotation.y = p.angle + turn; chunkAt(s).add(m);
    put(s, mat.metal, place(box(w + .1, h + .1, .08), s + .08, l, y)); if (posts) for (const e of [-w * .36, w * .36]) put(s, mat.metal, place(box(.12, y + h / 2, .12), s + .14, l + e, (y + h / 2) / 2));
  };
  const gantry = (s, lines, options) => { const c = at(s), span = c.half + 1.2; for (const d of [-1, 1]) put(s, mat.metal, place(box(.35, 7.4, .35), s, d * span, 3.7)); put(s, mat.metal, place(box(span * 2, .45, .35), s, 0, 7.2)); board(s - .25, 0, 6.9, 8.4, 2.9, lines, options, {posts: false}); };
  const table = (s, l, tone) => {
    put(s, mat.metal, place(new CylinderGeometry(.42, .42, .05, 10), s, l, .9)); put(s, mat.metal, place(new CylinderGeometry(.04, .04, .75, 5), s, l, .52));
    for (const [a, b] of [[.75, 0], [-.75, 0], [0, .7]]) { put(s, mat.dark, place(box(.42, .06, .42), s + a, l + b, .62)); put(s, mat.dark, place(box(.42, .5, .05), s + a + Math.sign(a) * .2, l + b, .88)); put(s, mat.dark, place(box(.34, .46, .34), s + a, l + b, .38)); }
  };
  const planter = (s, l, flowers = false) => { put(s, mat.dark, place(new CylinderGeometry(.62, .5, .7, 12), s, l, .5)); for (let i = 0; i < 9; i++) put(s, mat.green, place(new ConeGeometry(.1, 1.15, 4).translate(0, .55, 0).rotateX(.75).rotateY(i * .7), s, l, .8)); if (flowers) for (let i = 0; i < 8; i++) put(s, mat.flower, place(new SphereGeometry(.13, 6, 5), s + Math.sin(i * 2.4) * .36, l + Math.cos(i * 2.4) * .36, .95 + (i % 3) * .1)); };
  const bunting = s => { const c = at(s), span = c.half + 5, tones = ['#a4323c', '#f3ead6', '#3f6d4b', '#e2a94d', '#2f5578']; for (let i = 0; i <= 22; i++) { const u = i / 22 * 2 - 1, y = 7.4 - (1 - u * u) * 1.5; if (i < 22) { const u2 = (i + 1) / 22 * 2 - 1, y2 = 7.4 - (1 - u2 * u2) * 1.5, len = Math.hypot((u2 - u) * span, y2 - y); put(s, mat.dark, place(box(len, .025, .025).rotateZ(Math.atan2(y2 - y, (u2 - u) * span)), s, (u + u2) / 2 * span, (y + y2) / 2)); } const flag = new BufferGeometry(); flag.setAttribute('position', new Float32BufferAttribute([-.3, 0, 0, .3, 0, 0, 0, -.62, 0], 3)); flag.setAttribute('uv', new Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2)); flag.computeVertexNormals(); put(s, mat.tint, colored(place(flag, s, u * span, y), tones[i % 5]), false); } };
  const cars = []; // coches aparcados, los coloca escena.js

  buildLandmarks({put, place, box, mat, std, chunkAt, strip, wall, rail, table, planter, spans, hip, gable, chunk: CHUNK});

  /* Plaza y zona de bares */
  for (let s = 92; s < 400; s += 26) { const l = at(s).half + 1.3; lampPost(s, l); lampPost(s + 13, -l); }
  const bars = zone('bares');
  for (let s = bars.start + 6; s < bars.end - 8; s += 3.4) { const c = at(s), d = Math.floor((s - bars.start) / 34) % 2 ? 1 : -1; if (Math.abs(c.curve) > .02) continue; table(s, d * (c.half + 1.9), 0); if (r() < .7) table(s + .4, d * (c.half + 4), 0); }
  for (let s = bars.start + 10; s < bars.end - 10; s += 17) { const c = at(s); if (Math.abs(c.curve) > .02) continue; const d = Math.floor((s - bars.start) / 34) % 2 ? 1 : -1; const g = box(4.2, .09, 12).rotateZ(d * -.16); put(s, mat.awning, place(g, s, d * (c.half + 3), 3)); for (const e of [-5.5, 5.5]) put(s, mat.metal, place(box(.07, 3, .07), s + e, d * (c.half + 1.1), 1.5)); planter(s, -d * (c.half + 1)); planter(s + 7, -d * (c.half + 1), true); }
  for (let s = bars.start + 4; s < bars.end; s += 15) bunting(s);
  for (const id of ['lehendakari']) for (let s = zone(id).start + 8; s < zone(id).end; s += 24) { const l = at(s).half + .9; lampPost(s, l); lampPost(s + 12, -l); }
  /* Puente de Ariz */
  const ariz = zone('ariz');
  for (const d of [-1, 1]) for (let s = RIVER - 58; s <= RIVER + 58; s += 23.2) oldLamp(s, d * (at(s).half + 2.45));
  { at(RIVER, 0, p); const w = new Mesh(new PlaneGeometry(330, 74).rotateX(-Math.PI / 2), mat.water); w.position.set(p.x, p.y - 7.2, p.z); w.rotation.y = p.angle; chunkAt(RIVER).add(w); }
  /* A-8: mediana, la otra calzada, pantallas contra el ruido y pórticos */
  const a8 = zone('a8');
  wall(a8.start - 30, a8.end, c => c.half + .6, mat.concrete, .95, .32);
  spans(a8.start + 20, a8.end - 20, CHUNK, (a, b) => receive((a + b) / 2, strip(a, b, 5, c => [[c.half + 12.5, .02], [c.half + 1, .02]], (l, s, c) => [(l - c.half - 1) / 11.5 * .9 + .04, s / 12]), roads.autopista));
  rail(a8.start, a8.end, c => c.half + 13, mat.metal); rail(a8.start, a8.start + 130, c => -c.half - .5, mat.metal); wall(a8.start + 130, a8.start + 430, c => -c.half - 1, mat.screen, 4.2, .16); rail(a8.start + 430, a8.end, c => -c.half - .5, mat.metal);
  for (let s = a8.start + 20; s < a8.end; s += 48) lampPost(s, at(s).half + .6, mat.metal, 9);
  gantry(a8.start + 90, ['A-8  ↑', 'Donostia · San Sebastián']); gantry(a8.start + 500, ['Hospital  →', 'Galdakao · Usansolo']); gantry(a8.end - 330, ['AP-8  ↑   Durango', '↖  Gernika · BI-635']);
  { // Pintada en la pantalla
    const s = a8.start + 290, map = T.canvas(1024, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = 'italic 900 104px "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#17222d'; g.strokeText('¡VIVAN LOS NOVIOS!', w / 2, h / 2, w - 40); g.fillStyle = '#f2b640'; g.fillText('¡VIVAN LOS NOVIOS!', w / 2, h / 2, w - 40); }, {repeat: false}), c = at(s), m = new Mesh(new PlaneGeometry(20, 3.1), new MeshStandardMaterial({map, transparent: true, side: DoubleSide})); at(s, -c.half - .8, p); m.position.set(p.x, p.y + 2.2, p.z); m.rotation.y = p.angle + Math.PI / 2; chunkAt(s).add(m);
  }
  /* Salida a la izquierda, cuesta de la gasolinera, túnel, desvío y camino de árboles */
  const climb = zone('subida'), tunnel = zone('tunel'), turn = zone('desvio'), forest = zone('bosque'), out = zone('salida'), pump = datos.hitos.repsol[0] + 12;
  const sides = (from, to) => { for (const d of [-1, 1]) rail(from, to, c => d * (c.half + .5), mat.metal); };
  sides(zone('enlace').start + 70, a8.start); sides(out.start + 20, pump - 50); sides(pump + 50, tunnel.start - 1); sides(tunnel.end + 1, turn.end - 30);
  for (const s of [out.start + 30, out.start + 48, out.start + 66, out.start + 84]) { const l = -at(s).half - 1.4; put(s, mat.metal, place(box(.1, 2, .1), s, l, 1)); const g = T.sign(['‹‹‹'], {bg: '#20262c', ink: '#ffffff', w: 256, h: 200, font: '900 190px Arial, sans-serif', border: false}), m = new Mesh(new PlaneGeometry(2, 1.5), std({map: g})); at(s, l, p); m.position.set(p.x, p.y + 1.9, p.z); m.rotation.y = p.angle + Math.PI; chunkAt(s).add(m); }
  rail(pump + 60, tunnel.start - 60, c => -c.half - 2.4, mat.redFence, 1.3, 2);
  for (let s = climb.start + 20; s < tunnel.start - 20; s += 42) lampPost(s, at(s).half + 1, mat.metal, 9);
  const white = {bg: '#f7f5ee', ink: '#22262a'};
  board(out.start + 6, at(out.start + 6).half + 3.4, 3.1, 4.6, 2.3, ['← Gernika', 'BI-635'], {bg: '#e07b2c'}); board(pump - 78, -at(pump - 78).half - 3.4, 2.9, 2.6, 2.4, ['⛽', '100 m'], {bg: '#1f58a5'});
  board(tunnel.start - 90, -at(tunnel.start - 90).half - 4.2, 3, 4, 2, ['Túnel', 'Urdinbide'], {bg: '#e07b2c'}); board(turn.start + 60, at(turn.start + 60).half + 3.2, 2.8, 3.6, 1.7, ['← Agirre auzoa'], white); board(forest.start + 46, at(forest.start + 46).half + 2.6, 2, 2.6, 1.3, ['↑ Pagaigoikoa'], {bg: '#4d382b', ink: '#fff6e2'});
  for (const s of [forest.start + 330, forest.end - 190]) board(s, -at(s).half - 2, 1.5, 1.9, 1.1, [s < forest.end - 300 ? '¡Ya casi!' : 'Boda →'], {bg: '#f4efe2', ink: '#2c3e50', font: 'italic 600 84px Georgia, serif'});
  // El monte por encima del túnel
  spans(tunnel.start + 1, tunnel.end - 1, CHUNK, (a, b) => receive((a + b) / 2, strip(a, b, 7, (c, s) => { const w = c.half + 4, e = Math.max(10, ground(s, w)), f = Math.max(10, ground(s, -w)); return [[w, e], [w * .5, Math.max(11.4, e + .6)], [0, Math.max(11.6, e + .9)], [-w * .5, Math.max(11.4, f + .6)], [-w, f]]; }, (l, s) => [l / 11, s / 11]), mat.grass));

  /* ---------- Árboles ---------- */
  const leafMat = (map) => { const m = new MeshLambertMaterial({map, alphaTest: .36, side: DoubleSide}); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; return m; };
  const cards = (list, mid) => { const g = mergeGeometries(list.map(([w, h, x, y, z, ry, rx]) => new PlaneGeometry(w, h).rotateX(rx).rotateY(ry).translate(x, y, z))), n = g.attributes.normal, a = g.attributes.position; for (let i = 0; i < n.count; i++) { const v = new Vector3(a.getX(i), (a.getY(i) - mid) * .9 + .55, a.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; };
  const pineCrown = cards([[4.6, 4.6, .1, 11.6, 0, .3, -1.15], [4.4, 4.4, 0, 13.3, .1, 2.1, -1.1], [3.9, 4.2, 0, 12.8, 0, 0, 0], [3.9, 4.2, 0, 12.8, 0, Math.PI / 2, 0], [2.9, 3.6, 0, 15.4, 0, .8, 0], [2.9, 3.6, 0, 15.4, 0, 2.37, 0]].map(v => [v[0] * 1.3, v[1] * 1.25, ...v.slice(2)]), 12.4);
  const oakCrown = cards([[5.6, 5, 0, 5.6, 0, 0, 0], [5.6, 5, 0, 5.6, 0, Math.PI / 3, 0], [5.6, 5, 0, 5.6, 0, Math.PI * 2 / 3, 0], ...[0, 1, 2, 3, 4].map(i => [3.5, 3.5, Math.sin(i * 1.257) * 1.5, 5.1 + (i % 2) * .8, Math.cos(i * 1.257) * 1.5, i * 1.257, -.45]), [4, 4, 0, 7, .2, .7, -1]], 5.3);
  const bushCrown = cards([[2.6, 1.9, 0, .8, 0, 0, 0], [2.6, 1.9, 0, .8, 0, Math.PI / 2, 0], [2.6, 2.4, 0, 1, 0, .6, -1.3]], .5);
  const pineTrunk = new CylinderGeometry(.13, .27, 14.5, 6, 1, true).translate(0, 7, 0), oakTrunk = new CylinderGeometry(.2, .36, 4.6, 6, 1, true).translate(0, 2, 0);
  const barkMat = new MeshLambertMaterial({map: T.bark()}), needleMat = leafMat(T.needles()), leafyMat = leafMat(T.leaves());
  const kinds = {pine: [[pineTrunk, barkMat], [pineCrown, needleMat]], oak: [[oakTrunk, barkMat], [oakCrown, leafyMat]], bush: [[bushCrown, leafyMat]]};
  const trees = new Map(), inBuilding = datos.casas.map(c => [c[0], -c[1], Math.max(c[2], c[3]) * .62 + 2]);
  const plant = (kind, s, l, size = 1) => {
    at(s, l, p); const x = p.x, z = p.z, c = clearance(x, z, 30); if (c.edge < (kind === 'bush' ? 1 : 2.2)) return; if (inBuilding.some(b => Math.abs(b[0] - x) < b[2] && Math.abs(b[1] - z) < b[2])) return; if (marks.some(m => Math.hypot(m.x - x, m.z - z) < m.d * .8)) return;
    const k = Math.floor(s / CHUNK) + kind; (trees.get(k) ?? trees.set(k, {kind, s, list: []}).get(k)).list.push([x, p.y + ground(s, l) - .1, z, size * (.8 + r() * .5), r() * 7]);
  };
  const cover = (s, l) => { const o = [-110, -60, -28, 28, 60, 110], k = o.reduce((b, v, i) => Math.abs(v - l) < Math.abs(o[b] - l) ? i : b, 0); return datos.suelo[k][clamp(Math.round(s / 10), 0, datos.suelo[k].length - 1)]; };
  for (let s = a8.start - 420; s < FINISH - 10; s += 2.1 / density) {
    const z = zoneAt(s), c = at(s), min = z.id === 'a8' ? 15 : 0; if (z.id === 'tunel' && Math.min(s - z.start, z.end - s) < 9) continue;
    for (const d of [-1, 1]) {
      const lo = d > 0 && min ? min + c.half : c.half + 2.6, woods = z.id === 'bosque' || z.id === 'tunel' || z.id === 'desvio';
      const l = d * (lo + Math.pow(r(), 1.5) * (z.id === 'bosque' ? 42 : 95)), type = cover(s, l);
      if (z.id === 'bosque') { if (s < forest.start + 34) continue; if (s < forest.end - 70 || r() < .3) plant('pine', s, l, 1.15); if (r() < .3) plant('bush', s + r(), d * (lo + r() * 9), .8); }
      else if (type === '1') plant(r() < (woods ? .7 : .55) ? 'pine' : 'oak', s, l, 1); else if (r() < .13) plant('oak', s, l, .85);
      if (r() < .1) plant('bush', s, d * (lo + r() * 14), 1);
    }
  }
  for (let s = 92; s < 270; s += 13) plant('oak', s, at(s).half + 5.2, .62);
  for (let s = ariz.start - 90; s < ariz.start + 20; s += 9) plant('oak', s, -at(s).half - 6.5, .75);
  for (let s = ariz.start + 190; s < a8.start; s += 5) { plant('oak', s, (r() < .5 ? -1 : 1) * (12 + r() * 30), .9); }
  // Dos hileras de árboles marcan la línea recta hasta el caserío
  for (let s = forest.start + 40; s < forest.end - 40; s += 7.5) for (const d of [-1, 1]) plant('pine', s + r() * 1.5, d * (at(s).half + 3.1 + r() * .5), 1.12);
  for (const [x, y, k] of [[FINISH + 30, 26, 1.9], [FINISH + 14, -24, 1.4], [FINISH + 48, -34, 1.6], [FINISH + 80, 30, 1.5]]) plant('oak', x, y, k);
  const dummy = new Object3D();
  for (const {kind, s, list} of trees.values()) for (const [g, m] of kinds[kind]) { const mesh = new InstancedMesh(g, m, list.length); list.forEach(([x, y, z, k, t], i) => { dummy.position.set(x, y, z); dummy.scale.set(k, k * (1 + (t % 1) * .25), k); dummy.rotation.y = t; dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); }); mesh.castShadow = true; mesh.receiveShadow = m === barkMat; mesh.computeBoundingSphere(); chunkAt(s).add(mesh); }

  /* ---------- Gente animando ---------- */
  const people = [];
  for (let s = 6; s < 80; s += 1.7) people.push([s, at(s).half + 1.2 + r() * 2.6], [s, -at(s).half - 1 - r() * 1.6]);
  for (let s = bars.start + 4; s < bars.end - 4; s += 1.25) { const d = r() < .5 ? -1 : 1; people.push([s, d * (at(s).half + .9 + r() * 4)]); }
  for (let s = 110; s < 400; s += 5) people.push([s, (r() < .6 ? 1 : -1) * (at(s).half + 1.2 + r() * 3)]);
  for (let s = zone('lehendakari').start; s < zone('lehendakari').end; s += 7) people.push([s, (r() < .5 ? 1 : -1) * (at(s).half + 1.6 + r() * 2)]);
  for (let s = FINISH - 34; s < FINISH + 22; s += 1.5) for (const d of [-1, 1]) people.push([s, d * (at(s).half + .9 + r() * 2)]);
  const crowd = buildCrowd(people.map(([s, l]) => { at(s, l, p); return {s, x: p.x, y: p.y + .16, z: p.z, face: p.angle - Math.sign(l) * Math.PI / 2, party: s < bars.end, wedding: s > FINISH - 60}; }), r, CHUNK, chunkAt, density > 1);

  // Sombras de contacto de personas y árboles
  const spots = new Map(), spot = (s, x, y, z, w) => { const k = Math.floor(s / CHUNK); (spots.get(k) ?? spots.set(k, []).get(k)).push([x, y, z, w]); };
  for (const [s, l] of people) { at(s, l, p); spot(s, p.x, p.y + .185, p.z, 1.05); }
  for (const {kind, s, list} of trees.values()) if (kind !== 'bush') for (const [x, y, z, k] of list) if (clearance(x, z, 30).edge < 14) spot(s, x, y + .2, z, 3.4 * k);
  const spotMat = new MeshBasicMaterial({map: T.blob(), color: '#05070c', transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3}), spotGeo = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  for (const [k, list] of spots) { const mesh = new InstancedMesh(spotGeo, spotMat, list.length); list.forEach(([x, y, z, w], i) => { dummy.position.set(x, y, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(w, 1, w); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); }); mesh.computeBoundingSphere(); mesh.renderOrder = 1; chunks[Math.min(k, chunks.length - 1)].add(mesh); }

  for (const {c, material, shadow, list} of pools.values()) { const m = new Mesh(mergeGeometries(list), material); m.castShadow = shadow; m.receiveShadow = true; c.add(m); list.forEach(g => g.dispose()); }
  pools.clear();
  for (const c of chunks) c.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); });

  /* ---------- Cielo y montes ---------- */
  const mood = {top: new Color(), low: new Color(), sun: new Vector3(), glow: new Color(), haze: new Color(), hill: new Color()};
  const sky = new Mesh(new SphereGeometry(1400, 32, 20), new ShaderMaterial({side: BackSide, depthWrite: false, fog: false, uniforms: {top: {value: mood.top}, low: {value: mood.low}, sun: {value: mood.sun}, glow: {value: mood.glow}, map: {value: T.clouds()}},
    vertexShader: 'varying vec3 d;varying vec2 u;void main(){d=normalize(position);u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 top,low,sun,glow;uniform sampler2D map;varying vec3 d;varying vec2 u;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.62,h),.72));float s=max(dot(n,sun),0.);c+=glow*(pow(s,9.)*.34+pow(s,90.)*.5+pow(s,1600.)*7.);float k=texture2D(map,vec2(u.x*2.,u.y*1.5-.42)).a*smoothstep(.02,.2,h);c=mix(c,mix(vec3(1.95),low*1.9+glow*.25,.3)*(.72+.28*texture2D(map,vec2(u.x*2.,u.y*1.5-.42)).r)+glow*pow(s,5.)*.5,min(k*1.1,.94));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
  sky.renderOrder = -3; sky.frustumCulled = false;
  const N = datos.montes[0].length, LAYERS = 2, ring = new BufferGeometry(), ringPos = new Float32Array((N + 1) * 2 * 3 * LAYERS), ringTone = new Float32Array((N + 1) * 2 * LAYERS), ringIdx = [];
  for (let q = 0; q < LAYERS; q++) for (let i = 0; i < N; i++) { const a = (q * (N + 1) + i) * 2; ringIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  for (let i = 0; i < ringTone.length; i++) ringTone[i] = (i % 2) + (i >= (N + 1) * 2 ? 2 : 0);
  ring.setAttribute('position', new BufferAttribute(ringPos, 3)); ring.setAttribute('tone', new BufferAttribute(ringTone, 1)); ring.setIndex(ringIdx);
  const hills = new Mesh(ring, new ShaderMaterial({side: DoubleSide, fog: false, uniforms: {haze: {value: mood.haze}, hill: {value: mood.hill}}, vertexShader: 'attribute float tone;varying float t;varying vec3 w;void main(){t=tone;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 haze,hill;varying float t;varying vec3 w;float n(vec2 p){return fract(sin(dot(floor(p),vec2(12.9,78.2)))*43758.5);}void main(){float l=t>1.5?1.:0.,u=t-l*2.;float a=atan(w.z,w.x);vec3 c=mix(haze,mix(hill,haze,l>.5?.1:.5),smoothstep(-.1,.75,u));c*=.94+.1*n(vec2(a*220.,w.y*.12));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
  hills.renderOrder = -2; hills.frustumCulled = false; hills.material.depthWrite = false;
  const floor = new Mesh(new CircleGeometry(1100, 40).rotateX(-Math.PI / 2), new MeshLambertMaterial({color: '#6c8a4a'}));
  scene.add(sky, hills, floor);
  const times = [   // de la tarde al atardecer, según se avanza
    [0, {top: '#1769cf', low: '#b9e0f6', glow: '#ffe2ae', haze: '#bcd8e6', hill: '#3f7d52', light: '#ffebcb', power: 4.9, ambient: 1.9, sun: [.5, .62, -.42]}],
    [190, {top: '#1769cf', low: '#b9e0f6', glow: '#ffe2ae', haze: '#bcd8e6', hill: '#3f7d52', light: '#ffebcb', power: 5, ambient: 1.9, sun: [-.36, .6, -.56]}],
    [820, {top: '#1a6bcf', low: '#bde1f4', glow: '#ffe0a8', haze: '#bfd9e4', hill: '#3e7b4f', light: '#ffebcb', power: 4.9, ambient: 1.9, sun: [-.5, .6, -.4]}],
    [1060, {top: '#1a6bcf', low: '#bde1f4', glow: '#ffe0a8', haze: '#bfd9e4', hill: '#3e7b4f', light: '#ffebcb', power: 4.9, ambient: 1.9, sun: [-.42, .62, .5]}],
    [a8.start, {top: '#1b6fcd', low: '#c8e5f0', glow: '#ffdca0', haze: '#c2dae0', hill: '#3a7446', light: '#ffeed4', power: 4.9, ambient: 1.85, sun: [-.15, .7, .6]}],
    [climb.start, {top: '#2f78c8', low: '#ece4d0', glow: '#ffd28c', haze: '#d2dcd2', hill: '#43774c', light: '#ffead0', power: 4.9, ambient: 1.85, sun: [-.6, .46, .45]}],
    [forest.start, {top: '#3a7cc2', low: '#f7d5a6', glow: '#ffb45e', haze: '#e8c698', hill: '#477a47', light: '#ffd7a0', power: 5.2, ambient: 2, sun: [-.4, .46, .7]}],
    [FINISH, {top: '#3f80c6', low: '#f6dfbf', glow: '#ffbf7a', haze: '#e6d6b8', hill: '#467a49', light: '#ffdcae', power: 5, ambient: 2.3, sun: [.56, .48, .52]}]];
  const ca = new Color(), cb = new Color(), mixTone = (out, a, b, t) => out.copy(ca.set(a)).lerp(cb.set(b), t);
  const state = {light: new Color(), power: 3, ambient: 1, mood};
  return {
    chunks, crowd, state,
    update(s, camera, far) {
      for (const c of chunks) c.visible = Math.hypot(c.userData.x - camera.position.x, c.userData.z - camera.position.z) < far;
      let i = times.length - 2; while (i && times[i][0] > s) i--;
      const [s0, a] = times[i], [s1, b] = times[i + 1], t = clamp((s - s0) / (s1 - s0), 0, 1);
      for (const k of ['top', 'low', 'glow', 'haze', 'hill']) mixTone(mood[k], a[k], b[k], t);
      mixTone(state.light, a.light, b.light, t); state.power = lerp(a.power, b.power, t); state.ambient = lerp(a.ambient, b.ambient, t);
      mood.sun.set(...a.sun.map((v, k) => lerp(v, b.sun[k], t))).normalize();
      sky.position.copy(camera.position); hills.position.copy(camera.position); floor.position.set(camera.position.x, at(s).y - 42, camera.position.z);
      const f = clamp(s / 400, 0, datos.montes.length - 1.001), k = Math.floor(f), m0 = datos.montes[k], m1 = datos.montes[k + 1], R = 1150;
      for (let q = 0; q < LAYERS; q++) for (let j = 0; j <= N; j++) {
        const angle = j / N * Math.PI * 2, e = lerp(m0[j % N], m1[j % N], f - k), e2 = lerp(m0[(j * 7 + 31) % N], m1[(j * 7 + 31) % N], f - k), h = Math.tan((q ? e * .62 + Math.sin(j * 1.7) * .35 + e2 * .06 : e * 1.25 + .6) * Math.PI / 180) * R, o = (q * (N + 1) + j) * 6, x = Math.cos(angle) * R, z = -Math.sin(angle) * R;
        ringPos[o] = x; ringPos[o + 1] = -120; ringPos[o + 2] = z; ringPos[o + 3] = x; ringPos[o + 4] = h; ringPos[o + 5] = z;
      }
      ring.attributes.position.needsUpdate = true;
    },
  };
}
