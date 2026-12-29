// Texturas del teatrillo, calculadas al abrir el juego (no se descarga ninguna imagen).
// Cada material es una función de ruido que da color, relieve y rugosidad. De ahí salen tres mapas:
// color, normales (a partir del relieve) y uno con oclusión ambiental (R) y rugosidad (G).
import {
  GLSL3, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, OrthographicCamera, PlaneGeometry,
  RepeatWrapping, Scene, ShaderMaterial, SRGBColorSpace, UnsignedByteType, WebGLRenderTarget,
} from 'three';

export const noiseGLSL = /* glsl */`
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Ruido que se repite cada «per» celdas, para que las texturas casen por los bordes
float noise(vec2 p, vec2 per){
  vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  float a = hash(mod(i, per)), b = hash(mod(i+vec2(1,0), per)), c = hash(mod(i+vec2(0,1), per)), d = hash(mod(i+vec2(1,1), per));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
float fbm(vec2 p, vec2 per){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p,per); p*=2.; per*=2.; a*=.5; } return s; }
`;

const materialsGLSL = /* glsl */`
uniform int kind;
struct Surface { vec3 color; float height; float rough; };
vec3 srgb(float r, float g, float b){ return pow(vec3(r,g,b)/255., vec3(2.2)); }
Surface surface(vec2 uv){
  Surface s; uv = fract(uv);
  float n = fbm(uv*8., vec2(8)), fine = fbm(uv*48., vec2(48));
  if(kind==0){ // encalado
    s.color = srgb(247.,241.,226.) * (.92+.12*n); s.height = n*.4+fine*.12; s.rough = .86+.12*fine;
  } else if(kind==1){ // sillares de arenisca
    float rows = 6., row = floor(uv.y*rows), cols = 4.;
    float shift = hash(vec2(row, 3.))*.8;
    vec2 q = vec2(uv.x*cols + shift, uv.y*rows); vec2 id = vec2(mod(floor(q.x),cols), row);
    vec2 f = fract(q) + (vec2(noise(uv*24.,vec2(24)), noise(uv*24.+7.,vec2(24)))-.5)*.10;
    vec2 e = min(f, 1.-f) * vec2(1.5,1.); float edge = smoothstep(.02,.15,min(e.x,e.y));
    float tone = hash(id+5.);
    vec3 c = mix(srgb(214.,184.,136.), srgb(188.,146.,102.), tone); c = mix(c, srgb(222.,205.,172.), step(.72,hash(id+9.))*.8);
    s.color = mix(srgb(226.,214.,190.), c*(.72+.5*n), edge); s.height = edge*(.7+.3*tone)+fine*.25+n*.3; s.rough = mix(.95,.78+.15*fine,edge);
  } else if(kind==2){ // viga de madera oscura
    float grain = fbm(vec2(uv.x*4., uv.y*48.)+vec2(0.,fbm(uv*4.,vec2(4))*4.), vec2(4,48));
    float line = smoothstep(.42,.62,grain);
    s.color = mix(srgb(58.,42.,36.), srgb(98.,70.,54.), line*.8+.2*fine); s.height = line*.7+fine*.3; s.rough = .62+.25*(1.-line);
  } else if(kind==3){ // teja
    vec2 q = uv*vec2(10.,8.); float row = floor(q.y); vec2 f = fract(q); float id = hash(vec2(floor(q.x),row));
    float curve = sqrt(max(0.,1.-pow(abs(f.x-.5)*2.,2.))); float lip = smoothstep(0.,.12,f.y);
    s.color = mix(srgb(190.,98.,70.), srgb(222.,138.,100.), id)*(.65+.5*n); s.height = curve*.9+f.y*.35*lip+fine*.12; s.rough = .72+.2*fine;
  } else if(kind==4){ // terciopelo
    float pile = fbm(vec2(uv.x*64.,uv.y*32.),vec2(64,32));
    s.color = vec3(.88+.18*pile); s.height = pile*.35+n*.3; s.rough = .72+.2*pile;
  } else if(kind==5){ // baldosas de mármol, en damero marfil y salvia
    vec2 q = uv*2.; vec2 id = floor(q), f = fract(q), e = min(f,1.-f); float edge = smoothstep(.006,.018,min(e.x,e.y));
    float dark = mod(id.x+id.y,2.);
    float warp = fbm(uv*4.+id*3., vec2(4)); float vein = 1.-smoothstep(0.,.05,abs(fbm(uv*6.+warp*2.,vec2(6))-.5));
    vec3 c = mix(srgb(248.,241.,224.), srgb(116.,146.,134.), dark);
    c = mix(c*(.88+.18*n), mix(srgb(212.,186.,146.), srgb(186.,206.,196.), dark), vein*.45);
    s.color = mix(srgb(178.,142.,92.), c, edge); s.height = edge*.8+n*.10; s.rough = mix(.5,.10+.22*n+.05*vein,edge);
  } else if(kind==6){ // césped
    float blade = noise(vec2(uv.x*96.,uv.y*32.),vec2(96,32))*.6+noise(uv*64.+3.,vec2(64))*.4;
    float stripe = smoothstep(.45,.55,fract(uv.x*1.)*step(.5,1.));
    s.color = mix(srgb(74.,106.,72.), srgb(148.,174.,112.), blade*.8+.2*n); s.height = blade; s.rough = .9;
  } else if(kind==7){ // tela
    vec2 q = uv*64.; float weave = .5+.25*(sin(q.x*6.2831)*sin(q.y*3.1416)+sin(q.y*6.2831)*sin(q.x*3.1416));
    s.color = vec3(.9+.1*weave)*(.93+.14*n); s.height = weave*.5+n*.5; s.rough = .74+.18*weave;
  } else if(kind==8){ // hojas de seto
    vec2 q = uv*18.; float best = 9.; float tone = 0.;
    for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 c = floor(q)+vec2(x,y), k = mod(c,18.); vec2 o = vec2(hash(k),hash(k+17.));
      float a = hash(k+31.)*6.28; vec2 d = q-c-o; d = mat2(cos(a),-sin(a),sin(a),cos(a))*d; float l = length(d*vec2(1.,1.9)); if(l<best){best=l;tone=hash(k+3.);} }
    float leaf = 1.-smoothstep(.1,.75,best);
    s.color = mix(srgb(50.,78.,62.), mix(srgb(108.,142.,112.), srgb(152.,176.,128.),tone), leaf); s.height = leaf; s.rough = .55+.3*(1.-leaf);
  } else { // pintura satinada, con pinceladas
    float brush = fbm(vec2(uv.x*6.,uv.y*64.),vec2(6,64));
    s.color = vec3(.92+.12*brush); s.height = brush*.5+n*.5; s.rough = .38+.25*brush;
  }
  return s;
}`;

