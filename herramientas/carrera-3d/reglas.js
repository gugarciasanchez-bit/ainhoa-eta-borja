// Conducción y rivales. Todo se mide sobre el recorrido: metros avanzados (s) y separación del centro (l, positiva a la izquierda).
import {at, datos, FINISH, zoneAt, zones} from './pista.js';
import {rand} from './texturas.js';
const top = {kareaga: 31, arizgoiti: 33, bares: 29, lehendakari: 37, ariz: 39, enlace: 41, a8: 60, salida: 43, subida: 49, tunel: 50, desvio: 37, bosque: 34, finca: 28};
const closed = new Set(['kareaga', 'arizgoiti', 'bares', 'lehendakari', 'ariz', 'enlace', 'a8', 'salida', 'subida', 'tunel', 'desvio']);   // tramos con bordillo o quitamiedos
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), c = {};
// Velocidad a la que se puede llegar a las curvas que vienen
function pace(s, grip) { let v = 99; for (let d = 0; d < 66; d += 6) { const k = Math.abs(at(s + d, 0, c).curve); if (k > .004) v = Math.min(v, Math.sqrt(grip / k + 46 * Math.max(0, d - 4))); } return v; }
export const START = 24, RIVALS = 9, TRAFFIC = 11, a8 = zones.find(z => z.id === 'a8');
// Puntuación: lo recogido, el tiempo y el puesto
export const VALUES = [50, 250], PLACES = [3000, 2400, 1900, 1500, 1150, 850, 600, 400, 200, 0];
export const score = ({time, place, collected}) => { const o = {pañuelos: collected[0] * VALUES[0], corazones: collected[1] * VALUES[1], tiempo: Math.max(0, Math.round((240 - time) * 4) * 10), puesto: PLACES[place - 1]}; return {...o, total: o.pañuelos + o.corazones + o.tiempo + o.puesto}; };
const HOSPITAL = datos.hitos.hospital[0] - 190;
const lanes = [.62, .08, -.48];
export function createRules(onEvent) {
  const r = rand(Math.floor(Math.random() * 1e9)), me = {s: START, l: 0, v: 0, psi: 0, steer: 0, turbo: .3, boosting: false, bump: 0, off: false, slide: 0};
  const rivals = Array.from({length: RIVALS}, (_, i) => ({s: START + 7 + Math.floor(i / 2) * 7 + (i % 2) * 3, l: i % 2 ? 2.6 : -2.6, v: 0, psi: 0, steer: 0, slide: 0, skill: [.955, .965, .975, .98, .985, .99, 1.0, 1.005, 1.01][i], goal: i % 2 ? .45 : -.45, next: 0, done: 0, bump: 0}));
  const traffic = Array.from({length: TRAFFIC}, (_, i) => ({s: a8.start + 130 + i * (a8.end - a8.start - 260) / TRAFFIC, lane: lanes[Math.floor(r() * 3)], l: 0, v: 27 + r() * 7, near: false}));
  // Pañuelos de fiestas: filas de tres que marcan la trazada. Corazones: pocos y al otro lado de la calzada
  const items = []; for (let s = 130, k = 0; s < FINISH - 60; s += 74 + r() * 46, k++) { const q = at(s), side = (r() * 2 - 1) * .62, put = (s, l, kind) => items.push({s, l: clamp(l, -q.half + 1.2, q.half - 1.2), kind, taken: 0}); for (let i = 0; i < 3; i++) put(s + i * 7, side * q.half, 0); if (k % 5 === 3) put(s + 44, -Math.sign(side || 1) * q.half * .7, 1); }
  const game = {me, rivals, traffic, items, time: 0, state: 'salida', count: 0, zone: null, place: RIVALS + 1, collected: [0, 0], points: 0, hits: 0};
  const progress = () => { game.place = 1 + rivals.filter(o => (o.done ? 1e6 - o.done : o.s) > me.s).length; };
  function drive(o, dt, steer, boost, factor) {
    const q = at(o.s, 0, c), z = zoneAt(o.s).id, limit = q.half - 1, k = q.curve, fast = top[z] * factor * (boost ? 1.28 : 1), allowed = Math.min(fast, pace(o.s, boost ? 37 : 31) * (factor > 1 ? 1 : factor)) * (o.off ? .62 : 1);
    o.v += clamp(allowed - o.v, -30 * dt, (boost ? 26 : 15 - Math.min(9, o.v * .16)) * dt);
    o.steer += clamp(steer - o.steer, -7 * dt, 7 * dt);
    const reach = clamp(10.5 / Math.max(o.v, 8), .14, .5); o.psi += (o.steer * reach - o.psi) * Math.min(1, 9 * dt);
    o.slide += (clamp(-k * o.v * o.v * .0125, -.34, .34) - o.slide) * Math.min(1, 4 * dt);
    o.l += (Math.sin(o.psi) * o.v - at(o.s, 0, c).curve * o.v * o.v * .125) * dt;
    o.s += o.v * Math.cos(o.psi) / Math.max(.45, 1 - k * o.l) * dt;
    const wall = closed.has(z) || z === 'finca' ? limit : q.half + 1.6; o.off = Math.abs(o.l) > q.half - .4 && wall > limit; o.bump = Math.max(0, o.bump - dt);
    if (Math.abs(o.l) > wall) { const d = Math.sign(o.l); o.l = d * wall; o.psi = -d * .05; const hard = o.v > 12 && !o.bump; if (hard) { o.v *= .8; o.bump = .45; } else o.v *= 1 - .35 * dt; return hard ? 'golpe' : 'roce'; }
  }
  function touch(a, b, dt) { const ds = b.s - a.s, dl = b.l - a.l; if (Math.abs(ds) > 3.9 || Math.abs(dl) > 1.75) return false; if (Math.abs(ds) > 2.6) { const front = ds > 0 ? b : a, back = ds > 0 ? a : b; if (back.v > front.v) { const v = back.v; back.v = front.v * .93; front.v = Math.min(front.v + (v - front.v) * .6, 62); } back.s = front.s - 3.95; } else { const push = (1.78 - Math.abs(dl)) * .5 * (Math.sign(dl) || 1); a.l -= push; b.l += push; } return true; }
  game.step = (dt, input) => {
    if (game.state === 'salida') { const before = Math.ceil(3.2 - game.count); game.count += dt; const now = Math.ceil(3.2 - game.count); if (now !== before && now > 0 && now <= 3) onEvent({type: 'cuenta', n: now}); if (game.count >= 3.2) { game.state = 'carrera'; onEvent({type: 'cuenta', n: 0}); } return; }
    if (game.state === 'carrera') game.time += dt;
    const over = game.state === 'llegada';
    // Quien juega
    if (!over) {
      me.boosting = input.turbo && me.turbo > (me.boosting ? 0 : .08); me.turbo = clamp(me.turbo + (me.boosting ? -.34 : .022) * dt, 0, 1);
      const hit = drive(me, dt, clamp(input.steer, -1, 1), me.boosting, 1.02); if (hit === 'golpe') { game.hits++; onEvent({type: 'golpe'}); }
      const z = zoneAt(me.s); if (z !== game.zone) { game.zone = z; onEvent({type: 'zona', id: z.id}); } if (!game.seen && me.s > HOSPITAL) { game.seen = true; onEvent({type: 'zona', id: 'hospital'}); }
    } else { const left = FINISH + 13 - me.s; me.v = Math.max(0, Math.min(me.v, Math.sqrt(Math.max(0, left) * 2 * 24))); me.s += me.v * dt; me.l += (-3.4 - me.l) * Math.min(1, 1.6 * dt); me.psi *= .9; me.slide *= .9; me.steer *= .9; me.boosting = false; }
    // Rivales: cada uno con su ritmo; aprietan si se quedan atrás y esperan un poco si se escapan
    rivals.forEach((o, i) => {
      o.next -= dt; if (o.next <= 0) { o.next = 1.2 + r() * 2.4; o.goal = (r() * 2 - 1) * .62; }
      const gap = o.s - me.s, q = at(o.s + 14, 0, c), inside = clamp(q.curve * 16, -.5, .5); let goal = clamp(o.goal + inside, -.78, .78) * q.half;
      for (const t of [...traffic, ...rivals, me]) { if (t === o) continue; const d = t.s - o.s; if (d > 0 && d < 26 && Math.abs(t.l - o.l) < 2.4 && t.v < o.v + 2) goal = t.l + (t.l > 0 ? -3.2 : 3.2); }
      o.steer ??= 0; const help = gap > 0 ? 1 - Math.min(.13, gap / 900) : 1 + Math.min(.12, -gap / 700);
      if (o.done) { const left = FINISH + 20 + i * 1.5 - o.s; o.v = Math.max(0, Math.min(o.v, Math.sqrt(Math.max(0, left) * 2 * 22))); o.s += o.v * dt; o.l += ((i % 2 ? 1 : -1) * (5.4 + (i % 3)) - o.l) * Math.min(1, 1.5 * dt); o.psi *= .9; o.slide *= .9; return; }
      o.off = false; drive(o, dt, clamp((goal - o.l) * .5 + q.curve * o.v * .42, -1, 1), false, o.skill * help); if (o.s >= FINISH) { o.done = game.time || 1; if (!over) onEvent({type: 'rival'}); }
    });
    for (const t of traffic) { t.s += t.v * dt; if (t.s > a8.end - 30) t.s = a8.start + 60; t.l = t.lane * at(t.s, 0, c).half; }
    if (!over) {
      for (const o of [...rivals.filter(o => !o.done), ...traffic]) if (touch(me, o, dt) && !me.bump) { me.bump = .7; me.v *= .97; game.hits++; onEvent({type: 'golpe', car: true}); }
      for (const t of traffic) { const close = Math.abs(t.s - me.s) < 3 && Math.abs(t.l - me.l) < 3; if (close && !t.near && !me.bump && me.v > t.v + 8) { me.turbo = Math.min(1, me.turbo + .08); onEvent({type: 'roce'}); } t.near = close; }
      for (const g of items) if (!g.taken && Math.abs(g.s - me.s) < 1.8 && Math.abs(g.l - me.l) < 1.5) { g.taken = game.time || .01; game.collected[g.kind]++; game.points += VALUES[g.kind]; me.turbo = Math.min(1, me.turbo + .055); onEvent({type: 'recoge', kind: g.kind, points: VALUES[g.kind]}); }
      progress();
      if (me.s >= FINISH) { game.state = 'llegada'; game.arrival = {time: game.time, place: game.place}; onEvent({type: 'meta', ...game.arrival, collected: game.collected, hits: game.hits}); }
    }
    for (let i = 0; i < rivals.length; i++) for (let j = i + 1; j < rivals.length; j++) if (!rivals[i].done && !rivals[j].done) touch(rivals[i], rivals[j], dt);
  };
  return game;
}
