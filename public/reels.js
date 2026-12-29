// Fotos para reels: fotos verticales 9:16 (1080×1920) con los textos de la boda y un filtro. No salen del dispositivo.
// Instagram tapa la parte de arriba y la de abajo de un reel: los textos van siempre entre y=250 y y=1580.
const W = 1080, H = 1920;
const midnight = '#2C3E50', gold = '#D4AF7F', ivory = '#F9F7F1', sage = '#88A096';
const display = '"Neka Laurent", serif', hand = 'Zeyada, cursive', body = 'Montserrat, sans-serif';

// Cada filtro: saturación, contraste, color de las luces (multiplica) y color de las sombras (aclara).
// Es la misma cuenta que hacen las capas CSS de la pantalla, así que la foto sale como se ve.
// No se usa ctx.filter porque Safari no lo aplica en el canvas.
const filters = [
  {id: 'natural', name: 'Natural', sat: 1, contrast: 1, high: [255, 255, 255], low: [0, 0, 0], vignette: 0, grain: 0},
  {id: 'dorado', name: 'Dorado', sat: 1.08, contrast: 1.02, high: [255, 236, 196], low: [40, 20, 6], vignette: .2, grain: 7},
  {id: 'salvia', name: 'Salvia', sat: .62, contrast: .98, high: [240, 250, 230], low: [22, 40, 36], vignette: .14, grain: 7},
  {id: 'marfil', name: 'Marfil', sat: .72, contrast: .9, high: [255, 244, 226], low: [52, 40, 40], vignette: .06, grain: 6},
  {id: 'medianoche', name: 'Medianoche', sat: .7, contrast: 1.12, high: [226, 238, 255], low: [14, 30, 52], vignette: .32, grain: 9},
  {id: 'vintage', name: 'Vintage', sat: 0, contrast: 1.02, high: [252, 246, 236], low: [26, 23, 20], vignette: .3, grain: 20},
];

const eu = () => document.documentElement.lang === 'eu';
const tr = (es, basque) => eu() ? basque : es;

