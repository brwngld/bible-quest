// What every place in the book is painted with: light, wind, pictures standing in the world, and glows.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
export { THREE };
export const U = { time: { value: 0 }, fall: { value: 0 }, dusk: { value: 0 }, sun: { value: new THREE.Vector3(1, 1, 1) }, air: { value: new THREE.Vector4(0, 0, 0, 0) } };
export const WIND = `float wind(vec2 p){ float g=.5+.5*sin(time*.62-p.x*.17+p.y*.06+1.7*sin(time*.23+p.x*.05)); return .25+g*g*1.35+.28*sin(time*2.7+p.x*1.1+p.y*.7)*(.4+g)+.12*sin(time*5.3+p.x*2.9); }`;
const VERT = `attribute vec2 aux; uniform float time; ${WIND} varying vec2 vUv; varying float vTone, vDepth, vSway; varying vec3 vP;
void main(){ vUv=uv; vTone=aux.y; vSway=aux.x; vec4 w=modelMatrix*vec4(position,1.); if(aux.x!=0.){ float b=aux.x*wind(w.xz); w.x+=b; w.y-=abs(b)*.22; } vP=w.xyz; vec4 m=viewMatrix*w; vDepth=-m.z; gl_Position=projectionMatrix*m; }`;
export const GRADE = `uniform float fall, dusk; uniform vec3 sun; uniform vec4 air; vec3 grade(vec3 c){ c*=sun; float l=dot(c,vec3(.3,.59,.11)); c=mix(c,l*vec3(.92,.74,.9),.62*fall); c=mix(c,c*vec3(1.05,.72,.6),dusk*.6); return c*(1.-.42*fall); }
vec3 hazeCol(){ return mix(mix(mix(vec3(1.,.87,.6),vec3(.98,.56,.34),dusk),vec3(.36,.22,.32),fall*.85),air.rgb,air.a); }
uniform float time; float shade(vec2 p){ p=p*.045+vec2(time*.035,time*.012); float c=sin(p.x*2.+1.3*sin(p.y*1.7+p.x))*sin(p.y*2.3+1.1*sin(p.x*1.3)); return 1.-.26*smoothstep(.05,.6,c); }
float lh(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float ln(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lh(i),lh(i+vec2(1,0)),f.x),mix(lh(i+vec2(0,1)),lh(i+vec2(1,1)),f.x),f.y); }
// sunlight coming down through leaves: pools of light that stir with the wind
vec3 dapple(vec2 p, float far){ vec2 s=vec2(.22*sin(time*.62-p.x*.17),.12*sin(time*.9+p.x*.3)); float a=ln(p*vec2(.42,.6)+s*.4)*.62+ln(p*vec2(1.5,2.1)+s+9.)*.38, k=smoothstep(.40,.60,a); return mix(vec3(1.),mix(vec3(.60,.70,.74),vec3(1.16,1.10,.94),k),(1.-.75*fall)*(1.-far)); }`;
const FRAG = `uniform sampler2D map; uniform float hazeK, cloud; uniform vec4 tint; varying vec2 vUv; varying float vTone, vDepth, vSway; varying vec3 vP; ${GRADE}
void main(){ vec2 q=vUv; if(vSway>.02){ float r=min(vSway,.2)*5.; q+=vec2(sin(vP.x*3.1+vP.y*4.3+time*3.1),cos(vP.x*4.7-vP.y*2.9+time*2.6))*.00085*r*(.6+.4*sin(time*.62-vP.x*.17)); } // leaves stir on the branch
 vec4 c=texture2D(map,q,clamp((vDepth-17.)*.022,0.,1.1)); if(c.a<.01) discard; float h=1.-exp(-max(vDepth-17.,0.)*hazeK); vec3 k=grade(c.rgb*vTone); if(cloud>.5) k*=shade(vP.xz)*dapple(vP.xz,smoothstep(20.,60.,vDepth)); k=mix(k,hazeCol()*c.a,h); gl_FragColor=vec4(k,c.a)*tint.a; }`;
