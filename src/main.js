import { THREE, W, WATER, LIFE, KNOW, GATE, G, U, ledges, climbs, loadArt, buildGarden, Card, glowCard, dot, mesh, material } from './garden.js';
import { chapters, LIGHTS, BEASTS, EDEN as GARDEN, LAST, ROAM } from './story.js';
import { buildCreation } from './creation.js';
import { Lens } from './lens.js';
import * as snd from './sound.js';
const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), { abs, sin, min, max } = Math, lerp = (a, b, t) => a+(b-a)*t;
const KEY = 'biblequest.eden'; let save = { ch: 0, hero: 'him', names: {}, lights: [], done: false }; try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (save.v !== 2) { const old = save.ch || save.done; Object.assign(save, { v: 2, top: old ? (save.top || 0)+GARDEN : 0, ch: 0 }); } // Creation was added in front of the garden
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

const ren = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' }); ren.outputColorSpace = THREE.LinearSRGBColorSpace; const lens = new Lens(ren);
const DPR = devicePixelRatio || 1, LEAST = DPR >= 2 ? 1.4 : .85; let res = lens.plain ? LEAST : min(DPR, 2.25); const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .5, 700); let camZ = 15;
function size() { const w = innerWidth, h = innerHeight; lens.size(w, h, res); cam.aspect = w/h; camZ = w > h ? 13.6 : 18; cam.updateProjectionMatrix(); } addEventListener('resize', size); size();

// ---- people
class Figure { // every figure is jointed; the readers' frames are listed at the end of tools/heroes.js
  constructor(art, who) { this.who = who; this.own = who === 'him' || who === 'her'; this.c = new Card(art, this.own ? [who, 0, 0, 320, 400] : [who+'_light', 0, 0, 256, 320], 1.96, 2.45, { figure: 1, order: 32 }); this.halo = glowCard(4.4, 5.2, '#ffd88a', 0, 31); this.ring = glowCard(1.7, 1.7, '#fff2c0', 0, 31); scene.add(this.c.m, this.halo, this.ring); this.foot = underfoot(1.5, 30.5); this.x = this.y = this.vx = this.vy = this.t = this.rad = this.run = 0; this.dir = 1; this.on = this.air = this.kneel = false; }
  draw(dt) { this.t += dt; const v = abs(this.vx), run = v > (this.own ? .25 : .6); this.fast = v > (this.fast ? 2.2 : 2.8); if (run && !this.air) this.run += dt*v/(this.own ? (this.fast ? 3.6 : 1.35) : 3.1); else if (!run) this.run = 0; const p = this.run%1;
    if (this.own) { const stop = this.fast && this.was-v > dt*20 && v < 6.5; if (this.air) { this.fell = this.vy; this.soft = 0; } else if (this.fell) { this.soft = this.fell < -6 ? .13 : 0; this.fell = 0; } this.soft = max(0, (this.soft || 0)-dt); this.was = v;
      this.c.frame(this.kneel ? 48 : this.reach ? 49 : this.air ? (this.vy > 3 ? 44 : this.vy > -3 ? 45 : 46) : stop ? 51 : run ? (this.fast ? 28 : 12)+(p*16|0) : this.soft ? 47 : this.t%4.3 < .13 ? 50 : (this.t*6|0)%12, this.dir < 0, [320, 400, 8]); } else this.c.frame(this.kneel ? 22 : this.reach ? 23 : this.air ? (this.vy > 0 ? 20 : 21) : run ? 8+(p*12|0) : (this.t*4|0)%8, this.dir < 0, [256, 320, 8]);
    const m = this.c.m; m.position.set(this.x, this.y-.09, .05); m.rotation.z = this.air && !this.own ? -this.dir*.05 : 0;
    m.visible = this.on; this.foot.under(this.x, this.y, .04, this.on); for (const g of [this.halo, this.ring]) g.visible = this.on && this.rad > .02; this.halo.position.set(this.x, this.y+1.1, 0); this.halo.setGlow(this.rad*(.62+.06*sin(this.t*2))); this.ring.position.set(this.x+this.dir*.06, this.y+(this.kneel ? 1.35 : 1.85), 0); this.ring.setGlow(this.rad*.5); this.c.u.rad.value = this.rad; }
}
// a soft shadow where feet meet the grass
let shadowTex; const underfoot = (w, order) => { shadowTex ||= dot(64, (g, n) => { const q = g.createRadialGradient(n/2, n/2, 0, n/2, n/2, n/2); q.addColorStop(0, 'rgba(6,26,20,.72)'); q.addColorStop(.55, 'rgba(6,26,20,.34)'); q.addColorStop(1, 'rgba(6,26,20,0)'); g.fillStyle = q; g.fillRect(0, 0, n, n); }); const s = mesh([-w/2,-.16,0, w/2,-.16,0, w/2,.16,0, -w/2,.16,0], [0,0,1,0,1,1,0,1], [0,1,0,1,0,1,0,1], [0,1,2,0,2,3], material(shadowTex), order); scene.add(s); s.under = (x, y, z, on) => { const g = G(x), up = clamp(1-(y-g)/2.6, 0, 1); s.visible = on && up > .02; s.position.set(x, g+.02, z); s.rotation.z = Math.atan(G(x+.5)-G(x-.5)); s.scale.setScalar(.6+.4*up); s.material.uniforms.tint.value.w = up; }; return s; };
let figs, me, mate = null, world, art, beasts = {}, serpent, fruit, gate, presence, lights = [], blooms = [], shade;
const P = { x: 18, y: 0, vx: 0, vy: 0, ground: false, jumps: 0, coyote: 0, drop: 0, lock: false, hurt: 0, wet: false };
let clock = 0, film = 0, focus = null, T = { fall: 0, dusk: 0, black: 1 }, rate = { fall: 1, dusk: 1, black: 9 }, waits = [], targets = [], goalText = '', act = null, busy = false, thornsOn = false, gateOn = 0, pres = 0, reach = 0, talking = 0, black = 1, chapter = 0, run = 0, making = false, cre = null;
const who = w => w === 'reader' ? save.hero : w;

