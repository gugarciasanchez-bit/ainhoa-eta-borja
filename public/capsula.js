// Cápsula del tiempo: un mensaje privado por invitado, para que Ainhoa y Borja lo lean la noche antes de la boda.
// Las fechas de cierre y apertura las controla el servidor (capsulaCierre y capsulaApertura en _worker.js).
const LIMIT = 1500;
const draftKey = 'ab-capsula-borrador';

// Borrador en el propio móvil, por si se cierra la app a medio escribir. Lleva el nombre para no mezclar invitados.
function readDraft(nombre) {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey));
    return draft?.nombre === nombre ? draft.texto : null;
  } catch { return null; }
}
function saveDraft(nombre, texto) {
  try { localStorage.setItem(draftKey, JSON.stringify({nombre, texto})); } catch {}
}
function clearDraft() {
  try { localStorage.removeItem(draftKey); } catch {}
}

const envelope = `<div class="capsula-sobre" aria-hidden="true">
  <svg viewBox="0 0 240 150"><rect x="3" y="3" width="234" height="144" rx="8"/><path d="m5 145 88-70m142 70-88-70"/><path class="capsula-solapa" d="M5 6h230l-104 84q-11 8-22 0z"/></svg>
  <img src="/ab-192.png" alt="" width="54" height="54">
</div>`;

// Animación al guardar, en 3D (herramientas/capsula-3d). Si el móvil no puede con ella o no ha llegado
// a descargarse, se usa este dibujo plano. Sus estilos parten de la escena terminada, así que con
// «reducir movimiento» se ve directamente el sobre cerrado.
const sealScene = `<svg viewBox="0 0 240 290" aria-hidden="true">
  <defs><clipPath id="cierre-recorte"><circle cx="120" cy="178" r="25"/></clipPath></defs>
  <rect class="cierre-papel" x="20" y="110" width="200" height="130" rx="7"/>
  <path class="cierre-solapa cierre-abierta" d="M22 110h196l-88-74q-10-7-20 0z"/>
  <g class="cierre-carta"><rect x="40" y="50" width="160" height="118" rx="3"/><path d="M56 70h128M56 84h128M56 98h128M56 112h80"/></g>
  <path class="cierre-papel" d="M20 110l100 80 100-80v123q0 7-7 7H27q-7 0-7-7z"/>
  <path class="cierre-solapa cierre-cerrada" d="M22 110h196l-88 74q-10 7-20 0z"/>
  <g class="cierre-cerradura"><circle cx="120" cy="178" r="25"/><circle class="cierre-ojo" cx="120" cy="174" r="5.5"/><path class="cierre-ojo" d="M117.5 176h5l3 13h-11z"/></g>
  <g class="cierre-llave"><path d="M120 178v64M120 184h10v6h-6v5h8v6h-12"/><circle cx="120" cy="256" r="14"/><circle cx="120" cy="256" r="5"/></g>
  <circle class="cierre-onda" cx="120" cy="178" r="25"/>
  <g class="cierre-sello"><image href="/ab-192.png" x="95" y="153" width="50" height="50" clip-path="url(#cierre-recorte)"/><circle cx="120" cy="178" r="25"/></g>
</svg>`;