export function material(map, o={}) {
  return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: o.frag || FRAG, uniforms: { ...U, map: { value: map }, hazeK: { value: o.haze ?? .0135 }, cloud: { value: o.cloud || 0 }, cut: { value: -999 }, tint: { value: new THREE.Vector4(1, 1, 1, 1) }, ...(o.uniforms || {}) },
    transparent: !o.solid, depthWrite: !!o.solid, depthTest: !o.nodepth, side: THREE.DoubleSide, blending: o.solid ? THREE.NoBlending : THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: o.add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor });
}
export function mesh(verts, uvs, aux, idx, mat, order=0) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setAttribute('aux', new THREE.Float32BufferAttribute(aux, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, mat); m.renderOrder = order; return m;
}
// one dropped connection should not leave the reader on a dark page
const clampv = v => Math.max(0, Math.min(1, v));
export const again = async (f, tries = 5) => { for (let i = 1;; i++) try { return await f(); } catch (e) { if (i >= tries) throw e; await new Promise(r => setTimeout(r, 300*2**(i-1))); } };
export async function loadArt(onStep) {
  const files = {}; for (const k of ['trees','great','small','cherub','sea','fish','eagle']) files[k] = k+'.webp'; const out = {}, L = new THREE.TextureLoader(); let n = 0;
  await Promise.all(Object.entries(files).map(async ([k, f]) => { const t = await again(() => L.loadAsync('art/'+f)); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.anisotropy = 4; out[k] = t; onStep(++n/Object.keys(files).length); }));
  return out;
}
export function dot(r=64, f) { const c = document.createElement('canvas'); c.width = c.height = r*2; const g = c.getContext('2d'); if (f) f(g, r*2); else { const q = g.createRadialGradient(r, r, 0, r, r, r); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, r*2, r*2); } const t = new THREE.CanvasTexture(c); t.premultiplyAlpha = true; return t; }
const GLOWF = `uniform sampler2D map; uniform vec4 tint; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(map,vUv).rgb*tint.rgb*tint.a,0.); }`;
let glowTex;
export function glowCard(w, h, color, a=1, order=40, tex) { glowTex ||= dot(); const m = mesh([-w/2,-h/2,0, w/2,-h/2,0, w/2,h/2,0, -w/2,h/2,0], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(tex || glowTex, { frag: GLOWF, add: 1 }), order); const c = new THREE.Color(color); m.material.uniforms.tint.value.set(c.r, c.g, c.b, a); m.setGlow = v => m.material.uniforms.tint.value.w = v; return m; }

// one cell of a picture, standing upright in the world
const PIC = { trees: [2048, 2048], great: [2048, 1024], small: [2048, 1024], cherub: [512, 512], sea: [1536, 1152] }; PIC.eagle = [1536, 1152]; PIC.fish = [1536, 1536];
export const CELL = {
  oak: ['trees', 0, 0, 1024, 1024], teal: ['trees', 1024, 0, 1024, 1024], palm: ['trees', 0, 1024, 512, 1024], cypress: ['trees', 512, 1024, 512, 1024], gold: ['trees', 1024, 1024, 1024, 1024], life: ['great', 0, 0, 1024, 1024], know: ['great', 1024, 0, 1024, 1024],
  g0: ['small', 0, 0, 256, 256], g1: ['small', 256, 0, 256, 256], g2: ['small', 512, 0, 256, 256], f0: ['small', 768, 0, 256, 256], f1: ['small', 1024, 0, 256, 256], f2: ['small', 1280, 0, 256, 256], f3: ['small', 1536, 0, 256, 256], fern: ['small', 1792, 0, 256, 256],
  bush: ['small', 0, 256, 512, 256], rose: ['small', 512, 256, 512, 256], big: ['small', 1024, 256, 512, 256], fern2: ['small', 1536, 256, 256, 256], thorn: ['small', 1792, 256, 256, 256], ledge: ['small', 0, 512, 1024, 384], vine: ['small', 1024, 512, 256, 512], vine2: ['small', 1280, 512, 256, 512], fore: ['small', 1536, 512, 512, 512],
  cherub: ['cherub', 0, 0, 512, 512],
};
export const uvOf = ([t, x, y, w, h], flip) => { const [W, H] = PIC[t], e = t === 'trees' || t === 'great' ? 7 : 1.5, a = (x+e)/W, b = (x+w-e)/W, c = 1-(y+h-e)/H, d = 1-(y+e)/H; return flip ? [b,c,a,c,a,d,b,d] : [a,c,b,c,b,d,a,d]; };
const FIG = `uniform sampler2D map; uniform vec4 tint; uniform float rad, coat, hazeK, rows, cut; varying vec2 vUv; varying float vTone, vDepth; varying vec3 vP; ${GRADE}
void main(){ if(vP.y<cut) discard; vec4 c=texture2D(map,vUv); if(c.a<.02) discard; vec3 o=c.rgb/c.a; 
 float gl=dot(o,vec3(.3,.59,.11)); vec3 k=mix(vec3(gl),o,.86)*vec3(1.,.97,.86); k=mix(k,k*vec3(.62,.8,.55),(1.-smoothstep(0.,.45,fract(vUv.y*rows)))*.45); vec3 lit=min(o*1.12+vec3(.17,.12,.04)*(1.05-vUv.y*0.),1.); k=mix(k,lit,rad); vec3 gr=grade(k); gr=mix(gr,k,.3*(1.-fall*.5)); o=mix(gr,k,coat); o=mix(o,air.rgb,air.a*(1.-exp(-max(vDepth-18.,0.)*hazeK))); gl_FragColor=vec4(o*c.a,c.a)*tint.a; }`;
