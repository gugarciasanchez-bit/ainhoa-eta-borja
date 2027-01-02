// El caserío de Pagaigoikoa, a partir de las fotos de la web: piedra abajo, entramado de madera, balcón y tejado a dos aguas.
import {BoxGeometry, ConeGeometry, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Shape, SphereGeometry} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './texturas.js';
import {solid} from './relieve.js';
export function buildFarmhouse() {
  const std = o => solid({roughness: .9, ...o}), stone = std({map: T.stone(), relief: 1.3}), lime = std({color: '#f3eee2'}), beam = std({map: T.wood()}), tile = std({map: T.roofTiles(), relief: 1.5}), glass = std({color: '#31485a', roughness: .2, metalness: .3, emissive: '#ffb45c', emissiveIntensity: .3}), blue = std({color: '#2f5f8e'}), inside = std({color: '#2a211c', emissive: '#7a4520', emissiveIntensity: .35}), flowers = [std({color: '#b8407e'}), std({color: '#e0792e'}), std({color: '#f3ead6'})], green = std({color: '#476a3c'}), warm = new MeshBasicMaterial({color: '#ffe0a0'});
  const all = new Group(), pool = new Map(), put = (g, m) => { if (g.index) g = g.toNonIndexed(); (pool.get(m) ?? pool.set(m, []).get(m)).push(g); };
  const box = (w, h, d, x, y, z, m, u = 2.6, rz = 0) => { const g = new BoxGeometry(w, h, d).toNonIndexed(), a = g.attributes; for (let i = 0; i < a.position.count; i++) { const nx = Math.abs(a.normal.getX(i)) > .5, ny = Math.abs(a.normal.getY(i)) > .5; a.uv.setXY(i, (nx ? a.position.getZ(i) : a.position.getX(i)) / u, (ny ? a.position.getZ(i) : a.position.getY(i)) / u); } if (rz) g.rotateZ(rz); put(g.translate(x, y, z), m); };
  const W = 22, D = 17, LOW = 4.2, MID = 7.4, TOP = 11.6, prism = (pts, d, z, m, u = 3) => { const s = new Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new ExtrudeGeometry(s, {depth: d, bevelEnabled: false}), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / u, uv.getY(i) / u); g.translate(0, 0, z); put(g, m); };
  // Planta baja de piedra con el soportal en el centro
  for (const d of [-1, 1]) box(7.2, LOW, D, d * 7.4, LOW / 2, -D / 2, stone); box(8, LOW, D - 5, 0, LOW / 2, -D / 2 - 2.5, stone); box(6.4, 3, .2, 0, 1.6, -4.85, inside); box(.6, LOW, .6, 0, LOW / 2, -.5, stone); box(8.4, .5, .6, 0, LOW - .1, -.3, beam);
  // Planta alta encalada, con el piñón
  prism([[-W / 2, LOW], [W / 2, LOW], [W / 2, MID], [0, TOP], [-W / 2, MID]], D, -D, lime);
  box(W + .2, .36, .22, 0, LOW + .2, .06, beam); box(W + .1, .28, .2, 0, MID, .06, beam); for (const x of [-10.8, -7.4, -4.2, 4.2, 7.4, 10.8]) box(.34, MID - LOW, .2, x, (MID + LOW) / 2, .06, beam); for (const x of [-4.2, 4.2, 0]) box(.3, (x ? 2.4 : 1), .2, x, MID + (x ? 1.2 : 3.2), .06, beam);
  for (const d of [-1, 1]) { box(.26, 4, .2, d * 9.2, 5.8, .05, beam, 2.6, d * .85); box(.26, 3.6, .2, d * 5.8, 5.8, .05, beam, 2.6, -d * .85); box(.24, 3, .2, d * 2.4, 8.7, .05, beam, 2.6, d * .9); }
  // Tejado con mucho vuelo y sus tornapuntas
  const slope = (TOP - MID) / (W / 2); prism([[-W / 2 - 2.3, MID - 2.3 * slope], [0, TOP], [W / 2 + 2.3, MID - 2.3 * slope], [W / 2 + 2.3, MID - 2.3 * slope + .34], [0, TOP + .36], [-W / 2 - 2.3, MID - 2.3 * slope + .34]], D + 3, -D - .9, beam); prism([[-W / 2 - 2.5, MID - 2.5 * slope + .32], [0, TOP + .36], [W / 2 + 2.5, MID - 2.5 * slope + .32], [W / 2 + 2.5, MID - 2.5 * slope + .52], [0, TOP + .58], [-W / 2 - 2.5, MID - 2.5 * slope + .52]], D + 3.2, -D - 1, tile, 4);
  for (const d of [-1, 1]) { box(.24, 3, .24, d * (W / 2 + .9), MID - 1.9, 1, beam, 2.6, -d * .72); for (const z of [.6]) box(.3, .3, 1.8, d * W / 4, MID + 1.9, z, beam); }
  // Balcón
  box(8.6, .24, 1.7, 0, LOW + .5, .9, beam); box(8.6, .14, .12, 0, LOW + 1.75, 1.66, beam); box(8.6, .12, .12, 0, LOW + .75, 1.66, beam); for (let i = 0; i <= 30; i++) box(.075, 1, .075, -4.2 + i * .28, LOW + 1.24, 1.66, beam); for (const d of [-1, 1]) { box(.18, 1.35, .18, d * 4.25, LOW + 1.2, 1.64, beam); box(.1, .12, 1.6, d * 4.25, LOW + 1.75, .9, beam); }
  for (const x of [-2.3, 0, 2.3]) { box(1.25, 2.2, .12, x, LOW + 1.75, .05, beam); box(1, 2, .14, x, LOW + 1.75, .08, glass); box(.09, 2, .17, x, LOW + 1.75, .09, blue); }
  for (const [x, y, w, h] of [[-7.4, 5.9, 1.1, 1.1], [7.4, 5.9, 1.1, 1.1], [-.9, 9.6, .8, .7], [.9, 9.6, .8, .7], [-7.6, 2.5, 1, 1.1], [7.6, 2.5, 1, 1.1]]) { box(w + .3, h + .3, .12, x, y, .06, beam); box(w, h, .14, x, y, .09, glass); }
  // Anexos, bancos, flores y luces
  box(5, 3, 9, -13.4, 1.5, -6, stone); prism([[-16.6, 2.8], [-10.9, 4.9], [-10.9, 5.1], [-16.6, 3]], 10, -11, tile, 4); box(4, 2.8, 8, 13, 1.4, -7, lime); prism([[10.9, 4.7], [15.8, 2.6], [15.8, 2.8], [10.9, 4.9]], 9, -11.5, tile, 4);
  for (const x of [-7.4, 7.4]) { box(3.2, .14, .5, x, .55, .7, beam); for (const e of [-1.2, 1.2]) box(.16, .5, .4, x + e, .27, .7, beam); }
  for (let i = 0; i < 9; i++) { const x = -4 + i; for (let k = 0; k < 3; k++) put(new SphereGeometry(.15, 7, 5).translate(x + Math.sin(k * 2 + i) * .2, LOW + .95 + (k % 2) * .16, 1.85), flowers[(i + k) % 3]); put(new SphereGeometry(.2, 7, 5).translate(x, LOW + .82, 1.8), green); }
  const bulbs = []; for (const [a, b] of [[[-11, 7, 2.4], [-7.5, 4.2, 15]], [[11, 7, 2.4], [7.5, 4.2, 15]], [[-11, 7, 2.4], [0, 8.4, 2.2]], [[11, 7, 2.4], [0, 8.4, 2.2]]]) for (let i = 0; i <= 16; i++) { const t = i / 16; bulbs.push(new SphereGeometry(.085, 7, 5).translate(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * .9, a[2] + (b[2] - a[2]) * t)); } for (const g of bulbs) put(g, warm); for (const x of [-7.5, 7.5]) box(.12, 4.3, .12, x, 2.1, 15, beam);
  for (const [m, list] of pool) { const o = new Mesh(mergeGeometries(list), m); o.castShadow = m !== warm; o.receiveShadow = true; all.add(o); }
  const name = new Mesh(new BoxGeometry(5.4, 1, .12), std({map: T.sign(['PAGAIGOIKOA'], {bg: '#8d7454', ink: '#fffdf6', w: 1024, h: 190, font: '800 128px "Trebuchet MS", sans-serif', border: false})})); name.position.set(0, LOW - .75, .12); all.add(name);
  return all;
}