/* ---------- Diseños ---------- */
function write(c, text, x, y, {size, font = display, weight = 400, color = ivory, spacing = 0, max = 860, stroke = 0}) {
  const set = () => { c.font = `${weight} ${size}px ${font}`; };
  const measure = () => [...text].reduce((sum, letter) => sum + c.measureText(letter).width + spacing, -spacing);
  set();
  // El euskera suele ocupar más: la letra se encoge hasta caber.
  const width = spacing ? measure() : c.measureText(text).width;
  if (width > max) { size *= max / width; spacing *= max / width; set(); }
  c.fillStyle = color;
  if (!spacing) {
    c.textAlign = 'center';
    c.fillText(text, x, y);
    if (stroke) { c.strokeStyle = color; c.lineWidth = stroke; c.lineJoin = 'round'; c.strokeText(text, x, y); }
    return;
  }
  c.textAlign = 'left';
  let left = x - measure() / 2;
  for (const letter of text) { c.fillText(letter, left, y); left += c.measureText(letter).width + spacing; }
}
function shade(c, from, strength = .8) {
  const gradient = c.createLinearGradient(0, from, 0, H);
  gradient.addColorStop(0, 'rgba(24,36,48,0)');
  gradient.addColorStop(.45, `rgba(24,36,48,${strength * .8})`);
  gradient.addColorStop(1, `rgba(24,36,48,${strength})`);
  c.fillStyle = gradient;
  c.fillRect(0, from, W, H - from);
}
function star(c, x, y, r, color = gold) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, d = i % 2 ? r * .24 : r;
    c.lineTo(x + Math.sin(a) * d, y - Math.cos(a) * d);
  }
  c.fill();
}
function line(c, x1, y1, x2, y2, color = gold, width = 3) {
  c.strokeStyle = color; c.lineWidth = width;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function arch(c, x, y, w, bottom) {
  c.beginPath();
  c.moveTo(x, bottom);
  c.lineTo(x, y + w / 2);
  c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  c.lineTo(x + w, bottom);
  c.closePath();
}
let logo;
function drawLogo(c, x, y, size, color) {
  if (!logo) return;
  const tinted = document.createElement('canvas');
  tinted.width = tinted.height = size;
  const t = tinted.getContext('2d');
  t.drawImage(logo, 0, 0, size, size);
  t.globalCompositeOperation = 'source-in';
  t.fillStyle = color;
  t.fillRect(0, 0, size, size);
  c.drawImage(tinted, x - size / 2, y);
}
const names = 'Ainhoa & Borja', date = '2027.06.19', place = 'PAGAIGOIKOA · MUXIKA · BIZKAIA';

const designs = [
  {id: 'portada', name: 'Portada', draw(c) {
    shade(c, 900, .85);
    write(c, place, W / 2, 1275, {size: 30, font: body, weight: 600, spacing: 7, color: '#dfe6ea'});
    write(c, names, W / 2, 1412, {size: 138, max: 900});
    c.strokeStyle = gold; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(425, 1473); c.lineTo(655, 1473); c.arc(655, 1511, 38, -Math.PI / 2, Math.PI / 2);
    c.lineTo(425, 1549); c.arc(425, 1511, 38, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.stroke();
    write(c, date, W / 2, 1523, {size: 34, font: body, weight: 600, spacing: 4});
  }},
  {id: 'cartel', name: 'Cartel', draw(c) {
    // Un marco simétrico con ventana en arco; la foto se ve por el hueco.
    const mat = document.createElement('canvas');
    mat.width = W; mat.height = H;
    const m = mat.getContext('2d');
    m.fillStyle = sage; m.fillRect(0, 0, W, H);
    m.fillStyle = ivory; m.fillRect(34, 34, W - 68, H - 68);
    m.strokeStyle = midnight; m.lineWidth = 3; m.strokeRect(52, 52, W - 104, H - 104);
    m.fillStyle = gold; arch(m, 84, 104, 912, 1226); m.fill();
    m.globalCompositeOperation = 'destination-out';
    arch(m, 100, 120, 880, 1210); m.fill();
    m.globalCompositeOperation = 'source-over';
    for (const x of [128, W - 128]) { star(m, x, 128, 40); star(m, x, 218, 18, sage); star(m, x + (x < 540 ? 88 : -88), 112, 18, sage); }
    write(m, names, W / 2, 1378, {size: 128, color: midnight, max: 850});
    line(m, 200, 1432, 480, 1432); line(m, 600, 1432, 880, 1432); star(m, W / 2, 1432, 24);
    write(m, tr('19 DE JUNIO DE 2027', '2027KO EKAINAREN 19A'), W / 2, 1502, {size: 34, font: body, weight: 600, spacing: 7, color: midnight});
    write(m, tr('Baserri Pagaigoikoa', 'Pagaigoikoa baserria'), W / 2, 1566, {size: 44, color: '#5f786d'});
    drawLogo(m, W / 2, 1632, 180, sage);
    c.drawImage(mat, 0, 0);
  }},
  {id: 'momentu', name: 'Momentu', draw(c) {
    shade(c, 1040, .7);
    c.save();
    c.translate(W / 2, 1330); c.rotate(-.06);
    c.shadowColor = 'rgba(20,30,40,.6)'; c.shadowBlur = 18;
    write(c, 'minutuak', -110, 0, {size: 180, font: hand, stroke: 3});
    write(c, 'momentu bilakatu', 30, 130, {size: 180, font: hand, stroke: 3, max: 880});
    c.restore();
    write(c, `AINHOA & BORJA  ·  ${date}`, W / 2, 1562, {size: 28, font: body, weight: 600, spacing: 5, color: '#ecd6b3'});
  }},
  {id: 'pelicula', name: 'Película', draw(c) {
    shade(c, 1040, .8);
    c.save(); c.translate(0, H); c.scale(1, -1); shade(c, H - 520, .7); c.restore();
    c.fillStyle = '#141b22';
    c.fillRect(0, 0, 92, H); c.fillRect(W - 92, 0, 92, H);
    c.fillStyle = '#efe7d3';
    for (let y = 22; y < H; y += 96) for (const x of [24, W - 68]) {
      c.beginPath(); c.moveTo(x + 10, y);
      c.arcTo(x + 44, y, x + 44, y + 54, 10); c.arcTo(x + 44, y + 54, x, y + 54, 10);
      c.arcTo(x, y + 54, x, y, 10); c.arcTo(x, y, x + 44, y, 10); c.fill();
    }
    c.shadowColor = '#0009'; c.shadowBlur = 14;
    write(c, `${names.toUpperCase()}  ·  ${date}`, W / 2, 300, {size: 32, font: body, weight: 600, spacing: 5, max: 800});
    write(c, tr('Aquí empieza', 'Hemen hasten'), W / 2, 1420, {size: 112, color: '#f6dfa6', max: 800});
    write(c, tr('la película', 'da filma'), W / 2, 1540, {size: 112, color: '#f6dfa6', max: 800});
    c.shadowBlur = 0; c.shadowColor = 'transparent';
  }},
  {id: 'brindis', name: 'Brindis', draw(c) {
    shade(c, 960, .8);
    const n = 70, a = 44;
    for (const [inset, width] of [[a, 5], [a + 16, 2]]) {
      const x2 = W - inset, y2 = H - inset;
      c.strokeStyle = gold; c.lineWidth = width; c.beginPath();
      c.moveTo(inset + n, inset); c.lineTo(x2 - n, inset); c.arc(x2, inset, n, Math.PI, Math.PI / 2, true);
      c.lineTo(x2, y2 - n); c.arc(x2, y2, n, -Math.PI / 2, Math.PI, true);
      c.lineTo(inset + n, y2); c.arc(inset, y2, n, 0, -Math.PI / 2, true);
      c.lineTo(inset, inset + n); c.arc(inset, inset, n, Math.PI / 2, 0, true); c.stroke();
    }
    // Dos copas que chocan.
    for (const side of [-1, 1]) {
      c.save(); c.translate(W / 2 + side * 62, 1160); c.scale(side, 1); c.rotate(.24);
      c.strokeStyle = gold; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round';
      c.fillStyle = 'rgba(212,175,127,.55)';
      c.beginPath(); c.moveTo(-46, -44); c.quadraticCurveTo(-34, 6, 0, 8); c.quadraticCurveTo(34, 6, 46, -44); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-54, -72); c.quadraticCurveTo(-46, 6, 0, 8); c.quadraticCurveTo(46, 6, 54, -72); c.closePath();
      c.moveTo(0, 8); c.lineTo(0, 92); c.moveTo(-34, 92); c.lineTo(34, 92); c.stroke();
      c.restore();
    }
    star(c, W / 2, 1040, 22); star(c, W / 2 - 52, 1062, 11); star(c, W / 2 + 52, 1062, 11);
    write(c, tr('Un brindis', 'Topa bat'), W / 2, 1382, {size: 130, max: 820});
    write(c, tr('entre escenas', 'eszenen artean'), W / 2, 1500, {size: 104, max: 820});
    write(c, `AINHOA & BORJA  ·  ${date}`, W / 2, 1572, {size: 26, font: body, weight: 600, spacing: 5, color: '#ecd6b3'});
  }},
  {id: 'baile', name: 'Último baile', draw(c) {
    c.save();
    c.translate(W / 2, 1385); c.rotate(-.035);
    const w = 960, h = 330, r = 34;
    c.beginPath();
    c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, -r); c.arc(w / 2, 0, r, -Math.PI / 2, Math.PI / 2, true);
    c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.lineTo(-w / 2, r); c.arc(-w / 2, 0, r, Math.PI / 2, -Math.PI / 2, true); c.closePath();
    c.shadowColor = 'rgba(16,24,32,.55)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
    c.fillStyle = '#ecd2a4'; c.fill();
    c.shadowColor = 'transparent'; c.shadowBlur = c.shadowOffsetY = 0;
    c.strokeStyle = midnight; c.lineWidth = 3;
    c.strokeRect(-w / 2 + 54, -h / 2 + 20, w - 108, h - 40);
    c.setLineDash([4, 12]); c.lineCap = 'round'; line(c, 262, -h / 2 + 34, 262, h / 2 - 34, midnight, 4); c.setLineDash([]);
    write(c, tr('QUE SIGAN LOS CRÉDITOS', 'JARRAI DEZATELA KREDITUEK'), -82, -62, {size: 29, font: body, weight: 600, spacing: 4, color: midnight, max: 600});
    write(c, tr('hasta el', 'azken'), -82, 18, {size: 76, color: midnight, max: 600});
    write(c, tr('último baile', 'dantzara arte'), -82, 106, {size: 98, color: midnight, max: 600});
    c.save(); c.translate(344, 0); c.rotate(-Math.PI / 2);
    write(c, names, 0, -8, {size: 38, color: midnight, max: 270});
    write(c, date, 0, 38, {size: 25, font: body, weight: 600, spacing: 3, color: midnight});
    c.restore();
    c.restore();
  }},
  {id: 'logotipo', name: 'Logotipo', draw(c) {
    shade(c, 1100, .6);
    drawLogo(c, W / 2, 1270, 230, ivory);
    write(c, date, W / 2, 1558, {size: 30, font: body, weight: 600, spacing: 6});
  }},
];

