// Personajes y objetos del juego: Ainhoa de espaldas, los invitados, el ramo, la copa y el zapato de tacón.
import {
  BoxGeometry, BufferAttribute, CapsuleGeometry, CylinderGeometry, Color, ExtrudeGeometry, Group, IcosahedronGeometry, LatheGeometry, MathUtils,
  Mesh, PlaneGeometry, RingGeometry, Shape, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const lathe = (points, segments = 40) => {
  const g = new LatheGeometry(points.map(([r, y]) => new Vector2(r, y)), segments), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 4, uv.getY(i) * 2);   // trama de la tela más fina
  return g;
};

/* ---------- Ramo ---------- */
// Cada pétalo es un disco que se curva alrededor del centro de la rosa, con el borde vuelto hacia fuera
function petal(width, height, lean, curl, cup) {
  const g = new RingGeometry(.001, 1, 12, 3), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), v = Math.max(0, (p.getY(i) + 1) / 2), a = u * width;
    const r = cup * (.30 + .70 * Math.sqrt(v)) + lean * v * v + curl * v ** 6 - .012 * u * u * v;
    p.setXYZ(i, Math.sin(a) * r, height * (v - .16 * v ** 7), Math.cos(a) * r);
  }
  g.computeVertexNormals();
  return g;
}
function tint(geometry, inner, outer, height) {
  const p = geometry.attributes.position, colors = new Float32Array(p.count * 3), a = new Color(inner), b = new Color(outer), c = new Color();
  for (let i = 0; i < p.count; i++) c.lerpColors(a, b, MathUtils.clamp(p.getY(i) / height, 0, 1) ** 1.7).toArray(colors, i * 3);
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  return geometry;
}
function rose(inner, outer, size) {
  const parts = [];
  for (const [count, width, height, lean, curl, cup] of [[2, 1.9, .135, -.006, 0, .022], [3, 1.35, .140, 0, .004, .042], [4, 1.05, .138, .008, .014, .064], [5, .88, .128, .020, .026, .086], [6, .76, .108, .036, .036, .104]]) {
    for (let i = 0; i < count; i++) {
      const g = petal(width, height, lean, curl, cup);
      g.rotateY((i + parts.length * .37) / count * Math.PI * 2);
      parts.push(g);
    }
  }
  const g = tint(mergeGeometries(parts), inner, outer, .125);
  g.scale(size, size, size);
  return g;
}
export function bouquetGeometry(palette) {
  const flowers = [], leaves = [], up = new Vector3(0, 1, 0), way = new Vector3();
  const spots = [[0, 0]];
  for (let i = 0; i < 6; i++) spots.push([.60, i / 6]);
  for (let i = 0; i < 11; i++) spots.push([1.14, i / 11 + .04]);
  const place = (g, theta, phi, r) => {
    way.set(Math.sin(theta) * Math.cos(phi), Math.cos(theta), Math.sin(theta) * Math.sin(phi));
    const m = new Mesh(); m.quaternion.setFromUnitVectors(up, way); m.position.copy(way).multiplyScalar(r); m.updateMatrix();
    return g.applyMatrix4(m.matrix);
  };
  spots.forEach(([theta, turn], i) => {
    const [inner, outer] = palette[i % palette.length];
    flowers.push(place(rose(inner, outer, i % 3 === 1 ? 1.0 : .9), theta, turn * Math.PI * 2, .20));
  });
  for (let i = 0; i < 16; i++) {
    const g = new PlaneGeometry(.13, .30, 2, 4), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const v = Math.max(0, p.getY(k) / .30 + .5); p.setXYZ(k, p.getX(k) * Math.sin(Math.PI * (.05 + .93 * v ** .8)), v * .30, Math.abs(p.getX(k)) * .5 - v * v * .06); }
    g.computeVertexNormals();
    leaves.push(place(g, 1.32 + (i % 2) * .22, i / 16 * Math.PI * 2, .15));
  }
  const stems = [];
  for (let i = 0; i < 7; i++) {
    const g = new CylinderGeometry(.014, .012, .42, 6), a = i / 7 * Math.PI * 2;
    g.rotateZ(Math.cos(a) * .10); g.rotateX(-Math.sin(a) * .10); g.translate(Math.cos(a) * .045, -.24, Math.sin(a) * .045);
    stems.push(g);
  }
  const ribbon = [lathe([[.055, -.30], [.075, -.20], [.105, -.06], [.16, .04]], 20)];
  for (const side of [-1, 1]) {
    const bow = new TorusGeometry(.055, .018, 6, 18); bow.scale(1.25, .75, 1); bow.translate(side * .07, -.16, .10); ribbon.push(bow);
    const tail = new BoxGeometry(.035, .30, .006); tail.rotateZ(side * .22); tail.translate(side * .055, -.33, .10); ribbon.push(tail);
  }
  return {flowers: mergeGeometries(flowers), leaves: mergeGeometries(leaves), stems: mergeGeometries(stems), ribbon: mergeGeometries(ribbon)};
}

