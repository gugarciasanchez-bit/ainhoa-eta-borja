// Fotos para reels: fotos verticales 9:16 (1080×1920) con los textos de la boda y un filtro. No salen del dispositivo.
// Instagram tapa la parte de arriba y la de abajo de un reel: los textos van siempre entre y=250 y y=1580.
const W = 1080, H = 1920;
const midnight = '#2C3E50', gold = '#D4AF7F', ivory = '#F9F7F1';
const display = '"Neka Laurent", serif', hand = 'Zeyada, cursive', body = 'Montserrat, sans-serif';

// Filtros de carrete. Los aplica `createFilm` (WebGL), igual en la cámara en directo que en la foto guardada:
//   exposure y sat: luz y saturación; curve: contraste en S; fade: negros lavados del papel (color);
//   shadow: color que se suma a las sombras; high: color por el que se multiplican las luces;
//   halo: resplandor rojizo alrededor de las luces; leak: luz que se cuela por un lado (color);
//   soft: suavidad de la lente; vignette: esquinas oscuras; grain: grano.
const filters = [
  {id: 'natural', name: 'Natural', plain: true},
  {id: 'dorado', name: 'Dorado', exposure: 1.1, sat: 1.12, curve: .55, fade: [.085, .05, .03], shadow: [.05, .012, -.03], high: [1.05, .925, .74], halo: .5, leak: [.62, .24, .05], soft: .45, vignette: .34, grain: .1},
  {id: 'salvia', name: 'Salvia', exposure: 1.08, sat: .82, curve: .5, fade: [.045, .085, .075], shadow: [-.03, .04, .025], high: [1, .99, .84], halo: .3, leak: [.1, .16, .06], soft: .45, vignette: .3, grain: .105},
  {id: 'marfil', name: 'Marfil', exposure: 1.24, sat: .74, curve: .22, fade: [.15, .115, .115], shadow: [.035, .005, .02], high: [1, .945, .87], halo: .45, leak: [.36, .17, .12], soft: .6, vignette: .14, grain: .085},
  {id: 'medianoche', name: 'Medianoche', exposure: 1.04, sat: .9, curve: .75, fade: [.02, .06, .095], shadow: [-.045, .02, .075], high: [1, .97, .9], halo: 1, leak: [.05, .08, .2], soft: .4, vignette: .46, grain: .125},
  {id: 'vintage', name: 'Vintage', exposure: 1.06, sat: 0, curve: .7, fade: [.085, .08, .07], shadow: [0, 0, 0], high: [1, .975, .925], halo: .15, leak: [0, 0, 0], soft: .45, vignette: .42, grain: .17},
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
  {id: 'fiesta', name: 'Fiesta', draw(c) {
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
    write(c, tr('Que no pare', 'Jarrai dezala'), W / 2, 1382, {size: 130, max: 820});
    write(c, tr('la fiesta', 'festak'), W / 2, 1510, {size: 130, max: 820});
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
const sourceSize = source => [source.videoWidth || source.width, source.videoHeight || source.height];

// `view`: centro (0 a 1) y ampliación. Con zoom 1 la foto cubre justo el 9:16. `crop` va en partes de la imagen.
function frame(source, view) {
  const [sw, sh] = sourceSize(source), scale = Math.max(W / sw, H / sh) * view.zoom;
  const w = W / scale / sw, h = H / scale / sh;
  view.x = Math.min(1 - w / 2, Math.max(w / 2, view.x));
  view.y = Math.min(1 - h / 2, Math.max(h / 2, view.y));
  return {scale, sw, sh, crop: [view.x - w / 2, view.y - h / 2, w, h]};
}
function paint(canvas, source, view) {
  const {crop: [x, y, w, h], sw, sh} = frame(source, view);
  canvas.getContext('2d').drawImage(source, x * sw, y * sh, w * sw, h * sh, 0, 0, canvas.width, canvas.height);
}
const newCanvas = (w = W, h = H) => Object.assign(document.createElement('canvas'), {width: w, height: h});

/* ---------- Revelado ---------- */
const vertex = `attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const uniforms = ['main', 'more', 'fade', 'shadow', 'high', 'leak'];
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform vec4 crop;
uniform float mirrored, seed, cut, side;
${['a', 'b'].map(f => uniforms.map(name => `uniform vec4 ${f}_${name};`).join(' ')).join('\n')}
const vec3 grey = vec3(.2126, .7152, .0722);
vec3 look(vec2 at) {
  at = clamp(at, 0., 1.);
  if (mirrored > .5) at.x = 1. - at.x;
  return texture2D(img, crop.xy + at * crop.zw).rgb;
}
float hash(vec2 q) {
  vec3 v = fract(vec3(q.xyx) * .1031);
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
vec3 film(vec4 m, vec4 more, vec3 fade, vec3 shadow, vec3 high, vec3 leak) {
  vec2 px = vec2(1. / 1080., 1. / 1920.);
  vec3 c = look(uv), near = vec3(0.);
  float glow = 0.;
  for (int i = 0; i < 8; i++) {
    float angle = float(i) * .7854 + .3;
    vec2 dir = vec2(cos(angle), sin(angle)) * px;
    near += look(uv + dir * 3.);
    vec3 mid = look(uv + dir * 16.), far = look(uv + dir * 38.);
    glow += smoothstep(.72, 1., dot(mid, grey)) * .65 + smoothstep(.72, 1., dot(far, grey)) * .35;
  }
  c = mix(c, near / 8., more.x) * m.x;
  c = clamp(mix(vec3(dot(c, grey)), c, m.y), 0., 1.);
  c = mix(c, c * c * (3. - 2. * c), m.z);
  float l = dot(c, grey);
  c += shadow * (1. - l) * (1. - l);
  c *= mix(vec3(1.), high, smoothstep(.1, .9, l));
  // El halo se nota donde la luz roza algo más oscuro.
  float halo = glow / 8. * more.w * (1. - smoothstep(.55, .95, l));
  c = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(halo * mix(vec3(.5), vec3(.62, .2, .07), step(.01, m.y)), 0., 1.));
  float edge = uv.x + .1 * sin(uv.y * 4.2 + 1.1) + .05 * sin(uv.y * 9.1) - .12;
  float burn = pow(clamp((edge - .42) / .58, 0., 1.), 2.4) * (.55 + .45 * sin(uv.y * 2.6 + .5));
  c = 1. - (1. - c) * (1. - leak * clamp(burn, 0., 1.));
  vec2 d = uv * 2. - 1.;
  c *= 1. - more.y * smoothstep(.35, 2., dot(d, d));
  c = fade + c * (vec3(.975) - fade);
  vec2 q = uv * vec2(1080., 1920.);
  float speck = noise(q / 2.1 + seed) * .65 + noise(q / 4.3 + seed * 1.7) * .35 - .5;
  l = dot(c, grey);
  return c + speck * 2. * more.z * (1. - .55 * abs(2. * l - .9));
}
void main() {
  bool second = side > 0. ? uv.x > 1. - cut : uv.x < cut;
  vec4 m = second ? b_main : a_main;
  if (m.w > .5) { gl_FragColor = vec4(look(uv), 1.); return; }
  vec3 c = second ? film(m, b_more, b_fade.rgb, b_shadow.rgb, b_high.rgb, b_leak.rgb)
                  : film(m, a_more, a_fade.rgb, a_shadow.rgb, a_high.rgb, a_leak.rgb);
  gl_FragColor = vec4(clamp(c, 0., 1.), 1.);
}`;

function createFilm(canvas) {
  const gl = canvas.getContext('webgl', {alpha: false, antialias: false, depth: false});
  if (!gl) return null;
  let at;
  function setup() {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    const places = {};
    at = name => places[name] ??= gl.getUniformLocation(program, name);
    return true;
  }
  if (!setup()) return null;
  function load(letter, f) {
    const values = f.plain ? {main: [1, 1, 0, 1]} : {
      main: [f.exposure, f.sat, f.curve, 0], more: [f.soft, f.vignette, f.grain, f.halo],
      fade: [...f.fade, 0], shadow: [...f.shadow, 0], high: [...f.high, 0], leak: [...f.leak, 0]};
    for (const [name, value] of Object.entries(values)) gl.uniform4fv(at(`${letter}_${name}`), value);
  }
  canvas.addEventListener('webglcontextlost', event => event.preventDefault());
  return {
    onRestore(redraw) { canvas.addEventListener('webglcontextrestored', () => { setup(); redraw(); }); },
    upload(source) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source); },
    // `next` entra por la derecha (step 1) o por la izquierda (step -1) hasta ocupar la parte `part`.
    draw({crop, mirrored, seed, filter, next, step = 1, part = 0}) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform4fv(at('crop'), crop);
      gl.uniform1f(at('mirrored'), mirrored ? 1 : 0);
      gl.uniform1f(at('seed'), seed);
      gl.uniform1f(at('cut'), next ? part : -1);
      gl.uniform1f(at('side'), step);
      load('a', filter);
      load('b', next || filter);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}
// Las letras del diseño se cargan aquí: la hoja de estilos puede no haber llegado todavía.
const loadFont = (name, url) => new FontFace(name, `url(${url})`).load().then(face => document.fonts.add(face));

const icon = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  turn: '<path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5"/>',
  again: '<path d="M5 12a7 7 0 1 0 2.2-5.1L5 9M5 4v5h5"/>',
  save: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>',
};
const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[name]}</svg>`;

export function renderReels(host, onStream) {
  host.innerHTML = `
  <section class="reel" data-state="abriendo">
    <h1 class="reel-oculto">Fotos para reels</h1>
    <div class="reel-pantalla">
      <video muted playsinline></video>
      <canvas class="reel-foto" width="${W}" height="${H}"></canvas>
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
      <div class="reel-acciones" data-for="cerrada" hidden>
        <button type="button" data-do="camera">Abrir la cámara</button>
      </div>
      <div class="reel-acciones" data-for="abriendo"></div>
      <div class="reel-acciones" data-for="camara" hidden>
        <span class="reel-icono reel-hueco" aria-hidden="true"></span>
        <button type="button" data-do="shoot" class="reel-disparo" aria-label="Hacer la foto"><i></i></button>
        <button type="button" data-do="turn" class="reel-icono">${svg('turn')}<span>Girar</span></button>
      </div>
      <div class="reel-acciones" data-for="foto" hidden>
        <button type="button" data-do="again" class="reel-icono">${svg('again')}<span>Repetir</span></button>
        <button type="button" data-do="share" disabled>Guardar o compartir</button>
        <a class="reel-icono" data-do="save">${svg('save')}<span>Descargar</span></a>
      </div>
    </div>
    <div class="reel-flash" aria-hidden="true"></div>
  </section>`;

  const $ = selector => host.querySelector(selector);
  const root = $('.reel'), screen = $('.reel-pantalla'), video = $('video'), photo = $('.reel-foto'), overlay = $('.reel-diseno'), final = $('.reel-final');
  const notice = $('.reel-aviso'), share = $('[data-do=share]'), save = $('[data-do=save]');
  const film = createFilm(photo);
  const centred = () => ({x: .5, y: .5, zoom: 1});
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = () => root.dataset.state === 'camara', hasPhoto = () => root.dataset.state === 'foto';
  let design = designs[0], filter = filters[0], source, view = centred(), seed = 0;
  let camera, mirrored = false, facing = 'environment', file, finalUrl, job = 0, pending, hint;

  function setState(state, message = '') {
    root.dataset.state = state;
    root.classList.remove('reel-limpia');
    for (const row of host.querySelectorAll('.reel-acciones')) row.hidden = row.dataset.for !== state;
    notice.textContent = message;
    // Las indicaciones se van solas para dejar ver la foto.
    clearTimeout(hint);
    if (live() || hasPhoto()) hint = setTimeout(() => { notice.textContent = ''; }, 4500);
  }

  /* Pantalla: la cámara o la foto, reveladas con el filtro. Al deslizar se ven dos filtros a la vez. */
  function drawFilm() {
    if (!film) return;
    const image = live() ? video : source;
    if (!image || !sourceSize(image)[0]) return;
    film.draw({crop: frame(image, live() ? centred() : view).crop, mirrored: live() && mirrored, seed, filter, next: swipe?.filter, step: swipe?.step, part: swipe?.part});
  }
  let lastFrame = 0;
  function follow(now) {
    if (!host.isConnected || !live()) return;
    requestAnimationFrame(follow);
    // Unas 30 imágenes por segundo bastan y gastan menos batería.
    if (now - lastFrame < 28 || video.readyState < 2) return;
    lastFrame = now;
    seed = Math.random() * 90;
    film.upload(video);
    drawFilm();
  }
  function startLive() {
    // En directo se trabaja a menos tamaño; la foto se revela entera.
    if (!film) return;
    photo.width = 720; photo.height = 1280;
    if (video.readyState > 1) { film.upload(video); drawFilm(); }
    requestAnimationFrame(follow);
  }
  film?.onRestore(() => { if (source && hasPhoto()) film.upload(source); drawFilm(); });

  function showFilter() {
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
  function refresh() {
    job++;
    clearTimeout(pending);
    final.hidden = true;
    share.disabled = true;
    file = null;
    save.removeAttribute('href');
    if (hasPhoto()) pending = setTimeout(finish, 180);
  }
  async function finish() {
    if (swipe) return;
    const current = job, canvas = newCanvas(), context = canvas.getContext('2d');
    if (film) { drawFilm(); context.drawImage(photo, 0, 0); } else paint(canvas, source, view);
    context.drawImage(overlay, 0, 0);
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

  /* Deslizar: el filtro nuevo entra por el lado, siguiendo al dedo. */
  let swipe = null;
  function startSwipe() {
    swipe = {step: 0, part: 0};
    final.hidden = true;
  }
  function reveal(step, part) {
    if (swipe.step !== step) {
      swipe.step = step;
      swipe.filter = filters[(filters.indexOf(filter) + step + filters.length) % filters.length];
    }
    swipe.part = part;
    drawFilm();
  }
  async function endSwipe(change) {
    const mine = swipe, from = mine.part, to = change ? 1 : 0, time = 120 + 200 * Math.abs(to - from), start = performance.now();
    mine.settling = true;
    if (mine.step && !calm()) await new Promise(done => requestAnimationFrame(function move() {
      const t = Math.min(1, (performance.now() - start) / time);
      reveal(mine.step, from + (to - from) * (1 - (1 - t) ** 2));
      if (t < 1 && host.isConnected) requestAnimationFrame(move); else done();
    }));
    swipe = null;
    const changed = change && mine.filter;
    if (changed) { filter = mine.filter; showFilter(); }
    drawFilm();
    if (changed || !file) refresh();
    else final.hidden = false;
  }
  function changeFilter(step) {
    if (swipe || !film) return;
    startSwipe();
    reveal(step, 0);
    endSwipe(true);
  }

  /* Cámara */
  function stopCamera() {
    camera?.getTracks().forEach(track => track.stop());
    camera = null;
  }
  function showCamera() {
    setState('camara', 'Desliza para cambiar el filtro.');
    refresh();
    startLive();
  }
  let opening = false;
  async function openCamera() {
    if (opening) return;
    opening = true;
    stopCamera();
    if (!live()) setState('abriendo', 'Abriendo la cámara…');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: facing}, width: {ideal: 1920}, height: {ideal: 1080}}, audio: false});
      if (!host.isConnected) return stream.getTracks().forEach(track => track.stop());
      camera = stream;
      onStream(stream);
      video.srcObject = stream;
      // Los ordenadores no dicen hacia dónde mira la cámara: se trata como la de los selfis.
      mirrored = stream.getVideoTracks()[0].getSettings().facingMode !== 'environment';
      video.classList.toggle('reel-espejo', mirrored);
      await video.play();
      if (live()) refresh(); else showCamera();
    } catch {
      if (!host.isConnected) return;
      stopCamera();
      setState('cerrada', 'No se pudo abrir la cámara. Revisa los permisos y vuelve a intentarlo.');
    } finally { opening = false; }
  }
  function shoot() {
    if (!camera?.active || !video.videoWidth) return openCamera();
    const shot = newCanvas(), context = shot.getContext('2d');
    if (mirrored) { context.translate(W, 0); context.scale(-1, 1); }
    paint(shot, video, centred());
    source = shot;
    view = centred();
    if (!calm()) $('.reel-flash').animate([{opacity: 0}, {opacity: .9, offset: .15}, {opacity: 0}], {duration: 420, easing: 'ease-out'});
    setState('foto', 'Desliza para cambiar el filtro. Con dos dedos, mueve o amplía la foto.');
    if (film) { photo.width = W; photo.height = H; film.upload(shot); }
    drawFilm();
    refresh();
  }
  // Al volver de otra aplicación, el móvil puede haber cerrado la cámara.
  document.addEventListener('visibilitychange', function wake() {
    if (!host.isConnected) return document.removeEventListener('visibilitychange', wake);
    if (document.visibilityState === 'visible' && live() && !camera?.active) openCamera();
  });

  const actions = {
    camera: openCamera,
    shoot,
    turn: () => { facing = facing === 'user' ? 'environment' : 'user'; openCamera(); },
    again: () => { if (camera?.active) showCamera(); else openCamera(); },
    previous: () => changeFilter(-1),
    next: () => changeFilter(1),
    share: () => { if (file) navigator.share({files: [file]}).catch(() => {}); },
  };
  host.addEventListener('click', event => {
    actions[event.target.closest('button[data-do]')?.dataset.do]?.();
  });
  host.addEventListener('change', ({target}) => {
    if (target.name !== 'reel-texto') return;
    design = designs.find(({id}) => id === target.value);
    showDesign();
    target.closest('label').scrollIntoView({block: 'nearest', inline: 'center', behavior: 'smooth'});
    refresh();
  });

  /* Gestos. Un dedo desliza entre filtros y dos mueven y amplían la foto; un toque esconde los botones.
     Con ratón, la rueda amplía y, si está ampliada, arrastrar mueve la foto. */
  const fingers = new Map();
  let gesture = null;
  const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  function adjust(dx, dy, zoom = 1) {
    view.zoom = Math.min(4, Math.max(1, view.zoom * zoom));
    const {scale, sw, sh} = frame(source, view), unit = W / screen.clientWidth;
    view.x -= dx * unit / scale / sw;
    view.y -= dy * unit / scale / sh;
    drawFilm();
    refresh();
  }
  screen.addEventListener('pointerdown', event => {
    if (event.button || swipe?.settling || !(live() || hasPhoto())) return;
    fingers.set(event.pointerId, {x: event.clientX, y: event.clientY});
    screen.setPointerCapture(event.pointerId);
    if (fingers.size === 1) {
      const loose = hasPhoto() && event.pointerType === 'mouse' && view.zoom > 1.001;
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
      gesture.kind = gesture.drag === 'mover' ? 'mover' : film && Math.abs(dx) > Math.abs(dy) ? 'deslizar' : 'nada';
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

  if (!film) $('.reel-filtro').hidden = true;
  // Al salir de la página se suelta la memoria de la tarjeta gráfica.
  new MutationObserver((_, observer) => { if (!host.isConnected) { observer.disconnect(); film?.end(); } }).observe(document.querySelector('#app'), {childList: true});
  showFilter();
  openCamera();
  // Las letras y el logotipo tienen que estar antes de dibujar.
  Promise.allSettled([
    loadImage('/logo-ab.png').then(image => { logo = image; }),
    loadFont('Neka Laurent', '/fonts/neka-laurent.ttf'),
    loadFont('Zeyada', '/fonts/zeyada-latin.woff2'),
    document.fonts.load(`600 40px ${body}`),
  ]).then(() => {
    if (!host.isConnected) return;
    showDesign();
    refresh();
    // Montserrat viene de Google y puede tardar más: al llegar se vuelve a dibujar.
    document.fonts.addEventListener('loadingdone', function redraw() {
      if (!host.isConnected) return document.fonts.removeEventListener('loadingdone', redraw);
      showDesign();
      refresh();
    });
  });
}
