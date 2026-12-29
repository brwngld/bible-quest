// The shape of the garden, and everything needed to draw it.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
export { THREE };
export const W = 300, WATER = -.6, LIFE = 130, KNOW = 152, GATE = 290;
const { sin, cos, abs, exp, PI } = Math;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x-a)/(b-a))); return t*t*(3-2*t); };
const riverX = z => 73+11*sin(z*.05)*sm(0, -14, z);
export function floorY(x, z) {
  const near = 1.1*sin(x*.055)+.5*sin(x*.15+1)+2.3*exp(-(((x-141)/24)**2))+7*sm(6, -8, x), far = 1.3*sin(x*.06+z*.09)+.6*sin(x*.17-z*.05)+1.5;
  const t = sm(-2, -18, z), y = near*(1-t)+far*t, c = sm(12, 6, abs(x-riverX(z)));
  return y*(1-c)-1.5*c;
}
export const G = x => floorY(x, 0);
export const GROUND = `float ground(float x){ float y=1.1*sin(x*.055)+.5*sin(x*.15+1.)+2.3*exp(-pow((x-141.)/24.,2.))+7.*(1.-smoothstep(-8.,6.,x)), c=1.-smoothstep(6.,12.,abs(x-73.)); return y*(1.-c)-1.5*c; }`; // the same path, for the graphics chip
// ledges, grouped into climbs: [x, height above the ground at the start of the climb, width]
const CLIMBS = {
  pison: [27, [27,3,6], [34,5.7,5.5], [41.5,8.3,8]], gihon: [62, [66,2.6,5], [73,5,5], [81,7.6,7.5]],
  hill: [100, [100,3,5], [107,5.7,5]], oak: [168, [168,3,5], [175,5.7,5]],
  hiddekel: [196, [196,3,5], [203,5.7,5], [196,8.3,5], [204.5,11,8]], euphrates: [236, [236,3,5], [243,5.6,5], [250,8.2,5], [257,10.8,5], [249,13.4,8]], east: [270, [270,3,5], [277,5.7,5]],
};
export const ledges = [], climbs = {};
for (const [k, [x0, ...L]] of Object.entries(CLIMBS)) climbs[k] = L.map(([x, h, w]) => { const l = { x, y: G(x0)+h, w, climb: k }; ledges.push(l); return l; });
export const topOf = k => { const l = climbs[k][climbs[k].length-1]; return { x: l.x, y: l.y, climb: k }; };

export const U = { time: { value: 0 }, fall: { value: 0 }, dusk: { value: 0 }, sun: { value: new THREE.Vector3(1, 1, 1) }, air: { value: new THREE.Vector4(0, 0, 0, 0) }, hero: { value: new THREE.Vector3(0, 0, 0) } };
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
  const files = { sky: 'sky.jpg', him: 'him.webp', her: 'her.webp' }; for (const k of ['trees','great','small','ground','hills','cherub','serpent','sea','fish','eagle']) files[k] = k+'.webp'; const out = {}, L = new THREE.TextureLoader(); let n = 0;
  await Promise.all(Object.entries(files).map(async ([k, f]) => { const t = await again(() => L.loadAsync('art/'+f)); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.anisotropy = 4; out[k] = t; onStep(++n/Object.keys(files).length); }));
  out.ground.wrapS = out.hills.wrapS = out.sky.wrapS = THREE.RepeatWrapping; return out;
}
export function dot(r=64, f) { const c = document.createElement('canvas'); c.width = c.height = r*2; const g = c.getContext('2d'); if (f) f(g, r*2); else { const q = g.createRadialGradient(r, r, 0, r, r, r); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, r*2, r*2); } const t = new THREE.CanvasTexture(c); t.premultiplyAlpha = true; return t; }
const GLOWF = `uniform sampler2D map; uniform vec4 tint; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(map,vUv).rgb*tint.rgb*tint.a,0.); }`;
let glowTex;
export function glowCard(w, h, color, a=1, order=40, tex) { glowTex ||= dot(); const m = mesh([-w/2,-h/2,0, w/2,-h/2,0, w/2,h/2,0, -w/2,h/2,0], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(tex || glowTex, { frag: GLOWF, add: 1 }), order); const c = new THREE.Color(color); m.material.uniforms.tint.value.set(c.r, c.g, c.b, a); m.setGlow = v => m.material.uniforms.tint.value.w = v; return m; }

