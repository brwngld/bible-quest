// The open land outside the garden: eight places to find on foot, each with a verse and a small quest.
// They belong to whoever is walking before the fall (Adam, or the reader), and never hold up the story.
// `v` lines are scripture (King James Version, word for word); `n` lines are the narrator's own words. After a change, record the voice again.
import { THREE, glowCard } from './garden.js';
import { EDEN, TRAIL, toTrail } from './shape.js';
const { sin, cos, abs, min, max, hypot, atan2, PI } = Math, TAU = PI*2, clamp = (v, a=0, b=1) => max(a, min(b, v));

// where: [x, z] on the one earth of shape.js; north is -z. S is what any chapter can do (main.js); W, below, is what only a wayside can do
export const WAYS = [
  { k: 'gold', name: 'The land of Havilah', x: 68, z: -332, how: 'Follow the river Pison north, out of the garden', async run(S, W) {
    await S.n('You have followed the first river out of the garden. This is Havilah, and something is shining in the ground.');
    let c = 0; await W.each('Find what shines in the ground', [[78, -342, 'Gold', '#ffc03a', [1, .70, .16]], [58, -339, 'Bdellium', '#ffe9c0', [.96, .88, .70]], [64, -314, 'Onyx stone', '#d8b8ff', [.30, .20, .34]]].map(([x, z, t, glow, col]) => ({ at: [x, z], glow, verb: 'Look', prop: W.stones(x, z, col), async on() { S.toast(`${t}. ${++c} of 3 found`); await S.wait(.6); } })));
    await S.v('And the gold of that land is good: there is bdellium and the onyx stone.', 'Genesis 2:12');
    await S.n('Nobody has sold it yet, or fought over it. It is only beautiful. You leave it where it lies.');
    await S.v('How much better is it to get wisdom than gold! and to get understanding rather to be chosen than silver!', 'Proverbs 16:16');
  } },
  { k: 'stars', name: 'The hill of stars', x: 46, z: -275, how: 'Climb the green hill west of the garden', async run(S, W) {
    await W.each('Sit down on the hill', [{ at: [46, -277], glow: '#cfe0ff', verb: 'Sit', async on() { W.scene(1); W.sit(1); W.night(1); W.gaze(1); await S.wait(2); } }]);
    await S.n('You sit down on the hill, and the light goes slowly out of the sky.'); await S.wait(4);
    await S.v('The heavens declare the glory of God; and the firmament sheweth his handywork.', 'Psalm 19:1');
    await S.n('You could count all night and never come to the end of them. He knows every one by name.');
    await S.v('He telleth the number of the stars; he calleth them all by their names.', 'Psalm 147:4'); await S.wait(2.5);
    W.night(0); W.gaze(0); await S.wait(4); W.sit(0); W.scene(0);
  } },
  { k: 'hart', name: 'The still water', low: 1, x: -20, z: -214, how: 'Look for the hart beyond the lake, west of the garden', make(W) { W.beast('hart', 'hart', -20, -214); }, async run(S, W) {
    await S.n('A hart is standing in the dry grass with its head low. It has come a long way, and it is thirsty.');
    await W.each('Go up to the hart', [{ o: W.pet('hart'), verb: 'Call', async on() { W.follow('hart'); await S.wait(.4); } }]);
    await W.goto('Lead the hart to the still water', [9, -207], 3.5); W.stay('hart', 12.4, -205.6, 'eat'); W.scene(1); W.look([12, -205.6], 1); await S.wait(3);
    await S.v('As the hart panteth after the water brooks, so panteth my soul after thee, O God.', 'Psalm 42:1');
    await S.n('It drinks for a long time. When it lifts its head, the water runs from its mouth like light.');
    await S.v('If any man thirst, let him come unto me, and drink.', 'John 7:37'); W.scene(0);
  } },
  { k: 'sheep', name: 'The wide pasture', west: 1, x: -72, z: -200, how: 'Cross the open country, far to the west', make(W) { [[-72, -205], [-68.6, -202.5], [-75.5, -203], [-70.5, -208]].forEach(([x, z], i) => W.beast('ewe'+i, 'lamb', x, z, 1.15)); [[-97, -207], [-58, -222], [-86, -223]].forEach(([x, z], i) => W.beast('lamb'+i, 'lamb', x, z, .68)); }, async run(S, W) {
    await S.n('The sheep keep lifting their heads and calling. Three of their lambs have wandered away, and the grass is long.');
    let c = 0; await W.each('Find the three lambs', [0, 1, 2].map(i => ({ o: W.pet('lamb'+i), verb: 'Call', async on() { W.follow('lamb'+i); S.toast(`${++c} of 3 lambs found`); await S.wait(.4); } })));
    await W.goto('Lead the lambs back to the flock', [-72, -203], 4); W.gather([['lamb0', 2.3, -.8], ['lamb1', 2.5, .9], ['lamb2', 3.8, .1], ['ewe0', 4.6, -1.7], ['ewe1', 4.9, 1.8], ['ewe2', 6.6, -.3], ['ewe3', 1.5, 2.6]]); W.scene(1); W.look(W.here(3), 1); await S.wait(3);
    await S.n('They press in among the others. In a moment you can hardly tell which of them were lost.');
    await S.v('What man of you, having an hundred sheep, if he lose one of them, doth not leave the ninety and nine in the wilderness, and go after that which is lost, until he find it?', 'Luke 15:4');
    await S.v('we are his people, and the sheep of his pasture.', 'Psalm 100:3'); W.scene(0);
  } },
  { k: 'hill', name: 'The high hills', west: 1, x: -57, z: -147, how: 'Go south-west, to the foot of the mountain. A trail goes up from the wide pasture', make(W) { W.beast('goat', 'goat', TRAIL[36][0], TRAIL[36][1]); [[171, .9], [173, -1.1], [176, .6]].forEach(([n, s], i) => W.beast('kid'+i, 'goat', TRAIL[n][0]+s, TRAIL[n][1]+s*.4, [.95, .62, .8][i])); }, async run(S, W) {
    await S.n('The hills go up in front of you, higher than anything you have seen. But there is a path. The wild goats have worn it with their feet, and one of them is waiting for you.');
    W.guide('goat', 99); await W.along('Follow the goat up the mountain', 95);
    await W.each('Drink from the spring', [{ at: [-15.6, -105.4], glow: '#bfe9ff', verb: 'Drink', async on() { W.scene(1); W.look([-20, -106], 1); W.drink(1); await S.wait(2.4); } }]);
    await S.v('He watereth the hills from his chambers: the earth is satisfied with the fruit of thy works.', 'Psalm 104:13'); W.drink(0); W.scene(0);
    W.guide('goat', 124); await W.along('Go on round the mountain', 122); W.scene(1); W.view(1, [4, 30]); await S.wait(2);
    await S.n('Far below you is the first shore, and past it the great sea. From here you cannot see any end to it.'); W.view(0); W.scene(0);
    W.guide('goat', 166); await W.along('Go up through the narrow pass', 163); W.scene(1); W.look([TRAIL[172][0], TRAIL[172][1]], 1); await S.wait(1.6);
    await S.v('The high hills are a refuge for the wild goats; and the rocks for the conies.', 'Psalm 104:18'); W.scene(0);
    W.guide('goat', TRAIL.length-4); await W.along('Climb to the highest place', TRAIL.length-1); W.scene(1); W.view(1); await S.wait(2);
    await S.v('I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD, which made heaven and earth.', 'Psalm 121:1-2');
    await S.n('From up here you can see the garden, and the four rivers, and the sea shining all round the edge of the world.');
    await S.v('In his hand are the deep places of the earth: the strength of the hills is his also.', 'Psalm 95:4'); W.view(0); W.scene(0);
  } },
  { k: 'trees', name: 'Trees by the river', x: 104, z: -154, how: 'Swim over the great river, south of the garden', async run(S, W) {
    await S.n('The bank is bare here. But every tree carries its own seed inside it, and you have three in your hand.');
    let c = 0; await W.each('Plant the three seeds', [[96, -155, 'oak'], [104, -157.5, 'gold'], [112, -156, 'teal']].map(([x, z, cell]) => ({ at: [x, z], glow: '#b8ff9a', verb: 'Plant', async on() { W.plant(cell, x, z, 6.4); S.bloom(x+1.2, z+1); S.toast(`${++c} of 3 planted`); await S.wait(1); } })));
    await S.v('And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.', 'Psalm 1:3');
    await S.n('They will still be standing here the next time you come this way.');
  } },
  { k: 'birds', name: 'The river of birds', x: 190, z: -188, how: 'Go south-east, to where the great river meets the sea', make(W) { for (let i = 0; i < 6; i++) W.bird('dove'+i, 190+cos(i*1.05)*5, -188+sin(i*1.05)*5); }, async run(S, W) {
    await S.n('The river runs out to the sea here, and the air is full of wings. Scatter a little seed, and stand still.');
    let c = 0; await W.each('Scatter seed for the birds', [[184, -186], [192, -184.5], [198, -188.5]].map(([x, z], i) => ({ at: [x, z], glow: '#ffe9a0', verb: 'Scatter', async on() { W.call([i*2, i*2+1].map(n => 'dove'+n), x, z); S.toast(`${++c} of 3 scattered`); await S.wait(2.8); } })));
    W.scene(1); W.call([0, 1, 2, 3, 4, 5].map(n => 'dove'+n)); W.look(W.here(), 1); await S.wait(2.6);
    await S.n('They come down all around you and eat beside your feet, and not one of them is afraid.');
    await S.v('Behold the fowls of the air: for they sow not, neither do they reap, nor gather into barns; yet your heavenly Father feedeth them. Are ye not much better than they?', 'Matthew 6:26'); W.free(); W.scene(0);
  } },
  { k: 'honey', name: 'The great wood', low: 1, x: 128, z: -118, how: 'Go south, over the river and in among the trees', make(W) { W.beast('bear', 'bear', ...W.glade(128, -114)); }, async run(S, W) {
    await S.n('Deep in the wood there is a humming. Wild bees have built in the old trees, and the honey is running down the bark.');
    let c = 0; await W.each('Gather three pieces of honeycomb', W.trunks(3).map(([x, z, tx, tz]) => ({ at: [x, z], glow: '#ffc03a', verb: 'Gather', prop: W.comb(tx, tz, x, z), async on(t) { await S.wait(.3); t.prop.visible = false; S.toast(`${++c} of 3 gathered`); await S.wait(.4); } })));
    await S.n('A bear has been watching you. It does not growl. It only looks at the honey, and then at you.');
    await W.each('Share the honey with the bear', [{ o: W.pet('bear'), verb: 'Share', async on() { const b = W.pet('bear'); W.stay('bear', null, null, 'eat'); W.scene(1); W.look([b.x, b.z], 1); await S.wait(1.6); } }]);
    await S.v('My son, eat thou honey, because it is good; and the honeycomb, which is sweet to thy taste:', 'Proverbs 24:13');
    await S.v('How sweet are thy words unto my taste! yea, sweeter than honey to my mouth!', 'Psalm 119:103'); W.scene(0);
  } },
];
const HELLO = S => S.soft('This is the rest of the earth, and all of it is open to you. Where you see a tall light standing, there is something to find.');
const ALL = async S => { await S.n('That is the last of them. You have walked over the whole land, and there was good in every part of it.'); await S.v('The works of the LORD are great, sought out of all them that have pleasure therein.', 'Psalm 111:2'); };