const vertex = 'out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const head = 'precision highp float; in vec2 vUv; out vec4 o; uniform float relief;' + noiseGLSL;
const passes = {
  color: 'void main(){ o = vec4(surface(vUv).color, 1.); }',
  normal: `void main(){ float e = 1./512.; float h = surface(vUv).height;
    vec2 d = vec2(surface(vUv+vec2(e,0.)).height-h, surface(vUv+vec2(0.,e)).height-h);
    o = vec4(normalize(vec3(-d*relief, 1.))*.5+.5, 1.); }`,
  // La oclusión compara el relieve de cada punto con el de alrededor: lo hundido recibe menos luz.
  orm: `void main(){ Surface s = surface(vUv); float around = 0.;
    for(int i=0;i<10;i++){ float a = float(i)*2.4, r = (float(i)+1.)*.0032; around += max(0., surface(vUv+vec2(cos(a),sin(a))*r).height - s.height); }
    o = vec4(clamp(1.-around*.42,0.,1.), clamp(s.rough,.04,1.), 0., 1.); }`,
};

export const kinds = {plaster: 0, stone: 1, timber: 2, roof: 3, velvet: 4, tiles: 5, grass: 6, cloth: 7, hedge: 8, paint: 9};
const reliefs = {plaster: 3, stone: 9, timber: 7, roof: 12, velvet: 5, tiles: 2.2, grass: 8, cloth: 5, hedge: 8, paint: 3};

