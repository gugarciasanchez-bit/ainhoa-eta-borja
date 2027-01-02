// Solo se carga dentro de la app de Android (herramientas/apk), que es la web sin navegador alrededor.
// Ahí no existen las descargas, «compartir» ni los archivos de calendario: se le piden a la app.
(() => {
  let puerto;
  const espera = [];
  const pedir = encargo => {
    const texto = JSON.stringify(encargo);
    if (puerto) puerto.postMessage(texto); else espera.push(texto);
  };
  window.addEventListener('message', event => {
    // Lo manda la app, no otra ventana: por eso no trae `source`.
    if (event.source || event.data !== 'ab-app' || !event.ports[0]) return;
    puerto = event.ports[0];
    for (const texto of espera.splice(0)) puerto.postMessage(texto);
  });

  const enviarFoto = async (accion, nombre, blob) => {
    const datos = await new Promise((listo, fallo) => {
      const lector = new FileReader();
      lector.onload = () => listo(lector.result.split(',')[1]);
      lector.onerror = () => fallo(lector.error);
      lector.readAsDataURL(blob);
    });
    pedir({accion, nombre, tipo: blob.type, datos});
  };

  const guardarEnCalendario = async url => {
    const texto = (await (await fetch(url)).text()).replace(/\r?\n[ \t]/g, '');
    const campo = nombre => (new RegExp(`^${nombre}[^:\\r\\n]*:(.*)$`, 'm').exec(texto)?.[1] || '').trim().replace(/\\([,;\\])/g, '$1');
    const dia = nombre => {
      const [, a, m, d] = /^(\d{4})(\d\d)(\d\d)/.exec(campo(nombre));
      return Date.UTC(a, m - 1, d);
    };
    pedir({accion: 'calendario', titulo: campo('SUMMARY'), lugar: campo('LOCATION'), desde: dia('DTSTART'), hasta: dia('DTEND')});
  };

  document.addEventListener('click', event => {
    const enlace = event.target.closest?.('a[download]');
    if (!enlace) return;
    event.preventDefault();
    const url = enlace.href;
    if (/\.ics$/.test(new URL(url).pathname)) { guardarEnCalendario(url).catch(() => {}); return; }
    fetch(url).then(respuesta => respuesta.blob())
      .then(blob => enviarFoto('guardar', enlace.download || url.split('/').pop(), blob))
      .catch(() => {});
  }, true);

  navigator.canShare = datos => datos?.files?.length === 1 && datos.files[0].type.startsWith('image/');
  navigator.share = async ({files}) => enviarFoto('compartir', files[0].name, files[0]);
})();
