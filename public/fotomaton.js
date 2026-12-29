// Fotomatón: una cabina a pantalla completa, con cortina, luces, pantalla y ranura. Las fotos no salen del dispositivo.
// La tira tiene siempre cuatro fotos. Lo que se elige es el filtro.
const strip = {width: 640, height: 2110, text: 2005, photos: [0, 1, 2, 3].map(i => [30, 30 + i * 480, 580, 450])};

// `preview` es el filtro CSS de la pantalla y la muestra; `tone` da el color final de cada píxel de la tira,
// porque Safari no aplica ctx.filter en el canvas. Al cambiar uno hay que ajustar el otro.
const filters = [
  {id: 'vintage', name: 'Vintage', preview: 'grayscale(1) sepia(.12) contrast(.9)', vignette: .17, grain: 14, noise: 9,
    tone: (r, g, b, gray) => { const v = 24 + gray * .87; return [v + 5, v, v - 5]; }},
  {id: 'cine', name: 'Cine', preview: 'grayscale(1) contrast(1.4)', vignette: .3, grain: 7, noise: 6,
    tone: (r, g, b, gray) => { const v = (gray - 127.5) * 1.4 + 127.5; return [v, v, v]; }},
  {id: 'sepia', name: 'Sepia', preview: 'grayscale(1) sepia(.75) contrast(.9)', vignette: .2, grain: 12, noise: 8,
    tone: (r, g, b, gray) => { const v = 22 + gray * .84; return [v * 1.08 + 8, v * .94 + 3, v * .72]; }},
  {id: 'setenta', name: 'Años 70', preview: 'sepia(.35) saturate(1.25) contrast(.85) brightness(1.06)', vignette: .17, grain: 11, noise: 7,
    tone: (r, g, b) => [r * .82 + 38, g * .8 + 29, b * .68 + 22]},
];

const wait = ms => new Promise(done => setTimeout(done, ms));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Aplica el tono del filtro, la viñeta y el grano de película.
function develop(canvas, {tone, vignette, grain, noise}) {
  const {width: w, height: h} = canvas, context = canvas.getContext('2d');
  const image = context.getImageData(0, 0, w, h), {data} = image;
  const random = () => Math.random() + Math.random() - 1;
  const cols = (w >> 1) + 1, coarse = Float32Array.from({length: cols * ((h >> 1) + 1)}, random);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = (y * w + x) * 4, dx = 2 * x / w - 1, dy = 2 * y / h - 1;
    const r = data[k], g = data[k + 1], b = data[k + 2];
    const color = tone(r, g, b, .2126 * r + .7152 * g + .0722 * b);
    const shade = 1 - vignette * (dx * dx + dy * dy) ** 1.5 / 2;
    const speck = coarse[(y >> 1) * cols + (x >> 1)] * grain + random() * noise;
    for (let c = 0; c < 3; c++) data[k + c] = color[c] * shade + speck;
  }
  context.putImageData(image, 0, 0);
}

// Recorta el centro del vídeo con la proporción de la foto, en espejo, como se ve en la pantalla.
function takePhoto(video, [, , w, h]) {
  const {videoWidth, videoHeight} = video;
  if (!videoWidth || !videoHeight) throw new Error('sin imagen');
  const scale = Math.max(w / videoWidth, h / videoHeight), sw = w / scale, sh = h / scale;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  context.translate(w, 0);
  context.scale(-1, 1);
  context.drawImage(video, (videoWidth - sw) / 2, (videoHeight - sh) / 2, sw, sh, 0, 0, w, h);
  return canvas;
}

async function printStrip(shots, filter) {
  await document.fonts.load('46px "Neka Laurent"').catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = strip.width; canvas.height = strip.height;
  const context = canvas.getContext('2d');
  context.fillStyle = '#F9F7F1';
  context.fillRect(0, 0, strip.width, strip.height);
  shots.forEach((shot, i) => {
    develop(shot, filter);
    context.drawImage(shot, strip.photos[i][0], strip.photos[i][1]);
  });
  context.textAlign = 'center';
  context.fillStyle = '#2C3E50';
  context.font = '46px "Neka Laurent", serif';
  context.fillText('Ainhoa & Borja', strip.width / 2, strip.text);
  context.font = '500 21px Montserrat, sans-serif';
  context.fillText('2027.06.19', strip.width / 2, strip.text + 42);
  return new Promise((done, fail) => canvas.toBlob(blob => blob ? done(blob) : fail(new Error('sin tira')), 'image/png'));
}