// ---- input
const key = {}, input = { x: 0, y: 0, jump: 0 }; const typing = () => /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
addEventListener('keydown', e => { if (e.repeat || typing()) return; key[e.code] = 1; if (/Space|ArrowUp|KeyW/.test(e.code)) { if (!lineOpen()) input.jump = .13; e.preventDefault(); } if (/Enter|KeyE|Space/.test(e.code) && lineOpen() && document.activeElement?.tagName !== 'BUTTON') advance(); else if (making && /Enter|Space|KeyE/.test(e.code) && !lineOpen() && document.activeElement?.tagName !== 'BUTTON') { if ($('keys').firstChild) $('keys').firstChild.click(); else reachOut(); } else if (/KeyE|KeyJ/.test(e.code)) doAct(); });
addEventListener('keyup', e => { key[e.code] = 0; }); addEventListener('blur', () => { for (const k in key) key[k] = 0; });
{ const pad = $('pad'), ring = $('ring'), knob = $('knob'); let id = null, ox, oy; pad.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { pad.setPointerCapture(id); } catch {} ox = e.clientX; oy = e.clientY; ring.style.left = ox+'px'; ring.style.top = oy+'px'; ring.classList.add('on'); move(e); });
  const move = e => { if (e.pointerId !== id) return; let x = e.clientX-ox, y = e.clientY-oy; const d = Math.hypot(x, y), k = d > 44 ? 44/d : 1; knob.style.transform = `translate(${x*k}px,${y*k}px)`; input.x = abs(x) < 9 ? 0 : clamp(x/36, -1, 1); input.y = y > 34 && abs(y) > abs(x)*1.3 ? 1 : 0; }, up = e => { if (e.pointerId !== id) return; id = null; input.x = input.y = 0; knob.style.transform = ''; ring.classList.remove('on'); };
  pad.addEventListener('pointermove', move); pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); }
// in Genesis 1 the whole screen is touched, not a thumb pad
{ const pane = $('touch'); let id = null; const at = e => [e.clientX/innerWidth*2-1, 1-e.clientY/innerHeight*2], go = (t, e) => { if (!making) return; const p = at(e); if (t === 'down') ripple(e.clientX, e.clientY); cre.touch(t, ...p); };
  pane.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { pane.setPointerCapture(id); } catch {} go('down', e); }); pane.addEventListener('pointermove', e => { if (e.pointerId === id) go('move', e); }); for (const n of ['pointerup', 'pointercancel']) pane.addEventListener(n, e => { if (e.pointerId === id) { id = null; go('up', e); } }); }
function ripple(x, y) { const d = document.createElement('i'); d.className = 'ripple'; d.style.left = x+'px'; d.style.top = y+'px'; $('hud').append(d); setTimeout(() => d.remove(), 900); }
function reachOut() { const p = cre.spot(); if (!p) return; ripple((p[0]+1)/2*innerWidth, (1-p[1])/2*innerHeight); cre.touch('down', ...p); cre.touch('up'); } // the keyboard's way of touching
$('jump').addEventListener('pointerdown', e => { e.preventDefault(); input.jump = .13; }); $('act').addEventListener('pointerdown', e => { e.preventDefault(); doAct(); });
$('say').addEventListener('click', () => advance()); for (const e of ['contextmenu', 'gesturestart', 'dblclick']) document.addEventListener(e, v => v.preventDefault());
if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch'); addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true });

