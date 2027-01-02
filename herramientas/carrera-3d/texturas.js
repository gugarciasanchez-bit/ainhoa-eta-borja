// Texturas dibujadas en un canvas: firmes, fachadas, vegetación y carteles.
import {CanvasTexture, RepeatWrapping, SRGBColorSpace, LinearMipmapLinearFilter} from 'three';
export function rand(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let aniso = 4;
export const setAnisotropy = v => { aniso = v; };
export function canvas(w, h, draw, {repeat = true, color = true} = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', {willReadFrequently: false}); draw(g, w, h);
  const t = new CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
  if (color) t.colorSpace = SRGBColorSpace;
  t.anisotropy = aniso; t.minFilter = LinearMipmapLinearFilter;
  return t;
}
function speckle(g, w, h, count, tones, seed = 1, size = 2) {
  const r = rand(seed);
  for (let i = 0; i < count; i++) { g.fillStyle = tones[i % tones.length]; const s = .6 + r() * size; g.fillRect(r() * w, r() * h, s, s); }
}
function patches(g, w, h, count, tone, seed) {
  const r = rand(seed);
  for (let i = 0; i < count; i++) { const x = r() * w, y = r() * h, s = 30 + r() * 110, f = g.createRadialGradient(x, y, 0, x, y, s); f.addColorStop(0, tone); f.addColorStop(1, '#0000'); g.fillStyle = f; g.fillRect(x - s, y - s, s * 2, s * 2); }
}
// Firmes: a lo ancho, toda la calzada; a lo largo, 12 metros
const asphalt = (g, w, h, base = '#7d7f83') => { g.fillStyle = base; g.fillRect(0, 0, w, h); patches(g, w, h, 16, '#0000001c', 3); patches(g, w, h, 10, '#ffffff10', 9); speckle(g, w, h, 16000, ['#ffffff1c', '#00000030', '#ffffff10', '#00000020'], 5); };
const wheel = (g, w, h, lanes) => { for (const x of lanes) { const f = g.createLinearGradient(x - w * .035, 0, x + w * .035, 0); f.addColorStop(0, '#0000'); f.addColorStop(.5, '#00000026'); f.addColorStop(1, '#0000'); g.fillStyle = f; g.fillRect(x - w * .035, 0, w * .07, h); } };
export const roads = {
  calle: () => canvas(512, 512, (g, w, h) => { asphalt(g, w, h); wheel(g, w, h, [.15, .35, .65, .85].map(v => v * w)); g.fillStyle = '#e9e6dc'; g.fillRect(w * .03, 0, 7, h); g.fillRect(w * .97 - 7, 0, 7, h); g.fillRect(w / 2 - 4, 0, 8, h * .5); }),
  plaza: () => canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#3d4145'; g.fillRect(0, 0, w, h); const r = rand(4);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 21; x++) { const l = 84 + r() * 30; g.fillStyle = `rgb(${l},${l + 3},${l + 8})`; g.fillRect((x + (y % 2) * .5) * w / 20 - w / 40 + 1, y * 16 + 1, w / 20 - 2, 14); }
    g.fillStyle = '#d9a62c'; g.fillRect(w * .02, 0, 9, h); g.fillRect(w * .98 - 9, 0, 9, h);
  }),
  baldosa: () => canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#80858b'; g.fillRect(0, 0, w, h); const r = rand(8);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 9; x++) { const l = 138 + r() * 30; g.fillStyle = `rgb(${l},${l + 2},${l + 6})`; g.fillRect((x + (y % 2) * .5) * 64 - 32 + 1, y * 32 + 1, 62, 30); }
    g.fillStyle = '#4d5157'; g.fillRect(w * .2, 0, 12, h); g.fillRect(w * .8 - 12, 0, 12, h); speckle(g, w, h, 5000, ['#ffffff18', '#0000001c'], 6);
  }),
  autopista: () => canvas(1024, 512, (g, w, h) => {
    asphalt(g, w, h, '#86888b'); wheel(g, w, h, [.13, .22, .41, .5, .68, .78].map(v => v * w)); g.fillStyle = '#f1efe8';
    g.fillRect(w * .055, 0, 9, h); g.fillRect(w * .875, 0, 9, h); for (const x of [.325, .6]) g.fillRect(w * x, 0, 8, h * .42);
  }),
  carretera: () => canvas(512, 512, (g, w, h) => { asphalt(g, w, h, '#818386'); wheel(g, w, h, [.16, .36, .64, .84].map(v => v * w)); g.fillStyle = '#efece2'; g.fillRect(w * .05, 0, 7, h); g.fillRect(w * .95 - 7, 0, 7, h); g.fillRect(w / 2 - 4, 0, 8, h * .4); }),
  camino: () => canvas(512, 512, (g, w, h) => {
    asphalt(g, w, h, '#8f8a80'); wheel(g, w, h, [.3, .7].map(v => v * w)); const r = rand(12);
    for (let i = 0; i < 2600; i++) { const edge = Math.pow(r(), 2.4) * .22, x = (r() < .5 ? edge : 1 - edge) * w; g.fillStyle = ['#8a5b32b0', '#6d4526a0', '#a9783f90', '#56683c90'][i % 4]; g.save(); g.translate(x, r() * h); g.rotate(r() * 6); g.fillRect(-5, -1, 10, 2); g.restore(); }
  }),
  patio: () => canvas(512, 512, (g, w, h) => { g.fillStyle = '#5c5b5c'; g.fillRect(0, 0, w, h); const r = rand(15); for (let y = 0; y < 32; y++) for (let x = 0; x < 17; x++) { const l = 104 + r() * 40; g.fillStyle = `rgb(${l},${l - 3},${l - 5})`; g.fillRect((x + (y % 2) * .5) * 32 - 16 + 1, y * 16 + 1, 30, 14); } }),
};
export const grass = () => canvas(512, 512, (g, w, h) => {
  g.fillStyle = '#8fa35c'; g.fillRect(0, 0, w, h); patches(g, w, h, 22, '#6a874c55', 2); patches(g, w, h, 18, '#bfb97344', 7); const r = rand(3);
  for (let i = 0; i < 9000; i++) { g.strokeStyle = ['#7d9650', '#a0b168', '#6c8748', '#b9bd7a'][i % 4] + '90'; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 3 - r() * 6); g.stroke(); }
});
export const pavement = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#8d8b86'; g.fillRect(0, 0, w, h); const r = rand(21); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const l = 160 + r() * 26; g.fillStyle = `rgb(${l},${l - 3},${l - 9})`; g.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); } });
export const concrete = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#b5b2a9'; g.fillRect(0, 0, w, h); patches(g, w, h, 12, '#3a3a3030', 4); speckle(g, w, h, 4000, ['#ffffff20', '#00000018'], 4); g.fillStyle = '#00000030'; g.fillRect(0, 0, 3, h); });
/* ---------- Fachadas: 4 huecos por 4 plantas (14 × 12 m) ---------- */
function bricks(g, w, h, tones, seed) { const r = rand(seed); for (let y = 0; y < h / 6; y++) for (let x = -1; x < w / 14 + 1; x++) { g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(x * 14 + (y % 2) * 7 + .5, y * 6 + .5, 13, 5); } }
function windowAt(g, x, y, w, h, r, frame = '#f2efe6') {
  g.fillStyle = '#0003'; g.fillRect(x - 3, y - 2, w + 8, h + 7); g.fillStyle = frame; g.fillRect(x - 3, y - 3, w + 6, h + 6);
  const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, '#8fb0c4'); f.addColorStop(.5, '#4d6578'); f.addColorStop(1, '#2c3a47'); g.fillStyle = f; g.fillRect(x, y, w, h);
  const blind = [0, .25, .45, .8, 1][Math.floor(r() * 5)] * h; g.fillStyle = ['#d8cfba', '#b9a98b', '#8a6a4c'][Math.floor(r() * 3)]; g.fillRect(x, y, w, blind); g.fillStyle = '#0002'; for (let k = 3; k < blind; k += 4) g.fillRect(x, y + k, w, 1);
  g.fillStyle = frame; g.fillRect(x + w / 2 - 1.5, y, 3, h);
}
const facade = (tones, {mortar = '#c9b9a6', balcony = [], rail = '#4a4d50', band = null, seed = 1, frame} = {}) => () => canvas(512, 512, (g, w, h) => {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h); if (tones.length > 1) bricks(g, w, h, tones, seed); else { g.fillStyle = tones[0]; g.fillRect(0, 0, w, h); patches(g, w, h, 12, '#00000014', seed); }
  const r = rand(seed * 31);
  for (let f = 0; f < 4; f++) {
    if (band) { g.fillStyle = band; g.fillRect(0, f * 128 + 118, w, 10); g.fillStyle = '#0002'; g.fillRect(0, f * 128, w, 3); }
    for (let b = 0; b < 4; b++) {
      const x = b * 128, y = f * 128;
      if (balcony.includes(b)) {
        g.fillStyle = '#0005'; g.fillRect(x + 10, y + 18, 108, 100); windowAt(g, x + 26, y + 26, 76, 84, r, frame);
        g.fillStyle = '#e4ded0'; g.fillRect(x + 6, y + 112, 116, 9); g.strokeStyle = rail; g.lineWidth = 2; for (let k = 8; k < 118; k += 7) { g.beginPath(); g.moveTo(x + k, y + 78); g.lineTo(x + k, y + 112); g.stroke(); } g.fillStyle = rail; g.fillRect(x + 6, y + 75, 116, 4);
        if (r() < .35) { g.fillStyle = ['#b6453c', '#d98e3f', '#4f7d46'][Math.floor(r() * 3)]; for (let k = 0; k < 9; k++) g.fillRect(x + 12 + k * 11, y + 69 + r() * 5, 8, 7); }
      } else windowAt(g, x + 36, y + 32, 56, 68, r, frame);
    }
  }
});
export const facades = [
  facade(['#a4573f', '#b06349', '#98503a', '#ad5d45'], {balcony: [0, 3], band: '#d9cdb8', seed: 2}),
  facade(['#bd8a62', '#c59469', '#b2805a', '#c99a72'], {balcony: [1, 2], band: '#eadfca', seed: 5, rail: '#7c5b3a'}),
  facade(['#d2cdc2', '#dcd7cc', '#c9c3b6'], {balcony: [1], mortar: '#b9b3a6', band: '#aa5b43', seed: 8}),
  facade(['#c8675e', '#d0716a', '#c9635b'], {balcony: [], mortar: '#dd9188', band: '#f0e5d6', seed: 11}),
  facade(['#e3b75e'], {balcony: [], band: '#8d8676', seed: 14, frame: '#6f7370'}),
  facade(['#8d4a39', '#97523f', '#834434'], {balcony: [0, 1, 2, 3], band: '#c5b79f', seed: 17, rail: '#2f4a5c'}),
];
export const farmhouse = () => canvas(512, 512, (g, w, h) => { g.fillStyle = '#eee8da'; g.fillRect(0, 0, w, h); patches(g, w, h, 12, '#6b5a4018', 4); const r = rand(6); for (let f = 0; f < 4; f++) for (let b = 0; b < 4; b++) { windowAt(g, b * 128 + 42, f * 128 + 34, 44, 58, r, '#7a3b2c'); g.fillStyle = '#7a3b2c'; g.fillRect(b * 128 + 18, f * 128 + 32, 20, 62); g.fillRect(b * 128 + 90, f * 128 + 32, 20, 62); } });
export const shed = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#c3c8c9'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = '#00000018'; g.fillRect(x, 0, 3, h); } g.fillStyle = '#5b7f95'; g.fillRect(0, 20, w, 34); g.fillStyle = '#7d8a90'; g.fillRect(30, 130, 90, 126); });
export const shops = () => canvas(1024, 128, (g, w, h) => {
  const names = ['TABERNA', 'KAFETEGIA', 'OKINDEGIA', 'PINTXOS', 'JATETXEA', 'LIBURUDENDA', 'SAGARDOTEGIA', 'LOREDENDA'], tones = ['#223244', '#7c2e33', '#3c5b4a', '#26282b', '#8a5a2b', '#2f5570', '#5d3b2a', '#9c5a6c'], r = rand(3);
  for (let i = 0; i < 8; i++) { const x = i * 128; g.fillStyle = '#cbc2b1'; g.fillRect(x, 0, 128, h); g.fillStyle = tones[i]; g.fillRect(x + 4, 4, 120, 26); g.fillStyle = '#f4ecd8'; g.font = '600 15px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(names[i], x + 64, 18, 112);
    const f = g.createLinearGradient(0, 30, 0, 128); f.addColorStop(0, '#f5d79a'); f.addColorStop(.6, '#a98451'); f.addColorStop(1, '#3a342d'); g.fillStyle = f; g.fillRect(x + 8, 34, 72, 86); g.fillStyle = '#2c3236'; g.fillRect(x + 84, 34, 34, 94); g.fillStyle = '#8fa4ad'; g.fillRect(x + 88, 40, 26, 70); for (let k = 0; k < 9; k++) { g.fillStyle = ['#7d3b2f', '#e7d3a5', '#40574a'][k % 3]; g.fillRect(x + 12 + r() * 62, 78 + r() * 26, 6, 12); } }
});
export const roofTiles = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#9a4c33'; g.fillRect(0, 0, w, h); const r = rand(9); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = `hsl(${12 + r() * 9} ${44 + r() * 14}% ${36 + r() * 13}%)`; g.fillRect(x * 16 + 1, y * 16, 14, 14); g.fillStyle = '#0004'; g.fillRect(x * 16, y * 16 + 13, 16, 3); } });
export const stone = () => canvas(512, 512, (g, w, h) => { g.fillStyle = '#8b7355'; g.fillRect(0, 0, w, h); const r = rand(22); let y = 0; while (y < h) { const b = 26 + r() * 26; let x = -r() * 40; while (x < w) { const a = 34 + r() * 66; g.fillStyle = `hsl(${30 + r() * 12} ${26 + r() * 20}% ${46 + r() * 22}%)`; g.beginPath(); g.roundRect(x + 2, y + 2, a - 4, b - 4, 7); g.fill(); x += a; } y += b; } speckle(g, w, h, 6000, ['#ffffff1c', '#0000001c'], 2); });
/* ---------- Vegetación (con transparencia) ---------- */
// Ramas sueltas en racimos, con huecos entre ellas para que la copa no parezca un disco
const clumps = (r, w, h, count, spread) => Array.from({length: count}, () => { const a = r() * 7, d = Math.sqrt(r()) * spread; return [w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d * .86, 20 + r() * 26]; });
export const needles = () => canvas(256, 256, (g, w, h) => { const r = rand(31); for (const [cx, cy, s] of clumps(r, w, h, 30, 92)) for (let i = 0; i < 46; i++) { const a = r() * 7, d = Math.sqrt(r()) * s, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .55; g.strokeStyle = `hsl(${88 + r() * 34} ${26 + r() * 16}% ${26 + r() * 20 + (s - (y - cy)) / s * 7}%)`; g.lineWidth = 1.9; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 24, y + (r() - .35) * 18); g.stroke(); } } }, {repeat: false});
export const leaves = () => canvas(256, 256, (g, w, h) => { const r = rand(41); for (const [cx, cy, s] of clumps(r, w, h, 38, 90)) for (let i = 0; i < 44; i++) { const a = r() * 7, d = Math.sqrt(r()) * s * .9, y = Math.sin(a) * d * .8; g.save(); g.translate(cx + Math.cos(a) * d, cy + y); g.rotate(r() * 7); g.fillStyle = `hsl(${74 + r() * 34} ${34 + r() * 18}% ${33 + r() * 17 - y / s * 9}%)`; g.beginPath(); g.ellipse(0, 0, 6 + r() * 5, 3.5 + r() * 2, 0, 0, 7); g.fill(); g.restore(); } }, {repeat: false});
export const bark = () => canvas(128, 256, (g, w, h) => { g.fillStyle = '#6b4a37'; g.fillRect(0, 0, w, h); const r = rand(51); for (let i = 0; i < 700; i++) { g.fillStyle = ['#8a6047', '#503527', '#9c7257', '#3f2b20'][i % 4]; g.fillRect(r() * w, r() * h, 2 + r() * 5, 10 + r() * 26); } });
/* ---------- Carteles ---------- */
export const sign = (lines, {bg = '#1f58a5', ink = '#fff', w = 512, h = 256, font = '600 62px "Helvetica Neue", Arial, sans-serif', border = true} = {}) => canvas(w, h, g => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); if (border) { g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.roundRect(12, 12, w - 24, h - 24, 20); g.stroke(); }
  g.fillStyle = ink; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((t, i) => g.fillText(t, w / 2, h * (i + .5 + .18) / (lines.length + .36), w - 56));
}, {repeat: false});
export const wood = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#3b2a20'; g.fillRect(0, 0, w, h); const r = rand(61); for (let i = 0; i < 260; i++) { g.fillStyle = ['#4d382b', '#2c1f18', '#5a4434'][i % 3]; g.fillRect(r() * w, r() * h, 60 + r() * 120, 1 + r() * 2); } });
export const clouds = () => canvas(2048, 1024, (g, w, h) => {
  const r = rand(71); g.clearRect(0, 0, w, h);
  // Nubes de algodón: base plana y copetes redondos, con la luz arriba a la izquierda y la panza en sombra
  for (let i = 0; i < 15; i++) {
    const cx = r() * w, cy = h * (.5 + r() * .22), s = 22 + r() * 44, c = document.createElement('canvas'), W = c.width = s * 9 | 0, H = c.height = s * 3.4 | 0, q = c.getContext('2d'), base = H * .78;
    const puffs = Array.from({length: 34}, () => { const u = (r() - .5) * 2, k = 1 - u * u; return [W / 2 + u * W * .4, base - k * s * r() * 1.35, s * (.24 + k * .4 + r() * .14)]; }).sort((a, b) => a[1] - b[1]);
    for (const [x, y, R] of puffs) { const f = q.createRadialGradient(x - R * .3, y - R * .42, R * .1, x, y, R); f.addColorStop(0, '#ffffff'); f.addColorStop(.55, '#f6f8fa'); f.addColorStop(.86, '#d3dde6'); f.addColorStop(1, '#c6d2de00'); q.fillStyle = f; q.beginPath(); q.arc(x, y, R, 0, 7); q.fill(); }
    q.globalCompositeOperation = 'destination-out'; const cut = q.createLinearGradient(0, base - s * .1, 0, base + s * .5); cut.addColorStop(0, '#0000'); cut.addColorStop(1, '#000'); q.fillStyle = cut; q.fillRect(0, base - s * .1, W, H); q.globalCompositeOperation = 'source-over';
    for (const d of [0, w, -w]) g.drawImage(c, cx - W / 2 + d, cy - base);
  }
});
/* ---------- Materiales de los edificios conocidos ---------- */
// Sillares de piedra gris del ayuntamiento, con juntas y manchas de lluvia (4 × 4 m)
export const slabs = (tone = '#a9a49b', dark = '#8d8981') => canvas(512, 512, (g, w, h) => { const r = rand(33); g.fillStyle = '#77736c'; g.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = -1; x < 4; x++) { g.fillStyle = tone; g.fillRect(x * 128 + (y % 2) * 64 + 1, y * 128 + 1, 126, 126); g.fillStyle = dark; g.globalAlpha = r() * .28; g.fillRect(x * 128 + (y % 2) * 64 + 1, y * 128 + 1, 126, 126); g.globalAlpha = 1; } speckle(g, w, h, 15000, ['#ffffff24', '#00000020', '#ffffff14', '#00000014'], 34); for (let i = 0; i < 16; i++) { const x = r() * w, f = g.createLinearGradient(0, 0, 0, 200); f.addColorStop(0, '#3d3a3526'); f.addColorStop(1, '#3d3a3500'); g.fillStyle = f; g.fillRect(x, 0, 6 + r() * 22, 200); } });
export const brickwork = (tones = ['#b5583b', '#bf6142', '#a95035', '#b95c3e'], mortar = '#c9a58d') => canvas(512, 512, (g, w, h) => { g.fillStyle = mortar; g.fillRect(0, 0, w, h); const r = rand(37); for (let y = 0; y < 52; y++) for (let x = -1; x < 19; x++) { g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(x * 28.4 + (y % 2) * 14 + 1, y * 9.85 + 1, 26.6, 8.2); } patches(g, w, h, 8, '#00000018', 38); });
export const stucco = tone => canvas(256, 256, (g, w, h) => { g.fillStyle = tone; g.fillRect(0, 0, w, h); patches(g, w, h, 9, '#00000012', 43); patches(g, w, h, 7, '#ffffff14', 44); speckle(g, w, h, 5000, ['#ffffff14', '#00000010'], 45, 1.4); });
export const corten = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#7c3a22'; g.fillRect(0, 0, w, h); patches(g, w, h, 20, '#c0602e55', 46); patches(g, w, h, 14, '#3f1d1455', 47); speckle(g, w, h, 6000, ['#d9793a30', '#2d140e30'], 48); g.fillStyle = '#2b120c90'; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 2, h); g.fillRect(0, i * 64, w, 2); } });
export const hedge = () => canvas(256, 256, (g, w, h) => { const r = rand(49); g.fillStyle = '#2c4a26'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4200; i++) { g.fillStyle = `hsl(${92 + r() * 24} ${34 + r() * 18}% ${24 + r() * 26}%)`; g.beginPath(); g.ellipse(r() * w, r() * h, 3.6, 2.2, r() * 6, 0, 7); g.fill(); } });
// Letras sueltas, con fondo transparente
export const letters = (text, {w = 1024, h = 128, font = '700 96px Georgia, serif', ink = '#e0b35a', edge = null, spacing = '0px'} = {}) => canvas(w, h, g => { g.clearRect(0, 0, w, h); g.font = font; if ('letterSpacing' in g) g.letterSpacing = spacing; g.textAlign = 'center'; g.textBaseline = 'middle'; if (edge) { g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = edge; g.strokeText(text, w / 2, h / 2 + 4, w - 20); } g.fillStyle = ink; g.fillText(text, w / 2, h / 2 + 4, w - 20); }, {repeat: false});
// Sombra de contacto: una mancha suave que se pone justo debajo
export const blob = () => canvas(128, 128, g => { const f = g.createRadialGradient(64, 64, 4, 64, 64, 64); f.addColorStop(0, '#000000ff'); f.addColorStop(.45, '#000000a8'); f.addColorStop(.75, '#00000038'); f.addColorStop(1, '#00000000'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); }, {repeat: false});
// Dónde hay balcones en cada fachada, y qué parte es cristal (liso y con reflejos)
export const balconies = [[0, 3], [1, 2], [1], [], [], [0, 1, 2, 3]];
export const shine = source => canvas(source.width, source.height, (g, w, h) => { g.drawImage(source, 0, 0); const a = g.getImageData(0, 0, w, h), d = a.data; for (let i = 0; i < d.length; i += 4) { const glass = d[i + 2] > d[i] + 14 && d[i + 2] > d[i + 1] + 4 ? 1 : 0; d[i] = 255; d[i + 1] = glass ? 40 : 228; d[i + 2] = glass ? 130 : 0; } g.putImageData(a, 0, 0); }, {color: false});
// Toldos a rayas y follaje espeso para las copas
export const stripes = (a, b) => canvas(64, 64, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; g.fillRect(w / 2, 0, w / 2, h); });
export const foliage = () => canvas(256, 256, (g, w, h) => { g.fillStyle = '#34481f'; g.fillRect(0, 0, w, h); const r = rand(77); for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, k = i / 2600; g.fillStyle = `hsl(${76 + r() * 34} ${34 + r() * 18}% ${17 + k * 24 + r() * 8}%)`; for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) { if (x + dx < -9 || x + dx > w + 9 || y + dy < -9 || y + dy > h + 9) continue; g.save(); g.translate(x + dx, y + dy); g.rotate(r() * 7); g.beginPath(); g.ellipse(0, 0, 4 + r() * 4, 2.3 + r() * 1.6, 0, 0, 7); g.fill(); g.restore(); } } });
