// Los coches del tráfico, hechos por secciones, a lo largo del coche.
import {BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group, InstancedMesh, MeshPhysicalMaterial, MeshStandardMaterial, Object3D} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Cada sección: [z, media anchura, altura de abajo, altura de arriba, redondez]
export function loft(sections, rings = 28, fine = 5) {
  const list = []; for (let i = 0; i < sections.length - 1; i++) for (let k = 0; k < fine; k++) { const t = k / fine, a = sections[Math.max(0, i - 1)], b = sections[i], c = sections[i + 1], d = sections[Math.min(sections.length - 1, i + 2)]; list.push(b.map((_, j) => { const m0 = (c[j] - a[j]) / 2, m1 = (d[j] - b[j]) / 2, u = t * t, w = u * t; return (2 * w - 3 * u + 1) * b[j] + (w - 2 * u + t) * m0 * .8 + (3 * u - 2 * w) * c[j] + (w - u) * m1 * .8; })); } list.push(sections.at(-1));
  const pos = [], idx = [], n = list.length;
  for (const [z, w, y0, y1, e] of list) for (let j = 0; j < rings; j++) { const a = j / rings * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), p = 2 / e; pos.push(Math.sign(c) * Math.abs(c) ** p * w, (y0 + y1) / 2 + Math.sign(s) * Math.abs(s) ** p * (y1 - y0) / 2, z); }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < rings; j++) { const a = i * rings + j, b = i * rings + (j + 1) % rings, c = a + rings, d = b + rings; idx.push(a, b, c, b, d, c); }
  for (const [row, flip] of [[0, 1], [n - 1, 0]]) { const [z, , y0, y1] = list[row], k = pos.length / 3; pos.push(0, (y0 + y1) / 2, z); for (let j = 0; j < rings; j++) { const a = row * rings + j, b = row * rings + (j + 1) % rings; flip ? idx.push(k, b, a) : idx.push(k, a, b); } }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const bare = g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g; }, merge = l => mergeGeometries(l.map(bare)), box = (w, h, d, x, y, z) => new BoxGeometry(w, h, d).translate(x, y, z);
const glass = new MeshPhysicalMaterial({color: '#20323d', roughness: .06, metalness: .2, clearcoat: 1}), lamp = new MeshStandardMaterial({color: '#fffbe9', emissive: '#fff0c0', emissiveIntensity: 1.1}), rear = new MeshStandardMaterial({color: '#c11f22', emissive: '#ff2a18', emissiveIntensity: .9});
// Coches sencillos para el tráfico y los aparcados
export function buildTraffic(count, r) {
  const white = [loft([[-2, .7, .4, .9, 3.4], [-1.8, .84, .28, .98, 4], [0, .88, .26, .95, 5], [1.5, .84, .28, .86, 4], [2.05, .66, .36, .7, 3]], 16, 3), loft([[-1.55, .62, 1.38, 1.42, 4], [-.9, .68, 1.4, 1.46, 4], [.2, .66, 1.39, 1.44, 4], [.45, .6, 1.34, 1.38, 4]], 12, 2)], black = [loft([[-1.85, .6, .85, 1, 3], [-1.3, .7, .9, 1.4, 4], [.2, .7, .9, 1.42, 4], [1.05, .66, .84, .92, 3]], 14, 3), ...[-1, 1].flatMap(s => [1.25, -1.25].map(z => new CylinderGeometry(.32, .32, .22, 14).rotateZ(Math.PI / 2).translate(s * .78, .32, z)))], red = [-1, 1].map(s => box(.24, .14, .05, s * .6, .74, -2)), lights = [-1, 1].map(s => box(.26, .13, .06, s * .6, .68, 1.97));
  const paint = new MeshPhysicalMaterial({metalness: .2, roughness: .4, clearcoat: .8}), group = new Group(), meshes = [[merge(white), paint], [merge(black), glass], [merge(red), rear], [merge(lights), lamp]].map(([g, m]) => { const mesh = new InstancedMesh(g, m, count); mesh.castShadow = true; mesh.frustumCulled = false; group.add(mesh); return mesh; });
  const tones = ['#e8e9e6', '#25282c', '#8d9499', '#a8282c', '#2d4f78', '#ece9df', '#5d6a62'], c = new Color(); for (let i = 0; i < count; i++) meshes[0].setColorAt(i, c.set(tones[Math.floor(r() * tones.length)]));
  const o = new Object3D();
  return {group, set(i, x, y, z, angle, pitch = 0, visible = true) { o.position.set(x, y, z); o.rotation.set(-pitch, angle, 0, 'YXZ'); o.scale.setScalar(visible ? 1 : 0); o.updateMatrix(); for (const m of meshes) m.setMatrixAt(i, o.matrix); }, flush() { for (const m of meshes) m.instanceMatrix.needsUpdate = true; }};
}
