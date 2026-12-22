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
export function setupNotifyButton(button, status, topic, doneText = 'Te avisaremos en cuanto esté disponible.') {
  const connected = () => button.isConnected;
  const done = () => {
    button.textContent = 'Notificaciones activadas';
    button.disabled = true;
    status.textContent = doneText;
  };
  if (!supported()) {
    button.hidden = true;
    status.textContent = 'Este navegador no permite notificaciones. En el móvil, abre la invitación desde el icono AB de tu pantalla de inicio.';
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
