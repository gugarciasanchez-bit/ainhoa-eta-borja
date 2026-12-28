// Animación en 3D de la cápsula del tiempo: la carta entra en el sobre y una llave lo cierra.
// render(t) dibuja el instante t (en segundos), así que la misma escena sirve hacia delante y hacia atrás.
import {
  NeutralToneMapping, BoxGeometry, CanvasTexture, CatmullRomCurve3, CylinderGeometry, DirectionalLight, DoubleSide,
  ExtrudeGeometry, Group, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  PCFSoftShadowMap, Path, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Shape, SRGBColorSpace,
  TubeGeometry, Vector2, Vector3, WebGLRenderer, CircleGeometry,
} from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export const duration = 4.7;

const W = 2, H = 1.3;          // sobre
const lockY = -.06;            // centro de la cerradura
const clamp = MathUtils.clamp;
const step = (t, from, to) => clamp((t - from) / (to - from), 0, 1);
const inOut = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const out = x => 1 - (1 - x) ** 3;
const back = x => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
const mix = MathUtils.lerp;

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}
function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  draw(canvas.getContext('2d'));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
function extrude(shape, depth, bevel = 0, segments = 24) {
  return new ExtrudeGeometry(shape, {depth, curveSegments: segments, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4});
}

// Agujero de cerradura: círculo y ranura hacia abajo.
function keyhole(target) {
  const r = .052, w = .024, bottom = -.145;
  const a = Math.asin(w / r);
  target.absarc(0, 0, r, -Math.PI / 2 + a, Math.PI * 1.5 - a, false);
  target.lineTo(-w, bottom);
  target.lineTo(w, bottom);
  target.closePath();
  return target;
}

function flapShape(grow = 0) {
  // Origen en la bisagra; la punta hacia abajo, redondeada.
  const half = W / 2 - .012 + grow, tip = -.80 - grow;
  const shape = new Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(.12, tip + .075);
  shape.quadraticCurveTo(0, tip - .02, -.12, tip + .075);
  shape.closePath();
  return shape;
}

function buildEnvelope(materials, logo) {
  const envelope = new Group();
  const {paper, flapPaper, lining, gold} = materials;
  const add = (geometry, material, x, y, z, parent = envelope) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  add(new BoxGeometry(W, H, .02), paper, 0, 0, -.03);
  add(new PlaneGeometry(W - .04, H - .04), lining, 0, 0, -.018);

  // Frente: con el corte en V por el que asoma la carta. Debajo, un ribete dorado.
  const front = grow => {
    const shape = new Shape();
    shape.moveTo(-W / 2, H / 2);
    shape.lineTo(0, -.10 + grow);
    shape.lineTo(W / 2, H / 2);
    shape.lineTo(W / 2, -H / 2);
    shape.lineTo(-W / 2, -H / 2);
    shape.closePath();
    return shape;
  };
  add(extrude(front(.022), .004), gold, 0, 0, .020);
  add(extrude(front(0), .008), paper, 0, 0, .024);

  // Cantos: cierran el hueco entre la trasera y el frente
  for (const x of [-1, 1]) add(new BoxGeometry(.012, H, .05), paper, x * (W / 2 - .006), 0, 0);
  add(new BoxGeometry(W, .012, .05), paper, 0, -H / 2 + .006, 0);

  const letter = new Group();
  const lines = canvasTexture(640, 440, g => {
    g.fillStyle = '#fffefa'; g.fillRect(0, 0, 640, 440);
    g.strokeStyle = '#8aa397'; g.lineWidth = 5; g.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      for (let x = 60; x <= (i === 5 ? 330 : 580); x += 6) g.lineTo(x, 70 + i * 56 + Math.sin(x * .13 + i * 2) * 5 * Math.sin(x * .031 + i));
      g.stroke();
    }
  });
  const sheet = add(new BoxGeometry(1.62, 1.1, .008), [paper, paper, paper, paper, new MeshStandardMaterial({map: lines, roughness: .9}), paper], 0, 0, 0, letter);
  envelope.add(letter);

  // Solapa, con la cerradura en la punta
  const hinge = new Group();
  hinge.position.set(0, H / 2, .036);
  add(extrude(flapShape(.0), .003), gold, 0, 0, 0, hinge);
  add(extrude(flapShape(-.02), .008), flapPaper, 0, -.006, .002, hinge);
  add(extrude(flapShape(-.02), .001), lining, 0, -.006, -.002, hinge);
  envelope.add(hinge);

  const lock = new Group();
  lock.position.set(0, lockY - H / 2, .012);
  hinge.add(lock);
  const {brass, dark} = materials;
  // Placa torneada con anillo interior
  const profile = [[.128, 0], [.128, .03], [.142, .04], [.158, .034], [.172, .030], [.205, .030], [.222, .038], [.238, .036], [.25, .022], [.252, 0]].reverse().map(([x, y]) => new Vector2(x, y));
  const plate = add(new LatheGeometry(profile, 72), brass, 0, 0, 0, lock);
  plate.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2;
    const rivet = add(new CylinderGeometry(.011, .014, .012, 16), materials.brassDark, Math.cos(a) * .189, Math.sin(a) * .189, .034, lock);
    rivet.rotation.x = Math.PI / 2;
  }
  add(new CircleGeometry(.13, 40), dark, 0, 0, .002, lock).castShadow = false;
  // Bombín: gira con la llave
  const plug = new Group();
  lock.add(plug);
  const face = new Shape();
  face.absarc(0, 0, .158 - .034, 0, Math.PI * 2, false);
  face.holes.push(keyhole(new Path()));
  // la ranura llega casi al borde del bombín
  add(extrude(face, .022, .003, 48), materials.brassDark, 0, 0, .006, plug);

  // Sello final con el logotipo
  const seal = new Group();
  seal.position.set(0, lockY, .05);
  const rim = [[0, 0], [.262, 0], [.27, .012], [.27, .046], [.258, .058], [.244, .058], [.236, .048], [.232, .046]].reverse().map(([x, y]) => new Vector2(x, y));
  const body = add(new LatheGeometry(rim, 96), brass, 0, 0, 0, seal);
  body.rotation.x = Math.PI / 2;
  const logoMap = canvasTexture(512, 512, g => {
    g.fillStyle = '#f9f7f1'; g.fillRect(0, 0, 512, 512);
    g.imageSmoothingQuality = 'high';
    g.drawImage(logo, 26, 26, 460, 460);
  });
  add(new CircleGeometry(.236, 72), new MeshPhysicalMaterial({map: logoMap, roughness: .45, clearcoat: .5, clearcoatRoughness: .25}), 0, 0, .047, seal);
  envelope.add(seal);
  return {envelope, letter, hinge, lock, plug, seal};
}

