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

// Animación al guardar: la carta entra en el sobre, se cierra con llave y queda el sello AB.
// Los estilos parten de la escena terminada, así que con «reducir movimiento» se ve directamente el sobre cerrado.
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

// Con opening = true se ve al revés: la llave abre el sobre y sale la carta.
function playSeal(root, opening = false) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (opening && reduced) return Promise.resolve();
  return new Promise(resolve => {
    const dialog = document.createElement('dialog');
    dialog.className = 'capsula-cierre' + (opening ? ' is-abriendo' : '');
    dialog.setAttribute('aria-label', opening ? 'Abriendo tu mensaje' : 'Tu mensaje queda guardado con llave.');
    dialog.innerHTML = sealScene + '<p><strong>Tu mensaje queda guardado con llave.</strong><span>Hasta el 18 de junio, solo tú puedes abrirlo para editarlo.</span></p>';
    const timer = setTimeout(() => dialog.close(), opening ? 3400 : reduced ? 3500 : 7200);
    dialog.onclick = () => dialog.close();
    dialog.addEventListener('close', () => { clearTimeout(timer); dialog.remove(); resolve(); });
    root.append(dialog);
    dialog.showModal();
    if (opening) {
      for (const animation of dialog.getAnimations({subtree: true})) {
        if (animation.effect.target === dialog) continue;
        animation.currentTime = 4200;
        animation.playbackRate = -1.25;
      }
    }
  });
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

  function showForm() {
    root.querySelector('.capsula').classList.remove('is-guardada');
    content.innerHTML = `<form>
        <label for="capsula-mensaje">Tu mensaje</label>
        <textarea id="capsula-mensaje" rows="9" maxlength="${LIMIT}" required aria-describedby="capsula-plazo"></textarea>
        <div class="capsula-pie"><p><span>Firmado:</span> <strong translate="no"></strong></p><p class="capsula-cuenta"></p></div>
        <button type="submit">Guardar en la cápsula</button>
        <p id="capsula-plazo" class="capsula-plazo">Un mensaje por invitado. Puedes cambiarlo hasta las 00:01 del 18 de junio de 2027.</p>
      </form>`;
    const form = content.querySelector('form');
    const field = form.querySelector('textarea');
    const count = form.querySelector('.capsula-cuenta');
    const submit = form.querySelector('button');
    form.querySelector('strong').textContent = nombre;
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
    status.textContent = '';
    root.querySelector('.capsula').classList.add('is-guardada');
    content.innerHTML = `<h2 tabindex="-1">Tu mensaje está guardado</h2>
      <p>¡Gracias! Puedes cambiarlo hasta las 00:01 del 18 de junio de 2027.</p>
      <button type="button">Cambiar mi mensaje</button>`;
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
