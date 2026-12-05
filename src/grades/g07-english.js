/* src/grades/g07-english.js — الصف السابع · اللغة الإنجليزية «WOW! Oman 7A»
   المصدر: Class Book WOW! Oman 7A + Activity Book (الفصل الأول a)، وزارة التعليم – سلطنة عُمان.
   ملاحظات النقل: tools/grades/g07/english/notes.md
   المعرّف = g07-en-<رمز الكتاب>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Entertainment · التَّرْفِيهُ', ic: '1f3af', page: 10,
      ask: 'Have you ever seen actors, singers or clowns at the theatre, the cinema or the stadium?',
      goals: ['أُسَمِّي وَظَائِفَ التَّرْفِيهِ: presenter, comedian, puppeteer, stunt performer, costume designer.', 'أَسْتَخْدِمُ الْمُضَارِعَ التَّامَّ مَعَ for وَ since.', 'أُسَمِّي أَمَاكِنَ التَّرْفِيهِ، وَأَسْتَخْدِمُ الْمُضَارِعَ الْمُسْتَمِرَّ لِلْخُطَطِ الْمُسْتَقْبَلِيَّةِ.', 'أَشْتَرِي تَذَاكِرَ، وَأَكْتُبُ إِعْلَانًا لِمَكَانٍ تَرْفِيهِيٍّ.'],
      concepts: ['entertainment jobs', 'present perfect + for / since', 'places of entertainment', 'present continuous for future arrangements', 'schwa /ə/'],
      skills: ['reading a diary', 'buying tickets', 'writing an advert'],
      values: ['Respect every job · أَحْتَرِمُ كُلَّ مِهْنَةٍ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Awesome animals · حَيَوَانَاتٌ مُدْهِشَةٌ', ic: '1f985', page: 40,
      ask: 'Do you know these animals and the parts of their bodies?',
      goals: ['أُسَمِّي أَجْزَاءَ أَجْسَامِ الْحَيَوَانَاتِ: beak, whiskers, antennae, spines, scales, flippers.', 'أَسْتَنْتِجُ بِـ must / might / could / can’t.', 'أَسْتَخْدِمُ الْجُمْلَةَ الشَّرْطِيَّةَ الْأُولَى: If you…, you’ll….', 'أُعَبِّرُ عَمَّا أُحِبُّ وَأَكْرَهُ، وَأَكْتُبُ مِلَفَّ حَقَائِقَ عَنْ حَيَوَانٍ.'],
      concepts: ['animal body parts', 'modals of deduction', 'animal actions', 'first conditional', 'it’s / its'],
      skills: ['reading a folk tale', 'saying what you like and dislike', 'writing a fact file'],
      values: ['Protect wildlife · أَحْمِي الْحَيَاةَ الْفِطْرِيَّةَ'] },
    { n: 3, sem: 1, bk: 'a', t: 'Travel · السَّفَرُ', ic: '1f5fa-fe0f', page: 66,
      ask: 'Do you like going away? How do you travel and what do you take with you?',
      goals: ['أُسَمِّي أَغْرَاضَ السَّفَرِ: passport, guidebook, charger, suitcase, washbag.', 'أُمَيِّزُ going to (خُطَّةٌ) وَ will (قَرَارٌ فَوْرِيٌّ).', 'أَسْتَخْدِمُ أَفْعَالَ السَّفَرِ وَالْمُضَارِعَ الْبَسِيطَ لِلْجَدَاوِلِ الزَّمَنِيَّةِ.', 'أَكْتُبُ رِسَالَةً رَسْمِيَّةً عَنْ رِحْلَةٍ.'],
      concepts: ['travel items', 'going to vs will', 'travel verbs', 'present simple for timetables', 'formal letters'],
      skills: ['reading a science fiction story', 'talking about plans', 'writing a formal letter'],
      values: ['Be a responsible traveller · مُسَافِرٌ مَسْؤُولٌ'] }
  ];

  const L = [
    /* ============ Class Book 7A · Unit 1 ============ */
    { u: 1, t: 'Welcome: The WOW! Magazine team · فَرِيقُ الْمَجَلَّةِ', page: 10, ic: '1f4d6',
      read: { t: 'About us', p: ['Hi, I’m Bayan. I’m thirteen and I like wearing sports clothes. I love travelling with my parents and eating food from different countries. Majid loves entertainment and Frank is a great clown and puppeteer!', 'Emily lives in Oman. She doesn’t usually wear a long coat because it isn’t cold enough here. Together we write the WOW! Magazine. Write to us and tell us what topics you want to read about!'] },
      learn: ['Talk about yourself: I’m thirteen. I have brown hair. I like… My favourite thing is…', 'Present perfect for experiences: I’ve travelled a lot. Have you ever been to…?', 'Magazine sections: Welcome · Book Club · Culture · Over to you!'],
      acts: [
        { k: 'match', t: 'Person → fact · الشَّخْصُ ← الْمَعْلُومَةُ', pairs: [['Bayan', 'likes wearing sports clothes'], ['Majid', 'loves entertainment'], ['Frank', 'is a clown and puppeteer'], ['Emily', 'doesn’t usually wear a long coat']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I’ve|travelled|a|lot|with|my|parents', 'I’ve travelled a lot with my parents']] }
      ],
      quiz: [
        ['Bayan is ___ years old.', ['thirteen', 'ten', 'sixteen'], 'About us.'],
        ['Why doesn’t Emily usually wear a long coat?', ['It isn’t cold enough in Oman.', 'She doesn’t have one.', 'She doesn’t like coats.'], 'Reading.'],
        ['I ___ travelled a lot.', ['’ve', '’m', '’d'], 'Present perfect: have + past participle.'],
        ['___ you ever eaten Egyptian food?', ['Have', 'Did', 'Are'], 'Present perfect question.'],
        ['Frank is a great ___.', ['clown', 'doctor', 'pilot'], 'Unit 1 preview.'],
        ['The magazine is called ___.', ['WOW!', 'FUN!', 'GO!'], 'World of Wonder.']
      ] },
    { u: 1, t: 'Entertainment jobs · وَظَائِفُ التَّرْفِيهِ', page: 15, ic: '1f3af',
      read: { t: 'Who makes the show?', p: ['A presenter talks to the audience on TV. A comedian tells jokes and a clown does funny things to make us laugh. A puppeteer moves puppets with strings or hands.', 'Behind the scenes, a writer writes the story, a costume designer makes the clothes, a make-up artist changes actors’ faces, a sound editor works on sounds and an animator makes cartoons move. A stunt performer does dangerous actions safely.'] },
      learn: ['Jobs: presenter · performer · comedian · clown · puppeteer · sound editor · stunt performer · animator · writer · costume designer · make-up artist · musician.', 'On stage: performer, comedian, clown, puppeteer · Behind the scenes: writer, animator, sound editor.', 'Describe jobs with who: A puppeteer is a person who moves puppets.'],
      acts: [
        { k: 'match', t: 'Job → what they do', pairs: [['puppeteer', 'moves puppets'], ['comedian', 'tells jokes'], ['animator', 'makes cartoons move'], ['costume designer', 'makes clothes for shows'], ['stunt performer', 'does dangerous actions']] },
        { k: 'match', t: 'On stage or behind the scenes?', fixed: ['on stage', 'behind the scenes'], pairs: [['clown', 'on stage'], ['sound editor', 'behind the scenes'], ['performer', 'on stage'], ['writer', 'behind the scenes'], ['comedian', 'on stage']] }
      ],
      quiz: [
        ['A person who tells jokes is a ___.', ['comedian', 'writer', 'animator'], 'Vocabulary.'],
        ['A ___ makes cartoons move.', ['animator', 'puppeteer', 'presenter'], 'Vocabulary.'],
        ['A ___ does dangerous actions in films.', ['stunt performer', 'sound editor', 'costume designer'], 'Vocabulary.'],
        ['Who works on the sounds in a film?', ['sound editor', 'clown', 'presenter'], 'Behind the scenes.'],
        ['A presenter is a person ___ talks to the audience.', ['who', 'which', 'where'], 'who for people.'],
        ['Which job makes clothes for actors?', ['costume designer', 'make-up artist', 'writer'], 'Vocabulary.']
      ] },
    { u: 1, t: 'Present perfect: for and since · الْمُضَارِعُ التَّامُّ', page: 17, ic: '23f0',
      read: { t: 'How long have you been a puppeteer?', p: ['Majid: I like your costume, Frank. Frank: Thanks! I’ve had it for a long time. It’s a bit small now.', 'Majid: How long have you been a puppeteer? Frank: Since I was eight. My uncle has been a comedian for ten years, but he hasn’t performed since last summer.'] },
      learn: ['Present perfect: have / has + past participle — for actions that started in the past and continue now.', 'for + a period of time: for ten years, for two hours, for a long time.', 'since + a point in time: since 2020, since I was eight, since lunchtime · Question: How long have you…?'],
      acts: [
        { k: 'match', t: 'for or since?', fixed: ['for', 'since'], pairs: [['___ two weeks', 'for'], ['___ Monday', 'since'], ['___ I was six', 'since'], ['___ a long time', 'for'], ['___ 2019', 'since']] },
        { k: 'order', t: 'أُرَتِّبُ السُّؤَالَ', items: [['رَتِّبْ', 'How|long|have|you|been|a|puppeteer?', 'How long have you been a puppeteer?']] }
      ],
      quiz: [
        ['Frank has been a puppeteer ___ he was eight.', ['since', 'for', 'ago'], 'A point in time.'],
        ['My uncle has been a comedian ___ ten years.', ['for', 'since', 'ago'], 'A period of time.'],
        ['I ___ had this costume for a long time.', ['have', 'has', 'am'], 'I + have.'],
        ['She ___ lived in Muscat since 2018.', ['has', 'have', 'is'], 'She + has.'],
        ['___ long have you known Majid?', ['How', 'What', 'Where'], 'How long…?'],
        ['He hasn’t ___ since last summer.', ['performed', 'perform', 'performing'], 'Past participle.']
      ] },
    { u: 1, t: 'Book club: A diary · Places to go · Future arrangements', page: 20, ic: '1f4c5',
      read: { t: 'Our holiday in Muscat (a diary)', p: ['Saturday 5th May — We arrived in Muscat this morning! We went to the science museum and the planetarium. The younger children fell asleep in the taxi on the way back.', 'Tomorrow we’re visiting Al-Qurum park. Tonight we’re going to the cinema, and on Tuesday we’re flying home. I can’t wait!'] },
      learn: ['A diary: dates at the beginning of each part, first person (I, my, we), the writer’s feelings.', 'Places: soft play centre · science museum · 3D cinema · art gallery · planetarium · circus · aquarium · bowling alley · ice rink · theme park · adventure playground · safari park.', 'Present continuous for fixed future plans: We’re visiting the park tomorrow.'],
      acts: [
        { k: 'match', t: 'Place → what you can see or do', pairs: [['planetarium', 'stars and planets'], ['aquarium', 'fish and sea animals'], ['ice rink', 'skating'], ['art gallery', 'paintings and sculptures'], ['bowling alley', 'knocking down pins']] },
        { k: 'match', t: 'Time → arrangement', pairs: [['Tomorrow', 'we’re visiting Al-Qurum park'], ['Tonight', 'we’re going to the cinema'], ['On Tuesday', 'we’re flying home']] },
        { k: 'draw', t: 'Write a diary page about a day out. Use dates, I/we and your feelings.' }
      ],
      quiz: [
        ['A diary is written in the ___ person.', ['first', 'third', 'second'], 'I, my, we.'],
        ['You can see stars and planets at a ___.', ['planetarium', 'bowling alley', 'circus'], 'Vocabulary.'],
        ['We ___ the cinema tonight.', ['’re going to', '’ve gone to', 'go to yesterday'], 'Future arrangement.'],
        ['You can see sharks at an ___.', ['aquarium', 'ice rink', 'art gallery'], 'Vocabulary.'],
        ['On Tuesday we ___ home.', ['’re flying', 'flew', 'have flown'], 'Present continuous for the future.'],
        ['Each part of a diary begins with a ___.', ['date', 'chapter title', 'question'], 'Diary features.']
      ] },
    { u: 1, t: 'Culture · English in action: Buying tickets · Schwa /ə/', page: 24, ic: '1f3ab',
      read: { t: 'Can I have four tickets, please?', p: ['Performers around the world: Chinese acrobats, Indian puppet shows, Omani folk dancers, street performers in Europe…', 'Ticket seller: Hello, can I help you? Boy: Can I have four tickets, please? Seller: Adults or children? Boy: One adult and three children, please. Seller: That’s twelve rials. Boy: Here you are. Seller: Thank you. Enjoy the play!'] },
      learn: ['Buying tickets: Can I have…, please? · Adults or children? · One adult and three children. · How much is it? · Here you are.', 'Schwa /ə/: the weak sound in unstressed endings — performer, presenter, doctor, actor.', 'Project: make a poster for a performance — use exclamation marks for interesting information and bullet points for dates and times.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الْحِوَارَ', items: [['رَتِّبْ', 'Can|I|have|four|tickets,|please?', 'Can I have four tickets, please?']] },
        { k: 'pick', t: 'Words ending in schwa /ə/', items: [['🎭', 'performer'], ['🎤', 'presenter'], ['🎬', 'actor'], ['✍️', 'writer']] },
        { k: 'draw', t: 'Make a poster for a performance in your town. Use ! and bullet points.' }
      ],
      quiz: [
        ['___ I have two tickets, please?', ['Can', 'Do', 'Am'], 'Polite request.'],
        ['“Adults or children?” — “___”', ['One adult and two children.', 'Yes, please.', 'At six o’clock.'], 'English in action.'],
        ['“Here you ___.”', ['are', 'is', 'go to'], 'Giving money.'],
        ['The ending of “performer” has a ___ sound.', ['schwa /ə/', 'long /iː/', 'silent'], 'Pronunciation.'],
        ['On a poster, use ___ for interesting information.', ['exclamation marks', 'question marks', 'commas only'], 'Project tip.'],
        ['On a poster, use ___ for dates and times.', ['bullet points', 'long paragraphs', 'brackets'], 'Project tip.']
      ] },
    { u: 1, t: 'Reading & writing: Adverts for attractions · الْإِعْلَانُ', page: 28, ic: '1f4dd',
      read: { t: 'Jungle Jump Adventure Playground', p: ['Come to Jungle Jump — the biggest adventure playground in town! Climb, slide and swing in our jungle world. Open every day from 9 a.m. to 8 p.m.', 'Tickets: children 2 rials, adults 1 rial. Buy online or at the gate. Relax in our café while the children play!'] },
      learn: ['Reading tip: look at different parts of an advert (title, times, prices) to find information quickly.', 'How to write an advert: a catchy name, exciting adjectives (amazing, biggest), opening times, prices, how to buy tickets.', 'Use imperatives: Come to… · Try our… · Book now!'],
      acts: [
        { k: 'match', t: 'Question → part of the advert', pairs: [['What is it called?', 'the title'], ['When is it open?', 'opening times'], ['How much is it?', 'prices'], ['How do I buy tickets?', 'online or at the gate']] },
        { k: 'draw', t: 'Write an advert for an attraction: name, activities, times, prices and how to buy tickets.' }
      ],
      quiz: [
        ['To find the price quickly, look at the ___.', ['tickets section', 'title only', 'pictures only'], 'Reading tip.'],
        ['“Come to Jungle Jump!” is an ___.', ['imperative', 'question', 'negative'], 'Adverts use imperatives.'],
        ['Children’s tickets cost ___.', ['2 rials', '1 rial', '5 rials'], 'The advert.'],
        ['Good adverts use ___ adjectives.', ['exciting', 'boring', 'no'], 'Writing tip.'],
        ['The playground opens at ___.', ['9 a.m.', '8 a.m.', '10 p.m.'], 'Opening times.'],
        ['Which is NOT usually in an advert?', ['the writer’s diary', 'prices', 'opening times'], 'Features.']
      ] },
    { u: 1, t: 'Graded readers: An entertainment tour · Backstage', page: 32, ic: '1f4da',
      read: { t: 'A fun day out', p: ['Faisal and Hazim are best friends. Their teacher, Mr Talal, takes the class on an entertainment tour: the science museum, an art gallery and the gift shop. Hazim takes lots of photos — but on the bus he can’t find his camera! Faisal smiles: he has it safe in his bag.', 'Samar and Basma go backstage after a school show. They meet a performer who has wanted to perform for many years, a costume designer who has loved costumes since she was small, and a make-up artist with a lion’s face!'] },
      learn: ['Story language: They’ve been excited since breakfast time. We’re meeting our guide at ten.', 'Characters can have dreams: I’ve wanted to be a costume designer since I was small.', 'Before reading: look at the pictures and guess what happens.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَحْدَاثَ الْقِصَّةِ', items: [['رَتِّبْ', 'science museum|art gallery|gift shop|bus back to school', 'science museum art gallery gift shop bus back to school']], words: 1 },
        { k: 'match', t: 'Who said it?', pairs: [['“I understand how hot-air balloons fly now.”', 'Hazim'], ['“We’re catching the bus back at four.”', 'Mr Talal'], ['“A lion! What is that doing here?”', 'Samar']] }
      ],
      quiz: [
        ['Faisal and Hazim are ___.', ['best friends', 'brothers', 'teachers'], 'Graded reader 1.'],
        ['Who lost his camera?', ['Hazim', 'Faisal', 'Mr Talal'], 'Graded reader 1.'],
        ['Where was the camera?', ['in Faisal’s bag', 'in the museum', 'on the bus seat'], 'The ending.'],
        ['Samar and Basma go ___ after the show.', ['backstage', 'home', 'to a café'], 'Graded reader 2.'],
        ['The costume designer has wanted this job ___ she was small.', ['since', 'for', 'ago'], 'Present perfect.'],
        ['The “lion” was really ___.', ['a make-up artist', 'a real lion', 'a puppet'], 'Graded reader 2.']
      ] },
    /* ============ Unit 2 ============ */
    { u: 2, t: 'Animal body parts · أَجْزَاءُ جِسْمِ الْحَيَوَانِ', page: 41, ic: '1f985',
      read: { t: 'Amazing bodies', p: ['A camel stores fat in its hump. A cat feels its way with its whiskers. A hedgehog protects itself with spines, and a fish swims with fins and is covered in scales.', 'An eagle catches food with sharp claws and tears it with its beak. A turtle swims with flippers, an ant feels with its antennae and an oryx has long horns.'] },
      learn: ['Body parts: beak · tongue · hump · whiskers · antennae · spines · scales · fin · paws · claws · flippers · horns.', 'Describe animals: It has… · It uses its… to… · It doesn’t have…', 'Guessing game: It’s got four paws and long whiskers. What is it?'],
      acts: [
        { k: 'match', t: 'Animal → body part', pairs: [['camel', 'hump'], ['hedgehog', 'spines'], ['turtle', 'flippers'], ['ant', 'antennae'], ['oryx', 'horns'], ['eagle', 'beak']] },
        { k: 'pick', t: 'Animals with scales', items: [['🐟', 'fish'], ['🐍', 'snake'], ['🦎', 'lizard'], ['🐊', 'crocodile']] }
      ],
      quiz: [
        ['A camel has a ___ on its back.', ['hump', 'fin', 'beak'], 'Vocabulary.'],
        ['A cat has long ___ on its face.', ['whiskers', 'horns', 'flippers'], 'Vocabulary.'],
        ['A hedgehog is covered in ___.', ['spines', 'scales', 'feathers'], 'Vocabulary.'],
        ['Fish swim with their ___.', ['fins', 'paws', 'antennae'], 'Vocabulary.'],
        ['An eagle has a sharp ___.', ['beak', 'hump', 'fin'], 'Vocabulary.'],
        ['Insects feel things with their ___.', ['antennae', 'claws', 'horns'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Modals of deduction: must, might, could, can’t · الِاسْتِنْتَاجُ', page: 43, ic: '1f50d',
      read: { t: 'What can it be?', p: ['Emily: I love this place. There might be some frogs, snails and bees. Nawal: Hey! There’s something over there! Bayan: It might be a bear with long claws!', 'Emily: It can’t be a bear — it’s too small. It could be a bird… no, it has spines. It must be a hedgehog!'] },
      learn: ['must = I’m sure it’s true: It must be a hedgehog (it has spines).', 'might / could = it’s possible: It might be a bird.', 'can’t = I’m sure it’s not true: It can’t be a bear (it’s too small) · Use the base verb after modals: must be, might have.'],
      acts: [
        { k: 'match', t: 'Sentence → reason', pairs: [['It can’t be a snake.', 'It has legs.'], ['It must be a hedgehog.', 'It has spines.'], ['It could be a bird.', 'It has a beak.'], ['It can’t be a fish.', 'It isn’t in water.']] },
        { k: 'match', t: 'How sure are you?', fixed: ['sure: yes', 'possible', 'sure: no'], pairs: [['It must be a cat.', 'sure: yes'], ['It might be a frog.', 'possible'], ['It can’t be an elephant.', 'sure: no'], ['It could be a bee.', 'possible']] }
      ],
      quiz: [
        ['It has spines. It ___ be a hedgehog.', ['must', 'can’t', 'might not'], 'I’m sure.'],
        ['It’s very small. It ___ be a bear.', ['can’t', 'must', 'could'], 'Impossible.'],
        ['I’m not sure. It ___ be a frog.', ['might', 'must', 'can’t'], 'Possible.'],
        ['After “must”, we use ___.', ['the base verb', 'verb + -ing', 'to + verb'], 'must be.'],
        ['It could ___ a bird.', ['be', 'is', 'being'], 'Base verb.'],
        ['“It can’t be a fish” means ___.', ['I’m sure it isn’t a fish', 'maybe it’s a fish', 'it’s a fish'], 'Meaning.']
      ] },
    { u: 2, t: 'Book club: A folk tale · Animal actions · First conditional', page: 46, ic: '1f987',
      read: { t: 'The bat and the two groups', p: ['Long ago, the birds and the animals had a fight. The bat wanted to be with the winners. When the birds were winning, he said: “I have wings — I’m a bird!” When the animals were winning, he said: “I have teeth — I’m an animal!”', 'The animals said: “If you join us, you’ll be with the best animals.” But when the fight ended, nobody trusted the bat. Now he hides in caves in the day and only flies away at night.'] },
      learn: ['A folk tale: an old story that teaches an important lesson.', 'Animal actions: bite · sting · roar · fight · dive · dig · hide · lay eggs · curl up · fly away · run away · die.', 'First conditional: If + present simple, will + verb — If you come with us, you’ll be safe.'],
      acts: [
        { k: 'match', t: 'Animal → action', pairs: [['bee', 'sting'], ['lion', 'roar'], ['hedgehog', 'curl up'], ['penguin', 'dive'], ['turtle', 'lay eggs'], ['rabbit', 'dig']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ الشَّرْطِيَّةَ', items: [['رَتِّبْ', 'If|you|touch|it,|it’ll|bite|you', 'If you touch it, it’ll bite you']] }
      ],
      quiz: [
        ['A folk tale is an ___ story.', ['old', 'new', 'true'], 'Book club.'],
        ['Folk tales ___.', ['teach important things', 'are science reports', 'have no lesson'], 'Genre.'],
        ['If you come with us, you ___ be safe.', ['’ll', '’d', 'are'], 'First conditional.'],
        ['If it ___, we’ll stay at home.', ['rains', 'will rain', 'rained'], 'If + present simple.'],
        ['A bee can ___ you.', ['sting', 'roar', 'dive'], 'Animal actions.'],
        ['A hedgehog ___ when it’s scared.', ['curls up', 'roars', 'flies away'], 'Animal actions.']
      ] },
    { u: 2, t: 'Culture: National animals · English in action: likes and dislikes', page: 50, ic: '1f30d',
      read: { t: 'Do you like spiders?', p: ['Many countries have a national animal. Oman’s is the Arabian oryx, a white antelope with long straight horns that can live for weeks without drinking water. Australia’s is the kangaroo and India’s is the tiger.', 'Girl: Do you like spiders? Boy: No, I don’t. I can’t stand them! What about you? Girl: I don’t mind them. I really like snakes, though! Boy: Snakes? I’m scared of them!'] },
      learn: ['Likes and dislikes: I love… · I really like… · I don’t mind… · I don’t like… · I can’t stand… · I’m scared of…', 'National animals: Oman — Arabian oryx · India — tiger · Australia — kangaroo.', 'Pronunciation: stressed syllables are louder and longer — ANimal, ELephant, kanGAroo.'],
      acts: [
        { k: 'match', t: 'Country → national animal', pairs: [['Oman', 'Arabian oryx'], ['India', 'tiger'], ['Australia', 'kangaroo'], ['China', 'giant panda']] },
        { k: 'order', words: 1, t: 'From love to hate', items: [['رَتِّبْ', 'I love|I like|I don’t mind|I don’t like|I can’t stand', 'I love I like I don’t mind I don’t like I can’t stand']] }
      ],
      quiz: [
        ['Oman’s national animal is the ___.', ['Arabian oryx', 'camel', 'falcon'], 'Culture.'],
        ['“I can’t stand them” means ___.', ['I really don’t like them', 'I love them', 'I don’t mind them'], 'Meaning.'],
        ['“I don’t mind” means ___.', ['it’s OK for me', 'I hate it', 'I love it'], 'Meaning.'],
        ['I’m scared ___ snakes.', ['of', 'at', 'with'], 'Preposition.'],
        ['The kangaroo is the national animal of ___.', ['Australia', 'India', 'Oman'], 'Culture.'],
        ['The Arabian oryx can live for weeks without ___.', ['water', 'sleep', 'sun'], 'Culture.']
      ] },
    { u: 2, t: 'Reading & writing: Fact files · it’s and its', page: 54, ic: '1f4dd',
      read: { t: 'Fact file: The elephant', p: ['Name: African elephant · Home: grasslands and forests in Africa · Food: grass, leaves and fruit · Size: up to 4 metres tall.', 'Amazing fact: It uses its very long nose (trunk) to breathe, drink and pick things up. It’s the biggest land animal in the world!'] },
      learn: ['A fact file has headings: name, home, food, size, amazing fact.', 'it’s = it is / it has: It’s very big. It’s got big ears.', 'its = possession: It uses its trunk to drink.'],
      acts: [
        { k: 'match', t: 'it’s or its?', fixed: ['it’s', 'its'], pairs: [['___ the biggest land animal.', 'it’s'], ['It uses ___ trunk to drink.', 'its'], ['___ got big ears.', 'it’s'], ['The bird opens ___ beak.', 'its'], ['___ very fast.', 'it’s']] },
        { k: 'draw', t: 'Write a fact file about an Omani animal: name, home, food, size and an amazing fact.' }
      ],
      quiz: [
        ['___ the biggest land animal.', ['It’s', 'Its', 'It'], 'it’s = it is.'],
        ['The cat cleans ___ paws.', ['its', 'it’s', 'it is'], 'Possession.'],
        ['“It’s got long horns” = It ___ got long horns.', ['has', 'is', 'was'], 'it’s = it has.'],
        ['A fact file uses ___.', ['headings', 'a story plot', 'dialogue'], 'Text type.'],
        ['An elephant uses its ___ to drink.', ['trunk', 'tail', 'ears'], 'Reading.'],
        ['Which heading tells you where it lives?', ['Home', 'Food', 'Size'], 'Fact file.']
      ] },
    { u: 2, t: 'Graded readers: Desert safari · The nature hunt', page: 58, ic: '1f42a',
      read: { t: 'If you look up, you’ll see…', p: ['Khalid and his family are on a desert safari. “If you look up, you’ll see an eagle with a large beak and sharp claws,” says the guide. They see Arabian gazelles with long horns, a scorpion — and then a rare Arabian leopard! It roars and runs to the truck. “It must be hungry,” says the guide, and quickly throws it some meat.', 'Sabah and Noora are on a nature hunt. They must find animals with antennae, spines, fins and scales. They find fish in a lake and a hedgehog that curls up — and at the end, a beetle on the bus window!'] },
      learn: ['First conditional in stories: If we go into the trees, we’ll find more animals.', 'Deduction: It must be hungry. They could be Arabian gazelles.', 'Omani desert animals: Arabian leopard · Arabian gazelle · scorpion · eagle.'],
      acts: [
        { k: 'order', words: 1, t: 'أُرَتِّبُ أَحْدَاثَ السَّفَارِي', items: [['رَتِّبْ', 'an eagle|gazelles|a scorpion|an Arabian leopard', 'an eagle gazelles a scorpion an Arabian leopard']] },
        { k: 'match', t: 'Nature hunt: body part → animal they found', pairs: [['fins and scales', 'fish'], ['spines', 'hedgehog'], ['antennae', 'beetle']] }
      ],
      quiz: [
        ['Khalid’s family are on a ___ safari.', ['desert', 'jungle', 'sea'], 'Graded reader 1.'],
        ['The rare animal they see is an Arabian ___.', ['leopard', 'lion', 'bear'], 'Graded reader 1.'],
        ['“It ___ be hungry,” says the guide.', ['must', 'can’t', 'mustn’t'], 'Deduction.'],
        ['The hedgehog ___ when they find it.', ['curls up', 'flies away', 'dives'], 'Graded reader 2.'],
        ['The last animal the girls find is a ___.', ['beetle', 'fish', 'cat'], 'Graded reader 2.'],
        ['If you find all the animals, you ___ a prize.', ['’ll win', 'won', 'winning'], 'First conditional.']
      ] },
    /* ============ Unit 3 ============ */
    { u: 3, t: 'Travel items · أَغْرَاضُ السَّفَرِ', page: 67, ic: '1f5fa-fe0f',
      read: { t: 'What’s in your suitcase?', p: ['Frank loves holidays. In his washbag he packs a toothbrush and soap. For a beach holiday he takes flip-flops; for a rainy city he takes a raincoat and an umbrella.', 'He never forgets his passport, a guidebook about the place, his phone charger, some medicine and a small pillow for the plane.'] },
      learn: ['Travel items: passport · guidebook · charger · suitcase · raincoat · medicine · umbrella · flip-flops · pillow · washbag · toothbrush · soap.', 'You can wear: raincoat, flip-flops · In your washbag: toothbrush, soap.', 'Advice: You should take… · Don’t forget your…'],
      acts: [
        { k: 'match', t: 'Item → why you need it', pairs: [['passport', 'to travel to another country'], ['charger', 'for your phone battery'], ['guidebook', 'to learn about the place'], ['umbrella', 'when it rains'], ['pillow', 'to sleep on the plane']] },
        { k: 'pick', t: 'Things for a beach holiday', items: [['🩴', 'flip-flops'], ['🧴', 'sun cream'], ['🕶️', 'sunglasses'], ['🧢', 'a cap']] }
      ],
      quiz: [
        ['You need a ___ to visit another country.', ['passport', 'pillow', 'washbag'], 'Vocabulary.'],
        ['Your toothbrush goes in your ___.', ['washbag', 'guidebook', 'charger'], 'Vocabulary.'],
        ['A ___ tells you about places to visit.', ['guidebook', 'suitcase', 'raincoat'], 'Vocabulary.'],
        ['When it rains, take an ___.', ['umbrella', 'flip-flops', 'pillow'], 'Vocabulary.'],
        ['My phone is dead. Where’s my ___?', ['charger', 'soap', 'passport'], 'Vocabulary.'],
        ['You wear ___ on the beach.', ['flip-flops', 'a raincoat', 'a washbag'], 'Vocabulary.']
      ] },
    { u: 3, t: 'going to vs will · الْخُطَّةُ وَالْقَرَارُ الْفَوْرِيُّ', page: 69, ic: '1f6a2',
      read: { t: 'Are you ready for our trip?', p: ['Frank: Are you ready for our trip, Majid? I’m going to take a small rucksack with my camera, my wallet and some water. Majid: Good idea. I’ll take a small bag, too.', 'Frank: In my suitcase I’m going to take sweatshirts and jeans. We’re going to visit London! Majid: Oh, I forgot! I’ll get some sweets for the plane!'] },
      learn: ['going to + verb = a plan you made before: I’m going to visit London.', 'will (’ll) + verb = a decision you make now: Good idea! I’ll take one, too.', 'Negatives and questions: I’m not going to… / Are you going to…? / I won’t…'],
      acts: [
        { k: 'match', t: 'Plan or instant decision?', fixed: ['plan (going to)', 'decision now (will)'], pairs: [['We’re going to visit London next month.', 'plan (going to)'], ['It’s cold! I’ll close the window.', 'decision now (will)'], ['I’m going to pack tonight.', 'plan (going to)'], ['Good idea! I’ll take a pillow, too.', 'decision now (will)']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I’m|going|to|take|a|small|rucksack', 'I’m going to take a small rucksack']] }
      ],
      quiz: [
        ['We ___ visit London. We booked the tickets last week.', ['are going to', '’ll', 'will to'], 'A plan.'],
        ['The phone is ringing! I ___ answer it.', ['’ll', '’m going to', 'am'], 'Instant decision.'],
        ['“Good idea! I ___ take a pillow, too.”', ['’ll', 'going to', 'am'], 'Decision now.'],
        ['___ you going to travel by plane?', ['Are', 'Will', 'Do'], 'Question with going to.'],
        ['I ___ going to take a raincoat.', ['’m not', 'won’t', 'don’t'], 'Negative.'],
        ['After “will” we use ___.', ['the base verb', 'verb + -ing', 'to + verb'], 'will take.']
      ] },
    { u: 3, t: 'Book club: Science fiction · Travel verbs · Timetables', page: 72, ic: '1f319',
      read: { t: 'Holiday on the Moon', p: ['It’s the year 2150. The children are going on holiday to the Moon! “The flight leaves in ten minutes,” says Dad. They take a seat, the rocket takes off, and three days later it lands on the Moon.', 'They explore craters and jump very high. But they miss their friends and their home. “When do we return to Earth?” asks the boy. “We leave tomorrow,” says Mum.'] },
      learn: ['Science fiction: usually in the future, often in a different world, with amazing technology.', 'Travel verbs: pack your suitcase · go on a journey · travel by train · catch a bus · get on · get off · take off · land · arrive · leave · explore · take a seat.', 'Present simple for timetables: The flight leaves at 6. We arrive in three days.'],
      acts: [
        { k: 'match', t: 'Opposites', pairs: [['get on', 'get off'], ['take off', 'land'], ['arrive', 'leave']] },
        { k: 'order', t: 'أُرَتِّبُ مَرَاحِلَ الرِّحْلَةِ', items: [['رَتِّبْ', 'pack|arrive|board|land|explore', 'pack arrive board land explore']] },
        { k: 'draw', t: 'Write another short science fiction holiday: where do you go in the year 2200?' }
      ],
      quiz: [
        ['Science fiction stories are usually set in the ___.', ['future', 'past', 'Stone Age'], 'Genre.'],
        ['The opposite of “take off” is ___.', ['land', 'leave', 'explore'], 'Travel verbs.'],
        ['The flight ___ in ten minutes.', ['leaves', 'is leave', 'leaving'], 'Present simple for timetables.'],
        ['We ___ the bus at the bus stop.', ['catch', 'land', 'explore'], 'Collocation.'],
        ['On the Moon the children ___ craters.', ['explore', 'catch', 'pack'], 'Book club.'],
        ['“Please ___ a seat,” says the flight attendant.', ['take', 'make', 'do'], 'Collocation.']
      ] },
    { u: 3, t: 'Culture: Famous railways · English in action: Talking about plans', page: 76, ic: '1f68c',
      read: { t: 'Fast trains and holiday plans', p: ['The Haramain High-Speed Railway in Saudi Arabia runs between Makkah and Madinah and stops at Jeddah. Trains travel at 300 kilometres an hour on the 450-kilometre line, which opened in 2018.', 'Helen: I can’t wait for the summer holidays! Katy: What are you going to do? Helen: We’re going to visit my cousins. Katy: How are you going to travel? Helen: By car — I don’t like long car journeys, but I love travelling by coach!'] },
      learn: ['Plans questions: What are you going to do? · Where are you going to stay? · How are you going to travel? · Who are you going to go with?', 'Pronunciation: in questions with going to, the important words (what, do, where, stay) are said most clearly.', 'Project: research a famous railway — length, time, cities and interesting facts.'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['What are you going to do?', 'Visit my cousins.'], ['How are you going to travel?', 'By train.'], ['Where are you going to stay?', 'In a hotel.'], ['Who are you going to go with?', 'My family.']] },
        { k: 'pick', t: 'Facts about the Haramain railway', items: [['🚄', '300 km an hour'], ['🕋', 'Makkah to Madinah'], ['📏', '450 kilometres'], ['📅', 'opened in 2018']] }
      ],
      quiz: [
        ['The Haramain railway runs between Makkah and ___.', ['Madinah', 'Muscat', 'Riyadh'], 'Culture.'],
        ['The trains travel at ___ km an hour.', ['300', '100', '30'], 'Culture.'],
        ['The line opened in ___.', ['2018', '1990', '2025'], 'Culture.'],
        ['“How are you going to travel?” — “___”', ['By coach.', 'With my cousins.', 'For two weeks.'], 'English in action.'],
        ['“Who are you going to go with?” — “___”', ['My family.', 'By car.', 'In August.'], 'English in action.'],
        ['In questions, the ___ words are said most clearly.', ['important', 'small', 'last'], 'Pronunciation.']
      ] },
    { u: 3, t: 'Reading & writing: Trip information · A formal letter', page: 80, ic: '1f4e7',
      read: { t: 'Dear Parents…', p: ['Dear Parents, We are now ready to send you information about the school trip to Nizwa. We are going to leave school at 7 a.m. on Thursday and travel by coach. Students are going to visit the fort and the souq.', 'Please make sure your child brings water, a hat and a packed lunch. We look forward to seeing you at the school gate at 5 p.m. Yours, Mr Saif'] },
      learn: ['Formal: Dear… · We are now ready to send you information… · We look forward to seeing you soon. · Yours,', 'Informal: Hi… · Here’s some information… · See you soon! · From,', 'Trip information: where, when, how you travel, what to bring, return time.'],
      acts: [
        { k: 'match', t: 'Formal or informal?', fixed: ['formal', 'informal'], pairs: [['Dear Parents,', 'formal'], ['Hi Sara!', 'informal'], ['We look forward to seeing you.', 'formal'], ['See you soon!', 'informal'], ['Yours,', 'formal']] },
        { k: 'draw', t: 'Write a formal letter to parents about a class trip: where, when, how, what to bring.' }
      ],
      quiz: [
        ['A formal letter begins with ___.', ['Dear…', 'Hi…', 'Hey!'], 'Writing tip.'],
        ['A formal letter ends with ___.', ['Yours,', 'See ya!', 'Bye!'], 'Writing tip.'],
        ['The students are going to travel by ___.', ['coach', 'plane', 'boat'], 'Reading.'],
        ['The trip is to ___.', ['Nizwa', 'Salalah', 'Sur'], 'Reading.'],
        ['“We look forward to ___ you.”', ['seeing', 'see', 'saw'], 'look forward to + -ing.'],
        ['Which is informal?', ['Here’s some information…', 'We are now ready to send you information…', 'Yours,'], 'Register.']
      ] },
    { u: 3, t: 'Graded readers: Train to Edinburgh · Flight to Doha', page: 84, ic: '1f6a2',
      read: { t: 'Journeys and surprises', p: ['Brian and Jack are travelling by train to Edinburgh. Suddenly the train stops next to a field — there are cows on the track! Jack’s tablet has no more battery, so Brian makes up a game. Soon all the passengers are playing it. “When we arrive, nobody will want to get off!” says Jack.', 'Amani is at the airport waiting for her flight to Doha to visit her cousins. She meets a friendly girl, Muna, who is visiting her grandparents. They sit in the same row, and the next day Amani sees Muna again in a famous market in Doha!'] },
      learn: ['going to for plans: I’m going to visit my cousins. What are you going to buy?', 'will for predictions: Nobody will want to get off the train!', 'Airport words: gate · boarding pass · flight attendant · row · take off.'],
      acts: [
        { k: 'match', t: 'Character → journey', pairs: [['Brian and Jack', 'a train to Edinburgh'], ['Amani', 'a flight to Doha'], ['Muna', 'visiting her grandparents']] },
        { k: 'order', words: 1, t: 'At the airport · أُرَتِّبُ', items: [['رَتِّبْ', 'check in|show your boarding pass|take a seat|take off', 'check in show your boarding pass take a seat take off']] }
      ],
      quiz: [
        ['Why does the train stop?', ['There are cows on the track.', 'It has no fuel.', 'It’s raining.'], 'Graded reader 1.'],
        ['Jack’s tablet has no more ___.', ['battery', 'games', 'screen'], 'Graded reader 1.'],
        ['Amani is going to Doha to visit her ___.', ['cousins', 'teacher', 'uncle only'], 'Graded reader 2.'],
        ['Amani and Muna sit in the same ___.', ['row', 'car', 'train'], 'Graded reader 2.'],
        ['You show your boarding pass at the ___.', ['gate', 'beach', 'market'], 'Airport words.'],
        ['“Nobody ___ want to get off!”', ['will', 'is going', 'does'], 'Prediction.']
      ] },
    { u: 3, t: 'WOW! Learning Club: Time zones · Science: Types of energy', page: 92, ic: '1f4a1',
      read: { t: 'What time is it there?', p: ['When it is 9 a.m. in Muscat, it is 5 a.m. in London and 1 p.m. in Beijing. Faisal calls his friend Shihab in another country — Shihab is still in his dressing gown because it is very early there! Different countries also have different seasons at the same time.', 'Science: some machines turn energy from electricity into heat and movement. A toaster turns electrical energy into heat; a fan turns it into movement; a lamp turns it into light. We can show this in an energy diagram.'] },
      learn: ['Months and seasons: spring, summer, autumn, winter · time difference: Muscat is 4 hours ahead of London.', 'Energy types: electrical · heat · light · sound · movement.', 'Energy diagram: electricity → toaster → heat · electricity → fan → movement.'],
      acts: [
        { k: 'match', t: 'Machine → energy it gives', pairs: [['toaster', 'heat'], ['fan', 'movement'], ['lamp', 'light'], ['radio', 'sound']] },
        { k: 'pick', t: 'Machines that need electricity', items: [['💡', 'lamp'], ['📻', 'radio'], ['🔌', 'kettle'], ['📱', 'phone']] }
      ],
      quiz: [
        ['A toaster turns electricity into ___.', ['heat', 'sound', 'water'], 'Science.'],
        ['A fan turns electricity into ___.', ['movement', 'light', 'heat only'], 'Science.'],
        ['A lamp gives us ___.', ['light', 'movement', 'sound'], 'Science.'],
        ['When it’s 9 a.m. in Muscat, it’s ___ in London.', ['5 a.m.', '1 p.m.', '9 p.m.'], 'Time zones.'],
        ['Shihab is wearing his dressing gown because ___.', ['it’s very early there', 'it’s hot', 'he is ill'], 'Learning Club.'],
        ['The four seasons are spring, summer, autumn and ___.', ['winter', 'rain', 'holiday'], 'Vocabulary.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g07-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g07/english'] = {
    grade: 7, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Class Book WOW! Oman 7A with Activity Book — Ministry of Education, Sultanate of Oman'
  };
})();
