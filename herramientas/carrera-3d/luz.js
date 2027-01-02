// El acabado de la imagen: oclusión ambiental, resplandor de las luces, bruma con sol y color de película.
// La escena se dibuja en alto rango y aquí se convierte en la imagen final. Hay cuatro niveles, del móvil sencillo al ordenador.
import {DepthTexture, HalfFloatType, LinearFilter, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, UnsignedByteType, UnsignedIntType, Vector2, Vector3, WebGLRenderTarget, Matrix4, Color} from 'three';
export const LEVELS = [
  {steps: 5, samples: 0, ao: 0, bloom: 0, shadow: 1024, soft: 1.2},
  {steps: 7, samples: 4, ao: 0, bloom: 3, shadow: 1024, soft: 1.6},
  {steps: 8, samples: 4, ao: 7, bloom: 4, shadow: 1536, soft: 1.7},
  {steps: 12, samples: 4, ao: 12, bloom: 5, shadow: 2048, soft: 1.9},
];
const vertex = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fragmentShader, uniforms, defines = {}) => new ShaderMaterial({vertexShader: vertex, fragmentShader, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, {value}])), defines, depthTest: false, depthWrite: false, toneMapped: false});

export function createFinish(renderer) {
  const scene = new Scene(), flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new Mesh(new PlaneGeometry(2, 2)); quad.frustumCulled = false; scene.add(quad);
  const px = () => new Vector2(1, 1), half = {type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false};
  let level = -1, main = null, ao = null, aoBlur = null, mips = [], W = 1, H = 1;
  // Oclusión ambiental a media resolución, a partir de la profundidad
  const aoMat = pass(`uniform sampler2D depth;uniform mat4 inv,proj;uniform vec2 px;uniform float near,far;varying vec2 v;
vec3 pos(vec2 u){vec4 p=inv*vec4(vec3(u,texture2D(depth,u).r)*2.-1.,1.);return p.xyz/p.w;}
void main(){float d0=texture2D(depth,v).r;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec3 p=pos(v);if(-p.z>140.){gl_FragColor=vec4(1.);return;}
vec3 a=pos(v+vec2(px.x,0.))-p,b=p-pos(v-vec2(px.x,0.)),c=pos(v+vec2(0.,px.y))-p,d=p-pos(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float R=clamp(.55+(-p.z)*.035,.55,3.2),scale=R*proj[1][1]*.5/-p.z,turn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;scale=min(scale,.16);float aspect=px.x/px.y;
for(int i=0;i<N;i++){float t=(float(i)+.5)/float(N),g=turn+float(i)*2.39996;vec2 q=v+vec2(cos(g)*aspect,sin(g))*scale*sqrt(t);vec3 e=pos(q)-p;float l=dot(e,e);o+=max(0.,dot(e,n)-.018*-p.z*.12-.012)/(l+.02*R)*smoothstep(R*R*1.6,0.,l)*R;}
float k=1.-clamp(o*1.15/float(N),0.,.82);gl_FragColor=vec4(mix(k,1.,smoothstep(70.,140.,-p.z)),clamp(-p.z/160.,0.,1.),0.,1.);}`, {depth: null, inv: new Matrix4(), proj: new Matrix4(), px: px(), near: .3, far: 1600}, {N: 8});
  const blurMat = pass(`uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec2 c=texture2D(map,v).rg;float s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=texture2D(map,v+(vec2(x,y)+.5)*px).rg;float k=exp(-abs(q.g-c.g)*220.)+1e-4;s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`, {map: null, px: px()});
  // Resplandor: solo lo que de verdad brilla, en varias escalas
  const brightMat = pass(`uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec3 s=vec3(0.);float w=0.;for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 c=min(texture2D(map,v+(vec2(x,y)*2.-1.)*px).rgb,vec3(14.));float m=max(c.r,max(c.g,c.b)),k=1./(1.+m);s+=c*(smoothstep(1.25,2.6,m))*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`, {map: null, px: px()});
  const downMat = pass(`uniform sampler2D map;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(map,v).rgb*4.;c+=texture2D(map,v+px*vec2(1.,1.)).rgb+texture2D(map,v+px*vec2(-1.,1.)).rgb+texture2D(map,v+px*vec2(1.,-1.)).rgb+texture2D(map,v+px*vec2(-1.,-1.)).rgb;gl_FragColor=vec4(c/8.,1.);}`, {map: null, px: px()});
  const upMat = pass(`uniform sampler2D map,add;uniform vec2 px;varying vec2 v;void main(){vec3 c=vec3(0.);c+=texture2D(map,v+px*vec2(-2.,0.)).rgb+texture2D(map,v+px*vec2(2.,0.)).rgb+texture2D(map,v+px*vec2(0.,2.)).rgb+texture2D(map,v+px*vec2(0.,-2.)).rgb;c+=2.*(texture2D(map,v+px*vec2(1.,1.)).rgb+texture2D(map,v+px*vec2(-1.,1.)).rgb+texture2D(map,v+px*vec2(1.,-1.)).rgb+texture2D(map,v+px*vec2(-1.,-1.)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(add,v).rgb,1.);}`, {map: null, add: null, px: px()});
  // Imagen final
  const last = pass(`uniform sampler2D map,depth,ao,bloom;uniform vec3 sun,warm;uniform mat4 inv,world;uniform vec2 px;uniform float exposure,haze,inside;varying vec2 v;uniform vec2 focus;uniform float rush;
vec3 aces(vec3 c){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(B*c,0.,1.);}
void main(){vec4 c4=texture2D(map,v);vec3 c=c4.rgb;float d=texture2D(depth,v).r;vec4 q=inv*vec4(vec3(v,d)*2.-1.,1.);vec3 e=q.xyz/q.w;float calm=1.;
if(rush>.001&&c4.a>.02&&d<.99999){   // desenfoque de velocidad: cuanto más cerca, más corre; los karts (alfa 0) se quedan nítidos
vec2 dir=(v-focus)*min(.2,rush/max(-e.z,1.));if(length(dir/px)>1.5){calm=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=c4.a;vec3 s=c*w;for(int i=0;i<PASOS;i++){vec4 t=texture2D(map,v-dir*((float(i)+j)/float(PASOS)*1.15-.2));t.rgb=min(t.rgb,vec3(6.));s+=t.rgb*t.a;w+=t.a;}c=mix(c,s/w,c4.a);}}
#ifdef FILO
if(calm>.5){
vec3 n=texture2D(map,v+vec2(px.x,0.)).rgb+texture2D(map,v-vec2(px.x,0.)).rgb+texture2D(map,v+vec2(0.,px.y)).rgb+texture2D(map,v-vec2(0.,px.y)).rgb;c=max(c+clamp((c-n*.25)*.22,-.12,.12),0.);}
#endif
float far=length(e);vec3 dir=normalize((world*vec4(e,0.)).xyz);
#ifdef AO
float a=texture2D(ao,v).r;c*=mix(vec3(a),vec3(1.),vec3(.16,.10,.06)*(1.-a));c*=mix(1.,a,.18);
#endif
float s=max(dot(dir,sun),0.),air=d>.99999?.55:1.-exp(-far*haze);c+=warm*air*(pow(s,5.)*.2+pow(s,28.)*.28)*(1.-inside);
#ifdef BLOOM
c+=texture2D(bloom,v).rgb*.16;
#endif
c=aces(c*exposure);
float l=dot(c,vec3(.2126,.7152,.0722)),m=max(c.r,max(c.g,c.b)),sat=(m-min(c.r,min(c.g,c.b)))/(m+1e-4);c=mix(vec3(l),c,1.+.42*(1.-sat));
c+=vec3(.02,.008,-.018)*smoothstep(.35,.95,l)+vec3(.002,.001,.008)*(1.-smoothstep(0.,.45,l));c=mix(c,c*c*(3.-2.*c),.16);
vec2 k=v-.5;c*=1.-dot(k,k)*.34;c=clamp(c,0.,1.);c=mix(1.055*pow(c,vec3(.41666))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);}`,
    {map: null, depth: null, ao: null, bloom: null, sun: new Vector3(0, 1, 0), warm: new Color('#ffcf90'), inv: new Matrix4(), world: new Matrix4(), px: px(), exposure: 1, haze: .004, inside: 0, focus: new Vector2(.5, .5), rush: 0}, {PASOS: 8});
  const run = (material, target) => { quad.material = material; renderer.setRenderTarget(target); renderer.render(scene, flat); };
  const clear = () => { for (const t of [main, ao, aoBlur, ...mips.flat()]) { t?.depthTexture?.dispose(); t?.dispose(); } main = ao = aoBlur = null; mips = []; };
  function build() {
    clear(); const L = LEVELS[level], depthTexture = new DepthTexture(W, H, UnsignedIntType); depthTexture.minFilter = depthTexture.magFilter = NearestFilter;
    main = new WebGLRenderTarget(W, H, {...half, depthBuffer: true, samples: L.samples, depthTexture}); last.uniforms.map.value = main.texture; last.uniforms.depth.value = depthTexture; last.uniforms.px.value.set(1 / W, 1 / H); last.defines = {PASOS: L.steps, ...L.ao ? {AO: 1, FILO: 1} : {}, ...L.bloom ? {BLOOM: 1} : {}}; last.needsUpdate = true;
    if (L.ao) { const w = Math.ceil(W / 2), h = Math.ceil(H / 2), o = {type: UnsignedByteType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter}; ao = new WebGLRenderTarget(w, h, o); aoBlur = new WebGLRenderTarget(w, h, o); aoMat.defines.N = L.ao; aoMat.needsUpdate = true; aoMat.uniforms.depth.value = depthTexture; aoMat.uniforms.px.value.set(1 / w, 1 / h); blurMat.uniforms.map.value = ao.texture; blurMat.uniforms.px.value.set(1 / w, 1 / h); last.uniforms.ao.value = aoBlur.texture; }
    for (let i = 0; i < L.bloom; i++) { const w = Math.max(2, W >> i + 2), h = Math.max(2, H >> i + 2); mips.push([new WebGLRenderTarget(w, h, half), i < L.bloom - 1 ? new WebGLRenderTarget(w, h, half) : null]); }
  }
  return {
    get level() { return level; }, look: last.uniforms,
    size(w, h, next = level) { w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h)); if (w === W && h === H && next === level) return; W = w; H = h; level = next; build(); },
    render(world, camera) {
      const L = LEVELS[level]; renderer.setRenderTarget(main); renderer.render(world, camera);
      if (L.ao) { aoMat.uniforms.inv.value.copy(camera.projectionMatrixInverse); aoMat.uniforms.proj.value.copy(camera.projectionMatrix); run(aoMat, ao); run(blurMat, aoBlur); }
      if (L.bloom) {
        brightMat.uniforms.map.value = main.texture; brightMat.uniforms.px.value.set(1 / W, 1 / H); run(brightMat, mips[0][0]);
        for (let i = 1; i < mips.length; i++) { const from = mips[i - 1][0]; downMat.uniforms.map.value = from.texture; downMat.uniforms.px.value.set(1 / from.width, 1 / from.height); run(downMat, mips[i][0]); }
        let top = mips.at(-1)[0]; for (let i = mips.length - 2; i >= 0; i--) { upMat.uniforms.map.value = top.texture; upMat.uniforms.add.value = mips[i][0].texture; upMat.uniforms.px.value.set(.5 / top.width, .5 / top.height); run(upMat, mips[i][1]); top = mips[i][1]; } last.uniforms.bloom.value = top.texture;
      }
      last.uniforms.inv.value.copy(camera.projectionMatrixInverse); last.uniforms.world.value.copy(camera.matrixWorld); run(last, null);
    },
    dispose() { clear(); for (const m of [aoMat, blurMat, brightMat, downMat, upMat, last]) m.dispose(); quad.geometry.dispose(); },
  };
}