// Llave antigua: el eje va en Z, la punta en z = 0 mirando al sobre y el paletón hacia abajo.
function buildKey({brass}) {
  const key = new Group();
  const add = geometry => {
    const mesh = new Mesh(geometry, brass);
    mesh.castShadow = mesh.receiveShadow = true;
    key.add(mesh);
    return mesh;
  };
  const turned = points => {
    const mesh = add(new LatheGeometry(points.map(([r, z]) => new Vector2(r, z)), 40));
    mesh.rotation.x = Math.PI / 2;
    return mesh;
  };
  // Caña torneada con anillos
  turned([[0, 0], [.026, .002], [.032, .010], [.032, .62], [.040, .63], [.052, .645], [.058, .665], [.052, .685], [.040, .70], [.036, .715],
    [.046, .73], [.066, .748], [.070, .765], [.066, .782], [.046, .80], [.036, .815], [.034, .86], [.044, .885], [.038, .91], [0, .915]]);
  // Paletón con sus muescas (plano YZ)
  const bit = new Shape();
  [[.045, -.02], [.045, -.128], [.085, -.128], [.085, -.092], [.112, -.092], [.112, -.128], [.165, -.128], [.165, -.075], [.190, -.075], [.190, -.128], [.232, -.128], [.232, -.02]]
    .forEach(([z, y], i) => i ? bit.lineTo(z, y) : bit.moveTo(z, y));
  bit.closePath();
  const bitMesh = add(extrude(bit, .026, .004));
  bitMesh.rotation.y = -Math.PI / 2;   // x del dibujo pasa a z
  bitMesh.position.x = .013;
  // Cabeza en forma de corazón
  const points = [];
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2;
    const x = 16 * Math.sin(a) ** 3;
    const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    points.push(new Vector3(0, x * .0148, .915 + (y + 17) * .0148 - .004));
  }
  add(new TubeGeometry(new CatmullRomCurve3(points, true, 'catmullrom', .5), 160, .031, 18, true));
  return key;
}

