// The work of hands: chopping, hammering, sawing, brushing pitch, pulling a rope, lifting, carrying. A movement is a few moments of time;
// at each one it says where the hands are, which way the tool points, and how the back and the knees give. The arms then reach for those places
// (Body.toil in rig.js), so that both hands are really on the handle and the blade really lands where it should.
import { THREE } from './garden.js';
// One moment: t when (0 to 1), N and F the near and the far hand, d the way the tool points from the hand, e the way its edge faces,
// p how far the chest leans back (forward is less than 0), y how far it turns (to the right is less than 0), l how far the knees give, x how far the hips move, h how the head tips.
// Lengths are those of the bodies: a man is 225 high, and one step of the world is 116. `how` it is reached: 'a' gathering speed, 'd' losing it, otherwise both.
const ready = { N: [30, 122, 15], F: [16, 101, -2], d: [.45, .87, .1], e: [.85, -.45, 0], p: -.08, y: 0, l: 5, x: 0, h: -.16 };
export const WORK = {
  // both hands on the axe, over the right shoulder and down into the trunk
  chop: { T: 1.2, hit: .56, grip: 28, k: [{ t: 0, ...ready }, { t: .36, N: [1, 183, 45], d: [-.66, .68, .3], e: [.6, .6, -.5], p: .10, y: -.62, l: 1, x: -5, h: -.1 }, { t: .43, N: [-1, 185, 46], d: [-.72, .6, .3], p: .12, y: -.66 }, { t: .56, how: 'a', N: [46, 112, 4], d: [.84, -.53, -.05], e: [-.3, -.55, -.75], p: -.36, y: .26, l: 17, x: 5, h: -.12 }, { t: .72, N: [45, 113, 4], p: -.34, l: 16 }, { t: 1, ...ready }] },
  // the ground broken up with a hoe
  hoe: { T: 1.35, hit: .52, grip: 34, k: [{ t: 0, N: [40, 104, 10], d: [.7, -.7, .05], e: [-.7, -.7, 0], p: -.22, y: 0, l: 10, x: 0, h: -.12 }, { t: .34, N: [14, 176, 28], d: [.1, .98, .1], e: [.98, -.1, 0], p: .06, y: -.2, l: 1, x: -4, h: -.1 }, { t: .52, how: 'a', N: [48, 92, 6], d: [.66, -.75, 0], e: [-.75, -.66, 0], p: -.4, y: .1, l: 18, x: 5 }, { t: .8, N: [34, 98, 8], d: [.62, -.78, 0], p: -.3, l: 14, x: 0 }, { t: 1, N: [40, 104, 10], d: [.7, -.7, .05], e: [-.7, -.7, 0], p: -.22, y: 0, l: 10 }] },
  // the mallet against something upright, while the other hand holds the peg
  hammer: { T: .95, hit: .42, k: [{ t: 0, N: [30, 146, 20], F: [50, 144, -13], d: [.1, .98, .1], e: [1, 0, 0], p: -.10, y: 0, l: 4, x: 0, h: -.1 }, { t: .26, N: [8, 156, 38], d: [-.62, .76, .2], e: [.8, .6, 0], p: .02, y: -.3 }, { t: .42, how: 'a', N: [40, 127, 6], d: [.42, .9, -.1], e: [.9, -.42, 0], p: -.17, y: .14, l: 7 }, { t: .54, how: 'd', N: [35, 131, 8], d: [.3, .95, -.05] }, { t: 1, N: [30, 146, 20], F: [50, 144, -13], d: [.1, .98, .1], e: [1, 0, 0], p: -.10, y: 0, l: 4 }] },
  // the same on one knee, down onto a beam
  peg: { T: 1, hit: .44, knee: 1, k: [{ t: 0, N: [58, 82, 18], F: [66, 46, -15], d: [.55, .8, .1], e: [.8, -.6, 0], p: -.12, y: 0, l: 0, x: 0, h: .05 }, { t: .27, N: [34, 118, 34], d: [-.2, .97, .1], e: [.97, .2, 0], p: .16, y: -.28 }, { t: .44, how: 'a', N: [66, 60, 4], d: [.96, .2, -.12], e: [.2, -.96, 0], p: -.24, y: .16 }, { t: .56, how: 'd', N: [63, 68, 7], d: [.9, .42, 0], p: -.2 }, { t: 1, N: [58, 82, 18], F: [66, 46, -15], d: [.55, .8, .1], e: [.8, -.6, 0], p: -.12, y: 0 }] },
  // a tent peg: down on one knee, one hand on the peg, and the mallet down on its head
  stake: { T: .95, hit: .44, knee: 1, k: [{ t: 0, N: [38, 70, 16], F: [70, 20, -7], d: [.72, .69, .05], e: [.69, -.72, 0], p: -.34, y: .04, l: 12, x: 0, h: -.05 }, { t: .28, N: [24, 104, 28], d: [-.1, .99, .1], e: [.99, .1, 0], p: -.14, y: -.16, l: 6 }, { t: .44, how: 'a', N: [41, 42, 3], d: [.99, .04, -.08], e: [.04, -.99, 0], p: -.42, y: .12, l: 14 }, { t: .58, how: 'd', N: [39, 54, 6], d: [.95, .3, -.04], e: [.3, -.95, 0], p: -.39 }, { t: 1, N: [38, 70, 16], F: [70, 20, -7], d: [.72, .69, .05], e: [.69, -.72, 0], p: -.34, y: .04, l: 12 }] },
  // long strokes of the saw through a log on its trestle
  saw: { T: 1.15, hit: .3, k: [{ t: 0, N: [18, 106, 18], F: [54, 94, -22], d: [.97, -.24, -.04], e: [-.24, -.97, 0], p: -.3, y: -.16, l: 12, x: -4, h: -.16 }, { t: .46, N: [54, 95, 14], F: [55, 94, -22], p: -.44, y: .16, l: 16, x: 5 }, { t: 1, N: [18, 106, 18], F: [54, 94, -22], p: -.3, y: -.16, l: 12, x: -4 }] },
  // a brush of pitch, up and down a wall, with the bucket in the other hand
  brush: { T: 1.7, hit: .3, k: [{ t: 0, N: [40, 126, 10], F: [2, 113, -33], d: [.93, .34, -.1], e: [0, 1, 0], p: -.2, y: .02, l: 14, x: 3, h: -.05 }, { t: .3, N: [45, 200, 12], d: [.9, -.35, 0], p: -.03, y: .06, l: 0, h: .12 }, { t: .52, N: [47, 128, 24], d: [.93, .36, 0], p: -.2, y: 0, l: 13, h: -.05 }, { t: .78, N: [42, 196, 32], d: [.92, -.3, .15], p: -.03, y: -.12, l: 0, h: .12 }, { t: 1, N: [40, 126, 10], d: [.93, .34, -.1], p: -.2, y: .02, l: 14, h: -.05 }] },
  // a paddle turned slowly in a pot
  stir: { T: 2.3, grip: 26, k: [{ t: 0, N: [46, 118, 8], d: [.42, -.9, .05], e: [0, 0, 1], p: -.2, y: 0, l: 5, x: 0, h: -.2 }, { t: .25, N: [40, 117, 19], d: [.44, -.88, .16], y: -.12 }, { t: .5, N: [33, 119, 9], d: [.36, -.92, .04], p: -.14, y: 0 }, { t: .75, N: [40, 119, -3], d: [.44, -.88, -.14], y: .14 }, { t: 1, N: [46, 118, 8], d: [.42, -.9, .05], p: -.2, y: 0 }] },
  // a rope pulled in with the whole back
  haul: { T: 1.7, hit: .3, k: [{ t: 0, N: [52, 160, 7], F: [34, 146, -7], d: [.7, .7, 0], e: [0, 0, 1], p: -.2, y: 0, l: 6, x: 6, h: .1 }, { t: .12, N: [55, 162, 7], F: [36, 148, -7], p: -.24 }, { t: .55, N: [17, 124, 11], F: [6, 112, -7], p: .24, y: -.14, l: 20, x: -16, h: .06 }, { t: .72, N: [17, 125, 11], F: [6, 113, -7], p: .22 }, { t: 1, N: [52, 160, 7], F: [34, 146, -7], p: -.2, y: 0, l: 6, x: 6, h: .1 }] },
  // down with bent knees, both hands round it, and up again
  lift: { T: 1.7, hit: .46, once: 1, both: 1, k: [{ t: 0, N: [22, 118, 22], F: [22, 118, -22], d: [1, 0, 0], e: [0, 1, 0], p: -.05, y: 0, l: 0, x: 0, h: -.2 }, { t: .4, N: [54, 40, 16], F: [54, 40, -16], p: -.62, l: 62, x: -14, h: .1 }, { t: .52, N: [52, 40, 13], F: [52, 40, -13], p: -.62, l: 63, x: -14 }, { t: .86, N: [32, 116, 17], F: [32, 116, -17], p: .03, l: 0, x: 0, h: 0 }, { t: 1, N: [33, 117, 17], F: [33, 117, -17], p: 0 }] },
  // the same the other way round
  lower: { T: 1.5, hit: .55, once: 1, both: 1, k: [{ t: 0, N: [33, 117, 17], F: [33, 117, -17], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 0, x: 0, h: -.1 }, { t: .5, N: [54, 40, 15], F: [54, 40, -15], p: -.62, l: 62, x: -14, h: .1 }, { t: .62, N: [52, 42, 22], F: [52, 42, -22] }, { t: 1, N: [16, 112, 28], F: [16, 112, -28], p: -.02, l: 0, x: 0, h: 0 }] },
  // on one knee, taking things from the ground into a basket
  gather: { T: 1.5, hit: .3, knee: 1, k: [{ t: 0, N: [48, 60, 0], F: [46, 52, -20], d: [1, 0, 0], e: [0, 1, 0], p: -.2, y: 0, l: 6, x: 0, h: .08 }, { t: .28, N: [66, 18, 26], p: -.42, y: -.12, l: 12 }, { t: .4, N: [65, 17, 24], p: -.42 }, { t: .72, N: [50, 58, -8], p: -.2, y: .12, l: 6 }, { t: 1, N: [48, 60, 0], F: [46, 52, -20], p: -.2, y: 0 }] },
  // on one knee, working the ground with both hands
  tend: { T: 1.7, hit: .3, knee: 1, k: [{ t: 0, N: [66, 24, 13], F: [42, 24, -13], d: [1, 0, 0], e: [0, 1, 0], p: -.36, y: .08, l: 14, x: 0, h: .1 }, { t: .22, N: [62, 15, 15], F: [48, 34, -15], p: -.42 }, { t: .5, N: [42, 22, 13], F: [66, 24, -13], p: -.36, y: -.08 }, { t: .72, N: [48, 34, 15], F: [62, 15, -15], p: -.42 }, { t: 1, N: [66, 24, 13], F: [42, 24, -13], p: -.36, y: .08 }] },
  // up into the branches, and down
  pick: { T: 1.7, hit: .36, k: [{ t: 0, N: [28, 134, 8], F: [27, 122, -14], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 0, x: 0, h: .1 }, { t: .3, N: [33, 243, 14], p: .06, y: .2, x: 2, h: .34 }, { t: .42, N: [30, 240, 14], h: .3 }, { t: .74, N: [28, 134, 0], p: -.03, y: 0, x: 0, h: -.12 }, { t: 1, N: [28, 134, 8], h: .1 }] },
  // a handful out of the crook of the arm, thrown wide
  strew: { T: 1.5, hit: .5, k: [{ t: 0, N: [24, 124, -5], F: [21, 118, -13], d: [1, 0, 0], e: [0, 1, 0], p: -.06, y: .1, l: 2, x: 0, h: -.12 }, { t: .18, N: [22, 120, -9], p: -.08 }, { t: .5, how: 'a', N: [52, 134, 52], p: -.12, y: -.26, h: -.08 }, { t: .66, how: 'd', N: [42, 128, 66], y: -.3 }, { t: 1, N: [24, 124, -5], p: -.06, y: .1, h: -.12 }] },
  // two shutters or a gate pushed open
  push: { T: 1.3, hit: .55, once: 1, k: [{ t: 0, N: [24, 140, 12], F: [24, 140, -12], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 2, x: 0, h: 0 }, { t: .22, N: [30, 152, 10], F: [30, 152, -10], p: .04, x: -4 }, { t: .62, how: 'a', N: [62, 156, 28], F: [62, 156, -28], p: -.2, l: 6, x: 8 }, { t: 1, N: [22, 118, 28], F: [22, 118, -28], p: -.02, l: 0, x: 0 }] },
  // come here
  beckon: { T: 1.25, hit: .3, k: [{ t: 0, N: [52, 204, 32], F: [2, 116, -30], d: [1, 0, 0], e: [0, 1, 0], p: .02, y: -.1, l: 0, x: 0, h: .06 }, { t: .45, how: 'a', N: [17, 212, 25], y: -.02 }, { t: 1, N: [52, 204, 32], y: -.1 }] },
  // the back of a hand across the brow
  brow: { T: 2.6, once: 1, k: [{ t: 0, N: [10, 116, 30], F: [-4, 126, -31], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 0, x: 0, h: 0 }, { t: .3, N: [27, 219, 20], p: .06, h: .1 }, { t: .55, N: [29, 220, -9], h: .04 }, { t: .68, N: [32, 208, -4] }, { t: 1, N: [10, 116, 30], F: [-4, 116, -30], p: 0, h: 0 }] },
  // what do you mean? Both hands thrown up, and let fall
  shrug: { T: 2.2, hit: .3, k: [{ t: 0, N: [16, 118, 30], F: [16, 118, -30], d: [1, 0, 0], e: [0, 1, 0], p: -.03, y: 0, l: 0, x: 0, h: -.02 }, { t: .24, how: 'd', N: [34, 158, 58], F: [34, 158, -58], p: .07, y: .1, h: .1 }, { t: .5, N: [36, 154, 60], F: [36, 154, -60], y: -.1 }, { t: .72, N: [16, 118, 30], F: [16, 118, -30], p: -.03, y: 0, h: -.06 }, { t: 1, N: [16, 118, 30], F: [16, 118, -30], h: -.02 }] },
  // pointing at a thing, again and again, and saying its name louder
  point: { T: 1.5, hit: .3, k: [{ t: 0, N: [30, 136, 20], F: [-2, 120, -30], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 0, x: 0, h: 0 }, { t: .28, how: 'a', N: [72, 150, 16], p: -.14, y: .16, l: 3, x: 4, h: .06 }, { t: .5, N: [66, 146, 16], p: -.10 }, { t: .66, how: 'a', N: [73, 150, 18], p: -.15 }, { t: 1, N: [30, 136, 20], p: 0, y: 0, l: 0, x: 0, h: 0 }] },
  // hands on the hips, looking over what has been done
  hips: { T: 4, k: [{ t: 0, N: [-2, 130, 27], F: [-2, 130, -27], d: [1, 0, 0], e: [0, 1, 0], p: .06, y: -.07, l: 0, x: 0, h: .04 }, { t: .5, y: .08, x: 2 }, { t: 1, y: -.07, x: 0 }] },
};
// what is carried moves with the chest: where the hands are, where the thing itself is, and how it lies
export const LOAD = {
  axe: { N: [28, 146, 23], d: [-.62, .77, .06], e: [.7, .6, 0] }, tool: { N: [16, 112, 27], d: [.8, -.5, .1], e: [0, -1, 0] }, pail: { F: [6, 111, -30], N: null },
  basket: { N: [35, 116, 18], F: [35, 116, -18], at: [38, 112, 0] }, beam: { N: [26, 196, 31], at: [2, 200, 29] }, beam2: { N: [26, 196, 31], at: [2, 200, 29] }, jar: { N: [17, 209, 31], at: [-2, 204, 27] }, nest: { N: [36, 130, 10], F: [36, 130, -10], at: [42, 137, 0] }, sheaf: { N: [33, 122, 16], F: [32, 116, -18], at: [36, 128, 0] }, pitch: { N: [16, 112, 27], F: [6, 111, -30], d: [.8, -.5, .1], e: [0, -1, 0] }, stone: { N: [31, 118, 15], F: [31, 118, -15], at: [36, 122, 0] }, bricks: { N: [33, 104, 17], F: [33, 104, -17], at: [37, 118, 0] }, clay: { N: [35, 116, 18], F: [35, 116, -18], at: [38, 112, 0] }, cloth: { N: [33, 112, 20], F: [33, 112, -20], at: [38, 122, 0] },
};
const lerp = (a, b, t) => a+(b-a)*t, FIELDS = ['N', 'F', 'd', 'e'], NUMS = ['p', 'y', 'l', 'x', 'h'];
// every moment is written out in full once: what a moment does not say has not changed since the one before
for (const k in WORK) { let was = {}; WORK[k].k = WORK[k].k.map(m => was = { ...was, how: null, ...m }); }
// the pose of a movement at a time from 0 to 1, written into `to`
export function moment(clip, u, to) { const K = clip.k; let i = 0; while (i < K.length-2 && u > K[i+1].t) i++; const a = K[i], b = K[i+1], q = Math.max(0, Math.min(1, (u-a.t)/(b.t-a.t))), s = b.how === 'a' ? q*q : b.how === 'd' ? 1-(1-q)*(1-q) : q*q*(3-2*q); for (const f of FIELDS) if (a[f]) for (let j = 0; j < 3; j++) to[f][j] = lerp(a[f][j], b[f][j], s); for (const f of NUMS) to[f] = lerp(a[f], b[f], s); if (clip.grip) for (let j = 0; j < 3; j++) to.F[j] = to.N[j]-to.d[j]*clip.grip; to.f = to.n = 1; return to; }
export const blank = () => ({ N: [0, 0, 0], F: [0, 0, 0], d: [1, 0, 0], e: [0, 1, 0], p: 0, y: 0, l: 0, x: 0, h: 0, n: 0, f: 0 });

