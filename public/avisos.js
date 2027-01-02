// Avisos (notificaciones push) compartidos por Extras y Lugar.
// Secciones que todavía están «Próximamente». Al publicar una, quítala de aquí
// y envía el aviso desde /admin › Avisos.
export const proximamente = ['quiz', 'galeria', 'autobus'];

const avisosKey = 'ab-avisos';
const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const keyBytes = value => {
  const text = atob(value.replaceAll('-', '+').replaceAll('_', '/') + '==='.slice((value.length + 3) % 4));
  return Uint8Array.from(text, ch => ch.charCodeAt(0));
};
async function postJSON(url, body) {
  const response = await fetch(url, body === undefined ? undefined : {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}
const subscribeTopics = (subscription, topics) => postJSON('/api/notificaciones', {subscription: subscription.toJSON(), topics});
const withPending = topic => [topic, ...proximamente].filter((t, i, all) => all.indexOf(t) === i);

// Conecta un botón de «Activar notificaciones» y su texto de estado.
// Una sola activación sirve para todas las secciones pendientes y se recuerda.
export function setupNotifyButton(button, status, topic, doneText = 'Te avisaremos en cuanto esté disponible.', onDone) {
  const connected = () => button.isConnected;
  const done = () => {
    button.textContent = 'Notificaciones activadas';
    button.disabled = true;
    status.textContent = doneText;
    onDone?.();
  };
  if (!supported()) {
    button.hidden = true;
    status.textContent = /AinhoaBorjaApp\//.test(navigator.userAgent)
      ? 'Esta versión de la app no recibe notificaciones. Las novedades estarán siempre aquí.'
      : 'Este navegador no permite notificaciones. En el móvil, abre la invitación desde el icono AB de tu pantalla de inicio.';
    return;
  }
  if (Notification.permission === 'denied') {
    button.hidden = true;
    status.textContent = 'Has bloqueado las notificaciones. Puedes activarlas en los ajustes de tu móvil o navegador.';
    return;
  }
  if (Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(registration => registration.pushManager.getSubscription()).then(async subscription => {
      if (!subscription || !connected()) return;
      done();
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem(avisosKey) || '[]'); } catch {}
      const missing = withPending(topic).filter(t => !saved.includes(t));
      if (!missing.length) return;
      await subscribeTopics(subscription, missing);
      try { localStorage.setItem(avisosKey, JSON.stringify([...saved, ...missing])); } catch {}
    }).catch(() => {});
  }
  button.onclick = async () => {
    button.disabled = true;
    status.textContent = 'Activando…';
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        status.textContent = permission === 'denied'
          ? 'Has bloqueado las notificaciones. Puedes activarlas en los ajustes de tu móvil o navegador.'
          : 'No se han activado las notificaciones.';
        button.disabled = false;
        return;
      }
      const {publicKey} = await postJSON('/api/notificaciones/clave');
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) {
        subscription = await registration.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: keyBytes(publicKey)});
      }
      const topics = withPending(topic);
      await subscribeTopics(subscription, topics);
      try { localStorage.setItem(avisosKey, JSON.stringify(topics)); } catch {}
      if (connected()) done();
    } catch {
      if (!connected()) return;
      status.textContent = 'No hemos podido activar las notificaciones. Inténtalo de nuevo en un rato.';
      button.disabled = false;
    }
  };
}

// Primera visita a la app instalada: invita a activar las notificaciones, una sola vez por dispositivo.
// Tiene que activarse con una pulsación: los móviles no dejan pedir el permiso sin ella.
const invitationKey = 'ab-invitacion-avisos';
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

export function inviteToNotify() {
  if (!isInstalled() || !supported() || Notification.permission !== 'default') return;
  // Si ya hay otra ventana abierta, se deja para la próxima vez.
  if (document.querySelector('dialog[open]')) return;
  try {
    if (localStorage.getItem(invitationKey)) return;
    localStorage.setItem(invitationKey, '1');
  } catch { return; }

  const dialog = document.createElement('dialog');
  dialog.className = 'notify-invitation';
  dialog.setAttribute('aria-labelledby', 'notify-invitation-title');
  dialog.innerHTML = `
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a3 3 0 0 1 3 3v1.4A12 12 0 0 1 36 22v8l4 5H8l4-5v-8a12 12 0 0 1 9-11.6V9a3 3 0 0 1 3-3Z"/><path d="M19.5 39a4.5 4.5 0 0 0 9 0"/></svg>
    <h2 id="notify-invitation-title">¿Quieres estar al tanto de todo?</h2>
    <p>Activa las notificaciones y te avisaremos de todo lo que vayamos actualizando de la boda.</p>
    <button type="button" data-notify autofocus>Activar notificaciones</button>
    <p class="notify-invitation-status" role="status"></p>
    <form method="dialog"><button>Ahora no</button></form>`;
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  const close = dialog.querySelector('form button');
  setupNotifyButton(dialog.querySelector('[data-notify]'), dialog.querySelector('[role=status]'), 'general', 'Te avisaremos de cada novedad de la boda.', () => {
    close.textContent = 'Continuar';
    close.focus();
  });
  dialog.showModal();
}
