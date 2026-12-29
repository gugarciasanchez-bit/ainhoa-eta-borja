// Luz del teatrillo: lo que se añade a los materiales (dispersión de luz, luz de borde, cáusticas, reflejo del suelo)
// y los pasos finales de cada fotograma (oclusión, niebla, brillo y mapeo de tonos).
import {
  Color, DepthTexture, GLSL3, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Matrix4, NearestFilter, PerspectiveCamera,
  ShaderMaterial, UnsignedIntType, Vector2, Vector3, WebGLRenderTarget,
} from 'three';

export const shared = () => ({
  uTime: {value: 0}, uCaustics: {value: null}, uNoise: {value: null},
  uMirror: {value: null}, uMirrorMatrix: {value: new Matrix4()},
  uFeet: {value: Array.from({length: 6}, () => new Vector3(0, -9, 0))},   // x, z y radio de lo que toca el suelo
});

export function enrich(material, uniforms, {scatter = 0, scatterColor = '#ffffff', rim = .5, rimColor = '#ffd9a0', caustics = 1, mirror = false} = {}) {
  const own = {uScatter: {value: new Color(scatterColor).multiplyScalar(scatter)}, uRim: {value: new Color(rimColor).multiplyScalar(rim)}, uCausticGain: {value: caustics}};
  material.userData.light = own;
  material.customProgramCacheKey = () => `ramo-${scatter > 0}-${mirror}`;
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms, own);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWorld;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
            w = instanceMatrix * w;
          #endif
          vWorld = (modelMatrix * w).xyz; }`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        uniform vec3 uScatter, uRim; uniform float uCausticGain, uTime; uniform sampler2D uCaustics, uMirror; uniform mat4 uMirrorMatrix; uniform vec3 uFeet[6];`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        ${scatter > 0 ? `
        // Dispersión de luz: la claridad pasa a través de pétalos, velo, hojas y piel
        for (int i = 0; i < 2; i++) {
          vec3 L = i == 0 ? directionalLights[0].direction : directionalLights[1].direction;
          vec3 light = i == 0 ? directionalLights[0].color : directionalLights[1].color;
          float facing = dot(normal, L);
          float through = pow(saturate(dot(geometryViewDir, -normalize(L + normal * .35))), 2.5) * 1.6;
          float wrap = saturate((facing + .55) / 1.55) - saturate(facing);
          reflectedLight.directDiffuse += (through + wrap + saturate(-facing) * .35) * light * uScatter * diffuseColor.rgb * RECIPROCAL_PI;
        }` : ''}
        // Cáusticas: el estanque devuelve la luz hacia el escenario
        { float near = smoothstep(1.4, 4.3, vWorld.z) * smoothstep(3.4, .1, vWorld.y) * uCausticGain;
          vec2 q = vec2(vWorld.x, vWorld.z * .8 - vWorld.y * .7) * .42;
          float c = texture2D(uCaustics, q).r;
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1., .96, .82) * c * near * .75; }`)
      .replace('#include <opaque_fragment>', `
        // Luz de borde
        { float edge = pow(1. - saturate(dot(normal, geometryViewDir)), 3.);
          vec3 up = (viewMatrix * vec4(normalize(vec3(.45, .75, -.5)), 0.)).xyz;
          outgoingLight += uRim * edge * (.25 + saturate(dot(normal, up)) * 1.2); }
        ${mirror ? `
        { float touch = 1.;
          for (int i = 0; i < 6; i++) { float d = length(vWorld.xz - uFeet[i].xy); touch *= 1. - .62 * exp(-d * d / max(uFeet[i].z * uFeet[i].z, .0001)); }
          outgoingLight *= touch;
          // Reflejo plano: la escena vista del revés, más borrosa donde la baldosa es más rugosa
          vec4 m = uMirrorMatrix * vec4(vWorld, 1.);
          vec2 uv = m.xy / m.w + (normal.xy - normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz).xy) * .10;
          float lod = roughnessFactor * 7.;
          vec3 seen = (textureLod(uMirror, uv, lod).rgb * 2. + textureLod(uMirror, uv + vec2(.004, .002) * lod, lod).rgb + textureLod(uMirror, uv - vec2(.004, .002) * lod, lod).rgb) * .25;
          float fresnel = .13 + .87 * pow(1. - saturate(geometryViewDir.y * 0. + dot(normal, geometryViewDir)), 4.);
          outgoingLight = mix(outgoingLight, seen, clamp(fresnel * (1. - roughnessFactor * .9), 0., .75)); }` : ''}
        #include <opaque_fragment>`);
  };
  return material;
}

