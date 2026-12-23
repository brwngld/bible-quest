// The last step of every frame. The scene is drawn at a size the device can manage, then enlarged to the
// screen with a smooth curve (Catmull-Rom) and gently sharpened, so a slower device still gets clean edges.
import { THREE } from './garden.js';
const VERT = `varying vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const FRAG = `precision highp float; varying vec2 uv0; uniform sampler2D map; uniform vec2 S; uniform float sharp;
vec3 T(vec2 p){ return texture2D(map,p/S).rgb; }
void main(){ vec2 p=uv0*S, c=floor(p-.5)+.5, f=p-c, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w=w1+w2, m=c+w2/w, a=c-1., b=c+2.;
 float k0=w.x*w0.y, k1=w0.x*w.y, k2=w.x*w.y, k3=w3.x*w.y, k4=w.x*w3.y; vec3 n=T(vec2(m.x,a.y)), l=T(vec2(a.x,m.y)), o=T(m), r=T(vec2(b.x,m.y)), s=T(vec2(m.x,b.y));
 vec3 v=(n*k0+l*k1+o*k2+r*k3+s*k4)/(k0+k1+k2+k3+k4), lo=min(o,min(min(n,s),min(l,r))), hi=max(o,max(max(n,s),max(l,r))); v+=(v-(n+s+l+r)*.25)*sharp; gl_FragColor=vec4(clamp(v,lo,hi),1.); }`;
export class Lens {
  constructor(ren) { this.ren = ren; const x = ren.getContext(), e = x.getExtension('WEBGL_debug_renderer_info'), name = e ? x.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; this.plain = /basic render|swiftshader|llvmpipe|software/i.test(name); // no graphics chip in use
    this.rt = new THREE.WebGLRenderTarget(4, 4, { samples: this.plain ? 0 : 4 }); this.rt.texture.generateMipmaps = false; this.u = { map: { value: this.rt.texture }, S: { value: new THREE.Vector2() }, sharp: { value: .3 } };
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0], 3)); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: this.u, depthTest: false, depthWrite: false })); m.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(m); this.cam = new THREE.Camera(); }
  size(w, h, res) { this.ren.setPixelRatio(Math.min(devicePixelRatio || 1, 3)); this.ren.setSize(w, h, false); const W = Math.round(w*res), H = Math.round(h*res); this.rt.setSize(W, H); this.u.S.value.set(W, H); }
  render(scene, cam) { this.ren.setRenderTarget(this.rt); this.ren.render(scene, cam); this.ren.setRenderTarget(null); this.ren.render(this.scene, this.cam); }
}
