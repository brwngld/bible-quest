// Genesis 2:8 to 3:24, told by a narrator; Genesis 1:1 to 2:7 comes first, from genesis1.js. `v` lines are scripture (King James Version, word for word);
// `n` lines are the narrator's own words. Each chapter is saved when it begins.
import { SPOT } from './shape.js';
import { creation } from './genesis1.js';

// places are [x, z] on the one earth of shape.js; north is -z
export const LIGHTS = [
  { x: 63, z: -240, t: 'And God said, Let there be light: and there was light.', r: 'Genesis 1:3' },
  { x: 76, z: -272, t: 'And God called the firmament Heaven.', r: 'Genesis 1:8' },
  { x: 104, z: -283, t: 'Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind.', r: 'Genesis 1:11' },
  { x: 141, z: -274, t: 'He made the stars also.', r: 'Genesis 1:16' },
  { x: 104, z: -226, t: 'Let the waters bring forth abundantly the moving creature that hath life.', r: 'Genesis 1:20' },
  { x: 148, z: -211, t: 'So God created man in his own image, in the image of God created he him; male and female created he them.', r: 'Genesis 1:27' },
  { x: 100, z: -192, t: 'And on the seventh day God ended his work which he had made.', r: 'Genesis 2:2' },
].map((l, i) => ({ ...l, id: i }));

export const BEASTS = [
  { k: 'hart', x: 115, z: -274, h: 3.2, names: ['Hart', 'Swiftfoot', 'Branch-crown'] }, { k: 'lamb', x: 103, z: -207, h: 1.5, names: ['Lamb', 'Cloudling', 'Softwool'] }, { k: 'lion', x: 143, z: -214, h: 2.5, names: ['Lion', 'Goldmane', 'Thunder-voice'] },
  { k: 'elephant', x: 78, z: -242, h: 4.6, names: ['Elephant', 'Longnose', 'Walking-hill'] }, { k: 'horse', x: 72, z: -258, h: 3.2, names: ['Horse', 'Windrunner', 'Drumhoof'] }, { k: 'eagle', x: 147, z: -261, h: 1.1, fly: 4.2, names: ['Eagle', 'Skywatcher', 'Broadwing'] },
  { k: 'ox', x: 133.5, z: -261, h: 2.9, names: ['Ox', 'Strongneck', 'Field-friend'] }, { k: 'giraffe', x: 121.5, z: -218.5, h: 5.9, names: ['Giraffe', 'Treetop', 'Longstrider'] }, { k: 'camel', x: 82, z: -222.5, h: 3.6, names: ['Camel', 'Hillback', 'Far-walker'] },
  { k: 'bear', x: 89.5, z: -274, h: 2.6, names: ['Bear', 'Honeypaw', 'Bigfoot'] }, { k: 'leopard', x: 94.5, z: -198.5, h: 2.1, names: ['Leopard', 'Spots', 'Quickshadow'] }, { k: 'dove', x: 119, z: -236, h: .7, fly: 3.4, names: ['Dove', 'Whitefeather', 'Softcall'] },
];
// they stand along the way from the pool to the east gate once the ground is cursed
export const THORNS = [[121, -238.5], [127, -234.8], [131.5, -240.5], [139, -226], [141.5, -224], [146, -229.5], [147, -221], [151.5, -226.5], [154, -219], [157, -224.8]];
const RIVERS = [
  { k: 'pison', n: 'Pison', t: 'The name of the first is Pison: that is it which compasseth the whole land of Havilah, where there is gold;', r: 'Genesis 2:11' },
  { k: 'gihon', n: 'Gihon', t: 'And the name of the second river is Gihon: the same is it that compasseth the whole land of Ethiopia.', r: 'Genesis 2:13' },
  { k: 'hiddekel', n: 'Hiddekel', t: 'And the name of the third river is Hiddekel: that is it which goeth toward the east of Assyria.', r: 'Genesis 2:14' },
  { k: 'euphrates', n: 'Euphrates', t: 'And the fourth river is Euphrates.', r: 'Genesis 2:14' },
];

