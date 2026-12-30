// El juego del ramo: teatrillo en 3D (Three.js, licencia MIT). Aquí están la escena y las reglas;
// los botones, los textos y la clasificación están en public/ramo.js.
import {
  AdditiveBlending, BoxGeometry, CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, DynamicDrawUsage, ExtrudeGeometry, Float32BufferAttribute,
  Group, HemisphereLight, IcosahedronGeometry, InstancedMesh, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, NoToneMapping, Object3D, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, RingGeometry, Scene, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {bakeTextures, createCaustics, fullscreen} from './texturas.js';
import {createFinish, createMirror, enrich, shared} from './luz.js';
import {bouquetGeometry, buildBride, buildGuest, glassGeometry, guestNames, heelGeometry} from './figuras.js';
import {createRules} from './reglas.js';

const {clamp, lerp} = MathUtils;
const REACH = 2.15, PLAYER_Z = 3.15, HANDS = 2.35, SURFACE = 0;
const STEP = {y: .82, z: -1.2};   // el pedestal de Ainhoa

// Calidad: todos los niveles llevan los mismos efectos. Lo que cambia es la resolución y el número de muestras;
// en el más bajo la oclusión se queda en la de las texturas y la del suelo.
const levels = [
  {pixels: 2.2e6, samples: 4, shadow: 2048, mirror: 640, ao: 10, fog: 14, bake: 512},
  {pixels: 1.25e6, samples: 4, shadow: 1024, mirror: 448, ao: 7, fog: 9, bake: 512},
  {pixels: .72e6, samples: 2, shadow: 1024, mirror: 320, ao: 5, fog: 6, bake: 256},
  {pixels: .42e6, samples: 0, shadow: 512, mirror: 224, ao: 0, fog: 5, bake: 256},
];

// Coordenadas de textura según hacia dónde mira cada cara, para que el dibujo tenga el mismo tamaño en todas las piezas
function boxUV(geometry, scale, turn = false) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry, p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const [u, v] = az >= ax && az >= ay ? [x, y] : ax >= ay ? [z, y] : [x, z];
    uv[i * 2] = (turn ? v : u) * scale; uv[i * 2 + 1] = (turn ? u : v) * scale;
  }
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return g;
}
const box = (w, h, d, x, y, z, scale = .5, angle = 0) => {
  const g = boxUV(new BoxGeometry(w, h, d), scale, h > w);
  if (angle) g.rotateZ(angle);
  return g.translate(x, y, z);
};

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

