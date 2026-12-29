// Fotomatón: una cabina a pantalla completa, con cortina, luces, pantalla y ranura. Las fotos no salen del dispositivo.
// Para añadir un formato basta con sumarlo a `formats`: la miniatura, el encuadre y la tira salen de aquí.
const column = (count, x, y, w, h, step) => Array.from({length: count}, (_, i) => [x, y + i * step, w, h]);
const formats = [
  {id: 'clasica', name: 'Clásica', count: '4 fotos', width: 640, height: 2110, photos: column(4, 30, 30, 580, 450, 480), text: 2005},
  {id: 'trio', name: 'Trío', count: '3 fotos', width: 640, height: 2060, photos: column(3, 30, 30, 580, 580, 610), text: 1945},
  {id: 'postal', name: 'Postal', count: '4 fotos', width: 1200, height: 1570, text: 1475,
    photos: [[30, 30, 555, 660], [615, 30, 555, 660], [30, 720, 555, 660], [615, 720, 555, 660]]},
  {id: 'pelicula', name: 'Película', count: '4 fotos', width: 640, height: 1960, photos: column(4, 80, 40, 480, 400, 425), text: 1848, film: true},
];
const paper = format => format.film ? '#1B2733' : '#F9F7F1';
const holes = format => format.film
  ? Array.from({length: Math.floor(format.height / 70)}, (_, i) => [[24, 17 + i * 70, 30, 40], [586, 17 + i * 70, 30, 40]]).flat()
  : [];