// ---- the tools themselves. The handle runs up from the hand, and the edge faces x. Sizes are in steps of the world
const WOOD = [.52, .36, .21], IRON = [.42, .43, .46], ROPE = [.80, .68, .46];
export const TOOLS = { axe: 'axe', mallet: 'tool', saw: 'tool', brush: 'pitch', paddle: 'tool', hoe: 'axe' }, ACTS = { chop: 'axe', hammer: 'mallet', peg: 'mallet', stake: 'mallet', saw: 'saw', brush: 'brush', stir: 'paddle', hoe: 'hoe' }; // how each tool is carried, and which work needs which
export function tool(kind, { solid, rod, box }) { const p = [];
  if (kind === 'axe') { p.push(rod([0, -.27, 0], [0, .10, 0], .021, WOOD), rod([0, .10, 0], [0, .50, 0], .020, WOOD), box(.055, .09, .05, [0, .455, 0], IRON), box(.09, .10, .034, [.055, .455, 0], IRON), box(.05, .16, .016, [.115, .455, 0], [.74, .76, .80]), box(.05, .07, .045, [-.045, .455, 0], IRON)); }
  if (kind === 'hoe') p.push(rod([0, -.36, 0], [0, .86, 0], .021, WOOD), box(.20, .13, .018, [.09, .86, 0], [.46, .46, .48], [0, 0, -.25]), box(.06, .08, .05, [0, .86, 0], IRON));
  if (kind === 'mallet') p.push(rod([0, -.07, 0], [0, .28, 0], .018, WOOD), { g: new THREE.CylinderGeometry(.062, .062, .19, 9), c: [.44, .29, .16], at: [0, .29, 0], r: [0, 0, Math.PI/2] });
  if (kind === 'saw') { p.push(box(.085, .15, .028, [0, 0, 0], WOOD), box(.115, .30, .007, [.012, .22, 0], [.66, .68, .72]), box(.08, .26, .007, [-.004, .49, 0], [.66, .68, .72])); for (let i = 0; i < 18; i++) p.push(box(.022, .017, .009, [.072-(i > 9 ? (i-9)*.004 : 0), .09+i*.029, 0], [.5, .52, .56], [0, 0, .7])); }
  if (kind === 'brush') p.push(rod([0, -.09, 0], [0, .11, 0], .017, WOOD), box(.13, .05, .035, [0, .125, 0], WOOD), box(.12, .07, .03, [0, .175, 0], [.10, .07, .06]));
  if (kind === 'paddle') p.push(rod([0, -.26, 0], [0, .5, 0], .018, WOOD), box(.11, .2, .022, [0, .56, 0], [.30, .20, .13]));
  const m = solid(p, 0, 0, 0, null); m.userData.kind = kind; return m; }