export async function createSeal(canvas, logoURL) {
  const logo = await loadImage(logoURL);
  const renderer = new WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance'});
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), .03);
  scene.environment = environment.texture;
  scene.environmentIntensity = .5;
  const sun = new DirectionalLight('#fff1dc', 1.75);
  sun.position.set(-2.2, 3.2, 4.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {left: -1.7, right: 1.7, top: 1.9, bottom: -1.7, near: 1, far: 9});
  sun.shadow.radius = 5;
  sun.shadow.bias = -.0006;
  sun.shadow.normalBias = .008;
  scene.add(sun);

  const materials = {
    paper: new MeshStandardMaterial({color: '#f6f0e2', roughness: .92}),
    flapPaper: new MeshStandardMaterial({color: '#ead9b9', roughness: .9}),
    lining: new MeshStandardMaterial({color: '#88a096', roughness: .95, side: DoubleSide}),
    gold: new MeshStandardMaterial({color: '#c99a5b', roughness: .45, metalness: .7}),
    brass: new MeshStandardMaterial({color: '#e9c182', roughness: .22, metalness: 1, envMap: environment.texture, envMapIntensity: 1.25}),
    brassDark: new MeshStandardMaterial({color: '#c99a56', roughness: .34, metalness: 1, envMap: environment.texture, envMapIntensity: 1.1}),
    dark: new MeshBasicMaterial({color: '#0b0d10'}),
  };
  const parts = buildEnvelope(materials, logo);
  const key = buildKey(materials);
  const world = new Group();
  world.add(parts.envelope, key);
  scene.add(world);

  const camera = new PerspectiveCamera(40, 1, .1, 40);
  const target = new Vector3();
  let zoom = 1;

  // Encaja el sobre en la pantalla y devuelve dónde acaba, para colocar el texto debajo.
  function resize(width, height) {
    const envelopeWidth = Math.min(width * .74, height * .62, 460);
    const centre = .4;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    zoom = height / envelopeWidth / 6;
    camera.fov = MathUtils.radToDeg(2 * Math.atan(zoom));
    camera.setViewOffset(width, height, 0, (.5 - centre) * height, width, height);
    camera.updateProjectionMatrix();
    return height * centre + envelopeWidth * H / W / 2;
  }

  function render(t) {
    // 1. Entra la carta
    const drop = inOut(step(t, .1, 1));
    parts.letter.position.set(0, mix(1.55, -.05, drop), .002);
    // 2. Se cierra la solapa
    const fold = inOut(step(t, .95, 1.6));
    parts.hinge.rotation.x = mix(-Math.PI - .16, 0, fold);
    parts.hinge.position.z = mix(-.045, .036, step(fold, 0, .3));   // abierta, queda detrás de la carta
    parts.lock.scale.setScalar(Math.max(.001, back(step(t, 1.4, 1.75))));
    parts.lock.visible = t > 1.4;
    // 3. La cámara se acerca de lado para ver entrar la llave
    const side = inOut(step(t, 1.25, 2.05)) - inOut(step(t, 3.55, 4.2));
    const azimuth = side * .74, elevation = side * .3;
    const distance = mix(6, 5, side);
    target.set(side * .1, side * (lockY + .02), side * .3);
    camera.position.set(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation)).multiplyScalar(distance).add(target);
    camera.lookAt(target);
    // 4. La llave se acerca, entra, gira y sale
    const arrive = out(step(t, 1.6, 2.3));
    const insert = inOut(step(t, 2.3, 2.75));
    const turn = back(step(t, 2.85, 3.3));
    const leave = step(t, 3.42, 3.95) ** 2;
    const surface = .085;
    key.position.set(mix(.55, 0, arrive), lockY + mix(-.35, 0, arrive), surface + mix(3.4, .10, arrive) - insert * .40 + leave * 4.2);
    key.rotation.set(mix(.28, 0, arrive), mix(.38, 0, arrive), 0);
    const angle = t > 2.85 ? -turn * Math.PI / 2 : 0;
    key.rotation.z = angle + mix(-.7, 0, arrive);
    parts.plug.rotation.z = angle;
    key.visible = t > 1.55 && leave < 1;
    // Pequeño golpe al encajar y al girar
    const knock = Math.exp(-(((t - 2.76) * 14) ** 2)) * .02 + Math.exp(-(((t - 3.3) * 16) ** 2)) * .014;
    world.position.z = -knock;
    world.rotation.x = -knock * .6;
    // 5. Sello con el logotipo
    const stamp = step(t, 3.95, 4.45);
    parts.seal.visible = stamp > 0;
    parts.seal.position.z = .05 + (1 - out(stamp)) * 1.5;
    parts.seal.rotation.y = (1 - out(stamp)) * -Math.PI;
    parts.seal.scale.setScalar(mix(.5, 1, out(stamp)));
    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse(node => {
      node.geometry?.dispose();
      for (const material of [node.material].flat()) { material?.map?.dispose(); material?.dispose(); }
    });
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  renderer.compile(scene, camera);
  return {render, resize, dispose};
}