/* ---------- Foto ---------- */
const sourceSize = source => [source.naturalWidth || source.videoWidth || source.width, source.naturalHeight || source.videoHeight || source.height];

// `view`: centro (0 a 1) y ampliación. Con zoom 1 la foto cubre justo el 9:16.
function frame(source, view) {
  const [sw, sh] = sourceSize(source), scale = Math.max(W / sw, H / sh) * view.zoom;
  const w = W / scale / sw, h = H / scale / sh;
  view.x = Math.min(1 - w / 2, Math.max(w / 2, view.x));
  view.y = Math.min(1 - h / 2, Math.max(h / 2, view.y));
  return {scale, sw, sh, crop: [(view.x - w / 2) * sw, (view.y - h / 2) * sh, w * sw, h * sh]};
}
function paint(canvas, source, view) {
  const {crop} = frame(source, view);
  canvas.getContext('2d').drawImage(source, ...crop, 0, 0, canvas.width, canvas.height);
}
function develop(canvas, {sat, contrast, high, low, vignette, grain}) {
  const {width: w, height: h} = canvas, context = canvas.getContext('2d');
  const image = context.getImageData(0, 0, w, h), {data} = image;
  const tables = high.map((top, c) => Float32Array.from({length: 256}, (_, v) => {
    const x = Math.min(1, Math.max(0, (v / 255 - .5) * contrast + .5)) * top / 255, floor = low[c] / 255;
    return 255 * (floor + x - floor * x);
  }));
  const cols = (w >> 1) + 1, rough = Float32Array.from({length: grain ? cols * ((h >> 1) + 1) : 0}, () => (Math.random() + Math.random() - 1) * grain);
  const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v + .5 | 0;
  for (let y = 0, k = 0; y < h; y++) {
    const dy = 2 * y / h - 1;
    for (let x = 0; x < w; x++, k += 4) {
      const dx = 2 * x / w - 1, r = data[k], g = data[k + 1], b = data[k + 2];
      const gray = (.2126 * r + .7152 * g + .0722 * b) * (1 - sat);
      const fall = Math.max(0, (dx * dx + dy * dy) / 2 - .25) / .75, light = 1 - vignette * fall;
      const speck = grain ? rough[(y >> 1) * cols + (x >> 1)] + (Math.random() - .5) * grain * .6 : 0;
      data[k] = tables[0][clamp(gray + r * sat)] * light + speck;
      data[k + 1] = tables[1][clamp(gray + g * sat)] * light + speck;
      data[k + 2] = tables[2][clamp(gray + b * sat)] * light + speck;
    }
  }
  context.putImageData(image, 0, 0);
}
const newCanvas = (w = W, h = H) => Object.assign(document.createElement('canvas'), {width: w, height: h});
function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