// one cell of a picture, standing upright in the world
const PIC = { trees: [2048, 2048], great: [2048, 1024], small: [2048, 1024], cherub: [512, 512], sea: [1536, 1152], serpent: [2048, 640], him: [2560, 2800], her: [2560, 2800] }; PIC.eagle = [1536, 1152]; PIC.fish = [1536, 1536];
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

export function buildGarden(scene, art) {
  let seed = 4242; const R = () => (seed = seed*16807%2147483647)/2147483647, rr = (a, b) => a+(b-a)*R(), pick = a => a[R()*a.length|0];
  // sky and far country
  const quad = (x0, x1, y0, y1, z, uv, mat, o) => { const m = mesh([x0,y0,z, x1,y0,z, x1,y1,z, x0,y1,z], uv, [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], mat, o); m.frustumCulled = false; scene.add(m); return m; };
  const sky = quad(-480, 480, -110, 250, -300, [-.1,0,1.1,0,1.1,1,-.1,1], material(art.sky, { solid: 1, haze: 0, nodepth: 1 }), -20); sky.material.depthWrite = false;
  quad(-330, 630, -13, 78, -150, [0,.505,4,.505,4,.999,0,.999], material(art.hills, { haze: .0022 }), -10);
  quad(-250, 550, -9, 34.2, -96, [.3,.002,7.3,.002,7.3,.38,.3,.38], material(art.hills, { haze: .0052 }), -9);
  // the meadow, running back from the path
  const turf = dot(512, (g, n) => { g.fillStyle = '#2c6330'; g.fillRect(0, 0, n, n); g.lineCap = 'round'; for (let i = 0; i < 9500; i++) { const x = R()*n, y = R()*n, v = R(), w = rr(1.6, 4.6), dx = rr(-9, 9), dy = rr(12, 30); g.strokeStyle = `rgba(${40+v*130|0},${88+v*105|0},${36+v*34|0},.55)`; g.lineWidth = w; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (abs(x+ox-n/2) > n/2+36 || abs(y+oy-n/2) > n/2+36) continue; g.beginPath(); g.moveTo(x+ox, y+oy); g.quadraticCurveTo(x+ox+dx*.2, y+oy-dy*.6, x+ox+dx, y+oy-dy); g.stroke(); } } });
  turf.wrapS = turf.wrapT = THREE.RepeatWrapping; turf.anisotropy = 8; { const v = [], u = [], a = [], ix = [], X = 210, zs = []; for (let i = 0; i <= 26; i++) zs.push(1.5-(i/26)**1.7*84); zs.forEach((z, j) => { for (let i = 0; i <= X; i++) { const x = -60+i*2; const y = floorY(x, Math.min(0, z)); v.push(x, y, z); u.push(x/8, z/5); a.push(0, .8+.2*sin(x*.11+z*.21)+.16*sin(x*.031-z*.07)-(y < -.4 ? .3 : 0)); if (i < X && j < zs.length-1) { const p = j*(X+1)+i; ix.push(p, p+1, p+X+1, p+1, p+X+2, p+X+1); } } }); const m = mesh(v, u, a, ix, material(turf, { solid: 1, cloud: 1 }), 0); m.frustumCulled = false; scene.add(m); }
  { const v = [], u = [], a = [], ix = []; for (let i = 0; i <= 420; i++) { const x = -60+i, y = G(x)+.06, d = 11; v.push(x, y, 1.5, x, y-d, 1.5); u.push(x/14, .995, x/14, .02); a.push(0, 1, 0, -.75); if (i < 420) { const p = i*2; ix.push(p, p+1, p+2, p+1, p+3, p+2); } } const m = mesh(v, u, a, ix, material(art.ground, { solid: 1 }), 0); m.frustumCulled = false; scene.add(m); }
  // blades along the edge of the bank, so the path and the front grass melt together
  { const c = document.createElement('canvas'), n = 1024, h = 160; c.width = n; c.height = h; const g = c.getContext('2d'); g.lineCap = 'round';
    for (let i = 0; i < 1500; i++) { const x = R()*n, k = i/1500, len = rr(28, 100)*(1-k*.45), lean = rr(-16, 16), y = h-rr(0, 46), v = clampv(k*.75+R()*.35), w = rr(3, 7); for (const o of [-n, 0, n]) { const q = g.createLinearGradient(0, y-len, 0, y); q.addColorStop(0, `rgb(${70+v*110|0},${130+v*70|0},${44+v*24|0})`); q.addColorStop(1, `rgb(${26+v*50|0},${82+v*52|0},${34+v*14|0})`); g.fillStyle = q; g.beginPath(); g.moveTo(x+o-w/2, y); g.quadraticCurveTo(x+o-w/2+lean*.2, y-len*.6, x+o+lean, y-len); g.quadraticCurveTo(x+o+w/2+lean*.3, y-len*.5, x+o+w/2, y); g.fill(); } }
    g.globalCompositeOperation = 'destination-in'; const f = g.createLinearGradient(0, h-60, 0, h); f.addColorStop(0, '#000f'); f.addColorStop(1, '#0000'); g.fillStyle = f; g.fillRect(0, 0, n, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; const v = [], u = [], a = [], ix = [];
    for (let i = 0; i <= 420; i++) { const x = -60+i, y = G(x), q = clampv((abs(x-73)-8)/5); v.push(x, y-.62*q, 1.53, x, y+.4*q, 1.53); u.push(i/7, 0, i/7, 1); a.push(0, 1, .09*q, 1); if (i < 420) { const p = i*2; ix.push(p, p+2, p+1, p+1, p+2, p+3); } } const m = mesh(v, u, a, ix, material(t), 35); m.frustumCulled = false; scene.add(m); }
  // the river
  const WF = `varying vec3 vP; varying float vDepth; ${GRADE} float w(vec2 p){ return ln(p)*.6+ln(p*2.03+3.7)*.28+ln(p*4.1+1.3)*.12; }
void main(){ vec2 p=vP.xz; float far=smoothstep(10.,-60.,vP.z), t=time; vec2 q=vec2(p.x*.55,p.y*1.15); float a=w(q+vec2(t*.10,t*.62)), b=w(q*1.7+vec2(-t*.16,t*.95)+5.), s=(a-.5)*1.3+(b-.5)*.9;
 vec3 deep=mix(vec3(.03,.22,.27),vec3(.08,.42,.42),smoothstep(-.4,.5,s)), leaf=vec3(.20,.36,.20), sky=vec3(.99,.84,.58); float bankd=abs(p.x-(73.+11.*sin(p.y*.05)*smoothstep(0.,-14.,p.y)));
 vec3 lie=mix(sky,leaf,smoothstep(3.2,8.6,bankd+s*3.4)); vec3 c=mix(deep,lie,clamp(.24+.62*far+s*.34,0.,.94)); // the trees lie dark along the banks, the open sky down the middle
 float g=smoothstep(.70,.80,ln(vec2(p.x*2.6,p.y*5.2)+vec2(t*.5,t*2.1)))*smoothstep(.05,.38,s+.12); c+=vec3(1.,.92,.70)*g*(.55+.5*far);
 float edge=smoothstep(8.4,9.6,bankd+(a-.5)*1.5)*smoothstep(11.2,9.9,bankd); c=mix(c,vec3(.88,.96,.90),edge*.42*(.6+.4*sin(t*1.3+p.y))); c=mix(grade(c),hazeCol(),1.-exp(-max(vDepth-17.,0.)*.010)); float al=mix(.62,.95,far)*smoothstep(48.,56.,vP.x)*mix(1.,1.-smoothstep(8.6,11.4,abs(vP.x-73.)),smoothstep(-9.,-1.,vP.z))*smoothstep(98.,90.,vP.x); gl_FragColor=vec4(c*al,al); }`;
  scene.add(mesh([48,WATER,1.45, 98,WATER,1.45, 98,WATER,-84, 48,WATER,-84], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(null, { frag: WF }), 1));
  scene.add(mesh([62,-4,1.52, 84,-4,1.52, 84,WATER,1.52, 62,WATER,1.52], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(null, { frag: `varying vec3 vP; ${GRADE} void main(){ float b=smoothstep(11.5,9.,abs(vP.x-73.))*smoothstep(-2.2,-1.2,vP.y); float a=.34*b; gl_FragColor=vec4(grade(vec3(.16,.55,.56))*a,a); }` }), 36));

  // planting: rows of cards, gathered into a few large meshes
  const rows = [-62, -46, -32, -21, -13, -7, -4, -3, 0, 1.2, 6.4], bucket = {}, shades = [];
  const plant = (row, cell, x, w, h, o={}) => { const z = rows[row]+(o.dz || 0), y = o.y ?? floorY(x, Math.min(0, z))-.12*(o.sink ?? 1), c = CELL[cell], k = row+'|'+c[0]+'|'+Math.floor(x/42), b = bucket[k] ||= { v: [], u: [], a: [], i: [], row, t: c[0] }; const p = b.v.length/3; if (row < 7 && row !== 5 || row === 5 && h > 1.9) shades.push([x, z, c[0] === 'trees' ? h*.85 : c[0] === 'great' ? h*.6 : w*.95]); const t = o.tone ?? 1, s = o.sway ?? h*(row > 6 ? .055 : .024); b.v.push(x-w/2,y,z, x+w/2,y,z, x+w/2,y+h,z, x-w/2,y+h,z); b.u.push(...uvOf(c, o.flip ?? R() < .5)); const foot = row < 8 ? .72 : .9, top = row < 8 ? 1.07 : 1; b.a.push(0,t*foot,0,t*foot,s,t*top,s,t*top); b.i.push(p,p+1,p+2,p,p+2,p+3); };
  const dry = (x, z, m) => abs(x-riverX(z)) > m, free = x => abs(x-LIFE) > 10 && abs(x-KNOW) > 10;
  [[0, 5.5, 23, .95], [1, 6.5, 20, .97], [2, 7.5, 18, 1], [3, 8.5, 15.5, 1], [4, 10, 13.5, 1.02]].forEach(([row, gap, size, tone]) => { for (let x = -58; x < 358; x += gap*rr(.6, 1.4)) { const z = rows[row]; if (!dry(x, z, 13)) continue; if (row > 2 && !free(x) && R() < .75) continue; const s = size*rr(.72, 1.15), k = pick(['oak','oak','teal','teal','gold','palm','cypress']); const n = k === 'palm' || k === 'cypress'; plant(row, k, x, n ? s*.5 : s, s, { tone: tone*rr(.88, 1.06), sway: s*.0085 }); if (R() < .8) plant(row, pick(['bush','rose','bush']), x+rr(-5, 5), s*.5, s*.25, { tone }); } });
  for (let x = -20; x < 330; x += rr(9, 19)) { if (!dry(x, -7, 12) || !free(x)) continue; const k = pick(['oak','teal','gold','palm']), s = rr(9.5, 13.5); plant(5, k, x, k === 'palm' ? s*.5 : s, s, { sway: s*.0095 }); }
  for (let x = -30; x < 335; x += rr(1.6, 3.6)) { if (dry(x, -7, 11)) plant(5, pick(['bush','rose','fern','g0','g1','big','f1','f3']), x, rr(2.6, 4.4), rr(1.5, 2.3), { tone: .95 }); }
  plant(6, 'life', LIFE, 25, 25, { flip: false, sway: .15, sink: 3 }); plant(6, 'know', KNOW, 24, 24, { flip: false, sway: .15, sink: 3 });
  for (let x = -25; x < 330; x += rr(.55, 1.3)) { if (!dry(x, -3, 10.4)) continue; const k = pick(['g0','g0','g1','g1','f0','f1','f2','f3','fern','fern2','big','rose','g2']), s = rr(1, 1.75); plant(7, k, x, k === 'big' || k === 'rose' ? s*2 : s*1.3, s, { dz: rr(-.8, 1.2) }); }
  ledges.forEach(l => { const w = l.w/.93, h = w*.375; plant(8, 'ledge', l.x, w, h, { y: l.y-h*.765, sway: 0, flip: false, tone: 1.06 }); plant(8, pick(['vine','vine2']), l.x+rr(-.3, .3)*l.w, 1.7, 3.2, { y: l.y-3.5, sway: 0 }); for (let i = 0; i < 4; i++) plant(8, pick(['f0','f1','f3','g0','g1']), l.x+rr(-.42, .42)*l.w, .9, .75, { y: l.y-.08 }); });
  for (let x = -20; x < 325; x += rr(.45, 1)) if (dry(x, 0, 10.6)) { const s = rr(.4, .8); plant(9, pick(['g0','g1','g0','f0','f1','f2','f3']), x, s*1.5, s, { dz: rr(-.2, .25), sink: 1.6 }); }
  for (let x = -10; x < 320; x += rr(13, 25)) if (dry(x, 0, 15)) { const s = rr(2.6, 3.8); plant(10, 'fore', x, s*1.1, s, { y: G(x)-s*.5-1.1, sway: .06 }); }
  // the shade each tree and bush throws on the meadow, away from the sun
  { const v = [], u = [], a = [], ix = [], tex = dot(64, (g, n) => { const q = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2); q.addColorStop(0, 'rgba(10,34,34,.62)'); q.addColorStop(.5, 'rgba(10,34,34,.40)'); q.addColorStop(1, 'rgba(10,34,34,0)'); g.fillStyle = q; g.fillRect(0, 0, n, n); });
    for (const [x, z, w] of shades) { const d = Math.min(w*.42, 7), p = v.length/3, cx = x-w*.16, cz = z-d*.18, lift = .07-z*.006; for (const [i, j] of [[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]]) { const X = cx+i*w/2, Z = Math.min(1.2, cz+j*d/2); v.push(X, floorY(X, Math.min(0, Z))+lift, Z); u.push(i*.5+.5, j*.5+.5); a.push(0, 1); } ix.push(p,p+3,p+1, p+1,p+3,p+4, p+1,p+4,p+2, p+2,p+4,p+5); }
    const m = mesh(v, u, a, ix, material(tex), 1.4); m.frustumCulled = false; scene.add(m); }
  for (const b of Object.values(bucket)) { const m = mesh(b.v, b.u, b.a, b.i, mats(b.t), b.row < 9 ? 2+b.row : 40+b.row); m.geometry.computeBoundingSphere(); m.geometry.boundingSphere.radius += 1; scene.add(m); }
  function mats(t) { return (mats.c ||= {})[t] ||= material(art[t]); }

  // shafts of sun, waterfall at the head of the river, drifting motes
  const shaftTex = dot(64, (g, n) => { const q = g.createLinearGradient(0, 0, n, 0); q.addColorStop(0, '#000'); q.addColorStop(.35, '#999'); q.addColorStop(.6, '#777'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, n, n); g.globalCompositeOperation = 'multiply'; const v = g.createLinearGradient(0, 0, 0, n); v.addColorStop(0, '#000'); v.addColorStop(.18, '#fff'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, n, n); });
  const shafts = []; for (let x = 0; x < 310; x += rr(9, 21)) { const s = glowCard(rr(2.5, 6), 26, '#ffe2a0', .3, 7, shaftTex); s.position.set(x, 8, pick([-10, -16, -5])); s.rotation.z = -.42; s.userData = { p: R()*9, a: rr(.16, .34) }; scene.add(s); shafts.push(s); }
  const fallF = `varying vec2 vUv; ${GRADE} void main(){ float x=vUv.x*22.; float s=.5+.5*sin(x*3.+sin(vUv.y*7.+time*5.+floor(x)*2.)*1.4+floor(x)); float a=smoothstep(0.,.14,vUv.x)*smoothstep(1.,.86,vUv.x)*smoothstep(0.,.08,vUv.y); vec3 c=mix(vec3(.72,.86,.86),vec3(1.,.98,.9),s*(.6+.4*sin(vUv.y*30.+time*9.+floor(x)*3.))); a*=.82; gl_FragColor=vec4(mix(grade(c),hazeCol(),.3)*a,a); }`;
  scene.add(mesh([riverX(-80)-9,-2,-83, riverX(-80)+9,-2,-83, riverX(-80)+7,30,-83, riverX(-80)-7,30,-83], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(null, { frag: fallF }), 1)); { const s = glowCard(34, 16, '#fff0d0', .5, 3); s.position.set(riverX(-80), 1, -80); scene.add(s); }
  const N = 170, mp = new Float32Array(N*3), mc = new Float32Array(N*3), base = Array.from({ length: N }, () => [R()*30, R()*13, rr(-9, 6), R()*6.3, rr(.3, 1)]); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); base.forEach((b, i) => { const c = i%9 ? [1, .86, .5] : pick([[1,.5,.7],[.6,.8,1],[1,1,.8]]); mc.set(c, i*3); }); pg.setAttribute('color', new THREE.BufferAttribute(mc, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: .17, map: dot(16), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; pts.renderOrder = 48; scene.add(pts);
  // thorns, unseen until the ground is cursed
  const thorns = [178, 187, 199, 209, 221, 230, 241, 252, 262, 273, 281].map((x, i) => { const s = 1.45+(i%3)*.2, c = new Card(art, 'thorn', s*1.35, s, { order: 34 }); c.m.position.set(x, G(x)-.08, .1); c.m.visible = false; scene.add(c.m); return { x, s, c, up: 0 }; });
  // real blades of grass along the path: they lean with the gusts and part around whoever walks through
  const many = (n, verts, idx, vs, fs, order, solid) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.setIndex(idx); const a = new Float32Array(n*4), b = new Float32Array(n*4); for (let i = 0; i < n*4; i++) { a[i] = R(); b[i] = R(); } g.setAttribute('ra', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('rb', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = n;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: `attribute vec4 ra, rb; uniform float time; uniform vec3 hero; varying vec3 vC; varying vec2 vQ; ${WIND} ${GROUND} ${vs}`, fragmentShader: `varying vec3 vC; varying vec2 vQ; ${GRADE} ${fs}`, uniforms: U, side: THREE.DoubleSide, transparent: !solid, depthWrite: solid })); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const blades = many(5200, [-1,0,0, 1,0,0, -.7,.5,0, .7,.5,0, 0,1,0], [0,1,3,0,3,2,2,3,4], `void main(){ float x=cameraPosition.x+mod(ra.x*38.-cameraPosition.x,38.)-19., z=1.38-ra.y*ra.y*4.3, patchy=.45+.55*sin(x*.9+sin(x*.37)*3.+z*1.7), dry=1.-smoothstep(9.8,11.8,abs(x-73.)), h=mix(.13,.46,rb.x*rb.x)*(.62+.5*patchy)*(1.-dry); float y=ground(x)-.03, t=position.y; vec2 p=vec2(x,z);
    float d=x-hero.x, near=exp(-d*d*2.6)*exp(-pow(z-.1,2.)*1.1)*hero.z; float b=wind(p)*.42+(rb.y-.5)*.9+(d>0.?1.:-1.)*near*1.5; h*=1.-near*.35; vec3 w=vec3(x+position.x*.026*(.7+rb.z*.8)+b*h*t*t,y+h*t*(1.-.16*b*b*t),z);
    vec3 root=vec3(.10,.27,.10), tip=mix(vec3(.36,.60,.18),vec3(.66,.74,.28),rb.w*rb.w); vC=mix(root,tip,t)*(.82+.3*patchy*.6+.18*wind(p)*t); vQ=p; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, `void main(){ gl_FragColor=vec4(grade(vC)*shade(vQ)*dapple(vQ,0.),1.); }`, 1, true);
  // petals and leaves on the wind, and butterflies over the flowers
  many(44, [-1,-1,0, 1,-1,0, 1,1,0, -1,1,0], [0,1,2,0,2,3], `void main(){ float s=.6+rb.x, x=cameraPosition.x+mod(ra.x*32.+time*s*1.5+sin(time*.62)*.8-cameraPosition.x,32.)-16., fallen=mod(ra.y*11.-time*(.22+.3*rb.y),11.), z=mix(-7.,3.,ra.z), a=time*(1.+2.*rb.z)+ra.w*6.28; vec3 w=vec3(x,ground(x)+fallen+.35*sin(time*1.3+ra.w*9.),z); vec2 p=position.xy*vec2(.085,.05)*(.7+rb.w*.7); w+=vec3(p.x*cos(a)-p.y*sin(a),(p.x*sin(a)+p.y*cos(a))*cos(a*.7),p.x*sin(a*.6)); vC=ra.w<.4?vec3(1.,.72,.80):ra.w<.65?vec3(1.,.97,.90):ra.w<.85?vec3(.62,.74,.30):vec3(.93,.74,.30); vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, `void main(){ float r=length(vQ*vec2(1.,1.+.35*vQ.x)); float a=smoothstep(1.,.82,r)*(1.-fall*.75); gl_FragColor=vec4(grade(vC*(.82+.18*vQ.x)),a); }`, 47, false);
  many(9, [0,-1,0, 1,-1,0, 1,1,0, 0,1,0, 0,-1,0, -1,-1,0, -1,1,0, 0,1,0], [0,1,2,0,2,3,4,5,6,4,6,7], `void main(){ float t=time*.5+ra.w*20., x=cameraPosition.x+mod(ra.x*40.+sin(t*.7)*2.5+t*.35-cameraPosition.x,40.)-20., z=mix(-3.5,.9,ra.y), y=ground(x)+.55+rb.x*1.1+.35*sin(t*2.3)+.12*sin(t*7.); float f=.25+.75*abs(sin(time*(8.+4.*rb.y)+ra.z*6.)); vec3 w=vec3(x+position.x*.17*f,y+position.y*.14+abs(position.x)*.05*(1.-f),z+position.x*.06*(1.-f)); vC=rb.z<.35?vec3(.98,.70,.22):rb.z<.65?vec3(.45,.68,.98):vec3(.99,.95,.82); vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, `void main(){ vec2 q=vec2(abs(vQ.x),vQ.y); float u=length((q-vec2(.52,.32))*vec2(1.9,1.65)), l=length((q-vec2(.4,-.42))*vec2(2.4,2.1)), d=min(u,l); float a=max(smoothstep(1.,.86,d),step(q.x,.07)*step(abs(q.y),.6)); vec3 c=mix(vC,vec3(.14,.09,.08),max(smoothstep(.68,.9,d),step(q.x,.07))); a*=1.-smoothstep(.2,.7,fall); if(a<.02) discard; gl_FragColor=vec4(grade(c),a); }`, 46, false);
  // a few doves crossing the far trees
  const doves = [...Array(5)].map((_, i) => { const c = new Card(art, ['sea', 0, 768, 384, 384], 2.6, 2.6, { figure: 1, center: 1, order: 3.5 }); scene.add(c.m); return { c, o: i*5.3+R()*3, y: 15+R()*4, p: R()*9 }; });
  return { thorns, turf, blades, update(t, cam) { doves.forEach((d, i) => { const x = ((d.o+t*2.1)%110)-45; d.c.frame(8+((t*8+d.p)|0)%4, false, [384, 384, 4]); d.c.m.position.set(cam.position.x+x, d.y+sin(t*.6+d.p)*.8, -40-i); d.c.alpha = 1-Math.min(1, U.fall.value*1.6); });
    sky.position.x = cam.position.x*.94; for (const s of shafts) s.setGlow(s.userData.a*(.65+.35*sin(t*.35+s.userData.p))*(1-U.fall.value*.85));
    base.forEach((b, i) => { const x = ((b[0]+t*.25*b[4]-cam.position.x)%30+30)%30-15; mp[i*3] = cam.position.x+x; mp[i*3+1] = cam.position.y-6+((b[1]+t*.12+.5*sin(t*b[4]+b[3]))%13); mp[i*3+2] = b[2]+sin(t*.4+b[3]); }); pg.attributes.position.needsUpdate = true; pts.material.opacity = 1-U.fall.value*.7;
  } };
}