/* ---------- Obstáculos ---------- */
export const glassGeometry = () => ({
  glass: lathe([[0, -.36], [.17, -.355], [.17, -.345], [.03, -.325], [.022, -.29], [.02, -.06], [.03, -.02], [.12, .04], [.185, .14], [.20, .25], [.185, .36], [.165, .45], [.158, .45], [.178, .36], [.192, .25], [.177, .145], [.11, .05], [0, .01]], 40),
  wine: lathe([[0, .015], [.105, .055], [.168, .145], [.182, .25], [0, .25]], 32),
});
export function heelGeometry() {
  const s = new Shape();   // de perfil: puntera a la izquierda y tacón de aguja a la derecha
  s.moveTo(-.40, -.20); s.quadraticCurveTo(-.44, -.13, -.34, -.10); s.quadraticCurveTo(-.20, -.04, -.12, -.035);
  s.quadraticCurveTo(.02, -.07, .10, .03); s.quadraticCurveTo(.18, .16, .235, .24); s.quadraticCurveTo(.30, .23, .32, .16);
  s.quadraticCurveTo(.345, .03, .29, -.04); s.lineTo(.272, -.235); s.lineTo(.232, -.235); s.lineTo(.215, -.02);
  s.quadraticCurveTo(.08, -.03, -.02, -.13); s.quadraticCurveTo(-.10, -.21, -.20, -.215); s.closePath();
  const g = new ExtrudeGeometry(s, {depth: .06, curveSegments: 12, bevelEnabled: true, bevelSize: .014, bevelThickness: .035, bevelSegments: 5});
  g.translate(0, 0, -.03);
  g.computeVertexNormals();
  return g;
}

/* ---------- Personas ---------- */
function limb(parent, material, length, from, to, x, y, z) {
  const pivot = new Group();
  pivot.position.set(x, y, z);
  const g = lathe([[0, 0], [from, .01], [from * .96, length * .5], [to, length], [0, length + to * .6]], 16);
  const mesh = new Mesh(g, material);
  pivot.add(mesh);
  parent.add(pivot);
  return pivot;
}
const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
};
const shadows = group => group.traverse(node => { if (node.isMesh) node.castShadow = node.receiveShadow = !node.userData.sheer; });

// Falda con pliegues: el radio ondula alrededor
function skirt(points, folds, depth) {
  const g = lathe(points, 96), p = g.attributes.position, top = points.at(-1)[1], bottom = points[0][1];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), low = MathUtils.clamp((top - y) / (top - bottom), 0, 1);
    const k = 1 + depth * low * Math.sin(a * folds) + depth * .5 * low * Math.sin(a * (folds * 2 - 1) + 1.3);
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function buildBride(m) {
  const bride = new Group(), body = new Group();
  bride.add(body);
  add(body, skirt([[.70, 0], [.69, .02], [.60, .22], [.46, .55], [.30, .85], [.205, 1.04]], 13, .06), m.gown);
  add(body, lathe([[.205, 1.0], [.20, 1.06], [.225, 1.2], [.262, 1.36], [.25, 1.45], [.18, 1.5], [0, 1.52]]), m.gown).scale.z = .78;
  const sash = add(body, new TorusGeometry(.205, .022, 8, 40), m.gold, 0, 1.05, 0); sash.rotation.x = Math.PI / 2; sash.scale.y = .8;
  for (let i = 0; i < 6; i++) add(body, new SphereGeometry(.012, 8, 6), m.gold, 0, 1.12 + i * .055, .172 + Math.min(i, 4) * .008);
  add(body, lathe([[.075, 1.46], [.062, 1.54], [.066, 1.64]], 20), m.skin);
  add(body, lathe([[0, 1.40], [.21, 1.43], [.17, 1.50], [.08, 1.54], [0, 1.55]], 28), m.skin).scale.z = .72;
  const head = new Group(); head.position.set(0, 1.76, 0); body.add(head);
  add(head, new SphereGeometry(.155, 32, 24), m.skin).scale.set(.92, 1.08, 1);
  const hair = add(head, new SphereGeometry(.172, 32, 24), m.hair, 0, .02, .022); hair.scale.set(.98, 1.05, .98);
  add(head, new SphereGeometry(.098, 24, 18), m.hair, 0, .035, .185).scale.set(1.12, .95, .8);
  for (const side of [-1, 1]) add(head, new SphereGeometry(.014, 10, 8), m.gold, side * .148, -.07, 0);
  // Tocado de flores sobre el moño
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - .5) * 2.7;
    const flower = add(head, new IcosahedronGeometry(i % 2 ? .034 : .043, 1), i % 3 ? m.blossom : m.gownLight, Math.sin(a) * .155, .13 + Math.cos(a) * .03, .10 - Math.abs(Math.sin(a)) * .07);
    flower.rotation.set(i, i * 2, 0);
  }
  // Velo: tela fina que deja pasar la luz
  const g = new PlaneGeometry(1, 1, 28, 24), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, v = .5 - p.getY(i), w = .13 + .42 * v ** .8, folds = Math.sin(u * 13 + v * 2) * .028 * v;
    p.setXYZ(i, u * w, 1.86 - v * 1.62, .19 + .06 * Math.sin(v * 3) + v * v * .44 - u * u * w * .42 + folds);
  }
  g.computeVertexNormals();
  const veil = add(body, g, m.veil); veil.userData.sheer = true; veil.renderOrder = 2;
  const arms = [-1, 1].map(side => {
    const arm = limb(body, m.skin, .56, .052, .036, side * .235, 1.42, 0);
    add(arm, new SphereGeometry(.05, 14, 10), m.skin, 0, .60, 0).scale.set(.8, 1.2, .8);
    return arm;
  });
  shadows(bride);
  return {bride, body, head, arms, veil: g, veilBase: g.attributes.position.array.slice()};
}

