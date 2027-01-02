// Los lugares que tienen que reconocerse, modelados a partir de fotos: ayuntamiento, Social Antzokia, iglesia de San Pedro,
// Kafe Basoa, puente de Ariz, bar 5 Estrellas, hospital de Galdakao, gasolinera y túnel.
import {BoxGeometry, CircleGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, Shape, SphereGeometry, TorusGeometry, Vector2} from 'three';
import {at, datos, FINISH, ground, RIVER, zones} from './pista.js';
import * as T from './texturas.js';
const zone = id => zones.find(z => z.id === id), hito = datos.hitos;
export const sites = {ayuntamiento: [66, -33], social: [240, -35], iglesia: [302, 33], basoa: [hito.basoa[0], 17.2], estrellas: [hito.estrellas[0] + 4, 24.5], hospital: [hito.hospital[0], -118], repsol: [hito.repsol[0], 0]};
// Solares donde no se ponen los edificios del mapa ni árboles: [s, l, radio]
export const plots = [[...sites.ayuntamiento, 40], [...sites.social, 30], [244, -18, 24], [...sites.iglesia, 30], [...sites.basoa, 14], [...sites.estrellas, 27], [...sites.hospital, 92], [sites.repsol[0], -24, 30], [sites.repsol[0], 24, 30], [sites.repsol[0] + 26, -22, 20], [FINISH + 62, 0, 70]];

