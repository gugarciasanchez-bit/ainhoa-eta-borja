// Reglas del juego, sin nada de dibujo: qué se lanza, cuándo, dónde cae y cuántos puntos da.
// El ritmo (pace) está copiado en public/_worker.js (ramoMaximo) para descartar puntuaciones imposibles: si cambia aquí, cambia allí.
export const points = {ramo: 10, centro: 15, dorado: 30};
export const pace = n => Math.max(.42, .52 - n * .001, 1.7 * .915 ** n);   // segundos entre un ramo y el siguiente
export const flight = n => Math.max(.78, 1.7 * .945 ** n);                 // segundos que tarda en caer
const REACH = 2.0, CENTRE = .2, HIT = .46;
const reachOf = n => Math.max(.46, .60 - n * .008);                       // a qué distancia se coge: cada vez hay que afinar más

export function createRules(random = Math.random) {
  const queue = [], air = [];
  let time = 0, count = 0, id = 0, next = 1.5, score = 0, lives = 3, caught = 0, over = false, lastX = 0;

  function plan() {
    while (queue.length < 3) {
      const n = count++;
      // Nunca cae más lejos de lo que da tiempo a correr
      const far = Math.min(3.8, 2.2 + n * .2, (pace(n) - .14) * 9); let x;
      do { x = (random() * 2 - 1) * REACH; } while (Math.abs(x - lastX) > far || Math.abs(x - lastX) < .3);
      lastX = x;
      const land = next + flight(n), golden = n > 5 && random() < .1;
      queue.push({id: ++id, kind: golden ? 'dorado' : 'ramo', x, start: next, land, reach: reachOf(n)});
      // Copas y tacones desde el segundo ramo; a partir del décimo pueden caer dos a la vez
      const extra = n < 1 ? 0 : (random() < Math.min(.9, .4 + n * .05)) + (n >= 9 && random() < Math.min(.6, (n - 8) * .06));
      let side = 0;
      for (let k = 0; k < extra; k++) {
        // Lo que hay que esquivar cae a la vez que un ramo, pero siempre lejos de él
        let ox, tries = 0; do { ox = (random() * 2 - 1) * REACH; } while (Math.abs(ox - x) < 1.1 || side && Math.sign(ox - x) === side && ++tries < 30);
        side = Math.sign(ox - x);
        const oland = land + (random() - .5) * Math.min(.5, pace(n) * .6), ostart = oland - flight(n) * 1.1;
        queue.push({id: ++id, kind: random() < .5 ? 'copa' : 'tacon', x: ox, start: Math.max(time, ostart), land: oland});
      }
      next += pace(n);
    }
    queue.sort((a, b) => a.start - b.start);
  }
  plan();

  return {
    get time() { return time; }, get score() { return score; }, get lives() { return lives; }, get caught() { return caught; },
    nextBouquet: () => queue.find(item => item.kind === 'ramo' || item.kind === 'dorado'),
    air,
    step(dt, x) {
      const events = [];
      if (over) return events;
      time += dt;
      while (queue.length && queue[0].start <= time) { const item = queue.shift(); air.push(item); events.push({type: 'lanza', ...item}); plan(); }
      for (const item of air.filter(i => i.land <= time).sort((a, b) => a.land - b.land)) {
        air.splice(air.indexOf(item), 1);
        const distance = Math.abs(item.x - x), good = item.kind === 'ramo' || item.kind === 'dorado';
        if (good && distance < item.reach) {
          const perfect = distance < CENTRE, gain = item.kind === 'dorado' ? points.dorado : perfect ? points.centro : points.ramo;
          score += gain; caught++;
          events.push({type: 'cogido', id: item.id, kind: item.kind, perfect, gain, score, lives});
        } else if (good || distance < HIT) {
          lives--;
          events.push({type: good ? 'perdido' : 'golpe', id: item.id, kind: item.kind, score, lives});
          if (!lives) { over = true; events.push({type: 'fin', score, caught, seconds: time}); break; }
        } else events.push({type: 'esquivado', id: item.id, kind: item.kind});
      }
      return events;
    },
  };
}