export function fullscreen(renderer) {
  const scene = new Scene(), camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new Mesh(new PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);
  return {
    draw(material, target) { quad.material = material; renderer.setRenderTarget(target); renderer.render(scene, camera); },
    dispose() { quad.geometry.dispose(); },
  };
}

export function bakeTextures(renderer, screen, size) {
  const targets = [], sets = {}, bakers = {};
  for (const [name, main] of Object.entries(passes)) {
    bakers[name] = new ShaderMaterial({glslVersion: GLSL3, depthTest: false, depthWrite: false, vertexShader: vertex,
      fragmentShader: head + materialsGLSL + main, uniforms: {kind: {value: 0}, relief: {value: 1}}});
  }
  const target = colorSpace => {
    const t = new WebGLRenderTarget(size, size, {type: UnsignedByteType, colorSpace, depthBuffer: false, generateMipmaps: true,
      minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, anisotropy: 4});
    targets.push(t);
    return t;
  };
  for (const [name, kind] of Object.entries(kinds)) {
    sets[name] = {};
    for (const pass of Object.keys(passes)) {
      const t = target(pass === 'color' ? SRGBColorSpace : NoColorSpace);
      bakers[pass].uniforms.kind.value = kind;
      bakers[pass].uniforms.relief.value = reliefs[name] * size / 512;
      screen.draw(bakers[pass], t);
      sets[name][pass] = t.texture;
    }
  }
  // Ruido suelto para la niebla, el cielo y el agua
  const cloud = new ShaderMaterial({glslVersion: GLSL3, vertexShader: vertex, depthTest: false, depthWrite: false,
    fragmentShader: head + 'void main(){ o = vec4(fbm(vUv*4.,vec2(4.)), fbm(vUv*8.+3.,vec2(8.)), noise(vUv*16.,vec2(16.)), hash(floor(vUv*256.))); }'});
  const noise = new WebGLRenderTarget(256, 256, {type: UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping});
  targets.push(noise);
  screen.draw(cloud, noise);
  cloud.dispose();
  Object.values(bakers).forEach(material => material.dispose());
  renderer.setRenderTarget(null);
  return {sets, noise: noise.texture, dispose: () => targets.forEach(t => t.dispose())};
}

// Cáusticas: la red de luz que dibuja el agua. Se calcula una vez por fotograma en una textura que se repite,
// y de ahí la leen el fondo del estanque, el suelo y los personajes.
export function createCaustics(screen, size = 256) {
  const target = new WebGLRenderTarget(size, size, {type: HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping});
  const material = new ShaderMaterial({glslVersion: GLSL3, vertexShader: vertex, depthTest: false, depthWrite: false, uniforms: {time: {value: 0}},
    fragmentShader: `precision highp float; in vec2 vUv; out vec4 o; uniform float time;
    void main(){ vec2 p = vUv*6.28318-250., i = p; float c = 1.;
      for(int n=0;n<5;n++){ float t = time*(1.-3.5/float(n+1));
        i = p+vec2(cos(t-i.x)+sin(t+i.y), sin(t-i.y)+cos(t+i.x));
        c += 1./length(vec2(p.x/(sin(i.x+t)/.005), p.y/(cos(i.y+t)/.005))); }
      c = 1.17-pow(c/5.,1.4); o = vec4(vec3(min(pow(abs(c),8.),1.6)),1.); }`});
  return {
    texture: target.texture,
    update(time) { material.uniforms.time.value = time; screen.draw(material, target); },
    dispose() { target.dispose(); material.dispose(); },
  };
}
