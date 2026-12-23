// Genesis 2:8 to 3:24, told by a narrator; Genesis 1:1 to 2:7 comes first, from genesis1.js. `v` lines are scripture (King James Version, word for word);
// `n` lines are the narrator's own words. Each chapter is saved when it begins.
import { G, LIFE, KNOW, GATE, topOf } from './garden.js';
import { creation } from './genesis1.js';

export const LIGHTS = [
  { x: 8, y: G(8)+1.2, t: 'And God said, Let there be light: and there was light.', r: 'Genesis 1:3' },
  { x: 73, y: G(62)+6.2, climb: 'gihon', step: 1, t: 'And God called the firmament Heaven.', r: 'Genesis 1:8' },
  { ...topOf('hill'), t: 'Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind.', r: 'Genesis 1:11' },
  { ...topOf('oak'), t: 'He made the stars also.', r: 'Genesis 1:16' },
  { x: 73, y: -.2, t: 'Let the waters bring forth abundantly the moving creature that hath life.', r: 'Genesis 1:20' },
  { ...topOf('east'), t: 'So God created man in his own image, in the image of God created he him; male and female created he them.', r: 'Genesis 1:27' },
  { x: 257, y: G(236)+12, climb: 'euphrates', step: 3, t: 'And on the seventh day God ended his work which he had made.', r: 'Genesis 2:2' },
].map((l, i) => ({ ...l, id: i, y: l.r && l.climb && l.step === undefined ? l.y+1.2 : l.y }));

export const BEASTS = [
  { k: 'hart', x: 112, s: 3.3, h: 3.2, names: ['Hart', 'Swiftfoot', 'Branch-crown'] }, { k: 'lamb', x: 176, s: 2.4, h: 1.4, names: ['Lamb', 'Cloudling', 'Softwool'] }, { k: 'lion', x: 189, s: 3.7, h: 2.6, names: ['Lion', 'Goldmane', 'Thunder-voice'] },
  { k: 'elephant', x: 217, s: 6, h: 4.8, names: ['Elephant', 'Longnose', 'Walking-hill'] }, { k: 'horse', x: 231, s: 3.7, h: 3.2, names: ['Horse', 'Windrunner', 'Drumhoof'] }, { k: 'eagle', x: 264, s: 3.4, h: 2.8, fly: 1.7, names: ['Eagle', 'Skywatcher', 'Broadwing'] },
];
const RIVERS = [
  { k: 'pison', n: 'Pison', t: 'The name of the first is Pison: that is it which compasseth the whole land of Havilah, where there is gold;', r: 'Genesis 2:11' },
  { k: 'gihon', n: 'Gihon', t: 'And the name of the second river is Gihon: the same is it that compasseth the whole land of Ethiopia.', r: 'Genesis 2:13' },
  { k: 'hiddekel', n: 'Hiddekel', t: 'And the name of the third river is Hiddekel: that is it which goeth toward the east of Assyria.', r: 'Genesis 2:14' },
  { k: 'euphrates', n: 'Euphrates', t: 'And the fourth river is Euphrates.', r: 'Genesis 2:14' },
];

