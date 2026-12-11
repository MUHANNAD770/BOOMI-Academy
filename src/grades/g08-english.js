/* src/grades/g08-english.js — الصف الثامن · اللغة الإنجليزية «Team Together Oman 8A / 8B»
   المصدر: Class Book Oman 8A + Activity Book (الفصل الأول a)، وClass Book Oman 8B (الفصل الثاني b، من نسخة مرفوعة على oman-school.com) — وزارة التعليم، سلطنة عُمان.
   ملاحظات النقل: tools/grades/g08/english/notes.md
   المعرّف = g08-en-<رمز الكتاب>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'Our planet · كَوْكَبُنَا', ic: '1f30d', page: 10,
      ask: 'Why is the weather changing? What can we do to protect our planet?',
      goals: ['أُرَاجِعُ أَدَوَاتِ الِاسْتِفْهَامِ: Where, How many, When, Who, What, Why.', 'أُسَمِّي مُفْرَدَاتِ الْبِيئَةِ وَالطَّقْسِ الْمُتَطَرِّفِ.', 'أَسْتَخْدِمُ أَفْعَالَ الْإِلْزَامِ: should, must, need to, mustn’t, needn’t.', 'أَنْقُلُ الْأَسْئِلَةَ وَالْأَوَامِرَ بِالْكَلَامِ الْمَنْقُولِ، وَأُقَدِّمُ النَّصِيحَةَ، وَأَكْتُبُ تَقْرِيرًا عَنِ اسْتِبَانَةٍ.'],
      concepts: ['the environment', 'extreme weather', 'modal verbs of obligation', 'reported questions and commands', 'silent letters'],
      skills: ['reading a report', 'giving advice', 'writing a survey report'],
      values: ['Protect the environment · أَحْمِي الْبِيئَةَ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Adventure sports · رِيَاضَاتُ الْمُغَامَرَةِ', ic: '1f3d4-fe0f', page: 40,
      ask: 'Which exciting sport would you like to try? Is it safe?',
      goals: ['أُسَمِّي رِيَاضَاتِ الْمُغَامَرَةِ: rock climbing, caving, abseiling, paragliding…', 'أَسْتَخْدِمُ الضَّمَائِرَ الِانْعِكَاسِيَّةَ: myself, yourself, themselves…', 'أُسَمِّي مُفْرَدَاتِ الْجُغْرَافِيَا، وَأَسْتَخْدِمُ الْمَاضِيَ التَّامَّ: had + past participle.', 'أَسْأَلُ عَمَّا يُفَضِّلُهُ الْآخَرُونَ بِـ would rather، وَأَكْتُبُ كُتَيِّبًا تَعْرِيفِيًّا.'],
      concepts: ['extreme sports', 'reflexive pronouns', 'geography words', 'past perfect', 'sentence stress'],
      skills: ['reading a brochure', 'saying what you prefer', 'writing a brochure'],
      values: ['Safety first · السَّلَامَةُ أَوَّلًا'] },
    { n: 3, sem: 1, bk: 'a', t: 'Spend or save? · أُنْفِقُ أَمْ أَدَّخِرُ؟', ic: '1f6cd-fe0f', page: 66,
      ask: 'Do you prefer to spend your money or to save it? Why?',
      goals: ['أُسَمِّي مُفْرَدَاتِ التَّسَوُّقِ: receipt, refund, queue, till, second-hand…', 'أُرَاجِعُ الْجُمْلَةَ الشَّرْطِيَّةَ الصِّفْرِيَّةَ وَالْأُولَى.', 'أَسْتَخْدِمُ الشَّرْطِيَّةَ الثَّانِيَةَ لِلْمَوَاقِفِ الْخَيَالِيَّةِ: If I could…, I’d….', 'أُقَدِّمُ شَكْوَى بِأَدَبٍ، وَأَكْتُبُ رَدًّا عَلَى رِسَالَةٍ إِلِكْتِرُونِيَّةٍ غَيْرِ رَسْمِيَّةٍ.'],
      concepts: ['shopping', 'zero and first conditionals', 'imaginary situations', 'second conditional', 'large numbers', 'cause and effect'],
      skills: ['reading an informal email', 'making a complaint', 'writing an email reply', 'explaining cause and effect'],
      values: ['Spend wisely · أُنْفِقُ بِحِكْمَةٍ'] },
    { n: 4, sem: 2, bk: 'b', t: 'Let’s talk! · هَيَّا نَتَحَدَّثُ', ic: '1f4ac', page: 10,
      ask: 'What is the best way to communicate with your friends?',
      goals: ['أُسَمِّي طُرُقَ التَّوَاصُلِ وَالْمَشَاعِرَ: send a text message, listen to a podcast; embarrassed, jealous, curious, proud.', 'أُقَارِنُ بِـ as … as وَ not as … as.', 'أَسْتَخْدِمُ أَسْئِلَةَ التَّأْكِيدِ (question tags).', 'أَكْتُبُ مَقَالًا يُعَبِّرُ عَنْ رَأْيِي.'],
      concepts: ['communication', 'feelings', '(not) as … as', 'question tags', 'opinion essay'],
      skills: ['reading an opinion essay', 'talking about feelings', 'writing an opinion essay'],
      values: ['Keep your promises · أَفِي بِوَعْدِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'Inventions · الِاخْتِرَاعَاتُ', ic: '1f4a1', page: 36,
      ask: 'Which invention do you think changed the world the most?',
      goals: ['أُسَمِّي الِاخْتِرَاعَاتِ وَكَلِمَاتِ الصِّحَّةِ وَالطِّبِّ: light bulb, steam engine, vaccination; get a prescription, have an X-ray.', 'أَسْتَخْدِمُ ضَمَائِرَ الْوَصْلِ: who, which, that, where.', 'أَسْأَلُ بِأَدَبٍ بِالْأَسْئِلَةِ الْمُضَمَّنَةِ: Can you tell me …? Do you know if …?', 'أَكْتُبُ قِصَّةً عَنْ حَدَثٍ مُثِيرٍ.'],
      concepts: ['inventions', 'health and medicine', 'relative pronouns', 'embedded questions'],
      skills: ['reading a story about a time capsule', 'talking about inventors', 'writing a story'],
      values: ['Respect scientists and doctors · أُقَدِّرُ الْعُلَمَاءَ وَالْأَطِبَّاءَ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Celebrating learning · نَحْتَفِلُ بِالتَّعَلُّمِ', ic: '1f3c6', page: 62,
      ask: 'How does your school celebrate the end of the year?',
      goals: ['أُسَمِّي كَلِمَاتِ الدِّرَاسَةِ وَنِهَايَةِ الْعَامِ: revise, concentrate, pass a test; prizegiving, certificate, trophy.', 'أَسْتَخْدِمُ أَنْمَاطَ الْأَفْعَالِ: enjoy + -ing، hope + to، want + object + to.', 'أَشْكُرُ وَأَرُدُّ عَلَى الشُّكْرِ.', 'أَكْتُبُ رِسَالَةً عَنْ أَجْمَلِ ذِكْرَيَاتِ الْعَامِ.'],
      concepts: ['working hard at school', 'the end of the school year', 'verb + -ing / infinitive', 'verb + object + infinitive'],
      skills: ['reading about an end-of-year event', 'saying thank you', 'writing a letter'],
      values: ['Be grateful to your teachers · أَشْكُرُ مُعَلِّمِيَّ'] }
  ];

  const L = [
    /* ============ Welcome + Unit 1 ============ */
    { u: 1, t: 'Welcome: Let’s get started! · Question words', page: 10, ic: '1f4ac',
      read: { t: 'The WOW! Magazine is back', p: ['The WOW! Team are making the World of Wonder! Magazine again this year. Readers from around the world write comments: one loves shopping, one is worried about stormy weather, and one wants to try an exciting sport.', 'The team members introduce themselves on the About Us page. Each one has a job: writing articles, taking photos, designing pages or answering readers’ questions. To find out more about people, we ask questions with Where, How many, When, Who, What and Why.'] },
      learn: ['Where → place · When → time · Who → person · What → thing · Why → reason · How many → number.', 'Question order: question word + auxiliary + subject + verb: Where do you live?', 'Answer Why with because: Why do you like it? Because it’s exciting.'],
      acts: [
        { k: 'match', t: 'Question word → it asks about…', pairs: [['Where', 'a place'], ['When', 'a time'], ['Who', 'a person'], ['Why', 'a reason'], ['How many', 'a number'], ['What', 'a thing']] },
        { k: 'order', t: 'Make the question', items: [['رَتِّبْ', 'Where|do|you|live?', 'Where do you live?'], ['رَتِّبْ', 'Why|is|the|weather|changing?', 'Why is the weather changing?']] }
      ],
      quiz: [
        ['___ old are you? I’m thirteen.', ['How', 'What', 'Where'], 'How old.'],
        ['___ is your favourite sport? Football.', ['What', 'Who', 'When'], 'A thing.'],
        ['___ do you go to school? At 7 o’clock.', ['When', 'Where', 'Who'], 'Time.'],
        ['___ is your best friend? Ali.', ['Who', 'What', 'Why'], 'A person.'],
        ['___ brothers have you got? Two.', ['How many', 'How much', 'What'], 'A number.'],
        ['___ do you like reading? Because it’s fun.', ['Why', 'Where', 'When'], 'A reason.']
      ] },
    { u: 1, t: 'The environment · الْبِيئَةُ', page: 15, ic: '267b-fe0f',
      read: { t: 'What are we doing to our world?', p: ['Our planet has problems: pollution in the air and the sea, global warming, climate change and people who destroy the rainforests or waste energy.', 'But we can help! We can save water, plant trees, switch off lights, recycle plastic and paper, pick up rubbish and use renewable energy from the sun and the wind.'] },
      learn: ['Problems: climate change · pollution · global warming · waste energy · destroy the rainforests.', 'Solutions: protect the environment · save water · plant trees · switch off lights · recycle · pick up rubbish · use renewable energy.', 'Renewable energy comes from the sun, wind and water — it doesn’t run out.'],
      acts: [
        { k: 'match', t: 'Problem or solution?', fixed: ['a problem', 'a solution'], pairs: [['pollution', 'a problem'], ['plant trees', 'a solution'], ['waste energy', 'a problem'], ['recycle', 'a solution'], ['global warming', 'a problem'], ['use renewable energy', 'a solution']] },
        { k: 'pick', t: 'Things I can do to help our planet', items: [['💡', 'switch off lights'], ['🚰', 'save water'], ['🌳', 'plant trees'], ['♻️', 'recycle bottles']] }
      ],
      quiz: [
        ['Energy from the sun and the wind is ___ energy.', ['renewable', 'wasted', 'polluted'], 'Vocabulary.'],
        ['When you leave a room, ___ the lights.', ['switch off', 'switch on', 'waste'], 'Save energy.'],
        ['Dirty air and water is called ___.', ['pollution', 'recycling', 'climate'], 'Vocabulary.'],
        ['Cutting down trees can ___ the rainforests.', ['destroy', 'protect', 'plant'], 'A problem.'],
        ['The Earth is getting hotter. This is ___.', ['global warming', 'a snowstorm', 'recycling'], 'Vocabulary.'],
        ['Which is a way to protect the environment?', ['pick up rubbish', 'waste water', 'throw plastic in the sea'], 'A solution.']
      ] },
    { u: 1, t: 'Modal verbs of obligation · should / must / need to', page: 17, ic: '1f4a1',
      read: { t: 'Let’s save energy at school!', p: ['Ali finds a competition online: which school can save the most energy? Eric thinks they should take part. They make a list: we must close doors, we mustn’t waste water, we need to switch off the lights when we leave a room.', 'Some things are a good idea (should), some are necessary (must / need to), some are not allowed (mustn’t) and some are not necessary (needn’t / don’t need to).'] },
      learn: ['should / shouldn’t = advice: We should recycle. We shouldn’t throw away bottles.', 'must / need to = it is necessary: We must close doors. We need to switch off lights.', 'mustn’t = it is not allowed · needn’t / don’t need to = it is not necessary. After modals use the base verb (no to, no -s), except need to.'],
      acts: [
        { k: 'match', t: 'Modal → meaning', pairs: [['should', 'it’s a good idea'], ['must', 'it’s necessary'], ['mustn’t', 'it’s not allowed'], ['needn’t', 'it’s not necessary']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'We|mustn’t|waste|water.', 'We mustn’t waste water.'], ['رَتِّبْ', 'You|should|recycle|plastic|bottles.', 'You should recycle plastic bottles.']] }
      ],
      quiz: [
        ['You ___ waste water. It’s very important.', ['mustn’t', 'needn’t', 'should'], 'Not allowed.'],
        ['It’s cold. You ___ wear a coat.', ['should', 'mustn’t', 'shouldn’t'], 'Advice.'],
        ['We ___ to switch off the lights when we leave.', ['need', 'must', 'should'], 'need to.'],
        ['You ___ bring lunch. The school gives us lunch.', ['needn’t', 'mustn’t', 'must'], 'Not necessary.'],
        ['Choose the correct sentence.', ['She must close the door.', 'She musts close the door.', 'She must to close the door.'], 'Base verb.'],
        ['We ___ throw rubbish on the beach.', ['shouldn’t', 'should', 'need to'], 'Bad idea.']
      ] },
    { u: 1, t: 'Book club: A diary · Extreme weather · Reported speech', page: 20, ic: '1f30a',
      read: { t: 'Dear Diary: the night of the cyclone', p: ['Khalid writes in his diary about a frightening night at his grandparents’ house. He asked his dad what a cyclone was. His dad told him not to worry — a cyclone is a very big storm. His grandpa asked if they knew what to do, then told everyone to go to the dining room.', 'The family put furniture in front of the doors and waited together while the wind and rain got louder. In the morning the storm had gone and everyone was safe. Extreme weather includes cyclones, tornadoes, sandstorms, heatwaves, droughts, floods, forest fires and tsunamis.'] },
      learn: ['Extreme weather: cyclone · tornado · thunder and lightning · sandstorm · heatwave · drought · forest fire · volcano · tsunami · flood · hailstorm · snowstorm.', 'Reported questions: “What’s a cyclone?” → I asked my dad what a cyclone was. “Do you know what to do?” → He asked if we knew what to do.', 'Reported commands: “Don’t panic!” → He told me not to panic. “Go to the dining room.” → He told us to go to the dining room.'],
      acts: [
        { k: 'match', t: 'Weather → description', pairs: [['drought', 'no rain for a long time'], ['heatwave', 'very hot weather for days'], ['sandstorm', 'strong wind with sand'], ['flood', 'too much water on the land'], ['tornado', 'a spinning column of wind'], ['tsunami', 'a giant wave from the sea']] },
        { k: 'match', t: 'Direct → reported', pairs: [['“Don’t panic!”', 'He told me not to panic.'], ['“What’s a cyclone?”', 'I asked what a cyclone was.'], ['“Do you know what to do?”', 'He asked if we knew what to do.'], ['“Close the windows.”', 'She told us to close the windows.']] }
      ],
      quiz: [
        ['“Don’t go outside!” → Dad told us ___ outside.', ['not to go', 'don’t go', 'not go'], 'Negative command.'],
        ['“Where is the torch?” → She asked where the torch ___.', ['was', 'is it', 'were'], 'Tense goes back.'],
        ['“Are you OK?” → He asked ___ I was OK.', ['if', 'what', 'that'], 'Yes/no question → if.'],
        ['No rain for many months is a ___.', ['drought', 'flood', 'hailstorm'], 'Vocabulary.'],
        ['A very big storm with strong winds over the sea is a ___.', ['cyclone', 'heatwave', 'drought'], 'Vocabulary.'],
        ['Khalid’s story is written as a ___.', ['diary', 'poem', 'brochure'], 'Text type.']
      ] },
    { u: 1, t: 'Culture: Climate change and animals · English in action: Giving advice', page: 24, ic: '1f422',
      read: { t: 'Animals in danger', p: ['Climate change makes life hard for many animals. Hotter seas damage coral reefs, ice melts where polar bears hunt, and droughts make it difficult for desert animals to find food and water. Some animals become endangered.', 'In Oman, people protect the Arabian oryx, the Arabian tahr and green turtles. Students can help too: they can make an action plan, raise money, tell others and keep habitats clean. When we give advice, we say: I think you should…, Perhaps you ought to…, You could….'] },
      learn: ['endangered = there are very few left and they could disappear.', 'Giving advice: I think you should… · Perhaps you ought to… · You could… · Why don’t you…?', 'Silent letters: we don’t say some letters: climb, know, write, island, listen, hour.'],
      acts: [
        { k: 'pick', t: 'Endangered animals of Oman and Arabia', items: [['🐢', 'green turtle'], ['🐐', 'Arabian tahr'], ['🐐', 'Arabian oryx'], ['🐯', 'Arabian leopard']] },
        { k: 'match', t: 'Word → silent letter', pairs: [['climb', 'b'], ['know', 'k'], ['write', 'w'], ['island', 's'], ['listen', 't'], ['hour', 'h']] }
      ],
      quiz: [
        ['An animal with very few left in the world is ___.', ['endangered', 'extinct', 'common'], 'Vocabulary.'],
        ['Which phrase gives advice?', ['Perhaps you ought to…', 'I went to…', 'There was a…'], 'English in action.'],
        ['“I think you ___ put a notice in the newsletter.”', ['should', 'mustn’t', 'didn’t'], 'Advice.'],
        ['Which letter is silent in “know”?', ['k', 'n', 'w'], 'Silent letters.'],
        ['Hotter seas can damage ___.', ['coral reefs', 'mountains', 'deserts'], 'Culture.'],
        ['Which animal is protected in Oman?', ['the Arabian oryx', 'the polar bear', 'the panda'], 'Culture.']
      ] },
    { u: 1, t: 'Reading & writing: Plastic in the sea · A survey report', page: 28, ic: '1f4ca',
      read: { t: 'Plastic pollution in our oceans', p: ['A report explains that millions of tonnes of plastic go into the sea every year. Sea animals like turtles think plastic bags are jellyfish and eat them; birds and fish get caught in nets and bottles. If we don’t change, there could be more plastic than fish in the sea one day.', 'A survey report has three paragraphs: the first describes the survey (who, what, how many people), the second gives the results with numbers and percentages, and the third gives a conclusion and recommendations.'] },
      learn: ['Report language: Most students… · Half of the class… · Only a few… · 60% said that….', 'Paragraph 1: the survey · Paragraph 2: the results · Paragraph 3: conclusion and recommendations.', 'Use a clear title and facts, not stories.'],
      acts: [
        { k: 'order', words: 1, t: 'Put the parts of a survey report in order', items: [['رَتِّبْ', 'Title|Describe the survey|Give the results|Conclusion and recommendations', 'Title Describe the survey Give the results Conclusion and recommendations']] },
        { k: 'match', t: 'Number → words', pairs: [['50%', 'half'], ['25%', 'a quarter'], ['100%', 'all'], ['0%', 'nobody'], ['75%', 'three quarters']] }
      ],
      quiz: [
        ['Turtles sometimes eat plastic bags because they think they are ___.', ['jellyfish', 'fish eggs', 'rocks'], 'Reading.'],
        ['The second paragraph of a survey report gives the ___.', ['results', 'title', 'story'], 'Writing.'],
        ['“Half of the students” means ___.', ['50%', '25%', '100%'], 'Report language.'],
        ['A report uses ___.', ['facts and numbers', 'dialogue', 'rhyme'], 'Text type.'],
        ['The last paragraph gives ___.', ['recommendations', 'characters', 'a joke'], 'Conclusion.'],
        ['Which is a good recommendation?', ['We should use fewer plastic bags.', 'Turtles are green.', 'I went to the beach.'], 'Recommendation.']
      ] },
    { u: 1, t: 'Graded readers: The Cyclone · At the Recycling Centre', page: 32, ic: '1f4da',
      read: { t: 'Two stories about our planet', p: ['The Cyclone: after a cyclone hits the coast, Marwa and her dad go to clean the beach. Marwa finds a sea turtle with an injured flipper. A woman from the rescue centre bandages it and they carry it back to the sea. Seven weeks later, Marwa returns and sees baby turtles walking to the water.', 'At the Recycling Centre: Zaid’s class visits a recycling centre. A worker shows them conveyor belts that sort plastic. Zaid’s camera falls onto a belt, but the worker uses a magnet to get it back, because magnets pick up metal but not plastic.'] },
      learn: ['Story elements: characters · setting · problem · solution.', 'Reported speech in stories: Zaid asked him what the conveyor belts did. Amjed told the children to be careful.', 'Values: helping animals, recycling, listening to safety instructions.'],
      acts: [
        { k: 'match', t: 'Character → story', fixed: ['The Cyclone', 'At the Recycling Centre'], pairs: [['Marwa', 'The Cyclone'], ['Zaid', 'At the Recycling Centre'], ['Laila from the rescue centre', 'The Cyclone'], ['Amjed the worker', 'At the Recycling Centre']] },
        { k: 'order', words: 1, t: 'Put The Cyclone in order', items: [['رَتِّبْ', 'A cyclone hits the coast|Marwa finds an injured turtle|Laila bandages its flipper|They take it back to the sea|Baby turtles hatch', 'A cyclone hits the coast Marwa finds an injured turtle Laila bandages its flipper They take it back to the sea Baby turtles hatch']] }
      ],
      quiz: [
        ['What was wrong with the turtle?', ['It had an injured flipper.', 'It was lost in the desert.', 'It was very old.'], 'The Cyclone.'],
        ['Marwa came back to the beach after ___.', ['seven weeks', 'seven days', 'seven years'], 'The Cyclone.'],
        ['The conveyor belts ___ the plastic.', ['sort', 'paint', 'cook'], 'Recycling Centre.'],
        ['How did Amjed get the camera back?', ['with a magnet', 'with a net', 'with his hands'], 'Recycling Centre.'],
        ['Magnets pick up ___ but not plastic.', ['metal', 'paper', 'glass'], 'Science.'],
        ['Both stories are about ___.', ['protecting the environment', 'shopping', 'sport'], 'Theme.']
      ] },

    /* ============ Unit 2 ============ */
    { u: 2, t: 'Extreme sports · رِيَاضَاتُ الْمُغَامَرَةِ', page: 41, ic: '1f3d4-fe0f',
      read: { t: 'That exciting feeling', p: ['Some people love the feeling they get when they do an exciting sport. On land you can try rock climbing, horse riding, go-karting, motor racing, mountain biking, sandboarding, caving and abseiling.', 'In the water you can go diving, surfboarding or water skiing, and in the air you can go paragliding. Many of these sports need a helmet, special clothes and a trained instructor.'] },
      learn: ['Land: rock climbing · horse riding · go-karting · motor racing · mountain biking · sandboarding · caving · abseiling.', 'Water: diving · surfboarding · water skiing. Air: paragliding.', 'Use go + -ing for most sports: go caving, go diving, go paragliding.'],
      acts: [
        { k: 'match', t: 'Sport → where?', fixed: ['on land', 'in water', 'in the air'], pairs: [['caving', 'on land'], ['diving', 'in water'], ['paragliding', 'in the air'], ['sandboarding', 'on land'], ['water skiing', 'in water'], ['abseiling', 'on land']] },
        { k: 'pick', t: 'Safety equipment for extreme sports', items: [['👷', 'a helmet'], ['👀', 'goggles'], ['👷', 'a life jacket'], ['✋', 'gloves']] }
      ],
      quiz: [
        ['You go down a cliff on a rope. This is ___.', ['abseiling', 'diving', 'horse riding'], 'Vocabulary.'],
        ['You explore caves. This is ___.', ['caving', 'surfboarding', 'go-karting'], 'Vocabulary.'],
        ['You fly with a big wing. This is ___.', ['paragliding', 'water skiing', 'caving'], 'Vocabulary.'],
        ['You ride a board down sand dunes. This is ___.', ['sandboarding', 'motor racing', 'diving'], 'Vocabulary.'],
        ['Which sport happens under the sea?', ['diving', 'mountain biking', 'abseiling'], 'Vocabulary.'],
        ['Many extreme sports need a ___.', ['helmet', 'receipt', 'till'], 'Safety.']
      ] },
    { u: 2, t: 'Reflexive pronouns · myself / yourself / themselves', page: 43, ic: '1fa7a',
      read: { t: 'Eric hurt himself', p: ['Eric fell when he was rock climbing and hurt himself. Ali thinks children shouldn’t do extreme sports because they are dangerous, but Eric says they are fun if you are careful and learn with an instructor.', 'We use reflexive pronouns when the subject and the object are the same person: I hurt myself. We also use them to say that we did something alone, without help: Did you build it yourself?'] },
      learn: ['I → myself · you → yourself / yourselves · he → himself · she → herself · it → itself · we → ourselves · they → themselves.', 'Same person: She taught herself to swim. They enjoyed themselves.', 'No help: I made the cake myself. (by myself = alone)'],
      acts: [
        { k: 'match', t: 'Pronoun → reflexive', pairs: [['I', 'myself'], ['he', 'himself'], ['she', 'herself'], ['we', 'ourselves'], ['they', 'themselves'], ['it', 'itself']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'Eric|hurt|himself|when|climbing.', 'Eric hurt himself when climbing.'], ['رَتِّبْ', 'Did|you|make|it|yourself?', 'Did you make it yourself?']] }
      ],
      quiz: [
        ['She fell and hurt ___.', ['herself', 'himself', 'myself'], 'she → herself.'],
        ['We enjoyed ___ at the camp.', ['ourselves', 'themselves', 'yourself'], 'we → ourselves.'],
        ['The boys taught ___ to dive.', ['themselves', 'himself', 'ourselves'], 'they → themselves.'],
        ['I painted my room ___.', ['myself', 'yourself', 'itself'], 'I → myself.'],
        ['The cat is cleaning ___.', ['itself', 'herself', 'themselves'], 'it → itself.'],
        ['Did you two make this ___?', ['yourselves', 'yourself', 'themselves'], 'plural you.']
      ] },
    { u: 2, t: 'Book club: An adventure story · Geography · Past perfect', page: 46, ic: '1f5fa-fe0f',
      read: { t: 'The lost trail', p: ['A group of friends went hiking with a guidebook. After they had eaten their breakfast, they looked at the map and walked north through a wood and across a field. They hadn’t got very far before Hussain stopped — he had heard a strange noise in the valley.', 'An adventure story is usually exciting, has a problem to solve and takes place outdoors. The past perfect (had + past participle) shows which action happened first in the past.'] },
      learn: ['Geography: north · south · east · west · sunrise · sunset · wood · field · valley · scenery · tide · bay.', 'Past perfect: had + past participle: They had seen the sunrise before they got to the cliffs.', 'The earlier action → past perfect; the later action → past simple. Negative: hadn’t + past participle.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['valley', 'low land between hills'], ['bay', 'part of the sea with land around it'], ['tide', 'the sea going in and out'], ['sunrise', 'when the sun comes up'], ['wood', 'a small forest'], ['scenery', 'what you see in nature']] },
        { k: 'match', t: 'Which happened first?', pairs: [['After they had eaten, they left.', 'they ate'], ['When I arrived, the bus had gone.', 'the bus left'], ['She had packed her bag before she slept.', 'she packed']] }
      ],
      quiz: [
        ['After they ___ breakfast, they went hiking.', ['had eaten', 'have eaten', 'eat'], 'Past perfect.'],
        ['When we arrived, the film ___ started.', ['had already', 'has already', 'already'], 'Earlier action.'],
        ['They ___ got very far before Hussain stopped.', ['hadn’t', 'haven’t', 'didn’t'], 'Negative.'],
        ['The sun goes down at ___.', ['sunset', 'sunrise', 'tide'], 'Vocabulary.'],
        ['Low land between two hills is a ___.', ['valley', 'field', 'bay'], 'Vocabulary.'],
        ['The past perfect is formed with ___.', ['had + past participle', 'have + -ing', 'will + verb'], 'Grammar.']
      ] },
    { u: 2, t: 'Culture: Ready for something new? · English in action: Saying what you prefer', page: 50, ic: '1f3af',
      read: { t: 'Unusual sports', p: ['Around the world people try unusual sports, such as sandboarding in the Sharqiyah Sands, caving in Oman’s mountains, or underwater hockey. Schools sometimes add a new sport to PE lessons to make students more active and confident.', 'When we choose, we ask about preferences: Would you rather go caving or abseiling? — I’d rather go caving. We can also make suggestions: I think we should go paragliding.'] },
      learn: ['Would you rather + base verb + or + base verb? → I’d rather + base verb.', 'Suggestions: I think we should… · Let’s… · How about…?', 'Sentence stress in the past perfect: we stress the main verb: They’d already LEFT.'],
      acts: [
        { k: 'order', t: 'Make the question', items: [['رَتِّبْ', 'Would|you|rather|go|caving|or|diving?', 'Would you rather go caving or diving?']] },
        { k: 'pick', t: 'Unusual sports for a PE poster', items: [['⛄', 'sandboarding'], ['🏔️', 'climbing wall'], ['🏊', 'underwater hockey'], ['🎯', 'archery']] }
      ],
      quiz: [
        ['Would you rather go diving ___ surfing?', ['or', 'and', 'but'], 'Choice.'],
        ['I’d rather ___ in a hotel.', ['stay', 'to stay', 'staying'], 'Base verb.'],
        ['“I’d rather” means ___.', ['I would prefer', 'I had to', 'I didn’t'], 'Meaning.'],
        ['Which is a suggestion?', ['I think we should go paragliding.', 'I went paragliding.', 'Paragliding is in the air.'], 'English in action.'],
        ['Sandboarding is popular in the ___ in Oman.', ['Sharqiyah Sands', 'Arabian Sea', 'city centre'], 'Culture.'],
        ['The project is a ___ about an unusual sport.', ['poster', 'diary', 'receipt'], 'Project.']
      ] },
    { u: 2, t: 'Reading & writing: Adventure holidays · A brochure', page: 54, ic: '1f4d6',
      read: { t: 'Choose your adventure!', p: ['A brochure describes adventure holidays: a mountain camp with rock climbing and abseiling, a coast holiday with diving and water skiing in a quiet bay, and a desert camp with sandboarding and stargazing. Each part says what you can do, where you stay and what to bring.', 'A good brochure starts with questions to make readers interested (Do you love excitement?), uses headings and exciting adjectives, gives useful information and ends with how to book.'] },
      learn: ['Brochure features: questions at the start · headings · exciting adjectives · facts (place, price, equipment) · how to book.', 'Exciting adjectives: amazing · thrilling · breathtaking · unforgettable.', 'Use imperatives to persuade: Try… · Come and… · Book now!'],
      acts: [
        { k: 'pick', t: 'Features of a good brochure', items: [['❓', 'questions to start'], ['🔠', 'headings'], ['✨', 'exciting adjectives'], ['📞', 'how to book']] },
        { k: 'match', t: 'Person → best holiday', pairs: [['Sara loves the sea.', 'the coast holiday'], ['Omar likes climbing.', 'the mountain camp'], ['Huda wants to see the stars.', 'the desert camp']] }
      ],
      quiz: [
        ['A brochure often starts with ___ to make readers interested.', ['questions', 'a receipt', 'a list of names'], 'Writing.'],
        ['Which is an exciting adjective?', ['thrilling', 'ordinary', 'boring'], 'Vocabulary.'],
        ['“Book now!” is an example of ___.', ['an imperative', 'the past perfect', 'a question'], 'Grammar.'],
        ['A good place for diving is a quiet ___.', ['bay', 'valley', 'field'], 'Reading.'],
        ['A brochure is written to ___.', ['persuade and inform', 'tell a sad story', 'report a survey'], 'Purpose.'],
        ['Headings help readers to ___.', ['find information quickly', 'sleep', 'make a complaint'], 'Layout.']
      ] },
    { u: 2, t: 'Graded readers: A Sandboarding Adventure · A Rock Climbing Adventure', page: 58, ic: '1f985',
      read: { t: 'Two adventures in Oman', p: ['A Sandboarding Adventure: Laith and his sister Aliyah have a sandboarding lesson in the Sharqiyah Sands. They wear goggles, knee pads and helmets. Aliyah finds a bracelet in the sand, and the instructor recognises it — it belongs to a girl from his earlier lesson, so they return it.', 'A Rock Climbing Adventure: Adil and Sultan go rock climbing with their dad in the north of Oman. They find a baby falcon that has fallen from its nest. Adil climbs carefully and puts it back, and the mother falcon flies to her baby.'] },
      learn: ['Past perfect in stories: Laith had wanted to go sandboarding for a long time.', 'Reflexive pronouns: Don’t hurt yourself!', 'Values: honesty (returning lost things) and kindness to animals.'],
      acts: [
        { k: 'match', t: 'Character → story', fixed: ['Sandboarding', 'Rock Climbing'], pairs: [['Laith and Aliyah', 'Sandboarding'], ['Adil and Sultan', 'Rock Climbing'], ['a lost bracelet', 'Sandboarding'], ['a baby falcon', 'Rock Climbing']] },
        { k: 'order', words: 1, t: 'Put the rock climbing story in order', items: [['رَتِّبْ', 'They got up early|They climbed the cliff|Sultan saw a baby falcon|Adil put it back in the nest|The mother flew to her baby', 'They got up early They climbed the cliff Sultan saw a baby falcon Adil put it back in the nest The mother flew to her baby']] }
      ],
      quiz: [
        ['Where did Laith and Aliyah go sandboarding?', ['the Sharqiyah Sands', 'the north of Oman', 'a shopping mall'], 'Reader 1.'],
        ['What did Aliyah find?', ['a bracelet', 'a falcon', 'a camera'], 'Reader 1.'],
        ['What did Sultan see on the cliff?', ['a baby falcon', 'a bracelet', 'a turtle'], 'Reader 2.'],
        ['Adil put the falcon back in its ___.', ['nest', 'bag', 'cave'], 'Reader 2.'],
        ['“They had seen the sunrise before they got to the cliffs.” Which happened first?', ['seeing the sunrise', 'getting to the cliffs', 'both together'], 'Past perfect.'],
        ['Returning the bracelet shows ___.', ['honesty', 'laziness', 'anger'], 'Values.']
      ] },

    /* ============ Unit 3 + Learning Club ============ */
    { u: 3, t: 'Shopping · التَّسَوُّقُ', page: 67, ic: '1f6d2',
      read: { t: 'In the shop', p: ['When things are on sale, they are cheaper. Customers wait in a queue at the till, then pay with a bank card or with contactless. The shop assistant gives them a receipt.', 'If something is broken or the wrong size, you can take it back with the receipt and get a refund or exchange it. Some people prefer online shopping; others like second-hand shops because things are cheaper and it’s good for the planet.'] },
      learn: ['People: customer · shop assistant. Places/things: till · queue · receipt · bank card.', 'Actions: pay with contactless · get a refund · exchange · online shopping.', 'on sale = cheaper than usual · second-hand = used before by someone else.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['receipt', 'paper that shows what you paid'], ['refund', 'money you get back'], ['queue', 'a line of people waiting'], ['till', 'where you pay in a shop'], ['second-hand', 'used before'], ['exchange', 'swap for another item']] },
        { k: 'match', t: 'Person or thing?', fixed: ['a person', 'a thing'], pairs: [['customer', 'a person'], ['receipt', 'a thing'], ['shop assistant', 'a person'], ['bank card', 'a thing']] }
      ],
      quiz: [
        ['You get a ___ after you pay.', ['receipt', 'queue', 'customer'], 'Vocabulary.'],
        ['The shoes were broken, so I got a ___.', ['refund', 'till', 'sale'], 'Vocabulary.'],
        ['People wait in a ___ to pay.', ['queue', 'refund', 'receipt'], 'Vocabulary.'],
        ['A person who buys things is a ___.', ['customer', 'shop assistant', 'till'], 'Vocabulary.'],
        ['When things are ___, they are cheaper.', ['on sale', 'second-hand', 'contactless'], 'Vocabulary.'],
        ['You touch your card on the machine. You pay with ___.', ['contactless', 'a queue', 'a receipt'], 'Vocabulary.']
      ] },
    { u: 3, t: 'Zero and first conditionals (revision)', page: 69, ic: '1f9fe',
      read: { t: 'Manar loves shopping, Rosie doesn’t', p: ['Manar invites Rosie to go shopping, but Rosie doesn’t like it — she prefers bookshops. Manar always buys her trainers online: if something isn’t big enough, you can send it back. Rosie worries: if we all buy everything online, shops will close.', 'The zero conditional talks about things that are always true. The first conditional talks about a real possible situation in the future.'] },
      learn: ['Zero conditional: If + present simple, present simple: If you heat ice, it melts.', 'First conditional: If + present simple, will + base verb: If I go shopping on Saturday, I’ll buy a new game.', 'unless = if not: You can’t get a refund unless you have the receipt.'],
      acts: [
        { k: 'match', t: 'Start → end', pairs: [['If you heat water to 100°C,', 'it boils.'], ['If I save my money,', 'I’ll buy a bike.'], ['If it rains tomorrow,', 'we’ll stay at home.'], ['If you don’t have a receipt,', 'you can’t get a refund.']] },
        { k: 'order', t: 'Make the sentence', items: [['رَتِّبْ', 'If|I|go|shopping,|I’ll|buy|a|game.', 'If I go shopping, I’ll buy a game.']] }
      ],
      quiz: [
        ['If it ___ tomorrow, we’ll stay at home.', ['rains', 'will rain', 'rained'], 'First conditional.'],
        ['If you heat ice, it ___.', ['melts', 'will melted', 'melted'], 'Zero conditional.'],
        ['If I save money, I ___ a new phone.', ['will buy', 'buy', 'bought'], 'will + verb.'],
        ['The first conditional talks about ___.', ['a real future possibility', 'an imaginary situation', 'a finished past action'], 'Use.'],
        ['You can’t get a refund ___ you have the receipt.', ['unless', 'if', 'because'], 'unless = if not.'],
        ['If we all shop online, shops ___ close.', ['will', 'would', 'did'], 'Result.']
      ] },
    { u: 3, t: 'Book club: A poem · Imaginary situations · Second conditional', page: 72, ic: '1f680',
      read: { t: 'If I could…', p: ['The Book Club text is a poem in which children answer imaginary questions: If you could travel back in time, what would you do? One would go to ancient Egypt to see the pyramids when they were new. Another would go into space, walk on the Moon and look down at Earth.', 'These situations are not real now — they are wishes and dreams. We talk about them with the second conditional.'] },
      learn: ['Imaginary situations: go into space · become a school principal · travel the world · donate to a charity · have a lot of money · travel back in time · be an inventor · be invisible · win a cup.', 'Second conditional: If + past simple, would (’d) + base verb: If I had a lot of money, I’d donate to a charity.', 'With be we often use were / could: If I were invisible…, If I could fly….'],
      acts: [
        { k: 'match', t: 'Real or imaginary?', fixed: ['first conditional (real)', 'second conditional (imaginary)'], pairs: [['If it rains, I’ll take an umbrella.', 'first conditional (real)'], ['If I were invisible, I’d…', 'second conditional (imaginary)'], ['If I study, I’ll pass.', 'first conditional (real)'], ['If I could fly, I’d…', 'second conditional (imaginary)']] },
        { k: 'draw', t: 'Write three sentences: If I could…, I’d…. Choose from: go into space, travel back in time, be an inventor.' }
      ],
      quiz: [
        ['If I ___ a lot of money, I’d donate to a charity.', ['had', 'have', 'will have'], 'Past simple in the if-clause.'],
        ['If I could travel back in time, I ___ go to ancient Egypt.', ['would', 'will', 'did'], 'would + verb.'],
        ['The second conditional is for ___ situations.', ['imaginary', 'always true', 'past'], 'Use.'],
        ['If you could become a film character, what character ___ you choose?', ['would', 'will', 'do'], 'Question.'],
        ['“I’d” in “I’d walk on the Moon” means ___.', ['I would', 'I had', 'I did'], 'Contraction.'],
        ['The Book Club text is a ___.', ['poem', 'brochure', 'report'], 'Text type.']
      ] },
    { u: 3, t: 'Culture: Interesting markets · English in action: Making a complaint', page: 76, ic: '1f3ea',
      read: { t: 'Markets around the world', p: ['Markets are colourful places to shop. Muttrah Souq in Muscat sells frankincense, silver and fabrics; Nizwa’s Friday market is famous for goats and cattle; other countries have floating markets on boats and night markets with street food.', 'Sometimes a product has a problem. We make a polite complaint: I’m afraid I have a complaint about this jacket. It’s torn. Please could I have a refund, or could I exchange it?'] },
      learn: ['Making a complaint: I’m afraid I have a complaint about… · It doesn’t work / It’s broken / It’s the wrong size. · Could I have a refund? · Could I exchange it?', 'Be polite: use please, could, I’m afraid.', 'Strong and weak forms: in fast speech would becomes ’d and could /kəd/.'],
      acts: [
        { k: 'order', words: 1, t: 'Put the complaint in order', items: [['رَتِّبْ', 'Good morning|I’m afraid I have a complaint|This jacket is torn|Could I have a refund, please?|Thank you very much', 'Good morning I’m afraid I have a complaint This jacket is torn Could I have a refund, please? Thank you very much']] },
        { k: 'pick', t: 'Things you can buy in Muttrah Souq', items: [['🕯️', 'incense burners'], ['👑', 'silver jewellery'], ['🧥', 'fabrics'], ['🌿', 'frankincense']] }
      ],
      quiz: [
        ['Which is a polite complaint?', ['I’m afraid I have a complaint about this.', 'Give me my money now!', 'This shop is terrible.'], 'English in action.'],
        ['“Could I ___ it for a smaller size?”', ['exchange', 'queue', 'refund'], 'Vocabulary.'],
        ['Muttrah Souq is in ___.', ['Muscat', 'Salalah', 'Sur'], 'Culture.'],
        ['A floating market sells things from ___.', ['boats', 'planes', 'trains'], 'Culture.'],
        ['To be polite we use ___.', ['please and could', 'shouting', 'no greeting'], 'Manners.'],
        ['The project is a tourist ___ about markets.', ['leaflet', 'diary', 'poem'], 'Project.']
      ] },
    { u: 3, t: 'Reading & writing: An informal email · Writing a reply', page: 80, ic: '1f4e7',
      read: { t: 'Hi Nawal!', p: ['A girl replies to her friend Nawal, who has visited a huge new shopping centre. She writes that she is jealous: if she could, she would get on a plane and come right now. She asks questions about the shops and tells her friend what she bought at the weekend.', 'An informal email has a subject line, a friendly greeting (Hi…), short paragraphs, questions to the reader, contractions (I’m, it’s) and a friendly ending (See you soon! Love,…).'] },
      learn: ['Informal email: To / From / Subject · Hi + name · answer the questions in the email · ask your own questions · Write soon! / Bye for now.', 'Informal language: contractions, exclamation marks, phrases like guess what! and I can’t wait!', 'Reply to every point in the friend’s email.'],
      acts: [
        { k: 'match', t: 'Informal or formal?', fixed: ['informal', 'formal'], pairs: [['Hi Zainab!', 'informal'], ['Dear Sir or Madam,', 'formal'], ['See you soon!', 'informal'], ['Yours faithfully,', 'formal'], ['Guess what!', 'informal']] },
        { k: 'draw', t: 'Write a short reply to a friend who asked: “What’s your favourite shop and why? What did you buy last weekend?”' }
      ],
      quiz: [
        ['An informal email usually starts with ___.', ['Hi + name', 'Dear Sir', 'To whom it may concern'], 'Greeting.'],
        ['Which is a good subject line?', ['Next weekend!', 'Hi', 'Thank you'], 'Subject.'],
        ['Informal emails often use ___.', ['contractions', 'very long formal words', 'no questions'], 'Style.'],
        ['“If I could, I’d come right now” uses the ___.', ['second conditional', 'first conditional', 'zero conditional'], 'Grammar.'],
        ['Which is an informal ending?', ['Write soon!', 'Yours faithfully,', 'Kind regards, Manager'], 'Ending.'],
        ['In a reply you should ___.', ['answer your friend’s questions', 'ignore the email', 'write a poem'], 'Writing.']
      ] },
    { u: 3, t: 'Graded readers: A Surprise at the Bookshop · The School Trip', page: 84, ic: '1f4d6',
      read: { t: 'Shopping and space', p: ['A Surprise at the Bookshop: Dana and Hanan go to the mall so Dana can exchange some headphones. In the bookshop they see a long queue — Dana’s favourite author is signing her new book! Dana thinks: if I became an author, I’d love to visit bookshops too.', 'The School Trip: Basil interviews the school principal for the school radio: if you could do any job in the world, what would you do? Then the class visits a planetarium, a special theatre with a dome ceiling that shows films about space.'] },
      learn: ['Second conditional in questions: If you had a wish, would you rather…?', 'Shopping words in stories: exchange · receipt · till · queue · contactless.', 'A planetarium = a theatre with a dome where you watch shows about space.'],
      acts: [
        { k: 'match', t: 'Detail → story', fixed: ['Bookshop', 'School Trip'], pairs: [['headphones', 'Bookshop'], ['school radio', 'School Trip'], ['an author signing books', 'Bookshop'], ['a planetarium', 'School Trip']] },
        { k: 'pick', t: 'Questions Basil could ask in an interview', items: [['🎤', 'If you could do any job, what would you do?'], ['🌍', 'Would you rather travel the world or go into space?'], ['📚', 'What is your favourite book?'], ['🏫', 'Why did you become a principal?']] }
      ],
      quiz: [
        ['Why did Dana go to the mall?', ['to exchange headphones', 'to buy a bike', 'to see a film'], 'Reader 1.'],
        ['Why was there a long queue?', ['An author was signing books.', 'Things were free.', 'The till was broken.'], 'Reader 1.'],
        ['Dana paid for the book with ___.', ['contactless', 'a cheque', 'gold'], 'Reader 1.'],
        ['Basil interviews the principal for the school ___.', ['radio', 'newspaper', 'film'], 'Reader 2.'],
        ['A planetarium has a ___ ceiling.', ['dome', 'glass', 'wooden'], 'Reader 2.'],
        ['Where would Basil go in space?', ['the moon', 'the sun', 'Mars'], 'Reader 2.']
      ] },
    { u: 3, t: 'WOW! Learning Club: Large numbers · Environmental problems · Science: Cause and effect', page: 92, ic: '1f52c',
      read: { t: 'Think like a scientist', p: ['We say large numbers with and after hundred: 450 = four hundred and fifty, 835 = eight hundred and thirty-five, 1,000 = one thousand, 10,000 = ten thousand.', 'Scientists explain how or why something happens. Burning fossil fuels gives off gases that cause air pollution and global warming. Cutting down forests means fewer trees to clean the air, and plastic rubbish damages soil and kills plants and animals. We can’t solve this by ourselves — we must work together.'] },
      learn: ['Numbers: 101 = one hundred and one · 770 = seven hundred and seventy.', 'Cause and effect: This is causing pollution. This happens because of global warming. As a result,… / so….', 'Reflexive after by: by myself = alone: I can’t save them by myself.'],
      acts: [
        { k: 'match', t: 'Number → words', pairs: [['101', 'one hundred and one'], ['450', 'four hundred and fifty'], ['835', 'eight hundred and thirty-five'], ['10,000', 'ten thousand'], ['200', 'two hundred']] },
        { k: 'match', t: 'Cause → effect', pairs: [['burning fossil fuels', 'air pollution'], ['cutting down forests', 'fewer trees to clean the air'], ['plastic rubbish in the soil', 'dying plants'], ['global warming', 'melting ice']] }
      ],
      quiz: [
        ['How do you say 450?', ['four hundred and fifty', 'four fifty hundred', 'forty-five hundred and'], 'Large numbers.'],
        ['10,000 is ___.', ['ten thousand', 'one thousand', 'one hundred thousand'], 'Large numbers.'],
        ['Burning fossil fuels causes ___.', ['air pollution', 'clean air', 'more forests'], 'Cause and effect.'],
        ['“This happens ___ global warming.”', ['because of', 'so', 'by myself'], 'Cause.'],
        ['I can’t do it by ___. I need help.', ['myself', 'me', 'my'], 'by + reflexive.'],
        ['Scientists explain ___ something happens.', ['how or why', 'who or whose', 'when only'], 'Think like a scientist.']
      ] },
    /* ============ Class Book 8B · Unit 4 ============ */
    { u: 4, t: 'Communication · طُرُقُ التَّوَاصُلِ', page: 11, ic: '1f4f1',
      read: { t: 'How do you keep in touch?', p: ['There are many ways to communicate: receive a text message, chat to friends, give someone a call, insert an emoji, listen to a podcast or watch a vlog. A vlog is a video blog and a podcast is a recorded talk you can listen to.', 'Good friends tell the truth, they don’t tell a lie, they keep a secret and they keep a promise. Friends who get on well usually like the same things. Sometimes friends have an argument, but they can talk and make up.'] },
      learn: ['Phrases: receive a text message · chat to friends · give someone a call · insert an emoji · listen to a podcast · watch a vlog.', 'Friendship: tell the truth · tell a lie · keep a secret · keep a promise · get on well · have an argument.', 'verb + noun collocations: keep a promise (not do a promise).'],
      acts: [
        { k: 'match', t: 'Verb → phrase', pairs: [['give', 'someone a call'], ['insert', 'an emoji'], ['keep', 'a secret'], ['tell', 'the truth'], ['have', 'an argument']] },
        { k: 'match', t: 'Good friend or not?', fixed: ['good friend', 'not a good friend'], pairs: [['keeps your secret', 'good friend'], ['tells lies about you', 'not a good friend'], ['keeps a promise', 'good friend'], ['never listens to you', 'not a good friend']] }
      ],
      quiz: [
        ['A video blog is a ___.', ['vlog', 'podcast', 'text'], 'Vocabulary.'],
        ['You listen to a ___.', ['podcast', 'vlog', 'emoji'], 'Vocabulary.'],
        ['I always ___ my promises.', ['keep', 'do', 'make up'], 'Collocations.'],
        ['My best friend and I ___ well.', ['get on', 'get up', 'get in'], 'get on well.'],
        ['Please ___ me a call later.', ['give', 'insert', 'keep'], 'give someone a call.'],
        ['A good friend tells the ___.', ['truth', 'lie', 'argument'], 'Friendship.']
      ] },
    { u: 4, t: 'Feelings · (not) as … as · الْمَشَاعِرُ وَالْمُقَارَنَةُ', page: 13, ic: '1f4ac',
      read: { t: 'Podcasts or vlogs?', p: ['Feelings: embarrassed (you feel silly), disappointed (things weren’t as good as you hoped), jealous (you want what someone else has), upset, confused, curious (you want to know), delighted (very happy), nervous, calm, serious, proud and miserable (very sad).', 'We compare two things that are equal with as + adjective + as: Podcasts can be as good as vlogs. When they are not equal we use not as … as: Podcasts aren’t as interesting as vlogs. I think emojis are as good as words.'] },
      learn: ['Feelings: embarrassed · disappointed · jealous · upset · confused · curious · delighted · nervous · calm · serious · proud · miserable.', 'as + adjective + as = the same: A tablet is as good as a phone.', 'not as + adjective + as = less: Letters aren’t as fast as emails.'],
      acts: [
        { k: 'match', t: 'Situation → feeling', pairs: [['You won first prize.', 'proud'], ['You fell over in front of the class.', 'embarrassed'], ['You don’t understand the question.', 'confused'], ['You have an exam in five minutes.', 'nervous'], ['Your trip was cancelled.', 'disappointed']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'Letters|aren’t|as|fast|as|emails', 'Letters aren’t as fast as emails'], ['رَتِّبْ', 'Podcasts|can|be|as|good|as|vlogs', 'Podcasts can be as good as vlogs']] }
      ],
      quiz: [
        ['Very happy = ___.', ['delighted', 'miserable', 'jealous'], 'Feelings.'],
        ['You want to know something: you are ___.', ['curious', 'calm', 'upset'], 'Feelings.'],
        ['A bike isn’t ___ fast as a car.', ['as', 'than', 'so'], 'not as … as.'],
        ['Emojis are as good ___ words.', ['as', 'than', 'like'], 'as … as.'],
        ['You want what your friend has: you feel ___.', ['jealous', 'proud', 'calm'], 'Feelings.'],
        ['Very sad = ___.', ['miserable', 'curious', 'delighted'], 'Feelings.']
      ] },
    { u: 4, t: 'Book Club: A playscript · Question tags', page: 16, ic: '1f4dd',
      read: { t: 'Nothing to say?', p: ['Today’s Book Club text is a playscript. A playscript has a number of characters, and the words each character says come after their name. Stage directions in brackets tell actors what to do. In the play, some children sit in silence on the sofa, looking at their phones, and find it difficult to think of things to say until they play a game together.', 'Question tags check information or ask someone to agree. A positive sentence has a negative tag: Your name is Laith, isn’t it? You’re 13 years old, aren’t you? A negative sentence has a positive tag: You don’t like blogging, do you? We haven’t checked the box yet, have we?'] },
      learn: ['Playscript: characters’ names, their words, stage directions.', 'Positive sentence → negative tag: It’s a puzzle, isn’t it?', 'Negative sentence → positive tag: You don’t like vlogs, do you?'],
      acts: [
        { k: 'match', t: 'Sentence → tag', pairs: [['Your name is Laith,', 'isn’t it?'], ['You’re 13 years old,', 'aren’t you?'], ['You don’t like blogging,', 'do you?'], ['We haven’t checked the box,', 'have we?'], ['She can swim,', 'can’t she?']] },
        { k: 'pick', t: 'Parts of a playscript', items: [['🤝', 'characters'], ['💬', 'dialogue'], ['📝', 'stage directions'], ['📋', 'scenes']] }
      ],
      quiz: [
        ['It’s cold today, ___?', ['isn’t it', 'is it', 'doesn’t it'], 'Positive → negative tag.'],
        ['You don’t like podcasts, ___?', ['do you', 'don’t you', 'are you'], 'Negative → positive tag.'],
        ['They’re your friends, ___?', ['aren’t they', 'are they', 'don’t they'], 'Question tags.'],
        ['He can’t come, ___?', ['can he', 'can’t he', 'does he'], 'Question tags.'],
        ['Instructions for actors in a play are ___.', ['stage directions', 'verses', 'chapters'], 'Playscript.'],
        ['In the play, the children at first are ___.', ['silent, looking at their phones', 'playing football', 'asleep'], 'Book Club.']
      ] },
    { u: 4, t: 'Culture: Without words · English in action: Talking about feelings', page: 20, ic: '1f30d',
      read: { t: 'Languages around the world', p: ['People communicate in many languages, and also without words: with body language, facial expressions, sign language and gestures. Some languages started in one place and are now spoken differently around the world. Students research a language: where it started, how it is different in different countries and how to learn it.', 'Cara is upset because she had an argument with Molly. Her friend asks, ‘Are you OK, Cara? What’s wrong?’ Cara explains and her friend gives advice: ‘Why don’t you talk to her? I’m sure she’ll understand.’ Expressing feelings helps us solve problems.'] },
      learn: ['Communicating without words: body language, gestures, facial expressions, sign language.', 'Asking: Are you OK? · What’s wrong? · What happened?', 'Answering: I’m upset because … · Advising: Why don’t you …? · I’m sure …'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['Are you OK?', 'Not really. I’m upset.'], ['What’s wrong?', 'I had an argument with Molly.'], ['What should I do?', 'Why don’t you talk to her?']] },
        { k: 'pick', t: 'Ways to communicate without words', items: [['✋', 'gestures'], ['👁️', 'eye contact'], ['🙂', 'facial expressions'], ['🤝', 'a handshake']] }
      ],
      quiz: [
        ['Why is Cara upset?', ['She had an argument with Molly.', 'She lost her phone.', 'She failed a test.'], 'English in action.'],
        ['A polite question for a sad friend:', ['What’s wrong?', 'Go away.', 'Who cares?'], 'Asking about feelings.'],
        ['Why ___ you talk to her?', ['don’t', 'aren’t', 'didn’t'], 'Giving advice.'],
        ['Using hands to communicate = ___.', ['gestures', 'podcasts', 'emails'], 'Culture.'],
        ['A language for people who can’t hear: ___ language.', ['sign', 'body', 'computer'], 'Culture.'],
        ['I’m upset ___ we had an argument.', ['because', 'so', 'but'], 'Giving reasons.']
      ] },
    { u: 4, t: 'Reading & writing: Is chatting face to face the best way? · An opinion essay', page: 24, ic: '1f4dd',
      read: { t: 'An opinion essay by Razan Saleh', p: ['Razan asks: is chatting face to face the best way to communicate? She thinks it is, because we can see people’s faces and hear their voices, so it is easier to understand their feelings. On the other hand, text messages and video calls help us talk to people who live far away.', 'An opinion essay has an introduction that asks the question, paragraphs with reasons and examples (Firstly, … Secondly, … On the other hand, …) and a conclusion with your opinion (In my opinion, … / To sum up, …). Students write an essay about why it is important to have friends.'] },
      learn: ['Structure: introduction → reasons with examples → the other side → conclusion.', 'Linkers: Firstly · Secondly · On the other hand · In my opinion · To sum up.', 'Give reasons with because and examples with for example.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَجْزَاءَ الْمَقَالِ', words: 1, items: [['رَتِّبْ', 'introduction|first reason|second reason|the other side|conclusion', 'introduction first reason second reason the other side conclusion']] },
        { k: 'match', t: 'Linker → use', pairs: [['Firstly,', 'the first reason'], ['On the other hand,', 'the opposite idea'], ['For example,', 'an example'], ['To sum up,', 'the conclusion']] }
      ],
      quiz: [
        ['Razan thinks chatting face to face is ___.', ['the best way', 'a bad way', 'impossible'], 'The essay.'],
        ['Video calls help us talk to people who are ___.', ['far away', 'next to us', 'asleep'], 'The essay.'],
        ['The last paragraph of an essay is the ___.', ['conclusion', 'introduction', 'title'], 'Structure.'],
        ['We use ___ to give the opposite idea.', ['On the other hand', 'Firstly', 'For example'], 'Linkers.'],
        ['In my ___, friends are very important.', ['opinion', 'option', 'idea of'], 'Giving an opinion.'],
        ['An opinion essay gives ___ for your opinion.', ['reasons', 'recipes', 'timetables'], 'Writing.']
      ] },
    { u: 4, t: 'Graded readers: The Puzzle Box · Saeed’s Vlog', page: 28, ic: '1f4da',
      read: { t: 'Two communication stories', p: ['Nawal and Muna work in pairs and get a puzzle box with a four-digit lock. They find clues on each side: a QR code with a photo of the number 7, more digits, and under the box a vlog address. They pause the vlog at 1:23 and the presenter says ‘eight’. The code is 7 1 2 8 and they open the box. ‘We always get on well, don’t we?’', 'Saeed has broken his leg and can’t play football. He feels miserable, so he decides to make a vlog about his team: he asks friends what they do when they’re nervous before a match and films the game. Basil says, ‘You’re very clever, aren’t you?’ Saeed promises to make vlogs until his leg is better — and he always keeps his promises.'] },
      learn: ['Story 1 uses question tags and as … as: A tablet is as good as a phone, isn’t it?', 'Story 2 uses feelings: miserable, nervous, delighted, disappointed.', 'Message: teamwork and keeping promises.'],
      acts: [
        { k: 'match', t: 'Character → fact', pairs: [['Nawal and Muna', 'open a puzzle box'], ['Saeed', 'broke his leg and made a vlog'], ['Basil', 'is the goalkeeper'], ['Issa', 'gives his grandparents a call before a match']] },
        { k: 'order', t: 'The lock code', words: 1, items: [['رَتِّبْ', '7|1|2|8', '7 1 2 8']] }
      ],
      quiz: [
        ['The puzzle box has a ___-digit lock.', ['four', 'two', 'ten'], 'Graded reader 1.'],
        ['The girls read the QR code with a ___.', ['tablet', 'book', 'radio'], 'Graded reader 1.'],
        ['Why can’t Saeed play?', ['He has broken his leg.', 'He is late.', 'He lost his boots.'], 'Graded reader 2.'],
        ['Saeed feels ___ when his team wins.', ['delighted', 'miserable', 'jealous'], 'Graded reader 2.'],
        ['What does Saeed make?', ['a vlog', 'a cake', 'a podcast only'], 'Graded reader 2.'],
        ['Saeed always keeps his ___.', ['promises', 'secrets only', 'boots'], 'Graded reader 2.']
      ] },
    /* ============ Unit 5 ============ */
    { u: 5, t: 'Inventions · الِاخْتِرَاعَاتُ', page: 37, ic: '1f4a1',
      read: { t: 'Ideas that changed the world', p: ['Some inventions changed the world: the wheel, the steam engine, electricity, the light bulb, the battery, photography, the radio, the aeroplane and the spacecraft. In medicine, the X-ray lets doctors see inside the body, vaccinations protect us from diseases, and antibiotics fight infections.', 'In a museum, Ali tells Eric that the word camera comes from the Arabic word qomrah, which means ‘dark place’, like a darkroom where photos were made. The scientist Ibn al-Haytham studied light and how we see, which helped later inventors.'] },
      learn: ['Inventions: electricity · light bulb · spacecraft · battery · photography · radio · wheel · steam engine · aeroplane · X-ray · vaccination · antibiotics.', 'camera ← Arabic qomrah (dark place).', 'Talk about inventions: It was invented in … · It changed …'],
      acts: [
        { k: 'match', t: 'Invention → use', pairs: [['light bulb', 'gives light'], ['X-ray', 'shows the inside of the body'], ['vaccination', 'protects us from diseases'], ['steam engine', 'moved early trains'], ['battery', 'stores electricity']] },
        { k: 'pick', t: 'Medical inventions', items: [['💡', 'vaccination'], ['💊', 'antibiotics'], ['👁️', 'X-ray'], ['🔬', 'microscope']] }
      ],
      quiz: [
        ['The word camera comes from the Arabic word ___.', ['qomrah', 'kitab', 'qalam'], 'The dialogue.'],
        ['___ fight infections.', ['Antibiotics', 'Batteries', 'Radios'], 'Vocabulary.'],
        ['Doctors use an ___ to see bones.', ['X-ray', 'aeroplane', 'engine'], 'Vocabulary.'],
        ['A ___ travels into space.', ['spacecraft', 'wheel', 'radio'], 'Vocabulary.'],
        ['Early trains used a ___ engine.', ['steam', 'light', 'battery'], 'Vocabulary.'],
        ['Which is the oldest invention?', ['the wheel', 'the radio', 'the spacecraft'], 'History.']
      ] },
    { u: 5, t: 'Relative pronouns · ضَمَائِرُ الْوَصْلِ', page: 39, ic: '1f3db-fe0f',
      read: { t: 'In the museum', p: ['Eric loves the museum: ‘This is the room where you can see lots of old inventions.’ Ali points to an old radio: ‘Marconi is the person who invented the radio. That’s the radio that my great-grandmother told me about.’', 'We use who for people, which or that for things, and where for places. The relative clause gives more information: A pilot is a person who flies a plane. A battery is a thing which stores electricity. A lab is a place where scientists do experiments.'] },
      learn: ['who → people: the person who invented it.', 'which / that → things: the radio which / that she told me about.', 'where → places: the room where you can see old inventions.'],
      acts: [
        { k: 'match', t: 'who, which or where?', fixed: ['who', 'which', 'where'], pairs: [['A doctor is a person ___ helps sick people.', 'who'], ['A hospital is a place ___ doctors work.', 'where'], ['A light bulb is a thing ___ gives light.', 'which'], ['An inventor is someone ___ makes new things.', 'who'], ['A museum is a place ___ you see old things.', 'where']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'Marconi|is|the|person|who|invented|the|radio', 'Marconi is the person who invented the radio']] }
      ],
      quiz: [
        ['Marconi is the person ___ invented the radio.', ['who', 'which', 'where'], 'who for people.'],
        ['This is the room ___ you can see old inventions.', ['where', 'who', 'which'], 'where for places.'],
        ['A battery is a thing ___ stores electricity.', ['which', 'who', 'where'], 'which for things.'],
        ['That’s the camera ___ my grandpa used.', ['that', 'who', 'where'], 'that for things.'],
        ['A lab is a place ___ scientists work.', ['where', 'who', 'which'], 'where for places.'],
        ['We use who for ___.', ['people', 'things', 'places'], 'Grammar.']
      ] },
    { u: 5, t: 'Book Club: A story about an invention · Health and medicine · Embedded questions', page: 42, ic: '1f9ee',
      read: { t: 'Plot, characters and setting', p: ['Today’s Book Club text is a story about an invention. The plot is what the story is about, the characters are the people in the story, and the setting is where and when it happens. Inventors, scientists and doctors are important because they make our lives better and help sick people.', 'Health and medicine: feel ill, feel better, get a prescription, take some pills, have an injection, have a temperature, have an X-ray, have an operation, do some research, carry out an experiment, make a discovery, win a prize. Embedded questions are polite: Can you tell us what we should do? Do you know if / whether it’s a new discovery? I wonder if you like Science.'] },
      learn: ['Story parts: plot · characters · setting.', 'Health: have a temperature → get a prescription → take some pills → feel better.', 'Embedded questions: Can you tell me where the lab is? (not where is the lab) · Do you know if it’s new?'],
      acts: [
        { k: 'match', t: 'Direct → polite question', pairs: [['Where is the lab?', 'Can you tell me where the lab is?'], ['Is it a new discovery?', 'Do you know if it’s a new discovery?'], ['What should we do?', 'Can you tell us what we should do?'], ['When does it open?', 'Do you know when it opens?']] },
        { k: 'order', t: 'أُرَتِّبُ خُطُوَاتِ زِيَارَةِ الطَّبِيبِ', words: 1, items: [['رَتِّبْ', 'feel ill|see the doctor|get a prescription|take some pills|feel better', 'feel ill see the doctor get a prescription take some pills feel better']] }
      ],
      quiz: [
        ['Can you tell me where the station ___?', ['is', 'is it', 'does'], 'Embedded questions: normal word order.'],
        ['Do you know ___ it’s a new discovery?', ['if', 'what', 'who'], 'if / whether.'],
        ['The doctor gives you a ___ for medicine.', ['prescription', 'trophy', 'battery'], 'Health.'],
        ['When your body is hot, you have a ___.', ['temperature', 'promise', 'vlog'], 'Health.'],
        ['Where and when a story happens is the ___.', ['setting', 'plot', 'character'], 'Book Club.'],
        ['Scientists ___ experiments.', ['carry out', 'carry on', 'take'], 'Collocations.']
      ] },
    { u: 5, t: 'Culture: Great inventors · English in action: Giving opinions', page: 46, ic: '1f30d',
      read: { t: 'Who was the most important inventor?', p: ['Inventions from many countries and times have changed our lives, from early writing and paper to printing, electricity and modern medicine. Students choose an inventor and research key dates, education, important people in the inventor’s life and the most important invention, then write a description.', 'After a History lesson, Kyle and William discuss: who was the most important inventor? Kyle thinks it was the person who invented electricity, because everything uses it. William disagrees: vaccinations save millions of lives. They use phrases to give and ask for opinions.'] },
      learn: ['Research an inventor: key dates · education · important people · main invention.', 'Opinions: I think … · In my opinion … · For me, … · What do you think?', 'Agreeing / disagreeing: You’re right. · I’m not sure about that.'],
      acts: [
        { k: 'match', t: 'Phrase → use', pairs: [['In my opinion, …', 'giving an opinion'], ['What do you think?', 'asking for an opinion'], ['You’re right.', 'agreeing'], ['I’m not sure about that.', 'disagreeing']] },
        { k: 'draw', t: 'Draw a timeline of an inventor’s life with four key dates.' }
      ],
      quiz: [
        ['William thinks ___ are the most important.', ['vaccinations', 'radios', 'cameras'], 'English in action.'],
        ['___ do you think?', ['What', 'Who', 'Where'], 'Asking for opinions.'],
        ['A polite way to disagree:', ['I’m not sure about that.', 'You’re wrong!', 'Stop!'], 'Disagreeing.'],
        ['When we research an inventor, we find key ___.', ['dates', 'recipes', 'songs'], 'Culture project.'],
        ['In my ___, electricity changed everything.', ['opinion', 'option', 'invention'], 'Opinions.'],
        ['Vaccinations ___ millions of lives.', ['save', 'lose', 'spend'], 'The dialogue.']
      ] },
    { u: 5, t: 'Reading & writing: The time capsule · A story about something exciting', page: 50, ic: '1f4e6',
      read: { t: 'Messages from the past', p: ['A time capsule is a box of objects and messages that people bury or hide for people in the future to open. In the story, students at a school open a time capsule from many years ago. Inside, they find letters, photos and objects from the past, and they learn how life and technology have changed.', 'Writing a story about something exciting that happened to you: set the scene (when, where, who), describe what happened in order using time words (First, Then, Suddenly, Finally), say how you felt with feeling words, and end with what you learned.'] },
      learn: ['Time capsule: a box of things from the past for the future.', 'Story order: First · Then · After that · Suddenly · Finally.', 'Use feelings: I was nervous / delighted / surprised.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَحْدَاثَ الْقِصَّةِ بِكَلِمَاتِ الزَّمَنِ', words: 1, items: [['رَتِّبْ', 'First|Then|Suddenly|Finally', 'First Then Suddenly Finally']] },
        { k: 'pick', t: 'Things to put in a time capsule today', items: [['📷', 'a photo'], ['✉️', 'a letter'], ['📱', 'an old phone'], ['📄', 'a newspaper']] }
      ],
      quiz: [
        ['A time capsule is opened ___.', ['in the future', 'the next minute', 'never'], 'Reading.'],
        ['A story starts by setting the ___.', ['scene', 'table', 'alarm'], 'Writing.'],
        ['Which word shows something unexpected?', ['Suddenly', 'Firstly', 'Usually'], 'Time words.'],
        ['The last event begins with ___.', ['Finally', 'First', 'Then'], 'Time words.'],
        ['In the capsule, the students found ___.', ['letters and photos', 'food', 'animals'], 'The story.'],
        ['A time capsule shows how life has ___.', ['changed', 'stopped', 'started'], 'The story.']
      ] },
    { u: 5, t: 'Graded readers: The Science Fair · Health Research', page: 54, ic: '1f4da',
      read: { t: 'Two science stories', p: ['At a science fair there are stands about electricity, light bulbs, batteries and robots, and about X-rays, vaccinations and antibiotics. Omar sees the man who wrote his favourite book about aeroplanes, but feels too shy to ask him to sign it. Later Omar helps the man, who asks how he can say thank you — and Omar asks him to sign his book!', 'Azza and Maryam do health research for homework. They visit a health centre where people have vaccinations, and a nurse shows them the room where people have injections. At the hospital a surgeon shows them an X-ray: is it a knee or a finger? ‘It’s an elbow!’ Their research is so good they might win the teacher’s prize.'] },
      learn: ['Story 1 uses relative pronouns: the man who wrote this book.', 'Story 2 uses places with where: the room where people have injections.', 'Message: be brave and curious.'],
      acts: [
        { k: 'match', t: 'Character → fact', pairs: [['Omar', 'wants the writer to sign his book'], ['Hamed', 'is Omar’s friend at the fair'], ['Azza and Maryam', 'do health research'], ['the surgeon', 'shows the girls an X-ray']] },
        { k: 'match', t: 'Place → what happens there', pairs: [['health centre', 'people have vaccinations'], ['hospital', 'people have operations and X-rays'], ['science fair', 'you find out about inventions']] }
      ],
      quiz: [
        ['Omar’s favourite book is about ___.', ['aeroplanes', 'robots', 'animals'], 'Graded reader 1.'],
        ['Why doesn’t Omar ask at first?', ['He feels shy.', 'He is angry.', 'He is ill.'], 'Graded reader 1.'],
        ['In the end the man ___ Omar’s book.', ['signs', 'buys', 'loses'], 'Graded reader 1.'],
        ['The girls first visit a ___.', ['health centre', 'museum', 'school'], 'Graded reader 2.'],
        ['The X-ray shows an ___.', ['elbow', 'knee', 'finger'], 'Graded reader 2.'],
        ['The girls might win the teacher’s ___.', ['prize', 'car', 'phone'], 'Graded reader 2.']
      ] },
    /* ============ Unit 6 ============ */
    { u: 6, t: 'Working hard at school · الِاجْتِهَادُ فِي الدِّرَاسَةِ', page: 63, ic: '1f393',
      read: { t: 'Study smart', p: ['To do well at school, work hard, concentrate in lessons and revise before a test. When you take a test, stay calm and do your best. If you pass a test, you feel proud; if you fail a test, you can learn from your mistakes and try again.', 'Students who achieve good grades often plan their time, ask questions and give a presentation confidently. Some students hope to study abroad one day. It is normal to feel nervous, but being organised helps.'] },
      learn: ['Phrases: work hard · achieve good grades · concentrate · revise · take a test · pass a test · fail a test · do your best · feel nervous · stay calm · give a presentation · study abroad.', 'Advice: You should revise every day. · Try to stay calm.', 'Opposites: pass ↔ fail · nervous ↔ calm.'],
      acts: [
        { k: 'match', t: 'Verb → phrase', pairs: [['achieve', 'good grades'], ['give', 'a presentation'], ['stay', 'calm'], ['study', 'abroad'], ['do', 'your best']] },
        { k: 'order', t: 'أُرَتِّبُ خُطُوَاتِ الِاسْتِعْدَادِ لِلِاخْتِبَارِ', words: 1, items: [['رَتِّبْ', 'concentrate in lessons|revise at home|stay calm|take the test|pass the test', 'concentrate in lessons revise at home stay calm take the test pass the test']] }
      ],
      quiz: [
        ['Before a test, you should ___.', ['revise', 'retire', 'forget'], 'Vocabulary.'],
        ['The opposite of pass a test is ___ a test.', ['fail', 'take', 'do'], 'Opposites.'],
        ['Try to stay ___ in an exam.', ['calm', 'nervous', 'miserable'], 'Vocabulary.'],
        ['To study in another country is to study ___.', ['abroad', 'aboard', 'around'], 'Vocabulary.'],
        ['She ___ a presentation about inventions.', ['gave', 'made up', 'kept'], 'give a presentation.'],
        ['Always do your ___.', ['best', 'good', 'well'], 'do your best.']
      ] },
    { u: 6, t: 'Verb patterns: -ing or infinitive · أَنْمَاطُ الْأَفْعَالِ', page: 65, ic: '1f4d6',
      read: { t: 'Healthy habits', p: ['Rosie is reading an article about healthy eating habits. ‘I keep reading articles about science! It’s so interesting!’ Manar agrees: ‘I always enjoy working hard in Science lessons. I hope to study Science at university one day.’', 'Some verbs are followed by -ing: enjoy, finish, keep, like, love, hate, don’t mind. When we finish making notes, we create quiz questions. Some verbs are followed by to + infinitive: hope, want, decide, learn, plan, need. I learned to make quizzes at my old school. Some verbs take an object + to: I asked Basma to make the cakes. Do you want me to make the dumplings?'] },
      learn: ['verb + -ing: enjoy, finish, keep, don’t mind — I enjoy reading.', 'verb + to: hope, want, decide, learn, plan — I hope to study Science.', 'verb + object + to: ask / want / tell someone to … — I asked Basma to make the cakes.'],
      acts: [
        { k: 'match', t: '-ing or to?', fixed: ['-ing', 'to'], pairs: [['I enjoy ___ (read).', '-ing'], ['I hope ___ (study) abroad.', 'to'], ['She finished ___ (write).', '-ing'], ['We decided ___ (go) home.', 'to'], ['He keeps ___ (ask) questions.', '-ing']] },
        { k: 'order', t: 'أُرَتِّبُ الْجُمْلَةَ', items: [['رَتِّبْ', 'I|asked|Basma|to|make|the|cakes', 'I asked Basma to make the cakes']] }
      ],
      quiz: [
        ['I enjoy ___ in Science lessons.', ['working', 'to work', 'work'], 'enjoy + -ing.'],
        ['I hope ___ Science at university.', ['to study', 'studying', 'study'], 'hope + to.'],
        ['When we finish ___ notes, we make a quiz.', ['making', 'to make', 'make'], 'finish + -ing.'],
        ['Do you want me ___ the dumplings?', ['to make', 'making', 'make'], 'want + object + to.'],
        ['I learned ___ quizzes at my old school.', ['to make', 'making', 'made'], 'learn + to.'],
        ['Rosie keeps ___ articles about science.', ['reading', 'to read', 'read'], 'keep + -ing.']
      ] },
    { u: 6, t: 'Book Club: A comedy story · The end of the school year', page: 68, ic: '1f3c6',
      read: { t: 'Prizegiving day', p: ['Today’s Book Club text is a comedy story. A comedy is funny, and something funny usually happens at the end. The story is about a school’s end-of-year celebration where things don’t go exactly as planned.', 'The end of the school year: prizegiving, speech, certificate, report card, prize, trophy, achievement. Feelings: grateful (you want to say thank you), enthusiastic (very interested and excited), optimistic (you think good things will happen), relieved (you stop worrying). How does your school celebrate? Do students get certificates, prizes and trophies?'] },
      learn: ['End of year: prizegiving · speech · certificate · report card · prize · trophy · achievement.', 'Feelings: grateful · enthusiastic · optimistic · relieved · thrilled.', 'Comedy story: funny, with a funny ending.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['trophy', 'a cup you win'], ['certificate', 'a paper that shows your achievement'], ['report card', 'shows your grades for the year'], ['speech', 'a formal talk to an audience'], ['prizegiving', 'a ceremony where students get prizes']] },
        { k: 'match', t: 'Situation → feeling', pairs: [['The test is over and you passed.', 'relieved'], ['Your teacher helped you a lot.', 'grateful'], ['You think next year will be great.', 'optimistic'], ['You can’t wait to start the project.', 'enthusiastic']] }
      ],
      quiz: [
        ['A cup you win in a competition is a ___.', ['trophy', 'speech', 'report card'], 'Vocabulary.'],
        ['Your grades for the year are on your ___.', ['report card', 'trophy', 'certificate only'], 'Vocabulary.'],
        ['You stop worrying: you feel ___.', ['relieved', 'jealous', 'confused'], 'Feelings.'],
        ['You want to say thank you: you feel ___.', ['grateful', 'miserable', 'nervous'], 'Feelings.'],
        ['A comedy story is ___.', ['funny', 'frightening', 'sad'], 'Book Club.'],
        ['The headteacher gives a ___ at prizegiving.', ['speech', 'trophy', 'pill'], 'Vocabulary.']
      ] },
    { u: 6, t: 'Culture: Learning around the world · English in action: Saying thank you', page: 72, ic: '1f30d',
      read: { t: 'Different ways to learn', p: ['Students learn in different ways around the world: learning through nature outdoors, learning by doing projects, learning with technology, and learning by teaching others. Students research a learning technique: where it is used, how it works, and the benefits for students and teachers.', 'The girls give Mrs Brown a thank you card before a special event. ‘Thanks a lot for my thank you card, girls!’ ‘You’re welcome, Mrs Brown!’ We say thank you with Thanks a lot · Thanks so much · Thanks a million · I’m really grateful · Many thanks, and respond with It’s a pleasure · Don’t mention it · You’re welcome · No problem · No worries.'] },
      learn: ['Learning techniques: outdoor learning · projects · technology · peer teaching.', 'Saying thank you: Thanks a lot / so much / a million · I’m really grateful · Many thanks.', 'Responding: It’s a pleasure · Don’t mention it · You’re welcome · No problem.'],
      acts: [
        { k: 'match', t: 'Thanks or response?', fixed: ['saying thanks', 'responding'], pairs: [['Thanks a million!', 'saying thanks'], ['It’s a pleasure.', 'responding'], ['I’m really grateful.', 'saying thanks'], ['Don’t mention it.', 'responding'], ['No worries.', 'responding']] },
        { k: 'pick', t: 'Ways to learn', items: [['🌍', 'learning through nature'], ['💻', 'learning with technology'], ['🤝', 'teaching each other'], ['🧩', 'projects and puzzles']] }
      ],
      quiz: [
        ['Who gets a thank you card?', ['Mrs Brown', 'Cara', 'Saeed'], 'English in action.'],
        ['A reply to “Thank you so much!”:', ['You’re welcome.', 'Thanks a lot.', 'Sorry.'], 'Responding.'],
        ['I’m really ___ for your help.', ['grateful', 'jealous', 'curious'], 'Saying thank you.'],
        ['Thanks a ___!', ['million', 'hundred', 'pleasure'], 'Expressions.'],
        ['Learning outside among plants is learning through ___.', ['nature', 'technology', 'tests'], 'Culture.'],
        ['Don’t ___ it.', ['mention', 'say', 'thank'], 'Responding.']
      ] },
    { u: 6, t: 'Reading & writing: Prizegiving · A letter about my favourite memory', page: 76, ic: '2709-fe0f',
      read: { t: 'The end-of-year event', p: ['The school prizegiving begins with a speech, and then students receive certificates, prizes and trophies for their achievements. Parents and teachers clap and everyone feels proud. Students also thank their teachers for a great year.', 'Writing a letter about your favourite memory of the school year: start with Dear …, say why you are writing, describe the memory (what happened, who was there, how you felt), thank the reader, and finish with Best wishes, / Yours, and your name.'] },
      learn: ['Letter: Dear … → why you are writing → your memory → thanks → Best wishes, + name.', 'Describe feelings: I was thrilled / proud / grateful.', 'Use past simple to tell what happened.'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ أَجْزَاءَ الرِّسَالَةِ', words: 1, items: [['رَتِّبْ', 'Dear Mrs Ruba,|I am writing to tell you about my favourite memory.|It was the science trip in March.|Thank you for a wonderful year.|Best wishes, Halima', 'Dear Mrs Ruba, I am writing to tell you about my favourite memory. It was the science trip in March. Thank you for a wonderful year. Best wishes, Halima']] },
        { k: 'draw', t: 'Draw your favourite memory of this school year and write two sentences about it.' }
      ],
      quiz: [
        ['A letter starts with ___.', ['Dear …', 'Best wishes', 'The end'], 'Letter writing.'],
        ['A friendly letter can end with ___.', ['Best wishes,', 'Dear,', 'Hello,'], 'Letter writing.'],
        ['To tell what happened, we use the ___.', ['past simple', 'future', 'imperative'], 'Grammar.'],
        ['At prizegiving, students receive ___.', ['certificates and prizes', 'pills', 'tickets'], 'Reading.'],
        ['The reason for writing comes ___.', ['at the start', 'at the end only', 'in the address'], 'Structure.'],
        ['I was ___ when I won the trophy.', ['thrilled', 'miserable', 'confused'], 'Feelings.']
      ] },
    { u: 6, t: 'Graded readers: Open Day · Thank You, Mrs Ruba!', page: 80, ic: '1f4da',
      read: { t: 'Two school stories', p: ['At Elliot’s school Open Day, he shows a family around. Their young boy Alfie watches experiments in the science lab and takes notes on his tablet. During the headteacher’s speech, the microphone and laptop stop working. ‘Don’t worry! Alfie can fix them,’ Elliot says. Alfie fixes them and the headteacher thanks him.', 'Mrs Ruba is a great teacher, and Zainab and Halima want to thank her. They love baking, so they make sweet treats: Zainab makes sweet dumplings and Halima asked Basma to make the cakes. In the classroom they say, ‘Thank you for being the best teacher ever!’ Mrs Ruba is thrilled: ‘It’s a pleasure, girls!’'] },
      learn: ['Story 1 uses would like + to: Would you like me to show you?', 'Story 2 uses want / ask + object + to: I asked Basma to make the cakes.', 'Message: help others and thank your teachers.'],
      acts: [
        { k: 'match', t: 'Character → fact', pairs: [['Elliot', 'shows a family around the school'], ['Alfie', 'fixes the microphone and laptop'], ['Zainab and Halima', 'bake treats for their teacher'], ['Mrs Ruba', 'is thrilled with the surprise']] },
        { k: 'order', t: 'أُرَتِّبُ أَحْدَاثَ الْقِصَّةِ الثَّانِيَةِ', words: 1, items: [['رَتِّبْ', 'they decide to thank Mrs Ruba|they bake sweet treats|they take them to class|they say thank you|Mrs Ruba is thrilled', 'they decide to thank Mrs Ruba they bake sweet treats they take them to class they say thank you Mrs Ruba is thrilled']] }
      ],
      quiz: [
        ['Open Day is for ___.', ['new students and their families', 'teachers only', 'tourists'], 'Graded reader 1.'],
        ['What stops working during the speech?', ['the microphone and laptop', 'the lights', 'the clock'], 'Graded reader 1.'],
        ['Alfie is very good with ___.', ['technology', 'cooking', 'football'], 'Graded reader 1.'],
        ['The girls love ___.', ['baking', 'swimming', 'drawing'], 'Graded reader 2.'],
        ['Who made the cakes?', ['Basma', 'Zainab', 'Mrs Ruba'], 'Graded reader 2.'],
        ['Mrs Ruba says, “It’s a ___, girls!”', ['pleasure', 'problem', 'prize'], 'Graded reader 2.']
      ] },
    { u: 6, t: 'WOW! Learning Club 2: Prizegiving talk · Science: Chronology', page: 88, ic: '23f0',
      read: { t: 'Putting events in order', p: ['At a prizegiving, Dana and Anood chat: ‘This is a great prizegiving, isn’t it?’ ‘Yes, it is! I loved the presentation about studying abroad.’ They use question tags and give opinions about the speeches.', 'Think like a scientist: how can we talk about chronology? Chronological order means putting events in the order they happened, from earliest to latest. A timeline shows dates from left to right. Students read about a famous young cellist, born in 1999, and complete a timeline of his life: when he started playing, his first prizes, and later concerts. Inventions can also be put on a timeline.'] },
      learn: ['Chronological order = the order events happened.', 'A timeline: dates from earliest to latest.', 'Time phrases: In 1999 … · Two years later … · After that … · Finally …'],
      acts: [
        { k: 'order', t: 'أُرَتِّبُ الِاخْتِرَاعَاتِ زَمَنِيًّا', words: 1, items: [['رَتِّبْ', 'the wheel|the steam engine|the light bulb|the aeroplane|the spacecraft', 'the wheel the steam engine the light bulb the aeroplane the spacecraft']] },
        { k: 'draw', t: 'Make a timeline of your own life with five important dates.' }
      ],
      quiz: [
        ['Chronological order means ___.', ['the order things happened', 'alphabetical order', 'size order'], 'Think like a scientist.'],
        ['A timeline shows events from ___.', ['earliest to latest', 'latest to earliest only', 'big to small'], 'Timelines.'],
        ['This is a great prizegiving, ___?', ['isn’t it', 'is it', 'doesn’t it'], 'Question tags.'],
        ['Which came first?', ['the wheel', 'the aeroplane', 'the spacecraft'], 'Chronology.'],
        ['Two years ___, he won a prize.', ['later', 'before', 'ago'], 'Time phrases.'],
        ['Anood loved the presentation about ___.', ['studying abroad', 'football', 'cooking'], 'The dialogue.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g08-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g08/english'] = {
    grade: 8, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'Class Books Team Together Oman 8A and 8B with Activity Book — Ministry of Education, Sultanate of Oman'
  };
})();
