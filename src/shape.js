// The shape of the whole earth in Genesis 1: one fixed map, the same on every day and every device.
// Anything below 0 is under water. The first shore, where the days are seen from, is around x 0, z 0; north is -z.
// The first earth was 512 points each way. The land of Egypt was added to the west and south of it later, on the same grid, so that nothing that was there before has moved.
export const CELL = 640/511, NX = 768, NZ = 576, X0 = -320-256*CELL, Z0 = -420, X1 = X0+(NX-1)*CELL, Z1 = Z0+(NZ-1)*CELL;
const { sin, abs, min, max, exp, floor } = Math, hypot = (a, b) => Math.sqrt(a*a+b*b), /* many times faster than Math.hypot, and used a million times here */ clamp = (v, a=0, b=1) => max(a, min(b, v)), sm = (a, b, x) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t); }, lerp = (a, b, t) => a+(b-a)*t;
const hash = (x, y) => { let h = Math.imul(x, 374761393)+Math.imul(y, 668265263)|0; h = Math.imul(h^h>>>13, 1274126177); return ((h^h>>>16)>>>0)/4294967296; };
export const vn = (x, y) => { const i = floor(x), j = floor(y), f = x-i, g = y-j, u = f*f*(3-2*f), v = g*g*(3-2*g); return lerp(lerp(hash(i, j), hash(i+1, j), u), lerp(hash(i, j+1), hash(i+1, j+1), u), v); };
export const fbm = (x, y) => { let a = .5, s = 0; for (let i = 0; i < 4; i++) { s += a*vn(x, y); const t = 1.6*x-1.2*y+7; y = 1.2*x+1.6*y+7; x = t; a *= .5; } return s; };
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
// ---- the south country, the wilderness, and Egypt: past the south-west shore of Canaan the land goes on, with the great sea to the north of it. Its river comes from the hills in the south and parts into three before the sea
const bend = p => { const o = []; for (let i = 0; i < p.length-1; i++) { const a = p[max(0, i-1)], b = p[i], c = p[i+1], d = p[min(p.length-1, i+2)]; for (let j = 0; j < 6; j++) { const t = j/6; o.push([0, 1, 2].map(n => .5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t))); } } o.push(p[p.length-1]); return o; };
export const NILE = [[[-455, 180, 2], [-463, 164, 4.2], [-446, 134, 5.5], [-458, 100, 6], [-470, 62, 6], [-456, 26, 6.5], [-452, -8, 6.5], [-452, -34, 6]], [[-452, -34, 5], [-470, -62, 3.6], [-494, -96, 3.4], [-506, -160, 4.5]], [[-452, -34, 4.5], [-450, -70, 3.4], [-456, -108, 3.4], [-452, -168, 4.5]], [[-452, -34, 5], [-428, -58, 3.6], [-400, -84, 3.4], [-384, -112, 3.4], [-374, -164, 4.5]]].map(bend).map(p => { const s = []; for (let i = 1; i < p.length; i++) { const [ax, az, w] = p[i-1], dx = p[i][0]-ax, dz = p[i][1]-az; s.push([ax, az, w, dx, dz, p[i][2]-w, 1/(dx*dx+dz*dz)]); } return s; });
// how far a place is from the river's bank (less than 0 in the water); past 60 it no longer matters
let lastX = 1e9, lastZ = 0, last = 60;
export function toNile(x, z) { if (x === lastX && z === lastZ) return last; let b = 60; if (x > -580 && x < -310) for (const p of NILE) for (const [ax, az, w, dx, dz, dw, k] of p) { if (z-az > 80 || az-z > 80) continue; const t = clamp(((x-ax)*dx+(z-az)*dz)*k), u = x-ax-dx*t, v = z-az-dz*t, e = b+6.5; if (u*u+v*v < e*e) { const q = Math.sqrt(u*u+v*v)-w-dw*t; if (q < b) b = q; } } lastX = x; lastZ = z; return last = b; }
// how far it is from the black land that the river waters: a narrow strip on each side of it, and everything between its mouths
export const toBlack = (x, z, n = toNile(x, z)) => { const q = z < -34 ? max(0, abs(x+442+(z+34)*.02)-lerp(8, 74, clamp((-34-z)/100))) : 1e9; return min(n, q); };
// three great tombs of kings on the edge of the western desert: x, z, half the width, height
export const TOMBS = [[-513, -4, 17, 21.5], [-536, 24, 14.5, 18], [-541, 53, 8, 9.6]];
const SINAI = [-288, 0], WEST = [-182, -205]; // between these two lines the old shore passes into the new land
const newLand = (x, z) => { const u = abs(x+462)/124, v = abs(z-54)/174, box = (1-(u**2.6+v**2.6)**(1/2.6))*128, t = clamp(((x+182)*-190+(z+122)*107)/(190*190+107*107)); return max(box, 74-hypot(x+446, z+72), 52-hypot(x+182+190*t, z+122-107*t), 56-hypot(x-SINAI[0], (z-SINAI[1])*.9))+(fbm(x*.017+40, z*.017+17)-.47)*74; };
function south(x, z) {
  const d = newLand(x, z), s = sm(0, 7, d); let y = -1.7+2.75*s; if (d < 0) return y-15*(1-exp(d*.022))-14*sm(-30, -64, d);
  const n = toNile(x, z), b = toBlack(x, z, n), away = sm(14, 40, b), dunes = (1-sm(-520, -492, x))*1+.5*sm(-350, -320, x)*(1-sm(-250, -215, x))*(1-sm(-52, -30, z)), r = 1-abs(2*fbm(x*.03+z*.012, z*.05+4)-1);
  y += .02*clamp(d, 0, 60)+s*(.2*sin(x*.21+z*.13)+.14*sin(z*.43-x*.3))+away*sm(6, 30, d)*(2.4*fbm(x*.03, z*.03+60)+dunes*5.2*r*r*r);
  // above the narrow valley the desert stands like a wall on both sides; and it closes in where the river comes out of the hills
  y += sm(30, 38, b+4*vn(x*.09, z*.09))*sm(40, 78, z)*sm(8, 26, d)*(6.5+3*vn(x*.05, z*.05)); y += sm(3, 12, n)*sm(150, 172, z)*sm(4, 18, d)*(5+9*vn(x*.08, z*.08+9));
  // the bare red mountains of the wilderness, south of the road
  { const q = hypot(x-SINAI[0], (z-SINAI[1]-12)*1.1)+22*(vn(x*.05, z*.05+3)-.5), m = (1-sm(14, 44, q))*sm(2, 20, d); if (m > 0) { const k = 1-abs(2*fbm(x*.05+11, z*.05)-1), l = 1-abs(2*vn(x*.17, z*.17+2)-1); y += m*(5+17*k*k+4*l*l); } }
  for (const [X, Z, h] of TOMBS) y = lerp(4.2, y, sm(h+4, h+22, hypot(x-X, z-Z)));
  y = lerp(min(y, 1.15+.25*vn(x*.1, z*.1)), y, max(sm(8, 26, b), 1-sm(0, 3, d))); return lerp(min(y, -1.7), y, sm(-2.2, 3.2, n+(vn(x*.16, z*.16)-.5)*1.4)); }