// ---- the narrator
let line = null, shown = 0, softT = 0, toastT = 0, cardT = 0; const lineOpen = () => !!line || !$('ask').hidden;
function put(text, ref, name) { $('text').className = ref ? 'verse' : ''; $('name').textContent = name || (ref ? '' : 'Narrator'); $('name').hidden = !$('name').textContent; $('text').textContent = text; $('ref').textContent = ref || ''; $('ref').hidden = !ref; }
function advance() { if (!line) return; if (clock-shown < .35) return; const l = line; line = null; $('say').hidden = true; snd.sfx('tap'); snd.hush(); l(); }
function tell(text, ref, name) { softT = toastT = 0; $('toast').classList.remove('on'); $('say').classList.remove('soft'); put(text, ref, name); $('say').hidden = false; $('next').hidden = false; shown = clock; snd.speak(text); P.lock = true; return new Promise(r => { line = r; }).then(() => { P.lock = false; }); }
function doAct() { if (!act || busy || lineOpen()) return; const t = act; t.done = true; busy = true; act = null; snd.sfx('chime'); spark(t.x, t.y+1); Promise.resolve(t.on?.(t)).then(() => { busy = false; t.end?.(); }); }
const sparks = []; function spark(x, y, col='#ffe6a0') { const g = glowCard(3, 3, col, 1, 45); g.position.set(x, y, .3); scene.add(g); sparks.push({ g, t: 0 }); }
function addTarget(t) { if (t.glow) { t.g = glowCard(2.2, 2.2, t.glow, .8, 33); t.g.position.set(t.x, t.y+.7, .1); t.ray = glowCard(.9, 9, t.glow, .35, 9); t.ray.position.set(t.x, t.y+4.4, 0); scene.add(t.g, t.ray); } targets.push(t); }
function clearTargets() { for (const t of targets) if (t.g) scene.remove(t.g, t.ray); targets = []; }