export async function createGame(canvas, {logoURL, onEvent = () => {}, level = 1, calm = false}) {
  const logo = await loadImage(logoURL);
  const renderer = new WebGLRenderer({canvas, antialias: false, alpha: false, powerPreference: 'high-performance'});
  if (!renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float')) { renderer.dispose(); throw new Error('webgl'); }
  renderer.toneMapping = NoToneMapping;   // el mapeo de tonos se hace al final, en luz.js
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor('#17222d');

  const uniforms = shared(), screen = fullscreen(renderer);
  let quality = clamp(level, 0, levels.length - 1);
  const baked = bakeTextures(renderer, screen, levels[quality].bake), {sets} = baked;
  const caustics = createCaustics(screen);
  uniforms.uCaustics.value = caustics.texture;
  uniforms.uNoise.value = baked.noise;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer), room = new RoomEnvironment(), environment = pmrem.fromScene(room, .04);
  room.dispose?.();
  scene.environment = environment.texture;
  scene.environmentIntensity = .34;

  const sun = new DirectionalLight('#fff0d2', 2.7);
  sun.position.set(-6.4, 9.4, 8.2);
  sun.target.position.set(0, 1.2, -.6);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {left: -5.6, right: 5.6, top: 6.2, bottom: -5.2, near: 2, far: 24});
  sun.shadow.radius = 3.2;
  sun.shadow.bias = -.0012;
  sun.shadow.normalBias = .03;
  const dusk = new DirectionalLight('#ffb878', 2.1);   // el atardecer, desde detrás: enciende bordes, velo y pétalos
  dusk.position.set(5.5, 5.2, -7);
  scene.add(sun, sun.target, dusk, new HemisphereLight('#cfe0ee', '#b9a988', .5));

  /* ---------- Materiales ---------- */
  const make = (kind, color, options = {}, light = {}) => {
    const set = sets[kind], {normalScale = kind === 'cloth' ? .4 : 1, ...rest} = options;
    const material = new MeshStandardMaterial({color, map: set.color, normalMap: set.normal, normalScale: new Vector2(normalScale, normalScale), roughnessMap: set.orm, aoMap: set.orm, roughness: 1, metalness: 0, ...rest});
    return enrich(material, uniforms, light);
  };
  const plain = (color, options = {}, light = {}) => enrich(new MeshStandardMaterial({color, roughness: .6, ...options}), uniforms, light);
  const skinLight = {scatter: .75, scatterColor: '#ff8a66', rim: .55};
  const m = {
    plaster: make('plaster', '#ffffff', {}, {rim: 0}), stone: make('stone', '#ffffff', {normalScale: 1.3}, {rim: 0}), timber: make('timber', '#ffffff', {}, {rim: .12}),
    roof: make('roof', '#ffffff', {normalScale: 1.4}, {rim: .15}), tiles: make('tiles', '#ffffff', {normalScale: .5}, {rim: 0, mirror: true}),
    grass: make('grass', '#ffffff', {}, {rim: 0}), hedge: make('hedge', '#ffffff', {}, {scatter: .5, scatterColor: '#c8e07a', rim: .35}),
    curtain: make('velvet', '#7d9c8f', {side: DoubleSide}, {scatter: .22, scatterColor: '#cfe6c8', rim: .35, rimColor: '#d9eadd'}),
    wall: make('plaster', '#40586e', {normalScale: .5}, {rim: .1}), ivoryPaint: make('paint', '#f6ecd6', {}, {rim: .15}),
    gold: make('paint', '#d9a55a', {metalness: .85, roughness: .75}, {rim: .5}),
    gown: make('cloth', '#fff8ec', {side: DoubleSide}, {scatter: .35, scatterColor: '#fff0dc', rim: .55}), gownLight: plain('#fffaf0', {}, {scatter: .5, scatterColor: '#fff2df', rim: .4}),
    veil: enrich(new MeshStandardMaterial({color: '#fffdf6', map: sets.cloth.color, normalMap: sets.cloth.normal, transparent: true, opacity: .42, depthWrite: false, side: DoubleSide, roughness: .8}), uniforms, {scatter: 1.5, scatterColor: '#fff0da', rim: 1.1}),
    skin: plain('#eab795', {roughness: .55}, skinLight), hair: make('timber', '#b98a68', {normalScale: .35, roughness: .7}, {rim: .7}), hairRed: make('timber', '#e58f5c', {normalScale: .35, roughness: .7}, {rim: .7}), hairDark: make('timber', '#7d6257', {normalScale: .35, roughness: .7}, {rim: .7}),
    blossom: plain('#f0b7b0', {flatShading: true}, {scatter: .8, scatterColor: '#ffb9a8'}),
    sage: make('cloth', '#8fb3a2', {side: DoubleSide}, {scatter: .25, scatterColor: '#d6f0d8'}), mustard: make('cloth', '#e2a94d', {side: DoubleSide}, {scatter: .3, scatterColor: '#ffd98c'}),
    midnight: make('cloth', '#34506b', {}, {rim: .8}), linen: make('cloth', '#efe2c6', {}, {rim: .6}),
    leather: plain('#3a2620', {roughness: .3}), straw: make('cloth', '#e6c78c', {side: DoubleSide}, {scatter: .3, scatterColor: '#ffe0a0'}),
    window: new MeshBasicMaterial({color: new Color('#ffbf66').multiplyScalar(2.6)}), bulb: new MeshBasicMaterial({color: new Color('#ffcf85').multiplyScalar(5)}),
    dark: plain('#1d1a1c', {roughness: .9}, {rim: 0}),
  };
  const put = (geometry, material, parent = scene, cast = true) => {
    const mesh = new Mesh(Array.isArray(geometry) ? mergeGeometries(geometry) : geometry, material);
    mesh.castShadow = cast; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  /* ---------- Decorado ---------- */
  const sky = put(new PlaneGeometry(46, 26).translate(0, 7, -12), new ShaderMaterial({uniforms: {uNoise: uniforms.uNoise, uTime: uniforms.uTime},
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D uNoise; uniform float uTime; varying vec3 p;
      vec3 s(float r,float g,float b){ return pow(vec3(r,g,b)/255., vec3(2.2)); }
      void main(){ float h = clamp((p.y-.5)/11.,0.,1.);
        vec3 c = mix(s(255.,206.,146.), s(246.,214.,190.), smoothstep(0.,.32,h)); c = mix(c, s(163.,191.,217.), smoothstep(.22,.62,h)); c = mix(c, s(112.,150.,184.), smoothstep(.6,1.,h));
        vec2 q = p.xy*vec2(.045,.11)+vec2(uTime*.0025,0.); float n = texture2D(uNoise,q).r*.6+texture2D(uNoise,q*2.3+.3).g*.4;
        float cloud = smoothstep(.50,.60,n), under = smoothstep(.50,.66,texture2D(uNoise,q+vec2(.01,.03)).r*.6+texture2D(uNoise,q*2.3+.33).g*.4);
        c = mix(c, mix(s(255.,244.,224.), s(236.,176.,150.), under*(1.-h)), cloud*.85*smoothstep(1.,.5,h));
        gl_FragColor = vec4(c*.80*(.96+.08*texture2D(uNoise,p.xy*.9).b), 1.); }`}), scene, false);
  sky.receiveShadow = false;

  // Montes recortados, como bambalinas
  const hill = (z, base, high, seed, color) => {
    const s = new Shape(); s.moveTo(-18, -1);
    for (let x = -18; x <= 18; x += .5) s.lineTo(x, base + high * (.5 + .3 * Math.sin(x * .42 + seed) + .2 * Math.sin(x * .93 + seed * 2.1)));
    s.lineTo(18, -1);
    const material = make('hedge', color, {}, {rim: 0}); material.emissive = new Color(color).multiplyScalar(.16);
    const g = new ShapeGeometry(s); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .22, uv.getY(i) * .22);
    return put(g.translate(0, 0, z), material, scene, false);
  };
  hill(-10.6, 1.4, 3.2, .4, '#c4d4d6'); hill(-9.4, .8, 2.7, 2.2, '#b5cdb8'); hill(-8.3, .4, 1.9, 4.1, '#cfe0a8');

  // Baserri Pagaigoikoa: piedra abajo, encalado con vigas arriba, balcón corrido y tejado a dos aguas
  const baserri = new Group(); baserri.position.set(0, 0, -6.2); scene.add(baserri);
  {
    const top = x => 4.62 - Math.abs(x) * .43;
    const upper = new Shape(); [[-4, 1.68], [4, 1.68], [4, top(4)], [0, top(0)], [-4, top(4)]].forEach(([x, y], i) => i ? upper.lineTo(x, y) : upper.moveTo(x, y));
    put(boxUV(new ExtrudeGeometry(upper, {depth: .5, bevelEnabled: false}), .3).translate(0, 0, -.5), m.plaster, baserri);
    put([box(2.35, 1.7, .56, -2.85, .85, -.25, .42), box(2.35, 1.7, .56, 2.85, .85, -.25, .42), box(3.4, 1.7, .1, 0, .85, -1.3, .42), box(.34, .5, .34, 0, .25, .02, .42)], m.stone, baserri);
    const beams = [];
    const beam = (x1, y1, x2, y2, w = .13, z = .03, d = .1) => { const l = Math.hypot(x2 - x1, y2 - y1); beams.push(box(l, w, d, 0, 0, 0, .5).rotateZ(Math.atan2(y2 - y1, x2 - x1)).translate((x1 + x2) / 2, (y1 + y2) / 2, z)); };
    beam(-4.05, 1.72, 4.05, 1.72, .17); beam(-4, 2.32, -1.7, 2.32); beam(1.7, 2.32, 4, 2.32); beam(-3.4, 2.86, 3.4, 2.86); beam(-1.7, 3.12, 1.7, 3.12, .1);
    for (const s of [-1, 1]) {
      beam(s * 3.95, 0, s * 3.95, 2.9, .2); beam(s * 1.66, 0, s * 1.66, top(1.66), .2, .06, .16); beam(s * 1.75, 3.05, s * 3.8, 2.0, .1, .035);
      for (const x of [2.15, 2.62, 3.12, 3.55]) beam(s * x, 1.75, s * x, 2.32, .06);
      for (const x of [2.2, 3.2]) beam(s * x, 2.86, s * x, top(x), .07);
      for (const x of [.85, 1.25]) beam(s * x, 3.12, s * x, top(x), .06);
      beam(s * .52, 1.75, s * .52, 3.6, .08);
      beam(s * 1.66, 2.9, s * 1.66, 3.5, .16, .5, .16);                       // tornapuntas del alero
      beams.push(box(.13, .9, .13, 0, 0, 0).rotateX(.75).translate(s * 1.66, 3.35, .32), box(.13, .9, .13, 0, 0, 0).rotateX(.75).translate(s * 3.9, 2.5, .32));
    }
    beam(0, .4, 0, 1.7, .2, .02, .2); beam(0, 3.12, 0, top(0), .16, .05);
    beams.push(box(3.7, .16, .72, 0, 1.78, .36), box(3.7, .08, .07, 0, 2.42, .68), box(3.7, .05, .05, 0, 2.02, .68));
    for (let x = -1.8; x <= 1.81; x += .15) beams.push(box(.035, .5, .035, x, 2.15, .68));
    for (const x of [-1.82, -.6, .6, 1.82]) beams.push(box(.09, x * x < 1 ? 1.25 : .75, .09, x, x * x < 1 ? 2.45 : 2.2, .69));
    put(beams, m.timber, baserri);
    const panes = [], frames = [];
    const pane = (x, y, w, h) => { panes.push(new BoxGeometry(w, h, .02).translate(x, y, .05)); frames.push(box(w + .1, .05, .06, x, y + h / 2 + .02, .06), box(w + .1, .05, .06, x, y - h / 2 - .02, .06), box(.05, h + .1, .06, x - w / 2 - .02, y, .06), box(.05, h + .1, .06, x + w / 2 + .02, y, .06), box(.025, h, .05, x, y, .06)); };
    for (const s of [-1, 1]) { pane(s * 2.88, 2.56, .4, .4); pane(s * 1.02, 2.4, .42, 1.0); pane(s * .27, 3.6, .3, .24); pane(s * 2.85, 1.0, .36, .46); }
    put(panes, m.window, baserri, false); put(frames, m.timber, baserri);
    put(new BoxGeometry(3.2, 1.6, .02).translate(0, .8, -1.2), m.dark, baserri, false);
    put([new BoxGeometry(.5, 1.1, .02).translate(.8, .6, -1.17), new BoxGeometry(.5, .4, .02).translate(-.8, .95, -1.17)], m.window, baserri, false);
    const slabs = [], under = [], slope = Math.atan(.43);
    for (const s of [-1, 1]) {
      slabs.push(box(5.5, .10, 2.6, 0, 0, 0, .42).rotateZ(-s * slope).translate(s * 2.47, 4.80 - 2.47 * .43, -.15));
      under.push(box(5.4, .12, 2.5, 0, -.1, 0, .5).rotateZ(-s * slope).translate(s * 2.45, 4.80 - 2.45 * .43, -.15));
    }
    put(slabs, m.roof, baserri); put(under, m.timber, baserri);
    // Macetas del balcón
    const pots = new InstancedMesh(new IcosahedronGeometry(.09, 1), m.blossom, 14), o = new Object3D();
    for (let i = 0; i < 14; i++) { o.position.set(-1.7 + i * .262, 2.08 + (i % 3) * .03, .77); o.rotation.set(i, i * 1.7, 0); o.updateMatrix(); pots.setMatrixAt(i, o.matrix); }
    baserri.add(pots);
  }

  // Suelo: césped junto al baserri y escenario de mármol pulido delante
  const ground = (w, d, z, y, repeat, material) => {
    const g = new PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * repeat, p.getZ(i) * repeat);
    return put(g.translate(0, y, z), material, scene, false);
  };
  ground(40, 9.6, -7.2, .035, .4, m.grass);
  const EDGE = 4.15;
  const floor = ground(14, EDGE + 2.4, (EDGE - 2.4) / 2, SURFACE, .5, m.tiles);
  put(box(14, .09, .12, 0, .03, -2.42), m.gold, scene, false);
  put([box(16, .10, .26, 0, -.02, EDGE + .13, .5)], m.ivoryPaint, scene, false);
  put(new CylinderGeometry(.022, .022, 16, 8).rotateZ(Math.PI / 2).translate(0, .035, EDGE + .24), m.gold, scene, false);

  // Estanque: refleja la escena y deja ver el fondo, con las cáusticas
  const water = put(new PlaneGeometry(40, 9).rotateX(-Math.PI / 2).translate(0, -.07, EDGE + 4.75), new ShaderMaterial({
    uniforms: {...uniforms, tTile: {value: sets.tiles.color}, uSun: {value: sun.position.clone().normalize()}, uRipple: {value: Array.from({length: 4}, () => new Vector3(0, 0, -9))}},
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; uniform sampler2D uMirror, uCaustics, uNoise, tTile; uniform mat4 uMirrorMatrix; uniform float uTime; uniform vec3 uSun, uRipple[4];
      float swell(vec2 p){ float h = texture2D(uNoise,p*.11+uTime*.016).g + texture2D(uNoise,p*.17-uTime*vec2(.013,.02)).r;
        for(int i=0;i<4;i++){ float t = uTime-uRipple[i].z, d = length(p-uRipple[i].xy); h += sin((d-t*2.)*11.)*.16*exp(-pow((d-t*2.)*1.5,2.))*exp(-t*1.2)*step(0.,t); } return h; }
      void main(){
        float e = .05, h = swell(w.xz); vec3 n = normalize(vec3((h-swell(w.xz+vec2(e,0.)))*.55, 1.*e*8., (h-swell(w.xz+vec2(0.,e)))*.55));
        vec3 v = normalize(cameraPosition-w), r = refract(-v, n, .75); float depth = .85; vec3 bed = w + r*(depth/max(.2,-r.y));
        vec3 tile = texture2D(tTile, bed.xz*.9).rgb; float g = dot(tile,vec3(.33));
        vec3 base = mix(vec3(.030,.095,.125), vec3(.20,.36,.36), smoothstep(.1,.75,g));
        float c = texture2D(uCaustics, bed.xz*.36).r*.62 + texture2D(uCaustics, bed.xz*.23+.4).r*.5;
        float side = smoothstep(${(EDGE + .2).toFixed(2)}, ${(EDGE + 1.1).toFixed(2)}, bed.z);
        vec3 below = base*(.34 + 3.6*c)*(.45+.55*side)*vec3(.92,1.,.98);
        vec4 m = uMirrorMatrix*vec4(w,1.); vec3 above = textureLod(uMirror, m.xy/m.w + n.xz*.11, 1.2).rgb;
        float f = .05+.95*pow(1.-max(dot(n,v),0.),4.);
        vec3 half_ = normalize(uSun*vec3(1.,1.,-1.)+v);
        gl_FragColor = vec4(mix(below, above, clamp(f*1.7+.10,0.,.85)) + vec3(1.,.86,.6)*pow(max(dot(n,half_),0.),260.)*3., 1.); }`}), scene, false);

  // Embocadura: marco marfil y dorado, telones salvia y pared medianoche
  const OPEN = 2.72, HIGH = 6.7;
  {
    const wall = new Shape(); wall.moveTo(-22, -.1); wall.lineTo(-OPEN, -.1); wall.lineTo(-OPEN, HIGH - 1.1);
    wall.absellipse(0, HIGH - 1.1, OPEN, 1.1, Math.PI, 0, true); wall.lineTo(OPEN, -.1); wall.lineTo(22, -.1); wall.lineTo(22, 16); wall.lineTo(-22, 16); wall.closePath();
    const front = put(boxUV(new ExtrudeGeometry(wall, {depth: .16, bevelEnabled: false, curveSegments: 40}), .35).translate(0, 0, 4.0), m.wall, scene, false);
    front.receiveShadow = false;
    const outline = (grow, z) => { const points = []; points.push(new Vector3(-OPEN - grow, -.1, z), new Vector3(-OPEN - grow, 2, z), new Vector3(-OPEN - grow, 4, z));
      for (let i = 0; i <= 24; i++) { const a = Math.PI * (1 - i / 24); points.push(new Vector3(Math.cos(a) * (OPEN + grow), HIGH - 1.1 + Math.sin(a) * (1.1 + grow), z)); }
      points.push(new Vector3(OPEN + grow, 4, z), new Vector3(OPEN + grow, 2, z), new Vector3(OPEN + grow, -.1, z)); return new CatmullRomCurve3(points, false, 'centripetal'); };
    const border = outline(.17, 4.17);
    const flat = new TubeGeometry(border, 160, .16, 10); put(flat, m.ivoryPaint, scene, false);
    put([new TubeGeometry(outline(.0, 4.2), 160, .035, 8), new TubeGeometry(outline(.36, 4.18), 160, .04, 8)], m.gold, scene, false);
    const count = 64, bulbs = new InstancedMesh(new SphereGeometry(.05, 12, 8), new MeshBasicMaterial({color: new Color('#ffcf85').multiplyScalar(9)}), count), o = new Object3D(), color = new Color();
    for (let i = 0; i < count; i++) { border.getPointAt((i + .5) / count, o.position); o.position.z += .17; o.updateMatrix(); bulbs.setMatrixAt(i, o.matrix); bulbs.setColorAt(i, color.set('#ffffff')); }
    scene.add(bulbs); scene.userData.bulbs = bulbs;
    const seats = new InstancedMesh(new TorusGeometry(.068, .026, 8, 20), m.gold, count); for (let i = 0; i < count; i++) { bulbs.getMatrixAt(i, o.matrix); o.matrix.elements[14] -= .015; seats.setMatrixAt(i, o.matrix); } scene.add(seats);
    // Molduras doradas en la pared, que solo se ven en pantallas anchas
    const panels = [];
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const [w, h] of [[2.5, 6.1], [2.2, 5.8]]) {
      const x = s * (5.05 + i * 3.1), y = 3.6, t = w > 2.3 ? .05 : .022;
      panels.push(box(w, t, .05, x, y + h / 2, 4.18), box(w, t, .05, x, y - h / 2, 4.18), box(t, h, .05, x - w / 2, y, 4.18), box(t, h, .05, x + w / 2, y, 4.18));
    }
    put(panels, m.gold, scene, false);
    // Medallón con el logotipo
    const art = document.createElement('canvas'); art.width = art.height = 512; const g = art.getContext('2d');
    g.fillStyle = '#f9f7f1'; g.fillRect(0, 0, 512, 512); g.drawImage(logo, 40, 40, 432, 432);
    const map = new CanvasTexture(art); map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
    const y = HIGH + .22;
    const medal = put(new CircleGeometry(.50, 56).translate(0, y, 4.46), plain('#ffffff', {map, roughness: .5}, {rim: .1}), scene, false); medal.receiveShadow = false;
    put([new TorusGeometry(.52, .055, 14, 64).translate(0, y, 4.45), new TorusGeometry(.60, .02, 10, 64).translate(0, y, 4.44)], m.gold, scene, false);
    put(new CylinderGeometry(.56, .56, .1, 48).rotateX(Math.PI / 2).translate(0, y, 4.38), m.ivoryPaint, scene, false);
    // Telones: pliegues de verdad, recogidos a los lados, y bambalina arriba
    const drape = side => {
      const g = new PlaneGeometry(1, 1, 80, 24), p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i) + .5, v = .5 - p.getY(i);
        const tie = Math.exp(-(((v - .60) / .16) ** 2)), width = lerp(1.02, .46, tie) - .22 * v, fold = Math.sin(u * 44 + Math.sin(v * 5) * .6);
        p.setXYZ(i, side * (OPEN + .28 - u * width), HIGH + .1 - v * (HIGH + .06), 3.72 + fold * .075 * (1 - .45 * tie) + Math.sin(u * 17) * .03);
        uv.setXY(i, u * 1.6, v * 5);
      }
      if (side > 0) { const index = g.index.array; for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]]; }
      g.computeVertexNormals(); return g;
    };
    put(drape(-1), m.curtain); put(drape(1), m.curtain);
    const swag = new PlaneGeometry(1, 1, 160, 8), p = swag.attributes.position, uv = swag.attributes.uv;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = .5 - p.getY(i), x = (u - .5) * (OPEN * 2 + .5), scallop = Math.abs(Math.sin(u * Math.PI * 5));
      p.setXYZ(i, x, HIGH + .15 - v * (.62 + .42 * scallop + .55 * Math.abs(u - .5)), 3.86 + Math.sin(u * 120) * .045 * (.5 + v) + .07 * scallop * v); uv.setXY(i, u * 6, v); }
    swag.computeVertexNormals(); put(swag, m.curtain);
    const fringe = []; for (let i = 0; i <= 200; i++) { const u = i / 200, scallop = Math.abs(Math.sin(u * Math.PI * 5)); fringe.push(new Vector3((u - .5) * (OPEN * 2 + .5), HIGH + .15 - (.62 + .42 * scallop + .55 * Math.abs(u - .5)), 3.9 + .07 * scallop)); }
    put(new TubeGeometry(new CatmullRomCurve3(fringe), 400, .028, 6), m.gold, scene, false);
    for (const s of [-1, 1]) put(new TorusGeometry(.27, .035, 8, 28).scale(1, .5, .7).rotateZ(s * .3).translate(s * (OPEN - .06), HIGH * .40, 3.76), m.gold, scene, false);
  }

  // Setos en macetas, a cada lado, y guirnaldas de luces
  {
    const pots = [], balls = [], trunks = [];
    for (const s of [-1, 1]) for (const [x, z, k] of [[2.75, -1.5, 1], [2.45, .7, .8]]) {
      pots.push(new CylinderGeometry(.27 * k, .20 * k, .42 * k, 28).translate(s * x, .21 * k, z), new TorusGeometry(.275 * k, .03, 8, 32).rotateX(Math.PI / 2).translate(s * x, .42 * k, z));
      trunks.push(new CylinderGeometry(.035, .045, .7 * k, 8).translate(s * x, .7 * k, z));
      for (const [y, r] of [[1.0, .40], [1.62, .29], [2.08, .19]]) balls.push(new SphereGeometry(r * k, 28, 20).translate(s * x, y * k, z));
    }
    put(pots, m.ivoryPaint); put(trunks, m.timber); put(balls, m.hedge);
    const wires = [], spots = [];
    for (const [a, b, sag] of [[[-3.0, 5.6, 2.6], [3.0, 5.0, -3.6], .75], [[3.0, 5.6, 2.6], [-3.0, 5.0, -3.6], .75], [[-3.4, 4.9, -2.6], [3.4, 4.9, -2.6], .9]]) {
      const points = []; for (let i = 0; i <= 20; i++) { const t = i / 20; points.push(new Vector3(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t))); }
      const curve = new CatmullRomCurve3(points); wires.push(new TubeGeometry(curve, 40, .009, 5)); for (let i = 1; i < 15; i++) spots.push(curve.getPointAt(i / 15));
    }
    put(wires, m.dark, scene, false);
    const lights = new InstancedMesh(new SphereGeometry(.055, 12, 10), m.bulb, spots.length), o = new Object3D();
    spots.forEach((p, i) => { o.position.copy(p); o.position.y -= .07; o.updateMatrix(); lights.setMatrixAt(i, o.matrix); }); scene.add(lights);
  }

  /* ---------- Personajes ---------- */
  put(new LatheGeometry([[0, .36], [.86, .36], [.90, .34], [.90, .28], [.86, .26], [.86, .10], [.93, .08], [.95, 0]].reverse().map(([r, y]) => new Vector2(r, y)), 64).translate(0, 0, STEP.z), m.ivoryPaint);
  put(new LatheGeometry([[0, .82], [.70, .82], [.74, .80], [.74, .74], [.70, .72], [.70, .42], [.76, .40], [.77, .36]].reverse().map(([r, y]) => new Vector2(r, y)), 64).translate(0, 0, STEP.z), m.ivoryPaint);
  put([new TorusGeometry(.90, .022, 8, 72).rotateX(Math.PI / 2).translate(0, .31, STEP.z), new TorusGeometry(.935, .02, 8, 72).rotateX(Math.PI / 2).translate(0, .08, STEP.z), new TorusGeometry(.74, .02, 8, 72).rotateX(Math.PI / 2).translate(0, .77, STEP.z)], m.gold, scene, false);
  const ainhoa = buildBride(m); ainhoa.bride.position.set(0, STEP.y, STEP.z); ainhoa.bride.scale.setScalar(1.28); scene.add(ainhoa.bride);

  const guests = Object.fromEntries(guestNames.map(name => { const g = buildGuest(name, m); g.guest.visible = false; g.guest.position.z = PLAYER_Z; scene.add(g.guest); return [name, g]; }));
  let guest = guests.salvia; guest.guest.visible = true;

  /* ---------- Lo que vuela ---------- */
  const petalLight = {scatter: .8, scatterColor: '#ffb394', rim: .35};
  const petals = enrich(new MeshStandardMaterial({vertexColors: true, roughness: .62, side: DoubleSide}), uniforms, petalLight);
  const leaf = plain('#7f9f78', {side: DoubleSide}, {scatter: .7, scatterColor: '#d8f08c'});
  const goldPetals = enrich(new MeshStandardMaterial({vertexColors: true, roughness: .28, metalness: .55, side: DoubleSide, emissive: '#ffb347', emissiveIntensity: .22}), uniforms, {scatter: 1, scatterColor: '#ffd070', rim: 1});
  const ribbon = plain('#fff6e6', {side: DoubleSide}, {scatter: .5}), stem = plain('#6d8c5c');
  const pink = bouquetGeometry([['#8e2a3c', '#d9707a'], ['#e3bd8c', '#fff6e4'], ['#c9565c', '#f3aca2'], ['#ecd0a8', '#fffaf0'], ['#a83a4c', '#e88f8c']]);
  const golden = bouquetGeometry([['#8a4a08', '#f0ae38'], ['#b06a12', '#ffd772'], ['#9a5408', '#e89a26']]);
  const makeBouquet = (g, flowerMaterial, leafMaterial) => { const group = new Group(); put(g.flowers, flowerMaterial, group); put(g.leaves, leafMaterial, group); put(g.stems, stem, group); put(g.ribbon, ribbon, group); return group; };
  const cup = glassGeometry(), heel = heelGeometry();
  const crystal = enrich(new MeshStandardMaterial({color: '#eaf6ff', transparent: true, opacity: .24, roughness: .06, metalness: .1, side: DoubleSide, envMapIntensity: 1.6, depthWrite: false}), uniforms, {rim: 1.8, rimColor: '#ffffff'});
  const wine = plain('#8c1230', {roughness: .15}, {scatter: .7, scatterColor: '#ff5a5a', rim: .4}), patent = plain('#a3263d', {roughness: .16, envMapIntensity: 2.2}, {rim: .9});
  const builders = {
    ramo: () => makeBouquet(pink, petals, leaf), dorado: () => makeBouquet(golden, goldPetals, leaf),
    copa: () => { const g = new Group(); put(cup.wine, wine, g); put(cup.glass, crystal, g).renderOrder = 3; return g; },
    tacon: () => { const g = new Group(); put(heel, patent, g); return g; },
  };
  const scales = {ramo: 1.22, dorado: 1.28, copa: 1.12, tacon: 1.08};
  const pool = {ramo: [], dorado: [], copa: [], tacon: []};
  for (const [kind, build] of Object.entries(builders)) for (let i = 0; i < (kind === 'dorado' ? 2 : 4); i++) { const object = build(); object.visible = false; object.scale.setScalar(scales[kind]); scene.add(object); pool[kind].push(object); }
  const flying = [];
  // El ramo que Ainhoa tiene en las manos antes de lanzarlo
  const inHand = {ramo: makeBouquet(pink, petals, leaf), dorado: makeBouquet(golden, goldPetals, leaf)};
  for (const object of Object.values(inHand)) { object.visible = false; scene.add(object); }

  // Aro en el suelo que marca dónde cae cada ramo
  const rings = Array.from({length: 7}, () => { const ring = new Mesh(new RingGeometry(.40, .47, 48).rotateX(-Math.PI / 2), new MeshBasicMaterial({color: new Color('#ffc870').multiplyScalar(2.4), transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending})); ring.position.set(0, .012, PLAYER_Z); ring.visible = false; scene.add(ring); return ring; });

  // Pétalos sueltos y chispas
  const FLAKES = 90, flakeGeometry = new CircleGeometry(.045, 14).scale(.85, 1.2, 1); { const p = flakeGeometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, (p.getX(i) ** 2) * 9 + (p.getY(i) ** 2) * 5); flakeGeometry.computeVertexNormals(); }
  const flakes = new InstancedMesh(flakeGeometry, plain('#f2e6e0', {side: DoubleSide}, {scatter: .45, scatterColor: '#ffc0a4', rim: .2}), FLAKES); flakes.instanceMatrix.setUsage(DynamicDrawUsage); flakes.frustumCulled = false; scene.add(flakes);
  const flakeColors = ['#f7c4bb', '#fffaf0', '#eda79c', '#f8e6cf'].map(c => new Color(c));
  const sparks = new InstancedMesh(new SphereGeometry(.022, 6, 5), m.bulb, 48); sparks.instanceMatrix.setUsage(DynamicDrawUsage); sparks.frustumCulled = false; scene.add(sparks);
  const dust = (count, idle) => Array.from({length: count}, (_, i) => ({p: new Vector3(0, -9, 0), v: new Vector3(), spin: Math.random() * 9, life: 0, idle: idle && i < 16}));
  const flakeList = dust(FLAKES, true), sparkList = dust(48, false);
  flakeList.forEach((f, i) => flakes.setColorAt(i, flakeColors[i % 4]));
  const burst = (list, position, amount, speed, life) => { for (const item of list) { if (!amount) break; if (item.life > 0 || item.idle) continue; amount--; item.p.copy(position); item.v.set((Math.random() - .5) * speed, Math.random() * speed * .8, (Math.random() - .3) * speed * .6); item.life = item.span = life * (.7 + Math.random() * .6); } };
  const dummy = new Object3D();
  function animateDust(dt) {
    flakeList.forEach((f, i) => {
      if (f.idle && f.life <= 0) { f.p.set((Math.random() - .5) * 5, 5 + Math.random() * 1.5, (Math.random() - .65) * 5); f.v.set(.15, -.45, 0); f.life = f.span = 14; if (time < 1) f.p.y = Math.random() * 6; }
      if (f.life > 0) { f.life -= dt; if (!f.idle) { f.v.y -= 3.2 * dt; f.v.multiplyScalar(1 - 1.6 * dt); } f.p.addScaledVector(f.v, dt); f.p.x += Math.sin(time * 1.7 + f.spin) * .28 * dt; if (f.p.y < .03) { f.p.y = .03; f.v.set(0, 0, 0); if (f.idle) f.life = Math.min(f.life, 1.5); } }
      const s = f.life > 0 ? Math.min(1, f.life * 2) : 0; dummy.position.copy(f.p); const flat = f.p.y <= .031; dummy.rotation.set(flat ? -1.5 : time * 1.6 + f.spin, f.spin, flat ? 0 : time + f.spin); dummy.scale.setScalar(s); dummy.updateMatrix(); flakes.setMatrixAt(i, dummy.matrix);
    });
    sparkList.forEach((f, i) => { if (f.life > 0) { f.life -= dt; f.v.y -= 4 * dt; f.p.addScaledVector(f.v, dt); } dummy.position.copy(f.p); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(f.life > 0 ? f.life / f.span * 1.4 : 0); dummy.updateMatrix(); sparks.setMatrixAt(i, dummy.matrix); });
    flakes.instanceMatrix.needsUpdate = sparks.instanceMatrix.needsUpdate = true;
  }

  /* ---------- Cámara y calidad ---------- */
  const camera = new PerspectiveCamera(50, 1, .5, 60);
  const mirror = createMirror(renderer, uniforms, SURFACE), finish = createFinish(renderer, screen, uniforms, sun);
  let width = 1, height = 1;
  function resize(w = width, h = height) {
    width = Math.max(1, w); height = Math.max(1, h);
    const q = levels[quality], ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(q.pixels / (width * height)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = MathUtils.radToDeg(2 * Math.atan(Math.max(.29 / camera.aspect, .47)));
    camera.updateProjectionMatrix();
    finish.resize(Math.round(width * ratio), Math.round(height * ratio), q);
    const tall = Math.min(q.mirror, Math.round(height * ratio)); mirror.resize(Math.max(64, Math.round(tall * Math.min(camera.aspect, 1.8))), tall);
    if (sun.shadow.mapSize.x !== q.shadow) { sun.shadow.map?.dispose(); sun.shadow.map = null; sun.shadow.mapSize.set(q.shadow, q.shadow); }
  }

  /* ---------- Juego ---------- */
  let lift = 0, raised = 0;   // cuánto sube la escena para dejar sitio a la tarjeta de inicio
  let time = 0, playerX = 0, goal = 0, speed = 0, mood = 'espera', cheer = 0, hurt = 0, shake = 0, toss = 0, held = 'ramo', rules = null, ripple = 0;
  const hands = new Vector3();
  const ground2 = new Vector3();
  function launch(item) {
    let object = pool[item.kind].find(o => !o.visible);
    // Si están todos en uso se hace otro igual: nada puede caer sin verse
    if (!object) { object = pool[item.kind][0].clone(); scene.add(object); pool[item.kind].push(object); }
    object.scale.setScalar(scales[item.kind]);
    object.visible = true;
    const good = item.kind === 'ramo' || item.kind === 'dorado';
    const from = good ? hands.clone() : new Vector3((item.x > 0 ? -1 : 1) * 3.1, 3.4, -1.4);
    if (good) inHand[item.kind].visible = false;
    const ring = good ? rings.find(r => !r.visible) : null; if (ring) { ring.visible = true; ring.position.x = item.x; }
    flying.push({...item, object, ring, from, good, spin: Math.random() * 6, turn: 2.5 + Math.random() * 2, done: false, fall: 0});
  }
  const project = p => { ground2.copy(p).project(camera); return {x: (ground2.x * .5 + .5) * width, y: (.5 - ground2.y * .5) * height}; };
  function remove(f) { f.object.visible = false; if (f.ring) f.ring.visible = false; flying.splice(flying.indexOf(f), 1); }
  function moveFlying(dt) {
    for (const f of [...flying]) {
      const o = f.object;
      if (!f.done) {
        const u = (rules.time - f.start) / (f.land - f.start);
        o.position.set(lerp(f.from.x, f.x, u), lerp(f.from.y, HANDS, u) + (f.good ? 9.4 : 7.4) * u * (1 - u), lerp(f.from.z, PLAYER_Z, u));
        if (f.good) o.rotation.set(-u * Math.PI * 2 + .75, u * 2.4, Math.sin(u * 5) * .3); else o.rotation.set(.22, .35 * Math.sin(f.spin + u * 3), (u - 1) * f.turn * 1.5)   /* de perfil, para que se reconozca */;
        if (f.ring) { f.ring.material.opacity = clamp(u * 2.2, 0, .95); f.ring.scale.setScalar(lerp(1.7, 1, clamp(u, 0, 1))); }
      } else {   // nadie lo ha cogido: cae al suelo y rebota un poco
        f.fall += dt; f.vy -= 14 * dt; o.position.y += f.vy * dt; o.position.x += f.vx * dt;
        if (o.position.y < .2) { o.position.y = .2; if (!f.landed && f.good) burst(flakeList, o.position, 9, 2.4, 1.6); f.landed = true; f.vy = Math.abs(f.vy) * .28; f.vx *= .4; }
        if (f.ring) f.ring.material.opacity = Math.max(0, f.ring.material.opacity - dt * 4);
        const s = scales[f.kind] * clamp((.75 - f.fall) * 5, 0, 1); o.scale.setScalar(Math.max(s, .001));
        if (f.fall > .75) { o.scale.setScalar(scales[f.kind]); remove(f); }
      }
    }
  }
  function outcome(result) {
    const f = flying.find(item => item.id === result.id); if (!f) return;
    const at = f.object.position;
    if (result.type === 'cogido') {
      cheer = 1; burst(flakeList, at, result.perfect ? 26 : 16, 3.2, 1.7); burst(sparkList, at, f.kind === 'dorado' ? 40 : result.perfect ? 18 : 8, 4.2, .8);
      const p = project(at); remove(f); onEvent({...result, screen: p});
    } else if (result.type === 'golpe') {
      hurt = 1; shake = calm ? 0 : 1; burst(sparkList, at, 10, 3, .5); const p = project(at); remove(f); onEvent({...result, screen: p});
    } else {
      f.done = true; f.vy = -4.5; f.vx = (Math.random() - .5) * 1.2; if (result.type === 'perdido') { shake = calm ? 0 : .5; onEvent({...result, screen: project(at)}); }
    }
  }

  function pose(dt) {
    // Ainhoa: sostiene el ramo delante y lo lanza por encima de la cabeza
    const next = rules && mood === 'jugando' ? rules.nextBouquet() : null, wait = next ? next.start - rules.time : 9;
    if (next && wait < .55) held = next.kind;
    toss = Math.max(toss - dt * 4.5, next ? clamp(1 - wait / .45, 0, 1) : 0, 0);
    const swing = toss < .4 ? -toss * .5 : lerp(-.2, 1, (toss - .4) / .6);
    const lift = lerp(1.05, 0, clamp(swing, 0, 1)) + (swing < 0 ? -swing : 0) * .8;       // 0 = brazos en alto
    ainhoa.arms.forEach((arm, i) => { const s = i ? 1 : -1; arm.rotation.set(-lift * 1.75 + (swing > .8 ? (swing - .8) * 2.2 : 0), 0, -s * lerp(.12, -.34, clamp(lift, 0, 1)) * -1); });
    ainhoa.body.rotation.x = clamp(swing, -.4, 1) * .13 + Math.sin(time * 1.3) * .008; ainhoa.body.rotation.y = Math.sin(time * .7) * .05; ainhoa.head.rotation.x = clamp(swing, 0, 1) * .25;
    ainhoa.bride.updateMatrixWorld(true);
    hands.set(0, .72, 0).applyMatrix4(ainhoa.arms[0].matrixWorld); ground2.set(0, .72, 0).applyMatrix4(ainhoa.arms[1].matrixWorld); hands.add(ground2).multiplyScalar(.5);
    for (const [kind, object] of Object.entries(inHand)) { object.visible = kind === held && (toss > 0 ? !!next : mood !== 'jugando' || wait < 1.1); object.position.copy(hands); object.rotation.set(-lift * 1.2, 0, 0); object.scale.setScalar(scales[kind] * .92); }
    // Velo al viento
    const p = ainhoa.veil.attributes.position, base = ainhoa.veilBase;
    for (let i = 0; i < p.count; i++) { const y = base[i * 3 + 1], low = clamp((1.86 - y) / 1.6, 0, 1); p.array[i * 3] = base[i * 3] + Math.sin(time * 1.1 + y * 3) * .05 * low * low; p.array[i * 3 + 2] = base[i * 3 + 2] + (Math.sin(time * 1.9 + y * 5 + base[i * 3] * 4) * .045 + clamp(swing, 0, 1) * .12) * low; }
    p.needsUpdate = true;

    // Invitado: corre hacia el dedo, se inclina y salta al coger el ramo
    const before = playerX; playerX += clamp((goal - playerX) * (1 - Math.exp(-dt * 16)), -11 * dt, 11 * dt);
    speed = lerp(speed, dt > 0 ? (playerX - before) / dt : 0, .25); cheer = Math.max(0, cheer - dt * 2.4); hurt = Math.max(0, hurt - dt * 1.8); shake = Math.max(0, shake - dt * 3);
    const g = guest, run = clamp(Math.abs(speed) / 4, 0, 1), stride = Math.sin(time * 17) * run, hop = Math.sin(clamp(cheer, 0, 1) * Math.PI) * .22;
    g.guest.position.set(playerX, hop + Math.abs(Math.cos(time * 17)) * run * .05, PLAYER_Z);
    g.body.rotation.z = clamp(-speed * .035, -.24, .24) + Math.sin(hurt * 26) * hurt * .12; g.body.rotation.y = clamp(speed * .10, -.65, .65); g.body.rotation.x = -.05;
    g.head.rotation.x = .32 - hurt * .5;   // mira hacia arriba
    g.legs.forEach((leg, i) => { leg.rotation.x = Math.PI + stride * (i ? 1 : -1) * .62; });
    const ready = mood === 'jugando' ? 1 : .55;
    g.arms.forEach((arm, i) => { const s = i ? 1 : -1; arm.rotation.set(.12 + (1 - ready) * -.5 - cheer * .1, 0, -s * (lerp(1.5, .30, ready) + Math.sin(time * 3 + i) * .05 - cheer * .16 + hurt * .9)); });
    uniforms.uFeet.value[0].set(playerX - .11, PLAYER_Z, .26 - hop * .4); uniforms.uFeet.value[1].set(playerX + .11, PLAYER_Z, .26 - hop * .4); uniforms.uFeet.value[2].set(0, STEP.z, 1.1);
    [3, 4, 5].forEach((slot, i) => { const f = flying[i]; if (f) uniforms.uFeet.value[slot].set(f.object.position.x, f.object.position.z, clamp(.5 - f.object.position.y * .22, 0, .4)); else uniforms.uFeet.value[slot].set(0, -9, 0); });
    if (run > .5 && time - ripple > .5) { ripple = time; const r = water.material.uniforms.uRipple.value; r.unshift(r.pop()); r[0].set(playerX, EDGE + .5, time); }
  }

  function update(dt) {
    time += dt; uniforms.uTime.value = time;
    if (rules && mood === 'jugando') {
      const events = rules.step(dt, playerX);
      for (const event of events) {
        if (event.type === 'lanza') launch(event);
        else if (event.type === 'fin') { mood = 'fin'; onEvent(event); }
        else { if (event.type !== 'esquivado') moveFlying(0); outcome(event); }
      }
    }
    if (rules) moveFlying(dt);
    pose(dt); animateDust(dt);
    const bulbs = scene.userData.bulbs, color = dummy.userData.color ??= new Color(), phase = Math.floor(time * 3);
    if (phase !== bulbs.userData.phase) { bulbs.userData.phase = phase; for (let i = 0; i < bulbs.count; i++) bulbs.setColorAt(i, color.setScalar((i + phase) % 3 ? 1 : .35)); bulbs.instanceColor.needsUpdate = true; }
    finish.flash.value = hurt;
    const sway = calm ? 0 : 1;
    camera.position.set(playerX * .10 * sway + Math.sin(time * 40) * shake * .05, 3.0 + Math.sin(time * 33) * shake * .04, 14.1); camera.lookAt(playerX * .04 * sway, 2.75, 0);
    raised = calm ? lift : lerp(raised, lift, 1 - Math.exp(-dt * 6)); camera.setViewOffset(width, height, 0, raised, width, height);
  }
  const hiddenInMirror = [floor, water];
  let frames = 0;
  function render() {
    camera.updateMatrixWorld(); caustics.update(time * .62);
    renderer.shadowMap.needsUpdate = true;
    // En el nivel más bajo el reflejo se renueva un fotograma sí y otro no
    if (quality < 3 || frames % 2 === 0) mirror.render(scene, camera, hiddenInMirror);
    finish.render(scene, camera);
    frames++;
  }

  return {
    camera, renderer, update, render, resize, levels: levels.length, guests: guestNames,
    get level() { return quality; },
    setLevel(value) { quality = clamp(value, 0, levels.length - 1); resize(); },
    setGuest(name) { guest.guest.visible = false; guest = guests[name] ?? guests.salvia; guest.guest.visible = true; },
    raise(pixels) { lift = pixels; },
    move(x) { goal = clamp(x, -REACH, REACH); },
    get x() { return playerX; }, get goal() { return goal; }, reach: REACH,
    // De un punto de la pantalla a la posición del invitado
    fromScreen(px) { const half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.aspect * (camera.position.z - PLAYER_Z); return (px / width * 2 - 1) * half; },
    start(random) { [...flying].forEach(f => { f.object.scale.setScalar(scales[f.kind]); remove(f); }); rules = createRules(random); mood = 'jugando'; goal = 0; hurt = cheer = 0; },
    idle() { mood = 'espera'; [...flying].forEach(remove); rules = null; goal = 0; },
    get rules() { return rules; },
    vuelo: () => flying.map(f => f.id),   // para las pruebas
    dispose() {
      scene.traverse(node => { node.geometry?.dispose(); for (const material of [node.material].flat()) material?.dispose(); node.dispose?.(); });
      baked.dispose(); caustics.dispose(); mirror.dispose(); finish.dispose(); screen.dispose(); environment.dispose(); pmrem.dispose(); sun.shadow.map?.dispose();
      renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
