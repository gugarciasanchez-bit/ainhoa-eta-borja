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
        <p id="capsula-plazo" class="capsula-plazo">Un mensaje por invitado. Puedes cambiarlo hasta el 20 de mayo de 2027.</p>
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
        if (root.isConnected) { showSaved(); content.querySelector('h2').focus({preventScroll: true}); }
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
      <p>¡Gracias! Puedes cambiarlo hasta el 20 de mayo de 2027.</p>
      <button type="button">Cambiar mi mensaje</button>`;
    content.querySelector('button').onclick = () => { showForm(); content.querySelector('textarea').focus(); };
  }

  function showClosed() {
    status.textContent = '';
    root.querySelector('.capsula').classList.add('is-guardada');
    content.innerHTML = `<h2>La cápsula ya está cerrada</h2>
      <p>${mensaje ? 'Tu mensaje está dentro. ¡Gracias por escribirnos!' : 'El plazo para dejar mensajes terminó el 20 de mayo de 2027.'}</p>`;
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
