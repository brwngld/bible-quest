// Genesis 6 to 9: a man who walked with God, a ship on dry land, the flood, the dove, and the bow in the cloud.
// `S.v` lines are scripture (King James Version, word for word); `S.n` lines are the narrator's own words. After a change, record the voice again.
import { SITE, REST, OPEN } from './ark.js';
const OUT = { out: 1, coat: 'skin', who: 'noah' }, HERE = [SITE.x, SITE.z], SONS = ['shem', 'ham', 'japheth'], WIVES = ['w1', 'w2', 'w3'], GOD = 'The LORD God';
const spot = (p, u, w) => [p.x+u*Math.cos(p.a)-w*Math.sin(p.a), p.z+u*Math.sin(p.a)+w*Math.cos(p.a)], on = (u, w) => spot(SITE, u, w), rest = (u, w) => spot(REST, u, w);
const helpers = (S, at, act = 'tend') => SONS.forEach((k, i) => { const [x, z] = on(...at[i][0]); S.stand(k, x, z, on(...at[i][1])); if (act) S.busy(k, act); });
const PAIRS = [['lamb', -9, 21, 1], ['ox', 8, 22, .95], ['hart', -15, 17, 1], ['camel', 15, 18, .95], ['lion', -4, 28, 1], ['elephant', 5, 30, .8], ['giraffe', -13, 27, .85]];

