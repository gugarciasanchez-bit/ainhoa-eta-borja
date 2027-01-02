// Galería de fotos: se publican al subirlas y se ordenan solas.
// «La boda» y «Del fotógrafo» van por horas; «Fotos del pasado», por persona. Qué va a cada sitio lo decide _worker.js.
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

// Hora a la que se hizo la foto, según la cámara (EXIF). Vale para JPEG y HEIC: los dos la guardan igual.
// Hay que leerla del archivo original, porque al reducir la foto se pierde.
async function takenAt(file) {
  const bytes = new Uint8Array(await file.slice(0, 1_000_000).arrayBuffer());
  const view = new DataView(bytes.buffer);
  for (let i = 0; i + 14 < bytes.length; i++) {
    if (view.getUint32(i) !== 0x45786966 || view.getUint16(i + 4) !== 0) continue; // «Exif\0\0»
    const start = i + 6, order = view.getUint16(start);
    if (order !== 0x4949 && order !== 0x4d4d) continue;
    const little = order === 0x4949;
    const entries = offset => {
      const found = new Map();
      const count = view.getUint16(start + offset, little);
      for (let n = 0; n < count; n++) {
        const at = start + offset + 2 + n * 12;
        found.set(view.getUint16(at, little), at);
      }
      return found;
    };
    const ascii = at => {
      if (!at) return '';
      const length = view.getUint32(at + 4, little);
      const from = length > 4 ? start + view.getUint32(at + 8, little) : at + 8;
      return String.fromCharCode(...bytes.subarray(from, from + Math.min(length, 32)));
    };
    try {
      const pointer = entries(view.getUint32(start + 4, little)).get(0x8769);
      if (!pointer) return null;
      const exif = entries(view.getUint32(pointer + 8, little));
      const date = ascii(exif.get(0x9003)).match(/^(\d{4}):(\d\d):(\d\d) (\d\d:\d\d:\d\d)/);
      if (!date) return null;
      // Sin zona horaria, la de España en junio.
      const zone = ascii(exif.get(0x9011)).match(/^[+-]\d\d:\d\d/)?.[0] ?? '+02:00';
      return Date.parse(`${date[1]}-${date[2]}-${date[3]}T${date[4]}${zone}`) || null;
    } catch { return null; }
  }
  return null;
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
    const hecha = await takenAt(file).catch(() => null);
    return {foto: full.blob, mini: mini.blob, ancho: full.width, alto: full.height, hecha, archivo: file.lastModified};
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function photoForm(prepared, nombre) {
  const form = new FormData();
  form.append('nombre', nombre);
  form.append('ancho', String(prepared.ancho));
  form.append('alto', String(prepared.alto));
  if (prepared.hecha) form.append('hecha', String(prepared.hecha));
  if (prepared.archivo) form.append('archivo', String(prepared.archivo));
  form.append('foto', prepared.foto, 'foto.jpg');
  form.append('mini', prepared.mini, 'mini.jpg');
  return form;
}

const madrid = options => new Intl.DateTimeFormat('es-ES', {timeZone: 'Europe/Madrid', ...options});
const clock = madrid({hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
const hourOf = time => Number(madrid({hour: '2-digit', hourCycle: 'h23'}).format(time));
const pad = hour => String(hour).padStart(2, '0') + ':00';
const plural = count => count === 1 ? '1 foto' : `${count} fotos`;
const fold = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');

// Por horas. Las que no traen hora, o no son de ese día, van al final.
function byHour(photos, {inicio, fin}) {
  const groups = new Map();
  const others = [];
  for (const photo of [...photos].sort((a, b) => a.hecha - b.hecha || a.id - b.id)) {
    if (!photo.hecha || photo.hecha < inicio || photo.hecha >= fin) { others.push(photo); continue; }
    const slot = Math.floor(photo.hecha / 3_600_000);
    if (!groups.has(slot)) {
      const hour = hourOf(photo.hecha);
      groups.set(slot, {id: String(slot), title: `De ${pad(hour)} a ${pad((hour + 1) % 24)}`, chip: pad(hour), photos: []});
    }
    groups.get(slot).photos.push({...photo, hora: clock.format(photo.hecha)});
  }
  if (others.length) groups.set('otras', {id: 'otras', title: groups.size ? 'Sin hora' : 'Todas las fotos', chip: 'Sin hora', photos: others.sort((a, b) => a.id - b.id)});
  return [...groups.values()];
}
// Un paquete por persona; primero, quien ha subido la última.
function byPerson(photos) {
  const groups = new Map();
  for (const photo of photos) {
    const id = fold(photo.nombre);
    if (!groups.has(id)) groups.set(id, {id, title: photo.nombre, photos: []});
    groups.get(id).photos.push(photo);
  }
  for (const group of groups.values()) group.photos.sort((a, b) => a.id - b.id);
  return [...groups.values()];
}
// Las que se ven sin desplegar: una de cada persona por turnos, para que quien sube muchas no tape a los demás.
function sample(photos, count) {
  const turns = byPerson(photos).map(group => [...group.photos]);
  const chosen = new Set();
  while (chosen.size < count) for (const turn of turns) if (turn.length && chosen.size < count) chosen.add(turn.shift().id);
  return photos.filter(photo => chosen.has(photo.id));
}

export function renderGallery(root, {heading, back, preview = false}) {
  let tab = null;
  let photos = [];
  let boda = null;
  let shown = [];
  let latest = 0;
  const expanded = new Set();
  let savedName = '';
  try { savedName = localStorage.getItem(nameKey) || ''; } catch {}

  root.innerHTML = heading('NUESTROS MOMENTOS', 'Galería') + back +
    (preview ? '<p class="galeria-preview">Vista previa · Los invitados todavía ven «Próximamente».</p>' : '') +
    `<div class="galeria-tabs" hidden role="tablist">
      <button type="button" role="tab" data-tab="boda">La boda</button>
      <button type="button" role="tab" data-tab="pasado">Fotos del pasado</button>
      <button type="button" role="tab" data-tab="oficial">Del fotógrafo</button>
    </div>
    <section class="extras-panel galeria-upload" hidden>
      <h2></h2>
      <p class="galeria-upload-text"></p>
      <label class="galeria-name">Tu nombre<input name="nombre" maxlength="60" autocomplete="name" value="${escapeHTML(savedName)}" placeholder="Para saber de quién es cada foto"></label>
      <label class="button galeria-pick">Subir fotos<input type="file" accept="image/*" multiple hidden></label>
      <p class="galeria-upload-status" role="status"></p>
    </section>
    <nav class="galeria-hours" aria-label="Ir a una hora" hidden></nav>
    <div class="galeria-groups"></div>
    <p class="galeria-empty" role="status">Cargando…</p>
    <dialog class="galeria-visor" aria-label="Foto ampliada">
      <button type="button" class="galeria-close" aria-label="Cerrar">✕</button>
      <button type="button" class="galeria-prev" aria-label="Foto anterior">‹</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="galeria-next" aria-label="Foto siguiente">›</button>
      <a class="galeria-download" download>Descargar</a>
    </dialog>`;

  const groupsBox = root.querySelector('.galeria-groups');
  const hours = root.querySelector('.galeria-hours');
  const empty = root.querySelector('.galeria-empty');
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

  const caption = photo => photo.hora ? `${photo.nombre} · ${photo.hora}` : photo.nombre;

  function tile(photo) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'galeria-item';
    button.innerHTML = `<img src="/api/galeria/${photo.id}/mini" alt="" loading="lazy" width="${photo.ancho}" height="${photo.alto}">`;
    button.setAttribute('aria-label', caption(photo));
    button.onclick = () => open(shown.indexOf(photo));
    return button;
  }

  function section(group) {
    const size = matchMedia('(min-width: 801px)').matches ? 12 : 9;
    const box = document.createElement('section');
    box.className = 'galeria-group';
    const title = document.createElement('h2');
    title.textContent = group.title;
    const count = document.createElement('small');
    count.textContent = plural(group.photos.length);
    title.append(count);
    const grid = document.createElement('div');
    grid.className = 'galeria-grid';
    box.append(title, grid);
    const key = tab + group.id;
    const paint = () => grid.replaceChildren(...(expanded.has(key) ? group.photos : sample(group.photos, size)).map(tile));
    if (group.photos.length <= size) expanded.add(key);
    paint();
    if (!expanded.has(key)) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'galeria-more';
      more.textContent = `Ver las ${group.photos.length} fotos`;
      more.onclick = () => { expanded.add(key); paint(); more.remove(); grid.children[0].focus({preventScroll: true}); };
      box.append(more);
    }
    return box;
  }

  function paint() {
    const before = Date.now() < boda.inicio;
    const inTab = photos.filter(photo => tab === 'oficial' ? photo.origen === 'oficial' : photo.origen !== 'oficial' && photo.apartado === tab);
    const groups = tab === 'pasado' ? byPerson(inTab) : byHour(inTab, boda);
    shown = groups.flatMap(group => group.photos);
    tabs.hidden = false;
    tabs.querySelectorAll('[data-tab]').forEach(button => {
      button.setAttribute('aria-selected', String(button.dataset.tab === tab));
      if (button.dataset.tab === 'oficial') button.hidden = !photos.some(photo => photo.origen === 'oficial');
    });
    upload.hidden = tab === 'oficial' || (tab === 'boda' && before);
    upload.querySelector('h2').textContent = tab === 'pasado' ? '¿Tienes fotos con nosotros?' : 'Comparte tus fotos';
    upload.querySelector('.galeria-upload-text').textContent = tab === 'pasado'
      ? 'Sube las que tengas de otros tiempos: viajes, fiestas, lo que quieras. Las verán todos los invitados.'
      : 'Sube las que hagas durante la boda. Las verán todos los invitados y se ordenan solas por la hora en que se hicieron.';
    const sections = groups.map(section);
    groupsBox.replaceChildren(...sections);
    hours.hidden = tab === 'pasado' || groups.length < 3;
    hours.replaceChildren(...(hours.hidden ? [] : groups.map((group, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = group.chip;
      button.onclick = () => sections[index].scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
      return button;
    })));
    empty.hidden = shown.length > 0;
    empty.textContent = tab === 'pasado' ? 'Todavía no hay fotos. ¡Sé el primero en compartir una!'
      : before ? 'Aquí saldrán las fotos del 19 de junio, ordenadas por la hora en que se hicieron.'
      : 'Todavía no hay fotos de la boda. ¡Sé el primero en compartir una!';
  }

  async function load() {
    const turn = ++latest;
    try {
      const response = await fetch('/api/galeria');
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!root.isConnected || turn !== latest) return;
      ({fotos: photos, boda} = data);
      tab ??= Date.now() < boda.inicio ? 'pasado' : 'boda';
      paint();
    } catch {
      if (root.isConnected && turn === latest) { empty.hidden = false; empty.textContent = 'No hemos podido cargar las fotos. Inténtalo de nuevo en un rato.'; }
    }
  }

  function show(index) {
    current = (index + shown.length) % shown.length;
    const photo = shown[current];
    viewerImage.src = `/api/galeria/${photo.id}/foto`;
    viewerImage.alt = viewerCaption.textContent = caption(photo);
    download.href = viewerImage.src;
    download.setAttribute('download', `ainhoa-borja-${photo.id}.jpg`);
    viewer.querySelector('.galeria-prev').hidden = viewer.querySelector('.galeria-next').hidden = shown.length < 2;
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
    const button = event.target.closest('[data-tab]');
    if (!button || button.dataset.tab === tab) return;
    tab = button.dataset.tab;
    uploadStatus.textContent = '';
    paint();
  });

  fileInput.onchange = async () => {
    const files = [...fileInput.files];
    fileInput.value = '';
    const nombre = nameInput.value.trim();
    if (!files.length) return;
    if (!nombre) { uploadStatus.textContent = 'Escribe tu nombre antes de subir las fotos.'; nameInput.focus(); return; }
    try { localStorage.setItem(nameKey, nombre); } catch {}
    const pick = upload.querySelector('.galeria-pick');
    const from = tab;
    pick.classList.add('is-busy');
    fileInput.disabled = true;
    tabs.inert = true;
    const placed = {boda: 0, pasado: 0};
    let failed = 0, full = false;
    for (const [i, file] of files.entries()) {
      uploadStatus.textContent = files.length > 1 ? `Subiendo ${i + 1} de ${files.length}…` : 'Subiendo…';
      try {
        const form = photoForm(await preparePhoto(file), nombre);
        form.append('apartado', from);
        const response = await fetch('/api/galeria', {method: 'POST', body: form});
        if (response.status === 429 || response.status === 507) { full = response.status === 507; failed += files.length - i; break; }
        if (!response.ok) throw new Error();
        placed[(await response.json()).apartado]++;
      } catch { failed++; }
    }
    pick.classList.remove('is-busy');
    fileInput.disabled = false;
    tabs.inert = false;
    if (!root.isConnected) return;
    const ok = placed.boda + placed.pasado;
    const moved = from === 'boda' ? placed.pasado : placed.boda;
    if (ok && moved === ok) tab = from === 'boda' ? 'pasado' : 'boda';
    if (ok) await load();
    uploadStatus.textContent = [
      ok ? (ok === 1 ? '¡Gracias! Tu foto ya está en la galería.' : `¡Gracias! Tus ${ok} fotos ya están en la galería.`) : '',
      moved ? `${moved === ok ? (ok === 1 ? 'Por su fecha, está' : 'Por su fecha, están') : `Por su fecha, ${moved === 1 ? 'una está' : `${moved} están`}`} en «${from === 'boda' ? 'Fotos del pasado' : 'La boda'}».` : '',
      full ? 'La galería está llena y no caben más fotos.'
        : failed && ok ? (failed === 1 ? 'Una no se ha podido subir.' : `${failed} no se han podido subir.`)
        : failed ? 'No hemos podido subir las fotos. Prueba con otras o inténtalo más tarde.' : '',
    ].filter(Boolean).join(' ');
  };

  load();
}