export function burden(kind, { solid, rod, box, tint, R, rr }) { const p = [], ball = (r, c, at, s) => ({ g: new THREE.IcosahedronGeometry(r, 1), c, at, s });
  if (kind === 'pail') { p.push({ g: new THREE.CylinderGeometry(.13, .10, .22, 10, 1, true), c: [.50, .34, .20], at: [0, -.30, 0] }, { g: new THREE.CylinderGeometry(.10, .10, .015, 10), c: [.44, .30, .18], at: [0, -.41, 0] }, { g: new THREE.CylinderGeometry(.12, .12, .012, 10), c: [.07, .05, .05], at: [0, -.23, 0] }, rod([-.125, -.20, 0], [-.04, 0, 0], .008, ROPE), rod([.125, -.20, 0], [.04, 0, 0], .008, ROPE), rod([-.04, 0, 0], [.04, 0, 0], .009, ROPE)); }
  if (kind === 'basket') { p.push({ g: new THREE.CylinderGeometry(.21, .15, .22, 11, 1), c: [.66, .47, .27], at: [0, 0, 0] }, { g: new THREE.TorusGeometry(.21, .018, 5, 14), c: [.52, .35, .18], at: [0, .11, 0], r: [Math.PI/2, 0, 0] }); for (let i = 0; i < 15; i++) { const a = i*2.4, d = .045*Math.sqrt(i); p.push(ball(.052, [[.86, .64, .24], [.70, .22, .16], [.55, .62, .24]][i%3], [Math.cos(a)*d, .125+rr(0, .03), Math.sin(a)*d])); } }
  if (kind === 'clay') p.push({ g: new THREE.CylinderGeometry(.21, .15, .22, 11, 1), c: [.60, .43, .25], at: [0, 0, 0] }, ball(.19, [.46, .32, .21], [0, .1, 0], [1, .6, 1]), ball(.1, [.52, .37, .24], [.07, .19, .04]));
  if (kind === 'bricks') for (let y = 0; y < 3; y++) for (const i of [-1, 1]) p.push(y%2 ? box(.36, .10, .17, [0, y*.108-.1, i*.092], tint([.80, .50, .31], rr(.8, 1.1))) : box(.17, .10, .36, [i*.092, y*.108-.1, 0], tint([.80, .50, .31], rr(.8, 1.1))));
  if (kind === 'cloth') p.push({ g: new THREE.CylinderGeometry(.13, .13, .95, 9), c: [.66, .56, .43], at: [0, 0, 0], r: [Math.PI/2, 0, 0] }, ...[-.25, .25].map(z => ({ g: new THREE.TorusGeometry(.135, .016, 5, 12), c: [.45, .30, .18], at: [0, 0, z] })));
  if (kind === 'beam') p.push(box(2.9, .15, .17, [0, 0, 0], [.62, .43, .26]), box(.012, .13, .15, [1.45, 0, 0], [.82, .64, .42]), box(.012, .13, .15, [-1.45, 0, 0], [.82, .64, .42]));
  if (kind === 'jar') p.push({ g: new THREE.LatheGeometry([[.05, 0], [.13, .07], [.155, .17], [.11, .28], [.055, .32], [.075, .37]].map(q => new THREE.Vector2(...q)), 12), c: [.70, .42, .26], at: [0, 0, 0] });
  if (kind === 'stone') p.push({ g: new THREE.IcosahedronGeometry(.19, 0), c: [.52, .48, .43], at: [0, 0, 0], s: [1.2, .8, 1] });
  if (kind === 'sheaf') for (let i = 0; i < 30; i++) { const a = i*2.4, d = .02*Math.sqrt(i); p.push(rod([Math.cos(a)*d, Math.sin(a)*d, -.42], [Math.cos(a)*d*1.9+rr(-.02, .02), Math.sin(a)*d*1.9, .42], .014, tint([.84, .64, .28], rr(.7, 1.15)))); }
  if (kind === 'nest') { for (let i = 0; i < 44; i++) { const a = i*2.4, r = .12+(i%4)*.017; p.push(box(.17, .013, .013, [Math.cos(a)*r, -.05+(i%7)*.017, Math.sin(a)*r], tint([.50, .37, .22], rr(.7, 1.3)), [rr(-.2, .2), -a+Math.PI/2+rr(-.4, .4), rr(-.25, .25)])); } for (const [x, z] of [[-.04, -.03], [.045, -.01], [0, .05]]) p.push(ball(.036, [.95, .94, .88], [x, -.01, z], [1, .85, 1.25])); }
  const m = solid(p, 0, 0, 0, null); m.userData.kind = kind; return m; }