export const noah = [
  { title: 'Noah', quest: 'Listen, and measure out the ark', ref: 'Genesis 5:29 to 6:18', async run(S) {
    const A = S.ark; S.set({ ...OUT, at: on(-14, 34), to: on(-6, 20), fall: .3, dusk: .55 }); A.open(SITE, 0); S.black(1); await S.wait(.3);
    await S.n('Nine generations went by after Adam. The earth filled with people, and most of them forgot who had made them.');
    await S.v('And GOD saw that the wickedness of man was great in the earth, and that every imagination of the thoughts of his heart was only evil continually.', 'Genesis 6:5');
    await S.v('And it repented the LORD that he had made man on the earth, and it grieved him at his heart.', 'Genesis 6:6'); S.black(0, 2); S.card('Noah', 'Genesis 6:8-18'); await S.wait(1.6);
    await S.v('But Noah found grace in the eyes of the LORD.', 'Genesis 6:8');
    await S.n('When you were born, your father looked at the hard ground that Cain had left behind him, and he gave you a name that means rest.');
    await S.v('And he called his name Noah, saying, This same shall comfort us concerning our work and toil of our hands, because of the ground which the LORD hath cursed.', 'Genesis 5:29');
    S.presence(2); await S.goto('Walk with God', on(-4, 22), 2.2); await S.v('Noah was a just man and perfect in his generations, and Noah walked with God.', 'Genesis 6:9'); await S.goto('Walk with God', on(4, 9), 2.2);
    S.film(1); S.kneel(1); await S.wait(1.4); await S.v('The end of all flesh is come before me; for the earth is filled with violence through them; and, behold, I will destroy them with the earth.', 'Genesis 6:13', GOD);
    await S.v('Make thee an ark of gopher wood; rooms shalt thou make in the ark, and shalt pitch it within and without with pitch.', 'Genesis 6:14', GOD);
    await S.v('The length of the ark shall be three hundred cubits, the breadth of it fifty cubits, and the height of it thirty cubits.', 'Genesis 6:15', GOD); S.kneel(0); S.film(0); S.presence(0);
    await S.n('An ark is a great chest that floats. There is no sea here, and no river deep enough to carry it. You go and find some stakes.'); let c = 0;
    await S.each('Mark the four corners of the ark', [0, 1, 2, 3].map(i => ({ at: A.corner(i), glow: '#ffd060', verb: 'Mark', async on() { await S.work('tend', 1.1); A.stake(i); S.toast(`${++c} of 4 corners`); } })));
    SONS.forEach((k, i) => S.stand(k, ...on(21+i*1.5, i*2.2-1), on(0, 3))); const [vx, vz] = on(-40, 20), [mx, mz] = on(0, 0); A.view([vx, 13, vz], [mx, 1, mz], [.35, .1, 0]); await S.wait(2.4);
    await S.n('That is how long it will be. Your sons stand at the far end, and you have to shout for them to hear you.');
    await S.v('But with thee will I establish my covenant; and thou shalt come into the ark, thou, and thy sons, and thy wife, and thy sons’ wives with thee.', 'Genesis 6:18', GOD); S.black(1, 1.4); await S.wait(1.6); A.view(null);
  } },
  { title: 'The ark', quest: 'Build what God told you to build', ref: 'Genesis 6:14-22', async run(S) {
    const A = S.ark; S.set({ ...OUT, at: on(0, 11), to: on(9, 16), fall: .2, dusk: .2 }); A.open(SITE, 0); A.keel(); const wood = A.timber(); helpers(S, [[[-12, 7], [-12, 0]], [[3, -6.5], [3, 0]], [[13, 7], [13, 0]]]); S.black(1); await S.wait(.2); S.black(0, 1.4); S.card('The ark', 'Genesis 6:14-22'); let c = 0;
    await S.n('You have three sons, Shem, Ham and Japheth. They pick up their tools and follow you.');
    await S.each('Cut down the gopher trees', wood.map((t, i) => ({ at: [t.x, t.z], glow: '#c8f09a', verb: 'Cut', async on() { await S.work('tend', 1.8); A.fell(i); await S.wait(1.4); S.toast(`${++c} of 4 trees`); } }))); c = 0;
    await S.each('Raise the ribs of the ark', [0, 1, 2, 3].map(i => ({ at: on(-16.5+i*12+(i > 1 ? -3 : 0), i%2 ? -6.4 : 6.4), glow: '#ffd060', verb: 'Raise', async on() { await S.work('tend', 1.6); A.ribs(i); S.toast(`${++c} of 4 raised`); } })));
    await S.n('The neighbours come out to look. A ship, on dry land, under a clear sky. You tell them why, and they go home again.');
    await S.v('By faith Noah, being warned of God of things not seen as yet, moved with fear, prepared an ark to the saving of his house;', 'Hebrews 11:7'); S.black(1, 1.3); await S.wait(1.5);
    S.set({ ...OUT, at: on(-20, 11), to: on(-13, 5), fall: .15, dusk: .5 }); A.open(SITE, 2); helpers(S, [[[-4, 6.6], [-4, 0]], [[8, -6.8], [8, 0]], [[20, 6.8], [20, 0]]]); S.black(1); await S.wait(.2); S.black(0, 1.6); c = 0;
    await S.n('Year after year the planks go up. Your sons are married now, and their wives carry the pitch.');
    await S.each('Cover the ark with pitch', [0, 1, 2, 3].map(q => ({ at: A.by(q), glow: '#ffb050', verb: 'Pitch', async on() { await S.work('tend', 1.8); A.pitch(q); S.toast(`${++c} of 4 sides`); } }))); S.black(1, 1.2); await S.wait(1.4);
    S.set({ ...OUT, at: on(-6, 19), to: on(0, 9), fall: .1, dusk: .15 }); A.open(SITE, 4); const food = A.baskets(); S.stand('wife', ...on(5, 15), on(0, 12)); S.stand('w1', ...on(-4.5, 13.4), on(0, 12)); S.black(1); await S.wait(.2); S.black(0, 1.4);
    await S.v('And take thou unto thee of all food that is eaten, and thou shalt gather it to thee; and it shall be for food for thee, and for them.', 'Genesis 6:21', GOD); c = 0;
    await S.each('Gather food for the journey', food.map(f => ({ at: f.at, glow: '#ffd060', verb: 'Gather', async on() { await S.work('pick', 1); f.m.visible = false; S.toast(`${++c} of 3 baskets`); } })));
    const [vx, vz] = on(-40, 30), [mx, mz] = on(0, 0); A.view([vx, 8, vz], [mx, 5, mz], [.5, .12, .1]); await S.wait(1.6); await S.v('Thus did Noah; according to all that God commanded him, so did he.', 'Genesis 6:22'); S.black(1, 1.4); await S.wait(1.6); A.view(null);
  } },
  { title: 'Two and two', quest: 'Bring them all into the ark', ref: 'Genesis 7:1-16', async run(S) {
    const A = S.ark; S.set({ ...OUT, at: on(-3, 15), to: on(-6, 24), fall: .1, dusk: .1 }); A.open(SITE, 4); const pairs = A.pairs(PAIRS); SONS.forEach((k, i) => S.stand(k, ...on(3.4+i*1.5, 8.6+i*.7), on(0, 20))); S.stand('wife', ...on(-3.4, 8.4), on(0, 20)); WIVES.forEach((k, i) => S.stand(k, ...on(-4.8-i*1.4, 9+i*.6), on(0, 20))); S.black(1); await S.wait(.2); S.black(0, 1.4); S.card('Two and two', 'Genesis 7:1-16');
    await S.v('Come thou and all thy house into the ark; for thee have I seen righteous before me in this generation.', 'Genesis 7:1', GOD);
    await S.n('You did not have to go and look for them. You came out in the morning, and they were already here, waiting two by two.'); let c = 0;
    await S.each('Call the animals into the ark', pairs.map(p => ({ at: p.at, o: p.two[0], verb: 'Call', async on() { A.board(p.two); S.toast(`${S.called(p.k)}: two of them. ${++c} of ${pairs.length}`); await S.wait(.4); } }))); S.storm(.55, 9); S.goal('Wait until the last of them is inside');
    await S.v('There went in two and two unto Noah into the ark, the male and the female, as God had commanded Noah.', 'Genesis 7:9'); for (let i = 0; i < 70 && !A.aboard; i++) await S.wait(.4); S.goal('');
    await S.n('Long ago a man sat under a tree, and gave them all their names. Now every one of them goes past you, up into the dark.');
    [...WIVES, 'wife', ...SONS].forEach((k, i) => S.wait(i*.9).then(() => { S.send(k, ...on(0, 13)); return S.wait(3.6); }).then(() => S.send(k, ...on(0, 3)))); await S.wait(9);
    await S.goto('Go to the foot of the ramp', on(0, 14), 1.8); await S.goto('Go up into the ark', on(0, 3.8), 1.3); S.black(1, .8); await S.wait(1); for (const k of ['noah', 'wife', ...SONS, ...WIVES]) S.hide(k); A.shut(); const [vx, vz] = on(-9, 27), [mx, mz] = on(0, 3); A.view([vx, 5, vz], [mx, 5, mz], [0, .05, 0]); S.black(0, 1); await S.wait(3);
    await S.v('and the LORD shut him in.', 'Genesis 7:16'); await S.n('It was not you who closed the door. You heard it close.'); S.storm(.9, 4); A.rain(.25); await S.wait(2.4); S.black(1, 1.6); await S.wait(1.8); A.view(null);
  } },
  { title: 'The flood', quest: 'Keep them all alive', ref: 'Genesis 7:11 to 8:4', async run(S) {
    const A = S.ark; S.set({ ...OUT, at: on(0, 30), to: HERE, fall: .3, dusk: .5, gale: 1 }); A.open(SITE, 4); A.shut(); A.sail(); A.rain(1); A.water(-1.5); S.hide('noah'); const [ax, az] = on(-34, 34), [mx, mz] = on(0, 0); A.view([ax, 7, az], () => A.middle, [.22, .1, 0]); S.black(1); S.tense(2); await S.wait(.4); S.black(0, 2); S.card('The flood', 'Genesis 7:11-24'); await S.wait(2);
    await S.v('the same day were all the fountains of the great deep broken up, and the windows of heaven were opened.', 'Genesis 7:11'); A.water(-1, 13, 26);
    await S.v('And the rain was upon the earth forty days and forty nights.', 'Genesis 7:12'); for (let i = 0; i < 40 && A.level < 7; i++) await S.wait(.4);
    await S.v('and the waters increased, and bare up the ark, and it was lift up above the earth.', 'Genesis 7:17'); await S.wait(1.5); S.black(1, 1.2); await S.wait(1.4);
    S.set({ ...OUT, at: [OPEN.x, OPEN.z-20], to: [OPEN.x, OPEN.z], fall: .35, dusk: .7, gale: 1 }); A.open(OPEN, 4); A.rain(1); S.hide('noah'); A.view([-26, 6, 156], () => A.middle, [.5, .1, -.2]); S.black(1); S.tense(2); await S.wait(.3); S.black(0, 1.6); await S.wait(1.6);
    await S.v('And the waters prevailed exceedingly upon the earth; and all the high hills, that were under the whole heaven, were covered.', 'Genesis 7:19');
    await S.v('and Noah only remained alive, and they that were with him in the ark.', 'Genesis 7:23'); S.black(1, 1.4); await S.wait(1.6);
    S.set({ ...OUT, at: [0, 190], to: [8, 190], fall: .15, gale: .5 }); A.hold(); S.tense(1); S.stand('wife', -9.6, 191.2, [-11, 193]); S.stand('shem', 7.4, 188.8, [7, 186]); S.stand('w1', 9.3, 191.3, [10, 193]); S.busy('shem', 'tend'); S.black(1); await S.wait(.3); S.black(0, 1.6); S.card('Inside', 'Forty days'); let c = 0;
    await S.n('It is dark, and it smells of straw and pitch. The floor will not keep still. Somewhere below you the whole world is under the water.');
    await S.each('Feed the animals', [[-10.5, -1], [-2.1, 1], [6.3, -1], [10.5, 1], [-6.3, 1]].map(([x, d]) => ({ at: A.stall(x, d), glow: '#ffd060', verb: 'Feed', async on() { await S.work('pick', 1.3); S.toast(`${++c} of 5 stalls`); } })));
    await S.n('The lion lies down across from the lamb. Eight people, and all of these, in one wooden box, on a sea with no shore.');
    await S.ask('The rain is loud on the roof. What do you do?', ['Pray', 'Sit with them in the dark']); { const [x, z] = S.at; A.view([x+(x > 0 ? -3.6 : 3.6), 2.7, z > 190 ? 189.2 : 190.8], [x, 2, z]); } S.film(1); S.kneel(1); await S.wait(1.2);
    await S.v('Surely in the floods of great waters they shall not come nigh unto him.', 'Psalm 32:6'); A.rain(0); A.calm(); S.storm(0, 6); await S.wait(3.4); S.kneel(0);
    await S.n('Then one night you wake up, and you do not know what woke you. It is the quiet.');
    await S.v('And God remembered Noah, and every living thing, and all the cattle that was with him in the ark: and God made a wind to pass over the earth, and the waters asswaged;', 'Genesis 8:1'); S.tense(0); A.view(null); S.film(0); await S.wait(.6); S.flash(); S.toast('The floor shakes, and is still');
    await S.v('And the ark rested in the seventh month, on the seventeenth day of the month, upon the mountains of Ararat.', 'Genesis 8:4'); S.black(1, 1.4); await S.wait(1.6);
  } },
  { title: 'The dove', quest: 'Find out if the waters have gone', ref: 'Genesis 8:5-13', async run(S) {
    const A = S.ark, deck = (fresh, from, to, dusk) => { S.set({ ...OUT, at: rest(-18.6, 0), to: rest(-30, -3), fall: .05, dusk }); A.open(REST, 4); A.shut(); A.aloft(); A.water(from, to, 9); S.black(1); };
    deck(1, 17.2, 17.2, .35); const [mx, mz] = rest(0, 0); A.view([mx+36, 24, mz-40], [mx+6, 19, mz], [-.5, .05, 0]); await S.wait(.3); S.black(0, 2); S.card('The dove', 'Genesis 8:5-13'); await S.wait(2);
    await S.v('And the waters decreased continually until the tenth month: in the tenth month, on the first day of the month, were the tops of the mountains seen.', 'Genesis 8:5'); S.black(1, .8); await S.wait(1); A.view(null); S.black(0, 1);
    await S.each('Open the window', [{ at: A.window, glow: '#ffe09a', verb: 'Open', async on() { await S.work('pick', 1); A.raven(); } }]); await S.v('And he sent forth a raven, which went forth to and fro, until the waters were dried up from off the earth.', 'Genesis 8:7');
    A.dove(); S.toast('Hold out your arm'); for (let i = 0; i < 20 && !A.held; i++) await S.wait(.4); await S.v('Also he sent forth a dove from him, to see if the waters were abated from off the face of the ground;', 'Genesis 8:8');
    const send = () => S.each('Let the dove go', [{ at: A.porch, glow: '#ffffff', verb: 'Let go', async on() { A.free(); await S.wait(1.6); } }]);
    await send(); await S.wait(4); await S.v('But the dove found no rest for the sole of her foot, and she returned unto him into the ark,', 'Genesis 8:9'); A.gone(); A.dove(1); for (let i = 0; i < 20 && !A.held; i++) await S.wait(.4); await S.n('She is tired, and her feathers are wet. You take her in, and you wait seven more days.'); S.black(1, 1.2); await S.wait(1.4);
    deck(0, 17, 11, .6); await S.wait(.3); A.dove(); S.black(0, 1.4); for (let i = 0; i < 20 && !A.held; i++) await S.wait(.4); await send(); await S.wait(3); S.black(1, 1); await S.wait(1.2); A.gone(); S.dusk(1.05, .1); S.black(0, 1.4); A.dove(1); A.olive(); for (let i = 0; i < 20 && !A.held; i++) await S.wait(.4); S.film(1); await S.wait(1);
    await S.v('And the dove came in to him in the evening; and, lo, in her mouth was an olive leaf pluckt off: so Noah knew that the waters were abated from off the earth.', 'Genesis 8:11'); await S.n('One green leaf. You have not seen anything green for most of a year. You call your wife, and nobody says a word.'); S.film(0); S.black(1, 1.2); await S.wait(1.4);
    deck(0, 9, -3, .1); await S.wait(.3); A.dove(); S.black(0, 1.4); for (let i = 0; i < 20 && !A.held; i++) await S.wait(.4); await send(); await S.wait(3);
    await S.v('And he stayed yet other seven days; and sent forth the dove; which returned not again unto him any more.', 'Genesis 8:12'); await S.n('You stand and look for her until it is dark. She is not coming back. She has found somewhere to live.');
    await S.v('and Noah removed the covering of the ark, and looked, and, behold, the face of the ground was dry.', 'Genesis 8:13'); S.black(1, 1.4); await S.wait(1.6);
  } },
  { title: 'The rainbow', quest: 'Come out, and give thanks', ref: 'Genesis 8:15 to 9:17', async run(S) {
    const A = S.ark, F = S.field, ALTAR = rest(29, 3); S.set({ ...OUT, at: rest(5, 17), to: rest(0, 10), fall: 0, dusk: .1 }); A.open(REST, 4); S.black(1); S.stand('wife', ...rest(6.6, 17.6), rest(0, 14)); SONS.forEach((k, i) => S.stand(k, ...rest(8+i*1.5, 19+i*.4), rest(0, 14))); WIVES.forEach((k, i) => S.stand(k, ...rest(8.6+i*1.5, 20.6+i*.3), rest(0, 14))); await S.wait(.3); S.black(0, 1.8); S.card('The rainbow', 'Genesis 8:15 to 9:17');
    await S.v('Go forth of the ark, thou, and thy wife, and thy sons, and thy sons’ wives with thee.', 'Genesis 8:16', GOD);
    ['lamb', 'lamb', 'ox', 'hart', 'hart', 'elephant', 'lion', 'horse', 'goat', 'goat'].forEach((k, i) => A.land(k, i, i*1.7)); const [gx, gz] = rest(-9, 24), [dx, dz] = rest(0, 8); A.view([gx, 14, gz], [dx, 13.6, dz], [-.05, 0, .05]); await S.wait(3);
    await S.v('that they may breed abundantly in the earth, and be fruitful, and multiply upon the earth.', 'Genesis 8:17', GOD); await S.n('They stand at the bottom of the ramp and smell the wind. Then they remember what legs are for.'); await S.wait(2.5); A.view(null); ['wife', ...SONS, ...WIVES].forEach((k, i) => S.send(k, ...rest(24+i*1.5, 9.4-Math.abs(i-3)*.9+i%2*.8))); let c = 0;
    await S.each('Gather stones for an altar', [[20, 10], [26, 15], [36, 8], [34, 0]].map(([u, w]) => ({ at: rest(u, w), glow: '#d8c8a8', verb: 'Lift', async on() { await S.work('pick', 1.1); S.toast(`${++c} of 4 stones`); } })));
    F.altar(ALTAR); S.flash(); await S.v('And Noah builded an altar unto the LORD;', 'Genesis 8:20'); await S.each('Light the fire', [{ at: ALTAR, glow: '#ffb050', verb: 'Light', async on() { F.burn(ALTAR); await S.wait(1.6); } }]); S.focus(ALTAR, 1); S.kneel(1); for (const k of ['wife', ...SONS, ...WIVES]) S.bow(k, 1); await S.wait(1.6);
    await S.v('While the earth remaineth, seedtime and harvest, and cold and heat, and summer and winter, and day and night shall not cease.', 'Genesis 8:22', GOD); S.storm(.3, 5); A.rain(.12);
    await S.v('And I will establish my covenant with you; neither shall all flesh be cut off any more by the waters of a flood; neither shall there any more be a flood to destroy the earth.', 'Genesis 9:11', GOD);
    const [bx, bz] = rest(20, 16); S.black(1, .8); await S.wait(1); S.focus(null); A.rain(0); A.view([bx, 17, bz], [bx+4, 21, bz-70], [.12, .03, 0]); S.storm(.62, 1); A.rainbow(); S.black(0, 1.4); await S.wait(4);
    await S.v('I do set my bow in the cloud, and it shall be for a token of a covenant between me and the earth.', 'Genesis 9:13', GOD);
    await S.v('And the bow shall be in the cloud; and I will look upon it, that I may remember the everlasting covenant between God and every living creature of all flesh that is upon the earth.', 'Genesis 9:16', GOD);
    await S.n('A bow is a weapon. He has hung it up in the sky, and it is not pointing at you.'); await S.wait(1.5); S.kneel(0); S.black(1, 3); await S.wait(3.2); A.view(null);
    await S.n('You lift your hand from the page. You are the reader again, and your face is wet.'); await S.v('Blessed are they that do his commandments, that they may have right to the tree of life, and may enter in through the gates into the city.', 'Revelation 22:14');
    await S.n('That is the last page of the book. Between here and there is everything.'); S.end();
  } },
];
