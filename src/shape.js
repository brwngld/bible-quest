// The shape of the whole earth in Genesis 1: one fixed map, the same on every day and every device.
// Anything below 0 is under water. The first shore, where the days are seen from, is around x 0, z 0; north is -z.
export const N = 512, SPAN = 640, X0 = -320, Z0 = -420, CELL = SPAN/(N-1);
const { sin, abs, min, max, hypot, exp, floor } = Math, clamp = (v, a=0, b=1) => max(a, min(b, v)), sm = (a, b, x) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t); }, lerp = (a, b, t) => a+(b-a)*t;
const hash = (x, y) => { let h = Math.imul(x, 374761393)+Math.imul(y, 668265263)|0; h = Math.imul(h^h>>>13, 1274126177); return ((h^h>>>16)>>>0)/4294967296; };
export const vn = (x, y) => { const i = floor(x), j = floor(y), f = x-i, g = y-j, u = f*f*(3-2*f), v = g*g*(3-2*g); return lerp(lerp(hash(i, j), hash(i+1, j), u), lerp(hash(i, j+1), hash(i+1, j+1), u), v); };
export const fbm = (x, y) => { let a = .5, s = 0; for (let i = 0; i < 4; i++) { s += a*vn(x, y); [x, y] = [1.6*x-1.2*y+7, 1.2*x+1.6*y+7]; a *= .5; } return s; };
const ISLES = [[-120, 70, 30], [-78, 118, 17], [-150, 112, 15], [138, 86, 24], [58, 142, 15]], LAKE = [46, -190, 30];
export const riverZ = x => -190+20*sin((x-46)*.034);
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
    const [LX, LZ, LR] = LAKE, l = 1-sm(LR*.7, LR*1.7, hypot(x-LX, (z-LZ)*1.15)+(fbm(x*.05, z*.05)-.5)*26); y = lerp(y, -4.2, l);
    if (x > LX) { const q = abs(z-riverZ(x)), k = 1-sm(4, 22, q); y = lerp(y, min(y, 1.1), k); y = lerp(y, min(y, -1.6), 1-sm(3, 8, q)); }
  }
  return y;
}
// how green a place is: 0 golden and dry, 1 lush
const green = (x, z) => clamp(.86+(fbm(x*.012+31, z*.012)-.47)*1.3-1.1*exp(-(((x+140)/64)**2)-((z+262)/62)**2)+(1-sm(45, 100, hypot(x-4, z+10)))*.6);
export function makeEarth() {
  const h = new Float32Array(N*N), g = new Float32Array(N*N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = X0+i*CELL, z = Z0+j*CELL; h[j*N+i] = raw(x, z); g[j*N+i] = green(x, z); }
  const read = a => (x, z) => { const u = clamp((x-X0)/CELL, 0, N-1.001), v = clamp((z-Z0)/CELL, 0, N-1.001), i = u|0, j = v|0, f = u-i, k = v-j, p = j*N+i; return lerp(lerp(a[p], a[p+1], f), lerp(a[p+N], a[p+N+1], f), k); };
  return { h, g, H: read(h), green: read(g) };
}
