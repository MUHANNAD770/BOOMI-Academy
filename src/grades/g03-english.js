/* src/grades/g03-english.js — الصف الثالث · اللغة الإنجليزية «Team Together Oman 3A / 3B»
   المصدر: كتابا الطالب Class Book 3A و3B وكتابا النشاط Activity Book 3A و3B، وزارة التربية والتعليم – سلطنة عُمان.
   النصوص (القصص والأناشيد ونصوص الثقافة والحوارات والقصص المتدرجة) منقولة من الكتب (ملاحظات النقل: tools/grades/g03/english/notes-3a-3b.md).
   «Welcome» دُمج في الوحدة الأولى، و«Atomic's Learning Club» (Language booster + Maths/Social Studies) دُمج درسًا أخيرًا في الوحدة التي يليها.
   المعرّف = g03-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick (اختيار حر) · match (مطابقة) · draw (رسم وكتابة) */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'It’s a happy day! · يَوْمٌ سَعِيدٌ', ic: '23f0', page: 10,
      ask: 'When do you have lunch? What time is it?',
      goals: ['أَسْتَخْدِمُ لُغَةَ الصَّفِّ، وَأَتَهَجَّى الْأَسْمَاءَ، وَأَعُدُّ مِنْ 11 إِلَى 20 (this / these / that / those).', 'أُسَمِّي الرُّوتِينَ الْيَوْمِيَّ: get up, have breakfast, go to school, pray, do homework, go to bed …', 'أَصِفُ يَوْمِي: I play / I don’t play · When do you have lunch? We have lunch in the afternoon.', 'أَقُولُ الْوَقْتَ: half past, quarter past, quarter to · أَنْطِقُ wh, ph.'],
      concepts: ['daily routines', 'times of the day', 'present simple (I / we)', 'telling the time'],
      skills: ['speaking', 'listening', 'reading', 'phonics'],
      values: ['See beauty in everything · أَرَى الْجَمَالَ فِي كُلِّ شَيْءٍ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Let’s dress up! · هَيَّا نَتَنَكَّرُ', ic: '1f455', page: 36,
      ask: 'What are you wearing? What colour are your keys?',
      goals: ['أُسَمِّي الْمَلَابِسَ: shirt, jumper, coat, baseball cap, hijab, jeans, tracksuit, pyjamas, slippers, trainers.', 'أَصِفُ: You’re / We’re / They’re wearing … · Our / Your / Their … are …', 'أَسْأَلُ عَنِ السِّعْرِ: How much is this …? · أَنْطِقُ ear, ure.', 'أَعُدُّ مِنْ 21 إِلَى 100 بِالْعَشَرَاتِ، وَأَقِيسُ بِالْمِسْطَرَةِ (mm, cm, m).'],
      concepts: ['clothes', 'possessions', 'our / your / their', 'numbers 21–100', 'measuring'],
      skills: ['speaking', 'describing', 'phonics', 'maths'],
      values: ['Don’t be wasteful · لَا أُسْرِفُ'] },
    { n: 3, sem: 1, bk: 'a', t: 'Hobbies · الْهِوَايَاتُ', ic: '1f6b2', page: 60,
      ask: 'Does he watch TV on Saturdays? How often do you play tennis?',
      goals: ['أُسَمِّي الْهِوَايَاتِ: do karate, listen to music, play basketball, read books, ride a bike, skateboard …', 'أَصِفُ: He plays … / She doesn’t watch TV · Does he …? Yes, he does. / No, he doesn’t.', 'أُسَمِّي أَيَّامَ الْأُسْبُوعِ، وَأَسْتَخْدِمُ always, often, never.', 'أَتَعَرَّفُ الرِّيَاضَاتِ الْعُمَانِيَّةَ التَّقْلِيدِيَّةَ · أَنْطِقُ a-e, i-e, o-e, u-e.'],
      concepts: ['hobbies', 'days of the week', 'present simple (he / she)', 'adverbs of frequency'],
      skills: ['speaking', 'reading', 'phonics'],
      values: ['Have fun · أَسْتَمْتِعُ بِوَقْتِي'] },
    { n: 4, sem: 1, bk: 'a', t: 'I want to be a doctor! · أُرِيدُ أَنْ أَكُونَ طَبِيبًا', ic: '1f9d1-200d-2708-fe0f', page: 80,
      ask: 'What do you want to be? How does she go to work?',
      goals: ['أُسَمِّي الْمِهَنَ: artist, astronaut, builder, chef, doctor, firefighter, nurse, pilot, police officer, teacher.', 'أَقُولُ: I want to be a pilot. · He / She goes to work by bus.', 'أَتَحَدَّثُ فِي الْهَاتِفِ: Can I speak to …? · أَنْطِقُ ea.', 'أُسَمِّي الْفُصُولَ وَالشُّهُورَ: When is your birthday? It’s in June.'],
      concepts: ['jobs', 'transport', 'want to be', 'seasons and months'],
      skills: ['speaking', 'describing', 'phonics', 'social studies'],
      values: ['Follow your dreams · أَسْعَى إِلَى تَحْقِيقِ أَحْلَامِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'Fun on the farm · مَرَحٌ فِي الْمَزْرَعَةِ', ic: '1f404', page: 10,
      ask: 'Is it flying? Are they brushing the horses?',
      goals: ['أُسَمِّي حَيَوَانَاتِ الْمَزْرَعَةِ وَأَعْمَالَهَا: collect the eggs, milk the cows, sweep the barn …', 'أَسْأَلُ: Is he / she / it …ing? · Are they …ing? وَأُجِيبُ إِجَابَاتٍ قَصِيرَةً.', 'أَطْلُبُ التَّوْضِيحَ: Sorry, can you repeat that? · أَنْطِقُ pr, tr.'],
      concepts: ['farm animals', 'farming', 'present continuous questions'],
      skills: ['speaking', 'listening', 'phonics'],
      values: ['Respect children · احْتِرَامُ الْأَطْفَالِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Out in the forest · فِي الْغَابَةِ', ic: '26fa', page: 30,
      ask: 'Have you got a tent? Whose torch is this?',
      goals: ['أَسْتَخْدِمُ الصِّفَاتِ الْمُتَضَادَّةَ: dirty / clean, old / new, plain / fancy, hard / soft, wet / dry.', 'أُسَمِّي أَدَوَاتِ التَّخْيِيمِ: tent, sleeping bag, torch, sunscreen …', 'أَسْأَلُ: Have you got …? Has she got …? · Whose … is this? It’s mine / hers.', 'أَسْتَخْدِمُ الْأَعْدَادَ التَّرْتِيبِيَّةَ وَالتَّوَارِيخَ · أَنْطِقُ spr, str.'],
      concepts: ['adjectives', 'camping', 'have got / has got', 'possessive pronouns', 'ordinal numbers and dates'],
      skills: ['speaking', 'describing', 'phonics', 'social studies'],
      values: ['Be resourceful · أَتَصَرَّفُ بِذَكَاءٍ'] },
    { n: 7, sem: 2, bk: 'b', t: 'Look at the stars · انْظُرْ إِلَى النُّجُومِ', ic: '1f3e0', page: 54,
      ask: 'Is there a bookcase in your bedroom? Is it behind the sofa?',
      goals: ['أُسَمِّي الْأَثَاثَ: cooker, fridge, sofa, armchair, television, bed, wardrobe, mirror, clock, bookcase.', 'أَصِفُ: There’s / There are · There isn’t / There aren’t any.', 'أَسْتَخْدِمُ حُرُوفَ الْمَكَانِ: in front of, between, opposite, behind, next to · أَنْطِقُ sn, sm, sl, st.'],
      concepts: ['furniture', 'there is / there are', 'prepositions of place'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Work together · نَتَعَاوَنُ'] },
    { n: 8, sem: 2, bk: 'b', t: 'Animals are fun! · الْحَيَوَانَاتُ مُمْتِعَةٌ', ic: '1f981', page: 74,
      ask: 'Can penguins swim? Is there a mango? Where were you yesterday?',
      goals: ['أُسَمِّي حَيَوَانَاتِ حَدِيقَةِ الْحَيَوَانِ وَالطَّعَامَ: lion, panda, giraffe … · coconut, burger, kiwi …', 'أَسْأَلُ: Can …? · Is there a …? Are there any …?', 'أَتَعَرَّفُ الْحَيَوَانَاتِ الْبَرِّيَّةَ فِي عُمَانَ · أَتَحَدَّثُ عَنْ مَشَاعِرِي: I’m thirsty. · أَنْطِقُ ng, nk.', 'أُسَمِّي أَمَاكِنَ الْمَدِينَةِ: I was / wasn’t at the park yesterday.'],
      concepts: ['zoo animals', 'food', 'can / can’t', 'is there / are there', 'places in town', 'was / wasn’t'],
      skills: ['speaking', 'reading', 'phonics', 'social studies'],
      values: ['Eat healthy food · أَخْتَارُ الطَّعَامَ الصِّحِّيَّ'] }
  ];

  const L = [
    /* ============ Class Book 3A — Semester 1 ============ */
    { u: 1, t: 'Welcome: Back to school · الْعَوْدَةُ إِلَى الْمَدْرَسَةِ', page: 10, ic: '1f392',
      read: { t: 'Story: What’s in your bag, Lily?', p: [
        'Good morning! What’s your name? — My name’s Lily. This is Polly.',
        'What’s in your bag, Lily? — Look! These are colouring pencils. Wow! Fourteen colouring pencils!',
        'Those colouring pencils are cool. — These are my crayons. This crayon is purple. I like purple. Wow! Twenty crayons!',
        'You’ve got eleven balls, a teddy and … A cat! It’s Atomic!',
        'Chant: Hello. What’s your name? My name’s Anna. How do you spell Anna? A-n-n-a.'] },
      learn: [
        'Classroom language: Put up your hand. · Put down your hand. · Take out your pencil. · Put away your pencil. · Tidy up. · Pay attention. · Hand out the books. · Go to the board. · Ask a question. · Turn on / Turn off the AC.',
        'This is a pen. (قَرِيبٌ، مُفْرَدٌ) · These are pens. (قَرِيبٌ، جَمْعٌ) · That is a pen. (بَعِيدٌ، مُفْرَدٌ) · Those are pens. (بَعِيدٌ، جَمْعٌ)',
        'Numbers 11–20: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.',
        'How do you spell …? = كَيْفَ تَتَهَجَّى …؟ — نَذْكُرُ الْحُرُوفَ وَاحِدًا وَاحِدًا: A-n-n-a.'
      ],
      acts: [
        { k: 'match', t: 'Numbers · أَصِلُ الرَّقْمَ بِالْكَلِمَةِ', pairs: [['11', 'eleven'], ['12', 'twelve'], ['15', 'fifteen'], ['18', 'eighteen'], ['20', 'twenty']] },
        { k: 'match', t: 'this / these / that / those', fixed: ['This is', 'These are', 'That is', 'Those are'], pairs: [['… a pen. (near, one)', 'This is'], ['… pens. (near, many)', 'These are'], ['… a book. (far, one)', 'That is'], ['… books. (far, many)', 'Those are']] },
        { k: 'match', t: 'Classroom language · أَصِلُ الْأَمْرَ بِمَعْنَاهُ', pairs: [['Put up your hand.', 'ارْفَعْ يَدَكَ.'], ['Tidy up.', 'رَتِّبِ الْمَكَانَ.'], ['Pay attention.', 'انْتَبِهْ.'], ['Go to the board.', 'اذْهَبْ إِلَى السَّبُّورَةِ.'], ['Turn off the AC.', 'أَطْفِئِ الْمُكَيِّفَ.']] }
      ],
      quiz: [
        ['How do you spell “Anna”?', ['A-n-n-a', 'A-n-a', 'E-n-n-a'], 'Anna has two n’s.'],
        ['16 =', ['sixteen', 'sixty', 'six'], 'six + teen = sixteen.'],
        ['____ are pencils. (far away)', ['Those', 'This', 'That'], 'Those = بَعِيدٌ وَجَمْعٌ.'],
        ['____ is a pen. (near me)', ['This', 'These', 'Those'], 'This = قَرِيبٌ وَمُفْرَدٌ.'],
        ['“Put away your pencil.” means:', ['ضَعْ قَلَمَكَ جَانِبًا.', 'أَخْرِجْ قَلَمَكَ.', 'ارْسُمْ بِقَلَمِكَ.'], 'put away = يُعِيدُ الشَّيْءَ إِلَى مَكَانِهِ.'],
        ['How many crayons has Lily got?', ['twenty', 'fourteen', 'eleven'], 'Wow! Twenty crayons!']
      ] },
    { u: 1, t: 'Daily routines: I play. I don’t play.', page: 17, ic: '23f0',
      read: { t: 'Song: It’s a happy day!', p: [
        'It’s a happy, happy day! I go to school today.',
        'I have breakfast. I don’t play. It’s a happy, happy day!',
        'It’s a happy, happy day! We have art lessons today.',
        'We have dinner and we play. It’s a happy, happy day!'] },
      learn: [
        'Daily routines: get up, have breakfast, go to school, have art lessons, have lunch, pray, do homework, play, have dinner, go to bed.',
        'I play. · I don’t play. · We have lunch. · We don’t have lunch. (don’t = do not)',
        'It’s = It is.',
        'أُفَكِّرُ فِي يَوْمِي: هَلْ هُوَ مِثْلُ يَوْمِ صَدِيقِي أَمْ مُخْتَلِفٌ؟'
      ],
      acts: [
        { k: 'match', t: 'Daily routines · أَصِلُ الْعِبَارَةَ بِمَعْنَاهَا', pairs: [['get up', 'أَسْتَيْقِظُ'], ['have breakfast', 'أَتَنَاوَلُ الْفَطُورَ'], ['do homework', 'أُؤَدِّي الْوَاجِبَ'], ['pray', 'أُصَلِّي'], ['go to bed', 'أَذْهَبُ إِلَى النَّوْمِ']] },
        { k: 'match', t: 'Put in order · أُرَتِّبُ يَوْمِي', pairs: [['1st', 'get up'], ['2nd', 'have breakfast'], ['3rd', 'go to school'], ['4th', 'have lunch'], ['5th', 'go to bed']] },
        { k: 'pick', t: 'What do you do every day? · مَاذَا أَفْعَلُ كُلَّ يَوْمٍ؟', items: [['🛏️', 'I get up.'], ['🍳', 'I have breakfast.'], ['🏫', 'I go to school.'], ['🤲', 'I pray.'], ['📚', 'I do homework.'], ['⚽', 'I play.']] }
      ],
      quiz: [
        ['🍳 In the morning I ____ breakfast.', ['have', 'go', 'do'], 'have breakfast.'],
        ['I ____ homework.', ['do', 'have', 'go'], 'do homework.'],
        ['We ____ have lunch at school. (no)', ['don’t', 'not', 'isn’t'], 'don’t = do not.'],
        ['“go to bed” means:', ['أَذْهَبُ إِلَى النَّوْمِ', 'أَذْهَبُ إِلَى الْمَدْرَسَةِ', 'أَسْتَيْقِظُ'], 'bed = سَرِيرٌ.'],
        ['It’s =', ['It is', 'It has', 'Its'], 'It’s a happy day = It is a happy day.'],
        ['Which is a daily routine?', ['get up', 'purple', 'twenty'], 'get up = أَسْتَيْقِظُ.']
      ] },
    { u: 1, t: 'Story: Atomic is colourful! · See beauty in everything', page: 18, ic: '1f3a8',
      read: { t: 'Story: Atomic is colourful!', p: [
        'Hello, Fatma! Look! These are paintbrushes. We have art lessons at school today. — Oh, right. You go to school today.',
        'Where are Sami and Jack? — They play tennis in the park before school. We have tennis lessons in the morning.',
        'We don’t have tennis lessons. We have an art lesson at school now. Let’s hurry! — Hello, Miss Razan. — Hello, everyone! Let’s paint flowers today!',
        'The paints are on the table. Polly is on the table, too! Look out, Atomic! Polly, no! Oh, no! The flowers!',
        'Oh! Atomic’s colourful! Look! Blue and yellow make green! Great picture, Jack! What a mess! Let’s tidy up! Yes, let’s clean the floor. What a cool art lesson!'] },
      learn: [
        'Value: See beauty in everything · أَرَى الْجَمَالَ فِي كُلِّ شَيْءٍ.',
        'CLIL (Art): Blue and yellow make green. · الْأَزْرَقُ وَالْأَصْفَرُ يُكَوِّنَانِ الْأَخْضَرَ.',
        'paints = أَلْوَانُ الرَّسْمِ · paintbrushes = فُرَشُ الرَّسْمِ · What a mess! = يَا لَهَا مِنْ فَوْضَى! · Let’s tidy up! = هَيَّا نُرَتِّبُ!'
      ],
      acts: [
        { k: 'match', t: 'Read and circle · have or don’t have?', fixed: ['have', 'don’t have'], pairs: [['We ____ art lessons at school today.', 'have'], ['We ____ tennis lessons at school today.', 'don’t have'], ['Sami and Jack ____ tennis lessons in the morning.', 'have']] },
        { k: 'match', t: 'Mix the colours · أَمْزُجُ الْأَلْوَانَ', pairs: [['blue + yellow', 'green'], ['red + yellow', 'orange'], ['red + blue', 'purple'], ['red + white', 'pink']] },
        { k: 'draw', t: 'Draw a colourful animal · أَرْسُمُ حَيَوَانًا مُلَوَّنًا' }
      ],
      quiz: [
        ['What lesson do they have at school today?', ['art', 'tennis', 'English'], 'We have art lessons at school today.'],
        ['Where do Sami and Jack play tennis?', ['in the park', 'in the classroom', 'at home'], 'before school.'],
        ['Blue and yellow make ____.', ['green', 'red', 'purple'], 'Look! Blue and yellow make green!'],
        ['Who is colourful at the end?', ['Atomic', 'Polly', 'Miss Razan'], 'Atomic walks in the paints.'],
        ['“Let’s tidy up!” means:', ['هَيَّا نُرَتِّبُ!', 'هَيَّا نَرْسُمُ!', 'هَيَّا نَلْعَبُ!'], 'tidy up = يُرَتِّبُ.'],
        ['The value of the story:', ['See beauty in everything', 'Be fast', 'Don’t share'], 'أَرَى الْجَمَالَ فِي كُلِّ شَيْءٍ.']
      ] },
    { u: 1, t: 'Times of the day: When do you have lunch?', page: 20, ic: '1f305',
      read: { t: 'Song: When do you have breakfast?', p: [
        'When do you have breakfast? We have breakfast in the morning.',
        'When do you have lunch? We have lunch in the afternoon.',
        'When do you have dinner? We have dinner in the evening.',
        'When do you go to bed? We go to bed at night.'] },
      learn: [
        'Times of the day: morning (صَبَاحٌ) · afternoon (بَعْدَ الظُّهْرِ) · evening (مَسَاءٌ) · night (لَيْلٌ).',
        'in the morning · in the afternoon · in the evening — لَكِنْ: at night.',
        'When do you …? = مَتَى …؟ — When do you have lunch? We have lunch in the afternoon.'
      ],
      acts: [
        { k: 'match', t: 'When do you …? · أُجِيبُ', pairs: [['When do you have breakfast?', 'In the morning.'], ['When do you have lunch?', 'In the afternoon.'], ['When do you have dinner?', 'In the evening.'], ['When do you go to bed?', 'At night.']] },
        { k: 'match', t: 'in the … or at …?', fixed: ['in the', 'at'], pairs: [['____ morning', 'in the'], ['____ night', 'at'], ['____ evening', 'in the'], ['____ afternoon', 'in the']] }
      ],
      quiz: [
        ['When do you have breakfast?', ['In the morning.', 'At night.', 'In the evening.'], 'breakfast = الْفَطُورُ.'],
        ['We go to bed ____ night.', ['at', 'in', 'on'], 'at night.'],
        ['“afternoon” means:', ['بَعْدَ الظُّهْرِ', 'الصَّبَاحُ', 'اللَّيْلُ'], 'after + noon.'],
        ['When do you ____ dinner?', ['have', 'has', 'do'], 'have dinner.'],
        ['We have dinner in the ____.', ['evening', 'morning', 'night'], 'dinner = الْعَشَاءُ.'],
        ['“When” means:', ['مَتَى', 'أَيْنَ', 'مَاذَا'], 'When do you …? = مَتَى …؟']
      ] },
    { u: 1, t: 'Culture: Traditional breakfasts · Saying the time', page: 22, ic: '1f373',
      read: { t: 'Traditional breakfasts', p: [
        'Breakfasts are different around the world.',
        'This is Khubz Rahal. It is a popular breakfast dish in Oman. We have it with eggs and beans.',
        'In the UK, some people have toast and tea. Children often have cereal, milk and juice.',
        'Some people in Japan eat a big breakfast. They have fish, pickles and vegetables. They have rice and soup, too.',
        'People have this for breakfast in South Africa. It is corn porridge with sugar and milk.',
        'English in action: What time do we have English? — We have English at quarter past eight. — Oh, no! It’s quarter past eight. It’s time for English! Let’s hurry!'] },
      learn: [
        'Khubz Rahal: فَطُورٌ عُمَانِيٌّ مَشْهُورٌ نَأْكُلُهُ مَعَ الْبَيْضِ وَالْفُولِ.',
        'Saying the time: It’s four o’clock. (٤:٠٠) · It’s quarter past six. (٦:١٥) · It’s half past six. (٦:٣٠) · It’s quarter to seven. (٦:٤٥)',
        'Project: Make a breakfast menu for Oman — This is … We have …'
      ],
      acts: [
        { k: 'match', t: 'Breakfasts around the world · أَصِلُ الْبَلَدَ بِفَطُورِهِ', pairs: [['Oman', 'Khubz Rahal with eggs and beans'], ['the UK', 'toast and tea'], ['Japan', 'fish, rice and soup'], ['South Africa', 'corn porridge']] },
        { k: 'match', t: 'What’s the time? · أَصِلُ الْوَقْتَ', pairs: [['4:00', 'It’s four o’clock.'], ['7:45', 'It’s quarter to eight.'], ['7:30', 'It’s half past seven.'], ['9:15', 'It’s quarter past nine.']] },
        { k: 'pick', t: 'Make a breakfast menu · أَخْتَارُ لِقَائِمَةِ الْفَطُورِ', items: [['🫓', 'khubz'], ['🥚', 'eggs'], ['🫘', 'beans'], ['🍵', 'tea'], ['🥛', 'milk'], ['🧃', 'juice']] }
      ],
      quiz: [
        ['Khubz Rahal is a popular breakfast in:', ['Oman', 'Japan', 'the UK'], 'We have it with eggs and beans.'],
        ['In the UK, some people have ____ and tea.', ['toast', 'fish', 'soup'], 'toast and tea.'],
        ['6:30 =', ['half past six', 'quarter past six', 'six o’clock'], 'half = نِصْفٌ.'],
        ['7:45 =', ['quarter to eight', 'quarter past seven', 'half past seven'], 'quarter to = إِلَّا رُبْعًا.'],
        ['“quarter” means:', ['رُبْعٌ', 'نِصْفٌ', 'سَاعَةٌ'], 'quarter = رُبْعُ سَاعَةٍ.'],
        ['In South Africa people have corn ____.', ['porridge', 'pizza', 'rice'], 'corn porridge with sugar and milk.']
      ] },
    { u: 1, t: 'Phonics: wh, ph · Readers: Robot School · Elephant’s Day', page: 24, ic: '1f40b',
      read: { t: 'Graded readers: Robot School · Elephant’s Day', p: [
        'Tongue twister: The whale has got a wheel and the dolphin has got a phone.',
        'Robot School: We go to school at eight o’clock. It’s half past eight. We have English lessons in the morning. It’s half past twelve. It’s time for lunch: fish, rice and vegetables.',
        'It’s half past one. We have art lessons in the afternoon. It’s quarter to three. Now we go home. I do my homework in the evening. But I don’t go to bed. Robots don’t sleep!',
        'Elephant’s Day: I get up in the morning and I stretch my body. Then I have a big breakfast. I don’t go to school. I play! I play in the afternoon.',
        'I have dinner in the evening. I sing in the evening, too. It’s ten o’clock. I don’t play at night and I don’t sing at night. I go to bed. What a happy day!'] },
      learn: [
        'wh يُنْطَقُ /w/: whale, wheel, white, what, when.',
        'ph يُنْطَقُ /f/: phone, dolphin, elephant, alphabet.',
        'Tricky word: go.'
      ],
      acts: [
        { k: 'match', t: 'wh or ph?', fixed: ['wh', 'ph'], pairs: [['__ale', 'wh'], ['__one', 'ph'], ['dol__in', 'ph'], ['__eel', 'wh'], ['ele__ant', 'ph'], ['__ite', 'wh']] },
        { k: 'match', t: 'Elephant’s Day · مَتَى؟', pairs: [['get up', 'in the morning'], ['play', 'in the afternoon'], ['have dinner and sing', 'in the evening'], ['go to bed', 'at ten o’clock']] }
      ],
      quiz: [
        ['Which word has “ph”?', ['phone', 'whale', 'wheel'], 'ph = /f/.'],
        ['“wh” in “whale” sounds like:', ['/w/', '/f/', '/h/'], 'whale = حُوتٌ.'],
        ['Robots don’t ____.', ['sleep', 'eat', 'go to school'], 'But I don’t go to bed. Robots don’t sleep!'],
        ['When do the robots have art lessons?', ['in the afternoon', 'in the morning', 'at night'], 'It’s half past one.'],
        ['Elephant doesn’t go to ____.', ['school', 'bed', 'dinner'], 'I don’t go to school. I play!'],
        ['dol__in', ['ph', 'wh', 'f'], 'dolphin = دُلْفِينٌ.']
      ] },
    { u: 2, t: 'Clothes: We’re wearing jeans.', page: 37, ic: '1f455',
      read: { t: 'Chant: We look cool', p: [
        'We’re wearing jeans, shirts and coats. We’re ready to play. We look cool.',
        'You’re wearing a tracksuit, trainers and a baseball cap. You’re ready to do sport. You look cool.',
        'They’re wearing pyjamas, socks and slippers. They’re ready for bed. They look cool.'] },
      learn: [
        'Clothes: shirt, jumper, coat, baseball cap, hijab, jeans, tracksuit, pyjamas, slippers, trainers.',
        'We’re = We are · You’re = You are · They’re = They are.',
        'We’re wearing jeans. · You’re wearing a tracksuit. · They’re wearing pyjamas. (wearing = يَلْبَسُ الْآنَ)'
      ],
      acts: [
        { k: 'match', t: 'Clothes · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['jumper', 'كَنْزَةٌ صُوفِيَّةٌ'], ['coat', 'مِعْطَفٌ'], ['trainers', 'حِذَاءٌ رِيَاضِيٌّ'], ['slippers', 'خُفٌّ مَنْزِلِيٌّ'], ['pyjamas', 'مَلَابِسُ النَّوْمِ']] },
        { k: 'match', t: 'Ready for … · مُسْتَعِدٌّ لِـ', pairs: [['tracksuit and trainers', 'ready to do sport'], ['pyjamas and slippers', 'ready for bed'], ['jeans, shirts and coats', 'ready to play']] },
        { k: 'pick', t: 'What are you wearing today? · مَاذَا أَلْبَسُ الْيَوْمَ؟', items: [['👕', 'shirt'], ['👖', 'jeans'], ['🧥', 'coat'], ['🧢', 'baseball cap'], ['👟', 'trainers'], ['🧕', 'hijab']] }
      ],
      quiz: [
        ['They’re = ', ['They are', 'They have', 'Their'], 'They’re wearing pyjamas.'],
        ['We wear ____ for bed.', ['pyjamas', 'trainers', 'a coat'], 'They’re ready for bed.'],
        ['You’re wearing a tracksuit. You’re ready to do ____.', ['sport', 'bed', 'homework'], 'tracksuit = بَدْلَةٌ رِيَاضِيَّةٌ.'],
        ['🧢 This is a ____.', ['baseball cap', 'hijab', 'jumper'], 'baseball cap = قُبَّعَةٌ.'],
        ['We’re ____ jeans.', ['wearing', 'wear', 'wears'], 'We’re wearing …'],
        ['“trainers” are:', ['shoes', 'shirts', 'hats'], 'trainers = حِذَاءٌ رِيَاضِيٌّ.']
      ] },
    { u: 2, t: 'Story: The school show · Don’t be wasteful', page: 38, ic: '1f457',
      read: { t: 'Story: The school show', p: [
        'Hello, everyone! Are you ready for the school show? — Yes, Miss Razan! Look! We’ve got our clothes.',
        'Oh, no! Those jeans are too small! And these shirts! What can we do? — I’ve got an idea!',
        'Hurry, Lily and Fatma. You’re first. They’re wearing hats and dresses. They’re wearing trainers, too. Their trainers are red, too.',
        'Here are Jack and Sami. They’re wearing … Oh! You’re wearing pyjamas, baseball caps and slippers! You look amazing! Atomic and Polly are wearing coats and jumpers!',
        'Wow! Look at all these clothes! Let’s recycle those trainers, Fatma. Can we recycle these pyjamas, too? Well done, everyone! What a cool school show!'] },
      learn: [
        'Value: Don’t be wasteful · لَا أُسْرِفُ؛ أُعِيدُ اسْتِخْدَامَ الْمَلَابِسِ وَأُعِيدُ تَدْوِيرَهَا.',
        'recycle = يُعِيدُ التَّدْوِيرَ · too small = صَغِيرٌ جِدًّا · I’ve got an idea! = لَدَيَّ فِكْرَةٌ!',
        'CLIL: نُعِيدُ تَدْوِيرَ الْمَلَابِسِ الْقَدِيمَةِ بَدَلًا مِنْ رَمْيِهَا.'
      ],
      acts: [
        { k: 'match', t: 'Who is wearing …? · مَنْ يَلْبَسُ؟', pairs: [['Lily and Fatma', 'hats, dresses and red trainers'], ['Jack and Sami', 'pyjamas, baseball caps and slippers'], ['Atomic and Polly', 'coats and jumpers']] },
        { k: 'pick', t: 'Don’t be wasteful · كَيْفَ لَا أُسْرِفُ فِي الْمَلَابِسِ؟', items: [['♻️', 'I recycle old clothes.'], ['🎁', 'I give small clothes to others.'], ['🧵', 'I fix my clothes.'], ['👕', 'I take care of my clothes.']] },
        { k: 'draw', t: 'Design clothes for your school show · أُصَمِّمُ مَلَابِسَ لِعَرْضِ الْمَدْرَسَةِ' }
      ],
      quiz: [
        ['What’s the problem with the jeans?', ['They’re too small.', 'They’re red.', 'They’re new.'], 'Those jeans are too small!'],
        ['Jack and Sami are wearing ____.', ['pyjamas', 'dresses', 'coats'], 'pyjamas, baseball caps and slippers.'],
        ['Atomic and Polly are wearing ____.', ['coats and jumpers', 'trainers', 'hijabs'], 'Atomic and Polly are wearing coats and jumpers!'],
        ['“recycle” means:', ['يُعِيدُ التَّدْوِيرَ', 'يَرْمِي', 'يَشْتَرِي'], 'Let’s recycle those trainers.'],
        ['The teacher is:', ['Miss Razan', 'Lily', 'Fatma'], 'Hello, everyone! Are you ready for the school show?'],
        ['The value of the story:', ['Don’t be wasteful', 'Be fast', 'Help animals'], 'لَا أُسْرِفُ.']
      ] },
    { u: 2, t: 'Personal possessions: Our glasses are blue.', page: 40, ic: '1f45c',
      read: { t: 'Song: What colour are their glasses?', p: [
        'What colour are their glasses? Their glasses are blue. And their handbags are, too.',
        'What colour are our keys? Our keys are grey. And our computer is, too.',
        'What colour are your backpacks? Your backpacks are green. And your phones are, too.'] },
      learn: [
        'Personal possessions: backpack, computer, glasses, handbag, keys, phone.',
        'our = لَنَا (we) · your = لَكَ / لَكُمْ (you) · their = لَهُمْ (they).',
        'Our glasses are blue. · Your keys are grey. · Their phones are green.'
      ],
      acts: [
        { k: 'match', t: 'Possessions · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['keys', 'مَفَاتِيحُ'], ['glasses', 'نَظَّارَةٌ'], ['handbag', 'حَقِيبَةُ يَدٍ'], ['backpack', 'حَقِيبَةُ ظَهْرٍ'], ['phone', 'هَاتِفٌ']] },
        { k: 'match', t: 'our / your / their', pairs: [['We have got pens.', 'Our pens are red.'], ['You have got keys.', 'Your keys are grey.'], ['They have got phones.', 'Their phones are green.']] }
      ],
      quiz: [
        ['They’ve got glasses. ____ glasses are blue.', ['Their', 'Our', 'Your'], 'they → their.'],
        ['We’ve got keys. ____ keys are grey.', ['Our', 'Their', 'Your'], 'we → our.'],
        ['You’ve got backpacks. ____ backpacks are green.', ['Your', 'Our', 'Their'], 'you → your.'],
        ['🔑 These are ____.', ['keys', 'glasses', 'phones'], 'keys = مَفَاتِيحُ.'],
        ['“backpack” means:', ['حَقِيبَةُ ظَهْرٍ', 'حَقِيبَةُ يَدٍ', 'حَاسُوبٌ'], 'back = ظَهْرٌ.'],
        ['What colour are their phones?', ['green', 'red', 'grey'], 'Their phones are green.']
      ] },
    { u: 2, t: 'Culture: Special days in Oman · Asking the price', page: 42, ic: '1f319',
      read: { t: 'Special days in Oman: Eid Al-Fitr', p: [
        'There are many special days in Oman. Let’s look at Eid Al-Fitr.',
        'This is the festival for Eid Al-Fitr. It’s after Ramadan. Eid Al-Fitr is very special in Oman. People celebrate for the first three days of Shawwal.',
        'Look at this girl. She is wearing traditional clothes to celebrate Eid Al-Fitr.',
        'Families eat special food and give presents, sweets and Eidiya to their children. What presents do you get? Do you like Eid Al-Fitr?',
        'English in action: Excuse me. — Yes, can I help you? — How much is this baseball cap? — It’s 5 rials. — Here you are. — Thank you.'] },
      learn: [
        'Eid Al-Fitr: بَعْدَ رَمَضَانَ، وَيَحْتَفِلُ النَّاسُ فِي الْأَيَّامِ الثَّلَاثَةِ الْأُولَى مِنْ شَوَّالٍ.',
        'Eidiya = الْعِيدِيَّةُ · presents = هَدَايَا · sweets = حَلْوَى · traditional clothes = مَلَابِسُ تَقْلِيدِيَّةٌ.',
        'Asking the price: How much is this …? — It’s … rials. (OMR = Omani rials)'
      ],
      acts: [
        { k: 'match', t: 'Eid words · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['Eidiya', 'الْعِيدِيَّةُ'], ['presents', 'هَدَايَا'], ['sweets', 'حَلْوَى'], ['traditional clothes', 'مَلَابِسُ تَقْلِيدِيَّةٌ']] },
        { k: 'match', t: 'At the shop · أُرَتِّبُ الْحِوَارَ', pairs: [['1', 'Excuse me.'], ['2', 'Yes, can I help you?'], ['3', 'How much is this baseball cap?'], ['4', 'It’s 5 rials.'], ['5', 'Here you are. Thank you.']] },
        { k: 'draw', t: 'Design some clothes for a special day · أُصَمِّمُ مَلَابِسَ لِيَوْمٍ مُمَيَّزٍ' }
      ],
      quiz: [
        ['Eid Al-Fitr is after ____.', ['Ramadan', 'Shawwal', 'summer'], 'It’s after Ramadan.'],
        ['People celebrate for the first ____ days of Shawwal.', ['three', 'two', 'ten'], 'the first three days.'],
        ['Families give ____ to their children.', ['Eidiya', 'homework', 'keys'], 'presents, sweets and Eidiya.'],
        ['How do you ask the price?', ['How much is this?', 'How old is this?', 'What colour is this?'], 'How much = بِكَمْ.'],
        ['OMR means:', ['Omani rials', 'Oman road', 'one more'], 'الرِّيَالُ الْعُمَانِيُّ.'],
        ['“Here you are.” means:', ['تَفَضَّلْ.', 'أَيْنَ أَنْتَ؟', 'شُكْرًا.'], 'نَقُولُهَا عِنْدَ تَسْلِيمِ شَيْءٍ.']
      ] },
    { u: 2, t: 'Phonics: ear, ure · Readers: The Clothes Game · Dad’s Tracksuit', page: 44, ic: '1f45f',
      read: { t: 'Graded readers: The Clothes Game · Dad’s Tracksuit', p: [
        'Tongue twister: I can hear a vulture and I can see a picture of a man with a beard.',
        'The Clothes Game: The girls are in their bedroom. They have got lots of fun clothes in a dressing-up box. Don’t look. Close your eyes and count to ten. Open your eyes! Look at our clothes. Now you’re wearing coats. You’re wearing slippers, and you’ve got handbags, too.',
        'I’ve got keys and glasses. Oh! Where are my glasses? — They’re on your head. Near your ears! This game is fun. Let’s play again!',
        'Dad’s Tracksuit: Today, I am at home with Dad. He has got a special book with lots of pictures in it. Dad is sixteen in the picture. He hasn’t got a beard or glasses. This is my football team. And this is me!',
        'They’re wearing tracksuits and trainers. Their tracksuits are red. Dad gives me some red clothes. Now you’re wearing my tracksuit and trainers! I’m in the football team, too. Let’s play!'] },
      learn: [
        'ear: beard, hear, ear, year.',
        'ure: vulture, picture, mixture, sure.',
        'Tricky words: our, your, their.'
      ],
      acts: [
        { k: 'match', t: 'ear or ure?', fixed: ['ear', 'ure'], pairs: [['b__d', 'ear'], ['pict__', 'ure'], ['h__', 'ear'], ['vult__', 'ure'], ['mixt__', 'ure'], ['y__', 'ear']] },
        { k: 'match', t: 'Dad’s Tracksuit · أُكْمِلُ', pairs: [['In the picture Dad is', 'sixteen'], ['Dad’s football team is wearing', 'red tracksuits'], ['Dad gives the boy', 'some red clothes']] }
      ],
      quiz: [
        ['Which word has “ure”?', ['picture', 'beard', 'hear'], 'pict-ure.'],
        ['Which word has “ear”?', ['beard', 'vulture', 'mixture'], 'b-ear-d.'],
        ['Where are the glasses?', ['on her head', 'in the box', 'under the bed'], 'They’re on your head. Near your ears!'],
        ['In the picture, Dad hasn’t got a ____.', ['beard', 'tracksuit', 'ball'], 'He hasn’t got a beard or glasses.'],
        ['What colour is Dad’s old tracksuit?', ['red', 'blue', 'green'], 'Their tracksuits are red.'],
        ['“hear” means:', ['يَسْمَعُ', 'يَرَى', 'يَلْبَسُ'], 'I can hear a vulture.']
      ] },
    { u: 2, t: 'Atomic’s Learning Club 1: Numbers 21–100 · Maths: How do we measure things?', page: 56, ic: '1f4cf',
      read: { t: 'Chant: Let’s count · Maths: How do we measure things?', p: [
        'Let’s count from twenty to thirty! Twenty-one, twenty-two, twenty-three, twenty-four, twenty-five, twenty-six, twenty-seven, twenty-eight, twenty-nine, thirty!',
        'Let’s count in tens! Ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred!',
        'We can measure things using a ruler. We usually measure using millimetres (mm), centimetres (cm) or metres (m).',
        'There are ten millimetres in one centimetre. There are a hundred centimetres in one metre.',
        'We can now use a ruler to find out how wide and long something is. How long is it? It’s 40 centimetres. — The book is 20 centimetres wide.'] },
      learn: [
        'Numbers in tens: 10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 one hundred.',
        '21–29: twenty-one, twenty-two … twenty-nine (نَضَعُ شَرْطَةً بَيْنَ الْكَلِمَتَيْنِ).',
        '10 mm = 1 cm · 100 cm = 1 m.',
        'How long is it? (كَمْ طُولُهُ؟) · How wide is it? (كَمْ عَرْضُهُ؟) — It’s 40 centimetres.'
      ],
      acts: [
        { k: 'match', t: 'Numbers · أَصِلُ الرَّقْمَ بِالْكَلِمَةِ', pairs: [['24', 'twenty-four'], ['27', 'twenty-seven'], ['40', 'forty'], ['70', 'seventy'], ['100', 'one hundred']] },
        { k: 'match', t: 'Measure · أُكْمِلُ', pairs: [['10 millimetres =', '1 centimetre'], ['100 centimetres =', '1 metre'], ['We measure with a', 'ruler']] },
        { k: 'match', t: 'How long or wide is it?', pairs: [['a spoon', 'It is 19 centimetres long.'], ['a door', 'It is 1 metre wide.'], ['an ant', 'It is 1 millimetre long!'], ['a car', 'It is 3 metres wide.']] }
      ],
      quiz: [
        ['50 =', ['fifty', 'fifteen', 'five'], 'fifty.'],
        ['twenty-nine =', ['29', '92', '20'], '20 + 9.'],
        ['There are ____ centimetres in one metre.', ['a hundred', 'ten', 'a thousand'], '100 cm = 1 m.'],
        ['There are ____ millimetres in one centimetre.', ['ten', 'a hundred', 'two'], '10 mm = 1 cm.'],
        ['We measure things using a ____.', ['ruler', 'phone', 'key'], 'ruler = مِسْطَرَةٌ.'],
        ['10, 20, 30, ____', ['40', '31', '50'], 'counting in tens.']
      ] },
    { u: 3, t: 'Activities: He plays video games. He doesn’t watch TV.', page: 61, ic: '1f6b2',
      read: { t: 'Chant: It’s time for fun today', p: [
        'It’s time for fun today. Let’s play, hip hip hooray!',
        'Noora plays video games. She roller-skates, too. She doesn’t ride a bike. How about you?',
        'Rashid listens to music. He plays tennis, too. He doesn’t watch TV. How about you?'] },
      learn: [
        'Activities: do karate, listen to music, play basketball, play tennis, play video games, read books, ride a bike, roller-skate, skateboard, watch TV.',
        'مَعَ he / she نُضِيفُ s إِلَى الْفِعْلِ: He plays. She reads. He watches TV. (watch → watches)',
        'النَّفْيُ: He doesn’t watch TV. She doesn’t ride a bike. (doesn’t = does not، وَالْفِعْلُ بِلَا s)'
      ],
      acts: [
        { k: 'match', t: 'Activities · أَصِلُ النَّشَاطَ بِمَعْنَاهُ', pairs: [['ride a bike', 'يَرْكَبُ دَرَّاجَةً'], ['read books', 'يَقْرَأُ كُتُبًا'], ['listen to music', 'يَسْتَمِعُ إِلَى الْمُوسِيقَى'], ['do karate', 'يُمَارِسُ الْكَارَاتِيهْ'], ['roller-skate', 'يَتَزَلَّجُ بِالْعَجَلَاتِ']] },
        { k: 'match', t: 'Noora or Rashid?', fixed: ['Noora', 'Rashid'], pairs: [['plays video games', 'Noora'], ['listens to music', 'Rashid'], ['roller-skates', 'Noora'], ['plays tennis', 'Rashid'], ['doesn’t ride a bike', 'Noora'], ['doesn’t watch TV', 'Rashid']] },
        { k: 'pick', t: 'My hobbies · هِوَايَاتِي', items: [['🚲', 'ride a bike'], ['📚', 'read books'], ['🎾', 'play tennis'], ['🏀', 'play basketball'], ['🥋', 'do karate'], ['🛹', 'skateboard']] }
      ],
      quiz: [
        ['She ____ video games.', ['plays', 'play', 'playing'], 'she → plays.'],
        ['He ____ TV.', ['watches', 'watch', 'watchs'], 'watch → watches.'],
        ['He ____ listen to music. (no)', ['doesn’t', 'don’t', 'isn’t'], 'he → doesn’t.'],
        ['Rashid ____ tennis.', ['plays', 'play', 'reads'], 'Rashid listens to music. He plays tennis, too.'],
        ['Noora doesn’t ____ a bike.', ['ride', 'rides', 'riding'], 'بَعْدَ doesn’t يَأْتِي الْفِعْلُ بِلَا s.'],
        ['🛹 =', ['skateboard', 'roller-skate', 'ride a bike'], 'skateboard = لَوْحُ التَّزَلُّجِ.']
      ] },
    { u: 3, t: 'Story: Where’s Fatma? · Have fun', page: 62, ic: '1f34e',
      read: { t: 'Story: Where’s Fatma?', p: [
        'I have tennis lessons at 9 o’clock. Bye! — Bye, Fatma! It’s 9 o’clock. Go and get your books. Where’s Fatma? — She plays tennis at 9 o’clock.',
        'Fatma isn’t here. Does she play tennis at 10 o’clock? — No, she doesn’t. She skateboards at 10 o’clock.',
        'Fatma still isn’t here. Where is she? She doesn’t watch TV at 11 o’clock. She roller-skates! Hey, Atomic! That isn’t a ball! It’s my apple!',
        'Yes, she plays tennis, she skateboards, and … I think she’s tired. We can help. Good idea! Let’s have lunch under the tree.',
        'Look! Fatma’s under the tree! It’s a picnic. Thank you, everyone. Picnics are fun.'] },
      learn: [
        'Value: Have fun · أَسْتَمْتِعُ بِوَقْتِي وَأُشَارِكُ أَصْدِقَائِي، وَأَرْتَاحُ إِذَا تَعِبْتُ.',
        'Fatma: tennis at 9 o’clock → skateboard at 10 o’clock → roller-skate at 11 o’clock → picnic under the tree.',
        'tired = مُتْعَبٌ · picnic = نُزْهَةٌ · under the tree = تَحْتَ الشَّجَرَةِ.'
      ],
      acts: [
        { k: 'match', t: 'True or False?', fixed: ['True', 'False'], pairs: [['Fatma plays tennis at 10 o’clock.', 'False'], ['She doesn’t read books at 9 o’clock.', 'True'], ['She skateboards at 10 o’clock.', 'True'], ['She doesn’t roller-skate at 11 o’clock.', 'False']] },
        { k: 'match', t: 'Fatma’s day · مَتَى؟', pairs: [['9 o’clock', 'plays tennis'], ['10 o’clock', 'skateboards'], ['11 o’clock', 'roller-skates'], ['lunch', 'picnic under the tree']] },
        { k: 'draw', t: 'Draw your favourite activity · أَرْسُمُ نَشَاطِي الْمُفَضَّلَ' }
      ],
      quiz: [
        ['What does Fatma do at 9 o’clock?', ['She plays tennis.', 'She watches TV.', 'She reads books.'], 'I have tennis lessons at 9 o’clock.'],
        ['Does she play tennis at 10 o’clock?', ['No, she doesn’t.', 'Yes, she does.', 'Yes, she is.'], 'She skateboards at 10 o’clock.'],
        ['What does Atomic think is a ball?', ['an apple', 'a book', 'a fish'], 'That isn’t a ball! It’s my apple!'],
        ['Where is Fatma at the end?', ['under the tree', 'at home', 'in the classroom'], 'Fatma’s under the tree!'],
        ['“tired” means:', ['مُتْعَبٌ', 'سَعِيدٌ', 'جَائِعٌ'], 'I think she’s tired.'],
        ['The value of the story:', ['Have fun', 'Don’t be wasteful', 'Follow your dreams'], 'Picnics are fun.']
      ] },
    { u: 3, t: 'Days of the week: Does he watch TV on Saturdays?', page: 64, ic: '1f4c5',
      read: { t: 'Song: Does he go to school on Sundays?', p: [
        'Does he go to school on Sundays? On Mondays? On Tuesdays? On Wednesdays? Yes! Yes, he does. He goes to school on Thursdays, too.',
        'Does she roller-skate on Sundays? On Mondays? On Tuesdays? On Wednesdays? No! No, she doesn’t. She roller-skates at the weekend.',
        'Do you read books at the weekend? Yes, I do. — Does he read books at the weekend? Yes, he does.'] },
      learn: [
        'Days of the week: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday. the weekend = Friday and Saturday.',
        'on + day + s: on Sundays (كُلَّ أَحَدٍ) · at the weekend.',
        'Does he watch TV on Saturdays? — Yes, he does. / No, he doesn’t.'
      ],
      acts: [
        { k: 'match', t: 'Days of the week · أَصِلُ الْيَوْمَ بِاسْمِهِ', pairs: [['Sunday', 'الْأَحَدُ'], ['Monday', 'الِاثْنَيْنِ'], ['Tuesday', 'الثُّلَاثَاءُ'], ['Wednesday', 'الْأَرْبِعَاءُ'], ['Thursday', 'الْخَمِيسُ'], ['Friday', 'الْجُمُعَةُ'], ['Saturday', 'السَّبْتُ']] },
        { k: 'match', t: 'Short answers', fixed: ['Yes, he does.', 'No, he doesn’t.'], pairs: [['Does he go to school on Sundays? ✔', 'Yes, he does.'], ['Does he go to school on Fridays? ✘', 'No, he doesn’t.'], ['Does he read books at the weekend? ✔', 'Yes, he does.'], ['Does he skateboard on Mondays? ✘', 'No, he doesn’t.']] }
      ],
      quiz: [
        ['The day after Monday is:', ['Tuesday', 'Sunday', 'Thursday'], 'Monday → Tuesday.'],
        ['The weekend in Oman is:', ['Friday and Saturday', 'Sunday and Monday', 'Wednesday'], 'the weekend.'],
        ['____ he watch TV on Saturdays?', ['Does', 'Do', 'Is'], 'he → Does.'],
        ['Does she roller-skate on Sundays? — No, she ____.', ['doesn’t', 'don’t', 'isn’t'], 'No, she doesn’t.'],
        ['He goes to school ____ Thursdays.', ['on', 'in', 'at'], 'on + days.'],
        ['“Wednesday” means:', ['الْأَرْبِعَاءُ', 'الْخَمِيسُ', 'الثُّلَاثَاءُ'], 'Wednesday.']
      ] },
    { u: 3, t: 'Culture: Traditional sports in Oman · Saying how often', page: 66, ic: '1f42a',
      read: { t: 'Traditional sports in Oman', p: [
        'Camel racing is an exciting traditional sport in Oman. Do you like watching them? The camels can run at about 64 kilometres an hour!',
        'What are the people in the photograph doing? They are not only riding camels. They are racing them! The man on the left is fast!',
        'Dhow racing is another popular traditional sport. In dhow racing, people race on traditional sailing boats called dhows.',
        'Today, many people come to race these beautiful boats. It is very exciting to watch them. Do you like these sports?',
        'English in action: What do you do on Saturdays? — I always play tennis on Saturdays. I often watch TV. I never play basketball on Saturdays. What about you? — I always ride a bike. I often read a book. I never play video games.'] },
      learn: [
        'camel racing = سِبَاقُ الْهُجُنِ · dhow racing = سِبَاقُ الْقَوَارِبِ الشِّرَاعِيَّةِ (الدَّاو).',
        'تَجْرِي الْإِبِلُ بِسُرْعَةٍ تَصِلُ إِلَى نَحْوِ 64 كِيلُومِتْرًا فِي السَّاعَةِ.',
        'How often: always (دَائِمًا ✔✔✔) · often (غَالِبًا ✔✔) · never (أَبَدًا ✘) — I always play tennis. I never play video games.'
      ],
      acts: [
        { k: 'match', t: 'Traditional sports · أُكْمِلُ', pairs: [['Camels can run at about', '64 kilometres an hour'], ['In dhow racing, people race on', 'traditional sailing boats'], ['dhows are', 'boats']] },
        { k: 'match', t: 'always / often / never', fixed: ['always', 'often', 'never'], pairs: [['✔✔✔✔✔✔✔ (every day)', 'always'], ['✔✔✔✔✔ (many days)', 'often'], ['✘✘✘✘✘✘✘ (no days)', 'never']] },
        { k: 'pick', t: 'Make a book about your favourite sports', items: [['🐪', 'camel racing'], ['⛵', 'dhow racing'], ['🎾', 'tennis'], ['⚽', 'football'], ['🏀', 'basketball']] }
      ],
      quiz: [
        ['Camel racing is a ____ sport in Oman.', ['traditional', 'new', 'winter'], 'an exciting traditional sport.'],
        ['A dhow is a:', ['boat', 'camel', 'bike'], 'traditional sailing boats called dhows.'],
        ['Camels can run at about ____ kilometres an hour.', ['64', '16', '100'], 'about 64 kilometres an hour.'],
        ['“never” means:', ['أَبَدًا', 'دَائِمًا', 'غَالِبًا'], 'I never play video games.'],
        ['I ____ play tennis on Saturdays. (every Saturday)', ['always', 'never', 'don’t'], 'always = دَائِمًا.'],
        ['“often” means:', ['غَالِبًا', 'أَبَدًا', 'الْيَوْمَ'], 'I often watch TV.']
      ] },
    { u: 3, t: 'Phonics: a-e, i-e, o-e, u-e · Readers: Fun at the Park · The Camel Race', page: 68, ic: '1f3c6',
      read: { t: 'Graded readers: Fun at the Park · The Camel Race', p: [
        'Tongue twister: The boy has got a cube, a bike, a cake and a stone.',
        'Fun at the Park: Maryam and Badriya are good friends. Today is Friday and the girls are at the park. Maryam plays basketball and Badriya plays tennis. Maryam’s basketball goes up and up … and then it goes in a big tree!',
        'I’ve got an idea! Badriya uses her tennis racket and she gets Maryam’s basketball out of the tree. Thank you, Badriya! Look, Maryam. The cute bird likes your basketball!',
        'The Camel Race: It’s Saturday and it’s camel racing day! I often watch camel racing with Dad. I see a cute camel with long legs and big eyes. Her name is Farha. The camels run fast, but then Farha stops. Come on, Farha!',
        'I have an idea. I take a peach from Dad and I ride my bike to Farha. She sees the peach and she runs again. She runs very fast and she wins the race! Well done, Farha!'] },
      learn: [
        'الْحَرْفُ e فِي آخِرِ الْكَلِمَةِ صَامِتٌ، لَكِنَّهُ يُطِيلُ صَوْتَ الْحَرْفِ الْمُتَحَرِّكِ قَبْلَهُ:',
        'a-e: cake, gate, tape · i-e: bike, kite, nine · o-e: stone, phone, bone · u-e: cube, tube, flute.',
        'Tricky words: do, does, don’t, doesn’t.'
      ],
      acts: [
        { k: 'match', t: 'Which sound? · أَيُّ صَوْتٍ؟', fixed: ['a-e', 'i-e', 'o-e', 'u-e'], pairs: [['cake', 'a-e'], ['bike', 'i-e'], ['stone', 'o-e'], ['cube', 'u-e'], ['kite', 'i-e'], ['tube', 'u-e']] },
        { k: 'match', t: 'The Camel Race · أُرَتِّبُ الْأَحْدَاثَ', pairs: [['1', 'The camels run fast.'], ['2', 'Farha stops.'], ['3', 'The boy takes a peach to Farha.'], ['4', 'Farha runs after the peach.'], ['5', 'Farha wins the race!']] }
      ],
      quiz: [
        ['Which word has the a-e sound?', ['cake', 'bike', 'cube'], 'c-a-k-e.'],
        ['Which word has the o-e sound?', ['stone', 'kite', 'tube'], 'st-o-n-e.'],
        ['Where is Maryam’s basketball?', ['in a big tree', 'in the house', 'in the sea'], 'it goes in a big tree.'],
        ['How does Badriya help?', ['with her tennis racket', 'with a ladder', 'with a ball'], 'Badriya uses her tennis racket.'],
        ['What is the camel’s name?', ['Farha', 'Maryam', 'Noora'], 'Her name is Farha.'],
        ['Why does Farha run again?', ['She sees a peach.', 'She is cold.', 'Dad shouts.'], 'She sees the peach and she runs again.']
      ] },
    { u: 4, t: 'Jobs: I want to be a pilot.', page: 81, ic: '1f9d1-200d-2708-fe0f',
      read: { t: 'Chant: What about you?', p: [
        'I want to be an astronaut. What about you? I want to be a police officer.',
        'I want to be a pilot, a doctor and a builder. I want to be a chef and a nurse, too. Tell me, please. What about you?',
        'I want to be an artist, a firefighter and a teacher. I want to be a police officer and an astronaut, too. Tell me, please. What about you?'] },
      learn: [
        'Jobs: artist, astronaut, builder, chef, doctor, firefighter, nurse, pilot, police officer, teacher.',
        'I want to be a pilot. = أُرِيدُ أَنْ أَكُونَ طَيَّارًا.',
        'a / an: a doctor, a pilot · an artist, an astronaut (an قَبْلَ الصَّوْتِ الْمُتَحَرِّكِ).'
      ],
      acts: [
        { k: 'match', t: 'Jobs · أَصِلُ الْمِهْنَةَ بِمَعْنَاهَا', pairs: [['chef', 'طَبَّاخٌ'], ['builder', 'بَنَّاءٌ'], ['firefighter', 'رَجُلُ إِطْفَاءٍ'], ['astronaut', 'رَائِدُ فَضَاءٍ'], ['nurse', 'مُمَرِّضٌ']] },
        { k: 'match', t: 'a or an?', fixed: ['a', 'an'], pairs: [['____ doctor', 'a'], ['____ artist', 'an'], ['____ pilot', 'a'], ['____ astronaut', 'an'], ['____ teacher', 'a']] },
        { k: 'pick', t: 'What do you want to be? · مَاذَا أُرِيدُ أَنْ أَكُونَ؟', items: [['👩‍⚕️', 'a doctor'], ['🧑‍✈️', 'a pilot'], ['🧑‍🚀', 'an astronaut'], ['🧑‍🏫', 'a teacher'], ['🧑‍🍳', 'a chef'], ['🧑‍🚒', 'a firefighter']] }
      ],
      quiz: [
        ['I want to be ____ artist.', ['an', 'a', 'the'], 'artist تَبْدَأُ بِصَوْتٍ مُتَحَرِّكٍ.'],
        ['A ____ flies a plane.', ['pilot', 'chef', 'nurse'], 'pilot = طَيَّارٌ.'],
        ['A ____ cooks food.', ['chef', 'builder', 'doctor'], 'chef = طَبَّاخٌ.'],
        ['An astronaut goes to ____.', ['space', 'school', 'the sea'], 'astronaut = رَائِدُ فَضَاءٍ.'],
        ['“I want to be a doctor.” means:', ['أُرِيدُ أَنْ أَكُونَ طَبِيبًا.', 'أَنَا طَبِيبٌ.', 'أَذْهَبُ إِلَى الطَّبِيبِ.'], 'want to be = يُرِيدُ أَنْ يَكُونَ.'],
        ['A ____ builds houses.', ['builder', 'teacher', 'pilot'], 'build = يَبْنِي.']
      ] },
    { u: 4, t: 'Story: The job fair · Follow your dreams', page: 82, ic: '1f31f',
      read: { t: 'Story: The job fair', p: [
        'Aunt Aseel, these are my friends. Here’s my sister Lisa. Hello, everyone. This looks fantastic.',
        'This is Mr Ibrahim. He’s a chef. Yum! This is delicious. I want to be a chef!',
        'This is Mr Ahmed. He’s a pilot. I want to be a pilot. I want to fly a plane! Flying a plane is fun! You’re a good teacher, Mr Ahmed. — I can teach you. — I want to be a teacher!',
        'I don’t feel well. — Don’t worry, Lisa. This is Mrs Shahad. She’s a doctor. Hello, Lisa. Here’s some medicine. — I feel better now. Mrs Shahad is a good doctor. I want to be a doctor!',
        'Wow! Aunt Aseel goes home by plane! Yes, she’s a famous artist. Look, Polly and Atomic want to be artists, too!'] },
      learn: [
        'Value: Follow your dreams · أَسْعَى إِلَى تَحْقِيقِ أَحْلَامِي.',
        'Mr Ibrahim → chef · Mr Ahmed → pilot · Mrs Shahad → doctor · Aunt Aseel → famous artist.',
        'I don’t feel well. = لَا أَشْعُرُ أَنَّنِي بِخَيْرٍ · I feel better now. = أَشْعُرُ بِتَحَسُّنٍ الْآنَ · medicine = دَوَاءٌ.'
      ],
      acts: [
        { k: 'match', t: 'Who is it? · أَصِلُ الشَّخْصَ بِمِهْنَتِهِ', pairs: [['Mr Ibrahim', 'chef'], ['Mr Ahmed', 'pilot'], ['Mrs Shahad', 'doctor'], ['Aunt Aseel', 'artist']] },
        { k: 'pick', t: 'Follow your dreams · كَيْفَ أُحَقِّقُ حُلْمِي؟', items: [['📚', 'I study hard.'], ['💪', 'I never give up.'], ['🙋', 'I ask questions.'], ['🎯', 'I practise every day.']] },
        { k: 'draw', t: 'Who do you want to be? Design your uniform · أُصَمِّمُ زِيَّ مِهْنَتِي' }
      ],
      quiz: [
        ['Mr Ibrahim is a ____.', ['chef', 'pilot', 'doctor'], 'This is Mr Ibrahim. He’s a chef.'],
        ['Who helps Lisa?', ['Mrs Shahad', 'Mr Ahmed', 'Aunt Aseel'], 'She’s a doctor.'],
        ['Mrs Shahad gives Lisa some ____.', ['medicine', 'food', 'paint'], 'Here’s some medicine.'],
        ['Aunt Aseel is a famous ____.', ['artist', 'teacher', 'chef'], 'Yes, she’s a famous artist.'],
        ['How does Aunt Aseel go home?', ['by plane', 'by bus', 'by boat'], 'Aunt Aseel goes home by plane!'],
        ['The value of the story:', ['Follow your dreams', 'Have fun', 'Be tidy'], 'أَسْعَى لِتَحْقِيقِ أَحْلَامِي.']
      ] },
    { u: 4, t: 'Transport: He goes to work by bus.', page: 84, ic: '1f68c',
      read: { t: 'Song: Off to work they go', p: [
        'Off to work they go. Some go fast. Some go slow. Off to work they go.',
        'He goes to work by boat. Bus and underground, car and boat. He goes to work by boat.',
        'She goes to work by train. Motorbike and car, bus and train. She goes to work by train.',
        'My aunt goes to work by car. My dad goes to work by motorbike.'] },
      learn: [
        'Transport: boat, bus, car, motorbike, train, underground.',
        'by + transport: by bus, by car, by train (بِدُونِ a).',
        'He goes to work by bus. · She goes to work by train. (go → goes مَعَ he / she) · He’s = He is · She’s = She is.'
      ],
      acts: [
        { k: 'match', t: 'Transport · أَصِلُ وَسِيلَةَ النَّقْلِ بِمَعْنَاهَا', pairs: [['train', 'قِطَارٌ'], ['boat', 'قَارِبٌ'], ['motorbike', 'دَرَّاجَةٌ نَارِيَّةٌ'], ['underground', 'قِطَارُ الْأَنْفَاقِ'], ['bus', 'حَافِلَةٌ']] },
        { k: 'match', t: 'Jobs and transport · أُكْمِلُ', pairs: [['She’s a teacher.', 'She goes to work by train.'], ['He’s a nurse.', 'He goes to work by car.'], ['My dad', 'goes to work by motorbike.']] },
        { k: 'pick', t: 'How do you go to school? · كَيْفَ أَذْهَبُ إِلَى الْمَدْرَسَةِ؟', items: [['🚌', 'by bus'], ['🚗', 'by car'], ['🚶', 'I walk.'], ['🚲', 'by bike']] }
      ],
      quiz: [
        ['He goes to work ____ bus.', ['by', 'on', 'in'], 'by bus.'],
        ['She ____ to work by train.', ['goes', 'go', 'going'], 'she → goes.'],
        ['🚆 =', ['train', 'boat', 'car'], 'train = قِطَارٌ.'],
        ['A boat goes on the ____.', ['water', 'road', 'sky'], 'He goes to work by boat.'],
        ['“underground” means:', ['قِطَارُ الْأَنْفَاقِ', 'حَافِلَةٌ', 'دَرَّاجَةٌ'], 'under + ground.'],
        ['She’s =', ['She is', 'She has', 'Shes'], 'She’s a teacher.']
      ] },
    { u: 4, t: 'Culture: The yellow school bus · Talking on the phone', page: 86, ic: '1f4de',
      read: { t: 'The yellow school bus', p: [
        'Some students walk to school in the United States. Some students go by car, underground or train. But many students go to school by school bus.',
        'All school buses in the United States are yellow. Bus drivers take the students to school in the morning. Then they take the students home in the afternoon.',
        'Cars stop for school buses. Going to school by bus is fun!',
        'English in action: Hello, can I speak to Emily, please? — Emily’s not here. Who is this? — This is Alice. My phone number is 1235708. — Thanks, Alice. Emily can call you later.'] },
      learn: [
        'فِي الْوِلَايَاتِ الْمُتَّحِدَةِ كُلُّ الْحَافِلَاتِ الْمَدْرَسِيَّةِ صَفْرَاءُ، وَتَتَوَقَّفُ السَّيَّارَاتُ لَهَا.',
        'bus driver = سَائِقُ الْحَافِلَةِ · students = طُلَّابٌ · stop = يَتَوَقَّفُ.',
        'Talking on the phone: Can I speak to …, please? · … is not here. Who is this? · This is … · My phone number is … · … can call you later.',
        'Project: Make a graph — I go to school by … In our group, …'
      ],
      acts: [
        { k: 'match', t: 'On the phone · أُرَتِّبُ الْمُكَالَمَةَ', pairs: [['1', 'Hello, can I speak to Osamah, please?'], ['2', 'Osamah’s not here. Who is this?'], ['3', 'This is Ahmed. My phone number is 76598710.'], ['4', 'Thanks, Ahmed. Osamah can call you later.']] },
        { k: 'match', t: 'The yellow school bus · أُكْمِلُ', pairs: [['All school buses in the United States are', 'yellow'], ['Bus drivers take students to school in the', 'morning'], ['Cars stop for', 'school buses']] }
      ],
      quiz: [
        ['What colour are school buses in the United States?', ['yellow', 'blue', 'red'], 'All school buses … are yellow.'],
        ['Who takes the students home?', ['bus drivers', 'teachers', 'police officers'], 'Bus drivers take the students to school.'],
        ['Cars ____ for school buses.', ['stop', 'go', 'run'], 'Cars stop for school buses.'],
        ['How do you ask for someone on the phone?', ['Can I speak to Emily, please?', 'How much is Emily?', 'When is Emily?'], 'Can I speak to … = هَلْ يُمْكِنُنِي التَّحَدُّثُ إِلَى …'],
        ['“Who is this?” on the phone means:', ['مَنِ الْمُتَحَدِّثُ؟', 'أَيْنَ أَنْتَ؟', 'كَمِ السَّاعَةُ؟'], 'This is Alice.'],
        ['“call you later” means:', ['يَتَّصِلُ بِكَ لَاحِقًا', 'يَزُورُكَ الْآنَ', 'يَكْتُبُ لَكَ'], 'Emily can call you later.']
      ] },
    { u: 4, t: 'Phonics: ea · Readers: It’s Jobs Day · A Boat to the Beach', page: 88, ic: '1f3d6-fe0f',
      read: { t: 'Graded readers: It’s Jobs Day · A Boat to the Beach', p: [
        'Tongue twister: I eat bread and read on the beach in the hot weather.',
        'It’s Jobs Day: It’s Jobs Day at school. All the children are wearing clothes for their favourite jobs. I want to be an astronaut. I want to be a firefighter. I want to be a doctor. I want to be a chef! I want to be a pilot!',
        'Qais is standing next to the board. He is wearing his school clothes. — Don’t you have a favourite job, Qais? — Yes, I do! I want to be a teacher! — That’s a great job!',
        'A Boat to the Beach: It’s a beach day. We go to the beach by train. Oh Mum, the train! — It’s OK. We can go by bus. The bus goes, but then it stops. — It’s OK. We can go by boat.',
        'We wait and we wait, but the boat doesn’t go. Then the boat goes! The boat goes fast on the water. We get to the beach and the weather is nice and sunny. We play on the beach and we are happy.'] },
      learn: [
        'ea لَهُ صَوْتَانِ: صَوْتٌ طَوِيلٌ /iː/ كَمَا فِي read, beach, sea, eat · وَصَوْتٌ قَصِيرٌ /e/ كَمَا فِي bread, weather, head, feather.',
        'Jobs Day: Qais is wearing his school clothes because he wants to be a teacher.',
        'A Boat to the Beach: train ✘ → bus ✘ → boat ✔.'
      ],
      acts: [
        { k: 'match', t: 'Long ea or short ea?', fixed: ['read (long)', 'bread (short)'], pairs: [['beach', 'read (long)'], ['weather', 'bread (short)'], ['sea', 'read (long)'], ['head', 'bread (short)'], ['eat', 'read (long)'], ['feather', 'bread (short)']] },
        { k: 'match', t: 'A Boat to the Beach · أُرَتِّبُ', pairs: [['1', 'The train goes without them.'], ['2', 'The bus stops.'], ['3', 'They go by boat.'], ['4', 'They play on the beach.']] }
      ],
      quiz: [
        ['Which word has the same ea sound as “read”?', ['beach', 'bread', 'head'], 'read / beach: /iː/.'],
        ['Which word has the same ea sound as “bread”?', ['weather', 'sea', 'eat'], 'bread / weather: /e/.'],
        ['What does Qais want to be?', ['a teacher', 'a pilot', 'a chef'], 'I want to be a teacher!'],
        ['Why isn’t Qais wearing special clothes?', ['Teachers wear normal clothes.', 'He is sad.', 'He is late.'], 'He is wearing his school clothes.'],
        ['How do they get to the beach at the end?', ['by boat', 'by train', 'by bus'], 'There’s our boat!'],
        ['What is the weather like at the beach?', ['nice and sunny', 'cold and windy', 'rainy'], 'the weather is nice and sunny.']
      ] },
    { u: 4, t: 'Atomic’s Learning Club 2: Seasons · Social Studies: Important months', page: 100, ic: '1f382',
      read: { t: 'Song: Seasons · When is your birthday?', p: [
        'Seasons, seasons. There are four. Clap three times. Then clap once more.',
        'Winter is cold, summer has sun, autumn is windy, spring is lots of fun.',
        'What’s your favourite season? — My favourite season is summer. — Why is summer your favourite season? — I like going to the beach with my family.',
        'January, February, March, April, May, June, July, August, September, October, November, December.',
        'When is your birthday? — It’s in June.'] },
      learn: [
        'Seasons: spring (الرَّبِيعُ) · summer (الصَّيْفُ) · autumn (الْخَرِيفُ) · winter (الشِّتَاءُ).',
        'Months of the year: January, February, March, April, May, June, July, August, September, October, November, December.',
        'When is your birthday? — It’s in (September). (in + month)'
      ],
      acts: [
        { k: 'match', t: 'Seasons · أَصِلُ الْفَصْلَ بِوَصْفِهِ', pairs: [['winter', 'It’s cold.'], ['summer', 'It has sun.'], ['autumn', 'It’s windy.'], ['spring', 'It’s lots of fun.']] },
        { k: 'match', t: 'Months · مَا الشَّهْرُ التَّالِي؟', pairs: [['January →', 'February'], ['March →', 'April'], ['June →', 'July'], ['September →', 'October'], ['November →', 'December']] },
        { k: 'draw', t: 'Draw your favourite season · أَرْسُمُ فَصْلِي الْمُفَضَّلَ' }
      ],
      quiz: [
        ['How many seasons are there?', ['four', 'three', 'twelve'], 'Seasons, seasons. There are four.'],
        ['Winter is ____.', ['cold', 'hot', 'windy'], 'Winter is cold.'],
        ['When is your birthday? — It’s ____ June.', ['in', 'on', 'at'], 'in + month.'],
        ['How many months are there in a year?', ['twelve', 'seven', 'four'], 'January … December.'],
        ['The month after April is:', ['May', 'March', 'June'], 'April → May.'],
        ['“autumn” means:', ['الْخَرِيفُ', 'الرَّبِيعُ', 'الشِّتَاءُ'], 'Autumn is windy.']
      ] },

    /* ============ Class Book 3B — Semester 2 ============ */
    { u: 5, t: 'Farm animals: Is it flying? Yes, it is.', page: 11, ic: '1f404',
      read: { t: 'Chant: Look at the bee', p: [
        'Look at the bee. Look at the bee. Is it jumping? Is it jumping? No, it isn’t. No, it isn’t.',
        'Is it flying? Is it flying? Yes, it is!',
        'Look at the boy. Look at the boy. Is he walking? Is he walking? No, he isn’t. No, he isn’t.',
        'Is he running? Is he running? Yes, he is!'] },
      learn: [
        'Farm animals: chicken, cow, donkey, duck, goat, horse, sheep, bird, bee, rabbit.',
        'Is he / she / it flying? — Yes, he / she / it is. · No, he / she / it isn’t. (الْفِعْلُ + ing لِمَا يَحْدُثُ الْآنَ)',
        'one horse – two horses · one sheep – two sheep (sheep لَا يَتَغَيَّرُ فِي الْجَمْعِ).'
      ],
      acts: [
        { k: 'match', t: 'Farm animals · أَصِلُ الْحَيَوَانَ بِاسْمِهِ', pairs: [['🐔', 'chicken'], ['🐄', 'cow'], ['🫏', 'donkey'], ['🦆', 'duck'], ['🐐', 'goat'], ['🐑', 'sheep']] },
        { k: 'match', t: 'Is it …? · أُجِيبُ', fixed: ['Yes, it is.', 'No, it isn’t.'], pairs: [['🐝 Is the bee flying?', 'Yes, it is.'], ['🐝 Is the bee jumping?', 'No, it isn’t.'], ['🐇 Is the rabbit jumping?', 'Yes, it is.'], ['🐄 Is the cow flying?', 'No, it isn’t.']] }
      ],
      quiz: [
        ['Is the boy walking? — No, he ____. He’s running.', ['isn’t', 'is', 'doesn’t'], 'No, he isn’t.'],
        ['Is it flying? — Yes, it ____.', ['is', 'isn’t', 'does'], 'Yes, it is!'],
        ['one sheep – two ____', ['sheep', 'sheeps', 'sheepes'], 'sheep لَا يَتَغَيَّرُ.'],
        ['🐐 =', ['goat', 'horse', 'cow'], 'goat = مَاعِزٌ.'],
        ['Which animal can fly?', ['bee', 'cow', 'goat'], 'Look at the bee. Is it flying? Yes, it is!'],
        ['Is she ____? (run)', ['running', 'run', 'runs'], 'run → running.']
      ] },
    { u: 5, t: 'Story: On Uncle Saif’s farm · Respect children', page: 12, ic: '1f95a',
      read: { t: 'Story: On Uncle Saif’s farm', p: [
        'Can we help you, Uncle Saif? — Yes, thanks! Sami and Jack, feed the rabbits. Fatma, feed the chickens, please. Lily, feed the goats, please. — Sure. But I love cows!',
        'Where’s Lily? She’s running to the cows. Lily! — Sorry I’m late. — That’s OK, Lily. Please help me collect the eggs, kids. This is fun!',
        'Look at the goats. Are they running? Yes, they are. Watch out, Lily! They’re running after me!',
        'I’m very sorry about the egg. — Don’t worry about it! Look at Atomic! Is she playing with the goats? Yes, she is! And the eggs are safe.',
        'Come on, everyone! Breakfast is ready! — Good! I’m hungry. Yummy! These eggs are good. The milk is good, too. Everything is delicious on the farm.'] },
      learn: [
        'Value: Respect children · يُعَامِلُ الْعَمُّ سَيْفٌ الْأَطْفَالَ بِلُطْفٍ: «Don’t worry about it!».',
        'feed = يُطْعِمُ · collect the eggs = يَجْمَعُ الْبَيْضَ · Watch out! = انْتَبِهْ! · safe = سَالِمٌ.',
        'Sami and Jack → rabbits · Fatma → chickens · Lily → goats (but she loves cows!).'
      ],
      acts: [
        { k: 'match', t: 'Who feeds …? · مَنْ يُطْعِمُ؟', pairs: [['Sami and Jack', 'the rabbits'], ['Fatma', 'the chickens'], ['Lily', 'the goats']] },
        { k: 'match', t: 'Read and answer', fixed: ['Yes, she is.', 'No, she isn’t.'], pairs: [['Is Fatma feeding the chickens?', 'Yes, she is.'], ['Is Lily feeding the cows?', 'No, she isn’t.'], ['Is Atomic playing with the goats?', 'Yes, she is.']] },
        { k: 'draw', t: 'Design an area for animals on a farm · أُصَمِّمُ مَكَانًا لِحَيَوَانَاتِ الْمَزْرَعَةِ' }
      ],
      quiz: [
        ['Who has got the farm?', ['Uncle Saif', 'Miss Razan', 'Mr Ali'], 'Can we help you, Uncle Saif?'],
        ['Lily loves ____.', ['cows', 'goats', 'rabbits'], 'Sure. But I love cows!'],
        ['What are the goats doing?', ['running after Lily', 'sleeping', 'eating eggs'], 'They’re running after me!'],
        ['What does Uncle Saif say about the egg?', ['Don’t worry about it!', 'Go home!', 'Buy a new one!'], 'He is kind to the children.'],
        ['“Watch out!” means:', ['انْتَبِهْ!', 'انْظُرْ إِلَى التِّلْفَازِ!', 'اجْلِسْ!'], 'Watch out, Lily!'],
        ['The value of the story:', ['Respect children', 'Have fun', 'Be resourceful'], 'Respect children.']
      ] },
    { u: 5, t: 'Farming: Are they brushing the horses?', page: 14, ic: '1f413',
      read: { t: 'Song: On the farm today', p: [
        'On the farm today, there’s no time to play.',
        'Are they milking the cows? Are they sweeping the barn? Yes, they are. Yes, they are. They’re milking the cows. They’re sweeping the barn.',
        'Are they brushing the donkeys? Are they cleaning the cage? No, they aren’t. No, they aren’t. They’re fixing the gate.'] },
      learn: [
        'Farming: collect the eggs, milk the cows, brush the horses, fix the gate, sweep the barn, clean the cage.',
        'Are they brushing the horses? — Yes, they are. / No, they aren’t.',
        'They’re = They are · aren’t = are not.'
      ],
      acts: [
        { k: 'match', t: 'Farm jobs · أَصِلُ الْعَمَلَ بِمَعْنَاهُ', pairs: [['milk the cows', 'يَحْلُبُ الْأَبْقَارَ'], ['sweep the barn', 'يَكْنُسُ الْحَظِيرَةَ'], ['fix the gate', 'يُصْلِحُ الْبَوَّابَةَ'], ['brush the horses', 'يُمَشِّطُ الْخُيُولَ'], ['clean the cage', 'يُنَظِّفُ الْقَفَصَ']] },
        { k: 'match', t: 'Short answers', fixed: ['Yes, they are.', 'No, they aren’t.'], pairs: [['Are they milking the cows? ✔', 'Yes, they are.'], ['Are they brushing the donkeys? ✘', 'No, they aren’t.'], ['Are they sweeping the barn? ✔', 'Yes, they are.'], ['Are they cleaning the cage? ✘', 'No, they aren’t.']] }
      ],
      quiz: [
        ['____ they collecting the eggs?', ['Are', 'Is', 'Do'], 'they → Are.'],
        ['Are they fixing the gate? — Yes, they ____.', ['are', 'is', 'do'], 'Yes, they are.'],
        ['We get milk from ____.', ['cows', 'chickens', 'bees'], 'milk the cows.'],
        ['We collect ____ from chickens.', ['eggs', 'milk', 'honey'], 'collect the eggs.'],
        ['“sweep the barn” means:', ['يَكْنُسُ الْحَظِيرَةَ', 'يَحْلُبُ الْبَقَرَةَ', 'يُطْعِمُ الْبَطَّ'], 'barn = حَظِيرَةٌ.'],
        ['They’re =', ['They are', 'Their', 'There'], 'They’re fixing the gate.']
      ] },
    { u: 5, t: 'Culture: Having fun on the farm · Asking for clarification', page: 16, ic: '1f33e',
      read: { t: 'Having fun on the farm', p: [
        'Do you like animals? Do you like farms? You can go to a farm for the weekend. It’s fun for all the family!',
        'You help on the farm. You take care of the animals. Look! She’s brushing a goat.',
        'You learn about food. You learn about chickens, too. Look, they’re collecting eggs. — Are they collecting eggs? No, they aren’t. They’re collecting dates.',
        'Look at this family. They’re having a picnic. They’re having fun outside on the farm!',
        'English in action: Collect the eggs, please. — Sorry, can you repeat that? — Yes. Collect the eggs, please. — OK! I can feed the ducks, too. — Thank you.'] },
      learn: [
        'فِي الْمَزْرَعَةِ: نَعْتَنِي بِالْحَيَوَانَاتِ، وَنَتَعَلَّمُ عَنِ الطَّعَامِ، وَنَجْمَعُ الْبَيْضَ وَالتَّمْرَ، وَنَسْتَمْتِعُ بِالنُّزْهَةِ.',
        'Asking for clarification: Sorry, can you repeat that? = عُذْرًا، هَلْ يُمْكِنُكَ أَنْ تُعِيدَ ذَلِكَ؟',
        'Project: Make a collage of a farm — It’s a day on the farm. Look at the sheep. They’re running.'
      ],
      acts: [
        { k: 'match', t: 'Asking for clarification · أُرَتِّبُ الْحِوَارَ', pairs: [['1', 'Collect the eggs, please.'], ['2', 'Sorry, can you repeat that?'], ['3', 'Yes. Collect the eggs, please.'], ['4', 'OK! I can feed the ducks, too.'], ['5', 'Thank you.']] },
        { k: 'pick', t: 'What can you do on a farm? · مَاذَا أَفْعَلُ فِي الْمَزْرَعَةِ؟', items: [['🥚', 'collect eggs'], ['🌴', 'collect dates'], ['🐐', 'brush a goat'], ['🧺', 'have a picnic'], ['🦆', 'feed the ducks']] }
      ],
      quiz: [
        ['You can go to a farm for the ____.', ['weekend', 'night', 'lesson'], 'for the weekend.'],
        ['Are they collecting eggs? No, they’re collecting ____.', ['dates', 'apples', 'milk'], 'They’re collecting dates.'],
        ['The family is having a ____.', ['picnic', 'lesson', 'race'], 'They’re having a picnic.'],
        ['When you don’t understand, you say:', ['Sorry, can you repeat that?', 'Good night!', 'How much is it?'], 'asking for clarification.'],
        ['“repeat” means:', ['يُعِيدُ', 'يَرْكُضُ', 'يَأْكُلُ'], 'can you repeat that?'],
        ['She’s brushing a ____.', ['goat', 'car', 'cake'], 'Look! She’s brushing a goat.']
      ] },
    { u: 5, t: 'Phonics: pr, tr · Readers: Good Night, Sheep! · A Day at the Farm', page: 18, ic: '1f411',
      read: { t: 'Graded readers: Good Night, Sheep! · A Day at the Farm', p: [
        'Tongue twister: Press the button to win a prize! Look! A truck and a train!',
        'Good Night, Sheep!: It’s time for bed on the farm. Every night, Sheep says good night to her friends. Is Cow sleeping on the straw, Mum? — No, she isn’t. She’s eating a carrot. Is Duck sleeping? — No, she isn’t. She’s sitting on her eggs.',
        'Are the donkeys sleeping, Mum? — No, they aren’t. They’re thirsty. They’re drinking water. Look! Is my brother sleeping, Mum? — Yes, he is! He gets a prize for sleeping early!',
        'A Day at the Farm: Faisal and his class are at a farm. The farmer says: We grow fruit and vegetables on the farm. We have horses, goats and chickens, too. They grow dates, mangoes and lemons. They put them on the fruit truck.',
        'We have six goats. But, look! There are five goats! Then Faisal sees something in a mango tree. It’s the goat! Is it collecting the mangoes? No, it isn’t! It’s eating them!'] },
      learn: [
        'pr: press, prize, pram, pray.',
        'tr: tree, train, truck, trip.',
        'Tricky word: friend.'
      ],
      acts: [
        { k: 'match', t: 'pr or tr?', fixed: ['pr', 'tr'], pairs: [['__ain', 'tr'], ['__ize', 'pr'], ['__ee', 'tr'], ['__ay', 'pr'], ['__uck', 'tr'], ['__ess', 'pr']] },
        { k: 'match', t: 'Good Night, Sheep! · مَاذَا يَفْعَلُ؟', pairs: [['Cow', 'is eating a carrot.'], ['Duck', 'is sitting on her eggs.'], ['The donkeys', 'are drinking water.'], ['Sheep’s brother', 'is sleeping.']] }
      ],
      quiz: [
        ['Which word starts with “tr”?', ['truck', 'prize', 'press'], 't-r-uck.'],
        ['Which word starts with “pr”?', ['pray', 'tree', 'train'], 'p-r-ay.'],
        ['Is Cow sleeping?', ['No, she’s eating a carrot.', 'Yes, she is.', 'No, she’s running.'], 'She’s eating a carrot.'],
        ['Why are the donkeys drinking water?', ['They’re thirsty.', 'They’re cold.', 'They’re hungry.'], 'They’re thirsty.'],
        ['Where is the lost goat?', ['in a mango tree', 'in the barn', 'on the truck'], 'Faisal sees something in a mango tree.'],
        ['What is the goat doing?', ['eating the mangoes', 'collecting the mangoes', 'sleeping'], 'It’s eating them!']
      ] },
    { u: 6, t: 'Adjectives: I’ve got a soft ball. I haven’t got a new book.', page: 31, ic: '1f9f8',
      read: { t: 'Chant: This is true', p: [
        'I haven’t got a wet scooter, this is true. I’ve got a soft ball, it’s dirty and blue.',
        'I’ve got a big bike, it’s fancy and new. And I’ve got a dry kite – it’s fancy, too.',
        'She hasn’t got a fancy kite, this is true. She’s got a plain robot, it’s hard and blue.',
        'She’s got a big teddy, it’s soft and green. And she’s got a small doll – it’s old and clean.'] },
      learn: [
        'Adjectives (opposites): dirty ↔ clean · old ↔ new · plain ↔ fancy · hard ↔ soft · wet ↔ dry.',
        'I’ve got / I haven’t got a new book. (I’ve = I have)',
        'He / She has got / hasn’t got a soft ball. (She’s got = She has got)'
      ],
      acts: [
        { k: 'match', t: 'Opposites · أَصِلُ الْكَلِمَةَ بِعَكْسِهَا', pairs: [['dirty', 'clean'], ['old', 'new'], ['plain', 'fancy'], ['hard', 'soft'], ['wet', 'dry']] },
        { k: 'match', t: 'have got or has got?', fixed: ['have got', 'has got'], pairs: [['I ____ a kite.', 'have got'], ['She ____ a teddy.', 'has got'], ['We ____ a tent.', 'have got'], ['He ____ a ball.', 'has got']] }
      ],
      quiz: [
        ['She ____ got a plain robot.', ['has', 'have', 'is'], 'she → has got.'],
        ['I ____ got a wet scooter. (no)', ['haven’t', 'hasn’t', 'don’t'], 'I → haven’t.'],
        ['The opposite of “wet” is:', ['dry', 'soft', 'old'], 'wet ↔ dry.'],
        ['The opposite of “fancy” is:', ['plain', 'new', 'clean'], 'plain ↔ fancy.'],
        ['“soft” means:', ['نَاعِمٌ / طَرِيٌّ', 'قَاسٍ', 'مُبَلَّلٌ'], 'a soft ball.'],
        ['The small doll is old and ____.', ['clean', 'wet', 'fancy'], 'it’s old and clean.']
      ] },
    { u: 6, t: 'Story: The map problem · Be resourceful', page: 32, ic: '1f9ed',
      read: { t: 'Story: The map problem', p: [
        'Oh, I love walking! Wadi Darbat is fun! Look at the map. Let’s find this cabin. — Can I carry the map? — Yes, she has. We walk north!',
        'Ugh! My backpack is small and old. Oh, no! Look at Jack’s things! — Let me help you, Jack! Put Jack’s things in my backpack. It’s big.',
        'Jack! Your jumper! Oh, no! The map! — Oh, no! Now I’ve got a wet jumper. How can we find the cabin? — Here. Put on my dry jacket. — Thanks, Lily.',
        'Don’t worry! Have you got a compass, Miss Sara? — Yes, I have. Here you are. Let’s go back to the campground.',
        'Look over there, everyone. It’s the cabin! Cool! You’re amazing, Jack. Well done, everyone. Look! Atomic is thirsty. And I’m hungry! Let’s eat!'] },
      learn: [
        'Value: Be resourceful · أَتَصَرَّفُ بِذَكَاءٍ وَأَسْتَخْدِمُ مَا لَدَيَّ لِحَلِّ الْمُشْكِلَةِ.',
        'Wadi Darbat: وَادٍ جَمِيلٌ فِي ظَفَارٍ.',
        'map = خَرِيطَةٌ · compass = بُوصْلَةٌ · cabin = كُوخٌ · north = الشَّمَالُ · campground = مَكَانُ التَّخْيِيمِ.',
        'Sami has got an old backpack. Jack has got a wet jumper. Atomic has got a yo-yo. Miss Sara has got a compass.'
      ],
      acts: [
        { k: 'match', t: 'Who has got …? · مَنْ لَدَيْهِ؟', pairs: [['Sami', 'an old backpack'], ['Jack', 'a wet jumper'], ['Atomic', 'a yo-yo'], ['Miss Sara', 'a compass']] },
        { k: 'pick', t: 'Be resourceful · مَاذَا أَفْعَلُ إِذَا ضِعْتُ؟', items: [['🧭', 'I use a compass.'], ['🗺️', 'I look at a map.'], ['🧑‍🏫', 'I ask a grown-up.'], ['🤝', 'I stay with my group.']] },
        { k: 'draw', t: 'Design your path through the countryside · أَرْسُمُ طَرِيقِي فِي الرِّيفِ' }
      ],
      quiz: [
        ['Where are the children walking?', ['Wadi Darbat', 'Muscat', 'the desert'], 'Wadi Darbat is fun!'],
        ['What do they want to find?', ['a cabin', 'a farm', 'a zoo'], 'Let’s find this cabin.'],
        ['What happens to the map?', ['It gets wet.', 'Atomic eats it.', 'It’s in the cabin.'], 'Oh, no! The map!'],
        ['Who gives Jack a dry jacket?', ['Lily', 'Sami', 'Miss Sara'], 'Put on my dry jacket. — Thanks, Lily.'],
        ['What does Miss Sara have?', ['a compass', 'a phone', 'a torch'], 'Have you got a compass, Miss Sara? — Yes, I have.'],
        ['The value of the story:', ['Be resourceful', 'Eat healthy food', 'Work together'], 'أَتَصَرَّفُ بِذَكَاءٍ.']
      ] },
    { u: 6, t: 'Camping: Have you got a tent?', page: 34, ic: '1f5fa-fe0f',
      read: { t: 'Song: Sunscreen, a torch', p: [
        'Sunscreen, a torch. A tent, shampoo. A sleeping bag and toothpaste, too.',
        'Have you got a torch? Yes, I have. Yes, I have. Have you got a tent? No, I haven’t. No, I haven’t. I’ve got a sleeping bag.',
        'Has she got toothpaste? Yes, she has. Yes, she has. Has she got shampoo? No, she hasn’t. No, she hasn’t. She’s got sunscreen.'] },
      learn: [
        'Camping: tent, sleeping bag, shampoo, toothpaste, sunscreen, torch.',
        'Have you got a tent? — Yes, I have. / No, I haven’t.',
        'Has he / she got a tent? — Yes, he / she has. / No, he / she hasn’t.'
      ],
      acts: [
        { k: 'match', t: 'Camping things · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['tent', 'خَيْمَةٌ'], ['sleeping bag', 'كِيسُ نَوْمٍ'], ['torch', 'مِصْبَاحٌ يَدَوِيٌّ'], ['sunscreen', 'وَاقِي الشَّمْسِ'], ['toothpaste', 'مَعْجُونُ أَسْنَانٍ']] },
        { k: 'match', t: 'Short answers', pairs: [['Have you got a torch?', 'Yes, I have.'], ['Have you got a tent?', 'No, I haven’t.'], ['Has she got toothpaste?', 'Yes, she has.'], ['Has she got shampoo?', 'No, she hasn’t.']] },
        { k: 'pick', t: 'Pack your camping bag · أُجَهِّزُ حَقِيبَةَ التَّخْيِيمِ', items: [['⛺', 'tent'], ['🛏️', 'sleeping bag'], ['🔦', 'torch'], ['🧴', 'sunscreen'], ['🪥', 'toothpaste']] }
      ],
      quiz: [
        ['____ you got a tent?', ['Have', 'Has', 'Do'], 'you → Have.'],
        ['Has she got shampoo? — No, she ____.', ['hasn’t', 'haven’t', 'isn’t'], 'she → hasn’t.'],
        ['We sleep in a ____ when we camp.', ['sleeping bag', 'torch', 'sunscreen'], 'sleeping bag = كِيسُ نَوْمٍ.'],
        ['A ____ gives us light at night.', ['torch', 'tent', 'toothpaste'], 'torch = مِصْبَاحٌ يَدَوِيٌّ.'],
        ['We put ____ on our skin in the sun.', ['sunscreen', 'shampoo', 'toothpaste'], 'sunscreen = وَاقِي الشَّمْسِ.'],
        ['Have you got a torch? — Yes, I ____.', ['have', 'has', 'am'], 'Yes, I have.']
      ] },
    { u: 6, t: 'Culture: Camping in Oman · Whose torch is this?', page: 36, ic: '26fa',
      read: { t: 'Camping in Oman', p: [
        'Do you like camping? It’s fun! You can camp in many places around Oman.',
        'It is cold at night, but you can light a fire. I’m making hot chocolate with my family. It’s yummy!',
        'Let’s make sandwiches. Have you got bread, cheese, lettuce and tomatoes?',
        'Hot chocolate: 1 Put the milk, cocoa and chocolate in a small pan. 2 Heat until the chocolate melts. 3 Pour it into a mug and drink when it is not too hot!',
        'English in action: Whose torch is this? Is it yours? — No, it isn’t. It’s hers. — You’re right. This one is fancy. Mine is plain. I’m sorry.'] },
      learn: [
        'يُمْكِنُ التَّخْيِيمُ فِي أَمَاكِنَ كَثِيرَةٍ فِي عُمَانَ؛ يَكُونُ الْجَوُّ بَارِدًا لَيْلًا فَنُشْعِلُ نَارًا.',
        'Whose …? = لِمَنْ …؟ — mine (لِي) · yours (لَكَ) · his (لَهُ) · hers (لَهَا).',
        'This book is mine. · This book is yours. · This book is his. · This book is hers.',
        'Project: Make a recipe book of popular camping food — Let’s make … Put … Then put …'
      ],
      acts: [
        { k: 'match', t: 'Hot chocolate · أُرَتِّبُ الْخُطُوَاتِ', pairs: [['1', 'Put the milk, cocoa and chocolate in a small pan.'], ['2', 'Heat until the chocolate melts.'], ['3', 'Pour it into a mug.'], ['4', 'Drink when it is not too hot!']] },
        { k: 'match', t: 'mine / yours / his / hers', pairs: [['It’s my torch.', 'It’s mine.'], ['It’s your torch.', 'It’s yours.'], ['It’s his torch.', 'It’s his.'], ['It’s her torch.', 'It’s hers.']] }
      ],
      quiz: [
        ['At night when camping it is ____.', ['cold', 'hot', 'wet'], 'It is cold at night.'],
        ['What do they make with their family?', ['hot chocolate', 'pizza', 'juice'], 'I’m making hot chocolate.'],
        ['Hot chocolate needs milk, cocoa and ____.', ['chocolate', 'cheese', 'lettuce'], 'Put the milk, cocoa and chocolate in a small pan.'],
        ['“Whose torch is this?” means:', ['لِمَنْ هَذَا الْمِصْبَاحُ؟', 'أَيْنَ الْمِصْبَاحُ؟', 'كَمْ ثَمَنُ الْمِصْبَاحِ؟'], 'Whose = لِمَنْ.'],
        ['It’s her book. It’s ____.', ['hers', 'his', 'mine'], 'her → hers.'],
        ['It’s my torch. It’s ____.', ['mine', 'yours', 'hers'], 'my → mine.']
      ] },
    { u: 6, t: 'Phonics: spr, str · Readers: The Camping Trip · The Star Game', page: 38, ic: '2b50',
      read: { t: 'Graded readers: The Camping Trip · The Star Game', p: [
        'Tongue twister: In the spring, I sprint down the street to make me strong.',
        'The Camping Trip: It is spring, and the class is camping in the forest. Miss Nawal has got two big tents and the children have got sleeping bags. They see a stream and birds in the trees. Then it starts to rain.',
        'Can we make a tent from the trees, Miss Nawal? — Yes, we can! Miss Nawal and the children work together. They push and pull and they make a tent from the trees’ branches. The branches are strong. The tent is strong, warm and dry. Well done, children!',
        'The Star Game: Younis and Jasim are camping in the desert with their families. Whose torch is this, Younis? — It’s mine, Jasim. — We don’t need light from torches, boys. Look at the stars! Wow! There are hundreds of stars!',
        'They spread their soft sleeping bags on the dry sand and play the star game. Has it got eight legs? No! Has it got four legs? Yes! Has it got long ears? Yes, it has! Is it a rabbit? Yes, it is! And there’s a rabbit, too. It’s a desert rabbit. It wants our food!'] },
      learn: [
        'spr: spring, spread, sprint.',
        'str: string, strong, stream, street.',
        'Tricky words: push, pull.'
      ],
      acts: [
        { k: 'match', t: 'spr or str?', fixed: ['spr', 'str'], pairs: [['__ing (season)', 'spr'], ['__ong', 'str'], ['__eam', 'str'], ['__ead', 'spr'], ['__eet', 'str'], ['__int', 'spr']] },
        { k: 'match', t: 'The Star Game · أُجِيبُ', pairs: [['Has it got eight legs?', 'No!'], ['Has it got four legs?', 'Yes!'], ['Has it got long ears?', 'Yes, it has!'], ['What is it?', 'a rabbit']] }
      ],
      quiz: [
        ['Which word starts with “str”?', ['strong', 'spring', 'sprint'], 's-t-r-ong.'],
        ['Which word starts with “spr”?', ['spread', 'street', 'stream'], 's-p-r-ead.'],
        ['What do the children make a tent from?', ['the trees’ branches', 'sleeping bags', 'coats'], 'They make a tent from the trees’ branches.'],
        ['Where do Younis and Jasim camp?', ['in the desert', 'in the forest', 'on a farm'], 'camping in the desert.'],
        ['What animal do they see in the stars?', ['a rabbit', 'a spider', 'a camel'], 'Is it a rabbit? Yes, it is!'],
        ['What does the desert rabbit want?', ['their food', 'their torch', 'their tent'], 'It wants our food!']
      ] },
    { u: 6, t: 'Atomic’s Learning Club 3: Ordinal numbers · Social Studies: Special days in Oman', page: 50, ic: '1f4c5',
      read: { t: 'Ordinal numbers · Special days in Oman', p: [
        '1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 6th sixth, 7th seventh, 8th eighth, 9th ninth, 10th tenth, 11th eleventh, 12th twelfth.',
        '20th twentieth, 21st twenty-first, 22nd twenty-second, 23rd twenty-third, 30th thirtieth, 31st thirty-first.',
        '24th February is Omani Teachers’ Day. 17th October is Omani Women’s Day. 18th November is National Day.',
        'When is National Day? — It’s on the 18th of November. We say “the 18th of November”. We write “18th November”.',
        'When is your birthday? — It’s on the 7th of July. My birthday is on 7th May.'] },
      learn: [
        'Ordinal numbers (الْأَعْدَادُ التَّرْتِيبِيَّةُ): first (الْأَوَّلُ)، second، third، fourth … — 1st, 2nd, 3rd وَبَقِيَّتُهَا th.',
        'Dates: نَقُولُ the 24th of February وَنَكْتُبُ 24th February.',
        'Special days in Oman (حَسَبَ الْكِتَابِ): Omani Teachers’ Day 24th February · Omani Women’s Day 17th October · National Day 18th November. (مُلَاحَظَةٌ: يُحْتَفَلُ بِالْعِيدِ الْوَطَنِيِّ حَالِيًّا فِي 20th November.)',
        'When is your birthday? — It’s on the (7th) of (July). (on + date · in + month)'
      ],
      acts: [
        { k: 'match', t: 'Ordinal numbers · أَصِلُ', pairs: [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['5th', 'fifth'], ['12th', 'twelfth'], ['31st', 'thirty-first']] },
        { k: 'match', t: 'Special days in Oman · أَصِلُ الْمُنَاسَبَةَ بِتَارِيخِهَا', pairs: [['Omani Teachers’ Day', '24th February'], ['Omani Women’s Day', '17th October'], ['National Day (in the book)', '18th November']] }
      ],
      quiz: [
        ['3rd =', ['third', 'three', 'thirty'], '3rd = third.'],
        ['The second month of the year is:', ['February', 'March', 'January'], 'January 1st, February 2nd.'],
        ['Omani Teachers’ Day is on the 24th of ____.', ['February', 'October', 'November'], '24th February.'],
        ['Omani Women’s Day is on:', ['17th October', '24th February', '7th July'], '17th October.'],
        ['When is your birthday? — It’s ____ the 7th of July.', ['on', 'in', 'at'], 'on + date.'],
        ['twentieth =', ['20th', '2nd', '12th'], 'twenty → twentieth.']
      ] },
    { u: 7, t: 'Furniture: There’s a bookcase. There are bookcases.', page: 55, ic: '1f6cf-fe0f',
      read: { t: 'Chant: Please come to my home', p: [
        'There’s a clock in my flat. There are armchairs, too. Please come to my home. I can show them to you!',
        'There’s a bed in my room. There are bookcases, too. Please come to my home. I can show them to you!',
        'There’s a clock and a wardrobe in my bedroom. There are armchairs and a television in the living room.'] },
      learn: [
        'Furniture: cooker, fridge, sofa, armchair, television, bed, wardrobe, mirror, clock, bookcase.',
        'There’s (There is) + مُفْرَدٌ: There’s a bookcase.',
        'There are + جَمْعٌ: There are bookcases.'
      ],
      acts: [
        { k: 'match', t: 'Furniture · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [['cooker', 'مَوْقِدُ الطَّبْخِ'], ['fridge', 'ثَلَّاجَةٌ'], ['wardrobe', 'خِزَانَةُ مَلَابِسَ'], ['mirror', 'مِرْآةٌ'], ['bookcase', 'خِزَانَةُ كُتُبٍ']] },
        { k: 'match', t: 'There’s or There are?', fixed: ['There’s', 'There are'], pairs: [['____ a clock.', 'There’s'], ['____ armchairs.', 'There are'], ['____ a bed.', 'There’s'], ['____ bookcases.', 'There are']] },
        { k: 'pick', t: 'What’s in your home? · مَاذَا يُوجَدُ فِي بَيْتِي؟', items: [['🛋️', 'a sofa'], ['🛏️', 'a bed'], ['📺', 'a television'], ['🪞', 'a mirror'], ['🕰️', 'a clock']] }
      ],
      quiz: [
        ['____ a clock in my flat.', ['There’s', 'There are', 'They’re'], 'مُفْرَدٌ → There’s.'],
        ['____ armchairs, too.', ['There are', 'There’s', 'It’s'], 'جَمْعٌ → There are.'],
        ['We keep food cold in the ____.', ['fridge', 'wardrobe', 'cooker'], 'fridge = ثَلَّاجَةٌ.'],
        ['We put clothes in the ____.', ['wardrobe', 'fridge', 'bookcase'], 'wardrobe = خِزَانَةُ مَلَابِسَ.'],
        ['We cook on the ____.', ['cooker', 'sofa', 'mirror'], 'cooker = مَوْقِدٌ.'],
        ['There’s =', ['There is', 'There are', 'They is'], 'There’s a bookcase.']
      ] },
    { u: 7, t: 'Story: Fun at Jack’s house · Work together', page: 56, ic: '1f52d',
      read: { t: 'Story: Fun at Jack’s house', p: [
        'We’ve got a game for you. Read the clues. Then find a surprise! Here’s a clue. — Yay! We love games! Let’s read the clue.',
        'I know! The clue is in your bedroom. There are pyjamas and teddies on our beds! A-ha! I know! The clue is behind the clock. — I’ve got it! Read it, Jack!',
        'Here’s the next clue! Read it, Fatma! Look! The clue is under the car! — There aren’t any rooms behind the garage! It’s not in a room! It’s in the garden! Let’s go!',
        'Wow! It’s a telescope! We can look at the stars. Let’s take turns. I can see the Moon.',
        'Thanks for the telescope, Mum and Dad. Thank you for the fun game. — You’re welcome, children.'] },
      learn: [
        'Value: Work together · نَتَعَاوَنُ وَنَتَبَادَلُ الْأَدْوَارَ: «Let’s take turns.»',
        'clue = دَلِيلٌ / تَلْمِيحٌ · surprise = مُفَاجَأَةٌ · telescope = مِنْظَارٌ فَلَكِيٌّ · garden = حَدِيقَةٌ.',
        'CLIL (Science): بِالْمِنْظَارِ نَرَى الْقَمَرَ وَالنُّجُومَ.'
      ],
      acts: [
        { k: 'match', t: 'Yes or No?', fixed: ['Yes', 'No'], pairs: [['There’s a clue behind the clock.', 'Yes'], ['There are teddies on the beds.', 'Yes'], ['There are bikes in the garden.', 'No'], ['The surprise is a telescope.', 'Yes']] },
        { k: 'pick', t: 'Work together · كَيْفَ نَتَعَاوَنُ؟', items: [['🔄', 'We take turns.'], ['🤝', 'We help each other.'], ['👂', 'We listen to our friends.'], ['🙏', 'We say thank you.']] },
        { k: 'draw', t: 'Hide something in the classroom and write a clue · أُخْفِي شَيْئًا وَأَكْتُبُ دَلِيلًا' }
      ],
      quiz: [
        ['Where is the second clue?', ['behind the clock', 'under the sofa', 'in the fridge'], 'The clue is behind the clock.'],
        ['What is the surprise?', ['a telescope', 'a bike', 'a teddy'], 'Wow! It’s a telescope!'],
        ['Where is the surprise?', ['in the garden', 'in the bedroom', 'in the kitchen'], 'It’s in the garden!'],
        ['What can they see with the telescope?', ['the Moon', 'the sea', 'the farm'], 'I can see the Moon.'],
        ['“Let’s take turns.” means:', ['لِنَتَبَادَلِ الْأَدْوَارَ.', 'لِنَذْهَبْ.', 'لِنَنَمْ.'], 'take turns = نَتَنَاوَبُ.'],
        ['The value of the story:', ['Work together', 'Be resourceful', 'Don’t be wasteful'], 'نَتَعَاوَنُ.']
      ] },
    { u: 7, t: 'Prepositions: There isn’t a chair. There aren’t any beds.', page: 58, ic: '1f6aa',
      read: { t: 'Song: This is my bedroom', p: [
        'This is my bedroom. What can you see? Sing the song along with me.',
        'There isn’t a bookcase next to my bed. It’s opposite the door, and it’s red.',
        'There aren’t any chairs behind the door. They’re in front of the window, on the floor.',
        'There isn’t a clock between the desk and me. It’s next to the picture of the tree.'] },
      learn: [
        'Prepositions: in front of (أَمَامَ) · between (بَيْنَ) · opposite (مُقَابِلَ) · behind (خَلْفَ) · next to (بِجَانِبِ).',
        'There isn’t a chair. (مُفْرَدٌ مَنْفِيٌّ) · There aren’t any beds. (جَمْعٌ مَنْفِيٌّ)'
      ],
      acts: [
        { k: 'match', t: 'Prepositions · أَصِلُ', pairs: [['in front of', 'أَمَامَ'], ['behind', 'خَلْفَ'], ['between', 'بَيْنَ'], ['opposite', 'مُقَابِلَ'], ['next to', 'بِجَانِبِ']] },
        { k: 'match', t: 'The song · أَيْنَ؟', pairs: [['The bookcase is', 'opposite the door.'], ['The chairs are', 'in front of the window.'], ['The clock is', 'next to the picture of the tree.']] }
      ],
      quiz: [
        ['There ____ a chair. (no)', ['isn’t', 'aren’t', 'don’t'], 'مُفْرَدٌ → isn’t.'],
        ['There aren’t ____ beds.', ['any', 'a', 'an'], 'There aren’t any …'],
        ['“behind” means:', ['خَلْفَ', 'أَمَامَ', 'بَيْنَ'], 'behind the door.'],
        ['The chairs are ____ the window.', ['in front of', 'behind', 'between'], 'They’re in front of the window.'],
        ['The bookcase is opposite the ____.', ['door', 'bed', 'clock'], 'It’s opposite the door.'],
        ['“between” means:', ['بَيْنَ', 'بِجَانِبِ', 'مُقَابِلَ'], 'between the desk and me.']
      ] },
    { u: 7, t: 'Culture: Cabins · Talking about location', page: 60, ic: '1f3e1',
      read: { t: 'Cabins', p: [
        'Cabins are small houses made from wood. Some people make cabins from logs. There are log cabins in the mountains or the forests in the USA.',
        'This cabin in Serbia isn’t in a forest. It’s on a rock in a river! Wow! People can go fishing from here.',
        'Look at this shepherd’s hut in Britain. Shepherds don’t live here now. People use it for holidays in the country.',
        'This cabin in Thailand is on stilts. People can come here when the river is very high or very low. Some people live in cave houses. Which cabin would you like to visit?',
        'English in action: Oh, no! I can’t find my action figure. Is it behind the sofa? — No, it isn’t. Look behind the armchair. — Good idea. Oh, here it is.'] },
      learn: [
        'cabin = كُوخٌ خَشَبِيٌّ · log = جِذْعُ شَجَرَةٍ · shepherd = رَاعِي الْغَنَمِ · stilts = أَعْمِدَةٌ تَرْفَعُ الْبَيْتَ.',
        'log cabin → the USA · cabin on a rock → Serbia · shepherd’s hut → Britain · cabin on stilts → Thailand.',
        'Talking about location: Is it behind the sofa? — No, it isn’t. Look behind the armchair. — Here it is.',
        'Project: Make a website about unusual houses — Some people live in … The houses are …'
      ],
      acts: [
        { k: 'match', t: 'Cabins around the world · أَصِلُ الْبَلَدَ بِالْكُوخِ', pairs: [['the USA', 'log cabins in the forests'], ['Serbia', 'a cabin on a rock in a river'], ['Britain', 'a shepherd’s hut'], ['Thailand', 'a cabin on stilts']] },
        { k: 'match', t: 'Where is it? · أُرَتِّبُ الْحِوَارَ', pairs: [['1', 'I can’t find my action figure.'], ['2', 'Is it behind the sofa?'], ['3', 'No, it isn’t. Look behind the armchair.'], ['4', 'Good idea. Oh, here it is.']] }
      ],
      quiz: [
        ['Cabins are small houses made from ____.', ['wood', 'glass', 'sand'], 'made from wood.'],
        ['The cabin in Serbia is on a ____.', ['rock in a river', 'mountain', 'farm'], 'It’s on a rock in a river!'],
        ['The cabin in Thailand is on ____.', ['stilts', 'a boat', 'a rock'], 'This cabin in Thailand is on stilts.'],
        ['Who doesn’t live in the hut now?', ['shepherds', 'fishermen', 'farmers'], 'Shepherds don’t live here now.'],
        ['Where is the action figure?', ['behind the armchair', 'behind the sofa', 'under the bed'], 'Look behind the armchair.'],
        ['“Here it is.” means:', ['هَا هُوَ.', 'أَيْنَ هُوَ؟', 'لَيْسَ هُنَا.'], 'Oh, here it is.']
      ] },
    { u: 7, t: 'Phonics: sn, sm, sl, st · Readers: The Red Pencil Case · On the Boat', page: 62, ic: '1f40c',
      read: { t: 'Graded readers: The Red Pencil Case · On the Boat', p: [
        'Tongue twister: The snail and the slug smile in the storm.',
        'The Red Pencil Case: Saif is drawing a picture. But where is his blue pencil? My blue pencil is in my red pencil case. Oh no! I can’t find my red pencil case. Is it behind the cushions or the sofa? — No. This is a book about a snake.',
        'Is your pencil case between the armchairs? — No, it isn’t. This is a puzzle! Let’s put the puzzle in the toy box. Look behind the toy box. — Good idea! Here it is. Thank you! Now Saif has got his red pencil case and he smiles.',
        'On the Boat: Some people live in houses, some in cabins, and some people live on boats. I live on a boat! There’s a small sofa, but there aren’t any armchairs. There are clocks and there is a lamp, but there isn’t a television. There’s a bookcase under the sofa.',
        'There’s a small kitchen on the boat. There’s a cooker. There’s a fridge opposite the cooker and a sink next to the fridge. Listen! Is it a storm? No, it isn’t! There are some ducks in front of the boat. I love living on a boat. It’s fun!'] },
      learn: [
        'sn: snail, snake, snack · sm: smile, small · sl: slug, sleep · st: storm, stop.',
        'Tricky words: find, there.'
      ],
      acts: [
        { k: 'match', t: 'sn, sm, sl or st?', fixed: ['sn', 'sm', 'sl', 'st'], pairs: [['__ail', 'sn'], ['__ile', 'sm'], ['__ug', 'sl'], ['__orm', 'st'], ['__ake', 'sn'], ['__eep', 'sl']] },
        { k: 'match', t: 'On the Boat · أَيْنَ؟', pairs: [['The bookcase is', 'under the sofa.'], ['The fridge is', 'opposite the cooker.'], ['The sink is', 'next to the fridge.'], ['The ducks are', 'in front of the boat.']] }
      ],
      quiz: [
        ['Which word starts with “sn”?', ['snail', 'smile', 'slug'], 's-n-ail.'],
        ['Which word starts with “st”?', ['storm', 'snake', 'small'], 's-t-orm.'],
        ['Where is Saif’s red pencil case?', ['behind the toy box', 'behind the sofa', 'in the bookcase'], 'Look behind the toy box.'],
        ['On the boat, there isn’t a ____.', ['television', 'sofa', 'clock'], 'there isn’t a television.'],
        ['What is the noise on the boat?', ['ducks', 'a storm', 'a train'], 'There are some ducks in front of the boat.'],
        ['The fridge is ____ the cooker.', ['opposite', 'under', 'behind'], 'There’s a fridge opposite the cooker.']
      ] },
    { u: 8, t: 'Zoo animals: Can penguins swim? Yes, they can.', page: 75, ic: '1f427',
      read: { t: 'Chant: We’re at the zoo', p: [
        'We’re at the zoo, you and me. Have a look. What do you see?',
        'There’s a lion! Can lions run? Yes, they can. Oh, what fun!',
        'There’s a giraffe! Can giraffes jump? No, they can’t. I don’t know why.',
        'Can penguins fly? No, they can’t. Can penguins swim? Yes, they can.'] },
      learn: [
        'Zoo animals: lion, panda, bear, camel, giraffe, elephant, crocodile, penguin, eagle, kangaroo.',
        'Can penguins swim? — Yes, they can. · Can giraffes jump? — No, they can’t.',
        'Actions: fly, jump, run, swim, climb trees.'
      ],
      acts: [
        { k: 'match', t: 'Zoo animals · أَصِلُ الْحَيَوَانَ بِاسْمِهِ', pairs: [['🦁', 'lion'], ['🐼', 'panda'], ['🦒', 'giraffe'], ['🐊', 'crocodile'], ['🦅', 'eagle'], ['🦘', 'kangaroo']] },
        { k: 'match', t: 'Can they …? · أُجِيبُ', fixed: ['Yes, they can.', 'No, they can’t.'], pairs: [['Can penguins swim?', 'Yes, they can.'], ['Can penguins fly?', 'No, they can’t.'], ['Can eagles fly?', 'Yes, they can.'], ['Can giraffes jump?', 'No, they can’t.'], ['Can bears climb trees?', 'Yes, they can.']] }
      ],
      quiz: [
        ['Can lions run? — Yes, they ____.', ['can', 'can’t', 'are'], 'Yes, they can.'],
        ['Can penguins fly?', ['No, they can’t.', 'Yes, they can.', 'Yes, they are.'], 'Penguins can swim. They can’t fly.'],
        ['Which animal can jump very well?', ['kangaroo', 'elephant', 'crocodile'], 'Kangaroos can jump.'],
        ['🐪 =', ['camel', 'bear', 'panda'], 'camel = جَمَلٌ.'],
        ['An ____ can fly.', ['eagle', 'elephant', 'panda'], 'eagle = نَسْرٌ.'],
        ['____ giraffes jump?', ['Can', 'Do', 'Is'], 'Can giraffes jump? No, they can’t.']
      ] },
    { u: 8, t: 'Story: A play at the zoo · Eat healthy food', page: 76, ic: '1f981',
      read: { t: 'Story: A play at the zoo', p: [
        'Hello, children. Let’s learn about animals. Let’s do a play. Here are your masks. — Great! I’m ready! Atomic is ready. Polly is ready, too.',
        'Hi! I’m a penguin. Are there any fish? I’m hungry. — Penguins can swim. They can’t fly! They eat fish.',
        'I’m an elephant. I love eating grass. — Elephants can walk and run. They can’t jump. They eat grass.',
        'I’m a bear. I’m hungry. Is there any fruit? — Yes, there is. Bears can climb trees. They can’t fly. They eat fruit and meat.',
        'Atomic is a lion and Polly is a crocodile. Crocodiles can swim. Lions can swim, too! They eat meat. Thanks for helping! — You’re welcome, Mr Ali. Let’s have lunch at the café. — I want sweets! — Eat healthy food, Jack!'] },
      learn: [
        'Value: Eat healthy food · أَخْتَارُ الطَّعَامَ الصِّحِّيَّ بَدَلًا مِنَ الْحَلْوَى.',
        'CLIL (Science): penguins eat fish · elephants eat grass · bears eat fruit and meat · lions and crocodiles eat meat.',
        'mask = قِنَاعٌ · a play = مَسْرَحِيَّةٌ · café = مَقْهًى / مَطْعَمٌ صَغِيرٌ.'
      ],
      acts: [
        { k: 'match', t: 'What do they eat? · مَاذَا تَأْكُلُ؟', pairs: [['penguins', 'fish'], ['elephants', 'grass'], ['bears', 'fruit and meat'], ['lions', 'meat']] },
        { k: 'match', t: 'Can or can’t?', fixed: ['can', 'can’t'], pairs: [['Penguins ____ fly.', 'can’t'], ['Elephants ____ jump.', 'can’t'], ['Bears ____ climb trees.', 'can'], ['Lions ____ swim.', 'can']] },
        { k: 'draw', t: 'Design an animal mask · أُصَمِّمُ قِنَاعَ حَيَوَانٍ' }
      ],
      quiz: [
        ['Penguins eat ____.', ['fish', 'grass', 'fruit'], 'They eat fish.'],
        ['Elephants can’t ____.', ['jump', 'walk', 'run'], 'Elephants can walk and run. They can’t jump.'],
        ['Bears can ____.', ['climb trees', 'fly', 'swim under the sea'], 'Bears can climb trees.'],
        ['Atomic is a ____ in the play.', ['lion', 'penguin', 'bear'], 'Atomic is a lion and Polly is a crocodile.'],
        ['Jack wants ____.', ['sweets', 'fruit', 'fish'], 'I want sweets! — Eat healthy food, Jack!'],
        ['The value of the story:', ['Eat healthy food', 'Have fun', 'Work together'], 'أَخْتَارُ الطَّعَامَ الصِّحِّيَّ.']
      ] },
    { u: 8, t: 'Food: Is there a coconut? Are there any burgers?', page: 78, ic: '1f96d',
      read: { t: 'Song: I’m hungry!', p: [
        'Are there any coconuts? Yes, there are. Yes, there are. Yippee! I’m hungry!',
        'Is there a mango? No, there isn’t. No, there isn’t. Oh, no! I’m hungry!',
        'Are there any burgers? No, there aren’t. No, there aren’t. Oh, no! I’m hungry!',
        'Is there a kiwi? Yes, there is. Yes, there is. Yippee! I’m hungry!'] },
      learn: [
        'Food: coconut, burger, kiwi, grapes, mango, ice lolly.',
        'Is there a coconut? — Yes, there is. / No, there isn’t. (مُفْرَدٌ)',
        'Are there any burgers? — Yes, there are. / No, there aren’t. (جَمْعٌ)'
      ],
      acts: [
        { k: 'match', t: 'Food · أَصِلُ', pairs: [['🥥', 'coconut'], ['🍔', 'burger'], ['🥝', 'kiwi'], ['🍇', 'grapes'], ['🥭', 'mango']] },
        { k: 'match', t: 'Is there … / Are there any …?', fixed: ['Is there', 'Are there any'], pairs: [['____ a mango?', 'Is there'], ['____ burgers?', 'Are there any'], ['____ a kiwi?', 'Is there'], ['____ ice lollies?', 'Are there any']] },
        { k: 'pick', t: 'What would you like in your café? · مَاذَا أُرِيدُ فِي مَقْهَايَ؟', items: [['🥥', 'coconut'], ['🍔', 'burger'], ['🥝', 'kiwi'], ['🍇', 'grapes'], ['🥭', 'mango'], ['🍦', 'ice lolly']] }
      ],
      quiz: [
        ['____ there a mango?', ['Is', 'Are', 'Do'], 'مُفْرَدٌ → Is there.'],
        ['Are there any burgers? — No, there ____.', ['aren’t', 'isn’t', 'don’t'], 'No, there aren’t.'],
        ['Is there a kiwi? — Yes, there ____.', ['is', 'are', 'has'], 'Yes, there is.'],
        ['Are there ____ coconuts?', ['any', 'a', 'an'], 'Are there any …?'],
        ['🍇 =', ['grapes', 'kiwi', 'mango'], 'grapes = عِنَبٌ.'],
        ['“I’m hungry!” means:', ['أَنَا جَائِعٌ!', 'أَنَا عَطْشَانُ!', 'أَنَا مُتْعَبٌ!'], 'hungry = جَائِعٌ.']
      ] },
    { u: 8, t: 'Culture: Wild animals in Oman · Talking about feelings', page: 80, ic: '1f422',
      read: { t: 'Wild animals in Oman', p: [
        'A lot of Oman is desert, but many beautiful animals live here.',
        'Many beautiful green turtles visit Oman’s beaches. Turtles can swim to the Ras Al Jinz Reserve and lay eggs in its soft sand.',
        'Another rare animal is the Arabian oryx. You can see these in The Wildlife Reserve.',
        'The rare Arabian leopard lives in the Jabal Samhan Reserve. There are only about 250 of these amazing animals. They can find things to eat in the mountains here, such as the Arabian gazelle.',
        'English in action: I’m thirsty. — Would you like some orange juice? — Yes, please. — Would you like a burger, too? — No, thanks. I’m not hungry.'] },
      learn: [
        'green turtle (السُّلَحْفَاةُ الْخَضْرَاءُ) → Ras Al Jinz Reserve · Arabian oryx (الْمَهَا الْعَرَبِيُّ) → The Wildlife Reserve · Arabian leopard (النَّمِرُ الْعَرَبِيُّ) → Jabal Samhan Reserve.',
        'بَقِيَ نَحْوُ 250 نَمِرًا عَرَبِيًّا فَقَطْ؛ لِذَلِكَ نَحْمِي الْحَيَوَانَاتِ النَّادِرَةَ.',
        'Talking about feelings: I’m thirsty. (عَطْشَانُ) · I’m hungry. (جَائِعٌ) — Would you like …? — Yes, please. / No, thanks.',
        'Project: Make a brochure — This animal lives in … It eats …'
      ],
      acts: [
        { k: 'match', t: 'Wild animals in Oman · أَيْنَ تَعِيشُ؟', pairs: [['green turtles', 'Ras Al Jinz Reserve'], ['Arabian oryx', 'The Wildlife Reserve'], ['Arabian leopard', 'Jabal Samhan Reserve']] },
        { k: 'match', t: 'Would you like …? · أُجِيبُ', pairs: [['I’m thirsty.', 'Would you like some orange juice?'], ['I’m hungry.', 'Would you like a burger?'], ['Would you like an apple? (I’m not hungry.)', 'No, thanks.'], ['Would you like some water? (I’m thirsty.)', 'Yes, please.']] }
      ],
      quiz: [
        ['Where do green turtles lay eggs?', ['Ras Al Jinz Reserve', 'Jabal Samhan', 'the zoo'], 'in its soft sand.'],
        ['The rare Arabian leopard lives in:', ['Jabal Samhan Reserve', 'Ras Al Jinz', 'Muscat'], 'The rare Arabian leopard lives in the Jabal Samhan Reserve.'],
        ['There are only about ____ Arabian leopards.', ['250', '25', '2,500'], 'about 250 of these amazing animals.'],
        ['The Arabian ____ is another rare animal.', ['oryx', 'penguin', 'kangaroo'], 'Another rare animal is the Arabian oryx.'],
        ['“I’m thirsty.” means:', ['أَنَا عَطْشَانُ.', 'أَنَا جَائِعٌ.', 'أَنَا سَعِيدٌ.'], 'thirsty = عَطْشَانُ.'],
        ['Would you like a burger? — No, ____. I’m not hungry.', ['thanks', 'please', 'sorry'], 'No, thanks.']
      ] },
    { u: 8, t: 'Phonics: ng, nk · Readers: Can Kangaroos Jump? · A Fancy Drink', page: 82, ic: '1f418',
      read: { t: 'Graded readers: Can Kangaroos Jump? · A Fancy Drink', p: [
        'Tongue twister: The king has got a ring and a pink drink.',
        'Can Kangaroos Jump?: The animals are listening to music. Can elephants stamp? Yes, they can! Can penguins dance? Yes, they can! Can giraffes stretch? Yes, they can! Can lions roller-skate? No, they can’t! But they can sing.',
        'Can kangaroos jump? Yes, they can! Five kangaroos are jumping. Oh no! This kangaroo can’t jump. Kangaroo’s foot hurts! Penguin has got an idea. Penguin helps Kangaroo. One, two, three, four, five … jump! Let’s stamp, dance, stretch, sing and jump.',
        'A Fancy Drink: Raya has got a fancy drink in a glass jug. It’s a drink for a king! Would you like a drink too, Younis? — Yes, please, Raya! I’m thirsty. Is there a mango? Yes, there is. Is there a coconut? No, there isn’t.',
        'There are four fruits in Raya’s fancy drink: a mango, two bananas, an apple and a lime. Are there any grapes? No, there aren’t. Younis wants to make a drink, too. He’s got a mango, two kiwis, some grapes and an orange. Thanks for helping, Raya. — You’re welcome!'] },
      learn: [
        'ng: king, ring, sing, long.',
        'nk: pink, drink, think, sink.',
        'Tricky words: one, two.'
      ],
      acts: [
        { k: 'match', t: 'ng or nk?', fixed: ['ng', 'nk'], pairs: [['ki__', 'ng'], ['pi__', 'nk'], ['ri__', 'ng'], ['dri__', 'nk'], ['thi__', 'nk'], ['lo__', 'ng']] },
        { k: 'match', t: 'Can Kangaroos Jump? · مَاذَا تَفْعَلُ؟', pairs: [['elephants', 'stamp'], ['penguins', 'dance'], ['giraffes', 'stretch'], ['lions', 'sing']] }
      ],
      quiz: [
        ['Which word ends with “nk”?', ['drink', 'king', 'ring'], 'dri-nk.'],
        ['Which word ends with “ng”?', ['sing', 'pink', 'think'], 'si-ng.'],
        ['Why can’t one kangaroo jump?', ['Its foot hurts.', 'It is sleeping.', 'It is hungry.'], 'Kangaroo’s foot hurts!'],
        ['Who helps Kangaroo?', ['Penguin', 'Lion', 'Giraffe'], 'Penguin helps Kangaroo.'],
        ['Is there a coconut in Raya’s drink?', ['No, there isn’t.', 'Yes, there is.', 'Yes, there are.'], 'a mango, two bananas, an apple and a lime.'],
        ['Can lions roller-skate?', ['No, they can’t.', 'Yes, they can.', 'Yes, they are.'], 'But they can sing.']
      ] },
    { u: 8, t: 'Atomic’s Learning Club 4: I was at the park · Social Studies: Places in town', page: 94, ic: '1f3ea',
      read: { t: 'Chant: Fun places to go · Places in town', p: [
        'Hey! Look! There’s Rawan! She was at the bookshop. She wasn’t at the bank. Hey! Look! There’s Hazim! He was at the department store. He wasn’t at the park.',
        'Hey! Look! There’s me! I was at the restaurant. I wasn’t at the bakery. Fun, fun places to go, in town, yesterday.',
        'You can buy lots of food at a supermarket and you can buy bread and cakes from a bakery. Sometimes, people go to a restaurant. You can eat lovely meals there.',
        'Sometimes people get ill, so you can visit a chemist for some medicine. You can also send parcels at a post office. A department store sells tables, chairs, plates, bowls and many other things.',
        'You can buy books at a bookshop. How can you pay for these things? You can go to a bank and get some money. — This is the bookshop. We can buy books here.'] },
      learn: [
        'Places in town: chemist, supermarket, bookshop, park, restaurant, bank, post office, department store, bakery, cinema.',
        'yesterday (أَمْسِ) ↔ today (الْيَوْمَ).',
        'I / He / She was at the park yesterday. · I / He / She wasn’t at the bank yesterday. (was = كَانَ · wasn’t = لَمْ يَكُنْ)'
      ],
      acts: [
        { k: 'match', t: 'What can you do there? · مَاذَا أَفْعَلُ هُنَاكَ؟', pairs: [['bakery', 'buy bread and cakes'], ['chemist', 'buy medicine'], ['post office', 'send a parcel'], ['bank', 'get some money'], ['cinema', 'watch films'], ['park', 'play games and have a picnic']] },
        { k: 'match', t: 'The chant · أَيْنَ كَانَ؟', pairs: [['Rawan was at the', 'bookshop.'], ['Hazim was at the', 'department store.'], ['I was at the', 'restaurant.']] },
        { k: 'draw', t: 'Draw a map of your town · أَرْسُمُ خَرِيطَةَ مَدِينَتِي' }
      ],
      quiz: [
        ['She ____ at the bookshop yesterday.', ['was', 'were', 'is'], 'She was at the bookshop.'],
        ['He ____ at the park. (no)', ['wasn’t', 'weren’t', 'isn’t'], 'He wasn’t at the park.'],
        ['You can buy medicine at a ____.', ['chemist', 'bakery', 'bank'], 'visit a chemist for some medicine.'],
        ['You can send a parcel at a ____.', ['post office', 'cinema', 'park'], 'send parcels at a post office.'],
        ['Where can you watch films?', ['at the cinema', 'at the bank', 'at the chemist'], 'cinema = سِينَمَا.'],
        ['“yesterday” means:', ['أَمْسِ', 'الْيَوْمَ', 'غَدًا'], 'In town, yesterday.']
      ] },

  ];

  /* المعرّف حسب الكتاب ورقم الدرس داخله (a = 3A، b = 3B) */
  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g03-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g03/english'] = {
    grade: 3, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Team Together Oman — Class Book 3A & 3B, Activity Book 3A & 3B (Grade 3) — وِزَارَةُ التَّرْبِيَةِ وَالتَّعْلِيمِ، سَلْطَنَةُ عُمَانَ'
  };
})();
