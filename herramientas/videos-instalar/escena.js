// Dibuja el vídeo: render(t) coloca toda la escena en el segundo t.
const q = new URLSearchParams(location.search);
const version = q.get('version') || 'iphone-27'; // iphone-27, iphone-26, iphone-18, android
const idioma = q.get('idioma') || 'es';
const T = TEXTOS[idioma];
const android = version === 'android';
document.documentElement.lang = idioma;
const $ = s => document.querySelector(s);

const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const I = {
  compartir: svg('<path d="M12 15V3M8.3 6.5 12 2.8l3.7 3.7M8 9.5H6.5A1.5 1.5 0 0 0 5 11v8.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V11a1.5 1.5 0 0 0-1.5-1.5H16"/>'),
  menu: svg('<rect x="5" y="4" width="14" height="8" rx="2"/><path d="M5 16h14M5 20h9"/>'),
  puntos: svg('<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></g>'),
  puntosV: svg('<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g>'),
  atras: svg('<path d="m14.5 5-7 7 7 7"/>'), adelante: svg('<path d="m9.5 5 7 7-7 7"/>'),
  recargar: svg('<path d="M19 12a7 7 0 1 1-2.5-5.4M17 2.5v4.3h-4.3"/>'),
  mas: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  x: svg('<path d="m5 5 14 14M19 5 5 19"/>'),
  libro: svg('<path d="M12 6c-2-1.7-5-2-8-1.5V18c3-.5 6-.2 8 1.5 2-1.7 5-2 8-1.5V4.5C17 4 14 4.3 12 6v13.5"/>'),
  pestanas: svg('<rect x="4" y="8" width="12" height="12" rx="2.5"/><path d="M8 5.5A2 2 0 0 1 10 4h8a2 2 0 0 1 2 2v8a2 2 0 0 1-1.5 2"/>'),
  bajar: svg('<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>'),
  enlace: svg('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>')
};
const gris = (ancho, extra = '') => `<div class="op">${extra}<span class="gris" style="width:${ancho}px"></span></div>`;
const cuad = '<span class="cuad"></span>';
const web = 'ainhoaetaborja.es';
const icono = '/public/ab-192.png';

const pagina = `<div class="pagina" style="padding-top:${android ? 124 : 78}px"><img class="logo" src="/public/logo-ab.png"><h2>Ainhoa &amp; Borja</h2>
  <img class="foto" src="/public/historia/fotos/mar.webp"><p>${idioma === 'eu' ? '2027ko ekainaren 19a' : '19 de junio de 2027'}</p></div>`;
const inicio = `<div class="capa inicio" id="inicio" style="background-image:url(/public/historia/fotos/atardecer.webp)"><div class="rejilla">
  ${'<i></i>'.repeat(9)}<div class="ab" id="t-abrir"><img src="${icono}">A&amp;B</div>${'<i></i>'.repeat(2)}</div></div>
  <div class="capa app" id="app"><img class="logo" src="/public/logo-ab.png"><img class="cap" src="capturas/app-${android ? 'android' : 'iphone'}-${idioma}.png"></div>`;

const barraNueva = `<div class="barra"><div class="vidrio bola">${I.atras}</div>
  <div class="vidrio dir"><span class="ic" id="t-menu27" style="margin-left:-6px">${I.menu}</span>${web}<span>${I.recargar}</span></div>
  <div class="vidrio bola" id="t-menu26">${I.puntos}</div></div>`;
const barraVieja = `<div class="barra18"><div class="dir">${web}</div><div class="fila"><span class="ic">${I.atras}</span><span class="ic">${I.adelante}</span>
  <span class="ic" id="t-barra18">${I.compartir}</span><span class="ic">${I.libro}</span><span class="ic">${I.pestanas}</span></div></div>`;