export function buildWays({ cre, eden, save, store, stage, snd, goal, line }) {
  const { scene, land } = cre, H = land.H, P = eden.P, got = save.ways ||= [], pets = {}, props = [], R = { on: null, near: null, mark: null }; let gen = 0, greeted = false, dark = false, sky = 0;
  const lights = WAYS.map(w => { const m = glowCard(3, 56, '#ffdf9a', 0, 118), y = max(0, land.earth.H(w.x, w.z)); m.position.set(w.x, y+26, w.z); m.visible = false; scene.add(m); return m; });
  // small solid things, their light painted into their faces
  const solid = (g, col, x, y, z) => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); const n = g.attributes.normal, c = new Float32Array(n.count*3); for (let i = 0; i < n.count; i++) { const l = .42+.75*max(0, n.getX(i)*.45+n.getY(i)*.75+n.getZ(i)*.4)+(i%9 < 3 ? .12 : 0); c.set(col.map(v => min(1, v*l)), i*3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true })); m.position.set(x, y, z); m.renderOrder = 98; scene.add(m); props.push(m); return m; };
  const tidy = () => { for (const m of props.splice(0)) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } }, clear = () => { for (const t of eden.sides) if (t.g) scene.remove(t.g, t.ray); eden.sides = []; };
  const home = () => { tidy(); for (const k in pets) { cre.remove(pets[k]); delete pets[k]; } made = null; }; let made = null;
  const still = (o, x, z, sec) => Object.assign(o, { tx: x, tz: z, x0: x, z0: z, guest: sec, wait: 0, trot: 0, wide: 1, eye: undefined });
  const W = g => { const live = p => new Promise(r => p.then(v => { if (g === gen) r(v); })), add = t => new Promise(end => eden.add({ ...t, x: t.at?.[0], z: t.at?.[1], end }, eden.sides)); return {
    each: (text, list) => live((async () => { goal(text); await Promise.all(list.map(add)); if (g !== gen) return; clear(); goal(''); })()),
    goto: (text, at, r) => live((async () => { goal(text); await add({ at, r, glow: '#ffe09a', walk: true }); if (g !== gen) return; clear(); goal(''); snd.sfx('chime'); })()),
    // along the trail: the arrow shows the next bend, not the straight way through the rock
    along: (text, n) => live((async () => { goal(text); const [x, z] = TRAIL[n]; await add({ at: [x, z], r: 2.6, glow: '#ffe09a', walk: true, trail: n }); if (g !== gen) return; clear(); goal(''); snd.sfx('chime'); })()), guide(k, n) { R.lead = { k, n, at: R.lead?.at ?? toTrail(pets[k].x, pets[k].z).n }; }, drink(v) { eden.me.act = v ? 'tend' : null; },
    scene(v) { eden.film = v; eden.held = v; eden.focus = eden.pair = null; }, look(at, high) { P.face = at; eden.focus = at; eden.high = high; }, sit(v) { eden.me.act = v ? 'sit' : null; }, night(v) { dark = !!v; cre.night(v, 5); }, gaze(v) { eden.gaze = v; }, view(v, at) { eden.view = v && at ? { yaw: atan2(P.x-at[0], P.z-at[1]), p: -.24 } : v; }, pet: k => pets[k], pair(k) { const o = pets[k]; eden.focus = null; eden.pair = o; P.face = [o.x, o.z]; }, gather(list) { const c = cos(P.a), s = sin(P.a); list.forEach(([k, f, r]) => { const i = eden.flock.indexOf(pets[k]); if (i >= 0) eden.flock.splice(i, 1); still(pets[k], P.x+c*f-s*r, P.z+s*f+c*r, 60); pets[k].trot = 1; pets[k].haste = 1.5; pets[k].eye = { x: P.x, z: P.z }; }); }, here: (d = 1) => [P.x+cos(P.a)*d, P.z+sin(P.a)*d],
    follow(k) { eden.flock.push(pets[k]); }, stay(k, x, z, mode) { const o = pets[k], i = eden.flock.indexOf(o); if (i >= 0) eden.flock.splice(i, 1); o.haste = 0; still(o, x ?? o.x, z ?? o.z, 60); if (mode) o.then = mode; },
    plant(cell, x, z, h) { if (save.world.plants && !save.world.plants.some(p => hypot(p[1]-x, p[2]-z) < 1)) save.world.plants.push([cell, x, z, h, 0]); land.plant(cell, x, z, h, 0, land.u.clock.value); store(); },
    call(ks, x = P.x, z = P.z) { for (let i = 0; i < 5; i++) eden.spark(x+cos(i*1.3)*.8, H(x, z)+.3, z+sin(i*1.3)*.8, '#ffe9a0'); ks.forEach((k, i) => { const b = P.a+(i-(ks.length-1)/2)*.75, X = P.x+cos(b)*1.8, Z = P.z+sin(b)*1.8; pets[k].want = { x: X, z: Z, a: b+PI }; }); }, free() { for (const k in pets) if (pets[k].want) { pets[k].spot = pets[k].want; pets[k].want = null; } },
    // the old trees nearest to the wayside, and a place to stand beside each
    trunks(n) { const w = R.on, all = []; for (let x = -24; x <= 24; x += 8) for (let z = -24; z <= 24; z += 8) land.near(w.x+x, w.z+z, (a, b, r, kind) => { if (kind !== 'cypress' && !all.some(q => hypot(q[0]-a, q[1]-b) < .1)) all.push([a, b]); }); const out = []; for (const [a, b] of all.sort((p, q) => abs(hypot(p[0]-w.x, p[1]-w.z)-11)-abs(hypot(q[0]-w.x, q[1]-w.z)-11))) { const d = hypot(w.x-a, w.z-b) || 1, x = a+(w.x-a)/d*1.3, z = b+(w.z-b)/d*1.3; if (out.length < n && d > 5 && !out.some(q => hypot(q[2]-a, q[3]-b) < 9) && !all.some(q => (q[0] !== a || q[1] !== b) && hypot(q[0]-x, q[1]-z) < 1.6)) out.push([x, z, a, b]); } return out; },
    stones(x, z, col) { const one = (dx, dz, r) => { const X = x+dx, Z = z+dz, m = solid(new THREE.IcosahedronGeometry(r, 0), col, X, H(X, Z)+r*.45, Z); m.rotation.set(dx*3, dz*4, r*9); m.scale.y = .75; return m; }; one(.62, .15, .24); one(-.55, .4, .3); one(.15, -.62, .19); return one(0, 0, .48); },
    comb(tx, tz, x, z) { const a = atan2(z-tz, x-tx), m = solid(new THREE.CylinderGeometry(.19, .19, .16, 6), [1, .66, .14], tx+cos(a)*.4, H(tx, tz)+1.35, tz+sin(a)*.4); m.rotation.set(PI/2, PI/2-a, 0, 'YXZ'); for (const [u, v] of [[.32, .02], [.16, -.28], [-.17, -.27]]) { const q = solid(new THREE.CylinderGeometry(.18, .18, .14, 6), [1, .60, .10], 0, 0, 0); q.position.set(u, 0, v); m.add(q); } return m; },
  }; };
  // the most open ground close to a spot, so that no trunk stands in front of what is there
  function glade(x, z) { let best = [x, z], far = 0; for (let a = -9; a <= 9; a += 1.5) for (let b = -9; b <= 9; b += 1.5) { let d = 9; land.near(x+a, z+b, (u, v) => { d = min(d, hypot(u-x-a, v-z-b)); }); if (d > far+.01) { far = d; best = [x+a, z+b]; } } return best; }
  const maker = { glade, beast(k, kind, x, z, s = 1) { pets[k] = cre.beast(kind, x, z, { wide: 1.5, s }); }, bird(k, x, z) { pets[k] = cre.bird('dove', x, H(x, z)+7, z, { ring: 6 }); } };
  // leaving a chapter, or walking away from an unfinished quest, puts everything back as it was
  function stop(kind) { gen++; R.on = null; if (R.lead && kind === 'keep') still(pets[R.lead.k], pets[R.lead.k].x, pets[R.lead.k].z, 60); R.lead = null; clear(); goal(''); eden.flock.length = 0; eden.gaze = eden.view = 0; if (eden.held) { eden.held = 0; eden.film = 0; eden.focus = eden.pair = null; } if (dark) { dark = false; cre.night(0, 3); } if (kind !== 'keep') home(); }
  const may = () => eden.on && !eden.shut && !eden.out && (eden.role === 'adam' || eden.role === 'reader');
  async function start(w) { const g = ++gen, S = stage(); R.on = w; R.mark = null; P.v = 0; S.card(w.name, got.includes(w.k) ? 'Found' : 'A place outside the garden'); snd.sfx('chime'); await w.run(S, W(g)); if (g !== gen) return; got.push(w.k); store(); S.toast(`Quest finished. ${got.length} of ${WAYS.length} outside the garden`); const all = got.length === WAYS.length; stop('keep'); if (all) { await S.wait(2); await ALL(S); } }
  function step() { follow(); guide();
    if (!may()) { if (R.on) stop(); else if (made) home(); return; } const out = hypot(P.x-EDEN.x, P.z-EDEN.z);
    if (made && !R.on && hypot(P.x-made.x, P.z-made.z) > 75) home();
    if (R.on) { if (hypot(P.x-R.on.x, P.z-R.on.z) > 110 && !line() && !eden.busy) { stage().toast(`${R.on.name} will wait for you`); stop(); } return; }
    if (line() || eden.busy || eden.film || eden.led || P.up) return;
    if (!greeted && out > 68) { greeted = true; if (!got.length) { HELLO(stage()); return; } }
    for (const w of WAYS) { const d = hypot(P.x-w.x, P.z-w.z); if (d < 62 && !got.includes(w.k) && made !== w && (!made || hypot(P.x-made.x, P.z-made.z) > d+8)) { home(); made = w; w.make?.(maker); }
      if (d < 7) { if (R.near !== w) { R.near = w; if (got.includes(w.k)) stage().toast(w.name); else { start(w); return; } } } else if (R.near === w && d > 12) R.near = null; }
    // the seven places of the earth can be found on foot as well as from the air
    const found = save.world.found ||= []; for (const p of cre.places) if (!p.under && !found.includes(p.k) && hypot(P.x-p.x, P.z-p.z) < p.d*.6) { found.push(p.k); store(); const S = stage(); snd.sfx('chime'); S.soft(p.t, p.r); S.toast(`${p.name}. ${found.length} of 7 places found`); } }
  // the goat keeps a little ahead on the trail, and stops to look back when it is not followed
  const guide = () => { const L = R.lead, o = L && pets[L.k]; if (!o) return; const me = toTrail(P.x, P.z), want = me.d < 16 ? min(L.n, max(L.at, me.n+5.5)) : L.at, on = toTrail(o.x, o.z).n; L.at = want; const i = Math.floor(min(want, on+2.5)), [x, z] = TRAIL[i]; o.guest = .6; if (want-on > 1) { o.tx = x; o.tz = z; o.wait = 0; o.eye = undefined; o.mode = null; o.trot = P.v > 2.6 || want-on > 5 ? 1 : 0; o.haste = P.v > 2.6 ? 2.6 : o.trot ? 1.2 : 2; } else { o.tx = o.x; o.tz = o.z; o.wait = .3; o.trot = 0; o.eye = { x: P.x, z: P.z }; if (o.mode === 'lie') o.mode = 'up'; } };
  const follow = () => eden.flock.forEach((o, i) => { const d = hypot(P.x-o.x, P.z-o.z), gap = 1.9+i*.9+(o.side ? .9 : 0); o.guest = .6; o.eye = { x: P.x, z: P.z }; if (d > gap+.7) { const a = P.a+(o.side || (i-(eden.flock.length-1)/2)*.6); /* a camel is led at the side, not behind */ o.tx = P.x-cos(a)*gap; o.tz = P.z-sin(a)*gap; o.wait = 0; o.trot = d > 3.6 ? 1 : 0; o.haste = d > 7 ? 3 : d > 3.6 ? 2.4 : 1.6; } else { o.tx = o.x; o.tz = o.z; o.wait = .3; if (o.mode === 'lie') o.mode = 'up'; } });
  function draw(t, yaw) { const ok = may(); WAYS.forEach((w, i) => { const m = lights[i], d = hypot(w.x-cre.eye.x, w.z-cre.eye.z), on = ok && !R.on && !got.includes(w.k); m.visible = on && d > 5; if (m.visible) { m.rotation.y = yaw; m.setGlow(clamp((d-5)/14)*(R.mark === w ? .95 : .5+.1*sin(t*1.6+i))); } }); for (const k in pets) { const o = pets[k]; if (o.then && o.v < .1 && hypot(o.x-o.tx, o.z-o.tz) < 1.2) o.mode = o.then; } }
  // where the arrow points: to the quest, or to the place marked on the map
  R.next = () => { const l = eden.sides.filter(t => !t.done).map(eden.at); if (R.on && l[0]?.trail) { const t = toTrail(P.x, P.z); return [t.d > 14 || t.n > l[0].trail-6 ? l[0] : (([x, z]) => ({ x, z }))(TRAIL[Math.floor(t.n)+6])]; } if (R.on) return l.length ? l : null; if (R.mark) return [R.mark]; if (eden.role === 'reader' && !eden.targets.length && hypot(P.x-EDEN.x, P.z-EDEN.z) > 68) { const w = WAYS.filter(w => !got.includes(w.k)); return w.length ? w : null; } return null; };
  return Object.assign(R, { step, draw, stop, may, got, start, get made() { return made; }, pets });
}