function stage(token) { // what a chapter can do; a chapter that has been left can no longer act
  const ok = () => { if (token !== run) return new Promise(() => {}); };
  const S = {
    // ---- Genesis 1
    world(k) { making = true; U.fall.value = U.dusk.value = T.fall = T.dusk = 0; clearTargets(); S.goal(''); $('keys').replaceChildren(); film = 0; pres = gateOn = 0; thornsOn = false; mate = null; for (const b of BEASTS) beasts[b.k].tag.hidden = true; $('hud').classList.add('making'); cre ||= buildCreation(art, world.turf, snd.sfx, lens.plain); cre.preset(k); snd.setMood(3); $('who').textContent = k === 'dust' ? 'Genesis 2' : 'Genesis 1'; if (k !== 'void' && k !== 'deep' && k !== 'dust') { T.black = 0; rate.black = .7; } },
    async touch(text, kind, need) { S.goal(text); const count = need > 1 && Number.isInteger(need) && !['spirit', 'dust'].includes(kind); const tell = (f, n) => { $('fill').style.transform = `scaleX(${f})`; if (count && n) $('goal').textContent = `${text}: ${n} of ${need}`; }; tell(0); $('meter').hidden = false; await new Promise(r => cre.ask(kind, need, r, tell, m => S.toast(m))); $('meter').hidden = true; S.goal(''); snd.sfx('chime'); await ok(); },
    async word(text) { await ok(); S.goal('Speak'); await new Promise(r => S.key(text, r, 'word')); $('keys').replaceChildren(); S.goal(''); snd.speak(text); await S.wait(1.9); },
    key(label, fn, cls = '') { const b = document.createElement('button'); b.textContent = label; b.className = cls; b.onclick = () => fn(); $('keys').append(b); return b; }, // a chapter's own buttons
    light() { cre.light(); }, dive() { cre.dive(); T.black = 1; rate.black = .32; }, night(x, s) { cre.night(x, s); }, evening() { cre.evening(); }, async morning() { await S.wait(1.2); cre.morning(); await S.wait(3.2); }, rise() { cre.rise(); },
    wait: async s => { await new Promise(r => waits.push({ t: clock+s, r, token })); await ok(); },
    n: async t => { await ok(); await tell(t); await ok(); }, v: async (t, r, name) => { await ok(); await tell(t, r, name); await ok(); },
    soft(t, r) { put(t, r); $('say').hidden = false; $('say').classList.add('soft'); $('next').hidden = true; softT = max(7, t.length*.085); snd.speak(t); },
    toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); toastT = 2.6; }, card(a, b) { $('cardA').textContent = a; $('cardB').textContent = b; $('card').classList.add('on'); cardT = 4.2; },
    help() { S.toast(document.body.classList.contains('touch') ? 'Slide your left thumb to walk. Tap Jump twice to go higher' : 'Arrow keys to walk, Space to jump (twice to go higher), E to act'); toastT = 7; },
    goal(t) { goalText = t; $('goal').textContent = t; $('goal').hidden = !t; },
    async each(text, list) { S.goal(text); await Promise.all(list.map(t => new Promise(r => addTarget({ ...t, end: r })))); clearTargets(); S.goal(''); await ok(); },
    async goto(text, x) { S.goal(text); await new Promise(r => addTarget({ x, y: G(x), glow: '#ffe09a', walk: true, end: r })); clearTargets(); S.goal(''); snd.sfx('chime'); await ok(); },
    ask: async (q, opts) => { await ok(); P.lock = true; $('q').textContent = q; const o = $('opts'); o.replaceChildren(); $('ask').hidden = false; snd.speak(q); const i = await new Promise(r => opts.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => r(i); o.append(b); })); $('ask').hidden = true; P.lock = false; snd.sfx('tap'); snd.hush(); await ok(); return i; },
    set(o) { making = false; cre?.stop(); $('meter').hidden = true; $('keys').replaceChildren(); $('hud').classList.remove('making'); U.sun.value.set(1, 1, 1); U.air.value.set(0, 0, 0, 0); clearTargets(); S.goal(''); for (const f of Object.values(figs)) { f.on = false; f.rad = 0; f.kneel = false; f.dim = 0; f.reach = false; if (!f.own) f.c.wear(art, f.who+'_'+(o.coat ? 'skin' : 'light')); } const f = figs[who(o.who)]; me = f; me.role = o.who; f.on = true; f.rad = o.who === 'reader' || o.fall > .5 ? 0 : 1; mate = null; talking = 0; if (!o.keepx || P.y < -9) { P.x = o.x; P.y = G(o.x); P.vx = P.vy = 0; }
      T.fall = o.fall || 0; T.dusk = o.dusk || 0; T.black = 0; U.fall.value = T.fall; U.dusk.value = T.dusk; for (const b of BEASTS) beasts[b.k].on = !!o.beasts; serpent.m.visible = !!o.serpent; serpent.gone = 0; serpent.alpha = o.serpent ? 1 : 0; thornsOn = false; gateOn = 0; gate.visible = false; pres = 0; reach = 0; fruit.visible = false; film = 0; snd.setMood(T.fall > .9 ? 2 : T.fall > .3 ? 1 : 0); $('who').textContent = { reader: 'The reader', adam: 'Adam', eve: 'The woman' }[o.who]; },
    black(v, s=0) { T.black = v; rate.black = s ? 1/s : 99; }, dusk(v, s) { T.dusk = v; rate.dusk = 1/s; }, film(v) { film = v; }, face(d) { me.dir = d; }, kneel(v) { me.kneel = !!v; if (mate) mate.kneel = !!v; }, reach(v) { reach = v; me.reach = !!v; }, speaks(v) { talking = v; }, outfit(k) { for (const w of ['adam', 'eve']) figs[w].c.wear(art, w+'_'+k); spark(P.x, P.y+1); }, tense(m) { snd.setMood(m); }, presence(v) { pres = v; },
    flash() { spark(P.x, P.y+1.2, '#fff2c0'); snd.sfx('chime'); black = max(black, .001); $('white').classList.remove('go'); void $('white').offsetWidth; $('white').classList.add('go'); },
    other(w, x, dark) { mate = figs[who(w)]; mate.on = true; mate.x = x; mate.y = G(x); mate.rad = dark ? 0 : 1; mate.dir = x > P.x ? -1 : 1; mate.kneel = false; },
    bloom(x) { for (let i = 0; i < 5; i++) { const s = .8+Math.random()*.6, c = new Card(art, ['f0','f1','f2','f3','rose'][i], i === 4 ? s*2.4 : s*1.2, s*1.1, { order: 29, sway: .04 }); c.m.position.set(x+(i-2)*.5, G(x+(i-2)*.5)-.08, -.15); c.m.scale.setScalar(.01); scene.add(c.m); blooms.push({ c, t: -i*.12 }); } },
    name(k, n) { save.names[k] = n; store(); beasts[k].tag.textContent = n; }, fallen() { me.reach = false; talking = 0; serpent.gone = 1; rate.fall = 1/6; T.fall = .8; snd.sfx('fall'); snd.setMood(1); reach = 0; fruit.visible = false; me.dim = 1; for (const b of BEASTS) beasts[b.k].flee = 1; },
    thorns() { thornsOn = true; for (const t of world.thorns) t.up = 0; }, gate() { gateOn = 1; gate.visible = true; snd.sfx('fall'); }, end() { save.done = true; store(); showEnd(); },
  }; return S;
}
async function play(i) { const token = ++run; chapter = i; save.ch = i; store(); waits = waits.filter(w => w.token === token); line = null; $('say').hidden = $('ask').hidden = true; $('end').hidden = true; P.lock = false; busy = false; act = null; for (const b of BEASTS) { beasts[b.k].flee = 0; beasts[b.k].x = b.x; } $('hud').hidden = false;
  for (; i < chapters.length; i++) { chapter = save.ch = i; store(); await chapters[i].run(stage(token)); if (token !== run || i === LAST) return; } }

