/* src/grades/g04-english.js — الصف الرابع · اللغة الإنجليزية «Team Together Oman 4A / 4B»
   المصدر: كتابا الطالب Class Book 4A و4B وكتابا النشاط Activity Book 4A و4B، وزارة التربية والتعليم – سلطنة عُمان.
   المفردات والقواعد والثقافة وفق «Scope and sequence» في الكتابين؛ مقاطع القصص مختصرة من نصوص الكتاب (ملاحظات: tools/grades/g04/english/notes.md).
   «Welcome» دُمج في الوحدة الأولى، و«Bo's Learning Club» (Language booster + Maths/Science/Social Studies) دُمج درسًا أخيرًا في الوحدة التي يليها.
   المعرّف = g04-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick (اختيار حر) · match (مطابقة) · draw (رسم وكتابة) · order (ترتيب) */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'New school · مَدْرَسَةٌ جَدِيدَةٌ', ic: '1f3eb', page: 14,
      ask: 'When do you have Maths? How often do you play football?',
      goals: ['أَتَعَرَّفُ الْجِيرَانَ الْجُدُدَ: Where are you from? I’m from Oman. · أَعُدُّ مِنْ 50 إِلَى 100.', 'أُسَمِّي الْمَوَادَّ وَأَمَاكِنَ الْمَدْرَسَةِ: Maths, Science, Arabic, Islamic Studies, P.E., ICT, Art, science lab, headteacher, school nurse.', 'أَصِفُ جَدْوَلِي: We have Maths on Tuesdays at quarter past eleven.', 'أَسْتَخْدِمُ always, often, sometimes, never, once a week, twice a week · أُرَتِّبُ مَوْعِدًا: Do you want to play football tomorrow?'],
      concepts: ['countries and nationalities', 'school subjects', 'present simple with days and times', 'adverbs of frequency'],
      skills: ['speaking', 'reading a diary', 'writing a description', 'phonics: y (my, fly)'],
      values: ['Respect everyone · أَحْتَرِمُ الْجَمِيعَ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Picnic time! · وَقْتُ النُّزْهَةِ', ic: '1f37d-fe0f', page: 36,
      ask: 'Is there any lemonade? Are there any apples?',
      goals: ['أُسَمِّي الطَّعَامَ وَالشَّرَابَ: fruit, vegetables, sandwiches, cereal, noodles, milkshake, crisps, cupcakes, salad, lemonade.', 'أُسَمِّي الْأَوْعِيَةَ: a can of, a bottle of, a bowl of, a cup of, a glass of, a plate of, a box of, a bag of.', 'أَصِفُ: There’s a lot of salad and a little lemonade. There aren’t any cupcakes.', 'أَتَسَوَّقُ: Can I have six apples, please? · أَقْرَأُ وَصْفَةً وَأَكْتُبُهَا · أَتَعَلَّمُ الْأَحْجَامَ وَالْأَشْكَالَ.'],
      concepts: ['food and drinks', 'containers', 'there is / there are', 'a lot of / a little / any', 'shapes and sizes'],
      skills: ['speaking', 'reading a recipe', 'writing a recipe', 'phonics: ow (snow)'],
      values: ['Work as a team · أَعْمَلُ مَعَ الْفَرِيقِ'] },
    { n: 3, sem: 1, bk: 'a', t: 'Along the wadi · عَلَى طُولِ الْوَادِي', ic: '1f3de-fe0f', page: 62,
      ask: 'Is a mountain higher than a hill? What is the highest mountain in Oman?',
      goals: ['أُسَمِّي التَّضَارِيسَ: desert, river, mountain, lake, waterfall, oasis, wadi, city, town, forest, hill, island.', 'أَصِفُ: deep, dry, high, long, low, wide.', 'أُقَارِنُ: A mountain is higher than a hill. Jabal Shams is the highest mountain in Oman.', 'أَسْأَلُ عَنِ الطَّرِيقِ: Excuse me, can you tell me the way to the park, please? · أَكْتُبُ مَلَفَّ حَقَائِقَ.'],
      concepts: ['landscapes', 'adjectives', 'comparatives and superlatives', 'nature reserves in Oman'],
      skills: ['speaking', 'reading a story', 'writing a fact file', 'phonics: eigh, ei'],
      values: ['Look after nature · أُحَافِظُ عَلَى الطَّبِيعَةِ'] },
    { n: 4, sem: 1, bk: 'a', t: 'All about jobs · كُلُّ شَيْءٍ عَنِ الْمِهَنِ', ic: '1f477', page: 84,
      ask: 'What’s he doing? What must you do in class?',
      goals: ['أُسَمِّي الْمِهَنَ: scientist, farmer, firefighter, police officer, dentist, lawyer, mechanic, computer programmer, chef, vet, engineer, bus driver.', 'أَصِفُ مَا يَحْدُثُ الْآنَ: He’s cooking. They aren’t playing cards. Are you wearing a green jacket?', 'أَذْكُرُ الْقَوَاعِدَ: You must be quiet in class. You mustn’t drop litter.', 'أَتَّصِلُ بِالطَّوَارِئِ: I need an ambulance, please. · أَتَحَدَّثُ عَنِ الصِّحَّةِ: You should rest.'],
      concepts: ['jobs', 'present continuous', 'must / mustn’t', 'health and advice (should)'],
      skills: ['speaking', 'reading a careers website', 'writing a report', 'phonics: ew (chew)'],
      values: ['Help others · أُسَاعِدُ الْآخَرِينَ'] },
    { n: 5, sem: 2, bk: 'b', t: 'Hobbies · الْهِوَايَاتُ', ic: '1f3b2', page: 10,
      ask: 'Can you sew? Can you play chess well?',
      goals: ['أُسَمِّي الْهِوَايَاتِ: build a robot, dress up, go fishing, go sailing, go windsurfing, knit, play board games, play chess, play computer games, sew, skip.', 'أَتَحَدَّثُ عَنِ الْقُدْرَةِ: I can go sailing. I can’t play board games. Can you sew? Yes, I can.', 'أَصِفُ الطَّرِيقَةَ: badly, carefully, easily, loudly, quickly, quietly, slowly, well.', 'أُعَبِّرُ عَنِ التَّفْضِيلِ: I’d rather go fishing. · أَمْلَأُ اسْتِمَارَةً.'],
      concepts: ['hobbies and sports', 'can / can’t', 'adverbs of manner', 'ball games around the world'],
      skills: ['speaking', 'reading a leaflet', 'filling in a form', 'phonics: ur (fur, curl)'],
      values: ['Be kind to animals · أَرْفُقُ بِالْحَيَوَانِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Our town · مَدِينَتُنَا', ic: '1f3d9-fe0f', page: 32,
      ask: 'Where were you yesterday? Was there a café in your town?',
      goals: ['أُسَمِّي أَمَاكِنَ الْمَدِينَةِ: bridge, bus stop, café, car park, clothes shop, hotel, market, mosque, shopping mall, square, train station, zoo.', 'أَصِفُ: ancient, busy, cheap, expensive, modern, noisy, quiet, safe.', 'أَتَحَدَّثُ عَنِ الْمَاضِي: She was at the zoo a week ago. There was an expensive shop. Was there a café?', 'أُقَارِنُ بِالصِّفَاتِ الطَّوِيلَةِ: more beautiful than … / the most beautiful.'],
      concepts: ['places in town', 'was / were', 'there was / there were', 'long comparatives and superlatives'],
      skills: ['speaking', 'reading an article', 'writing a composition', 'phonics: dge, ge'],
      values: ['Keep our town clean · أُحَافِظُ عَلَى نَظَافَةِ مَدِينَتِي'] },
    { n: 7, sem: 2, bk: 'b', t: 'The history of Oman · تَارِيخُ عُمَانَ', ic: '1f3f0', page: 58,
      ask: 'Did people in the past have coins? What did they use clay for?',
      goals: ['أُسَمِّي الْمُكْتَشَفَاتِ التَّارِيخِيَّةَ: clay, coins, jar, jewellery, khanjar, necklace, ring, silver, stone, sword, wall, well.', 'أَسْتَخْدِمُ الْأَفْعَالَ: arrive, live, need, start, stop, use, visit, work.', 'أَتَحَدَّثُ بِالْمَاضِي الْمُنْتَظِمِ: They used clay to make jars. They didn’t use stone. Did people …? Yes, they did.', 'أُقَدِّمُ نَصِيحَةً: You should work very slowly and carefully. · أَكْتُبُ مُذَكِّرَاتِ زِيَارَةٍ.'],
      concepts: ['historical finds', 'past simple regular verbs', 'discoveries in Oman'],
      skills: ['speaking', 'reading a diary', 'writing a diary', 'phonics: wr, mb'],
      values: ['Be proud of our heritage · أَعْتَزُّ بِتُرَاثِي'] },
    { n: 8, sem: 2, bk: 'b', t: 'Let’s celebrate! · هَيَّا نَحْتَفِلُ', ic: '1f389', page: 80,
      ask: 'What did you wear at the party? Are you going on holiday next summer?',
      goals: ['أُسَمِّي الِاحْتِفَالَاتِ: big wheel, buffet, costume, funfair, go-kart, invitation, party, party games, party hat, present, rollercoaster, wedding.', 'أَسْتَخْدِمُ الْأَعْدَادَ التَّرْتِيبِيَّةَ: first – thirty-first.', 'أَتَحَدَّثُ بِالْمَاضِي غَيْرِ الْمُنْتَظِمِ: I wore a new dress. We didn’t take photos with our phones.', 'أُخَطِّطُ لِلْعُطْلَةِ: I’m going to go camping. · أَكْتُبُ دَعْوَةً.'],
      concepts: ['celebrations', 'ordinal numbers', 'past simple irregular verbs', 'going to'],
      skills: ['speaking', 'reading a news story', 'writing an invitation', 'revision of sounds'],
      values: ['Share happiness with family · أُشَارِكُ أُسْرَتِي الْفَرَحَ'] }
  ];

  const L = [
    /* ============ Class Book 4A — Semester 1 ============ */
    { u: 1, t: 'Welcome: New neighbours · جِيرَانٌ جُدُدٌ', page: 10, ic: '1f30d',
      read: { t: 'Story: New neighbours', p: [
        'Look, a new family is moving in next door! — Hi! I’m Lottie. Well, my name’s Charlotte, but everyone calls me Lottie. Are you my new neighbours?',
        'Yes, we are! I’m Fatma, and this is my brother, Sami. Where are you from? — I’m from Melbourne, in Australia. I’m Australian!',
        'I’m nine and Sami’s eight. How old are you? — I’m nine.',
        'I think that girl likes playing basketball and tennis. — Great! I like playing basketball! But I don’t like tennis.',
        'She likes swimming, too! Is that her canoe? Maybe she likes canoeing. — Welcome to Oman, Lottie!'] },
      learn: [
        'Countries and nationalities: Oman – Omani · Australia – Australian · China – Chinese · Britain – British · Brazil – Brazilian · Egypt – Egyptian · the USA – American.',
        'Where are you from? — I’m from Oman. I’m Omani.',
        'I like swimming. · He likes swimming. · She doesn’t like tennis. (like + verb-ing)',
        'Numbers: fifty (50), fifty-one … fifty-nine, sixty, seventy, eighty, ninety, a hundred (100).'
      ],
      acts: [
        { k: 'match', t: 'Country → nationality · أَصِلُ الدَّوْلَةَ بِالْجِنْسِيَّةِ', pairs: [['Oman', 'Omani'], ['Australia', 'Australian'], ['China', 'Chinese'], ['Britain', 'British'], ['Egypt', 'Egyptian']] },
        { k: 'match', t: 'Numbers · أَصِلُ الرَّقْمَ بِالْكَلِمَةِ', pairs: [['50', 'fifty'], ['57', 'fifty-seven'], ['70', 'seventy'], ['90', 'ninety'], ['100', 'a hundred']] },
        { k: 'draw', t: 'أَرْسُمُ نَفْسِي وَأَكْتُبُ: My name’s … I’m from … I like …' }
      ],
      quiz: [
        ['Where is Lottie from?', ['Australia', 'Britain', 'the USA'], 'I’m from Melbourne, in Australia.'],
        ['People from China are ____.', ['Chinese', 'Chinan', 'Chinish'], 'China → Chinese.'],
        ['She ____ swimming.', ['likes', 'like', 'liking'], 'he / she + likes.'],
        ['80 =', ['eighty', 'eighteen', 'eight'], 'eight + y = eighty.'],
        ['Lottie’s real name is ____.', ['Charlotte', 'Lottie', 'Fatma'], 'my name’s Charlotte, but everyone calls me Lottie.'],
        ['“neighbours” means:', ['جِيرَانٌ', 'أَصْدِقَاءُ', 'مُعَلِّمُونَ'], 'next door = الْبَيْتُ الْمُجَاوِرُ.']
      ] },
    { u: 1, t: 'School subjects and places · الْمَوَادُّ وَأَمَاكِنُ الْمَدْرَسَةِ', page: 14, ic: '1f3eb',
      read: { t: 'Story: A new school', p: [
        'Lottie starts at Fatma and Sami’s school. The headteacher, Mrs Safa, says: “Welcome to our school, Lottie!”',
        'Fatma shows Lottie the school: “This is the science lab. And that’s the school nurse’s room.”',
        'Sami’s robot, Bo, wants to come to school, too! Bo learns new things every day.',
        'Lottie looks at the timetable: “We have Maths on Tuesdays at quarter past eleven. I love Maths!”'] },
      learn: [
        'School subjects: Maths, Science, Arabic, Islamic Studies, English, Social Studies, P.E., ICT, Art.',
        'Places and people in school: science lab, library, playground, headteacher, school nurse.',
        'We have Maths on Tuesdays. · We have Art on Sundays at half past nine. (on + day · at + time)',
        'What’s your favourite subject? — My favourite subject is Science.'
      ],
      acts: [
        { k: 'match', t: 'Subjects · أَصِلُ الْمَادَّةَ بِمَعْنَاهَا', pairs: [['Maths', 'الرِّيَاضِيَّاتُ'], ['Science', 'الْعُلُومُ'], ['Islamic Studies', 'التَّرْبِيَةُ الْإِسْلَامِيَّةُ'], ['P.E.', 'الرِّيَاضَةُ الْمَدْرَسِيَّةُ'], ['ICT', 'تِقْنِيَةُ الْمَعْلُومَاتِ']] },
        { k: 'match', t: 'on or at?', fixed: ['on', 'at'], pairs: [['… Tuesdays', 'on'], ['… quarter past eleven', 'at'], ['… Sunday', 'on'], ['… nine o’clock', 'at']] },
        { k: 'pick', t: 'What’s your favourite subject? · مَادَّتِي الْمُفَضَّلَةُ', items: [['🔢', 'Maths'], ['🔬', 'Science'], ['📖', 'Arabic'], ['🎨', 'Art'], ['⚽', 'P.E.'], ['💻', 'ICT']] }
      ],
      quiz: [
        ['We do experiments in the ____.', ['science lab', 'playground', 'library'], 'science lab = مُخْتَبَرُ الْعُلُومِ.'],
        ['The ____ helps you when you are ill at school.', ['school nurse', 'headteacher', 'bus driver'], 'school nurse = مُمَرِّضَةُ الْمَدْرَسَةِ.'],
        ['We have Maths ____ Tuesdays.', ['on', 'at', 'in'], 'on + day.'],
        ['We have Art ____ half past nine.', ['at', 'on', 'in'], 'at + time.'],
        ['Who is Mrs Safa?', ['the headteacher', 'the nurse', 'Lottie’s mum'], 'The headteacher, Mrs Safa.'],
        ['In P.E. we ____.', ['play sports', 'paint pictures', 'use computers'], 'P.E. = physical education.']
      ] },
    { u: 1, t: 'How often? · كَمْ مَرَّةً؟', page: 18, ic: '1f4c5',
      read: { t: 'Song: Joory is so busy', p: [
        'Joory is so busy, she’s busy every day!',
        'She always goes to school, and she often likes to play.',
        'She plays tennis twice a week, she reads once a week, too,',
        'She never watches TV — there’s so much to do!'] },
      learn: [
        'Adverbs of frequency: always (100%) · often · sometimes · never (0%).',
        'Position: She always goes to school. · I never watch TV. (before the verb)',
        'Phrases (at the end): every day · once a week · twice a week · at the weekend → She plays tennis twice a week.',
        'How often do you …? — I play football once a week.'
      ],
      acts: [
        { k: 'match', t: 'Frequency · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['always', 'دَائِمًا'], ['often', 'غَالِبًا'], ['sometimes', 'أَحْيَانًا'], ['never', 'أَبَدًا'], ['twice a week', 'مَرَّتَيْنِ فِي الْأُسْبُوعِ']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'She|always|goes|to|school.', 'She always goes to school.'], ['رَتِّبْ', 'I|never|watch|TV.', 'I never watch TV.'], ['رَتِّبْ', 'He|plays|tennis|twice|a|week.', 'He plays tennis twice a week.']] },
        { k: 'draw', t: 'أَكْتُبُ ثَلَاثَ جُمَلٍ عَنْ نَفْسِي: always / sometimes / never' }
      ],
      quiz: [
        ['She ____ goes to school. (100%)', ['always', 'never', 'sometimes'], 'always = 100%.'],
        ['I ____ eat sweets. (0%)', ['never', 'often', 'always'], 'never = 0%.'],
        ['He plays tennis ____.', ['twice a week', 'twice week', 'two a week'], 'once / twice a week.'],
        ['Choose the correct sentence.', ['I often read books.', 'I read often books.', 'Often I books read.'], 'The adverb goes before the verb.'],
        ['“at the weekend” means:', ['فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ', 'كُلَّ يَوْمٍ', 'فِي الصَّبَاحِ'], 'weekend = Friday and Saturday in Oman.'],
        ['Joory never ____ TV.', ['watches', 'watch', 'watching'], 'she + verb-s/es.']
      ] },
    { u: 1, t: 'Unusual schools around the world · مَدَارِسُ غَيْرُ عَادِيَّةٍ', page: 22, ic: '1f30d',
      read: { t: 'Culture: Unusual schools', p: [
        'In Britain, some children go to a Forest School. They learn outside, in the forest, in all weather.',
        'In Bangladesh, there are boat schools. The school comes to the children on a boat when there is a lot of water!',
        'In the USA, some children learn at a school with only computers.',
        'Some children go to boarding schools. They sleep and study at the school and go home at the weekend.',
        'English in action: Do you want to play football tomorrow morning? — Sorry, I can’t. What about the afternoon? — OK! Let’s meet at quarter to five in the park.'] },
      learn: [
        'Making arrangements: Do you want to …? · What about …? · Let’s meet at … in the park.',
        'Telling the time: quarter past five (5:15) · half past five (5:30) · quarter to five (4:45).',
        'Phonics y = /aɪ/: my, fly, sky, cry, why.',
        'Project: أُصَمِّمُ مُلْصَقًا لِمَدْرَسَةٍ مِثَالِيَّةٍ (A poster of a perfect school).'
      ],
      acts: [
        { k: 'match', t: 'Schools · أَصِلُ الْمَدْرَسَةَ بِبَلَدِهَا', pairs: [['Forest School', 'Britain'], ['Boat school', 'Bangladesh'], ['Computer-only school', 'the USA']] },
        { k: 'match', t: 'What’s the time?', pairs: [['4:45', 'quarter to five'], ['5:15', 'quarter past five'], ['5:30', 'half past five'], ['5:00', 'five o’clock']] },
        { k: 'draw', t: 'أَرْسُمُ مَدْرَسَتِي الْمِثَالِيَّةَ وَأَكْتُبُ: My perfect school has …' }
      ],
      quiz: [
        ['Where are the boat schools?', ['Bangladesh', 'Britain', 'Australia'], 'In Bangladesh, there are boat schools.'],
        ['At a Forest School, children learn ____.', ['outside', 'on a boat', 'only on computers'], 'They learn outside, in the forest.'],
        ['4:45 = ____', ['quarter to five', 'quarter past five', 'half past four'], '15 minutes before five.'],
        ['Do you want to play football? — Sorry, I ____.', ['can’t', 'don’t', 'am not'], 'Sorry, I can’t.'],
        ['Which word has the same y sound as “my”?', ['fly', 'yes', 'yellow'], 'y at the end = /aɪ/.'],
        ['At a boarding school children ____ at school.', ['sleep', 'never study', 'don’t go'], 'They sleep and study at the school.']
      ] },
    { u: 1, t: 'Reading and writing: my favourite lesson · دَرْسِي الْمُفَضَّلُ', page: 24, ic: '1f4dd',
      read: { t: 'Reading: Maryam’s first day at a new school (a diary)', p: [
        'Sunday — Today is my first day at my new school. I’m a bit nervous!',
        'My teacher is very kind. I sit next to a girl called Huda. She’s friendly.',
        'We have Science on Sundays at quarter past nine. We do experiments in the science lab. It’s my favourite lesson!',
        'At break time, Huda and I play in the playground. I think I like my new school!'] },
      learn: [
        'A diary: نَكْتُبُ الْيَوْمَ وَمَا حَدَثَ وَشُعُورَنَا.',
        'Writing a description: My favourite lesson is … We have it on … at … In this lesson we … I like it because …',
        'Use capital letters for days and subjects: Sunday, Science, Arabic.',
        'Feelings: nervous · happy · excited · friendly · kind.'
      ],
      acts: [
        { k: 'match', t: 'Feelings · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['nervous', 'قَلِقٌ'], ['kind', 'لَطِيفٌ'], ['friendly', 'وَدُودٌ'], ['excited', 'مُتَحَمِّسٌ']] },
        { k: 'form', t: 'My favourite lesson · دَرْسِي الْمُفَضَّلُ', fields: ['My favourite lesson is …', 'We have it on … at …', 'In this lesson we …', 'I like it because …'] }
      ],
      quiz: [
        ['How does Maryam feel on her first day?', ['a bit nervous', 'angry', 'tired'], 'I’m a bit nervous!'],
        ['Who sits next to Maryam?', ['Huda', 'Lottie', 'Fatma'], 'a girl called Huda.'],
        ['What is Maryam’s favourite lesson?', ['Science', 'Maths', 'Art'], 'It’s my favourite lesson!'],
        ['Which word needs a capital letter?', ['sunday → Sunday', 'lesson → Lesson', 'school → School'], 'Days start with a capital letter.'],
        ['A diary tells us ____.', ['what happened each day', 'how to cook', 'the weather only'], 'diary = مُذَكِّرَاتٌ يَوْمِيَّةٌ.'],
        ['Where do they do experiments?', ['in the science lab', 'in the playground', 'at home'], 'We do experiments in the science lab.']
      ] },
    { u: 2, t: 'Food and drinks · الطَّعَامُ وَالشَّرَابُ', page: 36, ic: '1f34e',
      read: { t: 'Story: The Discovery Team', p: [
        'Hey, look, there’s a picnic in the park! Let’s have a picnic, too! — Let’s have a picnic in my garden!',
        'There’s some cheese. I can make some sandwiches. — No, you can’t. There isn’t any bread. — It’s OK, there’s some bread at my house! Let’s get it.',
        'Bo puts lemonade on the noodles! — Yuck! You drink lemonade, you don’t put it on noodles!',
        'Bo finds an old shed at the back of the garden. — Wow! Team meetings here! We can decorate it, too!',
        'I know! Let’s form a team, the Discovery Team! We can learn a lot. — Wow, Bo learns a lot of new things every day!'] },
      learn: [
        'Food: fruit, vegetables, sandwiches, cereal, noodles, crisps, cupcakes, salad, cheese, bread.',
        'Drinks: milkshake, tea, coffee, lemonade, juice, water.',
        'Sweet (حُلْوٌ): cupcakes, milkshake · Savoury (مَالِحٌ): crisps, noodles, cheese sandwiches.',
        'Is it sweet or savoury? — It’s sweet.'
      ],
      acts: [
        { k: 'match', t: 'Sweet or savoury?', fixed: ['sweet', 'savoury'], pairs: [['cupcakes', 'sweet'], ['crisps', 'savoury'], ['milkshake', 'sweet'], ['noodles', 'savoury'], ['cheese sandwich', 'savoury']] },
        { k: 'pick', t: 'What do you want for your picnic? · مَاذَا أَحْمِلُ لِلنُّزْهَةِ؟', items: [['🥪', 'sandwiches'], ['🍎', 'fruit'], ['🥗', 'salad'], ['🧁', 'cupcakes'], ['🍋', 'lemonade'], ['🥛', 'milkshake']] },
        { k: 'order', t: 'ABC order · التَّرْتِيبُ الْأَبْجَدِيُّ', items: [['رَتِّبْ', 'cereal|crisps|noodles|salad|tea', 'cereal crisps noodles salad tea']] }
      ],
      quiz: [
        ['Why can’t Fatma make sandwiches at first?', ['There isn’t any bread.', 'There isn’t any cheese.', 'Bo eats them.'], 'There isn’t any bread.'],
        ['What does Bo put on the noodles?', ['lemonade', 'coffee', 'milk'], 'Bo puts lemonade on the noodles.'],
        ['What do the children form?', ['a team', 'a school', 'a shop'], 'the Discovery Team.'],
        ['Crisps are ____.', ['savoury', 'sweet', 'a drink'], 'Crisps are salty, not sweet.'],
        ['Lemonade comes from ____.', ['lemons', 'apples', 'milk'], 'Lemonade comes from lemons!'],
        ['What does Bo find in the garden?', ['an old shed', 'a lemon tree', 'a car'], 'Wow! It’s an old shed!']
      ] },
    { u: 2, t: 'There is / There are · يُوجَدُ', page: 40, ic: '1f964',
      read: { t: 'Song: There’s a party in the park!', p: [
        'There’s a party in the park! Are there any plates of sandwiches? Yes, there are, all lined up!',
        'Are there any bottles of water? Yes, but there aren’t any cups!',
        'Is there a lot of lemonade? And is there a lot of tea? Yes, there is, oh yes, there is, but we need cups too, you see!',
        'There are two cans of lemonade … But there aren’t any cups! Let’s go quickly to the shop! Hurry up, hurry up!'] },
      learn: [
        'Countable (يُعَدُّ): There are a lot of noodles / some crisps / a few sandwiches. There aren’t any cupcakes.',
        'Uncountable (لَا يُعَدُّ): There is a lot of salad / some coffee / a little lemonade. There isn’t any bread.',
        'Are there any apples? — Yes, there are. / No, there aren’t. · Is there any coffee? — Yes, there is. / No, there isn’t.',
        'Containers: a can of lemonade · a bottle of water · a bowl of soup · a cup of coffee · a glass of milk · a plate of sandwiches · a box of cereal · a bag of fruit.'
      ],
      acts: [
        { k: 'match', t: 'Containers · أَصِلُ الْوِعَاءَ بِمَا فِيهِ', pairs: [['a bowl of', 'soup'], ['a glass of', 'milk'], ['a box of', 'cereal'], ['a plate of', 'sandwiches'], ['a bottle of', 'water']] },
        { k: 'match', t: 'a little or a few?', fixed: ['a little', 'a few'], pairs: [['… lemonade', 'a little'], ['… sandwiches', 'a few'], ['… bread', 'a little'], ['… apples', 'a few']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'There|aren’t|any|cupcakes.', 'There aren’t any cupcakes.'], ['رَتِّبْ', 'Is|there|any|coffee?', 'Is there any coffee?']] }
      ],
      quiz: [
        ['There ____ a lot of salad.', ['is', 'are', 'am'], 'salad is uncountable → is.'],
        ['There ____ some crisps.', ['are', 'is', 'be'], 'crisps are countable (plural) → are.'],
        ['There isn’t ____ bread.', ['any', 'a', 'many'], 'negative → any.'],
        ['Are there any apples? — No, ____.', ['there aren’t', 'there isn’t', 'it isn’t'], 'apples → are → aren’t.'],
        ['a ____ of soup', ['bowl', 'can', 'bag'], 'We eat soup from a bowl.'],
        ['What do they need in the song?', ['cups', 'plates', 'bread'], 'there aren’t any cups!']
      ] },
    { u: 2, t: 'Food around the world · أَطْعِمَةٌ حَوْلَ الْعَالَمِ', page: 44, ic: '1f30d',
      read: { t: 'Culture: Food around the world', p: [
        'There’s a lot of great food around the world! Let’s take a look at some unusual and interesting dishes!',
        'A popular drink in Asia is bubble tea. They make this sweet tea with milk or fruit. There are jelly balls in it, too.',
        'In Switzerland, people love fondue. You dip bread into warm cheese.',
        'This is sushi. It’s a very popular meal in Japan. Sushi is rice with fish – and the fish isn’t cooked! Japanese people eat sushi with chopsticks.',
        'Bunny chow is from South Africa. It’s bread with vegetable or meat curry inside.',
        'English in action: Hello. Can I have six apples, please? — Here you are! Anything else? — No, that’s it, thanks! — That’s four rials, please.'] },
      learn: [
        'Shopping for food: Can I have …, please? · Here you are! · Anything else? · No, that’s it, thanks! · That’s … rials, please.',
        'Countries and dishes: bubble tea (Asia) · fondue (Switzerland) · sushi (Japan) · bunny chow (South Africa) · shuwa (Oman).',
        'Phonics ow = /əʊ/: snow, blow, slow, show, yellow.',
        'Project: مُلْصَقٌ عَنْ طَعَامٍ خَاصٍّ مِنْ عُمَانَ — This is Shuwa. It is meat with spices. We eat it at Eid.'
      ],
      acts: [
        { k: 'match', t: 'Dish → country · أَصِلُ الطَّبَقَ بِبَلَدِهِ', pairs: [['sushi', 'Japan'], ['fondue', 'Switzerland'], ['bunny chow', 'South Africa'], ['shuwa', 'Oman']] },
        { k: 'order', t: 'At the shop · أُرَتِّبُ الْحِوَارَ', items: [['رَتِّبْ', 'Can I have six apples, please?|Here you are! Anything else?|No, that’s it, thanks!|That’s four rials, please.', 'Can I have six apples, please? Here you are! Anything else? No, that’s it, thanks! That’s four rials, please.']] },
        { k: 'draw', t: 'أَرْسُمُ طَبَقًا عُمَانِيًّا وَأَكْتُبُ: This is … We eat it at …' }
      ],
      quiz: [
        ['Japanese people eat sushi with ____.', ['chopsticks', 'a spoon', 'their hands'], 'They eat sushi with chopsticks.'],
        ['In fondue, you dip bread into ____.', ['warm cheese', 'cold milk', 'soup'], 'You dip bread into warm cheese.'],
        ['Bubble tea has ____ in it.', ['jelly balls', 'fish', 'bread'], 'There are jelly balls in it, too.'],
        ['The shopkeeper asks: “Anything ____?”', ['else', 'more', 'other'], 'Anything else?'],
        ['Which word has the same ow sound as “snow”?', ['slow', 'cow', 'now'], 'snow, slow, blow = /əʊ/.'],
        ['Shuwa is ____ with spices.', ['meat', 'fish', 'rice'], 'It is meat with spices. We eat it at Eid.']
      ] },
    { u: 2, t: 'Reading a recipe · قِرَاءَةُ وَصْفَةٍ', page: 46, ic: '1f9d1-200d-1f373',
      read: { t: 'Reading: Rasha’s favourite food', p: [
        'Rasha is 10 years old. She’s the winner of the TV show Kids Cook! She lives in Muscat with her mum, dad, two brothers and sister.',
        'My favourite food is harees. It’s a porridge. Does that sound boring? It isn’t, I promise! It’s savoury and delicious and very easy to make.',
        'First, you cook the wheat in some water. Then, you add the chicken and cook some more.',
        'After that, you add the spices. Cook for a few more minutes. Last, you add a little butter and serve. Yum!'] },
      learn: [
        'A recipe has: a list of ingredients (الْمُكَوِّنَاتُ) + the steps (الْخُطُوَاتُ).',
        'Sequence words: First, … Then, … After that, … Last, …',
        'Harees ingredients: wheat, water, chicken, spices, butter.',
        'Check your writing: list of ingredients? · correct spelling? · clear handwriting?'
      ],
      acts: [
        { k: 'order', t: 'How to make harees · أُرَتِّبُ الْخُطُوَاتِ', items: [['رَتِّبْ', 'First, cook the wheat.|Then, add the chicken.|After that, add the spices.|Last, add a little butter.', 'First, cook the wheat. Then, add the chicken. After that, add the spices. Last, add a little butter.']] },
        { k: 'form', t: 'My recipe · وَصْفَتِي', fields: ['My favourite food is …', 'Ingredients: …', 'First, …', 'Then, …', 'Last, …'] }
      ],
      quiz: [
        ['What is special about Rasha?', ['She won the TV show Kids Cook.', 'She is a teacher.', 'She lives in Japan.'], 'She’s the winner of the TV show Kids Cook!'],
        ['How many people does Rasha live with?', ['five', 'four', 'three'], 'mum, dad, two brothers and sister = 5.'],
        ['What is Rasha’s favourite food?', ['harees', 'sushi', 'noodles'], 'My favourite food is harees.'],
        ['What do you add last?', ['a little butter', 'the chicken', 'the wheat'], 'Last, you add a little butter.'],
        ['Harees is ____.', ['savoury', 'sweet', 'a drink'], 'It’s savoury and delicious.'],
        ['Which word comes first in a recipe?', ['First', 'Last', 'After that'], 'First → Then → After that → Last.']
      ] },
    { u: 2, t: 'Bo’s Learning Club 1: Sizes and shapes · الْأَحْجَامُ وَالْأَشْكَالُ', page: 58, ic: '1f4d0',
      read: { t: 'Maths: Sizes and shapes', p: [
        'A clock is round. A book is rectangular. A sandwich can be triangular. A box can be square.',
        'This plate is large, but that plate is small.',
        'The cups are on the top shelf. The plates are on the bottom shelf. The bowls are above the plates and below the cups.',
        'English in action: Excuse me, where are the cupcakes? — They’re on the top shelf.',
        'Language booster: What is it? Where is it? Why do you like it? When do you eat it? Who makes it?'] },
      learn: [
        'Shapes: round (دَائِرِيٌّ) · square (مُرَبَّعٌ) · rectangular (مُسْتَطِيلٌ) · triangular (مُثَلَّثٌ).',
        'Sizes: large / big · small.',
        'Locations: top · bottom · above · below · up · down.',
        'Question words: what · where · why · when · who.'
      ],
      acts: [
        { k: 'match', t: 'Shapes · أَصِلُ الشَّكْلَ بِاسْمِهِ', pairs: [['⚪', 'round'], ['⬛', 'square'], ['🔺', 'triangular'], ['▭', 'rectangular']] },
        { k: 'match', t: 'Question words', pairs: [['What', 'مَاذَا / مَا'], ['Where', 'أَيْنَ'], ['Why', 'لِمَاذَا'], ['When', 'مَتَى'], ['Who', 'مَنْ']] }
      ],
      quiz: [
        ['A clock is ____.', ['round', 'square', 'triangular'], 'Most clocks are round.'],
        ['A book is ____.', ['rectangular', 'round', 'triangular'], 'It has 4 sides: 2 long and 2 short.'],
        ['The cups are on the ____ shelf. (high)', ['top', 'bottom', 'below'], 'top = أَعْلَى.'],
        ['____ do you live? — In Muscat.', ['Where', 'When', 'Who'], 'Where asks about a place.'],
        ['____ is your teacher? — Mrs Safa.', ['Who', 'What', 'Why'], 'Who asks about a person.'],
        ['“below” means:', ['تَحْتَ', 'فَوْقَ', 'بِجَانِبِ'], 'below ≠ above.']
      ] },
    { u: 3, t: 'Landscapes · التَّضَارِيسُ', page: 62, ic: '26f0-fe0f',
      read: { t: 'Story: The Great Clean-up', p: [
        'Wow, this forest is beautiful! But look at the rubbish by the wadi!',
        'Hey, it’s the Great Clean-up! — What’s that? — Well, there’s a lot of rubbish in the forest and by the wadi. So … we go there and clean it up!',
        'OK, first, put the gloves on and pick up the rubbish. Put wood and cans in the biggest bags. — It’s OK, Bo! You don’t need gloves!',
        'No, Bo! The wood is wider than the bag! — No problem! Now the bag is wider than the wood!',
        'This is harder than flying!'] },
      learn: [
        'Landscapes: desert, river, mountain, lake, waterfall, oasis, wadi, city, town, forest, hill, island.',
        'Adjectives: deep (عَمِيقٌ) · dry (جَافٌّ) · high (مُرْتَفِعٌ) · low (مُنْخَفِضٌ) · long (طَوِيلٌ) · wide (عَرِيضٌ).',
        'Is there a high mountain? — Yes, there is. · Is there an island? — No, there isn’t.',
        'An island has got water all around it. A city has got a lot of buildings and people.'
      ],
      acts: [
        { k: 'match', t: 'Definitions · أَصِلُ التَّعْرِيفَ بِالْكَلِمَةِ', pairs: [['It’s got water all around it.', 'island'], ['It’s got a lot of trees.', 'forest'], ['It’s very high and hard to climb.', 'mountain'], ['Water falls from a high place.', 'waterfall'], ['It’s dry and has a lot of sand.', 'desert']] },
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [['high', 'low'], ['wide', 'narrow'], ['dry', 'wet'], ['long', 'short']] }
      ],
      quiz: [
        ['What do the children clean up?', ['rubbish by the wadi', 'their classroom', 'the beach'], 'there’s a lot of rubbish in the forest and by the wadi.'],
        ['“This is harder than flying!” Who says it?', ['Bo', 'Fatma', 'Lottie'], 'Bo is a robot – he can fly.'],
        ['An ____ has got water all around it.', ['island', 'oasis', 'desert'], 'island = جَزِيرَةٌ.'],
        ['A place with water and palm trees in the desert is an ____.', ['oasis', 'island', 'lake'], 'oasis = وَاحَةٌ.'],
        ['The opposite of “high” is ____.', ['low', 'deep', 'wide'], 'high ≠ low.'],
        ['Put wood and cans in the ____ bags.', ['biggest', 'smallest', 'wettest'], 'Put wood and cans in the biggest bags.']
      ] },
    { u: 3, t: 'Comparatives and superlatives · الْمُقَارَنَةُ وَالتَّفْضِيلُ', page: 66, ic: '1f3d4-fe0f',
      read: { t: 'Facts: Oman’s landscapes', p: [
        'A mountain is higher than a hill. Jabal Shams is the highest mountain in Oman.',
        'A river is longer than a wadi. Some wadis are dry, but Wadi Shab has deep pools of water.',
        'The Rub’ al Khali is a very big, dry desert. It’s one of the biggest deserts in the world.',
        'Masirah is the biggest island in Oman.'] },
      learn: [
        'Short adjectives: high → higher → the highest · long → longer → the longest · deep → deeper → the deepest.',
        'Ending in -e: wide → wider → the widest · Ending in -y: dry → drier → the driest.',
        'Double the letter: big → bigger → the biggest · hot → hotter → the hottest.',
        'A mountain is higher than a hill. (than = مِنْ) · the highest … in Oman (the + -est).'
      ],
      acts: [
        { k: 'match', t: '-er / -est', pairs: [['high', 'higher – the highest'], ['wide', 'wider – the widest'], ['big', 'bigger – the biggest'], ['dry', 'drier – the driest'], ['long', 'longer – the longest']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'A|mountain|is|higher|than|a|hill.', 'A mountain is higher than a hill.'], ['رَتِّبْ', 'Jabal|Shams|is|the|highest|mountain.', 'Jabal Shams is the highest mountain.']] }
      ],
      quiz: [
        ['A mountain is ____ than a hill.', ['higher', 'highest', 'more high'], 'compare 2 things → -er + than.'],
        ['Jabal Shams is ____ mountain in Oman.', ['the highest', 'higher', 'the higher'], 'the + -est for the top one.'],
        ['big → ____', ['bigger', 'biger', 'more big'], 'Double the g: bigger.'],
        ['wide → the ____', ['widest', 'wideest', 'wider'], 'wide + st.'],
        ['dry → ____', ['drier', 'dryer', 'dryier'], 'y → i + er.'],
        ['The biggest island in Oman is ____.', ['Masirah', 'Jabal Shams', 'Wadi Shab'], 'Masirah is the biggest island in Oman.']
      ] },
    { u: 3, t: 'Nature reserves in Oman · الْمَحْمِيَّاتُ الطَّبِيعِيَّةُ', page: 70, ic: '1f422',
      read: { t: 'Culture: Nature reserves in Oman', p: [
        'Oman has many nature reserves. They protect animals, plants and landscapes.',
        'At Ras al Jinz, green turtles come to the beach to lay their eggs.',
        'In the Arabian Oryx Sanctuary, the beautiful white oryx lives in the desert.',
        'At a nature reserve, you must not drop litter and you must be quiet.',
        'English in action: Excuse me, can you tell me the way to the park, please? — Go straight on. Turn left. It’s next to the café.'] },
      learn: [
        'Asking the way: Excuse me, can you tell me the way to …, please?',
        'Directions: go straight on · turn left · turn right · it’s next to … · it’s opposite …',
        'Phonics eigh / ei = /eɪ/: eight, sleigh, weigh · rein, reindeer.',
        'Project: نَشْرَةٌ عَنْ مَحْمِيَّةٍ طَبِيعِيَّةٍ فِي عُمَانَ.'
      ],
      acts: [
        { k: 'match', t: 'Directions · الِاتِّجَاهَاتُ', pairs: [['Turn left.', 'انْعَطِفْ يَسَارًا.'], ['Turn right.', 'انْعَطِفْ يَمِينًا.'], ['Go straight on.', 'امْشِ مُسْتَقِيمًا.'], ['It’s next to the café.', 'بِجَانِبِ الْمَقْهَى.']] },
        { k: 'draw', t: 'أَرْسُمُ خَرِيطَةً صَغِيرَةً وَأَكْتُبُ الطَّرِيقَ إِلَى الْحَدِيقَةِ: Go straight on …' }
      ],
      quiz: [
        ['Green turtles lay their eggs at ____.', ['Ras al Jinz', 'Jabal Shams', 'Muscat airport'], 'At Ras al Jinz, green turtles come to the beach.'],
        ['The Arabian oryx lives in the ____.', ['desert', 'sea', 'forest'], 'the white oryx lives in the desert.'],
        ['Nature reserves ____ animals and plants.', ['protect', 'sell', 'hurt'], 'protect = تَحْمِي.'],
        ['“Turn right” means:', ['انْعَطِفْ يَمِينًا', 'انْعَطِفْ يَسَارًا', 'قِفْ'], 'right = يَمِينٌ.'],
        ['Which word has the same sound as “eight”?', ['weigh', 'height', 'eat'], 'eigh = /eɪ/.'],
        ['At a nature reserve, you mustn’t ____.', ['drop litter', 'look at birds', 'walk'], 'Keep nature clean.']
      ] },
    { u: 3, t: 'Writing a fact file · كِتَابَةُ مَلَفِّ حَقَائِقَ', page: 72, ic: '1f4dd',
      read: { t: 'Fact file: Wadi Bani Khalid', p: [
        'Name: Wadi Bani Khalid · Where: Ash Sharqiyah, Oman.',
        'What can you see there? Deep pools of green water, palm trees and high mountains.',
        'What can you do there? You can swim, walk and have a picnic.',
        'Interesting fact: The water is there all year. It never gets dry!'] },
      learn: [
        'A fact file has headings: Name · Where · What can you see? · What can you do? · Interesting fact.',
        'Use short sentences and facts (حَقَائِقُ), not stories.',
        'Use adjectives: deep, high, long, wide, beautiful.',
        'Use comparatives: The water is deeper than … · It’s the longest wadi in …'
      ],
      acts: [
        { k: 'form', t: 'My fact file · مَلَفُّ حَقَائِقَ', fields: ['Name:', 'Where:', 'What can you see there?', 'What can you do there?', 'Interesting fact:'] },
        { k: 'pick', t: 'Which place do you want to visit? · أَيُّ مَكَانٍ أُحِبُّ زِيَارَتَهُ؟', items: [['🏜️', 'the desert'], ['⛰️', 'Jabal Shams'], ['🏝️', 'Masirah Island'], ['🏞️', 'Wadi Bani Khalid'], ['🐢', 'Ras al Jinz']] }
      ],
      quiz: [
        ['Where is Wadi Bani Khalid?', ['Ash Sharqiyah', 'Dhofar', 'Musandam'], 'Where: Ash Sharqiyah, Oman.'],
        ['What can you do at Wadi Bani Khalid?', ['swim', 'ski', 'go to the cinema'], 'You can swim, walk and have a picnic.'],
        ['A fact file gives us ____.', ['facts', 'a song', 'a recipe'], 'fact = حَقِيقَةٌ.'],
        ['The water in Wadi Bani Khalid ____ gets dry.', ['never', 'always', 'often'], 'It never gets dry!'],
        ['Which is a heading in a fact file?', ['Interesting fact', 'Once upon a time', 'Dear friend'], 'Fact files use headings.'],
        ['“deep pools” means:', ['بِرَكٌ عَمِيقَةٌ', 'جِبَالٌ عَالِيَةٌ', 'رِمَالٌ جَافَّةٌ'], 'deep = عَمِيقٌ.']
      ] },
    { u: 4, t: 'Jobs · الْمِهَنُ', page: 84, ic: '1f477',
      read: { t: 'Story: Who is in Lottie’s house?', p: [
        'Lottie and her family aren’t at home. They’re visiting friends today. But there’s someone in Lottie’s house!',
        'Maybe it’s a burglar! I know … let’s send Bo over there. — Bo, there’s someone in Lottie’s house. Please go and watch him.',
        'Bo, what are you doing? — I’m watching Lottie’s house. There’s a car outside the house. — What’s he doing? — He’s going in!',
        'So who is it? He’s upstairs! That’s weird! — Look! I’m a mechanic! — No, you aren’t! Never mind that!',
        'The children find out who the man is — and learn about many different jobs.'] },
      learn: [
        'Jobs: scientist, farmer, firefighter, police officer, dentist, lawyer, mechanic, computer programmer, chef, vet, engineer, bus driver.',
        'Who works with animals? — A vet. · Who helps you with your teeth? — A dentist. · Who works in a restaurant? — A chef.',
        'Does this person help animals? — Yes, he/she does. / No, he/she doesn’t.',
        'Phonics ew = /uː/: screw, chew, new, few, grew.'
      ],
      acts: [
        { k: 'match', t: 'Who does this? · مَنْ يَفْعَلُ ذَلِكَ؟', pairs: [['works with animals', 'vet'], ['helps you with your teeth', 'dentist'], ['cooks in a restaurant', 'chef'], ['fixes cars', 'mechanic'], ['puts out fires', 'firefighter']] },
        { k: 'pick', t: 'What do you want to be? · مَاذَا أُرِيدُ أَنْ أَكُونَ؟', items: [['👩‍🔬', 'scientist'], ['👨‍⚕️', 'dentist'], ['👷', 'engineer'], ['👮', 'police officer'], ['🧑‍🍳', 'chef'], ['🧑‍🌾', 'farmer']] }
      ],
      quiz: [
        ['Where is Lottie’s family?', ['visiting friends', 'at school', 'at home'], 'They’re visiting friends today.'],
        ['Who goes to watch Lottie’s house?', ['Bo', 'Sami', 'a police officer'], 'let’s send Bo over there.'],
        ['A ____ helps you with your teeth.', ['dentist', 'vet', 'lawyer'], 'dentist = طَبِيبُ أَسْنَانٍ.'],
        ['A ____ works with animals.', ['vet', 'chef', 'mechanic'], 'vet = طَبِيبٌ بَيْطَرِيٌّ.'],
        ['A ____ writes programs for computers.', ['computer programmer', 'farmer', 'bus driver'], 'programmer = مُبَرْمِجٌ.'],
        ['Which word has the same sound as “chew”?', ['new', 'cow', 'show'], 'ew = /uː/.']
      ] },
    { u: 4, t: 'What are they doing? · مَاذَا يَفْعَلُونَ الْآنَ؟', page: 88, ic: '1f9d1-200d-1f373',
      read: { t: 'At work right now', p: [
        'Look! The chef is cooking in the kitchen. He isn’t washing the plates.',
        'The farmer is driving a tractor. She’s growing vegetables.',
        'The firefighters are putting out a fire. They aren’t playing cards!',
        'Are you wearing a green jacket? — Yes, I am. / No, I’m not.'] },
      learn: [
        'Present continuous = am / is / are + verb-ing (يَحْدُثُ الْآنَ).',
        'I’m cooking. · He’s / She’s working. · They’re playing. · He isn’t cooking. · They aren’t playing cards.',
        'Questions: Is he cooking? — Yes, he is. / No, he isn’t. · Are you wearing …? — Yes, I am. / No, I’m not.',
        'Spelling: make → making · run → running · drive → driving.'
      ],
      acts: [
        { k: 'match', t: 'Verb → -ing', pairs: [['cook', 'cooking'], ['drive', 'driving'], ['run', 'running'], ['make', 'making'], ['play', 'playing']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'The|chef|is|cooking|lunch.', 'The chef is cooking lunch.'], ['رَتِّبْ', 'They|aren’t|playing|cards.', 'They aren’t playing cards.'], ['رَتِّبْ', 'Is|he|fixing|the|car?', 'Is he fixing the car?']] }
      ],
      quiz: [
        ['He ____ cooking.', ['is', 'are', 'am'], 'he → is.'],
        ['They ____ playing cards.', ['aren’t', 'isn’t', 'not'], 'they → aren’t.'],
        ['Are you wearing a jacket? — Yes, ____.', ['I am', 'I do', 'I’m wearing'], 'Short answer: Yes, I am.'],
        ['run → ____', ['running', 'runing', 'runeing'], 'Double the n: running.'],
        ['The present continuous tells us what is happening ____.', ['now', 'every day', 'yesterday'], 'now = الْآنَ.'],
        ['drive → ____', ['driving', 'driveing', 'drivving'], 'Drop the e: driving.']
      ] },
    { u: 4, t: 'Rules: must / mustn’t · الْقَوَاعِدُ', page: 92, ic: '1f4cf',
      read: { t: 'Our class rules', p: [
        'You must arrive on time. You mustn’t be late.',
        'You must be quiet in class. You mustn’t shout in class.',
        'You must put litter in the bin. You mustn’t drop litter.',
        'You must follow the rules. You mustn’t break the rules.'] },
      learn: [
        'must = يَجِبُ · mustn’t (must not) = لَا يَجُوزُ / مَمْنُوعٌ.',
        'must / mustn’t + verb (without to): You must be quiet. You mustn’t shout.',
        'Good rules: put litter in the bin · follow the rules · be quiet in class · arrive on time.',
        'Bad behaviour: drop litter · break the rules · shout in class · be late.'
      ],
      acts: [
        { k: 'match', t: 'must or mustn’t?', fixed: ['must', 'mustn’t'], pairs: [['You … arrive on time.', 'must'], ['You … drop litter.', 'mustn’t'], ['You … shout in class.', 'mustn’t'], ['You … follow the rules.', 'must']] },
        { k: 'draw', t: 'أَصْنَعُ مُلْصَقَ قَوَاعِدِ الصَّفِّ: We must … / We mustn’t …' }
      ],
      quiz: [
        ['You ____ be late for school.', ['mustn’t', 'must', 'must to'], 'Being late is bad → mustn’t.'],
        ['You ____ put litter in the bin.', ['must', 'mustn’t', 'musts'], 'It’s a good rule → must.'],
        ['You mustn’t ____ in class.', ['shout', 'to shout', 'shouting'], 'mustn’t + verb.'],
        ['“break the rules” means:', ['يُخَالِفُ الْقَوَاعِدَ', 'يَتْبَعُ الْقَوَاعِدَ', 'يَكْتُبُ الْقَوَاعِدَ'], 'break ≠ follow.'],
        ['Which is a good rule?', ['Arrive on time.', 'Drop litter.', 'Shout in class.'], 'Arrive on time.'],
        ['mustn’t = ____', ['must not', 'must now', 'much not'], 'mustn’t = must not.']
      ] },
    { u: 4, t: 'Unusual jobs and emergencies · مِهَنٌ غَرِيبَةٌ وَالطَّوَارِئُ', page: 94, ic: '1f46e',
      read: { t: 'Culture: Unusual jobs around the world', p: [
        'Some people have unusual jobs! A chocolate taster eats chocolate and says if it’s good.',
        'A snake milker takes venom from snakes to make medicine.',
        'A professional sleeper tests beds — they sleep in them!',
        'English in action: Emergency services. How can I help? — I need an ambulance, please. My friend fell and hurt his leg. — Where are you? — We’re at the park, next to the school.'] },
      learn: [
        'Calling the emergency services: I need an ambulance / the police / the fire service, please.',
        'Say where you are: We’re at … · It’s next to …',
        'Reading a careers website: What do you do? · Where do you work? · What do you like about your job?',
        'Project: كِتَابٌ عَنْ مِهَنِ أُسْرَتِي — My dad is an engineer. He works in an office.'
      ],
      acts: [
        { k: 'match', t: 'Emergency · مَنْ أَطْلُبُ؟', pairs: [['There’s a fire!', 'the fire service'], ['Someone is hurt.', 'an ambulance'], ['Someone is stealing a car.', 'the police']] },
        { k: 'form', t: 'My family’s jobs · مِهَنُ أُسْرَتِي', fields: ['My … is a / an …', 'He / She works in …', 'He / She …', 'I want to be a / an … because …'] }
      ],
      quiz: [
        ['There’s a fire! Call ____.', ['the fire service', 'a chef', 'a vet'], 'Firefighters put out fires.'],
        ['My friend hurt his leg. I need ____.', ['an ambulance', 'a mechanic', 'a farmer'], 'ambulance = سَيَّارَةُ إِسْعَافٍ.'],
        ['A chocolate taster ____.', ['eats chocolate and says if it’s good', 'sells cars', 'tests beds'], 'taste = يَتَذَوَّقُ.'],
        ['A snake milker takes venom to make ____.', ['medicine', 'chocolate', 'juice'], 'venom → medicine.'],
        ['When you call, you must say ____.', ['where you are', 'your favourite food', 'a joke'], 'They need to find you.'],
        ['“unusual” means:', ['غَيْرُ عَادِيٍّ', 'مُمِلٌّ', 'سَهْلٌ'], 'un + usual.']
      ] },
    { u: 4, t: 'Bo’s Learning Club 2: Health · الصِّحَّةُ', page: 106, ic: '1f912',
      read: { t: 'Science: Health', p: [
        'I don’t feel well. I’ve got a headache. — You should rest. You shouldn’t go to school.',
        'I’ve got a cold and a cough. — You should drink lots of water.',
        'I’ve got a sore throat. — You should have some medicine and rest in bed.',
        'I’ve got a stomachache. — You shouldn’t eat a lot of sweets!'] },
      learn: [
        'Health and illness: a cold, a headache, a sore throat, a stomachache, a cough, medicine.',
        'should = يَنْبَغِي (نَصِيحَةٌ) · shouldn’t = لَا يَنْبَغِي.',
        'He should have some medicine and rest in bed. · She shouldn’t go to school.',
        'Health advice: drink lots of water · have some medicine · rest in bed · see a doctor.'
      ],
      acts: [
        { k: 'match', t: 'Illness · أَصِلُ الْمَرَضَ بِمَعْنَاهُ', pairs: [['a headache', 'صُدَاعٌ'], ['a stomachache', 'أَلَمٌ فِي الْبَطْنِ'], ['a sore throat', 'الْتِهَابُ الْحَلْقِ'], ['a cough', 'سُعَالٌ'], ['a cold', 'زُكَامٌ']] },
        { k: 'match', t: 'Problem → advice · نَصِيحَةٌ', pairs: [['I’ve got a cold.', 'You should drink lots of water.'], ['I’ve got a stomachache.', 'You shouldn’t eat sweets.'], ['I feel very ill.', 'You should see a doctor.']] }
      ],
      quiz: [
        ['I’ve got a headache. — You ____ rest.', ['should', 'shouldn’t', 'mustn’t'], 'Rest is good advice.'],
        ['You ____ go to school when you are very ill.', ['shouldn’t', 'should', 'must'], 'Stay at home and rest.'],
        ['A pain in your stomach is a ____.', ['stomachache', 'headache', 'cough'], 'stomach + ache.'],
        ['He should ____ some medicine.', ['have', 'has', 'to have'], 'should + verb.'],
        ['“I don’t feel well.” means:', ['لَا أَشْعُرُ أَنِّي بِخَيْرٍ.', 'أَنَا سَعِيدٌ جِدًّا.', 'أَنَا جَائِعٌ.'], 'feel well = يَشْعُرُ بِالْعَافِيَةِ.'],
        ['Which is good health advice?', ['drink lots of water', 'eat a lot of sweets', 'go to bed late'], 'Water is good for you.']
      ] },

    /* ============ Class Book 4B — Semester 2 ============ */
    { u: 5, t: 'Hobbies and sports · الْهِوَايَاتُ وَالرِّيَاضَاتُ', page: 10, ic: '1f3b2',
      read: { t: 'Story: The baby bird', p: [
        'OK, what shall we do first? — I want to play chess and paint. — I want to go climbing, too. — I’d rather go windsurfing. But I can go climbing, too. — OK, let’s go climbing first!',
        'You can climb very well, Lottie! But why are you breathing loudly and quickly? — Well, when I exercise, my heart goes faster. I need more air, so I breathe more loudly and more quickly.',
        'I can exercise and I can fly! I can breathe loudly, too! — This is hard work!',
        'What’s that? — Oh no! It’s a baby bird! It can walk but it can’t fly to its nest. — What’s a nest? — It’s a house for birds!',
        'Sami, can you see the nest? The bird can’t get back to its nest. — Bo can fly … he can help the baby bird carefully!'] },
      learn: [
        'Hobbies: build a robot, dress up, go fishing, go sailing, go windsurfing, kick a ball, knit, play board games, play chess, play computer games, sew, skip.',
        'What are your hobbies? — I like going fishing. I go fishing at the weekend.',
        'I’d rather … = أُفَضِّلُ أَنْ … · I’d rather go fishing. — OK. Let’s go fishing on the lake.',
        'Phonics ur = /ɜː/: fur, curl, turn, purple, nurse.'
      ],
      acts: [
        { k: 'match', t: 'Hobbies · أَصِلُ الْهِوَايَةَ بِمَعْنَاهَا', pairs: [['go fishing', 'صَيْدُ السَّمَكِ'], ['go sailing', 'الْإِبْحَارُ'], ['knit', 'الْحِيَاكَةُ'], ['sew', 'الْخِيَاطَةُ'], ['skip', 'نَطُّ الْحَبْلِ']] },
        { k: 'pick', t: 'What are your hobbies? · هِوَايَاتِي', items: [['♟️', 'play chess'], ['🤖', 'build a robot'], ['🎣', 'go fishing'], ['⛵', 'go sailing'], ['🎮', 'play computer games'], ['🎲', 'play board games']] }
      ],
      quiz: [
        ['What does Lottie want to do first?', ['go windsurfing', 'play chess', 'sew'], 'I’d rather go windsurfing.'],
        ['Why does Lottie breathe quickly?', ['Her heart goes faster when she exercises.', 'She is cold.', 'She is sad.'], 'when I exercise, my heart goes faster.'],
        ['What can’t the baby bird do?', ['fly to its nest', 'walk', 'eat'], 'It can walk but it can’t fly to its nest.'],
        ['A nest is ____.', ['a house for birds', 'a kind of game', 'a boat'], 'It’s a house for birds!'],
        ['I’d ____ go fishing.', ['rather', 'like', 'want'], 'I’d rather = أُفَضِّلُ.'],
        ['Which word has the same sound as “fur”?', ['turn', 'four', 'far'], 'ur = /ɜː/.']
      ] },
    { u: 5, t: 'can / can’t · أَسْتَطِيعُ وَلَا أَسْتَطِيعُ', page: 14, ic: '26f5',
      read: { t: 'Can you …?', p: [
        'Can you sew? — Yes, I can. My grandma teaches me.',
        'Can you play board games? — No, I can’t. But I can play chess!',
        'I can go sailing with my dad. I can’t go windsurfing. It’s difficult!',
        'My brother can build a robot. He can’t knit.'] },
      learn: [
        'can + verb = أَسْتَطِيعُ · can’t (cannot) + verb = لَا أَسْتَطِيعُ.',
        'I can go sailing. · She can’t play board games. (no -s after can!)',
        'Can you sew? — Yes, I can. / No, I can’t.',
        'Can he skip? — Yes, he can. / No, he can’t.'
      ],
      acts: [
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|can|go|sailing.', 'I can go sailing.'], ['رَتِّبْ', 'Can|you|play|chess?', 'Can you play chess?'], ['رَتِّبْ', 'She|can’t|knit.', 'She can’t knit.']] },
        { k: 'pick', t: 'What can you do? · مَاذَا أَسْتَطِيعُ؟', items: [['🏊', 'I can swim.'], ['🚲', 'I can ride a bike.'], ['🪡', 'I can sew.'], ['♟️', 'I can play chess.'], ['⛵', 'I can go sailing.']] }
      ],
      quiz: [
        ['Can you sew? — Yes, I ____.', ['can', 'do', 'am'], 'Short answer: Yes, I can.'],
        ['She ____ play board games. (✗)', ['can’t', 'don’t', 'isn’t'], 'can’t = cannot.'],
        ['He can ____ a robot.', ['build', 'builds', 'building'], 'can + verb (no -s).'],
        ['Choose the correct question.', ['Can you skip?', 'Do you can skip?', 'You can skip?'], 'Can + subject + verb?'],
        ['can’t = ____', ['cannot', 'can not do', 'could'], 'can’t = cannot.'],
        ['Can he knit? — No, he ____.', ['can’t', 'doesn’t', 'isn’t'], 'No, he can’t.']
      ] },
    { u: 5, t: 'Adverbs of manner · كَيْفَ نَفْعَلُ؟', page: 18, ic: '1f422',
      read: { t: 'How do they do it?', p: [
        'The tortoise walks slowly. The rabbit runs quickly.',
        'Lottie climbs well. Bo flies easily.',
        'In the library, we talk quietly. At the football match, people shout loudly.',
        'Sami carries the baby bird carefully. He doesn’t play chess badly — he plays it well!'] },
      learn: [
        'Adverbs of manner tell us HOW: adjective + ly → quick → quickly · slow → slowly · loud → loudly · quiet → quietly · careful → carefully · bad → badly.',
        'Spelling: easy → easily (y → ily).',
        'Irregular: good → well.',
        'She can play board games well. · He runs quickly. (after the verb)'
      ],
      acts: [
        { k: 'match', t: 'Adjective → adverb', pairs: [['quick', 'quickly'], ['easy', 'easily'], ['good', 'well'], ['careful', 'carefully'], ['quiet', 'quietly']] },
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [['quickly', 'slowly'], ['loudly', 'quietly'], ['well', 'badly']] }
      ],
      quiz: [
        ['The tortoise walks ____.', ['slowly', 'quickly', 'loudly'], 'Tortoises are slow.'],
        ['good → ____', ['well', 'goodly', 'goodely'], 'good → well (irregular).'],
        ['easy → ____', ['easily', 'easyly', 'easly'], 'y → ily.'],
        ['In the library, we talk ____.', ['quietly', 'loudly', 'badly'], 'Be quiet in the library.'],
        ['She plays chess ____. She always wins!', ['well', 'badly', 'slow'], 'well = بِشَكْلٍ جَيِّدٍ.'],
        ['Adverbs of manner tell us ____.', ['how we do something', 'where we are', 'what time it is'], 'how = كَيْفَ.']
      ] },
    { u: 5, t: 'Ball games around the world · أَلْعَابُ الْكُرَةِ', page: 20, ic: '26bd',
      read: { t: 'Culture: Ball games around the world', p: [
        'People play ball games all around the world!',
        'In Ireland, people play hurling. They hit a small ball with a wooden stick.',
        'In Southeast Asia, people play sepak takraw. It’s like volleyball, but you can’t use your hands — you kick the ball!',
        'Football is the most popular ball game in the world. You mustn’t touch the ball with your hands.',
        'Reading a leaflet: Sports Club — Come and try sailing, chess and football! Every Saturday, 9 o’clock. Fill in the form to join.'] },
      learn: [
        'Ball game words: kick, hit, throw, catch, team, player, goal.',
        'Rules poster: You must … · You mustn’t … · You can … · You can’t …',
        'Filling in a form: Name · Age · Address · Hobbies · What can you do well?',
        'Talking about preferences: Do you want to play football? — I’d rather play basketball.'
      ],
      acts: [
        { k: 'form', t: 'Sports Club form · اسْتِمَارَةُ النَّادِي', fields: ['Name:', 'Age:', 'Hobbies:', 'I can … well.', 'I’d rather …'] },
        { k: 'match', t: 'Ball games', pairs: [['hurling', 'Ireland'], ['sepak takraw', 'Southeast Asia'], ['football', 'all over the world']] }
      ],
      quiz: [
        ['In sepak takraw, you can’t use your ____.', ['hands', 'feet', 'head'], 'you kick the ball!'],
        ['In hurling, people hit the ball with a ____.', ['wooden stick', 'racket', 'hand'], 'They hit a small ball with a wooden stick.'],
        ['The most popular ball game in the world is ____.', ['football', 'hurling', 'chess'], 'Football is the most popular ball game.'],
        ['A form asks for your ____.', ['name and age', 'favourite song only', 'teacher’s phone'], 'Name · Age · Hobbies.'],
        ['“kick” means:', ['يَرْكُلُ', 'يَرْمِي', 'يُمْسِكُ'], 'kick the ball = يَرْكُلُ الْكُرَةَ.'],
        ['I’d rather play basketball means I ____ basketball.', ['prefer', 'hate', 'can’t play'], 'I’d rather = أُفَضِّلُ.']
      ] },
    { u: 6, t: 'Places in town · أَمَاكِنُ فِي الْمَدِينَةِ', page: 32, ic: '1f3d9-fe0f',
      read: { t: 'Story: Our town 150 years ago', p: [
        'Hey, Lottie, come and help us with our Social Studies project! It’s about our town 150 years ago.',
        'Hey! Look at this map! 150 years ago, there was a wadi next to the café!',
        'There was a wadi in our town 150 years ago! Where is it now? — It’s underground now, under the roads.',
        'Yes! That wadi is underground now. Maybe the wadi is the problem — that’s why there’s water in the café!'] },
      learn: [
        'Places: bridge, bus stop, café, car park, clothes shop, hotel, market, mosque, shopping mall, square, train station, zoo.',
        'Where can you buy a T-shirt? — You can go to the clothes shop or the shopping mall.',
        'Where can you buy some fruit? — At the market. · see some animals → the zoo · travel → the train station.',
        'Adjectives: ancient, busy, cheap, expensive, modern, noisy, quiet, safe.'
      ],
      acts: [
        { k: 'match', t: 'Where can you …? · أَيْنَ؟', pairs: [['buy a T-shirt', 'clothes shop'], ['buy some fruit', 'market'], ['see some animals', 'zoo'], ['catch a train', 'train station'], ['park the car', 'car park']] },
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [['ancient', 'modern'], ['cheap', 'expensive'], ['noisy', 'quiet'], ['safe', 'dangerous']] }
      ],
      quiz: [
        ['The children’s project is about their town ____.', ['150 years ago', 'next year', 'today'], 'our town 150 years ago.'],
        ['Where is the old wadi now?', ['underground', 'in the zoo', 'in the sea'], 'It’s underground now, under the roads.'],
        ['You can buy fruit at the ____.', ['market', 'bridge', 'car park'], 'market = سُوقٌ.'],
        ['The opposite of “expensive” is ____.', ['cheap', 'modern', 'busy'], 'expensive ≠ cheap.'],
        ['A ____ goes over a river or road.', ['bridge', 'square', 'hotel'], 'bridge = جِسْرٌ.'],
        ['“ancient” means:', ['قَدِيمٌ جِدًّا', 'حَدِيثٌ', 'رَخِيصٌ'], 'ancient ≠ modern.']
      ] },
    { u: 6, t: 'was / were · there was / there were · الْمَاضِي', page: 36, ic: '1f4c5',
      read: { t: 'Where were you yesterday?', p: [
        'Where were you yesterday morning? — I was at the market with my mum. It was very busy!',
        'She was at the zoo a week ago. The animals were great!',
        'In the past, there was a wadi next to the café. There were a lot of palm trees.',
        'Was there a café? — Yes, there was. · Were there any cars? — No, there weren’t.'] },
      learn: [
        'Past of to be: I / he / she / it → was · you / we / they → were.',
        'Negative: wasn’t (was not) · weren’t (were not).',
        'There was + singular: There was an expensive shop. · There were + plural: There were two hotels.',
        'Time words: yesterday · last week · a week ago · 150 years ago.'
      ],
      acts: [
        { k: 'match', t: 'was or were?', fixed: ['was', 'were'], pairs: [['I …', 'was'], ['They …', 'were'], ['She …', 'was'], ['We …', 'were'], ['There … two cafés.', 'were']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'She|was|at|the|zoo|a|week|ago.', 'She was at the zoo a week ago.'], ['رَتِّبْ', 'Was|there|a|café?', 'Was there a café?']] }
      ],
      quiz: [
        ['Where ____ you yesterday?', ['were', 'was', 'are'], 'you → were.'],
        ['He ____ at the market.', ['was', 'were', 'is'], 'he → was.'],
        ['There ____ a lot of palm trees.', ['were', 'was', 'is'], 'plural → there were.'],
        ['Was there a café? — Yes, there ____.', ['was', 'were', 'is'], 'Yes, there was.'],
        ['They ____ at school yesterday. (✗)', ['weren’t', 'wasn’t', 'aren’t'], 'they → weren’t.'],
        ['“a week ago” means:', ['قَبْلَ أُسْبُوعٍ', 'بَعْدَ أُسْبُوعٍ', 'كُلَّ أُسْبُوعٍ'], 'ago = مَضَى.']
      ] },
    { u: 6, t: 'Historic buildings in Oman · الْمَبَانِي التَّارِيخِيَّةُ', page: 40, ic: '1f54c',
      read: { t: 'Culture: Historic buildings in Oman', p: [
        'Oman has many historic buildings. Nizwa Fort is very old. It has a big round tower. You can see the town from the top!',
        'Bahla Fort is ancient and very large. It’s a UNESCO World Heritage Site.',
        'The Sultan Qaboos Grand Mosque in Muscat is modern and beautiful.',
        'English in action: I visited the new shopping mall. It was very new and modern. You should see it!'] },
      learn: [
        'Making recommendations: You should see it! · You should visit … · It was really interesting.',
        'Describing buildings: old, ancient, modern, large, beautiful, famous.',
        'Phonics dge / ge = /dʒ/: bridge, hedge, badge · stage, large, page.',
        'Writing a composition: Last week I was in … There was / There were … It was … You should …'
      ],
      acts: [
        { k: 'match', t: 'Buildings · أَصِلُ الْمَبْنَى بِوَصْفِهِ', pairs: [['Nizwa Fort', 'a big round tower'], ['Bahla Fort', 'a UNESCO World Heritage Site'], ['Sultan Qaboos Grand Mosque', 'modern and beautiful, in Muscat']] },
        { k: 'form', t: 'A visit to a place · زِيَارَةُ مَكَانٍ', fields: ['Last week I was in …', 'There was / There were …', 'It was …', 'You should …'] }
      ],
      quiz: [
        ['Nizwa Fort has a big round ____.', ['tower', 'bridge', 'pool'], 'It has a big round tower.'],
        ['Which fort is a UNESCO World Heritage Site?', ['Bahla Fort', 'Nizwa Fort', 'Muscat airport'], 'Bahla Fort is a UNESCO World Heritage Site.'],
        ['The Grand Mosque in Muscat is ____.', ['modern', 'ancient', 'small'], 'modern and beautiful.'],
        ['“You should see it!” is a ____.', ['recommendation', 'question', 'rule'], 'recommend = يَنْصَحُ.'],
        ['Which word has the same sound as “bridge”?', ['large', 'big', 'goat'], 'dge / ge = /dʒ/.'],
        ['“historic” means:', ['تَارِيخِيٌّ', 'حَدِيثٌ', 'مُزْدَحِمٌ'], 'history → historic.']
      ] },
    { u: 6, t: 'More beautiful, the most beautiful · الصِّفَاتُ الطَّوِيلَةُ', page: 44, ic: '1f3d6-fe0f',
      read: { t: 'Giving opinions', p: [
        'I think camel racing is more beautiful to watch than chess, but dhow racing is the most beautiful.',
        'I think Qurum Beach is the most popular beach. — Yes, but Tiwi Beach is more peaceful than Qurum.',
        'The souq is more crowded than the park in the evening.',
        'Nizwa is one of the most famous and interesting towns in Oman.'] },
      learn: [
        'Long adjectives: beautiful, crowded, famous, interesting, peaceful, popular.',
        'Comparative: more + adjective + than → Tiwi Beach is more peaceful than Qurum.',
        'Superlative: the most + adjective → Qurum Beach is the most popular beach.',
        'Giving opinions: I think … · Yes, but … · I agree. · I don’t agree.'
      ],
      acts: [
        { k: 'match', t: 'Short or long?', fixed: ['-er / -est', 'more / most'], pairs: [['high', '-er / -est'], ['beautiful', 'more / most'], ['big', '-er / -est'], ['interesting', 'more / most'], ['popular', 'more / most']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'Tiwi|Beach|is|more|peaceful|than|Qurum.', 'Tiwi Beach is more peaceful than Qurum.'], ['رَتِّبْ', 'It|is|the|most|famous|fort.', 'It is the most famous fort.']] }
      ],
      quiz: [
        ['Tiwi Beach is ____ peaceful than Qurum.', ['more', 'most', 'the most'], 'comparative → more … than.'],
        ['Qurum is ____ popular beach.', ['the most', 'more', 'most of'], 'superlative → the most.'],
        ['interesting → ____', ['more interesting', 'interestinger', 'interestingest'], 'long adjective → more.'],
        ['“crowded” means:', ['مُزْدَحِمٌ', 'هَادِئٌ', 'نَظِيفٌ'], 'crowded = a lot of people.'],
        ['Which is correct?', ['the most beautiful', 'the beautifulest', 'the more beautiful'], 'the most + long adjective.'],
        ['“peaceful” means:', ['هَادِئٌ وَمُرِيحٌ', 'صَاخِبٌ', 'غَالٍ'], 'peace = سَلَامٌ.']
      ] },
    { u: 6, t: 'Bo’s Learning Club 3: Describing places · وَصْفُ الْأَمَاكِنِ', page: 54, ic: '1f5fa-fe0f',
      read: { t: 'Social Studies: Describing places', p: [
        'Muscat is the capital city of Oman. It is busy and modern, with mountains and the sea.',
        'Salalah is in the south. It is green in the khareef season.',
        'Musandam is in the north. It has high mountains and the sea. People call it the Norway of Arabia.',
        'Language booster: Where were you last week? There was a … It was more interesting than …'] },
      learn: [
        'Describing a place: It’s in the north / south / east / west of Oman. · It’s got … · It’s famous for …',
        'Use adjectives: busy, quiet, modern, ancient, green, crowded, peaceful.',
        'Compare places: Salalah is greener than Muscat in summer.',
        'Map words: north (الشَّمَالُ) · south (الْجَنُوبُ) · east (الشَّرْقُ) · west (الْغَرْبُ).'
      ],
      acts: [
        { k: 'match', t: 'Directions · الِاتِّجَاهَاتُ الْأَرْبَعَةُ', pairs: [['north', 'الشَّمَالُ'], ['south', 'الْجَنُوبُ'], ['east', 'الشَّرْقُ'], ['west', 'الْغَرْبُ']] },
        { k: 'match', t: 'Place → description', pairs: [['Muscat', 'the capital city'], ['Salalah', 'green in the khareef'], ['Musandam', 'high mountains in the north']] }
      ],
      quiz: [
        ['The capital city of Oman is ____.', ['Muscat', 'Salalah', 'Nizwa'], 'Muscat is the capital city.'],
        ['Salalah is in the ____ of Oman.', ['south', 'north', 'west'], 'Salalah is in the south.'],
        ['Musandam is in the ____.', ['north', 'south', 'east'], 'Musandam is in the north.'],
        ['Salalah is green in the ____ season.', ['khareef', 'winter only', 'never'], 'It is green in the khareef season.'],
        ['“famous for” means:', ['مَشْهُورٌ بِـ', 'بَعِيدٌ عَنْ', 'قَرِيبٌ مِنْ'], 'famous = مَشْهُورٌ.'],
        ['Salalah is ____ than Muscat in summer.', ['greener', 'more green than', 'greenest'], 'green → greener.']
      ] },
    { u: 7, t: 'Historical finds · الْمُكْتَشَفَاتُ التَّارِيخِيَّةُ', page: 58, ic: '1f3f0',
      read: { t: 'Story: The Discovery Zone', p: [
        'Bo can fly and look at things. I can see what he sees! — Look, there’s a falaj, or irrigation, a well … and that’s a stone wall … Hey, what’s that?',
        'I think they’re the walls of a building! — Let’s go and see!',
        'I liked the Discovery Zone! Just imagine, people lived and worked here many years ago. There were stone houses then.',
        'People used stone from the hills to build their houses. And they used clay from the ground to make jars!',
        'Wow! We learned a lot today, didn’t we? — I’m hungry. — Me, too. Let’s eat.'] },
      learn: [
        'Historical finds: clay, coins, jar, jewellery, khanjar, necklace, ring, silver, stone, sword, wall, well.',
        'It’s made of … (مَصْنُوعٌ مِنْ): stone, clay, silver, gold.',
        'Things you wear: necklace, ring, jewellery · Things at home: jar, well.',
        'falaj = قَنَاةُ رَيٍّ قَدِيمَةٌ فِي عُمَانَ.'
      ],
      acts: [
        { k: 'match', t: 'Finds · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['coins', 'نُقُودٌ مَعْدِنِيَّةٌ'], ['jar', 'جَرَّةٌ'], ['necklace', 'قِلَادَةٌ'], ['sword', 'سَيْفٌ'], ['well', 'بِئْرٌ']] },
        { k: 'match', t: 'It’s made of … · مَصْنُوعٌ مِنْ', pairs: [['a jar', 'clay'], ['a wall', 'stone'], ['a ring', 'silver']] }
      ],
      quiz: [
        ['What did people use to build houses?', ['stone from the hills', 'clay from the sea', 'wood from the forest'], 'People used stone from the hills to build their houses.'],
        ['What did they make from clay?', ['jars', 'swords', 'coins'], 'they used clay from the ground to make jars!'],
        ['Who flies and looks at things?', ['Bo', 'Lottie', 'Sami'], 'Bo can fly and look at things.'],
        ['A falaj is for ____.', ['water (irrigation)', 'cooking', 'jewellery'], 'falaj = irrigation.'],
        ['A ____ is a traditional Omani dagger.', ['khanjar', 'jar', 'well'], 'khanjar = خَنْجَرٌ.'],
        ['You wear a ____ around your neck.', ['necklace', 'ring', 'coin'], 'necklace = قِلَادَةٌ.']
      ] },
    { u: 7, t: 'Past simple regular verbs · الْمَاضِي الْمُنْتَظِمُ', page: 62, ic: '1f4da',
      read: { t: 'Life in the past', p: [
        'Many years ago, people lived in stone houses. They worked on farms.',
        'They used clay to make jars. They didn’t use plastic.',
        'Did people in the past have coins? — Yes, they did. They used silver coins.',
        'Did they use phones? — No, they didn’t!'] },
      learn: [
        'Past simple regular: verb + ed → work → worked · visit → visited · start → started.',
        'Spelling: live → lived · use → used · arrive → arrived (+d) · stop → stopped (double).',
        'Negative: didn’t + verb → They didn’t use stone. (no -ed after didn’t)',
        'Questions: Did they …? — Yes, they did. / No, they didn’t.'
      ],
      acts: [
        { k: 'match', t: 'Verb → past', pairs: [['live', 'lived'], ['work', 'worked'], ['stop', 'stopped'], ['visit', 'visited'], ['need', 'needed']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'They|used|clay|to|make|jars.', 'They used clay to make jars.'], ['رَتِّبْ', 'Did|people|have|coins?', 'Did people have coins?'], ['رَتِّبْ', 'They|didn’t|use|plastic.', 'They didn’t use plastic.']] }
      ],
      quiz: [
        ['They ____ clay to make jars.', ['used', 'use', 'useed'], 'use + d = used.'],
        ['stop → ____', ['stopped', 'stoped', 'stopt'], 'Double the p.'],
        ['They didn’t ____ phones.', ['use', 'used', 'uses'], 'didn’t + verb (no -ed).'],
        ['Did they have coins? — Yes, they ____.', ['did', 'do', 'had'], 'Yes, they did.'],
        ['visit → ____', ['visited', 'visitted', 'visitd'], 'visit + ed.'],
        ['The past simple tells us about ____.', ['the past', 'now', 'the future'], 'past = الْمَاضِي.']
      ] },
    { u: 7, t: 'Interesting discoveries in Oman · اكْتِشَافَاتٌ مُدْهِشَةٌ', page: 66, ic: '1fa99',
      read: { t: 'Culture: Interesting discoveries in Oman', p: [
        'Archaeologists work very slowly and carefully. They find old things under the ground.',
        'At Bat, Al-Khutm and Al-Ayn, there are very old stone tombs. They are on the UNESCO World Heritage List.',
        'In Oman, people found old coins, clay jars and silver jewellery.',
        'English in action: How can I help? — You should work very slowly and carefully. You shouldn’t touch it with your hands.'] },
      learn: [
        'Giving advice: You should work slowly and carefully. · You shouldn’t touch it.',
        'archaeologist = عَالِمُ آثَارٍ · discovery = اكْتِشَافٌ · tomb = قَبْرٌ قَدِيمٌ.',
        'Phonics wr = /r/ (w is silent): write, wrist, wrong · mb = /m/ (b is silent): thumb, climb, lamb.',
        'Project: نَشْرَةٌ عَنِ الْأَمَاكِنِ التَّارِيخِيَّةِ فِي عُمَانَ.'
      ],
      acts: [
        { k: 'match', t: 'Silent letters · الْحَرْفُ الصَّامِتُ', fixed: ['silent w', 'silent b'], pairs: [['write', 'silent w'], ['thumb', 'silent b'], ['wrist', 'silent w'], ['climb', 'silent b']] },
        { k: 'draw', t: 'أَرْسُمُ مُكْتَشَفًا تَارِيخِيًّا وَأَكْتُبُ: This is a … It’s made of … People used it to …' }
      ],
      quiz: [
        ['Archaeologists work ____.', ['slowly and carefully', 'quickly and loudly', 'badly'], 'You should work very slowly and carefully.'],
        ['The old tombs at Bat are made of ____.', ['stone', 'plastic', 'glass'], 'very old stone tombs.'],
        ['Which letter is silent in “write”?', ['w', 'r', 't'], 'wr → /r/.'],
        ['Which letter is silent in “climb”?', ['b', 'c', 'm'], 'mb → /m/.'],
        ['You ____ touch old things with your hands.', ['shouldn’t', 'should', 'must'], 'Be careful!'],
        ['“discovery” means:', ['اكْتِشَافٌ', 'مَدْرَسَةٌ', 'رِحْلَةٌ'], 'discover = يَكْتَشِفُ.']
      ] },
    { u: 7, t: 'Writing a diary of a visit · مُذَكِّرَاتُ زِيَارَةٍ', page: 68, ic: '1f4dd',
      read: { t: 'Reading: Ahmed’s diary', p: [
        'Saturday — Today we visited Bahla Fort. We arrived at nine o’clock.',
        'We walked around the walls and climbed the tower. I looked at the old town from the top.',
        'In the museum, there were old jars and silver jewellery. I liked the khanjar most.',
        'We stopped for lunch and then we returned home. It was a great day!'] },
      learn: [
        'A diary of a visit: day · where we went · what we did (past simple) · what we liked · how we felt.',
        'Useful verbs: visited, arrived, walked, climbed, looked, liked, stopped, returned.',
        'Sequence: First, … Then, … After that, … In the end, …',
        'Check: past verbs with -ed? capital letters for places (Bahla Fort)?'
      ],
      acts: [
        { k: 'order', t: 'Ahmed’s day · أُرَتِّبُ الْأَحْدَاثَ', items: [['رَتِّبْ', 'We arrived at nine.|We climbed the tower.|We stopped for lunch.|We returned home.', 'We arrived at nine. We climbed the tower. We stopped for lunch. We returned home.']] },
        { k: 'form', t: 'My diary · مُذَكِّرَاتِي', fields: ['Day:', 'Today we visited …', 'First, we …', 'Then, we …', 'I liked … It was …'] }
      ],
      quiz: [
        ['Where did Ahmed go?', ['Bahla Fort', 'the zoo', 'the beach'], 'Today we visited Bahla Fort.'],
        ['What time did they arrive?', ['nine o’clock', 'ten o’clock', 'midday'], 'We arrived at nine o’clock.'],
        ['What did Ahmed like most?', ['the khanjar', 'the jars', 'the lunch'], 'I liked the khanjar most.'],
        ['climb → ____', ['climbed', 'climbbed', 'clumb'], 'climb + ed.'],
        ['A diary of a visit uses the ____.', ['past simple', 'present continuous', 'future'], 'It tells what happened.'],
        ['How did Ahmed feel?', ['It was a great day!', 'He was bored.', 'He was ill.'], 'It was a great day!']
      ] },
    { u: 8, t: 'Celebrations · الِاحْتِفَالَاتُ', page: 80, ic: '1f389',
      read: { t: 'Story: Grandma’s photos', p: [
        'Look, there’s a birthday party! They’re taking photos. It’s the boy’s tenth birthday.',
        'Grandma, have you still got photos from when you were young? — Yes, I have! Do you want to come and see them?',
        'These are photos of a family party. It was my twentieth birthday. I wore a new dress. We drank juice and ate food. The next day we went to the beach.',
        'We didn’t take photos with our phones in the past. We took them with a camera.',
        'Did you have the internet when you were young, Grandma? — No, it didn’t exist. We didn’t have the internet then at all!'] },
      learn: [
        'Celebrations: big wheel, buffet, costume, funfair, go-kart, invitation, party, party games, party hat, present, rollercoaster, wedding.',
        'Party or funfair? party: present, party hat, party games, buffet · funfair: big wheel, rollercoaster, go-kart.',
        'Ordinal numbers: first (1st), second (2nd), third (3rd), fourth, fifth … tenth, twentieth, twenty-first … thirty-first (31st).',
        'My birthday is on the twenty-third of May.'
      ],
      acts: [
        { k: 'match', t: 'Party or funfair?', fixed: ['party', 'funfair'], pairs: [['party hat', 'party'], ['rollercoaster', 'funfair'], ['present', 'party'], ['big wheel', 'funfair'], ['go-kart', 'funfair']] },
        { k: 'match', t: 'Ordinal numbers', pairs: [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['10th', 'tenth'], ['20th', 'twentieth']] }
      ],
      quiz: [
        ['Whose birthday party is it?', ['the boy’s tenth birthday', 'Grandma’s', 'Lottie’s'], 'It’s the boy’s tenth birthday.'],
        ['In the past, Grandma took photos with ____.', ['a camera', 'a phone', 'a tablet'], 'We took them with a camera.'],
        ['What did Grandma wear?', ['a new dress', 'a costume', 'a party hat'], 'I wore a new dress.'],
        ['3rd = ____', ['third', 'three', 'thirteen'], '1st, 2nd, 3rd.'],
        ['A ____ is a big ride that goes up and down very fast.', ['rollercoaster', 'buffet', 'present'], 'rollercoaster = قِطَارُ الْمَلَاهِي.'],
        ['You send an ____ to ask friends to come to your party.', ['invitation', 'invention', 'information'], 'invitation = دَعْوَةٌ.']
      ] },
    { u: 8, t: 'Past simple irregular verbs · الْمَاضِي غَيْرُ الْمُنْتَظِمِ', page: 84, ic: '1f381',
      read: { t: 'At the wedding', p: [
        'Last week, we went to my cousin’s wedding. I wore a new dress.',
        'We ate a lot of food from the buffet and drank juice.',
        'We didn’t take photos with our phones. A photographer took them.',
        'Did she wear a party hat? — No, she didn’t. · Did you have fun? — Yes, I did!'] },
      learn: [
        'Irregular verbs (no -ed!): go → went · wear → wore · eat → ate · drink → drank · take → took · have → had · see → saw · buy → bought.',
        'Negative: didn’t + verb → We didn’t take photos.',
        'Questions: Did she wear …? — Yes, she did. / No, she didn’t.',
        'Time words: yesterday · last week · last year · in the past.'
      ],
      acts: [
        { k: 'match', t: 'Irregular past · أَصِلُ الْفِعْلَ بِمَاضِيهِ', pairs: [['go', 'went'], ['wear', 'wore'], ['eat', 'ate'], ['drink', 'drank'], ['take', 'took'], ['buy', 'bought']] },
        { k: 'order', t: 'Make a sentence · أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|wore|a|new|dress.', 'I wore a new dress.'], ['رَتِّبْ', 'We|didn’t|take|photos.', 'We didn’t take photos.']] }
      ],
      quiz: [
        ['go → ____', ['went', 'goed', 'gone'], 'go → went.'],
        ['I ____ a new dress last week.', ['wore', 'weared', 'wear'], 'wear → wore.'],
        ['We didn’t ____ photos.', ['take', 'took', 'taked'], 'didn’t + verb.'],
        ['Did she eat cake? — Yes, she ____.', ['did', 'ate', 'does'], 'Yes, she did.'],
        ['drink → ____', ['drank', 'drinked', 'drunk'], 'drink → drank.'],
        ['buy → ____', ['bought', 'buyed', 'buied'], 'buy → bought.']
      ] },
    { u: 8, t: 'Celebrations in the Arab world · احْتِفَالَاتٌ عَرَبِيَّةٌ', page: 88, ic: '1f388',
      read: { t: 'Culture: Celebrations in the Arab world', p: [
        'At Eid, families wear new clothes, visit relatives and give children presents and money (Eidiya).',
        'On National Day in Oman, people put up flags and lights. There are fireworks in the evening.',
        'At weddings, families cook big meals and there is traditional music and dancing.',
        'English in action: I can’t find my bag! — Where did you put it? — I think I left it at the funfair. — Let’s go and look for it.'] },
      learn: [
        'Explaining you’ve lost something: I can’t find my …! · Where did you put it? · I think I left it at …',
        'Writing an invitation: Dear … · Please come to my party! · Date: … · Time: … · Place: … · From …',
        'Reading a news story: headline · who · what · where · when.',
        'Project: نَشْرَةٌ عَنِ الْأَيَّامِ الْخَاصَّةِ فِي عُمَانَ.'
      ],
      acts: [
        { k: 'form', t: 'My party invitation · دَعْوَةُ حَفْلَتِي', fields: ['Dear …', 'Please come to my … party!', 'Date:', 'Time:', 'Place:', 'From:'] },
        { k: 'match', t: 'Celebration → what we do', pairs: [['Eid', 'new clothes and Eidiya'], ['National Day', 'flags, lights and fireworks'], ['Wedding', 'a big meal and traditional music']] }
      ],
      quiz: [
        ['At Eid, children get ____.', ['presents and Eidiya', 'homework', 'medicine'], 'give children presents and money (Eidiya).'],
        ['On National Day, people put up ____.', ['flags and lights', 'tents', 'posters of food'], 'people put up flags and lights.'],
        ['I can’t find my bag! — Where did you ____ it?', ['put', 'puts', 'putting'], 'did + verb.'],
        ['An invitation tells you the ____.', ['date, time and place', 'recipe', 'weather'], 'Date · Time · Place.'],
        ['A news story begins with a ____.', ['headline', 'recipe', 'song'], 'headline = عُنْوَانُ الْخَبَرِ.'],
        ['“I left it at the funfair” means:', ['تَرَكْتُهُ فِي مَدِينَةِ الْمَلَاهِي', 'اشْتَرَيْتُهُ مِنَ الْمَلَاهِي', 'وَجَدْتُهُ فِي الْبَيْتِ'], 'leave → left.']
      ] },
    { u: 8, t: 'Bo’s Learning Club 4: Describing holidays · وَصْفُ الْعُطَلِ', page: 102, ic: '1f3d6-fe0f',
      read: { t: 'Social Studies: Holiday plans', p: [
        'Are you going on holiday next summer? — Yes, I am. I’m going on holiday with my family.',
        'We’re going to visit Salalah. We’re going to go camping and hiking in the mountains.',
        'My sister is going to go snorkelling. I’m going to build a sandcastle on the beach.',
        'Shall we go snorkelling? — I’d rather buy an ice cream!'] },
      learn: [
        'Holiday activities: build a sandcastle, buy an ice cream, go camping, go hiking, go sightseeing, go snorkelling, visit a theme park, visit a water park.',
        'going to = خُطَّةٌ لِلْمُسْتَقْبَلِ: I’m going to … · She’s going to … · We’re going to …',
        'Are you going to …? — Yes, I am. / No, I’m not.',
        'Making suggestions: Shall we …? — Great idea! / I’d rather …'
      ],
      acts: [
        { k: 'match', t: 'Holiday activities · أَنْشِطَةُ الْعُطْلَةِ', pairs: [['go camping', 'التَّخْيِيمُ'], ['go hiking', 'الْمَشْيُ فِي الْجِبَالِ'], ['go snorkelling', 'الْغَوْصُ السَّطْحِيُّ'], ['go sightseeing', 'زِيَارَةُ الْمَعَالِمِ'], ['build a sandcastle', 'بِنَاءُ قَلْعَةٍ رَمْلِيَّةٍ']] },
        { k: 'pick', t: 'What are you going to do next summer? · خُطَّتِي لِلصَّيْفِ', items: [['🏕️', 'go camping'], ['🥾', 'go hiking'], ['🤿', 'go snorkelling'], ['🏰', 'build a sandcastle'], ['🍦', 'buy an ice cream'], ['🎢', 'visit a theme park']] }
      ],
      quiz: [
        ['I’m ____ to visit Salalah.', ['going', 'go', 'went'], 'be + going to + verb.'],
        ['She ____ going to go snorkelling.', ['is', 'are', 'am'], 'she → is.'],
        ['Are you going on holiday? — Yes, I ____.', ['am', 'do', 'going'], 'Yes, I am.'],
        ['“going to” talks about ____.', ['future plans', 'the past', 'every day'], 'future = الْمُسْتَقْبَلُ.'],
        ['Shall we go hiking? — I’d ____ go swimming.', ['rather', 'like', 'want'], 'I’d rather = أُفَضِّلُ.'],
        ['You build a sandcastle on the ____.', ['beach', 'mountain', 'bus'], 'sand = رَمْلٌ.']
      ] }
  ];

  /* المعرّف حسب الكتاب ورقم الدرس داخله (a = 4A، b = 4B) */
  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g04-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g04/english'] = {
    grade: 4, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Team Together Oman — Class Book 4A & 4B, Activity Book 4A & 4B (Grade 4) — وِزَارَةُ التَّرْبِيَةِ وَالتَّعْلِيمِ، سَلْطَنَةُ عُمَانَ'
  };
})();