const wait = ms => new Promise(done => setTimeout(done, ms));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const thumbnail = format => {
  const rect = ([x, y, w, h], fill, radius = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`;
  return `<svg viewBox="0 0 ${format.width} ${format.height}" aria-hidden="true">${rect([0, 0, format.width, format.height], paper(format))}${
    holes(format).map(hole => rect(hole, '#F9F7F1', 8)).join('')}${format.photos.map(photo => rect(photo, '#7F919F')).join('')}</svg>`;
};

// Blanco y negro con aire vintage: negros suaves, tono cálido muy leve, viñeta y grano de película.
// Se calcula píxel a píxel porque Safari no aplica ctx.filter en el canvas.
function vintage(context, w, h) {
  const image = context.getImageData(0, 0, w, h), {data} = image;
  const random = () => Math.random() + Math.random() - 1;
  const cols = (w >> 1) + 1, grain = Float32Array.from({length: cols * ((h >> 1) + 1)}, random);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = (y * w + x) * 4, dx = 2 * x / w - 1, dy = 2 * y / h - 1;
    let gray = .2126 * data[k] + .7152 * data[k + 1] + .0722 * data[k + 2];
    gray = (24 + gray * .87) * (1 - .17 * (dx * dx + dy * dy) ** 1.5 / 2);
    gray += grain[(y >> 1) * cols + (x >> 1)] * 14 + random() * 9;
    data[k] = gray + 5; data[k + 1] = gray; data[k + 2] = gray - 5;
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

async function printStrip(format, shots) {
  await document.fonts.load('46px "Neka Laurent"').catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = format.width; canvas.height = format.height;
  const context = canvas.getContext('2d');
  context.fillStyle = paper(format);
  context.fillRect(0, 0, format.width, format.height);
  context.fillStyle = '#F9F7F1';
  for (const [x, y, w, h] of holes(format)) {
    context.beginPath();
    context.moveTo(x + 8, y);
    context.arcTo(x + w, y, x + w, y + h, 8);
    context.arcTo(x + w, y + h, x, y + h, 8);
    context.arcTo(x, y + h, x, y, 8);
    context.arcTo(x, y, x + w, y, 8);
    context.fill();
  }
  shots.forEach((shot, i) => {
    vintage(shot.getContext('2d'), shot.width, shot.height);
    context.drawImage(shot, format.photos[i][0], format.photos[i][1]);
  });
  context.textAlign = 'center';
  context.fillStyle = format.film ? '#D4AF7F' : '#2C3E50';
  context.font = '46px "Neka Laurent", serif';
  context.fillText('Ainhoa & Borja', format.width / 2, format.text);
  context.font = '500 21px Montserrat, sans-serif';
  context.fillText('2027.06.19', format.width / 2, format.text + 42);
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
        <div class="cabina-visor"><p role="status"></p><div class="cabina-pilotos" aria-hidden="true"></div></div>
      </div>
      <i class="cabina-luz" aria-hidden="true"></i>
      <div class="cabina-cortina"><i></i><i></i><p class="cabina-cartel" role="status">Elegid la tira y pasad a la cabina.</p></div>
    </div>
    <div class="cabina-mandos">
      <fieldset><legend>Elegid vuestra tira</legend><div class="cabina-formatos">${formats.map((format, i) => `
        <label><input type="radio" name="formato" value="${format.id}"${i ? '' : ' checked'}><span class="cabina-tecla">${thumbnail(format)}<b>${format.name}</b><small>${format.count}</small></span></label>`).join('')}
      </div></fieldset>
      <button type="button" class="cabina-boton"><i aria-hidden="true"></i><span>Pasad a la cabina</span></button>
      <p class="cabina-placa">Las imágenes se procesan en este dispositivo y no se suben a ningún servidor.</p>
    </div>
    <div class="cabina-bandeja" hidden>
      <div class="cabina-salida"><p role="status"></p><div class="cabina-ranura" aria-hidden="true"></div></div>
      <div class="cabina-caida"><img alt=""></div>
      <div class="cabina-guardar"></div>
    </div>
  </section>
  <div class="cabina-flash" aria-hidden="true"></div>`;

  const $ = selector => host.querySelector(selector);
  const cabin = $('.cabina'), video = $('video'), status = $('.cabina-visor p'), sign = $('.cabina-cartel'), lamps = $('.cabina-pilotos'), counter = $('.cabina-cuenta');
  const button = $('.cabina-boton'), label = button.querySelector('span'), fieldset = $('fieldset'), tray = $('.cabina-bandeja'), strip = tray.querySelector('img'), save = $('.cabina-guardar'), outlet = $('.cabina-salida p');
  let format = formats[0], camera, stripUrl;

  function setState(state, message, action) {
    cabin.dataset.state = state;
    const busy = state === 'abriendo' || state === 'posando' || state === 'revelando';
    button.disabled = fieldset.disabled = busy;
    $('.cabina-libre span').textContent = state === 'fuera' ? 'Libre' : 'Ocupado';
    // Con la cortina cerrada no se ve la pantalla: el mensaje va en el cartel colgado.
    (state === 'fuera' ? sign : status).textContent = message;
    if (action) label.textContent = action;
  }
  function setFormat() {
    format = formats.find(({id}) => id === $('input:checked').value);
    const [, , w, h] = format.photos[0];
    $('.cabina-encuadre').style.setProperty('--proporcion', w / h);
    lamps.innerHTML = '<i></i>'.repeat(format.photos.length);
  }
  // Con la bandeja abierta, lo que queda detrás no se puede pulsar ni leer.
  function openTray(open) {
    tray.hidden = !open;
    $('.cabina-hueco').inert = $('.cabina-mandos').inert = open;
  }
  function clearStrip() {
    openTray(false);
    strip.removeAttribute('src');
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
      for (const photo of format.photos) {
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
        status.textContent = `Fotografía ${shots.length} de ${format.photos.length}`;
      }
      await wait(600);
      if (!host.isConnected) return;
      setState('revelando', 'Revelando tu tira…');
      const blob = await printStrip(format, shots);
      if (!host.isConnected) return;
      await deliver(blob);
    } catch {
      if (host.isConnected) leave('La sesión se ha interrumpido. Vuelve a abrir la cámara.');
    }
  }

  async function deliver(blob) {
    stripUrl = URL.createObjectURL(blob);
    strip.src = stripUrl;
    strip.alt = 'Tira de fotografías en blanco y negro';
    await strip.decode();
    openTray(true);
    outlet.textContent = 'Revelando tu tira…';
    if (!calm()) {
      // Baja a tirones, como el papel que empuja la máquina.
      await strip.animate([
        {transform: 'translateY(-101%)'}, {transform: 'translateY(-72%)', offset: .25}, {transform: 'translateY(-70%)', offset: .34},
        {transform: 'translateY(-38%)', offset: .58}, {transform: 'translateY(-36%)', offset: .67}, {transform: 'none'},
      ], {duration: 3200, easing: 'ease-in-out'}).finished;
      if (!host.isConnected) return;
    }
    const file = new File([blob], `ainhoa-borja-fotomaton-${format.id}.png`, {type: 'image/png'});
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

  fieldset.addEventListener('change', setFormat);
  button.addEventListener('click', () => camera?.active ? shoot() : enter());
  $('.cabina-cortina').addEventListener('click', () => { if (cabin.dataset.state === 'fuera') enter(); });
  setFormat();
}