// ---- each step of the world
function step(dt) {
  P.ox = P.x; P.oy = P.y; if (mate) { mate.ox = mate.x; mate.oy = mate.y; } clock += dt; for (const w of [...waits]) if (clock >= w.t) { waits.splice(waits.indexOf(w), 1); w.r(); }
  if (making) { cre.step(dt); return; }
  const L = P.lock || film && !targets.length, ix = L ? 0 : clamp(input.x+(key.ArrowRight || key.KeyD ? 1 : 0)-(key.ArrowLeft || key.KeyA ? 1 : 0), -1, 1), dn = !L && (input.y || key.ArrowDown || key.KeyS);
  P.wet = P.y < WATER-.25; const top = (P.wet ? 4.2 : 7.6), acc = P.ground ? 46 : 28; P.hurt = max(0, P.hurt-dt); if (P.hurt < .35) { const v = ix*top; P.vx += clamp(v-P.vx, -acc*dt, acc*dt); } if (ix && P.hurt <= .35) me.dir = Math.sign(ix);
  input.jump = max(0, input.jump-dt); P.coyote = P.ground ? .1 : max(0, P.coyote-dt); P.drop = max(0, P.drop-dt);
  if (input.jump && !L) { if (P.coyote > 0) { P.vy = 12.6; P.jumps = 1; P.coyote = 0; P.ground = false; input.jump = 0; snd.sfx('jump'); } else if (P.jumps < 2) { P.vy = 11.4; P.jumps = 2; input.jump = 0; snd.sfx('jump'); spark(P.x, P.y, '#ffe9b0'); } }
  if (L) input.jump = 0; if (dn && P.ground) P.drop = .22;
  const y0 = P.y; P.vy = max(-19, P.vy-32*dt); P.x = clamp(P.x+P.vx*dt, 3, W-3); P.y += P.vy*dt; const g = G(P.x), was = P.ground; P.ground = false;
  if (P.y <= g || was && P.vy <= 0 && P.y-g < .12) { P.y = g; P.ground = true; } else if (P.vy <= 0 && P.drop <= 0) for (const l of ledges) if (abs(P.x-l.x) < l.w/2+.12 && y0 >= l.y-.02 && P.y <= l.y) { P.y = l.y; P.ground = true; break; }
  if (P.ground) { P.vy = 0; P.jumps = 0; } else if (was && !P.jumps && P.coyote <= 0) P.jumps = 1;
  if (P.wet && !P.wasWet) { snd.sfx('splash'); spark(P.x, WATER, '#d0f6ff'); } P.wasWet = P.wet;
  // targets
  for (const q of targets) if (q.beast) q.x = beasts[q.beast].x;
  act = null; let best = 2.4; for (const t of targets) { if (t.done) continue; const d = abs(P.x-t.x); if (t.walk) { if (d < 1.3 && P.ground && abs(P.y-t.y) < 1.5) { t.done = true; t.end(); } } else if (!busy && !lineOpen() && d < best && abs(P.y-t.y) < 1.7) { best = d; act = t; } }
  for (const l of lights) if (!l.got && abs(P.x-l.x) < 1.1 && abs(P.y+1-l.y) < 1.6 && me.role === 'reader') { l.got = true; l.g.visible = false; spark(l.x, l.y, '#ffffff'); snd.sfx('chime'); save.lights.push(l.id); store(); const S = stage(run); if (!lineOpen()) S.soft(l.t, l.r); S.toast(`Light of creation: ${save.lights.length} of 7`); }
  if (thornsOn) for (const t of world.thorns) { if (t.x < P.x+9) t.up = min(1, t.up+dt*2.4); t.c.m.visible = t.up > 0; t.c.m.scale.set(1, max(.01, t.up), 1); if (t.up > .5 && P.hurt <= 0 && abs(P.x-t.x) < .75 && P.y < G(t.x)+t.s*.62) { P.hurt = .75; P.vx = P.x < t.x ? -6 : 6; P.vy = 6; P.ground = false; snd.sfx('thorn'); $('hurt').classList.remove('go'); void $('hurt').offsetWidth; $('hurt').classList.add('go'); } } else for (const t of world.thorns) t.c.m.visible = false;
  if (mate) { const want = P.x-me.dir*2.1, d = want-mate.x, v = (film && (U.fall.value < .3 || abs(mate.x-P.x) < 2.6)) || abs(d) < .5 ? 0 : clamp(d*2.6, -7.4, 7.4); mate.vx = v; mate.x += v*dt; const gap = mate.x-P.x; if (film && abs(gap) < 1.6) mate.x += (Math.sign(gap) || -me.dir)*min(3*dt, 1.6-abs(gap)); if (v) mate.dir = Math.sign(v); else if (!film) mate.dir = me.dir; let s = G(mate.x); if (thornsOn) for (const t of world.thorns) s = max(s, G(t.x)+2.1*(1-((mate.x-t.x)/2.1)**2)); mate.air = s > G(mate.x)+.15; mate.vy = 0; mate.y = max(s, G(mate.x)); }
}
function page(dt) { // the words over the picture
  $('film').className = film || lineOpen() && !softT ? 'on' : ''; $('ctl').hidden = lineOpen(); $('touch').hidden = $('keys').hidden = lineOpen(); if (softT > 0) { softT -= dt; if (softT <= 0 && !line) $('say').hidden = true; } if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); } if (cardT > 0) { cardT -= dt; if (cardT <= 0) $('card').classList.remove('on'); } }