export function buildLandmarks({put, place, box, mat, std, chunkAt, strip, wall, rail, table, planter, spans, hip, gable, chunk}) {
  const m = {
    slab: std({map: T.slabs()}), slabDark: std({map: T.slabs('#6d6b69', '#55534f')}), pink: std({map: T.stucco('#c99a86')}), brick: std({map: T.brickwork(), relief: -1}), maroon: std({map: T.stucco('#a62b2c'), roughness: .8}), cream: std({map: T.stucco('#efe3c6')}), beige: std({map: T.stucco('#c9ab82')}), corten: std({map: T.corten(), roughness: .75}),
    lime: std({map: T.stucco('#f6f2e8')}), glass: std({color: '#5d86a3', metalness: .82, roughness: .1}), tower: new MeshStandardMaterial({color: '#7fc9d8', metalness: .7, roughness: .08, transparent: true, opacity: .62}), dark: std({color: '#3a3632', roughness: .6}), black: std({color: '#1c1a19', roughness: .55}), hedge: std({map: T.hedge()}), pinkFlower: std({color: '#e8638c'}), white: std({color: '#f3f1ea', roughness: .7}),
    basoaStone: std({color: '#4a403a', roughness: .45}), redBrick: std({map: T.brickwork(['#a8413d', '#b14a45', '#9d3a37', '#ad4641'], '#8f3532'), relief: 1}), awningGreen: std({color: '#157a5b', side: 2, roughness: .7}), parasol: std({color: '#f7f3e9', side: 2, roughness: .8}), gold: std({color: '#d9a94e', metalness: .85, roughness: .28}), orange: std({color: '#ff7a10', roughness: .45}), navy: std({color: '#14294f', roughness: .4}), redGloss: std({color: '#d8232f', roughness: .4}), hospital: std({map: T.stucco('#e9e5da')}), blind: std({color: '#8b6a50'}), glow: new MeshBasicMaterial({color: '#fff1cf'}), tunnelLamp: new MeshBasicMaterial({color: '#ffdf9a'}), lining: std({map: T.concrete(), side: 2, color: '#d8cfbd'}),
  };
  m.glow.color.multiplyScalar(1.8); m.tunnelLamp.color.multiplyScalar(2.6);
  // Un juego de piezas colocado en un punto del recorrido. Mirando a la fachada, x va hacia la derecha y z sale hacia la calle
  const kit = (s, l, turn, y0 = 0, pre = new Matrix4()) => {
    const k = {
      g: (geo, material, x = 0, y = 0, z = 0, ry = 0) => { if (ry) geo.rotateY(ry); geo.translate(x, y, z).applyMatrix4(pre); put(s, material, place(geo, s, l, y0, turn)); },
      b: (w, h, d, x, y, z, material, u = 0, v = u) => k.g(box(w, h, d, u, v), material, x, y, z),
      sub: (x, y, z, ry = 0) => kit(s, l, turn, y0, pre.clone().multiply(new Matrix4().makeTranslation(x, y, z)).multiply(new Matrix4().makeRotationY(ry))),
      mesh: (geo, material, x = 0, y = 0, z = 0, ry = 0) => { if (ry) geo.rotateY(ry); geo.translate(x, y, z).applyMatrix4(pre); const o = new Mesh(place(geo, s, l, y0, turn), material); chunkAt(s).add(o); return o; },
      text: (text, w, h, x, y, z, o = {}, glow = 0) => { const map = T.letters(text, {w: 1024, h: Math.round(1024 * h / w), ...o}); return k.mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({map, transparent: true, alphaTest: .2, roughness: .5, emissive: glow ? '#ffffff' : '#000000', emissiveMap: glow ? map : null, emissiveIntensity: glow}), x, y, z); },
      picture: (map, w, h, x, y, z, o = {}) => k.mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({map, roughness: .7, ...o}), x, y, z),
      // Ventana con marco, travesaños y alféizar
      win: (x, y, z, w, h, {frame = m.white, glass = m.glass, sill = null, cols = 2, top = .36, reveal = null, head = null} = {}) => {
        if (reveal) k.b(w + .5, h + .5, .16, x, y, z, reveal);
        k.b(w + .14, h + .14, .2, x, y, z + .02, frame); k.b(w, h, .22, x, y, z + .03, glass);
        for (let i = 1; i < cols; i++) k.b(.07, h * (1 - top), .26, x - w / 2 + w * i / cols, y - h * top / 2, z + .03, frame); if (top) k.b(w, .07, .26, x, y + h / 2 - h * top, z + .03, frame);
        if (sill) k.b(w + .5, .14, .5, x, y - h / 2 - .14, z + .1, sill);
        if (head) { k.b(w + .9, .2, .5, x, y + h / 2 + .32, z + .12, head); k.g(tri(w + 1, .5, .4), head, x, y + h / 2 + .42, z + .02); }
      },
    };
    return k;
  };
  const tri = (w, h, d) => { const q = new Shape(); q.moveTo(-w / 2, 0); q.lineTo(w / 2, 0); q.lineTo(0, h); return new ExtrudeGeometry(q, {depth: d, bevelEnabled: false}); };
  // Muro con arcos de medio punto
  const arcade = (w, h, d, n, {open = .66, spring = .5, low = 0} = {}) => { const q = new Shape(); q.moveTo(-w / 2, 0); q.lineTo(w / 2, 0); q.lineTo(w / 2, h); q.lineTo(-w / 2, h); const a = w / n; for (let i = 0; i < n; i++) { const x = -w / 2 + a * (i + .5), r = a * open / 2, y = h * spring, p = new Path(); p.moveTo(x - r, low + .01); p.lineTo(x - r, y); p.absarc(x, y, r, Math.PI, 0, true); p.lineTo(x + r, low + .01); p.lineTo(x - r, low + .01); q.holes.push(p); } const g = new ExtrudeGeometry(q, {depth: d, bevelEnabled: false, curveSegments: 10}), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 4); return g; };
  const baluster = (h = .75) => new LatheGeometry([[.07, 0], [.07, .06], [.035, .1], [.085, .28], [.04, .55], [.04, .64], [.07, .7], [.07, .75]].map(([a, b]) => new Vector2(a, b * h / .75)), 7);
  const balustrade = (k, x0, x1, y, z, material, step = .34) => { k.b(x1 - x0, .14, .34, (x0 + x1) / 2, y + .07, z, material); k.b(x1 - x0 + .1, .15, .4, (x0 + x1) / 2, y + .97, z, material); for (let x = x0 + step / 2; x < x1; x += step) k.g(baluster(), material, x, y + .14, z); for (let i = 0, n = Math.max(1, Math.round((x1 - x0) / 5)); i <= n; i++) k.b(.4, 1.1, .42, x0 + (x1 - x0) * i / n, y + .5, z, material); };
  const flag = (tones, draw) => T.canvas(192, 128, g => draw(g), {repeat: false});

  /* ---------- Ayuntamiento de Basauri ---------- */
  {
    const k = kit(...sites.ayuntamiento, Math.PI / 2), F = 6.5, D = 13, tones = {frame: m.white, sill: m.slab};
    k.b(48, 5.6, 21, 0, -1.2, 1, m.slabDark, 4); k.b(48, .12, 21, 0, 1.62, 1, mat.pavement, 2);                                  // plataforma
    k.b(33, 4, 7.5, -6, 3.6, -2.6, m.black); k.b(14, 4, 7.5, 16, 3.6, -2.6, m.slabDark, 4);                                        // bajos retranqueados
    for (const [x, w] of [[-18.5, 5], [-13, 5], [-7.5, 5]]) k.win(x, 3.4, 1.2, w, 3, {frame: mat.metal, cols: 3, top: .25}); k.win(0, 3.2, 1.2, 4.4, 2.8, {cols: 3, top: .2, frame: m.dark}); for (const [x, w] of [[7.2, 6], [13, 4], [19.6, 4]]) k.win(x, 3.6, 1.2, w, 2, {cols: 4, top: .25});
    for (const x of [-22, -13.6, -5.2, 3.2, 11.6, 22]) k.g(new CylinderGeometry(.46, .46, 4.1, 16), m.slab, x, 3.65, F - .9);
    k.b(46.4, 4.7, D, 0, 8, 0, m.slab, 4); k.b(47.6, .34, D + 1.3, 0, 10.5, 0, m.slabDark, 4); k.b(46.2, .1, D - .2, 0, 5.63, 0, m.cream);   // primera planta y cornisa corrida
    k.b(32.6, 1.1, D - .4, -6.9, 11.2, -.2, m.pink, 3); k.b(32.6, 2.9, D - .6, -6.9, 13, -.3, m.slab, 4); k.b(20.6, .75, D - .4, -12.9, 14.8, -.2, m.pink, 3); k.b(21.6, .3, D + .8, -12.9, 15.3, 0, m.slabDark, 4);
    for (let i = 0; i < 12; i++) { const x = -21.6 + i * 2.58; k.win(x, 8.1, F + .02, 1.75, 2.7, tones); k.win(x, 13, F - .55, 1.75, 2.35, tones); }
    k.b(31.4, .16, .5, -7.4, 6.55, F + .1, m.slabDark); k.b(31.4, .16, .5, -7.4, 11.7, F - .4, m.slabDark);
    k.b(13.2, 8.3, D, 2.8, 15.9, -.1, m.slab, 4); k.b(13.6, .3, D + .5, 2.8, 20.2, -.1, m.slabDark, 4);                              // cuerpo del reloj
    for (let i = 0; i < 6; i++) k.win(-3.55 + i * 2.58, 13, F + .42, 1.75, 2.35, tones); for (let i = 0; i < 3; i++) k.win(4.2 + i * 2.58, 17.7, F + .42, 1.8, 2.5, tones); k.b(8, .16, .45, 6.8, 16.3, F + .5, m.slabDark);
    k.g(new TorusGeometry(1.25, .06, 8, 40), m.white, -.5, 17.5, F + .5); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.g(new BoxGeometry(.07, .3, .07).rotateZ(-a), m.white, -.5 + Math.sin(a) * 1.25, 17.5 + Math.cos(a) * 1.25, F + .5); } k.g(new BoxGeometry(.09, .78, .06).translate(0, .34, 0).rotateZ(-1.43), m.white, -.5, 17.5, F + .52); k.g(new BoxGeometry(.07, 1.05, .06).translate(0, .48, 0).rotateZ(2.1), m.white, -.5, 17.5, F + .54);
    k.b(9.4, 5.6, 9, 14.6, 13.2, -2.5, m.brick, 3.4); k.b(9.8, .3, 9.4, 14.6, 16.1, -2.5, m.black);                                      // cuerpo de ladrillo y antena
    k.g(new CylinderGeometry(.05, .08, 9, 5), mat.metal, 12.5, 20.5, -3); for (const y of [20.5, 23]) k.g(new BoxGeometry(2.6, .05, .05), mat.metal, 12.5, y, -3, .5);
    k.b(2.2, 3, .2, 14.4, 8.1, F + .06, m.slabDark); k.b(1.7, 2.4, .3, 14.4, 8.1, F + .1, m.dark); k.g(new CylinderGeometry(.62, .2, 1.5, 6).scale(1, 1, .2), m.slabDark, 14.4, 8.1, F + .3);   // escudo
    k.b(9, .35, 2, -1.2, 5.75, F + .9, m.slabDark); { const map = T.canvas(256, 40, g => { g.fillStyle = '#d8232f'; g.fillRect(0, 0, 256, 40); g.fillStyle = '#1f6b43'; g.fillRect(0, 13, 256, 5); g.fillRect(0, 24, 256, 5); g.fillStyle = '#fff'; g.fillRect(0, 18, 256, 6); }, {repeat: false}); k.picture(map, 9, 1.4, -1.2, 6.5, F + 1.95); k.b(9, 1.35, .05, -1.2, 6.5, F + 1.9, m.redGloss); }
    const flags = [flag(0, g => { g.fillStyle = '#d5212e'; g.fillRect(0, 0, 192, 128); g.strokeStyle = '#1d8a4b'; g.lineWidth = 17; g.beginPath(); g.moveTo(0, 0); g.lineTo(192, 128); g.moveTo(192, 0); g.lineTo(0, 128); g.stroke(); g.fillStyle = '#fff'; g.fillRect(0, 56, 192, 16); g.fillRect(88, 0, 16, 128); }), flag(0, g => { g.fillStyle = '#c8202c'; g.fillRect(0, 0, 192, 128); g.fillStyle = '#f6c022'; g.fillRect(0, 32, 192, 64); }), flag(0, g => { g.fillStyle = '#c8202c'; g.fillRect(0, 0, 192, 128); g.fillStyle = '#2d4da0'; g.fillRect(0, 42, 192, 44); g.fillStyle = '#efe7d8'; g.fillRect(74, 32, 44, 60); }), flag(0, g => { g.fillStyle = '#24479c'; g.fillRect(0, 0, 192, 128); g.fillStyle = '#ffd43b'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(96 + Math.cos(i * Math.PI / 6) * 40, 64 + Math.sin(i * Math.PI / 6) * 40, 6, 0, 7); g.fill(); } })];
    flags.forEach((map, i) => { const x = -1.6 + i * 2.3; k.g(new CylinderGeometry(.05, .07, 7.4, 7), mat.metal, x, 23.9, 2); k.g(new SphereGeometry(.13, 8, 6), mat.metal, x, 27.6, 2); const g = new PlaneGeometry(2.5, 1.65, 10, 1), a = g.attributes.position; for (let j = 0; j < a.count; j++) { const u = a.getX(j) / 2.5 + .5; a.setZ(j, Math.sin(u * 7 + i) * .22 * u); a.setY(j, a.getY(j) - u * .2); } g.computeVertexNormals(); k.mesh(g, new MeshStandardMaterial({map, side: 2, roughness: .8}), x + 1.3, 26.5, 2); });
    // Rampa con barandilla, seto y flores delante
    k.b(23, 2.1, .6, 12.4, .8, 12.6, m.slab, 4); k.b(22.4, 1.15, 1.5, 12.4, 2.5, 11.3, m.hedge, 1.4); k.b(22.4, .5, .9, 12.4, 1.85, 12.2, m.hedge, 1.4); for (let i = 0; i < 90; i++) k.g(new SphereGeometry(.13, 5, 4), m.pinkFlower, 1.6 + i * .24, 2.1 + (i % 3) * .07, 12.3 + (i % 4) * .1);
    k.b(22.5, 1.5, .5, -12.6, .5, 12.6, m.slabDark, 4); for (const y of [2, 2.4, 2.8]) k.g(new BoxGeometry(22.5, .06, .06), mat.metal, -12.6, y, 11.4); for (let i = 0; i <= 10; i++) k.b(.07, 1.3, .07, -23.8 + i * 2.25, 2.2, 11.4, mat.metal);
    k.text('AYUNTAMIENTO DE BASAURI', 11, .9, -13.5, 5.02, F - .2, {ink: '#f4efe2', font: '600 62px Georgia, serif'});
  }

  /* ---------- Social Antzokia ---------- */
  {
    const k = kit(...sites.social, Math.PI / 2), Z = 21, H = 17.2, pane = {frame: m.dark, cols: 3, top: .5};
    k.b(24, H + 5, 30, 1, H / 2 - 2.5, Z - 15, m.maroon, 4); k.b(25, .7, 31, 1, H, Z - 15, m.cream, 4); k.b(25.6, .25, 31.6, 1, H + .45, Z - 15, m.cream, 4);
    // Fachada principal: pórtico con balaustrada, pilastras, frontón y el rótulo dorado
    for (const x of [-10.6, 9, 12.6]) { k.b(1.7, H, .7, x, H / 2, Z + .2, m.cream, 2); for (let y = .9; y < H - 1; y += 1.25) k.b(1.8, .07, .74, x, y, Z + .2, m.beige); }
    for (const y of [4.9, 10.8]) k.b(18, .35, .5, -.8, y, Z + .15, m.cream); for (const x of [-4.3, 2.7]) k.b(1, 8.6, .6, x, 8.9, Z + .25, m.cream); for (const x of [-9.2, 7.6]) k.b(.8, 8.6, .5, x, 8.9, Z + .2, m.cream);
    k.b(8.6, .5, 1, -.8, 13.2, Z + .4, m.cream); k.g(tri(9.2, 1.5, .9), m.cream, -.8, 13.4, Z); k.g(tri(7, .95, .2), m.beige, -.8, 13.6, Z + .85);
    for (const x of [-6.8, -.8, 5.2]) { k.win(x, 11.8, Z + .1, 3.4, 2, {...pane, reveal: x === -.8 ? m.cream : null}); k.win(x, 7, Z + .1, 3.4, 2.2, {...pane, reveal: m.cream}); if (x !== -.8) { k.b(3, 1.3, .2, x, 9.3, Z + .1, m.cream); k.g(new SphereGeometry(.34, 8, 6).scale(1, 1.3, .4), m.corten, x, 9.3, Z + .25); } }
    for (const x of [-6.8, 5.2]) k.win(x, 15, Z + .1, 3, 1.5, {...pane, reveal: m.cream, top: 0}); for (const y of [7, 11.6]) k.win(10.8, y, Z + .1, 1.4, 2.2, {...pane, cols: 2, reveal: m.cream, head: m.cream}); k.win(10.8, 15, Z + .1, 1.4, 1.5, {...pane, cols: 2, reveal: m.cream, top: 0});
    k.text('SOCIAL  ANTZOKIA', 15.5, 1.5, -.8, 16.35, Z + .5, {ink: '#eebd57', edge: '#4c2410', font: '800 78px "Futura", "Trebuchet MS", sans-serif', spacing: '9px'}, .35);
    k.b(21, .7, 4.6, -.9, 4.75, Z + 2.3, m.cream, 3); k.b(20.4, .1, 4.2, -.9, 4.38, Z + 2.3, m.glow); balustrade(k, -11.2, 9.4, 5.1, Z + 4.35, m.cream);
    for (const x of [-10.6, -5.8, -.9, 4, 8.8]) k.b(.85, 4.4, .85, x, 2.2, Z + 3.9, m.cream, 2); for (const x of [-7.8, -2.8, 2.2, 6.6]) k.win(x, 1.9, Z + .1, 3.6, 3.5, {...pane, glass: m.glass, cols: 4, top: .2});
    k.b(23, .25, 8, 0, .12, Z + 3.5, mat.pavement, 2);
    // Torre de cristal y cuerpo curvo
    k.b(3.4, H - .6, 3.4, -13.2, H / 2 - .3, Z - 1.2, m.tower); for (let y = 1.6; y < H - 1; y += 1.6) k.b(3.5, .07, 3.5, -13.2, y, Z - 1.2, mat.metal); for (const x of [-14.9, -13.2, -11.5]) k.b(.08, H - .6, .08, x, H / 2 - .3, Z + .52, mat.metal);
    k.g(new CylinderGeometry(7.4, 7.4, H + 3, 30, 1, false, -Math.PI / 2, Math.PI).scale(.75, 1, .7), m.beige, -20, H / 2 - 1.5, Z - 5); k.g(new CylinderGeometry(7.9, 7.9, .7, 30, 1, false, -Math.PI / 2, Math.PI).scale(.75, 1, .7), m.cream, -20, H + .2, Z - 5); k.b(11, H + 3, 12, -20, H / 2 - 1.5, Z - 11, m.beige, 4); for (const y of [7, 10.8, 14.4]) k.win(-20, y, Z + .05, 3, 2, {...pane, reveal: m.cream});
    // Fachada larga que se ve al llegar por la plaza, con el cubo de acero «SOCIAL»
    const w = k.sub(13, 0, Z, Math.PI / 2), win = (x, y = 6.7, z = .1) => w.win(x, y, z, 1.9, 2.3, {...pane, cols: 2, reveal: m.cream, head: m.cream});
    w.b(20, 11, 12, 21, 5.5, -8, m.maroon, 4); w.b(14, 11, 14, 37, 5.5, -4.6, m.maroon, 4);
    w.b(30.5, .5, .5, 15.2, 3.6, .1, m.cream); w.b(30.5, .4, .5, 15.2, 9.8, .1, m.cream); w.b(30.6, .35, .6, 15.2, 11.3, .1, m.cream); w.b(14.5, .5, 14.5, 37, 11.2, -4.6, m.cream, 3); for (const y of [3.6, 9.6]) w.b(14.4, .4, 14.4, 37, y, -4.6, m.cream, 3); w.b(44, 1.1, .5, 22, .5, .1, m.cream, 3);
    for (const x of [4.6, 10.2, 21, 26.6, 30]) w.b(.9, 6, .5, x, 6.7, .15, m.cream); for (const x of [2.3, 7.4, 28.4]) win(x);
    for (const x of [30.8, 35, 39.2, 43.4]) w.b(.9, 11, .5, x, 5.5, 2.5, m.cream); for (const x of [32.9, 37.1, 41.3]) { win(x, 6.7, 2.45); w.win(x, 2.2, 2.45, 1.5, 1.4, {...pane, cols: 2, reveal: m.cream, top: 0}); }
    w.b(6.6, .5, .9, 15.6, 9.5, .3, m.cream); w.g(tri(7.2, 1.3, .8), m.cream, 15.6, 9.7, 0); for (const x of [12.8, 18.4]) w.b(.8, 6, .6, x, 6.6, .2, m.cream); w.win(15.6, 6.8, .1, 1.7, 2.8, {...pane, cols: 2, reveal: m.cream}); w.g(new CylinderGeometry(1.05, 1.05, .2, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(-Math.PI / 2), m.cream, 15.6, 8.3, .15);
    const mural = T.canvas(128, 192, (g, W, H) => { g.fillStyle = '#c79a3c'; g.fillRect(0, 0, W, H); g.fillStyle = '#8fc3de'; g.fillRect(10, 10, W - 20, H - 20); g.lineWidth = 15; for (const [r, c] of [[92, '#3a6fa6'], [70, '#f0e7cd'], [50, '#3a6fa6'], [30, '#d9a640']]) { g.strokeStyle = c; g.beginPath(); g.arc(28, 128, r, -1.5, .6); g.stroke(); } }, {repeat: false}); for (const x of [11.4, 19.8]) { w.b(2, 3.4, .2, x, 6.6, .12, m.cream); w.picture(mural, 1.7, 3, x, 6.6, .26); }
    for (const [x, y] of [[3, 2], [7, 2], [12, 2], [18, 2], [24, 2]]) w.win(x, y, .1, 1.5, 1.3, {...pane, cols: 2, reveal: m.cream, top: 0});
    w.b(17, 2.5, 9, 21.5, 12.6, -6, m.maroon, 4); for (let i = 0; i < 6; i++) w.b(.5, 2.4, .4, 13.6 + i * 3.2, 12.6, -1.4, m.cream); w.b(18, .5, 10.4, 21.5, 14, -6, m.cream, 3); w.g(hip(18, 10, 1.6, .3), mat.tiles, 21.5, 14.2, -6);
    w.b(9, 7, 9, 33.5, 14.4, -7, m.cream, 3); for (const x of [31, 33.2]) for (const y of [14, 16]) w.win(x, y, -2.45, 1.1, 1.1, {cols: 1, top: 0}); w.b(12, 4.8, 9, 39, 16.4, -5.2, m.corten, 4); w.b(8, 2, 6, 38.5, 12.6, -6, m.black); w.text('SOCIAL', 9.4, 2.2, 39, 17, -.64, {font: '900 210px "Arial Black", Arial, sans-serif', ink: '#e9c9a8', edge: null}, .12);
  }

  /* ---------- Iglesia de San Pedro ---------- */
  {
    const k = kit(...sites.iglesia, -Math.PI / 2), L = 38;
    k.b(L, 14, 15, 0, 5, -5, m.lime, 4); k.b(L + .6, .5, 15.8, 0, 11.9, -5, m.white); k.g(gable(15, L - 1, 3, .5), mat.tiles, 0, 12.2, -5, Math.PI / 2); for (const x of [-L / 2, L / 2 - .1]) k.g(tri(15, 3, .4), m.lime, x, 12.1, -5, Math.PI / 2);
    for (let i = 0; i < 7; i++) { const x = -15 + i * 5; k.win(x, 9.6, 2.55, 1.2, 1.5, {reveal: m.white, frame: m.dark, cols: 1, top: 0}); k.b(.5, 6, .5, x + 2.5, 9, 2.6, m.white); }
    // Soportal con arcos hacia la calle
    k.g(arcade(L - 4, 6, .6, 8, {open: .68, spring: .52}), m.lime, 1, 0, 7.6); k.b(L - 4, .4, 1, 1, 6.1, 7.8, m.white); k.g(box(L - 3, .22, 6.4, 4).rotateX(.24), mat.tiles, 1, 6.9, 5.3); k.b(L - 4, 5.5, .3, 1, 2.8, 2.8, m.beige, 4); for (let i = 0; i < 8; i++) { const x = 1 - 17 + 34 / 8 * (i + .5); k.b(1.7, 2.8, .15, x, 1.5, 3, mat.wood); k.g(new TorusGeometry(1.46, .11, 6, 14, Math.PI), m.white, x, 3.12, 8.22); k.b(.6, .3, .8, x + 2.12, 3.1, 7.9, m.white); }
    k.b(L - 2, .3, 7, 0, .1, 5, mat.pavement, 2);
    // Frente con frontón curvo y la figura de San Pedro
    const f = k.sub(-L / 2, 0, -5, -Math.PI / 2), q = new Shape(); q.moveTo(-9, 0); q.lineTo(9, 0); q.lineTo(9, 10.5); q.quadraticCurveTo(6, 10.8, 5.4, 13); q.quadraticCurveTo(3, 13.4, 2.4, 15.2); q.lineTo(-2.4, 15.2); q.quadraticCurveTo(-3, 13.4, -5.4, 13); q.quadraticCurveTo(-6, 10.8, -9, 10.5); f.g(new ExtrudeGeometry(q, {depth: .9, bevelEnabled: false, curveSegments: 8}).translate(0, 0, 0), m.white, 0, 0, 0);
    for (const x of [-8.3, -4, 4, 8.3]) f.b(.9, 10.4, .5, x, 5.2, 1, m.white); f.b(18.6, .5, 1.5, 0, 10.5, .6, m.white); f.b(18.6, .35, 1.4, 0, 6.4, .7, m.white); f.g(new TorusGeometry(1.2, .22, 8, 24), m.beige, 0, 8.5, 1); f.g(new CircleGeometry(1.15, 24), m.glass, 0, 8.5, 1); for (const x of [-6.1, 0, 6.1]) { f.g(new CylinderGeometry(1.35, 1.35, .3, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(-Math.PI / 2), m.dark, x, 3.4, .95); f.b(2.7, 3.4, .3, x, 1.7, .95, mat.wood); f.g(new TorusGeometry(1.5, .16, 6, 16, Math.PI), m.white, x, 3.4, 1.05); } for (const x of [-6.1, 6.1]) { f.g(new TorusGeometry(.6, .13, 6, 18), m.white, x, 8.5, 1); f.g(new CircleGeometry(.58, 18), m.glass, x, 8.5, 1); }
    f.b(1.7, 1, 1.2, 0, 15.7, .5, m.white); f.g(new CylinderGeometry(.3, .55, 1.9, 9), m.white, 0, 17.1, .5); f.g(new SphereGeometry(.28, 10, 8), m.white, 0, 18.25, .5); for (const x of [-5.2, 5.2]) { f.g(new ConeGeometry(.32, 1.5, 6), m.white, x, 13.9, .5); f.g(new SphereGeometry(.3, 8, 6), m.white, x, 13.2, .5); }
    // Campanario ochavado con cúpula, linterna y cruz
    const t = k.sub(13.5, 0, -5), cy = (r0, r1, h, y, mt, n = 8) => t.g(new CylinderGeometry(r0, r1, h, n, 1).rotateY(Math.PI / n), mt, 0, y, 0);
    t.b(8, 6, 8, 0, 14.5, 0, m.lime, 4); t.b(8.8, .5, 8.8, 0, 17.7, 0, m.beige); for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) balustrade(t.sub(a * 4.1, 0, b * 4.1, a ? Math.PI / 2 : 0), -4.1, 4.1, 17.9, 0, m.white, .5); for (const a of [-1, 1]) for (const b of [-1, 1]) t.g(new ConeGeometry(.3, 1.2, 6), m.white, a * 4.1, 19.6, b * 4.1);
    cy(2.9, 2.9, 1, 18.4, m.lime); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, s = t.sub(Math.sin(a) * 2.45, 0, Math.cos(a) * 2.45, a); s.g(arcade(2.2, 4.4, .4, 1, {open: .58, spring: .6}), m.lime, 0, 18.8, 0); s.b(.45, 4.4, .55, 1.06, 21, .1, m.white); } cy(1.7, 1.7, 4.2, 20.9, m.black); t.g(new SphereGeometry(.75, 12, 8, 0, 7, 0, 1.9), m.gold, 0, 21, 1.9);
    cy(3.3, 3, .5, 23.4, m.beige); cy(3, 3.3, .35, 23.8, m.white); t.g(new SphereGeometry(2.75, 24, 12, 0, 7, 0, 1.5), m.cream, 0, 23.9, 0); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; t.g(new CylinderGeometry(.42, .42, .5, 14).rotateX(Math.PI / 2), m.white, Math.sin(a) * 2.45, 24.9, Math.cos(a) * 2.45, a); t.g(new CircleGeometry(.3, 12), m.black, Math.sin(a) * 2.72, 24.9, Math.cos(a) * 2.72, a); }
    cy(.95, 1.05, 1.8, 27.2, m.white); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; t.g(new BoxGeometry(.5, 1, .1), m.black, Math.sin(a) * .93, 27.2, Math.cos(a) * .93, a); } t.g(new SphereGeometry(1, 14, 8, 0, 7, 0, 1.6), m.gold, 0, 28.1, 0); t.g(new SphereGeometry(.24, 8, 6), m.dark, 0, 29.3, 0); t.b(.12, 2.6, .12, 0, 30.5, 0, m.dark); t.b(1.3, .12, .12, 0, 30.9, 0, m.dark);
  }

  /* ---------- Edificio de viviendas con detalle (Kafe Basoa y 5 Estrellas) ---------- */
  const flats = (k, w, d, floors, y0, skin, band, cols, back = false) => {
    k.b(w, floors * 3, d, 0, y0 + floors * 1.5, 0, skin, 3.4); k.b(w + 1.6, .35, d + 1.6, 0, y0 + floors * 3 + .2, 0, m.cream, 3); k.g(hip(w + 1, d + 1, 2.2, .5), mat.tiles, 0, y0 + floors * 3 + .35, 0);
    for (let f = 0; f < floors; f++) { const y = y0 + f * 3; for (const a of [1, -1]) k.b(w + .1, .26, .2, 0, y + .1, a * d / 2, band); for (const a of [1, -1]) k.b(.2, .26, d + .1, a * w / 2, y + .1, 0, band);
      for (const side of [k.sub(0, 0, d / 2), k.sub(w / 2, 0, 0, Math.PI / 2), k.sub(-w / 2, 0, 0, -Math.PI / 2)]) { const wide = side === null ? w : 0; } }
    const face = (q, size, n) => { for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * size / n, y = y0 + f * 3 + 1.75; q.b(2, .75, .18, x, y - 1.15, .04, band); q.win(x, y, .02, 1.5, 1.5, {frame: m.white, cols: 2, top: 0, sill: band}); const drop = [0, .5, 1.1, .8, 0, 1.45][(i * 5 + f * 3) % 6]; if (drop) q.b(1.5, drop, .24, x, y + .75 - drop / 2, .06, m.blind); } };
    face(k.sub(0, 0, d / 2), w, cols); face(k.sub(w / 2, 0, 0, Math.PI / 2), d, Math.round(d / 4)); face(k.sub(-w / 2, 0, 0, -Math.PI / 2), d, Math.round(d / 4));
  };
  const awning = (k, x, w, y, z, out, material, drop = .9) => { k.g(new BoxGeometry(w, .06, Math.hypot(out, drop)).rotateX(Math.atan2(drop, out)), material, x, y - drop / 2, z + out / 2); k.b(w, .3, .04, x, y - drop - .12, z + out, material); for (const e of [-1, 1]) k.g(new BoxGeometry(.04, .04, out * 1.05).rotateX(.1), mat.metal, x + e * (w / 2 - .1), y - drop - .05, z + out / 2); };
  const stool = (k, x, z) => { k.b(.44, .06, .44, x, .62, z, mat.metal); k.b(.44, .5, .05, x, .9, z - .2, mat.metal); k.b(.38, .55, .38, x, .32, z, m.dark); }, tableAt = (k, x, z) => { k.b(.75, .05, .75, x, .9, z, m.white); k.g(new CylinderGeometry(.04, .2, .86, 6), mat.metal, x, .45, z); stool(k, x - .75, z); stool(k, x + .75, z); };

  // Banderola: el rótulo que sale de la fachada y se lee desde el coche
  const blade = (k, x, y, z, text, material, ink) => { k.b(.22, 1.5, 3.4, x, y, z + 2, material); k.b(.1, .1, 2, x, y + .9, z + 1, mat.metal); for (const d of [-1, 1]) k.sub(x, y, z + 2, d * Math.PI / 2).text(text, 3.1, 1.1, 0, 0, .125, {w: 1024, h: 363, font: '900 150px "Trebuchet MS", Arial, sans-serif', ink}, .9); };
  /* ---------- Kafe Basoa ---------- */
  {
    const k = kit(...sites.basoa, -Math.PI / 2), Z = 6.5; flats(k, 20, 13, 5, 4.2, m.brick, m.cream, 5);
    k.b(20, 7, 12.9, 0, .7, 0, m.beige, 4); blade(k, -5.4, 5.2, Z, 'KAFE BASOA', m.black, '#fffaf0');
    const shop = (x, w, tone, text) => { k.b(w - .3, .8, .5, x, 3.6, Z + .25, tone); k.win(x - w * .12, 1.7, Z + .05, w * .6, 2.5, {frame: tone, cols: 2, top: 0}); k.b(w * .2, 2.7, .2, x + w * .34, 1.6, Z + .05, mat.wood); k.text(text, w * .8, .62, x, 3.6, Z + .53, {font: '600 84px "Trebuchet MS", sans-serif', ink: '#fff6e0'}); };
    shop(-7.5, 5, std({color: '#c8467e'}), 'ESTÉTICA'); shop(7.6, 4.8, std({color: '#e07a2c'}), 'OKINDEGIA');
    // El local: toldo negro con el rótulo, entrada a un lado, ventanal con mesas altas y el barril
    k.b(9.6, 3.2, .3, 0, 1.6, Z, m.basoaStone); k.b(3, 2.9, .2, -3, 1.5, Z + .1, m.black); k.b(1.1, 2.4, .1, -2.4, 1.3, Z + .24, m.glass); k.win(1.9, 1.75, Z + .1, 4.2, 2.6, {frame: m.black, cols: 2, top: 0}); k.b(4, 2.4, .05, 1.9, 1.75, Z + .24, m.glass); for (const x of [-4.6, -1, 4.6]) k.b(.55, 3.3, .5, x, 1.65, Z + .2, m.basoaStone);
    k.b(9.8, 1.25, 1.5, 0, 3.85, Z + .75, m.black); k.text('KAFE BASOA', 7.4, 1.1, .2, 3.9, Z + 1.53, {font: '900 128px "Copperplate", "Trebuchet MS", fantasy', ink: '#fffaf0', spacing: '6px'}, .9);
    { const map = T.canvas(128, 128, g => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#e9e2d2'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = '#1c1a19'; g.lineWidth = 7; g.lineCap = 'round'; for (const [x, y, a, b] of [[64, 112, 64, 62], [64, 76, 42, 46], [64, 76, 88, 44], [42, 46, 30, 42], [42, 46, 46, 28], [88, 44, 82, 26], [88, 44, 102, 40], [64, 62, 62, 24]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.stroke(); } }, {repeat: false}); k.mesh(new CircleGeometry(.44, 20), new MeshStandardMaterial({map, transparent: true}), -4.2, 3.9, Z + 1.53); }
    awning(k, 0, 9.6, 3.3, Z + 1.3, 3, m.black, .5); k.g(new LatheGeometry([[.28, 0], [.36, .2], [.4, .48], [.36, .76], [.28, .96], [0, .96]].map(([a, b]) => new Vector2(a, b)), 14), mat.wood, -4.2, 0, Z + 2.2); for (const y of [.22, .74]) k.g(new TorusGeometry(.38, .02, 5, 18).rotateX(Math.PI / 2), mat.metal, -4.2, y, Z + 2.2);
    for (const x of [1, 3.4]) { k.b(.7, .07, .7, x, 1.12, Z + 1.3, mat.wood); for (const a of [-.3, .3]) k.b(.05, 1.1, .6, x + a, .55, Z + 1.3, m.white); } for (const x of [-1.8, 1.4, 4.4]) tableAt(k, x, Z + 3.1);
  }

  /* ---------- Bar 5 Estrellas, al otro lado del puente ---------- */
  {
    const k = kit(...sites.estrellas, -Math.PI / 2), Z = 7; flats(k, 27, 14, 6, 4.4, m.redBrick, m.cream, 6);
    k.b(27, 8, 13.9, 0, .4, 0, m.cream, 3); k.b(27.2, .5, 14.4, 0, 4.3, 0, m.cream, 3);
    for (const x of [-10, -5.6, -1.2, 3.2]) k.win(x, 1.8, Z, 3.6, 2.8, {frame: m.gold, cols: 3, top: .2}); k.b(2, 3, .2, 7, 1.6, Z + .05, m.dark); k.b(5, 3.2, .2, 10.8, 1.7, Z + .05, m.black);
    for (const x of [-10.2, -5.2, -.2]) awning(k, x + .4, 4.9, 3.9, Z, 2.6, m.awningGreen, .8); awning(k, 10.8, 5.2, 3.8, Z, 2.4, m.awningGreen, .8);
    k.b(13, .95, .25, -4.6, 4.45, Z + .2, m.awningGreen); k.text('BAR 5 ESTRELLAS', 9.6, .8, -4.6, 4.45, Z + .36, {font: '800 74px "Trebuchet MS", sans-serif', ink: '#fffdf4'}, .7);
    { const map = T.canvas(320, 64, g => { g.clearRect(0, 0, 320, 64); g.fillStyle = '#ffd25e'; for (let i = 0; i < 5; i++) { g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5, r = j % 2 ? 11 : 26; g.lineTo(32 + i * 64 + Math.sin(a) * r, 33 - Math.cos(a) * r); } g.fill(); } }, {repeat: false}); k.mesh(new PlaneGeometry(4, .8), new MeshStandardMaterial({map, transparent: true, alphaTest: .3, emissive: '#fff', emissiveMap: map, emissiveIntensity: .8}), -4.6, 5.25, Z + .3); }
    k.b(30, .16, 9.4, 0, .1, Z + 5, mat.pavement, 2);
    for (const x of [-10.5, -5.6, -.7]) { k.g(new ConeGeometry(2.3, .8, 8, 1, true), m.parasol, x, 3.15, Z + 5); k.g(new CylinderGeometry(2.26, 2.26, .2, 8, 1, true), m.parasol, x, 2.68, Z + 5); k.g(new CylinderGeometry(.045, .045, 3.3, 6), mat.metal, x, 1.65, Z + 5); for (const [a, c] of [[-1.3, 3.9], [1.3, 3.9], [-1.3, 6], [1.3, 6]]) tableAt(k, x + a, Z + c); }
    for (let i = 0; i < 10; i++) { const x = 8.9 + (i % 5) * .85, z = Z + 1.2 + Math.floor(i / 5) * .6; k.b(.78, .3, .5, x, .75 - Math.floor(i / 5) * .28, z, mat.wood); for (let j = 0; j < 5; j++) k.g(new SphereGeometry(.1, 6, 5), [m.orange, m.redGloss, mat.green][(i + j) % 3], x - .28 + j * .14, .95 - Math.floor(i / 5) * .28, z + (j % 2) * .15); }
    for (let x = -14.5; x < 14; x += 1.9) k.b(.07, 1, .07, x, .55, Z + 9.3, mat.metal); for (const y of [.55, .8, 1.05]) k.b(29, .05, .05, -.3, y, Z + 9.3, mat.metal);
  }

  /* ---------- Puente de Ariz: balaustrada blanca, farolas azules y arcos de piedra ---------- */
  {
    const a = RIVER - 58, b = RIVER + 58, half = at(RIVER).half, span = () => { const q = new Shape(); q.moveTo(-17.2, 0); q.lineTo(-14.2, 0); q.absellipse(0, 1.2, 14.2, 5.9, Math.PI, 0, true); q.lineTo(14.2, 0); q.lineTo(17.2, 0); q.lineTo(17.2, 8.4); q.lineTo(-17.2, 8.4); const g = new ExtrudeGeometry(q, {depth: .9, bevelEnabled: false, curveSegments: 20}), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 4); return g; };
    for (const d of [-1, 1]) for (let s0 = a; s0 < b - 1; s0 += 4) {
      const s = s0 + 2, l = d * (half + 2.45), k = kit(s, l, Math.PI / 2);
      k.b(4.05, .22, .4, 0, .2, 0, m.white); k.b(4.05, .17, .5, 0, 1.2, 0, m.white); for (let i = 0; i < 11; i++) k.g(baluster(.86), m.white, -1.82 + i * .364, .28, 0); k.b(.5, 1.3, .55, -2, .65, 0, m.white); k.b(.62, .12, .66, -2, 1.35, 0, m.white);
    }
    for (const d of [-1, 1]) for (const e of [-34, 0, 34]) { const k = kit(RIVER + e, d * (half + 2.2), d > 0 ? Math.PI / 2 : -Math.PI / 2); k.g(span(), mat.stone, 0, -8.6, -.2); k.b(34.4, .5, 1.1, 0, -.15, .3, mat.stone, 3); }
    for (const e of [-51, -17, 17, 51]) put(RIVER + e, mat.stone, place(box(5.6, 9, (half + 3.4) * 2, 3).rotateY(Math.PI / 2), RIVER + e, 0, -4.9));
  }

  /* ---------- Hospital de Galdakao ---------- */
  {
    const [s, l] = sites.hospital, y = Math.max(-2, ground(s, l)), k = kit(s, l, Math.PI / 2, y), floors = 11;
    k.b(96, 26, 46, 0, -12.9, 0, mat.concrete, 6);
    k.b(62, floors * 3.3 + 1, 15, 8, floors * 1.65 + 5, -8, m.hospital, 5); k.b(63, 1, 16, 8, floors * 3.3 + 5.8, -8, m.white); k.b(12, 5, 9, 2, floors * 3.3 + 8, -8, m.hospital, 4); k.b(9, floors * 3.3 + 7, 18, -26, floors * 1.65 + 7, -8, m.pink, 4);
    for (let f = 0; f < floors; f++) { const q = 6.4 + f * 3.3; k.b(60, 1.5, .3, 8, q, -.45, m.glass); for (let i = 0; i <= 24; i++) k.b(.3, 1.5, .4, -22 + i * 2.5, q, -.45, m.hospital); const e = k.sub(39, 0, -8, Math.PI / 2); e.b(6, 1.4, .3, 0, q, .05, m.glass); const o = k.sub(-30.5, 0, -8, -Math.PI / 2); o.b(8, 1.4, .3, 0, q, .05, m.glass); }
    k.b(84, 6.6, 20, 0, 3.2, 8, m.hospital, 5); k.b(85, .7, 21, 0, 6.6, 8, m.white); for (let i = 0; i < 62; i++) k.b(.5, 2.6, .4, -40 + i * 1.3, 4.4, 18.1, m.beige); k.b(80, 1.6, .2, 0, 1.4, 18.05, m.glass);
    k.b(36, 2.4, .5, 4, 8.3, 18.2, m.white); k.text('HOSPITAL GALDAKAO-USANSOLO', 34, 2, 4, 8.3, 18.5, {font: '700 56px "Helvetica Neue", Arial, sans-serif', ink: '#1f4f8f'}, .25);
    k.text('H', 4.5, 6, 2, floors * 3.3 + 8.2, -3.4, {w: 256, h: 340, font: '800 300px Arial, sans-serif', ink: '#1f5fae'}, .5);
  }

  /* ---------- Gasolinera Repsol, a los dos lados de la cuesta ---------- */
  for (const d of [-1, 1]) {
    const s = sites.repsol[0] + (d > 0 ? 0 : 24), half = at(s).half, k = kit(s, d * (half + 13), d > 0 ? -Math.PI / 2 : Math.PI / 2);
    k.b(62, 6, 24, 0, -2.92, 0, mat.concrete, 5); k.b(27, .9, 13, 0, 5.6, 1, m.white); k.b(27.1, .55, 13.1, 0, 5.6, 1, m.navy); k.b(27.15, .2, 13.15, 0, 5.25, 1, m.orange); k.b(25.5, .06, 11.5, 0, 5.13, 1, m.glow);
    for (const x of [-9, 0, 9]) { for (const z of [-2.4, 4.4]) k.b(.6, 5.2, .6, x, 2.6, z, m.white); k.b(1.5, .25, 8.6, x, .14, 1, m.white); for (const z of [-.6, 2.6]) { k.b(.9, 1.9, 1.1, x, 1.2, z, m.navy); k.b(.94, .5, 1.14, x, 1.5, z, m.orange); k.b(.96, .35, .8, x, 1.95, z, m.glass); } }
    k.b(17, 4, 6.5, 2, 2, -8.4, m.white); k.b(17.2, .9, 6.7, 2, 3.9, -8.4, m.navy); k.b(17.25, .2, 6.75, 2, 3.4, -8.4, m.orange); k.win(2, 1.6, -5.12, 13, 2.4, {cols: 6, top: 0, frame: m.navy});
    const logo = T.canvas(256, 256, g => { g.clearRect(0, 0, 256, 256); g.save(); g.beginPath(); g.arc(128, 120, 92, 0, 7); g.clip(); g.fillStyle = '#ff8a14'; g.fillRect(0, 0, 256, 130); g.fillStyle = '#fff'; g.fillRect(0, 120, 256, 16); g.fillStyle = '#e0262e'; g.fillRect(0, 136, 256, 90); g.restore(); g.fillStyle = '#12306b'; g.beginPath(); g.ellipse(128, 222, 76, 14, 0, 0, 7); g.fill(); }, {repeat: false}), badge = (w, x, y, z, q = k) => q.mesh(new PlaneGeometry(w, w), new MeshStandardMaterial({map: logo, transparent: true, alphaTest: .3, emissive: '#fff', emissiveMap: logo, emissiveIntensity: .45}), x, y, z);
    for (const [q, z] of [[k, 7.62], [k.sub(0, 0, 1, Math.PI / 2), 13.62], [k.sub(0, 0, 1, -Math.PI / 2), 13.62]]) { badge(2.1, -3.4, 5.7, z, q); q.text('REPSOL', 7, 1.05, 2, 5.6, z, {font: '900 140px Arial, sans-serif', ink: '#ffffff'}, .8); }
    k.b(2.5, 7.6, .5, -20, 3.8, 7, m.white); k.b(2.56, 4, .54, -20, 2, 7, m.navy); badge(2.1, -20, 6.3, 7.28); k.text('REPSOL', 2.2, .5, -20, 4.7, 7.28, {ink: '#14294f', font: '900 190px Arial, sans-serif', h: 232}, 0); const tot = [k.sub(-20, 0, 7, Math.PI / 2), k.sub(-20, 0, 7, -Math.PI / 2)]; for (const q of tot) { q.b(.5, 7.6, .02, 0, 3.8, 1.27, m.white); q.b(.5, 1, .04, 0, 6, 1.28, m.orange); }
  }

  /* ---------- Túnel de Urdinbide ---------- */
  {
    const t = zone('tunel'), R = c => c.half + 1.6, ring = c => { const r = R(c), out = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; out.push([Math.cos(a) * r, 2.1 + Math.sin(a) * 5.1]); } return [[r, -.2], ...out, [-r, -.2]]; };
    spans(t.start, t.end, chunk, (a, b) => { put((a + b) / 2, m.lining, strip(a, b, 5, ring, (l, s, c) => [s / 6, Math.acos(Math.max(-1, Math.min(1, l / R(c)))) * 1.1])); for (const d of [-1, 1]) { put((a + b) / 2, m.cream, strip(a, b, 5, c => d > 0 ? [[R(c) - .05, 1.9], [R(c) - .05, -.1]] : [[-R(c) + .05, -.1], [-R(c) + .05, 1.9]], (l, s) => [s / 4, l / 4])); put((a + b) / 2, m.slab, strip(a, b, 5, c => d > 0 ? [[R(c), .14], [c.half + .15, .14], [c.half + .15, -.1]] : [[-c.half - .15, -.1], [-c.half - .15, .14], [-R(c), .14]], (l, s) => [s / 4, l / 4])); put((a + b) / 2, m.orange, strip(a, b, 5, c => d > 0 ? [[R(c) - .08, 2.1], [R(c) - .08, 1.9]] : [[-R(c) + .08, 1.9], [-R(c) + .08, 2.1]], (l, s) => [s / 4, l / 4])); } });
    for (let s = t.start + 5; s < t.end - 3; s += 10) for (const d of [-1, 1]) put(s, m.tunnelLamp, place(box(.34, .1, 4.4), s, d * 3.1, 6.55), false);
    for (const [s, dir] of [[t.start, 1], [t.end, -1]]) { const c = at(s), r = R(c), q = new Shape(); q.moveTo(-26, -2); q.lineTo(26, -2); q.lineTo(20, 8); q.lineTo(12, 11); q.lineTo(-12, 11); q.lineTo(-20, 8); const p = new Path(); p.moveTo(-r, -1.9); for (let i = 0; i <= 18; i++) { const a = Math.PI - i / 18 * Math.PI; p.lineTo(Math.cos(a) * r, 2.1 + Math.sin(a) * 5.1); } p.lineTo(r, -1.9); q.holes.push(p); const g = new ExtrudeGeometry(q, {depth: 1.1, bevelEnabled: false}), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 4); put(s, m.slab, place(g, s, 0, 0, 0)); put(s, mat.concrete, place(box(25, .6, 1.7, 4), s + .5, 0, 11.2)); }
    { const k = kit(t.start - .1, 0, Math.PI); k.b(13, 1.3, .1, 0, 9.3, .1, m.white); k.text('TÚNEL DE URDINBIDE', 12, 1.1, 0, 9.3, .2, {font: '700 70px "Helvetica Neue", Arial, sans-serif', ink: '#2c3e50'}); }
  }
  return {materials: m};
}