/* ---------- Reflejo plano ---------- */
export function createMirror(renderer, uniforms, height) {
  const camera = new PerspectiveCamera(), bias = new Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  const position = new Vector3(), forward = new Vector3();
  let target;
  return {
    resize(width, size) {
      target?.dispose();
      target = new WebGLRenderTarget(width, size, {type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter});
      uniforms.uMirror.value = target.texture;
    },
    render(scene, view, hidden) {
      view.getWorldDirection(forward);
      position.setFromMatrixPosition(view.matrixWorld);
      camera.position.set(position.x, 2 * height - position.y, position.z);
      camera.up.set(0, -1, 0);
      camera.lookAt(position.x + forward.x, 2 * height - position.y - forward.y, position.z + forward.z);
      camera.projectionMatrix.copy(view.projectionMatrix);
      camera.projectionMatrixInverse.copy(view.projectionMatrixInverse);
      camera.updateMatrixWorld();
      uniforms.uMirrorMatrix.value.copy(bias).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
      hidden.forEach(mesh => { mesh.visible = false; });
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, camera);
      hidden.forEach(mesh => { mesh.visible = true; });
    },
    dispose() { target?.dispose(); },
  };
}

/* ---------- Pasos finales ---------- */
const vertexShader = 'out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (fragmentShader, uniforms, defines) => new ShaderMaterial({glslVersion: GLSL3, depthTest: false, depthWrite: false, vertexShader, uniforms, defines,
  fragmentShader: 'precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;\n' + fragmentShader});

