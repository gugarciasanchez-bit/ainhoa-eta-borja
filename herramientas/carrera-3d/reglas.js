// Conducción, rivales y objetos. Todo se mide sobre el recorrido: metros avanzados (s) y separación del centro (l, positiva a la izquierda).
import {at, datos, FINISH, zoneAt, zones} from './pista.js';
import {rand} from './texturas.js';
const top = {kareaga: 31, arizgoiti: 33, bares: 30, lehendakari: 37, ariz: 39, enlace: 41, a8: 60, salida: 43, subida: 49, tunel: 50, desvio: 37, bosque: 35, finca: 28};
const closed = new Set(['kareaga', 'arizgoiti', 'bares', 'lehendakari', 'ariz', 'enlace', 'a8', 'salida', 'subida', 'tunel', 'desvio']);   // tramos con bordillo o quitamiedos
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), c = {};
// Velocidad a la que se puede llegar a las curvas que vienen
function pace(s, grip) { let v = 99; for (let d = 0; d < 66; d += 6) { const k = Math.abs(at(s + d, 0, c).curve); if (k > .004) v = Math.min(v, Math.sqrt(grip / k + 46 * Math.max(0, d - 4))); } return v; }
export const START = 24, RIVALS = 9, TRAFFIC = 11, a8 = zones.find(z => z.id === 'a8');
// Puntuación: corazones, aciertos con los objetos, tiempo y puesto
export const VALUES = {corazon: 100, acierto: 150}, PLACES = [3000, 2400, 1900, 1500, 1150, 850, 600, 400, 200, 0];
export const score = ({time, place, hearts, strikes}) => { const o = {corazones: hearts * VALUES.corazon, aciertos: strikes * VALUES.acierto, tiempo: Math.max(0, Math.round((240 - time) * 4) * 10), puesto: PLACES[place - 1]}; return {...o, total: o.corazones + o.aciertos + o.tiempo + o.puesto}; };
const HOSPITAL = datos.hitos.hospital[0] - 190, lanes = [.62, .08, -.48];
// Qué puede tocar en un regalo según el puesto: delante, para defenderse; detrás, para remontar
const chances = [[['nieve', 3], ['tintero', 4], ['escudo', 3], ['cohete', 2]], [['nieve', 4], ['lea', 3], ['cohete', 3], ['tintero', 2], ['escudo', 2], ['espada', 2]], [['lea', 3], ['cohete', 3], ['espada', 3], ['claqueta', 2], ['celeste', 4]]];
const BOOSTS = [0, .75, 1.2, 1.8];   // segundos de acelerón según lo que se aguante el derrape
export function createRules(onEvent) {
  const r = rand(Math.floor(Math.random() * 1e9)), body = () => ({v: 0, psi: 0, steer: 0, slide: 0, bump: 0, off: false, spin: 0, grace: 0, boost: 0, slow: 0, shield: 0, sword: 0, van: 0, item: null, uses: 0, wait: 0});
  const me = {...body(), s: START, l: 0, me: true, drift: 0, charge: 0, hop: 0, boosting: false};
  const rivals = Array.from({length: RIVALS}, (_, i) => ({...body(), s: START + 7 + Math.floor(i / 2) * 7 + (i % 2) * 3, l: i % 2 ? 2.6 : -2.6, skill: [.99, 1.005, 1.02, 1.03, 1.045, 1.055, 1.065, 1.075, 1.09][i], goal: i % 2 ? .45 : -.45, next: 0, done: 0}));
  const everyone = [me, ...rivals], traffic = Array.from({length: TRAFFIC}, (_, i) => ({s: a8.start + 130 + i * (a8.end - a8.start - 260) / TRAFFIC, lane: lanes[Math.floor(r() * 3)], l: 0, v: 27 + r() * 7, near: false}));
  // Corazones: filas que marcan la trazada. Regalos: hileras a lo ancho de la calzada, que vuelven a salir
  const hearts = [], boxes = [], shots = [];
  for (let s = 120; s < FINISH - 60; s += 62 + r() * 42) { const q = at(s), side = (r() * 2 - 1) * .62, n = 2 + Math.floor(r() * 3); for (let i = 0; i < n; i++) hearts.push({s: s + i * 7, l: clamp(side * q.half, -q.half + 1.2, q.half - 1.2), taken: 0}); }
  for (let s = 165; s < FINISH - 150; s += s > a8.start && s < a8.end ? 330 : 235) { const h = at(s).half - 1.5, n = h > 6 ? 5 : 4; for (let i = 0; i < n; i++) boxes.push({s, l: -h + i * 2 * h / (n - 1), taken: -9, n: i}); for (const g of hearts) if (Math.abs(g.s - s) < 9) g.s += 16; }
  const game = {me, rivals, traffic, hearts, boxes, shots, time: 0, state: 'salida', count: 0, zone: null, place: RIVALS + 1, got: 0, strikes: 0, points: 0, hits: 0, flash: 0}; let pressed = -1, held = false, used = false;
  const rank = o => o.done ? 1e6 - o.done : o.s, placeOf = o => 1 + everyone.filter(x => x !== o && rank(x) > rank(o)).length;
  const award = (type, n) => { game.points += n; onEvent({type, points: n}); };
  // Un golpe con un objeto: trompo, salvo con escudo, espada, caravana o recién golpeado
  function strike(o, by, kind) {
    if (o.done || o.van > 0 || o.sword > 0 || o.grace > 0) return false;
    if (o.shield > 0) { o.shield = 0; o.grace = .8; if (o === me) onEvent({type: 'escudo'}); return true; }
    o.spin = 1.15; o.grace = 2.6; o.boost = 0; o.v *= .5; if (o === me) { me.drift = 0; game.hits++; onEvent({type: 'tocado', kind}); } else if (by === me) { game.strikes++; award('acierto', VALUES.acierto); } return true;
  }
  const draw = place => { const list = chances[place <= 3 ? 0 : place <= 7 ? 1 : 2], sum = list.reduce((a, b) => a + b[1], 0); let x = r() * sum; for (const [id, n] of list) { x -= n; if (x <= 0) return id; } return 'nieve'; };
  function give(o, id = null) { const place = placeOf(o); do { o.item = id ?? draw(place); } while (!id && o !== me && (o.item === 'claqueta' || o.item === 'celeste')); o.uses = o.item === 'cohete' && place > 5 && o === me ? 3 : 1; o.wait = o === me ? 1.15 : 1.5 + r() * 4; if (o === me) onEvent({type: 'regalo', id: o.item}); }
  const aheadOf = (o, far) => everyone.filter(x => x !== o && !x.done && x.s > o.s + 2 && x.s < o.s + far).sort((a, b) => a.s - b.s)[0];
  function use(o) {
    const id = o.item; if (!id || o.wait > 0 || o.spin > 0) return false; if (--o.uses <= 0) o.item = null;
    if (id === 'nieve') { const t = aheadOf(o, 70), v = o.v + 36; shots.push({kind: id, by: o, s: o.s + 2.6, l: o.l, v, vl: t && Math.abs(t.l - o.l) < 4.5 ? clamp((t.l - o.l) / Math.max(.25, (t.s - o.s) / Math.max(12, v - t.v)), -9, 9) : Math.sin(o.psi) * o.v * .5, age: 0, life: 2.6}); }
    if (id === 'lea') shots.push({kind: id, by: o, s: o.s + 2, l: o.l, v: o.v + 14, vl: 0, age: 0, life: 9, goal: aheadOf(o, 1e5) ?? null});
    if (id === 'tintero') shots.push({kind: id, by: o, s: o.s - 3.6, l: o.l, v: 0, vl: 0, age: 0, life: 50});
    if (id === 'cohete') o.boost = Math.max(o.boost, 1.5); if (id === 'escudo') o.shield = 12; if (id === 'espada') o.sword = 6.5; if (id === 'celeste') { o.van = 5; o.spin = 0; }
    if (id === 'claqueta') { game.flash = .5; for (const x of everyone) if (x !== o && !x.done && !x.shield) { x.slow = 3.4; x.boost = 0; } }
    if (o === me) { if (id === 'celeste') me.drift = 0; onEvent({type: 'usa', id}); } else if (shots.length && id === 'lea' && shots.at(-1).goal === me) onEvent({type: 'aviso', id}); return true;
  }
  game.give = id => { give(me, id); me.wait = 0; };
  // Lo que afecta a cualquier kart, lo lleve quien lo lleve
  function wear(o, dt) { for (const k of ['spin', 'grace', 'boost', 'slow', 'shield', 'sword', 'van', 'wait', 'bump']) o[k] = Math.max(0, o[k] - dt); }
  const factorOf = o => (o.boost > 0 ? 1.32 : 1) * (o.sword > 0 ? 1.1 : 1) * (o.slow > 0 ? .5 : 1) * (o.spin > 0 ? .22 : 1);
  function walls(o, z, half) {
    const limit = half - 1, wall = closed.has(z) || z === 'finca' ? limit : half + 1.6; o.off = Math.abs(o.l) > half - .4 && wall > limit;
    if (Math.abs(o.l) > wall) { const d = Math.sign(o.l); o.l = d * wall; const into = Math.sin(o.psi) * d * o.v; o.psi = -d * .05; const hard = o.v > 12 && !o.bump && into > 2.4; if (hard) { o.v *= .82; o.bump = .45; } else if (o.me) o.v *= 1 - .9 * (1 / 120); return hard ? 'golpe' : 'roce'; }
  }
  // Quien juega: acelera, frena, gira y derrapa por su cuenta
  function steerMe(dt, input) {
    const q = at(me.s, 0, c), z = zoneAt(me.s).id, half = q.half, k = q.curve;
    if (me.van > 0) {   // Celeste conduce sola
      const goal = top[z] * 1.5 + 8; me.v += clamp(goal - me.v, -40 * dt, 45 * dt); me.l += (clamp(k * 40, -.4, .4) * half - me.l) * Math.min(1, 2.4 * dt); me.psi *= 1 - 6 * dt; me.steer *= 1 - 6 * dt; me.slide *= 1 - 6 * dt; me.s += me.v / Math.max(.45, 1 - k * me.l) * dt; me.off = false; return;
    }
    const spin = me.spin > 0, boost = me.boost > 0; me.steer += clamp(clamp(spin ? 0 : input.steer, -1, 1) - me.steer, -9 * dt, 9 * dt);
    const goal = Math.min(top[z] * 1.06 * (1 + Math.min(10, game.got) * .005) * factorOf(me) * (me.off && !boost ? .55 : 1), pace(me.s, me.drift ? 96 : 62));
    const gas = input.gas || boost; if (input.brake && !boost) me.v = Math.max(0, me.v - 34 * dt); else if (!gas) me.v = Math.max(0, me.v - (5 + me.v * .12) * dt); else me.v += clamp(goal - me.v, -(spin ? 40 : 20) * dt, (boost ? 42 : 16 - Math.min(9.5, me.v * .16)) * dt);
    // Derrape: un saltito, el kart se cruza y, al soltar, sale con un acelerón
    if (input.drift && !held && !spin) me.hop = .26; held = input.drift; me.hop = Math.max(0, me.hop - dt);
    if (input.drift && !me.drift && Math.abs(me.steer) > .22 && me.v > 13 && !spin) { me.drift = Math.sign(me.steer); me.charge = 0; }
    if (me.drift) {
      const before = game.level; me.charge += (.62 + .5 * Math.max(0, me.steer * me.drift)) * dt; game.level = me.charge > 2.1 ? 3 : me.charge > 1.2 ? 2 : me.charge > .5 ? 1 : 0; if (game.level > (before ?? 0)) onEvent({type: 'chispa', level: game.level});
      if (!input.drift || me.v < 10 || spin || me.off) { if (!spin && game.level) { me.boost = Math.max(me.boost, BOOSTS[game.level]); onEvent({type: 'miniturbo', level: game.level}); } me.drift = 0; game.level = 0; }
    } else game.level = 0;
    const rate = 1.5 - .55 * Math.min(1, me.v / 60), yaw = me.drift ? me.drift * rate * (.8 + .62 * me.steer * me.drift) : me.steer * rate; me.psi = clamp(me.psi + (yaw * Math.min(1, me.v / 9) - k * me.v * .62 - me.psi * (me.drift ? 1.9 : 2.5)) * dt, -.62, .62);
    me.slide += ((me.drift ? -me.drift * .62 : clamp(-me.steer * me.v * .004, -.12, .12)) - me.slide) * Math.min(1, 7 * dt);
    me.l += Math.sin(me.psi) * me.v * dt; me.s += me.v * Math.cos(me.psi) / Math.max(.45, 1 - k * me.l) * dt; return walls(me, z, half);
  }
  function drive(o, dt, steer, factor) {
    const q = at(o.s, 0, c), z = zoneAt(o.s).id, half = q.half, k = q.curve, boost = o.boost > 0, allowed = Math.min(top[z] * factor * factorOf(o), pace(o.s, boost ? 46 : 38) * Math.min(1, factor));
    o.v += clamp(allowed - o.v, -30 * dt, (boost ? 26 : 15 - Math.min(9, o.v * .16)) * dt); o.steer += clamp(steer - o.steer, -7 * dt, 7 * dt);
    o.psi += (o.steer * clamp(10.5 / Math.max(o.v, 8), .14, .5) - o.psi) * Math.min(1, 9 * dt); o.slide += (clamp(-k * o.v * o.v * .0125, -.34, .34) - o.slide) * Math.min(1, 4 * dt);
    o.l += (Math.sin(o.psi) * o.v - k * o.v * o.v * .125) * dt; o.s += o.v * Math.cos(o.psi) / Math.max(.45, 1 - k * o.l) * dt; walls(o, z, half); o.off = false;
  }
  function touch(a, b) { const ds = b.s - a.s, dl = b.l - a.l; if (Math.abs(ds) > 3.9 || Math.abs(dl) > 1.75) return false; if (a.van > 0 || b.van > 0 || a.sword > 0 || b.sword > 0) return true; if (Math.abs(ds) > 2.6) { const front = ds > 0 ? b : a, back = ds > 0 ? a : b; if (back.v > front.v) { const v = back.v; back.v = front.v * .93; front.v = Math.min(front.v + (v - front.v) * .6, 62); } back.s = front.s - 3.95; } else { const push = (1.78 - Math.abs(dl)) * .5 * (Math.sign(dl) || 1); a.l -= push; b.l += push; } return true; }
  const power = o => o.van > 0 || o.sword > 0;
  function flyShots(dt) {
    for (const x of shots) {
      x.age += dt; if (x.kind === 'nieve') { x.s += x.v * dt; x.l += x.vl * dt; const h = at(x.s, 0, c).half + .6; if (Math.abs(x.l) > h) { x.l = Math.sign(x.l) * h; x.vl *= -.7; } }
      if (x.kind === 'lea') { const g = x.goal; if (!g || g.done || g.van > 0) { x.v += (46 - x.v) * dt; if (!x.free) { x.free = true; x.life = Math.min(x.life, x.age + 2.5); } } else { const d = g.s - x.s; x.v += (g.v + clamp(d * .9, 9, 34) - x.v) * Math.min(1, 4 * dt); x.l += clamp(g.l - x.l, -9 * dt, 9 * dt); } x.s += x.v * dt; }
      if (x.age > x.life) { x.gone = true; continue; }
      for (const o of everyone) { if (o === x.by && x.age < (x.kind === 'tintero' ? 1 : 99) || o.done || x.kind === 'lea' && o !== x.goal) continue; if (Math.abs(o.s - x.s) < (x.kind === 'tintero' ? 1.7 : 2.2) && Math.abs(o.l - x.l) < (x.kind === 'tintero' ? 1.45 : 1.5)) { const ok = strike(o, x.by, x.kind); if (ok || power(o) || x.kind === 'lea') { if (x.kind === 'lea') { if (!x.free) { x.free = true; x.goal = null; x.life = x.age + 1.6; } } else x.gone = true; onEvent({type: 'impacto', s: x.s, l: x.l, kind: x.kind}); break; } } }
    }
    for (let i = shots.length - 1; i >= 0; i--) if (shots[i].gone) shots.splice(i, 1);
  }
  game.step = (dt, input) => {
    if (game.state === 'salida') {
      const before = Math.ceil(3.2 - game.count); game.count += dt; const now = Math.ceil(3.2 - game.count); if (input.gas && pressed < 0) pressed = game.count; if (!input.gas) pressed = -1; if (now !== before && now > 0 && now <= 3) onEvent({type: 'cuenta', n: now});
      if (game.count >= 3.2) { game.state = 'carrera'; onEvent({type: 'cuenta', n: 0}); if (pressed > 1.15 && pressed < 2.95) { me.boost = 1.1; onEvent({type: 'miniturbo', level: 2}); } } return;   // salida rápida: pisar cuando sale el 2
    }
    if (game.state === 'carrera') game.time += dt; game.flash = Math.max(0, game.flash - dt);
    const over = game.state === 'llegada'; for (const o of everyone) wear(o, dt);
    if (!over) {
      if (steerMe(dt, input) === 'golpe') { game.hits++; me.drift = 0; onEvent({type: 'golpe'}); } me.boosting = me.boost > 0 || me.van > 0;
      if (input.item && !used) use(me); used = input.item;
      const z = zoneAt(me.s); if (z !== game.zone) { game.zone = z; onEvent({type: 'zona', id: z.id}); } if (!game.seen && me.s > HOSPITAL) { game.seen = true; onEvent({type: 'zona', id: 'hospital'}); }
    } else { const left = FINISH + 13 - me.s; me.v = Math.max(0, Math.min(me.v, Math.sqrt(Math.max(0, left) * 2 * 24))); me.s += me.v * dt; me.l += (-3.4 - me.l) * Math.min(1, 1.6 * dt); me.psi *= .9; me.slide *= .9; me.steer *= .9; me.boosting = false; me.drift = me.van = me.sword = me.shield = me.spin = 0; }
    // Rivales: cada uno con su ritmo; aprietan si se quedan atrás y esperan un poco si se escapan
    rivals.forEach((o, i) => {
      o.next -= dt; if (o.next <= 0) { o.next = 1.2 + r() * 2.4; o.goal = (r() * 2 - 1) * .62; }
      if (o.done) { const left = FINISH + 20 + i * 1.5 - o.s; o.v = Math.max(0, Math.min(o.v, Math.sqrt(Math.max(0, left) * 2 * 22))); o.s += o.v * dt; o.l += ((i % 2 ? 1 : -1) * (5.4 + (i % 3)) - o.l) * Math.min(1, 1.5 * dt); o.psi *= .9; o.slide *= .9; return; }
      const gap = o.s - me.s, q = at(o.s + 14, 0, c), inside = clamp(q.curve * 16, -.5, .5); let goal = clamp(o.goal + inside, -.78, .78) * q.half;
      for (const t of [...traffic, ...everyone]) { if (t === o) continue; const d = t.s - o.s; if (d > 0 && d < 26 && Math.abs(t.l - o.l) < 2.4 && t.v < o.v + 2) goal = t.l + (t.l > 0 ? -3.2 : 3.2); }
      for (const t of shots) if (t.kind === 'tintero' && i % 3 && t.s - o.s > 0 && t.s - o.s < 24 && Math.abs(t.l - o.l) < 2) goal = t.l + (t.l > 0 ? -3 : 3);
      if (o.item && !o.wait) { const t = aheadOf(o, 45), back = everyone.some(x => x !== o && o.s - x.s > 5 && o.s - x.s < 35); if (o.item === 'nieve' ? t && Math.abs(t.l - o.l) < 3 : o.item === 'lea' ? aheadOf(o, 250) : o.item === 'tintero' ? back : true) use(o); else if (o.wait === 0 && r() < dt * .1) o.item = null; }
      const help = gap > 0 ? 1 - Math.min(.14, gap / 800) : 1 + Math.min(.26, -gap / 420); drive(o, dt, clamp((goal - o.l) * .5 + q.curve * o.v * .42, -1, 1), o.skill * help); if (o.s >= FINISH) { o.done = game.time || 1; if (!over) onEvent({type: 'rival'}); }
    });
    for (const t of traffic) { t.s += t.v * dt; if (t.s > a8.end - 30) t.s = a8.start + 60; t.l = t.lane * at(t.s, 0, c).half; }
    for (const b of boxes) if (game.time - b.taken > 2.5) for (const o of everyone) if (!o.done && Math.abs(b.s - o.s) < 1.9 && Math.abs(b.l - o.l) < 1.6) { b.taken = game.time; if (!o.item && !(o.van > 0)) give(o); else if (o === me) onEvent({type: 'recoge'}); break; }
    flyShots(dt);
    if (!over) {
      for (const o of rivals) if (!o.done && touch(me, o)) { if (power(me) && !power(o)) strike(o, me, 'espada'); else if (power(o) && !power(me)) strike(me, o, 'espada'); else if (!me.bump) { me.bump = .7; me.v *= .97; onEvent({type: 'golpe', car: true}); } }
      for (const t of traffic) { if (!(me.van > 0) && touch(me, t) && !me.bump) { me.bump = .7; me.v *= .97; game.hits++; onEvent({type: 'golpe', car: true}); } const close = Math.abs(t.s - me.s) < 3 && Math.abs(t.l - me.l) < 3; if (close && !t.near && !me.bump && me.v > t.v + 8) onEvent({type: 'roce'}); t.near = close; }
      for (const g of hearts) if (!g.taken && Math.abs(g.s - me.s) < 1.9 && Math.abs(g.l - me.l) < (me.van > 0 ? 3 : 1.5)) { g.taken = game.time || .01; game.got++; award('corazon', VALUES.corazon); }
      game.place = placeOf(me);
      if (me.s >= FINISH) { game.state = 'llegada'; me.item = null; game.arrival = {time: game.time, place: game.place}; onEvent({type: 'meta', ...game.arrival, hearts: game.got, strikes: game.strikes, hits: game.hits}); }
    }
    for (let i = 0; i < rivals.length; i++) for (let j = i + 1; j < rivals.length; j++) { const a = rivals[i], b = rivals[j]; if (!a.done && !b.done && touch(a, b) && power(a) !== power(b)) strike(power(a) ? b : a, null, 'espada'); }
  };
  return game;
}
