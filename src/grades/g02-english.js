/* src/grades/g02-english.js — الصف الثاني · اللغة الإنجليزية «Team Together Oman 2A / 2B»
   المصدر: كتابا الطالب Class Book 2A و2B وكتابا النشاط وكتابا Sounds and Spelling 2A و2B، وزارة التربية والتعليم – سلطنة عُمان.
   النصوص (القصص والأناشيد ونصوص الثقافة والحوارات) منقولة من الكتب (ملاحظات النقل: tools/grades/g02/english/notes-2a-2b.md).
   «Welcome» دُمج في الوحدة الأولى، و«Atomic's Learning Club» (Language booster + CLIL) دُمج درسًا أخيرًا في الوحدة التي يليها.
   المعرّف = g02-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick (اختيار حر) · match (مطابقة) · order (ترتيب كلمات) · draw (رسم وكتابة) */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Look at my toys! · انْظُرْ إِلَى أَلْعَابِي', ic: '1f9f8', page: 10,
      ask: 'What’s this? Is it a swing? Can I play with you?',
      goals: ['أُحَيِّي وَأُعَرِّفُ بِنَفْسِي وَعُمُرِي، وَأَعُدُّ مِنْ 1 إِلَى 10، وَأُسَمِّي عَشَرَةَ أَلْوَانٍ.', 'أُسَمِّي الْأَلْعَابَ: car, plane, puzzle, yo-yo, building set, doll, action figure, robot, teddy, dinosaur · kite, bike, slide, scooter, ball, swing.', 'أَسْأَلُ وَأُجِيبُ: What’s this? It’s a car. / It’s an action figure. · Is it a swing? Yes, it is. / No, it isn’t.', 'أَطْلُبُ اللَّعِبَ: Can I play with it, please?', 'أَقْرَأُ الْأَصْوَاتَ: ai, oa, ie, a-e.'],
      concepts: ['toys', 'a / an', 'yes / no questions'],
      skills: ['speaking', 'listening', 'phonics'],
      values: ['Be creative · أَكُونُ مُبْدِعًا', 'Sharing your toys · أُشَارِكُ أَلْعَابِي'] },
    { n: 2, sem: 1, bk: 'a', t: 'Where’s my pen? · أَيْنَ قَلَمِي؟', ic: '1f392', page: 26,
      ask: 'This is my pencil case. Where’s the pencil?',
      goals: ['أُسَمِّي: bag, book, pencil case, pen, pencil, crayon, ruler, pencil sharpener, eraser, scissors · shelf, cupboard, computer, desk, chair, table.', 'أُمَيِّزُ: This is my … / These are my …', 'أَصِفُ الْمَكَانَ: It’s in / on / under the desk.', 'أَسْتَعِيرُ: Can I borrow it, please?', 'أَقْرَأُ الْأَصْوَاتَ: or, ng, oo.'],
      concepts: ['classroom objects', 'this / these', 'in / on / under'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Be tidy · أَكُونُ مُرَتَّبًا'] },
    { n: 3, sem: 1, bk: 'a', t: 'Move your body! · حَرِّكْ جِسْمَكَ', ic: '1f938', page: 40,
      ask: 'I’ve got two arms. Can you touch your toes?',
      goals: ['أُسَمِّي: head, face, tummy, arms, hands, fingers, legs, knees, feet, toes.', 'أَصِفُ جِسْمِي: I’ve got one face. I’ve got ten toes.', 'أُعْطِي أَوَامِرَ: move, bend, stretch, touch, stamp, clap — Touch your head!', 'أَمْدَحُ: What a cool picture!', 'أَقْرَأُ الْأَصْوَاتَ: ou, oi, ue, i-e.'],
      concepts: ['the body', 'I’ve got', 'imperatives'],
      skills: ['speaking', 'moving', 'phonics'],
      values: ['Do exercise · أُمَارِسُ الرِّيَاضَةَ'] },
    { n: 4, sem: 1, bk: 'a', t: 'Meet my family · تَعَرَّفْ عَلَى أُسْرَتِي', ic: '1f475', page: 50,
      ask: 'Who’s this? What has she got?',
      goals: ['أُسَمِّي: grandma, grandad, mum, dad, uncle, aunt, brother, sister, me, cousin.', 'أَصِفُ الْوَجْهَ: hair, mouth, nose, eyes, ears · fair, brown, red, black.', 'أَسْأَلُ وَأَصِفُ: Who’s this? It’s my uncle. He’s got blue eyes. She’s got brown hair.', 'أُعَرِّفُ بِغَيْرِي: This is my sister. Her name’s Jane. — Nice to meet you.', 'أَقْرَأُ الْأَصْوَاتَ: ee, er, ar, o-e.'],
      concepts: ['family', 'face', 'he’s got / she’s got', 'his / her'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Love your family · أُحِبُّ أُسْرَتِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'See the animals! · شَاهِدِ الْحَيَوَانَاتِ', ic: '1f99c', page: 10,
      ask: 'What are these? It’s got a long tail. Is it a dog?',
      goals: ['أُسَمِّي: cat, dog, rabbit, hamster, mouse, parrot, tortoise, snake, fish, spider.', 'أَسْأَلُ عَنِ الْجَمْعِ: What are these? They’re cats. (one mouse – two mice)', 'أَصِفُ: fur, tail, teeth, feathers, wings, shell · big, small, long, short — It’s got big teeth.', 'أَسْأَلُ عَنِ الْحَيَوَانِ الْمُفَضَّلِ: What’s your favourite animal?', 'أَقْرَأُ الْأَصْوَاتَ: ir, ea.'],
      concepts: ['pets', 'plurals', 'it’s got'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Take care of animals · أَرْعَى الْحَيَوَانَاتِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Do you like apples? · هَلْ تُحِبُّ التُّفَّاحَ؟', ic: '1f34e', page: 20,
      ask: 'Do you like chicken? Can I have some milk, please?',
      goals: ['أُسَمِّي: apple, orange, banana, tomato, carrot, potato, beans, peas, rice, pasta · chicken, meat, fish, eggs, cheese, bread, milk, water, juice.', 'أُعَبِّرُ: I like apples. I don’t like pasta.', 'أَسْأَلُ: Do you like cheese? Yes, I do. / No, I don’t.', 'أَطْلُبُ: Can I have some milk, please? — Here you are.', 'أَعُدُّ مِنْ 11 إِلَى 20 وَأَشْتَرِي: How much is it? It’s two rials.', 'أَقْرَأُ الْأَصْوَاتَ: air, igh.'],
      concepts: ['food', 'like / don’t like', 'numbers 11–20'],
      skills: ['speaking', 'asking', 'phonics'],
      values: ['Eat healthy food · آكُلُ طَعَامًا صِحِّيًّا'] },
    { n: 7, sem: 2, bk: 'b', t: 'It’s windy! · الْجَوُّ عَاصِفٌ', ic: '1f32c-fe0f', page: 34,
      ask: 'What’s the weather like? What are you wearing?',
      goals: ['أُسَمِّي الطَّقْسَ: sunny, cloudy, rainy, windy, foggy, stormy, snowy, hot, cold.', 'أَصِفُ: It’s cold. It isn’t sunny.', 'أُسَمِّي الْمَلَابِسَ: T-shirt, skirt, shorts, shoes, jumper, coat, trousers, boots — I’m wearing a coat.', 'أُعْطِي تَعْلِيمَاتٍ: Put on your coat! Take off your jumper!', 'أَقْرَأُ الْأَصْوَاتَ: a-e, ai, ay, oi, oy.'],
      concepts: ['weather', 'clothes', 'I’m wearing'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Be prepared · أَكُونُ مُسْتَعِدًّا'] },
    { n: 8, sem: 2, bk: 'b', t: 'Who’s at home? · مَنْ فِي الْبَيْتِ؟', ic: '1f3e1', page: 44,
      ask: 'Where’s my dad? He’s in the garden. Can you help me, please?',
      goals: ['أُسَمِّي: flat, house, hall, kitchen, living room, bedroom, bathroom, balcony, garden, garage.', 'أَسْأَلُ عَنِ الْمَكَانِ: Where’s my mum? She’s in the garden. She isn’t in the kitchen.', 'أَصِفُ مَا يَفْعَلُهُ: tidy up, make the bed, water the plants, clean the floor, lay the table, wash the car — He’s tidying up.', 'أَطْلُبُ الْمُسَاعَدَةَ وَأَعْرِضُهَا: Can you help me, please? Sure. What can I do?', 'أَتَحَدَّثُ عَنِ الْهِوَايَاتِ: I can / I can’t … · أَقْرَأُ الْأَصْوَاتَ: ou, ow.'],
      concepts: ['rooms', 'he’s / she’s + -ing', 'can / can’t'],
      skills: ['speaking', 'helping', 'phonics'],
      values: ['Be curious · أَكُونُ مُحِبًّا لِلِاسْتِطْلَاعِ', 'Helping at home · أُسَاعِدُ فِي الْبَيْتِ'] }
  ];

  /* q: [السؤال، [الإجابة الصحيحة أولًا ثم المشتّتات]، التعليل] — تُخلط الخيارات عند العرض */
  const L = [
    /* ============ Class Book 2A · Welcome + Unit 1 ============ */
    { u: 1, t: 'Welcome: Hello! Numbers and colours · مَرْحَبًا', page: 10, ic: '1f44b',
      read: { t: 'Hello! (Story: Helpers Team)', p: [
        'Hello! What’s your name? — Hello! I’m Polly!',
        'Hello! My name’s Fatma. — And my name’s Sami.',
        'Hello! I’m Lily. It’s my birthday today. — Happy birthday! How old are you? — I’m seven.',
        'Hello! I’m Frank. What’s your name? — My name’s Carl. I’m seven. How old are you? — I’m six.'] },
      learn: [
        'Classroom language: Stand up. Sit down. Pick up your book. Open your book. Close your book. Wave goodbye.',
        'How old are you? = كَمْ عُمُرُكَ؟ — I’m seven. (أَنَا فِي السَّابِعَةِ)',
        'Numbers: one, two, three, four, five, six, seven, eight, nine, ten — How many balloons? Six.',
        'Colours: red, yellow, blue, purple, orange, brown, pink, black, white, green — What colour is it? It’s green.'
      ],
      acts: [
        { k: 'match', t: 'Match the number · أَصِلُ الرَّقْمَ بِاسْمِهِ', pairs: [
          ['3', 'three'], ['5', 'five'], ['7', 'seven'], ['8', 'eight'], ['10', 'ten']] },
        { k: 'order', words: 1, t: 'Put the words in order · أُرَتِّبُ', items: [
          ['سُؤَالٌ', 'How|old|are|you', 'How old are you'],
          ['جَوَابٌ', 'I’m|seven', 'I’m seven'],
          ['سُؤَالٌ', 'What|colour|is|it', 'What colour is it']] }
      ],
      quiz: [
        ['How old are you? — ____', ['I’m seven.', 'I’m Lily.', 'It’s green.'], 'نُجِيبُ عَنِ الْعُمُرِ بِـ I’m + الرَّقْمِ.'],
        ['Whose birthday is it in the story?', ['Lily’s', 'Sami’s', 'Polly’s'], 'Lily: It’s my birthday today.'],
        ['«nine» =', ['9', '6', '4'], 'nine = 9.'],
        ['🟣 What colour is it? It’s ____.', ['purple', 'pink', 'brown'], 'purple = بَنَفْسَجِيٌّ.'],
        ['«Open your book» means:', ['افْتَحْ كِتَابَكَ', 'أَغْلِقْ كِتَابَكَ', 'قِفْ'], 'open = افْتَحْ · close = أَغْلِقْ.'],
        ['Carl is ____.', ['seven', 'six', 'ten'], 'My name’s Carl. I’m seven.']
      ] },
    { u: 1, t: 'Toys: What’s this? It’s a car.', page: 16, ic: '1f697',
      read: { t: 'Chant: What’s this?', p: [
        'What’s this? It’s a car. What’s this? It’s a puzzle.',
        'A plane and a dinosaur. A building set, too.',
        'What’s this? It’s a doll. What’s this? It’s a teddy.',
        'A robot and a yo-yo. An action figure, too.'] },
      learn: [
        'Indoor toys: car, plane, puzzle, yo-yo, building set, doll, action figure, robot, teddy, dinosaur.',
        'What’s this? = مَا هَذَا؟ — It’s a car.',
        'نَقُولُ «an» قَبْلَ الْكَلِمَةِ الَّتِي تَبْدَأُ بِصَوْتِ حَرْفٍ مُتَحَرِّكٍ: an action figure · a car.'
      ],
      acts: [
        { k: 'match', t: 'a or an? · أَخْتَارُ', pairs: [
          ['____ car', 'a'], ['____ robot', 'a'], ['____ doll', 'a'], ['____ action figure', 'an'], ['____ apple', 'an']], fixed: ['a', 'an'] },
        { k: 'pick', t: 'What’s your favourite toy? · لُعْبَتِي الْمُفَضَّلَةُ', items: [['🧸', 'teddy'], ['🚗', 'car'], ['🤖', 'robot'], ['🧩', 'puzzle'], ['🪀', 'yo-yo'], ['✈️', 'plane']] }
      ],
      quiz: [
        ['🧸 What’s this?', ['It’s a teddy.', 'It’s a car.', 'It’s a doll.'], 'teddy = دُبٌّ لُعْبَةٌ.'],
        ['🧩 What’s this?', ['It’s a puzzle.', 'It’s a robot.', 'It’s a plane.'], 'puzzle = أُحْجِيَةٌ.'],
        ['It’s ____ action figure.', ['an', 'a', 'the'], 'action تَبْدَأُ بِصَوْتٍ مُتَحَرِّكٍ.'],
        ['It’s ____ dinosaur.', ['a', 'an', 'is'], 'dinosaur تَبْدَأُ بِحَرْفٍ سَاكِنٍ.'],
        ['«What’s this?» means:', ['مَا هَذَا؟', 'أَيْنَ هَذَا؟', 'مَنْ هَذَا؟'], 'What = مَا.'],
        ['Which is a toy?', ['yo-yo', 'mum', 'nine'], 'yo-yo is a toy.']
      ] },
    { u: 1, t: 'Story: What is it? · Be creative', page: 18, ic: '1f916',
      read: { t: 'What is it?', p: [
        'Hello again. Come in! — Look! It’s Polly. And Lily.',
        'Wow! What’s this? — It’s my dinosaur. — Look at this. What’s this? — It’s a yo-yo.',
        'And what’s this? Is it a building set? — I don’t know. It’s very big.',
        'It’s a teddy. — No, it’s a teddy robot!',
        'What’s this? It’s a car. — No, it’s a plane. Ready, steady, go! — Haha! This is fun!'] },
      learn: [
        'Helpers Team: Lily, Fatma, Sami, Jack وَالْبَبَّغَاءُ Polly وَالْقِطَّةُ Atomic.',
        'I don’t know. = لَا أَعْرِفُ · very big = كَبِيرٌ جِدًّا · This is fun! = هَذَا مُمْتِعٌ!',
        'Value: Be creative · أَكُونُ مُبْدِعًا — Design a new teddy robot. Is it big or small?'
      ],
      acts: [
        { k: 'match', t: 'Read and match · مِنَ الْقِصَّةِ', pairs: [
          ['It’s my …', 'dinosaur'], ['It’s a … (small toy on a string)', 'yo-yo'], ['It’s a teddy …', 'robot'], ['It’s a … (with wings)', 'plane']] },
        { k: 'draw', t: 'Design a new teddy robot. Is it big or small? · أُصَمِّمُ رُوبُوتًا جَدِيدًا' }
      ],
      quiz: [
        ['Is it a building set? — ____', ['I don’t know.', 'Yes, I’m seven.', 'It’s green.'], 'I don’t know. It’s very big.'],
        ['The big toy is a teddy ____.', ['robot', 'car', 'doll'], 'No, it’s a teddy robot!'],
        ['It’s a car. — No, it’s a ____.', ['plane', 'bike', 'kite'], 'No, it’s a plane.'],
        ['«This is fun!» means:', ['هَذَا مُمْتِعٌ!', 'هَذَا كَبِيرٌ!', 'هَذَا صَغِيرٌ!'], 'fun = مُمْتِعٌ.'],
        ['The value of the story is:', ['Be creative', 'Be tidy', 'Do exercise'], 'Values: Be creative.'],
        ['«very big» means:', ['كَبِيرٌ جِدًّا', 'صَغِيرٌ جِدًّا', 'جَمِيلٌ جِدًّا'], 'very = جِدًّا.']
      ] },
    { u: 1, t: 'Outdoor toys: Is it a swing? Yes, it is.', page: 20, ic: '1fa81',
      read: { t: 'Song: Come and play', p: [
        'Come and play outside today. Come and play with my new toy.',
        'Is it a swing? No! No, it isn’t. Is it a slide? No! No, it isn’t.',
        'Is it a scooter? Yes! Yes, it is.',
        'Come and play with my scooter today.'] },
      learn: [
        'Outdoor toys: kite, bike, slide, scooter, ball, swing.',
        'Is it a swing? = هَلْ هِيَ أُرْجُوحَةٌ؟ — Yes, it is. / No, it isn’t.',
        'Play a mime game: Is it a bike? — No, it isn’t. — Is it a scooter? — Yes, it is.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['kite', 'طَائِرَةٌ وَرَقِيَّةٌ'], ['bike', 'دَرَّاجَةٌ'], ['slide', 'زَحْلِيقَةٌ'], ['swing', 'أُرْجُوحَةٌ'], ['scooter', 'سْكُوتَرٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['سُؤَالٌ', 'Is|it|a|kite', 'Is it a kite'],
          ['جَوَابٌ', 'No|it|isn’t', 'No it isn’t']] }
      ],
      quiz: [
        ['🪁 Is it a kite? — ____', ['Yes, it is.', 'No, it isn’t.', 'I’m seven.'], 'إِنَّهَا طَائِرَةٌ وَرَقِيَّةٌ.'],
        ['⚽ Is it a bike? — ____', ['No, it isn’t.', 'Yes, it is.', 'It’s a bike.'], 'إِنَّهَا كُرَةٌ.'],
        ['«swing» means:', ['أُرْجُوحَةٌ', 'زَحْلِيقَةٌ', 'دَرَّاجَةٌ'], 'swing = أُرْجُوحَةٌ.'],
        ['Come and play ____ today.', ['outside', 'cupboard', 'teddy'], 'Come and play outside today.'],
        ['Which is an outdoor toy?', ['slide', 'puzzle', 'doll'], 'الزَّحْلِيقَةُ فِي الْخَارِجِ.'],
        ['No, it ____.', ['isn’t', 'is', 'it'], 'No, it isn’t.']
      ] },
    { u: 1, t: 'Culture: Oman’s Children Museum · Sharing your toys', page: 22, ic: '1f3db-fe0f',
      read: { t: 'Oman’s Children Museum', p: [
        'Is this a school? No, it isn’t. It’s a museum for children! It’s in Muscat.',
        'You can ride a special bike. It’s fun!',
        'You can do lots of fun activities. You can make toys. What’s this? It’s a puppet.',
        'English in action: What’s this? — It’s my new scooter. — Can I play with it, please? — Yes, of course. Let’s play together. — Great!'] },
      learn: [
        'museum = مَتْحَفٌ · puppet = دُمْيَةٌ مُتَحَرِّكَةٌ · special = خَاصٌّ.',
        'Can I play with it, please? = هَلْ أَسْتَطِيعُ أَنْ أَلْعَبَ بِهَا مِنْ فَضْلِكَ؟ — Yes, of course. Let’s play together.',
        'Project: A toy museum poster — This is my teddy. It’s big. It’s brown.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Put the dialogue in order', items: [
          ['أَطْلُبُ', 'Can|I|play|with|it|please', 'Can I play with it please'],
          ['أُوَافِقُ', 'Yes|of|course', 'Yes of course'],
          ['أَدْعُو', 'Let’s|play|together', 'Let’s play together']] },
        { k: 'draw', t: 'Draw your favourite toy and write: This is my … It’s … · مُلْصَقُ مَتْحَفِ الْأَلْعَابِ' }
      ],
      quiz: [
        ['Where is Oman’s Children Museum?', ['In Muscat', 'In Barka', 'In Bediya'], 'It’s in Muscat.'],
        ['Is it a school?', ['No, it isn’t. It’s a museum.', 'Yes, it is.', 'It’s a café.'], 'It’s a museum for children!'],
        ['You can make toys. What’s this? — It’s a ____.', ['puppet', 'swing', 'cake'], 'It’s a puppet.'],
        ['Can I play with it, please? — ____', ['Yes, of course.', 'I’m six.', 'It’s red.'], 'Yes, of course. Let’s play together.'],
        ['«Let’s play together» means:', ['هَيَّا نَلْعَبُ مَعًا', 'لَا أُرِيدُ اللَّعِبَ', 'أَيْنَ اللُّعْبَةُ؟'], 'together = مَعًا.'],
        ['Sharing your toys is:', ['good', 'bad', 'scary'], 'مُشَارَكَةُ الْأَلْعَابِ سُلُوكٌ حَسَنٌ.']
      ] },
    { u: 1, t: 'Sounds and Spelling: ai, oa, ie, a-e', page: 21, ic: '1f4a1',
      read: { t: 'Chant: ai', p: [
        'ai, ai, rain · ai, ai, train · ai, ai, tail',
        'ai, ai, nail · ai, ai, chain · ai, ai, paint',
        'I have got a cake. I have got a snake. I have got a game.',
        'Reader: At the Lake'] },
      learn: [
        'ai: rain, train, tail, nail, chain, paint.',
        'oa: boat, coat, goat, road · ie: tie, pie, lie.',
        'a-e (الْـ e فِي آخِرِ الْكَلِمَةِ لَا تُنْطَقُ وَتُطِيلُ a): cake, snake, game, gate.',
        'Tricky words: his, who, her, have.'
      ],
      acts: [
        { k: 'match', t: 'Which sound? · أَيُّ صَوْتٍ؟', pairs: [
          ['rain', 'ai'], ['tail', 'ai'], ['boat', 'oa'], ['coat', 'oa'], ['pie', 'ie'], ['cake', 'a-e'], ['snake', 'a-e']], fixed: ['ai', 'oa', 'ie', 'a-e'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ الْأَصْوَاتَ', items: [
          ['tr-ai-n', 'tr|ai|n', 'tr ai n'], ['ch-ai-n', 'ch|ai|n', 'ch ai n'], ['b-oa-t', 'b|oa|t', 'b oa t']] }
      ],
      quiz: [
        ['Which word has «ai»?', ['train', 'boat', 'tie'], 'tr-ai-n.'],
        ['Which word has «oa»?', ['goat', 'nail', 'cake'], 'g-oa-t.'],
        ['Which word has «a-e»?', ['snake', 'rain', 'pie'], 's-n-a-k-e.'],
        ['🌧️ r__n', ['ai', 'oa', 'ie'], 'rain.'],
        ['I ____ got a cake.', ['have', 'his', 'who'], 'have كَلِمَةٌ صَعْبَةٌ (tricky word).'],
        ['🥧 p__', ['ie', 'ai', 'oa'], 'pie.']
      ] },

    /* ============ Unit 2 ============ */
    { u: 2, t: 'Classroom objects: This is my … / These are my …', page: 26, ic: '270f-fe0f',
      read: { t: 'Chant: My things are cool!', p: [
        'This is my bag. This is my pen. My ruler, my eraser, my pencil case.',
        'My things are cool! Now I’m ready for school!',
        'These are my books. These are my pencils. My scissors, my crayons, my sharpeners.',
        'My things are cool! Now I’m ready for school!'] },
      learn: [
        'bag, book, pencil case, pen, pencil, crayon, ruler, pencil sharpener, eraser, scissors.',
        'This is my … لِلْمُفْرَدِ · These are my … لِلْجَمْعِ.',
        'one bag – two bags · one pencil – two pencils (نُضِيفُ s لِلْجَمْعِ).'
      ],
      acts: [
        { k: 'match', t: 'This is or These are?', pairs: [
          ['____ my pen.', 'This is'], ['____ my bag.', 'This is'], ['____ my ruler.', 'This is'], ['____ my books.', 'These are'], ['____ my crayons.', 'These are'], ['____ my pencils.', 'These are']], fixed: ['This is', 'These are'] },
        { k: 'pick', t: 'What’s in your school bag? · مَا فِي حَقِيبَتِي؟', items: [['📕', 'book'], ['✏️', 'pencil'], ['🖍️', 'crayons'], ['📏', 'ruler'], ['✂️', 'scissors'], ['🖊️', 'pen']] }
      ],
      quiz: [
        ['✂️ These are my ____.', ['scissors', 'bag', 'eraser'], 'scissors = مِقَصٌّ.'],
        ['____ my pencils.', ['These are', 'This is', 'It’s a'], 'pencils جَمْعٌ.'],
        ['____ my bag.', ['This is', 'These are', 'They’re'], 'bag مُفْرَدٌ.'],
        ['one book – two ____', ['books', 'book', 'bookes'], 'نُضِيفُ s.'],
        ['«eraser» means:', ['مِمْحَاةٌ', 'مِسْطَرَةٌ', 'مِبْرَاةٌ'], 'eraser = مِمْحَاةٌ.'],
        ['Now I’m ready for ____!', ['school', 'bed', 'lunch'], 'Now I’m ready for school!']
      ] },
    { u: 2, t: 'Story: Where’s my pen? · Be tidy', page: 28, ic: '1f9f9',
      read: { t: 'Where’s my pen?', p: [
        'Cool! This is my desk. This is my pen and these are my pencils.',
        'These are my books and this is Atomic, my cat. — What’s this? — It’s my new project. It’s a computer – I think!',
        'Polly! Stop! — Oh, no! Your books! What a mess! Let’s tidy up.',
        'Where’s my pen? — It’s under the desk. Here you are. — Your crayons. Your scissors and your rulers. — Thank you.',
        'Where’s Atomic? — She’s under the table. Look … Lily! Oh! It’s a computer. It’s great. Well done, Atomic.'] },
      learn: [
        'What a mess! = يَا لَلْفَوْضَى! · Let’s tidy up. = هَيَّا نُرَتِّبُ.',
        'Here you are. = تَفَضَّلْ · Thank you. = شُكْرًا.',
        'Value: Be tidy · أُرَتِّبُ أَغْرَاضِي.'
      ],
      acts: [
        { k: 'match', t: 'Where is it? · مِنَ الْقِصَّةِ', pairs: [
          ['Where’s my pen?', 'It’s under the desk.'], ['Where’s Atomic?', 'She’s under the table.'], ['What’s the project?', 'It’s a computer.']] },
        { k: 'pick', t: 'How can I be tidy? · كَيْفَ أَكُونُ مُرَتَّبًا؟', items: [['📚', 'I put my books on the shelf.'], ['🎒', 'I put my pens in my pencil case.'], ['🧸', 'I tidy my toys.'], ['🪑', 'I push in my chair.']] }
      ],
      quiz: [
        ['Where’s the pen?', ['It’s under the desk.', 'It’s on the shelf.', 'It’s in the bag.'], 'It’s under the desk. Here you are.'],
        ['Who makes the mess?', ['Polly', 'Lily', 'Atomic'], 'Polly! Stop!'],
        ['«What a mess!» means:', ['يَا لَلْفَوْضَى!', 'يَا لَلْجَمَالِ!', 'أَحْسَنْتَ!'], 'mess = فَوْضَى.'],
        ['Lily’s new project is a ____.', ['computer', 'robot', 'kite'], 'It’s a computer – I think!'],
        ['Here you are. — ____', ['Thank you.', 'Hello.', 'Goodbye.'], 'نَشْكُرُ عِنْدَ الْأَخْذِ.'],
        ['The value of the story is:', ['Be tidy', 'Be creative', 'Love your family'], 'Let’s tidy up.']
      ] },
    { u: 2, t: 'My classroom: Where’s the ruler? It’s in the cupboard.', page: 30, ic: '1f5a5-fe0f',
      read: { t: 'Song: My classroom is tidy', p: [
        'My classroom is tidy. It’s tidy today. My classroom is tidy. Hip, hip hooray!',
        'Where’s the ruler? It’s in the cupboard. Where’s the book? It’s on the shelf.',
        'Where’s the chair? It’s under the table. Where’s the computer? It’s on the desk.',
        'My classroom is tidy. It’s tidy today. My classroom is tidy. Hip, hip hooray!'] },
      learn: [
        'desk, computer, table, chair, shelf, cupboard.',
        'Where’s …? = أَيْنَ …؟ · in = فِي · on = عَلَى · under = تَحْتَ.',
        'Where’s the pencil? It’s in / on / under the desk.'
      ],
      acts: [
        { k: 'match', t: 'Match · مِنَ النَّشِيدِ', pairs: [
          ['Where’s the ruler?', 'It’s in the cupboard.'], ['Where’s the book?', 'It’s on the shelf.'], ['Where’s the chair?', 'It’s under the table.'], ['Where’s the computer?', 'It’s on the desk.']] },
        { k: 'match', t: 'in, on or under?', pairs: [
          ['فِي', 'in'], ['عَلَى', 'on'], ['تَحْتَ', 'under']] }
      ],
      quiz: [
        ['Where’s the book? — It’s ____ the shelf.', ['on', 'in', 'under'], 'It’s on the shelf.'],
        ['Where’s the chair? — It’s ____ the table.', ['under', 'in', 'on'], 'It’s under the table.'],
        ['«cupboard» means:', ['خِزَانَةٌ', 'رَفٌّ', 'طَاوِلَةٌ'], 'cupboard = خِزَانَةٌ.'],
        ['«under» means:', ['تَحْتَ', 'فَوْقَ', 'فِي'], 'under = تَحْتَ.'],
        ['My classroom is ____ today.', ['tidy', 'messy', 'scary'], 'My classroom is tidy.'],
        ['____ the pencil? — It’s in the desk.', ['Where’s', 'What’s', 'Who’s'], 'Where = أَيْنَ.']
      ] },
    { u: 2, t: 'Culture: My school · Borrowing things', page: 32, ic: '1f3eb',
      read: { t: 'My school', p: [
        'I’m Wafa. Come and see my school.',
        'This is my classroom. My teacher is Mrs Asma. This is the library. Let’s go inside!',
        'This is the playground. It’s big! It’s break time! And here are my friends.',
        'English in action: Is this your pen? — Yes, it is. — Can I borrow it, please? — Yes. Here you are. — Thank you.'] },
      learn: [
        'library = مَكْتَبَةٌ · classroom = صَفٌّ · playground = سَاحَةُ اللَّعِبِ · teacher = مُعَلِّمٌ · break time = وَقْتُ الْفُسْحَةِ.',
        'Can I borrow it, please? = هَلْ أَسْتَعِيرُهُ مِنْ فَضْلِكَ؟',
        'Project: A plan of your school — This is the … This is our …'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['أَسْأَلُ', 'Is|this|your|pen', 'Is this your pen'],
          ['أَسْتَعِيرُ', 'Can|I|borrow|it|please', 'Can I borrow it please']] },
        { k: 'draw', t: 'Draw a room in your school and write: This is the … · مُخَطَّطُ مَدْرَسَتِي' }
      ],
      quiz: [
        ['Who is Wafa’s teacher?', ['Mrs Asma', 'Mrs Muna', 'Mr Newton'], 'My teacher is Mrs Asma.'],
        ['The playground is ____.', ['big', 'small', 'scary'], 'This is the playground. It’s big!'],
        ['«library» means:', ['مَكْتَبَةٌ', 'مَلْعَبٌ', 'مَطْبَخٌ'], 'library = مَكْتَبَةٌ.'],
        ['Can I borrow it, please? — ____', ['Yes. Here you are.', 'I’m seven.', 'It’s big.'], 'Yes. Here you are.'],
        ['It’s ____ time! (وَقْتُ الْفُسْحَةِ)', ['break', 'birthday', 'bed'], 'It’s break time!'],
        ['Is this your pen? — ____', ['Yes, it is.', 'Yes, they are.', 'Thank you.'], 'Yes, it is.']
      ] },
    { u: 2, t: 'Sounds and Spelling: or, ng, oo', page: 31, ic: '1f4a1',
      read: { t: 'Readers: Where Is My Food? · My Tooth', p: [
        'or: corn, fork, horn, torch, sport',
        'ng: king, ring, song, wing, long',
        'oo (short): book, foot, cook, wood',
        'oo (long): moon, food, roof, spoon, tooth'] },
      learn: [
        'or يُنْطَقُ كَصَوْتٍ طَوِيلٍ: c-or-n · f-or-k.',
        'ng صَوْتٌ وَاحِدٌ فِي آخِرِ الْكَلِمَةِ: ki-ng · so-ng.',
        'oo لَهُ صَوْتَانِ: قَصِيرٌ (book, foot) وَطَوِيلٌ (moon, food).',
        'Tricky words: our, why, their, when.'
      ],
      acts: [
        { k: 'match', t: 'Which sound? · أَيُّ صَوْتٍ؟', pairs: [
          ['fork', 'or'], ['corn', 'or'], ['king', 'ng'], ['song', 'ng'], ['book', 'oo'], ['moon', 'oo']], fixed: ['or', 'ng', 'oo'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['t-or-ch', 't|or|ch', 't or ch'], ['r-i-ng', 'r|i|ng', 'r i ng'], ['s-p-oo-n', 's|p|oo|n', 's p oo n']] }
      ],
      quiz: [
        ['Which word has «or»?', ['fork', 'ring', 'moon'], 'f-or-k.'],
        ['Which word has «ng»?', ['king', 'corn', 'foot'], 'ki-ng.'],
        ['🌙 m__n', ['oo', 'or', 'ng'], 'moon.'],
        ['📖 b__k', ['oo', 'or', 'ai'], 'book.'],
        ['Which word has long «oo»?', ['food', 'book', 'foot'], 'f-oo-d (طَوِيلٌ).'],
        ['🔦 t__ch', ['or', 'oo', 'oa'], 'torch.']
      ] },
    { u: 2, t: 'Atomic’s Learning Club 1: My favourite book · Our senses', page: 36, ic: '1f442',
      read: { t: 'What’s your favourite book?', p: [
        'What’s your favourite book? — Jack and the Beanstalk. It’s very scary. What’s yours?',
        'My favourite book is Cinderella. It’s very interesting!',
        'Natural Science: How many senses have we got? We’ve got five senses. They are sight, hearing, smell, taste and touch.',
        'We can see with our eyes. We can hear with our ears. We can smell with our noses. We can taste with our tongues. We can touch with our hands and feet.'] },
      learn: [
        'Toys: monster, helicopter, robot, computer, book.',
        'Adjectives: big, small, noisy, interesting, scary — The robot is very small. Is it very scary?',
        'Five senses: sight (eyes) · hearing (ears) · smell (nose) · taste (tongue) · touch (hands and feet).'
      ],
      acts: [
        { k: 'match', t: 'Match the sense with the body part · أَصِلُ', pairs: [
          ['sight', 'eyes'], ['hearing', 'ears'], ['smell', 'nose'], ['taste', 'tongue'], ['touch', 'hands']] },
        { k: 'draw', t: 'Draw your favourite book and write: My favourite book is … It’s very … · كِتَابِي الْمُفَضَّلُ' }
      ],
      quiz: [
        ['How many senses have we got?', ['five', 'four', 'ten'], 'We’ve got five senses.'],
        ['We can hear with our ____.', ['ears', 'eyes', 'nose'], 'hearing = السَّمْعُ.'],
        ['We can taste with our ____.', ['tongues', 'feet', 'ears'], 'taste = التَّذَوُّقُ.'],
        ['«scary» means:', ['مُخِيفٌ', 'مُمْتِعٌ', 'صَغِيرٌ'], 'Jack and the Beanstalk. It’s very scary.'],
        ['«noisy» means:', ['مُزْعِجٌ (صَاخِبٌ)', 'هَادِئٌ', 'كَبِيرٌ'], 'noisy = صَاخِبٌ.'],
        ['My favourite book is Cinderella. It’s very ____.', ['interesting', 'noisy', 'small'], 'It’s very interesting!']
      ] },

    /* ============ Unit 3 ============ */
    { u: 3, t: 'The body: I’ve got ten fingers.', page: 40, ic: '1f4aa',
      read: { t: 'Chant: This is my body', p: [
        'This is my body. Who can you see? This is my body and I see me!',
        'I’ve got one head. I’ve got one face. I’ve got one tummy.',
        'I’ve got two arms. I’ve got two legs. I’ve got two knees. I’ve got two hands. I’ve got two feet.',
        'I’ve got ten fingers. I’ve got ten toes.'] },
      learn: [
        'head, face, tummy, arms, hands, fingers, legs, knees, feet, toes.',
        'I’ve got = I have got = عِنْدِي.',
        'one foot – two feet (جَمْعٌ غَيْرُ قِيَاسِيٍّ).'
      ],
      acts: [
        { k: 'match', t: 'How many? · كَمْ؟', pairs: [
          ['I’ve got one …', 'head'], ['I’ve got one … (بَطْنٌ)', 'tummy'], ['I’ve got two …', 'knees'], ['I’ve got ten …', 'toes']] },
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['head', 'رَأْسٌ'], ['tummy', 'بَطْنٌ'], ['knees', 'رُكْبَتَانِ'], ['fingers', 'أَصَابِعُ الْيَدِ'], ['toes', 'أَصَابِعُ الْقَدَمِ']] }
      ],
      quiz: [
        ['I’ve got ten ____. (أَصَابِعُ الْقَدَمِ)', ['toes', 'heads', 'knees'], 'I’ve got ten toes.'],
        ['I’ve got one ____.', ['face', 'arms', 'feet'], 'I’ve got one face.'],
        ['one foot – two ____', ['feet', 'foots', 'feets'], 'foot → feet.'],
        ['«tummy» means:', ['بَطْنٌ', 'رُكْبَةٌ', 'وَجْهٌ'], 'tummy = بَطْنٌ.'],
        ['How many knees have you got?', ['two', 'one', 'ten'], 'I’ve got two knees.'],
        ['«I’ve got» = ', ['I have got', 'I am', 'I like'], 'I’ve = I have.']
      ] },
    { u: 3, t: 'Story: Gymbot · Do exercise', page: 42, ic: '1f916',
      read: { t: 'What can the robot do?', p: [
        'What’s this, Lily? — It’s a robot. Let’s see. A head, a body, two arms and two legs. Two knees, two hands, two feet.',
        'Here’s a white head and a blue body. — I’ve got an arm. It’s red. And I’ve got a leg. — Arms, legs, hands and feet. Yes, we can all help!',
        'I’ve got two hands. And I’ve got a foot. Eight fingers and eight toes. Good. Let’s put it together! Thank you, Atomic.',
        'Hello. My name’s Gymbot. Stand up, please! Move your legs and stamp your feet! Bend your knees and touch your toes!',
        'Haha! This is fun!'] },
      learn: [
        'Gymbot = رُوبُوتُ الرِّيَاضَةِ: رَأْسٌ أَبْيَضُ، جِسْمٌ أَزْرَقُ، ذِرَاعَانِ حَمْرَاوَانِ، ثَمَانِي أَصَابِعَ.',
        'Let’s put it together! = هَيَّا نُرَكِّبُهُ مَعًا!',
        'Value: Do exercise · أُمَارِسُ الرِّيَاضَةَ.'
      ],
      acts: [
        { k: 'match', t: 'Read and circle · مِنَ الْقِصَّةِ', pairs: [
          ['I’ve got a white …', 'head'], ['I’ve got a blue …', 'body'], ['I’ve got red …', 'arms'], ['I’ve got eight …', 'fingers']] },
        { k: 'draw', t: 'Design a robot. What can it do? Hello! My name is … · أُصَمِّمُ رُوبُوتًا' }
      ],
      quiz: [
        ['The robot’s name is ____.', ['Gymbot', 'Polly', 'Atomic'], 'Hello. My name’s Gymbot.'],
        ['What colour is the robot’s head?', ['white', 'blue', 'red'], 'Here’s a white head.'],
        ['What colour is the robot’s body?', ['blue', 'white', 'green'], 'a blue body.'],
        ['The robot has got eight ____.', ['fingers', 'heads', 'legs'], 'Eight fingers and eight toes.'],
        ['Gymbot says: Bend your knees and touch your ____!', ['toes', 'nose', 'book'], 'touch your toes!'],
        ['The value of the story is:', ['Do exercise', 'Be tidy', 'Eat healthy food'], 'Values: Do exercise.']
      ] },
    { u: 3, t: 'Move your body! Touch your head!', page: 44, ic: '1f3c3',
      read: { t: 'Song: Move your body', p: [
        'Move your arms! Stretch your legs! Clap your hands! Stamp your feet! Bend your knees! Touch your toes!',
        'I move my body 1, 2, 3! Move your body with me!',
        'Stretch your arms! Clap your hands! Move your legs! Touch your feet! Bend your knees! Move your toes!',
        'I stretch my body 1, 2, 3! Stretch your body with me!'] },
      learn: [
        'move = حَرِّكْ · touch = الْمُسْ · bend = اثْنِ · stamp = اضْرِبِ الْأَرْضَ بِقَدَمِكَ · stretch = مُدَّ · clap = صَفِّقْ.',
        'Move your body! Touch your head! — نَبْدَأُ الْأَمْرَ بِالْفِعْلِ.',
        'Make up an exercise routine for a friend: Touch your toes! Bend your knees! Move one foot!'
      ],
      acts: [
        { k: 'match', t: 'Match the action · أَصِلُ الْفِعْلَ', pairs: [
          ['clap', 'your hands'], ['stamp', 'your feet'], ['bend', 'your knees'], ['touch', 'your toes'], ['stretch', 'your arms']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['أَمْرٌ', 'Touch|your|head', 'Touch your head'], ['أَمْرٌ', 'Move|your|body', 'Move your body']] }
      ],
      quiz: [
        ['____ your hands! 👏', ['Clap', 'Stamp', 'Bend'], 'Clap your hands!'],
        ['Stamp your ____!', ['feet', 'hands', 'head'], 'Stamp your feet!'],
        ['«bend» means:', ['اثْنِ', 'صَفِّقْ', 'الْمُسْ'], 'Bend your knees!'],
        ['«stretch» means:', ['مُدَّ', 'اقْفِزْ', 'نَمْ'], 'Stretch your arms!'],
        ['I move my body 1, 2, 3! Move your body ____ me!', ['with', 'on', 'under'], 'Move your body with me!'],
        ['Which is a movement verb?', ['touch', 'tummy', 'toes'], 'touch فِعْلُ حَرَكَةٍ.']
      ] },
    { u: 3, t: 'Culture: National Day · Paying a compliment', page: 46, ic: '1f388',
      read: { t: 'National Day', p: [
        'My name’s Faisal. I love National Day.',
        'Look! It’s National Day in Oman! There is a parade. There are people in uniforms. The colours are red, white, yellow and green.',
        'I am with my family and friends. I walk and stamp my feet. I clap my hands. We bend and stretch our bodies.',
        'English in action: Look at my picture. — Wow! What a cool dinosaur! — Thank you. Look at the body. It’s big. — Yes. It’s a dinosaur costume!'] },
      learn: [
        'parade = اسْتِعْرَاضٌ · uniforms = زِيٌّ رَسْمِيٌّ · National Day = الْعِيدُ الْوَطَنِيُّ.',
        'What a cool picture! = يَا لَهَا مِنْ صُورَةٍ رَائِعَةٍ! — Thank you.',
        'Project: A festivals poster — My … is …'
      ],
      acts: [
        { k: 'pick', t: 'What do we do on National Day? · مَاذَا نَفْعَلُ؟', items: [['👏', 'I clap my hands.'], ['🦶', 'I stamp my feet.'], ['🚶', 'I walk in the parade.'], ['👨‍👩‍👧', 'I am with my family.']] },
        { k: 'order', words: 1, t: 'Pay a compliment · أَمْدَحُ', items: [
          ['مَدْحٌ', 'What|a|cool|dinosaur', 'What a cool dinosaur'], ['رَدٌّ', 'Thank|you', 'Thank you']] }
      ],
      quiz: [
        ['Who loves National Day?', ['Faisal', 'Wafa', 'Muna'], 'My name’s Faisal. I love National Day.'],
        ['There is a ____.', ['parade', 'museum', 'library'], 'There is a parade.'],
        ['Which colour is NOT in the text?', ['blue', 'red', 'green'], 'The colours are red, white, yellow and green.'],
        ['What a cool picture! — ____', ['Thank you.', 'I don’t know.', 'Goodbye.'], 'نَشْكُرُ عَلَى الْمَدْحِ.'],
        ['«uniforms» means:', ['زِيٌّ رَسْمِيٌّ', 'أَلْعَابٌ', 'أَعْلَامٌ'], 'people in uniforms.'],
        ['It’s a dinosaur ____!', ['costume', 'toy', 'cake'], 'It’s a dinosaur costume!']
      ] },
    { u: 3, t: 'Sounds and Spelling: ou, oi, ue, i-e', page: 45, ic: '1f4a1',
      read: { t: 'Readers: The Big Dig · My Bike', p: [
        'ou: out, shout, mouth, house, cloud',
        'oi: coin, oil, soil, point',
        'ue: blue, glue, true, clue',
        'i-e: bike, kite, five, time — I dig south for a long time. There is a loud shout.'] },
      learn: [
        'ou: m-ou-th · h-ou-se.',
        'oi: c-oi-n · s-oi-l.',
        'ue: bl-ue · gl-ue.',
        'i-e: الْـ e الْأَخِيرَةُ تُطِيلُ i: b-i-k-e · k-i-t-e. Tricky words: all, some, come, give, to, said, do, so.'
      ],
      acts: [
        { k: 'match', t: 'Which sound? · أَيُّ صَوْتٍ؟', pairs: [
          ['mouth', 'ou'], ['cloud', 'ou'], ['coin', 'oi'], ['soil', 'oi'], ['glue', 'ue'], ['kite', 'i-e'], ['bike', 'i-e']], fixed: ['ou', 'oi', 'ue', 'i-e'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['h-ou-se', 'h|ou|se', 'h ou se'], ['c-oi-n', 'c|oi|n', 'c oi n'], ['bl-ue', 'bl|ue', 'bl ue']] }
      ],
      quiz: [
        ['Which word has «ou»?', ['house', 'coin', 'glue'], 'h-ou-se.'],
        ['Which word has «oi»?', ['coin', 'cloud', 'bike'], 'c-oi-n.'],
        ['💙 bl__', ['ue', 'oi', 'ou'], 'blue.'],
        ['🚲 Which word has «i-e»?', ['bike', 'soil', 'shout'], 'b-i-k-e.'],
        ['👄 m__th', ['ou', 'oi', 'ue'], 'mouth.'],
        ['🪁 k_t_', ['i, e', 'o, e', 'a, e'], 'kite.']
      ] },

    /* ============ Unit 4 ============ */
    { u: 4, t: 'The family: Who’s this? It’s my uncle.', page: 50, ic: '1f475',
      read: { t: 'Chant: This is my family and me!', p: [
        'Who’s this? It’s my grandma. I’m happy! You can see my grandad, my mum, my dad and me.',
        'Who’s this? It’s my brother. I’m happy! You can see my sister, my aunt, my uncle and me.',
        'Who’s this? It’s my cousin. I’m happy! You can see this is my family and me!'] },
      learn: [
        'grandma = جَدَّةٌ · grandad = جَدٌّ · uncle = عَمٌّ / خَالٌ · aunt = عَمَّةٌ / خَالَةٌ · cousin = ابْنُ الْعَمِّ أَوِ الْخَالِ.',
        'mum, dad, brother, sister, me.',
        'Who’s this? = مَنْ هَذَا؟ — It’s my uncle.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['grandma', 'جَدَّةٌ'], ['grandad', 'جَدٌّ'], ['uncle', 'عَمٌّ'], ['aunt', 'عَمَّةٌ'], ['cousin', 'ابْنُ الْعَمِّ']] },
        { k: 'draw', t: 'Draw your family and say: Who’s this? It’s my … · أَرْسُمُ أُسْرَتِي' }
      ],
      quiz: [
        ['«grandad» means:', ['جَدٌّ', 'عَمٌّ', 'أَخٌ'], 'grandad = جَدٌّ.'],
        ['«aunt» means:', ['عَمَّةٌ / خَالَةٌ', 'جَدَّةٌ', 'أُخْتٌ'], 'aunt = عَمَّةٌ.'],
        ['____ this? — It’s my cousin.', ['Who’s', 'What’s', 'Where’s'], 'Who = مَنْ لِلْأَشْخَاصِ.'],
        ['My dad’s brother is my ____.', ['uncle', 'cousin', 'grandad'], 'أَخُو أَبِي عَمِّي.'],
        ['I’m happy! You can see this is my ____ and me!', ['family', 'school', 'toy'], 'This is my family and me!'],
        ['Which is a family word?', ['grandma', 'garden', 'green'], 'grandma = جَدَّةٌ.']
      ] },
    { u: 4, t: 'Story: Where’s the ball? · Love your family', page: 52, ic: '26bd',
      read: { t: 'Where’s the ball?', p: [
        'Hi, Lily. Who’s this? — It’s my baby cousin. — Wow! She’s got big blue eyes!',
        'This is my mum and dad. This is my grandma, my grandad, my brother and my sister. — Hello! This is my cousin, Ted.',
        'Oh, no! Polly! Stop! — Where’s the ball? — I don’t know.',
        'Look! He’s got the ball. Who’s that? — I don’t know. He’s got brown hair. — Oh! It’s my uncle! — I’ve got the ball.',
        'Look at Polly! She’s got three balls! — Yes! She’s got a big mouth! — Hooray! Now we can play!'] },
      learn: [
        'He’s got brown hair. = لَدَيْهِ شَعْرٌ بُنِّيٌّ · She’s got big blue eyes. = لَدَيْهَا عَيْنَانِ زَرْقَاوَانِ كَبِيرَتَانِ.',
        'Who’s that? = مَنْ ذَلِكَ؟',
        'Value: Love your family · أُحِبُّ أُسْرَتِي.'
      ],
      acts: [
        { k: 'match', t: 'From the story · مِنَ الْقِصَّةِ', pairs: [
          ['Lily’s baby cousin', 'She’s got big blue eyes.'], ['Lily’s uncle', 'He’s got brown hair.'], ['Polly', 'She’s got three balls.']] },
        { k: 'pick', t: 'How do I love my family? · كَيْفَ أُحِبُّ أُسْرَتِي؟', items: [['🤗', 'I hug my mum.'], ['🧹', 'I help my dad.'], ['⚽', 'I play with my brother.'], ['👵', 'I visit my grandma.']] }
      ],
      quiz: [
        ['Who has got big blue eyes?', ['Lily’s baby cousin', 'Lily’s uncle', 'Polly'], 'It’s my baby cousin. She’s got big blue eyes!'],
        ['Who has got the ball?', ['Lily’s uncle', 'Lily’s grandma', 'Atomic'], 'Oh! It’s my uncle!'],
        ['Lily’s uncle has got ____ hair.', ['brown', 'red', 'black'], 'He’s got brown hair.'],
        ['How many balls has Polly got?', ['three', 'two', 'one'], 'She’s got three balls!'],
        ['Lily’s cousin is called ____.', ['Ted', 'Tom', 'Carl'], 'This is my cousin, Ted.'],
        ['The value of the story is:', ['Love your family', 'Be tidy', 'Be prepared'], 'Values: Love your family.']
      ] },
    { u: 4, t: 'The face: He’s got blue eyes. She’s got red hair.', page: 54, ic: '1f440',
      read: { t: 'Song: Can you find my sister Claire?', p: [
        'This is my sister. Her name’s Claire. She’s got a small mouth. And she’s got red hair.',
        'She’s got green eyes. She’s got a small nose. Can you find my sister Claire?',
        'This is my brother. His name’s Piers. He’s got a big mouth. And he’s got big ears.',
        'He’s got blue eyes. He’s got black hair. Can you find my brother Piers?'] },
      learn: [
        'hair, mouth, nose, eyes, ears · fair, brown, red, black.',
        'He’s got … لِلْمُذَكَّرِ · She’s got … لِلْمُؤَنَّثِ.',
        'His name’s Piers. (اسْمُهُ) · Her name’s Claire. (اسْمُهَا)'
      ],
      acts: [
        { k: 'match', t: 'He’s or She’s? · مِنَ النَّشِيدِ', pairs: [
          ['Claire: ____ got red hair.', 'She’s'], ['Claire: ____ got green eyes.', 'She’s'], ['Piers: ____ got big ears.', 'He’s'], ['Piers: ____ got black hair.', 'He’s']], fixed: ['He’s', 'She’s'] },
        { k: 'match', t: 'His or Her?', pairs: [
          ['My brother: ____ name’s Piers.', 'His'], ['My sister: ____ name’s Claire.', 'Her'], ['My mum: ____ name’s Muna.', 'Her'], ['My uncle: ____ name’s Ahmed.', 'His']], fixed: ['His', 'Her'] }
      ],
      quiz: [
        ['Claire has got ____ hair.', ['red', 'black', 'brown'], 'And she’s got red hair.'],
        ['Piers has got ____ eyes.', ['blue', 'green', 'brown'], 'He’s got blue eyes.'],
        ['This is my brother. ____ name’s Piers.', ['His', 'Her', 'My'], 'His لِلْمُذَكَّرِ.'],
        ['This is my sister. ____ got green eyes.', ['She’s', 'He’s', 'It’s'], 'She لِلْمُؤَنَّثِ.'],
        ['«ears» means:', ['أُذُنَانِ', 'عَيْنَانِ', 'أَنْفٌ'], 'ears = أُذُنَانِ.'],
        ['Claire has got a small ____.', ['nose', 'ear', 'hair'], 'She’s got a small nose.']
      ] },
    { u: 4, t: 'Culture: My brother’s birthday · Introducing family and friends', page: 56, ic: '1f382',
      read: { t: 'My brother’s birthday', p: [
        'Hi! My name’s Eman. This is me and my family – my mother, my father and my brother.',
        'It’s my brother’s birthday today. Look at his cake. He’s 7 today. Happy birthday, Ahmed!',
        'This is my present for my brother Ahmed. It’s a yo-yo. Look at this picture! He’s got black hair and black eyes. He’s got a happy smile.',
        'English in action: Hi, Kim. This is my sister. Her name’s Jane. — Hello, Jane. Nice to meet you. — Hi, Kim. Nice to meet you, too.'] },
      learn: [
        'present = هَدِيَّةٌ · smile = ابْتِسَامَةٌ · Happy birthday! = عِيدُ مِيلَادٍ سَعِيدٌ!',
        'Nice to meet you. = تَشَرَّفْتُ بِلِقَائِكَ — Nice to meet you, too.',
        'Project: A class art gallery — This is my … It’s my birthday.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Introduce your friend · أُعَرِّفُ', items: [
          ['أُعَرِّفُ', 'This|is|my|sister', 'This is my sister'], ['اسْمُهَا', 'Her|name’s|Jane', 'Her name’s Jane'], ['أُرَحِّبُ', 'Nice|to|meet|you', 'Nice to meet you']] },
        { k: 'draw', t: 'Draw your family celebrating a birthday and write: This is my … · مَعْرِضُ الصَّفِّ' }
      ],
      quiz: [
        ['Whose birthday is it?', ['Eman’s brother', 'Eman’s', 'Eman’s mother'], 'It’s my brother’s birthday today.'],
        ['How old is Ahmed today?', ['7', '6', '10'], 'He’s 7 today.'],
        ['What is Eman’s present?', ['a yo-yo', 'a kite', 'a doll'], 'It’s a yo-yo.'],
        ['Ahmed has got ____ hair and black eyes.', ['black', 'red', 'fair'], 'He’s got black hair and black eyes.'],
        ['Nice to meet you. — ____', ['Nice to meet you, too.', 'Goodbye.', 'I’m seven.'], 'Nice to meet you, too.'],
        ['«present» means:', ['هَدِيَّةٌ', 'كَعْكَةٌ', 'صُورَةٌ'], 'This is my present for my brother.']
      ] },
    { u: 4, t: 'Sounds and Spelling: ee, er, ar, o-e', page: 55, ic: '1f4a1',
      read: { t: 'Readers: The Goat Herd · Where Is Our Shark?', p: [
        'ee: see, tree, feet, sheep, teeth',
        'er: fern, her, sister, letter',
        'ar: car, star, shark, park, farm',
        'o-e: home, bone, rose, nose, stone'] },
      learn: [
        'ee صَوْتٌ طَوِيلٌ: f-ee-t · sh-ee-p.',
        'er: f-er-n · sist-er.',
        'ar: c-ar · sh-ar-k.',
        'o-e: الْـ e الْأَخِيرَةُ تُطِيلُ o: h-o-m-e · n-o-s-e. Tricky words: come, some, so, do.'
      ],
      acts: [
        { k: 'match', t: 'Which sound? · أَيُّ صَوْتٍ؟', pairs: [
          ['tree', 'ee'], ['feet', 'ee'], ['fern', 'er'], ['star', 'ar'], ['shark', 'ar'], ['home', 'o-e'], ['bone', 'o-e']], fixed: ['ee', 'er', 'ar', 'o-e'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['sh-ee-p', 'sh|ee|p', 'sh ee p'], ['f-ar-m', 'f|ar|m', 'f ar m'], ['f-er-n', 'f|er|n', 'f er n']] }
      ],
      quiz: [
        ['Which word has «ee»?', ['sheep', 'star', 'home'], 'sh-ee-p.'],
        ['Which word has «ar»?', ['shark', 'tree', 'fern'], 'sh-ar-k.'],
        ['⭐ st__', ['ar', 'ee', 'er'], 'star.'],
        ['🌳 tr__', ['ee', 'ar', 'oa'], 'tree.'],
        ['Which word has «o-e»?', ['nose', 'farm', 'feet'], 'n-o-s-e.'],
        ['Which word has «er»?', ['letter', 'park', 'teeth'], 'lett-er.']
      ] },
    { u: 4, t: 'Atomic’s Learning Club 2: There are four arms · In my town', page: 60, ic: '1f3e5',
      read: { t: 'A funny robot · In my town', p: [
        'Is there one arm? — No, there isn’t. There are four arms.',
        'Are there three legs? — Yes, there are. There are three legs.',
        'Social Studies: There are lots of buildings in my town. There is a hospital. There is a school.',
        'There are some shops. There are some houses. There is a café.'] },
      learn: [
        'Parts of the body: head, feet, leg, arm, hand.',
        'There is … لِلْمُفْرَدِ (There is a head.) · There are … لِلْجَمْعِ (There are two heads.)',
        'Places in a town: school, hospital, shops, houses, café.'
      ],
      acts: [
        { k: 'match', t: 'There is or There are?', pairs: [
          ['____ a hospital.', 'There is'], ['____ a café.', 'There is'], ['____ some shops.', 'There are'], ['____ some houses.', 'There are'], ['____ four arms.', 'There are']], fixed: ['There is', 'There are'] },
        { k: 'draw', t: 'Draw a funny monster and write: There are … There is … · أَرْسُمُ وَحْشًا مُضْحِكًا' }
      ],
      quiz: [
        ['Is there one arm? — No, there isn’t. There are ____ arms.', ['four', 'one', 'ten'], 'There are four arms.'],
        ['____ a school in my town.', ['There is', 'There are', 'They’re'], 'a school مُفْرَدٌ.'],
        ['____ some shops.', ['There are', 'There is', 'It’s'], 'shops جَمْعٌ.'],
        ['«hospital» means:', ['مُسْتَشْفَى', 'مَدْرَسَةٌ', 'مَقْهًى'], 'hospital = مُسْتَشْفَى.'],
        ['Where do we buy things?', ['shops', 'hospital', 'school'], 'We buy things at the shops.'],
        ['Are there three legs? — Yes, there ____.', ['are', 'is', 'isn’t'], 'Yes, there are.']
      ] },

    /* ============ Class Book 2B · Unit 5 ============ */
    { u: 5, t: 'Pets: What are these? They’re cats.', page: 10, ic: '1f408',
      read: { t: 'Chant: One pet, two pets', p: [
        'What are these? They’re cats. What are these? They’re dogs. Cats, dogs and rabbits. Hamsters and mice.',
        'One pet, two pets, three pets, four. Can you help me find some more?',
        'What are these? They’re parrots. What are these? They’re fish. Parrots, fish and spiders. Tortoises and snakes.',
        'One pet, two pets, three pets, four. Can you help me find some more?'] },
      learn: [
        'cat, dog, rabbit, hamster, mouse, parrot, tortoise, snake, fish, spider.',
        'What’s this? It’s a tortoise. · What are these? They’re rabbits.',
        'one mouse – two mice · one fish – two fish.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['rabbit', 'أَرْنَبٌ'], ['parrot', 'بَبَّغَاءُ'], ['tortoise', 'سُلَحْفَاةٌ'], ['snake', 'ثُعْبَانٌ'], ['spider', 'عَنْكَبُوتٌ']] },
        { k: 'match', t: 'One or two? · الْمُفْرَدُ وَالْجَمْعُ', pairs: [
          ['one cat', 'two cats'], ['one mouse', 'two mice'], ['one fish', 'two fish'], ['one parrot', 'two parrots']] }
      ],
      quiz: [
        ['🐇🐇 What are these? — ____', ['They’re rabbits.', 'It’s a rabbit.', 'They’re cats.'], 'جَمْعٌ: They’re …'],
        ['🐢 What’s this? — ____', ['It’s a tortoise.', 'They’re tortoises.', 'It’s a snake.'], 'مُفْرَدٌ: It’s a …'],
        ['one mouse – two ____', ['mice', 'mouses', 'mices'], 'mouse → mice.'],
        ['one fish – two ____', ['fish', 'fishes', 'fishs'], 'fish → fish.'],
        ['«hamster» is a ____.', ['pet', 'toy', 'food'], 'hamster حَيَوَانٌ أَلِيفٌ.'],
        ['«spider» means:', ['عَنْكَبُوتٌ', 'فَأْرٌ', 'سَمَكَةٌ'], 'spider = عَنْكَبُوتٌ.']
      ] },
    { u: 5, t: 'Story: The strange eggs · Take care of animals', page: 12, ic: '1f95a',
      read: { t: 'The strange eggs', p: [
        'Look. Let’s see the animals. — Good idea! — Yes, I like animals.',
        'These are hamsters. And these are baby rabbits. They’re small. — What are these? — They’re white mice. — And these are snakes. — It’s OK, Polly. Don’t worry!',
        'Wow! It’s a big spider! It’s got eight legs! — Oh, no! Where’s Polly? — Look! What are these? — They’re eggs. — Bad parrot! Bad cat! — Oh, dear.',
        'Be careful, Sami. — OK. — Six eggs. OK, that’s good.',
        'The next day: Look! Is it a baby parrot? — No, it isn’t. Look, no feathers. But it’s got a shell. — Oh! It’s a baby tortoise! — Yes! Now let’s go and see the mum!'] },
      learn: [
        'pet shop = مَتْجَرُ الْحَيَوَانَاتِ الْأَلِيفَةِ · strange = غَرِيبٌ · Don’t worry! = لَا تَقْلَقْ!',
        'Be careful! = انْتَبِهْ! · The next day = فِي الْيَوْمِ التَّالِي.',
        'Value: Take care of animals · أَرْعَى الْحَيَوَانَاتِ.'
      ],
      acts: [
        { k: 'match', t: 'Read and circle · مِنَ الْقِصَّةِ', pairs: [
          ['They’re … rabbits.', 'small'], ['They’re … mice.', 'white'], ['It’s a … spider.', 'big'], ['They’re … eggs.', 'tortoise']] },
        { k: 'draw', t: 'Think of a strange egg. What animal is inside? Draw it. · بَيْضَةٌ غَرِيبَةٌ' }
      ],
      quiz: [
        ['Where are the children?', ['In a pet shop', 'In a school', 'In a museum'], 'Let’s see the animals.'],
        ['The baby rabbits are ____.', ['small', 'big', 'long'], 'They’re small.'],
        ['The spider has got ____ legs.', ['eight', 'six', 'four'], 'It’s got eight legs!'],
        ['How many eggs are there?', ['six', 'two', 'ten'], 'Six eggs. OK, that’s good.'],
        ['What is inside the eggs?', ['baby tortoises', 'baby parrots', 'baby snakes'], 'Oh! It’s a baby tortoise!'],
        ['The value of the story is:', ['Take care of animals', 'Be tidy', 'Do exercise'], 'Values: Take care of animals.']
      ] },
    { u: 5, t: 'Animal bodies: It’s got a long tail.', page: 14, ic: '1f415',
      read: { t: 'Song: Can you guess?', p: [
        'I’ve got a new pet. Can you guess what it is? I’ve got a new pet. Now guess what it is!',
        'It’s got brown fur and it’s got a long tail. It’s got four legs and it’s got big teeth. What is it? What is it? Can you guess? It’s a dog. Yes, it is.',
        'It’s got four legs and it’s got a small head. It’s got a short tail and it’s got a shell. What is it? What is it? Can you guess? It’s a tortoise. Yes, it is.'] },
      learn: [
        'fur = فَرْوٌ · tail = ذَيْلٌ · teeth = أَسْنَانٌ · feathers = رِيشٌ · wings = أَجْنِحَةٌ · shell = صَدَفَةٌ (دِرْعٌ).',
        'big ✕ small · long ✕ short.',
        'It’s got big teeth. — Is it a rabbit? Yes, it is. / No, it isn’t.'
      ],
      acts: [
        { k: 'match', t: 'Which animal? · أَيُّ حَيَوَانٍ؟', pairs: [
          ['It’s got feathers and two wings.', 'parrot'], ['It’s got a big shell.', 'tortoise'], ['It’s got eight legs.', 'spider'], ['It’s got big teeth and long ears.', 'rabbit']] },
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [
          ['big', 'small'], ['long', 'short']] }
      ],
      quiz: [
        ['It’s got brown fur and a long tail. It’s got big teeth. It’s a ____.', ['dog', 'tortoise', 'parrot'], 'It’s a dog. Yes, it is.'],
        ['It’s got a short tail and a shell. It’s a ____.', ['tortoise', 'dog', 'cat'], 'It’s a tortoise.'],
        ['A parrot has got ____.', ['feathers', 'fur', 'a shell'], 'It’s got feathers and two wings.'],
        ['«tail» means:', ['ذَيْلٌ', 'رِيشٌ', 'جَنَاحٌ'], 'tail = ذَيْلٌ.'],
        ['The opposite of «long» is:', ['short', 'big', 'small'], 'long ✕ short.'],
        ['It’s ____ big teeth.', ['got', 'get', 'have'], 'It’s got big teeth.']
      ] },
    { u: 5, t: 'Culture: Al Dimaniyyat Islands Nature Reserve · Favourite animals', page: 16, ic: '1f422',
      read: { t: 'Al Dimaniyyat Islands Nature Reserve', p: [
        'My name’s Muna. I’m from Barka.',
        'This is Al Dimaniyyat Islands Nature Reserve. Can you see the islands? We can see lots of animals there. This is a turtle in the nature reserve. You can see lots of turtles here.',
        'This is An Naman Zoo. It’s in Barka. It’s got birds and snakes. They are in cages. We love the zoo!',
        'English in action: What’s your favourite animal? — My favourite animal is a cat. What about you? — I love hamsters. Hamsters are my favourite animals!'] },
      learn: [
        'island = جَزِيرَةٌ · turtle = سُلَحْفَاةٌ بَحْرِيَّةٌ · cage = قَفَصٌ · nature reserve = مَحْمِيَّةٌ طَبِيعِيَّةٌ.',
        'What’s your favourite animal? — My favourite animal is a … · What about you?',
        'Project: An animal poster — It’s a tiger. It’s got big teeth.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Read and order · أُرَتِّبُ الْحِوَارَ', items: [
          ['سُؤَالٌ', 'What’s|your|favourite|animal', 'What’s your favourite animal'],
          ['جَوَابٌ', 'My|favourite|animal|is|a|cat', 'My favourite animal is a cat']] },
        { k: 'pick', t: 'What’s your favourite animal? · حَيَوَانِي الْمُفَضَّلُ', items: [['🐈', 'cat'], ['🐕', 'dog'], ['🐇', 'rabbit'], ['🐹', 'hamster'], ['🦜', 'parrot'], ['🐢', 'tortoise']] }
      ],
      quiz: [
        ['Where is Muna from?', ['Barka', 'Muscat', 'Bediya'], 'I’m from Barka.'],
        ['What can you see lots of in the nature reserve?', ['turtles', 'cats', 'hamsters'], 'You can see lots of turtles here.'],
        ['An Naman Zoo has got birds and ____.', ['snakes', 'turtles', 'mice'], 'It’s got birds and snakes.'],
        ['The animals in the zoo are in ____.', ['cages', 'boxes', 'bags'], 'They are in cages.'],
        ['«island» means:', ['جَزِيرَةٌ', 'حَدِيقَةٌ', 'قَفَصٌ'], 'Can you see the islands?'],
        ['What’s your favourite animal? — ____', ['My favourite animal is a cat.', 'I’m from Barka.', 'They’re eggs.'], 'My favourite animal is a …']
      ] },
    { u: 5, t: 'Sounds and Spelling: ir, ea', page: 15, ic: '1f4a1',
      read: { t: 'Chants: ir, ea', p: [
        'ir, ir, shirt · ir, ir, dirt · ir, ir, first',
        'ir, ir, bird · ir, ir, girl · ir, ir, skirt',
        'ea: read, dream, beak, leaf, sea, beach',
        'The girl said, “This is my skirt.” The bird is on the swing.'] },
      learn: [
        'ir: b-ir-d · g-ir-l · sh-ir-t · d-ir-t.',
        'ea صَوْتٌ طَوِيلٌ مِثْلُ ee: s-ea · r-ea-d · l-ea-f.',
        'أُفَرِّقُ: ar (shark) / ir (shirt) / or (torch).'
      ],
      acts: [
        { k: 'match', t: 'ir or ea?', pairs: [
          ['bird', 'ir'], ['girl', 'ir'], ['shirt', 'ir'], ['sea', 'ea'], ['leaf', 'ea'], ['beach', 'ea']], fixed: ['ir', 'ea'] },
        { k: 'order', words: 1, t: 'Let’s spell! · أَتَهَجَّى', items: [
          ['sh-ir-t', 'sh|ir|t', 'sh ir t'], ['b-ea-ch', 'b|ea|ch', 'b ea ch']] }
      ],
      quiz: [
        ['🐦 b__d', ['ir', 'ea', 'ar'], 'bird.'],
        ['🌊 s__', ['ea', 'ir', 'oa'], 'sea.'],
        ['Which word has «ir»?', ['skirt', 'dream', 'beak'], 'sk-ir-t.'],
        ['Which word has «ea»?', ['leaf', 'girl', 'dirt'], 'l-ea-f.'],
        ['The bird is on the ____.', ['swing', 'skirt', 'beach'], 'The bird is on the swing.'],
        ['👕 sh__t', ['ir', 'ea', 'or'], 'shirt.']
      ] },

    /* ============ Unit 6 ============ */
    { u: 6, t: 'Food: I like apples. I don’t like pasta.', page: 20, ic: '1f34c',
      read: { t: 'Chant: I like apples', p: [
        'I like apples and I like oranges. I like bananas, too.',
        'I like beans, but I don’t like carrots. I don’t like carrots. Do you?',
        'I like tomatoes and I like peas. I like potatoes, too.',
        'I like rice, but I don’t like pasta. I don’t like pasta. Do you?'] },
      learn: [
        'apple, orange, banana, tomato, carrot, potato, beans, peas, rice, pasta.',
        'I like … = أُحِبُّ … · I don’t like … = لَا أُحِبُّ …',
        'one tomato – two tomatoes · one potato – two potatoes.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['banana', 'مَوْزٌ'], ['tomato', 'طَمَاطِمُ'], ['potato', 'بَطَاطِسُ'], ['peas', 'بَازِلَّاءُ'], ['rice', 'أَرُزٌّ']] },
        { k: 'pick', t: 'What do you like? · مَاذَا تُحِبُّ؟', items: [['🍎', 'I like apples.'], ['🍌', 'I like bananas.'], ['🍅', 'I like tomatoes.'], ['🥕', 'I like carrots.'], ['🍚', 'I like rice.'], ['🥔', 'I like potatoes.']] }
      ],
      quiz: [
        ['I like beans, but I ____ like carrots.', ['don’t', 'do', 'am'], 'I don’t like carrots.'],
        ['one tomato – two ____', ['tomatoes', 'tomatos', 'tomato'], 'نُضِيفُ es.'],
        ['«peas» means:', ['بَازِلَّاءُ', 'فَاصُولْيَاءُ', 'جَزَرٌ'], 'peas = بَازِلَّاءُ.'],
        ['I like rice, but I don’t like ____.', ['pasta', 'apples', 'bananas'], 'I don’t like pasta. Do you?'],
        ['Which is a fruit?', ['orange', 'potato', 'rice'], 'orange فَاكِهَةٌ.'],
        ['«I don’t like» means:', ['لَا أُحِبُّ', 'أُحِبُّ', 'أُرِيدُ'], 'don’t = لَا.']
      ] },
    { u: 6, t: 'Story: The farm · Eat healthy food', page: 22, ic: '1f331',
      read: { t: 'The farm', p: [
        'Let’s plant some vegetables! — Good idea! Look! Carrot, bean and tomato seeds. — I like carrots and beans. I like tomatoes, too.',
        'Hey, look. These are peas. — I don’t like peas, but I like potatoes. — Me, too. Let’s plant potatoes.',
        'OK. And rice, too. I like rice. — Is rice a plant? — Yes, it is. — Is pasta a plant? I like pasta. — No, it isn’t, Sami.',
        'Wow! Look! Look at all the vegetables! — Welcome! — Oh, no! Have we got water? — Look, I’ve got water!',
        'I’m hungry. — Me, too. — Come with me. Wow! Look! Bananas! — Yum! Do you like bananas? — Yes, I do. This farm is fun!'] },
      learn: [
        'plant = يَزْرَعُ / نَبَاتٌ · seeds = بُذُورٌ · vegetables = خَضْرَاوَاتٌ · hungry = جَائِعٌ.',
        'Is rice a plant? Yes, it is. · Is pasta a plant? No, it isn’t.',
        'Value: Eat healthy food · آكُلُ طَعَامًا صِحِّيًّا.'
      ],
      acts: [
        { k: 'match', t: 'Is it a plant? · هَلْ هُوَ نَبَاتٌ؟', pairs: [
          ['rice', 'Yes, it is.'], ['carrot', 'Yes, it is.'], ['banana', 'Yes, it is.'], ['pasta', 'No, it isn’t.']], fixed: ['Yes, it is.', 'No, it isn’t.'] },
        { k: 'pick', t: 'Healthy food · طَعَامٌ صِحِّيٌّ', items: [['🥕', 'carrots'], ['🍅', 'tomatoes'], ['🍌', 'bananas'], ['🫘', 'beans'], ['🥛', 'milk'], ['💧', 'water']] }
      ],
      quiz: [
        ['What do the children want to plant?', ['vegetables', 'toys', 'flowers'], 'Let’s plant some vegetables!'],
        ['Is pasta a plant?', ['No, it isn’t.', 'Yes, it is.', 'Yes, I do.'], 'No, it isn’t, Sami.'],
        ['Is rice a plant?', ['Yes, it is.', 'No, it isn’t.', 'No, I don’t.'], 'Is rice a plant? — Yes, it is.'],
        ['What fruit do they find?', ['bananas', 'apples', 'oranges'], 'Wow! Look! Bananas!'],
        ['«I’m hungry» means:', ['أَنَا جَائِعٌ', 'أَنَا تَعْبَانُ', 'أَنَا سَعِيدٌ'], 'hungry = جَائِعٌ.'],
        ['The value of the story is:', ['Eat healthy food', 'Be curious', 'Be prepared'], 'Values: Eat healthy food.']
      ] },
    { u: 6, t: 'Do you like chicken? Yes, I do.', page: 24, ic: '1f9c0',
      read: { t: 'Song: Do you like chicken?', p: [
        'Do you like chicken? Yes, I do. I like meat and I like fish, too.',
        'Do you like eggs? No, I don’t. I don’t like eggs or cheese. But I like fish. Oh yes, I like fish.',
        'Do you like milk? Yes, I do. I like milk and I like water, too.',
        'Do you like juice? No, I don’t. I don’t like juice or bread. But I like water. Oh yes, I like water.'] },
      learn: [
        'chicken, meat, fish, eggs, cheese, bread, milk, water, juice.',
        'Do you like …? = هَلْ تُحِبُّ …؟',
        'Yes, I do. = نَعَمْ · No, I don’t. = لَا.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['chicken', 'دَجَاجٌ'], ['cheese', 'جُبْنٌ'], ['bread', 'خُبْزٌ'], ['juice', 'عَصِيرٌ'], ['eggs', 'بَيْضٌ']] },
        { k: 'order', words: 1, t: 'Order and answer · أُرَتِّبُ', items: [
          ['سُؤَالٌ', 'Do|you|like|fish', 'Do you like fish'], ['جَوَابٌ', 'Yes|I|do', 'Yes I do'], ['جَوَابٌ', 'No|I|don’t', 'No I don’t']] }
      ],
      quiz: [
        ['Do you like chicken? — ____', ['Yes, I do.', 'Yes, it is.', 'I’m hungry.'], 'Yes, I do.'],
        ['Do you like eggs? — No, I ____.', ['don’t', 'do', 'isn’t'], 'No, I don’t.'],
        ['I don’t like eggs or cheese. But I like ____.', ['fish', 'bread', 'juice'], 'But I like fish.'],
        ['«milk» means:', ['حَلِيبٌ', 'مَاءٌ', 'عَصِيرٌ'], 'milk = حَلِيبٌ.'],
        ['____ you like bread?', ['Do', 'Is', 'Are'], 'Do you like …?'],
        ['Which is a drink?', ['water', 'meat', 'bread'], 'water مَشْرُوبٌ.']
      ] },
    { u: 6, t: 'Culture: Omani dishes · Asking for food and drink', page: 26, ic: '1f35a',
      read: { t: 'Omani dishes', p: [
        'People in Oman love eating Omani food.',
        'I like halwa! The word ‘halwa’ means sweet. Halwa has got almonds.',
        'I like shiwa! It’s my favourite food. We eat shiwa with rice. I like Omani bread! It’s got flour, water and salt in it.',
        'English in action: I’m hungry. Can I have an apple, please? — Yes, sure. What about a drink? — Yes, please. Can I have some milk, please? — Here you are. — Thank you.'] },
      learn: [
        'halwa = حَلْوَى عُمَانِيَّةٌ · almonds = لَوْزٌ · shiwa = شُوَاءٌ · flour = طَحِينٌ · salt = مِلْحٌ.',
        'Can I have …, please? = هَلْ يُمْكِنُ أَنْ آخُذَ … مِنْ فَضْلِكَ؟ — Yes, sure.',
        'Project: A poster about your favourite food — This is my favourite food. It’s … It’s got …'
      ],
      acts: [
        { k: 'match', t: 'Omani dishes · أَطْبَاقٌ عُمَانِيَّةٌ', pairs: [
          ['Halwa has got …', 'almonds'], ['We eat shiwa with …', 'rice'], ['Omani bread has got …', 'flour, water and salt']] },
        { k: 'order', words: 1, t: 'Ask for food · أَطْلُبُ الطَّعَامَ', items: [
          ['أَطْلُبُ', 'Can|I|have|an|apple|please', 'Can I have an apple please'], ['أَعْرِضُ', 'What|about|a|drink', 'What about a drink']] }
      ],
      quiz: [
        ['The word ‘halwa’ means ____.', ['sweet', 'good', 'hot'], 'The word ‘halwa’ means sweet.'],
        ['Halwa has got ____.', ['almonds', 'rice', 'meat'], 'Halwa has got almonds.'],
        ['We eat shiwa with ____.', ['rice', 'bread', 'pasta'], 'We eat shiwa with rice.'],
        ['Omani bread has got flour, water and ____.', ['salt', 'lemons', 'sugar'], 'It’s got flour, water and salt in it.'],
        ['Can I have some milk, please? — ____', ['Here you are.', 'No, I don’t.', 'I’m hungry.'], 'Here you are.'],
        ['I’m hungry. Can I have ____ apple, please?', ['an', 'a', 'some'], 'an apple.']
      ] },
    { u: 6, t: 'Sounds and Spelling: air, igh', page: 25, ic: '1f4a1',
      read: { t: 'Chants: air, igh', p: [
        'air: hair, chair, fair, pair, stairs',
        'igh: light, night, high, right, bright',
        'Sit on the chair. Brush your hair.',
        'The light is bright at night.'] },
      learn: [
        'air: ch-air · h-air · st-air-s.',
        'igh يُنْطَقُ مِثْلَ «آي»: l-igh-t · n-igh-t.',
        'Tricky words in sentences: Sit on the chair.'
      ],
      acts: [
        { k: 'match', t: 'air or igh?', pairs: [
          ['chair', 'air'], ['hair', 'air'], ['stairs', 'air'], ['light', 'igh'], ['night', 'igh'], ['high', 'igh']], fixed: ['air', 'igh'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['ch-air', 'ch|air', 'ch air'], ['n-igh-t', 'n|igh|t', 'n igh t']] }
      ],
      quiz: [
        ['🪑 ch___', ['air', 'igh', 'ir'], 'chair.'],
        ['🌙 n___t', ['igh', 'air', 'ea'], 'night.'],
        ['Which word has «air»?', ['hair', 'light', 'bird'], 'h-air.'],
        ['Which word has «igh»?', ['bright', 'pair', 'sea'], 'br-igh-t.'],
        ['The light is ____ at night.', ['bright', 'hair', 'chair'], 'The light is bright at night.'],
        ['💡 l___t', ['igh', 'air', 'oa'], 'light.']
      ] },
    { u: 6, t: 'Atomic’s Learning Club 3: Numbers 11–20 · How much is it?', page: 32, ic: '1f4b0',
      read: { t: 'At the clothes shop', p: [
        'What would you like? — I’d like a blue T-shirt, please.',
        'Here you are. — Thank you.',
        'How much is it? — It’s two rials.',
        'Here you are. — Thank you. Here’s your T-shirt. — Thank you.'] },
      learn: [
        'eleven 11 · twelve 12 · thirteen 13 · fourteen 14 · fifteen 15 · sixteen 16 · seventeen 17 · eighteen 18 · nineteen 19 · twenty 20.',
        'What would you like? = مَاذَا تُرِيدُ؟ — I’d like a …, please.',
        'How much is it? = بِكَمْ هَذَا؟ — It’s two rials. (OMR = رِيَالٌ عُمَانِيٌّ)'
      ],
      acts: [
        { k: 'match', t: 'Match the number · أَصِلُ', pairs: [
          ['12', 'twelve'], ['13', 'thirteen'], ['15', 'fifteen'], ['18', 'eighteen'], ['20', 'twenty']] },
        { k: 'order', words: 1, t: 'Buying clothes · أَشْتَرِي', items: [
          ['الْبَائِعُ', 'What|would|you|like', 'What would you like'], ['أَطْلُبُ', 'I’d|like|a|blue|T-shirt', 'I’d like a blue T-shirt'], ['أَسْأَلُ', 'How|much|is|it', 'How much is it']] }
      ],
      quiz: [
        ['«seventeen» =', ['17', '7', '70'], 'seventeen = 17.'],
        ['«twenty» =', ['20', '12', '2'], 'twenty = 20.'],
        ['How much is it? — ____', ['It’s two rials.', 'It’s blue.', 'I’d like a T-shirt.'], 'It’s two rials.'],
        ['What would you like? — ____', ['I’d like a blue T-shirt, please.', 'It’s two rials.', 'Thank you.'], 'I’d like …'],
        ['What colour is the T-shirt in the story?', ['blue', 'yellow', 'red'], 'I’d like a blue T-shirt, please.'],
        ['10 + 9 = ____', ['nineteen', 'eighteen', 'twenty'], '19 = nineteen.']
      ] },

    /* ============ Unit 7 ============ */
    { u: 7, t: 'Weather: What’s the weather like? It’s sunny.', page: 34, ic: '2600-fe0f',
      read: { t: 'Chant: What’s the weather like today?', p: [
        'What’s the weather like today? What’s the weather like?',
        'It’s hot and it’s sunny. It isn’t cold or foggy. It isn’t cloudy or stormy. It’s hot and sunny today.',
        'What’s the weather like today? What’s the weather like?',
        'It’s cold and it’s snowy. It isn’t hot or sunny. It isn’t windy or rainy. It’s cold and snowy today.'] },
      learn: [
        'sunny = مُشْمِسٌ · cloudy = غَائِمٌ · rainy = مُمْطِرٌ · windy = عَاصِفٌ · foggy = ضَبَابِيٌّ · stormy = عَاصِفٌ بِرَعْدٍ · snowy = مُثْلِجٌ · hot = حَارٌّ · cold = بَارِدٌ.',
        'What’s the weather like? = كَيْفَ الطَّقْسُ؟ — It’s cloudy.',
        'It isn’t … = لَيْسَ …'
      ],
      acts: [
        { k: 'match', t: 'Match the weather · أَصِلُ', pairs: [
          ['☀️', 'sunny'], ['☁️', 'cloudy'], ['🌧️', 'rainy'], ['🌬️', 'windy'], ['❄️', 'snowy']] },
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [
          ['hot', 'cold'], ['sunny', 'cloudy']] }
      ],
      quiz: [
        ['🌧️ What’s the weather like?', ['It’s rainy.', 'It’s sunny.', 'It’s hot.'], 'rainy = مُمْطِرٌ.'],
        ['❄️ It’s ____.', ['snowy', 'windy', 'foggy'], 'snowy = مُثْلِجٌ.'],
        ['It’s hot and sunny. It isn’t ____.', ['cold', 'hot', 'sunny'], 'hot ✕ cold.'],
        ['«foggy» means:', ['ضَبَابِيٌّ', 'مُمْطِرٌ', 'حَارٌّ'], 'foggy = ضَبَابِيٌّ.'],
        ['____ the weather like?', ['What’s', 'Where’s', 'Who’s'], 'What’s the weather like?'],
        ['It’s cold and it’s snowy. It isn’t ____ or rainy.', ['windy', 'cold', 'snowy'], 'It isn’t windy or rainy.']
      ] },
    { u: 7, t: 'Story: Bad weather · Be prepared', page: 36, ic: '1f327-fe0f',
      read: { t: 'Bad weather', p: [
        'What’s the weather like, Jack? — It’s cold. Brr! I’m wearing a jumper and trousers. — Is it rainy? — No, it isn’t rainy. It’s foggy.',
        'Hey! Let’s make a sandcastle! — Good idea! — Here you are, Fatma! Put this on!',
        'Later… It’s hot and sunny now. — Look, Polly has got a hat! — Later… Oh, no! It’s windy. — Polly, stop! — Uh-oh! Where’s Atomic?',
        'Later… Hey, look! Atomic is in the sandcastle! — Let’s help. — Good parrot, Polly! — Well done, Polly! — Oh, no! Now it’s rainy! Hurry up! Run!',
        'The weather is bad today! — Yes! Foggy, sunny, windy and stormy! — Milk and cookies for you. — Yum! Windy and rainy weather is good!'] },
      learn: [
        'sandcastle = قَلْعَةٌ مِنَ الرَّمْلِ · Later… = لَاحِقًا · Hurry up! Run! = أَسْرِعُوا! ارْكُضُوا!',
        'تَغَيَّرَ الطَّقْسُ فِي الْقِصَّةِ: foggy ← sunny ← windy ← rainy ← stormy.',
        'Value: Be prepared · أَكُونُ مُسْتَعِدًّا.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Put the weather in order · أُرَتِّبُ الطَّقْسَ فِي الْقِصَّةِ', items: [
          ['رَتِّبْ', 'foggy|sunny|windy|rainy', 'foggy sunny windy rainy']] },
        { k: 'draw', t: 'Draw your clothes in stormy weather. · مَلَابِسِي فِي الطَّقْسِ الْعَاصِفِ' }
      ],
      quiz: [
        ['At the start, Jack is wearing a jumper and ____.', ['trousers', 'shorts', 'a skirt'], 'I’m wearing a jumper and trousers.'],
        ['Is it rainy at the start?', ['No, it’s foggy.', 'Yes, it is.', 'No, it’s snowy.'], 'No, it isn’t rainy. It’s foggy.'],
        ['What do the children make?', ['a sandcastle', 'a robot', 'a kite'], 'Let’s make a sandcastle!'],
        ['Where is Atomic?', ['in the sandcastle', 'under the table', 'in the bag'], 'Atomic is in the sandcastle!'],
        ['What does Mum give them?', ['milk and cookies', 'juice and bread', 'rice and fish'], 'Milk and cookies for you.'],
        ['The value of the story is:', ['Be prepared', 'Be curious', 'Be tidy'], 'Values: Be prepared.']
      ] },
    { u: 7, t: 'Clothes: I’m wearing a coat and trousers.', page: 38, ic: '1f9e5',
      read: { t: 'Song: It’s sunny in my garden', p: [
        'It’s sunny in my garden. It’s very hot today. I’m wearing a skirt and a T-shirt. And shoes on my feet.',
        'I’m wearing shorts and a T-shirt. No shoes on my feet.',
        'It’s snowy in my garden. It’s very cold today. I’m wearing a coat and trousers. And boots on my feet.',
        'I’m wearing a jumper and trousers. And shoes on my feet.'] },
      learn: [
        'T-shirt, skirt, shorts, shoes · jumper, coat, trousers, boots.',
        'I’m wearing … = أَلْبَسُ …',
        'Play a guessing game: I’m wearing a jumper, trousers and shoes. What’s the weather like? — It’s cold!'
      ],
      acts: [
        { k: 'match', t: 'Hot or cold? · حَارٌّ أَمْ بَارِدٌ؟', pairs: [
          ['shorts', 'hot'], ['T-shirt', 'hot'], ['skirt', 'hot'], ['coat', 'cold'], ['jumper', 'cold'], ['boots', 'cold']], fixed: ['hot', 'cold'] },
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['coat', 'مِعْطَفٌ'], ['trousers', 'بِنْطَالٌ'], ['boots', 'حِذَاءٌ طَوِيلٌ'], ['jumper', 'كَنْزَةٌ صُوفِيَّةٌ']] }
      ],
      quiz: [
        ['It’s very cold. I’m wearing a ____.', ['coat', 'T-shirt', 'skirt'], 'نَلْبَسُ الْمِعْطَفَ فِي الْبَرْدِ.'],
        ['It’s very hot. I’m wearing ____.', ['shorts', 'boots', 'a coat'], 'I’m wearing shorts and a T-shirt.'],
        ['«trousers» means:', ['بِنْطَالٌ', 'قَمِيصٌ', 'حِذَاءٌ'], 'trousers = بِنْطَالٌ.'],
        ['It’s snowy. … And ____ on my feet.', ['boots', 'shorts', 'a hat'], 'And boots on my feet.'],
        ['I’m ____ a jumper.', ['wearing', 'wear', 'got'], 'I’m wearing …'],
        ['Which do we wear on our feet?', ['shoes', 'skirt', 'jumper'], 'shoes on my feet.']
      ] },
    { u: 7, t: 'Culture: Sandstorms · Giving instructions', page: 40, ic: '1f3d6-fe0f',
      read: { t: 'Sandstorms', p: [
        'My name’s Khalid. I live in Bediya. Today there is a sandstorm here. Be careful!',
        'In a sandstorm it’s very windy. You can’t see the houses and buildings.',
        'Look! The roads and cars are orange because of the sand.',
        'In a sandstorm we hurry home. We close the doors and windows. We stay in the house.',
        'English in action: Brrr. It’s cold. — Put on your coat! — Good idea. · Phew! It’s hot. — Take off your jumper! — Good idea.'] },
      learn: [
        'sandstorm = عَاصِفَةٌ رَمْلِيَّةٌ · sand = رَمْلٌ · road = طَرِيقٌ · hurry = نُسْرِعُ.',
        'Put on your coat! = الْبَسْ مِعْطَفَكَ! · Take off your jumper! = اخْلَعْ كَنْزَتَكَ!',
        'Project: A poster about your favourite weather — It’s sunny. I’m wearing a dishdasha and a hat.'
      ],
      acts: [
        { k: 'match', t: 'Read and match · أَصِلُ', pairs: [
          ['Brrr. It’s cold!', 'Put on your jumper!'], ['Phew! It’s hot!', 'Take off your coat!'], ['It’s rainy!', 'Put on your boots!']] },
        { k: 'pick', t: 'What do we do in a sandstorm? · مَاذَا نَفْعَلُ فِي الْعَاصِفَةِ الرَّمْلِيَّةِ؟', items: [['🏃', 'We hurry home.'], ['🚪', 'We close the doors.'], ['🪟', 'We close the windows.'], ['🏠', 'We stay in the house.']] }
      ],
      quiz: [
        ['Where does Khalid live?', ['Bediya', 'Barka', 'Muscat'], 'I live in Bediya.'],
        ['In a sandstorm it’s very ____.', ['windy', 'snowy', 'cold'], 'In a sandstorm it’s very windy.'],
        ['Why are the roads and cars orange?', ['because of the sand', 'because of the rain', 'because of the sun'], 'because of the sand.'],
        ['In a sandstorm we ____ the doors and windows.', ['close', 'open', 'paint'], 'We close the doors and windows.'],
        ['Phew! It’s hot. — ____', ['Take off your jumper!', 'Put on your coat!', 'Put on your boots!'], 'نَخْلَعُ الْكَنْزَةَ فِي الْحَرِّ.'],
        ['Brrr. It’s cold. — Put on your ____!', ['coat', 'shorts', 'T-shirt'], 'Put on your coat!']
      ] },
    { u: 7, t: 'Sounds and Spelling: a-e, ai, ay, oi, oy', page: 39, ic: '1f4a1',
      read: { t: 'Chants: ay, oy', p: [
        'a-e, ai, ay: cake, rain, day, play, say, tray',
        'oi, oy: coin, soil, boy, toy, enjoy',
        'Let’s play in the rain today!',
        'The boy has got a toy.'] },
      learn: [
        'صَوْتُ «a» الطَّوِيلُ يُكْتَبُ: a-e (cake) · ai (rain) · ay (day — فِي آخِرِ الْكَلِمَةِ).',
        'صَوْتُ «oi» يُكْتَبُ: oi (coin — فِي وَسَطِ الْكَلِمَةِ) · oy (boy — فِي آخِرِ الْكَلِمَةِ).',
        'play, say, tray, toy, enjoy.'
      ],
      acts: [
        { k: 'match', t: 'Which spelling? · أَيُّ كِتَابَةٍ؟', pairs: [
          ['day', 'ay'], ['play', 'ay'], ['rain', 'ai'], ['cake', 'a-e'], ['boy', 'oy'], ['toy', 'oy'], ['coin', 'oi']], fixed: ['a-e', 'ai', 'ay', 'oi', 'oy'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['pl-ay', 'pl|ay', 'pl ay'], ['b-oy', 'b|oy', 'b oy']] }
      ],
      quiz: [
        ['Which word has «ay»?', ['play', 'rain', 'coin'], 'pl-ay.'],
        ['Which word has «oy»?', ['toy', 'soil', 'cake'], 't-oy.'],
        ['👦 b__', ['oy', 'oi', 'ay'], 'boy.'],
        ['🪙 c__n', ['oi', 'oy', 'ai'], 'coin.'],
        ['Let’s ____ in the rain today!', ['play', 'toy', 'coin'], 'Let’s play in the rain today!'],
        ['📅 d__', ['ay', 'ai', 'oy'], 'day.']
      ] },

    /* ============ Unit 8 ============ */
    { u: 8, t: 'Rooms: Where’s my mum? She’s in the garden.', page: 44, ic: '1f3e0',
      read: { t: 'Chant: Where’s my mum?', p: [
        'Where’s my mum? She isn’t in the bedroom. She isn’t in the bathroom. She isn’t in the kitchen. She isn’t in the house!',
        'Where is she? Can you see? Yes. She’s in the garden.',
        'Where’s my dad? He isn’t in the living room. He isn’t in the hall. He isn’t on the balcony. He isn’t in the flat!',
        'Where is he? Can you see? Yes. He’s in the garage.'] },
      learn: [
        'flat = شَقَّةٌ · house = بَيْتٌ · hall = مَمَرٌّ · kitchen = مَطْبَخٌ · living room = غُرْفَةُ الْجُلُوسِ · bedroom = غُرْفَةُ النَّوْمِ · bathroom = الْحَمَّامُ · balcony = شُرْفَةٌ · garden = حَدِيقَةٌ · garage = مَرْأَبٌ.',
        'Where’s my dad? He’s in the garden. He isn’t in the bedroom.',
        'She’s = She is · He isn’t = He is not.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['kitchen', 'مَطْبَخٌ'], ['bedroom', 'غُرْفَةُ النَّوْمِ'], ['balcony', 'شُرْفَةٌ'], ['garage', 'مَرْأَبٌ'], ['garden', 'حَدِيقَةٌ']] },
        { k: 'match', t: 'From the chant · مِنَ الْأُنْشُودَةِ', pairs: [
          ['Where’s my mum?', 'She’s in the garden.'], ['Where’s my dad?', 'He’s in the garage.']] }
      ],
      quiz: [
        ['Where’s Mum in the chant?', ['in the garden', 'in the kitchen', 'in the bedroom'], 'Yes. She’s in the garden.'],
        ['Where’s Dad in the chant?', ['in the garage', 'in the hall', 'on the balcony'], 'Yes. He’s in the garage.'],
        ['We sleep in the ____.', ['bedroom', 'kitchen', 'garage'], 'bedroom = غُرْفَةُ النَّوْمِ.'],
        ['We cook in the ____.', ['kitchen', 'bathroom', 'garden'], 'kitchen = مَطْبَخٌ.'],
        ['She ____ in the bathroom.', ['isn’t', 'aren’t', 'don’t'], 'She isn’t in the bathroom.'],
        ['«balcony» means:', ['شُرْفَةٌ', 'مَمَرٌّ', 'سَطْحٌ'], 'balcony = شُرْفَةٌ.']
      ] },
    { u: 8, t: 'Story: The hidden treasure · Be curious', page: 46, ic: '1f5fa-fe0f',
      read: { t: 'The hidden treasure', p: [
        'Hello, Mr Newton. Is Lily at home? — Yes, she is. She’s in her bedroom. — Thank you.',
        'Hi, Lisa. Where’s Lily? — She’s in the garage. She’s tidying up.',
        'It’s a map! — Yes. And look at this. — Who is she? — I don’t know, but she’s in my garden! — What’s this box? — I know! It’s treasure! — Yes! And it’s in the garden! Let’s find it!',
        'This is the lemon tree. — This is the house… and this is the garage. — So the treasure is under the swing! — Polly and Atomic are helping, too. Look!',
        'Oh! It isn’t treasure. — No. It’s an old photo album. How interesting!'] },
      learn: [
        'treasure = كَنْزٌ · map = خَرِيطَةٌ · hidden = مَخْفِيٌّ · photo album = أَلْبُومُ صُوَرٍ.',
        'Is Lily at home? Yes, she is. She’s in her bedroom.',
        'Value: Be curious · أَكُونُ مُحِبًّا لِلِاسْتِطْلَاعِ.'
      ],
      acts: [
        { k: 'match', t: 'Read and circle · مِنَ الْقِصَّةِ', pairs: [
          ['Where’s Lisa?', 'She’s in the bedroom.'], ['Where’s Lily?', 'She’s in the garage.'], ['Where’s the box?', 'It’s in the garden.'], ['What’s in the box?', 'an old photo album']] },
        { k: 'draw', t: 'Make a photo album with your family photos. Who is in the photos? · أَلْبُومُ صُوَرِ أُسْرَتِي' }
      ],
      quiz: [
        ['Where’s Lily?', ['in the garage', 'in the kitchen', 'in the garden'], 'She’s in the garage. She’s tidying up.'],
        ['What do the children find in the garage?', ['a map', 'a ball', 'a cake'], 'It’s a map!'],
        ['Where is the treasure on the map?', ['under the swing', 'in the kitchen', 'on the balcony'], 'So the treasure is under the swing!'],
        ['What is in the box?', ['an old photo album', 'gold', 'toys'], 'It’s an old photo album. How interesting!'],
        ['«treasure» means:', ['كَنْزٌ', 'خَرِيطَةٌ', 'صُنْدُوقٌ'], 'treasure = كَنْزٌ.'],
        ['The value of the story is:', ['Be curious', 'Be prepared', 'Eat healthy food'], 'Values: Be curious.']
      ] },
    { u: 8, t: 'Helping at home: He’s tidying up.', page: 48, ic: '1f9f9',
      read: { t: 'Song: Let’s all help at home', p: [
        'Safa’s in her bedroom. She’s making the bed. Hamza’s in the bathroom. He’s cleaning the floor.',
        'I’m in the garden with my mum. I’m washing the car. I’m at home with my family. Let’s all help at home.',
        'Hamza’s in the kitchen. He’s laying the table. Safa’s in the living room. She’s tidying up.',
        'I’m on the balcony with my dad. I’m watering the plants. I’m at home with my family. Let’s all help at home.'] },
      learn: [
        'tidy up = يُرَتِّبُ · make the bed = يُرَتِّبُ السَّرِيرَ · water the plants = يَسْقِي النَّبَاتَاتِ · clean the floor = يُنَظِّفُ الْأَرْضِيَّةَ · lay the table = يُجَهِّزُ الْمَائِدَةَ · wash the car = يَغْسِلُ السَّيَّارَةَ.',
        'He’s / She’s + فِعْلٌ + ing: He’s tidying up. She’s making the bed.',
        'make → making · tidy → tidying · water → watering.'
      ],
      acts: [
        { k: 'match', t: 'Where are they? What are they doing? · مِنَ الْأُغْنِيَةِ', pairs: [
          ['Safa’s in her bedroom.', 'She’s making the bed.'], ['Hamza’s in the bathroom.', 'He’s cleaning the floor.'], ['Hamza’s in the kitchen.', 'He’s laying the table.'], ['Safa’s in the living room.', 'She’s tidying up.']] },
        { k: 'order', words: 1, t: 'Order and write · أُرَتِّبُ', items: [
          ['رَتِّبْ', 'He’s|making|the|bed', 'He’s making the bed'], ['رَتِّبْ', 'She’s|washing|the|car', 'She’s washing the car']] }
      ],
      quiz: [
        ['Where is Safa making the bed?', ['in her bedroom', 'in the kitchen', 'in the garden'], 'Safa’s in her bedroom. She’s making the bed.'],
        ['What is Hamza doing in the kitchen?', ['He’s laying the table.', 'He’s washing the car.', 'He’s sleeping.'], 'He’s laying the table.'],
        ['I’m on the balcony with my dad. I’m ____ the plants.', ['watering', 'washing', 'making'], 'I’m watering the plants.'],
        ['She’s ____ up.', ['tidying', 'tidy', 'tidies'], 'She’s tidying up.'],
        ['«wash the car» means:', ['يَغْسِلُ السَّيَّارَةَ', 'يُرَتِّبُ السَّرِيرَ', 'يَسْقِي النَّبَاتَاتِ'], 'wash = يَغْسِلُ.'],
        ['Let’s all ____ at home.', ['help', 'sleep', 'run'], 'Let’s all help at home.']
      ] },
    { u: 8, t: 'Culture: Unusual homes · Asking for and offering to help', page: 50, ic: '1f3f0',
      read: { t: 'Unusual homes', p: [
        'This home is in a tree! This is the living room and the balcony. Can you see two chairs and a sofa?',
        'This bedroom is in a tent! Can you see the bed and the plants?',
        'This home is in a cave. This is the living room. It is the dining room, too. This dining room is on a boat. There’s a table and two chairs.',
        'English in action: Can you help me, please? — Sure. What can I do? — Can you help me lay the table? — Yes, of course. — Thank you.'] },
      learn: [
        'tent = خَيْمَةٌ · cave = كَهْفٌ · boat = قَارِبٌ · dining room = غُرْفَةُ الطَّعَامِ · sofa = أَرِيكَةٌ.',
        'Can you help me, please? = هَلْ تُسَاعِدُنِي مِنْ فَضْلِكَ؟ — Sure. What can I do?',
        'Project: A class book — This is Al Alam Palace. It’s in Muscat. This is the garden.'
      ],
      acts: [
        { k: 'match', t: 'Where is it? · أَيْنَ هُوَ؟', pairs: [
          ['The bedroom is in a …', 'tent'], ['The living room is in a …', 'cave'], ['The dining room is on a …', 'boat'], ['The balcony is in a …', 'tree']] },
        { k: 'order', words: 1, t: 'Ask for help · أَطْلُبُ الْمُسَاعَدَةَ', items: [
          ['أَطْلُبُ', 'Can|you|help|me|please', 'Can you help me please'], ['أَعْرِضُ', 'Sure|What|can|I|do', 'Sure What can I do']] }
      ],
      quiz: [
        ['Where is the bedroom with the bed and plants?', ['in a tent', 'in a cave', 'on a boat'], 'This bedroom is in a tent!'],
        ['Which home is in a cave?', ['a living room and dining room', 'a garage', 'a kitchen'], 'This is the living room. It is the dining room, too.'],
        ['The dining room on the boat has got a table and two ____.', ['chairs', 'beds', 'sofas'], 'There’s a table and two chairs.'],
        ['Can you help me, please? — ____', ['Sure. What can I do?', 'No, I don’t.', 'It’s sunny.'], 'Sure. What can I do?'],
        ['Can you help me ____ the table?', ['lay', 'wash', 'water'], 'lay the table.'],
        ['Al Alam Palace is in ____.', ['Muscat', 'Barka', 'Bediya'], 'It’s in Muscat.']
      ] },
    { u: 8, t: 'Sounds and Spelling: ou, ow', page: 49, ic: '1f4a1',
      read: { t: 'Chants: ou, ow', p: [
        'ou: house, mouse, cloud, shout, round',
        'ow: cow, how, now, down, town, brown',
        'How now, brown cow!',
        'The mouse is in the house.'] },
      learn: [
        'صَوْتُ «aw» يُكْتَبُ: ou (house — فِي وَسَطِ الْكَلِمَةِ) · ow (cow — غَالِبًا فِي آخِرِ الْكَلِمَةِ).',
        'h-ou-se · m-ou-se · c-ow · d-ow-n · t-ow-n.',
        'How now, brown cow!'
      ],
      acts: [
        { k: 'match', t: 'ou or ow?', pairs: [
          ['house', 'ou'], ['mouse', 'ou'], ['cloud', 'ou'], ['cow', 'ow'], ['town', 'ow'], ['brown', 'ow']], fixed: ['ou', 'ow'] },
        { k: 'order', words: 1, t: 'Let’s blend! · أَدْمُجُ', items: [
          ['m-ou-se', 'm|ou|se', 'm ou se'], ['t-ow-n', 't|ow|n', 't ow n']] }
      ],
      quiz: [
        ['🐄 c__', ['ow', 'ou', 'oy'], 'cow.'],
        ['🏠 h__se', ['ou', 'ow', 'oo'], 'house.'],
        ['Which word has «ow»?', ['down', 'cloud', 'shout'], 'd-ow-n.'],
        ['Which word has «ou»?', ['round', 'now', 'cow'], 'r-ou-nd.'],
        ['The ____ is in the house.', ['mouse', 'cow', 'town'], 'The mouse is in the house.'],
        ['How now, ____ cow!', ['brown', 'down', 'town'], 'How now, brown cow!']
      ] },
    { u: 8, t: 'Atomic’s Learning Club 4: Sports and hobbies · I can / I can’t', page: 56, ic: '1f3c0',
      read: { t: 'Can you play the guitar?', p: [
        'I can play hockey. I can fly a kite!',
        'Can you play the guitar? — No, I can’t.',
        'Can you jump? — Yes, I can!',
        'Hi! My name is Saif. I can fly a kite. I can’t play badminton. I can ride a bike. I can’t play the guitar. I can play football. I can’t play hockey.'] },
      learn: [
        'play hockey, play football, play tennis, play badminton, play table tennis, play basketball, play the guitar, fly a kite, ride a bike, paint.',
        'I can … = أَسْتَطِيعُ … · I can’t … = لَا أَسْتَطِيعُ …',
        'Can you …? — Yes, I can. / No, I can’t.'
      ],
      acts: [
        { k: 'match', t: 'What can Saif do? · مَاذَا يَسْتَطِيعُ سَيْفٌ؟', pairs: [
          ['fly a kite', 'He can.'], ['ride a bike', 'He can.'], ['play football', 'He can.'], ['play badminton', 'He can’t.'], ['play the guitar', 'He can’t.'], ['play hockey', 'He can’t.']], fixed: ['He can.', 'He can’t.'] },
        { k: 'pick', t: 'What can you do? · مَاذَا أَسْتَطِيعُ؟', items: [['⚽', 'I can play football.'], ['🎾', 'I can play tennis.'], ['🏀', 'I can play basketball.'], ['🎸', 'I can play the guitar.'], ['🚲', 'I can ride a bike.'], ['🎨', 'I can paint.']] }
      ],
      quiz: [
        ['Can you jump? — ____', ['Yes, I can!', 'Yes, I do.', 'Yes, it is.'], 'Yes, I can!'],
        ['Can you play the guitar? — No, I ____.', ['can’t', 'don’t', 'isn’t'], 'No, I can’t.'],
        ['Saif can ____ a kite.', ['fly', 'ride', 'play'], 'I can fly a kite.'],
        ['Saif can’t play ____.', ['badminton', 'football', 'kites'], 'I can’t play badminton.'],
        ['We ____ a bike.', ['ride', 'fly', 'play'], 'ride a bike.'],
        ['«I can’t» means:', ['لَا أَسْتَطِيعُ', 'أَسْتَطِيعُ', 'أُحِبُّ'], 'can’t = لَا أَسْتَطِيعُ.']
      ] }
  ];

  /* المعرّف حسب الكتاب ورقم الدرس داخله (a = 2A، b = 2B) */
  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g02-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g02/english'] = {
    grade: 2, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Team Together Oman — Class Book 2A & 2B, Activity Book 2A & 2B, Sounds and Spelling Book 2A & 2B (Grade 2) — وِزَارَةُ التَّرْبِيَةِ وَالتَّعْلِيمِ، سَلْطَنَةُ عُمَانَ'
  };
})();
