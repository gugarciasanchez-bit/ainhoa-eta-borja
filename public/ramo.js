// El ramo (/ramo, en Extras): Ainhoa lanza el ramo de espaldas y hay que cogerlo.
// La escena en 3D y las reglas se hacen en herramientas/ramo-3d. Aquí están los botones, los textos y la clasificación.
const pick = 'ab-ramo-invitado', best = 'ab-ramo-record', waiting = 'ab-ramo-pendiente', nickname = 'ab-ramo-apodo', detail = 'ab-ramo-calidad';
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch {} },
};
const guests = [['salvia', 'Vestido salvia', '#8fb3a2'], ['medianoche', 'Traje medianoche', '#34506b'], ['dorado', 'Vestido dorado y pamela', '#e2a94d'], ['marfil', 'Traje marfil y sombrero', '#efe2c6']];
const flower = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11c-3.5 0-5.5-2-5.5-5C8.500 6 9.500 6.500 10 7.500 10 5.500 11 4 12 3c1 1 2 2.500 2 4.500.5-1 1.500-1.500 3.500-1.500 0 3-2 5-5.500 5Z"/><path d="M12 11v10M12 17c-3 0-4.500-1.300-5-3.500 3 0 4.600 1 5 3.500Zm0 2c.3-2.500 2-3.500 5-3.500-.5 2.200-2 3.500-5 3.500Z"/></svg>';