export function createFinish(renderer, screen, uniforms, sun) {
  let scene, half, soft, glow = [], quality;
  const v = value => ({value});
  // Oclusión ambiental y niebla volumétrica, a media resolución. Sale: luz en la niebla, densidad, oclusión y profundidad.
  const air = pass(`
    uniform sampler2D tDepth, tShadow, uNoise; uniform mat4 inverseProjection, cameraWorld, shadowMatrix, projection; uniform vec2 pixel; uniform float uTime;
    float unpackDepth(vec4 c){ return dot(c, vec4(255./256., 255./256./256., 255./256./65536., 1./16777216.)); }
    vec3 viewAt(vec2 uv){ vec4 p = inverseProjection * vec4(vec3(uv, texture(tDepth, uv).r)*2.-1., 1.); return p.xyz/p.w; }
    float dither(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
    void main(){
      vec3 p = viewAt(vUv); float jitter = dither(gl_FragCoord.xy), ao = 1.;
      #if AO_SAMPLES > 0
      if (-p.z < 26.) {
        vec3 r = viewAt(vUv+vec2(pixel.x,0.))-p, l = p-viewAt(vUv-vec2(pixel.x,0.)), u = viewAt(vUv+vec2(0.,pixel.y))-p, d = p-viewAt(vUv-vec2(0.,pixel.y));
        vec3 n = normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d));
        float radius = .42, size = radius*projection[1][1]*.5/-p.z, sum = 0.;
        for (int i=0;i<AO_SAMPLES;i++){ float k = (float(i)+.5)/float(AO_SAMPLES), a = (float(i)+jitter)*2.39996;
          vec2 uv = vUv + vec2(cos(a)*projection[0][0]/projection[1][1], sin(a))*size*sqrt(k);
          vec3 q = viewAt(uv)-p; float len = length(q)+1e-4; sum += max(0., dot(n,q)/len-.12)*smoothstep(radius*2.2, radius*.3, len); }
        ao = clamp(1.-sum*2.1/float(AO_SAMPLES), 0., 1.);
      }
      #endif
      vec3 from = cameraWorld[3].xyz, to = (cameraWorld*vec4(p,1.)).xyz, ray = to-from; float dist = length(ray); ray /= dist;
      // Solo hay niebla dentro del escenario, detrás de la embocadura
      float a = max(0., (4.-from.z)/ray.z), b = min(dist, max(a, (-8.6-from.z)/ray.z)), stride = max(0., b-a)/float(FOG_STEPS), lit = 0., dense = 0.;
      for (int i=0;i<FOG_STEPS;i++){
        vec3 w = from + ray*(a+(float(i)+jitter)*stride);
        float n = texture(uNoise, w.xz*.09+vec2(uTime*.012,0.)).r*texture(uNoise, vec2(w.x*.07-uTime*.01, w.y*.12)).g*4.;
        float density = (.006 + .045*exp(-max(w.y,0.)*.8)*smoothstep(3.5,-4.,w.z)) * n * step(-.05,w.y);
        vec4 s = shadowMatrix*vec4(w,1.); vec3 c = s.xyz/s.w;
        float seen = any(lessThan(c,vec3(0.)))||any(greaterThan(c,vec3(1.))) ? 1. : step(c.z-.002, unpackDepth(texture(tShadow,c.xy)));
        float beam = smoothstep(.42,.62,texture(uNoise, vec2(c.x*.62+.1, .37)).g);   // haces entre bambalinas
        float through = exp(-dense);
        lit += seen*beam*density*through*stride; dense += density*stride;
      }
      o = vec4(lit, dense, ao, -p.z);
    }`, {tDepth: v(null), tShadow: v(null), uNoise: uniforms.uNoise, uTime: uniforms.uTime, inverseProjection: v(null), projection: v(null), cameraWorld: v(null), shadowMatrix: v(null), pixel: v(new Vector2())}, {AO_SAMPLES: 8, FOG_STEPS: 10});
  const blur = pass(`uniform sampler2D tAir; uniform vec2 pixel;
    void main(){ vec4 c = texture(tAir,vUv); vec3 sum = vec3(0.); float total = 0.;
      for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec4 s = texture(tAir, vUv+(vec2(x,y)+.5)*pixel); float w = 1./(.02+abs(s.a-c.a)*(1./max(c.a,1.))*4.); sum += s.rgb*w; total += w; }
      o = vec4(sum/total, c.a); }`, {tAir: v(null), pixel: v(new Vector2())});
  const bright = pass(`uniform sampler2D tScene; uniform vec2 pixel;
    void main(){ vec3 s = vec3(0.); for(int y=0;y<2;y++) for(int x=0;x<2;x++) s += min(texture(tScene, vUv+(vec2(x,y)*2.-1.)*pixel).rgb, vec3(14.)); s *= .25;
      float l = max(s.r,max(s.g,s.b)); o = vec4(s*smoothstep(1.05,2.4,l), 1.); }`, {tScene: v(null), pixel: v(new Vector2())});
  const spread = pass(`uniform sampler2D tGlow; uniform vec2 pixel;
    void main(){ vec3 s = texture(tGlow,vUv).rgb*.227; s += (texture(tGlow,vUv+pixel*1.385).rgb+texture(tGlow,vUv-pixel*1.385).rgb)*.316; s += (texture(tGlow,vUv+pixel*3.231).rgb+texture(tGlow,vUv-pixel*3.231).rgb)*.07; o = vec4(s,1.); }`, {tGlow: v(null), pixel: v(new Vector2())});
  const finish = pass(`uniform sampler2D tScene, tAir, tGlowA, tGlowB; uniform float flash, uTime; uniform vec3 fogLight, fogShade;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    // Mapeo de tonos «Neutral» de Khronos: recoge las luces fuertes sin apagar los colores
    vec3 tone(vec3 c){ float x = min(c.r,min(c.g,c.b)), offset = x<.08 ? x-6.25*x*x : .04; c -= offset; float peak = max(c.r,max(c.g,c.b)); const float start = .76; if(peak<start) return c;
      float d = 1.-start, top = 1.-d*d/(peak+d-start); c *= top/peak; float g = 1.-1./(.15*(peak-top)+1.); return mix(c, vec3(top), g); }
    void main(){
      vec3 c = texture(tScene,vUv).rgb; vec4 air = texture(tAir,vUv);
      c *= mix(vec3(.30,.24,.26), vec3(1.), air.b);                    // oclusión, con un punto cálido
      c = c*exp(-air.g) + fogLight*air.r + fogShade*(1.-exp(-air.g));  // niebla
      c += texture(tGlowA,vUv).rgb*.5 + texture(tGlowB,vUv).rgb*.5;  // brillo
      c *= 1.04 - .34*pow(length((vUv-.5)*vec2(.9,1.)),2.4)*1.6;
      c = tone(c*1.06);
      c = mix(c, vec3(.55,.16,.18), flash*.35*length(vUv-.5)*1.6);
      c = pow(max(c,0.), vec3(1./2.2)); c = mix(c, c*c*(3.-2.*c), .22);
      o = vec4(c + (hash(gl_FragCoord.xy+fract(uTime)*90.)-.5)/160., 1.); }`,
    {tScene: v(null), tAir: v(null), tGlowA: v(null), tGlowB: v(null), flash: v(0), uTime: uniforms.uTime, fogLight: v(new Color('#ffdca6').multiplyScalar(2.6)), fogShade: v(new Color('#a9bccb').multiplyScalar(.75))});

  const plain = (w, h, options) => new WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), {type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, ...options});
  const free = () => [scene, half, soft, ...glow].forEach(t => { t?.depthTexture?.dispose(); t?.dispose(); });

  return {
    flash: finish.uniforms.flash,
    resize(w, h, level) {
      free();
      quality = level;
      scene = plain(w, h, {depthBuffer: true, samples: level.samples});
      scene.depthTexture = new DepthTexture(w, h, UnsignedIntType);
      scene.depthTexture.minFilter = scene.depthTexture.magFilter = NearestFilter;
      half = plain(w / 2, h / 2); soft = plain(w / 2, h / 2);
      glow = [plain(w / 4, h / 4), plain(w / 4, h / 4), plain(w / 12, h / 12), plain(w / 12, h / 12)];
      if (air.defines.AO_SAMPLES !== level.ao || air.defines.FOG_STEPS !== level.fog) {
        air.defines.AO_SAMPLES = level.ao; air.defines.FOG_STEPS = level.fog; air.needsUpdate = true;
      }
    },
    render(world, camera) {
      renderer.setRenderTarget(scene);
      renderer.clear();
      renderer.render(world, camera);
      const run = (material, values, target) => {
        for (const [key, value] of Object.entries(values)) if (key === 'pixel') material.uniforms.pixel.value.set(...value); else material.uniforms[key].value = value;
        screen.draw(material, target);
      };
      run(air, {tDepth: scene.depthTexture, tShadow: sun.shadow.map.texture, inverseProjection: camera.projectionMatrixInverse, projection: camera.projectionMatrix,
        cameraWorld: camera.matrixWorld, shadowMatrix: sun.shadow.matrix, pixel: [1 / scene.width, 1 / scene.height]}, half);
      run(blur, {tAir: half.texture, pixel: [1 / half.width, 1 / half.height]}, soft);
      run(bright, {tScene: scene.texture, pixel: [1 / scene.width, 1 / scene.height]}, glow[0]);
      for (const [a, b, source] of [[glow[0], glow[1], glow[0]], [glow[2], glow[3], glow[0]]]) {
        for (let i = 0; i < 2; i++) {
          run(spread, {tGlow: (i ? a : source).texture, pixel: [1 / a.width, 0]}, b);
          run(spread, {tGlow: b.texture, pixel: [0, 1 / a.height]}, a);
        }
      }
      run(finish, {tScene: scene.texture, tAir: soft.texture, tGlowA: glow[0].texture, tGlowB: glow[2].texture}, null);
    },
    get quality() { return quality; },
    dispose() { free(); [air, blur, bright, spread, finish].forEach(m => m.dispose()); },
  };
}
