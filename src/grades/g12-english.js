/* src/grades/g12-english.js — الصف الثاني عشر · اللغة الإنجليزية
   المصدر: Engage with English — Coursebook 12A للفصل الأول (a) وCoursebook 12B للفصل الثاني (b) — وزارة التعليم، سلطنة عُمان.
   المحاور (Themes) والوحدات من صفحات Contents وContents Map في الكتابين؛ لكل محور خمس وحدات (قراءة، قواعد، مفردات، استماع وتحدث، كتابة).
   الصفحات أرقام صفحات الكتاب تقريبًا. الشرح والأمثلة والأسئلة من صياغة التطبيق (ملاحظات النقل: tools/grades/g12/english/notes.md).
   المعرّف = g12-en-<a | b>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const u = (n, sem, t, ic, page, ask, goals, concepts, skills, values) =>
    ({ n, sem, bk: sem === 1 ? 'a' : 'b', t, ic, page, ask, goals, concepts, skills, values });
  const U = [
    u(1, 1, 'Retail Therapy · عَالَمُ التَّسَوُّقِ', '1f4e6', 1, 'Do you prefer shopping online or in a mall?',
      ['أَقْرَأُ نُصُوصًا عَنِ التَّسَوُّقِ بِمَهَارَةِ الْقِرَاءَةِ السَّرِيعَةِ، وَأُرَاجِعُ الْمَاضِيَ الْبَسِيطَ وَالْمَبْنِيَّ لِلْمَجْهُولِ.', 'أُحَلِّلُ لُغَةَ الْإِعْلَانَاتِ، وَأَكْتُبُ مَقَالًا تَقْيِيمِيًّا.'],
      ['skimming', 'past simple passive', 'advertising language', 'evaluative essay'], ['skimming', 'predicting'], ['wise spending']),
    u(2, 1, 'Starting University · بِدَايَةُ الْجَامِعَةِ', '1f4da', 17, 'How will university be different from school?',
      ['أَحْسُبُ سُرْعَةَ قِرَاءَتِي وَأُحَسِّنُهَا، وَأُرَاجِعُ الْمَاضِيَ التَّامَّ.', 'أَطْلُبُ التَّوْضِيحَ، وَأُخَطِّطُ لِمَقَالٍ وَأُرَاجِعُ عَلَامَاتِ التَّرْقِيمِ.'],
      ['reading speed', 'past perfect', 'lexical fields', 'asking for clarification'], ['note-making', 'peer editing'], ['responsibility', 'life-long learning']),
    u(3, 1, 'Tourism and Hospitality · السِّيَاحَةُ وَالضِّيَافَةُ', '1f5fa-fe0f', 33, 'Would you like to work in tourism in Oman?',
      ['أَقْرَأُ عَنْ وَظَائِفِ السِّيَاحَةِ وَالضِّيَافَةِ، وَأُرَاجِعُ الْجُمْلَةَ الشَّرْطِيَّةَ الْأُولَى.', 'أَتَحَدَّثُ عَنْ خُطَطِ الْمُسْتَقْبَلِ، وَأَكْتُبُ مَقَالًا سَرْدِيًّا.'],
      ['first conditional', 'hospitality jobs', 'narrative essay'], ['scanning', 'role play'], ['hospitality']),
    u(4, 1, 'Travel and Transport · السَّفَرُ وَالنَّقْلُ', '1f697', 49, 'How will we travel in 2050?',
      ['أُحَسِّنُ طَلَاقَةَ الْقِرَاءَةِ، وَأُرَاجِعُ الْمُضَارِعَ التَّامَّ وَالتَّامَّ الْمُسْتَمِرَّ وَ for / since.', 'أَصِفُ الِاتِّجَاهَاتِ وَأَشْرَحُ كَيْفَ تَعْمَلُ الْأَشْيَاءُ، وَأَكْتُبُ مَقَالًا مَعْلُومَاتِيًّا.'],
      ['present perfect continuous', 'for / since', 'road safety', 'describing trends'], ['timed reading', 'explaining processes'], ['road safety']),
    u(5, 2, 'News and the Media · الْأَخْبَارُ وَالْإِعْلَامُ', '1f50a', 1, 'Where do you get your news from?',
      ['أَقْرَأُ الْأَخْبَارَ لِلْفِكْرَةِ الْعَامَّةِ وَالتَّفَاصِيلِ، وَأُرَاجِعُ الْكَلَامَ الْمَنْقُولَ.', 'أُقَدِّمُ تَقْرِيرًا إِخْبَارِيًّا، وَأَكْتُبُ قِصَّةً سَرْدِيَّةً مِنْ صُوَرٍ.'],
      ['reported speech', 'headlines', 'interrupting politely'], ['reading for gist', 'presenting'], ['checking facts']),
    u(6, 2, 'Work and Careers · الْعَمَلُ وَالْمِهَنُ', '1f4cb', 17, 'What job will suit your personality?',
      ['أَقْرَأُ الْمُخَطَّطَاتِ وَإِعْلَانَاتِ الْوَظَائِفِ، وَأُرَاجِعُ أَفْعَالَ الْوُجُوبِ وَالضَّرُورَةِ.', 'أُقْنِعُ الْآخَرِينَ، وَأَكْتُبُ سِيرَةً ذَاتِيَّةً وَرِسَالَةَ تَقْدِيمٍ.'],
      ['modals of obligation', 'suffixes', 'CV', 'cover letter'], ['persuading', 'filling in forms'], ['diligence']),
    u(7, 2, 'Health and Safety · الصِّحَّةُ وَالسَّلَامَةُ', '1f48a', 33, 'How can we stay safe in a natural disaster?',
      ['أَتَوَقَّعُ مُحْتَوَى النُّصُوصِ، وَأُرَاجِعُ الْمَصْدَرَ وَصِيغَةَ -ing بَعْدَ الْأَفْعَالِ.', 'أُمَيِّزُ الْحَقَائِقَ مِنَ الْآرَاءِ، وَأَكْتُبُ مَقَالًا تَقْيِيمِيًّا.'],
      ['infinitives and gerunds', 'natural disasters', 'fact vs opinion'], ['predicting', 'expressing viewpoints'], ['safety awareness']),
    u(8, 2, 'Citizenship · الْمُوَاطَنَةُ', '1f91d', 49, 'What makes a good citizen?',
      ['أَقْرَأُ عَنِ الْمُوَاطَنَةِ، وَأُرَاجِعُ used to لِلْحَدِيثِ عَنْ عَادَاتٍ مَاضِيَةٍ.', 'أُقَدِّمُ مَعْلُومَاتٍ مِنْ مَلَفِّ حَقَائِقَ، وَأَكْتُبُ مَقَالًا مُتَرَابِطًا.'],
      ['used to + infinitive', 'verb–noun collocations', 'cohesion'], ['giving extended answers'], ['volunteering', 'belonging'])
  ];

  const L = [
    // ── Theme 1: Retail Therapy (12A)
    { u: 1, t: 'Reading: Shopping Then and Now', page: 2, ic: '1f4e6',
      read: { t: 'From the souq to the screen', p: ['For centuries, Omanis shopped in traditional souqs such as Muttrah Souq, where buyers and sellers bargained face to face. Later, supermarkets and large shopping malls appeared, offering air-conditioning, fixed prices and everything under one roof.', 'Today, more and more people shop online. With a few clicks, products arrive at the door. Online shopping is fast and convenient, but buyers cannot touch the goods, and they must protect their personal data. Skimming — reading quickly for the main idea — helps you compare many offers in a short time.'] },
      learn: ['Skimming = reading quickly for the main idea.', 'Souq → mall → online shop.', 'Online shopping: convenient, but protect your data.'],
      acts: [
        { k: 'match', t: 'Place → typical feature', pairs: [['traditional souq', 'bargaining face to face'], ['shopping mall', 'everything under one roof'], ['online shop', 'delivery to your door']] },
        { k: 'pick', t: 'Advantages of online shopping', items: [['⏰', 'saves time'], ['🏠', 'delivery to your home'], ['🔍', 'easy to compare prices']] }
      ],
      quiz: [
        ['Skimming means reading to find ___.', ['the main idea', 'every detail', 'new spelling'], 'Skill.'],
        ['In a traditional souq, buyers often ___.', ['bargain', 'click', 'scan codes'], 'Detail.'],
        ['A disadvantage of online shopping is that you cannot ___ the goods.', ['touch', 'buy', 'order'], 'Detail.'],
        ['Malls offer everything ___ one roof.', ['under', 'on', 'over'], 'Collocation.'],
        ['When shopping online you must protect your ___.', ['personal data', 'umbrella', 'souq'], 'Safety.'],
        ['Muttrah Souq is in ___.', ['Muscat', 'Salalah', 'Sur'], 'Oman.']
      ] },
    { u: 1, t: 'Grammar: Past Simple and Past Simple Passive', page: 5, ic: '1f4dd',
      read: { t: 'Who made it — or what was made?', p: ['We use the past simple active when the doer of the action is important: “A young Omani designed this app in 2020.” We use the past simple passive (was / were + past participle) when the action or the result is more important than the doer: “The app was designed in 2020.”', 'If we want to mention the doer in a passive sentence, we add “by”: “The first shopping mall in the city was opened by the governor.” Remember the irregular participles: make → made, sell → sold, buy → bought, build → built.'] },
      learn: ['Passive = was / were + past participle.', 'Use the passive when the action matters more than the doer.', 'Add “by” to mention the doer.'],
      acts: [
        { k: 'match', t: 'Verb → past participle', pairs: [['make', 'made'], ['sell', 'sold'], ['buy', 'bought'], ['build', 'built']] },
        { k: 'order', words: 1, t: 'Make a passive sentence', items: [['Order', 'The new mall|was opened|in 2019', 'The new mall was opened in 2019']] }
      ],
      quiz: [
        ['The dates ___ in Nizwa market yesterday.', ['were sold', 'was sold', 'sold'], 'Plural passive.'],
        ['The first computer mouse ___ in the 1960s.', ['was invented', 'invented', 'is invent'], 'Past passive.'],
        ['Past participle of “buy”:', ['bought', 'buyed', 'brought'], 'Irregular.'],
        ['“My brother bought a phone.” → A phone ___ by my brother.', ['was bought', 'were bought', 'is buying'], 'Transformation.'],
        ['We use the passive when ___ is more important.', ['the action', 'the doer', 'the time only'], 'Use.'],
        ['The shop ___ at 9 p.m. last night. (active)', ['closed', 'was closed by', 'were close'], 'Active past.']
      ] },
    { u: 1, t: 'Vocabulary: Shopping and Advertisements', page: 8, ic: '1f4b0',
      read: { t: 'Words that sell', p: ['Shoppers meet many useful words: a bargain is something cheap for its value, a discount is a reduction in price, a receipt proves you paid, and a refund is money given back. Customers compare brands and look for good quality.', 'Advertisements use persuasive language to make us buy: strong adjectives (amazing, unique, brand-new), imperatives (Buy now! Don’t miss out!), and promises (Guaranteed results!). A smart customer asks: Is this claim true? Do I really need it?'] },
      learn: ['bargain, discount, receipt, refund, brand.', 'Ads use adjectives, imperatives and promises.', 'Think critically before you buy.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['discount', 'a reduction in price'], ['receipt', 'paper that proves you paid'], ['refund', 'money given back'], ['bargain', 'something cheap for its value']] },
        { k: 'pick', t: 'Features of advertising language', items: [['✨', 'strong adjectives like “amazing”'], ['💬', 'imperatives like “Buy now!”'], ['🏆', 'promises like “Guaranteed!”']] }
      ],
      quiz: [
        ['Money given back to a customer is a ___.', ['refund', 'receipt', 'brand'], 'Vocabulary.'],
        ['“50% off” is a ___.', ['discount', 'refund', 'receipt'], 'Vocabulary.'],
        ['“Buy now!” is an example of an ___.', ['imperative', 'question', 'passive'], 'Ad language.'],
        ['Keep the ___ in case you want to return the item.', ['receipt', 'bargain', 'advert'], 'Vocabulary.'],
        ['A smart customer asks: Do I really ___ it?', ['need', 'sell', 'advertise'], 'Critical thinking.'],
        ['“Brand-new” and “unique” are persuasive ___.', ['adjectives', 'verbs', 'prepositions'], 'Word class.']
      ] },
    { u: 1, t: 'Listening & Speaking: Likes, Dislikes and Preferences', page: 11, ic: '1f5e3-fe0f',
      read: { t: 'I’d rather…', p: ['Before you listen, predict: look at the title and pictures and guess the words you will hear. This helps you understand faster.', 'To talk about likes and preferences we say: I love / I enjoy / I’m keen on + -ing (I enjoy browsing in bookshops). I can’t stand / I don’t mind + -ing. I prefer X to Y (I prefer shopping online to going to the mall). I’d rather + base verb (I’d rather buy local products).'] },
      learn: ['Predict before you listen.', 'enjoy / can’t stand / don’t mind + -ing.', 'prefer X to Y; I’d rather + base verb.'],
      acts: [
        { k: 'match', t: 'Start → correct ending', pairs: [['I prefer tea', 'to coffee.'], ['I’d rather', 'stay at home.'], ['I can’t stand', 'waiting in queues.'], ['I’m keen on', 'collecting stamps.']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'I prefer|shopping online|to going|to the mall', 'I prefer shopping online to going to the mall']] }
      ],
      quiz: [
        ['I’d rather ___ local products.', ['buy', 'buying', 'to buy'], 'Base verb.'],
        ['I can’t stand ___ in long queues.', ['waiting', 'wait', 'to waited'], '-ing.'],
        ['I prefer souqs ___ malls.', ['to', 'than', 'from'], 'prefer X to Y.'],
        ['Before listening, it is useful to ___.', ['predict the content', 'close your eyes', 'write the answers'], 'Strategy.'],
        ['“I don’t mind” means:', ['it is OK for me', 'I hate it', 'I love it very much'], 'Meaning.'],
        ['She enjoys ___ for gifts.', ['shopping', 'shop', 'to shops'], '-ing.']
      ] },
    { u: 1, t: 'Writing: An Evaluative Essay about an Advertisement', page: 14, ic: '270d-fe0f',
      read: { t: 'Is it a good advert?', p: ['An evaluative essay judges something using clear criteria. To evaluate an advertisement, ask: Who is the target audience? What is the main message? Which techniques are used (images, slogan, famous person, special offer)? Is it honest and effective?', 'Structure: an introduction that names the advert and gives your overall view; body paragraphs, each about one criterion with examples; a conclusion that sums up strengths and weaknesses and gives a final judgement. Useful phrases: “One strength is…”, “However,…”, “Overall, I believe…”.'] },
      learn: ['Evaluate with clear criteria.', 'Intro → body (one criterion each) → conclusion.', 'Use: One strength is… / However… / Overall…'],
      acts: [
        { k: 'order', words: 1, t: 'Order the parts of the essay', items: [['Order', 'introduction with overall view|paragraph on audience and message|paragraph on techniques|conclusion with final judgement', 'introduction with overall view paragraph on audience and message paragraph on techniques conclusion with final judgement']] },
        { k: 'draw', t: 'Choose an advert you know. Write 4 sentences evaluating it: audience, message, one strength, one weakness.' }
      ],
      quiz: [
        ['An evaluative essay ___ something using criteria.', ['judges', 'describes a holiday', 'tells a story'], 'Purpose.'],
        ['“However” introduces ___.', ['a contrasting idea', 'an example', 'the conclusion'], 'Linker.'],
        ['Each body paragraph should focus on ___.', ['one criterion', 'many unrelated ideas', 'the title only'], 'Structure.'],
        ['The final judgement goes in the ___.', ['conclusion', 'introduction only', 'title'], 'Structure.'],
        ['A slogan is ___.', ['a short memorable phrase', 'a long report', 'a price list'], 'Vocabulary.'],
        ['“Overall, I believe…” is used to ___.', ['give a final opinion', 'start an example', 'list items'], 'Phrase.']
      ] },
    // ── Theme 2: Starting University (12A)
    { u: 2, t: 'Reading: Reading Speed and University Life', page: 18, ic: '1f4da',
      read: { t: 'Read faster, understand more', p: ['At university, students read much more than at school. To calculate your reading speed, count the words in a text and divide by the minutes you took: 600 words in 3 minutes = 200 words per minute.', 'To read faster: do not read word by word but in groups of words; do not go back over every line; guess unknown words from context; and preview the title, headings and first sentences. To find specific information, scan for key words, numbers and names.'] },
      learn: ['Speed = words ÷ minutes.', 'Read in word groups, avoid going back.', 'Scan for key words, numbers and names.'],
      acts: [
        { k: 'pick', t: 'Strategies to read faster', items: [['👀', 'read in groups of words'], ['🔍', 'preview titles and headings'], ['🧩', 'guess words from context']] },
        { k: 'match', t: 'Words / minutes → speed', pairs: [['600 words / 3 min', '200 wpm'], ['500 words / 2 min', '250 wpm'], ['900 words / 3 min', '300 wpm']] }
      ],
      quiz: [
        ['A student reads 800 words in 4 minutes. Speed = ___ wpm.', ['200', '320', '400'], '800 ÷ 4.'],
        ['To find a date quickly in a text, you ___.', ['scan', 'read every word slowly', 'translate it'], 'Strategy.'],
        ['Reading word by word makes you ___.', ['slower', 'faster', 'more fluent'], 'Strategy.'],
        ['Previewing includes looking at ___.', ['titles and headings', 'the last page only', 'the price'], 'Strategy.'],
        ['University students usually read ___ than at school.', ['more', 'less', 'nothing'], 'Detail.'],
        ['“wpm” stands for words per ___.', ['minute', 'month', 'meeting'], 'Abbreviation.']
      ] },
    { u: 2, t: 'Grammar: The Past Perfect', page: 21, ic: '23f3',
      read: { t: 'Before that…', p: ['We use the past perfect (had + past participle) for an action that happened before another past action: “When I arrived at the lecture, it had already started.” The past simple shows the later action; the past perfect shows the earlier one.', 'The past perfect is also used in reported speech when the original verb was in the past simple: “I passed the exam,” she said. → She said that she had passed the exam. Common words: already, just, before, after, by the time.'] },
      learn: ['had + past participle = the earlier past action.', 'By the time / already / before / after.', 'Reported: “I passed” → she said she had passed.'],
      acts: [
        { k: 'match', t: 'First action → later action', pairs: [['The bus had left', 'when I reached the stop.'], ['I had studied hard', 'before I took the test.'], ['She had never flown', 'before her trip to Japan.']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'By the time|we arrived|the lecture|had started', 'By the time we arrived the lecture had started']] }
      ],
      quiz: [
        ['When I got home, my family ___ dinner.', ['had eaten', 'have eaten', 'eats'], 'Earlier action.'],
        ['“I finished the project,” he said. → He said he ___ the project.', ['had finished', 'has finished', 'finishes'], 'Reported speech.'],
        ['Past perfect form:', ['had + past participle', 'have + -ing', 'was + base verb'], 'Form.'],
        ['She ___ never ___ a university campus before last week.', ['had / visited', 'has / visit', 'did / visited'], 'Form.'],
        ['In “The class had begun when I came,” the earlier action is ___.', ['the class began', 'I came', 'both at once'], 'Meaning.'],
        ['___ the time he applied, the course was full.', ['By', 'In', 'On'], 'Expression.']
      ] },
    { u: 2, t: 'Vocabulary: University Words and Lexical Fields', page: 24, ic: '1f9e9',
      read: { t: 'The language of campus', p: ['New university students meet new words: a lecture (a talk to many students), a tutorial or seminar (a small discussion group), an assignment (a piece of work to hand in), a deadline (the last date), a campus (the university grounds), a faculty (a department such as Engineering), and a degree (e.g. a bachelor’s degree).', 'Grouping words into lexical fields helps you remember them: People (lecturer, professor, undergraduate), Places (library, hall of residence, laboratory), Activities (enrol, attend, submit, graduate).'] },
      learn: ['lecture, seminar, assignment, deadline, campus, faculty.', 'Group words: people / places / activities.', 'enrol → attend → submit → graduate.'],
      acts: [
        { k: 'match', t: 'Word → lexical field', fixed: ['people', 'places', 'activities'], pairs: [['lecturer', 'people'], ['undergraduate', 'people'], ['library', 'places'], ['laboratory', 'places'], ['submit', 'activities'], ['enrol', 'activities']] },
        { k: 'match', t: 'Word → meaning', pairs: [['deadline', 'the last date to hand in work'], ['seminar', 'a small discussion group'], ['campus', 'the university grounds']] }
      ],
      quiz: [
        ['A talk given to many students is a ___.', ['lecture', 'seminar', 'deadline'], 'Vocabulary.'],
        ['The last date to hand in work is the ___.', ['deadline', 'degree', 'faculty'], 'Vocabulary.'],
        ['To officially join a course is to ___.', ['enrol', 'graduate', 'submit'], 'Vocabulary.'],
        ['“Laboratory” belongs to the field of ___.', ['places', 'people', 'activities'], 'Lexical field.'],
        ['A department such as Medicine is a ___.', ['faculty', 'campus', 'tutorial'], 'Vocabulary.'],
        ['To complete your degree successfully is to ___.', ['graduate', 'enrol', 'attend'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Listening & Speaking: Describing Places and Asking for Clarification', page: 27, ic: '1f9ed',
      read: { t: 'Sorry, could you repeat that?', p: ['On a campus tour you need to understand directions and descriptions: “The library is opposite the main hall, next to the cafeteria.” Useful prepositions: opposite, next to, between, behind, in front of, at the end of.', 'When you don’t understand, ask politely for clarification: “Sorry, could you repeat that, please?”, “What do you mean by…?”, “Could you speak more slowly?”, “Do you mean that…?”. Checking understanding is a sign of a good listener, not a weak one.'] },
      learn: ['Prepositions: opposite, next to, between, behind.', 'Could you repeat that, please?', 'What do you mean by…? / Do you mean…?'],
      acts: [
        { k: 'match', t: 'Situation → clarification question', pairs: [['The speaker talks too fast.', 'Could you speak more slowly?'], ['You didn’t hear a word.', 'Sorry, could you repeat that?'], ['You don’t know a word.', 'What do you mean by “faculty”?']] },
        { k: 'pick', t: 'Polite ways to ask for clarification', items: [['🔁', 'Could you repeat that, please?'], ['❓', 'What do you mean by…?'], ['🐢', 'Could you speak more slowly?']] }
      ],
      quiz: [
        ['The bank is ___ the café and the bookshop.', ['between', 'opposite to', 'among of'], 'Preposition.'],
        ['A polite way to ask someone to say it again:', ['Could you repeat that, please?', 'What?', 'Say again now!'], 'Politeness.'],
        ['“Opposite” means ___.', ['facing, on the other side', 'inside', 'above'], 'Meaning.'],
        ['“Do you mean that…?” is used to ___.', ['check understanding', 'end a talk', 'disagree strongly'], 'Function.'],
        ['The library is ___ the end of the corridor.', ['at', 'on', 'in'], 'Preposition.'],
        ['Asking for clarification shows you are a ___ listener.', ['good', 'weak', 'rude'], 'Attitude.']
      ] },
    { u: 2, t: 'Writing: Planning, Punctuation and a Letter to a Teacher', page: 30, ic: '270d-fe0f',
      read: { t: 'Plan, write, check', p: ['Good writers plan before they write: brainstorm ideas, make notes in a mind map or list, then organise them into paragraphs. After writing, they check and edit — and it helps to ask a partner to read the draft and give feedback.', 'Check punctuation: a capital letter at the start of a sentence and for names; a full stop at the end; commas in lists and after linking words (However, …); an apostrophe for possession (the student’s book). A semi-formal letter to a teacher starts “Dear Mr / Ms …,” and ends “Yours sincerely,” followed by your name.'] },
      learn: ['Plan → write → edit (with a partner).', 'Capitals, full stops, commas, apostrophes.', 'Dear Mr / Ms … — Yours sincerely,'],
      acts: [
        { k: 'order', words: 1, t: 'Order the writing process', items: [['Order', 'brainstorm ideas|make notes|write the draft|peer edit|write the final copy', 'brainstorm ideas make notes write the draft peer edit write the final copy']] },
        { k: 'match', t: 'Punctuation → use', pairs: [['capital letter', 'start of a sentence and names'], ['comma', 'items in a list'], ['apostrophe', 'possession'], ['full stop', 'end of a sentence']] }
      ],
      quiz: [
        ['A letter to a teacher you know by name ends with ___.', ['Yours sincerely,', 'Love,', 'See ya!'], 'Letter.'],
        ['Which is correct?', ['the student’s book', 'the students book’s', 'the student book’s'], 'Apostrophe.'],
        ['The first step in writing is to ___.', ['brainstorm ideas', 'write the final copy', 'check spelling'], 'Process.'],
        ['After “However” we usually put a ___.', ['comma', 'full stop', 'question mark'], 'Punctuation.'],
        ['Names of cities need a ___.', ['capital letter', 'comma', 'small letter'], 'Capitals.'],
        ['A partner reading your draft is called ___.', ['peer editing', 'copying', 'brainstorming'], 'Process.']
      ] },
    // ── Theme 3: Tourism and Hospitality (12A)
    { u: 3, t: 'Reading: Jobs in Tourism and Hospitality', page: 34, ic: '1f5fa-fe0f',
      read: { t: 'Welcome to Oman', p: ['Tourism is a growing sector in Oman. Visitors come for the mountains of Jabal Akhdar, the desert of Sharqiyah Sands, the beaches, the forts and the khareef season in Salalah. This growth creates many jobs: hotel receptionists, tour guides, chefs, travel agents, event organisers and hotel managers.', 'Hospitality work needs special qualities: good communication skills, patience, a friendly smile, foreign languages, and the ability to solve problems quickly. Omani hospitality — welcoming guests with coffee and dates — is a strong cultural tradition that supports this industry. Pronouns such as it, they and this link ideas across sentences.'] },
      learn: ['Jobs: receptionist, tour guide, chef, travel agent.', 'Qualities: communication, patience, languages.', 'Pronouns (it, they, this) link ideas.'],
      acts: [
        { k: 'match', t: 'Job → main duty', pairs: [['receptionist', 'welcomes guests and checks them in'], ['tour guide', 'shows visitors places of interest'], ['chef', 'prepares food in a restaurant'], ['travel agent', 'books trips and tickets']] },
        { k: 'pick', t: 'Qualities needed in hospitality', items: [['😊', 'a friendly attitude'], ['🗣️', 'good communication skills'], ['🧠', 'quick problem solving']] }
      ],
      quiz: [
        ['A person who shows visitors around historic places is a ___.', ['tour guide', 'chef', 'pilot'], 'Jobs.'],
        ['The khareef season attracts visitors to ___.', ['Salalah', 'Sohar', 'Buraimi'], 'Oman.'],
        ['Hospitality workers need ___.', ['patience', 'anger', 'silence'], 'Qualities.'],
        ['In “Oman has many forts. They attract tourists,” “They” refers to ___.', ['forts', 'tourists', 'Oman'], 'Reference.'],
        ['Omani hospitality traditionally includes coffee and ___.', ['dates', 'pizza', 'popcorn'], 'Culture.'],
        ['A person who books trips and tickets is a ___.', ['travel agent', 'receptionist', 'chef'], 'Jobs.']
      ] },
    { u: 3, t: 'Grammar: The First Conditional', page: 37, ic: '1f500',
      read: { t: 'If it rains…', p: ['We use the first conditional for real and possible situations in the future: If + present simple, will + base verb. “If the weather is good, we will visit Wadi Shab.” The if-clause can come first (with a comma) or second (no comma): “We will visit Wadi Shab if the weather is good.”', 'We can also use unless (= if not): “Unless you book early, the hotel will be full.” Other modals are possible in the result clause: “If you visit Nizwa, you can see the fort.” Never use will in the if-clause: ✗ If it will rain…'] },
      learn: ['If + present simple, will + base verb.', 'Unless = if not.', 'No “will” after “if”.'],
      acts: [
        { k: 'match', t: 'Condition → result', pairs: [['If you book early,', 'you will get a cheaper room.'], ['If it rains,', 'the trip will be cancelled.'], ['Unless you hurry,', 'you will miss the bus.'], ['If you visit Nizwa,', 'you can see the fort.']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'If tourists come|the hotel|will be|full', 'If tourists come the hotel will be full']] }
      ],
      quiz: [
        ['If it ___ tomorrow, we will stay at the hotel.', ['rains', 'will rain', 'rained'], 'Present in if-clause.'],
        ['If you study hard, you ___ the exam.', ['will pass', 'passed', 'passing'], 'Result.'],
        ['“Unless” means ___.', ['if not', 'because', 'although'], 'Meaning.'],
        ['___ you leave now, you will be late.', ['Unless', 'If', 'When'], 'Unless.'],
        ['The first conditional talks about ___ future situations.', ['possible', 'impossible', 'past'], 'Use.'],
        ['Correct sentence:', ['If he calls, I will answer.', 'If he will call, I answer.', 'If he called, I will answer.'], 'Form.']
      ] },
    { u: 3, t: 'Vocabulary: The Language of Hotels and Travel', page: 40, ic: '1f3e0',
      read: { t: 'Checking in', p: ['Hotel words: a reservation or booking, to check in and check out, a single / double room, a suite, reception, room service, a key card, and an amenity (a useful facility like a pool or gym). Travel words: an itinerary (a plan of a journey), a package holiday, a destination, a guided tour and souvenirs.', 'Collocations — words that naturally go together — make your English sound natural: make a reservation, book a room, go sightseeing, take a tour, catch a flight, pack a suitcase.'] },
      learn: ['reservation, check in / out, suite, amenity.', 'itinerary, destination, package holiday.', 'Collocations: make a reservation, catch a flight.'],
      acts: [
        { k: 'match', t: 'Verb → noun (collocation)', pairs: [['make', 'a reservation'], ['catch', 'a flight'], ['go', 'sightseeing'], ['pack', 'a suitcase']] },
        { k: 'match', t: 'Word → meaning', pairs: [['itinerary', 'a plan of a journey'], ['amenity', 'a useful facility like a pool'], ['destination', 'the place you travel to']] }
      ],
      quiz: [
        ['A plan of a journey is an ___.', ['itinerary', 'amenity', 'invoice'], 'Vocabulary.'],
        ['You ___ a flight.', ['catch', 'make', 'do'], 'Collocation.'],
        ['When you arrive at a hotel, you ___.', ['check in', 'check out', 'check off'], 'Phrasal verb.'],
        ['A large hotel room with a sitting area is a ___.', ['suite', 'single', 'lobby'], 'Vocabulary.'],
        ['Things you buy to remember a trip are ___.', ['souvenirs', 'receipts', 'tickets'], 'Vocabulary.'],
        ['We went ___ in the old city.', ['sightseeing', 'reservation', 'itinerary'], 'Collocation.']
      ] },
    { u: 3, t: 'Listening & Speaking: Future Plans and Role Play', page: 43, ic: '1f3a4',
      read: { t: 'What are you going to do?', p: ['To talk about future plans we use be going to for decisions already made (I’m going to study hospitality management), the present continuous for fixed arrangements (I’m meeting the manager on Sunday), and will for quick decisions and predictions (I think I’ll apply).', 'In a hotel role play, the receptionist and guest use polite language: “Good evening, how may I help you?”, “I’d like to make a reservation, please.”, “Could I have your passport, please?”, “Enjoy your stay!” Role play improves oral fluency.'] },
      learn: ['going to = plan; present continuous = arrangement.', 'will = quick decision / prediction.', 'Polite hotel language: How may I help you?'],
      acts: [
        { k: 'order', words: 1, t: 'Order the hotel dialogue', items: [['Order', 'Good evening, how may I help you?|I’d like to check in, please.|Could I have your passport?|Here is your key card. Enjoy your stay!', 'Good evening, how may I help you? I’d like to check in, please. Could I have your passport? Here is your key card. Enjoy your stay!']] },
        { k: 'match', t: 'Sentence → future form', fixed: ['going to', 'present continuous', 'will'], pairs: [['I’m going to become a chef.', 'going to'], ['We’re flying to Salalah on Monday.', 'present continuous'], ['It’s hot. I’ll open the window.', 'will']] }
      ],
      quiz: [
        ['A plan you have already decided: “I ___ study tourism.”', ['am going to', 'will to', 'going'], 'going to.'],
        ['A fixed arrangement: “We ___ the manager at 10.”', ['are meeting', 'meet will', 'met'], 'Present continuous.'],
        ['A receptionist politely says: “How may I ___ you?”', ['help', 'helping', 'helped'], 'Politeness.'],
        ['A quick decision: “The phone is ringing. I ___ answer it.”', ['’ll', '’m going to', 'am answering'], 'will.'],
        ['Role play helps to improve ___.', ['oral fluency', 'handwriting', 'spelling only'], 'Purpose.'],
        ['“Enjoy your ___!” is said to a hotel guest.', ['stay', 'stays', 'staying'], 'Phrase.']
      ] },
    { u: 3, t: 'Writing: A Narrative Essay', page: 46, ic: '270d-fe0f',
      read: { t: 'Tell a good story', p: ['A narrative essay tells a story, often a personal experience such as “An unforgettable trip”. It has an introduction that sets the scene (who, where, when), a body that describes the events in order and builds to a climax (the most exciting or difficult moment), and a conclusion that tells how it ended and what you learnt.', 'Use past tenses, time sequencers (first, then, after that, suddenly, finally), descriptive adjectives and feelings. Direct speech can make a story lively: “Look out!” shouted the guide.'] },
      learn: ['Setting → events → climax → ending.', 'Sequencers: first, then, suddenly, finally.', 'Describe feelings; use past tenses.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the story parts', items: [['Order', 'setting the scene|first events|the climax|the ending and lesson', 'setting the scene first events the climax the ending and lesson']] },
        { k: 'draw', t: 'Write the opening paragraph of a story called “A Night in the Desert”. Say who, where and when.' }
      ],
      quiz: [
        ['The most exciting moment of a story is the ___.', ['climax', 'title', 'introduction'], 'Structure.'],
        ['Narrative essays are usually written in ___ tenses.', ['past', 'future', 'imperative'], 'Tense.'],
        ['“Suddenly” is a ___.', ['time sequencer', 'noun', 'pronoun'], 'Linker.'],
        ['The introduction of a narrative sets the ___.', ['scene', 'conclusion', 'price'], 'Structure.'],
        ['The conclusion often tells ___.', ['what you learnt', 'a new story', 'the title again only'], 'Structure.'],
        ['Direct speech makes a story more ___.', ['lively', 'boring', 'formal'], 'Style.']
      ] },
    // ── Theme 4: Travel and Transport (12A)
    { u: 4, t: 'Reading: Transport of the Future', page: 50, ic: '1f697',
      read: { t: 'Driverless and electric', p: ['Transport is changing fast. Electric cars produce no exhaust fumes, driverless cars use sensors and artificial intelligence, high-speed trains connect cities, and drones are already delivering small parcels in some countries.', 'These changes bring benefits — less pollution, fewer accidents caused by human error, and faster journeys — but also questions: Who is responsible if a driverless car crashes? What will happen to drivers’ jobs? Timed reading practice — reading a text within a fixed time — builds fluency for such articles.'] },
      learn: ['Electric, driverless, high-speed, drones.', 'Benefits: less pollution, fewer accidents.', 'Timed reading builds fluency.'],
      acts: [
        { k: 'match', t: 'Transport → feature', pairs: [['electric car', 'no exhaust fumes'], ['driverless car', 'uses sensors and AI'], ['drone', 'delivers small parcels by air'], ['high-speed train', 'connects cities quickly']] },
        { k: 'pick', t: 'Possible benefits of future transport', items: [['🌿', 'less pollution'], ['🏥', 'fewer accidents'], ['⏱️', 'faster journeys']] }
      ],
      quiz: [
        ['Electric cars produce no ___.', ['exhaust fumes', 'noise at all', 'light'], 'Detail.'],
        ['Driverless cars use sensors and ___.', ['artificial intelligence', 'horses', 'sails'], 'Detail.'],
        ['A question raised by driverless cars is ___.', ['who is responsible for a crash', 'how to feed horses', 'where to buy petrol'], 'Inference.'],
        ['Small parcels can be delivered by ___.', ['drones', 'ships only', 'trains only'], 'Detail.'],
        ['Timed reading practice improves ___.', ['fluency', 'handwriting', 'drawing'], 'Skill.'],
        ['Fewer accidents may happen because there is less ___.', ['human error', 'technology', 'road'], 'Detail.']
      ] },
    { u: 4, t: 'Grammar: Present Perfect, Present Perfect Continuous, For and Since', page: 53, ic: '23f3',
      read: { t: 'How long have you been driving?', p: ['The present perfect (have / has + past participle) connects the past and the present: experiences (I have visited Dubai), recent results (The bus has arrived), and unfinished states (She has lived in Sur for ten years).', 'The present perfect continuous (have / has been + -ing) stresses the duration of an activity that is still going on or has just stopped: “I have been waiting for the bus for 20 minutes.” Use for + a period (for two hours, for a week) and since + a starting point (since 8 o’clock, since 2020).'] },
      learn: ['have / has + past participle.', 'have / has been + -ing for duration.', 'for + period; since + starting point.'],
      acts: [
        { k: 'match', t: 'Time expression → for or since?', fixed: ['for', 'since'], pairs: [['three years', 'for'], ['2019', 'since'], ['a long time', 'for'], ['last Monday', 'since'], ['two hours', 'for'], ['I was a child', 'since']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'She has been|driving|since|six o’clock', 'She has been driving since six o’clock']] }
      ],
      quiz: [
        ['I have lived in Muscat ___ 2015.', ['since', 'for', 'from'], 'since + point.'],
        ['They have been travelling ___ ten hours.', ['for', 'since', 'during'], 'for + period.'],
        ['She ___ the train three times this week.', ['has missed', 'have missed', 'missing'], 'Present perfect.'],
        ['I’m tired. I ___ for the bus all morning.', ['have been waiting', 'waited', 'am wait'], 'Duration.'],
        ['Present perfect continuous form:', ['have / has been + -ing', 'had + -ing', 'will be + past participle'], 'Form.'],
        ['___ you ever ___ on a high-speed train?', ['Have / travelled', 'Did / travelled', 'Has / travel'], 'Experience.']
      ] },
    { u: 4, t: 'Vocabulary: Road Safety and Word Forms', page: 56, ic: '26a0-fe0f',
      read: { t: 'Safe roads for everyone', p: ['Road safety words: a seat belt, a speed limit, a speed camera, a pedestrian (a person walking), a zebra crossing, a roundabout, a traffic jam, a collision, and reckless driving. Oman runs campaigns to reduce accidents caused by speeding and using mobile phones while driving.', 'Knowing the part of speech of a word helps you understand and use it: safe (adjective) → safety (noun) → safely (adverb); danger (noun) → dangerous (adjective) → endanger (verb); careful → carefully → care.'] },
      learn: ['seat belt, speed limit, pedestrian, roundabout.', 'safe → safety → safely.', 'danger → dangerous → endanger.'],
      acts: [
        { k: 'match', t: 'Word → part of speech', fixed: ['noun', 'adjective', 'adverb'], pairs: [['safety', 'noun'], ['safe', 'adjective'], ['safely', 'adverb'], ['danger', 'noun'], ['careful', 'adjective'], ['carefully', 'adverb']] },
        { k: 'pick', t: 'Rules for safe driving', items: [['🚫', 'never use a phone while driving'], ['🔑', 'always wear a seat belt'], ['🐢', 'respect the speed limit']] }
      ],
      quiz: [
        ['A person walking in the street is a ___.', ['pedestrian', 'passenger', 'pilot'], 'Vocabulary.'],
        ['Drive ___! (adverb)', ['carefully', 'careful', 'care'], 'Word form.'],
        ['Road ___ is everyone’s responsibility. (noun)', ['safety', 'safe', 'safely'], 'Word form.'],
        ['Speeding is ___. (adjective)', ['dangerous', 'danger', 'endanger'], 'Word form.'],
        ['A long line of cars that cannot move is a ___.', ['traffic jam', 'roundabout', 'speed camera'], 'Vocabulary.'],
        ['The maximum speed allowed is the ___.', ['speed limit', 'seat belt', 'collision'], 'Vocabulary.']
      ] },
    { u: 4, t: 'Listening & Speaking: Describing Trends and How Things Work', page: 59, ic: '1f4c8',
      read: { t: 'Up, down and steady', p: ['To describe trends in graphs we use verbs and nouns: rise / increase / go up, fall / decrease / drop, remain stable / stay the same, reach a peak. Adverbs describe the speed of change: sharply, dramatically, gradually, slightly. “The number of electric cars rose sharply between 2020 and 2024.”', 'To explain how something works, use sequencers and the present simple passive: “First, the battery is charged. Then, the electricity is sent to the motor. Finally, the wheels are turned.” To ask: “How does it work?” “What happens next?”'] },
      learn: ['rise / fall / remain stable / reach a peak.', 'sharply, gradually, slightly.', 'Explain processes with First / Then / Finally + passive.'],
      acts: [
        { k: 'match', t: 'Verb → opposite', pairs: [['rise', 'fall'], ['increase', 'decrease'], ['sharply', 'slightly']] },
        { k: 'order', words: 1, t: 'Order the explanation', items: [['Order', 'First, the battery is charged.|Then, power goes to the motor.|Finally, the wheels turn.', 'First, the battery is charged. Then, power goes to the motor. Finally, the wheels turn.']] }
      ],
      quiz: [
        ['A big, fast increase is described as rising ___.', ['sharply', 'slightly', 'steadily'], 'Adverb.'],
        ['When a number does not change, it ___.', ['remains stable', 'drops', 'peaks'], 'Trend.'],
        ['The opposite of “increase” is ___.', ['decrease', 'reach', 'rise'], 'Opposite.'],
        ['The highest point on a graph is the ___.', ['peak', 'drop', 'base'], 'Vocabulary.'],
        ['To ask about a process: “How ___ it work?”', ['does', 'do', 'is'], 'Question.'],
        ['“Gradually” means ___.', ['slowly, little by little', 'suddenly', 'never'], 'Meaning.']
      ] },
    { u: 4, t: 'Writing: An Informative Essay', page: 62, ic: '270d-fe0f',
      read: { t: 'Inform, don’t argue', p: ['An informative essay gives the reader facts and explanations about a topic, for example “Public Transport in Oman”. It does not try to persuade; it is objective and uses facts, figures and examples.', 'Structure: an introduction with a general statement and a thesis; body paragraphs, each with a topic sentence and supporting details; and a conclusion that summarises the main points. Conjunctions link ideas: and, but, because, so, although, while, in addition, for example.'] },
      learn: ['Informative = objective facts and explanations.', 'Topic sentence + supporting details.', 'Conjunctions: because, although, in addition.'],
      acts: [
        { k: 'match', t: 'Conjunction → function', pairs: [['because', 'giving a reason'], ['although', 'showing contrast'], ['in addition', 'adding information'], ['for example', 'giving an example']] },
        { k: 'draw', t: 'Write a topic sentence and two supporting details for a paragraph about buses in Oman.' }
      ],
      quiz: [
        ['An informative essay is ___.', ['objective', 'a personal story', 'a poem'], 'Purpose.'],
        ['The first sentence of a body paragraph is the ___.', ['topic sentence', 'conclusion', 'title'], 'Structure.'],
        ['“Although” shows ___.', ['contrast', 'result', 'time'], 'Conjunction.'],
        ['Many people use buses ___ they are cheap.', ['because', 'although', 'but'], 'Reason.'],
        ['The conclusion of an informative essay ___.', ['summarises the main points', 'adds new topics', 'tells a joke'], 'Structure.'],
        ['Informative essays are supported by ___.', ['facts and figures', 'feelings only', 'rumours'], 'Support.']
      ] },
    // ── Theme 1: News and the Media (12B)
    { u: 5, t: 'Reading: How News Is Made', page: 2, ic: '1f50a',
      read: { t: 'From event to headline', p: ['News reaches us through newspapers, television, radio, websites and social media. A news story answers the 5 Ws and H: Who? What? Where? When? Why? How? The most important facts come first, in the lead paragraph, and less important details follow — this is called the inverted pyramid.', 'Headlines are short and use special language: present simple for past events (“Oman Wins Cup”), infinitives for the future (“Minister to Open New Hospital”), and no articles. Readers should check the source of a story, because false news spreads quickly online.'] },
      learn: ['5 Ws and H.', 'Inverted pyramid: most important facts first.', 'Headlines: present simple, to + verb, no articles.'],
      acts: [
        { k: 'match', t: 'Headline → meaning', pairs: [['Oman Wins Cup', 'Oman won the cup.'], ['Minister to Open Hospital', 'The minister will open a hospital.'], ['Storm Hits Coast', 'A storm hit the coast.']] },
        { k: 'pick', t: 'Questions a news story answers', items: [['❓', 'Who? and What?'], ['🗺️', 'Where? and When?'], ['🔍', 'Why? and How?']] }
      ],
      quiz: [
        ['In the inverted pyramid, the most important facts come ___.', ['first', 'last', 'in the middle'], 'Structure.'],
        ['“President to Visit Muscat” refers to the ___.', ['future', 'past', 'present habit'], 'Headline grammar.'],
        ['Headlines usually leave out ___.', ['articles', 'nouns', 'verbs'], 'Headline style.'],
        ['The first paragraph of a news story is the ___.', ['lead', 'conclusion', 'caption'], 'Vocabulary.'],
        ['Before sharing news online, you should ___.', ['check the source', 'add rumours', 'change the facts'], 'Media literacy.'],
        ['“Storm Hits Coast” describes an event that ___.', ['happened in the past', 'will happen next year', 'never happens'], 'Headline grammar.']
      ] },
    { u: 5, t: 'Grammar: Reported Speech', page: 5, ic: '1f4ac',
      read: { t: 'He said that…', p: ['When we report what someone said, we often move the tense one step back: present simple → past simple (“I work here.” → He said he worked there.), present continuous → past continuous, past simple / present perfect → past perfect, will → would, can → could.', 'Pronouns and time words change too: today → that day, tomorrow → the next day, yesterday → the day before, here → there. Reported questions use statement word order: “Where do you live?” → She asked me where I lived. Reported commands use to + verb: “Sit down.” → He told me to sit down.'] },
      learn: ['Tense back-shift: will → would, can → could.', 'tomorrow → the next day; here → there.', 'Questions: statement order; commands: told + to.'],
      acts: [
        { k: 'match', t: 'Direct → reported', pairs: [['will', 'would'], ['can', 'could'], ['tomorrow', 'the next day'], ['yesterday', 'the day before']] },
        { k: 'order', words: 1, t: 'Report the question “Where do you work?”', items: [['Order', 'She asked me|where|I worked', 'She asked me where I worked']] }
      ],
      quiz: [
        ['“I am tired.” → He said he ___ tired.', ['was', 'is', 'has been'], 'Back-shift.'],
        ['“I will call you.” → She said she ___ call me.', ['would', 'will', 'can'], 'will → would.'],
        ['“Close the door.” → He told me ___ the door.', ['to close', 'close', 'closing'], 'Command.'],
        ['“Where is the station?” → He asked where the station ___.', ['was', 'is it', 'was it'], 'Question order.'],
        ['“tomorrow” in reported speech becomes ___.', ['the next day', 'yesterday', 'today'], 'Time words.'],
        ['“I saw the match.” → She said she ___ the match.', ['had seen', 'has seen', 'sees'], 'Past → past perfect.']
      ] },
    { u: 5, t: 'Vocabulary: Media Jobs and Adjectives', page: 8, ic: '1f3a4',
      read: { t: 'Who makes the news?', p: ['Many people work in the media: a journalist or reporter collects and writes news, an editor checks and chooses stories, a presenter or newsreader introduces programmes, a camera operator films events, a photographer takes pictures, and a correspondent reports from another region or country.', 'A wide range of adjectives makes writing more precise: instead of “very big” say huge or enormous; instead of “very bad” say terrible or awful; instead of “very interesting” say fascinating. News reports, however, prefer neutral adjectives to stay objective.'] },
      learn: ['journalist, editor, presenter, correspondent.', 'very big → huge; very bad → terrible.', 'News reports use neutral language.'],
      acts: [
        { k: 'match', t: 'Media job → task', pairs: [['editor', 'checks and chooses stories'], ['correspondent', 'reports from another country'], ['presenter', 'introduces a programme'], ['camera operator', 'films events']] },
        { k: 'match', t: 'very + adjective → strong adjective', pairs: [['very big', 'enormous'], ['very bad', 'terrible'], ['very interesting', 'fascinating'], ['very tired', 'exhausted']] }
      ],
      quiz: [
        ['A person who reports news from another country is a ___.', ['correspondent', 'presenter', 'editor'], 'Jobs.'],
        ['“very tired” = ___', ['exhausted', 'excited', 'enormous'], 'Strong adjective.'],
        ['The person who checks and chooses stories is the ___.', ['editor', 'reader', 'camera operator'], 'Jobs.'],
        ['News reports should use ___ language.', ['neutral', 'emotional', 'rude'], 'Style.'],
        ['“very big” = ___', ['huge', 'tiny', 'awful'], 'Strong adjective.'],
        ['A person who takes pictures for a newspaper is a ___.', ['photographer', 'presenter', 'editor'], 'Jobs.']
      ] },
    { u: 5, t: 'Listening & Speaking: Interrupting Politely and a News Report', page: 11, ic: '1f5e3-fe0f',
      read: { t: 'Sorry to interrupt, but…', p: ['In discussions we sometimes need to interrupt. Polite ways: “Sorry to interrupt, but…”, “Can I just say something?”, “Excuse me, may I add…?”. To block an interruption: “Just a moment, let me finish.”, “Hold on, I haven’t finished.”. To allow it: “Yes, go ahead.”, “Sure, what do you think?”.', 'When you present a news report, start with a greeting and the headline, give the key facts (5 Ws), add a quote or detail, and close: “That’s all for today. Thank you for watching.” Speak clearly and look at your audience.'] },
      learn: ['Interrupt: Sorry to interrupt, but…', 'Block: Just a moment, let me finish.', 'Allow: Yes, go ahead.'],
      acts: [
        { k: 'match', t: 'Phrase → function', fixed: ['interrupting', 'blocking', 'allowing'], pairs: [['Sorry to interrupt, but…', 'interrupting'], ['Can I just say something?', 'interrupting'], ['Hold on, I haven’t finished.', 'blocking'], ['Just a moment, let me finish.', 'blocking'], ['Yes, go ahead.', 'allowing'], ['Sure, what do you think?', 'allowing']] },
        { k: 'order', words: 1, t: 'Order a news report', items: [['Order', 'greeting and headline|key facts|a quote or detail|closing words', 'greeting and headline key facts a quote or detail closing words']] }
      ],
      quiz: [
        ['A polite way to interrupt:', ['Sorry to interrupt, but…', 'Stop talking!', 'Be quiet.'], 'Politeness.'],
        ['“Hold on, I haven’t finished” is used to ___ an interruption.', ['block', 'allow', 'start'], 'Function.'],
        ['“Yes, go ahead” means you ___ the interruption.', ['allow', 'block', 'ignore'], 'Function.'],
        ['A news report usually begins with ___.', ['a greeting and the headline', 'the closing words', 'a joke'], 'Structure.'],
        ['When presenting, you should ___.', ['look at your audience', 'read silently', 'turn your back'], 'Presenting.'],
        ['“Can I just say something?” is used to ___.', ['interrupt politely', 'end a call', 'refuse'], 'Function.']
      ] },
    { u: 5, t: 'Writing: A Narrative from Pictures', page: 14, ic: '270d-fe0f',
      read: { t: 'Pictures tell a story', p: ['Sometimes you write a story from a series of pictures. First, look at all the pictures and decide what happens in each one. Then think about the characters’ feelings and what links the pictures together.', 'Write one or two paragraphs per picture, using past tenses and sequencers (At first, Soon, Meanwhile, Later, In the end). Add details the pictures do not show: sounds, thoughts, short dialogue. Finish with an ending that resolves the problem.'] },
      learn: ['Study all pictures before writing.', 'Sequencers: At first, Meanwhile, In the end.', 'Add feelings, sounds and dialogue.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the steps', items: [['Order', 'look at all the pictures|decide what happens in each|write with sequencers|add feelings and dialogue|check your work', 'look at all the pictures decide what happens in each write with sequencers add feelings and dialogue check your work']] },
        { k: 'draw', t: 'Draw three simple pictures of a short story (e.g. a lost phone) and write one sentence under each.' }
      ],
      quiz: [
        ['Before writing a picture story, you should ___.', ['look at all the pictures', 'write the ending first only', 'ignore the pictures'], 'Strategy.'],
        ['“Meanwhile” means ___.', ['at the same time', 'at the end', 'never'], 'Sequencer.'],
        ['Picture stories are usually written in ___ tenses.', ['past', 'future', 'conditional'], 'Tense.'],
        ['Good stories include the characters’ ___.', ['feelings', 'phone numbers', 'addresses'], 'Detail.'],
        ['“In the end” introduces ___.', ['the ending', 'the beginning', 'an example'], 'Sequencer.'],
        ['The ending should ___ the problem.', ['resolve', 'repeat', 'hide'], 'Structure.']
      ] },
    // ── Theme 2: Work and Careers (12B)
    { u: 6, t: 'Reading: Jobs, Charts and Job Requirements', page: 18, ic: '1f4cb',
      read: { t: 'Reading a job chart', p: ['Charts and tables give information quickly: the most popular careers, salaries, or the qualifications required. When reading a chart, look at the title, the labels and the units first, then find the highest and lowest values and compare.', 'Job requirements describe what employers want: qualifications (a degree or diploma), experience, skills (computer skills, teamwork, languages) and personal qualities (punctual, reliable, organised). Interview tips: research the company, dress smartly, arrive early, make eye contact and prepare questions to ask.'] },
      learn: ['Read title, labels and units first.', 'Requirements: qualifications, experience, skills, qualities.', 'Interview: research, arrive early, eye contact.'],
      acts: [
        { k: 'pick', t: 'Good interview tips', items: [['🔍', 'research the company'], ['⏰', 'arrive early'], ['👕', 'dress smartly']] },
        { k: 'match', t: 'Requirement → type', fixed: ['qualification', 'skill', 'personal quality'], pairs: [['a degree in engineering', 'qualification'], ['a diploma in nursing', 'qualification'], ['good computer skills', 'skill'], ['speaking English fluently', 'skill'], ['punctual', 'personal quality'], ['reliable', 'personal quality']] }
      ],
      quiz: [
        ['When reading a chart, first look at the ___.', ['title and labels', 'last number only', 'colours only'], 'Strategy.'],
        ['A person who is always on time is ___.', ['punctual', 'lazy', 'nervous'], 'Quality.'],
        ['A degree is a ___.', ['qualification', 'hobby', 'salary'], 'Vocabulary.'],
        ['In an interview, it is good to ___.', ['make eye contact', 'look at your phone', 'arrive late'], 'Tips.'],
        ['Before an interview, you should ___ the company.', ['research', 'ignore', 'criticise'], 'Tips.'],
        ['“Reliable” means ___.', ['can be trusted', 'often late', 'very funny'], 'Meaning.']
      ] },
    { u: 6, t: 'Grammar: Modals of Obligation, Necessity and Advice', page: 21, ic: '1f511',
      read: { t: 'Must, have to, should', p: ['We use must and have to for strong obligation: “Employees must wear safety helmets.” “I have to start work at 7.” Must often shows the speaker’s or a rule’s authority; have to often shows an external obligation. For no obligation we use don’t have to: “You don’t have to wear a tie.”', 'Mustn’t means it is forbidden: “You mustn’t use your phone during the exam.” Should / ought to give advice or show what is desirable: “You should prepare questions for the interview.” Need to shows necessity: “You need to bring your CV.”'] },
      learn: ['must / have to = obligation.', 'mustn’t = forbidden; don’t have to = not necessary.', 'should / ought to = advice; need to = necessity.'],
      acts: [
        { k: 'match', t: 'Sentence → meaning', pairs: [['You mustn’t smoke here.', 'It is forbidden.'], ['You don’t have to come early.', 'It is not necessary.'], ['You should rest.', 'It is good advice.'], ['You must wear a helmet.', 'It is a strong rule.']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'Applicants|need to|send|their CV', 'Applicants need to send their CV']] }
      ],
      quiz: [
        ['It is forbidden: “You ___ park here.”', ['mustn’t', 'don’t have to', 'should'], 'Prohibition.'],
        ['It is not necessary: “You ___ wear a uniform.”', ['don’t have to', 'mustn’t', 'must'], 'No obligation.'],
        ['Advice: “You ___ get some sleep before the interview.”', ['should', 'mustn’t', 'don’t have to'], 'Advice.'],
        ['“Ought to” is similar in meaning to ___.', ['should', 'mustn’t', 'can’t'], 'Meaning.'],
        ['Doctors ___ study for many years.', ['have to', 'mustn’t', 'don’t'], 'Obligation.'],
        ['She ___ to finish the report by Thursday.', ['needs', 'must', 'should'], 'Form.']
      ] },
    { u: 6, t: 'Vocabulary: Personality, Jobs and Suffixes', page: 24, ic: '1f9e0',
      read: { t: 'The right person for the job', p: ['Different jobs suit different personalities: a creative person may become a designer, a patient and caring person a nurse or teacher, an analytical person an engineer or accountant, an outgoing person a salesperson, and a decisive person a manager.', 'Suffixes change word class and meaning: -er / -or / -ist / -ian make people (teacher, actor, scientist, electrician); -ment / -tion / -ness / -ity make nouns (employment, application, kindness, creativity); -ful / -ive / -al / -able make adjectives (helpful, creative, professional, reliable).'] },
      learn: ['creative, patient, analytical, outgoing, decisive.', '-er / -or / -ist / -ian → people.', '-ment / -tion / -ness → nouns; -ful / -ive → adjectives.'],
      acts: [
        { k: 'match', t: 'Personality → suitable job', pairs: [['creative', 'designer'], ['caring and patient', 'nurse'], ['analytical', 'accountant'], ['outgoing', 'salesperson']] },
        { k: 'match', t: 'Word → word with suffix', pairs: [['employ', 'employment'], ['apply', 'application'], ['kind', 'kindness'], ['electric', 'electrician']] }
      ],
      quiz: [
        ['A person who is good with numbers and details is ___.', ['analytical', 'shy', 'careless'], 'Personality.'],
        ['The noun from “employ” is ___.', ['employment', 'employful', 'employive'], 'Suffix.'],
        ['The suffix -ist makes a ___.', ['person', 'adverb', 'verb'], 'Suffix.'],
        ['The adjective from “create” is ___.', ['creative', 'creatment', 'creatness'], 'Suffix.'],
        ['A person who fixes electrical problems is an ___.', ['electrician', 'electricment', 'electricful'], 'Suffix.'],
        ['An outgoing person enjoys ___.', ['meeting people', 'being alone always', 'sleeping'], 'Meaning.']
      ] },
    { u: 6, t: 'Listening & Speaking: Persuading and a Company Presentation', page: 27, ic: '1f4c8',
      read: { t: 'Convince me!', p: ['To persuade, give reasons and benefits and sound confident: “I really think we should…”, “Don’t you agree that…?”, “Imagine how much we could save!”, “It’s worth trying because…”. To urge someone: “You really must…”, “Please consider…”. To respond: “You’ve convinced me.” or “I’m still not sure.”', 'A group presentation about a company includes: what the company does, its history, its products or services, its workers and its future plans. Divide the parts, use visuals, rehearse, and keep to the time limit.'] },
      learn: ['Persuade: I really think we should…', 'Urge: You really must…', 'Presentation: products, history, plans; rehearse.'],
      acts: [
        { k: 'pick', t: 'Persuasive phrases', items: [['💬', 'Don’t you agree that…?'], ['💡', 'Imagine how much we could save!'], ['👍', 'It’s worth trying because…']] },
        { k: 'order', words: 1, t: 'Order the company presentation', items: [['Order', 'what the company does|its history|its products and services|its future plans', 'what the company does its history its products and services its future plans']] }
      ],
      quiz: [
        ['A persuasive phrase:', ['Don’t you agree that…?', 'I don’t care.', 'Whatever.'], 'Function.'],
        ['“You’ve convinced me” means ___.', ['I agree now', 'I still disagree', 'I didn’t listen'], 'Meaning.'],
        ['Before a presentation, it is important to ___.', ['rehearse', 'arrive late', 'skip the visuals'], 'Tips.'],
        ['To persuade, you should give ___.', ['reasons and benefits', 'only orders', 'no details'], 'Strategy.'],
        ['“I’m still not sure” shows the listener is ___.', ['not convinced yet', 'fully convinced', 'angry'], 'Meaning.'],
        ['A company presentation usually ends with its ___.', ['future plans', 'founding date only', 'address only'], 'Structure.']
      ] },
    { u: 6, t: 'Writing: A CV and a Covering Letter', page: 30, ic: '1f4c4',
      read: { t: 'Sell yourself on paper', p: ['A CV (curriculum vitae) lists your personal details, education, work experience, skills, interests and references. It should be short, clear and honest, usually with the most recent information first.', 'A covering letter goes with the CV. It is formal: “Dear Sir / Madam,” — it states the job you are applying for and where you saw it, explains briefly why you are suitable, and ends politely: “I look forward to hearing from you. Yours faithfully,”. Use formal language and no contractions.'] },
      learn: ['CV: details, education, experience, skills, references.', 'Covering letter: job, reason, suitability.', 'Dear Sir / Madam → Yours faithfully.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the covering letter', items: [['Order', 'Dear Sir or Madam|the job you are applying for|why you are suitable|I look forward to hearing from you|Yours faithfully', 'Dear Sir or Madam the job you are applying for why you are suitable I look forward to hearing from you Yours faithfully']] },
        { k: 'pick', t: 'Sections of a CV', items: [['🎓', 'education'], ['👜', 'work experience'], ['🧩', 'skills']] }
      ],
      quiz: [
        ['A letter that begins “Dear Sir / Madam” ends with ___.', ['Yours faithfully,', 'Yours sincerely,', 'Best wishes,'], 'Formal letter.'],
        ['CV stands for ___.', ['curriculum vitae', 'career vision', 'computer version'], 'Abbreviation.'],
        ['In a CV, information is usually ordered with the ___ first.', ['most recent', 'oldest', 'least important'], 'CV.'],
        ['A covering letter should use ___ language.', ['formal', 'slang', 'text-message'], 'Style.'],
        ['“I look forward to ___ from you.”', ['hearing', 'hear', 'heard'], 'Fixed phrase.'],
        ['A CV must be ___.', ['honest', 'very long', 'handwritten in pencil'], 'Quality.']
      ] },
    // ── Theme 3: Health and Safety (12B)
    { u: 7, t: 'Reading: Natural Disasters', page: 34, ic: '1f30a',
      read: { t: 'When nature strikes', p: ['Natural disasters include earthquakes, tsunamis, floods, cyclones (also called hurricanes or typhoons), volcanic eruptions, droughts and sandstorms. Oman has faced powerful cyclones such as Gonu in 2007 and Shaheen in 2021, which brought strong winds and heavy flooding.', 'Being prepared saves lives: follow official warnings, keep an emergency kit (water, torch, first-aid kit, documents), move to higher ground during floods, and never cross a flowing wadi. Predicting the content of a text from its title and pictures helps you read it more easily.'] },
      learn: ['earthquake, tsunami, flood, cyclone, drought.', 'Cyclones Gonu (2007) and Shaheen (2021).', 'Never cross a flowing wadi.'],
      acts: [
        { k: 'match', t: 'Disaster → description', pairs: [['tsunami', 'a huge sea wave'], ['drought', 'a long period without rain'], ['cyclone', 'a violent tropical storm'], ['earthquake', 'a sudden shaking of the ground']] },
        { k: 'pick', t: 'Items for an emergency kit', items: [['💧', 'drinking water'], ['💡', 'a torch'], ['💊', 'a first-aid kit']] }
      ],
      quiz: [
        ['A long period without rain is a ___.', ['drought', 'flood', 'tsunami'], 'Vocabulary.'],
        ['Cyclone Gonu hit Oman in ___.', ['2007', '2021', '1990'], 'Oman.'],
        ['During a flood you should ___.', ['move to higher ground', 'cross the wadi', 'go to the basement'], 'Safety.'],
        ['A huge wave caused by an undersea earthquake is a ___.', ['tsunami', 'sandstorm', 'drought'], 'Vocabulary.'],
        ['Before reading, you can predict the content from the ___.', ['title and pictures', 'page number', 'font size'], 'Strategy.'],
        ['You should always follow ___ warnings.', ['official', 'rumoured', 'old'], 'Safety.']
      ] },
    { u: 7, t: 'Grammar: Verbs Followed by Infinitives or Gerunds', page: 37, ic: '1f4dd',
      read: { t: 'Decide to go or enjoy going?', p: ['Some verbs are followed by to + infinitive: want, decide, hope, plan, agree, refuse, promise, learn, need, afford. “She decided to join a first-aid course.” Other verbs are followed by the -ing form (gerund): enjoy, avoid, finish, suggest, mind, keep, practise, consider, give up. “Doctors suggest walking every day.”', 'Gerunds are also used after prepositions: interested in learning, good at swimming, afraid of flying, instead of driving. Some verbs take both with little change in meaning: start, begin, like, love, prefer. Collocations like “take care of”, “stay healthy”, “do exercise” are useful in health topics.'] },
      learn: ['want / decide / hope + to + verb.', 'enjoy / avoid / suggest + -ing.', 'After prepositions: -ing (good at swimming).'],
      acts: [
        { k: 'match', t: 'Verb → pattern', fixed: ['to + infinitive', '-ing'], pairs: [['decide', 'to + infinitive'], ['hope', 'to + infinitive'], ['refuse', 'to + infinitive'], ['enjoy', '-ing'], ['avoid', '-ing'], ['suggest', '-ing']] },
        { k: 'order', words: 1, t: 'Order the sentence', items: [['Order', 'He gave up|eating|fast food|last year', 'He gave up eating fast food last year']] }
      ],
      quiz: [
        ['She avoids ___ sugary drinks.', ['drinking', 'to drink', 'drink'], 'avoid + -ing.'],
        ['I hope ___ a doctor one day.', ['to become', 'becoming', 'become'], 'hope + to.'],
        ['He is interested in ___ first aid.', ['learning', 'to learn', 'learn'], 'Preposition + -ing.'],
        ['They agreed ___ the safety rules.', ['to follow', 'following', 'follow'], 'agree + to.'],
        ['The doctor suggested ___ more water.', ['drinking', 'to drink', 'drunk'], 'suggest + -ing.'],
        ['Which verb is followed by -ing?', ['finish', 'want', 'promise'], 'Pattern.']
      ] },
    { u: 7, t: 'Vocabulary: Health, Safety and Verb–Noun Phrases', page: 40, ic: '1f48a',
      read: { t: 'Healthy habits', p: ['Health vocabulary: a balanced diet, nutrients, vitamins, fitness, obesity, an injury, symptoms, prevention, vaccination, and stress. A healthy lifestyle includes eating fruit and vegetables, exercising regularly, sleeping 7–9 hours and avoiding smoking.', 'Verb + noun phrases are common: take medicine, have a check-up, do exercise, keep fit, lose weight, give first aid, wear a helmet, follow instructions, prevent accidents, raise awareness.'] },
      learn: ['balanced diet, symptoms, prevention, obesity.', 'take medicine, do exercise, give first aid.', 'prevent accidents, raise awareness.'],
      acts: [
        { k: 'match', t: 'Verb → noun', pairs: [['give', 'first aid'], ['raise', 'awareness'], ['lose', 'weight'], ['wear', 'a helmet']] },
        { k: 'pick', t: 'Habits of a healthy lifestyle', items: [['🍎', 'eating fruit and vegetables'], ['🏃', 'exercising regularly'], ['🌙', 'sleeping 7–9 hours']] }
      ],
      quiz: [
        ['You ___ medicine when you are ill.', ['take', 'make', 'do'], 'Collocation.'],
        ['Signs of an illness are called ___.', ['symptoms', 'vitamins', 'injuries'], 'Vocabulary.'],
        ['A diet with the right amounts of all food groups is ___.', ['balanced', 'fast', 'heavy'], 'Collocation.'],
        ['A campaign to tell people about a problem aims to raise ___.', ['awareness', 'weight', 'medicine'], 'Collocation.'],
        ['Stopping something before it happens is ___.', ['prevention', 'injury', 'obesity'], 'Vocabulary.'],
        ['Adults should usually sleep about ___ hours.', ['7–9', '2–3', '12–14'], 'Detail.']
      ] },
    { u: 7, t: 'Listening & Speaking: Expressing Viewpoints', page: 43, ic: '1f4ac',
      read: { t: 'In my opinion…', p: ['To express a personal viewpoint: “In my opinion,…”, “I strongly believe that…”, “As far as I’m concerned,…”, “From my point of view,…”. To agree: “I couldn’t agree more.”, “That’s exactly what I think.” To disagree politely: “I see your point, but…”, “I’m not sure I agree.”', 'Give extended answers: state your view, give a reason, add an example, and conclude. “I believe schools should teach first aid, because accidents can happen anywhere. For example, a student once saved his friend from choking. So it is a vital skill.”'] },
      learn: ['In my opinion / I strongly believe that…', 'Agree: I couldn’t agree more.', 'Disagree politely: I see your point, but…'],
      acts: [
        { k: 'match', t: 'Phrase → function', fixed: ['giving an opinion', 'agreeing', 'disagreeing'], pairs: [['In my opinion,…', 'giving an opinion'], ['From my point of view,…', 'giving an opinion'], ['I couldn’t agree more.', 'agreeing'], ['That’s exactly what I think.', 'agreeing'], ['I see your point, but…', 'disagreeing'], ['I’m not sure I agree.', 'disagreeing']] },
        { k: 'order', words: 1, t: 'Order an extended answer', items: [['Order', 'state your view|give a reason|add an example|conclude', 'state your view give a reason add an example conclude']] }
      ],
      quiz: [
        ['“I couldn’t agree more” means ___.', ['I completely agree', 'I disagree', 'I don’t know'], 'Meaning.'],
        ['A polite way to disagree:', ['I see your point, but…', 'You are wrong!', 'That’s stupid.'], 'Politeness.'],
        ['An extended answer includes a view, a reason and an ___.', ['example', 'apology', 'insult'], 'Structure.'],
        ['“As far as I’m concerned” introduces ___.', ['a personal opinion', 'a fact from a book', 'a question'], 'Function.'],
        ['“I strongly believe that…” shows a ___ opinion.', ['firm', 'weak', 'neutral'], 'Meaning.'],
        ['After giving reasons and examples, you should ___.', ['conclude', 'start again', 'stop suddenly'], 'Structure.']
      ] },
    { u: 7, t: 'Writing: Facts, Opinions and an Evaluative Essay', page: 46, ic: '270d-fe0f',
      read: { t: 'Fact or opinion?', p: ['A fact can be proved true: “Smoking causes lung disease.” An opinion is a personal belief or feeling: “Fast food tastes better than home cooking.” Opinion signals include I think, I believe, best, worst, should, beautiful.', 'An evaluative essay — for example, “How effective are school health campaigns?” — weighs strengths and weaknesses using facts as evidence and gives a balanced final judgement. Use: “On the one hand,… On the other hand,…”, “The evidence suggests that…”, “To sum up,…”.'] },
      learn: ['Fact = can be proved; opinion = belief.', 'Opinion signals: I think, best, should.', 'On the one hand… On the other hand… To sum up…'],
      acts: [
        { k: 'match', t: 'Sentence → fact or opinion?', fixed: ['fact', 'opinion'], pairs: [['Water boils at 100 °C at sea level.', 'fact'], ['Oman has eleven governorates.', 'fact'], ['Exercise reduces the risk of heart disease.', 'fact'], ['Football is the best sport.', 'opinion'], ['I think hospitals should open gardens.', 'opinion'], ['Salads are boring.', 'opinion']] },
        { k: 'draw', t: 'Write one paragraph: “On the one hand… On the other hand…” about using mobile phones before sleep.' }
      ],
      quiz: [
        ['Which is a fact?', ['The human heart has four chambers.', 'Hospitals are scary.', 'Vegetables are delicious.'], 'Fact.'],
        ['Which word often signals an opinion?', ['best', 'measured', 'recorded'], 'Signal.'],
        ['An evaluative essay gives a ___ judgement.', ['balanced', 'one-sided', 'secret'], 'Purpose.'],
        ['“On the other hand” introduces ___.', ['a contrasting point', 'an example', 'a conclusion'], 'Linker.'],
        ['Evidence in an essay should be based on ___.', ['facts', 'rumours', 'guesses'], 'Support.'],
        ['“To sum up” begins the ___.', ['conclusion', 'introduction', 'title'], 'Structure.']
      ] },
    // ── Theme 4: Citizenship (12B)
    { u: 8, t: 'Reading: What Makes a Good Citizen?', page: 50, ic: '1f91d',
      read: { t: 'Rights and responsibilities', p: ['A citizen is a member of a country with rights (education, health care, safety, freedom of expression within the law) and responsibilities (obeying laws, paying fees and taxes, protecting public property, respecting others and serving the community).', 'Good citizens volunteer, vote when there are elections such as the Shura Council elections, protect the environment and represent their country well when travelling. Using context — the words around an unknown word — helps you guess its meaning without a dictionary.'] },
      learn: ['Rights: education, health care, safety.', 'Responsibilities: obey laws, protect public property.', 'Guess new words from context.'],
      acts: [
        { k: 'match', t: 'Item → right or responsibility?', fixed: ['right', 'responsibility'], pairs: [['free education', 'right'], ['health care', 'right'], ['safety', 'right'], ['obeying the law', 'responsibility'], ['protecting public property', 'responsibility'], ['respecting others', 'responsibility']] },
        { k: 'pick', t: 'Actions of a good citizen', items: [['🤝', 'volunteering in the community'], ['🌳', 'protecting the environment'], ['📥', 'voting in elections']] }
      ],
      quiz: [
        ['Obeying the law is a citizen’s ___.', ['responsibility', 'right', 'hobby'], 'Concept.'],
        ['Education is a citizen’s ___.', ['right', 'punishment', 'duty to pay'], 'Concept.'],
        ['Omanis vote in elections for the ___ Council.', ['Shura', 'Security', 'Student'], 'Oman.'],
        ['Guessing a word from the words around it is using ___.', ['context', 'a dictionary', 'translation'], 'Strategy.'],
        ['Helping the community without pay is ___.', ['volunteering', 'working overtime', 'shopping'], 'Vocabulary.'],
        ['Good citizens ___ public property.', ['protect', 'damage', 'ignore'], 'Values.']
      ] },
    { u: 8, t: 'Grammar: Used to + Infinitive', page: 53, ic: '23f3',
      read: { t: 'Life used to be different', p: ['We use used to + base verb for past habits and states that are no longer true: “People used to travel by camel.” “There used to be no electricity in many villages.” The negative is didn’t use to and the question is Did … use to …?: “Did your grandfather use to fish?”', 'Do not confuse used to (past habit) with be used to + -ing (be accustomed to): “I am used to getting up early.” To talk about present habits, use the present simple: “Now people travel by car.”'] },
      learn: ['used to + base verb = past habit, not now.', 'didn’t use to / Did … use to …?', 'be used to + -ing = accustomed to.'],
      acts: [
        { k: 'match', t: 'Then (used to) → now', pairs: [['People used to travel by camel.', 'Now they travel by car.'], ['Families used to get water from the falaj.', 'Now most homes have tap water.'], ['Letters used to take weeks.', 'Now messages arrive instantly.']] },
        { k: 'order', words: 1, t: 'Order the question', items: [['Order', 'Did|your grandmother|use to|weave baskets?', 'Did your grandmother use to weave baskets?']] }
      ],
      quiz: [
        ['My grandfather ___ sail to Zanzibar.', ['used to', 'use to', 'is used to'], 'Form.'],
        ['Negative: People ___ have mobile phones.', ['didn’t use to', 'didn’t used to', 'not used to'], 'Negative.'],
        ['“I am used to waking up early” means ___.', ['I am accustomed to it', 'I did it in the past only', 'I will do it'], 'Meaning.'],
        ['___ you use to play outside as a child?', ['Did', 'Do', 'Were'], 'Question.'],
        ['“Used to” describes habits that ___.', ['are no longer true', 'happen now', 'will happen'], 'Use.'],
        ['There ___ be a market here.', ['used to', 'uses to', 'is used to'], 'State.']
      ] },
    { u: 8, t: 'Vocabulary: The Language of Citizenship', page: 56, ic: '1f3db-fe0f',
      read: { t: 'Words for society', p: ['Useful citizenship vocabulary: community, society, nationality, identity, tolerance, equality, justice, the rule of law, a volunteer, a charity, a council, a constitution (in Oman, the Basic Statute of the State), a public service and civic duty.', 'Verb + noun collocations: obey the law, respect diversity, serve the community, raise funds, make a contribution, play a role, take responsibility, set an example.'] },
      learn: ['tolerance, equality, justice, rule of law.', 'Basic Statute of the State.', 'obey the law, serve the community, set an example.'],
      acts: [
        { k: 'match', t: 'Verb → noun', pairs: [['obey', 'the law'], ['raise', 'funds'], ['set', 'an example'], ['take', 'responsibility']] },
        { k: 'match', t: 'Word → meaning', pairs: [['tolerance', 'accepting people who are different'], ['equality', 'the same rights for everyone'], ['charity', 'an organisation that helps people in need']] }
      ],
      quiz: [
        ['Accepting people who are different is ___.', ['tolerance', 'justice', 'identity'], 'Vocabulary.'],
        ['You ___ an example to younger students.', ['set', 'make', 'do'], 'Collocation.'],
        ['An organisation that helps people in need is a ___.', ['charity', 'council', 'company'], 'Vocabulary.'],
        ['The same rights for everyone = ___', ['equality', 'nationality', 'community'], 'Vocabulary.'],
        ['Oman’s main constitutional document is the Basic ___ of the State.', ['Statute', 'Story', 'Station'], 'Oman.'],
        ['To collect money for a good cause is to raise ___.', ['funds', 'awareness only', 'laws'], 'Collocation.']
      ] },
    { u: 8, t: 'Listening & Speaking: Making Statements and Using a Fact File', page: 59, ic: '1f4ca',
      read: { t: 'Here are the facts', p: ['A fact file is a short summary of key information: name, location, dates, numbers and main features. When you present information from a fact file to a partner, turn notes into full sentences: “Founded: 1970” → “It was founded in 1970.”', 'Making clear statements: begin with a topic phrase (“I’d like to tell you about…”), use signposting (“Firstly…”, “Another point is…”, “Finally…”) and check understanding (“Is that clear?”). Predicting vocabulary before listening helps you follow a talk.'] },
      learn: ['Fact file = key facts in note form.', 'Turn notes into full sentences.', 'Signposting: Firstly / Another point is / Finally.'],
      acts: [
        { k: 'match', t: 'Note → full sentence', pairs: [['Founded: 1970', 'It was founded in 1970.'], ['Members: 50', 'It has 50 members.'], ['Location: Muscat', 'It is located in Muscat.']] },
        { k: 'order', words: 1, t: 'Order the talk', items: [['Order', 'I’d like to tell you about…|Firstly,…|Another point is…|Finally,…|Is that clear?', 'I’d like to tell you about… Firstly,… Another point is… Finally,… Is that clear?']] }
      ],
      quiz: [
        ['A short summary of key information is a ___.', ['fact file', 'novel', 'poem'], 'Vocabulary.'],
        ['“Firstly” and “Finally” are ___.', ['signposting words', 'nouns', 'questions'], 'Function.'],
        ['“Is that clear?” is used to ___.', ['check understanding', 'disagree', 'end rudely'], 'Function.'],
        ['“Founded: 1970” becomes “It ___ in 1970.”', ['was founded', 'founds', 'has found'], 'Passive.'],
        ['Before listening, it helps to predict the ___.', ['vocabulary', 'speaker’s age', 'room size'], 'Strategy.'],
        ['A good way to begin a talk:', ['I’d like to tell you about…', 'Whatever.', 'That’s all.'], 'Opening.']
      ] },
    { u: 8, t: 'Writing: Cohesion in an Essay', page: 62, ic: '270d-fe0f',
      read: { t: 'Making ideas stick together', p: ['Cohesion means the parts of a text are clearly linked. Strategies: linking words (furthermore, however, therefore, as a result), pronouns and reference words (this, these, it, they) to avoid repetition, synonyms (citizens → people → members of society), and repeating key words for emphasis.', 'Example: “Volunteering helps the community. It also builds young people’s skills. Furthermore, this experience can help them find jobs. Therefore, schools should encourage it.” Each sentence connects to the one before.'] },
      learn: ['Linkers: furthermore, however, therefore.', 'Reference words: it, this, they.', 'Synonyms avoid repetition.'],
      acts: [
        { k: 'match', t: 'Linker → function', pairs: [['furthermore', 'adding'], ['however', 'contrasting'], ['therefore', 'showing a result'], ['for instance', 'giving an example']] },
        { k: 'draw', t: 'Write four linked sentences about volunteering in your town, using “It”, “Furthermore” and “Therefore”.' }
      ],
      quiz: [
        ['Cohesion means the text is clearly ___.', ['linked', 'long', 'decorated'], 'Concept.'],
        ['“Therefore” shows ___.', ['a result', 'a contrast', 'an example'], 'Linker.'],
        ['Using “it” instead of repeating a noun avoids ___.', ['repetition', 'grammar', 'meaning'], 'Reference.'],
        ['“Furthermore” is used to ___ information.', ['add', 'contrast', 'end'], 'Linker.'],
        ['“Citizens → people → members of society” shows the use of ___.', ['synonyms', 'antonyms', 'prefixes'], 'Strategy.'],
        ['“However” introduces ___.', ['a contrast', 'a result', 'a list'], 'Linker.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(x => { BK[x.n] = x.bk; });
  L.forEach((l, i) => { const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1; l.id = 'g12-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i; });

  window.GradeData = window.GradeData || {};
  window.GradeData['g12/english'] = {
    grade: 12, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ',
    units: U, lessons: L,
    source: 'Engage with English — Coursebook 12A and 12B — Ministry of Education, Sultanate of Oman'
  };
})();
