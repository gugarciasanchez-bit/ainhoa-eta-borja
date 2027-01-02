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
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C4 14.500 2.500 10.500 3.500 7.500c1.300-3.800 6.300-4.200 8.500-.6 2.200-3.600 7.200-3.200 8.500.6 1 3-.5 7-8.500 13Z" fill="#f0b23c"/></svg>', target = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12h.01"/></svg>';
const clock = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.500 5-7 7 7 7"/></svg>';

export function renderCarrera(host) {
  host.innerHTML = `<section class="carrera" data-state="cargando">
    <h1 class="carrera-oculto">La carrera</h1>
    <canvas tabindex="0" aria-label="Carrera en 3D. Flecha arriba para acelerar, izquierda y derecha para girar, espacio para derrapar y E para usar el objeto."></canvas>
    <div class="carrera-mando" aria-hidden="true">${arrow}<i></i>${arrow}</div>
    <div class="carrera-pedales" aria-hidden="true"><div data-pedal="brake"><span>Freno</span></div><div data-pedal="drift"><span>Derrape</span></div><div data-pedal="gas"><span>Acelerar</span></div></div>
    <a class="carrera-redondo carrera-volver" href="/extras" aria-label="Volver a Extras">${arrow}</a>
    <div class="carrera-panel" hidden>
      <button type="button" class="carrera-redondo" data-do="pause" aria-label="Pausa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg></button>
      <p class="carrera-puesto"><b translate="no">10</b><span>/10</span></p>
      <p class="carrera-tiempo" translate="no">0:00,0</p>
      <p class="carrera-puntos" translate="no">${heart}<b>0</b></p>
      <button type="button" class="carrera-redondo" data-do="sound"></button>
    </div>
    <svg class="carrera-mapa" aria-hidden="true" hidden><polyline class="via"/><polyline class="hecha"/><g></g></svg>
    <p class="carrera-zona" aria-live="polite"></p>
    <p class="carrera-suma" aria-hidden="true" translate="no"></p>
    <p class="carrera-cuenta" aria-live="assertive"></p>
    <p class="carrera-velocidad" hidden translate="no"><b>0</b> km/h</p>
    <button type="button" class="carrera-objeto" aria-label="Usar el objeto" hidden><img alt="" hidden><b></b><span></span></button>
    <p class="carrera-aviso" aria-live="polite"></p>
    <p class="carrera-carga">Preparando la salida…</p>
    <div class="carrera-tarjeta" data-card="inicio" hidden>
      <h2>¡Que llegamos tarde!</h2>
      <div class="carrera-garaje" role="group" aria-label="Elige kart">
        <button type="button" data-do="before" aria-label="Kart anterior">${arrow}</button>
        <p aria-live="polite"><b></b><span></span></p>
        <button type="button" data-do="after" aria-label="Kart siguiente">${arrow}</button>
      </div>
      <div class="carrera-puntitos" aria-hidden="true"></div>
      <p class="carrera-record"></p>
      <div class="carrera-botones"><button type="button" data-do="play">Salir</button></div>
      <button type="button" class="carrera-enlace" data-do="help">Cómo se juega</button>
      <p class="carrera-fuente">Mapa: © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> y Overture Maps</p>
    </div>
    <div class="carrera-tarjeta carrera-guia" data-card="ayuda" hidden>
      <button type="button" class="carrera-cerrar" data-do="menu" aria-label="Volver"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      <h2 tabindex="-1">Cómo se juega</h2>
      <p class="tactil">Gira con el pulgar izquierdo y acelera con el derecho. En las curvas pasa a Derrape y suéltalo cuando salten chispas: saldrás disparado.</p>
      <p class="teclas">Acelera con la flecha de arriba y gira con las de los lados. Mantén el espacio para derrapar y suéltalo cuando salten chispas: saldrás disparado. Con la E usas el objeto.</p>
      <p>En los regalos del camino hay algo nuestro para lanzar o usar:</p>
      <ul class="carrera-objetos"></ul>
      <p>Cada corazón suma <b>100 puntos</b> y cada acierto con un objeto, <b>150</b>. En la meta se suman tiempo y puesto.</p>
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
  const $ = s => host.querySelector(s), root = $('.carrera'), canvas = $('canvas'), map = $('.carrera-mapa'), said = $('.carrera-zona'), count = $('.carrera-cuenta'), stick = $('.carrera-mando'), object = $('.carrera-objeto'), picture = $('.carrera-objeto img'), warn = $('.carrera-aviso');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)');
  let game, api, state = 'cargando', frame = 0, last = null, closed = false, muted = store.get(quiet) === 'si', route = null, zoneTimer = 0, cardTimer = 0, shown = 0, chosen = 0, turned = false, warnTimer = 0, gasUntil = 0, itemUntil = 0, held = '';
  const keys = new Set(), touches = new Map();

  function show(next) {
    state = root.dataset.state = next;
    for (const card of host.querySelectorAll('[data-card]')) card.hidden = card.dataset.card !== next;
    const racing = next === 'carrera' || next === 'pausa';
    object.hidden = next !== 'carrera'; root.classList.remove('meta'); $('.carrera-panel').hidden = $('.carrera-velocidad').hidden = !racing;
    map.toggleAttribute('hidden', !racing);
    $('.carrera-volver').hidden = racing; $('.carrera-carga').hidden = next !== 'cargando';
    if (next !== 'carrera') { keys.clear(); touches.clear(); steer(); }
  }
  // Siempre en apaisado: si el móvil está de pie, la pantalla entera se dibuja girada
  function turn() { turned = touch.matches && innerHeight > innerWidth; root.classList.toggle('girada', turned); }
  const spot = event => turned ? [event.clientY, innerWidth - event.clientX] : [event.clientX, event.clientY];
  function steer() {
    if (!game) return;
    let v = (keys.has('left') ? 1 : 0) - (keys.has('right') ? 1 : 0), gas = keys.has('gas'), brake = keys.has('brake'), drift = keys.has('drift'), item = keys.has('item'), lean = 0;
    for (const t of touches.values()) { if (t.role === 'stick') { lean = Math.max(-1, Math.min(1, (t.x - t.from) / 48)); const soft = Math.abs(lean) < .1 ? 0 : lean; v -= Math.sign(soft) * Math.abs(soft) ** 1.25; } if (t.role === 'gas') gas = true; if (t.role === 'drift') gas = drift = true; if (t.role === 'brake') brake = true; if (t.role === 'item') item = true; }
    const now = performance.now(); if (now < gasUntil && !brake) gas = true; if (now < itemUntil) item = true;
    Object.assign(game.input, {steer: Math.max(-1, Math.min(1, v)), gas, brake, drift, item});
    stick.style.setProperty('--x', `${(touches.size ? lean : -v) * 30}px`); stick.classList.toggle('activa', v !== 0);
    for (const b of host.querySelectorAll('[data-pedal]')) b.classList.toggle('activa', {gas: gas && !drift, brake, drift}[b.dataset.pedal]);
  }
  function paintSound() { const b = $('[data-do=sound]'); b.setAttribute('aria-label', muted ? 'Activar el sonido' : 'Quitar el sonido'); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10Z"/>${muted ? '<path d="m16 10 5 5M21 10l-5 5"/>' : '<path d="M16 9c1.500 1.800 1.500 4.200 0 6M18.500 6.500c3 3.300 3 7.700 0 11"/>'}</svg>`; game?.sound.mute(muted); }
  function paintRecord() { const p = Number(store.get(best)); $('.carrera-record').textContent = p ? `Tu récord: ${number(p)} puntos` : ''; }
  // El garaje: se pasa de un kart a otro y el elegido se ve girando detrás
  function choose(step = 0) { const n = api.garage.length; chosen = (chosen + step + n) % n; const k = api.garage[chosen]; $('.carrera-garaje b').textContent = k.name; $('.carrera-garaje span').textContent = k.about; [...$('.carrera-puntitos').children].forEach((d, i) => d.classList.toggle('activo', i === chosen)); game.choose(k.id); store.set(pick, k.id); }

  function onEvent(e) {
    if (e.type === 'cuenta') { count.textContent = e.n || '¡Ya!'; count.classList.remove('sale'); void count.offsetWidth; count.classList.add('sale'); }
    if (e.type === 'zona') { said.textContent = names[e.id]; said.classList.add('visible'); clearTimeout(zoneTimer); zoneTimer = setTimeout(() => said.classList.remove('visible'), 2200); }
    if (e.type === 'corazon' || e.type === 'acierto') { const p = $('.carrera-suma'); p.textContent = e.type === 'acierto' ? `¡Toma! +${e.points}` : `+${e.points}`; p.classList.toggle('oro', e.type === 'acierto'); p.classList.remove('sale'); void p.offsetWidth; p.classList.add('sale'); }
    if (e.type === 'golpe') navigator.vibrate?.(e.car ? 15 : 35);
    if (e.type === 'tocado') { navigator.vibrate?.([60, 40, 90]); say({nieve: '¡Bolazo!', lea: '¡Lea te ha pillado!', tintero: '¡Has pisado la tinta!', espada: '¡Te han apartado!'}[e.kind]); }
    if (e.type === 'aviso') say('¡Lea viene a por ti!'); if (e.type === 'escudo') say('¡Parado con el escudo!');
    if (e.type === 'usa') say({claqueta: '¡Corten!', celeste: '¡Conduce Celeste!'}[e.id]);
    if (e.type === 'meta') {
      const s = api.score(e), record = Number(store.get(best)) || 0, beaten = s.total > record; if (beaten) store.set(best, s.total);
      for (const q of ['.carrera-panel', '.carrera-velocidad']) $(q).hidden = true; object.hidden = true; root.classList.add('meta'); map.setAttribute('hidden', ''); said.classList.remove('visible');
      $('.carrera-fin h2').textContent = e.place === 1 ? '¡Has llegado antes que nadie!' : '¡Has llegado!';
      $('.carrera-total').textContent = `${number(s.total)} puntos`;
      $('.carrera-desglose').innerHTML = [[`${heart}Corazones <i>${e.hearts} × ${api.VALUES.corazon}</i>`, s.corazones], [`${target}Aciertos <i>${e.strikes} × ${api.VALUES.acierto}</i>`, s.aciertos], [`Tiempo <i>${clock(e.time)}</i>`, s.tiempo], [places[e.place], s.puesto]].map(([name, v]) => `<div><dt>${name}</dt><dd>${number(v)}</dd></div>`).join('');
      $('.carrera-resumen').textContent = beaten ? record ? '¡Nuevo récord!' : 'Este es tu primer récord.' : `Tu récord: ${number(record)} puntos.`;
      cardTimer = setTimeout(() => { if (!closed && state === 'carrera') { show('fin'); $('.carrera-fin h2').focus({preventScroll: true}); } }, calm ? 1200 : 5200);
    }
  }
  function say(text) { if (!text) return; warn.textContent = text; warn.classList.add('visible'); clearTimeout(warnTimer); warnTimer = setTimeout(() => warn.classList.remove('visible'), 1700); }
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
      $('.carrera-puesto b').textContent = h.place; $('.carrera-tiempo').textContent = clock(h.time); $('.carrera-puntos b').textContent = h.hearts; $('.carrera-velocidad b').textContent = Math.round(h.speed);
      // El objeto que se lleva; mientras se abre el regalo, van pasando todos
      const ids = Object.keys(api.objects), id = h.item && (h.waiting > 0 ? ids[Math.floor(now / 90) % ids.length] : h.item) || ''; if (id !== held) { held = id; picture.hidden = !id; if (id) picture.src = game.icons[id]; }
      object.classList.toggle('lista', !!h.item && !(h.waiting > 0)); object.querySelector('span').textContent = h.item && !(h.waiting > 0) ? api.objects[h.item].name : ''; object.querySelector('b').textContent = h.item && h.uses > 1 && !(h.waiting > 0) ? `×${h.uses}` : '';
      root.classList.toggle('carrera-rapida', h.boosting); steer(); moveMap(h);
    }
  }
  function play() {
    clearTimeout(cardTimer); game.sound.unlock(); game.sound.mute(muted); game.start(); show('carrera'); last = null; canvas.focus({preventScroll: true});
  }
  function hold() { if (state === 'carrera' && game.rules?.state !== 'llegada') { show('pausa'); game.sound.set(0, false, false); $('[data-do=resume]').focus({preventScroll: true}); } }
  function home() { clearTimeout(cardTimer); if (state !== 'ayuda') game.menu(); paintRecord(); show('inicio'); last = null; }

  root.addEventListener('click', event => {
    const act = event.target.closest('[data-do]')?.dataset.do;
    if (act === 'play') play(); if (act === 'pause') hold(); if (act === 'resume') { show('carrera'); last = null; canvas.focus({preventScroll: true}); } if (act === 'menu') home(); if (act === 'help') { show('ayuda'); $('.carrera-guia h2').focus({preventScroll: true}); } if (act === 'before') choose(-1); if (act === 'after') choose(1);
    if (act === 'sound') { muted = !muted; store.set(quiet, muted ? 'si' : 'no'); paintSound(); }
  });
  root.addEventListener('contextmenu', event => event.preventDefault());
  const pedal = event => { const hit = document.elementFromPoint(event.clientX, event.clientY); return hit?.closest('.carrera-objeto') ? 'item' : hit?.closest('[data-pedal]')?.dataset.pedal; };
  root.addEventListener('pointerdown', event => {
    if (state !== 'carrera' || event.target.closest('a,[data-do]')) return;
    event.preventDefault(); const [x] = spot(event), role = pedal(event) ?? (x < root.clientWidth * .5 ? 'stick' : event.pointerType === 'mouse' ? null : 'gas'); if (!role) return;
    if (role === 'item') itemUntil = performance.now() + 120; touches.set(event.pointerId, {role, x, from: x}); steer();
  });
  // En el menú, deslizar sobre el kart también cambia de uno a otro
  let from = null; canvas.addEventListener('pointerdown', event => { from = state === 'inicio' ? spot(event)[0] : null; }); canvas.addEventListener('pointerup', event => { if (from === null || state !== 'inicio') return; const d = spot(event)[0] - from; from = null; if (Math.abs(d) > 40) choose(d < 0 ? 1 : -1); });
  // Al soltar Acelerar queda un instante de margen, para poder tocar el objeto con el mismo pulgar
  const lift = event => { const t = touches.get(event.pointerId); if (!t) return; if (t.role === 'gas' || t.role === 'drift') gasUntil = performance.now() + 420; touches.delete(event.pointerId); steer(); };
  // El mando sigue al pulgar; a la derecha se pasa de un pedal a otro sin levantar el dedo
  const slide = event => { const t = touches.get(event.pointerId); if (!t) return; if (t.role === 'stick') { t.x = spot(event)[0]; if (Math.abs(t.x - t.from) > 60) t.from = t.x - Math.sign(t.x - t.from) * 60; } else if (t.role !== 'item') { const now = pedal(event); if (now && now !== 'item') t.role = now; } steer(); };
  const codes = {ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', Space: 'drift', ShiftLeft: 'drift', ShiftRight: 'drift', KeyE: 'item', Enter: 'item'};
  const down = event => { if (event.code === 'Escape' || event.code === 'KeyP') { if (state === 'carrera') hold(); else if (state === 'pausa') { show('carrera'); last = null; } return; } const k = codes[event.code]; if (state === 'inicio' && event.target.tagName !== 'BUTTON' && (k === 'left' || k === 'right')) { choose(k === 'left' ? -1 : 1); return; } if (!k || state !== 'carrera') return; event.preventDefault(); keys.add(k); steer(); };
  const up = event => { const k = codes[event.code]; if (k && keys.delete(k)) steer(); };
  const size = () => { turn(); game?.resize(); }, away = () => { if (document.hidden) hold(); };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('pointermove', slide); addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('resize', size); document.addEventListener('visibilitychange', away);
  function close() {
    if (closed) return; closed = true; cancelAnimationFrame(frame); clearTimeout(zoneTimer); clearTimeout(cardTimer); clearTimeout(warnTimer);
    removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift); removeEventListener('pointermove', slide); removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('resize', size); document.removeEventListener('visibilitychange', away);
    game?.dispose();
  }
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); cancelAnimationFrame(frame); show('error'); });
  turn();
  (async () => {
    try {
      api = await import('/carrera-3d.js?v=4');
      if (closed || !root.isConnected) return;
      game = await api.createGame(canvas, {onEvent, calm});
      if (!root.isConnected) { close(); return; }
      chosen = Math.max(0, api.garage.findIndex(k => k.id === store.get(pick))); $('.carrera-puntitos').innerHTML = '<i></i>'.repeat(api.garage.length); choose(); $('.carrera-objetos').innerHTML = Object.entries(api.objects).map(([id, o]) => `<li><img src="${game.icons[id]}" alt=""><p><b>${o.name}</b>${o.about}</p></li>`).join(''); route = api.outline(); moveMap = drawMap(); paintSound(); paintRecord(); show('inicio');
      if (/^(localhost|127\.)/.test(location.hostname)) window.__carrera = game;   // solo para las pruebas en local
      frame = requestAnimationFrame(loop);
    } catch (error) { console.error(error); if (!closed) show('error'); }
  })();
}
