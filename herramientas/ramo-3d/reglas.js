// Reglas del juego, sin nada de dibujo: qué se lanza, cuándo, dónde cae y cuántos puntos da.
// El ritmo (pace) está copiado en public/_worker.js (ramoMaximo) para descartar puntuaciones imposibles: si cambia aquí, cambia allí.
export const points = {ramo: 10, centro: 15, dorado: 30};
export const pace = n => Math.max(.95, 2.35 * .966 ** n);          // segundos entre un ramo y el siguiente
export const flight = n => Math.max(1.05, 2.05 * .977 ** n);       // segundos que tarda en caer
const REACH = 2.0, CATCH = .62, CENTRE = .22, HIT = .46;

export function createRules(random = Math.random) {
  const queue = [], air = [];
  let time = 0, count = 0, id = 0, next = 1.5, score = 0, lives = 3, caught = 0, over = false, lastX = 0;

  function plan() {
    while (queue.length < 3) {
      const n = count++;
      // Nunca cae más lejos de lo que da tiempo a correr
      const far = Math.min(4, 1.6 + n * .12); let x;
      do { x = (random() * 2 - 1) * REACH; } while (Math.abs(x - lastX) > far || Math.abs(x - lastX) < .3);
      lastX = x;
      const land = next + flight(n), golden = n > 5 && random() < .1;
      queue.push({id: ++id, kind: golden ? 'dorado' : 'ramo', x, start: next, land});
      if (n >= 3 && random() < Math.min(.8, .3 + n * .02)) {
        // Lo que hay que esquivar cae a la vez que un ramo, pero siempre lejos de él
        let ox; do { ox = (random() * 2 - 1) * REACH; } while (Math.abs(ox - x) < 1.25);
        const oland = land + (random() - .5) * .5, ostart = oland - flight(n) * 1.1;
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
        if (good && distance < CATCH) {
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
