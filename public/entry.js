const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const android = /Android/i.test(ua);
const standalone = matchMedia('(display-mode: standalone)');
const isMobile = ios || android;
// La app de Android (herramientas/apk) se presenta con este nombre.
const androidApp = /AinhoaBorjaApp\//.test(ua);
const isInstalled = standalone.matches || (ios && navigator.standalone === true) || androidApp;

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

// Vídeo que enseña a instalar la invitación. Se generan con herramientas/videos-instalar.
const installVideos = {
  'iphone-27': [
    [3.4, 'En Safari, toca el menú que está a la izquierda de la dirección.'],
    [8, 'Toca «Compartir».'],
    [11.6, 'Baja y toca «Añadir a pantalla de inicio». Si no sale, toca antes «Ver más».'],
    [16.8, 'Deja activado «Abrir como app web» y toca «Añadir».'],
    [22, 'Abre la invitación desde el icono A&B.']
  ],
  'iphone-26': [
    [3.4, 'En Safari, toca los tres puntos, abajo a la derecha.'],
    [8, 'Toca «Compartir».'],
    [11.6, 'Baja y toca «Añadir a pantalla de inicio». Si no sale, toca antes «Ver más».'],
    [16.8, 'Deja activado «Abrir como app web» y toca «Añadir».'],
    [22, 'Abre la invitación desde el icono A&B.']
  ],
  'iphone-18': [
    [3.4, 'En Safari, toca «Compartir», el cuadrado con la flecha.'],
    [7.7, 'Baja y toca «Añadir a pantalla de inicio». Si no sale, toca antes «Ver más».'],
    [12.9, 'Toca «Añadir», arriba a la derecha.'],
    [16.7, 'Abre la invitación desde el icono A&B.']
  ],
  android: [
    [3.4, 'En Chrome, toca los tres puntos, arriba a la derecha.'],
    [7.6, 'Toca «Instalar y crear acceso directo». En algunos móviles pone «Añadir a pantalla de inicio».'],
    [12.2, 'Toca «Instalar» y confírmalo.'],
    [17.9, 'Abre la invitación desde el icono A&B.']
  ]
};

function showInstallVideo() {
  // Desde iOS 26 el número de sistema del navegador ya no cambia; el de Safari (Version/…) sí.
  const safari = Number(/Version\/(\d+)/.exec(ua)?.[1]);
  const version = android ? 'android' : !safari || safari >= 27 ? 'iphone-27' : safari === 26 ? 'iphone-26' : 'iphone-18';
  const rightBrowser = android
    ? /Chrome\//.test(ua) && !/SamsungBrowser|EdgA|OPR\/|; wv\)/.test(ua)
    : safari > 0;
  document.querySelector('#installation').classList.add('with-video');
  document.querySelector('#guide').textContent = rightBrowser
    ? 'Sigue el vídeo para tener la invitación en tu pantalla de inicio.'
    : android ? 'Abre esta página en Chrome y sigue el vídeo.' : 'Abre esta página en Safari y sigue el vídeo.';

  const steps = installVideos[version];
  const video = document.createElement('video');
  Object.assign(video, {muted: true, loop: true, playsInline: true, controls: true, preload: 'metadata', width: 1080, height: 1920});
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-label', 'Vídeo: cómo instalar la invitación, paso a paso');
  const chapters = document.createElement('div');
  chapters.className = 'install-steps';
  const label = document.createElement('span');
  label.textContent = 'Paso';
  const buttons = steps.map(([start, text], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = index + 1;
    button.setAttribute('aria-label', text);
    button.addEventListener('click', () => {
      video.currentTime = start + .1;
      video.play().catch(() => {});
    });
    return button;
  });
  chapters.append(label, ...buttons);
  document.querySelector('#install-video').append(video, chapters);

  video.addEventListener('timeupdate', () => {
    const current = steps.filter(([start]) => video.currentTime >= start).length - 1;
    buttons.forEach((button, index) => button.toggleAttribute('data-current', index === current));
  });

  const name = `/videos/instalar/${version}-es`;
  video.poster = `${name}.jpg?v=2`;
  video.src = `${name}.mp4?v=2`;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
}

const previewMode = new URLSearchParams(location.search).has('vista-previa');

if (!isMobile || isInstalled || previewMode || window.modo.activo) {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/style.css?v=168';
  document.head.append(sheet);
  const shell = document.querySelector('#wedding').content.cloneNode(true);
  document.body.classList.remove('install');
  document.body.replaceChildren(shell);
  if (androidApp) {
    const bridge = document.createElement('script');
    bridge.src = '/app-android.js?v=1';
    document.body.append(bridge);
  }
  const appScript = document.createElement('script');
  appScript.src = '/app.js?v=170';
  document.body.append(appScript);
} else {
  showInstallVideo();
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
        status.textContent = 'Puedes instalarla desde el menú de Chrome siguiendo los pasos del vídeo.';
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
  // Toda la app va en vertical, menos la carrera, que se juega en apaisado.
  const inRace = () => location.pathname.replace(/\/$/, '') === '/carrera';
  function lockOrientation() {
    if (isInstalled && orientation?.lock) {
      orientation.lock(inRace() ? 'landscape' : 'portrait-primary').catch(() => {});
    }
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
    const blocked = sideways && !inRace();
    if (blocked && !notice.open) {
      message.textContent = 'Pon el móvil en vertical para continuar.';
      notice.showModal();
    } else if (!blocked && notice.open) {
      notice.close();
    }
  }

  orientation?.addEventListener('change', updateOrientation);
  window.addEventListener('orientationchange', updateOrientation);
  window.addEventListener('pageshow', updateOrientation);
  landscape.addEventListener('change', updateOrientation);
  // app.js avisa al cambiar de página sin recargar.
  window.addEventListener('ab-pagina', () => {
    lockOrientation();
    updateOrientation();
  });
  lockOrientation();
  updateOrientation();
}