const pantallaIphone = `${pagina}${version === 'iphone-18' ? barraVieja : barraNueva}<div class="capa velo" id="velo"></div>
  <div class="menu" id="menu" style="bottom:98px;${version === 'iphone-26' ? 'right:20px;transform-origin:90% 100%' : 'left:62px;transform-origin:10% 100%'}">
    <div class="op" id="t-compartir">${I.compartir}Compartir</div>${gris(130, cuad)}${gris(100, cuad)}<hr>${gris(145, cuad)}${gris(112, cuad)}</div>
  <div class="hoja" id="hoja" style="height:660px"><div class="cab"><img src="${icono}"><div><b>Ainhoa &amp; Borja</b><small>${web}</small></div></div>
    <div id="rollo"><div class="circulos">${'<i></i>'.repeat(5)}</div><div class="circulos" style="padding-top:4px">${'<i></i>'.repeat(5)}</div>
    <div class="lista">${gris(90, cuad)}${gris(150, cuad)}${gris(118, cuad)}</div>
    <div class="lista">${gris(125, cuad)}${gris(160, cuad)}<div class="op" id="t-anadir">${I.mas}Añadir a pantalla de inicio</div>${gris(105, cuad)}${gris(140, cuad)}</div>
    <div class="lista">${gris(120)}${gris(120)}</div></div></div>
  <div class="hoja dialogo" id="dialogo" style="height:800px"><div class="barra-t"><span class="x">${I.x}</span>Añadir a pantalla de inicio<span class="azul" id="t-confirmar">Añadir</span></div>
    <div class="ficha"><img src="${icono}"><div><b>A&amp;B</b><span>https://www.${web}</span></div></div>
    <div class="app-web" id="app-web">Abrir como app web<span class="inter"></span></div></div>${inicio}`;

const pantallaAndroid = `${pagina}<div class="estado-f capa" style="height:40px;background:#eef0f4"></div>
  <div class="chrome"><div class="url">${web}</div><span class="pest"></span><span class="ic" id="t-menuAndroid">${I.puntosV}</span></div>
  <div class="capa velo" id="velo"></div>
  <div class="menu" id="menu" style="top:46px;right:8px;transform-origin:95% 0">${gris(120)}${gris(165)}${gris(140)}<hr>${gris(95)}${gris(150)}<hr>${gris(110)}
    <div class="op" id="t-opcion">Instalar y crear acceso directo</div>${gris(130)}${gris(85)}</div>
  <div class="hoja" id="hoja" style="height:318px;padding-top:8px"><div class="cab" style="background:none;border:0"><img src="${icono}"><div><b>Ainhoa &amp; Borja</b><small>${web}</small></div></div>
    <div class="eleg" id="t-instalar">${I.bajar}<b>Instalar</b></div><div class="eleg">${I.enlace}<b style="font-weight:500">Crear acceso directo</b></div></div>
  <div class="aviso" id="dialogo"><h3>Instalar aplicación</h3><div class="l"><img src="${icono}"><div>Ainhoa &amp; Borja<small>${web}</small></div></div>
    <div class="b"><span>Cancelar</span><span class="azul" id="t-confirmarA">Instalar</span></div></div>${inicio}`;

document.body.classList.add(android ? 'android' : 'iphone', version === 'iphone-18' ? 'v18' : 'v');
$('#pantalla').innerHTML = (android ? pantallaAndroid : pantallaIphone) + `<div class="estado" id="estado">9:41</div><div class="isla"></div>`;
$('#portada').innerHTML = `<h1>${T.titulo}</h1><p style="margin:14px 0 46px">${T.en[android ? 'android' : 'iphone']}</p>
  <img class="foto" src="/public/historia/fotos/faro.webp" style="height:1120px">`;
$('#despedida').innerHTML = `<h1 style="font-size:130px;margin-bottom:44px">${T.listo}</h1>
  <img class="foto" src="/public/historia/fotos/pagaigoikoa.webp" style="width:760px"><p style="margin-top:52px">${T.fin}</p>`;