function present(dt, t, mid = 1) {
  if (making) { black += clamp(T.black-black, -rate.black*dt, rate.black*dt); $('black').style.opacity = black; $('arrow').hidden = $('act').hidden = true; page(dt);
    const p = cre.task && !lineOpen() && cre.idle > 2.5 ? cre.spot() || [0, -.1] : null; $('hint').hidden = !p; if (p) { $('hint').style.left = (p[0]+1)*50+'%'; $('hint').style.top = (1-p[1])*50+'%'; const k = cre.task.kind; $('hint').className = k === 'lift' ? 'up' : k === 'breath' || k === 'swim' ? 'press' : ['spirit', 'divide', 'stars', 'dust'].includes(k) ? 'side' : ''; }
    const dx = (key.ArrowRight ? 1 : 0)-(key.ArrowLeft ? 1 : 0), dy = (key.ArrowUp ? 1 : 0)-(key.ArrowDown ? 1 : 0); if (!lineOpen() && cre.task) { if (dx || dy) cre.sail([dx*dt, dy*dt]); if (/breath|swim/.test(cre.task.kind) && (key.Space || key.Enter)) cre.hold(true); }
    snd.tick(cre.v.zoom || cre.v.form ? .03 : .3, false); cre.draw(lens, dt, t, innerWidth/innerHeight); return; }
  U.hero.value.set(P.x, P.y, me.on && P.y-G(P.x) < .3 ? 1 : 0);
  const X = P.x, Y = P.y, mx = mate?.x, my = mate?.y; if (abs(X-P.ox) < 1) { P.x = lerp(P.ox, X, mid); P.y = lerp(P.oy, Y, mid); if (mate && mate.ox !== undefined) { mate.x = lerp(mate.ox, mx, mid); mate.y = lerp(mate.oy, my, mid); } }
  U.time.value = t; for (const k of ['fall', 'dusk']) { const d = T[k]-U[k].value; U[k].value += clamp(d, -rate[k]*dt, rate[k]*dt); } black += clamp(T.black-black, -rate.black*dt, rate.black*dt); $('black').style.opacity = black;
  if (me.dim) { me.rad = max(0, me.rad-dt/3); if (!me.rad) me.dim = 0; }
  Object.assign(me, { x: P.x, y: P.y, vx: P.vx, vy: P.vy, air: !P.ground }); for (const f of Object.values(figs)) f.draw(dt);
  const land = innerWidth > innerHeight, cx = clamp(P.x+(film ? 0 : me.dir*1.6), 11, W-8), cy = P.y+(gateOn ? .9 : line ? (land ? .5 : 1.4) : land ? 2.1 : 2.8), z = camZ-(film ? 2.6 : 0)+(gateOn ? 5 : 0), k = 1-Math.exp(-dt*(film ? 1.6 : 3.2)); if (abs(cam.position.x-cx) > 30) cam.position.set(cx, cy+.8, z); cam.position.x += ((gateOn ? GATE+1 : cx)-cam.position.x)*k; cam.position.y += (cy+.8+(gateOn ? 1.6 : 0)-cam.position.y)*(1-Math.exp(-dt*4)); cam.position.z += (z-cam.position.z)*k; cam.rotation.x = -.055;
  world.update(t, cam);
  for (const b of BEASTS) { const o = beasts[b.k], m = o.c.m, near = abs(P.x-o.x) < 5; let v = 0; if (o.flee && U.fall.value > .2) { o.dir = o.x > P.x ? 1 : -1; v = 6.5; } else if (near) { o.dir = P.x > o.x ? 1 : -1; o.wait = 2; } else if ((o.wait -= dt) <= 0) { const d = o.to-o.x; if (abs(d) < .1) { o.wait = 2+Math.random()*4; o.to = b.x+(Math.random()-.5)*7; } else { o.dir = Math.sign(d); v = b.k === 'elephant' ? .9 : 1.2; } }
    o.x += o.dir*v*dt; o.run += v*dt/(b.s*.42); o.t += dt; m.visible = o.on && abs(o.x-b.x) < 45; o.foot.under(o.x, G(o.x)+(b.fly ? 1.4 : 0), -.41, m.visible); if (!m.visible) { o.tag.hidden = true; continue; } const y = G(o.x)+(b.fly ? b.fly+sin(t*1.3)*.3 : 0); o.c.frame(b.fly ? (o.t*13|0)%12 : v ? (o.run*8|0)%8 : 8+(o.t*2.2|0)%4, o.dir < 0, [384, 384, 4]); m.position.set(o.x, y-b.s*.031, -.4); m.rotation.z = b.fly ? 0 : clamp(Math.atan((G(o.x+1)-G(o.x-1))/2)*.6, -.2, .2);
    const show = save.names[b.k] && chapter >= GARDEN+2 && abs(o.x-cam.position.x) < 15 && !lineOpen(); o.tag.hidden = !show; if (show) { v3.set(o.x, y+b.h+.15, -.4).project(cam); o.tag.style.transform = `translate(-50%,-100%) translate(${(v3.x*.5+.5)*innerWidth}px,${(.5-v3.y*.5)*innerHeight}px)`; } }
  if (serpent.m.visible) { serpent.frame((talking ? 8 : 0)+(t*4|0)%8, P.x < serpent.m.position.x, [256, 320, 8]); if (serpent.gone) { serpent.gone += dt; serpent.alpha = max(0, 1.5-serpent.gone/2); } } if (reach) { fruit.visible = true; fruit.position.set(P.x+me.dir*.78, P.y+1.62, .2); fruit.setGlow(.8+.2*sin(t*5)); }
  for (const l of lights) if (!l.got) { l.g.visible = me.role === 'reader'; l.g.position.y = l.y+sin(t*1.5+l.id)*.15; l.g.setGlow(.85+.15*sin(t*3+l.id)); }
  for (const q of targets) if (q.g) { const o = q.done ? 0 : 1; q.g.setGlow(o*(.65+.2*sin(t*3))); q.ray.setGlow(o*(.3+.08*sin(t*2))); }
  for (const b of blooms) { b.t += dt; b.c.m.scale.setScalar(clamp(b.t*1.6, .01, 1)); } for (const s of [...sparks]) { s.t += dt*1.5; s.g.scale.setScalar(.3+s.t*1.5); s.g.setGlow(1-s.t); if (s.t >= 1) { scene.remove(s.g); s.g.geometry.dispose(); s.g.material.dispose(); sparks.splice(sparks.indexOf(s), 1); } }
  presence.visible = pres > 0; if (pres) { presence.userData.a = lerp(presence.userData.a || 0, pres > 1 ? .95 : .5, dt); presence.position.set(pres > 1 ? P.x+6 : KNOW+16+sin(t*.2)*8, G(P.x)+5, -2.5); presence.setGlow(presence.userData.a*(.9+.1*sin(t*1.4))); } else presence.userData.a = 0;
  if (gateOn) { gateOn = min(4, gateOn+dt); const a = min(1, (gateOn-1)/1.6); gate.children.forEach(c => { if (c.userData.wing) { c.scale.setScalar(.7+.3*a+sin(t*1.7+c.position.x)*.015); c.userData.u.tint.value.w = a; } else c.setGlow(a*c.userData.a); if (c.userData.sword) c.rotation.z = t*2.1; }); }
  // the page
  const near = targets.filter(q => !q.done).sort((a, b) => abs(a.x-P.x)-abs(b.x-P.x))[0], ar = $('arrow'); const far = near && !lineOpen() && !busy && abs(near.x-cam.position.x) > 5; ar.hidden = !far; if (far) { const r = near.x > P.x; ar.className = r ? 'r' : ''; $('dist').textContent = Math.round(abs(near.x-P.x))+' steps'; }
  $('act').hidden = !act; if (act) $('act').textContent = act.verb; page(dt);
  snd.tick(clamp(1-(abs(P.x-73)-9)/22, .04, 1), U.fall.value < .3); lens.render(scene, cam); P.x = X; P.y = Y; if (mate) { mate.x = mx; mate.y = my; }
}
const v3 = new THREE.Vector3(); let last = 0, slow = 0, even = 1/60, playing = false, acc = 0;
function frame(now) { requestAnimationFrame(frame); const dt = min(.05, (now-last)/1000 || .016); const raw = now-last; last = now; even += (clamp(raw/1000, .004, .05)-even)*.12; if (!playing || document.hidden || manual) return; acc += dt; while (acc >= 1/120) { step(1/120); acc -= 1/120; } present(abs(even-dt) < .006 ? even : dt, clock, acc*120);
  if (raw < 200) { slow = raw > 24 ? slow+1 : max(0, slow-.3); if (slow > 50 && res > LEAST) { res = max(LEAST, res*.88); slow = 0; size(); if (res <= LEAST) world.blades.geometry.instanceCount = 2600; } } }
