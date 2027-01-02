// Texto de privacidad: se abre desde un enlace pequeño en Contacto y en Confirmar.
// Cuenta lo que guarda _worker.js: si se empieza a recoger algo nuevo, hay que añadirlo aquí.
const email = 'gu.garciasanchez@gmail.com';
const datos = [
  ['Tu confirmación', 'Nombre, teléfono, de dónde vienes, si necesitas autobús o que te busquemos alojamiento, alergias o dieta y lo que nos quieras contar. Lo usamos solo para organizar la boda.'],
  ['Cápsula del tiempo', 'Tu mensaje y tu nombre, para leerlo la noche antes de la boda.'],
  ['Galería', 'Las fotos que subas, el nombre que pongas y la hora en que se hicieron, para ordenarlas. Se publican al subirlas y las puede ver quien entre en la web; si quieres que quitemos alguna, escríbenos. No guardamos dónde se hicieron. También guardamos un código creado a partir de tu conexión, para evitar abusos.'],
  // El ramo está oculto a los invitados (modo.js): su línea sale sola cuando se publique.
  ...(window.modo.visible('/ramo') ? [['El ramo', 'Tu nombre, tu apodo y tu mejor puntuación. En la clasificación solo se ve el apodo.']] : []),
  ['Notificaciones', 'Si las activas, la dirección que tu navegador nos da para enviártelas. Puedes quitarlas en los ajustes del móvil.'],
];

export function openPrivacy() {
  const dialog = document.createElement('dialog');
  dialog.className = 'contact-dialog privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-title');
  dialog.innerHTML = `
    <form method="dialog"><button class="contact-close" aria-label="Cerrar" autofocus>×</button></form>
    <h2 id="privacy-title">Privacidad</h2>
    <p>Esta web es de Ainhoa y Borja. Esto es lo que guardamos de ti:</p>
    <dl>${datos.map(([name, text]) => `<dt>${name}</dt><dd>${text}</dd>`).join('')}</dl>
    <p>Las fotos del Fotomatón y de Filtros no salen de tu móvil.</p>
    <p>Los datos se guardan en Cloudflare, donde está alojada la web, y las confirmaciones también en una hoja de cálculo de Google. No los usamos para publicidad.</p>
    <p>Los borraremos antes del 19 de junio de 2028, salvo las fotos y los mensajes de la cápsula, que nos quedamos de recuerdo.</p>
    <p>Usamos una cookie para recordar tu confirmación en este dispositivo. El mapa de Lugar es de Google y puede usar las suyas.</p>
    <p><span>Si quieres ver, corregir o borrar tus datos, escríbenos:</span> <a href="mailto:${email}">${email}</a></p>`;
  dialog.addEventListener('close', () => dialog.remove());
  addEventListener('popstate', () => dialog.close(), {once: true});
  document.body.append(dialog);
  dialog.showModal();
}