export const guestNames = ['salvia', 'medianoche', 'dorado', 'marfil'];
export function buildGuest(name, m) {
  const suit = name === 'medianoche' || name === 'marfil';
  const outfit = {salvia: m.sage, medianoche: m.midnight, dorado: m.mustard, marfil: m.linen}[name];
  const guest = new Group(), body = new Group();
  guest.add(body);
  const legs = [-1, 1].map(side => {
    const leg = limb(body, suit ? outfit : m.skin, .70, suit ? .088 : .062, suit ? .070 : .040, side * .098, .78, 0);
    leg.rotation.x = Math.PI;
    const shoe = add(leg, new CapsuleGeometry(.052, .11, 6, 14), suit ? m.leather : m.gold, 0, .735, -.035); shoe.rotation.x = Math.PI / 2; shoe.scale.set(1, 1, .8);
    return leg;
  });
  if (suit) {
    add(body, lathe([[.215, .66], [.222, .70], [.20, .94], [.225, 1.16], [.268, 1.34], [.245, 1.42], [.12, 1.48], [0, 1.49]], 40), outfit).scale.z = .68;
    add(body, new BoxGeometry(.006, .22, .01), m.leather, 0, .78, .149);
    const collar = add(body, new TorusGeometry(.083, .022, 8, 28), m.gownLight, 0, 1.475, 0); collar.rotation.x = Math.PI / 2;
  } else {
    add(body, skirt([[.43, .44], [.42, .46], [.34, .66], [.235, .90], [.185, 1.02]], 11, .07), outfit);
    add(body, lathe([[.186, 1.0], [.19, 1.06], [.225, 1.2], [.252, 1.33], [.235, 1.40], [.15, 1.455], [0, 1.46]], 40), outfit).scale.z = .74;
    const belt = add(body, new TorusGeometry(.19, .018, 8, 36), m.gold, 0, 1.02, 0); belt.rotation.x = Math.PI / 2; belt.scale.y = .8;
  }
  add(body, lathe([[.072, 1.42], [.062, 1.5], [.066, 1.6]], 18), m.skin);
  const head = new Group(); head.position.set(0, 1.71, 0); body.add(head);
  add(head, new SphereGeometry(.155, 32, 24), m.skin).scale.set(.92, 1.08, 1);
  for (const side of [-1, 1]) add(head, new SphereGeometry(.032, 12, 10), m.skin, side * .145, -.01, .01).scale.set(.5, 1, .8);
  const hairColor = {salvia: m.hairRed, medianoche: m.hair, dorado: m.hairDark, marfil: m.hairDark}[name];
  const hair = add(head, new SphereGeometry(.17, 32, 24, 0, Math.PI * 2, 0, Math.PI * (suit ? .60 : .70)), hairColor, 0, .025, .018); hair.rotation.x = .30;
  if (name === 'salvia') add(head, new SphereGeometry(.09, 20, 16), hairColor, 0, .17, .06);
  if (name === 'dorado') {   // pamela
    add(head, lathe([[.36, .06], [.355, .075], [.25, .098], [.168, .10], [.165, .19], [.12, .235], [0, .245]], 48), m.straw).rotation.x = .16;
    const band = add(head, new TorusGeometry(.168, .02, 8, 36), m.midnight, 0, .125, .02); band.rotation.x = Math.PI / 2 + .16;
  }
  if (name === 'marfil') {   // sombrero
    add(head, lathe([[.27, .10], [.268, .112], [.168, .105], [.158, .25], [.10, .265], [0, .235]], 40), m.straw).rotation.x = .10;
    const band = add(head, new TorusGeometry(.163, .022, 8, 36), m.midnight, 0, .135, .015); band.rotation.x = Math.PI / 2 + .10;
  }
  const arms = [-1, 1].map(side => {
    const arm = limb(body, suit ? outfit : m.skin, .54, suit ? .068 : .050, suit ? .055 : .036, side * .235, 1.35, 0);
    if (suit) { const cuff = add(arm, new CylinderGeometry(.05, .05, .035, 16), m.gownLight, 0, .565, 0); cuff.castShadow = false; }
    add(arm, new SphereGeometry(.055, 14, 10), m.skin, 0, .62, 0).scale.set(.85, 1.25, .7);
    return arm;
  });
  shadows(guest);
  guest.scale.setScalar(1.22);
  return {guest, body, head, legs, arms};
}
