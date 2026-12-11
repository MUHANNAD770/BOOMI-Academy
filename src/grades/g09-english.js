/* src/grades/g09-english.js — الصف التاسع · اللغة الإنجليزية
   المصدر: Gold Experience Oman 9A (Student's Book + Workbook) للفصل الأول (a)،
   وClassbook 9B + Skills Book 9B للفصل الثاني (b) — وزارة التعليم، سلطنة عُمان.
   ملاحظات النقل: tools/grades/g09/english/notes.md
   المعرّف = g09-en-<رمز الكتاب>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Identity · الْهُوِيَّةُ', ic: '1f60a', page: 10,
      ask: 'Can you think of three words that describe your personality?',
      goals: ['أُرَاجِعُ أَدَوَاتِ التَّعْرِيفِ وَالْمَاضِيَ الْبَسِيطَ وَالْمُقَارَنَةَ (Starter).', 'أُمَيِّزُ الْمُضَارِعَ الْبَسِيطَ مِنَ الْمُضَارِعِ الْمُسْتَمِرِّ، وَأَسْتَخْدِمُ ظُرُوفَ التَّكْرَارِ.', 'أَصِفُ الشَّخْصِيَّةَ بِصِفَاتٍ مُنَاسِبَةٍ، وَأَسْتَخْدِمُ صِفَةً + حَرْفَ جَرٍّ.', 'أُعَرِّفُ بِنَفْسِي شَفَهِيًّا، وَأَكْتُبُ رِسَالَةً إِلِكْتِرُونِيَّةً عَنْ نَفْسِي.'],
      concepts: ['articles', 'present simple / present continuous', 'adverbs of frequency', 'personality adjectives', 'adjective + preposition'],
      skills: ['multiple matching', 'giving personal information', 'writing an email'],
      values: ['Be proud of who you are · أَعْتَزُّ بِهُوِيَّتِي'] },
    { n: 2, sem: 1, bk: 'a', t: 'Connections · التَّوَاصُلُ', ic: '1f5e3-fe0f', page: 25,
      ask: 'How do you prefer to communicate with your friends?',
      goals: ['أَفْهَمُ الْفِكْرَةَ الرَّئِيسَةَ فِي مَقَالٍ عَنْ أَهَمِّيَّةِ اللُّغَاتِ.', 'أُمَيِّزُ الْمَاضِيَ الْبَسِيطَ مِنَ الْمَاضِي الْمُسْتَمِرِّ.', 'أَسْتَخْدِمُ صِيغَةَ ‎-ing‎ وَمُفْرَدَاتِ اللُّغَةِ وَالتَّوَاصُلِ وَفِعْلًا + حَرْفَ جَرٍّ.', 'أَصِفُ صُورَةً بِتَنْظِيمٍ، وَأَكْتُبُ قِصَّةً بِصِفَاتٍ وَظُرُوفٍ قَوِيَّةٍ.'],
      concepts: ['past simple / past continuous', '-ing form', 'language and communication', 'verb + preposition'],
      skills: ['understanding the main point', 'describing a photo', 'writing a story'],
      values: ['Respect other languages · أَحْتَرِمُ اللُّغَاتِ'] },
    { n: 3, sem: 1, bk: 'a', t: 'The future is now · الْمُسْتَقْبَلُ الْآنَ', ic: '1f916', page: 37,
      ask: 'Is AI your friend? How will technology change our lives?',
      goals: ['أَقْرَأُ قِرَاءَةً سَرِيعَةً نَصًّا عَنْ مُسْتَقْبَلِ التَّرْفِيهِ وَالذَّكَاءِ الِاصْطِنَاعِيِّ.', 'أَسْتَخْدِمُ صِيَغَ الْمُسْتَقْبَلِ: will, be going to, present continuous, present simple.', 'أُسَمِّي أَجْهِزَةَ الْمَنْزِلِ، وَأَسْتَخْدِمُ الْأَفْعَالَ الْمُرَكَّبَةَ (phrasal verbs).', 'أُقَدِّمُ النَّصِيحَةَ وَالِاقْتِرَاحَ، وَأُبْدِي رَأْيِي، وَأَكْتُبُ رِسَالَةً.'],
      concepts: ['future forms', 'advice and suggestions', 'technology in the home', 'phrasal verbs'],
      skills: ['skim-reading', 'agreeing and disagreeing', 'writing an email of advice'],
      values: ['Use technology wisely · أَسْتَخْدِمُ التِّقْنِيَةَ بِحِكْمَةٍ'] },
    { n: 4, sem: 2, bk: 'b', t: 'Tourism · السِّيَاحَةُ', ic: '2708-fe0f', page: 1,
      ask: 'What is tourism? Why do tourists visit Oman?',
      goals: ['أُمَيِّزُ أَنْوَاعَ السِّيَاحَةِ: mass, high quality, exploring, alternative.', 'أَسْتَخْدِمُ ظُرُوفَ الْمَكَانِ: where, wherever, everywhere, anywhere.', 'أَسْتَخْدِمُ مُفْرَدَاتِ السَّفَرِ وَالْفَنَادِقِ وَالْوَظَائِفِ السِّيَاحِيَّةِ.', 'أُخَطِّطُ لِرِحْلَةٍ فِي عُمَانَ، وَأَكْتُبُ بِطَاقَةً بَرِيدِيَّةً وَرِسَالَةَ طَلَبِ وَظِيفَةٍ.'],
      concepts: ['types of tourism', 'adverbial clauses of place', 'time signposts', 'travel words'],
      skills: ['reading a leaflet', 'completing an itinerary', 'writing a postcard'],
      values: ['Be a good tourist · أَكُونُ سَائِحًا مَسْؤُولًا'] },
    { n: 5, sem: 2, bk: 'b', t: 'Life and Culture · الْحَيَاةُ وَالثَّقَافَةُ', ic: '1f30d', page: 11,
      ask: 'What makes places and cultures different?',
      goals: ['أَتَحَدَّثُ عَنِ الْعَادَاتِ وَالتَّقَالِيدِ فِي عُمَانَ وَالْعَالَمِ.', 'أَسْتَخْدِمُ الْمَصْدَرَ مَعَ to لِلتَّعْبِيرِ عَنِ الْغَرَضِ.', 'أَسْتَخْدِمُ الْبَادِئَاتِ (prefixes) وَأَدَوَاتِ الرَّبْطِ (discourse markers).', 'أَسْتَخْدِمُ لُغَةَ التَّفَاوُضِ، وَأَكْتُبُ عَنْ تَقْلِيدٍ عُمَانِيٍّ.'],
      concepts: ['traditions', 'infinitive with to', 'prefixes', 'discourse markers', 'negotiation'],
      skills: ['reading letters', 'negotiating', 'writing about culture'],
      values: ['Respect other cultures · أَحْتَرِمُ الثَّقَافَاتِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'It’s Showtime! · وَقْتُ الْعَرْضِ', ic: '1f3a4', page: 21,
      ask: 'Have you ever acted in a play? What do actors need?',
      goals: ['أُسَمِّي مُفْرَدَاتِ الْمَسْرَحِ وَالْأَدَاءِ.', 'أَسْتَخْدِمُ ظُرُوفَ الْحَالِ وَ as if / as though.', 'أَسْتَخْدِمُ who وَ which فِي جُمَلِ الصِّلَةِ.', 'أَنْقُلُ الْكَلَامَ بِالْكَلَامِ الْمَنْقُولِ، وَأَكْتُبُ مُرَاجَعَةً لِمَسْرَحِيَّةٍ.'],
      concepts: ['stage words', 'adverbs of manner', 'as if / as though', 'reported speech'],
      skills: ['reading a script', 'listening to an interview', 'writing a review'],
      values: ['Teamwork on stage · الْعَمَلُ بِرُوحِ الْفَرِيقِ'] },
    { n: 7, sem: 2, bk: 'b', t: 'Jobs · الْوَظَائِفُ', ic: '1f527', page: 31,
      ask: 'What job would you like to do in the future? Why?',
      goals: ['أُسَمِّي الْوَظَائِفَ وَأَصِفُ مَا يَفْعَلُهُ أَصْحَابُهَا.', 'أَسْتَخْدِمُ جُمَلَ الصِّلَةِ وَالْأَسْمَاءَ الْمُرَكَّبَةَ.', 'أَسْتَخْدِمُ الْبَادِئَاتِ وَاللَّوَاحِقَ لِتَكْوِينِ الْكَلِمَاتِ.', 'أَمْلَأُ نَمُوذَجًا، وَأُجْرِي مُقَابَلَةً، وَأَكْتُبُ طَلَبَ وَظِيفَةٍ.'],
      concepts: ['jobs', 'relative clauses', 'compound nouns', 'prefixes and suffixes', 'job applications'],
      skills: ['reading job adverts', 'interviewing', 'giving a short presentation'],
      values: ['Work hard and be responsible · أَجْتَهِدُ وَأَتَحَمَّلُ الْمَسْؤُولِيَّةَ'] }
  ];

  const L = [
    { u: 1, t: 'Starter: Fun times! · Articles & past simple', page: 10, ic: '1f4ac',
      read: { t: 'My great day', p: ['Five teenagers write blog posts about a great day: a first talent show, a new pet, a day by the sea, a visit to a science museum and a move to a new city. Each one felt something different – excited, nervous, surprised or proud.', 'We use a / an for one thing we mention for the first time, the for something we already know, and no article for things in general: I love baking cakes. The cake I made yesterday was delicious.'] },
      learn: ['a / an = one thing, first mention · the = a specific thing we know · no article = things in general.', 'Past simple: regular -ed (visited, played) and irregular (went, saw, made, won).', 'Comparatives and superlatives: bigger, more exciting · the biggest, the most exciting.'],
      acts: [
        { k: 'match', t: 'Base verb → past simple', pairs: [['go', 'went'], ['see', 'saw'], ['make', 'made'], ['win', 'won'], ['try', 'tried']] },
        { k: 'pick', t: 'Things I do in my free time', items: [['🎨', 'drawing'], ['⚽', 'playing football'], ['📖', 'reading'], ['🎮', 'playing games']] }
      ],
      quiz: [
        ['There’s ___ interesting blog about baking.', ['an', 'a', 'the'], 'interesting starts with a vowel sound.'],
        ['I love ___ cakes.', ['– (no article)', 'the', 'a'], 'Things in general.'],
        ['Yesterday I ___ to the beach with my family.', ['went', 'go', 'goes'], 'Past simple of go.'],
        ['This museum is ___ than the old one.', ['bigger', 'biggest', 'more big'], 'Comparative.'],
        ['It was ___ day of my life!', ['the best', 'the better', 'the good'], 'Superlative of good.'],
        ['We ___ a new pet last week.', ['got', 'get', 'getting'], 'Past simple.']
      ] },
    { u: 1, t: 'Identities · Reading: photo boards', page: 14, ic: '1f60a',
      read: { t: 'What does your photo board say about you?', p: ['A photo board is a collection of pictures that shows who you are: your family, your hobbies, the places you love and your dreams for the future. One board shows a big family in a valley, walking boots and a book about becoming an actor.', 'Another shows a girl of about fifteen with a guitar, a football and photos of her friends. When we read profiles, we look for key words to match each person with the right board.'] },
      learn: ['Multiple matching: read the profiles first, underline the key words, then find the same ideas in the texts.', 'The text may use different words with the same meaning (synonyms).', 'Identity = family, hobbies, personality, school and dreams.'],
      acts: [
        { k: 'match', t: 'Word → similar meaning', pairs: [['enjoy', 'like'], ['brilliant', 'very good'], ['sociable', 'friendly'], ['ambition', 'dream for the future']] },
        { k: 'pick', t: 'Things I would put on my photo board', items: [['👨‍👩‍👧', 'my family'], ['⚽', 'my favourite sport'], ['📚', 'my favourite books'], ['🏔️', 'a place I love']] }
      ],
      quiz: [
        ['A photo board shows ___.', ['who you are', 'only the weather', 'a map'], 'Main idea.'],
        ['Before reading the texts, you should ___ the key words.', ['underline', 'ignore', 'delete'], 'Exam skill.'],
        ['“Sociable” means ___.', ['friendly and likes people', 'shy', 'angry'], 'Vocabulary.'],
        ['A text may say “enjoy” when the question says ___.', ['like', 'hate', 'forget'], 'Synonyms.'],
        ['Your hopes for the future are your ___.', ['ambitions', 'photos', 'boots'], 'Vocabulary.'],
        ['In multiple matching, you match ___ with texts.', ['people or questions', 'pictures with colours', 'numbers'], 'Task type.']
      ] },
    { u: 1, t: 'Present simple & present continuous', page: 16, ic: '1f9e9',
      read: { t: 'My week', p: ['On Tuesdays, I go to a judo class. I usually cook my dinner. This week I’m looking after my friend’s cat because her family are on holiday.', 'We use the present simple for habits, routines and facts (I play hockey every Friday). We use the present continuous for actions happening now or around now, and temporary situations (I’m watching a film a day to learn English).'] },
      learn: ['Present simple: habits and facts — She plays tennis. Does he cook?', 'Present continuous: now / temporary — I’m reading. They aren’t sleeping.', 'State verbs (like, know, want, believe) are not usually continuous: I know the answer.'],
      acts: [
        { k: 'match', t: 'Which tense?', fixed: ['present simple', 'present continuous'], pairs: [['every Friday', 'present simple'], ['at the moment', 'present continuous'], ['usually', 'present simple'], ['this week', 'present continuous'], ['never', 'present simple'], ['now', 'present continuous']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'I’m|looking|after|my|friend’s|cat.', 'I’m looking after my friend’s cat.'], ['رَتِّبْ', 'She|goes|to|judo|on|Tuesdays.', 'She goes to judo on Tuesdays.']] }
      ],
      quiz: [
        ['Look! It ___.', ['’s raining', 'rains', 'rain'], 'Happening now.'],
        ['My father ___ to work every day.', ['drives', 'is driving', 'drive'], 'A routine.'],
        ['I ___ the answer.', ['know', '’m knowing', 'am know'], 'State verb.'],
        ['Why ___ you laughing?', ['are', 'do', 'does'], 'Present continuous question.'],
        ['Water ___ at 100°C.', ['boils', 'is boiling', 'boil'], 'A fact.'],
        ['This month I ___ a new language.', ['’m learning', 'learn', 'learns'], 'Temporary situation.']
      ] },
    { u: 1, t: 'Adverbs of frequency & personality adjectives', page: 17, ic: '1f60a',
      read: { t: 'What are you like?', p: ['Asma is really sociable – she loves being with a big crowd of friends. My cousin is very clever; he always gets good marks. Fatima is shy, so she doesn’t speak to many people at school.', 'Adverbs of frequency go before the main verb but after be: I always visit my grandparents at the weekend. She is never late. Many adjectives go with a preposition: good at, interested in, afraid of, keen on, fed up with, excited about.'] },
      learn: ['always > usually > often > sometimes > rarely > never.', 'Position: before the main verb (I often read) · after be (He is always happy).', 'Adjective + preposition: good at · interested in · afraid of · keen on · excited about · fed up with.'],
      acts: [
        { k: 'match', t: 'Adjective → preposition', pairs: [['interested', 'in'], ['afraid', 'of'], ['good', 'at'], ['excited', 'about'], ['fed up', 'with']] },
        { k: 'pick', t: 'Words that describe a good friend', items: [['😊', 'kind'], ['🤝', 'helpful'], ['😀', 'funny'], ['✅', 'honest']] }
      ],
      quiz: [
        ['Choose the correct order.', ['Do you always visit your grandparents?', 'Do you visit always your grandparents?', 'Always do you visit your grandparents?'], 'Before the main verb.'],
        ['She is ___ late for school.', ['never', 'never is', 'is never'], 'After be.'],
        ['He gets good marks. He’s very ___.', ['clever', 'rude', 'lazy'], 'Personality.'],
        ['I’m really interested ___ languages.', ['in', 'on', 'at'], 'Collocation.'],
        ['My sister is afraid ___ spiders.', ['of', 'from', 'with'], 'Collocation.'],
        ['A person who doesn’t talk much with new people is ___.', ['shy', 'sociable', 'loud'], 'Personality.']
      ] },
    { u: 1, t: 'Speaking: giving personal information', page: 19, ic: '1f5e3-fe0f',
      read: { t: 'Tell me about yourself', p: ['In a speaking test, the examiner asks for your name, where you live and what you enjoy. You can spell difficult words: A-N-T-A-L-Y-A. Your full name includes your first name and your family name (surname).', 'Don’t just answer “yes” or “no”. Give reasons and examples: I like living in Muscat because there’s a lot to do – for example, I go to the beach with my friends at the weekend.'] },
      learn: ['first name · middle name · family name (surname) · full name.', 'Give a reason: because… / so… · Give an example: for example… / such as…', 'Ask for spelling: How do you spell that?'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['What’s your surname?', 'Al Hinai.'], ['Where do you live?', 'In Nizwa.'], ['How do you spell that?', 'N-I-Z-W-A.'], ['Why do you like it?', 'Because it’s friendly.']] },
        { k: 'order', t: 'Make the answer', items: [['رَتِّبْ', 'I|like|football|because|it’s|exciting.', 'I like football because it’s exciting.']] }
      ],
      quiz: [
        ['Your family name is also called your ___.', ['surname', 'first name', 'nickname'], 'Vocabulary.'],
        ['A good answer gives ___.', ['reasons and examples', 'only yes or no', 'no information'], 'Speaking tip.'],
        ['“I love reading, ___ adventure stories.”', ['for example', 'because', 'but'], 'Giving an example.'],
        ['How do you ask someone to spell a word?', ['How do you spell that?', 'What’s your spell?', 'Spell me what?'], 'Useful language.'],
        ['“I enjoy swimming ___ it keeps me fit.”', ['because', 'for example', 'or'], 'Giving a reason.'],
        ['Your full name includes your first name and ___.', ['your family name', 'your age', 'your address'], 'Vocabulary.']
      ] },
    { u: 1, t: 'Writing: an email about yourself', page: 20, ic: '1f4e7',
      read: { t: 'From: Rahaf', p: ['Rahaf is fourteen and comes from Oman. She lives in Misfat Al Abryeen, a small mountain village, so her friends and family mean a lot to her. Some people think she’s quiet, but she’s actually quite sociable.', 'She enjoys meeting new people and wants to join an online language club. In her email she answers all the content points: where she lives, what she enjoys, what she is like and why they should choose her.'] },
      learn: ['Write about every content point, and add extra information to each one.', 'Use quite and very to modify adjectives: quite sociable, very friendly.', 'Start: Dear… / Hi… · Finish: Best wishes, / Write soon,'],
      acts: [
        { k: 'pick', t: 'Things I can write about in my email', items: [['🏠', 'where I live'], ['❤️', 'what I enjoy'], ['😊', 'what I am like'], ['⭐', 'why I want to join']] },
        { k: 'draw', t: 'Write an email (about 100 words) to an online club. Say where you live, what you enjoy, what you are like and why they should choose you.' }
      ],
      quiz: [
        ['Rahaf lives in ___.', ['a small mountain village', 'a big city', 'a desert camp'], 'Reading.'],
        ['People think Rahaf is quiet, but she is ___ sociable.', ['actually quite', 'never', 'not'], 'Reading.'],
        ['A good email includes ___ the content points.', ['all', 'none of', 'only one of'], 'Writing tip.'],
        ['Which is a good way to end an informal email?', ['Best wishes,', 'Dear Sir,', 'To whom it may concern'], 'Format.'],
        ['“Quite” makes an adjective ___.', ['a little stronger', 'negative', 'a noun'], 'Modifying adjectives.'],
        ['After each content point, add ___.', ['extra information', 'a new topic', 'nothing'], 'Writing tip.']
      ] },
    { u: 1, t: 'Switch on: learning throughout your life', page: 22, ic: '1f4da',
      read: { t: 'Never stop learning', p: ['The video shows people who keep learning at every age. Some learn a new language or how to arrange flowers. One father takes an evening class so he can repair the car himself – it saves the family a lot of money.', 'Learning new skills makes us more confident and helps us meet new people. In the project, students prepare an information sheet about classes in their area.'] },
      learn: ['Collocations: learn a language · take a class · join a club · repair a car · give advice · make friends.', 'Lifelong learning = learning at every age.', 'Project: an information sheet with the course, time, place and price.'],
      acts: [
        { k: 'match', t: 'Verb → noun', pairs: [['take', 'an evening class'], ['repair', 'the car'], ['join', 'a club'], ['learn', 'a new language']] },
        { k: 'pick', t: 'Skills I would like to learn', items: [['🍳', 'cooking'], ['💻', 'coding'], ['🎨', 'painting'], ['🏊', 'swimming']] }
      ],
      quiz: [
        ['The father takes an evening class to ___ the car.', ['repair', 'sell', 'wash'], 'Video.'],
        ['Learning at every age is ___ learning.', ['lifelong', 'short', 'lazy'], 'Vocabulary.'],
        ['You ___ a club.', ['join', 'make', 'do'], 'Collocation.'],
        ['Repairing his own car ___ money.', ['saves', 'wastes', 'loses'], 'Video.'],
        ['The project is an information ___.', ['sheet', 'song', 'game'], 'Project.'],
        ['Learning new skills makes us more ___.', ['confident', 'bored', 'tired'], 'Main idea.']
      ] },
    { u: 2, t: 'Connections · Reading: why learn languages?', page: 26, ic: '1f5e3-fe0f',
      read: { t: 'The importance of languages', p: ['The writer learnt a little French at school, but it was only when she travelled that she suddenly realised how useful it was: it allowed her to make friends and understand people. In Canada, many people speak both English and French.', 'Around the world, some languages are at risk because few young people speak them. When a language dies, we lose stories, songs and ways of seeing the world. Learning languages connects us with other people.'] },
      learn: ['Multiple choice (long text): the last question tests the main point of the whole article.', 'Vocabulary: realise · allow me to · pick up (learn) · at risk · in use.', 'Languages connect people and keep cultures alive.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['realise', 'suddenly understand'], ['at risk', 'in danger'], ['pick up', 'learn without studying'], ['allow', 'make possible']] },
        { k: 'pick', t: 'Why learn a language?', items: [['✈️', 'to travel'], ['🤝', 'to make friends'], ['👜', 'to get a good job'], ['📖', 'to read new books']] }
      ],
      quiz: [
        ['In Canada, many people speak ___.', ['English and French', 'only Spanish', 'only Arabic'], 'Reading.'],
        ['A language that is “at risk” is ___.', ['in danger of disappearing', 'very popular', 'easy'], 'Vocabulary.'],
        ['The main point of the article is that languages ___.', ['connect people', 'are boring', 'are only for school'], 'Main point.'],
        ['When a language dies, we lose ___.', ['stories and songs', 'nothing', 'money only'], 'Reading.'],
        ['“Realise” means ___.', ['suddenly understand', 'forget', 'write'], 'Vocabulary.'],
        ['The last multiple-choice question usually tests ___.', ['the main point', 'one small word', 'spelling'], 'Exam tip.']
      ] },
    { u: 2, t: 'Past simple & past continuous', page: 28, ic: '1f9e9',
      read: { t: 'At my grandmother’s house', p: ['When I stayed with my grandmother last month, I didn’t understand why she didn’t want me to phone my parents before 6 pm. Then I heard a podcast about life in the 1970s.', 'While I was listening to older people talking about their teenage years, I learnt that phone calls were very expensive in the daytime! We use the past continuous for a longer background action, and the past simple for a shorter action that interrupts it.'] },
      learn: ['Past simple: finished actions — I heard a podcast.', 'Past continuous (was/were + -ing): an action in progress — I was listening.', 'while + past continuous · when + past simple: While I was waiting, the phone rang.'],
      acts: [
        { k: 'match', t: 'Complete the sentence', pairs: [['While we were waiting,', 'the lights went off.'], ['I was walking home', 'when it started to rain.'], ['She was cooking', 'when the guests arrived.'], ['When I heard the news,', 'I called my friend.']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'While|I|was|reading,|my|brother|called|me.', 'While I was reading, my brother called me.']] }
      ],
      quiz: [
        ['While I ___ TV, the phone rang.', ['was watching', 'watched', 'watch'], 'Background action.'],
        ['I ___ a podcast yesterday.', ['heard', 'was hearing', 'hear'], 'Finished action; hear is a state-like verb.'],
        ['They ___ football when it started to rain.', ['were playing', 'was playing', 'played'], 'They + were.'],
        ['When she arrived, we ___ dinner.', ['were having', 'are having', 'have'], 'Action in progress.'],
        ['I ___ understand the question.', ['didn’t', 'wasn’t', 'don’t'], 'Past simple negative.'],
        ['___ you sleeping when I called?', ['Were', 'Did', 'Was'], 'Past continuous question with you.']
      ] },
    { u: 2, t: 'Language and communication · Verb + preposition', page: 29, ic: '1f4ac',
      read: { t: 'Talking and listening', p: ['We explain the meaning of a word, describe a picture, tell a joke, argue with someone and chat with friends. Some verbs need a preposition: listen to, talk to/about, agree with, apologise for, depend on, rely on.', 'We use the -ing form as the subject of a sentence (Learning languages is fun) and after prepositions (She’s good at listening to people).'] },
      learn: ['Verb + preposition: listen to · agree with · talk about · depend on · apologise for · rely on.', '-ing form as subject: Speaking in public is hard.', '-ing after prepositions: I’m interested in learning Chinese.'],
      acts: [
        { k: 'match', t: 'Verb → preposition', pairs: [['listen', 'to'], ['agree', 'with'], ['depend', 'on'], ['apologise', 'for'], ['talk', 'about']] },
        { k: 'pick', t: 'Ways we communicate', items: [['💬', 'chatting'], ['📞', 'phoning'], ['✉️', 'writing letters'], ['👋', 'using gestures']] }
      ],
      quiz: [
        ['You never listen ___ me!', ['to', 'at', 'for'], 'Collocation.'],
        ['I agree ___ you.', ['with', 'to', 'on'], 'Collocation.'],
        ['___ in public is difficult for me.', ['Speaking', 'Speak', 'To speaks'], '-ing as subject.'],
        ['She’s good at ___ stories.', ['telling', 'tell', 'told'], '-ing after a preposition.'],
        ['It depends ___ the weather.', ['on', 'of', 'in'], 'Collocation.'],
        ['Can you ___ the meaning of this word?', ['explain', 'tell to', 'say me'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Listening: communicating with animals', page: 30, ic: '1f3a7',
      read: { t: 'Can we talk to animals?', p: ['A man called Monty learnt to communicate with horses by watching how they talk to each other with their bodies. Copying this allowed him to train young horses without shouting or hurting them.', 'Scientists also study how dolphins, elephants and birds communicate. All the cases rely on treating animals with respect. Before listening for note completion, predict what kind of word is missing – a number, a name or a noun.'] },
      learn: ['Predict the missing information before you listen: number? noun? name?', 'Animals communicate with sounds, body language and movement.', 'Treat animals with respect.'],
      acts: [
        { k: 'match', t: 'Animal → how it communicates', pairs: [['horse', 'body language'], ['dolphin', 'clicks and whistles'], ['bee', 'dancing'], ['dog', 'barking and its tail']] },
        { k: 'pick', t: 'Animals that communicate', items: [['🐴', 'horse'], ['🐬', 'dolphin'], ['🐘', 'elephant'], ['🐝', 'bee']] }
      ],
      quiz: [
        ['Monty learnt from horses by ___ them.', ['watching', 'shouting at', 'ignoring'], 'Listening.'],
        ['He trained horses without ___ them.', ['hurting', 'feeding', 'seeing'], 'Listening.'],
        ['Before you listen, you should ___ the missing words.', ['predict', 'forget', 'write all'], 'Listening tip.'],
        ['Horses communicate mostly with their ___.', ['bodies', 'phones', 'songs'], 'Listening.'],
        ['All the cases rely on treating animals with ___.', ['respect', 'anger', 'fear'], 'Main idea.'],
        ['Bees communicate by ___.', ['dancing', 'singing', 'writing'], 'General knowledge.']
      ] },
    { u: 2, t: 'Speaking & writing: a story', page: 31, ic: '1f4dd',
      read: { t: 'The perfect photo', p: ['Last week, I gave a presentation in class about my history project. While we were waiting to start, I felt really nervous. Luckily, my partner spoke first, and her slides were absolutely fantastic.', 'To write a good story, plan it first: When? Where? Who? What happened in the end? Use past tenses, and create an atmosphere with strong adjectives and adverbs: absolutely terrified, incredibly beautiful, suddenly, luckily.'] },
      learn: ['Plan: When? Where? Who? What happened? How did it end?', 'Strong adjectives: amazing, terrified, exhausted, fantastic — use absolutely, not very.', 'Adverbs make a story exciting: suddenly, luckily, finally, slowly.'],
      acts: [
        { k: 'match', t: 'Normal → strong adjective', pairs: [['very good', 'fantastic'], ['very tired', 'exhausted'], ['very scared', 'terrified'], ['very big', 'enormous']] },
        { k: 'draw', t: 'Write a story (about 100 words) that begins: “I picked up my camera and ran outside.”' }
      ],
      quiz: [
        ['With strong adjectives we use ___.', ['absolutely', 'very', 'a bit'], 'absolutely fantastic.'],
        ['“Exhausted” means ___.', ['very tired', 'very happy', 'very small'], 'Vocabulary.'],
        ['___, my partner spoke first.', ['Luckily', 'Lucky', 'Luck'], 'Adverb.'],
        ['Stories are usually written in the ___.', ['past', 'future', 'present only'], 'Tense.'],
        ['Before writing a story, you should ___.', ['plan it', 'end it', 'skip it'], 'Writing tip.'],
        ['“Enormous” means ___.', ['very big', 'very old', 'very fast'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Switch on: you and your phone', page: 34, ic: '1f4f1',
      read: { t: 'How much time do you spend on your phone?', p: ['In the video interviews, teenagers say how they use their phones: messaging friends, watching videos, listening to music, doing homework and taking photos. Some spend many hours a day on their phones.', 'They agree that phones are useful, but too much screen time can affect sleep and real-life friendships. In the project, students prepare a presentation about their group’s phone habits.'] },
      learn: ['Phone uses: message friends · take photos · watch videos · do research.', 'Too much screen time affects sleep and health.', 'Project: a presentation with an average time for the group.'],
      acts: [
        { k: 'pick', t: 'Healthy phone habits', items: [['⏰', 'set a time limit'], ['🛏️', 'no phone in bed'], ['👨‍👩‍👧', 'talk to family face to face'], ['📚', 'study without the phone']] },
        { k: 'match', t: 'Phone use → verb', pairs: [['photos', 'take'], ['messages', 'send'], ['videos', 'watch'], ['music', 'listen to']] }
      ],
      quiz: [
        ['Too much screen time can affect your ___.', ['sleep', 'height', 'name'], 'Video.'],
        ['You ___ photos.', ['take', 'make', 'do'], 'Collocation.'],
        ['You ___ messages.', ['send', 'listen', 'watch'], 'Collocation.'],
        ['The project is a ___.', ['presentation', 'story', 'poem'], 'Project.'],
        ['A healthy habit is ___.', ['no phone in bed', 'using the phone all night', 'never sleeping'], 'Healthy habits.'],
        ['The teenagers agree that phones are ___.', ['useful', 'useless', 'dangerous only'], 'Main idea.']
      ] },
    { u: 3, t: 'The future is now · Reading: AI and entertainment', page: 38, ic: '1f916',
      read: { t: 'Is AI your friend?', p: ['Artificial Intelligence (AI) is transforming the world of entertainment. We already ask smart speakers what time a film starts, and online platforms use AI to recommend films based on what we like.', 'In the future, AI may create new versions of our favourite stories, make music and help design games. But many people believe that human creativity will always be important. Skim-reading: read quickly for the general idea of each paragraph before doing the gapped-text task.'] },
      learn: ['AI = Artificial Intelligence: computers that can learn and decide.', 'Skim-read for the general idea first; then look for linking words to fill the gaps.', 'Vocabulary: transform · regularly · favourite · version · create.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['transform', 'change completely'], ['regularly', 'very often'], ['version', 'one form of something'], ['create', 'make something new']] },
        { k: 'pick', t: 'Things AI can help with', items: [['🎮', 'designing games'], ['🎧', 'recommending music'], ['🗣️', 'smart speakers'], ['🎨', 'making pictures']] }
      ],
      quiz: [
        ['AI stands for ___.', ['Artificial Intelligence', 'Amazing Internet', 'Automatic Information'], 'Reading.'],
        ['Online platforms use AI to ___ films.', ['recommend', 'destroy', 'forget'], 'Reading.'],
        ['“Transform” means ___.', ['change completely', 'stay the same', 'repair'], 'Vocabulary.'],
        ['Skim-reading means reading ___.', ['quickly for the general idea', 'every word slowly', 'only the title'], 'Reading skill.'],
        ['Many people believe ___ creativity will always be important.', ['human', 'robot', 'no'], 'Reading.'],
        ['“Regularly” means ___.', ['very often', 'never', 'once'], 'Vocabulary.']
      ] },
    { u: 3, t: 'Talking about the future', page: 40, ic: '1f9e9',
      read: { t: 'Four ways to talk about the future', p: ['will: predictions and quick decisions — I think people will watch TV differently. I’ll help you! be going to: plans and predictions with evidence — I’m going to study IT. Look at those clouds – it’s going to rain.', 'Present continuous: fixed arrangements — I’m meeting Ali at 5 tomorrow. Present simple: timetables — The after-school club finishes at 4.30.'] },
      learn: ['will → prediction / promise / sudden decision.', 'be going to → plan / prediction from evidence now.', 'present continuous → arrangement · present simple → timetable.'],
      acts: [
        { k: 'match', t: 'Sentence → use', pairs: [['The train leaves at 7.', 'timetable'], ['I’m seeing the dentist tomorrow.', 'arrangement'], ['I’m going to be a doctor.', 'plan'], ['I think robots will cook for us.', 'prediction']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'Look|at|the|clouds.|It’s|going|to|rain.', 'Look at the clouds. It’s going to rain.']] }
      ],
      quiz: [
        ['Look at the time! I ___ late!', ['’m going to be', 'will be maybe', 'am being'], 'Evidence now.'],
        ['The club ___ at 4.30 every day.', ['finishes', '’s finishing', 'will finishing'], 'Timetable.'],
        ['I’m thirsty. – I ___ get you some water.', ['’ll', '’m going', 'am'], 'Sudden decision.'],
        ['We ___ our cousins on Friday. It’s all arranged.', ['’re visiting', 'visit', 'will visiting'], 'Arrangement.'],
        ['I think people ___ in space one day.', ['will live', 'are living', 'lives'], 'Prediction.'],
        ['What ___ you going to study?', ['are', 'will', 'do'], 'be going to.']
      ] },
    { u: 3, t: 'Technology in the home · Phrasal verbs', page: 41, ic: '1f3e0',
      read: { t: 'Switch it off!', p: ['At home we use a smart speaker, a washing machine, a microwave, a dishwasher, a laptop and a games console. My parents often ask me to turn the volume down when I’m playing games.', 'Phrasal verbs are verbs + particles with special meanings: switch on/off, turn up/down, plug in, go off (stop working), set up (prepare a device), run out of (have none left).'] },
      learn: ['switch/turn on ↔ off · turn up ↔ down (volume).', 'plug in · set up · go off (electricity stops) · run out of (battery).', 'The object can go in the middle: Switch the light off. / Switch it off.'],
      acts: [
        { k: 'match', t: 'Phrasal verb → meaning', pairs: [['turn down', 'make quieter'], ['go off', 'stop working'], ['set up', 'prepare for use'], ['run out of', 'have none left']] },
        { k: 'pick', t: 'Technology in my home', items: [['💻', 'laptop'], ['📱', 'smartphone'], ['📺', 'television'], ['🎮', 'games console']] }
      ],
      quiz: [
        ['This music is too loud. Please turn it ___.', ['down', 'up', 'on'], 'Phrasal verb.'],
        ['The electricity sometimes ___ during storms.', ['goes off', 'goes up', 'sets up'], 'Phrasal verb.'],
        ['My phone has ___ battery.', ['run out of', 'turned up', 'plugged'], 'Phrasal verb.'],
        ['Remember to ___ the lights when you leave.', ['switch off', 'switch on', 'turn up'], 'Phrasal verb.'],
        ['Can you help me ___ my new laptop?', ['set up', 'go off', 'run out'], 'Phrasal verb.'],
        ['Correct: “Switch ___ off.”', ['it', 'off it', 'its'], 'Pronoun in the middle.']
      ] },
    { u: 3, t: 'Advice & suggestions · Speaking: opinions', page: 42, ic: '1f4a1',
      read: { t: 'What should I do?', p: ['To give advice: You should… / You ought to… / If I were you, I’d… / Why don’t you…? To make suggestions: Let’s… / How about… + -ing? / We could…', 'In a discussion, give and ask for opinions (I think… / What do you think?), agree (I agree. / That’s true.) and disagree politely (I’m not sure about that. / I see what you mean, but…). Listen to your partner and respond before giving your own idea.'] },
      learn: ['Advice: should · ought to · If I were you, I’d… · Why don’t you…?', 'Suggestions: Let’s… · How about + -ing? · We could…', 'Agree: Absolutely! · Disagree politely: I see what you mean, but…'],
      acts: [
        { k: 'match', t: 'Advice / suggestion → correct form', pairs: [['How about', 'going online?'], ['Why don’t you', 'ask a teacher?'], ['If I were you,', 'I’d rest.'], ['You ought', 'to sleep more.']] },
        { k: 'match', t: 'Agree or disagree?', fixed: ['agree', 'disagree'], pairs: [['That’s true.', 'agree'], ['I’m not sure about that.', 'disagree'], ['Absolutely!', 'agree'], ['I see what you mean, but…', 'disagree']] }
      ],
      quiz: [
        ['How about ___ a new app?', ['trying', 'try', 'to try'], 'How about + -ing.'],
        ['If I ___ you, I’d ask for help.', ['were', 'am', 'be'], 'Fixed phrase.'],
        ['You ought ___ more water.', ['to drink', 'drink', 'drinking'], 'ought to + verb.'],
        ['Which is a polite way to disagree?', ['I see what you mean, but…', 'You’re wrong!', 'No way, stop!'], 'Speaking.'],
        ['___ go to the computer club!', ['Let’s', 'Let', 'Lets us'], 'Suggestion.'],
        ['In a discussion, respond to your partner ___ giving your own idea.', ['before', 'instead of', 'without'], 'Speaking tip.']
      ] },
    { u: 3, t: 'Writing: an email · Switch on: technology helps everyone', page: 44, ic: '1f4e7',
      read: { t: 'Teen Tech Help Month', p: ['Arwa writes to Jood about Teen Tech Help Month: teenagers help older people use phones and computers. Jood replies, includes all four points from her notes and adds extra details: which project she is going to help with, why, and some advice for Arwa.', 'In the video, technology helps doctors reach patients in faraway places, for example with video calls and health apps. In the project, students design a new technology for health.'] },
      learn: ['Reply to all the points in the notes, and add details.', 'Use advice language: You should… / Why don’t you…?', 'Technology for health: video calls with doctors, health apps, smart watches.'],
      acts: [
        { k: 'pick', t: 'Ways I can help older people with technology', items: [['📱', 'show them how to make video calls'], ['💻', 'help them send emails'], ['📷', 'teach them to share photos'], ['🔒', 'explain how to stay safe online']] },
        { k: 'draw', t: 'Reply to Arwa’s email. Say which project you will help with, why, and give her some advice (about 100 words).' }
      ],
      quiz: [
        ['In Teen Tech Help Month, teenagers help ___.', ['older people with technology', 'animals', 'builders'], 'Reading.'],
        ['Jood includes ___ points from her notes.', ['all four', 'only one', 'none of the'], 'Writing.'],
        ['In a reply, you should add ___.', ['extra details', 'nothing', 'a new topic'], 'Writing tip.'],
        ['Technology can help doctors reach patients ___.', ['in faraway places', 'only in cities', 'never'], 'Video.'],
        ['“I’m going to help with the phone project.” This is a ___.', ['plan', 'timetable', 'past action'], 'Grammar.'],
        ['A health app is an example of ___.', ['technology for health', 'a game only', 'a book'], 'Project.']
      ] },
    { u: 4, t: 'What is tourism? · Types of tourism', page: 1, ic: '2708-fe0f',
      read: { t: 'Four kinds of tourism', p: ['Mass tourism is when large numbers of people travel to popular places, usually on cheap package holidays. High quality tourism is the opposite: fewer people, expensive hotels and the best service.', 'Exploring tourism is when people go to new places to discover them, often as backpackers. Alternative tourism includes eco-tourism, cultural tourism and historical tourism – people visit nature, traditions and old buildings and try not to harm them.'] },
      learn: ['mass tourism · high quality tourism · exploring tourism · alternative tourism.', 'Eco-tourism protects nature; cultural tourism learns about traditions.', 'Oman focuses on sustainable, high quality tourism.'],
      acts: [
        { k: 'match', t: 'Type → description', pairs: [['mass tourism', 'many people, cheap package holidays'], ['high quality tourism', 'expensive hotels, best service'], ['exploring tourism', 'backpackers discovering new places'], ['eco-tourism', 'visiting nature without harming it']] },
        { k: 'pick', t: 'Places tourists visit in Oman', items: [['🏰', 'forts and castles'], ['🏖️', 'beaches'], ['🏜️', 'the desert'], ['🏔️', 'mountains']] }
      ],
      quiz: [
        ['Cheap package holidays for many people are ___ tourism.', ['mass', 'eco', 'high quality'], 'Types of tourism.'],
        ['Backpackers who discover new places do ___ tourism.', ['exploring', 'mass', 'high quality'], 'Types of tourism.'],
        ['Visiting nature without harming it is ___.', ['eco-tourism', 'mass tourism', 'shopping'], 'Types of tourism.'],
        ['Learning about traditions and customs is ___ tourism.', ['cultural', 'mass', 'sports'], 'Types of tourism.'],
        ['Oman wants tourism that is ___.', ['sustainable', 'harmful', 'crowded'], 'Main idea.'],
        ['Expensive hotels and the best service mean ___ tourism.', ['high quality', 'exploring', 'mass'], 'Types of tourism.']
      ] },
    { u: 4, t: 'Club Talk: what tourists want · Adverbial clauses of place', page: 3, ic: '1f9ed',
      read: { t: 'What tourists want', p: ['ITC members talk about their perfect holiday. “I want to go somewhere where I can relax by the sea.” “Wherever I go, I always try the local food.” “I like a place where there are lots of museums.”', 'Adverbial clauses of place tell us where something happens. They begin with where, wherever, everywhere or anywhere: You can find friendly people everywhere you go in Oman.'] },
      learn: ['where = in the place that · wherever = in any place that.', 'everywhere / anywhere + clause: Everywhere we went, people smiled.', 'The clause can come first (with a comma) or second: Wherever I go, I take my camera.'],
      acts: [
        { k: 'match', t: 'Complete the sentence', pairs: [['Wherever I travel,', 'I try the local food.'], ['I want to stay', 'where it is quiet.'], ['Everywhere we went,', 'people were friendly.'], ['You can sit', 'anywhere you like.']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'Wherever|I|go,|I|take|my|camera.', 'Wherever I go, I take my camera.']] }
      ],
      quiz: [
        ['___ I go, I buy a postcard.', ['Wherever', 'Whenever', 'However'], 'Place.'],
        ['I’d like to go to a place ___ I can swim.', ['where', 'when', 'who'], 'Place.'],
        ['___ we went in Muscat, people smiled.', ['Everywhere', 'Every time', 'Everyone'], 'Place.'],
        ['Adverbial clauses of place tell us ___.', ['where', 'when', 'why'], 'Grammar.'],
        ['You can sit ___ you like.', ['anywhere', 'anyone', 'anything'], 'Place.'],
        ['When the clause comes first, we use ___.', ['a comma', 'a question mark', 'nothing'], 'Punctuation.']
      ] },
    { u: 4, t: 'Tourism in Oman · Sustainable tourism', page: 4, ic: '1f3d6-fe0f',
      read: { t: 'Sultanate set for sustainable tourism', p: ['Oman is developing its tourism industry in a sustainable way: protecting the environment, local culture and traditions while welcoming visitors. Tourism creates jobs for Omanis in hotels, travel agencies and as tour guides.', 'Visitors come for the forts, the beaches, the mountains, the desert, the souqs and the famous Omani hospitality. Sustainable tourism means meeting the needs of tourists today without harming the country for future generations.'] },
      learn: ['sustainable = it can continue without harming the environment.', 'Tourism jobs: tour guide · receptionist · travel agent · hotel manager · chef.', 'Oman offers forts, beaches, mountains, deserts and hospitality.'],
      acts: [
        { k: 'match', t: 'Job → place of work', pairs: [['receptionist', 'hotel'], ['tour guide', 'historic sites'], ['travel agent', 'travel agency'], ['chef', 'restaurant kitchen']] },
        { k: 'pick', t: 'How to be a good tourist', items: [['🗑️', 'don’t leave rubbish'], ['🙏', 'respect local customs'], ['👕', 'wear suitable clothes'], ['🌱', 'protect nature']] }
      ],
      quiz: [
        ['Sustainable tourism ___ the environment.', ['protects', 'destroys', 'ignores'], 'Main idea.'],
        ['A person who shows tourists around historic sites is a ___.', ['tour guide', 'pilot', 'farmer'], 'Jobs.'],
        ['Tourism creates ___ for Omanis.', ['jobs', 'problems only', 'pollution'], 'Reading.'],
        ['Omani ___ is famous: people welcome guests with coffee and dates.', ['hospitality', 'traffic', 'weather'], 'Culture.'],
        ['A good tourist ___ local customs.', ['respects', 'laughs at', 'breaks'], 'Values.'],
        ['A receptionist usually works in a ___.', ['hotel', 'farm', 'mine'], 'Jobs.']
      ] },
    { u: 4, t: 'Preparing to travel · Time signposts', page: 6, ic: '1f9f3',
      read: { t: 'Are you a good traveller?', p: ['Before a trip: first, check your passport; next, book your tickets and hotel; then, pack your bag; after that, check the weather; finally, say goodbye and enjoy your journey!', 'Time signposts like first, next, then, after that, before, while and finally help readers follow the order of events in instructions and stories.'] },
      learn: ['Time signposts: first · next · then · after that · before · while · finally.', 'Travel words: passport · ticket · luggage · boarding pass · reservation · single / double room.', 'Use signposts to give instructions in the right order.'],
      acts: [
        { k: 'order', t: 'Put the travel steps in order', items: [['رَتِّبْ', 'First,|check|your|passport.|Then|pack|your|bag.|Finally,|enjoy|your|trip!', 'First, check your passport. Then pack your bag. Finally, enjoy your trip!']] },
        { k: 'pick', t: 'Things I pack for a trip', items: [['🧳', 'a suitcase'], ['📘', 'a passport'], ['🎫', 'tickets'], ['🧴', 'sun cream']] }
      ],
      quiz: [
        ['Which word starts a list of steps?', ['First', 'Finally', 'After that'], 'Signposts.'],
        ['Which word ends a list of steps?', ['Finally', 'First', 'Next'], 'Signposts.'],
        ['A room for one person is a ___ room.', ['single', 'double', 'twin'], 'Hotel words.'],
        ['Your bags and suitcases are your ___.', ['luggage', 'tickets', 'passport'], 'Travel words.'],
        ['You need a ___ to travel to another country.', ['passport', 'menu', 'recipe'], 'Travel words.'],
        ['“___ you leave, switch off the lights.”', ['Before', 'Finally', 'Then after'], 'Signposts.']
      ] },
    { u: 4, t: 'Touring Oman · An itinerary', page: 8, ic: '1f5fa-fe0f',
      read: { t: 'A tour of Oman', p: ['Talib is planning a tour of Oman for visitors. On day one they visit the Grand Mosque and Muttrah Souq in Muscat. On day two they drive to Nizwa to see the fort and the Friday market. On day three they camp in the Wahiba Sands.', 'On day four they visit Sur, where dhows are built, and see turtles at Ras Al Jinz. An itinerary is a plan of a journey: the days, the places, the activities and where you will stay.'] },
      learn: ['itinerary = a plan of a journey (day, place, activity, accommodation).', 'Places: Muscat, Nizwa, Wahiba Sands, Sur, Ras Al Jinz, Salalah.', 'Use future forms: On day two we’re going to visit Nizwa Fort.'],
      acts: [
        { k: 'match', t: 'Place → what you can see', pairs: [['Nizwa', 'the fort and the Friday market'], ['Sur', 'dhows being built'], ['Ras Al Jinz', 'turtles'], ['Wahiba Sands', 'desert camping']] },
        { k: 'draw', t: 'Write a three-day itinerary for a friend visiting your region. Include places, activities and accommodation.' }
      ],
      quiz: [
        ['A plan of a journey is an ___.', ['itinerary', 'invitation', 'interview'], 'Vocabulary.'],
        ['You can see turtles at ___.', ['Ras Al Jinz', 'Muttrah Souq', 'Nizwa Fort'], 'Oman.'],
        ['Dhows are built in ___.', ['Sur', 'Wahiba Sands', 'Bahla'], 'Oman.'],
        ['The Wahiba Sands is a ___.', ['desert', 'mountain', 'beach'], 'Oman.'],
        ['Nizwa is famous for its fort and its ___.', ['Friday market', 'snow', 'skyscrapers'], 'Oman.'],
        ['“On day two we’re going to visit Nizwa.” This is a ___.', ['plan', 'past action', 'habit'], 'Grammar.']
      ] },
    { u: 4, t: 'Hotel guide & tourist troubles · A postcard', page: 9, ic: '1f3e8',
      read: { t: 'Zing’s nightmare', p: ['Zing arrived at the airport but his bag was lost. Then the hotel had no reservation in his name, and the taxi driver took him to the wrong place! Luckily, a kind receptionist helped him find a room and called the airline about his bag.', 'A hotel guide gives the number of rooms, the price of a single or double room, the restaurants and the facilities (swimming pool, gym, Wi-Fi). On a postcard we write short news to a friend: where we are, what we did, and how we feel.'] },
      learn: ['Hotel facilities: swimming pool · gym · restaurant · Wi-Fi · parking.', 'Tourist problems: lost luggage · no reservation · wrong address · missed flight.', 'Postcard: Dear…, I’m in…, Yesterday we…, See you soon, …'],
      acts: [
        { k: 'match', t: 'Problem → solution', pairs: [['My bag is lost.', 'Report it to the airline.'], ['There’s no reservation.', 'Ask for another room.'], ['I’m lost.', 'Ask for directions.'], ['I feel ill.', 'Ask for a doctor.']] },
        { k: 'draw', t: 'Write a postcard to a friend from a place you visited in Oman. Say where you are, what you did and how you feel.' }
      ],
      quiz: [
        ['Zing’s bag was ___.', ['lost', 'new', 'heavy'], 'Reading.'],
        ['Who helped Zing?', ['a kind receptionist', 'a pilot', 'a teacher'], 'Reading.'],
        ['A place in a hotel to exercise is a ___.', ['gym', 'lobby', 'menu'], 'Facilities.'],
        ['If you are lost, you ask for ___.', ['directions', 'a menu', 'a ticket'], 'Problems.'],
        ['A postcard usually includes ___.', ['short news to a friend', 'a long report', 'a job application'], 'Writing.'],
        ['A booking for a hotel room is a ___.', ['reservation', 'receipt', 'passport'], 'Vocabulary.']
      ] },
    { u: 5, t: 'Life and Culture · Traditions around the world', page: 11, ic: '1f30d',
      read: { t: 'Dear ITC', p: ['ITC members write about traditions. In Derbyshire, in central Britain, villages celebrate “well dressing”: they decorate wells with pictures made of flowers to say thank you for clean water.', 'In Oman, halwa is an important part of culture: Omanis offer visitors halwa and coffee to show their hospitality. Other traditions include traditional clothes, dances, festivals and greetings.'] },
      learn: ['Culture includes food, clothes, languages, festivals, dances, greetings and buildings.', 'Omani hospitality: coffee (qahwa), dates and halwa.', 'Tradition = something people have done for a long time.'],
      acts: [
        { k: 'match', t: 'Tradition → country / place', pairs: [['well dressing', 'Britain'], ['halwa and coffee for guests', 'Oman'], ['Chinese New Year', 'China'], ['the kimono', 'Japan']] },
        { k: 'pick', t: 'Omani traditions', items: [['☕', 'Omani coffee'], ['🌴', 'dates'], ['🕌', 'Eid prayers'], ['🐪', 'camel racing']] }
      ],
      quiz: [
        ['In well dressing, people decorate wells with ___.', ['flowers', 'lights', 'flags'], 'Reading.'],
        ['Omanis offer visitors halwa and ___.', ['coffee', 'juice', 'bread'], 'Reading.'],
        ['Offering food to guests shows ___.', ['hospitality', 'anger', 'tourism'], 'Vocabulary.'],
        ['Something people have done for a long time is a ___.', ['tradition', 'mistake', 'machine'], 'Vocabulary.'],
        ['Derbyshire is in ___ Britain.', ['central', 'northern Oman', 'southern Asia'], 'Reading.'],
        ['Which is part of culture?', ['traditional clothes', 'the weather', 'the size of the sun'], 'Culture.']
      ] },
    { u: 5, t: 'The infinitive with ‘to’ · The Living Museum', page: 14, ic: '1f3db-fe0f',
      read: { t: 'Keeping heritage alive', p: ['This Living Museum aims to keep Oman’s heritage and culture alive for future generations. Visitors come to see traditional crafts, to hear about Oman’s animals and to learn about ancient stairways through the mountains.', 'We use the infinitive with to to show purpose (why): I went to the museum to learn about crafts. It also follows verbs like want, hope, decide, plan, aim and learn: We decided to visit the Heritage Village.'] },
      learn: ['Purpose: to + verb = why? — She saved money to buy a camera.', 'Verb + to + verb: want, hope, decide, plan, aim, learn, agree.', 'Negative: not to — He decided not to go.'],
      acts: [
        { k: 'match', t: 'Why? → purpose', pairs: [['I went to the souq', 'to buy a gift.'], ['She studies hard', 'to pass her exams.'], ['We visited the museum', 'to learn about crafts.'], ['He called the hotel', 'to book a room.']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'The|museum|aims|to|keep|our|heritage|alive.', 'The museum aims to keep our heritage alive.']] }
      ],
      quiz: [
        ['I went to the library ___ a book.', ['to borrow', 'borrowing', 'borrow'], 'Purpose.'],
        ['We decided ___ the Heritage Village.', ['to visit', 'visiting', 'visit'], 'decide + to.'],
        ['He hopes ___ an engineer.', ['to become', 'become', 'becoming'], 'hope + to.'],
        ['She decided ___ go out because it was raining.', ['not to', 'to not to', 'no'], 'Negative infinitive.'],
        ['Heritage means ___.', ['the traditions and history we inherit', 'new technology', 'the weather'], 'Vocabulary.'],
        ['The infinitive with to can show ___.', ['purpose', 'place', 'time only'], 'Grammar.']
      ] },
    { u: 5, t: 'Prefixes · Cultural differences', page: 16, ic: '1f9e9',
      read: { t: 'Different places, different ways', p: ['In different countries there are different ways to greet people: some shake hands, some bow, some kiss on the cheek, and some put a hand on the heart. It is impolite in some cultures to show the soles of your feet or to eat with your left hand.', 'Prefixes change the meaning of a word: polite → impolite, usual → unusual, agree → disagree, understand → misunderstand, visit → revisit. Knowing them helps us understand new words.'] },
      learn: ['un- / im- / in- / dis- = not: unusual, impolite, informal, dislike.', 'mis- = wrongly: misunderstand · re- = again: revisit.', 'Learn other cultures’ customs to avoid misunderstandings.'],
      acts: [
        { k: 'match', t: 'Add the prefix', pairs: [['polite', 'impolite'], ['usual', 'unusual'], ['agree', 'disagree'], ['understand', 'misunderstand'], ['formal', 'informal']] },
        { k: 'pick', t: 'Ways people greet each other', items: [['🤝', 'shaking hands'], ['🤝', 'bowing'], ['👋', 'waving'], ['😊', 'smiling']] }
      ],
      quiz: [
        ['The opposite of “polite” is ___.', ['impolite', 'unpolite', 'dispolite'], 'Prefixes.'],
        ['To “revisit” means to visit ___.', ['again', 'wrongly', 'never'], 'Prefixes.'],
        ['“Misunderstand” means understand ___.', ['wrongly', 'again', 'well'], 'Prefixes.'],
        ['The opposite of “like” is ___.', ['dislike', 'unlike', 'mislike'], 'Prefixes.'],
        ['In Japan, people often greet by ___.', ['bowing', 'shouting', 'clapping'], 'Culture.'],
        ['Learning about customs helps us avoid ___.', ['misunderstandings', 'friends', 'travel'], 'Main idea.']
      ] },
    { u: 5, t: 'Shabab Oman · Discourse markers', page: 18, ic: '26f5',
      read: { t: 'A ship of friendship', p: ['Shabab Oman, one of the largest sailing ships of its type, visits ports all over the world. Wherever it goes, it builds bridges of understanding between cultures. Moreover, young Omanis on board learn sailing, teamwork and responsibility.', 'Discourse markers link ideas: moreover, in addition (adding), however, on the other hand (contrast), therefore, as a result (result), firstly, finally (order), in my opinion (opinion).'] },
      learn: ['Adding: moreover, in addition, also · Contrast: however, on the other hand.', 'Result: therefore, as a result · Order: firstly, finally.', 'Shabab Oman = an ambassador of friendship for Oman.'],
      acts: [
        { k: 'match', t: 'Marker → use', pairs: [['moreover', 'adding an idea'], ['however', 'contrast'], ['therefore', 'result'], ['in my opinion', 'giving an opinion']] },
        { k: 'pick', t: 'What young sailors learn on Shabab Oman', items: [['⛵', 'sailing'], ['🤝', 'teamwork'], ['🌍', 'other cultures'], ['💪', 'responsibility']] }
      ],
      quiz: [
        ['Shabab Oman builds bridges of ___ between cultures.', ['understanding', 'stone', 'trade only'], 'Reading.'],
        ['“It was expensive. ___, it was worth it.”', ['However', 'Moreover', 'Therefore'], 'Contrast.'],
        ['“He studied hard. ___, he passed.”', ['Therefore', 'However', 'On the other hand'], 'Result.'],
        ['“The ship is beautiful. ___, it is very fast.”', ['Moreover', 'However', 'Finally'], 'Adding.'],
        ['Shabab Oman is a ___.', ['sailing ship', 'plane', 'train'], 'Reading.'],
        ['“In my opinion” introduces ___.', ['an opinion', 'a result', 'a time'], 'Discourse markers.']
      ] },
    { u: 5, t: 'Language of negotiation', page: 19, ic: '1f91d',
      read: { t: 'Let’s agree', p: ['A group must choose one activity for the class trip. To negotiate, they make suggestions, give reasons, listen to others and find a compromise: “How about the museum? It’s educational.” “That’s a good idea, but it’s quite far. What if we go in the morning?”', 'Useful language: What do you think about…? · I see your point, but… · Why don’t we…? · Shall we agree on…? · OK, let’s do that.'] },
      learn: ['Suggest: How about…? / Why don’t we…? / What if…?', 'Partly agree: I see your point, but… / That’s a good idea, but…', 'Reach agreement: Shall we agree on…? / OK, let’s do that. (compromise)'],
      acts: [
        { k: 'match', t: 'Function → phrase', pairs: [['suggesting', 'Why don’t we…?'], ['partly agreeing', 'I see your point, but…'], ['asking for an opinion', 'What do you think about…?'], ['reaching agreement', 'OK, let’s do that.']] },
        { k: 'order', t: 'Put the negotiation in order', items: [['رَتِّبْ', 'How|about|the|museum?|Good|idea,|but|it’s|far.|What|if|we|go|early?|OK,|let’s|do|that.', 'How about the museum? Good idea, but it’s far. What if we go early? OK, let’s do that.']] }
      ],
      quiz: [
        ['When both sides give a little to agree, it is a ___.', ['compromise', 'competition', 'complaint'], 'Vocabulary.'],
        ['Which phrase makes a suggestion?', ['Why don’t we go?', 'I disagree.', 'Goodbye.'], 'Negotiation.'],
        ['“I see your point, but…” means you ___.', ['partly agree', 'totally agree', 'don’t listen'], 'Negotiation.'],
        ['Good negotiators ___ to others.', ['listen', 'shout', 'never talk'], 'Skills.'],
        ['“Shall we agree on Friday?” is ___.', ['reaching agreement', 'complaining', 'apologising'], 'Negotiation.'],
        ['Which gives a reason?', ['It’s educational.', 'How about it?', 'OK.'], 'Negotiation.']
      ] },
    { u: 5, t: 'Club Talk: culture interview · Writing', page: 20, ic: '1f4dd',
      read: { t: 'Interview a classmate', p: ['ITC members interview each other about the unit: What tradition do you like most? What would you show a visitor in Oman? Why is it important to learn about other cultures?', 'Then they write a paragraph: a topic sentence (In Oman, … is an important part of our culture.), reasons and examples, and a concluding sentence. They use discourse markers to link ideas.'] },
      learn: ['Paragraph: topic sentence → reasons and examples → conclusion.', 'Use markers: firstly, moreover, however, therefore.', 'Interview questions start with What, Why, How, Where, When.'],
      acts: [
        { k: 'pick', t: 'Things I would show a visitor in Oman', items: [['🕌', 'the Grand Mosque'], ['🏰', 'Nizwa Fort'], ['🏜️', 'the Wahiba Sands'], ['☕', 'Omani coffee']] },
        { k: 'draw', t: 'Write a paragraph for ITC: “In Oman, … is an important part of our culture.” Give two reasons and an example.' }
      ],
      quiz: [
        ['A paragraph begins with a ___ sentence.', ['topic', 'final', 'question'], 'Writing.'],
        ['After the topic sentence, give ___.', ['reasons and examples', 'a new topic', 'nothing'], 'Writing.'],
        ['“___ do you like Omani coffee?” – “Because it’s delicious.”', ['Why', 'Where', 'When'], 'Question words.'],
        ['A paragraph ends with a ___ sentence.', ['concluding', 'topic', 'title'], 'Writing.'],
        ['Learning about other cultures helps us ___.', ['understand people', 'forget our culture', 'travel less'], 'Values.'],
        ['Which word adds an idea?', ['moreover', 'however', 'although'], 'Markers.']
      ] },
    { u: 6, t: 'It’s Showtime! · The School of Stage', page: 22, ic: '1f3a4',
      read: { t: 'Join the stars!', p: ['Welcome to the ITC School of Stage, where you will learn all about the performing arts: acting, directing, make-up, costumes, lighting and sound. The best shows in town include a Beijing Opera tour and a puppet show.', 'A play needs a script (the words), a director, actors, a stage, costumes, props (objects actors use), scenery, lighting and an audience.'] },
      learn: ['Stage words: script · director · cast · costume · props · scenery · lighting · audience · rehearsal.', 'Performing arts: acting, singing, dancing, puppetry.', 'A rehearsal is a practice before the show.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['script', 'the written words of a play'], ['props', 'objects actors use'], ['audience', 'people who watch the show'], ['rehearsal', 'practice before the show']] },
        { k: 'pick', t: 'Things we need for a school play', items: [['📝', 'a script'], ['👗', 'costumes'], ['💡', 'lights'], ['🎤', 'a microphone']] }
      ],
      quiz: [
        ['The written words of a play are the ___.', ['script', 'stage', 'props'], 'Vocabulary.'],
        ['People who watch a show are the ___.', ['audience', 'cast', 'director'], 'Vocabulary.'],
        ['The person who tells actors what to do is the ___.', ['director', 'audience', 'costume'], 'Vocabulary.'],
        ['Special clothes for the stage are ___.', ['costumes', 'scripts', 'tickets'], 'Vocabulary.'],
        ['A practice before the show is a ___.', ['rehearsal', 'review', 'reservation'], 'Vocabulary.'],
        ['Objects that actors use on stage are ___.', ['props', 'lights', 'seats'], 'Vocabulary.']
      ] },
    { u: 6, t: 'Adverbs of manner · as if / as though', page: 23, ic: '1f9e9',
      read: { t: 'The Donkey Farmer', p: ['In Sami’s script, the characters speak excitedly, happily, sharply, grumpily and apologetically. Adverbs of manner tell us how someone does something: She spoke quietly. He shouted angrily.', 'We use as if / as though to compare how something seems: He looked as if he had seen a ghost. She talked as though she were the queen. I felt as though I were in paradise.'] },
      learn: ['Adverb of manner = adjective + -ly: quiet → quietly, happy → happily. Irregular: good → well, fast → fast, hard → hard.', 'as if / as though + clause: It looks as if it’s going to rain.', 'For imaginary comparisons we often use were: as if he were a king.'],
      acts: [
        { k: 'match', t: 'Adjective → adverb', pairs: [['happy', 'happily'], ['angry', 'angrily'], ['good', 'well'], ['sharp', 'sharply'], ['fast', 'fast']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'He|looked|as|if|he|had|seen|a|ghost.', 'He looked as if he had seen a ghost.']] }
      ],
      quiz: [
        ['She sings ___.', ['beautifully', 'beautiful', 'beauty'], 'Adverb of manner.'],
        ['He plays football very ___.', ['well', 'good', 'goodly'], 'Irregular adverb.'],
        ['It looks ___ it’s going to rain.', ['as if', 'as soon', 'so that'], 'as if.'],
        ['“Sorry,” he said ___.', ['apologetically', 'apologetic', 'apology'], 'Adverb of manner.'],
        ['She talked as though she ___ the queen.', ['were', 'is', 'be'], 'Imaginary comparison.'],
        ['Adverbs of manner tell us ___.', ['how', 'where', 'when'], 'Grammar.']
      ] },
    { u: 6, t: 'Theatre around the world · Tawfiq Al Hakim', page: 24, ic: '1f30d',
      read: { t: 'Opera, masks and a great playwright', p: ['Chinese (Beijing) Opera is centuries old and brings together singing, music, acting, acrobatics and colourful costumes and masks. The colour of a mask shows the character: red for loyalty, white for a bad character.', 'Tawfiq Al Hakim is thought to be one of the best Arab playwrights of the 20th century. He was born in Alexandria, Egypt, studied in Cairo and Paris, and wrote many plays and novels.'] },
      learn: ['playwright = a person who writes plays.', 'Beijing Opera: singing, acrobatics, masks, costumes.', 'Tawfiq Al Hakim: a famous Egyptian playwright of the 20th century.'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['Who was Tawfiq Al Hakim?', 'an Arab playwright'], ['Where was he born?', 'Alexandria'], ['Where did he study?', 'Cairo and Paris'], ['What shows the character in Beijing Opera?', 'the colour of the mask']] },
        { k: 'pick', t: 'Parts of Beijing Opera', items: [['🎤', 'singing'], ['🤸', 'acrobatics'], ['👗', 'costumes'], ['🎧', 'music']] }
      ],
      quiz: [
        ['A person who writes plays is a ___.', ['playwright', 'player', 'painter'], 'Vocabulary.'],
        ['Tawfiq Al Hakim was born in ___.', ['Alexandria', 'Muscat', 'Beijing'], 'Reading.'],
        ['He studied in Cairo and ___.', ['Paris', 'London', 'Tokyo'], 'Reading.'],
        ['Beijing Opera is ___ old.', ['centuries', 'ten years', 'one year'], 'Reading.'],
        ['In Beijing Opera, ___ shows the character.', ['the colour of the mask', 'the stage size', 'the ticket'], 'Reading.'],
        ['Jumping and balancing in a show is ___.', ['acrobatics', 'directing', 'lighting'], 'Vocabulary.']
      ] },
    { u: 6, t: 'Puppets · Relative clauses with who / which', page: 27, ic: '1f9f8',
      read: { t: 'Puppets are not just for children!', p: ['Puppets are used all around the world in celebrations and festivals. There are hand puppets, finger puppets, shadow puppets and string puppets (marionettes). A puppeteer is a person who moves the puppets.', 'We use who for people and which for things: The man who made this puppet is from Indonesia. Shadow puppets are puppets which are moved behind a screen.'] },
      learn: ['who → people · which → things and animals.', 'Relative clauses give more information about a noun.', 'Puppets: hand · finger · shadow · string (marionette); puppeteer = the person who moves them.'],
      acts: [
        { k: 'match', t: 'who or which?', fixed: ['who', 'which'], pairs: [['the actor ___ played Batman', 'who'], ['the puppet ___ has strings', 'which'], ['the girl ___ wrote the script', 'who'], ['the mask ___ is red', 'which']] },
        { k: 'pick', t: 'Kinds of puppets', items: [['✋', 'hand puppets'], ['🪡', 'string puppets'], ['🌙', 'shadow puppets'], ['👆', 'finger puppets']] }
      ],
      quiz: [
        ['A puppeteer is a person ___ moves puppets.', ['who', 'which', 'where'], 'People → who.'],
        ['This is the puppet ___ I made.', ['which', 'who', 'whose'], 'Things → which.'],
        ['String puppets are also called ___.', ['marionettes', 'masks', 'props'], 'Vocabulary.'],
        ['Shadow puppets are moved behind a ___.', ['screen', 'chair', 'door'], 'Reading.'],
        ['The girl ___ sang was my sister.', ['who', 'which', 'what'], 'People → who.'],
        ['Puppets are ___ just for children.', ['not', 'only', 'always'], 'Main idea.']
      ] },
    { u: 6, t: 'Reported speech · In the sound studio', page: 28, ic: '1f3a7',
      read: { t: 'Saada’s interview', p: ['Saada works in a sound studio. She said that first she read the script. She said that when the students had finished the recording, the hard work really started. She said that she loved her job.', 'In reported speech the tense usually moves back: “I love my job.” → She said (that) she loved her job. “We are recording.” → She said they were recording. “I finished.” → She said she had finished. Pronouns and time words also change: today → that day, tomorrow → the next day.'] },
      learn: ['present simple → past simple · present continuous → past continuous · past simple → past perfect.', 'will → would · can → could.', 'I → he/she · today → that day · tomorrow → the next day · here → there.'],
      acts: [
        { k: 'match', t: 'Direct → reported', pairs: [['“I love my job.”', 'She said she loved her job.'], ['“We are practising.”', 'They said they were practising.'], ['“I will help.”', 'He said he would help.'], ['“I can sing.”', 'She said she could sing.']] },
        { k: 'order', t: 'Make the reported sentence', items: [['رَتِّبْ', 'She|said|that|she|had|finished|the|script.', 'She said that she had finished the script.']] }
      ],
      quiz: [
        ['“I am tired.” → He said he ___ tired.', ['was', 'is', 'be'], 'Tense back.'],
        ['“I will come.” → She said she ___ come.', ['would', 'will', 'can'], 'will → would.'],
        ['“I wrote a play.” → He said he ___ a play.', ['had written', 'writes', 'is writing'], 'past → past perfect.'],
        ['“I’ll see you tomorrow.” → She said she’d see me ___.', ['the next day', 'tomorrow', 'yesterday'], 'Time words.'],
        ['“I can dance.” → He said he ___ dance.', ['could', 'can', 'may'], 'can → could.'],
        ['“We are rehearsing.” → They said they ___ rehearsing.', ['were', 'are', 'was'], 'Continuous back.']
      ] },
    { u: 6, t: 'Voice training & a play review', page: 29, ic: '1f4dd',
      read: { t: 'Batman Ends – a review', p: ['Before a play, actors warm up their voices: breathe deeply, relax the shoulders, hum, and say tongue twisters slowly then quickly. Speak clearly and loudly so the audience at the back can hear.', 'Last week I travelled to Nizwa to see “Batman Ends”. Ali Mohammed played Batman and Tariq Talal played Robin. The costumes were amazing and the acting was funny, but the play was a little too long. A review gives information about the play and the writer’s opinion.'] },
      learn: ['Voice warm-up: breathe deeply · relax · hum · tongue twisters · speak clearly.', 'A review: the name of the play, where and when, the actors, the story, and your opinion.', 'Opinion language: The best part was… · It was a little too… · I recommend it.'],
      acts: [
        { k: 'pick', t: 'Voice warm-up activities', items: [['🌬️', 'breathe deeply'], ['😊', 'relax your shoulders'], ['🗣️', 'say tongue twisters'], ['🔊', 'speak loudly and clearly']] },
        { k: 'draw', t: 'Write a short review of a play, film or show you have seen. Include the name, the actors, the story and your opinion.' }
      ],
      quiz: [
        ['Where did the writer see the play?', ['Nizwa', 'Sur', 'Salalah'], 'Reading.'],
        ['Who played Batman?', ['Ali Mohammed', 'Tariq Talal', 'Sami Ahmed'], 'Reading.'],
        ['The writer thought the play was a little too ___.', ['long', 'short', 'quiet'], 'Reading.'],
        ['A review includes the writer’s ___.', ['opinion', 'passport', 'address'], 'Writing.'],
        ['Before a play, actors ___ their voices.', ['warm up', 'switch off', 'turn down'], 'Voice training.'],
        ['Speak clearly so the audience at the ___ can hear.', ['back', 'door', 'roof'], 'Voice training.']
      ] },
    { u: 7, t: 'Jobs · What do you do?', page: 31, ic: '1f527',
      read: { t: 'Who does what?', p: ['A plumber repairs water pipes and puts in bathrooms. A carpenter makes furniture out of wood. An electrician fits and repairs lights and electrical things. An architect designs buildings, and an accountant looks after money and accounts.', 'Other jobs: baker, builder, bus driver, astronaut, pilot, nurse, mechanic, journalist, engineer, firefighter. Many job words end in -er, -or, -ist or -ian.'] },
      learn: ['Job endings: -er (baker), -or (actor, doctor), -ist (artist, journalist), -ian (electrician, librarian).', 'Describe a job: A … is a person who…', 'Work places: hospital, office, factory, workshop, airport.'],
      acts: [
        { k: 'match', t: 'Job → what they do', pairs: [['plumber', 'repairs water pipes'], ['carpenter', 'makes furniture from wood'], ['electrician', 'repairs lights and wires'], ['architect', 'designs buildings'], ['accountant', 'looks after money']] },
        { k: 'pick', t: 'Jobs I would like to do', items: [['🧑‍⚕️', 'doctor'], ['✈️', 'pilot'], ['🧑‍🏫', 'teacher'], ['🧑‍🔬', 'scientist']] }
      ],
      quiz: [
        ['A person who makes furniture from wood is a ___.', ['carpenter', 'plumber', 'baker'], 'Jobs.'],
        ['A person who designs buildings is an ___.', ['architect', 'accountant', 'actor'], 'Jobs.'],
        ['An electrician repairs ___.', ['lights and wires', 'water pipes', 'teeth'], 'Jobs.'],
        ['Which job ends in -ist?', ['journalist', 'baker', 'actor'], 'Suffixes.'],
        ['A person who travels into space is an ___.', ['astronaut', 'architect', 'artist'], 'Jobs.'],
        ['A plumber repairs ___.', ['water pipes', 'cars', 'computers'], 'Jobs.']
      ] },
    { u: 7, t: 'Unusual jobs & holiday jobs · Compound nouns', page: 32, ic: '1f697',
      read: { t: 'Strange jobs and summer work', p: ['Rusty Haight is a “human crash test dummy” in America. By 2003 he had survived 718 car crashes! Sensors collect information to improve car safety.', 'German university students said holiday jobs made them more responsible and taught them respect for money. Compound nouns join two words: firefighter, bus driver, shop assistant, part-time job, workplace, babysitter.'] },
      learn: ['Compound nouns: noun + noun (bus driver, workplace) or one word (firefighter).', 'part-time ↔ full-time · holiday job · job interview.', 'Work teaches responsibility and the value of money.'],
      acts: [
        { k: 'match', t: 'Make a compound noun', pairs: [['fire', 'fighter'], ['shop', 'assistant'], ['work', 'place'], ['baby', 'sitter'], ['bus', 'driver']] },
        { k: 'pick', t: 'What students learn from holiday jobs', items: [['💰', 'respect for money'], ['⏰', 'being on time'], ['🤝', 'working with others'], ['💪', 'responsibility']] }
      ],
      quiz: [
        ['Rusty Haight’s job is a human ___.', ['crash test dummy', 'firefighter', 'pilot'], 'Reading.'],
        ['The information from his crashes improves car ___.', ['safety', 'colour', 'price'], 'Reading.'],
        ['Holiday jobs made students more ___.', ['responsible', 'lazy', 'tired'], 'Reading.'],
        ['“Fire + fighter” makes a ___ noun.', ['compound', 'plural', 'proper'], 'Grammar.'],
        ['A job for a few hours a day is ___.', ['part-time', 'full-time', 'overtime'], 'Vocabulary.'],
        ['A person who looks after children while parents are out is a ___.', ['babysitter', 'bus driver', 'baker'], 'Compound nouns.']
      ] },
    { u: 7, t: 'Omanis at work · Interview questions', page: 34, ic: '1f5e3-fe0f',
      read: { t: 'Meet two Omanis at work', p: ['A student interviewed two Omanis. Salim is a fisherman from Sur: he starts work before sunrise, goes out in his boat and sells fish at the market. He loves the sea. Aisha is an engineer at an oil company: she works in an office and visits the oil fields.', 'The interview questions were: What do you do? Where do you work? What time do you start and finish? What do you like about your job? What qualifications do you need?'] },
      learn: ['Interview questions: What do you do? Where do you work? What do you like about it?', 'qualifications = certificates and skills you need for a job.', 'Every job is important for the country.'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['What do you do?', 'I’m an engineer.'], ['Where do you work?', 'At an oil company.'], ['When do you start?', 'At 7.30 in the morning.'], ['What do you like about it?', 'Solving problems.']] },
        { k: 'order', t: 'Make the question', items: [['رَتِّبْ', 'What|do|you|like|about|your|job?', 'What do you like about your job?']] }
      ],
      quiz: [
        ['Salim works as a ___.', ['fisherman', 'pilot', 'teacher'], 'Reading.'],
        ['Aisha is an ___.', ['engineer', 'actor', 'astronaut'], 'Reading.'],
        ['“What do you do?” asks about your ___.', ['job', 'hobby', 'age'], 'Questions.'],
        ['Certificates and skills you need for a job are ___.', ['qualifications', 'holidays', 'salaries'], 'Vocabulary.'],
        ['Salim starts work ___ sunrise.', ['before', 'after', 'without'], 'Reading.'],
        ['___ do you work? – In an office.', ['Where', 'When', 'Who'], 'Question words.']
      ] },
    { u: 7, t: 'The right job for you · Prefixes & suffixes', page: 35, ic: '1f3af',
      read: { t: 'Which personality type are you?', p: ['The happiest people are in jobs which match their personalities. Creative people enjoy art and design. Practical people like to work with their hands, for example as mechanics or builders. Social people like helping others – nurses and teachers.', 'We make new words with prefixes and suffixes: employ → employer, employee, unemployed, employment; care → careful, careless; help → helpful, helpless.'] },
      learn: ['-er = person who does (employer) · -ee = person who receives (employee).', '-ment / -tion make nouns: employment, application · -ful / -less make adjectives: careful, careless.', 'un- = not: unemployed · Choose a job that matches your personality.'],
      acts: [
        { k: 'match', t: 'Personality → job', pairs: [['creative', 'designer'], ['practical', 'mechanic'], ['social', 'nurse'], ['organised', 'accountant']] },
        { k: 'match', t: 'Make the word', pairs: [['employ + -er', 'employer'], ['employ + -ee', 'employee'], ['care + -ful', 'careful'], ['apply + -tion', 'application']] }
      ],
      quiz: [
        ['The person who gives a job is the ___.', ['employer', 'employee', 'employment'], 'Suffixes.'],
        ['The person who works for a company is an ___.', ['employee', 'employer', 'employ'], 'Suffixes.'],
        ['Someone without a job is ___.', ['unemployed', 'employed', 'employer'], 'Prefixes.'],
        ['A person who likes helping others is ___.', ['social', 'lazy', 'shy'], 'Personality.'],
        ['The opposite of “careful” is ___.', ['careless', 'uncareful', 'careness'], 'Suffixes.'],
        ['The happiest people have jobs that match their ___.', ['personalities', 'shoes', 'houses'], 'Main idea.']
      ] },
    { u: 7, t: 'Job seeking skills · Forms, CVs and interviews', page: 36, ic: '1f4cb',
      read: { t: 'Get that perfect job', p: ['The ITC web page gives advice on job seeking: how to complete forms (write clearly in capital letters, answer every question), how to write a CV (personal details, education, skills, experience), and how to write a letter of application.', 'At an interview: arrive on time, dress smartly, smile, listen carefully and answer clearly. If you give a short presentation, plan the main points, add short notes and speak slowly to the audience.'] },
      learn: ['CV = a list of your personal details, education, skills and experience.', 'Forms: use CAPITAL LETTERS and answer every question.', 'Interview: be on time · dress smartly · listen · answer clearly.'],
      acts: [
        { k: 'pick', t: 'Good interview behaviour', items: [['⏰', 'arrive on time'], ['👕', 'dress smartly'], ['😊', 'smile'], ['👂', 'listen carefully']] },
        { k: 'draw', t: 'Write a short letter of application for a summer job at a hotel. Say who you are, why you want the job and what skills you have.' }
      ],
      quiz: [
        ['A CV lists your education, skills and ___.', ['experience', 'favourite food', 'holidays'], 'Vocabulary.'],
        ['When you complete a form, write in ___.', ['capital letters', 'pencil only', 'any colour'], 'Forms.'],
        ['At an interview you should arrive ___.', ['on time', 'late', 'without speaking'], 'Interviews.'],
        ['In a presentation, first ___ the main points.', ['plan', 'forget', 'skip'], 'Presentations.'],
        ['A letter you write to ask for a job is a letter of ___.', ['application', 'complaint', 'thanks'], 'Vocabulary.'],
        ['Keeping your job is ___ than ever.', ['more important', 'less important', 'not important'], 'Reading.']
      ] },
    { u: 7, t: 'Club Corner: review of Units 1–4', page: 41, ic: '1f3c6',
      read: { t: 'Read all about it!', p: ['Club Corner brings together the semester: a reader’s letter about a terrible journey booked on a cheap website, World Heritage Sites, job vacancies for the summer, a puzzle poem about the stage, a report on Shabab Oman and advice for students worried about work.', 'In the final interview, Latifa says about her trip to Thailand: “I felt as though I were in paradise.” Use everything you learnt: places and tourism, culture, the theatre and jobs.'] },
      learn: ['Unit 1: tourism + where/wherever · Unit 2: culture + to-infinitive + prefixes.', 'Unit 3: stage words + adverbs + as if + reported speech.', 'Unit 4: jobs + relative clauses + compound nouns + suffixes.'],
      acts: [
        { k: 'match', t: 'Word → unit topic', fixed: ['Tourism', 'Culture', 'Showtime', 'Jobs'], pairs: [['itinerary', 'Tourism'], ['tradition', 'Culture'], ['script', 'Showtime'], ['employer', 'Jobs']] },
        { k: 'pick', t: 'World Heritage Sites in Oman', items: [['🏰', 'Bahla Fort'], ['💧', 'the aflaj'], ['🌳', 'the Land of Frankincense'], ['🏛️', 'Bat tombs']] }
      ],
      quiz: [
        ['Latifa felt ___ she were in paradise.', ['as though', 'because', 'so that'], 'as though.'],
        ['Bahla Fort is a World ___ Site.', ['Heritage', 'Tourism', 'Business'], 'Vocabulary.'],
        ['The man ___ wrote the letter had a terrible journey.', ['who', 'which', 'where'], 'Relative clauses.'],
        ['“I booked online.” → She said she ___ online.', ['had booked', 'books', 'is booking'], 'Reported speech.'],
        ['___ you go in Oman, people are friendly.', ['Wherever', 'Whatever', 'Whoever'], 'Place clauses.'],
        ['We visited Nizwa ___ the fort.', ['to see', 'seeing', 'see'], 'Purpose.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g09-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g09/english'] = {
    grade: 9, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Gold Experience Oman 9A (Student’s Book + Workbook) and Classbook 9B (+ Skills Book) — Ministry of Education, Sultanate of Oman'
  };
})();