const load3D = () => import('/capsula-3d.js?v=1');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Con opening = true se ve al revés: la llave abre el sobre y sale la carta.
async function playSeal(root, opening = false) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (opening && reduced) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'capsula-cierre' + (opening ? ' is-abriendo' : '');
  dialog.setAttribute('aria-label', opening ? 'Abriendo tu mensaje' : 'Tu mensaje queda guardado con llave.');
  const closed = new Promise(resolve => dialog.addEventListener('close', resolve, {once: true}));
  const closeAfter = ms => setTimeout(() => dialog.close(), ms);
  dialog.onclick = () => dialog.close();
  root.append(dialog);
  dialog.showModal();
  const caption = '<p><strong>Tu mensaje queda guardado con llave.</strong><span>Hasta el 18 de junio, solo tú puedes abrirlo para editarlo.</span></p>';

  let scene = null;
  if (!reduced) {
    const canvas = document.createElement('canvas');
    const starting = load3D().then(async module => {
      const seal = await module.createSeal(canvas, '/ab-512.png');
      return {...seal, duration: module.duration};
    });
    scene = await Promise.race([starting, closed, wait(2500)]).catch(() => null) ?? null;
    if (!scene?.render) { scene = null; starting.then(late => late.dispose()).catch(() => {}); }
    if (!dialog.open) { scene?.dispose(); dialog.remove(); return; }
    if (scene) {
      dialog.classList.add('is-3d');
      dialog.innerHTML = caption;
      dialog.prepend(canvas);
    }
  }

  let frame = 0;
  let stop = () => {};
  if (scene) {
    const fit = () => dialog.style.setProperty('--sobre-fin', `${scene.resize(dialog.clientWidth, dialog.clientHeight)}px`);
    fit();
    addEventListener('resize', fit);
    const speed = opening ? 1.25 : 1;
    let last = null;
    let elapsed = 0;
    scene.render(opening ? scene.duration : 0);
    const draw = now => {
      // Un tirón del móvil no se salta trozos de la animación
      if (last !== null) elapsed += Math.min(now - last, 60) / 1000 * speed;
      last = now;
      const t = Math.min(elapsed, scene.duration);
      scene.render(opening ? scene.duration - t : t);
      if (t < scene.duration) { frame = requestAnimationFrame(draw); return; }
      if (opening) { dialog.close(); return; }
      dialog.classList.add('is-fin');
      timer = closeAfter(3600);
    };
    frame = requestAnimationFrame(draw);
    stop = () => { cancelAnimationFrame(frame); removeEventListener('resize', fit); scene.dispose(); };
  } else {
    dialog.innerHTML = sealScene + caption;
    if (opening) {
      for (const animation of dialog.getAnimations({subtree: true})) {
        if (animation.effect.target === dialog) continue;
        animation.currentTime = 4200;
        animation.playbackRate = -1.25;
      }
    }
  }
  let timer = scene ? 0 : closeAfter(opening ? 3400 : reduced ? 3500 : 7200);
  await closed;
  clearTimeout(timer);
  stop();
  dialog.remove();
}