// water for the young trees: where the leaf is filled, and the tree it is carried to
export const WATER = [[[117, -254], [118, -279]], [[132.5, -227.5], [152, -216]], [[90.5, -257.5], [72, -261]]], STRAY = [[86, -204], [146, -262], [76, -250]], DEN = [128, -219];
export const WHOLE = { t: 'The earth is the LORD’s, and the fulness thereof; the world, and they that dwell therein.', r: 'Psalm 24:1' }; // when all seven places have been found
const LIFE = SPOT.life, KNOW = SPOT.know, BY = [KNOW[0]+4, KNOW[1]+2.6]; // where the woman stands to listen
const garden = [
  { title: 'A garden eastward in Eden', quest: 'Find the four rivers', ref: 'Genesis 2:8-14', async run(S) {
    S.set({ who: 'reader', at: SPOT.start, to: SPOT.life }); S.black(1); await S.wait(.4);
    await S.v('And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.', 'Genesis 2:8');
    S.black(0, 3); await S.n('The page opens like a gate, and you step through. There is grass under your feet.');
    await S.n('You are the reader. Walk where you like. Nothing here will hurt you, and nothing here is afraid.');
    S.card('A garden eastward in Eden', 'Genesis 2'); await S.wait(4.6);
    await S.v('And a river went out of Eden to water the garden; and from thence it was parted, and became into four heads.', 'Genesis 2:10'); S.help();
    let c = 0; await S.each('Find the four rivers', RIVERS.map(r => ({ at: SPOT[r.k], glow: '#8ff0ff', verb: 'Look', async on() { c++; await S.v(r.t, r.r); S.toast(`${r.n}: ${c} of 4 rivers`); } })));
    await S.v('And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.', 'Genesis 2:9');
    await S.goto('Go to the middle of the garden', [LIFE[0]-1, LIFE[1]+7], 3); S.look(LIFE);
    await S.n('A man is standing under the tree of life, looking up. The breath in him is new.');
    await S.n('Some stories you will only watch. This one asks more of you. Put your hand on the page.');
  } },
  { title: 'To dress it and to keep it', quest: 'Tend the plants and water the young trees', ref: 'Genesis 2:15-17', async run(S) {
    S.set({ who: 'adam', at: [LIFE[0]+1, LIFE[1]+4], to: [LIFE[0]+8, LIFE[1]+12] }); S.flash(); S.card('You are Adam', 'Genesis 2:15');
    await S.v('And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.', 'Genesis 2:15');
    await S.n('So your first work was not a punishment. It was a gift. Go and tend what is growing.');
    let c = 0; await S.each('Tend the young plants', [[97, -268], [111, -266], [124, -239], [141, -260], [134, -267]].map(at => ({ at, glow: '#b8ff9a', verb: 'Tend', async on(t) { S.bloom(t.x, t.z); S.toast(`${++c} of 5 tended`); await S.wait(.5); } })));
    await S.n('Three young trees stand where the river does not reach. Carry water to them in a broad leaf.');
    for (const [i, [river, tree]] of WATER.entries()) {
      await S.each(`Fill the leaf at the river (tree ${i+1} of 3)`, [{ at: river, glow: '#8ff0ff', verb: 'Fill', async on() { S.carry(1); await S.wait(.5); } }]);
      await S.each(`Carry the water to the young tree (${i+1} of 3)`, [{ at: tree, glow: '#b8ff9a', verb: 'Water', async on(t) { S.carry(0); S.bloom(t.x, t.z); S.toast(`${i+1} of 3 watered`); await S.wait(.8); } }]); }
    await S.n('Nobody asked to see it. But you were given this to keep, and you kept it.');
    await S.goto('Stand before the tree of knowledge', [KNOW[0]-1, KNOW[1]+5], 2.4); S.look(KNOW);
    S.film(1); await S.n('The garden goes quiet, the way a room does when someone you love comes in.');
    await S.v('And the LORD God commanded the man, saying, Of every tree of the garden thou mayest freely eat:', 'Genesis 2:16');
    await S.v('But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.', 'Genesis 2:17');
    await S.n('Every tree but one. Remember these words. You will be asked about them.'); S.film(0);
  } },
  { title: 'Every living creature', quest: 'Name the animals and find the lost lamb', ref: 'Genesis 2:18-20', async run(S) {
    S.set({ who: 'adam', at: [KNOW[0]-1, KNOW[1]+5], to: [KNOW[0]-6, KNOW[1]+20], beasts: 1, keep: 1 }); S.card('Every living creature', 'Genesis 2:19');
    await S.v('And out of the ground the LORD God formed every beast of the field, and every fowl of the air; and brought them unto Adam to see what he would call them:', 'Genesis 2:19');
    await S.n('Go and meet them. There is no wrong answer. Whatever you say, that is what they will be.');
    let c = 0; await S.each('Give the animals their names', BEASTS.map(b => ({ at: [b.x, b.z], beast: b.k, verb: 'Name', async on() {
      const i = await S.ask('What will you call this creature?', b.names); S.name(b.k, b.names[i]); S.toast(`${b.names[i]}. ${++c} of ${BEASTS.length} named`); } })));
    await S.v('And whatsoever Adam called every living creature, that was the name thereof.', 'Genesis 2:19');
    S.stray('lamb', STRAY); S.meadow('lion', DEN); const lamb = S.called('lamb'), who = lamb === 'Lamb' ? 'the lamb' : `${lamb} the lamb`;
    await S.n('But one of them is missing. The lamb was here when you named it, and now it is not. Go and find it.');
    await S.each(`Find ${who}`, [{ at: STRAY[0], beast: 'lamb', verb: 'Call', async on() { S.lead('lamb'); await S.n('You call it by the name you gave it. It lifts its head, and it comes.'); } }]);
    await S.v('and he calleth his own sheep by name, and leadeth them out.', 'John 10:3');
    await S.goto(`Lead ${who} to the lion’s meadow`, [DEN[0]-4, DEN[1]-2], 4); S.lead(null, [['lamb', DEN[0]-1.3, DEN[1]-1.5], ['lion', DEN[0]+.6, DEN[1]+.4]]);
    S.focus(DEN, 1); await S.wait(3.4); await S.n('The lamb lies down beside the lion, and neither of them thinks it strange.');
    await S.v('The wolf also shall dwell with the lamb, and the leopard shall lie down with the kid; and the calf and the young lion and the fatling together; and a little child shall lead them.', 'Isaiah 11:6'); S.focus(null);
    await S.n('They came two by two and went away two by two. You watched the last pair go.');
    await S.v('But for Adam there was not found an help meet for him.', 'Genesis 2:20');
  } },
  { title: 'Bone of my bones', quest: 'Show the woman the garden', ref: 'Genesis 2:21-25', async run(S) {
    S.set({ who: 'adam', at: [LIFE[0]+8, LIFE[1]+16], to: LIFE, keep: 1, beasts: 1 }); await S.goto('Rest beneath the tree of life', [LIFE[0]+2.2, LIFE[1]+2.4], 1.6);
    S.film(1); S.kneel(1); await S.v('And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him.', 'Genesis 2:18');
    S.black(1, 2.5); await S.v('And the LORD God caused a deep sleep to fall upon Adam and he slept: and he took one of his ribs, and closed up the flesh instead thereof;', 'Genesis 2:21');
    await S.v('And the rib, which the LORD God had taken from man, made he a woman, and brought her unto the man.', 'Genesis 2:22');
    S.other('eve', [LIFE[0]+4.6, LIFE[1]+4.4]); S.kneel(0); S.black(0, 2.5); S.look([LIFE[0]+4.6, LIFE[1]+4.4]); await S.wait(1.5);
    await S.v('This is now bone of my bones, and flesh of my flesh: she shall be called Woman, because she was taken out of Man.', 'Genesis 2:23', 'Adam');
    await S.v('Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.', 'Genesis 2:24');
    await S.n('Two of them now, and no shame anywhere in the world.'); S.film(0);
    await S.n('She has not seen any of it yet. Show her the garden.');
    let c = 0; const seen = t => S.toast(`${t} (${++c} of 3)`); await S.each('Show her the garden', [
      { at: WATER[0][0], glow: '#8ff0ff', verb: 'Drink', async on() { seen('You drink from the river together'); await S.wait(1); } },
      { at: [78, -242], beast: 'elephant', verb: 'Show', async on() { seen(`${S.called('elephant')}. She says the name after you`); await S.wait(1); } },
      { at: [111, -266], glow: '#b8ff9a', verb: 'Tend', async on(t) { S.bloom(t.x, t.z); seen('You tend the garden side by side'); await S.wait(1); } }]);
    await S.goto('Bring her to the tree of knowledge', [KNOW[0]-1, KNOW[1]+5], 2.4); S.look(KNOW); S.film(1);
    await S.n('This is the one tree you were told about. She asks you what God said.');
    const told = await S.ask('What will you tell her?', ['Every tree is ours to eat from, except this one', 'None of these trees are ours', 'This tree is the same as all the others']);
    await S.n(told === 0 ? 'You give her the words as they were given to you. Every tree, except this one.' : 'That is not what God said. You stop, and begin again. Every tree, except this one.');
    await S.n('The book does not say how she learned the command. It only shows us that she knew it.'); S.film(0);
    await S.goto('Walk together to the lion’s meadow', [140, -217.5], 3);
    await S.n('For a while there was only this: work that was glad, rest that was deep, and the sound of God’s voice in the evening.');
    await S.n('It is hard to say how long it lasted. The book does not tell us. It only turns the page.');
  } },
  { title: 'More subtil than any beast', quest: 'Answer the serpent', ref: 'Genesis 3:1-6', async run(S) {
    S.set({ who: 'eve', at: [140, -218], to: KNOW, beasts: 1, serpent: 1 }); S.flash(); S.card('You are the woman', 'Genesis 3');
    await S.goto('Something is calling from the middle of the garden', BY, 1.5); S.film(1); S.look(KNOW); S.dusk(.35, 6); S.tense(1);
    await S.v('Now the serpent was more subtil than any beast of the field which the LORD God had made.', 'Genesis 3:1');
    await S.n('He is leaning by the tree as if he had always been there. He is beautiful, and he is smiling. Only his eyes are wrong.'); S.speaks(1);
    await S.v('Yea, hath God said, Ye shall not eat of every tree of the garden?', 'Genesis 3:1', 'The serpent');
    const a = await S.ask('What did God really say?', ['We may eat from every tree except this one', 'We may not eat from any tree', 'We may eat from every tree, this one too']);
    await S.n(a === 0 ? 'You remember it well. The serpent took a generous word and made it sound like a cage.' : 'That is how it wants you to remember it. But God said every tree was free, except one.');
    await S.v('We may eat of the fruit of the trees of the garden: But of the fruit of the tree which is in the midst of the garden, God hath said, Ye shall not eat of it, neither shall ye touch it, lest ye die.', 'Genesis 3:2-3', 'The woman');
    await S.v('Ye shall not surely die: For God doth know that in the day ye eat thereof, then your eyes shall be opened, and ye shall be as gods, knowing good and evil.', 'Genesis 3:4-5', 'The serpent');
    const b = await S.ask('The fruit is within reach.', ['Take the fruit', 'Walk away']);
    if (b === 1) { S.film(0); await S.goto('Walk away', [KNOW[0]+10, KNOW[1]+13], 3); await S.n('You would have walked away. Many readers have wished it. But you are inside a story that has already happened, and it draws you back.'); await S.goto('Return to the tree', BY, 1.5); S.film(1); S.look(KNOW); }
    S.reach(1); S.speaks(0); await S.v('And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.', 'Genesis 3:6');
    S.fallen(); await S.wait(3.2); await S.n('No thunder. Only, somewhere far off, a bird stopped singing.'); S.film(0);
  } },
  { title: 'Where art thou?', quest: 'Answer God', ref: 'Genesis 3:7-15', async run(S) {
    S.set({ who: 'adam', at: [KNOW[0]+3, KNOW[1]+4], to: [KNOW[0]-8, KNOW[1]+14], fall: .8, beasts: 1 }); S.tense(1); S.other('eve', [KNOW[0]+4.8, KNOW[1]+4.8], 1);
    await S.v('And the eyes of them both were opened, and they knew that they were naked;', 'Genesis 3:7'); S.card('Where art thou?', 'Genesis 3:7');
    let c = 0; await S.each('Gather fig leaves', [[127, -243], [141, -257], [146, -245]].map(at => ({ at, glow: '#ffd060', verb: 'Gather', async on() { S.toast(`${++c} of 3 gathered`); await S.wait(.3); } })));
    await S.v('and they sewed fig leaves together, and made themselves aprons.', 'Genesis 3:7'); S.outfit('leaf'); S.dusk(1, 5); S.presence(1);
    await S.v('And they heard the voice of the LORD God walking in the garden in the cool of the day:', 'Genesis 3:8');
    await S.goto('Hide amongst the trees', SPOT.thicket, 2); S.film(1); S.kneel(1);
    await S.v('and Adam and his wife hid themselves from the presence of the LORD God amongst the trees of the garden.', 'Genesis 3:8');
    S.presence(2); await S.wait(2); await S.v('Where art thou?', 'Genesis 3:9', 'The LORD God');
    await S.n('He was not asking because he did not know. It was a door, left open for you to walk through.');
    await S.ask('Answer him.', ['I was afraid, and I hid']);
    S.kneel(0); await S.v('I heard thy voice in the garden, and I was afraid, because I was naked; and I hid myself.', 'Genesis 3:10', 'Adam');
    await S.v('Who told thee that thou wast naked? Hast thou eaten of the tree, whereof I commanded thee that thou shouldest not eat?', 'Genesis 3:11', 'The LORD God');
    await S.v('The woman whom thou gavest to be with me, she gave me of the tree, and I did eat.', 'Genesis 3:12', 'Adam');
    await S.v('What is this that thou hast done?', 'Genesis 3:13', 'The LORD God');
    await S.v('The serpent beguiled me, and I did eat.', 'Genesis 3:13', 'The woman');
    await S.n('Everyone pointed at someone else. Then God spoke to the serpent, and inside the curse he hid a promise.');
    await S.v('Because thou hast done this, thou art cursed above all cattle, and above every beast of the field; upon thy belly shalt thou go, and dust shalt thou eat all the days of thy life:', 'Genesis 3:14', 'The LORD God');
    await S.v('And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.', 'Genesis 3:15', 'The LORD God');
    await S.n('Keep that verse. The rest of the book, all the way to Revelation, is the story of that promise.'); S.film(0);
  } },
  { title: 'East of Eden', quest: 'Leave the garden together', ref: 'Genesis 3:16-24', async run(S) {
    S.set({ who: 'adam', at: [120, -238.6], to: SPOT.gate, fall: 1, dusk: 1, coat: 'leaf' }); S.tense(2); S.other('eve', [118.4, -239.6], 1); S.card('East of Eden', 'Genesis 3:16-24'); S.film(1);
    await S.v('Unto the woman he said, I will greatly multiply thy sorrow and thy conception; in sorrow thou shalt bring forth children; and thy desire shall be to thy husband, and he shall rule over thee.', 'Genesis 3:16');
    await S.v('cursed is the ground for thy sake; in sorrow shalt thou eat of it all the days of thy life; Thorns also and thistles shall it bring forth to thee;', 'Genesis 3:17-18', 'The LORD God');
    await S.v('In the sweat of thy face shalt thou eat bread, till thou return unto the ground; for out of it wast thou taken: for dust thou art, and unto dust shalt thou return.', 'Genesis 3:19', 'The LORD God');
    await S.v('And Adam called his wife’s name Eve; because she was the mother of all living.', 'Genesis 3:20');
    await S.n('He had just been told that he would die. And he gave her a name that means life.');
    S.outfit('skin'); await S.v('Unto Adam also and to his wife did the LORD God make coats of skins, and clothed them.', 'Genesis 3:21');
    await S.n('Even now, even here, he covered them.');
    S.film(0); S.thorns(); await S.goto('Leave the garden by the east. Mind the thorns', [133, -233], 3, 1); S.halt(1); await S.goto('Leave the garden by the east. Mind the thorns', [150, -224.5], 3, 1);
    S.focus(S.her()); await S.wait(1.2); await S.n('You turn, and she is not beside you. She has stopped, and she is looking back at the tree of life. A little while ago, you blamed her.'); S.focus(null);
    await S.each('Go back for her', [{ at: S.her(), glow: '#ffe09a', verb: 'Take her hand', async on() { S.film(1); await S.wait(.8); await S.n('You do not say whose fault it was. You hold out your hand, and she takes it.'); S.halt(0); S.film(0); } }]);
    await S.v('Two are better than one; because they have a good reward for their labour. For if they fall, the one will lift up his fellow:', 'Ecclesiastes 4:9-10');
    await S.goto('Go out together', [170, -220], 2, 1); S.film(1);
    await S.v('And the LORD God said, Behold, the man is become as one of us, to know good and evil: and now, lest he put forth his hand, and take also of the tree of life, and eat, and live for ever:', 'Genesis 3:22');
    await S.v('Therefore the LORD God sent him forth from the garden of Eden, to till the ground from whence he was taken.', 'Genesis 3:23');
    S.look(SPOT.gate); S.gate(); await S.wait(3);
    await S.v('So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.', 'Genesis 3:24');
    await S.wait(1); S.black(1, 3); await S.wait(3);
    await S.n('You lift your hand from the page. You are the reader again, and your face is wet.');
    await S.n('The gate is shut. But the promise went out through it with them.');
    await S.v('Blessed are they that do his commandments, that they may have right to the tree of life, and may enter in through the gates into the city.', 'Revelation 22:14');
    await S.n('That is the last page of the book. Between here and there is everything.'); S.end();
  } },
  { title: 'Walk in the garden', async run(S) { S.set({ who: 'reader', at: [LIFE[0]-3, LIFE[1]+15], to: LIFE, beasts: 1 }); S.company([LIFE[0]+3, LIFE[1]+6]); S.film(0); S.black(0, 1.5); await S.n('The garden as it was. Walk as long as you like. Seven lights are hidden here, one for each day of creation.'); if (S.lights() < 7) { S.goal('Find the seven lights of creation'); await S.until(() => S.lights() >= 7); S.goal(''); await S.wait(9); await S.n('That is all seven. You have walked through every day of the first week.'); await S.v('O LORD, how manifold are thy works! in wisdom hast thou made them all: the earth is full of thy riches.', 'Psalm 104:24'); } S.goal('Walk as long as you like'); await new Promise(() => {}); } },
  { title: 'Explore the world', async run(S) { S.world('full'); S.fly(); await S.wait(1); await S.n('This is the earth as it was on the seventh day. Nothing here is broken yet.'); await S.explore('Explore the land and the sea'); } },
];

export const EDEN = creation.length, LAST = EDEN+6, ROAM = EDEN+7, WORLD = EDEN+8; // where the garden begins, the last chapter, free walking, and free flight over the whole earth
export const chapters = [...creation, ...garden];
