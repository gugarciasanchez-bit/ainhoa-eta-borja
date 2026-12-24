// Genera los vídeos de instalación en public/videos/instalar/.
// Uso: npm install && node generar.js [--prueba]   (--prueba solo saca fotogramas sueltos en /tmp)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path');

const raiz = path.resolve(__dirname, '../..');
const salida = path.join(raiz, 'public/videos/instalar');
const prueba = process.argv.includes('--prueba');
const FPS = 30, EN_PARALELO = 4;
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4' };

const servidor = base => new Promise(listo => {
  const s = http.createServer((req, res) => {
    const ruta = path.join(base, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const archivo = ruta.endsWith('/') ? ruta + 'index.html' : ruta;
    fs.readFile(archivo, (error, datos) => {
      if (error) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] || 'application/octet-stream' });
      res.end(datos);
    });
  }).listen(0, '127.0.0.1', () => listo({ url: `http://127.0.0.1:${s.address().port}`, cerrar: () => s.close() }));
});

// La portada real de la web, tal y como se ve en la app, para el último paso.
async function capturas(navegador) {
  const web = await servidor(path.join(raiz, 'public'));
  const fuente = fs.readFileSync(path.join(__dirname, 'node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2')).toString('base64');
  fs.mkdirSync(path.join(__dirname, 'capturas'), { recursive: true });
  for (const [movil, width, height] of [['iphone', 402, 820], ['android', 412, 852]]) for (const idioma of ['es', 'eu']) {
    const contexto = await navegador.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await contexto.addInitScript(l => localStorage.setItem('ab-language', l), idioma);
    const pagina = await contexto.newPage();
    await pagina.route('**/fonts.googleapis.com/**', r => r.abort());
    await pagina.goto(web.url + '/?vista-previa');
    // Sin la cuenta atrás, que quedaría desfasada dentro del vídeo.
    await pagina.addStyleTag({ content: `@font-face{font-family:Montserrat;font-weight:100 900;src:url(data:font/woff2;base64,${fuente})}.cover-bottom{visibility:hidden}` });
    await pagina.waitForTimeout(4000);
    await pagina.screenshot({ path: path.join(__dirname, `capturas/app-${movil}-${idioma}.png`) });
    await contexto.close();
  }
  web.cerrar();
}

async function graba(navegador, url, version, idioma) {
  const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
  pagina.on('pageerror', e => { throw e; });
  await pagina.goto(`${url}/herramientas/videos-instalar/escena.html?version=${version}&idioma=${idioma}`, { waitUntil: 'networkidle' });
  await pagina.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); });
  const info = await pagina.evaluate(() => ({ total: video.total, pasos: video.pasos }));
  const foto = async (t, opciones) => { await pagina.evaluate(x => video.render(x), t); return pagina.screenshot(opciones); };
  const nombre = `${version}-${idioma}`;
  if (prueba) {
    const momentos = [2, ...info.pasos.flatMap((p, i) => [p + 1.4, (info.pasos[i + 1] || info.total - 4) - 1.1]), info.total - 2];
    for (const [i, t] of momentos.entries()) await foto(t, { path: `/tmp/prueba/${nombre}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 80 });
  } else {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-profile:v', 'high',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', path.join(salida, nombre + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    const fin = new Promise((bien, mal) => ff.on('close', c => c ? mal(new Error('ffmpeg ' + c)) : bien()));
    let datos, antes;
    for (let i = 0; i < Math.round(info.total * FPS); i++) {
      // Si la escena no ha cambiado desde el fotograma anterior, se reutiliza.
      const ahora = await pagina.evaluate(x => { video.render(x); return document.body.outerHTML; }, i / FPS);
      if (ahora !== antes) datos = await pagina.screenshot({ type: 'jpeg', quality: 93 });
      antes = ahora;
      if (!ff.stdin.write(datos)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await fin;
    await foto(2, { path: path.join(salida, nombre + '.jpg'), type: 'jpeg', quality: 78 });
  }
  await pagina.close();
  console.log(nombre, info.total.toFixed(1) + ' s', 'pasos:', JSON.stringify(info.pasos));
}

(async () => {
  fs.mkdirSync(prueba ? '/tmp/prueba' : salida, { recursive: true });
  const navegador = await chromium.launch();
  await capturas(navegador);
  const s = await servidor(raiz);
  const cola = ['iphone-27', 'iphone-26', 'iphone-18', 'android'].flatMap(v => ['es', 'eu'].map(i => [v, i]));
  await Promise.all(Array.from({ length: EN_PARALELO }, async () => { while (cola.length) await graba(navegador, s.url, ...cola.shift()); }));
  s.cerrar();
  await navegador.close();
})();
