/* src/grades/g06-english.js — الصف السادس · اللغة الإنجليزية «WOW! Oman 6A / 6B»
   المصدر: كتابا الطالب Class Book 6A و6B وكتابا النشاط، وزارة التربية والتعليم – سلطنة عُمان.
   المفردات والقواعد والمهارات وفق «Scope and sequence» في الكتابين؛ النصوص من صياغة التطبيق (ملاحظات: tools/grades/g06/english/notes.md).
   «The WOW! Team» دُمج في الوحدة الأولى.
   المعرّف = g06-en-<a للفصل الأول | b للفصل الثاني>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · draw · order */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Free-time fun · وَقْتُ الْفَرَاغِ', ic: '26bd', page: 10,
      ask: 'What do you do in your free time? What are you doing now?',
      goals: ['أَصِفُ الْأَشْخَاصَ: energetic, kind, brave, clever, chatty, creative.', 'أُسَمِّي الرِّيَاضَاتِ مَعَ go / play / do.', 'أُسَمِّي الْهِوَايَاتِ: do puzzles, make models, write a diary.', 'أُمَيِّزُ الْمُضَارِعَ الْبَسِيطَ مِنَ الْمُسْتَمِرِّ، وَأَسْتَخْدِمُ أَفْعَالَ الْحَالَةِ.'],
      concepts: ['adjectives for people', 'sports: go / play / do', 'hobbies', 'present simple vs present continuous', 'state verbs'],
      skills: ['reading an interview', 'writing an interview', 'making suggestions'],
      values: ['Use your free time well · أَسْتَثْمِرُ وَقْتِي'] },
    { n: 2, sem: 1, bk: 'a', t: 'Technology · التِّقْنِيَةُ', ic: '1f4f1', page: 40,
      ask: 'Which devices do you use every day? What did people have to do before the internet?',
      goals: ['أُسَمِّي الْأَجْهِزَةَ: laptop, headphones, e-reader, printer, smartphone.', 'أَصِفُ اسْتِخْدَامَ التِّقْنِيَةِ: upload a photo, download an app, search the internet.', 'أَسْتَخْدِمُ could / couldn’t وَ had to / didn’t have to.', 'أُقَارِنُ بِالظُّرُوفِ: faster than, better than.'],
      concepts: ['devices', 'using technology', 'could / couldn’t', 'had to / didn’t have to', 'comparative adverbs'],
      skills: ['reading reviews', 'writing a review of an app', 'asking for help'],
      values: ['Be safe online · الْأَمَانُ الرَّقْمِيُّ'] },
    { n: 3, sem: 1, bk: 'a', t: 'Places · الْأَمَاكِنُ', ic: '1f3d9-fe0f', page: 66,
      ask: 'What is the most interesting building in your town? What were you doing yesterday at 5 o’clock?',
      goals: ['أُسَمِّي الْأَمَاكِنَ وَالْمَبَانِيَ: castle, harbour, stadium, skyscraper, palace.', 'أُسَمِّي أَجْزَاءَ الْمَبْنَى: ceiling, corridor, stairs, lift, entrance, exit.', 'أَسْتَخْدِمُ who / which / that / where / when.', 'أَسْتَخْدِمُ الْمَاضِيَ الْمُسْتَمِرَّ، وَأُعْطِي اتِّجَاهَاتٍ بِالْأَمْرِ.'],
      concepts: ['places and buildings', 'parts of buildings', 'relative pronouns', 'past continuous', 'imperatives for directions'],
      skills: ['reading a short story', 'writing a short story', 'giving directions'],
      values: ['Love your town · أُحِبُّ مَدِينَتِي'] },
    { n: 4, sem: 2, bk: 'b', t: 'Happy homes · بُيُوتٌ سَعِيدَةٌ', ic: '1f3e0', page: 10,
      ask: 'How do you help at home? What have you already done today?',
      goals: ['أُسَمِّي الْأَعْمَالَ الْمَنْزِلِيَّةَ: tidy up, sweep the floor, water the plants.', 'أُسَمِّي مُفْرَدَاتِ الطَّبْخِ: knife, fork, fry, bake, mix, chop, boil.', 'أَسْتَخْدِمُ الْمُضَارِعَ التَّامَّ مَعَ already, just, never, yet.', 'أَصِفُ بِأَفْعَالِ الْحَوَاسِّ: It smells delicious. It tastes like…'],
      concepts: ['jobs at home', 'food and cooking', 'present perfect', 'sense verbs + adjective / like + noun'],
      skills: ['reading a play', 'reading and writing recipes'],
      values: ['Help your family · أُسَاعِدُ أُسْرَتِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'Favourite clothes · مَلَابِسِي الْمُفَضَّلَةُ', ic: '1f455', page: 36,
      ask: 'What do you wear for Eid? What is a dishdasha made of?',
      goals: ['أَصِفُ الْمَلَابِسَ: plain, striped, spotted, baggy, smart, casual.', 'أُسَمِّي الْمَلَابِسَ وَالْإِكْسِسْوَارَاتِ: scarf, gloves, belt, bracelet, watch.', 'أَسْتَخْدِمُ too وَ not … enough.', 'أَسْتَخْدِمُ الْمَبْنِيَّ لِلْمَجْهُولِ فِي الْمُضَارِعِ: It’s made of cotton.'],
      concepts: ['describing clothes', 'clothes and accessories', 'too / not … enough', 'present passive', 'materials'],
      skills: ['reading a fairy tale', 'reading and writing information texts'],
      values: ['Be modest and tidy · الِاحْتِشَامُ وَالْأَنَاقَةُ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Adventures · مُغَامَرَاتٌ', ic: '1f9ed', page: 62,
      ask: 'What do you need for a camping trip? What should you do if you cut your finger?',
      goals: ['أُسَمِّي أَدَوَاتِ الرِّحْلَاتِ: compass, rope, rucksack, first-aid kit, shelter.', 'أَتَحَدَّثُ عَنِ الْإِصَابَاتِ: break your arm, burn your hand, call an ambulance.', 'أَسْتَخْدِمُ somewhere, everyone, nothing, anything.', 'أَسْتَخْدِمُ should, must, need to لِلنُّصْحِ وَالْإِلْزَامِ.'],
      concepts: ['outdoor equipment', 'injuries and illnesses', 'indefinite pronouns', 'modals of obligation'],
      skills: ['reading an adventure story', 'writing an email'],
      values: ['Stay safe outdoors · السَّلَامَةُ فِي الرِّحْلَاتِ'] }
  ];

  const L = [
    /* ============ Class Book 6A — Semester 1 ============ */
    { u: 1, t: 'The WOW! Team: Describing people · وَصْفُ الْأَشْخَاصِ', page: 10, ic: '1f60a',
      read: { t: 'Meet the team', p: ['Hi! I’m Zara. I think I’m quite clever because I’m good at Maths and Science. My friend Sam is very energetic — he never stops moving!', 'Laila is kind and friendly. She always helps new students. Omar is creative: he draws comics. And Ben? He’s very chatty. He talks all the time!'] },
      learn: ['Adjectives: energetic · fun · kind · brave · clever · chatty · friendly · creative · tall · medium height.', 'Present simple for facts and habits: She draws comics. He talks all the time.', 'Give reasons with because: I think I’m creative because I like drawing.'],
      acts: [
        { k: 'match', t: 'Word → meaning · الْكَلِمَةُ ← مَعْنَاهَا', pairs: [['chatty', 'talks a lot'], ['brave', 'not afraid'], ['creative', 'has new ideas'], ['energetic', 'full of energy'], ['kind', 'helps others']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|think|I’m|clever|because|I|like|Maths', 'I think I’m clever because I like Maths']] }
      ],
      quiz: [
        ['Sam never stops moving. He is ___.', ['energetic', 'shy', 'tired'], 'energetic = full of energy.'],
        ['Ben talks all the time. He is ___.', ['chatty', 'quiet', 'brave'], 'chatty = talks a lot.'],
        ['Omar draws comics. He is ___.', ['creative', 'lazy', 'unfriendly'], 'creative = has new ideas.'],
        ['Laila always ___ new students.', ['helps', 'help', 'helping'], 'Present simple: she + verb-s.'],
        ['I think I’m clever ___ I’m good at Science.', ['because', 'but', 'or'], 'because gives a reason.'],
        ['Someone who is not afraid is ___.', ['brave', 'chatty', 'tall'], 'brave = not afraid.']
      ] },
    { u: 1, t: 'Sports: go, play, do · الرِّيَاضَاتُ', page: 14, ic: '26bd',
      read: { t: 'Our sports week', p: ['On Sunday I go swimming. On Monday I do karate, and on Tuesday I play badminton with my brother.', 'My sister does gymnastics and athletics. My cousins in Muscat go cycling every Friday morning. What sports do you do?'] },
      learn: ['go + -ing: go swimming, go cycling, go skiing, go ice skating, go scooting.', 'play + ball/racket games: play volleyball, play hockey, play badminton, play table tennis.', 'do + other activities: do karate, do gymnastics, do athletics.'],
      acts: [
        { k: 'match', t: 'go, play or do?', fixed: ['go', 'play', 'do'], pairs: [['swimming', 'go'], ['volleyball', 'play'], ['karate', 'do'], ['cycling', 'go'], ['table tennis', 'play'], ['gymnastics', 'do']] },
        { k: 'pick', t: 'Which sports do you like? · أَيَّ الرِّيَاضَاتِ تُحِبُّ؟', items: [['🏊', 'go swimming'], ['🚴', 'go cycling'], ['🏐', 'play volleyball'], ['🏸', 'play badminton'], ['🥋', 'do karate']] }
      ],
      quiz: [
        ['I ___ karate every Monday.', ['do', 'play', 'go'], 'do karate.'],
        ['We ___ volleyball on the beach.', ['play', 'do', 'go'], 'play + ball games.'],
        ['They ___ cycling on Fridays.', ['go', 'play', 'do'], 'go + -ing.'],
        ['She does ___.', ['gymnastics', 'swimming', 'badminton'], 'do gymnastics.'],
        ['“go ice skating” uses go because:', ['it ends in -ing', 'it is a ball game', 'it is a team'], 'go + activity-ing.'],
        ['Which is correct?', ['play hockey', 'do hockey', 'go hockey'], 'hockey is a ball game.']
      ] },
    { u: 1, t: 'Hobbies · Present simple vs present continuous', page: 18, ic: '1f9e9',
      read: { t: 'Look at me now!', p: ['Fatma does puzzles every evening. Look! She’s doing a big puzzle now.', 'Khalid usually plays board games with his grandfather, but today he’s making a model plane. Huda writes a diary every night — at the moment she’s writing about her trip to Nizwa.'] },
      learn: ['Hobbies: do photography · do puzzles · do the gardening · play board games · put on shows · make models · make videos · collect cards · write a diary.', 'Present simple = habits: I do karate every Monday. (every day, usually, always, never)', 'Present continuous = now: Look! I’m doing it now! (now, at the moment, today, Look!)'],
      acts: [
        { k: 'match', t: 'Habit or now? · عَادَةٌ أَمِ الْآنَ؟', fixed: ['present simple', 'present continuous'], pairs: [['I collect cards.', 'present simple'], ['Look! She’s making a video.', 'present continuous'], ['He usually does the gardening.', 'present simple'], ['They’re putting on a show now.', 'present continuous']] },
        { k: 'pick', t: 'My hobbies · هِوَايَاتِي', items: [['📷', 'do photography'], ['🧩', 'do puzzles'], ['🌱', 'do the gardening'], ['✈️', 'make models'], ['📔', 'write a diary']] },
        { k: 'draw', t: 'Draw yourself doing your favourite hobby. Write: “I usually… Now I’m…”' }
      ],
      quiz: [
        ['She ___ puzzles every evening.', ['does', 'is doing', 'do'], 'every evening = habit.'],
        ['Look! He ___ a model plane.', ['is making', 'makes', 'make'], 'Look! = now.'],
        ['I ___ a diary every night.', ['write', 'am writing', 'writes'], 'habit with I.'],
        ['At the moment they ___ a show.', ['are putting on', 'put on', 'puts on'], 'at the moment = now.'],
        ['Which word goes with present simple?', ['usually', 'now', 'Look!'], 'frequency adverb.'],
        ['“collect cards” is a ___.', ['hobby', 'sport', 'job'], 'Hobbies vocabulary.']
      ] },
    { u: 1, t: 'State verbs · Reading: an interview with a cyclist', page: 22, ic: '1f6b2',
      read: { t: 'Interview: Salim, young cyclist', p: ['Q: When did you start cycling? A: When I was seven. I love it! I don’t like running, but I really enjoy cycling.', 'Q: Do you know any famous cyclists? A: Yes! I know a lot about the Tour of Oman. I want to race in it one day. Q: What do you need? A: I need a good bike, a helmet and lots of water.'] },
      learn: ['State verbs describe feelings, thoughts and having, not actions: like, love, hate, know, want, need, think, understand.', 'We don’t usually use them in the continuous: ✔ I know this song. ✘ I’m knowing this song.', 'After like / love / hate we use verb-ing: He doesn’t like doing photography.'],
      acts: [
        { k: 'match', t: 'State verb or action verb?', fixed: ['state verb', 'action verb'], pairs: [['know', 'state verb'], ['run', 'action verb'], ['want', 'state verb'], ['jump', 'action verb'], ['love', 'state verb']] },
        { k: 'order', t: 'أُرَتِّبُ السُّؤَالَ', items: [['رَتِّبْ', 'Do|you|know|this|song', 'Do you know this song']] }
      ],
      quiz: [
        ['Which sentence is correct?', ['I know the answer.', 'I’m knowing the answer.', 'I knowing the answer.'], 'know is a state verb.'],
        ['Salim started cycling when he was ___.', ['seven', 'ten', 'three'], 'From the interview.'],
        ['He doesn’t like ___.', ['running', 'run', 'runs'], 'like + verb-ing.'],
        ['Salim wants to race in the ___.', ['Tour of Oman', 'World Cup', 'Olympic pool'], 'His dream.'],
        ['Which is a state verb?', ['need', 'swim', 'climb'], 'need = a state.'],
        ['An interview has:', ['questions and answers', 'only pictures', 'a rhyme'], 'Q and A.']
      ] },
    { u: 1, t: 'Culture & English in action: Making suggestions · Writing an interview', page: 28, ic: '1f4ac',
      read: { t: 'Hobbies around the world', p: ['In Japan many children do origami. In Brazil lots of children play football on the beach. In Oman many families go camping in the desert in winter.', 'Amal: I’m bored. Rami: Why don’t you do puzzles? Amal: That’s a good idea! Rami: Let’s make a video together! Amal: Great!'] },
      learn: ['Suggestions: Why don’t you…? · Let’s… · How about + verb-ing…?', 'Responses: That’s a good idea! · Great! · No, thanks. I’d rather…', 'Writing an interview: write questions with What/When/Where/Why/How, then write full answers.'],
      acts: [
        { k: 'match', t: 'Suggestion → response', pairs: [['Why don’t you do puzzles?', 'That’s a good idea!'], ['Let’s go cycling!', 'Great! Let’s go.'], ['How about playing chess?', 'No, thanks. I’d rather read.']] },
        { k: 'draw', t: 'Write 4 interview questions for a friend about their favourite sport or hobby.' }
      ],
      quiz: [
        ['“Why don’t you ___ a model?”', ['make', 'making', 'makes'], 'Why don’t you + base verb.'],
        ['“How about ___ football?”', ['playing', 'play', 'plays'], 'How about + verb-ing.'],
        ['“Let’s go swimming!” — Good answer:', ['That’s a good idea!', 'I’m swimming yesterday.', 'Yes, I do.'], 'Responding to suggestions.'],
        ['Many Omani families ___ in the desert in winter.', ['go camping', 'go skiing', 'go ice skating'], 'Culture.'],
        ['An interview starts with:', ['a question', 'a recipe', 'a poem'], 'Q and A format.'],
        ['“Let’s…” is used to:', ['make a suggestion', 'say sorry', 'say goodbye'], 'English in action.']
      ] },
    { u: 2, t: 'Devices · الْأَجْهِزَةُ', page: 40, ic: '1f4bb',
      read: { t: 'My family’s devices', p: ['My dad uses a laptop for work, and my mum reads books on her e-reader. My brother listens to music with his headphones.', 'We have a printer at home for school projects. I don’t have a smartphone yet — I’m only eleven! — but I use our family tablet with a strong password.'] },
      learn: ['Devices: laptop · digital camera · headphones · speaker · smartphone · e-reader · printer · screen.', 'Online words: password · app · website.', 'Safety: keep your password secret!'],
      acts: [
        { k: 'match', t: 'Device → use', pairs: [['headphones', 'listen to music quietly'], ['printer', 'print a project'], ['e-reader', 'read books'], ['digital camera', 'take photos'], ['speaker', 'play music loudly']] },
        { k: 'pick', t: 'Which devices do you use? · مَا الْأَجْهِزَةُ الَّتِي تَسْتَخْدِمُهَا؟', items: [['💻', 'laptop'], ['🎧', 'headphones'], ['🖨️', 'printer'], ['📱', 'smartphone'], ['📷', 'digital camera']] }
      ],
      quiz: [
        ['You read books on an ___.', ['e-reader', 'printer', 'speaker'], 'e-reader.'],
        ['You listen to music quietly with ___.', ['headphones', 'a printer', 'a screen'], 'headphones.'],
        ['You need a ___ to open your account.', ['password', 'speaker', 'camera'], 'password.'],
        ['A small program on a phone is an ___.', ['app', 'e-reader', 'ceiling'], 'app = application.'],
        ['Your password should be:', ['secret', 'on the board', 'your name'], 'Online safety.'],
        ['My dad uses a ___ for work.', ['laptop', 'helmet', 'scarf'], 'From the text.']
      ] },
    { u: 2, t: 'Using technology · could / couldn’t', page: 44, ic: '1f4bb',
      read: { t: 'When Grandpa was young', p: ['When my grandpa was young, people couldn’t search the internet or send a message from a phone. They could write letters and they could listen to the radio.', 'Today I can upload a photo, download an app and watch a video in seconds. But I always turn off the computer before bed!'] },
      learn: ['Using technology: go online · turn on / turn off · type a password · upload a photo · download an app · search the internet · click on an icon · send a message · press a button · take a selfie.', 'could / couldn’t = ability in the past: We couldn’t use computers. They could write letters.', 'Question: Could you swim when you were five? — Yes, I could. / No, I couldn’t.'],
      acts: [
        { k: 'match', t: 'Verb → noun', pairs: [['upload', 'a photo'], ['download', 'an app'], ['type', 'a password'], ['search', 'the internet'], ['click on', 'an icon']] },
        { k: 'order', words: 1, t: 'Put in order: using a computer', items: [['رَتِّبْ', 'turn on the computer|type a password|search the internet|turn off the computer', 'turn on the computer type a password search the internet turn off the computer']] }
      ],
      quiz: [
        ['Grandpa ___ search the internet when he was young.', ['couldn’t', 'could', 'can'], 'No internet then.'],
        ['People ___ listen to the radio long ago.', ['could', 'couldn’t', 'can’t'], 'They had radios.'],
        ['You ___ a photo to a website.', ['upload', 'turn off', 'press'], 'upload a photo.'],
        ['“Could you read when you were four?” — “No, I ___.”', ['couldn’t', 'can’t', 'don’t'], 'Short answer.'],
        ['___ an app from the store.', ['Download', 'Type', 'Take'], 'download an app.'],
        ['could is the past of:', ['can', 'will', 'must'], 'can → could.']
      ] },
    { u: 2, t: 'had to / didn’t have to', page: 48, ic: '270f-fe0f',
      read: { t: 'School in 1980', p: ['In 1980 my aunt had to use a pen and paper for all her homework. She had to go to the library to find information.', 'She didn’t have to charge a tablet or remember a password! Today we have to look after our devices and keep our passwords safe.'] },
      learn: ['had to = it was necessary in the past: She had to use a pen.', 'didn’t have to = it wasn’t necessary: She didn’t have to type a password.', 'Question: Did you have to wear a uniform? — Yes, I did. / No, I didn’t.'],
      acts: [
        { k: 'match', t: 'In 1980: had to or didn’t have to?', fixed: ['had to', 'didn’t have to'], pairs: [['use a pen and paper', 'had to'], ['charge a tablet', 'didn’t have to'], ['go to the library', 'had to'], ['remember a password', 'didn’t have to']] },
        { k: 'draw', t: 'Draw a classroom in 1980 and a classroom today. Write two sentences with had to / didn’t have to.' }
      ],
      quiz: [
        ['In 1980 she ___ use a pen for homework.', ['had to', 'didn’t have to', 'has to'], 'It was necessary.'],
        ['She ___ charge a tablet. There were no tablets!', ['didn’t have to', 'had to', 'must'], 'Not necessary.'],
        ['“Did you have to wear a uniform?” — “Yes, I ___.”', ['did', 'had', 'do'], 'Short answer.'],
        ['had to is the past of:', ['have to', 'can', 'want'], 'have to → had to.'],
        ['After had to we use:', ['the base verb', 'verb-ing', 'verb-ed'], 'had to use, had to go.'],
        ['Today we ___ keep our passwords safe.', ['have to', 'had to', 'didn’t have to'], 'Present necessity.']
      ] },
    { u: 2, t: 'Comparative adverbs · Reading and writing reviews', page: 52, ic: '1f3ae',
      read: { t: 'Game review: Desert Racer ★★★★☆', p: ['Desert Racer is a racing game. You drive across the sand dunes of Oman. The new version runs more smoothly and loads faster than the old one.', 'I like it because it’s exciting, but my brother plays better than me! The only problem: it uses the battery more quickly than other games. Score: 4 stars.'] },
      learn: ['Comparative adverbs: fast → faster · hard → harder · well → better · badly → worse · quickly → more quickly · carefully → more carefully.', 'Pattern: I can play the piano better than you. It loads faster than the old one.', 'A review: name, what it is, good points, bad points, score/recommendation.'],
      acts: [
        { k: 'match', t: 'Adverb → comparative', pairs: [['fast', 'faster'], ['well', 'better'], ['badly', 'worse'], ['quickly', 'more quickly'], ['carefully', 'more carefully']] },
        { k: 'order', words: 1, t: 'Put the parts of a review in order', items: [['رَتِّبْ', 'name of the app|what it does|good and bad points|score', 'name of the app what it does good and bad points score']] },
        { k: 'draw', t: 'Write a short review of an app or game you use. Give it stars ★.' }
      ],
      quiz: [
        ['My brother plays ___ than me.', ['better', 'gooder', 'more good'], 'well → better.'],
        ['The new version loads ___ than the old one.', ['faster', 'more fast', 'fastly'], 'fast → faster.'],
        ['He writes ___ than his sister.', ['more carefully', 'carefullier', 'careful'], 'long adverb → more + adverb.'],
        ['The comparative of “badly” is:', ['worse', 'badder', 'more bad'], 'Irregular.'],
        ['Desert Racer got ___ stars.', ['four', 'five', 'two'], 'Score: 4 stars.'],
        ['A review gives:', ['good and bad points', 'only the price', 'a recipe'], 'Parts of a review.']
      ] },
    { u: 2, t: 'Culture & English in action: Asking for help', page: 56, ic: '1f91d',
      read: { t: 'Technology helps everyone', p: ['Technology helps people with special needs. Some apps read texts aloud for people who can’t see well. Some phones turn speech into text for people who can’t hear.', 'Salma: Excuse me, can you show me how to turn it on? Teacher: Of course. Press this button. Salma: Thank you! Could you help me upload a photo? Teacher: Sure!'] },
      learn: ['Asking for help: Can you show me how to…? · Could you help me…? · How do I…?', 'Answering: Of course. · Sure! · Press this button. · Click on this icon.', 'Technology can make life easier for people with special needs.'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['Can you show me how to turn it on?', 'Of course. Press this button.'], ['How do I open the app?', 'Click on the icon.'], ['Could you help me print this?', 'Sure! Choose “Print”.']] },
        { k: 'pick', t: 'Polite phrases · عِبَارَاتٌ مُهَذَّبَةٌ', items: [['🙋', 'Excuse me,'], ['🙏', 'Could you help me…?'], ['😊', 'Thank you!'], ['👍', 'Sure!']] }
      ],
      quiz: [
        ['“Can you show me how ___ turn it on?”', ['to', 'for', 'at'], 'how to + verb.'],
        ['A polite way to ask:', ['Could you help me, please?', 'Help me now!', 'You help.'], 'Politeness.'],
        ['Some apps read texts ___ for people who can’t see well.', ['aloud', 'quietly', 'never'], 'Culture.'],
        ['Good reply to “Could you help me?”:', ['Sure!', 'No reason.', 'Yesterday.'], 'English in action.'],
        ['“Excuse me” is used to:', ['get attention politely', 'say goodbye', 'say sorry for a big mistake only'], 'Politeness.'],
        ['Technology can help people with:', ['special needs', 'no needs at all', 'only games'], 'Culture text.']
      ] },
    { u: 3, t: 'Places and buildings · الْأَمَاكِنُ وَالْمَبَانِي', page: 66, ic: '1f3f0',
      read: { t: 'A tour of my city', p: ['Welcome to my city! Near the harbour you can see the old castle and the fish market. The new stadium is next to the sports centre.', 'In the city centre there are office buildings, apartment buildings and a tall tower. There’s a hospital, a palace and a big swimming pool too.'] },
      learn: ['Places and buildings: castle · harbour · stadium · tower · skyscraper · factory · hospital · palace · swimming pool · sports centre · office building · apartment building.', 'Oman has many famous castles and forts: Nizwa Fort, Jabreen Castle, Bahla Fort.', 'There is / There are: There’s a hospital. There are two towers.'],
      acts: [
        { k: 'match', t: 'Place → what you do there', pairs: [['stadium', 'watch football matches'], ['harbour', 'see boats and ships'], ['hospital', 'see a doctor'], ['factory', 'make things'], ['sports centre', 'do sports']] },
        { k: 'pick', t: 'Places in my town · أَمَاكِنُ فِي مَدِينَتِي', items: [['🏰', 'castle'], ['⚓', 'harbour'], ['🏟️', 'stadium'], ['🏥', 'hospital'], ['🏊', 'swimming pool']] }
      ],
      quiz: [
        ['You watch football at a ___.', ['stadium', 'factory', 'harbour'], 'stadium.'],
        ['Boats stay in a ___.', ['harbour', 'palace', 'tower'], 'harbour.'],
        ['A very tall building in a city is a ___.', ['skyscraper', 'castle', 'swimming pool'], 'skyscraper.'],
        ['Nizwa Fort is a famous ___ in Oman.', ['castle/fort', 'factory', 'stadium'], 'Omani heritage.'],
        ['People make cars in a ___.', ['factory', 'hospital', 'palace'], 'factory.'],
        ['There ___ two towers in the city.', ['are', 'is', 'be'], 'plural → are.']
      ] },
    { u: 3, t: 'Parts of buildings · Relative pronouns', page: 70, ic: '1f6aa',
      read: { t: 'In the museum', p: ['The National Museum is the place where you can learn about Oman’s history. Go through the entrance and take the lift or the stairs.', 'The guide who showed us around was very friendly. The room that I liked best had a painted ceiling. I remember the day when we visited it!'] },
      learn: ['Parts of buildings: ceiling · floor · wall · roof · corner · corridor · stairs · steps · lift · escalator · entrance · exit.', 'Relative pronouns: who → people · which/that → things · where → places · when → times.', 'He’s the doctor who she saw. A stadium is the place where you watch matches. The book that/which I want. The time when you went.'],
      acts: [
        { k: 'match', t: 'Choose the relative pronoun', fixed: ['who', 'which', 'where', 'when'], pairs: [['the teacher ___ helped me', 'who'], ['the room ___ we eat', 'where'], ['the game ___ I like', 'which'], ['the day ___ we met', 'when'], ['the boy ___ won the race', 'who']] },
        { k: 'pick', t: 'Parts of a building · أَجْزَاءُ الْمَبْنَى', items: [['🪜', 'stairs'], ['🛗', 'lift'], ['🚪', 'entrance'], ['🧱', 'wall'], ['🏠', 'roof']] }
      ],
      quiz: [
        ['The guide ___ showed us was friendly.', ['who', 'where', 'when'], 'who for people.'],
        ['A museum is a place ___ you learn about history.', ['where', 'who', 'when'], 'where for places.'],
        ['I remember the day ___ we visited it.', ['when', 'which', 'who'], 'when for times.'],
        ['This is the book ___ I want to read.', ['that', 'who', 'where'], 'that/which for things.'],
        ['The top of a room is the ___.', ['ceiling', 'floor', 'corridor'], 'ceiling.'],
        ['Moving stairs in a shopping mall are an ___.', ['escalator', 'exit', 'entrance'], 'escalator.']
      ] },
    { u: 3, t: 'Past continuous · Reading: a short story', page: 74, ic: '1f327-fe0f',
      read: { t: 'The drawing', p: ['Yesterday afternoon Noor was sitting in the garden. She was drawing the old fort. The birds were singing and her little brother was playing with a ball.', 'Suddenly, while she was colouring the tower, it started to rain! She ran inside, but her drawing was wet. She smiled — the rain made beautiful blue shapes on the paper.'] },
      learn: ['Past continuous = was/were + verb-ing: She was drawing. They were playing.', 'Use it for an action in progress in the past: At 5 o’clock I was reading.', 'Past continuous + past simple: She was playing in the garden when it started to rain. (long action + short action)'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'She|was|drawing|when|it|started|to|rain', 'She was drawing when it started to rain']] },
        { k: 'match', t: 'was or were?', fixed: ['was', 'were'], pairs: [['Noor ___ sitting', 'was'], ['The birds ___ singing', 'were'], ['I ___ reading', 'was'], ['We ___ playing', 'were']] }
      ],
      quiz: [
        ['Noor ___ drawing the fort.', ['was', 'were', 'is'], 'Noor = she → was.'],
        ['The birds ___ singing.', ['were', 'was', 'are'], 'plural → were.'],
        ['She was colouring the tower ___ it started to rain.', ['when', 'who', 'where'], 'long + short action.'],
        ['What happened to the drawing?', ['It got wet.', 'It was lost.', 'It was sold.'], 'From the story.'],
        ['At 8 o’clock yesterday I ___ breakfast.', ['was having', 'were having', 'am having'], 'Past continuous.'],
        ['Past continuous is formed with:', ['was/were + verb-ing', 'have + verb-ed', 'will + verb'], 'Form.']
      ] },
    { u: 3, t: 'Writing a short story · Giving directions', page: 80, ic: '1f5fa-fe0f',
      read: { t: 'How to get to the fire station', p: ['Go out of the school and turn left. Go straight on and cross the bridge. Take the first right. The fire station is next to the theatre, opposite the square.', 'A good short story has a beginning (who, where, when), a middle (a problem) and an end (how the problem was solved).'] },
      learn: ['Imperatives for directions: Go straight on. · Turn left/right. · Take the first right. · Cross the bridge. · Go through the door.', 'Places: college · airport · bridge · fire station · theatre · office · square.', 'Story words: One day… · Suddenly… · Then… · In the end…'],
      acts: [
        { k: 'order', words: 1, t: 'Put the story parts in order', items: [['رَتِّبْ', 'One day|Suddenly|Then|In the end', 'One day Suddenly Then In the end']] },
        { k: 'match', t: 'Arrow → direction', pairs: [['⬅️', 'Turn left.'], ['➡️', 'Turn right.'], ['⬆️', 'Go straight on.'], ['🌉', 'Cross the bridge.']] },
        { k: 'draw', t: 'Draw a map from your house to a place you like. Write the directions with imperatives.' }
      ],
      quiz: [
        ['“___ the first right.”', ['Take', 'Taking', 'Takes'], 'Imperative = base verb.'],
        ['“Go straight ___.”', ['on', 'in', 'at'], 'Go straight on.'],
        ['A story begins with:', ['who, where and when', 'the end', 'the problem only'], 'Story structure.'],
        ['“Suddenly” shows:', ['something surprising happens', 'the story ends', 'a place'], 'Story words.'],
        ['You cross a river on a ___.', ['bridge', 'square', 'theatre'], 'bridge.'],
        ['Firefighters work at the ___.', ['fire station', 'college', 'airport'], 'fire station.']
      ] },
    /* ============ Class Book 6B — Semester 2 ============ */
    { u: 4, t: 'Jobs at home · الْأَعْمَالُ الْمَنْزِلِيَّةُ', page: 10, ic: '1f9f9',
      read: { t: 'A busy Saturday', p: ['On Saturday everyone helps at home. Dad washes the car and Mum cooks the dinner. My sister dusts the furniture and cleans the windows.', 'I tidy up my room, put away my clothes and water the plants. My little brother empties the bin and clears the table after lunch.'] },
      learn: ['Jobs at home: tidy up · clear the table · vacuum the carpet · dust the furniture · sweep the floor · clean the windows · empty the bin · put away the clothes · wash the car · cook the dinner · water the plants · take out the rubbish.', 'How often? always · usually · sometimes · never.', 'Helping at home is a way to thank our parents.'],
      acts: [
        { k: 'match', t: 'Verb → noun', pairs: [['sweep', 'the floor'], ['water', 'the plants'], ['dust', 'the furniture'], ['vacuum', 'the carpet'], ['empty', 'the bin']] },
        { k: 'pick', t: 'How do you help at home? · كَيْفَ تُسَاعِدُ فِي الْبَيْتِ؟', items: [['🛏️', 'tidy up'], ['🌿', 'water the plants'], ['🧹', 'sweep the floor'], ['🍽️', 'clear the table'], ['🗑️', 'take out the rubbish']] }
      ],
      quiz: [
        ['I ___ my room every day.', ['tidy up', 'cook', 'wash the car'], 'tidy up your room.'],
        ['You ___ the plants with water.', ['water', 'sweep', 'dust'], 'water the plants.'],
        ['After lunch my brother ___ the table.', ['clears', 'vacuums', 'waters'], 'clear the table.'],
        ['You use a vacuum cleaner to ___.', ['vacuum the carpet', 'wash the car', 'cook dinner'], 'vacuum the carpet.'],
        ['Put your clothes in the cupboard = ___.', ['put away the clothes', 'take out the rubbish', 'empty the bin'], 'put away.'],
        ['Who washes the car on Saturday?', ['Dad', 'Mum', 'My sister'], 'From the text.']
      ] },
    { u: 4, t: 'Food and cooking · Present perfect: already, just, never, yet', page: 14, ic: '1f373',
      read: { t: 'In the kitchen', p: ['Mum: Have you washed the vegetables yet? Ali: Yes, I’ve already washed them. I’ve just chopped the onions too!', 'Mum: Great! I haven’t boiled the rice yet. Ali: I’ve never baked a cake. Can I try? Mum: Of course. First, mix the flour and the eggs.'] },
      learn: ['Cooking: knife · fork · spoon · salt · pepper · fry · cut · bake · add · mix · chop · boil.', 'Present perfect = have/has + past participle: I’ve eaten. She has swept.', 'already (done before now) · just (a moment ago) · never (not at any time) · yet (in questions and negatives, at the end).'],
      acts: [
        { k: 'match', t: 'Choose the word', fixed: ['already', 'just', 'never', 'yet'], pairs: [['I haven’t finished ___.', 'yet'], ['She’s ___ left — a minute ago!', 'just'], ['I’ve ___ eaten lunch. I’m full.', 'already'], ['He’s ___ been to Salalah.', 'never']] },
        { k: 'match', t: 'Cooking verb → meaning', pairs: [['chop', 'cut into small pieces'], ['boil', 'cook in hot water'], ['fry', 'cook in hot oil'], ['bake', 'cook in an oven']] }
      ],
      quiz: [
        ['I’ve ___ washed the vegetables. (before now)', ['already', 'yet', 'never'], 'already = before now.'],
        ['Have you boiled the rice ___?', ['yet', 'already', 'just'], 'yet in questions.'],
        ['She ___ just chopped the onions.', ['has', 'have', 'is'], 'she → has.'],
        ['I’ve ___ baked a cake. This is my first time!', ['never', 'yet', 'already'], 'never = not at any time.'],
        ['You cook a cake in the oven. You ___ it.', ['bake', 'boil', 'chop'], 'bake.'],
        ['The past participle of “eat” is:', ['eaten', 'ate', 'eating'], 'Irregular.']
      ] },
    { u: 4, t: 'Sense verbs: look, smell, taste, sound, feel', page: 18, ic: '1f444',
      read: { t: 'Grandma’s halwa', p: ['Grandma is making Omani halwa. It looks shiny and brown. It smells delicious — like rose water and cardamom!', 'I try a little: it tastes sweet. The spoon feels hot. Grandma laughs: “Your stomach sounds hungry!”'] },
      learn: ['Sense verb + adjective: It smells delicious. It feels soft. It sounds loud.', 'Sense verb + like + noun: It tastes like chocolate cake. It feels like leather.', 'Five senses: look (eyes) · sound (ears) · smell (nose) · taste (mouth) · feel (hands).'],
      acts: [
        { k: 'match', t: 'Sense verb → body part', pairs: [['look', 'eyes 👀'], ['sound', 'ears 👂'], ['smell', 'nose 👃'], ['taste', 'mouth 👄'], ['feel', 'hands ✋']] },
        { k: 'match', t: 'adjective or like + noun?', fixed: ['+ adjective', '+ like + noun'], pairs: [['It smells ___ roses.', '+ like + noun'], ['It tastes ___ sweet.', '+ adjective'], ['It feels ___ soft.', '+ adjective'], ['It sounds ___ a bird.', '+ like + noun']] }
      ],
      quiz: [
        ['The halwa smells ___.', ['delicious', 'deliciously', 'like delicious'], 'sense verb + adjective.'],
        ['This drink tastes ___ mango.', ['like', 'as', 'to'], 'like + noun.'],
        ['The cat’s fur ___ soft.', ['feels', 'sounds', 'tastes'], 'touch → feel.'],
        ['That music ___ loud!', ['sounds', 'smells', 'feels'], 'ears → sound.'],
        ['The halwa tastes ___.', ['sweet', 'loud', 'striped'], 'taste adjective.'],
        ['It ___ like rain. The sky is grey.', ['looks', 'tastes', 'smells'], 'eyes → look.']
      ] },
    { u: 4, t: 'Literature: a play · Reading and writing recipes', page: 22, ic: '1f34e',
      read: { t: 'Recipe: Fruit salad', p: ['You need: 2 bananas, 1 apple, 1 mango, some grapes, 1 spoon of honey.', 'Method: 1. Wash the fruit. 2. Chop the bananas, apple and mango. 3. Put everything in a bowl. 4. Add the honey and mix. 5. Put it in the fridge for 10 minutes. Enjoy!'] },
      learn: ['A recipe has: a title, ingredients (You need…), method (numbered steps), and imperatives: Wash, Chop, Add, Mix.', 'A play has characters’ names, their lines, and stage directions in brackets: (She opens the door.)', 'Sequence words: First, … Next, … Then, … Finally, …'],
      acts: [
        { k: 'order', words: 1, t: 'Put the recipe steps in order', items: [['رَتِّبْ', 'Wash the fruit|Chop the fruit|Add the honey|Mix everything', 'Wash the fruit Chop the fruit Add the honey Mix everything']] },
        { k: 'match', t: 'Recipe or play?', fixed: ['recipe', 'play'], pairs: [['ingredients', 'recipe'], ['characters', 'play'], ['method', 'recipe'], ['stage directions', 'play']] },
        { k: 'draw', t: 'Write a recipe for your favourite Omani dish: ingredients and 4 steps.' }
      ],
      quiz: [
        ['The list of food you need is the ___.', ['ingredients', 'method', 'title'], 'Recipe parts.'],
        ['Recipe steps use ___.', ['imperatives', 'questions', 'the past'], 'Chop, Mix, Add.'],
        ['In a play, (She opens the door.) is a ___.', ['stage direction', 'title', 'ingredient'], 'Play features.'],
        ['How long does the salad stay in the fridge?', ['10 minutes', '2 hours', '1 day'], 'Step 5.'],
        ['“___, add the honey.”', ['Next', 'Yesterday', 'Who'], 'Sequence words.'],
        ['A play is written for:', ['actors to perform', 'cooking', 'shopping'], 'Literature.']
      ] },
    { u: 4, t: 'Culture & project: Homes around the world', page: 26, ic: '1f3e1',
      read: { t: 'Homes around the world', p: ['In Oman, many old houses are made of mud bricks and have thick walls to keep cool. In Norway, some houses have grass on the roof!', 'In Mongolia, families live in round tents called gers. Wherever we live, a happy home is a place where everyone helps and shares.'] },
      learn: ['Homes are different because of the weather and the materials people have.', 'Old Omani houses: mud bricks, palm wood, thick walls, wind towers (barjeel) in some places.', 'Project: make a poster about your dream home — describe the rooms and who does the jobs.'],
      acts: [
        { k: 'match', t: 'Country → home', pairs: [['Oman', 'mud-brick houses with thick walls'], ['Norway', 'grass on the roof'], ['Mongolia', 'round tents called gers']] },
        { k: 'draw', t: 'Draw your dream home. Label the rooms and write who does one job in each room.' }
      ],
      quiz: [
        ['Old Omani houses have thick walls to keep ___.', ['cool', 'wet', 'noisy'], 'Hot weather.'],
        ['Some houses in Norway have ___ on the roof.', ['grass', 'sand', 'water'], 'Culture.'],
        ['A ger is a ___.', ['round tent', 'skyscraper', 'boat'], 'Mongolia.'],
        ['Old Omani houses are made of ___.', ['mud bricks', 'glass', 'ice'], 'Traditional materials.'],
        ['A happy home is a place where everyone ___.', ['helps and shares', 'shouts', 'sleeps all day'], 'Value.'],
        ['Homes are different because of:', ['weather and materials', 'the colour of cars', 'TV shows'], 'Main idea.']
      ] },
    { u: 5, t: 'Describing clothes · وَصْفُ الْمَلَابِسِ', page: 36, ic: '1f455',
      read: { t: 'What are they wearing?', p: ['Hamed is wearing a smart white dishdasha and a colourful kumma for Eid. His sister is wearing a long patterned dress.', 'Their cousin likes casual clothes: a plain T-shirt and baggy trousers. Their dad is wearing a formal suit with a striped tie.'] },
      learn: ['Describing clothes: plain · patterned · spotted · striped · checked · colourful · comfortable · uncomfortable · baggy · smart · casual · formal.', 'Order: a long patterned dress · a smart white dishdasha.', 'Omani clothes: dishdasha, kumma, massar, and the women’s traditional dress.'],
      acts: [
        { k: 'match', t: 'Opposites', pairs: [['comfortable', 'uncomfortable'], ['casual', 'formal'], ['plain', 'patterned'], ['baggy', 'tight']] },
        { k: 'pick', t: 'Patterns · النُّقُوشُ', items: [['🟦', 'plain'], ['🦓', 'striped'], ['🐞', 'spotted'], ['🏁', 'checked'], ['🌈', 'colourful']] }
      ],
      quiz: [
        ['A shirt with lines is ___.', ['striped', 'spotted', 'plain'], 'striped = lines.'],
        ['A dress with dots is ___.', ['spotted', 'checked', 'baggy'], 'spotted = dots.'],
        ['Clothes for a wedding are ___.', ['formal', 'casual', 'uncomfortable'], 'formal = special.'],
        ['Big, loose trousers are ___.', ['baggy', 'tight', 'smart'], 'baggy.'],
        ['The opposite of “plain” is ___.', ['patterned', 'smart', 'casual'], 'Opposites.'],
        ['Hamed wears a ___ on his head for Eid.', ['kumma', 'belt', 'glove'], 'Omani clothes.']
      ] },
    { u: 5, t: 'Clothes and accessories · too / not … enough', page: 40, ic: '2744-fe0f',
      read: { t: 'Shopping for winter', p: ['Huda is going to the mountains in winter. She needs a woolly hat, a scarf and gloves. The first sweatshirt is too small. The second one is too plain.', 'The leggings aren’t warm enough. Finally she finds a colourful sweatshirt. “This is perfect — it’s big enough and warm enough!”'] },
      learn: ['Clothes and accessories: sweatshirt · scarf · earrings · woolly hat · gloves · belt · bracelet · top · leggings · watch · crown · tie.', 'too + adjective = more than we want: The sweater is too plain.', 'not + adjective + enough = less than we need: These trousers aren’t smart enough. ✔ big enough.'],
      acts: [
        { k: 'match', t: 'Problem → too or not enough?', fixed: ['too', 'not … enough'], pairs: [['The shoes are small. I can’t wear them.', 'too'], ['The coat isn’t warm. I’m cold.', 'not … enough'], ['The bag is heavy. I can’t carry it.', 'too'], ['The shirt isn’t smart. It’s for a party.', 'not … enough']] },
        { k: 'pick', t: 'Winter clothes · مَلَابِسُ الشِّتَاءِ', items: [['🧣', 'scarf'], ['🧤', 'gloves'], ['🧢', 'woolly hat'], ['👕', 'sweatshirt']] }
      ],
      quiz: [
        ['The sweatshirt is ___ small. She can’t wear it.', ['too', 'enough', 'very enough'], 'too = more than OK.'],
        ['The leggings aren’t warm ___.', ['enough', 'too', 'very'], 'adjective + enough.'],
        ['You wear ___ on your hands.', ['gloves', 'earrings', 'a belt'], 'gloves.'],
        ['Which is correct?', ['It isn’t big enough.', 'It isn’t enough big.', 'It is too enough.'], 'Word order.'],
        ['You wear a ___ around your neck in winter.', ['scarf', 'bracelet', 'crown'], 'scarf.'],
        ['A king wears a ___.', ['crown', 'tie', 'leggings'], 'crown.']
      ] },
    { u: 5, t: 'Present passive · Materials', page: 44, ic: '1f457',
      read: { t: 'How is it made?', p: ['The dishdasha is usually made of cotton. It is worn by men in Oman, and it is washed and ironed carefully.', 'Silk is made by silkworms. Leather is used to make jackets, belts and shoes. Omani silver jewellery is made by hand in Nizwa.'] },
      learn: ['Present passive = am/is/are + past participle: It’s used to make jackets. They’re worn by princes.', 'made of + material: It’s made of silk / cotton / leather / wool / silver / gold.', 'Materials words: soft · smooth · hard · leather · silver · gold · tartan; parts: zip, strap, laces.'],
      acts: [
        { k: 'match', t: 'Thing → material', pairs: [['dishdasha', 'cotton'], ['belt', 'leather'], ['Omani khanjar handle', 'silver'], ['woolly hat', 'wool']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'Silver|jewellery|is|made|in|Nizwa', 'Silver jewellery is made in Nizwa']] },
        { k: 'draw', t: 'Draw your favourite piece of clothing. Write: “It is made of… It is worn…”' }
      ],
      quiz: [
        ['The dishdasha ___ made of cotton.', ['is', 'are', 'am'], 'singular → is.'],
        ['Leather ___ to make shoes.', ['is used', 'uses', 'using'], 'Present passive.'],
        ['Crowns ___ by kings and queens.', ['are worn', 'is worn', 'wear'], 'plural → are + past participle.'],
        ['Silk is made by ___.', ['silkworms', 'sheep', 'cows'], 'From the text.'],
        ['The past participle of “make” is:', ['made', 'maked', 'making'], 'Irregular.'],
        ['My jacket is made ___ leather.', ['of', 'in', 'at'], 'made of + material.']
      ] },
    { u: 5, t: 'Literature: a fairy tale · Information texts', page: 48, ic: '1f451',
      read: { t: 'The princess and the plain dress', p: ['Once upon a time, a princess only wore gold and silver dresses. One day she lost her way in a forest. A poor girl gave her a plain, comfortable dress and helped her find the palace.', 'The princess learned that kindness is more beautiful than gold. From that day she wore simple clothes and helped the poor. And they all lived happily ever after.'] },
      learn: ['A fairy tale starts with “Once upon a time…” and ends with “…happily ever after”. It often has a lesson (moral).', 'An information text gives facts with a title, headings, pictures and captions.', 'to make + object + adjective: Comfortable clothes make me happy.'],
      acts: [
        { k: 'match', t: 'Fairy tale or information text?', fixed: ['fairy tale', 'information text'], pairs: [['Once upon a time…', 'fairy tale'], ['headings and facts', 'information text'], ['a moral lesson', 'fairy tale'], ['pictures with captions', 'information text']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'Comfortable|clothes|make|me|happy', 'Comfortable clothes make me happy']] }
      ],
      quiz: [
        ['A fairy tale usually begins with:', ['Once upon a time', 'Dear Sir', 'Ingredients'], 'Fairy tale opening.'],
        ['The princess learned that ___ is more beautiful than gold.', ['kindness', 'money', 'silver'], 'The moral.'],
        ['The poor girl gave the princess a ___ dress.', ['plain', 'gold', 'striped'], 'From the story.'],
        ['An information text gives:', ['facts', 'only magic', 'a recipe'], 'Text type.'],
        ['“Sunny days make me ___.”', ['happy', 'happily', 'happiness'], 'make + object + adjective.'],
        ['A fairy tale often ends with:', ['happily ever after', 'Best wishes', 'Step 5'], 'Fairy tale ending.']
      ] },
    { u: 6, t: 'Outdoor equipment · أَدَوَاتُ الرِّحْلَاتِ', page: 62, ic: '26fa',
      read: { t: 'Camping in Wahiba Sands', p: ['We’re going camping in the Wahiba Sands! In my rucksack there’s a compass, a rope, a penknife and a first-aid kit with plasters and a bandage.', 'Dad is bringing a camping stove, matches and a shelter. I’m taking a sleeping mat and a warm blanket — the desert is cold at night!'] },
      learn: ['Outdoor equipment: bandage · penknife · compass · first-aid kit · camping stove · shelter · rope · matches · sleeping mat · plaster · rucksack · blanket.', 'The desert is hot in the day but cold at night.', 'Safety: never play with matches; an adult lights the stove.'],
      acts: [
        { k: 'match', t: 'Equipment → use', pairs: [['compass', 'find north'], ['plaster', 'cover a small cut'], ['rucksack', 'carry your things'], ['blanket', 'keep warm'], ['camping stove', 'cook food']] },
        { k: 'pick', t: 'Pack your rucksack · جَهِّزْ حَقِيبَتَكَ', items: [['🧭', 'compass'], ['🩹', 'plaster'], ['🔦', 'torch'], ['💧', 'water'], ['🧥', 'warm jacket']] }
      ],
      quiz: [
        ['You use a ___ to find the way.', ['compass', 'blanket', 'plaster'], 'compass.'],
        ['You carry things on your back in a ___.', ['rucksack', 'stove', 'shelter'], 'rucksack.'],
        ['A ___ covers a small cut.', ['plaster', 'rope', 'mat'], 'plaster.'],
        ['The desert is ___ at night.', ['cold', 'hot', 'wet'], 'From the text.'],
        ['You cook on a ___.', ['camping stove', 'compass', 'sleeping mat'], 'camping stove.'],
        ['Bandages and plasters are in the ___.', ['first-aid kit', 'rucksack pocket only', 'stove'], 'first-aid kit.']
      ] },
    { u: 6, t: 'Injuries and illnesses · الْإِصَابَاتُ وَالْأَمْرَاضُ', page: 66, ic: '1f3e5',
      read: { t: 'An accident on the trip', p: ['On the second day Omar fell over on the rocks and hurt his ankle. He had a pain in his foot, so he lay down in the shelter.', 'His sister cut her finger with the penknife. Mum put a plaster on it. Luckily, nobody broke an arm, so they didn’t need to call an ambulance!'] },
      learn: ['Injuries and illnesses: break your arm · cut your finger · burn your hand · hurt your ankle · have a pain · fall over · have an accident.', 'What to do: keep warm · keep cool · take medicine · lie down · call an ambulance (999 in Oman).', 'Stay calm and tell an adult when someone is hurt.'],
      acts: [
        { k: 'match', t: 'Problem → what to do', pairs: [['cut your finger', 'put on a plaster'], ['have a fever', 'take medicine and lie down'], ['break your arm', 'call an ambulance'], ['feel cold', 'keep warm']] },
        { k: 'pick', t: 'If someone is hurt, I… · إِذَا أُصِيبَ أَحَدٌ', items: [['😌', 'stay calm'], ['🗣️', 'tell an adult'], ['📞', 'call for help'], ['🩹', 'use the first-aid kit']] }
      ],
      quiz: [
        ['Omar fell over and hurt his ___.', ['ankle', 'finger', 'arm'], 'From the text.'],
        ['His sister ___ her finger.', ['cut', 'broke', 'burned'], 'with the penknife.'],
        ['If you break your arm, you should ___.', ['call an ambulance', 'go swimming', 'eat a cake'], 'Serious injury.'],
        ['When you have a fever, ___.', ['lie down and take medicine', 'run fast', 'keep very hot'], 'Illness advice.'],
        ['“fall over” means:', ['fall to the ground', 'fly', 'swim'], 'Vocabulary.'],
        ['The past of “fall” is:', ['fell', 'falled', 'fall'], 'Irregular.']
      ] },
    { u: 6, t: 'Indefinite pronouns · somewhere, everyone, nothing, anything', page: 70, ic: '1f50d',
      read: { t: 'Where’s my compass?', p: ['“I can’t find my compass anywhere! Has anyone seen it?” asked Salim. Everyone looked everywhere, but nobody found it.', 'Then his sister said, “There’s something in your pocket!” It was the compass. Salim laughed. “Nothing is lost — everything is OK!”'] },
      learn: ['some- (positive): someone · something · somewhere. any- (questions and negatives): anyone · anything · anywhere.', 'every- (all): everyone · everything · everywhere. no- (none): nobody/no one · nothing · nowhere.', 'Examples: I’m going somewhere hot. It’s sunny everywhere. Nothing is in my rucksack. Can you see anything?'],
      acts: [
        { k: 'match', t: 'Choose the pronoun', fixed: ['something', 'anything', 'everyone', 'nowhere'], pairs: [['There’s ___ in my bag. It’s heavy!', 'something'], ['Can you see ___?', 'anything'], ['___ came to the party. The room was full.', 'everyone'], ['I’ve got ___ to go. I’m staying home.', 'nowhere']] },
        { k: 'pick', t: 'People, things or places?', items: [['🧑', 'someone / anyone / everyone / nobody'], ['📦', 'something / anything / everything / nothing'], ['📍', 'somewhere / anywhere / everywhere / nowhere']] }
      ],
      quiz: [
        ['Has ___ seen my compass?', ['anyone', 'someone', 'everyone'], 'any- in questions.'],
        ['___ looked everywhere. (all the people)', ['Everyone', 'Nobody', 'Anyone'], 'every- = all.'],
        ['There’s ___ in your pocket!', ['something', 'anything', 'nowhere'], 'some- in positive sentences.'],
        ['I can’t find it ___.', ['anywhere', 'somewhere', 'everywhere'], 'any- with negatives.'],
        ['“Nothing” means:', ['not anything', 'all things', 'some things'], 'no- = none.'],
        ['Which word is about a place?', ['everywhere', 'everyone', 'everything'], '-where = place.']
      ] },
    { u: 6, t: 'Modals: should, must, need to · Writing an email', page: 74, ic: '1f4e7',
      read: { t: 'Email: Our trip to Jebel Shams', p: ['Hi Rania, We’re going to Jebel Shams next week! You need to bring warm clothes because it’s cold at the top. You should wear good boots. You mustn’t walk near the edge of the canyon.', 'You don’t need to bring food — my mum is cooking! We must leave at 6 o’clock, so don’t be late. See you soon! Love, Maha'] },
      learn: ['should / shouldn’t = advice: You shouldn’t eat too much sugar.', 'must / mustn’t = strong rule: He mustn’t be late for school. (mustn’t = it’s not allowed)', 'need to / don’t need to = necessary / not necessary: They need to get some help. You don’t need to bring food.', 'An email: greeting (Hi…), message, closing (See you soon! Love,…), name.'],
      acts: [
        { k: 'match', t: 'Advice, rule or not necessary?', fixed: ['should', 'mustn’t', 'don’t need to'], pairs: [['wear good boots (good idea)', 'should'], ['walk near the edge (not allowed)', 'mustn’t'], ['bring food (not necessary)', 'don’t need to'], ['drink lots of water (good idea)', 'should']] },
        { k: 'order', words: 1, t: 'Put the email in order', items: [['رَتِّبْ', 'Hi Rania|We’re going to Jebel Shams|See you soon|Love, Maha', 'Hi Rania We’re going to Jebel Shams See you soon Love, Maha']] },
        { k: 'draw', t: 'Write an email to a friend about a trip. Use should, must and need to.' }
      ],
      quiz: [
        ['You ___ walk near the edge. It’s dangerous!', ['mustn’t', 'should', 'need to'], 'mustn’t = not allowed.'],
        ['You ___ wear good boots. (advice)', ['should', 'mustn’t', 'don’t need to'], 'should = advice.'],
        ['You ___ bring food. Mum is cooking.', ['don’t need to', 'must', 'should'], 'not necessary.'],
        ['He ___ be late for school. (rule)', ['mustn’t', 'doesn’t need to', 'should'], 'school rule.'],
        ['An email ends with:', ['See you soon! Love, …', 'Once upon a time', 'Ingredients'], 'Email format.'],
        ['Jebel Shams is cold at the top, so you need to bring ___.', ['warm clothes', 'a swimming costume', 'nothing'], 'From the email.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g06-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g06/english'] = {
    grade: 6, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Class Books WOW! Oman 6A and 6B with Activity Books — Ministry of Education, Sultanate of Oman'
  };
})();