let manual = false;

// ---- start, menu, ending
function showEnd() { $('endNames').textContent = BEASTS.map(b => save.names[b.k]).filter(Boolean).join(', ') || 'none yet'; $('endLights').textContent = `${save.lights.length} of 7`; $('end').hidden = false; $('hud').hidden = true; }
function begin(i) { snd.wake(); $('title').hidden = $('menu').hidden = true; playing = true; play(i); }
function heroPick(h) { save.hero = h; store(); for (const k of ['him', 'her']) $(k).setAttribute('aria-pressed', k === h); } $('him').onclick = () => heroPick('him'); $('her').onclick = () => heroPick('her');
const toggles = () => { for (const b of document.querySelectorAll('.voice')) b.textContent = 'Narrator voice: '+(snd.opt.voice ? 'on' : 'off'); for (const b of document.querySelectorAll('.sound')) b.textContent = 'Music: '+(snd.opt.sound ? 'on' : 'off'); };
document.querySelectorAll('.voice').forEach(b => b.onclick = () => { snd.opt.voice = !snd.opt.voice; if (!snd.opt.voice) snd.hush(); toggles(); }); document.querySelectorAll('.sound').forEach(b => b.onclick = () => { snd.setSound(!snd.opt.sound); toggles(); }); toggles();
$('open').onclick = () => { const m = $('menu'); m.hidden = false; playing = false; snd.hush(); $('chap').replaceChildren(...chapters.map((c, i) => { if (i > (save.top || 0) && !save.done) return null; const b = document.createElement('button'); b.textContent = c.title; b.onclick = () => begin(i); if (i === chapter) b.setAttribute('aria-current', 'true'); return b; }).filter(Boolean)); }; $('resume').onclick = () => { $('menu').hidden = true; playing = true; };
$('go').onclick = () => begin(save.ch < ROAM ? save.ch : 0); $('fresh').onclick = () => begin(0); $('again').onclick = () => { save.names = {}; begin(0); }; $('roam').onclick = () => begin(ROAM);
document.addEventListener('visibilitychange', () => { if (document.hidden) snd.hush(); });