async function api(path, body) {
  const response = await fetch('/api/ramo/' + path, body === undefined ? {cache: 'no-store'} : {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(data.reason || String(response.status)), {status: response.status});
  return data;
}

export function renderRamo(host) {
  host.innerHTML = `<section class="ramo" data-state="cargando">
    <h1 class="ramo-oculto">El ramo</h1>
    <canvas tabindex="0" aria-label="Escenario del juego. Mueve a tu invitado con el dedo o con las flechas."></canvas>
    <a class="ramo-volver" href="/extras" aria-label="Volver a Extras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.500 5-7 7 7 7"/></svg></a>
    <div class="ramo-marcador" hidden><p class="ramo-puntos" translate="no">0</p><p class="ramo-vidas" role="img">${flower.repeat(3)}</p></div>
    <div class="ramo-voces" aria-hidden="true"></div>
    <p class="ramo-oculto" role="status"></p>
    <p class="ramo-carga">Preparando el escenario…</p>
    <div class="ramo-tarjeta" data-card="inicio" hidden>
      <h2>El ramo</h2>
      <p>Ainhoa lanza el ramo de espaldas. Desliza el dedo para mover a tu invitado y cógelo antes de que caiga.</p>
      <p>Esquiva las copas y los tacones. Tienes tres vidas.</p>
      <fieldset><legend>Elige tu invitado</legend><div>${guests.map(([id, name, color]) => `<label><input type="radio" name="ramo-invitado" value="${id}"><span style="--tela:${color}" title="${name}"></span><b class="ramo-oculto">${name}</b></label>`).join('')}</div></fieldset>
      <div class="ramo-botones"><button type="button" data-do="play">Jugar</button><button type="button" data-do="rank" class="ramo-suave">Clasificación</button></div>
    </div>
    <div class="ramo-tarjeta" data-card="pausa" hidden>
      <h2>En pausa</h2>
      <div class="ramo-botones"><button type="button" data-do="resume">Seguir</button></div>
    </div>
    <div class="ramo-tarjeta" data-card="fin" hidden>
      <h2 tabindex="-1">Fin de la partida</h2>
      <p class="ramo-total"><strong translate="no"></strong> <span>puntos</span></p>
      <p class="ramo-record"></p>
      <form hidden>
        <label for="ramo-apodo">Tu apodo para la clasificación</label>
        <div><input id="ramo-apodo" maxlength="20" autocomplete="off" required><button>Guardar</button></div>
        <p class="ramo-nota">Lo verá quien entre en la web, así que mejor un apodo que tu nombre completo.</p>
      </form>
      <p class="ramo-aviso" role="status"></p>
      <a class="ramo-confirmar" href="/confirmar" hidden>Ir a Confirmar</a>
      <div class="ramo-botones"><button type="button" data-do="play">Jugar otra vez</button><button type="button" data-do="rank" class="ramo-suave">Clasificación</button></div>
    </div>
    <div class="ramo-tarjeta" data-card="clasificacion" hidden>
      <h2 tabindex="-1">Clasificación</h2>
      <p class="ramo-aviso" role="status"></p>
      <ol></ol>
      <div class="ramo-botones"><button type="button" data-do="back" class="ramo-suave">Volver</button></div>
    </div>
  </section>`;

  const $ = selector => host.querySelector(selector), root = $('.ramo'), canvas = $('canvas'), voices = $('.ramo-voces'), said = $('.ramo > [role=status]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let game, state = 'cargando', before = 'inicio', ticket = null, frame = 0, last = null, closed = false;
  const keys = new Set();

  function show(next) {
    state = root.dataset.state = next;
    for (const card of host.querySelectorAll('[data-card]')) card.hidden = card.dataset.card !== next;
    $('.ramo-marcador').hidden = !['jugando', 'pausa'].includes(next);
    $('.ramo-carga').hidden = next !== 'cargando';
    lift();
  }
  // En el móvil, la escena sube un poco para que se vea al invitado por encima de la tarjeta
  function lift() {
    const card = host.querySelector('[data-card=inicio]'), narrow = root.clientWidth <= 800;
    game?.raise(state === 'inicio' && narrow ? Math.max(0, root.clientHeight * .725 - card.offsetTop) : 0);
  }
  function paintLives(lives) {
    const box = $('.ramo-vidas');
    [...box.children].forEach((icon, i) => icon.classList.toggle('perdida', i >= lives));
    box.setAttribute('aria-label', `${lives} / 3`);
  }
  function say(text, {x, y}, kind) {
    const note = document.createElement('span');
    note.textContent = text;
    note.className = kind;
    note.style.left = `${Math.min(Math.max(x, 60), root.clientWidth - 60)}px`;
    note.style.top = `${Math.max(y, 90)}px`;
    voices.append(note);
    setTimeout(() => note.remove(), 1100);
  }

  function onEvent(event) {
    if (event.type === 'fin') { finish(event.score); return; }
    $('.ramo-puntos').textContent = event.score;
    paintLives(event.lives);
    if (event.type === 'cogido') {
      say(event.kind === 'dorado' ? '¡Ramo dorado!' : event.perfect ? '¡Al centro!' : `+${event.gain}`, event.screen, event.kind === 'dorado' || event.perfect ? 'grande' : '');
      if (event.kind === 'dorado' || event.perfect) say(`+${event.gain}`, {x: event.screen.x, y: event.screen.y + 34}, '');
    } else {
      say(event.type === 'golpe' ? '¡Ay!' : '¡Al suelo!', event.screen, 'malo');
      navigator.vibrate?.(60);
    }
  }

  /* ---------- Partida ---------- */
  async function play() {
    show('jugando');
    $('.ramo-puntos').textContent = '0';
    paintLives(3);
    game.start();
    canvas.focus({preventScroll: true});
    ticket = null;
    // El servidor apunta la hora de salida; sin conexión se puede jugar igual, pero no guardar.
    const current = ticket = api('inicio', {}).then(data => data.ticket).catch(() => null);
    await current;
  }
  async function finish(score) {
    const record = Math.max(Number(store.get(best)) || 0, 0), current = ticket;
    if (score > record) store.set(best, score);
    await new Promise(resolve => setTimeout(resolve, calm ? 200 : 900));
    if (closed) return;
    show('fin');
    $('.ramo-total strong').textContent = score;
    $('.ramo-record').textContent = score > record && score ? '¡Tu mejor partida!' : record ? 'Tu mejor partida:' : '';
    if (score <= record && record) { const n = document.createElement('b'); n.translate = false; n.textContent = ` ${record}`; $('.ramo-record').append(n); }
    const form = $('form'), notice = $('[data-card=fin] .ramo-aviso'), link = $('.ramo-confirmar');
    form.hidden = link.hidden = true;
    notice.textContent = '';
    said.textContent = '';
    $('[data-card=fin] h2').focus({preventScroll: true});
    if (!score) return;
    try {
      const token = await current;
      if (!token) throw new Error();
      const {result, guest, apodo, puntos} = await api('fin', {ticket: token, puntos: score});
      if (closed || state !== 'fin' && state !== 'clasificacion') return;
      if (!guest) {
        // Se guarda en el móvil para poder apuntarla después de confirmar.
        const saved = JSON.parse(store.get(waiting) || 'null');
        if (!saved || saved.puntos < score) store.set(waiting, JSON.stringify({result, puntos: score}));
        notice.textContent = 'Para entrar en la clasificación, rellena antes tu confirmación. Te guardamos esta partida.';
        link.hidden = false;
        return;
      }
      offer(result, score, apodo, puntos);
    } catch { if (!closed) notice.textContent = 'No hemos podido conectar para guardar tu puntuación.'; }
  }
  function offer(result, score, apodo, saved) {
    const form = $('form'), notice = $('[data-card=fin] .ramo-aviso'), input = $('#ramo-apodo'), button = form.querySelector('button');
    if (saved >= score) { notice.textContent = 'Tu mejor partida sigue en la clasificación.'; return; }
    form.hidden = false;
    input.value = apodo || store.get(nickname) || '';
    button.disabled = false;
    form.onsubmit = async event => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) { notice.textContent = 'Escribe un apodo.'; return; }
      button.disabled = true;
      notice.textContent = 'Guardando…';
      try {
        const {puesto} = await api('guardar', {result, apodo: name});
        store.set(nickname, name);
        store.set(waiting, null);
        form.hidden = true;
        notice.textContent = 'Guardado. Tu puesto en la clasificación:';
        const n = document.createElement('b'); n.translate = false; n.textContent = ` ${puesto}`; notice.append(n);
      } catch (error) {
        button.disabled = false;
        notice.textContent = error.message === 'apodo' ? 'Ese apodo ya está cogido. Prueba con otro.' : 'No hemos podido guardar tu puntuación. Inténtalo de nuevo en un rato.';
      }
    };
  }
  // Una partida jugada antes de confirmar: al volver, se ofrece guardarla
  async function recover() {
    let saved; try { saved = JSON.parse(store.get(waiting)); } catch {}
    if (!saved?.result) return;
    try {
      const {guest, apodo, puntos} = await api('yo');
      if (!guest || closed || state !== 'inicio') return;
      if (puntos >= saved.puntos) { store.set(waiting, null); return; }
      show('fin');
      $('.ramo-total strong').textContent = saved.puntos;
      $('.ramo-record').textContent = 'La partida que jugaste antes de confirmar.';
      offer(saved.result, saved.puntos, apodo, puntos);
    } catch {}
  }
  async function ranking() {
    before = state === 'fin' ? 'fin' : 'inicio';
    show('clasificacion');
    const list = $('ol'), notice = $('[data-card=clasificacion] .ramo-aviso');
    list.replaceChildren();
    notice.textContent = 'Cargando…';
    $('[data-card=clasificacion] h2').focus({preventScroll: true});
    try {
      const {ranking: rows} = await api('clasificacion');
      notice.textContent = rows.length ? '' : 'Todavía no hay nadie. ¡Estrena tú la clasificación!';
      list.replaceChildren(...rows.map(({apodo, puntos, yo}) => {
        const row = document.createElement('li'), name = document.createElement('span'), total = document.createElement('strong');
        name.textContent = apodo; total.textContent = puntos; row.translate = false;
        if (yo) row.className = 'yo';
        row.append(name, total);
        return row;
      }));
    } catch { notice.textContent = 'No hemos podido cargar la clasificación.'; }
  }

  const actions = {play, rank: ranking, back: () => show(before), resume: () => { last = null; show('jugando'); canvas.focus({preventScroll: true}); }};
  root.addEventListener('click', event => { const control = event.target.closest('[data-do]'); if (control && game) actions[control.dataset.do](); });
  for (const input of host.querySelectorAll('[name=ramo-invitado]')) {
    input.checked = input.value === (store.get(pick) || 'salvia');
    input.onchange = () => { store.set(pick, input.value); game?.setGuest(input.value); };
  }
  if (!host.querySelector('[name=ramo-invitado]:checked')) host.querySelector('[name=ramo-invitado]').checked = true;

  /* ---------- Controles ---------- */
  // El invitado se mueve lo mismo que el dedo, así que da igual en qué parte de la pantalla se apoye. Con ratón, va donde está el cursor.
  let finger = null;
  canvas.addEventListener('pointerdown', event => {
    if (!game) return;
    canvas.setPointerCapture(event.pointerId);
    finger = {id: event.pointerId, from: event.clientX, x: game.goal};
    if (event.pointerType === 'mouse') game.move(game.fromScreen(event.clientX));
  });
  canvas.addEventListener('pointermove', event => {
    if (!game || state !== 'jugando') return;
    if (event.pointerType === 'mouse') { game.move(game.fromScreen(event.clientX)); return; }
    if (finger?.id !== event.pointerId) return;
    const x = finger.x + (game.fromScreen(event.clientX) - game.fromScreen(finger.from)) * 1.25;
    game.move(x);
    // Al llegar al borde se vuelve a contar desde ahí, para que responda en cuanto se cambia de sentido
    if (Math.abs(x) > game.reach) finger = {id: event.pointerId, from: event.clientX, x: game.goal};
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, event => { if (finger?.id === event.pointerId) finger = null; });
  const keyDown = event => {
    if (state !== 'jugando') return;
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) { keys.add(event.key); event.preventDefault(); }
    if (event.key === 'Escape') pause();
  };
  const keyUp = event => keys.delete(event.key);
  const pause = () => { if (state === 'jugando') { keys.clear(); finger = null; show('pausa'); $('[data-do=resume]').focus(); } };
  const hidden = () => { if (document.hidden) pause(); last = null; };
  const fit = () => { game?.resize(root.clientWidth, root.clientHeight); lift(); if (state === 'pausa') game?.render(); };

  /* ---------- Bucle ---------- */
  // Si el móvil va justo, se baja un escalón de calidad. Se recuerda para la próxima vez.
  let measured = 0, slow = 0;
  function loop(now) {
    if (closed) return;
    if (!host.isConnected) { close(); return; }
    frame = requestAnimationFrame(loop);
    if (document.hidden) return;
    const gap = last === null ? 16 : now - last;
    last = now;
    if (state === 'pausa') return;
    const step = Math.min(gap, 50) / 1000;
    if (keys.size) game.move(game.goal + ((keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0)) * step * 5.5);
    game.update(step);
    if (closed) return;
    game.render();
    if (gap < 250) { measured++; slow += gap; }
    if (measured === 50) {
      if (slow / measured > 23 && game.level < game.levels - 1) { game.setLevel(game.level + 1); store.set(detail, game.level); measured = -20; } else measured = 0;
      slow = 0;
    }
  }
  function close() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(frame);
    removeEventListener('keydown', keyDown); removeEventListener('keyup', keyUp); removeEventListener('resize', fit);
    document.removeEventListener('visibilitychange', hidden);
    game?.dispose();
  }

  import('/ramo-3d.js?v=1').then(async ({createGame}) => {
    if (!host.isConnected) return;
    const remembered = store.get(detail), touch = matchMedia('(pointer: coarse)').matches;
    game = await createGame(canvas, {logoURL: '/ab-512.png', onEvent, calm, level: remembered === null ? (touch ? 1 : 0) : Number(remembered) || 0});
    if (!host.isConnected) { game.dispose(); return; }
    game.setGuest(host.querySelector('[name=ramo-invitado]:checked').value);
    addEventListener('keydown', keyDown); addEventListener('keyup', keyUp); addEventListener('resize', fit);
    document.addEventListener('visibilitychange', hidden);
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); if (!closed) { close(); show('cargando'); $('.ramo-carga').textContent = 'El juego se ha parado. Vuelve a abrirlo desde Extras.'; } });
    fit();
    show('inicio');
    frame = requestAnimationFrame(loop);
    recover();
  }).catch(() => {
    close();
    show('cargando');
    $('.ramo-carga').textContent = 'Este dispositivo no puede abrir el juego. Prueba desde otro móvil o con el navegador actualizado.';
  });
}
