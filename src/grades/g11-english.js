/* src/grades/g11-english.js — الصف الحادي عشر · اللغة الإنجليزية
   المصدر: English for Me — Classbook 11A للفصل الأول (a) وClassbook 11B للفصل الثاني (b) — وزارة التعليم، سلطنة عُمان.
   المحاور (Themes) والوحدات وصفحاتها من صفحات Contents وContents Map وعناوين الوحدات في الكتابين.
   الشرح والأمثلة والأسئلة من صياغة التطبيق (ملاحظات النقل: tools/grades/g11/english/notes.md).
   المعرّف = g11-en-<a | b>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const u = (n, sem, t, ic, page, ask, goals, concepts, skills, values) =>
    ({ n, sem, bk: sem === 1 ? 'a' : 'b', t, ic, page, ask, goals, concepts, skills, values });
  const U = [
    u(1, 1, 'Communication · التَّوَاصُلُ', '1f4ac', 1, 'Which way of communicating do you use most every day?',
      ['أَقْرَأُ عَنْ لُغَةِ الْجَسَدِ وَالْإِنْتَرْنِتِ، وَأُرَاجِعُ الْمُضَارِعَ الْبَسِيطَ وَالْمُسْتَمِرَّ.', 'أُحَسِّنُ مَهَارَاتِ الْمُحَادَثَةِ، وَأَكْتُبُ رَسَائِلَ بَرِيدٍ إِلِكْتِرُونِيٍّ وَفْقَ قَوَاعِدِهَا.'],
      ['body language', 'present simple / continuous', 'SMS abbreviations', 'e-mail rules'], ['reading for gist and detail', 'conversation skills'], ['respect in communication']),
    u(2, 1, 'Those Teenage Things · عَالَمُ الْمُرَاهَقَةِ', '1f9d3', 17, 'What changes when you become a teenager?',
      ['أَقْرَأُ عَنِ التَّغَيُّرَاتِ فِي الْمُرَاهَقَةِ وَعَلَاقَةِ الْآبَاءِ بِالْأَبْنَاءِ.', 'أُرَاجِعُ الْمَاضِيَ الْبَسِيطَ وَالْمُسْتَمِرَّ، وَأَكْتُبُ رِسَالَةً غَيْرَ رَسْمِيَّةٍ.'],
      ['adolescence', 'past simple / continuous', 'synonyms', 'correction code'], ['identifying main ideas', 'proofreading'], ['friendship', 'family respect']),
    u(3, 1, 'Travellers and Tourists · الرَّحَّالَةُ وَالسُّيَّاحُ', '1f5fa-fe0f', 33, 'Are you a traveller or a tourist?',
      ['أُمَيِّزُ أَنْوَاعَ السِّيَاحَةِ، وَأُرَاجِعُ صِيَغَ الْمُسْتَقْبَلِ.', 'أُصَمِّمُ جَوْلَةً سِيَاحِيَّةً فِي عُمَانَ، وَأَكْتُبُ وَصْفًا لِرِحْلَةٍ إِلَى رِمَالِ الشَّرْقِيَّةِ.'],
      ['types of tourism', 'future forms', 'suggestions'], ['skimming and scanning', 'role play'], ['hospitality', 'protecting heritage']),
    u(4, 1, 'Innovation · الِابْتِكَارُ', '1f4a1', 49, 'Which invention could you not live without?',
      ['أَقْرَأُ عَنِ الِاخْتِرَاعَاتِ، وَأُرَاجِعُ الْمَبْنِيَّ لِلْمَجْهُولِ فِي الْمَاضِي.', 'أُنَاقِشُ الْوَاقِعَ الِافْتِرَاضِيَّ وَالتَّسَوُّقَ الْإِلِكْتِرُونِيَّ، وَأَكْتُبُ رِسَالَةَ شَكْوَى.'],
      ['inventions', 'past passive', 'virtual reality', 'e-shopping'], ['inferring meaning', 'predicting'], ['responsible use of technology']),
    u(5, 2, 'The Brightest and Best · الْأَفْضَلُ وَالْأَلْمَعُ', '1f3c6', 1, 'What makes a champion?',
      ['أَقْرَأُ عَنِ الْأَلْعَابِ الْأُولِمْبِيَّةِ وَأَبْطَالِ الرِّيَاضَةِ الْعُمَانِيِّينَ.', 'أُرَاجِعُ صِيَغَ الْمُقَارَنَةِ وَالتَّفْضِيلِ وَأَسْئِلَةَ التَّذْيِيلِ، وَأَكْتُبُ سَرْدًا عَنْ تَجْرِبَةٍ شَخْصِيَّةٍ.'],
      ['comparatives and superlatives', 'question tags', 'time order words'], ['skimming and scanning', 'narrative writing'], ['perseverance']),
    u(6, 2, 'Sources of Inspiration · مَصَادِرُ الْإِلْهَامِ', '1f31f', 17, 'Who or what inspires you?',
      ['أَقْرَأُ عَنْ دَارِ الْأُوبِرَا السُّلْطَانِيَّةِ وَسَفِينَةِ «جَوْهَرَةِ مَسْقَطَ».', 'أُمَيِّزُ الْمَاضِيَ الْبَسِيطَ وَالْمُضَارِعَ التَّامَّ، وَأَكْتُبُ مُرَاجَعَةً لِكِتَابٍ.'],
      ['past simple vs present perfect', 'for / since / ago', '-ed / -ing adjectives'], ['giving opinions', 'writing a review'], ['appreciating arts and heritage']),
    u(7, 2, 'Connections · رَوَابِطُ', '1f91d', 33, 'How do we stay connected to others?',
      ['أَقْرَأُ عَنِ الصَّدَاقَةِ وَالشَّبَكَاتِ الِاجْتِمَاعِيَّةِ وَالذَّاكِرَةِ.', 'أَسْتَخْدِمُ just/still/already/yet وَأَفْعَالَ الْإِلْزَامِ وَالنَّصِيحَةِ، وَأَكْتُبُ رِسَالَةَ تَطَوُّعٍ رَسْمِيَّةً.'],
      ['present perfect with adverbs', 'modals of obligation', 'volunteering'], ['topic sentences', 'formal letters'], ['friendship', 'volunteering']),
    u(8, 2, 'Beginnings and Endings · بِدَايَاتٌ وَنِهَايَاتٌ', '1f319', 49, 'Which life events are new beginnings?',
      ['أَقْرَأُ عَنْ مَرَاحِلِ الْعُمُرِ وَالْأَعْرَاسِ وَرَأْسِ السَّنَةِ وَالْمِهْرَجَانَاتِ.', 'أُمَيِّزُ can/can’t وَhave to/don’t have to، وَأَكْتُبُ وَصْفًا لِمِهْرَجَانٍ.'],
      ['ages of life', 'can / have to', 'celebrations'], ['inferring from context', 'descriptive writing'], ['respecting cultures'])
  ];

  const L = [
    // ── Theme 1: Communication (11A)
    { u: 1, t: 'Reading: Body Language', page: 2, ic: '1f4ac',
      read: { t: 'Talking without words', p: ['We communicate not only with words but also with our bodies. Facial expressions, gestures, eye contact and posture all send messages. Experts say that much of the meaning in face-to-face conversation comes from body language and tone of voice.', 'But gestures do not mean the same everywhere. A thumbs-up is friendly in many countries but rude in others; nodding usually means “yes”, but in some places it means “no”. Good communicators learn the body language of other cultures.'] },
      learn: ['Body language = facial expressions, gestures, eye contact, posture.', 'Gestures can mean different things in different cultures.', 'Read for gist first, then for detail.'],
      acts: [
        { k: 'match', t: 'Gesture → usual meaning', pairs: [['nodding', 'yes / agreement'], ['shrugging the shoulders', 'I don’t know'], ['looking at your watch', 'I’m in a hurry'], ['crossed arms', 'defensive or closed']] },
        { k: 'pick', t: 'Ways we communicate without words', items: [['👁️', 'eye contact'], ['🤝', 'a handshake'], ['😊', 'a smile'], ['👋', 'a wave']] }
      ],
      quiz: [
        ['Body language means communicating with ___.', ['our bodies', 'letters', 'computers'], 'Definition.'],
        ['Gestures ___ the same in every culture.', ['don’t always mean', 'always mean', 'never mean'], 'Main idea.'],
        ['Reading quickly for the main idea is reading for ___.', ['gist', 'detail', 'spelling'], 'Reading skill.'],
        ['Shrugging your shoulders often means ___.', ['I don’t know', 'I agree', 'Come here'], 'Vocabulary.'],
        ['“Posture” is the way you ___.', ['hold your body', 'write', 'speak loudly'], 'Vocabulary.'],
        ['Good communicators ___ other cultures’ body language.', ['learn', 'ignore', 'laugh at'], 'Detail.']
      ] },
    { u: 1, t: 'Grammar: The Internet — present simple & continuous', page: 4, ic: '1f30d',
      read: { t: 'A network of networks', p: ['The Internet connects billions of computers and phones around the world. People use it every day to study, shop, work and keep in touch. Right now, millions of people are sending messages, watching videos and reading the news.', 'We use the present simple for facts, habits and routines: “The Internet connects people.” “I check my e-mail every morning.” We use the present continuous for actions happening now or around now: “She is chatting with her cousin at the moment.” Question words help us ask for information: who, what, where, when, why, how.'] },
      learn: ['Present simple: facts, habits → I check / she checks.', 'Present continuous: now → I am checking / she is checking.', 'Question words: who, what, where, when, why, how.'],
      acts: [
        { k: 'match', t: 'Sentence → tense', fixed: ['present simple', 'present continuous'], pairs: [['I usually check my e-mail at 7.', 'present simple'], ['Look! He is uploading a video.', 'present continuous'], ['The Internet connects billions of devices.', 'present simple'], ['They are chatting online right now.', 'present continuous']] },
        { k: 'match', t: 'Question word → it asks about', pairs: [['who', 'a person'], ['where', 'a place'], ['when', 'a time'], ['why', 'a reason'], ['how', 'the way / method']] }
      ],
      quiz: [
        ['She ___ the news online every day.', ['reads', 'is reading', 'read'], 'Habit → present simple.'],
        ['Be quiet! I ___ to an online lesson.', ['am listening', 'listen', 'listens'], 'Now → present continuous.'],
        ['The Internet ___ people all over the world.', ['connects', 'is connecting', 'connect'], 'Fact.'],
        ['___ do you use the Internet? — For my homework.', ['Why', 'Who', 'Where'], 'Question word.'],
        ['At the moment they ___ a video call.', ['are making', 'make', 'makes'], 'Time expression.'],
        ['“Usually” goes with the ___.', ['present simple', 'present continuous', 'past simple'], 'Signal word.']
      ] },
    { u: 1, t: 'Vocabulary: Mobile Phones & SMS', page: 6, ic: '1f4f1',
      read: { t: 'A phone in every pocket', p: ['Mobile phones have many advantages: we can call for help in an emergency, stay in touch with family, take photos and find information quickly. But they also have disadvantages: they can be expensive, distracting and bad for sleep if we use them too late.', 'Text messages (SMS) often use short forms to save time: “gr8” (great), “2moro” (tomorrow), “b4” (before), “thx” (thanks). These abbreviations are fine with friends, but we should never use them in formal writing.'] },
      learn: ['Advantages: emergencies, keeping in touch, information.', 'Disadvantages: cost, distraction, poor sleep.', 'SMS short forms are informal only.'],
      acts: [
        { k: 'match', t: 'SMS → full word', pairs: [['gr8', 'great'], ['2moro', 'tomorrow'], ['b4', 'before'], ['thx', 'thanks'], ['pls', 'please']] },
        { k: 'match', t: 'Advantage or disadvantage?', fixed: ['advantage', 'disadvantage'], pairs: [['calling for help in an emergency', 'advantage'], ['distraction in class', 'disadvantage'], ['finding information fast', 'advantage'], ['high bills', 'disadvantage']] }
      ],
      quiz: [
        ['“2moro” means ___.', ['tomorrow', 'two more', 'to me'], 'SMS.'],
        ['SMS short forms should not be used in ___.', ['formal writing', 'texts to friends', 'chats'], 'Register.'],
        ['One advantage of mobile phones is ___.', ['calling for help quickly', 'poor sleep', 'high cost'], 'Advantages.'],
        ['“Distracting” means taking your ___ away.', ['attention', 'money', 'phone'], 'Vocabulary.'],
        ['“thx” means ___.', ['thanks', 'think', 'this'], 'SMS.'],
        ['Using your phone late at night can be bad for ___.', ['sleep', 'spelling', 'shopping'], 'Detail.']
      ] },
    { u: 1, t: 'Listening & Speaking: Successful Conversations', page: 8, ic: '1f5e3-fe0f',
      read: { t: 'Keep the conversation going', p: ['A successful conversation has a beginning, a middle and an end. We open with a greeting (“Hello, how are you?”), keep it going by showing interest and asking questions (“Really? That’s interesting. What do you think?”), and close politely (“See you later!”).', 'Good speakers take turns, listen actively, and react to news: “How exciting!” for good news, “I’m sorry to hear that.” for bad news. Asking “How about you?” invites the other person to speak.'] },
      learn: ['Open → keep going → close.', 'Show interest: “Really? That’s interesting.”', 'React: “How exciting!” / “I’m sorry to hear that.”'],
      acts: [
        { k: 'order', words: 1, t: 'Order the conversation stages', items: [['Order', 'greeting|asking questions|reacting|closing', 'greeting asking questions reacting closing']] },
        { k: 'match', t: 'Situation → best reply', pairs: [['I won the competition!', 'How exciting! Well done!'], ['My grandfather is ill.', 'I’m sorry to hear that.'], ['I’m going to Salalah.', 'Really? That’s interesting.'], ['I love football. How about you?', 'Me too! I play every week.']] }
      ],
      quiz: [
        ['A good way to open a conversation:', ['Hello, how are you?', 'Goodbye!', 'Whatever.'], 'Opening.'],
        ['“How about you?” invites the other person to ___.', ['speak', 'leave', 'stop'], 'Turn-taking.'],
        ['A good reply to bad news:', ['I’m sorry to hear that.', 'How exciting!', 'Great!'], 'Reacting.'],
        ['Active listening means ___.', ['paying attention and responding', 'looking at your phone', 'interrupting'], 'Skill.'],
        ['“See you tomorrow!” is used to ___ a conversation.', ['close', 'open', 'interrupt'], 'Closing.'],
        ['Good speakers ___ turns.', ['take', 'refuse', 'forget'], 'Collocation.']
      ] },
    { u: 1, t: 'Writing: E-Mail', page: 10, ic: '2709-fe0f',
      read: { t: 'Ten rules for e-mails', p: ['A good e-mail has a clear subject line, a suitable greeting (“Dear Mr Said,” or “Hi Ahmed,”), short paragraphs and a polite closing (“Best wishes,” “Regards,”).', 'Other rules: think about who you are writing to (formal or informal), check spelling before you send, don’t write in CAPITAL LETTERS (it looks like shouting), don’t forward private messages without permission, and reply promptly.'] },
      learn: ['Clear subject line + suitable greeting.', 'Short paragraphs + polite closing.', 'No capitals for whole sentences; check before sending.'],
      acts: [
        { k: 'match', t: 'Formal or informal?', fixed: ['formal', 'informal'], pairs: [['Dear Sir or Madam,', 'formal'], ['Hi Salim!', 'informal'], ['Yours faithfully,', 'formal'], ['See you soon!', 'informal']] },
        { k: 'draw', t: 'Write an e-mail to your teacher asking for extra help with a project. Use a subject line, a greeting and a polite closing.' }
      ],
      quiz: [
        ['Writing in CAPITAL LETTERS looks like ___.', ['shouting', 'whispering', 'singing'], 'Netiquette.'],
        ['The subject line should be ___.', ['clear and short', 'empty', 'very long'], 'Rule.'],
        ['A formal greeting:', ['Dear Mr Said,', 'Hey!', 'Yo!'], 'Register.'],
        ['Before you send an e-mail, you should ___.', ['check spelling', 'add capitals', 'forward it to everyone'], 'Rule.'],
        ['“Best wishes,” is a ___.', ['closing', 'subject line', 'greeting'], 'E-mail parts.'],
        ['Forwarding private messages without permission is ___.', ['not polite', 'required', 'formal'], 'Rule.']
      ] },
    // ── Theme 2: Those Teenage Things (11A)
    { u: 2, t: 'Reading: Goodbye to Childhood', page: 18, ic: '1f9d3',
      read: { t: 'Who am I?', p: ['During adolescence, young people begin to ask themselves questions: Who am I? What do I want to do with my life? Why do my feelings change so quickly? These questions are a normal part of growing up.', 'Teenagers go through physical, emotional and social changes. They want more independence but still need support from their families. Learning to manage feelings, make good choices and take responsibility is the bridge between childhood and adulthood.'] },
      learn: ['Adolescence = the change from child to adult.', 'Changes: physical, emotional, social.', 'Teens need independence AND family support.'],
      acts: [
        { k: 'match', t: 'Word → similar meaning', pairs: [['adolescence', 'the teenage years'], ['independence', 'freedom'], ['responsibility', 'duty'], ['support', 'help']] },
        { k: 'draw', t: 'Write five questions you have asked yourself as a teenager, and one piece of advice for each.' }
      ],
      quiz: [
        ['Adolescence is the time between ___.', ['childhood and adulthood', 'birth and school', 'work and retirement'], 'Definition.'],
        ['Asking “Who am I?” is ___ for teenagers.', ['normal', 'strange', 'forbidden'], 'Main idea.'],
        ['Teenagers want more ___.', ['independence', 'toys', 'naps'], 'Detail.'],
        ['A word similar to “help” is ___.', ['support', 'leave', 'worry'], 'Synonyms.'],
        ['The main idea of a paragraph is usually in the ___ sentence.', ['topic', 'last', 'shortest'], 'Reading skill.'],
        ['Emotional changes are changes in ___.', ['feelings', 'height', 'school'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Grammar: Teens and Adults — past simple & continuous', page: 20, ic: '1f4d6',
      read: { t: 'Falling asleep in class', p: ['Mr Hamed asked Nasser why he was falling asleep in class. Nasser explained: “I was studying until midnight, and while I was studying, my little brother woke up and started crying.”', 'We use the past continuous (was/were + -ing) for a longer action in progress in the past, and the past simple for a shorter action that interrupts it or for finished actions: “I was reading when the phone rang.” We often use “while” with the past continuous and “when” with the past simple.'] },
      learn: ['Past continuous: was/were + -ing (longer action).', 'Past simple: finished or interrupting action.', 'while + past continuous; when + past simple.'],
      acts: [
        { k: 'match', t: 'Complete the sentence', pairs: [['I was reading when ...', 'the phone rang.'], ['While she was cooking, ...', 'the lights went out.'], ['They were playing football when ...', 'it started to rain.']] },
        { k: 'match', t: 'Verb → past simple', pairs: [['wake', 'woke'], ['begin', 'began'], ['fall', 'fell'], ['ring', 'rang']] }
      ],
      quiz: [
        ['I ___ TV when you called.', ['was watching', 'watched', 'am watching'], 'Interrupted action.'],
        ['While we ___ dinner, the guests arrived.', ['were having', 'had', 'have'], 'while + past continuous.'],
        ['He ___ his homework yesterday.', ['finished', 'was finishing', 'finishes'], 'Finished action.'],
        ['The past of “fall” is ___.', ['fell', 'falled', 'fallen'], 'Irregular verb.'],
        ['“Was/were + -ing” is the ___.', ['past continuous', 'past simple', 'present perfect'], 'Form.'],
        ['She was sleeping ___ the alarm rang.', ['when', 'while', 'since'], 'Linking word.']
      ] },
    { u: 2, t: 'Vocabulary: Teenage Friendships', page: 22, ic: '2764-fe0f',
      read: { t: 'A true friend', p: ['Friendships are extremely important to teenagers. Teens spend a lot of time with friends, share secrets and support each other through difficult times.', 'A true friend is loyal, honest, trustworthy and caring. A true friend tells you the truth even when it is hard to hear, and is there for you when you need help. Many poets have written about friendship; you can write a short poem for your best friend using adjectives that describe him or her.'] },
      learn: ['Qualities: loyal, honest, trustworthy, caring.', 'Friends share and support.', 'Use adjectives to describe people in a poem.'],
      acts: [
        { k: 'match', t: 'Adjective → meaning', pairs: [['loyal', 'always on your side'], ['honest', 'tells the truth'], ['trustworthy', 'keeps your secrets'], ['caring', 'kind and helpful']] },
        { k: 'pick', t: 'Qualities of a true friend', items: [['🤝', 'loyal'], ['💬', 'honest'], ['❤️', 'caring'], ['😊', 'cheerful']] }
      ],
      quiz: [
        ['A friend who keeps your secrets is ___.', ['trustworthy', 'lazy', 'rude'], 'Vocabulary.'],
        ['“Loyal” means ___.', ['always on your side', 'very tall', 'often late'], 'Meaning.'],
        ['An honest person ___.', ['tells the truth', 'tells lies', 'never speaks'], 'Meaning.'],
        ['Friendships are ___ to teenagers.', ['very important', 'not important', 'boring'], 'Main idea.'],
        ['The opposite of “caring” is ___.', ['uncaring', 'kind', 'gentle'], 'Opposites.'],
        ['A true friend is there when you need ___.', ['help', 'money only', 'nothing'], 'Detail.']
      ] },
    { u: 2, t: 'Listening & Speaking: Western Influences', page: 24, ic: '1f30d',
      read: { t: 'Global teens', p: ['Today, teenagers around the world watch the same films, listen to the same music and wear similar fashions. Satellite TV and the Internet bring Western culture into Omani homes.', 'Some influences are positive, such as learning languages and new ideas; others may conflict with local values and traditions. When listening to interviews, note down key words, numbers and names, and fill in a chart while you listen.'] },
      learn: ['Global media spread Western culture.', 'Influences can be positive or negative.', 'Listen for key words; complete a chart.'],
      acts: [
        { k: 'match', t: 'Positive or negative?', fixed: ['positive', 'negative'], pairs: [['learning new languages', 'positive'], ['forgetting local traditions', 'negative'], ['sharing ideas with the world', 'positive'], ['copying unhealthy habits', 'negative']] },
        { k: 'draw', t: 'Make a chart: three things you like from other cultures and three Omani traditions you want to keep.' }
      ],
      quiz: [
        ['Western culture reaches Oman through ___.', ['satellite TV and the Internet', 'only books', 'only letters'], 'Detail.'],
        ['A positive influence is ___.', ['learning languages', 'losing traditions', 'bad habits'], 'Evaluation.'],
        ['When listening for specific information, write down ___.', ['key words and numbers', 'every word', 'nothing'], 'Listening skill.'],
        ['“Influence” means ___.', ['an effect on someone', 'a type of food', 'a country'], 'Vocabulary.'],
        ['Teens around the world often share the same ___.', ['music and fashions', 'grandparents', 'houses'], 'Main idea.'],
        ['We should keep our ___ while learning from others.', ['values', 'mistakes', 'problems'], 'Values.']
      ] },
    { u: 2, t: 'Writing: Teenage Angst — a letter to a problem page', page: 26, ic: '1f4dd',
      read: { t: 'Dear Problem Page...', p: ['Teenagers sometimes worry about exams, friends, their appearance or their future. Many magazines have a “problem page” where readers write letters asking for advice.', 'An informal letter starts with “Dear ...,” explains the problem clearly, asks for advice and ends with “Best wishes,” or “Thanks.” After writing, use a correction code to proofread: Sp = spelling, Gr = grammar, P = punctuation, WW = wrong word, ^ = something missing.'] },
      learn: ['Informal letter: Dear... / problem / request / Best wishes.', 'Correction code: Sp, Gr, P, WW, ^.', 'Proofread before you hand in.'],
      acts: [
        { k: 'match', t: 'Correction code → meaning', pairs: [['Sp', 'spelling'], ['Gr', 'grammar'], ['P', 'punctuation'], ['WW', 'wrong word'], ['^', 'something missing']] },
        { k: 'draw', t: 'Write a short letter to a problem page about exam stress, then proofread it with the correction code.' }
      ],
      quiz: [
        ['“Angst” means ___.', ['worry and anxiety', 'happiness', 'anger at teachers'], 'Vocabulary.'],
        ['In the correction code, “Sp” means ___.', ['spelling', 'speaking', 'space'], 'Code.'],
        ['An informal letter can end with ___.', ['Best wishes,', 'Yours faithfully,', 'To whom it may concern'], 'Register.'],
        ['A problem page gives readers ___.', ['advice', 'recipes', 'sports results'], 'Purpose.'],
        ['“^” in the correction code shows ___.', ['something missing', 'a spelling error', 'a new paragraph'], 'Code.'],
        ['Proofreading means ___.', ['checking for mistakes', 'reading aloud', 'copying'], 'Skill.']
      ] },
    // ── Theme 3: Travellers and Tourists (11A)
    { u: 3, t: 'Reading: Travellers or Tourists?', page: 34, ic: '1f5fa-fe0f',
      read: { t: 'Two ways to see the world', p: ['A tourist usually goes on a package holiday, stays in a hotel, visits famous sights and returns home after a short time. A traveller often plans the trip alone, stays longer, meets local people and tries to learn about the culture.', 'Holidays come in many types: adventure holidays (white water rafting, bungee jumping), relaxing holidays (luxury yacht hire), cultural holidays (museums, theatres, local festivals) and nature holidays (safari, whale watching).'] },
      learn: ['Tourist: package, hotel, famous sights, short stay.', 'Traveller: independent, longer, local culture.', 'Holiday types: adventure, relaxing, cultural, nature.'],
      acts: [
        { k: 'match', t: 'Activity → holiday type', fixed: ['adventure', 'cultural', 'nature'], pairs: [['white water rafting', 'adventure'], ['museums and theatres', 'cultural'], ['whale watching', 'nature'], ['bungee jumping', 'adventure'], ['local festivals', 'cultural'], ['going on safari', 'nature']] },
        { k: 'match', t: 'Tourist or traveller?', fixed: ['tourist', 'traveller'], pairs: [['package holiday', 'tourist'], ['learns the local language', 'traveller'], ['short stay in a hotel', 'tourist'], ['plans the trip alone', 'traveller']] }
      ],
      quiz: [
        ['Skimming means reading ___.', ['quickly for the main idea', 'every word slowly', 'only the title'], 'Reading skill.'],
        ['Scanning means looking for ___.', ['specific information', 'the author’s feelings', 'pictures'], 'Reading skill.'],
        ['A package holiday is typical of a ___.', ['tourist', 'traveller', 'pilot'], 'Detail.'],
        ['Whale watching is a ___ holiday activity.', ['nature', 'shopping', 'business'], 'Categories.'],
        ['Travellers usually try to learn about the ___.', ['local culture', 'hotel menu', 'airport'], 'Detail.'],
        ['Bungee jumping is an ___ activity.', ['adventure', 'cultural', 'relaxing'], 'Categories.']
      ] },
    { u: 3, t: 'Grammar: Getting There — the future', page: 36, ic: '1f686',
      read: { t: 'A weekend trip from Dubai', p: ['A group of friends are planning a short trip to Musandam. “We’re leaving on Thursday morning,” says Ali. “The ferry leaves at 9 a.m.,” adds Omar. “I think it will be sunny,” says Hassan. “I’m going to take lots of photos!”', 'English has several future forms: present continuous for fixed arrangements (We’re leaving on Thursday), present simple for timetables (The ferry leaves at 9), “going to” for plans and intentions (I’m going to take photos), and “will” for predictions and quick decisions (It will be sunny / I’ll carry that bag).'] },
      learn: ['Arrangement → present continuous.', 'Timetable → present simple.', 'Plan → going to; prediction / quick decision → will.'],
      acts: [
        { k: 'match', t: 'Sentence → future use', pairs: [['The bus leaves at 6.', 'timetable'], ['We’re meeting Salim tonight.', 'arrangement'], ['I’m going to study medicine.', 'plan / intention'], ['I think it will rain.', 'prediction'], ['The phone’s ringing — I’ll answer it.', 'quick decision']] },
        { k: 'draw', t: 'Write a short plan for a weekend trip using all four future forms.' }
      ],
      quiz: [
        ['The flight ___ at 10:30 tomorrow. (timetable)', ['leaves', 'is going to leave', 'will leaving'], 'Present simple.'],
        ['I ___ visit Nizwa next summer. (plan)', ['am going to', 'will be to', 'go'], 'going to.'],
        ['Look at those clouds! It ___ rain.', ['is going to', 'rains', 'is raining'], 'Evidence prediction.'],
        ['“I’m tired.” — “I ___ make you some tea.”', ['’ll', '’m going', 'make'], 'Quick decision.'],
        ['We ___ our grandparents on Friday. (arranged)', ['are visiting', 'visit', 'visited'], 'Arrangement.'],
        ['I think Oman ___ win the match.', ['will', 'is', 'are going'], 'Prediction.']
      ] },
    { u: 3, t: 'Vocabulary: Destinations', page: 38, ic: '1f3dd-fe0f',
      read: { t: 'Where shall we go?', p: ['Different holidaymakers are attracted to different destinations. Families with young children may like beach resorts; young adventurers may choose mountains and deserts; history lovers enjoy forts, museums and ancient cities.', 'Useful vocabulary: accommodation (hotel, camp, guest house), itinerary (the plan of a journey), sightseeing, souvenir, excursion, and peak/off-peak season (when prices are high or low).'] },
      learn: ['Accommodation = place to stay.', 'Itinerary = plan of a journey.', 'Souvenir, excursion, sightseeing.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['accommodation', 'a place to stay'], ['itinerary', 'a plan of a journey'], ['souvenir', 'something to remember a trip'], ['excursion', 'a short trip'], ['off-peak', 'a quiet, cheaper time']] },
        { k: 'pick', t: 'Omani destinations', items: [['🏜️', 'Wahiba Sands'], ['⛰️', 'Jebel Akhdar'], ['🏝️', 'Daymaniyat Islands'], ['🕌', 'Sultan Qaboos Grand Mosque']] }
      ],
      quiz: [
        ['A souvenir is ___.', ['something you buy to remember a trip', 'a hotel', 'a ticket'], 'Vocabulary.'],
        ['An itinerary is ___.', ['a plan of a journey', 'a type of food', 'a map of the sky'], 'Vocabulary.'],
        ['Prices are usually highest in the ___ season.', ['peak', 'off-peak', 'quiet'], 'Vocabulary.'],
        ['History lovers would enjoy ___.', ['forts and museums', 'only beaches', 'shopping malls only'], 'Detail.'],
        ['Accommodation means ___.', ['a place to stay', 'transport', 'a guide'], 'Vocabulary.'],
        ['A short trip from your main destination is an ___.', ['excursion', 'emergency', 'exhibition'], 'Vocabulary.']
      ] },
    { u: 3, t: 'Listening & Speaking: Tourist Information', page: 40, ic: '1f3db-fe0f',
      read: { t: 'Al Baleed', p: ['Al Baleed in Dhofar was an important trading city from the 10th century. Today it is an archaeological park with the Museum of the Frankincense Land, and part of a UNESCO World Heritage Site.', 'When we discuss tourist development, we make and respond to suggestions: “Why don’t we build a visitor centre?” “How about training local guides?” “That’s a good idea.” “I’m not sure about that, because it may harm the environment.”'] },
      learn: ['Al Baleed: historic trading city in Dhofar.', 'Suggest: Why don’t we...? / How about + -ing?', 'Respond: That’s a good idea. / I’m not sure about that.'],
      acts: [
        { k: 'match', t: 'Suggestion → response', pairs: [['How about visiting the fort?', 'That’s a great idea!'], ['Why don’t we build a hotel on the beach?', 'I’m not sure — it may harm the turtles.'], ['Let’s train local guides.', 'Good idea — it creates jobs.']] },
        { k: 'draw', t: 'Role play: you are a tourism planner. Write three suggestions for developing a site in your region and a reason for each.' }
      ],
      quiz: [
        ['Al Baleed is in ___.', ['Dhofar', 'Musandam', 'Muscat'], 'Detail.'],
        ['Al Baleed was an important ___ city.', ['trading', 'industrial', 'modern'], 'Detail.'],
        ['“How about ___ local guides?”', ['training', 'train', 'to train'], 'How about + -ing.'],
        ['A polite way to disagree:', ['I’m not sure about that.', 'You’re wrong!', 'No way!'], 'Functions.'],
        ['“Why don’t we...?” is used to ___.', ['make a suggestion', 'say goodbye', 'complain'], 'Functions.'],
        ['The museum at Al Baleed is about ___.', ['frankincense', 'cars', 'space'], 'Detail.']
      ] },
    { u: 3, t: 'Writing: Designing a Tour — Wahiba Sands', page: 42, ic: '1f3dc-fe0f',
      read: { t: 'A day in the desert', p: ['A tour description tells visitors what they will see and do, in time order. For example: “In the morning, we will drive from Muscat to Bidiyah. After that, we will ride camels across the dunes. In the afternoon, we will visit a Bedouin family and drink Omani coffee. Finally, we will watch the sunset and spend the night in a desert camp.”', 'Use time order words (first, then, after that, finally), future forms, and descriptive adjectives (golden dunes, breathtaking sunset, traditional hospitality).'] },
      learn: ['Describe events in time order.', 'Time words: first, then, after that, finally.', 'Use vivid adjectives: golden, breathtaking.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the tour', items: [['Order', 'drive to Bidiyah|ride camels|visit a Bedouin family|watch the sunset', 'drive to Bidiyah ride camels visit a Bedouin family watch the sunset']] },
        { k: 'draw', t: 'Design a one-day tour for visitors to your town. Use time order words and future forms.' }
      ],
      quiz: [
        ['Wahiba Sands is a ___.', ['desert', 'island', 'mountain'], 'Detail.'],
        ['“Finally” is a ___ word.', ['time order', 'question', 'negative'], 'Linking.'],
        ['“Breathtaking” means ___.', ['very beautiful or impressive', 'boring', 'dangerous'], 'Vocabulary.'],
        ['A tour description is written in ___ order.', ['time', 'alphabetical', 'random'], 'Organisation.'],
        ['Visitors in the desert can stay in a ___.', ['camp', 'submarine', 'skyscraper'], 'Vocabulary.'],
        ['Omani ___ is famous for welcoming guests.', ['hospitality', 'traffic', 'weather'], 'Culture.']
      ] },
    // ── Theme 4: Innovation (11A)
    { u: 4, t: 'Reading: Great Inventions', page: 50, ic: '1f4a1',
      read: { t: 'Ideas that changed the world', p: ['Before you read, think of “focus questions”: Who invented it? When? Why was it important? Reading with questions in mind helps you find information faster.', 'Some inventions changed everyday life: the printing press spread knowledge, the telephone connected people, the light bulb lit homes, and the Internet created a global network. Many Muslim scholars also contributed to science, such as Al-Jazari, who designed water clocks and machines in the 12th–13th centuries.'] },
      learn: ['Use focus questions before reading.', 'Infer meaning from context.', 'Inventions: printing press, telephone, light bulb, Internet.'],
      acts: [
        { k: 'match', t: 'Invention → effect', pairs: [['printing press', 'spread books and knowledge'], ['telephone', 'let people talk over distances'], ['light bulb', 'lit homes at night'], ['Internet', 'created a global network']] },
        { k: 'pick', t: 'Good focus questions', items: [['💬', 'Who invented it?'], ['⏳', 'When was it invented?'], ['💡', 'Why was it important?'], ['🌍', 'Where is it used?']] }
      ],
      quiz: [
        ['Focus questions help you ___.', ['find information faster', 'read slower', 'skip the text'], 'Strategy.'],
        ['The printing press helped spread ___.', ['knowledge', 'disease', 'noise'], 'Effect.'],
        ['Al-Jazari designed ___.', ['water clocks and machines', 'smartphones', 'cars'], 'Detail.'],
        ['Inferring meaning from context means ___.', ['guessing a word from the words around it', 'using a dictionary only', 'ignoring new words'], 'Skill.'],
        ['The telephone let people ___.', ['talk over long distances', 'fly', 'print books'], 'Effect.'],
        ['An “innovation” is ___.', ['a new idea or method', 'an old tradition', 'a mistake'], 'Vocabulary.']
      ] },
    { u: 4, t: 'Grammar: Questions and Answers — the past passive', page: 52, ic: '1f9e9',
      read: { t: 'Trivia quiz', p: ['Who invented the telephone? — The telephone was invented by Alexander Graham Bell in 1876. When was the first e-mail sent? — It was sent in 1971.', 'We use the passive when the action is more important than the person who did it. The past passive is formed with was/were + past participle: “The pyramids were built thousands of years ago.” If we want to say who did it, we use “by”: “Penicillin was discovered by Alexander Fleming.”'] },
      learn: ['Past passive = was/were + past participle.', 'Use it when the action is more important.', 'Add “by” for the doer.'],
      acts: [
        { k: 'match', t: 'Verb → past participle', pairs: [['invent', 'invented'], ['build', 'built'], ['write', 'written'], ['discover', 'discovered'], ['send', 'sent']] },
        { k: 'match', t: 'Active → passive', pairs: [['Bell invented the telephone.', 'The telephone was invented by Bell.'], ['They built the fort in 1650.', 'The fort was built in 1650.'], ['Fleming discovered penicillin.', 'Penicillin was discovered by Fleming.']] }
      ],
      quiz: [
        ['The light bulb ___ by Edison’s team.', ['was developed', 'developed', 'is develop'], 'Past passive.'],
        ['The first cars ___ in the 1880s.', ['were made', 'was made', 'made'], 'Plural subject.'],
        ['The past participle of “write” is ___.', ['written', 'wrote', 'writed'], 'Irregular.'],
        ['In a passive sentence, we use ___ to show who did the action.', ['by', 'for', 'with'], 'Agent.'],
        ['“Penicillin was discovered by Fleming.” This sentence is ___.', ['passive', 'active', 'future'], 'Recognition.'],
        ['The passive is used when the ___ is more important.', ['action', 'doer', 'listener'], 'Use.']
      ] },
    { u: 4, t: 'Vocabulary: The Best and the Worst Inventions', page: 54, ic: '1f4ca',
      read: { t: 'Helpful or harmful?', p: ['Some inventions are mostly helpful: vaccines save millions of lives, solar panels give clean energy, and wheelchairs give people freedom to move.', 'Others can be harmful if misused: plastic bags pollute the oceans, cars cause traffic accidents and air pollution, and too much screen time affects health. Often the problem is not the invention itself but how people use it.'] },
      learn: ['Helpful: vaccines, solar panels, wheelchairs.', 'Harmful if misused: plastic, cars, screens.', 'It depends on how people use them.'],
      acts: [
        { k: 'match', t: 'Invention → benefit or problem', fixed: ['benefit', 'problem'], pairs: [['vaccines save lives', 'benefit'], ['plastic bags pollute oceans', 'problem'], ['solar panels give clean energy', 'benefit'], ['car exhaust pollutes the air', 'problem']] },
        { k: 'draw', t: 'List the five most helpful and the five most harmful inventions in your opinion, with a reason for each.' }
      ],
      quiz: [
        ['Vaccines ___ millions of lives.', ['save', 'waste', 'harm'], 'Collocation.'],
        ['Solar panels produce ___ energy.', ['clean', 'dirty', 'noisy'], 'Detail.'],
        ['Plastic bags ___ the oceans.', ['pollute', 'clean', 'heat'], 'Vocabulary.'],
        ['The real problem is often how people ___ an invention.', ['use', 'spell', 'paint'], 'Main idea.'],
        ['“Harmful” means ___.', ['causing damage', 'useful', 'cheap'], 'Vocabulary.'],
        ['A wheelchair gives people ___ to move.', ['freedom', 'pain', 'fear'], 'Detail.']
      ] },
    { u: 4, t: 'Listening & Speaking: Virtual Reality', page: 56, ic: '1f52c',
      read: { t: 'Worlds inside a headset', p: ['Virtual reality (VR) uses a headset and computer software to create a 3D world that you can look around and interact with. It is used for games, but also for training pilots and surgeons, visiting museums from home and helping patients overcome fears.', 'VR has limitations: headsets can be expensive, some users feel dizzy, and spending too long in a virtual world may reduce real-life contact. Before listening, predict: look at the title and pictures and guess what you will hear.'] },
      learn: ['VR = a computer-made 3D world.', 'Uses: games, training, virtual museums, therapy.', 'Limits: cost, dizziness, less real contact.'],
      acts: [
        { k: 'match', t: 'Use or limitation?', fixed: ['use', 'limitation'], pairs: [['training pilots', 'use'], ['feeling dizzy', 'limitation'], ['visiting museums from home', 'use'], ['expensive headsets', 'limitation']] },
        { k: 'pick', t: 'People who can train with VR', items: [['✈️', 'pilots'], ['🩺', 'surgeons'], ['🔥', 'firefighters'], ['🚀', 'astronauts']] }
      ],
      quiz: [
        ['VR stands for ___.', ['virtual reality', 'very real', 'video radio'], 'Vocabulary.'],
        ['To use VR you usually wear a ___.', ['headset', 'helmet for cycling', 'watch'], 'Detail.'],
        ['A limitation of VR is ___.', ['dizziness', 'training pilots', 'fun games'], 'Limitations.'],
        ['Before listening, you should ___.', ['predict the content', 'close your eyes', 'write the answers'], 'Listening skill.'],
        ['Surgeons can use VR for ___.', ['training', 'sleeping', 'shopping'], 'Uses.'],
        ['Too much time in VR may reduce ___.', ['real-life contact', 'headaches', 'cost'], 'Detail.']
      ] },
    { u: 4, t: 'Writing: E-Shopping — an e-mail of complaint', page: 58, ic: '1f6d2',
      read: { t: 'When an order goes wrong', p: ['Shopping online is convenient, but problems happen: the item arrives late or damaged, it is different from the picture, or you are charged twice. Before joining an online club or buying, read the terms and conditions carefully.', 'A complaint e-mail is formal and polite. Give your order number, explain the problem clearly, say what you want (a refund, a replacement), and thank the reader: “I am writing to complain about... I would be grateful if you could... I look forward to hearing from you.”'] },
      learn: ['Read terms and conditions first.', 'Complaint: order details → problem → request.', 'Formal phrases: I am writing to complain about...'],
      acts: [
        { k: 'order', words: 1, t: 'Order the complaint e-mail', items: [['Order', 'reason for writing|details of the problem|what you want|polite closing', 'reason for writing details of the problem what you want polite closing']] },
        { k: 'draw', t: 'Write an e-mail of complaint about a pair of shoes that arrived in the wrong size.' }
      ],
      quiz: [
        ['A complaint e-mail should be ___.', ['formal and polite', 'rude', 'very short with no details'], 'Register.'],
        ['“I would be grateful if you could...” is used to ___.', ['make a polite request', 'say hello', 'end a chat'], 'Function.'],
        ['Money returned to a customer is a ___.', ['refund', 'receipt', 'review'], 'Vocabulary.'],
        ['Before buying online, read the ___.', ['terms and conditions', 'jokes', 'adverts only'], 'Advice.'],
        ['“I look forward to hearing from you” goes at the ___.', ['end', 'beginning', 'subject line'], 'Structure.'],
        ['A disadvantage of e-shopping:', ['you can’t touch the item first', 'it is convenient', 'it saves time'], 'Evaluation.']
      ] },
    // ── Theme 1 (11B): The Brightest and Best
    { u: 5, t: 'Reading: Olympic Fever', page: 2, ic: '1f3c6',
      read: { t: 'Beijing 2008', p: ['In August 2008, China hosted the Summer Olympic Games for the first time. The Games opened on 8 August in Beijing with a ceremony that lasted over four hours and featured more than 15,000 performers. More than 40 world records were broken.', 'The National Stadium, nicknamed the “Bird’s Nest”, and the National Swimming Centre, the “Water Cube”, were examples of modern Chinese architecture. Athletes from a record 204 National Olympic Committees took part, and several countries won medals for the first time.'] },
      learn: ['Beijing 2008: first Olympics in China.', '“Bird’s Nest” and “Water Cube”.', 'Skim for gist; scan for numbers and names.'],
      acts: [
        { k: 'match', t: 'Scan: fact → number', pairs: [['performers in the ceremony', 'more than 15,000'], ['National Olympic Committees', '204'], ['world records broken', 'more than 40'], ['opening date', '8 August']] },
        { k: 'match', t: 'Nickname → building', pairs: [['Bird’s Nest', 'National Stadium'], ['Water Cube', 'National Swimming Centre']] }
      ],
      quiz: [
        ['The 2008 Olympics were held in ___.', ['Beijing', 'London', 'Athens'], 'Detail.'],
        ['The National Stadium was nicknamed the ___.', ['Bird’s Nest', 'Water Cube', 'Great Wall'], 'Detail.'],
        ['To find a number quickly, you ___ the text.', ['scan', 'skim', 'translate'], 'Reading skill.'],
        ['The opening ceremony lasted over ___ hours.', ['four', 'two', 'ten'], 'Detail.'],
        ['A record ___ committees took part.', ['204', '104', '24'], 'Scanning.'],
        ['“Hosted” means ___.', ['organised and welcomed guests', 'lost', 'watched'], 'Vocabulary.']
      ] },
    { u: 5, t: 'Grammar: Reach for the Sky — comparatives & superlatives', page: 4, ic: '1f3d4-fe0f',
      read: { t: 'The tallest buildings', p: ['The Burj Khalifa in Dubai is the tallest building in the world, at 828 metres. It is taller than the Shanghai Tower and much higher than the Eiffel Tower.', 'Short adjectives add -er / -est (tall, taller, the tallest). Long adjectives use more / the most (more modern, the most modern). Adjectives ending in -y change to -ier / -iest (busy, busier, the busiest). Some are irregular: good, better, the best; bad, worse, the worst; far, further, the furthest.'] },
      learn: ['Short: tall → taller → the tallest.', 'Long: modern → more modern → the most modern.', 'Irregular: good–better–best; bad–worse–worst.'],
      acts: [
        { k: 'match', t: 'Adjective → superlative', pairs: [['tall', 'the tallest'], ['busy', 'the busiest'], ['modern', 'the most modern'], ['good', 'the best'], ['bad', 'the worst']] },
        { k: 'match', t: 'Adjective → comparative', pairs: [['big', 'bigger'], ['far', 'further'], ['expensive', 'more expensive'], ['easy', 'easier']] }
      ],
      quiz: [
        ['The Burj Khalifa is the ___ building in the world.', ['tallest', 'taller', 'most tall'], 'Superlative.'],
        ['This hotel is ___ than that one.', ['more modern', 'modernest', 'most modern'], 'Long adjective.'],
        ['The comparative of “good” is ___.', ['better', 'gooder', 'best'], 'Irregular.'],
        ['Muttrah Souq is busier ___ the mall today.', ['than', 'then', 'that'], 'than.'],
        ['The superlative of “bad” is ___.', ['the worst', 'the baddest', 'worse'], 'Irregular.'],
        ['The Burj Khalifa is in ___.', ['Dubai', 'Shanghai', 'Paris'], 'Detail.']
      ] },
    { u: 5, t: 'Vocabulary: Shining Stars — Omani sports stars', page: 6, ic: '1f31f',
      read: { t: 'Champions of Oman', p: ['Oman has produced athletes who shine internationally in sports such as athletics, football, sailing and motorsport. Sports stars train hard for years, follow strict diets and show determination and discipline.', 'A biography of a sports star tells us when and where they were born, how they started, their achievements (titles, medals, records) and what makes them special. Sports vocabulary: athlete, coach, compete, tournament, medal, record, champion, spectator.'] },
      learn: ['Sports words: athlete, coach, tournament, medal, record.', 'A biography: birth, start, achievements, qualities.', 'Champions need determination and discipline.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['coach', 'a person who trains athletes'], ['tournament', 'a series of matches'], ['spectator', 'a person who watches'], ['record', 'the best result ever'], ['compete', 'take part to win']] },
        { k: 'order', words: 1, t: 'Order a biography', items: [['Order', 'birth and childhood|first steps in sport|achievements|personal qualities', 'birth and childhood first steps in sport achievements personal qualities']] }
      ],
      quiz: [
        ['A person who watches a match is a ___.', ['spectator', 'coach', 'referee'], 'Vocabulary.'],
        ['A ___ trains athletes.', ['coach', 'fan', 'judge'], 'Vocabulary.'],
        ['A biography is about a person’s ___.', ['life', 'house', 'car'], 'Genre.'],
        ['To win, athletes need ___.', ['determination', 'laziness', 'luck only'], 'Main idea.'],
        ['The best result ever is a ___.', ['record', 'medal', 'tournament'], 'Vocabulary.'],
        ['Sports star’s achievements include ___.', ['titles and medals', 'holidays', 'hobbies only'], 'Detail.']
      ] },
    { u: 5, t: 'Listening & Speaking: Question Tags', page: 8, ic: '1f4ac',
      read: { t: 'You like sport, don’t you?', p: ['Question tags are short questions at the end of a sentence. A positive sentence takes a negative tag: “They enjoy adventure stories, don’t they?” A negative sentence takes a positive tag: “He isn’t coming, is he?”', 'Intonation matters: when the voice goes down, we are almost sure and want agreement; when it goes up, we are really asking. The tag uses the same auxiliary verb: “You can swim, can’t you?” “She played well, didn’t she?”'] },
      learn: ['Positive sentence → negative tag.', 'Negative sentence → positive tag.', 'Falling intonation = checking; rising = real question.'],
      acts: [
        { k: 'match', t: 'Sentence → tag', pairs: [['You can swim,', 'can’t you?'], ['She played well,', 'didn’t she?'], ['He isn’t coming,', 'is he?'], ['They’ve finished,', 'haven’t they?'], ['It will rain,', 'won’t it?']] },
        { k: 'match', t: 'Intonation → meaning', pairs: [['falling ↘', 'I’m almost sure'], ['rising ↗', 'I really want to know']] }
      ],
      quiz: [
        ['You are Omani, ___?', ['aren’t you', 'are you', 'don’t you'], 'Tag.'],
        ['She doesn’t like football, ___?', ['does she', 'doesn’t she', 'is she'], 'Negative → positive.'],
        ['They won the match, ___?', ['didn’t they', 'did they', 'weren’t they'], 'Past simple.'],
        ['A falling tag means the speaker is ___.', ['almost sure', 'very unsure', 'angry'], 'Intonation.'],
        ['You can’t drive yet, ___?', ['can you', 'can’t you', 'do you'], 'Modal.'],
        ['We have met before, ___?', ['haven’t we', 'didn’t we', 'have we'], 'Present perfect.']
      ] },
    { u: 5, t: 'Writing: The Highest Mountain in the World', page: 10, ic: '1f3d4-fe0f',
      read: { t: 'An Omani on Everest', p: ['Mount Everest, at about 8,849 metres, is the highest mountain in the world. In 2011, Khalid Al Siyabi became the first Omani to reach its summit. In an interview he described months of training, the freezing cold, the thin air and the joy of raising Oman’s flag at the top.', 'A narrative about a personal experience uses the past tense, time order words and conjunctions (and, but, so, because, although, when, after, before, as soon as) to connect events, and ends with how the writer felt or what they learned.'] },
      learn: ['Everest ≈ 8,849 m; Khalid Al Siyabi, 2011.', 'Narrative: past tense + time order words.', 'Conjunctions: because, although, as soon as.'],
      acts: [
        { k: 'match', t: 'Conjunction → use', pairs: [['because', 'gives a reason'], ['although', 'shows contrast'], ['so', 'shows a result'], ['as soon as', 'immediately after']] },
        { k: 'draw', t: 'Write a narrative about a challenge you faced (a climb, a competition, an exam). Use time order words and conjunctions.' }
      ],
      quiz: [
        ['The highest mountain in the world is ___.', ['Everest', 'Jebel Shams', 'Kilimanjaro'], 'Detail.'],
        ['The first Omani to reach the summit of Everest was ___.', ['Khalid Al Siyabi', 'Ahmed Al Saadi', 'Said Al Harthy'], 'Detail.'],
        ['“Although it was cold, we continued.” “Although” shows ___.', ['contrast', 'reason', 'result'], 'Conjunctions.'],
        ['A personal narrative is usually written in the ___ tense.', ['past', 'future', 'present continuous'], 'Narrative.'],
        ['“Summit” means ___.', ['the top of a mountain', 'the bottom', 'a camp'], 'Vocabulary.'],
        ['“I was tired, ___ I kept going.”', ['but', 'because', 'so that'], 'Conjunctions.']
      ] },
    // ── Theme 2 (11B): Sources of Inspiration
    { u: 6, t: 'Reading: House of Musical Drama — Royal Opera House Muscat', page: 18, ic: '1f3db-fe0f',
      read: { t: 'A first night to remember', p: ['The Royal Opera House Muscat opened in October 2011. Its architecture combines Omani tradition with modern design: white stone walls, carved wooden ceilings, arches and beautiful gardens.', 'A review describes the building and the performance, gives facts (who performed, how the audience reacted) and the writer’s opinion. Reviews use strong adjectives: magnificent, stunning, unforgettable, impressive.'] },
      learn: ['Royal Opera House Muscat opened in 2011.', 'A review = facts + opinion.', 'Strong adjectives: magnificent, unforgettable.'],
      acts: [
        { k: 'match', t: 'Fact or opinion?', fixed: ['fact', 'opinion'], pairs: [['The Opera House opened in 2011.', 'fact'], ['It is the most beautiful building in Muscat.', 'opinion'], ['The ceilings are made of carved wood.', 'fact'], ['The performance was unforgettable.', 'opinion']] },
        { k: 'pick', t: 'Strong adjectives for a review', items: [['🌟', 'magnificent'], ['💡', 'impressive'], ['❤️', 'unforgettable'], ['🎨', 'stunning']] }
      ],
      quiz: [
        ['The Royal Opera House Muscat opened in ___.', ['2011', '1970', '2000'], 'Detail.'],
        ['Its architecture combines Omani tradition and ___ design.', ['modern', 'ancient Greek', 'Chinese'], 'Detail.'],
        ['A review contains facts and ___.', ['opinions', 'recipes', 'timetables'], 'Genre.'],
        ['“Unforgettable” means ___.', ['you will always remember it', 'boring', 'quick'], 'Vocabulary.'],
        ['“It was the best concert ever” is a(n) ___.', ['opinion', 'fact', 'date'], 'Fact vs opinion.'],
        ['Making notes while reading helps you ___.', ['remember key points', 'read slower', 'forget'], 'Strategy.']
      ] },
    { u: 6, t: 'Grammar: Musical Genius — past simple vs present perfect', page: 20, ic: '1f3a4',
      read: { t: 'For, since, ago', p: ['We use the past simple for finished actions at a specific time in the past: “Mozart wrote his first symphony in 1764.” We use the present perfect (have/has + past participle) for experiences or actions that continue until now: “I have played the oud for five years.”', '“For” + a period of time (for five years), “since” + a point in time (since 2020), and “ago” with the past simple (two years ago): “I started lessons two years ago. I have played since then.”'] },
      learn: ['Past simple: finished time (in 1764, yesterday, ago).', 'Present perfect: have/has + past participle.', 'for + period; since + point; ago + past simple.'],
      acts: [
        { k: 'match', t: 'for / since / ago', fixed: ['for', 'since', 'ago'], pairs: [['five years', 'for'], ['2019', 'since'], ['three days ___ (past simple)', 'ago'], ['a long time', 'for'], ['last Monday', 'since']] },
        { k: 'match', t: 'Sentence → tense', fixed: ['past simple', 'present perfect'], pairs: [['She visited London in 2015.', 'past simple'], ['I have lived here since 2010.', 'present perfect'], ['They have never seen an opera.', 'present perfect'], ['He started piano lessons two years ago.', 'past simple']] }
      ],
      quiz: [
        ['I ___ the oud for five years.', ['have played', 'played', 'am playing'], 'Present perfect + for.'],
        ['Mozart ___ his first symphony in 1764.', ['wrote', 'has written', 'writes'], 'Specific past time.'],
        ['She has lived in Sur ___ 2018.', ['since', 'for', 'ago'], 'Point in time.'],
        ['We met three years ___.', ['ago', 'since', 'for'], 'ago.'],
        ['Have you ever ___ to a concert?', ['been', 'went', 'go'], 'Past participle.'],
        ['“For” is followed by a ___.', ['period of time', 'point in time', 'place'], 'Rule.']
      ] },
    { u: 6, t: 'Vocabulary: A Jewel of a Ship', page: 22, ic: '1f30a',
      read: { t: 'Jewel of Muscat', p: ['The Jewel of Muscat is a replica of a 9th-century Arab trading ship. It was built in Oman by hand, without nails: its wooden planks were sewn together with coconut rope, as the ancient shipbuilders did.', 'In 2010, the ship sailed from Muscat to Singapore, following the old trade routes that linked Arabia with Asia. The voyage celebrated Oman’s great seafaring history. Vocabulary: voyage, crew, cargo, replica, navigate, monsoon winds.'] },
      learn: ['A replica of a 9th-century ship, sewn with rope.', 'Sailed from Muscat to Singapore in 2010.', 'Words: voyage, crew, cargo, navigate.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the events', items: [['Order', 'the ship was built by hand|it sailed from Muscat|it followed old trade routes|it arrived in Singapore', 'the ship was built by hand it sailed from Muscat it followed old trade routes it arrived in Singapore']] },
        { k: 'match', t: 'Word → meaning', pairs: [['voyage', 'a long journey by sea'], ['crew', 'people who work on a ship'], ['cargo', 'goods carried by a ship'], ['replica', 'an exact copy'], ['navigate', 'find the way']] }
      ],
      quiz: [
        ['The Jewel of Muscat is a replica of a ___ ship.', ['9th-century', '20th-century', 'Viking'], 'Detail.'],
        ['The planks were sewn together with ___.', ['coconut rope', 'iron nails', 'glue'], 'Detail.'],
        ['The ship sailed to ___.', ['Singapore', 'London', 'Zanzibar'], 'Detail.'],
        ['The people who work on a ship are the ___.', ['crew', 'cargo', 'passengers'], 'Vocabulary.'],
        ['A “replica” is ___.', ['an exact copy', 'an original', 'a map'], 'Vocabulary.'],
        ['The voyage celebrated Oman’s ___ history.', ['seafaring', 'space', 'motor racing'], 'Main idea.']
      ] },
    { u: 6, t: 'Listening & Speaking: Couch Potatoes', page: 24, ic: '1f4fa',
      read: { t: 'Too much TV?', p: ['A “couch potato” is someone who spends a lot of time sitting and watching television. Types of programmes include documentaries, the news, quiz shows, sports programmes, soap operas, cartoons and reality shows.', 'In discussions we ask for opinions (“What do you think about...?” “How do you feel about...?”), give opinions (“In my opinion...”, “I think...”), agree (“I agree with you.” “Exactly!”) and disagree politely (“I see your point, but...” “I’m afraid I don’t agree.”).'] },
      learn: ['Couch potato = watches too much TV.', 'Programmes: documentary, quiz show, soap opera...', 'Agree / disagree politely: I see your point, but...'],
      acts: [
        { k: 'match', t: 'Programme → description', pairs: [['documentary', 'a factual programme about real life'], ['quiz show', 'contestants answer questions'], ['soap opera', 'a drama about the lives of a group of people'], ['the news', 'reports on current events']] },
        { k: 'match', t: 'Phrase → function', fixed: ['asking', 'agreeing', 'disagreeing'], pairs: [['What do you think about...?', 'asking'], ['Exactly!', 'agreeing'], ['I see your point, but...', 'disagreeing'], ['How do you feel about...?', 'asking'], ['I’m afraid I don’t agree.', 'disagreeing']] }
      ],
      quiz: [
        ['A couch potato ___.', ['watches too much TV', 'grows vegetables', 'plays sports daily'], 'Idiom.'],
        ['A factual programme about real life is a ___.', ['documentary', 'cartoon', 'soap opera'], 'Vocabulary.'],
        ['A polite way to disagree:', ['I see your point, but...', 'That’s stupid.', 'Be quiet.'], 'Functions.'],
        ['“What do you think about...?” asks for an ___.', ['opinion', 'address', 'apology'], 'Functions.'],
        ['“Exactly!” shows that you ___.', ['agree', 'disagree', 'don’t know'], 'Functions.'],
        ['“In my opinion...” is used to ___.', ['give an opinion', 'ask a question', 'say goodbye'], 'Functions.']
      ] },
    { u: 6, t: 'Writing: Great Stories — a book review', page: 26, ic: '1f4da',
      read: { t: 'Reviewing Moby Dick', p: ['A book review usually includes: the title and author, the type of story (adventure, science fiction, mystery...), the setting and main characters, a short summary of the plot (without giving away the ending), and the reviewer’s opinion with a recommendation.', 'For example, “Moby Dick” by Herman Melville is an adventure story about Captain Ahab, who hunts a great white whale. Use -ed adjectives for feelings (I was amazed / bored) and -ing adjectives for what causes them (the story was amazing / boring).'] },
      learn: ['Review: title, author, type, setting, characters, plot, opinion.', 'Don’t give away the ending.', '-ed = feeling (bored); -ing = cause (boring).'],
      acts: [
        { k: 'match', t: '-ed or -ing?', pairs: [['I was ___ by the ending. (surprise)', 'surprised'], ['The ending was ___. (surprise)', 'surprising'], ['The film was so ___. (bore)', 'boring'], ['I felt ___ after the race. (exhaust)', 'exhausted']] },
        { k: 'draw', t: 'Write a review of a book or story you have read. Include all the headings and a recommendation.' }
      ],
      quiz: [
        ['“Moby Dick” was written by ___.', ['Herman Melville', 'Shakespeare', 'Charles Dickens'], 'Detail.'],
        ['A review should not reveal the ___.', ['ending', 'title', 'author'], 'Rule.'],
        ['I was ___ by the story. (interest)', ['interested', 'interesting', 'interest'], '-ed adjective.'],
        ['The story was very ___. (excite)', ['exciting', 'excited', 'excite'], '-ing adjective.'],
        ['Where and when a story happens is the ___.', ['setting', 'plot', 'title'], 'Vocabulary.'],
        ['A review ends with the writer’s ___.', ['recommendation', 'address', 'phone number'], 'Structure.']
      ] },
    // ── Theme 3 (11B): Connections
    { u: 7, t: 'Reading: Why Do We Need Friends?', page: 34, ic: '1f91d',
      read: { t: 'The power of friendship', p: ['Scientists say friendship is good for our health. People with close friends feel less stress, recover faster from illness and are generally happier. Friends give us support, advice and a sense of belonging.', 'Before reading, think about the topic and what you already know. While reading, find the topic sentence of each paragraph (the main idea) and the supporting sentences (examples, facts and reasons that explain it).'] },
      learn: ['Friendship reduces stress and improves health.', 'Topic sentence = main idea of the paragraph.', 'Supporting sentences = examples, facts, reasons.'],
      acts: [
        { k: 'match', t: 'Topic or supporting sentence?', fixed: ['topic sentence', 'supporting sentence'], pairs: [['Friendship is good for our health.', 'topic sentence'], ['People with friends feel less stress.', 'supporting sentence'], ['They also recover faster from illness.', 'supporting sentence']] },
        { k: 'pick', t: 'What friends give us', items: [['🤝', 'support'], ['💬', 'advice'], ['😊', 'happiness'], ['🏠', 'belonging']] }
      ],
      quiz: [
        ['People with close friends feel ___ stress.', ['less', 'more', 'the same'], 'Detail.'],
        ['The topic sentence contains the ___.', ['main idea', 'last example', 'title only'], 'Reading skill.'],
        ['Supporting sentences give ___.', ['examples and reasons', 'the title', 'new topics'], 'Reading skill.'],
        ['Before reading, it helps to ___.', ['think about the topic', 'close the book', 'read the last line only'], 'Strategy.'],
        ['“A sense of belonging” means feeling ___.', ['part of a group', 'lonely', 'lost'], 'Vocabulary.'],
        ['Friends can help us recover faster from ___.', ['illness', 'holidays', 'success'], 'Detail.']
      ] },
    { u: 7, t: 'Grammar: Social Networking — just, still, already, yet', page: 36, ic: '1f4f1',
      read: { t: 'Online and connected', p: ['Social networking sites let us share news, photos and ideas with friends and family. But we must protect our privacy and think before we post.', 'With the present perfect: “just” = a very short time ago (I’ve just posted a photo); “already” = sooner than expected (She has already replied); “yet” in questions and negatives = up to now (Have you replied yet? I haven’t replied yet); “still” = something continues and hasn’t happened (I still haven’t heard from him).'] },
      learn: ['just = very recently; already = sooner than expected.', 'yet = questions/negatives, at the end.', 'still + negative = hasn’t happened, and we’re waiting.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['just', 'a moment ago'], ['already', 'sooner than expected'], ['yet', 'up to now (questions/negatives)'], ['still', 'continuing, not finished']] },
        { k: 'match', t: 'Complete the sentence', pairs: [['Have you finished ___?', 'yet'], ['I’ve ___ sent the message — a second ago.', 'just'], ['He ___ hasn’t answered my e-mail.', 'still'], ['She has ___ done her homework. Amazing!', 'already']] }
      ],
      quiz: [
        ['Have you read his post ___?', ['yet', 'already', 'just'], 'yet in questions.'],
        ['I’ve ___ arrived — I’m taking my shoes off.', ['just', 'yet', 'still'], 'just.'],
        ['They ___ haven’t called. I’m worried.', ['still', 'already', 'yet'], 'still.'],
        ['We’ve ___ booked the tickets, so don’t worry.', ['already', 'yet', 'still'], 'already.'],
        ['“Yet” usually goes at the ___ of the sentence.', ['end', 'beginning', 'middle'], 'Position.'],
        ['Before you post online, you should ___.', ['think carefully', 'share passwords', 'post everything'], 'Safety.']
      ] },
    { u: 7, t: 'Vocabulary: Remembering and Forgetting', page: 38, ic: '1f9e0',
      read: { t: 'Rosemary for remembrance', p: ['Rosemary is a plant that some people believe can improve the memory; in ancient Greece, students wore it while studying. Today scientists recommend other ways: sleeping well, exercising, eating healthy food, revising little and often, and teaching others what you learn.', 'Useful vocabulary: memorise, remind, recall, forgetful, absent-minded, a memory like a sieve (forgetting easily), on the tip of my tongue (almost remembering). Poets often write about memories of childhood and home.'] },
      learn: ['Improve memory: sleep, exercise, revise often.', 'Words: memorise, recall, remind, forgetful.', 'Idioms: on the tip of my tongue; a memory like a sieve.'],
      acts: [
        { k: 'match', t: 'Expression → meaning', pairs: [['on the tip of my tongue', 'almost remembered'], ['a memory like a sieve', 'forgets easily'], ['absent-minded', 'often forgets things'], ['recall', 'bring back to mind']] },
        { k: 'pick', t: 'Habits that help memory', items: [['😴', 'enough sleep'], ['🏃', 'exercise'], ['🍎', 'healthy food'], ['📚', 'revising often']] }
      ],
      quiz: [
        ['“Recall” means ___.', ['remember', 'forget', 'repeat loudly'], 'Vocabulary.'],
        ['A forgetful person ___.', ['often forgets things', 'remembers everything', 'never sleeps'], 'Vocabulary.'],
        ['“It’s on the tip of my tongue” means I ___.', ['almost remember it', 'have a toothache', 'don’t care'], 'Idiom.'],
        ['One way to improve memory is ___.', ['sleeping well', 'staying up all night', 'skipping meals'], 'Advice.'],
        ['“Remind” means ___.', ['help someone remember', 'forget', 'repeat a year'], 'Vocabulary.'],
        ['Revising ___ helps memory more than cramming.', ['little and often', 'once only', 'never'], 'Strategy.']
      ] },
    { u: 7, t: 'Listening & Speaking: Dramatic Connections — modals', page: 40, ic: '1f3a8',
      read: { t: 'Must, have to, should', p: ['Modal verbs express obligation, necessity and advice. “Must” shows strong obligation, often from the speaker (I must call my mother). “Have to” shows obligation from rules or others (We have to wear a uniform). “Should” gives advice (You should rest).', '“Mustn’t” means it is not allowed (You mustn’t use your phone in the exam), while “don’t have to” means it is not necessary (You don’t have to come early). In drama, we use tone and gesture to get a message across clearly.'] },
      learn: ['must / have to = obligation.', 'should = advice.', 'mustn’t = not allowed; don’t have to = not necessary.'],
      acts: [
        { k: 'match', t: 'Sentence → meaning', pairs: [['You mustn’t smoke here.', 'it is not allowed'], ['You don’t have to pay — it’s free.', 'it is not necessary'], ['You should see a doctor.', 'advice'], ['We have to wear seat belts.', 'rule / obligation']] },
        { k: 'draw', t: 'Write a short phone conversation in which one friend gives another advice using should, must and have to.' }
      ],
      quiz: [
        ['You ___ use your phone in the exam. It’s forbidden.', ['mustn’t', 'don’t have to', 'should'], 'Prohibition.'],
        ['You ___ bring food — lunch is provided.', ['don’t have to', 'mustn’t', 'must'], 'No necessity.'],
        ['You look tired. You ___ go to bed early.', ['should', 'mustn’t', 'don’t have to'], 'Advice.'],
        ['In Oman, drivers ___ wear seat belts.', ['have to', 'don’t have to', 'shouldn’t'], 'Rule.'],
        ['“Must” shows ___.', ['strong obligation', 'possibility', 'ability'], 'Meaning.'],
        ['“Should” is used to give ___.', ['advice', 'orders only', 'permission'], 'Meaning.']
      ] },
    { u: 7, t: 'Writing: Volunteers — a formal letter of application', page: 42, ic: '2709-fe0f',
      read: { t: 'Giving your time', p: ['Volunteers work without pay to help others: in hospitals, schools, environmental projects or after disasters. Volunteering builds skills, confidence and friendships, and strengthens the community.', 'A formal letter of application includes: your address and the date, the receiver’s address, “Dear Sir or Madam,”, the reason for writing, your skills and experience, why you want to volunteer, your availability, and “Yours faithfully,” (or “Yours sincerely,” if you know the name).'] },
      learn: ['Volunteering helps others and builds skills.', 'Structure: reason → skills → motivation → availability.', 'Dear Sir or Madam → Yours faithfully.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the letter', items: [['Order', 'reason for writing|skills and experience|why you want to volunteer|availability', 'reason for writing skills and experience why you want to volunteer availability']] },
        { k: 'match', t: 'Opening → closing', pairs: [['Dear Sir or Madam,', 'Yours faithfully,'], ['Dear Mrs Al Busaidi,', 'Yours sincerely,']] }
      ],
      quiz: [
        ['Volunteers work ___.', ['without pay', 'for a high salary', 'only at weekends'], 'Definition.'],
        ['“Dear Sir or Madam” ends with ___.', ['Yours faithfully,', 'Yours sincerely,', 'Love,'], 'Convention.'],
        ['A letter of application explains why you want to ___.', ['join or apply', 'complain', 'say thank you'], 'Purpose.'],
        ['Volunteering builds ___.', ['skills and confidence', 'debts', 'stress only'], 'Benefits.'],
        ['“Availability” means ___.', ['when you are free', 'your address', 'your age'], 'Vocabulary.'],
        ['If you know the person’s name, end with ___.', ['Yours sincerely,', 'Yours faithfully,', 'Cheers,'], 'Convention.']
      ] },
    // ── Theme 4 (11B): Beginnings and Endings
    { u: 8, t: 'Reading: The Seven Ages of Life', page: 50, ic: '23f3',
      read: { t: '“All the world’s a stage”', p: ['In his play “As You Like It”, Shakespeare wrote: “All the world’s a stage, and all the men and women merely players.” He described life as seven stages, from the baby to the schoolboy, the young adult and finally old age.', 'Every life has beginnings and endings: starting school, graduating, getting a first job, marrying, becoming a parent and retiring. When you meet a new word, infer its meaning from context: look at the words around it and the general idea.'] },
      learn: ['Shakespeare: “All the world’s a stage.”', 'Life stages: infancy → childhood → youth → adulthood → old age.', 'Infer meaning from context.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the stages of life', items: [['Order', 'baby|schoolchild|young adult|parent|old age', 'baby schoolchild young adult parent old age']] },
        { k: 'match', t: 'Event → beginning or ending?', fixed: ['beginning', 'ending'], pairs: [['starting school', 'beginning'], ['retiring from work', 'ending'], ['first day at a new job', 'beginning'], ['graduating from school', 'ending']] }
      ],
      quiz: [
        ['“All the world’s a stage” was written by ___.', ['Shakespeare', 'Melville', 'Dickens'], 'Detail.'],
        ['In the quotation, people are compared to ___.', ['actors', 'birds', 'trees'], 'Inference.'],
        ['Shakespeare described life in ___ stages.', ['seven', 'three', 'ten'], 'Detail.'],
        ['“Retire” means ___.', ['stop working because of age', 'start a job', 'go to school'], 'Vocabulary.'],
        ['Inferring from context means using the ___.', ['surrounding words', 'dictionary only', 'pictures only'], 'Strategy.'],
        ['“Merely” means ___.', ['only', 'never', 'always'], 'Vocabulary from context.']
      ] },
    { u: 8, t: 'Grammar: Coming of Age — can / can’t, have to / don’t have to', page: 52, ic: '1f6a6',
      read: { t: 'How old do you have to be?', p: ['Every country has legal ages for different things. For example, in many countries you can drive a car at 17 or 18, and you can’t vote until you are 18 or older.', '“Can” shows ability or permission (I can swim / You can leave now); “can’t” shows inability or that something is not allowed (You can’t park here). “Have to” shows obligation (You have to pass a test to drive); “don’t have to” shows no obligation (You don’t have to be 18 to open a library account).'] },
      learn: ['can = ability / permission.', 'can’t = inability / not allowed.', 'have to = obligation; don’t have to = not necessary.'],
      acts: [
        { k: 'match', t: 'Sentence → meaning', pairs: [['I can speak three languages.', 'ability'], ['You can use my pen.', 'permission'], ['You can’t enter without a ticket.', 'not allowed'], ['You have to be 18 to vote.', 'obligation'], ['You don’t have to wear a tie.', 'not necessary']] },
        { k: 'draw', t: 'Write five sentences about what teenagers in Oman can, can’t, have to and don’t have to do.' }
      ],
      quiz: [
        ['You ___ drive without a licence.', ['can’t', 'don’t have to', 'can'], 'Not allowed.'],
        ['You ___ pass a test to get a driving licence.', ['have to', 'don’t have to', 'can’t'], 'Obligation.'],
        ['It’s Friday. We ___ go to school.', ['don’t have to', 'can’t', 'have to'], 'No obligation.'],
        ['“Can” can show ability or ___.', ['permission', 'prohibition', 'obligation'], 'Meaning.'],
        ['She ___ swim very well — she won a medal.', ['can', 'has to', 'can’t'], 'Ability.'],
        ['“Don’t have to” means ___.', ['it is not necessary', 'it is forbidden', 'it is possible'], 'Meaning.']
      ] },
    { u: 8, t: 'Vocabulary: Tying the Knot — weddings around the world', page: 54, ic: '1f381',
      read: { t: 'Celebrating a new life together', p: ['“Tying the knot” is an idiom meaning getting married. Weddings are celebrated differently around the world, but they share joy, family gatherings, special clothes and food.', 'In Oman, wedding celebrations often include the groom’s procession, traditional songs and dances, henna for the bride, and a large feast with family and neighbours. Vocabulary: bride, groom, engagement, ceremony, reception, guests, dowry, honeymoon.'] },
      learn: ['Tie the knot = get married.', 'Bride, groom, engagement, ceremony, reception.', 'Omani customs: henna, songs, feast.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['bride', 'a woman on her wedding day'], ['groom', 'a man on his wedding day'], ['engagement', 'an agreement to marry'], ['reception', 'a party after the ceremony'], ['honeymoon', 'a holiday after the wedding']] },
        { k: 'pick', t: 'Things you see at an Omani wedding', items: [['🎤', 'traditional songs'], ['🌿', 'henna'], ['🍽️', 'a large feast'], ['👨‍👩‍👧', 'family gathering']] }
      ],
      quiz: [
        ['“Tie the knot” means ___.', ['get married', 'go fishing', 'start a job'], 'Idiom.'],
        ['The man getting married is the ___.', ['groom', 'bride', 'guest'], 'Vocabulary.'],
        ['A party after the wedding ceremony is the ___.', ['reception', 'engagement', 'honeymoon'], 'Vocabulary.'],
        ['An agreement to marry is an ___.', ['engagement', 'invitation', 'exhibition'], 'Vocabulary.'],
        ['Henna is put on the ___’s hands.', ['bride', 'guest', 'groom’s father'], 'Culture.'],
        ['Weddings around the world share ___.', ['joy and family gatherings', 'the same food', 'the same clothes'], 'Main idea.']
      ] },
    { u: 8, t: 'Listening & Speaking: New Year — resolutions', page: 56, ic: '1f319',
      read: { t: 'A fresh start', p: ['People celebrate the new year at different times: the Hijri New Year (1 Muharram), the Gregorian New Year (1 January) and other calendars. Many people make resolutions — promises to themselves to improve.', 'Common resolutions: “I’m going to read more books.” “I will exercise three times a week.” “I’m going to spend less time on my phone.” Before listening, predict information from the title and questions, then listen to check.'] },
      learn: ['Hijri New Year = 1 Muharram.', 'A resolution = a promise to improve.', 'Use going to / will for resolutions.'],
      acts: [
        { k: 'match', t: 'Problem → resolution', pairs: [['I’m always tired.', 'I’m going to sleep earlier.'], ['My marks are low.', 'I will study every evening.'], ['I spend hours on my phone.', 'I’m going to limit screen time.'], ['I never read.', 'I will read a book a month.']] },
        { k: 'draw', t: 'Write three New Year resolutions for yourself and explain how you will keep each one.' }
      ],
      quiz: [
        ['The Hijri New Year begins on ___.', ['1 Muharram', '1 Ramadan', '1 January'], 'Culture.'],
        ['A resolution is a ___.', ['promise to improve', 'holiday', 'gift'], 'Vocabulary.'],
        ['“I’m ___ to exercise more.”', ['going', 'will', 'goes'], 'going to.'],
        ['Predicting before listening helps you ___.', ['understand better', 'stop listening', 'forget'], 'Strategy.'],
        ['The Gregorian New Year is on ___.', ['1 January', '1 Muharram', '1 March'], 'Detail.'],
        ['A good resolution should be ___.', ['realistic', 'impossible', 'secret from yourself'], 'Advice.']
      ] },
    { u: 8, t: 'Writing: Fantastic Festivals', page: 58, ic: '1f381',
      read: { t: 'Describing a festival', p: ['Festivals bring people together to celebrate culture, religion, harvests or the seasons. In Oman, the Muscat Festival and the Salalah Tourism Festival (Khareef) offer traditional crafts, music, food and performances.', 'A description of a festival includes: its name, when and where it takes place, its origin or purpose, what people do (activities, food, clothes, decorations) and how it makes people feel. Use the present simple and descriptive adjectives: colourful, lively, crowded, delicious.'] },
      learn: ['Name, time, place, purpose.', 'Activities, food, clothes, decorations, feelings.', 'Present simple + descriptive adjectives.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the description', items: [['Order', 'name and place|history and purpose|activities and food|feelings', 'name and place history and purpose activities and food feelings']] },
        { k: 'draw', t: 'Write a description of a festival in Oman or another country, using colourful adjectives.' }
      ],
      quiz: [
        ['The Salalah Tourism Festival takes place during the ___.', ['Khareef', 'winter snow', 'Ramadan only'], 'Culture.'],
        ['A festival description is mostly in the ___.', ['present simple', 'past perfect', 'future continuous'], 'Tense.'],
        ['“Lively” means ___.', ['full of energy', 'quiet and sad', 'empty'], 'Vocabulary.'],
        ['Festivals bring people ___.', ['together', 'apart', 'to work'], 'Main idea.'],
        ['The Muscat Festival offers traditional ___.', ['crafts and music', 'snow sports', 'car factories'], 'Detail.'],
        ['A good description ends with how the festival makes people ___.', ['feel', 'pay', 'travel'], 'Structure.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(x => { BK[x.n] = x.bk; });
  L.forEach((l, i) => { const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1; l.id = 'g11-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i; });

  window.GradeData = window.GradeData || {};
  window.GradeData['g11/english'] = {
    grade: 11, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ',
    units: U, lessons: L,
    source: 'English for Me — Classbook 11A and 11B — Ministry of Education, Sultanate of Oman'
  };
})();
