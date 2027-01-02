// La carrera (/carrera, en Extras): del ayuntamiento de Basauri a Pagaigoikoa.
// La escena en 3D y la conducción se hacen en herramientas/carrera-3d. Aquí están los botones y los textos.
const best = 'ab-carrera-puntos', pick = 'ab-carrera-kart', quiet = 'ab-carrera-silencio';
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} },
};
const names = {kareaga: 'Ayuntamiento de Basauri', arizgoiti: 'Plaza Arizgoiti', bares: 'Zona de bares', lehendakari: 'Lehendakari Agirre', ariz: 'Puente de Ariz', enlace: 'Hacia la autopista', a8: 'A-8', hospital: 'Hospital de Galdakao', salida: 'Salida a la izquierda', subida: 'La cuesta de la Repsol', tunel: 'Túnel de Urdinbide', desvio: 'Desvío a Agirre', bosque: 'El camino de árboles', finca: 'Pagaigoikoa'};
const places = ['', 'Primer puesto', 'Segundo puesto', 'Tercer puesto', 'Cuarto puesto', 'Quinto puesto', 'Sexto puesto', 'Séptimo puesto', 'Octavo puesto', 'Noveno puesto', 'Décimo puesto'];
const number = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const icons = ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8c5 2 13 2 18 0l-9 12Z" fill="#d81f2c" stroke="#fff6ea" stroke-width="1.200"/><path d="M3 8c4-4 14-4 18 0" fill="none" stroke="#d81f2c" stroke-width="3"/></svg>', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C4 14.500 2.500 10.500 3.500 7.500c1.300-3.800 6.300-4.200 8.500-.6 2.200-3.600 7.200-3.200 8.500.6 1 3-.5 7-8.500 13Z" fill="#f0b23c"/></svg>'];
const clock = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.500 5-7 7 7 7"/></svg>';

