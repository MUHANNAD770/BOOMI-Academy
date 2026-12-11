/* src/grades/g01-english.js — الصف الأول · اللغة الإنجليزية «Team Together Oman 1A / 1B»
   المصدر: كتابا الطالب Class Book 1A و1B وكتابا Sounds and Spelling 1A و1B، وزارة التربية والتعليم – سلطنة عُمان.
   المفردات والتراكيب والقيم والمشاريع كما في الكتب (ملاحظات النقل: tools/grades/g01/english/notes-1a-1b.md).
   قصص الوحدات ١–٦ في الكتاب صور بلا نص مطبوع (صوت فقط)؛ لذلك نصوص «read» فيها قراءة قصيرة مبنية على
   مفردات الوحدة وتراكيبها ووصف صور القصة، أما قصتا الوحدتين ٧ و٨ فمنقولتان من فقاعات الكلام في الكتاب.
   «Meg's Learning Club» دُمج درسًا أخيرًا في الوحدة التي يليها في الكتاب.
   المعرّف = g01-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick (اختيار حر) · match (مطابقة) · order (ترتيب كلمات) · draw (رسم وكتابة) */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Family and friends · الْأُسْرَةُ وَالْأَصْدِقَاءُ', ic: '1f44b', page: 10,
      ask: 'How do I say hello and my name? Who is in my family?',
      goals: ['أُحَيِّي وَأُعَرِّفُ بِنَفْسِي: Hello! My name’s … / I’m …', 'أُعَرِّفُ بِغَيْرِي: Who’s this? This is my …', 'أُسَمِّي: boy, girl, friend, cat, mum, dad, brother, sister.', 'أَنْطِقُ أَصْوَاتَ الْحُرُوفِ: s a t p n.'],
      concepts: ['greetings', 'family', 'letter sounds'],
      skills: ['listening', 'speaking', 'phonics'],
      values: ['Be helpful · أَكُونُ مُسَاعِدًا'] },
    { n: 2, sem: 1, bk: 'a', t: 'My school bag · حَقِيبَتِي الْمَدْرَسِيَّةُ', ic: '1f392', page: 20,
      ask: 'What have I got in my school bag?',
      goals: ['أُسَمِّي أَدَوَاتِي: bag, pen, eraser, ruler, book, crayon, pencil, pencil case.', 'أَقُولُ مَا عِنْدِي وَمَا لَيْسَ عِنْدِي: I’ve got … / I haven’t got …', 'أَعُدُّ مِنْ 1 إِلَى 6 وَأُسَمِّي سِتَّةَ أَلْوَانٍ.', 'أَنْطِقُ أَصْوَاتَ الْحُرُوفِ: i m h c r.'],
      concepts: ['school things', 'numbers 1–6', 'colours'],
      skills: ['speaking', 'counting', 'phonics'],
      values: ['Look after your things · أُحَافِظُ عَلَى أَشْيَائِي'] },
    { n: 3, sem: 1, bk: 'a', t: 'Our classroom · صَفُّنَا', ic: '1f3eb', page: 32,
      ask: 'What’s in our classroom? Where is it?',
      goals: ['أُسَمِّي: door, teacher, whiteboard, window, chair, desk, floor, wall.', 'أَسْأَلُ وَأُجِيبُ: What’s this? It’s a …', 'أَصِفُ الْمَكَانَ: in / on / under.', 'أَنْطِقُ أَصْوَاتَ الْحُرُوفِ: o g b.'],
      concepts: ['classroom', 'prepositions'],
      skills: ['speaking', 'listening', 'phonics'],
      values: ['Be tidy · أَكُونُ مُرَتَّبًا'] },
    { n: 4, sem: 1, bk: 'a', t: 'My favourite toy · لُعْبَتِي الْمُفَضَّلَةُ', ic: '1f9f8', page: 40,
      ask: 'What’s your favourite toy? What colour is it?',
      goals: ['أُسَمِّي: ball, car, robot, teddy, doll, plane, train, yo-yo.', 'أَسْأَلُ عَنِ اللَّوْنِ: What colour is it? It’s …', 'أَقُولُ لُعْبَتِي الْمُفَضَّلَةَ: It’s my …', 'أُسَمِّي الْأَشْكَالَ: square, circle, triangle, rectangle.', 'أَنْطِقُ أَصْوَاتَ الْحُرُوفِ: d l v.'],
      concepts: ['toys', 'colours', 'shapes'],
      skills: ['speaking', 'describing', 'phonics'],
      values: ['Share · أُشَارِكُ غَيْرِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'My body · جِسْمِي', ic: '1f4aa', page: 10,
      ask: 'What has he got? What has she got?',
      goals: ['أُسَمِّي: head, body, arms, legs, face, hair, hands, feet.', 'أَصِفُ: He’s got … / She’s got …', 'أَنْفِي: He hasn’t got … / She hasn’t got …'],
      concepts: ['body parts', 'he / she'],
      skills: ['describing', 'listening'],
      values: ['Be safe · أُحَافِظُ عَلَى سَلَامَتِي'] },
    { n: 6, sem: 2, bk: 'b', t: 'My blue jacket · سُتْرَتِي الزَّرْقَاءُ', ic: '1f9e5', page: 18,
      ask: 'What are you wearing? Where’s my jacket?',
      goals: ['أُسَمِّي: jacket, sandals, skirt, T-shirt, dishdasha, dress, hat, socks.', 'أَسْأَلُ عَنِ الْمَكَانِ: Where’s my …? It’s on the …', 'أَصِفُ مَلَابِسِي: I’m wearing …', 'أُسَمِّي أَيَّامَ الْأُسْبُوعِ وَأَعْمَالِي الْيَوْمِيَّةَ.'],
      concepts: ['clothes', 'days of the week', 'daily routine'],
      skills: ['speaking', 'describing'],
      values: ['Be on time · أُحَافِظُ عَلَى الْمَوْعِدِ'] },
    { n: 7, sem: 2, bk: 'b', t: 'They’re tigers · إِنَّهَا نُمُورٌ', ic: '1f42f', page: 30,
      ask: 'What are these animals? Are they big or small?',
      goals: ['أُسَمِّي: hippo, zebra, tiger, monkey, frog, lizard, snake, spider.', 'أَسْأَلُ وَأُجِيبُ عَنِ الْجَمْعِ: What are these? They’re …', 'أَصِفُ الْحَجْمَ: They’re big / small.'],
      concepts: ['animals', 'plurals', 'big / small'],
      skills: ['speaking', 'describing'],
      values: ['Be kind to animals · أَرْفُقُ بِالْحَيَوَانِ'] },
    { n: 8, sem: 2, bk: 'b', t: 'I like cakes · أُحِبُّ الْكَعْكَ', ic: '1f34e', page: 38,
      ask: 'What do you like? What don’t you like?',
      goals: ['أُسَمِّي: apples, cakes, lemonade, lemons, carrots, grapes, juice, sweets.', 'أُعَبِّرُ: I like … / I don’t like … / I like … and …', 'أَعُدُّ مِنْ 1 إِلَى 12 وَأَقُولُ السَّاعَةَ: It’s … o’clock.'],
      concepts: ['food', 'likes and dislikes', 'time'],
      skills: ['speaking', 'telling the time'],
      values: ['Be polite · أَكُونُ مُهَذَّبًا'] }
  ];

  /* q: [السؤال، [الإجابة الصحيحة أولًا ثم المشتّتات]، التعليل] — تُخلط الخيارات عند العرض */
  const L = [
    /* ============ Class Book 1A · Welcome + Unit 1 ============ */
    { u: 1, t: 'Hello! · مَرْحَبًا', page: 10, ic: '1f44b',
      read: { t: 'Hello!', p: [
        'Hello! I’m Lily.',
        'Hi! My name’s Sami.',
        'Hello, Fatma! Hello, Meg!',
        'Hi, Jack! Hi, Tom!'] },
      learn: [
        'Hello! = Hi! = مَرْحَبًا.',
        'أُعَرِّفُ بِنَفْسِي: I’m Lily. = My name’s Lily. (اسْمِي لِيلِي)',
        'شَخْصِيَّاتُ الْكِتَابِ: Fatma, Lily, Meg, Jack, Sami, Tom.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Put the words in order · أُرَتِّبُ الْكَلِمَاتِ', items: [
          ['أُعَرِّفُ بِنَفْسِي', 'My|name’s|Sami', 'My name’s Sami'],
          ['أُحَيِّي', 'Hello|I’m|Lily', 'Hello I’m Lily']] },
        { k: 'draw', t: 'Draw yourself and write: I’m … · أَرْسُمُ نَفْسِي وَأَكْتُبُ اسْمِي' }
      ],
      quiz: [
        ['مَا مَعْنَى «Hello»؟', ['مَرْحَبًا', 'شُكْرًا', 'مَعَ السَّلَامَةِ'], 'Hello = مَرْحَبًا.'],
        ['«Hi!» means:', ['Hello!', 'Goodbye!', 'Thank you!'], 'Hi! = Hello!'],
        ['Complete: My ____ ’s Sami.', ['name', 'bag', 'cat'], 'My name’s Sami.'],
        ['كَيْفَ أَقُولُ «أَنَا لِيلِي»؟', ['I’m Lily.', 'This is Lily.', 'Hello, Lily.'], 'I’m = أَنَا.'],
        ['Which is a name?', ['Fatma', 'bag', 'red'], 'Fatma is a girl’s name.'],
        ['What’s your name? — ____', ['My name’s Tom.', 'It’s a pen.', 'I’m six.'], 'نُجِيبُ عَنِ الِاسْمِ بِـ My name’s …']
      ] },
    { u: 1, t: 'Family and friends: boy, girl, friend, cat', page: 12, ic: '1f9d2',
      read: { t: 'My friend', p: [
        'Hello! What’s your name?',
        'My name’s Mazin. I’m a boy.',
        'This is Lily. She’s a girl. She’s my friend.',
        'Look! A cat!'] },
      learn: [
        'boy = وَلَدٌ · girl = بِنْتٌ · friend = صَدِيقٌ · cat = قِطَّةٌ.',
        'What’s your name? = مَا اسْمُكَ؟',
        'My name’s … / I’m … = اسْمِي … / أَنَا …'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ الْكَلِمَةَ بِمَعْنَاهَا', pairs: [
          ['boy', 'وَلَدٌ'], ['girl', 'بِنْتٌ'], ['friend', 'صَدِيقٌ'], ['cat', 'قِطَّةٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['سُؤَالٌ', 'What’s|your|name', 'What’s your name'],
          ['جَوَابٌ', 'My|name’s|Mazin', 'My name’s Mazin']] }
      ],
      quiz: [
        ['«girl» means:', ['بِنْتٌ', 'وَلَدٌ', 'قِطَّةٌ'], 'girl = بِنْتٌ.'],
        ['«boy» means:', ['وَلَدٌ', 'صَدِيقٌ', 'أَخٌ'], 'boy = وَلَدٌ.'],
        ['Which is an animal?', ['cat', 'friend', 'girl'], 'A cat is an animal.'],
        ['What’s your ____?', ['name', 'cat', 'friend'], 'What’s your name?'],
        ['Lily is my ____. (صَدِيقَتِي)', ['friend', 'boy', 'cat'], 'friend = صَدِيقٌ.'],
        ['Mazin is a ____.', ['boy', 'girl', 'cat'], 'مَازِنٌ وَلَدٌ.']
      ] },
    { u: 1, t: 'Story: My family · Be helpful', page: 14, ic: '2764-fe0f',
      read: { t: 'Mazin’s family', p: [
        'Who’s this? This is my mum.',
        'Who’s this? This is my dad.',
        'This is my brother. This is my sister.',
        'Mazin helps his mum. He’s helpful!'] },
      learn: [
        'mum = أُمٌّ · dad = أَبٌ · brother = أَخٌ · sister = أُخْتٌ.',
        'Who’s this? = مَنْ هَذَا؟ · This is my … = هَذَا … ـي.',
        'فِي صُوَرِ الْقِصَّةِ: يَزُورُ مَازِنٌ وَأُسْرَتُهُ الْأَصْدِقَاءَ، وَيُسَاعِدُ أُمَّهُ فِي حَمْلِ الطَّعَامِ، وَيَأْكُلُونَ مَعًا فِي الْحَدِيقَةِ.',
        'Value: Be helpful · أُسَاعِدُ أُسْرَتِي. Project: Finger puppets · دُمَى الْأَصَابِعِ.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['mum', 'أُمٌّ'], ['dad', 'أَبٌ'], ['brother', 'أَخٌ'], ['sister', 'أُخْتٌ']] },
        { k: 'pick', t: 'How can I be helpful? · كَيْفَ أُسَاعِدُ؟', items: [['🍽️', 'I help my mum.'], ['🧹', 'I tidy my room.'], ['🎒', 'I carry my bag.'], ['🌱', 'I water the plants.']] },
        { k: 'draw', t: 'Draw your family and say: This is my … · أَرْسُمُ أُسْرَتِي' }
      ],
      quiz: [
        ['«sister» means:', ['أُخْتٌ', 'أَخٌ', 'أُمٌّ'], 'sister = أُخْتٌ.'],
        ['«dad» means:', ['أَبٌ', 'أَخٌ', 'صَدِيقٌ'], 'dad = أَبٌ.'],
        ['Who’s this? — ____ my brother.', ['This is', 'I’m', 'My name’s'], 'Who’s this? This is my brother.'],
        ['كَيْفَ أَسْأَلُ «مَنْ هَذَا؟»', ['Who’s this?', 'What’s your name?', 'How old are you?'], 'Who’s this? = مَنْ هَذَا؟'],
        ['The value of the story is:', ['Be helpful', 'Be tidy', 'Share'], 'قِيمَةُ الْوَحْدَةِ الْأُولَى: Be helpful.'],
        ['Which word is a family word?', ['mum', 'cat', 'friend'], 'mum is in my family.']
      ] },
    { u: 1, t: 'Sounds: s a t p n', page: 16, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        's — sun, sit, six',
        'a — ant, apple, axe',
        't — tiger, tree, teddy',
        'p — pin, pen, pot',
        'n — nose, net, nest',
        't-a-p → tap · p-a-t → pat · s-a-t → sat'] },
      learn: [
        'لِكُلِّ حَرْفٍ صَوْتٌ: s /s/ كَالسِّينِ، a /a/ كَالْفَتْحَةِ، t /t/ كَالتَّاءِ، p /p/، n /n/ كَالنُّونِ.',
        'أَدْمِجُ الْأَصْوَاتِ لِأَقْرَأَ: t + a + p = tap.',
        'Project: Finger puppets — أَصْنَعُ دُمًى لِأَصَابِعِي وَأُعَرِّفُ بِهَا: Hello! I’m …'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound? · الصَّوْتُ الْأَوَّلُ', pairs: [
          ['sun', 's'], ['ant', 'a'], ['tiger', 't'], ['pen', 'p'], ['nose', 'n']], fixed: ['s', 'a', 't', 'p', 'n'] },
        { k: 'order', words: 1, t: 'Blend the sounds · أَدْمِجُ الْأَصْوَاتَ', items: [
          ['tap', 't|a|p', 'tap'], ['pat', 'p|a|t', 'pat'], ['sat', 's|a|t', 'sat']] }
      ],
      quiz: [
        ['«sun» starts with:', ['s', 't', 'n'], 'sun → /s/.'],
        ['«pen» starts with:', ['p', 'a', 's'], 'pen → /p/.'],
        ['«nose» starts with:', ['n', 'p', 't'], 'nose → /n/.'],
        ['t + a + p =', ['tap', 'pat', 'sat'], 't-a-p → tap.'],
        ['«apple» starts with:', ['a', 's', 'n'], 'apple → /a/.'],
        ['Which word starts with t?', ['tree', 'pin', 'six'], 'tree → /t/.']
      ] },

    /* ============ Class Book 1A · Unit 2 + Learning Club 1 ============ */
    { u: 2, t: 'My school bag: I’ve got …', page: 20, ic: '1f392',
      read: { t: 'My school bag', p: [
        'Look! It’s my school bag.',
        'I’ve got a pen.',
        'I’ve got an eraser.',
        'I’ve got a ruler.'] },
      learn: [
        'bag = حَقِيبَةٌ · pen = قَلَمُ حِبْرٍ · eraser = مِمْحَاةٌ · ruler = مِسْطَرَةٌ.',
        'I’ve got … = عِنْدِي …',
        'نَقُولُ an قَبْلَ الْكَلِمَةِ الَّتِي تَبْدَأُ بِصَوْتِ حَرْفِ عِلَّةٍ: an eraser، وَنَقُولُ a فِي غَيْرِهَا: a pen.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['bag', 'حَقِيبَةٌ'], ['pen', 'قَلَمُ حِبْرٍ'], ['eraser', 'مِمْحَاةٌ'], ['ruler', 'مِسْطَرَةٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['عِنْدِي قَلَمٌ', 'I’ve|got|a|pen', 'I’ve got a pen'],
          ['عِنْدِي مِمْحَاةٌ', 'I’ve|got|an|eraser', 'I’ve got an eraser']] }
      ],
      quiz: [
        ['«ruler» means:', ['مِسْطَرَةٌ', 'مِمْحَاةٌ', 'حَقِيبَةٌ'], 'ruler = مِسْطَرَةٌ.'],
        ['«eraser» means:', ['مِمْحَاةٌ', 'قَلَمٌ', 'كِتَابٌ'], 'eraser = مِمْحَاةٌ.'],
        ['I’ve ____ a bag.', ['got', 'name', 'this'], 'I’ve got a bag.'],
        ['I’ve got ____ eraser.', ['an', 'a', 'my'], 'an eraser (e صَوْتُ عِلَّةٍ).'],
        ['«I’ve got» means:', ['عِنْدِي', 'هَذَا', 'اسْمِي'], 'I’ve got = عِنْدِي.'],
        ['Which one is in my school bag?', ['pen', 'cat', 'sister'], 'The pen is a school thing.']
      ] },
    { u: 2, t: 'Story: I haven’t got … · Look after your things', page: 22, ic: '1f58d-fe0f',
      read: { t: 'Lily’s pencil case', p: [
        'I’ve got a book. I’ve got a crayon.',
        'Oh no! I haven’t got my pencil case!',
        'Lily runs and finds her pencil case.',
        'Look after your things!'] },
      learn: [
        'book = كِتَابٌ · crayon = قَلَمُ تَلْوِينٍ · pencil = قَلَمُ رَصَاصٍ · pencil case = مِقْلَمَةٌ.',
        'I haven’t got … = لَيْسَ عِنْدِي …',
        'فِي صُوَرِ الْقِصَّةِ: تَذْهَبُ لِيلِي إِلَى الْمَدْرَسَةِ، وَفِي الصَّفِّ تَنْسَى مِقْلَمَتَهَا، فَتَرْكُضُ لِتُحْضِرَهَا.',
        'Value: Look after your things · أُحَافِظُ عَلَى أَشْيَائِي. Project: A school bag.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['book', 'كِتَابٌ'], ['crayon', 'قَلَمُ تَلْوِينٍ'], ['pencil', 'قَلَمُ رَصَاصٍ'], ['pencil case', 'مِقْلَمَةٌ']] },
        { k: 'match', t: 'I’ve got / I haven’t got', pairs: [
          ['✅ 📕', 'I’ve got a book.'], ['❌ ✏️', 'I haven’t got a pencil.'], ['✅ 🖍️', 'I’ve got a crayon.']] },
        { k: 'pick', t: 'I look after my things · أُحَافِظُ عَلَى أَشْيَائِي', items: [['🎒', 'I put my things in my bag.'], ['✏️', 'I write my name on my book.'], ['🧹', 'I keep my desk clean.']] }
      ],
      quiz: [
        ['«pencil case» means:', ['مِقْلَمَةٌ', 'مِسْطَرَةٌ', 'كِتَابٌ'], 'pencil case = مِقْلَمَةٌ.'],
        ['«crayon» means:', ['قَلَمُ تَلْوِينٍ', 'قَلَمُ حِبْرٍ', 'مِمْحَاةٌ'], 'crayon = قَلَمُ تَلْوِينٍ.'],
        ['«I haven’t got» means:', ['لَيْسَ عِنْدِي', 'عِنْدِي', 'هَذَا'], 'haven’t = لَيْسَ.'],
        ['I ____ got a pencil. ❌', ['haven’t', '’ve', 'am'], 'I haven’t got a pencil.'],
        ['What did Lily forget?', ['her pencil case', 'her cat', 'her dad'], 'نَسِيَتْ لِيلِي مِقْلَمَتَهَا.'],
        ['The value is:', ['Look after your things', 'Be on time', 'Be safe'], 'قِيمَةُ الْوَحْدَةِ الثَّانِيَةِ: Look after your things.']
      ] },
    { u: 2, t: 'Sounds: i m h c r', page: 24, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'i — in, igloo, insect',
        'm — mug, mouse, map, moon',
        'h — horse, hen, house, hot',
        'c — cat, cap, cut',
        'r — rug, run, red, rabbit',
        'p-i-n → pin · m-a-p → map · h-a-t → hat · c-a-t → cat'] },
      learn: [
        'i /i/ كَالْكَسْرَةِ، m /m/ كَالْمِيمِ، h /h/ كَالْهَاءِ، c /k/ كَالْكَافِ، r /r/ كَالرَّاءِ.',
        'أَدْمِجُ: c + a + t = cat.'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound?', pairs: [
          ['igloo', 'i'], ['mouse', 'm'], ['horse', 'h'], ['cap', 'c'], ['rabbit', 'r']], fixed: ['i', 'm', 'h', 'c', 'r'] },
        { k: 'order', words: 1, t: 'Blend the sounds', items: [
          ['cat', 'c|a|t', 'cat'], ['map', 'm|a|p', 'map'], ['hat', 'h|a|t', 'hat'], ['pin', 'p|i|n', 'pin']] }
      ],
      quiz: [
        ['«moon» starts with:', ['m', 'n', 'h'], 'moon → /m/.'],
        ['«hen» starts with:', ['h', 'm', 'r'], 'hen → /h/.'],
        ['«red» starts with:', ['r', 'c', 'i'], 'red → /r/.'],
        ['c + a + t =', ['cat', 'cap', 'hat'], 'c-a-t → cat.'],
        ['«insect» starts with:', ['i', 'a', 's'], 'insect → /i/.'],
        ['Which word starts with c?', ['cup', 'map', 'run'], 'cup → /k/.']
      ] },
    { u: 2, t: 'Meg’s Learning Club 1: Numbers 1–6 and colours', page: 28, ic: '1f522',
      read: { t: 'Count and colour', p: [
        'one, two, three, four, five, six',
        'red, yellow, blue, green, orange, brown',
        'How old are you? I’m six.',
        'A red bag. Six bags.'] },
      learn: [
        '1 one · 2 two · 3 three · 4 four · 5 five · 6 six.',
        'red أَحْمَرُ · yellow أَصْفَرُ · blue أَزْرَقُ · green أَخْضَرُ · orange بُرْتُقَالِيٌّ · brown بُنِّيٌّ.',
        'How old are you? = كَمْ عُمُرُكَ؟ — I’m six. = عُمُرِي سِتُّ سَنَوَاتٍ.',
        'نَقُولُ لِلْوَاحِدِ: a bag، وَلِلْأَكْثَرِ نُضِيفُ s: six bags.'
      ],
      acts: [
        { k: 'match', t: 'Match the number · أَصِلُ الْعَدَدَ', pairs: [
          ['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five'], ['6', 'six']] },
        { k: 'match', t: 'Match the colour · أَصِلُ اللَّوْنَ', pairs: [
          ['🔴', 'red'], ['🟡', 'yellow'], ['🔵', 'blue'], ['🟢', 'green'], ['🟠', 'orange'], ['🟤', 'brown']] },
        { k: 'draw', t: 'Make a colours board: draw six things and colour them · لَوْحَةُ الْأَلْوَانِ' }
      ],
      quiz: [
        ['«four» =', ['4', '5', '3'], 'four = 4.'],
        ['What comes after five?', ['six', 'four', 'three'], 'five, six.'],
        ['«green» means:', ['أَخْضَرُ', 'أَزْرَقُ', 'أَصْفَرُ'], 'green = أَخْضَرُ.'],
        ['How old are you? — ____', ['I’m six.', 'It’s red.', 'This is my dad.'], 'نُجِيبُ عَنِ الْعُمُرِ: I’m six.'],
        ['A banana is ____.', ['yellow', 'blue', 'brown'], 'The banana is yellow.'],
        ['Six ____.', ['bags', 'bag', 'a bag'], 'لِلْجَمْعِ نُضِيفُ s: six bags.']
      ] },

    /* ============ Class Book 1A · Unit 3 ============ */
    { u: 3, t: 'Our classroom: What’s this?', page: 32, ic: '1f6aa',
      read: { t: 'Our classroom', p: [
        'What’s this? It’s a door.',
        'What’s this? It’s a window.',
        'What’s this? It’s a whiteboard.',
        'This is my teacher. Hello, teacher!'] },
      learn: [
        'door = بَابٌ · window = نَافِذَةٌ · whiteboard = سَبُّورَةٌ بَيْضَاءُ · teacher = مُعَلِّمٌ.',
        'What’s this? = مَا هَذَا؟ — It’s a … = إِنَّهُ …'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['door', 'بَابٌ'], ['window', 'نَافِذَةٌ'], ['whiteboard', 'سَبُّورَةٌ'], ['teacher', 'مُعَلِّمٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['سُؤَالٌ', 'What’s|this', 'What’s this'],
          ['جَوَابٌ', 'It’s|a|door', 'It’s a door']] }
      ],
      quiz: [
        ['«window» means:', ['نَافِذَةٌ', 'بَابٌ', 'جِدَارٌ'], 'window = نَافِذَةٌ.'],
        ['«teacher» means:', ['مُعَلِّمٌ', 'طَالِبٌ', 'أَبٌ'], 'teacher = مُعَلِّمٌ.'],
        ['What’s this? — ____', ['It’s a door.', 'I’m six.', 'My name’s Tom.'], 'نُجِيبُ: It’s a …'],
        ['«What’s this?» means:', ['مَا هَذَا؟', 'مَنْ هَذَا؟', 'كَمْ عُمُرُكَ؟'], 'What = مَا.'],
        ['We write on the ____.', ['whiteboard', 'door', 'window'], 'نَكْتُبُ عَلَى السَّبُّورَةِ.'],
        ['It’s ____ window.', ['a', 'an', 'six'], 'a window.']
      ] },
    { u: 3, t: 'Story: in, on, under · Be tidy', page: 34, ic: '1fa91',
      read: { t: 'Where’s the cat?', p: [
        'The book is on the desk.',
        'The crayons are in the bag.',
        'The cat is under the chair!',
        'Let’s tidy the classroom. Be tidy!'] },
      learn: [
        'chair = كُرْسِيٌّ · desk = مَكْتَبٌ (طَاوِلَةٌ) · floor = أَرْضِيَّةٌ · wall = جِدَارٌ.',
        'in = فِي (دَاخِلَ) · on = عَلَى · under = تَحْتَ.',
        'فِي صُوَرِ الْقِصَّةِ: يَبْحَثُ الْأَطْفَالُ عَنِ الْقِطَّةِ فِي الصَّفِّ، ثُمَّ يُرَتِّبُونَ الْأَشْيَاءَ.',
        'Value: Be tidy · أَكُونُ مُرَتَّبًا. Project: A desk tidy (مُنَظِّمُ الْمَكْتَبِ).'
      ],
      acts: [
        { k: 'match', t: 'in / on / under', pairs: [
          ['📕 فَوْقَ الْمَكْتَبِ', 'on'], ['🖍️ دَاخِلَ الْحَقِيبَةِ', 'in'], ['🐈 تَحْتَ الْكُرْسِيِّ', 'under']], fixed: ['in', 'on', 'under'] },
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['chair', 'كُرْسِيٌّ'], ['desk', 'مَكْتَبٌ'], ['floor', 'أَرْضِيَّةٌ'], ['wall', 'جِدَارٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['الْكِتَابُ فِي الْحَقِيبَةِ', 'The|book|is|in|the|bag', 'The book is in the bag']] }
      ],
      quiz: [
        ['«under» means:', ['تَحْتَ', 'عَلَى', 'فِي'], 'under = تَحْتَ.'],
        ['«on» means:', ['عَلَى', 'تَحْتَ', 'بِجَانِبِ'], 'on = عَلَى.'],
        ['The cat is ____ the chair. (تَحْتَ)', ['under', 'on', 'in'], 'under = تَحْتَ.'],
        ['«desk» means:', ['مَكْتَبٌ', 'بَابٌ', 'جِدَارٌ'], 'desk = مَكْتَبٌ.'],
        ['We sit on a ____.', ['chair', 'wall', 'window'], 'نَجْلِسُ عَلَى الْكُرْسِيِّ.'],
        ['The value is:', ['Be tidy', 'Share', 'Be polite'], 'قِيمَةُ الْوَحْدَةِ الثَّالِثَةِ: Be tidy.']
      ] },
    { u: 3, t: 'Sounds: o g b', page: 36, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'o — olive, orange, on, octopus',
        'g — garden, green, goat, girl',
        'b — bag, bird, boy, ball',
        'd-o-g → dog · b-a-g → bag · p-o-t → pot'] },
      learn: [
        'o /o/ كَالضَّمَّةِ الْقَصِيرَةِ، g /g/ كَالْجِيمِ الْقَاهِرِيَّةِ، b /b/ كَالْبَاءِ.',
        'أَدْمِجُ: b + a + g = bag.'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound?', pairs: [
          ['octopus', 'o'], ['goat', 'g'], ['bird', 'b'], ['orange', 'o'], ['girl', 'g']], fixed: ['o', 'g', 'b'] },
        { k: 'order', words: 1, t: 'Blend the sounds', items: [
          ['bag', 'b|a|g', 'bag'], ['pot', 'p|o|t', 'pot'], ['big', 'b|i|g', 'big']] }
      ],
      quiz: [
        ['«goat» starts with:', ['g', 'b', 'o'], 'goat → /g/.'],
        ['«ball» starts with:', ['b', 'g', 'p'], 'ball → /b/.'],
        ['«octopus» starts with:', ['o', 'a', 'i'], 'octopus → /o/.'],
        ['b + a + g =', ['bag', 'big', 'bog'], 'b-a-g → bag.'],
        ['Which word starts with g?', ['green', 'boy', 'olive'], 'green → /g/.'],
        ['p + o + t =', ['pot', 'pat', 'pit'], 'p-o-t → pot.']
      ] },

    /* ============ Class Book 1A · Unit 4 + Learning Club 2 ============ */
    { u: 4, t: 'My favourite toy: What colour is it?', page: 40, ic: '1f9f8',
      read: { t: 'My toys', p: [
        'Look! A ball. What colour is it? It’s red.',
        'A car. What colour is it? It’s blue.',
        'A robot. It’s green.',
        'A teddy. It’s brown.'] },
      learn: [
        'ball = كُرَةٌ · car = سَيَّارَةٌ · robot = رُوبُوتٌ · teddy = دُبٌّ مَحْشُوٌّ.',
        'What colour is it? = مَا لَوْنُهُ؟ — It’s red. = إِنَّهُ أَحْمَرُ.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['ball', 'كُرَةٌ'], ['car', 'سَيَّارَةٌ'], ['robot', 'رُوبُوتٌ'], ['teddy', 'دُبٌّ مَحْشُوٌّ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['سُؤَالٌ', 'What|colour|is|it', 'What colour is it'],
          ['جَوَابٌ', 'It’s|red', 'It’s red']] },
        { k: 'draw', t: 'Draw a toy and colour it. Say: It’s … · أَرْسُمُ لُعْبَةً وَأُلَوِّنُهَا' }
      ],
      quiz: [
        ['«teddy» means:', ['دُبٌّ مَحْشُوٌّ', 'سَيَّارَةٌ', 'كُرَةٌ'], 'teddy = دُبٌّ مَحْشُوٌّ.'],
        ['«car» means:', ['سَيَّارَةٌ', 'قِطَارٌ', 'طَائِرَةٌ'], 'car = سَيَّارَةٌ.'],
        ['What colour is it? 🔴 — ____', ['It’s red.', 'It’s a ball.', 'I’m six.'], 'نُجِيبُ عَنِ اللَّوْنِ: It’s red.'],
        ['«What colour is it?» means:', ['مَا لَوْنُهُ؟', 'مَا هَذَا؟', 'أَيْنَ هُوَ؟'], 'colour = لَوْنٌ.'],
        ['Which one is a toy?', ['robot', 'teacher', 'window'], 'A robot is a toy.'],
        ['It’s ____. 🟢', ['green', 'blue', 'red'], '🟢 green.']
      ] },
    { u: 4, t: 'Story: My favourite toy · Share', page: 42, ic: '1f682',
      read: { t: 'In the park', p: [
        'What’s your favourite toy? It’s my doll.',
        'What’s your favourite toy? It’s my plane.',
        'I’ve got a train and a yo-yo.',
        'Let’s play together. Share your toys!'] },
      learn: [
        'doll = دُمْيَةٌ · plane = طَائِرَةٌ · train = قِطَارٌ · yo-yo = يُويُو.',
        'What’s your favourite toy? = مَا لُعْبَتُكَ الْمُفَضَّلَةُ؟ — It’s my … = إِنَّهَا … ـي.',
        'فِي صُوَرِ الْقِصَّةِ: يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ بِالدُّمْيَةِ وَالطَّائِرَةِ وَالْقِطَارِ وَالْيُويُو، وَيَتَشَارَكُونَ أَلْعَابَهُمْ.',
        'Value: Share · أُشَارِكُ أَلْعَابِي. Project: A toy box.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['doll', 'دُمْيَةٌ'], ['plane', 'طَائِرَةٌ'], ['train', 'قِطَارٌ'], ['yo-yo', 'يُويُو']] },
        { k: 'pick', t: 'What’s your favourite toy? · لُعْبَتِي الْمُفَضَّلَةُ', items: [['⚽', 'ball'], ['🚗', 'car'], ['🤖', 'robot'], ['🧸', 'teddy'], ['🧸', 'doll'], ['✈️', 'plane'], ['🚂', 'train'], ['🪀', 'yo-yo']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['جَوَابٌ', 'It’s|my|doll', 'It’s my doll']] }
      ],
      quiz: [
        ['«plane» means:', ['طَائِرَةٌ', 'قِطَارٌ', 'سَيَّارَةٌ'], 'plane = طَائِرَةٌ.'],
        ['«doll» means:', ['دُمْيَةٌ', 'كُرَةٌ', 'رُوبُوتٌ'], 'doll = دُمْيَةٌ.'],
        ['What’s your favourite toy? — ____', ['It’s my train.', 'It’s red.', 'I’m Lily.'], 'It’s my …'],
        ['«favourite» means:', ['مُفَضَّلٌ', 'كَبِيرٌ', 'جَدِيدٌ'], 'favourite = مُفَضَّلٌ.'],
        ['The value is:', ['Share', 'Be safe', 'Be tidy'], 'قِيمَةُ الْوَحْدَةِ الرَّابِعَةِ: Share.'],
        ['A ____ goes on the tracks.', ['train', 'yo-yo', 'doll'], 'الْقِطَارُ يَسِيرُ عَلَى السِّكَّةِ.']
      ] },
    { u: 4, t: 'Sounds: d l v', page: 44, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'd — duck, doll, drum, dad',
        'l — lid, leg, lion, lemon',
        'v — van, vest, vet, vase',
        'd-a-d → dad · l-e-g → leg · v-a-n → van'] },
      learn: [
        'd /d/ كَالدَّالِ، l /l/ كَاللَّامِ، v /v/ (صَوْتٌ لَيْسَ فِي الْعَرَبِيَّةِ: نَضَعُ الْأَسْنَانَ الْعُلْيَا عَلَى الشَّفَةِ السُّفْلَى).',
        'أَدْمِجُ: v + a + n = van.'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound?', pairs: [
          ['drum', 'd'], ['lion', 'l'], ['vest', 'v'], ['doll', 'd'], ['lemon', 'l']], fixed: ['d', 'l', 'v'] },
        { k: 'order', words: 1, t: 'Blend the sounds', items: [
          ['dad', 'd|a|d', 'dad'], ['van', 'v|a|n', 'van'], ['lid', 'l|i|d', 'lid']] }
      ],
      quiz: [
        ['«lion» starts with:', ['l', 'd', 'v'], 'lion → /l/.'],
        ['«van» starts with:', ['v', 'b', 'd'], 'van → /v/.'],
        ['«drum» starts with:', ['d', 'l', 'r'], 'drum → /d/.'],
        ['d + a + d =', ['dad', 'did', 'lad'], 'd-a-d → dad.'],
        ['Which word starts with v?', ['vase', 'leg', 'duck'], 'vase → /v/.'],
        ['l + i + d =', ['lid', 'lad', 'dig'], 'l-i-d → lid.']
      ] },
    { u: 4, t: 'Meg’s Learning Club 2: Shapes · What are these?', page: 48, ic: '1f53a',
      read: { t: 'Shapes', p: [
        'square, circle, triangle, rectangle',
        'A triangle has got three sides.',
        'A square has got four sides.',
        'What are these? They’re cars.'] },
      learn: [
        'square = مُرَبَّعٌ · circle = دَائِرَةٌ · triangle = مُثَلَّثٌ · rectangle = مُسْتَطِيلٌ.',
        'What are these? = مَا هَذِهِ؟ (لِلْجَمْعِ) — They’re … = إِنَّهَا …',
        'أَبْحَثُ عَنِ الْأَشْكَالِ فِي صَفِّي: الْبَابُ مُسْتَطِيلٌ، وَالسَّاعَةُ دَائِرَةٌ.'
      ],
      acts: [
        { k: 'match', t: 'Match the shape · أَصِلُ الشَّكْلَ', pairs: [
          ['🔺', 'triangle'], ['🟦', 'square'], ['⚪', 'circle'], ['▬', 'rectangle']] },
        { k: 'match', t: 'Match the object to its shape', pairs: [
          ['🕰️ clock', 'circle'], ['🚪 door', 'rectangle'], ['🍕 pizza slice', 'triangle']], fixed: ['circle', 'rectangle', 'triangle', 'square'] },
        { k: 'draw', t: 'Make a shape poster · أَرْسُمُ مُلْصَقًا لِلْأَشْكَالِ' }
      ],
      quiz: [
        ['«circle» means:', ['دَائِرَةٌ', 'مُرَبَّعٌ', 'مُثَلَّثٌ'], 'circle = دَائِرَةٌ.'],
        ['A triangle has got ____ sides.', ['three', 'four', 'six'], 'لِلْمُثَلَّثِ ثَلَاثَةُ أَضْلَاعٍ.'],
        ['A square has got ____ sides.', ['four', 'three', 'two'], 'لِلْمُرَبَّعِ أَرْبَعَةُ أَضْلَاعٍ.'],
        ['What are these? — ____', ['They’re cars.', 'It’s a car.', 'I’m Tom.'], 'لِلْجَمْعِ: They’re …'],
        ['A door is a ____.', ['rectangle', 'circle', 'triangle'], 'الْبَابُ مُسْتَطِيلٌ.'],
        ['«rectangle» means:', ['مُسْتَطِيلٌ', 'دَائِرَةٌ', 'مُرَبَّعٌ'], 'rectangle = مُسْتَطِيلٌ.']
      ] },

    /* ============ Class Book 1B · Unit 5 ============ */
    { u: 5, t: 'My body: He’s got … / She’s got …', page: 10, ic: '1f4aa',
      read: { t: 'My body', p: [
        'This is my head. This is my body.',
        'These are my arms. These are my legs.',
        'He’s got two arms.',
        'She’s got two legs.'] },
      learn: [
        'head = رَأْسٌ · body = جِسْمٌ · arms = ذِرَاعَانِ · legs = رِجْلَانِ.',
        'He’s got … = عِنْدَهُ … (لِلْمُذَكَّرِ) · She’s got … = عِنْدَهَا … (لِلْمُؤَنَّثِ).'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['head', 'رَأْسٌ'], ['body', 'جِسْمٌ'], ['arms', 'ذِرَاعَانِ'], ['legs', 'رِجْلَانِ']] },
        { k: 'match', t: 'He or She?', pairs: [
          ['👦 Sami', 'He’s got two arms.'], ['👧 Lily', 'She’s got two legs.']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['عِنْدَهُ رَأْسٌ وَاحِدٌ', 'He’s|got|one|head', 'He’s got one head']] }
      ],
      quiz: [
        ['«legs» means:', ['رِجْلَانِ', 'ذِرَاعَانِ', 'رَأْسٌ'], 'legs = رِجْلَانِ.'],
        ['«head» means:', ['رَأْسٌ', 'جِسْمٌ', 'يَدٌ'], 'head = رَأْسٌ.'],
        ['Lily ____ got two arms.', ['She’s', 'He’s', 'I’m'], 'لِيلِي بِنْتٌ: She’s got.'],
        ['Mazin ____ got two legs.', ['He’s', 'She’s', 'They’re'], 'مَازِنٌ وَلَدٌ: He’s got.'],
        ['How many arms have I got?', ['two', 'one', 'six'], 'I’ve got two arms.'],
        ['«He’s got» means:', ['عِنْدَهُ', 'عِنْدَهَا', 'عِنْدِي'], 'He = هُوَ.']
      ] },
    { u: 5, t: 'Story: He’s got two heads! · Be safe', page: 12, ic: '1f916',
      read: { t: 'He’s got two heads!', p: [
        'Look! A funny monster car!',
        'He’s got two heads!',
        'She’s got big hands and big feet.',
        'He hasn’t got hair! Sit down and be safe!'] },
      learn: [
        'face = وَجْهٌ · hair = شَعْرٌ · hands = يَدَانِ · feet = قَدَمَانِ.',
        'He hasn’t got … / She hasn’t got … = لَيْسَ عِنْدَهُ … / لَيْسَ عِنْدَهَا …',
        'فِي صُوَرِ الْقِصَّةِ: يَرْكَبُ الْأَطْفَالُ سَيَّارَاتٍ عَلَى شَكْلِ وُحُوشٍ مُضْحِكَةٍ فِي مَدِينَةِ الْأَلْعَابِ، أَحَدُهَا لَهُ رَأْسَانِ، وَيَجْلِسُونَ بِأَمَانٍ.',
        'Value: Be safe · أُحَافِظُ عَلَى سَلَامَتِي. Project: Make a funny friend.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['face', 'وَجْهٌ'], ['hair', 'شَعْرٌ'], ['hands', 'يَدَانِ'], ['feet', 'قَدَمَانِ']] },
        { k: 'pick', t: 'How can I be safe? · كَيْفَ أَكُونُ آمِنًا؟', items: [['🪑', 'I sit down in the car.'], ['🚶', 'I hold my mum’s hand.'], ['👷', 'I wear a helmet on my bike.'], ['🚫', 'I don’t run near the road.']] },
        { k: 'draw', t: 'Make a funny friend: draw a monster and say: He’s got … · أَرْسُمُ صَدِيقًا مُضْحِكًا' }
      ],
      quiz: [
        ['«feet» means:', ['قَدَمَانِ', 'يَدَانِ', 'وَجْهٌ'], 'feet = قَدَمَانِ.'],
        ['«hair» means:', ['شَعْرٌ', 'رَأْسٌ', 'جِسْمٌ'], 'hair = شَعْرٌ.'],
        ['The monster car has got two ____!', ['heads', 'cats', 'bags'], 'He’s got two heads!'],
        ['«He hasn’t got» means:', ['لَيْسَ عِنْدَهُ', 'عِنْدَهُ', 'عِنْدِي'], 'hasn’t = لَيْسَ.'],
        ['The value is:', ['Be safe', 'Share', 'Be polite'], 'قِيمَةُ الْوَحْدَةِ الْخَامِسَةِ: Be safe.'],
        ['We clap with our ____.', ['hands', 'feet', 'hair'], 'نُصَفِّقُ بِالْيَدَيْنِ.']
      ] },

    /* ============ Class Book 1B · Unit 6 + Learning Club 3 ============ */
    /* Sounds and Spelling 1B · Unit 5 */
    { u: 5, id: 'g01-en-b-s01', src: 'Sounds and Spelling 1B', t: 'Sounds: qu e j y', page: 8, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'qu — queen, quick, quiet, question, quack',
        'e — egg, exit, engine, elbow, elephant',
        'j — jet, jump, jelly, jam, jug, juice',
        'y — yellow, yoghurt, yo-yo',
        'qu-a-ck → quack · r-e-d → red · j-e-t → jet · y-e-s → yes'] },
      learn: [
        'qu تُنْطَقُ /kw/ كَمَا فِي queen، وَ e /e/ كَالْكَسْرَةِ الْقَصِيرَةِ كَمَا فِي egg.',
        'j /dʒ/ كَالْجِيمِ فِي jam، وَ y /j/ كَالْيَاءِ فِي yellow.',
        'أَدْمِجُ الْأَصْوَاتَ لِأَقْرَأَ: j + e + t = jet ، y + e + s = yes.'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound? · الصَّوْتُ الْأَوَّلُ', pairs: [
          ['queen', 'qu'], ['egg', 'e'], ['jam', 'j'], ['yellow', 'y'], ['elbow', 'e'], ['jug', 'j']], fixed: ['qu', 'e', 'j', 'y'] },
        { k: 'order', words: 1, t: 'Blend the sounds · أَدْمِجُ الْأَصْوَاتَ', items: [
          ['jet', 'j|e|t', 'jet'], ['red', 'r|e|d', 'red'], ['yes', 'y|e|s', 'yes'], ['quick', 'qu|i|ck', 'quick']] }
      ],
      quiz: [
        ['«queen» starts with:', ['qu', 'j', 'y'], 'queen → /kw/ qu.'],
        ['«egg» starts with:', ['e', 'a', 'i'], 'egg → /e/.'],
        ['«jelly» starts with:', ['j', 'y', 'g'], 'jelly → /dʒ/ j.'],
        ['«yo-yo» starts with:', ['y', 'j', 'w'], 'yo-yo → /j/ y.'],
        ['j + u + g =', ['jug', 'jam', 'jet'], 'j-u-g → jug.'],
        ['Which word starts with qu?', ['quack', 'duck', 'jump'], 'quack → qu.']
      ] },
    { u: 5, id: 'g01-en-b-s02', src: 'Sounds and Spelling 1B', t: 'Tricky words + readers: Fig Jam · A Chick', page: 24, ic: '1f4d6',
      read: { t: 'Fig Jam · A Chick', p: [
        'I sit up in bed. “Fig jam!” I yell.',
        'Fig jam? Yes! Get them in a net. Ten in a net! Put them in a pan. Ten in a pan.',
        'Get back! It is hot! Quick! Put a red lid on a pot! I get a pen. Fig jam! Yum!',
        'A red hen. A duck. An egg. Quack! It is a chick! But is it a red hen? Is it a duck?',
        'Quick! Get a jug. Get a big pan. Get in, Chick. Get wet! It is a duck! Quack!'] },
      learn: [
        'Tricky words: I · is · he · she · you · are — كَلِمَاتٌ أَحْفَظُهَا وَأَقْرَؤُهَا كَامِلَةً.',
        'I am a frog! · It is blue. · Look, he is hot. · Look, she is sad. · You are green.',
        'أَقْرَأُ الْقِصَّتَيْنِ: Fig Jam (مُرَبَّى التِّينِ) وَ A Chick (الْكَتْكُوتُ).'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Order the words · أُرَتِّبُ الْكَلِمَاتِ', items: [
          ['I am a frog!', 'I|am|a|frog!', 'I am a frog!'], ['It is red.', 'It|is|red.', 'It is red.'], ['Look, she is sad.', 'Look,|she|is|sad.', 'Look, she is sad.'], ['You are green.', 'You|are|green.', 'You are green.']] },
        { k: 'match', t: 'Read and match · أَقْرَأُ وَأَصِلُ', pairs: [
          ['I ___ a frog!', 'am'], ['It ___ blue.', 'is'], ['Look, ___ is hot. (boy)', 'he'], ['Look, ___ is sad. (girl)', 'she'], ['You ___ green.', 'are']], fixed: ['am', 'is', 'he', 'she', 'are'] }
      ],
      quiz: [
        ['I ___ a frog!', ['am', 'is', 'are'], 'I am …'],
        ['It ___ blue.', ['is', 'am', 'are'], 'It is …'],
        ['You ___ green.', ['are', 'is', 'am'], 'You are …'],
        ['Look, ___ is sad. (girl)', ['she', 'he', 'you'], 'girl → she.'],
        ['In «Fig Jam», the jam goes in a:', ['pot', 'box', 'bag'], 'Put a red lid on a pot!'],
        ['At the end of «A Chick» it is a:', ['duck', 'hen', 'cat'], 'It is a duck! Quack!']
      ] },
    { u: 6, t: 'My blue jacket: Where’s my …?', page: 18, ic: '1f9e5',
      read: { t: 'Where’s my jacket?', p: [
        'Where’s my jacket? It’s on the chair.',
        'Where’s my T-shirt? It’s on the bed.',
        'Where’s my skirt? It’s on the desk.',
        'Where are my sandals? They’re on the floor.'] },
      learn: [
        'jacket = سُتْرَةٌ · sandals = صَنْدَلٌ · skirt = تَنُّورَةٌ · T-shirt = قَمِيصٌ قَصِيرٌ.',
        'Where’s my …? = أَيْنَ … ـي؟ — It’s on the … = إِنَّهُ عَلَى …'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['jacket', 'سُتْرَةٌ'], ['sandals', 'صَنْدَلٌ'], ['skirt', 'تَنُّورَةٌ'], ['T-shirt', 'قَمِيصٌ قَصِيرٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['سُؤَالٌ', 'Where’s|my|jacket', 'Where’s my jacket'],
          ['جَوَابٌ', 'It’s|on|the|chair', 'It’s on the chair']] }
      ],
      quiz: [
        ['«jacket» means:', ['سُتْرَةٌ', 'تَنُّورَةٌ', 'قُبَّعَةٌ'], 'jacket = سُتْرَةٌ.'],
        ['«Where’s» means:', ['أَيْنَ', 'مَا', 'مَنْ'], 'Where = أَيْنَ.'],
        ['Where’s my T-shirt? — ____', ['It’s on the bed.', 'It’s red.', 'I’m six.'], 'نُجِيبُ عَنِ الْمَكَانِ: It’s on the …'],
        ['We wear ____ on our feet.', ['sandals', 'a jacket', 'a skirt'], 'نَلْبَسُ الصَّنْدَلَ فِي أَقْدَامِنَا.'],
        ['«skirt» means:', ['تَنُّورَةٌ', 'فُسْتَانٌ', 'جَوَارِبُ'], 'skirt = تَنُّورَةٌ.'],
        ['It’s ____ the chair. (عَلَى)', ['on', 'under', 'in'], 'on = عَلَى.']
      ] },
    { u: 6, t: 'Story: The school show · Be on time', page: 20, ic: '1f457',
      read: { t: 'The school show', p: [
        'I’m wearing a dishdasha and a hat.',
        'I’m wearing a green dress.',
        'I’m wearing a blue jacket and socks.',
        'Quick! The show starts now. Be on time!'] },
      learn: [
        'dishdasha = دِشْدَاشَةٌ · dress = فُسْتَانٌ · hat = قُبَّعَةٌ (كُمَّةٌ) · socks = جَوَارِبُ.',
        'I’m wearing … = أَنَا أَلْبَسُ …',
        'فِي صُوَرِ الْقِصَّةِ: تُجَهِّزُ الْمُعَلِّمَةُ عَرْضًا مَدْرَسِيًّا بِمَلَابِسَ مِنْ صُنْدُوقٍ، وَيَسْتَعِدُّ الْأَطْفَالُ لِيَصْعَدُوا إِلَى الْمَسْرَحِ فِي الْمَوْعِدِ.',
        'Value: Be on time · أُحَافِظُ عَلَى الْمَوْعِدِ. Project: Make and dress paper dolls.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['dishdasha', 'دِشْدَاشَةٌ'], ['dress', 'فُسْتَانٌ'], ['hat', 'قُبَّعَةٌ'], ['socks', 'جَوَارِبُ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['أَنَا أَلْبَسُ دِشْدَاشَةً', 'I’m|wearing|a|dishdasha', 'I’m wearing a dishdasha']] },
        { k: 'draw', t: 'Draw yourself and say: I’m wearing … · أَرْسُمُ مَلَابِسِي' }
      ],
      quiz: [
        ['«socks» means:', ['جَوَارِبُ', 'صَنْدَلٌ', 'قُبَّعَةٌ'], 'socks = جَوَارِبُ.'],
        ['«dress» means:', ['فُسْتَانٌ', 'دِشْدَاشَةٌ', 'سُتْرَةٌ'], 'dress = فُسْتَانٌ.'],
        ['«I’m wearing» means:', ['أَنَا أَلْبَسُ', 'عِنْدِي', 'أَنَا أُحِبُّ'], 'wearing = أَلْبَسُ.'],
        ['Omani boys wear a ____.', ['dishdasha', 'skirt', 'dress'], 'الْأَوْلَادُ فِي عُمَانَ يَلْبَسُونَ الدِّشْدَاشَةَ.'],
        ['We wear a ____ on our head.', ['hat', 'sock', 'sandal'], 'الْقُبَّعَةُ عَلَى الرَّأْسِ.'],
        ['The value is:', ['Be on time', 'Be tidy', 'Be kind to animals'], 'قِيمَةُ الْوَحْدَةِ السَّادِسَةِ: Be on time.']
      ] },
    /* Sounds and Spelling 1B · Unit 6 */
    { u: 6, id: 'g01-en-b-s03', src: 'Sounds and Spelling 1B', t: 'Sounds: w z x', page: 32, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'w — water, window, wind, wave, wet, wool, web',
        'z — zebra, zoo, zero, zip, zigzag',
        'x — box, ox, six, wax, fix, mix',
        'w-e-t → wet · z-i-p → zip · m-i-x → mix'] },
      learn: [
        'w /w/ كَالْوَاوِ فِي water، وَ z /z/ كَالزَّايِ فِي zoo.',
        'x تَأْتِي غَالِبًا فِي آخِرِ الْكَلِمَةِ وَتُنْطَقُ /ks/: box, six, fox.',
        'أَدْمِجُ: w + e + b = web ، f + i + x = fix.'
      ],
      acts: [
        { k: 'match', t: 'Where is the sound? · أَيْنَ الصَّوْتُ؟', pairs: [
          ['water', 'w'], ['zebra', 'z'], ['box', 'x'], ['window', 'w'], ['zoo', 'z'], ['six', 'x']], fixed: ['w', 'z', 'x'] },
        { k: 'order', words: 1, t: 'Blend the sounds · أَدْمِجُ الْأَصْوَاتَ', items: [
          ['wet', 'w|e|t', 'wet'], ['zip', 'z|i|p', 'zip'], ['mix', 'm|i|x', 'mix'], ['web', 'w|e|b', 'web']] }
      ],
      quiz: [
        ['«water» starts with:', ['w', 'z', 'y'], 'water → /w/.'],
        ['«zebra» starts with:', ['z', 's', 'x'], 'zebra → /z/.'],
        ['Which word ends with x?', ['box', 'bed', 'web'], 'box → /ks/.'],
        ['s + i + x =', ['six', 'sit', 'sip'], 's-i-x → six.'],
        ['«zigzag» has the sound:', ['z', 'w', 'j'], 'zigzag → z … z.'],
        ['w + i + n =', ['win', 'wet', 'wax'], 'w-i-n → win.']
      ] },
    { u: 6, id: 'g01-en-b-s04', src: 'Sounds and Spelling 1B', t: 'Tricky words + readers: Hot, Hot, Hot! · My Web', page: 48, ic: '1f4d6',
      read: { t: 'Hot, Hot, Hot! · My Web', p: [
        'It is hot, hot, hot! I am hot. This is a box. It is a big box. Mum cuts a box.',
        'We are hot, Mum. Get wet! But not in my shop! They are not hot! I am wet! This is fun!',
        'This is my web. I put a zigzag in this bit. I put a zigzag in that bit.',
        'I put a zip in my web. I put a jet in my web! A big moth is in my web!',
        'I fix my web! Zigzag, zigzag!'] },
      learn: [
        'Tricky words: we · they · my · your.',
        'We jump. · They can hop. · This is my box. · Is this your jet?',
        'أَقْرَأُ الْقِصَّتَيْنِ: Hot, Hot, Hot! (حَارٌّ جِدًّا) وَ My Web (شَبَكَتِي) عَنِ الْعَنْكَبُوتِ.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Order the words · أُرَتِّبُ الْكَلِمَاتِ', items: [
          ['We are wet.', 'We|are|wet.', 'We are wet.'], ['They can hop.', 'They|can|hop.', 'They can hop.'], ['This is my box.', 'This|is|my|box.', 'This is my box.'], ['Is this your jet?', 'Is|this|your|jet?', 'Is this your jet?']] },
        { k: 'match', t: 'Read and match · أَقْرَأُ وَأَصِلُ', pairs: [
          ['We ___ wet.', 'are'], ['___ can dig.', 'They'], ['This is ___ ox.', 'my'], ['Is this ___ cap?', 'your']], fixed: ['are', 'They', 'my', 'your'] }
      ],
      quiz: [
        ['___ jump. (me and my friend)', ['We', 'My', 'Your'], 'we = أَنَا وَصَدِيقِي.'],
        ['___ can hop. (the rabbits)', ['They', 'We', 'I'], 'they = هُمْ.'],
        ['This is ___ box. (mine)', ['my', 'your', 'they'], 'my = لِي.'],
        ['Is this ___ jet? (asking a friend)', ['your', 'my', 'we'], 'your = لَكَ.'],
        ['In «My Web», what is in the web?', ['a big moth', 'a red hen', 'a fish'], 'A big moth is in my web!'],
        ['In «Hot, Hot, Hot!», the children get:', ['wet', 'cold', 'sad'], 'Get wet! … I am wet!']
      ] },
    { u: 6, t: 'Meg’s Learning Club 3: Days of the week', page: 26, ic: '1f4c5',
      read: { t: 'My week', p: [
        'Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.',
        'I get up. I go to school.',
        'I have lunch.',
        'I go to bed.'] },
      learn: [
        'Sunday الْأَحَدُ · Monday الِاثْنَيْنِ · Tuesday الثُّلَاثَاءُ · Wednesday الْأَرْبِعَاءُ · Thursday الْخَمِيسُ · Friday الْجُمُعَةُ · Saturday السَّبْتُ.',
        'I get up. = أَسْتَيْقِظُ. · I go to school. = أَذْهَبُ إِلَى الْمَدْرَسَةِ. · I have lunch. = أَتَنَاوَلُ الْغَدَاءَ. · I go to bed. = أَذْهَبُ إِلَى النَّوْمِ.',
        'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ، وَأَذْهَبُ إِلَى الْمَدْرَسَةِ مِنَ الْأَحَدِ إِلَى الْخَمِيسِ.'
      ],
      acts: [
        { k: 'match', t: 'Match the day · أَصِلُ الْيَوْمَ', pairs: [
          ['Sunday', 'الْأَحَدُ'], ['Monday', 'الِاثْنَيْنِ'], ['Tuesday', 'الثُّلَاثَاءُ'], ['Wednesday', 'الْأَرْبِعَاءُ'], ['Thursday', 'الْخَمِيسُ'], ['Friday', 'الْجُمُعَةُ'], ['Saturday', 'السَّبْتُ']] },
        { k: 'order', words: 1, t: 'Put my day in order · أُرَتِّبُ يَوْمِي', items: [
          ['صَبَاحًا', 'I|get|up', 'I get up'],
          ['ثُمَّ', 'I|go|to|school', 'I go to school'],
          ['لَيْلًا', 'I|go|to|bed', 'I go to bed']] }
      ],
      quiz: [
        ['«Friday» means:', ['الْجُمُعَةُ', 'الْخَمِيسُ', 'السَّبْتُ'], 'Friday = الْجُمُعَةُ.'],
        ['What comes after Sunday?', ['Monday', 'Saturday', 'Friday'], 'Sunday, Monday.'],
        ['How many days are in a week?', ['seven', 'six', 'five'], 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.'],
        ['«I have lunch» means:', ['أَتَنَاوَلُ الْغَدَاءَ', 'أَذْهَبُ إِلَى النَّوْمِ', 'أَسْتَيْقِظُ'], 'lunch = الْغَدَاءُ.'],
        ['In the morning: I ____ up.', ['get', 'go', 'have'], 'I get up.'],
        ['At night: I go to ____.', ['bed', 'school', 'lunch'], 'I go to bed.']
      ] },

    /* ============ Class Book 1B · Unit 7 ============ */
    { u: 7, t: 'They’re tigers: big and small', page: 30, ic: '1f42f',
      read: { t: 'At the zoo', p: [
        'What are these? They’re tigers.',
        'What are these? They’re zebras.',
        'They’re hippos. They’re big!',
        'They’re monkeys. They’re small.'] },
      learn: [
        'hippo = فَرَسُ النَّهْرِ · zebra = حِمَارٌ وَحْشِيٌّ · tiger = نَمِرٌ · monkey = قِرْدٌ.',
        'They’re … = إِنَّهَا … (لِلْجَمْعِ) · big = كَبِيرٌ · small = صَغِيرٌ.',
        'نُضِيفُ s لِلْجَمْعِ: a tiger → tigers.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['hippo', 'فَرَسُ النَّهْرِ'], ['zebra', 'حِمَارٌ وَحْشِيٌّ'], ['tiger', 'نَمِرٌ'], ['monkey', 'قِرْدٌ']] },
        { k: 'match', t: 'Big or small? · كَبِيرٌ أَمْ صَغِيرٌ؟', pairs: [
          ['🦛 hippos', 'They’re big.'], ['🐒 monkeys', 'They’re small.'], ['🦓 zebras', 'They’re big.']], fixed: ['They’re big.', 'They’re small.'] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['إِنَّهَا نُمُورٌ', 'They’re|tigers', 'They’re tigers']] }
      ],
      quiz: [
        ['«monkey» means:', ['قِرْدٌ', 'نَمِرٌ', 'حِمَارٌ وَحْشِيٌّ'], 'monkey = قِرْدٌ.'],
        ['«zebra» means:', ['حِمَارٌ وَحْشِيٌّ', 'فَرَسُ النَّهْرِ', 'قِرْدٌ'], 'zebra = حِمَارٌ وَحْشِيٌّ.'],
        ['What are these? 🐯🐯 — ____', ['They’re tigers.', 'It’s a tiger.', 'I’m a tiger.'], 'لِلْجَمْعِ: They’re tigers.'],
        ['Hippos are ____.', ['big', 'small', 'blue'], 'Hippos are big.'],
        ['One tiger, two ____.', ['tigers', 'tiger', 'a tiger'], 'الْجَمْعُ بِإِضَافَةِ s.'],
        ['«small» means:', ['صَغِيرٌ', 'كَبِيرٌ', 'سَرِيعٌ'], 'small = صَغِيرٌ.']
      ] },
    { u: 7, t: 'Story: Food for the animals · Be kind to animals', page: 32, ic: '1f40d',
      read: { t: 'Mr Hamza’s animals', p: [
        '«Hello, I’m Mr Hamza.» «Hi! I’m Fatma and this is my brother, Sami.»',
        '«Look! I’ve got food for the animals!» «What are these?» «They’re spiders. They’re small.»',
        '«They’re lizards!» «They’re frogs.» «This is Bam, the snake!» «I’ve got food for you, Bam!»',
        '«No, Sami! Be careful!» «Wash your hands!» «Thank you, Mr Hamza!» «Thank you, children!»'] },
      learn: [
        'frog = ضِفْدَعٌ · lizard = سِحْلِيَّةٌ · snake = ثُعْبَانٌ · spider = عَنْكَبُوتٌ.',
        'What are these? = مَا هَذِهِ؟ — They’re frogs. = إِنَّهَا ضَفَادِعُ.',
        'Be careful! = احْذَرْ! · Wash your hands! = اغْسِلْ يَدَيْكَ!',
        'Value: Be kind to animals · أَرْفُقُ بِالْحَيَوَانِ. Project: Make an animal mask.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['frog', 'ضِفْدَعٌ'], ['lizard', 'سِحْلِيَّةٌ'], ['snake', 'ثُعْبَانٌ'], ['spider', 'عَنْكَبُوتٌ']] },
        { k: 'match', t: 'Who says it? · مَنِ الْقَائِلُ؟', pairs: [
          ['Hello, I’m Mr Hamza.', 'Mr Hamza'], ['This is my brother, Sami.', 'Fatma'], ['I’ve got food for you, Bam!', 'Sami']], fixed: ['Mr Hamza', 'Fatma', 'Sami'] },
        { k: 'pick', t: 'I am kind to animals · أَرْفُقُ بِالْحَيَوَانِ', items: [['🍃', 'I give them food.'], ['💧', 'I give them water.'], ['✋', 'I wash my hands after.'], ['🙈', 'I am quiet near them.']] }
      ],
      quiz: [
        ['«snake» means:', ['ثُعْبَانٌ', 'سِحْلِيَّةٌ', 'ضِفْدَعٌ'], 'snake = ثُعْبَانٌ.'],
        ['Who is Bam?', ['the snake', 'the spider', 'the frog'], 'This is Bam, the snake!'],
        ['Fatma’s brother is ____.', ['Sami', 'Mazin', 'Tom'], 'This is my brother, Sami.'],
        ['The spiders are ____.', ['small', 'big', 'green'], 'They’re spiders. They’re small.'],
        ['After feeding animals, we ____.', ['wash our hands', 'go to bed', 'eat cakes'], 'Wash your hands!'],
        ['The value is:', ['Be kind to animals', 'Be on time', 'Share'], 'قِيمَةُ الْوَحْدَةِ السَّابِعَةِ: Be kind to animals.']
      ] },

    /* ============ Class Book 1B · Unit 8 + Learning Club 4 ============ */
    /* Sounds and Spelling 1B · Unit 7 */
    { u: 7, id: 'g01-en-b-s05', src: 'Sounds and Spelling 1B', t: 'Sounds: double letters · kn · blends', page: 56, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'll ss ff zz nn pp bb — shell, dress, cliff, buzz, tennis, apple, rabbit',
        'kn — knee, knock, knit, knob, knot (k لَا تُنْطَقُ)',
        'bl cl fl pl sl — black, clock, flag, plum, slug',
        'br cr dr fr gr — brush, crab, drum, frog, green',
        'b-e-ll → bell · kn-o-t → knot · fl-a-g → flag · fr-o-g → frog'] },
      learn: [
        'الْحَرْفَانِ الْمُتَشَابِهَانِ يُنْطَقَانِ صَوْتًا وَاحِدًا: bell, dress.',
        'فِي kn لَا يُنْطَقُ الْـ k: knee تُنْطَقُ /niː/.',
        'الْحُرُوفُ الْمُتَجَاوِرَةُ (blends) يُنْطَقُ كُلٌّ مِنْهَا: c-l → cl فِي clock، d-r → dr فِي drum.'
      ],
      acts: [
        { k: 'match', t: 'What’s the first sound? · الصَّوْتُ الْأَوَّلُ', pairs: [
          ['knee', 'kn'], ['clock', 'cl'], ['flag', 'fl'], ['drum', 'dr'], ['frog', 'fr'], ['crab', 'cr']], fixed: ['kn', 'cl', 'fl', 'dr', 'fr', 'cr'] },
        { k: 'order', words: 1, t: 'Blend the sounds · أَدْمِجُ الْأَصْوَاتَ', items: [
          ['bell', 'b|e|ll', 'bell'], ['knot', 'kn|o|t', 'knot'], ['plug', 'pl|u|g', 'plug'], ['brick', 'br|i|ck', 'brick']] }
      ],
      quiz: [
        ['In «knee», the letter k is:', ['silent', 'loud', 'double'], 'kn → /n/: knee.'],
        ['«dress» ends with:', ['ss', 'll', 'ff'], 'dress → ss.'],
        ['«clock» starts with:', ['cl', 'bl', 'pl'], 'clock → cl.'],
        ['«frog» starts with:', ['fr', 'dr', 'gr'], 'frog → fr.'],
        ['b + e + ll =', ['bell', 'ball', 'bed'], 'b-e-ll → bell.'],
        ['Which word has «br»?', ['brush', 'crab', 'drum'], 'brush → br.']
      ] },
    { u: 7, id: 'g01-en-b-s06', src: 'Sounds and Spelling 1B', t: 'Tricky words + readers: My Flip Flop · The Club', page: 72, ic: '1f4d6',
      read: { t: 'My Flip Flop · The Club', p: [
        'We are here! I put on a hat. Where is my flip flop? Is it in the bag?',
        'There is a clam shell on the rock. There is a crab on my leg! Knot and clip. Can I get up the cliff? Yes!',
        'Yum! Fish on the grill. I sit on the mat with my fan. Where is my flip flop?',
        'We are in a club. The club is in this shed. This shed is a mess! Here is the plan.',
        'This drum? This clock? In the box. This egg? In the bin! My doll! Where is the leg? Here it is!',
        'I can knit! Here is a dress. The shed is not a mess. My doll is in the club!'] },
      learn: [
        'Tricky words: the · where · here · there.',
        'Look at the fish! · Where is the zoo? · Your books are here! · The clock is there!',
        'here = هُنَا (قَرِيبٌ) ، there = هُنَاكَ (بَعِيدٌ) ، where = أَيْنَ؟'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Order the words · أُرَتِّبُ الْكَلِمَاتِ', items: [
          ['Look at the duck!', 'Look|at|the|duck!', 'Look at the duck!'], ['Where is the zoo?', 'Where|is|the|zoo?', 'Where is the zoo?'], ['My books are here!', 'My|books|are|here!', 'My books are here!'], ['The clock is there!', 'The|clock|is|there!', 'The clock is there!']] },
        { k: 'match', t: 'Read and match · أَقْرَأُ وَأَصِلُ', pairs: [
          ['___ is my pen?', 'Where'], ['Look at ___ fish!', 'the'], ['My yo-yo is ___! (near)', 'here'], ['The clock is ___! (far)', 'there']], fixed: ['Where', 'the', 'here', 'there'] }
      ],
      quiz: [
        ['___ is your pen? (asking)', ['Where', 'Here', 'There'], 'where = أَيْنَ.'],
        ['My yo-yo is ___! (near me)', ['here', 'there', 'where'], 'here = هُنَا.'],
        ['The cliff is ___! (far away)', ['there', 'here', 'where'], 'there = هُنَاكَ.'],
        ['Look at ___ fish!', ['the', 'where', 'is'], 'Look at the fish!'],
        ['In «My Flip Flop», what is on my leg?', ['a crab', 'a cat', 'a frog'], 'There is a crab on my leg!'],
        ['In «The Club», the egg goes:', ['in the bin', 'in the box', 'on the desk'], 'This egg? In the bin!']
      ] },
    { u: 8, t: 'I like cakes: I like … and …', page: 38, ic: '1f34e',
      read: { t: 'I like …', p: [
        'I like apples.',
        'I like cakes.',
        'I like lemons and lemonade.',
        'I like apples and cakes!'] },
      learn: [
        'apples = تُفَّاحٌ · cakes = كَعْكٌ · lemons = لَيْمُونٌ · lemonade = عَصِيرُ لَيْمُونٍ.',
        'I like … = أَنَا أُحِبُّ … · and = وَ.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['apples', 'تُفَّاحٌ'], ['cakes', 'كَعْكٌ'], ['lemons', 'لَيْمُونٌ'], ['lemonade', 'عَصِيرُ لَيْمُونٍ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['أُحِبُّ التُّفَّاحَ وَالْكَعْكَ', 'I|like|apples|and|cakes', 'I like apples and cakes']] },
        { k: 'pick', t: 'What do you like? · مَاذَا تُحِبُّ؟', items: [['🍎', 'apples'], ['🍋', 'lemons'], ['🎂', 'cakes'], ['🧃', 'lemonade']] }
      ],
      quiz: [
        ['«apples» means:', ['تُفَّاحٌ', 'لَيْمُونٌ', 'عِنَبٌ'], 'apples = تُفَّاحٌ.'],
        ['«I like» means:', ['أَنَا أُحِبُّ', 'أَنَا لَا أُحِبُّ', 'عِنْدِي'], 'like = أُحِبُّ.'],
        ['I like apples ____ cakes.', ['and', 'is', 'on'], 'and = وَ.'],
        ['Lemonade is made from ____.', ['lemons', 'apples', 'cakes'], 'عَصِيرُ اللَّيْمُونِ مِنَ اللَّيْمُونِ.'],
        ['Lemons are ____.', ['yellow', 'blue', 'brown'], 'اللَّيْمُونُ أَصْفَرُ.'],
        ['Which is a drink?', ['lemonade', 'cake', 'apple'], 'lemonade = شَرَابٌ.']
      ] },
    { u: 8, t: 'Story: Say «please» · Be polite', page: 40, ic: '1f36c',
      read: { t: 'Let’s have cakes!', p: [
        '«I’ve got six cakes! I like cakes!» «I’ve got lemonade!» «I don’t like lemonade.»',
        '«I’ve got grapes!» «I don’t like grapes.» «How about juice?»',
        '«I’ve got carrots!» «Mmmmm, I like carrots!» «Say, ‘please’, Mazin.» «Sorry. Carrots, please!»',
        '«Oh, I like apples. Thank you, Lily!» «Let’s have cakes!»'] },
      learn: [
        'carrots = جَزَرٌ · grapes = عِنَبٌ · juice = عَصِيرٌ · sweets = حَلْوَى.',
        'I don’t like … = أَنَا لَا أُحِبُّ …',
        'please = مِنْ فَضْلِكَ · Thank you = شُكْرًا · Sorry = آسِفٌ.',
        'Value: Be polite · أَكُونُ مُهَذَّبًا. Project: Make a food plate.'
      ],
      acts: [
        { k: 'match', t: 'Match · أَصِلُ', pairs: [
          ['carrots', 'جَزَرٌ'], ['grapes', 'عِنَبٌ'], ['juice', 'عَصِيرٌ'], ['sweets', 'حَلْوَى']] },
        { k: 'match', t: 'Polite words · كَلِمَاتٌ مُهَذَّبَةٌ', pairs: [
          ['please', 'مِنْ فَضْلِكَ'], ['Thank you', 'شُكْرًا'], ['Sorry', 'آسِفٌ']] },
        { k: 'order', words: 1, t: 'Put the words in order', items: [
          ['لَا أُحِبُّ الْعِنَبَ', 'I|don’t|like|grapes', 'I don’t like grapes'],
          ['قَالَ مَازِنٌ', 'Carrots|please', 'Carrots please']] }
      ],
      quiz: [
        ['«grapes» means:', ['عِنَبٌ', 'جَزَرٌ', 'تُفَّاحٌ'], 'grapes = عِنَبٌ.'],
        ['«I don’t like» means:', ['أَنَا لَا أُحِبُّ', 'أَنَا أُحِبُّ', 'عِنْدِي'], 'don’t = لَا.'],
        ['How many cakes have they got?', ['six', 'two', 'twelve'], 'I’ve got six cakes!'],
        ['What does Mazin like?', ['carrots', 'grapes', 'lemonade'], 'Mmmmm, I like carrots!'],
        ['What must Mazin say?', ['please', 'goodbye', 'hello'], 'Say, ‘please’, Mazin.'],
        ['The value is:', ['Be polite', 'Be safe', 'Be tidy'], 'قِيمَةُ الْوَحْدَةِ الثَّامِنَةِ: Be polite.']
      ] },
    /* Sounds and Spelling 1B · Unit 8 */
    { u: 8, id: 'g01-en-b-s07', src: 'Sounds and Spelling 1B', t: 'Sounds: end blends · s-blends', page: 80, ic: '1f524',
      read: { t: 'Let’s blend!', p: [
        'nk mp nd ld sk — tank, sink, camp, stamp, sand, pond, gold, cold, desk',
        'st sp sk sw sl sm — stop, step, spot, skid, swim, slip, smell, list',
        'c-a-mp → camp · s-a-nd → sand · sw-i-m → swim · st-e-p → step'] },
      learn: [
        'بَعْضُ الْحُرُوفِ الْمُتَجَاوِرَةِ تَأْتِي فِي آخِرِ الْكَلِمَةِ: camp, sand, gold, tank, desk.',
        'وَمَعَ s فِي أَوَّلِ الْكَلِمَةِ: st, sp, sk, sw, sl, sm — stop, spot, swim, smell.',
        'أَقْرَأُ صَوْتًا صَوْتًا ثُمَّ أَدْمِجُ: s-w-i-m → swim.'
      ],
      acts: [
        { k: 'match', t: 'Which blend? · أَيُّ الْحُرُوفِ الْمُتَجَاوِرَةِ؟', pairs: [
          ['camp', 'mp'], ['sand', 'nd'], ['gold', 'ld'], ['tank', 'nk'], ['swim', 'sw'], ['stop', 'st']], fixed: ['mp', 'nd', 'ld', 'nk', 'sw', 'st'] },
        { k: 'order', words: 1, t: 'Blend the sounds · أَدْمِجُ الْأَصْوَاتَ', items: [
          ['camp', 'c|a|mp', 'camp'], ['sand', 's|a|nd', 'sand'], ['swim', 'sw|i|m', 'swim'], ['step', 'st|e|p', 'step']] }
      ],
      quiz: [
        ['«camp» ends with:', ['mp', 'nd', 'nk'], 'camp → mp.'],
        ['«gold» ends with:', ['ld', 'nd', 'st'], 'gold → ld.'],
        ['«swim» starts with:', ['sw', 'sm', 'sl'], 'swim → sw.'],
        ['s + a + nd =', ['sand', 'sink', 'stamp'], 's-a-nd → sand.'],
        ['Which word starts with «sm»?', ['smell', 'spot', 'slip'], 'smell → sm.'],
        ['«sink» ends with:', ['nk', 'ld', 'mp'], 'sink → nk.']
      ] },
    { u: 8, id: 'g01-en-b-s08', src: 'Sounds and Spelling 1B', t: 'Tricky words + readers: In My Pond · The Fish Tank', page: 92, ic: '1f4d6',
      read: { t: 'In My Pond · The Fish Tank', p: [
        'There is a frog in my pond. There is a black cat on my step. The cat can smell the frog in the pond.',
        'What is that smell? No, cat! Stop! There is a frog on my step. There is a black cat in my pond!',
        'I am at the shop with my mum. What is on the list? A plug, a drill and sand.',
        'Is a fish tank on the list? No! That is not on the list! Mum! There is a fish in this sink!',
        'Fish swim in a tank, not in a sink! A plug, a drill, sand … a fish tank and a fish! Thank you, Mum!'] },
      learn: [
        'Tricky words: what · no.',
        'What is this? · Is this your list? No.',
        'أُرَاجِعُ أَصْوَاتَ الْفَصْلِ: qu e j y w z x · ll ss kn · bl cl fl · br cr dr fr gr · mp nd ld nk · st sp sw sm.'
      ],
      acts: [
        { k: 'order', words: 1, t: 'Order the words · أُرَتِّبُ الْكَلِمَاتِ', items: [
          ['What is this?', 'What|is|this?', 'What is this?'], ['Is this your list?', 'Is|this|your|list?', 'Is this your list?'], ['There is a frog in my pond.', 'There|is|a|frog|in|my|pond.', 'There is a frog in my pond.'], ['Fish swim in a tank.', 'Fish|swim|in|a|tank.', 'Fish swim in a tank.']] },
        { k: 'match', t: 'Read and match · أَقْرَأُ وَأَصِلُ', pairs: [
          ['___ is this?', 'What'], ['Is this your drum? ___.', 'No'], ['There is a ___ in my pond.', 'frog'], ['Fish swim in a ___.', 'tank']], fixed: ['What', 'No', 'frog', 'tank'] }
      ],
      quiz: [
        ['___ is this? (asking about a thing)', ['What', 'Where', 'No'], 'what = مَا / مَاذَا.'],
        ['Is this your drum? — ___. (it is not)', ['No', 'What', 'The'], 'No = لَا.'],
        ['In «In My Pond», the cat is:', ['black', 'red', 'green'], 'There is a black cat on my step.'],
        ['In «In My Pond», the frog is in the:', ['pond', 'box', 'bag'], 'There is a frog in my pond.'],
        ['In «The Fish Tank», the fish is in the:', ['sink', 'bin', 'bag'], 'There is a fish in this sink!'],
        ['Fish swim in a ___, not in a sink!', ['tank', 'box', 'cup'], 'Fish swim in a tank.']
      ] },
    { u: 8, t: 'Meg’s Learning Club 4: Numbers 1–12 · What’s the time?', page: 46, ic: '23f0',
      read: { t: 'What’s the time?', p: [
        'seven, eight, nine, ten, eleven, twelve',
        'What’s the time? It’s seven o’clock.',
        'I get up at six o’clock.',
        'I go to bed at eight o’clock.'] },
      learn: [
        '7 seven · 8 eight · 9 nine · 10 ten · 11 eleven · 12 twelve.',
        'What’s the time? = كَمِ السَّاعَةُ؟ — It’s … o’clock. = إِنَّهَا السَّاعَةُ … تَمَامًا.',
        'I get up at … = أَسْتَيْقِظُ فِي السَّاعَةِ …',
        'فِي السَّاعَةِ عَقْرَبَانِ: الْقَصِيرُ لِلسَّاعَاتِ، وَالطَّوِيلُ لِلدَّقَائِقِ؛ وَعِنْدَ o’clock يَكُونُ الطَّوِيلُ عَلَى 12.'
      ],
      acts: [
        { k: 'match', t: 'Match the number · أَصِلُ الْعَدَدَ', pairs: [
          ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten'], ['11', 'eleven'], ['12', 'twelve']] },
        { k: 'match', t: 'What’s the time?', pairs: [
          ['🕖', 'It’s seven o’clock.'], ['🕘', 'It’s nine o’clock.'], ['🕛', 'It’s twelve o’clock.']] },
        { k: 'draw', t: 'Draw a clock and show the time you get up · أَرْسُمُ سَاعَةً' }
      ],
      quiz: [
        ['«ten» =', ['10', '12', '11'], 'ten = 10.'],
        ['What comes after eleven?', ['twelve', 'ten', 'seven'], 'eleven, twelve.'],
        ['«What’s the time?» means:', ['كَمِ السَّاعَةُ؟', 'مَا اسْمُكَ؟', 'كَمْ عُمُرُكَ؟'], 'time = الْوَقْتُ.'],
        ['🕗 It’s ____ o’clock.', ['eight', 'six', 'ten'], '🕗 = eight o’clock.'],
        ['I get up ____ six o’clock.', ['at', 'on', 'in'], 'I get up at six o’clock.'],
        ['«eleven» =', ['11', '7', '12'], 'eleven = 11.']
      ] }
  ];

  /* المعرّف حسب الكتاب ورقم الدرس داخله (a = 1A، b = 1B) */
  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    l.i = i;
    if (l.id) return; /* دروس Sounds and Spelling 1B بمعرّفات ثابتة (g01-en-b-sNN) حتى لا تتغير معرّفات الدروس السابقة */
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g01-en-' + b + '-' + String(cnt[b]).padStart(2, '0');
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g01/english'] = {
    grade: 1, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Team Together Oman — Class Book 1A & 1B, Sounds and Spelling Books 1A & 1B (Grade 1) — وِزَارَةُ التَّرْبِيَةِ وَالتَّعْلِيمِ، سَلْطَنَةُ عُمَانَ'
  };
})();
