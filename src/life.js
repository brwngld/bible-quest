// What Adam and the woman do with their days. One small director serves both the wide world and the garden: it chooses
// something for them, walks them to it, and lets them speak or sing if the reader is near enough to listen.
import { TALKS, SONGS } from './together.js';
import { walk, turnTo } from './rig.js';
const { hypot, abs, sign, min } = Math, rnd = (a, b) => a+(b-a)*Math.random(), any = a => a[Math.random()*a.length|0];
const WEIGHT = { teach: 3, song: 3, beasts: 2, tend: 3, rest: 2, stroke: 2, stroll: 2, pick: 1 };
export function together({ a, e, home, wide = 6, deep = 2.5, ok = () => true, call = () => {}, pet = () => null, talk = null, pace = 1.15 }) {
  let kind = 'stroll', phase = 'go', t = 0, said = null, part = 0, gap = 0, animal = null; const bag = {}, last = [], both = [a, e]; for (const q of both) { q.act = null; q.at = 0; q.v = 0; q.z ??= 0; q.a = q.dir < 0 ? Math.PI : 0; q.look = null; q.tx = q.x; q.tz = q.z; }
  const spot = () => { for (let i = 0; i < 24; i++) { const x = home.x+rnd(-wide, wide), z = home.z+rnd(-deep, deep); if (ok(x, z) && ok((x+a.x)/2, (z+a.z)/2)) return [x, z]; } return [a.x, a.z]; }, to = (q, x, z) => { if (ok(x, z)) { q.tx = x; q.tz = z; } }, act = (q, k) => { if (q.act !== k) { q.act = k; q.at = 0; } }, face = (q, o) => { q.look = o; };
  const deal = (key, list) => { if (!bag[key]?.length) bag[key] = list.map((_, i) => i).sort(() => Math.random()-.5); return list[bag[key].pop()]; }; // everything is heard once before anything is heard twice
  function choose(want) { a.speak = e.speak = false; const free = Object.keys(WEIGHT).filter(k => !last.includes(k)); let n = Math.random()*free.reduce((s, k) => s+WEIGHT[k], 0); kind = want || free.find(k => (n -= WEIGHT[k]) <= 0) || 'teach'; animal = kind === 'stroke' ? pet() : null; if (kind === 'stroke' && !animal) kind = 'tend'; last.push(kind); if (last.length > 3) last.shift();
    const [x, z] = animal ? [animal.x, animal.z] : spot(), s = Math.random() < .5 ? -1 : 1; act(a, null); act(e, null); said = null; part = gap = 0; phase = 'go'; t = 0;
    if (animal) { const d = animal.s*.36+.45; to(a, x+s*d, z+.15); to(e, x+s*(d+1.3), z+.3); animal.hold(30, x+s*d); } else if (kind === 'tend') { to(a, x-1.5*s, z); to(e, x+1.7*s, z+.5); } else { to(a, x-.8*s, z); to(e, x+.8*s, z+(kind === 'stroll' ? .1 : .25)); } if (kind === 'beasts') call(x, z, 34); }
  const words = () => kind === 'teach' ? deal('teach', TALKS) : kind === 'song' ? deal('eve', SONGS.eve) : kind === 'beasts' ? deal('beasts', SONGS.beasts) : null;
  function step(dt) { t += dt; let there = true;
    for (const q of both) { q.at += dt; if (phase === 'go') { if (!walk(q, dt, q.tx, q.tz, pace*(hypot(q.tx-q.x, q.tz-q.z) > 6 ? 1.3 : 1)*(q === e ? .96 : 1), 3.6)) there = false; q.act = null; q.look = null; } else turnTo(q, dt, q.look ? Math.atan2((q.look.z ?? 0)-q.z, q.look.x-q.x) : q.a, 3); q.dir = Math.cos(q.a) < 0 ? -1 : 1; }
    if (phase === 'go') { if (there || t > 22) { phase = 'do'; t = 0; } return; }
    const near = talk?.near(a.x, a.z), length = { stroll: 3, tend: 13, rest: 15, stroke: 12, pick: 7 }[kind] || 14;
    if (kind === 'stroll') { face(a, e); face(e, a); } else if (kind === 'tend') { act(a, 'tend'); act(e, t > 1.2 && t < 10 ? 'tend' : null); } else if (kind === 'rest') { act(a, 'sit'); if (t > .7) act(e, 'sit'); face(a, e); face(e, a); } else if (kind === 'stroke') { face(a, animal); face(e, animal); act(a, 'stroke'); act(e, t > 6 ? 'stroke' : null); } else if (kind === 'pick') { act(a, 'pick'); act(e, null); face(e, a); }
    else { const sing = kind !== 'teach', live = said?.[part]; face(e, a); if (kind !== 'beasts') face(a, e);
      const speaker = said ? live && gap <= 0 ? live.by === 'Adam' ? a : e : null : a, how = sing ? 'sing' : 'teach'; for (const q of both) q.speak = !!said && q === speaker; for (const q of both) act(q, q === speaker ? how : q === e && kind === 'teach' && t > 1.5 ? 'sit' : q === e && kind === 'beasts' && !said ? 'sing' : null);
      if (!said && near && talk.free()) { said = words(); part = 0; gap = .5; }
      if (said) { t = min(t, 5); if (gap > 0) { gap -= dt; if (gap <= 0) { if (!live || !talk.near(a.x, a.z)) return choose(); talk.say(live); } } else if (talk.lost()) { said = null; return choose('stroll'); } else if (!talk.busy()) { part++; gap = .55; } else if (!talk.near(a.x, a.z, 1.8)) { talk.stop(); return choose(); } return; } }
    if (t > length) { animal?.free?.(); choose(); } }
  return { step, choose, get kind() { return kind; }, get phase() { return phase; }, get said() { return said?.[part]?.t || ''; } }; }
