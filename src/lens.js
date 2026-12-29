// The last step of every frame. The scene is drawn at a size the device can manage, then enlarged to the
// screen with a smooth curve (Catmull-Rom) and gently sharpened, so a slower device still gets clean edges.
// Where the device can manage it, bright places also glow, and the sun throws beams between the leaves.
import { THREE } from './garden.js';
const VERT = `varying vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`, HEAD = `precision highp float; varying vec2 uv0; uniform sampler2D map;`;
const FRAG = `${HEAD} uniform sampler2D glowMap, beamMap; uniform vec2 S; uniform float sharp, glow, beams, rich, fall; uniform vec3 beamCol;
vec3 T(vec2 p){ return texture2D(map,p/S).rgb; }
void main(){ vec2 p=uv0*S, c=floor(p-.5)+.5, f=p-c, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w=w1+w2, m=c+w2/w, a=c-1., b=c+2.;
 float k0=w.x*w0.y, k1=w0.x*w.y, k2=w.x*w.y, k3=w3.x*w.y, k4=w.x*w3.y; vec3 n=T(vec2(m.x,a.y)), l=T(vec2(a.x,m.y)), o=T(m), r=T(vec2(b.x,m.y)), s=T(vec2(m.x,b.y));
 vec3 v=(n*k0+l*k1+o*k2+r*k3+s*k4)/(k0+k1+k2+k3+k4), lo=min(o,min(min(n,s),min(l,r))), hi=max(o,max(max(n,s),max(l,r))); v+=(v-(n+s+l+r)*.25)*sharp; v=clamp(v,lo,hi);
 if(rich>.5){ vec3 g=texture2D(glowMap,uv0).rgb*glow; if(beams>.01) g+=texture2D(beamMap,uv0).rgb*beamCol*beams; v+=g*(1.-v*.75); // light adds up without burning out
  v=mix(v,v*v*(3.-2.*v),.20*(1.-fall)); v=mix(v,sqrt(v)*vec3(.80,.70,.70),.24*fall); float y=dot(v,vec3(.3,.59,.11)); v=mix(vec3(y),v,1.05)*mix(vec3(.96,.99,1.04),vec3(1.03,1.,.96),smoothstep(.08,.7,y));
  v*=1.-smoothstep(.28,.86,length((uv0-vec2(.5,.54))*vec2(1.,.92)))*.30; }
 gl_FragColor=vec4(clamp(v,0.,1.),1.); }`;
// what is bright enough to glow
const BRIGHT = `${HEAD} uniform vec2 px; void main(){ vec3 c=(texture2D(map,uv0+px).rgb+texture2D(map,uv0-px).rgb+texture2D(map,uv0+px*vec2(1.,-1.)).rgb+texture2D(map,uv0+px*vec2(-1.,1.)).rgb)*.25; gl_FragColor=vec4(c*smoothstep(.62,1.,max(c.r,max(c.g,c.b))),1.); }`;
const BLUR = `${HEAD} uniform vec2 px; void main(){ vec3 c=texture2D(map,uv0).rgb*.227; c+=(texture2D(map,uv0+px*1.385).rgb+texture2D(map,uv0-px*1.385).rgb)*.316; c+=(texture2D(map,uv0+px*3.231).rgb+texture2D(map,uv0-px*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }`;
// the bright sky is drawn out away from the sun; whatever stands in front of it cuts the beam
const BEAM = `${HEAD} uniform vec2 at; void main(){ vec2 d=(at-uv0)*.62/14., p=uv0+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))); vec3 c=vec3(0.); float w=1., n=0.; for(int i=0;i<14;i++){ c+=(p.x>0.&&p.x<1.&&p.y<1.?texture2D(map,p).rgb:vec3(.16))*w; n+=w; w*=.93; p+=d; } gl_FragColor=vec4(c/n,1.); }`;
export class Lens {
  constructor(ren) { this.ren = ren; const x = ren.getContext(), e = x.getExtension('WEBGL_debug_renderer_info'), name = e ? x.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; this.plain = /basic render|swiftshader|llvmpipe|software/i.test(name); // no graphics chip in use
    this.rich = !this.plain; this.beams = this.fall = 0; this.glow = .42; // beams: how strongly the sun shines through, set by the scene
    const target = o => { const t = new THREE.WebGLRenderTarget(4, 4, o); t.texture.generateMipmaps = false; return t; }, small = () => target({ depthBuffer: false }), val = value => ({ value }), V = THREE.Vector2;
    this.rt = target({ samples: this.plain ? 0 : 4 }); this.a = small(); this.b = small(); this.c = small(); this.d = small();
    this.u = { map: val(this.rt.texture), glowMap: val(this.c.texture), beamMap: val(this.d.texture), S: val(new V()), sharp: val(.3), glow: val(.42), beams: val(0), rich: val(0), fall: val(0), beamCol: val(new THREE.Vector3(1, .86, .56)) };
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera();
    const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false });
    this.last = pass(FRAG, this.u); this.bright = pass(BRIGHT, { map: val(this.rt.texture), px: val(new V()) }); this.across = pass(BLUR, { map: val(this.a.texture), px: val(new V()) }); this.down = pass(BLUR, { map: val(this.b.texture), px: val(new V()) }); this.beam = pass(BEAM, { map: val(this.a.texture), at: val(new V(.86, 1.3)) }); }
  size(w, h, res, most = 3, samples = 4) { if (this.plain) samples = 0; if (this.rt.samples !== samples) { this.rt.samples = samples; this.rt.dispose(); } this.ren.setPixelRatio(Math.min(devicePixelRatio || 1, most)); this.ren.setSize(w, h, false); const W = Math.round(w*res), H = Math.round(h*res); this.rt.setSize(W, H); this.u.S.value.set(W, H);
    const H4 = Math.max(4, Math.min(180, H>>2)), W4 = Math.max(4, Math.round(H4*W/H)), W8 = W4>>1, H8 = H4>>1; this.a.setSize(W4, H4); for (const t of [this.b, this.c, this.d]) t.setSize(W8, H8); this.bright.uniforms.px.value.set(.25/W4, .25/H4); this.across.uniforms.px.value.set(1.5/W8, 0); this.down.uniforms.px.value.set(0, 1.5/H8); }
  run(mat, to) { this.quad.material = mat; this.ren.setRenderTarget(to); this.ren.render(this.scene, this.cam); }
  render(scene, cam) { this.ren.setRenderTarget(this.rt); this.ren.render(scene, cam); const u = this.u; u.rich.value = this.rich ? 1 : 0; u.fall.value = this.fall; u.glow.value = this.glow; u.beams.value = this.beams;
    if (this.rich) { this.run(this.bright, this.a); this.run(this.across, this.b); this.run(this.down, this.c); if (this.beams > .01) this.run(this.beam, this.d); } this.run(this.last, null); }
}