export function renderCarrera(host) {
  host.innerHTML = `<section class="carrera" data-state="cargando">
    <h1 class="carrera-oculto">La carrera</h1>
    <canvas tabindex="0" aria-label="Carrera en 3D. Se conduce con las flechas izquierda y derecha; la barra espaciadora es el turbo."></canvas>
    <div class="carrera-lado" data-side="1">${arrow}</div><div class="carrera-lado" data-side="-1">${arrow}</div>
    <a class="carrera-redondo carrera-volver" href="/extras" aria-label="Volver a Extras">${arrow}</a>
    <div class="carrera-panel" hidden>
      <button type="button" class="carrera-redondo" data-do="pause" aria-label="Pausa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg></button>
      <p class="carrera-puesto"><b translate="no">10</b><span>/10</span></p>
      <p class="carrera-tiempo" translate="no">0:00,0</p>
      <p class="carrera-puntos" translate="no"><b>0</b><span> pts</span></p>
      <button type="button" class="carrera-redondo" data-do="sound"></button>
    </div>
    <svg class="carrera-mapa" aria-hidden="true" hidden><polyline class="via"/><polyline class="hecha"/><g></g></svg>
    <p class="carrera-zona" aria-live="polite"></p>
    <p class="carrera-suma" aria-hidden="true" translate="no"></p>
    <p class="carrera-cuenta" aria-live="assertive"></p>
    <p class="carrera-velocidad" hidden translate="no"><b>0</b> km/h</p>
    <button type="button" class="carrera-turbo" hidden><i></i><span>Turbo</span></button>
    <p class="carrera-carga">Preparando la salida…</p>
    <div class="carrera-tarjeta" data-card="inicio" hidden>
      <h2>¡Que llegamos tarde!</h2>
      <div class="carrera-garaje" role="group" aria-label="Elige kart">
        <button type="button" data-do="before" aria-label="Kart anterior">${arrow}</button>
        <p aria-live="polite"><b></b><span></span></p>
        <button type="button" data-do="after" aria-label="Kart siguiente">${arrow}</button>
      </div>
      <div class="carrera-puntitos" aria-hidden="true"></div>
      <ul class="carrera-reglas"><li>${icons[0]}<span>Cada pañuelo suma <b>50 puntos</b></span></li><li>${icons[1]}<span>Cada corazón suma <b>250 puntos</b></span></li></ul>
      <p class="carrera-record"></p>
      <div class="carrera-botones"><button type="button" data-do="play">Salir</button></div>
      <details class="carrera-como"><summary>Cómo se juega</summary>
        <p>Ve del ayuntamiento de Basauri a Pagaigoikoa. Ainhoa y Borja te esperan en la puerta.</p>
        <p class="carrera-ayuda"><span class="tactil">El kart acelera solo. Pulsa a la izquierda o a la derecha para girar.</span><span class="teclas">El kart acelera solo. Gira con las flechas y usa el turbo con la barra espaciadora.</span></p>
        <p>Los pañuelos y los corazones cargan el turbo. En la meta se suman también tu tiempo y tu puesto.</p>
      </details>
      <p class="carrera-fuente">Mapa: © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> y Overture Maps</p>
    </div>
    <div class="carrera-tarjeta" data-card="pausa" hidden>
      <h2>En pausa</h2>
      <div class="carrera-botones"><button type="button" data-do="resume">Seguir</button><button type="button" data-do="menu" class="carrera-suave">Empezar de nuevo</button></div>
    </div>
    <div class="carrera-tarjeta carrera-fin" data-card="fin" hidden>
      <h2 tabindex="-1">¡Has llegado!</h2>
      <p class="carrera-total" translate="no"></p>
      <dl class="carrera-desglose"></dl>
      <p class="carrera-resumen"></p>
      <div class="carrera-botones"><button type="button" data-do="play">Otra carrera</button><button type="button" data-do="menu" class="carrera-suave">Cambiar kart</button></div>
    </div>
    <div class="carrera-tarjeta" data-card="error" hidden>
      <h2>No hemos podido abrir la carrera</h2>
      <p>Este navegador no puede mostrar el juego en 3D. Prueba con otro navegador o con otro móvil.</p>
    </div>
  </section>`;
  const $ = s => host.querySelector(s), root = $('.carrera'), canvas = $('canvas'), map = $('.carrera-mapa'), said = $('.carrera-zona'), count = $('.carrera-cuenta'), turbo = $('.carrera-turbo');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let game, api, state = 'cargando', frame = 0, last = null, closed = false, muted = store.get(quiet) === 'si', route = null, zoneTimer = 0, cardTimer = 0, shown = 0, chosen = 0;
  const keys = new Set(), touches = new Map();

  function show(next) {
    state = root.dataset.state = next;
    for (const card of host.querySelectorAll('[data-card]')) card.hidden = card.dataset.card !== next;
    const racing = next === 'carrera' || next === 'pausa';
    $('.carrera-panel').hidden = turbo.hidden = $('.carrera-velocidad').hidden = !racing;
    map.toggleAttribute('hidden', !racing);
    $('.carrera-volver').hidden = racing; $('.carrera-carga').hidden = next !== 'cargando';
    if (next !== 'carrera') { keys.clear(); touches.clear(); steer(); }
  }
  function steer() {
    if (!game) return;
    let v = (keys.has('left') ? 1 : 0) - (keys.has('right') ? 1 : 0), boost = keys.has('turbo');
    for (const side of touches.values()) if (side === 'turbo') boost = true; else v += side;
    game.input.steer = Math.max(-1, Math.min(1, v)); game.input.turbo = boost;
    for (const s of host.querySelectorAll('.carrera-lado')) s.classList.toggle('activa', Number(s.dataset.side) === Math.sign(v));
    turbo.classList.toggle('activa', boost);
  }
  function paintSound() { const b = $('[data-do=sound]'); b.setAttribute('aria-label', muted ? 'Activar el sonido' : 'Quitar el sonido'); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10Z"/>${muted ? '<path d="m16 10 5 5M21 10l-5 5"/>' : '<path d="M16 9c1.500 1.800 1.500 4.200 0 6M18.500 6.500c3 3.300 3 7.700 0 11"/>'}</svg>`; game?.sound.mute(muted); }
  function paintRecord() { const p = Number(store.get(best)); $('.carrera-record').textContent = p ? `Tu récord: ${number(p)} puntos` : ''; }
  // El garaje: se pasa de un kart a otro y el elegido se ve girando detrás
  function choose(step = 0) { const n = api.garage.length; chosen = (chosen + step + n) % n; const k = api.garage[chosen]; $('.carrera-garaje b').textContent = k.name; $('.carrera-garaje span').textContent = k.about; [...$('.carrera-puntitos').children].forEach((d, i) => d.classList.toggle('activo', i === chosen)); game.choose(k.id); store.set(pick, k.id); }

  function onEvent(e) {
    if (e.type === 'cuenta') { count.textContent = e.n || '¡Ya!'; count.classList.remove('sale'); void count.offsetWidth; count.classList.add('sale'); }
    if (e.type === 'zona') { said.textContent = names[e.id]; said.classList.add('visible'); clearTimeout(zoneTimer); zoneTimer = setTimeout(() => said.classList.remove('visible'), 2200); }
    if (e.type === 'recoge') { const p = $('.carrera-suma'); p.textContent = `+${e.points}`; p.classList.toggle('oro', e.kind === 1); p.classList.remove('sale'); void p.offsetWidth; p.classList.add('sale'); }
    if (e.type === 'golpe') navigator.vibrate?.(35);
    if (e.type === 'meta') {
      const s = api.score(e), record = Number(store.get(best)) || 0, beaten = s.total > record; if (beaten) store.set(best, s.total);
      for (const q of ['.carrera-panel', '.carrera-velocidad']) $(q).hidden = true; turbo.hidden = true; map.setAttribute('hidden', ''); said.classList.remove('visible');
      $('.carrera-fin h2').textContent = e.place === 1 ? '¡Has llegado antes que nadie!' : '¡Has llegado!';
      $('.carrera-total').textContent = `${number(s.total)} puntos`;
      $('.carrera-desglose').innerHTML = [[`${icons[0]}Pañuelos <i>${e.collected[0]} × 50</i>`, s.pañuelos], [`${icons[1]}Corazones <i>${e.collected[1]} × 250</i>`, s.corazones], [`Tiempo <i>${clock(e.time)}</i>`, s.tiempo], [places[e.place], s.puesto]].map(([name, v]) => `<div><dt>${name}</dt><dd>${number(v)}</dd></div>`).join('');
      $('.carrera-resumen').textContent = beaten ? record ? '¡Nuevo récord!' : 'Este es tu primer récord.' : `Tu récord: ${number(record)} puntos.`;
      cardTimer = setTimeout(() => { if (!closed && state === 'carrera') { show('fin'); $('.carrera-fin h2').focus({preventScroll: true}); } }, calm ? 1200 : 5200);
    }
  }
  function drawMap() {
    const W = 104, H = Math.ceil(W * route.height); map.setAttribute('viewBox', `-7 -7 ${W + 14} ${H + 14}`);
    const text = route.points.map(([x, y]) => `${(x * W).toFixed(1)},${(y * W).toFixed(1)}`).join(' ');
    for (const line of map.querySelectorAll('polyline')) line.setAttribute('points', text);
    const done = map.querySelector('.hecha'), total = done.getTotalLength(); done.style.strokeDasharray = total; done.style.strokeDashoffset = total;
    const g = map.querySelector('g'); g.innerHTML = '<circle r="2.300"/>'.repeat(9) + '<circle r="4" class="yo"/>';
    const dots = [...g.children];
    return h => { done.style.strokeDashoffset = total * (1 - h.progress / (api.FINISH + 100)); [...h.rivals, h.progress].forEach((s, i) => { const [x, y] = route.where(s); dots[i].setAttribute('transform', `translate(${(x * W).toFixed(1)} ${(y * W).toFixed(1)})`); }); };
  }
  let moveMap = () => {};
  function loop(now) {
    frame = requestAnimationFrame(loop);
    const dt = last === null ? .016 : (now - last) / 1000; last = now;
    if (!root.isConnected) { close(); return; }
    if (state === 'pausa' || document.hidden) return;
    game.frame(dt);
    if (state === 'carrera' && now - shown > 80) {
      shown = now; const h = game.hud(); if (!h) return;
      $('.carrera-puesto b').textContent = h.place; $('.carrera-tiempo').textContent = clock(h.time); $('.carrera-puntos b').textContent = number(h.points); $('.carrera-velocidad b').textContent = Math.round(h.speed);
      turbo.style.setProperty('--carga', h.turbo.toFixed(2)); turbo.classList.toggle('lista', h.turbo > .3); root.classList.toggle('carrera-rapida', h.boosting); moveMap(h);
    }
  }
  function play() {
    clearTimeout(cardTimer); game.sound.unlock(); game.sound.mute(muted); game.start(); show('carrera'); last = null; canvas.focus({preventScroll: true});
  }
  function hold() { if (state === 'carrera' && game.rules?.state !== 'llegada') { show('pausa'); game.sound.set(0, false, false); $('[data-do=resume]').focus({preventScroll: true}); } }
  function home() { clearTimeout(cardTimer); game.menu(); paintRecord(); show('inicio'); last = null; }

  root.addEventListener('click', event => {
    const act = event.target.closest('[data-do]')?.dataset.do;
    if (act === 'play') play(); if (act === 'pause') hold(); if (act === 'resume') { show('carrera'); last = null; canvas.focus({preventScroll: true}); } if (act === 'menu') home(); if (act === 'before') choose(-1); if (act === 'after') choose(1);
    if (act === 'sound') { muted = !muted; store.set(quiet, muted ? 'si' : 'no'); paintSound(); }
  });
  root.addEventListener('contextmenu', event => event.preventDefault());
  root.addEventListener('pointerdown', event => {
    if (state !== 'carrera' || event.target.closest('a,[data-do]')) return;
    event.preventDefault(); touches.set(event.pointerId, event.target.closest('.carrera-turbo') ? 'turbo' : event.clientX < root.clientWidth / 2 ? 1 : -1); steer();
  });
  // En el menú, deslizar sobre el kart también cambia de uno a otro
  let from = null; canvas.addEventListener('pointerdown', event => { from = state === 'inicio' ? event.clientX : null; }); canvas.addEventListener('pointerup', event => { if (from === null || state !== 'inicio') return; const d = event.clientX - from; from = null; if (Math.abs(d) > 40) choose(d < 0 ? 1 : -1); });
  const lift = event => { if (touches.delete(event.pointerId)) steer(); };
  // Al arrastrar el dedo de un lado a otro, el giro cambia con él
  const slide = event => { const was = touches.get(event.pointerId); if (!was || was === 'turbo') return; const now = event.clientX < root.clientWidth / 2 ? 1 : -1; if (now !== was) { touches.set(event.pointerId, now); steer(); } };
  const codes = {ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'turbo', ArrowUp: 'turbo', KeyW: 'turbo'};
  const down = event => { if (event.code === 'Escape' || event.code === 'KeyP') { if (state === 'carrera') hold(); else if (state === 'pausa') { show('carrera'); last = null; } return; } const k = codes[event.code]; if (state === 'inicio' && event.target.tagName !== 'BUTTON' && (k === 'left' || k === 'right')) { choose(k === 'left' ? -1 : 1); return; } if (!k || state !== 'carrera') return; event.preventDefault(); keys.add(k); steer(); };
  const up = event => { const k = codes[event.code]; if (k && keys.delete(k)) steer(); };
  const size = () => game?.resize(), away = () => { if (document.hidden) hold(); };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('pointermove', slide); addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('resize', size); document.addEventListener('visibilitychange', away);
  function close() {
    if (closed) return; closed = true; cancelAnimationFrame(frame); clearTimeout(zoneTimer); clearTimeout(cardTimer);
    removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift); removeEventListener('pointermove', slide); removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('resize', size); document.removeEventListener('visibilitychange', away);
    game?.dispose();
  }
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); cancelAnimationFrame(frame); show('error'); });
  (async () => {
    try {
      api = await import('/carrera-3d.js?v=3');
      if (closed || !root.isConnected) return;
      game = await api.createGame(canvas, {onEvent, calm});
      if (!root.isConnected) { close(); return; }
      chosen = Math.max(0, api.garage.findIndex(k => k.id === store.get(pick))); $('.carrera-puntitos').innerHTML = '<i></i>'.repeat(api.garage.length); choose(); route = api.outline(); moveMap = drawMap(); paintSound(); paintRecord(); show('inicio');
      if (/^(localhost|127\.)/.test(location.hostname)) window.__carrera = game;   // solo para las pruebas en local
      frame = requestAnimationFrame(loop);
    } catch (error) { console.error(error); if (!closed) show('error'); }
  })();
}