loadArt(p => { $('bar').style.transform = `scaleX(${p})`; }).then(a => { art = a; world = buildGarden(scene, art); if (lens.plain) world.blades.geometry.instanceCount = 2600; figs = Object.fromEntries(['him', 'her', 'adam', 'eve'].map(k => [k, new Figure(art, k)])); me = figs[save.hero];
  for (const b of BEASTS) { const c = new Card(art, [b.k, 0, 0, 384, 384], b.s, b.s, { figure: 1, order: 28 }); scene.add(c.m); const tag = document.createElement('div'); tag.className = 'tag'; tag.hidden = true; tag.textContent = save.names[b.k] || ''; $('tags').append(tag); beasts[b.k] = { c, tag, foot: underfoot(b.s*.75, 27.5), on: false, x: b.x, to: b.x, dir: b.x > 180 ? -1 : 1, wait: 1+Math.random()*3, run: 0, t: Math.random()*9 }; }
  serpent = new Card(art, ['serpent', 0, 0, 256, 320], 2.12, 2.65, { figure: 1, order: 30 }); serpent.m.position.set(KNOW+2.7, G(KNOW+2.7)-.09, -.1); serpent.m.visible = false; scene.add(serpent.m);
  fruit = glowCard(.9, .9, '#ff5040', 1, 46); fruit.visible = false; scene.add(fruit); presence = glowCard(26, 26, '#fff0c8', 0, 27); scene.add(presence);
  gate = new THREE.Group(); const gy = G(GATE); for (const s of [-1, 1]) { const c = new Card(art, 'cherub', 8.5, 8.5, { order: 26, figure: 1 }); c.u.coat.value = 1; c.m.position.set(GATE-3+s*5, gy+.2, -2); c.m.userData = { wing: 1, u: c.u }; gate.add(c.m); }
  const add = (w, h, col, a, y, tex, o={}) => { const c = glowCard(w, h, col, 0, 38, tex); c.position.set(GATE-3, gy+y, -1); c.userData = { a, ...o }; gate.add(c); }; add(15, 15, '#ff8a30', .7, 4); add(6.6, 6.6, '#ffb040', 1.2, 4, dot(128, (g, n) => { g.translate(n/2, n/2); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const a = i/90*Math.PI*1.5, w = (1-i/90)**2; g.strokeStyle = `rgba(255,${120+100*w|0},${40+80*w|0},${.03+.09*w})`; g.lineWidth = 10; g.beginPath(); g.moveTo(-Math.cos(a)*n*.1, Math.sin(a)*n*.1); g.lineTo(Math.cos(a)*n*.46, -Math.sin(a)*n*.46); g.stroke(); } g.shadowColor = '#ff8020'; g.shadowBlur = 26; g.fillStyle = '#fffbe0'; g.beginPath(); g.moveTo(-n*.1, -5); g.lineTo(n*.4, -5); g.lineTo(n*.47, 0); g.lineTo(n*.4, 5); g.lineTo(-n*.1, 5); g.fill(); g.fillRect(-n*.02, -20, 9, 40); g.fillRect(-n*.12, -3, n*.1, 6); }), { sword: 1 }); gate.visible = false; scene.add(gate);
  lights = LIGHTS.map(l => { const g = glowCard(1.5, 1.5, '#ffffff', 1, 44); g.position.set(l.x, l.y, .2); scene.add(g); const got = save.lights.includes(l.id); g.visible = !got; return { ...l, g, got }; });
  cam.position.set(30, 5, 15); heroPick(save.hero); $('load').hidden = true; $('start').hidden = false; $('fresh').hidden = !save.ch; $('go').textContent = save.ch ? 'Continue' : 'Open the book'; stage(0).set({ who: 'reader', x: 28 }); T.black = 0; black = 0; step(.01); present(.016, 0); requestAnimationFrame(frame);
}).catch(e => { $('load').hidden = false; $('loadmsg').textContent = 'The garden could not load. Check your connection and reload the page.'; console.error(e); });
const play0 = play; setInterval(() => { if (save.ch > (save.top || 0) && save.ch < ROAM) { save.top = save.ch; store(); } }, 1500);

// ---- for tests: plays the story by itself, faster than real time
window.EDEN = { P, save, get s() { return { chapter, goal: goalText, x: +P.x.toFixed(1), y: +P.y.toFixed(1), line: line ? $('text').textContent : '', ask: !$('ask').hidden, left: targets.filter(t => !t.done).length, clock: +clock.toFixed(1), res }; }, begin, input, key, U, ROAM, LAST, get cre() { return cre; }, get making() { return making; }, reachOut, step, present, hold(v) { manual = v; }, get targets() { return targets; }, get lights() { return lights; }, climbs, info: ren.info };
