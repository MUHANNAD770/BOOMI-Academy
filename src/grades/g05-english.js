/* src/grades/g05-english.js — الصف الخامس · اللغة الإنجليزية «Team Together Oman 5A / 5B»
   المصدر: كتابا الطالب Class Book 5A و5B وكتابا النشاط، وزارة التربية والتعليم – سلطنة عُمان.
   المفردات والقواعد والثقافة وفق «Scope and sequence» في الكتابين؛ النصوص من صياغة التطبيق (ملاحظات: tools/grades/g05/english/notes.md).
   «Welcome back» دُمج في الوحدة الأولى.
   المعرّف = g05-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · draw · order */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Talent show · عَرْضُ الْمَوَاهِبِ', ic: '2b50', page: 14,
      ask: 'What are you good at? Who is the tallest person in your family?',
      goals: ['أَصِفُ الْمَظْهَرَ: curly hair, straight hair, a beard, a moustache.', 'أَصِفُ الشَّخْصِيَّةَ: shy, confident, kind, polite, hard-working.', 'أُقَارِنُ: taller than, the tallest · أَتَحَدَّثُ عَنْ مَوَاهِبِي: I’m good at baking.'],
      concepts: ['appearance', 'personality adjectives', 'hobbies', 'present simple with when/before/after', 'comparatives and superlatives', 'be good at'],
      skills: ['reading a police report', 'writing a description of a friend', 'phonics: /eə/ /eɪ/'],
      values: ['Good manners · الْأَدَبُ مَعَ النَّاسِ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Then and now · الْمَاضِي وَالْحَاضِرُ', ic: '1f4f1', page: 36,
      ask: 'Did you have a tablet when you were five? What could you do when you were one?',
      goals: ['أُسَمِّي التِّقْنِيَةَ: computer, keyboard, tablet, email, mobile phone, CD player.', 'أَسْتَخْدِمُ الْمَاضِيَ الْبَسِيطَ: We had a phone, but we didn’t have a mobile phone.', 'أُعَبِّرُ عَنِ الْقُدْرَةِ فِي الْمَاضِي: I could walk but I couldn’t talk.'],
      concepts: ['technology', 'verb phrases', 'past simple', 'could / couldn’t'],
      skills: ['reading a science blog', 'writing a report', 'phonics: -ed /ɪd/ /t/ /d/'],
      values: ['Learn from the past · أَتَعَلَّمُ مِنَ الْمَاضِي'] },
    { n: 3, sem: 1, bk: 'a', t: 'Let’s explore! · هَيَّا نَسْتَكْشِفُ', ic: '1f30d', page: 58,
      ask: 'Will people live on Mars? How deep is the Sea of Oman?',
      goals: ['أُسَمِّي مُفْرَدَاتِ الْفَضَاءِ: planet, star, comet, rocket, satellite, spacesuit.', 'أَقْرَأُ الْأَعْدَادَ الْكَبِيرَةَ: a thousand, ten thousand, a million.', 'أَتَنَبَّأُ بِـ will / won’t، وَأَسْأَلُ بِـ How…?'],
      concepts: ['space', 'big numbers', 'will / won’t', 'How + adjective…?'],
      skills: ['reading a blog post about the ISS', 'writing a blog post', 'phonics: -s /s/ /z/ /ɪz/'],
      values: ['Be curious · حُبُّ الِاسْتِطْلَاعِ'] },
    { n: 4, sem: 1, bk: 'a', t: 'Off to the shops · إِلَى الْمَحَلَّاتِ', ic: '1f6d2', page: 80,
      ask: 'Where can you buy medicine? Do you save your pocket money?',
      goals: ['أُسَمِّي الْمَحَلَّاتِ: butcher’s, greengrocer’s, fishmonger’s, pharmacy, jeweller’s.', 'أَتَحَدَّثُ عَنِ الْمَالِ: save, spend, buy, sell, pocket money.', 'أَسْتَخْدِمُ who/where وَ have to / don’t have to.'],
      concepts: ['shops', 'money and prices', 'relative clauses who / where', 'have to / don’t have to'],
      skills: ['reading an email', 'writing an email to a friend', 'phonics: /ʒ/'],
      values: ['Save money wisely · الِادِّخَارُ وَالِاعْتِدَالُ'] },
    { n: 5, sem: 2, bk: 'b', t: 'Animals in danger · حَيَوَانَاتٌ فِي خَطَرٍ', ic: '1f422', page: 10,
      ask: 'Which animals in Oman are in danger? What were you doing at 7 o’clock yesterday?',
      goals: ['أُسَمِّي حَيَوَانَاتِ الْبَحْرِ: whale, dolphin, shark, turtle, octopus, seahorse.', 'أُسَمِّي حَيَوَانَاتِ الْبَرِّ: Arabian leopard, Arabian tahr, rhino, panda, polar bear.', 'أَسْتَخْدِمُ الْمَاضِيَ الْمُسْتَمِرَّ: The shark was looking for food.'],
      concepts: ['sea animals', 'land animals', 'past continuous', 'past continuous vs past simple'],
      skills: ['reading a magazine article', 'writing a fact file', 'phonics: /ɒ/ /ɔː/'],
      values: ['Protect animals · أَحْمِي الْحَيَوَانَاتِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Staying healthy · الْمُحَافَظَةُ عَلَى الصِّحَّةِ', ic: '1f4aa', page: 32,
      ask: 'What should you do when you have a cold? Why do you exercise?',
      goals: ['أُسَمِّي الْأَمْرَاضَ: a cold, a headache, a sore throat, a toothache, a cough.', 'أَتَحَدَّثُ عَنْ نَمَطِ الْحَيَاةِ الصِّحِّيِّ: do exercise, eat a balanced diet.', 'أَنْصَحُ بِـ should / shouldn’t، وَأُعَبِّرُ عَنِ الْغَرَضِ: I run to be fit.'],
      concepts: ['illnesses', 'healthy lifestyle', 'should / shouldn’t', 'infinitive of purpose'],
      skills: ['reading a magazine article', 'writing a description of how to stay healthy', 'phonics: /ɜː/ /e/'],
      values: ['Look after your body · الْعِنَايَةُ بِالْجِسْمِ'] },
    { n: 7, sem: 2, bk: 'b', t: 'Let’s get creative! · هَيَّا نُبْدِعُ', ic: '1f4a1', page: 54,
      ask: 'Have you ever made bread? What chores have you done today?',
      goals: ['أُسَمِّي الْأَجْهِزَةَ: cooker, oven, microwave, fridge, kettle, blender, toaster.', 'أُسَمِّي الْأَعْمَالَ الْمَنْزِلِيَّةَ: do the washing up, mop the floor, set the table.', 'أَسْتَخْدِمُ الْمُضَارِعَ التَّامَّ: Have you ever…? I have dried the dishes.'],
      concepts: ['machines', 'household chores', 'present perfect with ever', 'present perfect'],
      skills: ['reading an article about accidental inventions', 'writing a blog', 'phonics: /ʌ/ /uː/'],
      values: ['Help at home · أُسَاعِدُ فِي الْبَيْتِ'] },
    { n: 8, sem: 2, bk: 'b', t: 'Into the wild · إِلَى الْبَرِّيَّةِ', ic: '26f0-fe0f', page: 76,
      ask: 'Have you ever been to a desert? What do you need if you go into a cave?',
      goals: ['أُسَمِّي الدُّوَلَ: Oman, Japan, Mexico, Canada, Egypt, Brazil, Morocco.', 'أُسَمِّي التَّضَارِيسَ: desert, jungle, ocean, coast, cliff, cave, stream, path.', 'أُمَيِّزُ: I’ve been to Italy. I went there last month. · If you go into a cave, you need a torch.'],
      concepts: ['countries', 'landscape', 'present perfect vs past simple', 'zero conditional'],
      skills: ['reading a blog post about geocaching', 'writing a blog post about a trip', 'phonics: /ɑː/ /ʌ/'],
      values: ['Explore safely · أَسْتَكْشِفُ بِأَمَانٍ'] }
  ];

  const L = [
    /* ============ Class Book 5A — Semester 1 ============ */
    { u: 1, t: 'Welcome back: Appearance · الْمَظْهَرُ', page: 10, ic: '1f60a',
      read: { t: 'Who’s who?', p: ['Arwa has got long, straight, dark hair. Her brother Hamed has got short, curly hair.', 'Their grandfather has got a grey beard and a moustache. Their cousin Lottie has got fair hair.', 'Every day Arwa has a shower before she goes to school. When she gets home, she does her homework. After she finishes, she plays with Hamed.'] },
      learn: ['Hair: curly · straight · dark · fair · long · short. Face: a beard · a moustache.', 'She has got long, straight hair. He has got a beard.', 'Present simple with when / before / after: I have a shower before I go to school. When Arwa gets home, she does her homework.'],
      acts: [
        { k: 'match', t: 'Opposites · أَصِلُ الْكَلِمَةَ بِضِدِّهَا', pairs: [['curly', 'straight'], ['dark', 'fair'], ['long', 'short']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|have|breakfast|before|I|go|to|school', 'I have breakfast before I go to school']] }
      ],
      quiz: [
        ['Arwa has got long, ___ hair.', ['straight', 'curly', 'grey'], 'long, straight, dark hair.'],
        ['Grandfather has got a grey ___.', ['beard', 'hair', 'eye'], 'a grey beard and a moustache.'],
        ['The opposite of “curly” is:', ['straight', 'dark', 'long'], 'Hair words.'],
        ['I have a shower ___ I go to school.', ['before', 'what', 'who'], 'before + present simple.'],
        ['___ Arwa gets home, she does her homework.', ['When', 'Where', 'Who'], 'when + present simple.'],
        ['Lottie has got ___ hair.', ['fair', 'a beard', 'a moustache'], 'fair = light coloured.']
      ] },
    { u: 1, t: 'Personality adjectives · صِفَاتُ الشَّخْصِيَّةِ', page: 14, ic: '1f9d2',
      read: { t: 'The talent show', p: ['Our school has a talent show today! Sami is a bit shy, but he is very hard-working. He practised juggling every day.', 'Hiba is confident and friendly. She can spell very long words!', 'Before the show, Sami said, “I’m nervous!” Hiba smiled and said, “Don’t worry. You’re great!” She is very kind.'] },
      learn: ['shy ↔ confident · lazy ↔ hard-working · friendly ↔ unfriendly · kind ↔ mean · polite ↔ rude · tidy ↔ untidy.', 'Hobbies: count, spell, do experiments, bake a cake, throw a ball, fix toys, juggle, make a pizza.', 'be good at + verb-ing: I’m good at baking cakes. He’s good at fixing toys.'],
      acts: [
        { k: 'match', t: 'Opposites · الْأَضْدَادُ', pairs: [['shy', 'confident'], ['lazy', 'hard-working'], ['kind', 'mean'], ['polite', 'rude'], ['tidy', 'untidy']] },
        { k: 'pick', t: 'What are you good at? · مَاذَا تُجِيدُ؟', items: [['🎂', 'baking cakes'], ['🧪', 'doing experiments'], ['🤹', 'juggling'], ['🔧', 'fixing toys'], ['🔤', 'spelling']] }
      ],
      quiz: [
        ['Sami is shy, but he is very ___.', ['hard-working', 'lazy', 'rude'], 'He practised every day.'],
        ['The opposite of “polite” is:', ['rude', 'kind', 'tidy'], 'polite ↔ rude.'],
        ['Hiba is good at ___ long words.', ['spelling', 'juggling', 'baking'], 'She can spell very long words.'],
        ['I’m good at ___ cakes.', ['baking', 'bake', 'bakes'], 'be good at + verb-ing.'],
        ['Someone who helps others is:', ['kind', 'mean', 'lazy'], 'kind.'],
        ['My room is always clean. I’m ___.', ['tidy', 'untidy', 'shy'], 'tidy.']
      ] },
    { u: 1, t: 'Comparatives and superlatives · الْمُقَارَنَةُ وَالتَّفْضِيلُ', page: 18, ic: '1f4cf',
      read: { t: 'My family', p: ['My mum is shorter than me. She’s the shortest person in our family!', 'My brother is taller than my dad. He’s the tallest.', 'My grandmother is the kindest person I know, and my little sister is the funniest!'] },
      learn: ['short → shorter → the shortest · tall → taller → the tallest.', 'big → bigger → the biggest · funny → funnier → the funniest.', 'Irregular: good → better → the best · bad → worse → the worst.'],
      acts: [
        { k: 'match', t: 'Comparative → superlative', pairs: [['taller', 'the tallest'], ['bigger', 'the biggest'], ['funnier', 'the funniest'], ['better', 'the best'], ['worse', 'the worst']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'My|brother|is|taller|than|my|dad', 'My brother is taller than my dad']] }
      ],
      quiz: [
        ['My mum is ___ than me.', ['shorter', 'shortest', 'short'], 'comparative + than.'],
        ['He’s the ___ person in our family.', ['tallest', 'taller', 'tall'], 'the + superlative.'],
        ['good → better → ___', ['the best', 'the goodest', 'the better'], 'irregular.'],
        ['big → ___', ['bigger', 'biger', 'more big'], 'double the g.'],
        ['funny → the ___', ['funniest', 'funnyest', 'most funny'], 'y → i + est.'],
        ['A camel is ___ than a cat.', ['bigger', 'smaller', 'the biggest'], 'comparison.']
      ] },
    { u: 1, t: 'Culture: Good manners around the world · آدَابٌ حَوْلَ الْعَالَمِ', page: 24, ic: '1f91d',
      read: { t: 'Good manners', p: ['In Oman, we greet guests and offer them coffee and dates. We use our right hand.', 'In Japan, people bow when they say hello. In many countries, people shake hands.', 'Everywhere in the world, it is polite to say “please” and “thank you” and to listen when others speak.'] },
      learn: ['Describing people: He’s very friendly. She’s really kind.', 'Polite words: please · thank you · excuse me · sorry.', 'Writing a description of a friend: name, appearance, personality, what he/she is good at.'],
      acts: [
        { k: 'match', t: 'Country → custom · أَصِلُ', pairs: [['Oman', 'offer coffee and dates'], ['Japan', 'bow to say hello'], ['many countries', 'shake hands']] },
        { k: 'draw', t: 'أَرْسُمُ صَدِيقِي وَأَكْتُبُ: My friend’s name is … He/She has got … He/She is … He/She is good at …' }
      ],
      quiz: [
        ['In Oman, we offer guests coffee and ___.', ['dates', 'pizza', 'cake'], 'Omani hospitality.'],
        ['In Japan, people ___ to say hello.', ['bow', 'jump', 'clap'], 'A Japanese custom.'],
        ['It is polite to say:', ['thank you', 'go away', 'be quiet'], 'good manners.'],
        ['“He’s very friendly.” describes his:', ['personality', 'hair', 'height'], 'personality adjective.'],
        ['We should ___ when others speak.', ['listen', 'shout', 'leave'], 'good manners.'],
        ['“Excuse me” is a ___ phrase.', ['polite', 'rude', 'sad'], 'polite words.']
      ] },
    /* ---------- Unit 2 ---------- */
    { u: 2, t: 'Technology then and now · التِّقْنِيَةُ قَدِيمًا وَحَدِيثًا', page: 36, ic: '1f4f1',
      read: { t: 'Grandpa’s phone', p: ['Fifty years ago, my grandpa didn’t have a mobile phone. He had a telephone at home.', 'He wrote letters and posted them. Now he sends emails and calls me on his mobile phone!', 'He listened to music on a CD player. Now I study on a tablet with a keyboard and a mouse.'] },
      learn: ['Technology: computer · keyboard · mouse · tablet · email · letter · telephone · mobile phone · CD player.', 'Verbs: carry · call · study.', 'Past simple: had · wrote · posted · listened. Negative: didn’t have.'],
      acts: [
        { k: 'match', t: 'Then → now · قَدِيمًا ← حَدِيثًا', pairs: [['letter', 'email'], ['telephone', 'mobile phone'], ['CD player', 'music app'], ['notebook', 'tablet']] },
        { k: 'pick', t: 'What do you use every day?', items: [['💻', 'computer'], ['📱', 'tablet'], ['⌨️', 'keyboard'], ['🖱️', 'mouse'], ['📧', 'email']] }
      ],
      quiz: [
        ['Grandpa ___ a mobile phone fifty years ago.', ['didn’t have', 'has', 'doesn’t has'], 'past simple negative.'],
        ['He wrote letters and ___ them.', ['posted', 'post', 'posting'], 'past simple.'],
        ['Today we send ___ instead of letters.', ['emails', 'CDs', 'keyboards'], 'technology now.'],
        ['You type with a:', ['keyboard', 'mouse', 'CD'], 'technology words.'],
        ['have → past:', ['had', 'haved', 'has'], 'irregular.'],
        ['write → past:', ['wrote', 'writed', 'writes'], 'irregular.']
      ] },
    { u: 2, t: 'Past simple questions · أَسْئِلَةُ الْمَاضِي', page: 40, ic: '1f4c5',
      read: { t: 'Ten years ago', p: ['Did you have a phone ten years ago? — We had a phone in the house, but we didn’t have a mobile phone.', 'Did your dad send emails? — Yes, he did. Did he have a tablet? — No, he didn’t.', 'Yesterday I made a sandwich, told a story and won a race!'] },
      learn: ['Did you have…? — Yes, I did. / No, I didn’t.', 'Verbs: post a letter · send an email · make a face · tell a story · hold a pen · win a race · make a sandwich · tie a shoelace.', 'Irregular past: send → sent · make → made · tell → told · hold → held · win → won · tie → tied.'],
      acts: [
        { k: 'match', t: 'Verb → past', pairs: [['send', 'sent'], ['make', 'made'], ['tell', 'told'], ['win', 'won'], ['hold', 'held']] },
        { k: 'match', t: 'Verb + noun', pairs: [['tie', 'a shoelace'], ['win', 'a race'], ['tell', 'a story'], ['post', 'a letter']] }
      ],
      quiz: [
        ['___ you have a tablet last year?', ['Did', 'Do', 'Does'], 'past question.'],
        ['Did he send emails? — Yes, he ___.', ['did', 'does', 'sent'], 'short answer.'],
        ['win → past:', ['won', 'winned', 'wan'], 'irregular.'],
        ['Yesterday I ___ a story.', ['told', 'tell', 'telled'], 'past simple.'],
        ['You ___ a shoelace.', ['tie', 'send', 'post'], 'collocation.'],
        ['Did you make a sandwich? — No, I ___.', ['didn’t', 'don’t', 'wasn’t'], 'short answer.']
      ] },
    { u: 2, t: 'could / couldn’t · كُنْتُ أَسْتَطِيعُ', page: 44, ic: '1f9d2',
      read: { t: 'When I was little', p: ['When I was one, I could walk but I couldn’t talk.', 'When I was four, I could ride a bike, but I couldn’t read.', 'Now I can read, write and use a computer!'] },
      learn: ['could = can في الْمَاضِي: I could swim when I was six.', 'couldn’t = could not: I couldn’t read when I was three.', 'Question: Could you swim when you were five? — Yes, I could. / No, I couldn’t.'],
      acts: [
        { k: 'match', t: 'Present → past', pairs: [['can', 'could'], ['can’t', 'couldn’t'], ['is', 'was'], ['have', 'had']] },
        { k: 'draw', t: 'أَرْسُمُ نَفْسِي صَغِيرًا وَأَكْتُبُ: When I was three, I could … but I couldn’t …' }
      ],
      quiz: [
        ['When I was one, I could walk but I ___ talk.', ['couldn’t', 'can’t', 'don’t'], 'past ability.'],
        ['can → past:', ['could', 'canned', 'cans'], 'modal past.'],
        ['Could you swim when you were five? — Yes, I ___.', ['could', 'can', 'did'], 'short answer.'],
        ['When I was four, I ___ ride a bike.', ['could', 'can', 'cans'], 'past ability.'],
        ['couldn’t = ', ['could not', 'can not', 'did not'], 'contraction.'],
        ['Now I ___ use a computer.', ['can', 'could', 'couldn’t'], 'present ability.']
      ] },
    { u: 2, t: 'Culture: World museums · مَتَاحِفُ الْعَالَمِ', page: 48, ic: '1f3f0',
      read: { t: 'A visit to the National Museum', p: ['Last week we visited the National Museum in Muscat. We looked at old ships, coins and jewellery.', 'We learned about life in Oman long ago. People couldn’t buy food in big supermarkets; they went to the souq.', 'At the information desk, I said, “I’d like some information about the museum, please.”'] },
      learn: ['Asking for information: I’d like some information about…, please. What time does it open?', 'Pronunciation -ed: /ɪd/ visited · /t/ looked · /d/ cried.', 'Writing a report: title, when, where, what we saw, what we learned.'],
      acts: [
        { k: 'match', t: '-ed sound · نُطْقُ -ed', fixed: ['/ɪd/', '/t/', '/d/'], pairs: [['visited', '/ɪd/'], ['looked', '/t/'], ['cried', '/d/'], ['wanted', '/ɪd/'], ['walked', '/t/']] },
        { k: 'pick', t: 'Things in a museum', items: [['⛵', 'old ships'], ['🪙', 'coins'], ['💍', 'jewellery'], ['🏺', 'pottery']] }
      ],
      quiz: [
        ['We ___ the National Museum last week.', ['visited', 'visit', 'visits'], 'past simple.'],
        ['“visited” ends with the sound:', ['/ɪd/', '/t/', '/d/'], 'after t or d.'],
        ['“looked” ends with the sound:', ['/t/', '/ɪd/', '/d/'], 'after k.'],
        ['I’d like some ___ about the museum, please.', ['information', 'informations', 'inform'], 'polite request.'],
        ['The National Museum is in:', ['Muscat', 'Salalah', 'Sur'], 'capital city.'],
        ['Long ago people bought food at the:', ['souq', 'supermarket', 'airport'], 'traditional market.']
      ] },
    /* ---------- Unit 3 ---------- */
    { u: 3, t: 'Space words · مُفْرَدَاتُ الْفَضَاءِ', page: 58, ic: '1f30d',
      read: { t: 'Our solar system', p: ['The Sun is a star. Eight planets go round it. The Earth is one of them, and the Moon goes round the Earth.', 'Astronauts travel into space in a rocket. They wear a spacesuit. Some live on a space station.', 'Scientists look at stars and comets through a telescope. Satellites help us with phones and maps.'] },
      learn: ['Space: Sun · Moon · Earth · planet · star · solar system · telescope · comet · rocket · space station · spacesuit · satellite.', 'Planets: Mercury · Venus · Earth · Mars · Jupiter · Saturn · Uranus · Neptune.', 'The Sun is a star. The Earth is a planet.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['rocket', 'takes astronauts into space'], ['telescope', 'helps us see stars'], ['spacesuit', 'clothes for astronauts'], ['satellite', 'goes round the Earth and helps phones']] },
        { k: 'order', t: 'Order the first four planets from the Sun', items: [['رَتِّبْ', 'Mercury|Venus|Earth|Mars', 'Mercury Venus Earth Mars']] }
      ],
      quiz: [
        ['The Sun is a:', ['star', 'planet', 'moon'], 'It gives light.'],
        ['The Moon goes round the:', ['Earth', 'Sun only', 'Mars'], 'our moon.'],
        ['Astronauts wear a:', ['spacesuit', 'raincoat', 'uniform'], 'space clothes.'],
        ['We look at stars through a:', ['telescope', 'rocket', 'satellite'], 'space word.'],
        ['How many planets go round the Sun?', ['eight', 'nine', 'ten'], 'solar system.'],
        ['The planet with big rings is:', ['Saturn', 'Mars', 'Venus'], 'rings.']
      ] },
    { u: 3, t: 'Big numbers and How…? · الْأَعْدَادُ الْكَبِيرَةُ', page: 62, ic: '1f522',
      read: { t: 'Amazing facts', p: ['How far is the Moon? It’s about three hundred and eighty-four thousand kilometres away!', 'How high is Jebel Shams? It’s about three thousand metres high.', 'How deep is the Sea of Oman? In some places it’s more than three thousand metres deep.'] },
      learn: ['100 a hundred · 500 five hundred · 1,000 a thousand · 5,000 five thousand · 10,000 ten thousand · 50,000 fifty thousand · 100,000 a hundred thousand · 1,000,000 a million.', 'How + adjective: How far…? How high…? How deep…? How long…? How old…?', 'It’s about three thousand metres high.'],
      acts: [
        { k: 'match', t: 'Number → words', pairs: [['1,000', 'a thousand'], ['10,000', 'ten thousand'], ['100,000', 'a hundred thousand'], ['1,000,000', 'a million'], ['500', 'five hundred']] },
        { k: 'match', t: 'Question → answer', pairs: [['How high is the mountain?', 'about 3,000 metres high'], ['How deep is the sea?', 'about 3,000 metres deep'], ['How old is your grandpa?', 'seventy years old']] }
      ],
      quiz: [
        ['1,000,000 =', ['a million', 'a thousand', 'ten thousand'], 'big numbers.'],
        ['___ high is Jebel Shams?', ['How', 'What', 'Who'], 'How + adjective.'],
        ['10,000 =', ['ten thousand', 'a hundred', 'a million'], 'big numbers.'],
        ['How ___ is the Sea of Oman? — 3,000 metres.', ['deep', 'old', 'fast'], 'depth.'],
        ['The highest mountain in Oman:', ['Jebel Shams', 'Jebel Akhdar', 'Jebel Harim'], 'about 3,000 m.'],
        ['50,000 =', ['fifty thousand', 'five thousand', 'five hundred'], 'big numbers.']
      ] },
    { u: 3, t: 'will / won’t · الْمُسْتَقْبَلُ', page: 66, ic: '1f680',
      read: { t: 'In the future', p: ['In the future, people will live on the Moon. They won’t drive cars; they’ll fly in small rockets!', 'It’s my brother’s birthday tomorrow. I’ll get him a present. I won’t get him a book – he’s got lots of books!', 'Will we visit Mars one day? — Yes, we will!'] },
      learn: ['will + verb: I’ll get him a present. People will live on the Moon.', 'won’t = will not: I won’t get him a book.', 'Will you…? — Yes, I will. / No, I won’t.'],
      acts: [
        { k: 'match', t: 'Short forms', pairs: [['I will', 'I’ll'], ['will not', 'won’t'], ['they will', 'they’ll'], ['she will', 'she’ll']] },
        { k: 'draw', t: 'أَرْسُمُ مَدِينَةَ الْمُسْتَقْبَلِ وَأَكْتُبُ: In the future, people will … They won’t …' }
      ],
      quiz: [
        ['In the future, people ___ live on the Moon.', ['will', 'did', 'were'], 'future.'],
        ['won’t = ', ['will not', 'want not', 'was not'], 'contraction.'],
        ['I ___ get him a book. He’s got lots!', ['won’t', 'will', 'did'], 'negative future.'],
        ['Will we visit Mars? — Yes, we ___.', ['will', 'do', 'are'], 'short answer.'],
        ['I’ll = ', ['I will', 'I all', 'I would not'], 'contraction.'],
        ['Tomorrow it ___ be sunny.', ['will', 'was', 'did'], 'prediction.']
      ] },
    { u: 3, t: 'Culture: Frankincense Land · أَرْضُ اللُّبَانِ', page: 70, ic: '1f33f',
      read: { t: 'Frankincense Land', p: ['In Dhofar, in the south of Oman, there are special trees. They give frankincense.', 'Long ago, people carried frankincense on camels and ships to many countries. Al Baleed and Sumhuram were important old cities.', 'Today you can visit the Museum of the Frankincense Land in Salalah and learn about Oman’s history.'] },
      learn: ['Frankincense comes from trees in Dhofar.', 'Pronunciation -s: /s/ astronauts, likes · /z/ others, beds · /ɪz/ races, places.', 'Writing a blog post: title, date, what I did, what I saw, how I felt.'],
      acts: [
        { k: 'match', t: '-s sound · نُطْقُ -s', fixed: ['/s/', '/z/', '/ɪz/'], pairs: [['likes', '/s/'], ['beds', '/z/'], ['places', '/ɪz/'], ['astronauts', '/s/'], ['races', '/ɪz/']] },
        { k: 'pick', t: 'Frankincense Land · أَرْضُ اللُّبَانِ', items: [['🌳', 'frankincense trees'], ['🐪', 'camels'], ['⛵', 'ships'], ['🏛️', 'Al Baleed'], ['🏺', 'museum']] }
      ],
      quiz: [
        ['Frankincense trees grow in:', ['Dhofar', 'Musandam', 'Muscat'], 'south of Oman.'],
        ['People carried frankincense on camels and:', ['ships', 'planes', 'trains'], 'long ago.'],
        ['The Museum of the Frankincense Land is in:', ['Salalah', 'Nizwa', 'Sohar'], 'Dhofar.'],
        ['“places” ends with the sound:', ['/ɪz/', '/s/', '/z/'], 'after s/ce.'],
        ['“beds” ends with the sound:', ['/z/', '/s/', '/ɪz/'], 'after d.'],
        ['An old city in Dhofar:', ['Sumhuram', 'Tokyo', 'Paris'], 'history.']
      ] },
    /* ---------- Unit 4 ---------- */
    { u: 4, t: 'Shops · الْمَحَلَّاتُ', page: 80, ic: '1f6d2',
      read: { t: 'Shopping in Muttrah', p: ['On Saturday, we went shopping. First, we went to the butcher’s to buy meat, and then to the greengrocer’s for fruit and vegetables.', 'We bought fish at the fishmonger’s and medicine at the pharmacy.', 'My sister wanted a ring from the jeweller’s, and I bought a ball at the sports shop.'] },
      learn: ['butcher’s (meat) · greengrocer’s (fruit and vegetables) · fishmonger’s (fish) · pharmacy (medicine) · jeweller’s (rings) · kiosk (newspapers, snacks).', 'Also: sports shop · gift shop · phone shop · corner shop · shoe shop · toy shop.', 'You can buy meat at the butcher’s.'],
      acts: [
        { k: 'match', t: 'Shop → what you buy', pairs: [['butcher’s', 'meat'], ['greengrocer’s', 'fruit and vegetables'], ['fishmonger’s', 'fish'], ['pharmacy', 'medicine'], ['jeweller’s', 'a ring']] },
        { k: 'pick', t: 'Shops near my house', items: [['🏪', 'corner shop'], ['👟', 'shoe shop'], ['🧸', 'toy shop'], ['📱', 'phone shop'], ['🎁', 'gift shop']] }
      ],
      quiz: [
        ['You buy meat at the:', ['butcher’s', 'pharmacy', 'jeweller’s'], 'shops.'],
        ['You buy medicine at the:', ['pharmacy', 'butcher’s', 'toy shop'], 'shops.'],
        ['You buy fish at the:', ['fishmonger’s', 'greengrocer’s', 'kiosk'], 'shops.'],
        ['You buy fruit at the:', ['greengrocer’s', 'jeweller’s', 'shoe shop'], 'shops.'],
        ['A ring comes from the:', ['jeweller’s', 'butcher’s', 'sports shop'], 'shops.'],
        ['You buy a football at the:', ['sports shop', 'pharmacy', 'fishmonger’s'], 'shops.']
      ] },
    { u: 4, t: 'Money and have to · الْمَالُ وَالْوَاجِبُ', page: 84, ic: '1fa99',
      read: { t: 'My money box', p: ['I get pocket money every week. I don’t spend it all. I save some in my money box.', 'I have to save for three months to buy a new bike. I don’t have to buy it now – I can wait.', 'My dad keeps his money in a wallet, and my mum has a purse.'] },
      learn: ['Money: money box · purse · wallet · get pocket money · save · spend · buy · sell.', 'have to = it’s necessary: I have to save. · don’t have to = it’s not necessary: I don’t have to buy it now.', 'He has to… · She doesn’t have to…'],
      acts: [
        { k: 'match', t: 'Opposites', pairs: [['buy', 'sell'], ['save', 'spend']] },
        { k: 'match', t: 'Necessary or not?', fixed: ['have to', 'don’t have to'], pairs: [['wear a uniform at school', 'have to'], ['go to school on Friday', 'don’t have to'], ['do my homework', 'have to'], ['buy lunch every day', 'don’t have to']] }
      ],
      quiz: [
        ['I ___ some money in my money box.', ['save', 'spend', 'sell'], 'keep for later.'],
        ['The opposite of “buy” is:', ['sell', 'save', 'spend'], 'opposites.'],
        ['I ___ to do my homework.', ['have', 'has', 'having'], 'have to.'],
        ['She ___ to go to school on Friday.', ['doesn’t have', 'don’t have', 'hasn’t'], 'third person negative.'],
        ['Dad keeps his money in a:', ['wallet', 'kettle', 'kiosk'], 'money words.'],
        ['“don’t have to” means:', ['it’s not necessary', 'it’s not allowed', 'it’s necessary'], 'meaning.']
      ] },
    { u: 4, t: 'Relative clauses who / where · الْأَسْمَاءُ الْمَوْصُولَةُ', page: 88, ic: '1f4ac',
      read: { t: 'In the souq', p: ['That’s the man who sells the best halwa in Nizwa!', 'This is the shop where my brother works.', 'She’s the girl who helped me find my wallet.'] },
      learn: ['who → for people: It’s the man who we saw earlier.', 'where → for places: We’re in the shop where my brother works.', 'Join two sentences: That’s the woman. She sells dates. → That’s the woman who sells dates.'],
      acts: [
        { k: 'match', t: 'who or where?', fixed: ['who', 'where'], pairs: [['the boy ___ won the race', 'who'], ['the shop ___ I buy shoes', 'where'], ['the teacher ___ helps me', 'who'], ['the park ___ we play', 'where']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'This|is|the|shop|where|my|brother|works', 'This is the shop where my brother works']] }
      ],
      quiz: [
        ['That’s the man ___ sells halwa.', ['who', 'where', 'what'], 'people → who.'],
        ['This is the shop ___ my brother works.', ['where', 'who', 'when'], 'places → where.'],
        ['She’s the girl ___ helped me.', ['who', 'where', 'which place'], 'people.'],
        ['the park ___ we play football', ['where', 'who', 'what'], 'places.'],
        ['We use “who” for:', ['people', 'places', 'times'], 'rule.'],
        ['We use “where” for:', ['places', 'people', 'animals'], 'rule.']
      ] },
    { u: 4, t: 'Culture: The world of the corner shop · عَالَمُ الدُّكَّانِ', page: 92, ic: '1f3ea',
      read: { t: 'Dear Lottie', p: ['Dear Lottie, Yesterday I went to the corner shop near my house. It’s small, but it has everything: bread, milk, juice and sweets!', 'The shopkeeper is very friendly. He knows everyone in our street. It’s a pleasure to visit him.', 'What shops are there near your house? Write soon! Love, Arwa'] },
      learn: ['Writing an email: Dear … · say what you did · ask a question · Love / Best wishes, …', 'Pronunciation /ʒ/: pleasure · treasure · usually.', 'Corner shops are small shops in neighbourhoods that sell everyday things.'],
      acts: [
        { k: 'order', t: 'Order the email · أُرَتِّبُ الرِّسَالَةَ', items: [['رَتِّبْ', 'Dear Lottie,|Yesterday I went to the corner shop.|What shops are near your house?|Love, Arwa', 'Dear Lottie, Yesterday I went to the corner shop. What shops are near your house? Love, Arwa']] },
        { k: 'draw', t: 'أَرْسُمُ دُكَّانَ حَيِّنَا وَأَكْتُبُ إِعْلَانًا قَصِيرًا: Come to … ! You can buy …' }
      ],
      quiz: [
        ['An email starts with:', ['Dear …', 'Goodbye', 'The end'], 'greeting.'],
        ['The corner shop sells:', ['everyday things', 'cars', 'planes'], 'small shop.'],
        ['The shopkeeper is very:', ['friendly', 'rude', 'lazy'], 'from the email.'],
        ['“pleasure” has the sound:', ['/ʒ/', '/s/', '/z/'], 'pronunciation.'],
        ['We end an email with:', ['Love, Arwa', 'Dear Arwa', 'Hello Arwa'], 'closing.'],
        ['Arwa asks Lottie about:', ['shops near her house', 'her school', 'her bike'], 'question in the email.']
      ] },
    /* ============ Class Book 5B — Semester 2 ============ */
    /* ---------- Unit 5 ---------- */
    { u: 5, t: 'Sea animals · حَيَوَانَاتُ الْبَحْرِ', page: 10, ic: '1f422',
      read: { t: 'In the Sea of Oman', p: ['The sea near Oman is full of life. Whales and dolphins swim in the deep water, and turtles lay their eggs on the beaches at Ras al Jinz.', 'Divers can see rays, seahorses, octopuses and jellyfish. Some sharks live there too.', 'Fishermen catch lobsters and squid. Oysters live on the rocks.'] },
      learn: ['Sea animals: whale · dolphin · shark · seal · jellyfish · octopus · squid · lobster · oyster · seahorse · turtle · ray.', 'Turtles lay eggs on the beach at Ras al Jinz.', 'A whale is bigger than a dolphin. The whale is the biggest sea animal.'],
      acts: [
        { k: 'pick', t: 'Sea animals · حَيَوَانَاتُ الْبَحْرِ', items: [['🐋', 'whale'], ['🐬', 'dolphin'], ['🦈', 'shark'], ['🐙', 'octopus'], ['🐢', 'turtle'], ['🦞', 'lobster']] },
        { k: 'match', t: 'Animal → fact', pairs: [['turtle', 'lays eggs on the beach'], ['octopus', 'has eight arms'], ['whale', 'the biggest sea animal'], ['seahorse', 'a small fish with a horse’s head']] }
      ],
      quiz: [
        ['Turtles lay eggs at:', ['Ras al Jinz', 'Jebel Shams', 'Nizwa Fort'], 'Omani beach.'],
        ['An octopus has ___ arms.', ['eight', 'six', 'ten'], 'octo = 8.'],
        ['The biggest sea animal is the:', ['whale', 'shark', 'seal'], 'whales are huge.'],
        ['A small fish with a horse’s head:', ['seahorse', 'ray', 'squid'], 'sea animals.'],
        ['Oysters live on:', ['rocks', 'trees', 'sand dunes'], 'from the text.'],
        ['A dolphin is ___ than a whale.', ['smaller', 'bigger', 'the biggest'], 'comparison.']
      ] },
    { u: 5, t: 'Land animals in danger · حَيَوَانَاتُ الْبَرِّ الْمُهَدَّدَةُ', page: 14, ic: '1f43c',
      read: { t: 'Animals in danger', p: ['Some animals are in danger. There aren’t many Arabian leopards left in the mountains of Dhofar.', 'The Arabian tahr lives only in the Hajar Mountains of Oman and the UAE.', 'Pandas, gorillas, rhinos and polar bears are in danger too. People are trying to protect them.'] },
      learn: ['Land animals: Arabian leopard · rhino · gorilla · panda · Arabian camel · Arabian tahr · koala · polar bear.', 'in danger = قَدْ يَخْتَفِي مِنَ الْعَالَمِ.', 'We can help: don’t hunt, protect their homes, don’t throw rubbish.'],
      acts: [
        { k: 'match', t: 'Animal → home', pairs: [['polar bear', 'the Arctic'], ['panda', 'China'], ['koala', 'Australia'], ['Arabian tahr', 'Hajar Mountains']] },
        { k: 'draw', t: 'أَرْسُمُ حَيَوَانًا مُهَدَّدًا وَأَكْتُبُ: The … is in danger. We can help it by …' }
      ],
      quiz: [
        ['The Arabian tahr lives in the:', ['Hajar Mountains', 'Arctic', 'ocean'], 'Oman and UAE.'],
        ['Arabian leopards live in the mountains of:', ['Dhofar', 'Japan', 'Canada'], 'south of Oman.'],
        ['A polar bear lives in the:', ['Arctic', 'desert', 'jungle'], 'cold places.'],
        ['Pandas come from:', ['China', 'Oman', 'Brazil'], 'animal homes.'],
        ['“in danger” means the animal ___.', ['might disappear', 'is very big', 'is happy'], 'meaning.'],
        ['How can we help animals?', ['protect their homes', 'hunt them', 'throw rubbish'], 'protection.']
      ] },
    { u: 5, t: 'Past continuous · الْمَاضِي الْمُسْتَمِرُّ', page: 18, ic: '1f40b',
      read: { t: 'A surprise at sea', p: ['Yesterday at ten o’clock, we were sailing near Muscat. Dad was driving the boat and I was taking photos.', 'Suddenly, a whale jumped out of the water! While we were watching it, two dolphins swam next to the boat.', 'The whale wasn’t looking for food; it was playing!'] },
      learn: ['was / were + verb-ing: I was taking photos. We were sailing.', 'Negative: The whale wasn’t looking for food.', 'Past continuous + past simple: While we were watching the whale, two dolphins swam next to the boat.'],
      acts: [
        { k: 'match', t: 'was or were?', fixed: ['was', 'were'], pairs: [['I ___ sailing', 'was'], ['We ___ watching', 'were'], ['Dad ___ driving', 'was'], ['They ___ swimming', 'were']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'While|we|were|watching|the|whale,|a|dolphin|jumped', 'While we were watching the whale, a dolphin jumped']] }
      ],
      quiz: [
        ['We ___ sailing at ten o’clock.', ['were', 'was', 'are'], 'we → were.'],
        ['Dad ___ driving the boat.', ['was', 'were', 'is'], 'he → was.'],
        ['The whale ___ looking for food.', ['wasn’t', 'weren’t', 'didn’t'], 'negative.'],
        ['While we were watching, a dolphin ___.', ['jumped', 'was jump', 'jumping'], 'interrupting action.'],
        ['What were you doing? — I ___ taking photos.', ['was', 'were', 'did'], 'I → was.'],
        ['Past continuous = was/were + ___', ['verb-ing', 'verb-ed', 'to + verb'], 'form.']
      ] },
    { u: 5, t: 'Culture: Helping animals in Oman · حِمَايَةُ الْحَيَوَانِ فِي عُمَانَ', page: 24, ic: '1f331',
      read: { t: 'Oman protects its animals', p: ['Oman has special nature reserves. At the Arabian Oryx Sanctuary in Al Wusta, the oryx can live safely.', 'At Ras al Jinz, rangers look after the turtles and their eggs. Visitors must be quiet and use no bright lights.', 'Fact file — Green turtle: Home: the sea. Food: sea grass. Danger: plastic rubbish.'] },
      learn: ['A fact file: name · home · food · size · danger · how to help.', 'Nature reserve = place where animals are protected.', 'Rules: Don’t touch the eggs. Don’t use bright lights. Take your rubbish home.'],
      acts: [
        { k: 'match', t: 'Fact file: green turtle', pairs: [['Home', 'the sea'], ['Food', 'sea grass'], ['Danger', 'plastic rubbish']] },
        { k: 'draw', t: 'أَكْتُبُ بِطَاقَةَ حَقَائِقَ (fact file) عَنِ الْمَهَا الْعَرَبِيِّ: Home … Food … Danger …' }
      ],
      quiz: [
        ['The Arabian oryx lives safely in a:', ['sanctuary', 'shop', 'museum'], 'nature reserve.'],
        ['At Ras al Jinz, rangers look after:', ['turtles', 'camels', 'pandas'], 'turtle reserve.'],
        ['Green turtles eat:', ['sea grass', 'meat', 'bread'], 'fact file.'],
        ['A danger for turtles is:', ['plastic rubbish', 'sea grass', 'clean water'], 'pollution.'],
        ['At the beach at night we should not use:', ['bright lights', 'quiet voices', 'our eyes'], 'turtle rules.'],
        ['A fact file gives:', ['facts about something', 'a story', 'a poem'], 'text type.']
      ] },
    /* ---------- Unit 6 ---------- */
    { u: 6, t: 'Illnesses · الْأَمْرَاضُ', page: 32, ic: '1f912',
      read: { t: 'At the doctor’s', p: ['Doctor: What’s the matter? — Salim: I’ve got a sore throat and a cough.', 'Doctor: Have you got a high temperature? — Salim: Yes, I have. And I feel dizzy.', 'Doctor: You’ve got a cold. Drink lots of water and rest at home.'] },
      learn: ['Illnesses: a cold · a headache · a sore throat · a stomachache · a high temperature · a toothache · a runny nose · an earache · a cough · a rash.', 'I feel dizzy. I feel sick.', 'What’s the matter? — I’ve got a headache.'],
      acts: [
        { k: 'match', t: 'Where does it hurt?', pairs: [['headache', 'head'], ['toothache', 'tooth'], ['earache', 'ear'], ['stomachache', 'stomach'], ['sore throat', 'throat']] },
        { k: 'pick', t: 'I’ve got… · أَشْعُرُ بِـ', items: [['🤧', 'a cold'], ['🤒', 'a high temperature'], ['😷', 'a cough'], ['🤕', 'a headache'], ['😵', 'dizzy']] }
      ],
      quiz: [
        ['What’s the ___? — I’ve got a cough.', ['matter', 'time', 'name'], 'at the doctor’s.'],
        ['Pain in your tooth:', ['toothache', 'earache', 'headache'], 'illness.'],
        ['Pain in your ear:', ['earache', 'stomachache', 'rash'], 'illness.'],
        ['Salim has got a:', ['cold', 'broken arm', 'rash'], 'from the dialogue.'],
        ['I ___ got a sore throat.', ['’ve', '’m', '’s'], 'I have got.'],
        ['When you feel the room is turning, you feel:', ['dizzy', 'happy', 'tidy'], 'feelings.']
      ] },
    { u: 6, t: 'should / shouldn’t · النَّصِيحَةُ', page: 36, ic: '1f48a',
      read: { t: 'Good advice', p: ['I’ve got a headache. — You should rest and drink some water. You shouldn’t play computer games.', 'I’ve got a toothache. — You should go to the dentist. You shouldn’t eat sweets.', 'I’ve got a cold. — You should stay warm. You shouldn’t go swimming.'] },
      learn: ['should + verb = نَصِيحَةٌ: You should go to the doctor.', 'shouldn’t + verb: You shouldn’t eat junk food.', 'Should I…? — Yes, you should. / No, you shouldn’t.'],
      acts: [
        { k: 'match', t: 'Problem → advice', pairs: [['I’ve got a toothache.', 'You should go to the dentist.'], ['I’ve got a headache.', 'You should rest.'], ['I’m very tired.', 'You should go to bed early.'], ['I’ve got a cold.', 'You should stay warm.']] },
        { k: 'match', t: 'should or shouldn’t?', fixed: ['should', 'shouldn’t'], pairs: [['drink water', 'should'], ['eat lots of sweets', 'shouldn’t'], ['wash your hands', 'should'], ['stay up very late', 'shouldn’t']] }
      ],
      quiz: [
        ['I’ve got a toothache. — You ___ go to the dentist.', ['should', 'shouldn’t', 'don’t'], 'advice.'],
        ['You ___ eat lots of sweets.', ['shouldn’t', 'should', 'are'], 'bad for teeth.'],
        ['Should I rest? — Yes, you ___.', ['should', 'do', 'are'], 'short answer.'],
        ['should + ___', ['verb', 'verb-ing', 'to + verb'], 'form: You should go.'],
        ['You’ve got a cold. You shouldn’t go ___.', ['swimming', 'to bed', 'home'], 'advice.'],
        ['“should” gives:', ['advice', 'the past', 'a question word'], 'meaning.']
      ] },
    { u: 6, t: 'Healthy lifestyle and purpose · نَمَطُ حَيَاةٍ صِحِّيٌّ', page: 40, ic: '1f4aa',
      read: { t: 'Fit and healthy', p: ['My uncle is very fit. He runs every morning to stay healthy.', 'He eats a balanced diet: fruit, vegetables, fish, rice and bread. He doesn’t eat junk food.', 'In the evening he relaxes. He reads a book to rest his mind.'] },
      learn: ['healthy ↔ unhealthy · fit ↔ unfit · do exercise · relax · eat a balanced diet · eat junk food.', 'Infinitive of purpose (لِكَيْ): He runs to stay healthy. I drink water to feel better.', 'Why do you exercise? — To be fit.'],
      acts: [
        { k: 'match', t: 'Opposites', pairs: [['healthy', 'unhealthy'], ['fit', 'unfit'], ['a balanced diet', 'junk food']] },
        { k: 'match', t: 'Why? → to…', pairs: [['I run', 'to stay fit'], ['I go to bed early', 'to have energy'], ['I brush my teeth', 'to keep them clean'], ['I drink water', 'to feel better']] }
      ],
      quiz: [
        ['He runs ___ stay healthy.', ['to', 'for', 'at'], 'infinitive of purpose.'],
        ['The opposite of “fit” is:', ['unfit', 'healthy', 'relax'], 'opposites.'],
        ['Fruit, vegetables and fish make a ___ diet.', ['balanced', 'junk', 'unhealthy'], 'healthy food.'],
        ['Burgers and crisps every day are:', ['junk food', 'a balanced diet', 'exercise'], 'unhealthy.'],
        ['Why do you brush your teeth? — ___ keep them clean.', ['To', 'For', 'Because'], 'purpose.'],
        ['Reading a book helps you:', ['relax', 'run', 'cough'], 'lifestyle.']
      ] },
    { u: 6, t: 'Culture: What’s for lunch? · مَاذَا نَأْكُلُ فِي الْغَدَاءِ؟', page: 46, ic: '1f34e',
      read: { t: 'School lunches around the world', p: ['In Japan, children often eat rice, fish and soup at school. They help to serve the food.', 'In Oman, many families eat a big lunch at home: rice, meat or fish, salad and fruit.', 'A healthy lunch has vegetables, protein and water. It gives you energy to learn and play.'] },
      learn: ['How to stay healthy: eat well · sleep well · do exercise · wash your hands · drink water.', 'Pronunciation: /ɜː/ bird, nurse, early · /e/ bed, head, healthy.', 'Writing: To stay healthy, you should … You shouldn’t …'],
      acts: [
        { k: 'pick', t: 'My healthy lunch · غَدَائِي الصِّحِّيُّ', items: [['🍚', 'rice'], ['🐟', 'fish'], ['🥗', 'salad'], ['🍎', 'fruit'], ['💧', 'water']] },
        { k: 'match', t: 'Sound · الصَّوْتُ', fixed: ['/ɜː/', '/e/'], pairs: [['bird', '/ɜː/'], ['bed', '/e/'], ['nurse', '/ɜː/'], ['head', '/e/']] }
      ],
      quiz: [
        ['In Japan, children often eat ___ at school.', ['rice and fish', 'pizza', 'chips'], 'culture.'],
        ['A healthy lunch gives you:', ['energy', 'a headache', 'a cold'], 'nutrition.'],
        ['Which is a healthy drink?', ['water', 'cola', 'energy drink'], 'healthy choice.'],
        ['“bird” has the sound:', ['/ɜː/', '/e/', '/ɪ/'], 'pronunciation.'],
        ['“healthy” has the sound:', ['/e/', '/ɜː/', '/iː/'], 'pronunciation.'],
        ['To stay healthy, you should ___ your hands.', ['wash', 'hurt', 'forget'], 'hygiene.']
      ] },
    /* ---------- Unit 7 ---------- */
    { u: 7, t: 'Machines in the home · الْأَجْهِزَةُ الْمَنْزِلِيَّةُ', page: 54, ic: '1f4a1',
      read: { t: 'Our kitchen', p: ['In our kitchen there is a cooker, an oven and a microwave. We keep food cold in the fridge and ice in the freezer.', 'Mum makes tea with the kettle and juice with the blender. In the morning, I make toast in the toaster.', 'We clean the floor with the vacuum cleaner. My grandmother makes clothes with a sewing machine.'] },
      learn: ['Machines: cooker · oven · microwave · fridge · freezer · kettle · washing machine · blender · toaster · coffee machine · vacuum cleaner · sewing machine.', 'We use a kettle to boil water.', 'The fridge keeps food cold.'],
      acts: [
        { k: 'match', t: 'Machine → job', pairs: [['kettle', 'boils water'], ['fridge', 'keeps food cold'], ['toaster', 'makes toast'], ['washing machine', 'washes clothes'], ['vacuum cleaner', 'cleans the floor']] },
        { k: 'pick', t: 'Machines in my house', items: [['🧊', 'freezer'], ['🍞', 'toaster'], ['🫖', 'kettle'], ['🧵', 'sewing machine'], ['🔥', 'cooker']] }
      ],
      quiz: [
        ['We boil water in a:', ['kettle', 'fridge', 'toaster'], 'machines.'],
        ['The ___ keeps food cold.', ['fridge', 'oven', 'microwave'], 'machines.'],
        ['We wash clothes in the:', ['washing machine', 'blender', 'kettle'], 'machines.'],
        ['We make juice with a:', ['blender', 'freezer', 'toaster'], 'machines.'],
        ['We clean the floor with a:', ['vacuum cleaner', 'sewing machine', 'cooker'], 'machines.'],
        ['Grandmother makes clothes with a:', ['sewing machine', 'microwave', 'kettle'], 'from the text.']
      ] },
    { u: 7, t: 'Chores and present perfect · الْأَعْمَالُ الْمَنْزِلِيَّةُ', page: 58, ic: '1f9f9',
      read: { t: 'A busy morning', p: ['It’s Friday and the family is busy. I have set the table and my brother has dried the dishes.', 'Mum has put the clothes in the washing machine. Dad has gone food shopping.', 'Have you put away the shopping? — No, I haven’t. I’ll do it now!'] },
      learn: ['Chores: do the washing up · dry the dishes · mop the floor · put clothes in the washing machine · iron a shirt · go food shopping · put away the shopping · set the table.', 'Present perfect = have/has + past participle: I have set the table. He has dried the dishes.', 'Have you…? — Yes, I have. / No, I haven’t.'],
      acts: [
        { k: 'match', t: 'Verb → past participle', pairs: [['set', 'set'], ['dry', 'dried'], ['go', 'gone'], ['put', 'put'], ['iron', 'ironed']] },
        { k: 'match', t: 'Verb + noun', pairs: [['mop', 'the floor'], ['iron', 'a shirt'], ['set', 'the table'], ['dry', 'the dishes']] }
      ],
      quiz: [
        ['I ___ set the table.', ['have', 'has', 'am'], 'I → have.'],
        ['My brother ___ dried the dishes.', ['has', 'have', 'is'], 'he → has.'],
        ['go → past participle:', ['gone', 'went', 'goed'], 'irregular.'],
        ['Have you put away the shopping? — No, I ___.', ['haven’t', 'didn’t', 'don’t'], 'short answer.'],
        ['You ___ a shirt.', ['iron', 'mop', 'set'], 'chores.'],
        ['You ___ the floor.', ['mop', 'iron', 'dry'], 'chores.']
      ] },
    { u: 7, t: 'Have you ever…? · هَلْ سَبَقَ لَكَ؟', page: 62, ic: '1f35e',
      read: { t: 'Have you ever…?', p: ['Have you ever made bread? — Yes, I have. I made it with my grandmother last year.', 'Have you ever used a sewing machine? — No, I haven’t. I’ve never used one.', 'Some great inventions happened by accident. Microwave ovens and sticky notes were both accidents!'] },
      learn: ['Have you ever + past participle…? = هَلْ سَبَقَ لَكَ أَنْ…؟', 'Yes, I have. / No, I haven’t. I’ve never…', 'make → made · use → used · see → seen · eat → eaten · ride → ridden.'],
      acts: [
        { k: 'match', t: 'Verb → past participle', pairs: [['see', 'seen'], ['eat', 'eaten'], ['ride', 'ridden'], ['make', 'made'], ['be', 'been']] },
        { k: 'order', t: 'أُرَتِّبُ السُّؤَالَ', items: [['رَتِّبْ', 'Have|you|ever|made|bread?', 'Have you ever made bread?']] }
      ],
      quiz: [
        ['Have you ever ___ bread?', ['made', 'make', 'making'], 'past participle.'],
        ['Have you ever used a sewing machine? — No, I ___.', ['haven’t', 'didn’t', 'don’t'], 'short answer.'],
        ['I’ve ___ seen a whale. (0 times)', ['never', 'ever', 'always'], 'never = 0 times.'],
        ['eat → past participle:', ['eaten', 'ate', 'eated'], 'irregular.'],
        ['see → past participle:', ['seen', 'saw', 'seed'], 'irregular.'],
        ['Some inventions happened by:', ['accident', 'bus', 'email'], 'accidental inventions.']
      ] },
    { u: 7, t: 'Culture: Pottery · صِنَاعَةُ الْفَخَّارِ', page: 68, ic: '1f4d6',
      read: { t: 'The potters of Bahla', p: ['Bahla is famous for its pottery. For hundreds of years, potters have made pots from clay.', 'They shape the clay on a wheel, dry the pots in the sun and then bake them in a big oven called a kiln.', 'Have you ever tried to make a pot? It’s difficult, but it’s fun to be creative!'] },
      learn: ['Pottery: clay · wheel · shape · dry · bake · kiln.', 'Pronunciation: /ʌ/ cup, sun, fun · /uː/ food, blue, school.', 'Writing a blog about machines: What machines have you used? Which one is the most useful?'],
      acts: [
        { k: 'order', t: 'How to make a pot · خُطُوَاتُ صُنْعِ الْفَخَّارِ', items: [['رَتِّبْ', 'shape the clay|dry the pot|bake it in the kiln', 'shape the clay dry the pot bake it in the kiln']] },
        { k: 'match', t: 'Sound · الصَّوْتُ', fixed: ['/ʌ/', '/uː/'], pairs: [['cup', '/ʌ/'], ['food', '/uː/'], ['sun', '/ʌ/'], ['school', '/uː/']] }
      ],
      quiz: [
        ['Bahla is famous for its:', ['pottery', 'whales', 'rockets'], 'Omani craft.'],
        ['Pots are made from:', ['clay', 'glass', 'paper'], 'material.'],
        ['Potters bake pots in a:', ['kiln', 'fridge', 'kettle'], 'pottery word.'],
        ['Potters shape clay on a:', ['wheel', 'table', 'kettle'], 'pottery.'],
        ['“cup” has the sound:', ['/ʌ/', '/uː/', '/ɑː/'], 'pronunciation.'],
        ['“school” has the sound:', ['/uː/', '/ʌ/', '/ɒ/'], 'pronunciation.']
      ] },
    /* ---------- Unit 8 ---------- */
    { u: 8, t: 'Countries · الدُّوَلُ', page: 76, ic: '1f5fa-fe0f',
      read: { t: 'Around the world', p: ['My cousin has visited lots of countries. He has been to Japan, Egypt and Morocco.', 'Last year he went to Brazil and Argentina. He saw the Amazon jungle!', 'He hasn’t been to Canada or Mexico yet, but he wants to go there next year.'] },
      learn: ['Countries: Oman · Japan · Mexico · Canada · Yemen · Qatar · Egypt · Saudi Arabia · Brazil · Italy · Argentina · Morocco.', 'Neighbours of Oman: Saudi Arabia, Yemen, the UAE.', 'He has been to Japan. = He went there and came back.'],
      acts: [
        { k: 'match', t: 'Country → continent', pairs: [['Japan', 'Asia'], ['Egypt', 'Africa'], ['Brazil', 'South America'], ['Italy', 'Europe'], ['Canada', 'North America']] },
        { k: 'pick', t: 'Countries I want to visit', items: [['🇯🇵', 'Japan'], ['🇪🇬', 'Egypt'], ['🇧🇷', 'Brazil'], ['🇮🇹', 'Italy'], ['🇲🇦', 'Morocco']] }
      ],
      quiz: [
        ['A neighbour of Oman is:', ['Yemen', 'Japan', 'Brazil'], 'geography.'],
        ['Egypt is in:', ['Africa', 'Europe', 'South America'], 'continents.'],
        ['Italy is in:', ['Europe', 'Asia', 'Africa'], 'continents.'],
        ['The Amazon jungle is in:', ['Brazil', 'Qatar', 'Canada'], 'from the text.'],
        ['He has ___ to Japan.', ['been', 'be', 'was'], 'present perfect.'],
        ['He ___ been to Canada yet.', ['hasn’t', 'didn’t', 'isn’t'], 'negative.']
      ] },
    { u: 8, t: 'Landscape · التَّضَارِيسُ', page: 80, ic: '1f3dc-fe0f',
      read: { t: 'Oman’s amazing landscape', p: ['Oman has deserts, mountains and a long coast. The Wahiba Sands is a big desert with orange sand.', 'Along the coast there are high cliffs. In the mountains there are caves, like Al Hoota Cave.', 'In the wadis, you can walk on a path next to a stream of clear water.'] },
      learn: ['Landscape: desert · jungle · ocean · coast · cliff · cave · stream · path.', 'Al Hoota Cave · the Wahiba Sands · Wadi Shab.', 'Zero conditional: If you go into a cave, you need a torch. If it rains, the wadi fills with water.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['desert', 'a dry place with sand'], ['cave', 'a big hole in a mountain'], ['stream', 'a small river'], ['cliff', 'high rock next to the sea'], ['path', 'a small road for walking']] },
        { k: 'match', t: 'If… → …', pairs: [['If you go into a cave,', 'you need a torch.'], ['If it rains a lot,', 'the wadi fills with water.'], ['If you heat ice,', 'it melts.']] }
      ],
      quiz: [
        ['The Wahiba Sands is a:', ['desert', 'jungle', 'ocean'], 'Omani landscape.'],
        ['Al Hoota is a:', ['cave', 'cliff', 'stream'], 'Omani landscape.'],
        ['A small river is a:', ['stream', 'path', 'coast'], 'landscape words.'],
        ['If you go into a cave, you ___ a torch.', ['need', 'needed', 'will needed'], 'zero conditional.'],
        ['If you heat ice, it ___.', ['melts', 'melted', 'melting'], 'zero conditional: facts.'],
        ['High rock next to the sea is a:', ['cliff', 'desert', 'path'], 'landscape.']
      ] },
    { u: 8, t: 'Present perfect vs past simple · الْمُضَارِعُ التَّامُّ وَالْمَاضِي', page: 84, ic: '1f9ed',
      read: { t: 'Geocaching', p: ['Have you ever been geocaching? It’s a treasure hunt with a map or GPS.', 'I’ve found five geocaches. I found my first one last summer in Wadi Bani Khalid.', 'Last week we walked along a path by the coast. We found a small box under a rock!'] },
      learn: ['Present perfect (no time): I’ve been to Italy. I’ve found five geocaches.', 'Past simple (with a time): I went there last month. I found it last summer.', 'Have you ever been…? — Yes, I have. I went there in 2025.'],
      acts: [
        { k: 'match', t: 'Present perfect or past simple?', fixed: ['present perfect', 'past simple'], pairs: [['I’ve been to Egypt.', 'present perfect'], ['I went there last year.', 'past simple'], ['She has seen a cave.', 'present perfect'], ['We walked yesterday.', 'past simple']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|found|my|first|geocache|last|summer', 'I found my first geocache last summer']] }
      ],
      quiz: [
        ['I ___ to Italy. (no time)', ['have been', 'went', 'go'], 'present perfect.'],
        ['I ___ there last month.', ['went', 'have been', 'have gone'], 'past simple + time.'],
        ['Have you ever been to Egypt? — Yes, I ___.', ['have', 'did', 'was'], 'short answer.'],
        ['Geocaching is a kind of:', ['treasure hunt', 'shop', 'illness'], 'from the text.'],
        ['We use past simple with:', ['last week, yesterday', 'ever, never', 'no time'], 'time words.'],
        ['She ___ a cave. (experience)', ['has seen', 'saw yesterday', 'see'], 'present perfect.']
      ] },
    { u: 8, t: 'Culture: Walk the world! · اِسْتَكْشِفِ الْعَالَمَ', page: 88, ic: '1f3d4-fe0f',
      read: { t: 'My trip to Jebel Akhdar', p: ['Last weekend, my family went to Jebel Akhdar. We walked along an old path between the villages.', 'We saw rose gardens and terraces of pomegranate trees. The air was cool and fresh.', 'Have you ever walked in the mountains? You should take water, a hat and good shoes!'] },
      learn: ['Writing a blog post about a trip: where, when, who with, what you saw, how you felt.', 'Pronunciation: /ɑː/ car, path, garden · /ʌ/ sun, cup, jungle.', 'Plants can keep us healthy: mint, ginger and lemons are used in drinks; aloe helps the skin.'],
      acts: [
        { k: 'pick', t: 'What do you take on a walk?', items: [['💧', 'water'], ['🧢', 'a hat'], ['🥾', 'good shoes'], ['🗺️', 'a map'], ['🔦', 'a torch']] },
        { k: 'draw', t: 'أَكْتُبُ تَدْوِينَةً عَنْ رِحْلَةٍ: Last weekend I went to … I saw … I felt …' }
      ],
      quiz: [
        ['Jebel Akhdar is famous for rose gardens and:', ['pomegranate trees', 'polar bears', 'snow'], 'from the text.'],
        ['On a mountain walk you should take:', ['water', 'a sewing machine', 'a toaster'], 'safety.'],
        ['“path” has the sound:', ['/ɑː/', '/ʌ/', '/e/'], 'pronunciation.'],
        ['“jungle” has the sound:', ['/ʌ/', '/ɑː/', '/uː/'], 'pronunciation.'],
        ['A blog post about a trip says:', ['where you went', 'a shopping list', 'a recipe only'], 'text type.'],
        ['Last weekend we ___ to Jebel Akhdar.', ['went', 'have been', 'go'], 'past simple + time.']
      ] }
  ];

  /* المعرّف حسب الكتاب ورقم الدرس داخله (a = 5A، b = 5B) */
  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g05-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g05/english'] = {
    grade: 5, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Team Together Oman — Class Book 5A & 5B, Activity Book 5A & 5B (Grade 5) — وِزَارَةُ التَّرْبِيَةِ وَالتَّعْلِيمِ، سَلْطَنَةُ عُمَانَ'
  };
})();