export function renderCapsule(root, {heading, back}) {
  root.innerHTML = heading('PARA LA NOCHE ANTES', 'Cápsula del tiempo') + back +
    `<section class="extras-panel capsula">
      ${envelope}
      <p>Este es un espacio para dejarnos un mensaje: un recuerdo, un consejo, un deseo o lo que te apetezca contarnos.</p>
      <p>Lo guardaremos cerrado y lo leeremos nosotros dos la noche antes de la boda. Nadie más lo verá.</p>
      <div class="capsula-contenido">Cargando…</div>
      <p class="capsula-estado" role="status"></p>
    </section>`;
  const content = root.querySelector('.capsula-contenido');
  const status = root.querySelector('[role=status]');
  let nombre = '', mensaje = '';
  const preload3D = () => { load3D().catch(() => {}); };

  // Pide confirmación antes de borrar, porque no se puede deshacer.
  function askDelete() {
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.className = 'capsula-confirmar';
      dialog.setAttribute('aria-labelledby', 'capsula-confirmar-titulo');
      dialog.innerHTML = `<form method="dialog">
          <h2 id="capsula-confirmar-titulo">¿Borrar tu mensaje?</h2>
          <p>Se borrará del todo y no podremos leerlo. Mientras la cápsula siga abierta, podrás escribir otro.</p>
          <div><button value="no" autofocus>No, dejarlo</button><button value="si" class="capsula-si">Sí, borrar</button></div>
        </form>`;
      dialog.addEventListener('close', () => { dialog.remove(); resolve(dialog.returnValue === 'si'); }, {once: true});
      root.append(dialog);
      dialog.showModal();
    });
  }
  function bindDelete() {
    const control = content.querySelector('.capsula-borrar');
    if (!control) return;
    control.onclick = async () => {
      if (!await askDelete() || !root.isConnected) return;
      const controls = [...content.querySelectorAll('button, textarea')];
      controls.forEach(node => { node.disabled = true; });
      status.textContent = 'Borrando…';
      try {
        const response = await fetch('/api/capsula', {method: 'DELETE'});
        if (response.status === 410) { if (root.isConnected) showClosed(); return; }
        if (!response.ok) throw new Error();
        mensaje = '';
        clearDraft();
        if (!root.isConnected) return;
        showForm();
        status.textContent = 'Tu mensaje se ha borrado.';
        status.scrollIntoView({block: 'center'});
      } catch {
        status.textContent = 'No hemos podido borrar tu mensaje. Inténtalo de nuevo en un rato.';
        controls.forEach(node => { node.disabled = false; });
      }
    };
  }

  function showForm() {
    root.querySelector('.capsula').classList.remove('is-guardada');
    content.innerHTML = `<form>
        <label for="capsula-mensaje">Tu mensaje</label>
        <textarea id="capsula-mensaje" rows="9" maxlength="${LIMIT}" required aria-describedby="capsula-plazo"></textarea>
        <div class="capsula-pie"><p><span>Firmado:</span> <strong translate="no"></strong></p><p class="capsula-cuenta"></p></div>
        <button type="submit">Guardar en la cápsula</button>
        <p id="capsula-plazo" class="capsula-plazo">Un mensaje por invitado. Puedes cambiarlo o borrarlo hasta las 00:01 del 18 de junio de 2027.</p>
        ${mensaje ? '<button type="button" class="capsula-borrar">Borrar mi mensaje</button>' : ''}
      </form>`;
    const form = content.querySelector('form');
    const field = form.querySelector('textarea');
    const count = form.querySelector('.capsula-cuenta');
    const submit = form.querySelector('button');
    form.querySelector('strong').textContent = nombre;
    bindDelete();
    preload3D();
    field.value = (readDraft(nombre) ?? mensaje).slice(0, LIMIT);
    const paintCount = () => { count.textContent = `${field.value.length} / ${LIMIT}`; };
    paintCount();
    field.oninput = () => { paintCount(); saveDraft(nombre, field.value); };
    form.onsubmit = async event => {
      event.preventDefault();
      const texto = field.value.trim();
      if (!texto) { status.textContent = 'Escribe tu mensaje antes de guardarlo.'; field.focus(); return; }
      submit.disabled = field.readOnly = true;
      status.textContent = 'Guardando…';
      try {
        const response = await fetch('/api/capsula', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({mensaje: texto})});
        if (response.status === 410) { if (root.isConnected) showClosed(); return; }
        if (!response.ok) throw new Error();
        mensaje = texto;
        clearDraft();
        if (!root.isConnected) return;
        status.textContent = '';
        await playSeal(root);
        if (!root.isConnected) return;
        showSaved();
        root.querySelector('.capsula').scrollIntoView({block: 'start'});
        content.querySelector('h2').focus({preventScroll: true});
      } catch {
        status.textContent = 'No hemos podido guardar tu mensaje. Inténtalo de nuevo en un rato.';
        submit.disabled = field.readOnly = false;
      }
    };
  }

  function showSaved() {
    preload3D();
    status.textContent = '';
    root.querySelector('.capsula').classList.add('is-guardada');
    content.innerHTML = `<h2 tabindex="-1">Tu mensaje está guardado</h2>
      <p>¡Gracias! Puedes cambiarlo o borrarlo hasta las 00:01 del 18 de junio de 2027.</p>
      <button type="button">Cambiar mi mensaje</button>
      <button type="button" class="capsula-borrar">Borrar mi mensaje</button>`;
    bindDelete();
    content.querySelector('button').onclick = async () => {
      await playSeal(root, true);
      if (!root.isConnected) return;
      showForm();
      content.querySelector('textarea').focus();
    };
  }

  function showClosed() {
    status.textContent = '';
    root.querySelector('.capsula').classList.add('is-guardada');
    content.innerHTML = `<h2>La cápsula ya está cerrada</h2>
      <p>${mensaje ? 'Tu mensaje está dentro. ¡Gracias por escribirnos!' : 'El plazo para dejar mensajes terminó el 18 de junio de 2027 a las 00:01.'}</p>`;
  }

  function showUnknown() {
    content.innerHTML = `<h2>Antes, confirma tu asistencia</h2>
      <p>Así sabremos quién nos escribe. Puedes dejarnos tu mensaje aunque no puedas venir.</p>
      <a class="button" href="/confirmar">Ir a Confirmar</a>`;
  }

  fetch('/api/capsula').then(response => {
    if (!response.ok) throw new Error();
    return response.json();
  }).then(data => {
    if (!root.isConnected) return;
    nombre = data.nombre || '';
    mensaje = data.mensaje || '';
    if (!data.abierta) showClosed();
    else if (!data.invitado) showUnknown();
    else if (mensaje && readDraft(nombre) === null) showSaved();
    else showForm();
  }).catch(() => {
    if (root.isConnected) content.textContent = 'No hemos podido abrir la cápsula. Inténtalo de nuevo en un rato.';
  });
}
