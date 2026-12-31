// The shape of the whole earth in Genesis 1: one fixed map, the same on every day and every device.
// Anything below 0 is under water. The first shore, where the days are seen from, is around x 0, z 0; north is -z.
export const N = 512, SPAN = 640, X0 = -320, Z0 = -420, CELL = SPAN/(N-1);
const { sin, abs, min, max, hypot, exp, floor } = Math, clamp = (v, a=0, b=1) => max(a, min(b, v)), sm = (a, b, x) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t); }, lerp = (a, b, t) => a+(b-a)*t;
const hash = (x, y) => { let h = Math.imul(x, 374761393)+Math.imul(y, 668265263)|0; h = Math.imul(h^h>>>13, 1274126177); return ((h^h>>>16)>>>0)/4294967296; };
export const vn = (x, y) => { const i = floor(x), j = floor(y), f = x-i, g = y-j, u = f*f*(3-2*f), v = g*g*(3-2*g); return lerp(lerp(hash(i, j), hash(i+1, j), u), lerp(hash(i, j+1), hash(i+1, j+1), u), v); };
export const fbm = (x, y) => { let a = .5, s = 0; for (let i = 0; i < 4; i++) { s += a*vn(x, y); [x, y] = [1.6*x-1.2*y+7, 1.2*x+1.6*y+7]; a *= .5; } return s; };
const ISLES = [[-120, 70, 30], [-78, 118, 17], [-150, 112, 15], [138, 86, 24], [58, 142, 15]], LAKE = [46, -190, 30];
export const riverZ = x => -190+20*sin((x-46)*.034);
// the garden, eastward in Eden: a river goes out of the still water into it, and from there is parted into four heads (Genesis 2:8-14)
export const EDEN = { x: 108, z: -232, r: 56 }, POOL = [104, -226, 7];
const LINES = { eden: [[52, -192], [62, -199], [75, -210], [90, -218], [104, -226]], pison: [[104, -226], [96, -244], [84, -262], [74, -286], [58, -320], [46, -372], [44, -420]], gihon: [[104, -226], [114, -244], [126, -264], [138, -290], [156, -322], [184, -356], [220, -390]], hiddekel: [[104, -226], [124, -228], [146, -236], [168, -239], [196, -245], [232, -250], [280, -252]], euphrates: [[104, -226], [116, -212], [132, -203], [150, -197]] };
export const STREAMS = Object.fromEntries(Object.entries(LINES).map(([k, p]) => { const o = []; for (let i = 0; i < p.length-1; i++) { const a = p[max(0, i-1)], b = p[i], c = p[i+1], d = p[min(p.length-1, i+2)]; for (let j = 0; j < 6; j++) { const t = j/6; o.push([0, 1].map(n => .5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t))); } } o.push(p[p.length-1]); return [k, o]; }));
const BOX = Object.values(STREAMS).map(p => [p, min(...p.map(q => q[0]))-16, max(...p.map(q => q[0]))+16, min(...p.map(q => q[1]))-16, max(...p.map(q => q[1]))+16]);
export function toStream(x, z) { let b = hypot(x-POOL[0], z-POOL[1])-POOL[2]; for (const [p, x0, x1, z0, z1] of BOX) { if (x < x0 || x > x1 || z < z0 || z > z1) continue; for (let i = 1; i < p.length; i++) { const [ax, az] = p[i-1], dx = p[i][0]-ax, dz = p[i][1]-az, t = clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)), q = hypot(x-ax-dx*t, z-az-dz*t); if (q < b) b = q; } } return b; }
// The high mountain, and the one way up it: a trail the wild goats have worn, from the pasture to the foot, then once round and up to the top.
// Each point is x, z and how high the trail lies there; between them it runs smoothly.
export const PEAK = { x: -42, z: -97, top: 57, r: 52 }, SPRING = [-17.2, -106.5, 25.4];
const TURN = [[-100, 38, 15.5], [-80, 37, 18], [-60, 34.5, 21], [-40, 33, 24], [-20, 31, 26], [0, 30, 28], [20, 28.5, 31.5], [40, 26, 34.8], [60, 26, 36.6], [80, 24.5, 38.4], [100, 22.5, 41], [120, 21, 42.2], [140, 19.5, 43.3], [160, 18.3, 44.4], [180, 17, 45.6], [200, 15.6, 47], [220, 13.8, 48.8], [240, 11.8, 51], [262, 9, 53.6], [290, 6, 56], [325, 2.5, 57]].map(([a, r, y]) => [PEAK.x+Math.cos(a/57.2958)*r, PEAK.z+sin(a/57.2958)*r, y]);
export const TRAIL = (() => { const p = [[-73, -192, null], [-66, -178, null], [-65, -165, null], [-57, -153, null], [-56.5, -145, 11.2], ...TURN], o = []; for (let i = 0; i < p.length-1; i++) { const a = p[max(0, i-1)], b = p[i], c = p[i+1], d = p[min(p.length-1, i+2)], n = Math.round(hypot(c[0]-b[0], c[1]-b[1])/1.2); for (let j = 0; j < n; j++) { const t = j/n; o.push([...[0, 1].map(k => .5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)), b[2] === null ? null : lerp(b[2], c[2], t)]); } } o.push(p[p.length-1]); return o; })();
// how far a place is from the trail, how high the trail lies there, and which of its points is nearest
export function toTrail(x, z, all) { let d = 1e9, y = null, n = 0; if (x < -84 || x > 2 || z < -202 || z > -60) return { d, y, n }; for (let i = all ? 0 : 1; i < TRAIL.length; i++) { if (!i) continue; const a = TRAIL[i-1], b = TRAIL[i], dx = b[0]-a[0], dz = b[1]-a[1], t = clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)), q = hypot(x-a[0]-dx*t, z-a[1]-dz*t); if (q < d) { d = q; n = i-1+t; y = a[2] === null ? null : lerp(a[2], b[2], t); } } return { d, y, n }; }
// where things happen in the garden
export const SPOT = { life: [104, -253], know: [134, -251], gate: [162, -221.5], start: [68, -233], pison: [93.5, -259], gihon: [114.5, -257], hiddekel: [135, -225], euphrates: [121, -201], thicket: [100, -277] };
// places worth finding: name, where, how near you must come, and a verse
export const PLACES = [
  { k: 'peak', name: 'The high hills', x: -38, z: -94, d: 26, t: 'The high hills are a refuge for the wild goats; and the rocks for the conies.', r: 'Psalm 104:18' },
  { k: 'lake', low: true, name: 'The still water', x: 46, z: -190, d: 34, t: 'He sendeth the springs into the valleys, which run among the hills.', r: 'Psalm 104:10' },
  { k: 'wood', low: true, name: 'The great wood', x: 128, z: -112, d: 34, t: 'The trees of the LORD are full of sap; the cedars of Lebanon, which he hath planted;', r: 'Psalm 104:16' },
  { k: 'field', name: 'The wide pasture', x: -86, z: -172, d: 36, t: 'He causeth the grass to grow for the cattle, and herb for the service of man: that he may bring forth food out of the earth;', r: 'Psalm 104:14' },
  { k: 'mouth', name: 'The river of birds', x: 176, z: riverZ(176), d: 34, t: 'By them shall the fowls of the heaven have their habitation, which sing among the branches.', r: 'Psalm 104:12' },
  { k: 'isles', name: 'The far isles', x: -120, z: 70, d: 38, t: 'The LORD reigneth; let the earth rejoice; let the multitude of isles be glad thereof.', r: 'Psalm 97:1' },
  { k: 'deep', name: 'The great deep', x: 8, z: 92, d: 42, under: true, t: 'So is this great and wide sea, wherein are things creeping innumerable, both small and great beasts.', r: 'Psalm 104:25' },
];
function raw(x, z) {
  const st = 1-sm(48, 105, hypot(x-4, z+10)), b = clamp((-2-x)/22), c = -1+.7*sin(x*.31+1)+.4*sin(x*.83)-22*b*b*(3-2*b)+(1-st)*(fbm(x*.028, 3)-.5)*44;
  const ell = (1-hypot((x-10)/228, (z+178)/206))*150+(fbm(x*.017+9, z*.017)-.47)*76*(1-st), e = clamp(.5+.5*(ell-(c-z))/14); let d = lerp(ell, c-z, e)-14*e*(1-e)*(1-st);
  for (const [X, Z, r] of ISLES) { const q = hypot(x-X, z-Z); d = max(d, r-q+(fbm(x*.06+X, z*.06)-.47)*r*1.1*sm(r*3, r, q)); }
  const s = sm(0, 7, d); let y = -1.7+2.75*s+.02*clamp(d, 0, 90)+s*(.16*sin(x*.23+z*.17)+.1*sin(x*.5-z*.41));
  if (d < 0) y += -15*(1-exp(d*.022))+(fbm(x*.045+4, z*.045)-.47)*7*sm(-4, -34, d)+5*exp(-(((x+46)/22)**2)-((z-44)/18)**2);
  else {
    y += (1-st)*sm(10, 60, d)*max(0, fbm(x*.015+2, z*.015)*30-11);
    const w = z+4*sin(x*.06), m = (1-sm(-76, -47, w))*sm(-150, -108, z)*(1-sm(58, 104, abs(x)+6*sin(z*.1)+44*(fbm(z*.03, 5)-.47)*sm(-62, -84, z))); if (m > 0) { const r = 1-abs(2*fbm(x*.055+3, z*.055+3)-1), q = 1-abs(2*vn(x*.21, z*.21)-1); y += m*(2+15*r*r*r+2.2*q*r+5*vn(x*.035, 2)+9*exp(-(((x+38)/15)**2)-((z+94)/15)**2)); }
    const eden = 1-sm(52, 78, hypot(x-EDEN.x, z-EDEN.z)); if (eden > 0) y = lerp(y, max(1.1, 1.8+(fbm(x*.045+50, z*.045)-.47)*3.2), eden);
    const [LX, LZ, LR] = LAKE, l = (1-.94*eden)*(1-sm(LR*.7, LR*1.7, hypot(x-LX, (z-LZ)*1.15)+(fbm(x*.05, z*.05)-.5)*26)); y = lerp(y, -4.2, l);
    if (x > LX) { const q = abs(z-riverZ(x)), k = 1-sm(4, 22, q); y = lerp(y, min(y, 1.1), k); y = lerp(y, min(y, -1.6), 1-sm(3, 8, q)); }
    const w0 = toStream(x, z)+(vn(x*.16, z*.16)-.5)*1.6; if (w0 < 13) { y = lerp(y, min(y, 1.05), 1-sm(4, 13, w0)); y = lerp(y, min(y, -.62), 1-sm(1.7, 4.7, w0)); }
  }
  return y;
}
// the mountain is raised over the low hills that were there
const SIDE = [[0, 57.2], [3.5, 57], [7, 54.6], [11, 50.6], [15, 46.6], [18, 44], [21, 41.6], [25, 37], [29, 31], [33, 25], [38, 16.5], [44, 11], [52, 7]];
function mount(x, z, y) {
  const dx = x-PEAK.x, dz = z-PEAK.z, r0 = hypot(dx, dz), r = r0*(1+.42*(fbm(x*.034+3, z*.034+8)-.47)*sm(6, 24, r0)), wx = x+11*(vn(x*.07, z*.07+20)-.5), wz = z+11*(vn(x*.07+30, z*.07)-.5);
  // two lower shoulders stand before it, to the west and to the south
  for (const [X, Z, h, w] of [[-79, -114, 27, 15], [-66, -62, 21, 13], [-5, -72, 23, 14]]) { const q = hypot(x-X, z-Z)/w; if (q < 1.8) { const n = 1-abs(2*vn(wx*.14, wz*.14)-1); y = max(y, lerp(y, h*(1-q*.62)+6*n*n-2, 1-sm(.7, 1.7, q))); } }
  if (r < PEAK.r) { let i = 0; while (i < SIDE.length-2 && r > SIDE[i+1][0]) i++; let m = lerp(SIDE[i][1], SIDE[i+1][1], clamp((r-SIDE[i][0])/(SIDE[i+1][0]-SIDE[i][0])));
    // ribs of rock running down, hollows between them, and cliffs lying in bands one above another
    const a = Math.atan2(dz, dx), q = 1-abs(2*vn(wx*.085+2, wz*.085+6)-1), k = 1-abs(2*vn(x*.19+5, z*.19)-1), out = sm(5, 29, r0); m += out*(12*q*q*q-4.2+3.8*k*k-1.3); const T = 5.2, f = m/T+.22*vn(x*.09, z*.09), g = f-floor(f); m += out*.62*T*(sm(.5, .94, g)-g);
    // the narrow pass on the west side: a wall of rock stands outside the trail
    const w = Math.atan2(sin(a-3.4), Math.cos(a-3.4)); m += 10.5*exp(-(w*w)/.075)*exp(-(((r0-22.8+w*3.4)/2.5)**2))*(.8+.4*k);
    { const c = lerp(PEAK.top+.3, PEAK.top-9, sm(3, 15, r0)); if (m > c) m = c+(m-c)*.4*sm(4, 9, r0); } y = lerp(y, m, 1-sm(36, PEAK.r, r)); }
  const t = toTrail(x, z); if (t.d < 9) y = lerp(t.y ?? y, y, sm(1.9, t.y > 20 ? 4.6 : 7.5, t.d));
  // the hollow where the spring comes down
  const h = hypot(x-SPRING[0], z-SPRING[1]); if (h < 5) y = lerp(min(y, SPRING[2]-.35*(1-sm(1.2, 2.6, h))), y, sm(2.5, 4.6, h));
  return y;
}
// how green a place is: 0 golden and dry, 1 lush
const green = (x, z) => max(.94*(1-sm(50, 72, hypot(x-EDEN.x, z-EDEN.z))), clamp(.86+(fbm(x*.012+31, z*.012)-.47)*1.3-1.1*exp(-(((x+140)/64)**2)-((z+262)/62)**2)+(1-sm(45, 100, hypot(x-4, z+10)))*.6));
// how green the same place is after the flood, in the days of Babel and Abram: a dry plain in the east, bare stony ground in the middle, thin hills in the west. Only beside water does it stay green
export const later = (x, z, g) => { if (z > 0) return g; const n = fbm(x*.05+3, z*.05+9)-.47, wet = max(1-sm(3, 15, toStream(x, z)), 1-sm(24, 44, hypot(x-LAKE[0], z-LAKE[1])), x > LAKE[0] ? 1-sm(5, 18, abs(z-riverZ(x))) : 0, 1-sm(20, 40, hypot(x+72, z+206))), west = 1-sm(-100, -70, x), east = sm(60, 96, x); return clamp(max(min(g, .13+.2*west+.09*east+n*.42), wet*(.62+n*.6))); };
export function makeEarth() {
  const h = new Float32Array(N*N), h0 = new Float32Array(N*N), g = new Float32Array(N*N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = X0+i*CELL, z = Z0+j*CELL; const y = h0[j*N+i] = raw(x, z); h[j*N+i] = x > -95 && x < 12 && z > -204 && z < -44 ? mount(x, z, y) : y; g[j*N+i] = green(x, z); }
  const read = a => (x, z) => { const u = clamp((x-X0)/CELL, 0, N-1.001), v = clamp((z-Z0)/CELL, 0, N-1.001), i = u|0, j = v|0, f = u-i, k = v-j, p = j*N+i; return lerp(lerp(a[p], a[p+1], f), lerp(a[p+N], a[p+N+1], f), k); };
  return { h, g, H: read(h), before: read(h0), /* the land without the mountain, by which the wild plants were sown */ green: read(g) };
}
