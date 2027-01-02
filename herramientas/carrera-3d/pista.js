// El recorrido: posición, rumbo, altura, anchura y terreno a cada lado, a partir de los datos reales.
import datos from './datos.js';
export {datos};
const STEP = datos.paso * 2, n = datos.x.length;
export const LENGTH = (n - 1) * STEP;
export const FINISH = LENGTH - 100;
const X = datos.x, Z = datos.y.map(v => -v), H = datos.h, W = datos.w;
const catmull = (a, i, t) => {
  const p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[Math.min(n - 1, i + 1)], p3 = a[Math.min(n - 1, i + 2)];
  return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
};
// Tabla cada metro: así el resto del juego no interpola curvas en cada fotograma
const M = Math.floor(LENGTH) + 1, tx = new Float32Array(M), tz = new Float32Array(M), th = new Float32Array(M), tw = new Float32Array(M), ta = new Float32Array(M), tk = new Float32Array(M), tp = new Float32Array(M);
for (let m = 0; m < M; m++) {
  const i = Math.min(n - 2, Math.floor(m / STEP)), t = m / STEP - i;
  tx[m] = catmull(X, i, t); tz[m] = catmull(Z, i, t); th[m] = catmull(H, i, t); tw[m] = W[i] + (W[i + 1] - W[i]) * t;
}
for (let m = 0; m < M; m++) {
  const a = Math.max(0, m - 2), b = Math.min(M - 1, m + 2);
  ta[m] = Math.atan2(tx[b] - tx[a], tz[b] - tz[a]);                 // rumbo: 0 mira a +z
  if (m) { while (ta[m] - ta[m - 1] > Math.PI) ta[m] -= Math.PI * 2; while (ta[m] - ta[m - 1] < -Math.PI) ta[m] += Math.PI * 2; }
  tp[m] = Math.atan2(th[b] - th[a], b - a);
}
for (let m = 0; m < M; m++) { const a = Math.max(0, m - 4), b = Math.min(M - 1, m + 4); tk[m] = (ta[b] - ta[a]) / (b - a); }   // curvatura: positiva a la izquierda
export function at(s, lateral = 0, out = {}) {
  s = Math.min(Math.max(s, 0), M - 1.001);
  const i = s | 0, t = s - i, mix = a => a[i] + (a[i + 1] - a[i]) * t;
  out.angle = mix(ta); out.half = mix(tw); out.curve = mix(tk); out.pitch = mix(tp); out.s = s;
  out.x = mix(tx) + Math.cos(out.angle) * lateral;                  // lateral positivo = izquierda del que conduce
  out.z = mix(tz) - Math.sin(out.angle) * lateral;
  out.y = mix(th);
  return out;
}
export const zones = datos.zonas.map(([id, start], i) => ({id, start, end: datos.zonas[i + 1]?.[1] ?? LENGTH}));
export const zoneAt = s => { let i = zones.length - 1; while (i && zones[i].start > s) i--; return zones[i]; };
// Distancia al tramo más cercano de la carretera (para no dejar que el terreno o los árboles la invadan)
const CELL = 24, grid = new Map();
for (let m = 0; m < M; m += 3) { const k = `${Math.floor(tx[m] / CELL)},${Math.floor(tz[m] / CELL)}`; (grid.get(k) ?? grid.set(k, []).get(k)).push(m); }
export function clearance(x, z, reach = 48) {
  let best = 1e9, where = 0; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL), r = Math.ceil(reach / CELL);
  for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (const m of grid.get(`${cx + i},${cz + j}`) ?? []) {
    const d = (tx[m] - x) ** 2 + (tz[m] - z) ** 2; if (d < best) { best = d; where = m; }
  }
  best = Math.sqrt(best);
  return {distance: best, edge: best - tw[where], s: where};
}
// Terreno a los lados: altura respecto a la carretera
const city = new Set(['kareaga', 'arizgoiti', 'bares', 'lehendakari', 'finca']);
const off = datos.off, side = datos.lado;
export function ground(s, lateral) {
  const half = at(s).half, d = Math.abs(lateral) - half, z = zoneAt(s);
  if (d <= 2.5) return -.04;
  if (z.id === 'tunel') { const k = Math.min(1, Math.max(0, Math.min(s - z.start, z.end - s) / 7)); return -.04 + k * (d < 4 ? (d - 2.5) * 8.5 : 12.7 + Math.min(d - 4, 60) * .3 + Math.sin(s * .07 + lateral * .09) * 1.2); }
  const f = Math.min(side[0].length - 1.001, s / (datos.paso * 5)), i = Math.floor(f), t = f - i;
  let a = 0; while (a < off.length - 2 && off[a + 1] < lateral) a++;
  const value = k => side[k][i] + (side[k][i + 1] - side[k][i]) * t;
  const u = Math.min(1, Math.max(0, (lateral - off[a]) / (off[a + 1] - off[a])));
  let v = value(a) + (value(a + 1) - value(a)) * u;
  const ease = Math.min(1, (d - 2.5) / (city.has(z.id) ? 90 : 26));
  v *= ease * ease * (3 - 2 * ease);
  if (z.id === 'ariz' || z.id === 'enlace' && s < z.start + 60) {          // el río, bajo el puente de Ariz
    const r = Math.min(Math.abs(s - RIVER) / 62, 1); v -= 9 * (1 - r ** 6) * Math.min(1, Math.max(0, d - .5) / 3);
  }
  const pad = datos.hitos.repsol[0] + 12;                                   // explanada de la gasolinera
  if (Math.abs(s - pad) < 75 && d < 40) v *= Math.max(Math.min(1, Math.max(0, (Math.abs(s - pad) - 50) / 25)), Math.min(1, Math.max(0, (d - 27) / 13)));
  return v - .04;
}
export const RIVER = zones.find(z => z.id === 'ariz').start + 105;
