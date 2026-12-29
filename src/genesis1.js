// Genesis 1:1 to 2:7. Here the reader's touch is the hand of God at work: S.touch asks for a gesture,
// S.word puts one of God's own words on a button, and creation.js draws what follows.
// `v` lines are scripture (King James Version, word for word); `n` lines are the narrator's own words.
export const creation = [
  { title: 'In the beginning', quest: 'Make the heaven, the earth and the light', ref: 'Genesis 1:1-5', async run(S) {
    S.world('void'); S.black(1); await S.wait(1.2);
    await S.n('This is the Bible. It is the word of God.');
    await S.v('All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:', '2 Timothy 3:16');
    await S.n('Before the first day there was no sun, no sea, and no one to see them. There was only God. No one made him. He has always been.');
    await S.n('Now the book lets you see what only he saw. Wherever you touch, it is God who creates.');
    await S.v('In the beginning God created the heaven and the earth.', 'Genesis 1:1'); S.black(0, 3);
    await S.touch('Touch the darkness. Create the heaven', 'heaven', 5);
    await S.touch('Now touch the middle. Create the earth', 'earth', 4); await S.wait(1.4);
    S.card('In the beginning', 'Genesis 1', 'above'); await S.wait(3.6);
    await S.v('And the earth was without form, and void; and darkness was upon the face of the deep.', 'Genesis 1:2');
    S.dive(); await S.wait(3.2); S.world('deep'); S.black(0, 2); await S.wait(1);
    await S.v('And the Spirit of God moved upon the face of the waters.', 'Genesis 1:2');
    await S.touch('Slide your finger. Move upon the face of the waters', 'spirit', 3);
    await S.word('Let there be light');
    S.light(); await S.v('And God said, Let there be light: and there was light.', 'Genesis 1:3');
    await S.v('And God saw the light, that it was good: and God divided the light from the darkness.', 'Genesis 1:4');
    await S.touch('Slide across. Divide the light from the darkness', 'divide', 1);
    S.evening(); await S.v('And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.', 'Genesis 1:5'); await S.morning();
  } },
  { title: 'The heaven, the seas and the land', quest: 'Raise the sky and the dry land', ref: 'Genesis 1:6-13', async run(S) {
    S.world('mist'); S.card('The second day', 'Genesis 1:6'); await S.wait(3);
    await S.v('And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.', 'Genesis 1:6');
    await S.touch('Slide up. Raise the waters above into the clouds', 'lift', 1.3); await S.wait(1.2);
    await S.n('Half the waters climbed into the sky and became the clouds. And between the two, he made room to breathe.');
    S.evening(); await S.v('And God called the firmament Heaven. And the evening and the morning were the second day.', 'Genesis 1:8'); await S.morning();
    S.card('The third day', 'Genesis 1:9'); await S.wait(2.6);
    await S.v('And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.', 'Genesis 1:9');
    await S.touch('Touch the horizon. Raise the dry land', 'land', 5); await S.wait(1.5);
    await S.v('And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.', 'Genesis 1:10');
    await S.touch('Press and hold. Move over the water to the land', 'swim', 7);
    await S.v('And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.', 'Genesis 1:11');
    await S.touch('Touch the land. Bring forth grass, flowers and trees', 'grow', 9);
    await S.n('A minute ago there was only stone. Now the wind has something to play with.');
    S.evening(); await S.v('And the evening and the morning were the third day.', 'Genesis 1:13'); await S.morning();
    await S.n('Look at what he has made. Go wherever you like, and come back when you are ready.'); await S.explore('Explore the new land', 'Go on to the fourth day');
  } },
  { title: 'The greater light and the lesser', quest: 'Make the sun, the moon and the stars', ref: 'Genesis 1:14-19', async run(S) {
    S.world('land'); S.card('The fourth day', 'Genesis 1:14'); await S.wait(3);
    await S.v('And God said, Let there be lights in the firmament of the heaven to divide the day from the night;', 'Genesis 1:14');
    await S.touch('Touch the sky. Make the sun', 'sun', 1); await S.wait(1.5);
    await S.v('And God made two great lights; the greater light to rule the day,', 'Genesis 1:16');
    S.night(1, 4); await S.wait(4);
    await S.touch('Touch the night. Make the moon', 'moon', 1); await S.wait(1);
    await S.v('and the lesser light to rule the night:', 'Genesis 1:16');
    await S.touch('Sweep the sky with your finger. Make the stars', 'stars', 1);
    await S.v('he made the stars also.', 'Genesis 1:16');
    await S.n('Five words, for more stars than anyone has ever counted.');
    await S.v('And the evening and the morning were the fourth day.', 'Genesis 1:19'); await S.morning();
  } },
  { title: 'Every living thing', quest: 'Fill the sea, the sky and the land', ref: 'Genesis 1:20-31', async run(S) {
    S.world('lights'); S.card('The fifth day', 'Genesis 1:20'); await S.wait(3);
    await S.v('And God said, Let the waters bring forth abundantly the moving creature that hath life, and fowl that may fly above the earth in the open firmament of heaven.', 'Genesis 1:20');
    await S.touch('Touch the sea. Fill it with life', 'sea', 5);
    await S.touch('Touch the sky. Fill it with birds', 'air', 5);
    S.evening(); await S.v('And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.', 'Genesis 1:22'); await S.morning();
    await S.n('This morning the sea was empty. Go down now, and look.'); await S.explore('Explore the sea', 'Go on to the sixth day');
    S.card('The sixth day', 'Genesis 1:24'); await S.wait(2.6);
    await S.v('And God said, Let the earth bring forth the living creature after his kind, cattle, and creeping thing, and beast of the earth after his kind: and it was so.', 'Genesis 1:24');
    await S.touch('Touch the land. Bring forth the animals', 'beasts', 7);
    await S.n('Everything is ready. The table is laid, the lamps are lit, and the house is full of music. And still God is not finished.');
    await S.v('Let us make man in our image, after our likeness:', 'Genesis 1:26', 'God');
    await S.touch('Touch the land. Create man in his image', 'man', 1); await S.wait(2);
    await S.v('So God created man in his own image, in the image of God created he him; male and female created he them.', 'Genesis 1:27');
    await S.v('And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.', 'Genesis 1:28');
    await S.n('The first words people ever heard were a blessing. The whole earth was put into their hands, to care for as he would.');
    S.evening(); await S.v('And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day.', 'Genesis 1:31'); await S.morning();
  } },
  { title: 'The breath of life', quest: 'Find the places of light, and form the man', ref: 'Genesis 2:1-7', async run(S) {
    S.world('full'); S.card('The seventh day', 'Genesis 2:1'); await S.wait(3);
    await S.v('Thus the heavens and the earth were finished, and all the host of them.', 'Genesis 2:1');
    await S.v('And on the seventh day God ended his work which he had made; and he rested on the seventh day from all his work which he had made.', 'Genesis 2:2');
    await S.v('And God blessed the seventh day, and sanctified it:', 'Genesis 2:3');
    S.goal('Rest. There is nothing to touch now'); await S.wait(5); S.goal('');
    await S.n('He rested, and he looked at all of it. Seven places are marked with light. Go and find them.'); await S.explore('Find the seven places', 'Turn the page', 3);
    await S.n('Now the book turns back a page, and comes close, to show you how the man was made.');
    S.black(1, 1.6); await S.wait(1.8); S.world('dust'); S.black(0, 2.5);
    await S.v('But there went up a mist from the earth, and watered the whole face of the ground.', 'Genesis 2:6');
    await S.n('He spoke, and there was light. He spoke, and there were lions. But for this he did not only speak. He bent down.');
    await S.touch('Slide over the dust. Gather it and form the man', 'dust', 3);
    await S.v('And the LORD God formed man of the dust of the ground,', 'Genesis 2:7');
    await S.touch('Press and hold. Breathe into him', 'breath', 2.6);
    await S.v('and breathed into his nostrils the breath of life; and man became a living soul.', 'Genesis 2:7');
    S.rise(); await S.wait(2); await S.n('He opens his eyes. The first voice he ever hears is the voice of the One who made him.');
    S.black(1, 2.5); await S.wait(2.6);
  } },
];