// Guion: cada paso dura `dura` segundos y toca los botones en los momentos indicados.
const A = { arriba: 0, abajo: 1 };
const PASOS = {
  menu27: { cam: A.abajo, toques: [['#t-menu27', 3.6]], dura: 4.6 },
  menu26: { cam: A.abajo, toques: [['#t-menu26', 3.6]], dura: 4.6 },
  barra18: { cam: A.abajo, toques: [['#t-barra18', 3.3]], dura: 4.3 },
  compartir: { cam: A.abajo, toques: [['#t-compartir', 2.6]], dura: 3.6 },
  anadir: { cam: A.abajo, espera: 2.1, toques: [['#t-anadir', 4.2]], dura: 5.2 },
  confirmar: { cam: A.arriba, antes: ['#app-web', .8, 2.5], espera: 2.7, toques: [['#t-confirmar', 4.2]], dura: 5.2 },
  confirmar18: { cam: A.arriba, toques: [['#t-confirmar', 2.8]], dura: 3.8 },
  menuAndroid: { cam: A.arriba, toques: [['#t-menuAndroid', 3.2]], dura: 4.2 },
  opcion: { cam: A.arriba, toques: [['#t-opcion', 3.6]], dura: 4.6 },
  instalar: { cam: A.abajo, toques: [['#t-instalar', 2.5], ['#t-confirmarA', 4.7]], dura: 5.7 },
  abrir: { cam: A.arriba, toques: [['#t-abrir', 2.6]], dura: 5.6 }
};
const guion = {
  'iphone-27': ['menu27', 'compartir', 'anadir', 'confirmar', 'abrir'],
  'iphone-26': ['menu26', 'compartir', 'anadir', 'confirmar', 'abrir'],
  'iphone-18': ['barra18', 'anadir', 'confirmar18', 'abrir'],
  android: ['menuAndroid', 'opcion', 'instalar', 'abrir']
}[version];
const INTRO = 3.4, FIN = 4;
let reloj = INTRO;
const pasos = guion.map((clave, i) => {
  const paso = { ...PASOS[clave], clave, n: i + 1, t0: reloj, frase: T[clave][0], nota: T[clave][1] || '' };
  reloj += paso.dura;
  return paso;
});
const total = reloj + FIN;
const toque = sel => { for (const p of pasos) for (const [s, u] of p.toques) if (s === sel) return p.t0 + u; return -9; };

const limita = x => Math.max(0, Math.min(1, x));
const suave = x => x * x * (3 - 2 * x);
const sale = x => 1 - Math.pow(1 - x, 3);
const entre = (t, desde, dura) => limita((t - desde) / dura);
const mezcla = (a, b, x) => a + (b - a) * x;

const ANCHO = android ? 412 : 402, ALTO = android ? 892 : 874, ESCALA = 2.06;
const FONDOS = ['#A3BFD9', '#B7C8BE', '#E9D6B5', '#A3BFD9', '#B7C8BE'];
Object.assign($('#movil').style, { width: ANCHO + 18 + 'px', height: ALTO + 18 + 'px' });
const camY = c => c === A.arriba ? 545 : 1846 - (ALTO + 18) * ESCALA;

function rect(sel) {
  const r = $(sel).getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}
const muestra = (sel, op) => { const e = $(sel); e.style.opacity = op; e.style.visibility = op > .001 ? 'visible' : 'hidden'; };