// Las fotos del móvil pueden ser enormes: se reducen una vez para moverlas con soltura.
function shrink(image) {
  const [w, h] = sourceSize(image), scale = Math.min(1, 3000 / Math.max(w, h));
  const canvas = newCanvas(Math.round(w * scale), Math.round(h * scale));
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}
// Las letras del diseño se cargan aquí: la hoja de estilos puede no haber llegado todavía.
const loadFont = (name, url) => new FontFace(name, `url(${url})`).load().then(face => document.fonts.add(face));

const icon = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  photos: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 3.5 3 3-2.5 4.5 4"/>',
  turn: '<path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5"/>',
  again: '<path d="M5 12a7 7 0 1 0 2.2-5.1L5 9M5 4v5h5"/>',
  save: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>',
};
const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[name]}</svg>`;
const lens = extra => `<div class="reel-lente ${extra}">${extra ? '' : '<video muted playsinline hidden></video>'}
        <canvas width="${W}" height="${H}"></canvas><i class="reel-luces"></i><i class="reel-sombras"></i><i class="reel-vineta"></i></div>`;

export function renderReels(host, onStream) {
  host.innerHTML = `
  <section class="reel" data-state="inicio">
    <h1 class="reel-oculto">Fotos para reels</h1>
    <div class="reel-pantalla">
      ${lens('')}${lens('reel-otra')}
      <canvas class="reel-diseno" width="${W}" height="${H}"></canvas>
      <img class="reel-final" draggable="false" alt="Tu foto con el diseño de la boda" hidden>
    </div>
    <div class="reel-arriba">
      <a class="reel-redondo" href="/extras" aria-label="Volver a Extras">${svg('back')}</a>
      <div class="reel-filtro">
        <button type="button" class="reel-redondo" data-do="previous" aria-label="Filtro anterior">${svg('back')}</button>
        <div><b aria-live="polite"></b><span aria-hidden="true">${'<i></i>'.repeat(filters.length)}</span></div>
        <button type="button" class="reel-redondo reel-derecha" data-do="next" aria-label="Filtro siguiente">${svg('back')}</button>
      </div>
      <p class="reel-aviso" role="status"></p>
    </div>
    <div class="reel-abajo">
      <fieldset class="reel-textos"><legend class="reel-oculto">Elige el texto</legend><div>${designs.map(({id, name}, i) => `
        <label><input type="radio" name="reel-texto" value="${id}"${i ? '' : ' checked'}><span>${name}</span></label>`).join('')}</div></fieldset>
      <div class="reel-acciones" data-for="inicio">
        <button type="button" data-do="camera">Abrir la cámara</button><button type="button" data-do="pick" class="reel-claro">Elegir una foto</button>
      </div>
      <div class="reel-acciones" data-for="camara">
        <button type="button" data-do="pick" class="reel-icono">${svg('photos')}<span>Mis fotos</span></button>
        <button type="button" data-do="shoot" class="reel-disparo" aria-label="Hacer la foto"><i></i></button>
        <button type="button" data-do="turn" class="reel-icono">${svg('turn')}<span>Girar</span></button>
      </div>
      <div class="reel-acciones" data-for="foto">
        <button type="button" data-do="again" class="reel-icono">${svg('again')}<span>Repetir</span></button>
        <button type="button" data-do="share" disabled>Guardar o compartir</button>
        <a class="reel-icono" data-do="save">${svg('save')}<span>Descargar</span></a>
      </div>
      <input type="file" accept="image/*" hidden>
    </div>
    <div class="reel-flash" aria-hidden="true"></div>
  </section>`;

  const $ = selector => host.querySelector(selector);
  const root = $('.reel'), screen = $('.reel-pantalla'), video = $('video'), overlay = $('.reel-diseno'), final = $('.reel-final');
  const [lensNow, lensNext] = host.querySelectorAll('.reel-lente'), photo = lensNow.querySelector('canvas'), copy = lensNext.querySelector('canvas');
  const notice = $('.reel-aviso'), input = $('input[type=file]'), share = $('[data-do=share]'), save = $('[data-do=save]');
  const privacy = 'Las imágenes se procesan en este dispositivo y no se suben a ningún servidor.';
  const centred = () => ({x: .5, y: .5, zoom: 1});
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let design = designs[0], filter = filters[0], source, view = centred();
  let camera, facing = 'environment', file, finalUrl, job = 0, pending, hint;

  function setState(state, message = '') {
    root.dataset.state = state;
    root.classList.remove('reel-limpia');
    for (const row of host.querySelectorAll('.reel-acciones')) row.hidden = row.dataset.for !== state;
    video.hidden = state !== 'camara';
    photo.hidden = state === 'camara';
    notice.textContent = message;
    // Las indicaciones se van solas para dejar ver la foto.
    clearTimeout(hint);
    if (state !== 'inicio') hint = setTimeout(() => { notice.textContent = ''; }, 4500);
  }

  /* Pantalla: capas CSS al momento y, cuando hay foto, la imagen final encima en cuanto está hecha. */
  function dress(lens, {id, sat, contrast, high, low, vignette}) {
    for (const image of lens.querySelectorAll('video, canvas')) image.style.filter = id === 'natural' ? 'none' : `saturate(${sat}) contrast(${contrast})`;
    lens.querySelector('.reel-luces').style.background = `rgb(${high})`;
    lens.querySelector('.reel-sombras').style.background = `rgb(${low})`;
    lens.querySelector('.reel-vineta').style.opacity = vignette;
  }
  function showFilter() {
    dress(lensNow, filter);
    $('.reel-filtro b').textContent = filter.name;
    host.querySelectorAll('.reel-filtro span i').forEach((dot, i) => dot.classList.toggle('activo', filters[i] === filter));
  }
  function showDesign() {
    const context = overlay.getContext('2d');
    context.clearRect(0, 0, W, H);
    context.save();
    design.draw(context);
    context.restore();
  }
  function showPhoto() { if (source) paint(photo, source, view); }
  function refresh() {
    job++;
    clearTimeout(pending);
    final.hidden = true;
    share.disabled = true;
    file = null;
    save.removeAttribute('href');
    if (root.dataset.state === 'foto') pending = setTimeout(finish, 180);
  }
  async function finish() {
    const current = job, canvas = newCanvas();
    paint(canvas, source, view);
    if (filter.id !== 'natural') develop(canvas, filter);
    canvas.getContext('2d').drawImage(overlay, 0, 0);
    const blob = await new Promise(done => canvas.toBlob(done, 'image/jpeg', .93));
    canvas.width = canvas.height = 0;
    if (current !== job || !host.isConnected) return;
    if (!blob) { notice.textContent = 'No hemos podido preparar la foto. Inténtalo de nuevo.'; return; }
    file = new File([blob], `ainhoa-borja-reel-${design.id}-${filter.id}.jpg`, {type: 'image/jpeg'});
    if (finalUrl) URL.revokeObjectURL(finalUrl);
    finalUrl = URL.createObjectURL(blob);
    final.src = finalUrl;
    save.href = finalUrl;
    save.download = file.name;
    share.hidden = !navigator.canShare?.({files: [file]});
    share.disabled = false;
    await final.decode().catch(() => {});
    if (current === job && !swipe) final.hidden = false;
  }
  function usePhoto(image) {
    source = image;
    view = centred();
    setState('foto', 'Desliza para cambiar el filtro. Con dos dedos, mueve o amplía la foto.');
    showPhoto();
    refresh();
  }

  /* Deslizar: el filtro nuevo entra por el lado, sobre una copia de lo que se ve, siguiendo al dedo. */
  let swipe = null;
  function copyScreen() {
    const context = copy.getContext('2d');
    if (root.dataset.state !== 'camara') { context.drawImage(photo, 0, 0); return; }
    if (!video.videoWidth) return;
    context.save();
    if (video.classList.contains('reel-espejo')) { context.translate(W, 0); context.scale(-1, 1); }
    paint(copy, video, centred());
    context.restore();
  }
  function startSwipe() {
    const mine = swipe = {step: 0, part: 0};
    final.hidden = true;
    copyScreen();
    // Con la cámara abierta, la copia sigue en movimiento.
    if (root.dataset.state === 'camara') requestAnimationFrame(function follow() {
      if (swipe !== mine || !host.isConnected) return;
      copyScreen();
      requestAnimationFrame(follow);
    });
  }
  const cut = (step, part) => step > 0 ? `inset(0 0 0 ${100 - part * 100}%)` : `inset(0 ${100 - part * 100}% 0 0)`;
  function reveal(step, part) {
    if (swipe.step !== step) {
      swipe.step = step;
      swipe.filter = filters[(filters.indexOf(filter) + step + filters.length) % filters.length];
      dress(lensNext, swipe.filter);
    }
    swipe.part = part;
    lensNext.style.clipPath = cut(step, part);
    lensNext.classList.add('visible');
  }
  async function endSwipe(change) {
    const {step, part, filter: chosen} = swipe, to = change ? 1 : 0;
    swipe.settling = true;
    if (step && !calm()) await lensNext.animate([{clipPath: cut(step, part)}, {clipPath: cut(step, to)}], {duration: 120 + 200 * Math.abs(to - part), easing: 'ease-out', fill: 'forwards'}).finished.then(animation => { lensNext.style.clipPath = cut(step, to); animation.cancel(); }, () => {});
    swipe = null;
    if (change && step) { filter = chosen; showFilter(); refresh(); }
    else if (file) final.hidden = false;
    lensNext.classList.remove('visible');
  }
  function changeFilter(step) {
    if (swipe) return;
    startSwipe();
    reveal(step, 0);
    endSwipe(true);
  }

  /* Cámara */
  function stopCamera() {
    camera?.getTracks().forEach(track => track.stop());
    camera = null;
  }
  async function openCamera() {
    const buttons = host.querySelectorAll('.reel-acciones button:not([data-do=share])');
    buttons.forEach(button => { button.disabled = true; });
    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: facing}, width: {ideal: 1920}, height: {ideal: 1080}}, audio: false});
      if (!host.isConnected) return stream.getTracks().forEach(track => track.stop());
      camera = stream;
      onStream(stream);
      video.srcObject = stream;
      // Los ordenadores no dicen hacia dónde mira la cámara: se trata como la de los selfis.
      video.classList.toggle('reel-espejo', stream.getVideoTracks()[0].getSettings().facingMode !== 'environment');
      await video.play();
      setState('camara', 'Desliza para cambiar el filtro.');
      refresh();
    } catch {
      if (!host.isConnected) return;
      stopCamera();
      showSample();
      setState('inicio', 'No se pudo abrir la cámara. Revisa los permisos o elige una foto de tu móvil.');
    } finally {
      buttons.forEach(button => { button.disabled = false; });
    }
  }
  function shoot() {
    if (!camera?.active || !video.videoWidth) return openCamera();
    const shot = newCanvas(), context = shot.getContext('2d');
    if (video.classList.contains('reel-espejo')) { context.translate(W, 0); context.scale(-1, 1); }
    paint(shot, video, centred());
    if (!calm()) $('.reel-flash').animate([{opacity: 0}, {opacity: .9, offset: .15}, {opacity: 0}], {duration: 420, easing: 'ease-out'});
    usePhoto(shot);
  }
  async function pickPhoto() {
    const [chosen] = input.files;
    input.value = '';
    if (!chosen) return;
    const url = URL.createObjectURL(chosen);
    try {
      const image = shrink(await loadImage(url));
      if (host.isConnected) { stopCamera(); usePhoto(image); }
    } catch {
      if (host.isConnected) notice.textContent = 'No hemos podido abrir esa foto. Prueba con otra.';
    } finally { URL.revokeObjectURL(url); }
  }

  const actions = {
    camera: openCamera,
    shoot,
    pick: () => input.click(),
    turn: () => { facing = facing === 'user' ? 'environment' : 'user'; openCamera(); },
    again: () => { if (camera?.active) { setState('camara', 'Desliza para cambiar el filtro.'); refresh(); } else openCamera(); },
    previous: () => changeFilter(-1),
    next: () => changeFilter(1),
    share: () => { if (file) navigator.share({files: [file]}).catch(() => {}); },
  };
  host.addEventListener('click', event => {
    actions[event.target.closest('button[data-do]')?.dataset.do]?.();
  });
  input.addEventListener('change', pickPhoto);
  host.addEventListener('change', ({target}) => {
    if (target.name !== 'reel-texto') return;
    design = designs.find(({id}) => id === target.value);
    showDesign();
    target.closest('label').scrollIntoView({block: 'nearest', inline: 'center', behavior: 'smooth'});
    refresh();
  });

  /* Gestos. Un dedo desliza entre filtros y dos mueven y amplían la foto; un toque esconde los botones.
     Con ratón se arrastra la foto si sobra por los lados, y si no, se desliza; la rueda amplía. */
  const fingers = new Map();
  let gesture = null;
  const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const hasPhoto = () => root.dataset.state === 'foto';
  function adjust(dx, dy, zoom = 1) {
    view.zoom = Math.min(4, Math.max(1, view.zoom * zoom));
    const {scale, sw, sh} = frame(source, view), unit = W / screen.clientWidth;
    view.x -= dx * unit / scale / sw;
    view.y -= dy * unit / scale / sh;
    showPhoto();
    refresh();
  }
  screen.addEventListener('pointerdown', event => {
    if (event.button || swipe?.settling) return;
    fingers.set(event.pointerId, {x: event.clientX, y: event.clientY});
    screen.setPointerCapture(event.pointerId);
    if (fingers.size === 1) {
      const loose = hasPhoto() && event.pointerType === 'mouse' && frame(source, view).crop[2] < sourceSize(source)[0] - 1;
      gesture = {kind: 'toque', drag: loose ? 'mover' : 'deslizar', x: event.clientX, y: event.clientY, time: event.timeStamp};
    } else if (gesture) {
      if (swipe) endSwipe(false);
      gesture.kind = hasPhoto() ? 'mover' : 'nada';
    }
  });
  screen.addEventListener('pointermove', event => {
    const last = fingers.get(event.pointerId);
    if (!last || !gesture) return;
    const before = fingers.size === 2 ? spread() : 0, part = 1 / fingers.size;
    fingers.set(event.pointerId, {x: event.clientX, y: event.clientY});
    const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
    if (gesture.kind === 'toque' && Math.hypot(dx, dy) > 8) {
      gesture.kind = gesture.drag === 'mover' ? 'mover' : Math.abs(dx) > Math.abs(dy) ? 'deslizar' : 'nada';
      if (gesture.kind === 'deslizar') startSwipe();
    }
    if (gesture.kind === 'deslizar' && swipe && !swipe.settling) reveal(dx < 0 ? 1 : -1, Math.min(1, Math.abs(dx) / screen.clientWidth));
    if (gesture.kind === 'mover' && hasPhoto() && !swipe && (gesture.drag === 'mover' || fingers.size > 1)) {
      adjust((event.clientX - last.x) * part, (event.clientY - last.y) * part, before ? spread() / before : 1);
    }
  });
  for (const type of ['pointerup', 'pointercancel']) screen.addEventListener(type, event => {
    if (!fingers.delete(event.pointerId) || fingers.size || !gesture) return;
    const {kind, x, time} = gesture, done = type === 'pointerup';
    gesture = null;
    if (kind === 'deslizar' && swipe && !swipe.settling) {
      const dx = event.clientX - x, quick = Math.abs(dx) > 24 && Math.abs(dx) / (event.timeStamp - time) > .35;
      endSwipe(done && (swipe.part > .3 || quick));
    } else if (kind === 'toque' && done && hasPhoto()) root.classList.toggle('reel-limpia');
  });
  screen.addEventListener('wheel', event => {
    if (!hasPhoto() || swipe) return;
    event.preventDefault();
    adjust(0, 0, Math.exp(-event.deltaY / 500));
  }, {passive: false});

  let sample;
  function showSample() {
    if (!sample) return;
    source = sample;
    view = centred();
    showPhoto();
  }
  setState('inicio', privacy);
  showFilter();
  // La foto de muestra es la del caserío; las letras y el logotipo tienen que estar antes de dibujar.
  Promise.allSettled([
    loadImage('/como-llegar/mirandonos.webp').then(image => { sample = image; }),
    loadImage('/logo-ab.png').then(image => { logo = image; }),
    loadFont('Neka Laurent', '/fonts/neka-laurent.ttf'),
    loadFont('Zeyada', '/fonts/zeyada-latin.woff2'),
    document.fonts.load(`600 40px ${body}`),
  ]).then(() => {
    if (!host.isConnected) return;
    showDesign();
    if (root.dataset.state === 'inicio' || !source) showSample();
    else refresh();
    // Montserrat viene de Google y puede tardar más: al llegar se vuelve a dibujar.
    document.fonts.addEventListener('loadingdone', function redraw() {
      if (!host.isConnected) return document.fonts.removeEventListener('loadingdone', redraw);
      showDesign();
      refresh();
    });
  });
}
