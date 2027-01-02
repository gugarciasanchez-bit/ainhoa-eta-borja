// Relieve: mapas de normales sacados de las propias texturas, y variaciones grandes y pequeñas para que ninguna superficie parezca lisa.
import {CanvasTexture, LinearMipmapLinearFilter, MeshStandardMaterial, RepeatWrapping, Vector2} from 'three';
const done = new WeakMap();
// Lo claro sobresale y lo oscuro se hunde; con fuerza negativa, al revés (ladrillo con la junta clara)
export function normals(map) {
  if (done.has(map)) return done.get(map);
  const w = Math.min(512, map.image.width), h = Math.min(512, map.image.height), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(map.image, 0, 0, w, h);
  const img = g.getImageData(0, 0, w, h), d = img.data, n = w * h, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
  for (let y = 0; y < h; y++) { const u = (y + h - 1) % h * w, b = (y + 1) % h * w, o = y * w; for (let x = 0; x < w; x++) { const l = (x + w - 1) % w, r = (x + 1) % w, dx = (a[o + r] - a[o + l]) * 2 + (a[u + r] - a[u + l] + a[b + r] - a[b + l]), dy = (a[u + x] - a[b + x]) * 2 + (a[u + l] - a[b + l] + a[u + r] - a[b + r]), k = 1 / Math.sqrt(dx * dx + dy * dy + 1), i = (o + x) * 4; d[i] = 127.5 - dx * k * 127.5; d[i + 1] = 127.5 - dy * k * 127.5; d[i + 2] = 127.5 + k * 127.5; d[i + 3] = 255; } }
  g.putImageData(img, 0, 0); const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = map.anisotropy; t.minFilter = LinearMipmapLinearFilter; done.set(map, t); return t;
}
const NOISE = `float rH(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float rN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rH(i),rH(i+vec2(1.,0.)),f.x),mix(rH(i+vec2(0.,1.)),rH(i+1.),f.x),f.y);}
`;
// Manchas, desgaste y humedad según el sitio del mundo. wet: brillos en el asfalto; grime: suciedad al pie de las paredes
export function weather(m, {vary = .22, wet = 0, scale = .12, wall = false} = {}) {
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 rW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nrW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = 'varying vec3 rW;\n' + NOISE + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
vec2 rP=${wall ? 'vec2(rW.x+rW.z,rW.y*.55)' : 'rW.xz'};float rA=rN(rP*${scale.toFixed(3)})*.6+rN(rP*${(scale * 3.7).toFixed(3)})*.4,rB=rN(rP*${(scale * 21).toFixed(3)});diffuseColor.rgb*=1.+(rA-.5)*${(vary * 2).toFixed(3)}+(rB-.5)*${(vary * .7).toFixed(3)};${wet ? `float rC=smoothstep(.56,.74,rA);diffuseColor.rgb*=1.-rC*.22;` : ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${wet ? `roughnessFactor=mix(roughnessFactor,.3,rC*${wet.toFixed(2)});` : `roughnessFactor=clamp(roughnessFactor*(.86+rB*.28),.04,1.);`}`);
  }; m.customProgramCacheKey = () => `tiempo${vary}${wet}${scale}${wall}`; return m;
}
// Material con relieve si su textura se repite. relief: fuerza; weathered: opciones de weather() o false
export function solid({relief = .55, weathered = {}, ...o}) {
  const m = new MeshStandardMaterial({roughness: .88, metalness: 0, ...o}); if (!o.map || o.map.wrapS !== RepeatWrapping || !relief) return m;
  m.normalMap = normals(o.map); m.normalScale = new Vector2(relief, relief); return weathered ? weather(m, weathered) : m;
}