function render(t) {
  // Telón: se abre al principio y se cierra al final para que el vídeo enlace consigo mismo.
  const telon = suave(entre(t, .15, .95)) * (1 - suave(entre(t, total - .85, .8)));
  $('#telon-i').style.transform = `translateX(${-101 * telon}%)`;
  $('#telon-d').style.transform = `translateX(${101 * telon}%)`;
  const paso = pasos.filter(p => t >= p.t0 - .001).pop() || pasos[0];
  const u = t - paso.t0, i = paso.n - 1, previo = pasos[i - 1];
  $('#portada').style.transform = `translateY(${-100 * suave(entre(t, INTRO - .5, .7))}%)`;
  $('#despedida').style.transform = `translateY(${100 * (1 - suave(entre(t, reloj - .3, .7)))}%)`;

  // Rótulo
  $('#escenario').style.background = FONDOS[i];
  $('#paso').textContent = T.paso(paso.n, pasos.length);
  if ($('#frase').dataset.clave !== paso.clave) {
    $('#frase').dataset.clave = paso.clave;
    $('#frase').innerHTML = paso.frase;
    $('#nota').innerHTML = paso.nota.replace('{compartir}', I.compartir);
    $('#nota').style.display = paso.nota ? '' : 'none';
  }
  const entra = i ? sale(entre(u, 0, .45)) : 1;
  $('#texto').style.opacity = entra;
  $('#texto').style.transform = `translateY(${26 * (1 - entra)}px)`;

  // Móvil
  const y = mezcla(camY(previo ? previo.cam : paso.cam), camY(paso.cam), suave(entre(u, 0, .7)));
  $('#movil').style.transform = `translate(${-(ANCHO + 18) * ESCALA / 2}px,${y}px) scale(${ESCALA})`;

  const abre = (sel, dura = .5) => sale(entre(t, toque(sel) + .18, dura));
  const tMenu = android ? '#t-menuAndroid' : version === 'iphone-27' ? '#t-menu27' : '#t-menu26';
  const tHoja = android ? '#t-opcion' : version === 'iphone-18' ? '#t-barra18' : '#t-compartir';
  const tDialogo = android ? '#t-instalar' : '#t-anadir', tInicio = android ? '#t-confirmarA' : '#t-confirmar';
  const hoja = abre(tHoja), dialogo = abre(tDialogo), enInicio = abre(tInicio, .6);
  const menu = version === 'iphone-18' ? 0 : abre(tMenu, .4) * (1 - entre(t, toque(tHoja) + .15, .2));
  muestra('#menu', menu); $('#menu').style.transform = `scale(${mezcla(.6, 1, menu)})`;
  muestra('#velo', Math.max(menu * .12, hoja * .38));
  $('#hoja').style.transform = `translateY(${100 * (1 - hoja) + (android ? 100 * dialogo : 0)}%)`;
  if (android) { muestra('#dialogo', dialogo); $('#dialogo').style.transform = `scale(${mezcla(.9, 1, dialogo)})`; }
  else {
    $('#dialogo').style.transform = `translateY(${100 * (1 - dialogo)}%)`;
    const p = pasos.find(x => x.clave === 'anadir');
    $('#rollo').style.transform = `translateY(${-190 * suave(entre(t, p.t0 + .8, 1.1))}px)`;
  }
  muestra('#inicio', enInicio);
  const pop = entre(t, toque(tInicio) + .7, .6);
  $('#t-abrir').style.transform = `scale(${pop ? 1 + Math.sin(pop * Math.PI) * .18 * (1 - pop) - Math.pow(1 - pop, 3) : 0})`;
  const app = suave(entre(t, toque('#t-abrir') + .15, .55));
  muestra('#app', limita(app * 5));
  const cx = 27 + (ANCHO - 54) * .375, cy = 84 + 2 * 90 + 31;
  Object.assign($('#app').style, { transformOrigin: `${cx / ANCHO * 100}% ${cy / ALTO * 100}%`, transform: `scale(${mezcla(.15, 1, app)})`, borderRadius: mezcla(130, 40, app) + 'px' });
  $('#app .cap').style.opacity = entre(t, toque('#t-abrir') + 1, .5);
  $('#estado').style.color = enInicio > .5 && app < .5 ? '#fff' : '#16202a';

  // Señal sobre el botón que hay que tocar
  let senal = null, objetivo = null, cuando = 0, desde = paso.espera || .9;
  if (paso.antes && u < paso.antes[2]) { objetivo = paso.antes[0]; desde = paso.antes[1]; cuando = paso.antes[2]; }
  else for (const [sel, tt] of paso.toques) {
    if (u < tt + .6) { objetivo = sel; cuando = tt; break; }
    desde = tt + 1.0;
  }
  if (objetivo && u > desde - .1) senal = rect(objetivo);
  const toca = paso.toques.find(([s]) => s === objetivo);
  if (senal) {
    const pulso = 5 * Math.sin((u - desde) * 6), m = 10 + pulso;
    const op = entre(u, desde, .25) * (1 - entre(u, cuando - (toca ? 0 : .2), .2));
    muestra('#aro', op);
    Object.assign($('#aro').style, { left: senal.x - m + 'px', top: senal.y - m + 'px', width: senal.w + 2 * m + 'px', height: senal.h + 2 * m + 'px',
      borderRadius: Math.min(44, (senal.h + 2 * m) / 2) + 'px' });
  } else muestra('#aro', 0);
  if (senal && toca) {
    const ll = sale(entre(u, cuando - .8, .6)), px = senal.x + senal.w * (senal.w > 400 ? .82 : .5), py = senal.y + senal.h / 2;
    const pulsa = 1 - .24 * Math.sin(Math.PI * entre(u, cuando - .12, .3));
    muestra('#dedo', ll * (1 - entre(u, cuando + .2, .2)));
    $('#dedo').style.left = px + 130 * (1 - ll) + 'px'; $('#dedo').style.top = py + 170 * (1 - ll) + 'px';
    $('#dedo').style.transform = `scale(${pulsa})`;
    const o = entre(u, cuando, .5);
    muestra('#onda', o > 0 ? 1 - o : 0);
    $('#onda').style.left = px + 'px'; $('#onda').style.top = py + 'px';
    $('#onda').style.transform = `scale(${1 + 1.6 * o})`;
  } else { muestra('#dedo', 0); muestra('#onda', 0); }
}
window.video = { total, pasos: pasos.map(p => +p.t0.toFixed(2)), render };
render(+q.get('t') || 0);
