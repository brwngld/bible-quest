// Genesis 4: two brothers, two offerings, a field, and another seed.
// `S.v` lines are scripture (King James Version, word for word); `S.n` lines are the narrator's own words. After a change, record the voice again.
import { FIELD } from './fields.js';
const { camp: CAMP, till: TILL, abel: ABEL, cain: CAIN, graze: GRAZE, barn: BARN, nod: NOD } = FIELD, OUT = { out: 1, coat: 'skin' };
const dig = (S, F, n = 4) => [0, 1, 2, 3].slice(0, n).map(i => ({ at: F.spot(i), glow: '#d8a870', verb: 'Dig', i }));

export const brothers = [
  { title: 'Two brothers', quest: 'Till the ground, and keep the sheep', ref: 'Genesis 4:1-2', async run(S) {
    const F = S.field; S.set({ ...OUT, who: 'adam', at: [CAMP[0]+3, CAMP[1]], to: TILL, fall: .3 }); F.open(); F.camp(); F.furrows(0); S.other('eve', [CAMP[0]+1.4, CAMP[1]+1], 1); S.card('Two brothers', 'Genesis 4:1-2');
    await S.n('Outside the garden the ground is hard. What used to be given must be worked for now.'); let c = 0;
    await S.each('Go to the field, and break up the ground', dig(S, F).map(t => ({ ...t, async on() { await S.work('tend', 1.8); F.row(t.i, 1); S.toast(`${++c} of 4 furrows`); } })));
    await S.v('For thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.', 'Psalm 128:2'); S.black(1, 1.2); await S.wait(1.4);
    S.set({ ...OUT, who: 'eve', at: [CAMP[0]-1, CAMP[1]-.6], to: [CAMP[0]+4, CAMP[1]], fall: .15, dusk: .7 }); F.open(); F.camp(); F.furrows(2); F.hold('child'); S.other('adam', [CAMP[0]+.8, CAMP[1]-.3], 1); S.black(1); S.film(1); await S.wait(.3); S.black(0, 1.6); await S.wait(1.8);
    await S.v('And Adam knew Eve his wife; and she conceived, and bare Cain, and said, I have gotten a man from the LORD.', 'Genesis 4:1');
    await S.n('Nobody has ever held a child before. You count his fingers, and you wonder whether he is the one who was promised.');
    await S.v('And she again bare his brother Abel.', 'Genesis 4:2'); S.black(1, 1.2); await S.wait(1.4);
    S.set({ ...OUT, who: 'abel', at: [214, -220], to: GRAZE, fall: .1 }); F.open(); F.camp(); F.furrows(2); S.black(1); await S.wait(.2); S.black(0, 1); S.card('Abel', 'The younger brother'); const sheep = F.sheep(5, 1); c = 0;
    await S.v('And Abel was a keeper of sheep, but Cain was a tiller of the ground.', 'Genesis 4:2');
    await S.each('Gather your sheep', sheep.map(o => ({ at: [o.x, o.z], o, verb: 'Call', async on() { F.call(o); S.toast(`${++c} of 5 sheep`); await S.wait(.3); } })));
    await S.goto('Lead them to the good grass', [223, -213], 3); F.rest(225, -211.5); await S.v('He maketh me to lie down in green pastures: he leadeth me beside the still waters.', 'Psalm 23:2');
    await S.n('They know your voice. In the next field your brother is bent over his furrows, and he does not look up.'); S.black(1, 1); await S.wait(1.2);
    S.set({ ...OUT, who: 'cain', at: [TILL[0]-9, TILL[1]+3], to: TILL, fall: .1 }); F.open(); F.camp(); F.furrows(1); F.sheep(5); S.stand('abel', 221.5, -215.5, GRAZE); S.black(1); await S.wait(.2); S.black(0, 1); S.card('Cain', 'The elder brother'); c = 0;
    await S.each('Sow the four furrows', dig(S, F).map(t => ({ ...t, verb: 'Sow', glow: '#c8f09a', async on() { await S.work('pick', 1.3); F.row(t.i, 2); S.toast(`${++c} of 4 sown`); } })));
    await S.n('You sow, and then you wait. The rain comes, and the sun, and none of that is your doing.'); for (let i = 0; i < 4; i++) F.row(i, 3); await S.wait(2.6); c = 0;
    await S.each('Bring in the harvest', dig(S, F).map(t => ({ ...t, verb: 'Reap', glow: '#ffd060', async on() { await S.work('tend', 1.5); F.row(t.i, 4); F.sheaves(t.i); S.toast(`${++c} of 4 cut`); } })));
    await S.v('A time to be born, and a time to die; a time to plant, and a time to pluck up that which is planted;', 'Ecclesiastes 3:2');
    await S.n('Two brothers, and two kinds of work, and both of them good.');
  } },
  { title: 'Two offerings', quest: 'Bring an offering to the LORD', ref: 'Genesis 4:3-7', async run(S) {
    const F = S.field; S.set({ ...OUT, who: 'cain', at: [TILL[0]-2, TILL[1]+7], to: TILL, fall: .1, dusk: .3 }); F.open(); F.camp(); F.furrows(4); F.altar('abel'); F.altar('cain'); F.sheep(4); S.stand('abel', ABEL[0]+1.7, ABEL[1]+.5, ABEL); F.lamb(ABEL[0]+1.2, ABEL[1]+2); S.card('Two offerings', 'Genesis 4:3-7');
    await S.v('And in process of time it came to pass, that Cain brought of the fruit of the ground an offering unto the LORD.', 'Genesis 4:3'); let c = 0; const heaps = [0, 1, 2].map(i => F.sheaves(i));
    await S.each('Take some of what you have grown', [0, 1, 2].map(i => ({ at: F.spot(i), glow: '#ffd060', verb: 'Take', async on() { await S.work('pick', .9); heaps[i].visible = false; F.hold('sheaf'); S.toast(`${++c} of 3 taken`); } })));
    await S.goto('Carry it up to the heap of stones', [CAIN[0]+1.7, CAIN[1]+.9], 1.3); S.look(CAIN); await S.wait(.5); F.hold(null); for (let i = 0; i < 3; i++) F.lay('cain', i); await S.wait(.8);
    S.focus(ABEL, 2); await S.wait(1.4); await S.v('And Abel, he also brought of the firstlings of his flock and of the fat thereof.', 'Genesis 4:4');
    await S.n('Your brother has brought the first of his lambs, and the best part of it.'); S.black(1, .9); await S.wait(1.2); F.away('first'); F.burn('abel'); S.bow('abel', 1); S.black(0, 1.2); await S.wait(2.2); F.respect('abel'); await S.wait(1.6);
    await S.v('And the LORD had respect unto Abel and to his offering:', 'Genesis 4:4'); S.focus(CAIN, 1); await S.wait(1.6);
    await S.v('But unto Cain and to his offering he had not respect.', 'Genesis 4:5'); await S.n('Yours lies where you put it. The wind moves the straw a little, and that is all.'); S.focus(null); S.shade(.62, 4); S.tense(1);
    await S.v('And Cain was very wroth, and his countenance fell.', 'Genesis 4:5'); S.film(1); S.presence(2); await S.wait(1.4);
    await S.v('Why art thou wroth? and why is thy countenance fallen?', 'Genesis 4:6', 'The LORD God');
    await S.v('If thou doest well, shalt thou not be accepted? and if thou doest not well, sin lieth at the door. And unto thee shall be his desire, and thou shalt rule over him.', 'Genesis 4:7', 'The LORD God');
    await S.n('It is not too late. God has come to talk to you before anything has been done. He has told you what is waiting at the door, and that you can master it.');
    await S.ask('He is waiting for your answer.', ['Say nothing']); S.presence(0); S.film(0); await S.n('You say nothing. You turn your back, and you walk away.');
    await S.goto('Walk away', [TILL[0]-7, TILL[1]+6], 2.5);
  } },
  { title: 'In the field', quest: 'Go with your brother', ref: 'Genesis 4:8', async run(S) {
    const F = S.field; S.set({ ...OUT, who: 'abel', at: [190, -222], to: TILL, fall: .3, dusk: .5 }); F.open(); F.camp(); F.furrows(3); F.altar('abel'); F.altar('cain'); F.sheep(5); S.tense(1); S.stand('cain', 192.6, -222.6, [190, -222]); S.card('In the field', 'Genesis 4:8'); S.pair('cain'); await S.wait(1);
    await S.v('And Cain talked with Abel his brother:', 'Genesis 4:8'); await S.n('The book does not tell us what he said. Only that you went with him.'); S.pair(null);
    S.send('cain', 199, -221.5); await S.goto('Walk with your brother', [196.5, -221], 2.4); S.soft('Out on the grass your sheep lift their heads and watch you go by.');
    S.send('cain', 206.6, -227.7); await S.goto('Walk with your brother', [204.6, -227], 1.8); S.pair('cain'); await S.away('cain'); await S.wait(1.6);
    await S.n('The grain is high here. Your brother has stopped talking, and he is not looking at you.'); S.shade(.9, 3); S.tense(2); S.black(1, 2.4); await S.wait(2.8);
    await S.v('and it came to pass, when they were in the field, that Cain rose up against Abel his brother, and slew him.', 'Genesis 4:8'); S.hide('cain'); await S.wait(1.2);
    await S.n('It is the first death of a man in all the world, and it was his brother who did it.'); await S.n('Out on the grass the sheep are still calling. Nobody comes.');
  } },
  { title: 'Where is Abel?', quest: 'Answer God', ref: 'Genesis 4:9-16', async run(S) {
    const F = S.field; S.set({ ...OUT, who: 'cain', at: [TILL[0]+.5, TILL[1]+.3], to: [TILL[0]+9, TILL[1]+4], fall: .85, dusk: .9 }); F.open(); F.camp(); F.furrows(3); F.altar('abel'); F.altar('cain'); F.sheep(5); S.tense(2); S.black(1); await S.wait(.2); S.black(0, 2); S.film(1); S.card('Where is Abel?', 'Genesis 4:9-16'); await S.wait(2.4); S.presence(2); await S.wait(1.6);
    await S.v('Where is Abel thy brother?', 'Genesis 4:9', 'The LORD God'); await S.n('He asked your father a question like that once, among the trees. He knew the answer then, too.');
    await S.ask('Answer him.', ['I know not']); await S.v('I know not: Am I my brother’s keeper?', 'Genesis 4:9', 'Cain'); await S.wait(1);
    await S.v('What hast thou done? the voice of thy brother’s blood crieth unto me from the ground.', 'Genesis 4:10', 'The LORD God');
    await S.v('And now art thou cursed from the earth, which hath opened her mouth to receive thy brother’s blood from thy hand;', 'Genesis 4:11', 'The LORD God'); for (let i = 0; i < 4; i++) F.row(i, 5);
    await S.v('When thou tillest the ground, it shall not henceforth yield unto thee her strength; a fugitive and a vagabond shalt thou be in the earth.', 'Genesis 4:12', 'The LORD God'); S.film(0); S.presence(0); let c = 0;
    await S.each('Try to work the ground', dig(S, F, 3).map(t => ({ ...t, async on() { await S.work('tend', 1.8); F.row(t.i, 1); S.toast(['The ground gives you nothing', 'Only dust', 'Nothing will grow here for you again'][c++]); await S.wait(.8); } }))); S.film(1); S.presence(2); S.kneel(1); await S.wait(1);
    await S.v('My punishment is greater than I can bear.', 'Genesis 4:13', 'Cain');
    await S.v('Behold, thou hast driven me out this day from the face of the earth; and from thy face shall I be hid; and I shall be a fugitive and a vagabond in the earth; and it shall come to pass, that every one that findeth me shall slay me.', 'Genesis 4:14', 'Cain');
    await S.v('Therefore whosoever slayeth Cain, vengeance shall be taken on him sevenfold.', 'Genesis 4:15', 'The LORD God'); S.flash(); await S.wait(.8);
    await S.v('And the LORD set a mark upon Cain, lest any finding him should kill him.', 'Genesis 4:15'); await S.n('The book never says what the mark was. It only says what it was for. Even now, God would not let him be killed.');
    S.kneel(0); S.film(0); S.presence(0); await S.goto('Go away to the east', NOD, 2.5); S.film(1); await S.wait(1);
    await S.v('And Cain went out from the presence of the LORD, and dwelt in the land of Nod, on the east of Eden.', 'Genesis 4:16'); S.black(1, 1.6); await S.wait(1.8);
  } },
  { title: 'Another seed', quest: 'Call upon the name of the LORD', ref: 'Genesis 4:25-26', async run(S) {
    const F = S.field; S.set({ ...OUT, who: 'eve', at: [213, -220], to: GRAZE, fall: .55, dusk: .6 }); F.open(); F.camp(); F.furrows(5); F.altar('abel'); F.altar('cain'); const sheep = F.sheep(4, 1); S.tense(1); S.black(1); await S.wait(.2); S.black(0, 1.8); S.card('Another seed', 'Genesis 4:25-26'); let c = 0;
    await S.n('You have lost both your sons in one day. And somebody still has to bring in the sheep.');
    await S.each('Gather Abel’s sheep', sheep.map(o => ({ at: [o.x, o.z], o, verb: 'Call', async on() { F.call(o); S.toast(`${++c} of 4 sheep`); await S.wait(.3); } })));
    await S.goto('Bring them home to the barn', [BARN[0]+5.4, BARN[1]+3.1], 1.8); F.fold(); S.look(BARN); S.focus(BARN, 1); S.toast('They know the way in'); for (let i = 0; i < 40 && !F.folded; i++) await S.wait(.4); S.focus(null); await S.each('Shut the gate behind them', [{ at: [BARN[0]+4.5, BARN[1]], glow: '#ffd060', verb: 'Shut', async on() { F.shutGate(); await S.work('pick', 1.2); } }]); S.focus(BARN, 1); await S.wait(1.4); await S.v('The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.', 'Psalm 34:18'); S.black(1, 1.6); await S.wait(1.8); S.focus(null);
    S.set({ ...OUT, who: 'eve', at: [CAMP[0]-1, CAMP[1]-.6], to: [CAMP[0]+4, CAMP[1]], fall: .1, dusk: .25 }); F.open(); F.camp(); F.furrows(2); F.altar('abel'); F.altar('cain'); F.hold('child'); S.other('adam', [CAMP[0]+.8, CAMP[1]-.3], 1); S.black(1); S.film(1); await S.wait(.3); S.black(0, 2); await S.wait(2);
    await S.v('And Adam knew his wife again; and she bare a son, and called his name Seth: For God, said she, hath appointed me another seed instead of Abel, whom Cain slew.', 'Genesis 4:25');
    await S.n('The promise did not die in the field.'); S.black(1, 1.2); await S.wait(1.4);
    S.set({ ...OUT, who: 'eve', at: [199, -220.5], to: ABEL, fall: .1, dusk: .45 }); F.open(); F.camp(); F.furrows(3); F.altar('abel'); F.altar('cain'); F.sheep(4); S.other('adam', [200.4, -219.3], 1); S.stand('seth', ABEL[0]+1.9, ABEL[1]-.9, ABEL); S.black(1); await S.wait(.2); S.black(0, 1);
    await S.v('And to Seth, to him also there was born a son; and he called his name Enos:', 'Genesis 4:26'); await S.goto('Go up to the heap of stones, where Seth is waiting', [ABEL[0]+.5, ABEL[1]+2.3], 1.6);
    S.look(ABEL); await S.each('Light the fire', [{ at: ABEL, glow: '#ffb050', verb: 'Light', async on() { F.burn('abel'); await S.wait(1.6); } }]); S.film(1); S.focus(ABEL, 1); S.kneel(1); S.bow('seth', 1); await S.wait(2.4);
    await S.v('then began men to call upon the name of the LORD.', 'Genesis 4:26'); await S.n('They had no garden, and they could not see him walking among the trees. But they called, and he heard.'); await S.wait(1); S.black(1, 3); await S.wait(3.2);
    await S.n('You lift your hand from the page. You are the reader again, and your face is wet.'); await S.v('Blessed are they that do his commandments, that they may have right to the tree of life, and may enter in through the gates into the city.', 'Revelation 22:14');
    await S.n('That is the last page of the book. Between here and there is everything.'); S.end();
  } },
];
