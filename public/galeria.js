// Galería de fotos: invitados (con revisión previa) y fotógrafo.
const nameKey = 'ab-galeria-nombre';
const MAX_SIDE = 1600, MINI_SIDE = 800, MINI_SHORT = 400;

const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

function canvasBlob(canvas, quality) {
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('encode')), 'image/jpeg', quality));
}
async function scaled(image, side, qualities, limit, short = Infinity) {
  const scale = Math.min(1, side / Math.max(image.naturalWidth, image.naturalHeight), short / Math.min(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d', {alpha: false});
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  for (const quality of qualities) {
    const blob = await canvasBlob(canvas, quality);
    if (blob.size <= limit) return {blob, width: canvas.width, height: canvas.height};
  }
  throw new Error('size');
}

// Reduce la foto en el propio móvil antes de subirla (más rápido y ocupa menos).
export async function preparePhoto(file) {
  if (!file || file.size > 40_000_000) throw new Error('size');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const full = await scaled(image, MAX_SIDE, [.82, .72, .6], 680_000);
    // La rejilla recorta la miniatura en cuadrado: lo que cuenta para que se vea nítida es el lado corto.
    const mini = await scaled(image, MINI_SIDE, [.72, .6, .45, .3], 85_000, MINI_SHORT);
    return {foto: full.blob, mini: mini.blob, ancho: full.width, alto: full.height};
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function photoForm(prepared, nombre) {
  const form = new FormData();
  form.append('nombre', nombre);
  form.append('ancho', String(prepared.ancho));
  form.append('alto', String(prepared.alto));
  form.append('foto', prepared.foto, 'foto.jpg');
  form.append('mini', prepared.mini, 'mini.jpg');
  return form;
}

export function renderGallery(root, {heading, back, preview = false}) {
  let origin = 'invitado';
  let cursor = null;
  let photos = [];
  let loading = false;
  let savedName = '';
  try { savedName = localStorage.getItem(nameKey) || ''; } catch {}

  root.innerHTML = heading('NUESTROS MOMENTOS', 'Galería') + back +
    (preview ? '<p class="galeria-preview">Vista previa · Los invitados todavía ven «Próximamente».</p>' : '') +
    `<div class="galeria-tabs" hidden role="tablist">
      <button type="button" role="tab" data-origin="invitado" aria-selected="true">De los invitados</button>
      <button type="button" role="tab" data-origin="oficial" aria-selected="false">Del fotógrafo</button>
    </div>
    <section class="extras-panel galeria-upload">
      <h2>Comparte tus fotos</h2>
      <p>Sube las fotos que hagas durante la boda. Las revisaremos antes de publicarlas.</p>
      <label class="galeria-name">Tu nombre<input name="nombre" maxlength="60" autocomplete="name" value="${escapeHTML(savedName)}" placeholder="Para saber de quién es cada foto"></label>
      <label class="button galeria-pick">Subir fotos<input type="file" accept="image/*" multiple hidden></label>
      <p class="galeria-upload-status" role="status"></p>
    </section>
    <div class="galeria-grid" aria-live="polite"></div>
    <p class="galeria-empty" hidden></p>
    <button type="button" class="galeria-more" hidden>Ver más fotos</button>
    <dialog class="galeria-visor" aria-label="Foto ampliada">
      <button type="button" class="galeria-close" aria-label="Cerrar">✕</button>
      <button type="button" class="galeria-prev" aria-label="Foto anterior">‹</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="galeria-next" aria-label="Foto siguiente">›</button>
      <a class="galeria-download" download>Descargar</a>
    </dialog>`;

  const grid = root.querySelector('.galeria-grid');
  const empty = root.querySelector('.galeria-empty');
  const more = root.querySelector('.galeria-more');
  const tabs = root.querySelector('.galeria-tabs');
  const upload = root.querySelector('.galeria-upload');
  const nameInput = upload.querySelector('input[name=nombre]');
  const fileInput = upload.querySelector('input[type=file]');
  const uploadStatus = upload.querySelector('[role=status]');
  const viewer = root.querySelector('.galeria-visor');
  const viewerImage = viewer.querySelector('img');
  const viewerCaption = viewer.querySelector('figcaption');
  const download = viewer.querySelector('.galeria-download');
  let current = -1;

  function tile(photo, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'galeria-item';
    button.innerHTML = `<img src="/api/galeria/${photo.id}/mini" alt="" loading="lazy" width="${photo.ancho}" height="${photo.alto}">`;
    button.setAttribute('aria-label', photo.nombre);
    button.onclick = () => open(index);
    return button;
  }

  async function load(reset = false) {
    if (loading) return;
    loading = true;
    more.disabled = true;
    if (reset) { cursor = null; photos = []; grid.replaceChildren(); }
    try {
      const query = new URLSearchParams({origen: origin});
      if (cursor) query.set('antes', cursor);
      const response = await fetch('/api/galeria?' + query);
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!root.isConnected) return;
      tabs.hidden = !data.oficiales;
      const start = photos.length;
      photos.push(...data.fotos);
      grid.append(...data.fotos.map((photo, i) => tile(photo, start + i)));
      cursor = data.fotos.at(-1)?.id ?? cursor;
      more.hidden = !data.mas;
      empty.hidden = photos.length > 0;
      empty.textContent = origin === 'oficial' ? 'Las fotos del fotógrafo llegarán después de la boda.' : 'Todavía no hay fotos. ¡Sé el primero en compartir una!';
    } catch {
      if (root.isConnected) { empty.hidden = false; empty.textContent = 'No hemos podido cargar las fotos. Inténtalo de nuevo en un rato.'; }
    } finally {
      loading = false;
      more.disabled = false;
    }
  }

  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    viewerImage.src = `/api/galeria/${photo.id}/foto`;
    viewerImage.alt = photo.nombre;
    viewerCaption.textContent = photo.nombre;
    download.href = viewerImage.src;
    download.setAttribute('download', `ainhoa-borja-${photo.id}.jpg`);
    viewer.querySelector('.galeria-prev').hidden = viewer.querySelector('.galeria-next').hidden = photos.length < 2;
  }
  function open(index) { show(index); viewer.showModal(); }
  viewer.querySelector('.galeria-close').onclick = () => viewer.close();
  viewer.querySelector('.galeria-prev').onclick = () => show(current - 1);
  viewer.querySelector('.galeria-next').onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  let touchX = null;
  viewer.addEventListener('touchstart', event => { touchX = event.touches[0].clientX; }, {passive: true});
  viewer.addEventListener('touchend', event => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  tabs.addEventListener('click', event => {
    const button = event.target.closest('[data-origin]');
    if (!button || button.dataset.origin === origin) return;
    origin = button.dataset.origin;
    tabs.querySelectorAll('[data-origin]').forEach(tab => tab.setAttribute('aria-selected', String(tab === button)));
    upload.hidden = origin === 'oficial';
    load(true);
  });
  more.onclick = () => load();

  fileInput.onchange = async () => {
    const files = [...fileInput.files];
    fileInput.value = '';
    const nombre = nameInput.value.trim();
    if (!files.length) return;
    if (!nombre) { uploadStatus.textContent = 'Escribe tu nombre antes de subir las fotos.'; nameInput.focus(); return; }
    try { localStorage.setItem(nameKey, nombre); } catch {}
    const pick = upload.querySelector('.galeria-pick');
    pick.classList.add('is-busy');
    let ok = 0, failed = 0;
    for (const [i, file] of files.entries()) {
      uploadStatus.textContent = 'Subiendo fotos…';
      try {
        const prepared = await preparePhoto(file);
        const response = await fetch('/api/galeria', {method: 'POST', body: photoForm(prepared, nombre)});
        if (response.status === 429) { failed += files.length - i; break; }
        if (!response.ok) throw new Error();
        ok++;
      } catch { failed++; }
    }
    pick.classList.remove('is-busy');
    if (!root.isConnected) return;
    uploadStatus.textContent = !ok ? 'No hemos podido subir las fotos. Prueba con otras o inténtalo más tarde.'
      : failed ? '¡Gracias! Aparecerán cuando las revisemos, pero alguna no se ha podido subir.'
      : '¡Gracias! Tus fotos aparecerán cuando las revisemos.';
  };

  load(true);
}