const garden = [
  { title: 'A garden eastward in Eden', async run(S) {
    S.set({ who: 'reader', x: 18, fall: 0 }); S.black(1); await S.wait(.4);
    await S.v('And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.', 'Genesis 2:8');
    S.black(0, 3); await S.n('The page opens like a gate, and you step through. There is grass under your feet.');
    await S.n('You are the reader. Walk where you like. Nothing here will hurt you, and nothing here is afraid.');
    S.card('A garden eastward in Eden', 'Genesis 2'); await S.wait(4.6);
    await S.v('And a river went out of Eden to water the garden; and from thence it was parted, and became into four heads.', 'Genesis 2:10'); S.help();
    let c = 0; await S.each('Climb up and find the four rivers', RIVERS.map(r => ({ ...topOf(r.k), glow: '#8ff0ff', verb: 'Look', async on() { c++; await S.v(r.t, r.r); S.toast(`${r.n}: ${c} of 4 rivers`); } })));
    await S.v('And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.', 'Genesis 2:9');
    await S.goto('Go to the middle of the garden', LIFE-6);
    await S.n('A man is standing under the tree of life, looking up. The breath in him is new.');
    await S.n('Some stories you will only watch. This one asks more of you. Put your hand on the page.');
  } },
  { title: 'To dress it and to keep it', async run(S) {
    S.set({ who: 'adam', x: LIFE-5, fall: 0 }); S.flash(); S.card('You are Adam', 'Genesis 2:15');
    await S.v('And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.', 'Genesis 2:15');
    await S.n('So your first work was not a punishment. It was a gift. Go and tend what is growing.');
    let c = 0; await S.each('Tend the young plants', [104, 116, 136, 163, 172].map(x => ({ x, y: G(x), glow: '#b8ff9a', verb: 'Tend', async on(t) { S.bloom(t.x); S.toast(`${++c} of 5 tended`); await S.wait(.5); } })));
    await S.goto('Stand before the tree of knowledge', KNOW-5);
    S.film(1); await S.n('The garden goes quiet, the way a room does when someone you love comes in.');
    await S.v('And the LORD God commanded the man, saying, Of every tree of the garden thou mayest freely eat:', 'Genesis 2:16');
    await S.v('But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.', 'Genesis 2:17');
    await S.n('Every tree but one. Remember these words. You will be asked about them.'); S.film(0);
  } },
  { title: 'Every living creature', async run(S) {
    S.set({ who: 'adam', x: KNOW-5, fall: 0, beasts: 1 }); S.card('Every living creature', 'Genesis 2:19');
    await S.v('And out of the ground the LORD God formed every beast of the field, and every fowl of the air; and brought them unto Adam to see what he would call them:', 'Genesis 2:19');
    await S.n('Go and meet them. There is no wrong answer. Whatever you say, that is what they will be.');
    let c = 0; await S.each('Give the animals their names', BEASTS.map(b => ({ x: b.x, y: G(b.x), beast: b.k, verb: 'Name', async on() {
      const i = await S.ask('What will you call this creature?', b.names); S.name(b.k, b.names[i]); S.toast(`${b.names[i]}. ${++c} of 6 named`); } })));
    await S.v('And whatsoever Adam called every living creature, that was the name thereof.', 'Genesis 2:19');
    await S.n('They came two by two and went away two by two. You watched the last pair go.');
    await S.v('But for Adam there was not found an help meet for him.', 'Genesis 2:20');
  } },
  { title: 'Bone of my bones', async run(S) {
    S.set({ who: 'adam', x: 0, keepx: 1, fall: 0, beasts: 1 }); await S.goto('Rest beneath the tree of life', LIFE+3);
    S.film(1); S.kneel(1); await S.v('And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him.', 'Genesis 2:18');
    S.black(1, 2.5); await S.v('And the LORD God caused a deep sleep to fall upon Adam and he slept: and he took one of his ribs, and closed up the flesh instead thereof;', 'Genesis 2:21');
    await S.v('And the rib, which the LORD God had taken from man, made he a woman, and brought her unto the man.', 'Genesis 2:22');
    S.other('eve', LIFE+7); S.kneel(0); S.black(0, 2.5); S.face(1); await S.wait(1.5);
    await S.v('This is now bone of my bones, and flesh of my flesh: she shall be called Woman, because she was taken out of Man.', 'Genesis 2:23', 'Adam');
    await S.n('Two of them now, and no shame anywhere in the world.'); S.film(0);
    await S.goto('Walk together to the lion’s meadow', 186);
    await S.n('For a while there was only this: work that was glad, rest that was deep, and the sound of God’s voice in the evening.');
    await S.n('It is hard to say how long it lasted. The book does not tell us. It only turns the page.');
  } },
  { title: 'More subtil than any beast', async run(S) {
    S.set({ who: 'eve', x: 196, fall: 0, beasts: 1, serpent: 1 }); S.flash(); S.card('You are the woman', 'Genesis 3');
    await S.goto('Something is calling from the middle of the garden', KNOW+5.5); S.film(1); S.face(-1); S.dusk(.35, 6); S.tense(1);
    await S.v('Now the serpent was more subtil than any beast of the field which the LORD God had made.', 'Genesis 3:1');
    await S.n('He is leaning by the tree as if he had always been there. He is beautiful, and he is smiling. Only his eyes are wrong.'); S.speaks(1);
    await S.v('Yea, hath God said, Ye shall not eat of every tree of the garden?', 'Genesis 3:1', 'The serpent');
    const a = await S.ask('What did God really say?', ['We may eat from every tree except this one', 'We may not eat from any tree', 'We may eat from every tree, this one too']);
    await S.n(a === 0 ? 'You remember it well. The serpent took a generous word and made it sound like a cage.' : 'That is how it wants you to remember it. But God said every tree was free, except one.');
    await S.v('We may eat of the fruit of the trees of the garden: But of the fruit of the tree which is in the midst of the garden, God hath said, Ye shall not eat of it, neither shall ye touch it, lest ye die.', 'Genesis 3:2-3', 'The woman');
    await S.v('Ye shall not surely die: For God doth know that in the day ye eat thereof, then your eyes shall be opened, and ye shall be as gods, knowing good and evil.', 'Genesis 3:4-5', 'The serpent');
    const b = await S.ask('The fruit is within reach.', ['Take the fruit', 'Walk away']);
    if (b === 1) { S.film(0); await S.goto('Walk away', KNOW+15); await S.n('You would have walked away. Many readers have wished it. But you are inside a story that has already happened, and it draws you back.'); await S.goto('Return to the tree', KNOW+5.5); S.film(1); S.face(-1); }
    S.reach(1); S.speaks(0); await S.v('And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.', 'Genesis 3:6');
    S.fallen(); await S.wait(3.2); await S.n('No thunder. Only, somewhere far off, a bird stopped singing.'); S.film(0);
  } },
  { title: 'Where art thou?', async run(S) {
    S.set({ who: 'adam', x: KNOW+3, fall: .8, beasts: 1 }); S.tense(1); S.other('eve', KNOW+5, 1);
    await S.v('And the eyes of them both were opened, and they knew that they were naked;', 'Genesis 3:7'); S.card('Where art thou?', 'Genesis 3:7');
    let c = 0; await S.each('Gather fig leaves', [161, 175, 184].map(x => ({ x, y: G(x), glow: '#ffd060', verb: 'Gather', async on() { S.toast(`${++c} of 3 gathered`); await S.wait(.3); } })));
    await S.v('and they sewed fig leaves together, and made themselves aprons.', 'Genesis 3:7'); S.outfit('leaf'); S.dusk(1, 5); S.presence(1);
    await S.v('And they heard the voice of the LORD God walking in the garden in the cool of the day:', 'Genesis 3:8');
    await S.goto('Hide amongst the trees', 118); S.film(1); S.kneel(1);
    await S.v('and Adam and his wife hid themselves from the presence of the LORD God amongst the trees of the garden.', 'Genesis 3:8');
    S.presence(2); await S.wait(2); await S.v('Where art thou?', 'Genesis 3:9', 'The LORD God');
    await S.n('He was not asking because he did not know. It was a door, left open for you to walk through.');
    await S.ask('Answer him.', ['I was afraid, and I hid']);
    S.kneel(0); await S.v('I heard thy voice in the garden, and I was afraid, because I was naked; and I hid myself.', 'Genesis 3:10', 'Adam');
    await S.v('Who told thee that thou wast naked? Hast thou eaten of the tree, whereof I commanded thee that thou shouldest not eat?', 'Genesis 3:11', 'The LORD God');
    await S.v('The woman whom thou gavest to be with me, she gave me of the tree, and I did eat.', 'Genesis 3:12', 'Adam');
    await S.v('The serpent beguiled me, and I did eat.', 'Genesis 3:13', 'The woman');
    await S.n('Everyone pointed at someone else. Then God spoke to the serpent, and inside the curse he hid a promise.');
    await S.v('And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.', 'Genesis 3:15', 'The LORD God');
    await S.n('Keep that verse. The rest of the book, all the way to Revelation, is the story of that promise.'); S.film(0);
  } },
  { title: 'East of Eden', async run(S) {
    S.set({ who: 'adam', x: 122, fall: 1, dusk: 1, coat: 1 }); S.tense(2); S.other('eve', 119, 1); S.card('East of Eden', 'Genesis 3:17-24');
    await S.v('Unto Adam also and to his wife did the LORD God make coats of skins, and clothed them.', 'Genesis 3:21');
    await S.n('Even now, even here, he covered them.');
    await S.v('cursed is the ground for thy sake; in sorrow shalt thou eat of it all the days of thy life; Thorns also and thistles shall it bring forth to thee;', 'Genesis 3:17-18', 'The LORD God');
    S.thorns(); await S.goto('Leave the garden by the east. Mind the thorns', GATE+3); S.film(1);
    await S.v('Therefore the LORD God sent him forth from the garden of Eden, to till the ground from whence he was taken.', 'Genesis 3:23');
    S.face(-1); S.gate(); await S.wait(3);
    await S.v('So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.', 'Genesis 3:24');
    await S.wait(1); S.black(1, 3); await S.wait(3);
    await S.n('You lift your hand from the page. You are the reader again, and your face is wet.');
    await S.n('The gate is shut. But the promise went out through it with them.');
    await S.v('Blessed are they that do his commandments, that they may have right to the tree of life, and may enter in through the gates into the city.', 'Revelation 22:14');
    await S.n('That is the last page of the book. Between here and there is everything.'); S.end();
  } },
  { title: 'Walk in the garden', async run(S) { S.set({ who: 'reader', x: LIFE-6, fall: 0, beasts: 1 }); S.company(LIFE-13); S.film(0); S.black(0, 1.5); await S.n('The garden as it was. Walk as long as you like. Seven lights are hidden here, one for each day of creation.'); S.goal('Find the seven lights of creation'); await new Promise(() => {}); } },
  { title: 'Explore the world', async run(S) { S.world('full'); S.fly(); await S.wait(1); await S.n('This is the earth as it was on the seventh day. Nothing here is broken yet.'); await S.explore('Explore the land and the sea'); } },
];

export const EDEN = creation.length, LAST = EDEN+6, ROAM = EDEN+7, WORLD = EDEN+8; // where the garden begins, the last chapter, free walking, and free flight over the whole earth
export const chapters = [...creation, ...garden];