export class Card {
  constructor(art, cell, w, h, o={}) {
    this.cell = CELL[cell] || cell; const y = o.center ? -h/2 : 0, s = o.sway || 0;
    this.m = mesh([-w/2,y,0, w/2,y,0, w/2,y+h,0, -w/2,y+h,0], uvOf(this.cell, o.flip), [0,1,0,1,s,1,s,1], [0,1,2,0,2,3], material(art[this.cell[0]], o.figure ? { frag: FIG, uniforms: { rad: { value: 0 }, coat: { value: 0 }, rows: { value: Math.max(1, Math.round(PIC[this.cell[0]][1]/this.cell[4])) } } } : o), o.order ?? 30); this.u = this.m.material.uniforms; this.flip = !!o.flip;
  }
  set alpha(a) { this.u.tint.value.w = a; this.m.visible = a > .01; }
  frame(i, flip, [w, h, n] = [240, 290, 5]) { const c = [this.cell[0], i%n*w, (i/n|0)*h, w, h], a = this.m.geometry.attributes.uv; a.array.set(uvOf(c, flip)); a.needsUpdate = true; }
  wear(art, k) { if (this.cell[0] !== k) { this.cell = [k, ...this.cell.slice(1)]; this.u.map.value = art[k]; if (this.u.rows) this.u.rows.value = Math.max(1, Math.round(PIC[k][1]/this.cell[4])); } }
}

// a patch of grass to spread over the ground, the same on every side
export function makeTurf() { let seed = 4242; const { abs } = Math, R = () => (seed = seed*16807%2147483647)/2147483647, rr = (a, b) => a+(b-a)*R();
  const turf = dot(512, (g, n) => { g.fillStyle = '#2c6330'; g.fillRect(0, 0, n, n); g.lineCap = 'round'; for (let i = 0; i < 9500; i++) { const x = R()*n, y = R()*n, v = R(), w = rr(1.6, 4.6), dx = rr(-9, 9), dy = rr(12, 30); g.strokeStyle = `rgba(${40+v*130|0},${88+v*105|0},${36+v*34|0},.55)`; g.lineWidth = w; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (abs(x+ox-n/2) > n/2+36 || abs(y+oy-n/2) > n/2+36) continue; g.beginPath(); g.moveTo(x+ox, y+oy); g.quadraticCurveTo(x+ox+dx*.2, y+oy-dy*.6, x+ox+dx, y+oy-dy); g.stroke(); } } });
  turf.wrapS = turf.wrapT = THREE.RepeatWrapping; turf.anisotropy = 8; return turf; }
