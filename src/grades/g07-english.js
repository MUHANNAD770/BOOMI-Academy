/* src/grades/g07-english.js — الصف السابع · اللغة الإنجليزية «WOW! Oman 7A / 7B»
   المصدر: Class Book WOW! Oman 7A + Activity Book (الفصل الأول a)، وClass Book Oman 7B (الفصل الثاني b، من نسخة مرفوعة على oman-school.com) — وزارة التعليم، سلطنة عُمان.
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
      values: ['Be a responsible traveller · مُسَافِرٌ مَسْؤُولٌ'] },
    { n: 4, sem: 2, bk: 'b', t: 'City life · حَيَاةُ الْمَدِينَةِ', ic: '1f3d9-fe0f', page: 10,
      ask: 'What makes a good city for visitors? How do you get around a big city?',
      goals: ['أُسَمِّي أَمَاكِنَ الْمَدِينَةِ وَوَسَائِلَ النَّقْلِ: monument, statue, fountain, roundabout, crossroads, traffic lights.', 'أَسْتَخْدِمُ used to لِلْمَاضِي الْمُعْتَادِ.', 'أَسْتَخْدِمُ الْمُضَارِعَ الْمُسْتَمِرَّ لِلْخُطَطِ وَالْمُضَارِعَ الْبَسِيطَ لِلْجَدَاوِلِ.', 'أَسْأَلُ عَنْ مَعْلُومَاتِ السَّفَرِ وَأَكْتُبُ مَقَالَةً عَنْ مَدِينَتِي.'],
      concepts: ['city tourism', 'travel and transport', 'used to', 'present continuous for future plans', 'present simple for timetables'],
      skills: ['reading an article', 'asking for travel information', 'writing an article about where you live'],
      values: ['Be a helpful guide in your city · أُرْشِدُ الزَّائِرَ بِلُطْفٍ'] },
    { n: 5, sem: 2, bk: 'b', t: 'Our future · مُسْتَقْبَلُنَا', ic: '1f393', page: 36,
      ask: 'What job would you like to do when you grow up?',
      goals: ['أُسَمِّي الْمِهَنَ وَأَحْدَاثَ الْحَيَاةِ: architect, journalist, inventor; get a degree, retire, start a business.', 'أَتَوَقَّعُ بِـ will وَبِـ might / may / could.', 'أَعْرِضُ الْمُسَاعَدَةَ وَأَقْبَلُهَا.', 'أَرْبِطُ الْأَفْكَارَ بِـ so وَ because.'],
      concepts: ['jobs', 'life events', 'will for predictions', 'might, may, could', 'so and because'],
      skills: ['reading a blog', 'offering help', 'writing a blog post'],
      values: ['Work hard for your dream · أَجْتَهِدُ لِحُلْمِي'] },
    { n: 6, sem: 2, bk: 'b', t: 'Let’s read · هَيَّا نَقْرَأُ', ic: '1f4d6', page: 62,
      ask: 'What type of book do you enjoy reading and why?',
      goals: ['أُسَمِّي أَنْوَاعَ الْكُتُبِ وَأَصِفُهَا بِصِفَاتٍ: biography, graphic novel, mystery story; tiny, gorgeous, secret.', 'أَنْقُلُ الْكَلَامَ بِالْكَلَامِ الْمَنْقُولِ.', 'أَسْتَخْدِمُ الْمَبْنِيَّ لِلْمَجْهُولِ فِي الْمُضَارِعِ وَالْمَاضِي.', 'أَكْتُبُ قِصَّةً بُولِيسِيَّةً بِعَلَامَاتِ الْحِوَارِ الصَّحِيحَةِ.'],
      concepts: ['types of books', 'adjectives', 'reported speech', 'present and past simple passive', 'speech punctuation'],
      skills: ['reading a detective story', 'talking about preferences', 'writing a detective story'],
      values: ['Read every day · أَقْرَأُ كُلَّ يَوْمٍ'] }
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
        { k: 'pick', t: 'Words ending in schwa /ə/', items: [['🎨', 'performer'], ['🎤', 'presenter'], ['📺', 'actor'], ['✍️', 'writer']] },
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
        { k: 'pick', t: 'Animals with scales', items: [['🐟', 'fish'], ['🐍', 'snake'], ['🐊', 'lizard'], ['🐊', 'crocodile']] }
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
        { k: 'pick', t: 'Things for a beach holiday', items: [['👟', 'flip-flops'], ['🧴', 'sun cream'], ['🌞', 'sunglasses'], ['🧢', 'a cap']] }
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
        { k: 'pick', t: 'Facts about the Haramain railway', items: [['🚆', '300 km an hour'], ['🕌', 'Makkah to Madinah'], ['📏', '450 kilometres'], ['📅', 'opened in 2018']] }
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
        { k: 'pick', t: 'Machines that need electricity', items: [['💡', 'lamp'], ['📺', 'radio'], ['🔋', 'kettle'], ['📱', 'phone']] }
      ],
      quiz: [
        ['A toaster turns electricity into ___.', ['heat', 'sound', 'water'], 'Science.'],
        ['A fan turns electricity into ___.', ['movement', 'light', 'heat only'], 'Science.'],
        ['A lamp gives us ___.', ['light', 'movement', 'sound'], 'Science.'],
        ['When it’s 9 a.m. in Muscat, it’s ___ in London.', ['5 a.m.', '1 p.m.', '9 p.m.'], 'Time zones.'],
        ['Shihab is wearing his dressing gown because ___.', ['it’s very early there', 'it’s hot', 'he is ill'], 'Learning Club.'],
        ['The four seasons are spring, summer, autumn and ___.', ['winter', 'rain', 'holiday'], 'Vocabulary.']
      ] },
    /* ============ Class Book 7B · Unit 4 ============ */
    { u: 4, t: 'City tourism · سِيَاحَةُ الْمُدُنِ', page: 11, ic: '1f3d9-fe0f',
      read: { t: 'Welcome to the city', p: ['A capital city is the most important city in a country, like Muscat in Oman. Many tourists visit capital cities. A backpacker travels cheaply with a bag on their back. A tour guide shows visitors around and tells them about the city.', 'At the tourist information centre, you can get maps and find accommodation (hotels and places to stay). Tourists go to see statues, monuments, fountains and clock towers, and they carry their luggage. If you lose something, you can go to the police station.'] },
      learn: ['Words: capital city · backpacker · tour guide · tourist information centre · accommodation · luggage · statue · monument · police station · fountain · tourist · clock tower.', 'People: backpacker, tour guide, tourist. Buildings: police station, tourist information centre.', 'Things tourists need: accommodation, luggage, maps.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['tour guide', 'shows visitors around a city'], ['accommodation', 'a place to stay'], ['luggage', 'bags and suitcases for a trip'], ['monument', 'a building to remember a person or event'], ['backpacker', 'travels cheaply with a bag on their back']] },
        { k: 'match', t: 'Person, building or thing?', fixed: ['person', 'building', 'thing'], pairs: [['tourist', 'person'], ['police station', 'building'], ['luggage', 'thing'], ['tour guide', 'person'], ['tourist information centre', 'building']] }
      ],
      quiz: [
        ['Muscat is the ___ of Oman.', ['capital city', 'clock tower', 'fountain'], 'Vocabulary.'],
        ['A ___ shows visitors around a city.', ['tour guide', 'backpacker', 'statue'], 'Vocabulary.'],
        ['Hotels are a type of ___.', ['accommodation', 'luggage', 'monument'], 'Vocabulary.'],
        ['You can get a free map at the ___.', ['tourist information centre', 'police station', 'fountain'], 'Places.'],
        ['Suitcases and bags are your ___.', ['luggage', 'accommodation', 'statue'], 'Vocabulary.'],
        ['Ruwi in Muscat has a famous ___ tower.', ['clock', 'fire', 'bus'], 'clock tower.']
      ] },
    { u: 4, t: 'used to · الْعَادَاتُ فِي الْمَاضِي', page: 13, ic: '23f0',
      read: { t: 'The Great Fire of London', p: ['Bayan visited The Monument in London. It is a tall tower with a gold ball at the top. It reminds people of the Great Fire of London in 1666. The fire started in a bakery and spread quickly because the houses were made of wood and were very close together.', 'Life was very different then. People didn’t use to have fire engines. They used to throw buckets of water over fires. There didn’t use to be a fire service, so neighbours used to help each other.'] },
      learn: ['used to + verb: a habit or state in the past that is not true now. They used to throw buckets of water.', 'Negative: didn’t use to (no d). We didn’t use to call firefighters.', 'Question: Did you use to …? — Yes, I did. / No, I didn’t.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'People|used|to|throw|buckets|of|water', 'People used to throw buckets of water'], ['رَتِّبْ', 'We|didn’t|use|to|have|fire|engines', 'We didn’t use to have fire engines']] },
        { k: 'match', t: 'Then → now', pairs: [['People used to carry water in buckets.', 'Now we have fire engines.'], ['Houses used to be made of wood.', 'Now many houses are made of stone and concrete.'], ['People used to travel by horse.', 'Now they travel by car and train.']] }
      ],
      quiz: [
        ['People ___ throw water over fires.', ['used to', 'use to', 'using to'], 'used to + verb.'],
        ['We didn’t ___ have a fire service.', ['use to', 'used to', 'uses to'], 'Negative: didn’t use to.'],
        ['___ you use to live in a small village?', ['Did', 'Do', 'Were'], 'Question with Did.'],
        ['The Great Fire of London started in a ___.', ['bakery', 'school', 'hotel'], 'The dialogue.'],
        ['The fire spread quickly because the houses were made of ___.', ['wood', 'stone', 'glass'], 'The dialogue.'],
        ['used to talks about ___.', ['past habits', 'future plans', 'timetables'], 'Grammar.']
      ] },
    { u: 4, t: 'Book club: A treasure hunt · Getting around · Plans and timetables', page: 16, ic: '1f9ed',
      read: { t: 'The city treasure hunt', p: ['Today’s Book Club text is a picture story with speech bubbles. Basil’s friends are doing a city treasure hunt. Dad drives through the city, but there is a big traffic jam and a fire engine can’t get through. They follow the clues past the roundabout, the railway station and the traffic lights to find the treasure.', 'Getting around a city: taxi, coach, lorry, fire engine; roundabout, crossroads, traffic lights, road sign, pavement, railway station, neighbourhood, traffic jam. We use the present continuous for plans: I’m meeting Saleh tomorrow. We use the present simple for timetables: The bus leaves at 9.30 a.m.'] },
      learn: ['Transport words: taxi · lorry · coach · fire engine · roundabout · crossroads · traffic lights · road sign · pavement · railway station · traffic jam · neighbourhood.', 'Future plans: present continuous — We’re doing a treasure hunt tomorrow.', 'Timetables: present simple — The train leaves at 10.36.'],
      acts: [
        { k: 'match', t: 'Plan or timetable?', fixed: ['plan', 'timetable'], pairs: [['I’m visiting my grandma on Friday.', 'plan'], ['The coach leaves at 7 a.m.', 'timetable'], ['We’re having a picnic tomorrow.', 'plan'], ['The museum opens at 9 o’clock.', 'timetable']] },
        { k: 'match', t: 'Word → meaning', pairs: [['pavement', 'the path for people next to a road'], ['roundabout', 'a round place where roads meet'], ['traffic jam', 'many cars that can’t move'], ['coach', 'a big comfortable bus for long trips'], ['crossroads', 'where two roads cross']] }
      ],
      quiz: [
        ['The train ___ at 10.36.', ['leaves', 'is leaving', 'leave'], 'Timetables: present simple.'],
        ['I ___ my friends tomorrow at 4 p.m.', ['am meeting', 'meet', 'met'], 'Plans: present continuous.'],
        ['We walk on the ___, not on the road.', ['pavement', 'roundabout', 'lorry'], 'Vocabulary.'],
        ['Red, yellow and green lights at a junction are ___.', ['traffic lights', 'road signs', 'fountains'], 'Vocabulary.'],
        ['A ___ carries heavy things on roads.', ['lorry', 'taxi', 'coach'], 'Vocabulary.'],
        ['The fire engine couldn’t get through because of a ___.', ['traffic jam', 'statue', 'fountain'], 'The story.']
      ] },
    { u: 4, t: 'Culture: Big city, small city · English in action: Travel information', page: 20, ic: '1f68c',
      read: { t: 'Tokyo and Djibouti City', p: ['Both Tokyo and Djibouti City are capital cities, but they are very different. About 37 million people live in Tokyo, but only about 623,000 people live in Djibouti City. Big cities have more transport and attractions; small cities are often quieter and easier to get around.', 'At a station, Anna asks for travel information: Excuse me, how much is a return ticket to Fez? What time is the next train? Is that a direct train or do I need to change? Which platform does it leave from? A single ticket is one way; a return ticket is there and back.'] },
      learn: ['Compare cities: population, transport, things to do, noise.', 'Ask for travel information: How much is a single / return ticket to …? What time is the next train? Which platform does it leave from?', 'direct train = no change · single = one way · return = there and back.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الْحِوَارَ', items: [['رَتِّبْ', 'Excuse me, how much is a return ticket to Fez?|That’ll be 300 dirhams.|What time is the next train?|It leaves at 10.36.', 'Excuse me, how much is a return ticket to Fez? That’ll be 300 dirhams. What time is the next train? It leaves at 10.36.']] },
        { k: 'match', t: 'Word → meaning', pairs: [['single ticket', 'one way only'], ['return ticket', 'there and back'], ['direct train', 'you don’t need to change'], ['platform', 'where you get on the train']] }
      ],
      quiz: [
        ['Which city has more people?', ['Tokyo', 'Djibouti City', 'They are the same.'], 'Culture.'],
        ['A ticket there and back is a ___ ticket.', ['return', 'single', 'direct'], 'English in action.'],
        ['___ platform does it leave from?', ['Which', 'Who', 'How'], 'Asking for information.'],
        ['A direct train means you ___ change.', ['don’t need to', 'must', 'always'], 'Vocabulary.'],
        ['Excuse me, ___ much is a ticket?', ['how', 'what', 'which'], 'How much …?'],
        ['Both Tokyo and Djibouti City are ___ cities.', ['capital', 'small', 'new'], 'Culture.']
      ] },
    { u: 4, t: 'Reading & writing: Green spaces in cities · An article', page: 24, ic: '1f4dd',
      read: { t: 'Parks in unusual places', p: ['Green spaces are very important for people who live in cities. There isn’t a lot of space in New York City, so people have put parks in new places, such as an old railway line above the streets. Now people can walk, relax and enjoy plants high above the traffic.', 'Reading tip: the first paragraph of an article often gives a useful summary. Writing an article about where you live: write a plan with questions (Where is it? What can you see and do? How do people travel? Why do you like it?), answer them in paragraphs, add interesting details, then read and check.'] },
      learn: ['The first paragraph of an article gives a summary.', 'Plan your article with questions; one paragraph for each idea.', 'Add a title, interesting facts and your opinion; check spelling and punctuation.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ خُطُوَاتِ كِتَابَةِ الْمَقَالَةِ', items: [['رَتِّبْ', 'Write a plan|Write your answers|Add more information|Read and check', 'Write a plan Write your answers Add more information Read and check']] },
        { k: 'draw', t: 'Draw your favourite place in your city and write three sentences about it.' }
      ],
      quiz: [
        ['Green spaces are important for people who live in ___.', ['cities', 'deserts', 'oceans'], 'The article.'],
        ['In New York, people put a park on an old ___.', ['railway line', 'ship', 'mountain'], 'The article.'],
        ['The ___ paragraph often gives a summary.', ['first', 'last', 'middle'], 'Reading tip.'],
        ['What should you do first when you write an article?', ['Write a plan.', 'Check spelling.', 'Draw pictures.'], 'How to write.'],
        ['Each new idea goes in a new ___.', ['paragraph', 'title', 'picture'], 'Writing.'],
        ['The last step is to ___.', ['read and check', 'write a plan', 'choose a title'], 'How to write.']
      ] },
    { u: 4, t: 'Graded readers: I Want to Be a Tour Guide · A New City, a New Experience', page: 28, ic: '1f4da',
      read: { t: 'Two city stories', p: ['Mali sees an old photo and asks, ‘Dad, did you use to be a tour guide?’ Dad used to tell tourists about Muscat. Mali studies guidebooks and then takes his parents on a special tour of Muscat, ending at Ruwi Clock Tower. He helps a backpacker find the bus to the airport. Dad says he could open his own tourist information centre one day!', 'Alice moved from London to Muscat. In London she used to walk to the railway station and catch a busy train. Now her mum drives her to school. She sees a fire engine, a lorry and orange and white taxis. At school a friendly girl helps her: some things are different, but you can find friendly people everywhere.'] },
      learn: ['Story 1: Mali learns about Muscat and becomes a tour guide for a day.', 'Story 2: Alice compares life in London and Muscat with used to.', 'Message: be helpful and welcoming to visitors and new people.'],
      acts: [
        { k: 'match', t: 'Character → fact', pairs: [['Mali', 'took his parents on a tour of Muscat'], ['Mali’s dad', 'used to be a tour guide'], ['Alice', 'moved from London to Muscat'], ['the backpacker', 'needed the bus to the airport']] },
        { k: 'match', t: 'London or Muscat? (Alice)', fixed: ['London', 'Muscat'], pairs: [['black taxis', 'London'], ['orange and white taxis', 'Muscat'], ['walked to the railway station', 'London'], ['mum drives her to school', 'Muscat']] }
      ],
      quiz: [
        ['Mali’s dad used to be a ___.', ['tour guide', 'pilot', 'dentist'], 'Graded reader 1.'],
        ['The tour finished at Ruwi ___.', ['Clock Tower', 'airport', 'school'], 'Graded reader 1.'],
        ['The A1 bus goes to the ___.', ['airport', 'beach', 'museum'], 'Graded reader 1.'],
        ['Alice moved from ___.', ['London', 'Fez', 'Tokyo'], 'Graded reader 2.'],
        ['Taxis in Muscat are ___.', ['orange and white', 'black', 'blue'], 'Graded reader 2.'],
        ['What does Alice learn?', ['You can find friendly people everywhere.', 'Muscat has no schools.', 'London is better.'], 'The message.']
      ] },
    /* ============ Unit 5 ============ */
    { u: 5, t: 'Jobs · الْمِهَنُ', page: 37, ic: '1f393',
      read: { t: 'What will you be?', p: ['An architect designs buildings. A journalist writes news. A novelist writes long stories. A game designer creates video games and a graphic designer makes pictures and logos on a computer. An inventor makes new things.', 'A dentist looks after our teeth and a hairdresser cuts hair. A manager runs a team or a business. A diver works under the water, a professional footballer plays for a team, and an electric vehicle technician repairs electric cars.'] },
      learn: ['Jobs: hairdresser · manager · dentist · game designer · inventor · architect · novelist · graphic designer · electric vehicle technician · diver · professional footballer · journalist.', 'Describe a job: An architect is a person who designs buildings.', 'Talk about skills: You need to be good at drawing / maths / swimming.'],
      acts: [
        { k: 'match', t: 'Job → what they do', pairs: [['architect', 'designs buildings'], ['journalist', 'writes news stories'], ['dentist', 'looks after teeth'], ['inventor', 'makes new things'], ['novelist', 'writes long stories']] },
        { k: 'match', t: 'Skill → job', pairs: [['good at swimming', 'diver'], ['good at computer art', 'graphic designer'], ['good at football', 'professional footballer'], ['good at fixing electric cars', 'electric vehicle technician']] }
      ],
      quiz: [
        ['A person who designs buildings is an ___.', ['architect', 'inventor', 'diver'], 'Vocabulary.'],
        ['A ___ looks after your teeth.', ['dentist', 'manager', 'journalist'], 'Vocabulary.'],
        ['A ___ writes novels.', ['novelist', 'hairdresser', 'diver'], 'Vocabulary.'],
        ['A ___ creates video games.', ['game designer', 'dentist', 'architect'], 'Vocabulary.'],
        ['A ___ runs a team or business.', ['manager', 'diver', 'novelist'], 'Vocabulary.'],
        ['A journalist is a person ___ writes news.', ['who', 'which', 'where'], 'who for people.']
      ] },
    { u: 5, t: 'will for predictions · التَّوَقُّعُ', page: 39, ic: '1f3af',
      read: { t: 'Frank’s future', p: ['Majid watches Frank play football. ‘I think you’ll be a brilliant footballer for one of the big teams!’ he says. Frank isn’t sure: ‘I don’t think that will happen.’ They talk about what they will do when they grow up.', 'We use will + verb to predict the future, often with I think / I don’t think. I think you’ll be a chef. I don’t think it will rain. Questions: What will you do when you grow up? Will you go to university? — Yes, I will. / No, I won’t.'] },
      learn: ['will + verb for predictions: You’ll be a great footballer.', 'Negative: won’t (= will not). I don’t think I’ll be a chef.', 'Question: What will you do when you grow up?'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|think|you’ll|be|a|brilliant|footballer', 'I think you’ll be a brilliant footballer'], ['رَتِّبْ', 'What|will|you|do|when|you|grow|up?', 'What will you do when you grow up?']] },
        { k: 'match', t: 'Question → answer', pairs: [['Will you go to university?', 'Yes, I will.'], ['Will it be easy?', 'No, it won’t.'], ['What will you be?', 'I think I’ll be a pilot.']] }
      ],
      quiz: [
        ['I think you ___ a great teacher.', ['will be', 'be', 'are being'], 'will + verb.'],
        ['won’t means ___.', ['will not', 'want not', 'was not'], 'Short form.'],
        ['What ___ you do when you grow up?', ['will', 'do', 'are'], 'Question.'],
        ['I don’t think it ___ rain tomorrow.', ['will', 'won’t', 'is'], 'I don’t think + will.'],
        ['Majid thinks Frank will be a brilliant ___.', ['footballer', 'chef', 'dentist'], 'The dialogue.'],
        ['We use will for ___.', ['predictions', 'past habits', 'timetables'], 'Grammar.']
      ] },
    { u: 5, t: 'Book club: A poem · Life events · might, may, could', page: 42, ic: '1f389',
      read: { t: 'My future life', p: ['Today’s Book Club text is a poem. Poems usually have verses, and in this poem each verse has four lines. The poem asks the reader questions about growing up and the future.', 'Life events: be born, go to school, grow up, learn a new language, get a degree, go to university, find a job, save money, move house, travel abroad, start a business, retire. When we are not sure, we use might, may or could + verb: I might get a good degree. I may save money. I could find a job as a teacher.'] },
      learn: ['Life events in order: be born → go to school → grow up → go to university → get a degree → find a job → retire.', 'might / may / could + verb = it is possible (not sure).', 'will = we are more sure.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَحْدَاثَ الْحَيَاةِ', words: 1, items: [['رَتِّبْ', 'be born|go to school|go to university|get a degree|find a job|retire', 'be born go to school go to university get a degree find a job retire']] },
        { k: 'match', t: 'Sure or not sure?', fixed: ['sure', 'not sure'], pairs: [['I will finish school.', 'sure'], ['I might travel abroad.', 'not sure'], ['I may start a business.', 'not sure'], ['I could learn Chinese.', 'not sure']] }
      ],
      quiz: [
        ['I ___ get a good degree. (not sure)', ['might', 'will', 'did'], 'might for possibility.'],
        ['After school, many people go to ___.', ['university', 'retire', 'born'], 'Life events.'],
        ['When you stop working because you are old, you ___.', ['retire', 'grow up', 'move house'], 'Vocabulary.'],
        ['To keep money for later is to ___ money.', ['save', 'spend', 'find'], 'Vocabulary.'],
        ['Poems usually have ___.', ['verses', 'chapters', 'tables'], 'Book club.'],
        ['could + verb here means ___.', ['it is possible', 'it happened', 'it is certain'], 'Grammar.']
      ] },
    { u: 5, t: 'Culture: Celebrating life events · English in action: Offering help', page: 46, ic: '1f381',
      read: { t: 'Special days', p: ['Around the world, people celebrate important life events: a new baby, the first day at school, graduation from university, a wedding and retirement. In Oman, families often gather, share food and visit relatives on happy occasions.', 'After a family gathering, the living room is messy. The girl offers to help: ‘Would you like a hand?’ ‘Let me help you.’ Mum accepts: ‘Yes, please! That would be great.’ We can also refuse politely: ‘No, thanks. I’m fine.’'] },
      learn: ['Life events people celebrate: birth, graduation, wedding, retirement.', 'Offering help: I’ll help you. · Let me help you. · Can I help you? · Would you like a hand? · Do you need any help?', 'Accepting: Yes, please! / That would be great. Refusing: No, thanks. I’m fine.'],
      acts: [
        { k: 'match', t: 'Offer or reply?', fixed: ['offer', 'reply'], pairs: [['Would you like a hand?', 'offer'], ['Yes, please! That would be great.', 'reply'], ['Let me help you.', 'offer'], ['No, thanks. I’m fine.', 'reply'], ['Do you need any help?', 'offer']] },
        { k: 'pick', t: 'Ways to help at home after a gathering', items: [['🧹', 'tidy the room'], ['🍽️', 'wash the dishes'], ['🤝', 'help Mum'], ['📦', 'put things away']] }
      ],
      quiz: [
        ['___ you like a hand?', ['Would', 'Will', 'Do'], 'Offering help.'],
        ['A polite way to accept help:', ['Yes, please! That would be great.', 'Go away.', 'I don’t know.'], 'Accepting.'],
        ['Finishing university is called ___.', ['graduation', 'retirement', 'birth'], 'Life events.'],
        ['Let me ___ you.', ['help', 'helping', 'to help'], 'Let me + verb.'],
        ['No, thanks. I’m ___.', ['fine', 'help', 'hand'], 'Refusing politely.'],
        ['Why should Mum sit down?', ['She is tired after the gathering.', 'She is late.', 'She is cooking.'], 'English in action.']
      ] },
    { u: 5, t: 'Reading & writing: A blog about robots · so and because', page: 50, ic: '1f916',
      read: { t: 'Just saying — Budoor’s blog', p: ['Budoor writes a blog: will robots do our jobs in the future? Some readers agree that robots can never take the place of people, because people are creative and kind. Others think robots will help us with dangerous or boring work, so people will have more time for other things.', 'Writing tip: we use so to show a result, with a comma before it: Robots are strong, so they can lift heavy things. We use because to give a reason, without a comma: Teachers are important because they understand students.'] },
      learn: ['A blog: a title, an opinion, reasons and readers’ comments.', 'so = result (comma before so).', 'because = reason (no comma).'],
      acts: [
        { k: 'match', t: 'so or because?', fixed: ['so', 'because'], pairs: [['It was raining, ___ we stayed at home.', 'so'], ['I was happy ___ I passed my test.', 'because'], ['Robots don’t get tired, ___ they can work all night.', 'so'], ['We need teachers ___ they help us learn.', 'because']] },
        { k: 'draw', t: 'Draw a robot of the future and write what it will do.' }
      ],
      quiz: [
        ['I was hungry, ___ I made a sandwich.', ['so', 'because', 'but'], 'so = result.'],
        ['She stayed at home ___ she was ill.', ['because', 'so', 'and'], 'because = reason.'],
        ['We put a comma before ___.', ['so', 'because', 'and always'], 'Writing tip.'],
        ['Thuriya thinks robots can never take the place of ___.', ['people', 'computers', 'cars'], 'The blog.'],
        ['A blog post usually gives the writer’s ___.', ['opinion', 'timetable', 'address'], 'Reading.'],
        ['Robots can help with ___ work.', ['dangerous', 'no', 'happy'], 'The blog.']
      ] },
    { u: 5, t: 'Graded readers: The Jobs Fair · Our Grandparents’ Attic', page: 54, ic: '1f4da',
      read: { t: 'Two future stories', p: ['At a school jobs fair, Arwa, Bushra and Samira meet an architect and a diver. Arwa tells Samira she will be an amazing architect because she draws well, and tells Bushra she will become a diver because she loves ocean animals. Then Arwa feels sad: what about her? Her friends say she is great at helping people discover their perfect jobs.', 'Harry and Alex help their grandparents clear the attic before they move house. They find old photos: when Grandpa started a tourism business, when Dad was born and went to school. The boys talk about their futures: Harry might start a business and travel abroad; Alex will go to university because he might become a game designer.'] },
      learn: ['Story 1 uses will for predictions: I think you’ll be an architect.', 'Story 2 uses might / may / could: I may learn a new language.', 'Message: everyone has special talents.'],
      acts: [
        { k: 'match', t: 'Character → future', pairs: [['Samira', 'architect'], ['Bushra', 'diver'], ['Alex', 'game designer'], ['Harry', 'start a business and travel']] },
        { k: 'match', t: 'Character → fact', pairs: [['Grandpa', 'was the manager of a tourism business'], ['Noora', 'is an architect at the fair'], ['Arwa', 'helps her friends find their jobs']] }
      ],
      quiz: [
        ['Samira is good at ___.', ['drawing', 'swimming', 'football'], 'Graded reader 1.'],
        ['Bushra loves ___.', ['ocean animals', 'cars', 'robots'], 'Graded reader 1.'],
        ['Why is Arwa sad at first?', ['She doesn’t know her future job.', 'She lost her bag.', 'She is ill.'], 'Graded reader 1.'],
        ['The boys clear out their grandparents’ ___.', ['attic', 'garden', 'car'], 'Graded reader 2.'],
        ['Alex wants to be a ___.', ['game designer', 'diver', 'dentist'], 'Graded reader 2.'],
        ['Grandpa was the ___ of a tourism business.', ['manager', 'diver', 'novelist'], 'Graded reader 2.']
      ] },
    /* ============ Unit 6 ============ */
    { u: 6, t: 'Types of books · أَنْوَاعُ الْكُتُبِ', page: 63, ic: '1f4d6',
      read: { t: 'What are you reading?', p: ['A biography is the true story of a person’s life. A graphic novel tells a story in pictures and speech bubbles. A recipe book teaches cooking. Science fiction is about the future, space and technology. Drama is written to be acted.', 'An adventure story is full of exciting journeys. Poetry uses verses. A mystery story and a detective story have a puzzle to solve. A horror story is frightening, a fantasy story has magic, and a classic novel is an old, famous book that people still read.'] },
      learn: ['Books: fantasy story · graphic novel · recipe book · biography · science fiction · drama · adventure story · poetry · mystery story · horror story · classic novel · detective story.', 'Fiction (made up) vs non-fiction (true): biography and recipe book are non-fiction.', 'Talk about books: My favourite type of book is … because …'],
      acts: [
        { k: 'match', t: 'Book → description', pairs: [['biography', 'the true story of a person’s life'], ['graphic novel', 'a story told in pictures'], ['recipe book', 'teaches you how to cook'], ['science fiction', 'about space and the future'], ['detective story', 'someone solves a crime']] },
        { k: 'match', t: 'Fiction or non-fiction?', fixed: ['fiction', 'non-fiction'], pairs: [['fantasy story', 'fiction'], ['biography', 'non-fiction'], ['recipe book', 'non-fiction'], ['adventure story', 'fiction']] }
      ],
      quiz: [
        ['A true story of a person’s life is a ___.', ['biography', 'fantasy story', 'drama'], 'Vocabulary.'],
        ['A story told in pictures and speech bubbles is a ___.', ['graphic novel', 'recipe book', 'poem'], 'Vocabulary.'],
        ['A book with magic and dragons is a ___ story.', ['fantasy', 'detective', 'recipe'], 'Vocabulary.'],
        ['You learn to cook from a ___.', ['recipe book', 'biography', 'mystery story'], 'Vocabulary.'],
        ['A ___ story is frightening.', ['horror', 'recipe', 'biography'], 'Vocabulary.'],
        ['Which is non-fiction?', ['biography', 'science fiction', 'fantasy story'], 'True or made up.']
      ] },
    { u: 6, t: 'Reported speech: statements · الْكَلَامُ الْمَنْقُولُ', page: 65, ic: '1f4ac',
      read: { t: 'The book survey', p: ['Bayan has the results of the school book survey. Over 100 students answered. ‘Everyone said that they enjoyed reading,’ she tells Emily. ‘Muna told me that graphic novels were her favourite type of book.’', 'In reported speech, the verb usually moves one step back into the past: “I enjoy reading.” → She said that she enjoyed reading. “It is my favourite book.” → He told me that it was his favourite book. We use say (that) …, and tell + person (that) ….'] },
      learn: ['Present → past: “I like poetry.” → She said (that) she liked poetry.', 'is / are → was / were: “It is great.” → He said it was great.', 'say that … · tell someone that … (tell needs a person).'],
      acts: [
        { k: 'match', t: 'Direct → reported', pairs: [['“I enjoy reading.”', 'She said that she enjoyed reading.'], ['“It is my favourite book.”', 'He said that it was his favourite book.'], ['“We like comics.”', 'They said that they liked comics.'], ['“I am tired.”', 'He said that he was tired.']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'She|told|me|that|it|was|her|favourite|book', 'She told me that it was her favourite book']] }
      ],
      quiz: [
        ['“I like mysteries.” → She said that she ___ mysteries.', ['liked', 'likes', 'like'], 'One step back.'],
        ['“It is exciting.” → He said that it ___ exciting.', ['was', 'is', 'were'], 'is → was.'],
        ['She ___ me that she enjoyed the book.', ['told', 'said', 'says'], 'tell + person.'],
        ['They ___ that they were happy.', ['said', 'told', 'tell'], 'say that …'],
        ['How many students answered the survey?', ['over 100', '10', '1,000'], 'The dialogue.'],
        ['In reported speech, present tense usually becomes ___.', ['past', 'future', 'present continuous'], 'Grammar.']
      ] },
    { u: 6, t: 'Book club: A mystery story · Describing adjectives · The passive', page: 68, ic: '1f3f0',
      read: { t: 'Suspense!', p: ['Today’s Book Club text is a mystery story. A good mystery has a lot of suspense, which means you want to read to the end. A question is asked at the start and answered at the end. Describing adjectives help us imagine the place: a tiny key, a dark corridor, an empty room, steep stairs, a strange noise, a gorgeous garden, a terrible storm, a secret door, a huge castle, a bright light.', 'The passive focuses on the thing, not the person who does the action. Present simple passive: The castle is visited by many tourists every year. Past simple passive: The castle was built a long time ago. Form: am / is / are or was / were + past participle.'] },
      learn: ['Adjectives: tiny · dark · empty · steep · strange · gorgeous · terrible · secret · huge · bright · popular · charming.', 'Present passive: is / are + past participle — It is visited every year.', 'Past passive: was / were + past participle — It was built in 1650.'],
      acts: [
        { k: 'match', t: 'Opposites', pairs: [['tiny', 'huge'], ['dark', 'bright'], ['empty', 'full'], ['gorgeous', 'terrible']] },
        { k: 'match', t: 'Active → passive', pairs: [['Many tourists visit the castle.', 'The castle is visited by many tourists.'], ['They built the fort long ago.', 'The fort was built long ago.'], ['People read this book everywhere.', 'This book is read everywhere.']] }
      ],
      quiz: [
        ['The castle ___ a long time ago.', ['was built', 'is built', 'built'], 'Past passive.'],
        ['The museum ___ by thousands of people every year.', ['is visited', 'was visited', 'visits'], 'Present passive.'],
        ['Very small = ___.', ['tiny', 'huge', 'steep'], 'Adjectives.'],
        ['A room with nothing in it is ___.', ['empty', 'bright', 'popular'], 'Adjectives.'],
        ['Suspense makes you want to ___.', ['read to the end', 'stop reading', 'sleep'], 'Mystery stories.'],
        ['Passive form: was / were + ___.', ['past participle', '-ing', 'base verb'], 'Grammar.']
      ] },
    { u: 6, t: 'Culture: Famous mysteries · English in action: Talking about preferences', page: 72, ic: '2753',
      read: { t: 'Unsolved!', p: ['People love mysteries because they make us think and ask questions. Some famous mysteries are about places, strange objects or events that nobody can explain completely. Students choose a mystery, find out about the place, and discuss possible answers to explain it.', 'Ryan and Lewis talk about books and films. ‘Do you prefer reading a book or watching a film, Lewis?’ ‘I prefer reading books. The pictures we see in our heads are better.’ We can agree (Me too! / I agree.) or disagree politely (I see what you mean, but …).'] },
      learn: ['Preferences: Do you prefer … or …? · I prefer … to … · I’d rather …', 'Agree: Me too! · I agree. · So do I.', 'Disagree politely: I see what you mean, but … · I’m not sure about that.'],
      acts: [
        { k: 'match', t: 'Agree or disagree?', fixed: ['agree', 'disagree'], pairs: [['Me too!', 'agree'], ['I see what you mean, but I prefer films.', 'disagree'], ['So do I.', 'agree'], ['I’m not sure about that.', 'disagree']] },
        { k: 'order', t: 'أُرَتِّبُ السُّؤَالَ', items: [['رَتِّبْ', 'Do|you|prefer|reading|a|book|or|watching|a|film?', 'Do you prefer reading a book or watching a film?']] }
      ],
      quiz: [
        ['Do you ___ books or films?', ['prefer', 'agree', 'tell'], 'Preferences.'],
        ['Who prefers reading?', ['Lewis', 'Ryan', 'Nobody'], 'English in action.'],
        ['A polite way to disagree:', ['I see what you mean, but …', 'You are wrong!', 'No way!'], 'Disagreeing.'],
        ['I like mysteries. — ___', ['So do I.', 'So I do.', 'I do so.'], 'Agreeing.'],
        ['I prefer books ___ films.', ['to', 'than', 'from'], 'prefer … to …'],
        ['Why do people like mysteries?', ['They make us think.', 'They are short.', 'They are boring.'], 'Culture.']
      ] },
    { u: 6, t: 'Reading & writing: A detective story · Punctuation for speech', page: 76, ic: '1f50d',
      read: { t: 'The red-headed man', p: ['In a classic detective story, Mr Wilson, a man with red hair, had a small shop in London. His new assistant spent a lot of time in the cellar. Mr Wilson was offered strange, easy work far from his shop. The detective noticed the clues and discovered that the assistant was digging a tunnel to a bank!', 'Writing a good detective story: a crime or mystery at the start, a clever detective, clues and suspects, and the answer at the end. Punctuation for speech: put the words spoken inside quotation marks, use a comma before the closing mark, and start a new line for each speaker. ‘Where were you last night?’ he asked.'] },
      learn: ['Detective story: crime → clues → suspects → solution.', 'Speech: ‘Where were you?’ he asked. · ‘I was at home,’ she said.', 'New speaker = new line.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَجْزَاءَ الْقِصَّةِ الْبُولِيسِيَّةِ', words: 1, items: [['رَتِّبْ', 'a crime happens|the detective finds clues|the detective talks to suspects|the mystery is solved', 'a crime happens the detective finds clues the detective talks to suspects the mystery is solved']] },
        { k: 'match', t: 'Correct punctuation?', fixed: ['correct', 'wrong'], pairs: [['‘I was at home,’ she said.', 'correct'], ['I was at home she said.', 'wrong'], ['‘Where were you?’ he asked.', 'correct'], ['‘Where were you he asked?’', 'wrong']] }
      ],
      quiz: [
        ['Mr Wilson had ___ hair.', ['red', 'black', 'no'], 'The story.'],
        ['The assistant was digging a tunnel to a ___.', ['bank', 'school', 'park'], 'The story.'],
        ['We put spoken words inside ___.', ['quotation marks', 'brackets', 'full stops'], 'Punctuation.'],
        ['For each new speaker, start a new ___.', ['line', 'book', 'chapter'], 'Writing tip.'],
        ['Small pieces of information that help solve a mystery are ___.', ['clues', 'verses', 'recipes'], 'Vocabulary.'],
        ['Where does the solution usually come?', ['at the end', 'at the start', 'in the title'], 'Detective stories.']
      ] },
    { u: 6, t: 'Graded readers: The Summer Reading Challenge · The Detective House', page: 80, ic: '1f4da',
      read: { t: 'Two reading stories', p: ['The library holds a Summer Reading Challenge: read six books in six weeks. Bushra says biographies are terrible and plans to read graphic novels, fantasy and mystery stories. Hanan disagrees: biographies are really interesting, and one was given an award last year. In the end both girls enjoy each other’s favourite books.', 'After reading a detective story, a class visits a modern house that was built for mysteries. ‘This house is visited by many people,’ Mr Nasser says. ‘Today some precious jewellery is missing!’ Abdullah and Faisal look for clues in an empty cabinet and around the house until they solve the mystery.'] },
      learn: ['Story 1 uses reported speech: The librarian said that we had to read six books.', 'Story 2 uses the passive: The house was built for mysteries.', 'Message: try new types of books and work together.'],
      acts: [
        { k: 'match', t: 'Character → fact', pairs: [['Hanan', 'thinks biographies are interesting'], ['Bushra', 'likes graphic novels and fantasy'], ['Mr Nasser', 'tells the boys about the missing jewellery'], ['Abdullah and Faisal', 'look for clues in the house']] },
        { k: 'pick', t: 'Books in Bushra’s challenge plan', items: [['📚', 'two graphic novels'], ['✨', 'two fantasy stories'], ['🔍', 'two mystery stories'], ['📖', 'six books in six weeks']] }
      ],
      quiz: [
        ['The challenge is to read six books in ___ weeks.', ['six', 'two', 'ten'], 'Graded reader 1.'],
        ['Who thinks biographies are interesting?', ['Hanan', 'Bushra', 'the librarian'], 'Graded reader 1.'],
        ['The biography ___ an award last year.', ['was given', 'gives', 'is giving'], 'Passive.'],
        ['What is missing in the house?', ['precious jewellery', 'a book', 'a key'], 'Graded reader 2.'],
        ['The house was built for ___.', ['mysteries', 'tourists only', 'cars'], 'Graded reader 2.'],
        ['The boys first look in an empty ___.', ['cabinet', 'car', 'garden'], 'Graded reader 2.']
      ] },
    { u: 6, t: 'WOW! Learning Club 2: Tourist tips · Science: Comparing and contrasting', page: 88, ic: '1f4a1',
      read: { t: 'Compare like a scientist', p: ['In the Learning Club, students write tourist tips for their city: If you visit my city, you must see the old fort and try the local food. Sara, Maryam and Eliza play roles at the weekend: a tourist, a photographer and a tour guide, and they make suggestions: Why don’t we …? Let’s …', 'Think like a scientist: how can we compare and contrast things? We can use a T-chart: two columns, one for each thing, with the same topics in the same order (location, population, climate, transport). Samar compares two mountain cities in South America, such as La Rinconada, writing about location first, then population and climate.'] },
      learn: ['Tourist tips: You must see … · Don’t miss … · Try …', 'Suggestions: Why don’t we …? · Let’s … · How about …?', 'A T-chart compares two things side by side, topic by topic.'],
      acts: [
        { k: 'match', t: 'Geography word → meaning', pairs: [['population', 'how many people live in a place'], ['climate', 'the usual weather of a place'], ['peak', 'the top of a mountain'], ['glacier', 'a huge, slow river of ice'], ['slope', 'the side of a hill or mountain']] },
        { k: 'draw', t: 'Make a T-chart comparing two cities in Oman (location, population, climate, transport).' }
      ],
      quiz: [
        ['A T-chart has ___ columns.', ['two', 'four', 'ten'], 'Think like a scientist.'],
        ['How many people live in a place = ___.', ['population', 'climate', 'location'], 'Vocabulary.'],
        ['The top of a mountain is the ___.', ['peak', 'foot', 'slope'], 'Vocabulary.'],
        ['The bottom of a mountain is the ___.', ['foot', 'peak', 'glacier'], 'Vocabulary.'],
        ['___ don’t we visit the museum?', ['Why', 'What', 'Who'], 'Suggestions.'],
        ['When we compare, we look for things that are the same and ___.', ['different', 'bigger', 'older'], 'Compare and contrast.']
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
    source: 'Class Books WOW! Oman 7A and 7B with Activity Book — Ministry of Education, Sultanate of Oman'
  };
})();