function raw(x, z) { const w = sm(WEST[0], WEST[1], x), f = sm(-285, -240, x), y = f ? lerp(-24, first(x, z), f) : -24+6*vn(x*.05, z*.05); if (!w) return y; const b = south(x, z), k = 2, h = max(k-abs(y-b), 0)/k; return lerp(y, max(y, b)+h*h*k*.25*sm(.5, 2, min(y, b)), w); }
function first(x, z) {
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
const desert = (x, z) => { const n = fbm(x*.04+13, z*.04+5)-.47; return clamp(max(.1+n*.35+.12*sm(-300, -215, x), .95*(1-sm(9, 27, toBlack(x, z)+n*14)))); };
const green = (x, z) => { const w = sm(WEST[0], -240, x), g = w < 1 ? madeGreen(x, z) : 0; return w ? lerp(g, desert(x, z), w) : g; };
const madeGreen = (x, z) => max(.94*(1-sm(50, 72, hypot(x-EDEN.x, z-EDEN.z))), clamp(.86+(fbm(x*.012+31, z*.012)-.47)*1.3-1.1*exp(-(((x+140)/64)**2)-((z+262)/62)**2)+(1-sm(45, 100, hypot(x-4, z+10)))*.6));
// how green the same place is after the flood, in the days of Babel and Abram: a dry plain in the east, bare stony ground in the middle, thin hills in the west. Only beside water does it stay green
export const later = (x, z, g) => { if (z > 0 || x < -240) return g; const old = sm(WEST[0], -240, x), n = fbm(x*.05+3, z*.05+9)-.47, wet = max(1-sm(3, 15, toStream(x, z)), 1-sm(24, 44, hypot(x-LAKE[0], z-LAKE[1])), x > LAKE[0] ? 1-sm(5, 18, abs(z-riverZ(x))) : 0, 1-sm(20, 40, hypot(x+72, z+206))), west = 1-sm(-100, -70, x), east = sm(60, 96, x); return lerp(clamp(max(min(g, .13+.2*west+.09*east+n*.42), wet*(.62+n*.6))), g, old); };
export function makeEarth() {
  const h = new Float32Array(NX*NZ), h0 = new Float32Array(NX*NZ), g = new Float32Array(NX*NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = X0+i*CELL, z = Z0+j*CELL; const y = h0[j*NX+i] = raw(x, z); h[j*NX+i] = x > -95 && x < 12 && z > -204 && z < -44 ? mount(x, z, y) : y; g[j*NX+i] = x < -240 && y < -3 ? .1 : green(x, z); }
  const read = a => (x, z) => { const u = clamp((x-X0)/CELL, 0, NX-1.001), v = clamp((z-Z0)/CELL, 0, NZ-1.001), i = u|0, j = v|0, f = u-i, k = v-j, p = j*NX+i; return lerp(lerp(a[p], a[p+1], f), lerp(a[p+NX], a[p+NX+1], f), k); };
  return { h, g, H: read(h), before: read(h0), /* the land without the mountain, by which the wild plants were sown */ green: read(g) };
}
