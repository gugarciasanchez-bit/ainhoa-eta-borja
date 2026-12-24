const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const android = /Android/i.test(ua);
const standalone = matchMedia('(display-mode: standalone)');
const isMobile = ios || android;
const isInstalled = standalone.matches || (ios && navigator.standalone === true);

if (isMobile && isInstalled) {
  function blockPinch(event) {
    if (event.cancelable && (!event.touches || event.touches.length > 1)) event.preventDefault();
  }
  for (const gesture of ['gesturestart', 'gesturechange', 'touchmove']) {
    document.addEventListener(gesture, blockPinch, {passive: false});
  }
  document.documentElement.style.touchAction = 'pan-x pan-y';
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
if (standalone.addEventListener) standalone.addEventListener('change', () => location.reload());

const previewMode = new URLSearchParams(location.search).has('vista-previa');

if (!isMobile || isInstalled || previewMode) {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/style.css?v=119';
  document.head.append(sheet);
  const shell = document.querySelector('#wedding').content.cloneNode(true);
  document.body.classList.remove('install');
  document.body.replaceChildren(shell);
  window.applyWeddingLanguage?.();
  const appScript = document.createElement('script');
  appScript.src = '/app.js?v=119';
  document.body.append(appScript);
} else {
  document.querySelector('#guide').textContent = 'Añade la invitación a tu pantalla de inicio y ábrela desde el icono AB.';
  document.querySelector(ios ? '#ios' : '#android').open = true;
  document.querySelector(ios ? '#android' : '#ios').hidden = true;
  if (android) {
    const button = document.querySelector('#install-app');
    const status = document.querySelector('#install-status');
    let promptEvent;
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      promptEvent = event;
      button.hidden = false;
    });
    button.addEventListener('click', async () => {
      const event = promptEvent;
      if (!event) return;
      promptEvent = null;
      button.hidden = true;
      try {
        await event.prompt();
        await event.userChoice;
      } catch {
        status.textContent = 'Puedes instalarla desde el menú de Chrome siguiendo los pasos de arriba.';
      }
    });
    window.addEventListener('appinstalled', () => {
      button.hidden = true;
      status.textContent = 'Ya está instalada. Abre la invitación desde el icono AB.';
    });
  }
}

if (isMobile) {
  const orientation = window.screen.orientation;
  if (isInstalled && orientation?.lock) {
    orientation.lock('portrait-primary').catch(() => {});
  }

  const landscape = matchMedia('(orientation: landscape)');
  const notice = document.createElement('dialog');
  notice.className = 'portrait-notice';
  notice.setAttribute('aria-labelledby', 'portrait-message');
  const message = document.createElement('p');
  message.id = 'portrait-message';
  notice.append(message);
  document.body.append(notice);
  notice.addEventListener('cancel', event => event.preventDefault());

  function updateOrientation() {
    // Device orientation stays stable when the on-screen keyboard opens.
    const sideways = orientation?.type
      ? orientation.type.startsWith('landscape')
      : typeof window.orientation === 'number'
        ? Math.abs(window.orientation) === 90
        : landscape.matches;
    if (sideways && !notice.open) {
      message.textContent = document.documentElement.lang === 'eu'
        ? 'Jarri mugikorra bertikalean jarraitzeko.'
        : 'Pon el móvil en vertical para continuar.';
      notice.showModal();
    } else if (!sideways && notice.open) {
      notice.close();
    }
  }

  orientation?.addEventListener('change', updateOrientation);
  window.addEventListener('orientationchange', updateOrientation);
  window.addEventListener('pageshow', updateOrientation);
  landscape.addEventListener('change', updateOrientation);
  updateOrientation();
}