export function renderFotomaton(host, onStream) {
  host.innerHTML = `
  <section class="cabina" data-state="fuera">
    <a class="cabina-salir" href="/extras" aria-label="Volver a Extras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>
    <div class="cabina-rotulo"><h1>Fotomatón</h1><p class="cabina-libre"><span>Libre</span></p></div>
    <div class="cabina-hueco">
      <i class="cabina-luz" aria-hidden="true"></i>
      <div class="cabina-marco">
        <i class="cabina-objetivo" aria-hidden="true"></i>
        <div class="cabina-cristal"><div class="cabina-encuadre"><video muted playsinline></video></div><div class="cabina-cuenta" aria-live="polite"></div></div>
        <div class="cabina-visor"><p role="status"></p><div class="cabina-pilotos" aria-hidden="true">${'<i></i>'.repeat(strip.photos.length)}</div></div>
      </div>
      <i class="cabina-luz" aria-hidden="true"></i>
      <div class="cabina-cortina"><i></i><i></i><p class="cabina-cartel"><span role="status">Elegid el filtro y pasad a la cabina.</span><small>Las imágenes se procesan en este dispositivo y no se suben a ningún servidor.</small></p></div>
    </div>
    <div class="cabina-mandos">
      <fieldset><legend>Elegid vuestro filtro</legend><div class="cabina-filtros">${filters.map((filter, i) => `
        <label><input type="radio" name="filtro" value="${filter.id}"${i ? '' : ' checked'}><span class="cabina-tecla"><img src="/fotomaton/muestra.jpg" width="290" height="225" alt="" style="filter:${filter.preview}"><b>${filter.name}</b></span></label>`).join('')}
      </div></fieldset>
      <button type="button" class="cabina-boton"><i aria-hidden="true"></i><span>Pasad a la cabina</span></button>
    </div>
    <div class="cabina-bandeja" hidden>
      <div class="cabina-salida"><p role="status"></p><div class="cabina-ranura" aria-hidden="true"></div></div>
      <div class="cabina-caida"><img alt=""></div>
      <div class="cabina-guardar"></div>
    </div>
  </section>
  <div class="cabina-flash" aria-hidden="true"></div>`;

  const $ = selector => host.querySelector(selector);
  const cabin = $('.cabina'), video = $('video'), status = $('.cabina-visor p'), sign = $('.cabina-cartel span'), lamps = $('.cabina-pilotos'), counter = $('.cabina-cuenta');
  const button = $('.cabina-boton'), label = button.querySelector('span'), fieldset = $('fieldset'), tray = $('.cabina-bandeja'), print = tray.querySelector('img'), save = $('.cabina-guardar'), outlet = $('.cabina-salida p');
  let filter = filters[0], camera, stripUrl;

  function setState(state, message, action) {
    cabin.dataset.state = state;
    const busy = state === 'abriendo' || state === 'posando' || state === 'revelando';
    button.disabled = fieldset.disabled = busy;
    $('.cabina-libre span').textContent = state === 'fuera' ? 'Libre' : 'Ocupado';
    // Con la cortina cerrada no se ve la pantalla: el mensaje va en el cartel colgado.
    (state === 'fuera' ? sign : status).textContent = message;
    if (action) label.textContent = action;
  }
  function setFilter() {
    filter = filters.find(({id}) => id === $('input:checked').value);
    video.style.filter = filter.preview;
  }
  // Con la bandeja abierta, lo que queda detrás no se puede pulsar ni leer.
  function openTray(open) {
    tray.hidden = !open;
    $('.cabina-hueco').inert = $('.cabina-mandos').inert = open;
  }
  function clearStrip() {
    openTray(false);
    print.removeAttribute('src');
    save.replaceChildren();
    if (stripUrl) URL.revokeObjectURL(stripUrl);
    stripUrl = null;
  }
  function leave(message) {
    camera?.getTracks().forEach(track => track.stop());
    camera = null;
    counter.textContent = '';
    setState('fuera', message, 'Pasad a la cabina');
  }

  async function enter() {
    setState('abriendo', 'Abriendo la cortina…');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'user', width: {ideal: 1280}, height: {ideal: 960}}, audio: false});
      if (!host.isConnected) return stream.getTracks().forEach(track => track.stop());
      camera = stream;
      onStream(stream);
      video.srcObject = stream;
      await video.play();
      setState('dentro', 'Mirad al objetivo y pulsad el botón.', 'Hacer las fotos');
    } catch {
      if (host.isConnected) leave('No se pudo abrir la cámara. Revisa los permisos y utiliza un navegador con conexión HTTPS.');
    }
  }

  async function shoot() {
    clearStrip();
    setState('posando', 'Preparaos…');
    [...lamps.children].forEach(lamp => lamp.classList.remove('hecha'));
    try {
      const shots = [];
      for (const photo of strip.photos) {
        for (let n = 3; n; n--) {
          counter.textContent = n;
          await wait(1000);
          if (!host.isConnected) return;
        }
        counter.textContent = '';
        if (!camera?.active) throw new Error('sin cámara');
        shots.push(takePhoto(video, photo));
        if (!calm()) $('.cabina-flash').animate([{opacity: 0}, {opacity: .9, offset: .12}, {opacity: 0}], {duration: 460, easing: 'ease-out'});
        lamps.children[shots.length - 1].classList.add('hecha');
        status.textContent = `Fotografía ${shots.length} de ${strip.photos.length}`;
      }
      await wait(600);
      if (!host.isConnected) return;
      setState('revelando', 'Revelando tu tira…');
      const blob = await printStrip(shots, filter);
      if (!host.isConnected) return;
      await deliver(blob);
    } catch {
      if (host.isConnected) leave('La sesión se ha interrumpido. Vuelve a abrir la cámara.');
    }
  }

  async function deliver(blob) {
    stripUrl = URL.createObjectURL(blob);
    print.src = stripUrl;
    print.alt = 'Vuestra tira de cuatro fotografías';
    await print.decode();
    openTray(true);
    outlet.textContent = 'Revelando tu tira…';
    if (!calm()) {
      // Baja a tirones, como el papel que empuja la máquina.
      await print.animate([
        {transform: 'translateY(-101%)'}, {transform: 'translateY(-72%)', offset: .25}, {transform: 'translateY(-70%)', offset: .34},
        {transform: 'translateY(-38%)', offset: .58}, {transform: 'translateY(-36%)', offset: .67}, {transform: 'none'},
      ], {duration: 3200, easing: 'ease-in-out'}).finished;
      if (!host.isConnected) return;
    }
    const file = new File([blob], `ainhoa-borja-fotomaton-${filter.id}.png`, {type: 'image/png'});
    if (navigator.canShare?.({files: [file]})) {
      const share = document.createElement('button');
      share.type = 'button';
      share.textContent = 'Guardar o compartir';
      share.onclick = () => navigator.share({files: [file]}).catch(() => {});
      save.append(share);
    }
    const download = document.createElement('a');
    download.className = 'button';
    download.href = stripUrl;
    download.download = file.name;
    download.textContent = 'Descargar la tira';
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'cabina-otra';
    again.textContent = 'Hacer otra tira';
    again.onclick = () => {
      clearStrip();
      [...lamps.children].forEach(lamp => lamp.classList.remove('hecha'));
      button.focus({preventScroll: true});
    };
    save.append(download, again);
    outlet.textContent = 'Vuestra tira está lista.';
    setState('dentro', 'Mirad al objetivo y pulsad el botón.');
  }

  fieldset.addEventListener('change', setFilter);
  button.addEventListener('click', () => camera?.active ? shoot() : enter());
  $('.cabina-cortina').addEventListener('click', () => { if (cabin.dataset.state === 'fuera') enter(); });
  setFilter();
}
