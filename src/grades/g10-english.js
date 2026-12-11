/* src/grades/g10-english.js — الصف العاشر · اللغة الإنجليزية
   المصدر: English for Me — Classbook 10A + Skills Book 10A للفصل الأول (a)،
   وClassbook 10B + Skills Book 10B للفصل الثاني (b) — وزارة التعليم، سلطنة عُمان.
   ملاحظات النقل: tools/grades/g10/english/notes.md
   المعرّف = g10-en-<رمز الكتاب>-<رقم الدرس داخل الكتاب>.
   أنواع الأنشطة: pick · match · order · draw */
(() => {
  'use strict';
  const U = [
    { n: 1, sem: 1, bk: 'a', t: 'New Media · الْإِعْلَامُ الْجَدِيدُ', ic: '1f4f1', page: 1,
      ask: 'Could you spend a whole day without social media?',
      goals: ['أَقْرَأُ مَقَالًا عَنْ وَقْتِ الشَّاشَاتِ لَدَى الْمُرَاهِقِينَ.', 'أُقَارِنُ بِتَرَاكِيبِ الْمُقَارَنَةِ الْمُخْتَلِفَةِ، وَأَسْتَخْدِمُ الْأَفْعَالَ الْمُرَكَّبَةَ (phrasal verbs).', 'أَسْتَمِعُ إِلَى مُقَابَلَةٍ عَنْ مُسْتَقْبَلِ الصَّحَافَةِ، وَأَقْتَرِحُ وَأَرُدُّ عَلَى الِاقْتِرَاحَاتِ.', 'أَكْتُبُ مُلَخَّصًا يُقَارِنُ بَيْنَ مُخَطَّطَيْنِ دَائِرِيَّيْنِ، وَأُصَمِّمُ مُدَوَّنَةً مَعَ فَرِيقِي.'],
      concepts: ['new media', 'comparative structures', 'phrasal verbs', 'charts and graphs'],
      skills: ['true / false / not given', 'making suggestions', 'summarising pie charts'],
      values: ['Use technology wisely · أَسْتَخْدِمُ التِّقْنِيَةَ بِحِكْمَةٍ'] },
    { n: 2, sem: 1, bk: 'a', t: 'Climate Change · تَغَيُّرُ الْمُنَاخِ', ic: '1f30d', page: 13,
      ask: 'What is causing global temperatures to rise?',
      goals: ['أَقْرَأُ نُصُوصًا عِلْمِيَّةً عَنْ أَسْبَابِ تَغَيُّرِ الْمُنَاخِ وَآثَارِهِ.', 'أَبْنِي جُمَلَ السَّبَبِ وَالنَّتِيجَةِ، وَأُكَوِّنُ الْأَسْمَاءَ الْمُرَكَّبَةَ.', 'أُشَارِكُ فِي مُنَاظَرَةٍ، وَأُعَبِّرُ عَنِ الْمُوَافَقَةِ وَالِاعْتِرَاضِ، وَأَسْتَخْدِمُ النَّبْرَ.', 'أَكْتُبُ مَقَالَ رَأْيٍ، وَأُصَمِّمُ حَقِيبَةَ تَسَوُّقٍ قَابِلَةً لِإِعَادَةِ الِاسْتِخْدَامِ.'],
      concepts: ['greenhouse gases', 'cause and effect', 'compound nouns', 'carbon footprint'],
      skills: ['matching headings', 'debating', 'writing an opinion essay'],
      values: ['Protect our planet · أَحْمِي كَوْكَبَنَا'] },
    { n: 3, sem: 1, bk: 'a', t: 'Renewable Energy · الطَّاقَةُ الْمُتَجَدِّدَةُ', ic: '1f4a1', page: 25,
      ask: 'Which renewable energy source is best for Oman?',
      goals: ['أَقْرَأُ رَسَائِلَ إِلِكْتِرُونِيَّةً وَإِنْفُوجْرَافِيكَ عَنِ الطَّاقَةِ الْمُتَجَدِّدَةِ.', 'أَسْتَخْدِمُ أَدَوَاتِ الرَّبْطِ، وَأُكَوِّنُ الصِّفَاتِ بِاللَّوَاحِقِ.', 'أَعْرِضُ الْمَزَايَا وَالْعُيُوبَ، وَأُمَيِّزُ اللُّغَةَ الرَّسْمِيَّةَ مِنْ غَيْرِ الرَّسْمِيَّةِ.', 'أَكْتُبُ رِسَالَةَ طَلَبٍ، وَأُصَمِّمُ اخْتِرَاعًا يَعْمَلُ بِالطَّاقَةِ الْمُتَجَدِّدَةِ.'],
      concepts: ['solar, wind, geothermal, hydro', 'conjunctions', 'adjective suffixes', 'formal vs informal'],
      skills: ['reading emails', 'presenting pros and cons', 'writing a request email'],
      values: ['Save energy · أُرَشِّدُ الطَّاقَةَ'] },
    { n: 4, sem: 1, bk: 'a', t: 'Civilisation · الْحَضَارَةُ', ic: '1f3db-fe0f', page: 37,
      ask: 'What can ancient civilisations teach us today?',
      goals: ['أَقْرَأُ رِوَايَاتٍ تَارِيخِيَّةً عَنْ حَضَارَاتٍ قَدِيمَةٍ.', 'أَسْتَخْدِمُ الْمَبْنِيَّ لِلْمَجْهُولِ فِي الْمَاضِي، وَظُرُوفَ الدَّرَجَةِ.', 'أَسْتَمِعُ إِلَى نُصُوصٍ عَنْ قَادَةٍ عَالَمِيِّينَ وَالْأُمَمِ الْمُتَّحِدَةِ، وَأُنَوِّعُ رُدُودِي.', 'أَكْتُبُ سِيرَةً لِشَخْصِيَّةٍ عُمَانِيَّةٍ، وَأُعِدُّ نَشْرَةً عَنْ مَوْقِعٍ أَثَرِيٍّ فِي عُمَانَ.'],
      concepts: ['ancient empires', 'past passive', 'adverbs of degree', 'time phrases'],
      skills: ['reading historical texts', 'role play', 'writing a biography'],
      values: ['Value our heritage · أَعْتَزُّ بِتُرَاثِي'] },
    { n: 5, sem: 2, bk: 'b', t: 'Stories · الْقِصَصُ', ic: '1f4d6', page: 2,
      ask: 'What makes a good story?',
      goals: ['أَقْرَأُ وَأَسْتَمِعُ إِلَى قِصَصٍ مُتَنَوِّعَةٍ: خُرَافَاتٍ وَخَيَالٍ عِلْمِيٍّ وَحِكَايَاتٍ شَعْبِيَّةٍ.', 'أَسْتَخْدِمُ الْأَزْمِنَةَ الْمَاضِيَةَ فِي السَّرْدِ، وَأُمَيِّزُ الْمُرَادِفَاتِ وَالتَّشْبِيهَ وَالِاسْتِعَارَةَ.', 'أَحْكِي قِصَّةً مِنْ صُوَرٍ بِعِبَارَاتِ الْبِدَايَةِ وَالنِّهَايَةِ.', 'أُخَطِّطُ لِقِصَّةٍ وَأَكْتُبُهَا، وَأُحَوِّلُ قِصَّةً إِلَى قِصَّةٍ مُصَوَّرَةٍ.'],
      concepts: ['characters, setting, plot', 'past simple / past continuous', 'similes and metaphors', 'story phrases'],
      skills: ['predicting', 'storytelling', 'writing a story'],
      values: ['Learn from stories · أَتَعَلَّمُ مِنَ الْقِصَصِ'] },
    { n: 6, sem: 2, bk: 'b', t: 'Healthy Lifestyle · نَمَطُ الْحَيَاةِ الصِّحِّيُّ', ic: '1f3c3', page: 14,
      ask: 'What are the most important habits for a healthy life?',
      goals: ['أَقْرَأُ نَصَائِحَ وَنُصُوصًا عِلْمِيَّةً وَبَيَانِيَّةً عَنِ الصِّحَّةِ.', 'أُكَوِّنُ أَسْئِلَةَ نَعَمْ/لَا وَأَسْئِلَةَ Wh، وَأُجْرِي اسْتِبَانَةً.', 'أَصِفُ الْأَعْرَاضَ، وَأَطْلُبُ النَّصِيحَةَ وَأُقَدِّمُهَا.', 'أَكْتُبُ تَقْرِيرًا عَنْ نَتَائِجِ اسْتِبَانَةٍ، وَأُخَطِّطُ لِفَعَالِيَّةٍ صِحِّيَّةٍ.'],
      concepts: ['healthy habits', 'Yes/No and Wh- questions', 'symptoms', 'giving advice'],
      skills: ['doing a survey', 'doctor–patient dialogue', 'writing a report'],
      values: ['Look after your body · أَعْتَنِي بِجِسْمِي'] },
    { n: 7, sem: 2, bk: 'b', t: 'The Future of Transport · مُسْتَقْبَلُ النَّقْلِ', ic: '1f680', page: 26,
      ask: 'How will we travel in 2050?',
      goals: ['أَقْرَأُ مَقَالَاتٍ عَنْ وَسَائِلِ نَقْلٍ مُسْتَقْبَلِيَّةٍ.', 'أَتَنَبَّأُ بِالْمُسْتَقْبَلِ بِـ will وَ going to وَأَفْعَالِ الِاحْتِمَالِ.', 'أَفْهَمُ التَّعَابِيرَ الِاصْطِلَاحِيَّةَ، وَأُقَيِّمُ الْمَزَايَا وَالْعُيُوبَ.', 'أَكْتُبُ مَقَالَ رَأْيٍ، وَأَعْرِضُ وَسِيلَةَ نَقْلٍ جَدِيدَةً.'],
      concepts: ['hyperloop, flying cars, driverless cars', 'will / going to', 'may / might / could', 'idioms'],
      skills: ['matching titles', 'discussing opinions', 'advantages and disadvantages essay'],
      values: ['Think about the future · أُفَكِّرُ فِي الْمُسْتَقْبَلِ'] },
    { n: 8, sem: 2, bk: 'b', t: 'Entrepreneurship · رِيَادَةُ الْأَعْمَالِ', ic: '1f3c6', page: 38,
      ask: 'What does an entrepreneur need to be successful?',
      goals: ['أَقْرَأُ نُصُوصًا عَنْ رُوَّادِ الْأَعْمَالِ، وَأَتَعَرَّفُ رُوَّادًا عُمَانِيِّينَ.', 'أَسْتَخْدِمُ الضَّمَائِرَ غَيْرَ الْمُحَدَّدَةِ وَالصِّفَاتِ الْمُرَكَّبَةَ.', 'أَسْتَخْدِمُ لُغَةَ الْإِقْنَاعِ.', 'أَكْتُبُ رِسَالَةَ طَلَبِ دَعْمٍ، وَأُقَدِّمُ عَرْضًا تِجَارِيًّا.'],
      concepts: ['start-ups', 'indefinite pronouns', 'compound adjectives', 'persuasive language'],
      skills: ['reading articles', 'persuading', 'business pitch'],
      values: ['Be creative and hard-working · أَكُونُ مُبْدِعًا مُجْتَهِدًا'] }
  ];

  const L = [
    { u: 1, t: 'Overview: types of media', page: 1, ic: '1f4f1',
      read: { t: 'What is new media?', p: ['New media describes forms of media that are interactive and let users communicate digitally. It can be accessed on computers, smartphones and tablets.', 'New media includes social media platforms, blogs, video games, video streaming and online news sites. It makes it easier to share our lives and connect with people around the world. Traditional media includes newspapers, magazines, radio and TV.'] },
      learn: ['New media = interactive, digital (blogs, social media, streaming).', 'Traditional media = newspapers, magazines, radio, TV.', 'We access new media on smartphones, tablets and computers.'],
      acts: [
        { k: 'match', t: 'New or traditional?', fixed: ['new media', 'traditional media'], pairs: [['blog', 'new media'], ['newspaper', 'traditional media'], ['video streaming', 'new media'], ['radio', 'traditional media'], ['social media platform', 'new media']] },
        { k: 'pick', t: 'Devices for new media', items: [['📱', 'smartphone'], ['💻', 'laptop'], ['⌚', 'smart watch'], ['📷', 'camera']] }
      ],
      quiz: [
        ['New media is ___.', ['interactive and digital', 'only printed', 'only on the radio'], 'Definition.'],
        ['Which is NOT new media?', ['a printed magazine', 'a blog', 'a video game'], 'Types.'],
        ['A ___ is an online diary that people write and share.', ['blog', 'stereo', 'tablet'], 'Vocabulary.'],
        ['New media can be accessed on ___.', ['tablets', 'pencils', 'posters'], 'Devices.'],
        ['New media makes it easier to ___ with people.', ['connect', 'argue', 'sleep'], 'Main idea.'],
        ['Watching films online is called video ___.', ['streaming', 'printing', 'posting'], 'Vocabulary.']
      ] },
    { u: 1, t: 'Reading: Screenagers', page: 2, ic: '1f4d6',
      read: { t: '‘Screenagers’', p: ['Many teenagers today are “digital natives”: they have grown up with technology. Some are addicted to their phones and check them all the time, even late at night.', 'Too much screen time can affect sleep, concentration, physical health and face-to-face relationships. But experts say the content matters too: using screens to learn, create or talk to family can be positive. The key is balance.'] },
      learn: ['digital natives = people who grew up with technology.', 'Too much screen time can harm sleep and concentration.', 'Content matters: not all screen time is negative.'],
      acts: [
        { k: 'match', t: 'True, False or Not Given?', fixed: ['True', 'False', 'Not Given'], pairs: [['Many teenagers are addicted to their phones.', 'True'], ['All screen time is negative.', 'False'], ['Too much screen time can affect sleep.', 'True'], ['Teenagers in Oman use phones for 10 hours a day.', 'Not Given']] },
        { k: 'pick', t: 'Healthy screen habits', items: [['⏰', 'set time limits'], ['🛏️', 'no phone in bed'], ['📚', 'use screens to learn'], ['👨‍👩‍👧', 'talk face to face']] }
      ],
      quiz: [
        ['“Digital natives” grew up ___.', ['with technology', 'without electricity', 'in the desert'], 'Vocabulary.'],
        ['Too much screen time can affect ___.', ['sleep', 'the weather', 'prices'], 'Detail.'],
        ['According to experts, screen ___ matters too.', ['content', 'colour', 'size'], 'Detail.'],
        ['The key idea of the article is ___.', ['balance', 'buying new phones', 'playing more games'], 'Main idea.'],
        ['“Addicted” means ___.', ['unable to stop', 'bored', 'tired'], 'Vocabulary.'],
        ['“Not Given” means the text ___.', ['does not say', 'agrees', 'disagrees'], 'Reading skill.']
      ] },
    { u: 1, t: 'Grammar: comparative structures · phrasal verbs', page: 4, ic: '1f9e9',
      read: { t: 'Making comparisons', p: ['We compare with -er than / more … than: Boys are more interested in video games than girls. We use the -est / the most for superlatives, and the least for the smallest amount: Mum is the least interested.', 'We can also use as … as for equal things (Reading is as good as watching TV) and not as … as for unequal things. Phrasal verbs are a verb + particle with a new meaning: log on, switch off, look up, give up, find out.'] },
      learn: ['more … than · the most · the least.', 'as … as (equal) · not as … as (not equal).', 'Phrasal verbs: log on, switch off, look up, give up.'],
      acts: [
        { k: 'match', t: 'Phrasal verb → meaning', pairs: [['switch off', 'stop a device working'], ['look up', 'find information'], ['give up', 'stop doing a habit'], ['find out', 'discover']] },
        { k: 'order', words: 1, t: 'Make a sentence', items: [['Order', 'Reading|is|as|good|as|watching TV', 'Reading is as good as watching TV']] }
      ],
      quiz: [
        ['Sarah finds TV ___ entertaining than games.', ['more', 'most', 'as'], 'Comparative.'],
        ['David is ___ frequent player in the family.', ['the most', 'more', 'as'], 'Superlative.'],
        ['Watching TV is not ___ exciting as gaming.', ['as', 'than', 'more'], 'as … as.'],
        ['Mum is the ___ interested in games.', ['least', 'less than', 'as'], 'Superlative.'],
        ['Please ___ your phone in class.', ['switch off', 'look up', 'find out'], 'Phrasal verbs.'],
        ['I want to ___ more about blogs.', ['find out', 'give up', 'switch off'], 'Phrasal verbs.']
      ] },
    { u: 1, t: 'Listening & Speaking: the future of journalism', page: 6, ic: '1f3a7',
      read: { t: 'Is the newspaper dying?', p: ['In an interview, a journalist talks about the future of journalism. Social media reports news very fast, and anyone can post information, but it is not always a trusted source.', 'Fewer people read printed newspapers, while online news is growing. Good journalists check facts. When we make suggestions we say: Why don’t we…? How about…? Let’s… and we reply: That’s a good idea! / I’m not sure about that.'] },
      learn: ['Social media is fast but not always trusted.', 'Printed newspaper reading is falling; online news is rising.', 'Suggestions: Why don’t we…? How about…? Let’s…'],
      acts: [
        { k: 'match', t: 'Suggestion or response?', fixed: ['making a suggestion', 'responding'], pairs: [['Why don’t we start a blog?', 'making a suggestion'], ['That’s a great idea!', 'responding'], ['How about writing about robots?', 'making a suggestion'], ['I’m not sure about that.', 'responding']] },
        { k: 'pick', t: 'How to check if news is true', items: [['🔍', 'check the source'], ['📄', 'compare with other sites'], ['📅', 'check the date'], ['🧠', 'think before you share']] }
      ],
      quiz: [
        ['Social media is ___ at reporting news.', ['fast', 'slow', 'never'], 'Listening.'],
        ['Social media is not always a ___ source.', ['trusted', 'fast', 'popular'], 'Listening.'],
        ['The number of people reading printed newspapers is ___.', ['falling', 'rising', 'the same'], 'Trend.'],
        ['“How about…?” is used to ___.', ['make a suggestion', 'say goodbye', 'complain'], 'Function.'],
        ['A good journalist always ___ facts.', ['checks', 'invents', 'hides'], 'Detail.'],
        ['“That’s a good idea!” is a ___.', ['positive response', 'question', 'complaint'], 'Function.']
      ] },
    { u: 1, t: 'Writing: summarising two pie charts', page: 8, ic: '1f4dd',
      read: { t: 'Describing charts', p: ['There are different types of charts: pie charts, bar charts, column charts and line graphs. A summary of a chart starts by saying what the chart shows: The two pie charts illustrate the social media platforms used by men and women.', 'Then give an overview of the main trend (Overall, … is the most popular), compare the important details with numbers and percentages (40% of women compared to 35% of men), and use comparison words: while, whereas, similarly, however.'] },
      learn: ['Chart types: pie chart, bar chart, column chart, line graph.', 'Structure: introduction → overview → details with numbers.', 'Comparison words: while, whereas, similarly, however.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the summary', items: [['Order', 'what the charts show|overall trend|detailed comparison', 'what the charts show overall trend detailed comparison']] },
        { k: 'draw', t: 'Draw a pie chart of how you spend your free time, then write three sentences that summarise it.' }
      ],
      quiz: [
        ['A circle divided into parts is a ___.', ['pie chart', 'line graph', 'bar chart'], 'Chart types.'],
        ['A line graph is good for showing ___.', ['change over time', 'a recipe', 'a map'], 'Chart types.'],
        ['A summary begins by saying ___.', ['what the chart shows', 'your opinion', 'a story'], 'Structure.'],
        ['“Overall” introduces the ___.', ['main trend', 'last number', 'title'], 'Structure.'],
        ['40% of women ___ 35% of men use it.', ['compared to', 'because', 'so'], 'Comparing.'],
        ['Which word shows contrast?', ['whereas', 'also', 'similarly'], 'Linking words.']
      ] },
    { u: 1, t: 'Project: design a blog', page: 10, ic: '1f4bb',
      read: { t: 'My Blog About Building Robots', p: ['A blog is a website where someone writes regular posts about a topic they love. A good blog has a clear name, a home page, an “About” page, interesting posts with photos, and a contact page.', 'In this project, your team chooses a topic, plans the pages, writes the first post and presents the blog to the class. Remember to stay safe online: never share private information.'] },
      learn: ['Blog pages: Home, About, Blog posts, Contact.', 'A good post: catchy title, photos, short paragraphs.', 'Online safety: don’t share private information.'],
      acts: [
        { k: 'pick', t: 'Parts of a blog', items: [['🏠', 'Home page'], ['🙂', 'About page'], ['📝', 'Blog posts'], ['📧', 'Contact page']] },
        { k: 'draw', t: 'Design the home page of a blog about your hobby. Give it a name and write the title of your first post.' }
      ],
      quiz: [
        ['A blog is ___.', ['a website with regular posts', 'a printed book', 'a TV channel'], 'Definition.'],
        ['The “About” page tells readers ___.', ['who the writer is', 'the weather', 'the prices'], 'Blog pages.'],
        ['A good post has ___.', ['a catchy title', 'no pictures', 'very long paragraphs'], 'Good posts.'],
        ['Online, you should never share ___.', ['private information', 'your hobby', 'photos of nature'], 'Safety.'],
        ['In the project you work ___.', ['in a team', 'alone', 'with no plan'], 'Project.'],
        ['Noora’s blog is about building ___.', ['robots', 'houses', 'cars'], 'Example.']
      ] },
    { u: 2, t: 'Overview: what is climate change?', page: 13, ic: '1f30d',
      read: { t: 'A warming world', p: ['Climate change is a long-term change in the Earth’s weather patterns. Since the 1880s, the average global temperature has risen from about 13.7°C to almost 14.5°C.', 'Most scientists agree that the main cause is greenhouse gases, such as carbon dioxide, from burning fossil fuels like oil, coal and gas. These gases trap heat in the atmosphere like a blanket.'] },
      learn: ['Climate change = long-term change in weather patterns.', 'Global temperature has risen since the 1880s.', 'Greenhouse gases from fossil fuels trap heat.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['fossil fuels', 'oil, coal and gas'], ['greenhouse gas', 'gas that traps heat'], ['atmosphere', 'air around the Earth'], ['global warming', 'rise in world temperature']] },
        { k: 'pick', t: 'Signs of climate change', items: [['🌡️', 'higher temperatures'], ['🧊', 'melting ice'], ['🌊', 'rising sea levels'], ['⚡', 'extreme weather']] }
      ],
      quiz: [
        ['The main cause of climate change is ___.', ['greenhouse gases', 'the moon', 'earthquakes'], 'Cause.'],
        ['Oil, coal and gas are ___.', ['fossil fuels', 'renewable energy', 'metals'], 'Vocabulary.'],
        ['Greenhouse gases work like a ___.', ['blanket', 'fan', 'mirror'], 'Image.'],
        ['Since the 1880s the global temperature has ___.', ['risen', 'fallen', 'not changed'], 'Chart.'],
        ['Carbon dioxide is a ___.', ['greenhouse gas', 'metal', 'fuel'], 'Vocabulary.'],
        ['Climate change is a ___ change.', ['long-term', 'one-day', 'weekly'], 'Definition.']
      ] },
    { u: 2, t: 'Reading: causes, effects and solutions', page: 14, ic: '1f4d6',
      read: { t: 'Climate Change: five questions', p: ['The text has five paragraphs: What is climate change? What causes it? What are the effects? How can we stop it? What is our responsibility?', 'Effects include melting Arctic sea ice, rising sea levels, floods, droughts and danger for animals. Solutions include using renewable energy, planting trees, saving electricity and using less plastic. Every person, government and company has a responsibility.'] },
      learn: ['Effects: melting ice, rising seas, floods, droughts.', 'Solutions: renewable energy, trees, saving electricity.', 'Matching headings: find the main idea of each paragraph.'],
      acts: [
        { k: 'match', t: 'Heading → paragraph idea', pairs: [['What causes climate change?', 'burning fossil fuels'], ['What are the effects?', 'melting ice and floods'], ['How can we stop it?', 'renewable energy and trees'], ['What is our responsibility?', 'everyone must act']] },
        { k: 'pick', t: 'Solutions', items: [['☀️', 'solar power'], ['🌳', 'plant trees'], ['💡', 'save electricity'], ['🚲', 'ride a bike']] }
      ],
      quiz: [
        ['Melting Arctic ice is an ___ of climate change.', ['effect', 'cause', 'solution'], 'Cause/effect.'],
        ['Planting trees is a ___.', ['solution', 'cause', 'problem'], 'Solutions.'],
        ['To match headings, find each paragraph’s ___.', ['main idea', 'longest word', 'first number'], 'Reading skill.'],
        ['Rising sea levels can cause ___.', ['floods', 'snow', 'earthquakes'], 'Effects.'],
        ['Who is responsible for stopping climate change?', ['everyone', 'only scientists', 'nobody'], 'Main idea.'],
        ['A long period with no rain is a ___.', ['drought', 'flood', 'storm'], 'Vocabulary.']
      ] },
    { u: 2, t: 'Grammar: cause and effect · compound nouns', page: 16, ic: '1f9e9',
      read: { t: 'Linking causes and effects', p: ['The cause is what happens; the effect is the result. We can write the cause first: Global temperatures are rising, so the Arctic ice is melting. Or the effect first: The ice is melting because temperatures are rising.', 'Connectors: because, because of, due to, as a result, therefore, so, causes, leads to. A compound noun is made of two or more words: joined (sunglasses, classmate), with a hyphen (passer-by) or separate (fossil fuel, alarm clock).'] },
      learn: ['Cause → effect: so, therefore, as a result, leads to.', 'Effect ← cause: because, because of, due to.', 'Compound nouns: sunglasses · passer-by · fossil fuel.'],
      acts: [
        { k: 'match', t: 'Join the two words', pairs: [['sun', 'glasses'], ['thunder', 'storm'], ['fossil', 'fuel'], ['air', 'conditioner'], ['class', 'mate']] },
        { k: 'order', words: 1, t: 'Make a cause–effect sentence', items: [['Order', 'Temperatures are rising,|so|the ice|is melting', 'Temperatures are rising, so the ice is melting']] }
      ],
      quiz: [
        ['The ice is melting ___ temperatures are rising.', ['because', 'so', 'therefore'], 'Effect first.'],
        ['Fossil fuels are burned. ___, the air is polluted.', ['As a result', 'Because', 'Due'], 'Cause first.'],
        ['Floods happened ___ heavy rain.', ['due to', 'so', 'therefore'], 'due to + noun.'],
        ['Which is a compound noun?', ['textbook', 'beautiful', 'quickly'], 'Compound nouns.'],
        ['“passer-by” is written ___.', ['with a hyphen', 'as one word', 'as two words'], 'Forms.'],
        ['Pollution ___ to health problems.', ['leads', 'because', 'so'], 'leads to.']
      ] },
    { u: 2, t: 'Listening & Speaking: debate · carbon footprint', page: 18, ic: '1f5e3-fe0f',
      read: { t: 'Reduce your carbon footprint', p: ['Your carbon footprint is the amount of greenhouse gas your actions produce. You can reduce it: turn off devices you are not using, replace very old appliances, buy local food, boil only the water you need, and walk or share cars.', 'In a debate, speakers agree and disagree politely: I completely agree. / That’s a good point, but… / I’m afraid I disagree. We stress the important words to emphasise our point.'] },
      learn: ['carbon footprint = greenhouse gases from your actions.', 'Agree: I completely agree. Disagree: I’m afraid I disagree.', 'Stress key words to emphasise a point.'],
      acts: [
        { k: 'match', t: 'Agreeing or disagreeing?', fixed: ['agreeing', 'disagreeing'], pairs: [['I couldn’t agree more.', 'agreeing'], ['I’m afraid I disagree.', 'disagreeing'], ['That’s exactly what I think.', 'agreeing'], ['I see your point, but…', 'disagreeing']] },
        { k: 'pick', t: 'Ways to reduce your carbon footprint', items: [['🔋', 'turn off devices'], ['🥕', 'buy local food'], ['🚶', 'walk more'], ['♻️', 'recycle']] }
      ],
      quiz: [
        ['Your carbon footprint is the gas your ___ produce.', ['actions', 'friends', 'books'], 'Definition.'],
        ['Buying local food helps because transport ___ fossil fuels.', ['burns', 'saves', 'makes'], 'Reason.'],
        ['“I couldn’t agree more” means ___.', ['I agree completely', 'I disagree', 'I don’t know'], 'Function.'],
        ['A polite way to disagree:', ['I see your point, but…', 'You are wrong!', 'Be quiet.'], 'Politeness.'],
        ['In a debate, we stress words to ___.', ['emphasise points', 'speak quietly', 'finish quickly'], 'Pronunciation.'],
        ['Old fridges use ___ energy than new ones.', ['more', 'less', 'no'], 'Detail.']
      ] },
    { u: 2, t: 'Writing: an opinion essay on plastic', page: 20, ic: '1f4dd',
      read: { t: 'Plastic in our oceans', p: ['Every year about 8 million tonnes of plastic go into the oceans, and many sea animals die because they eat it or get trapped. Single-use plastics like bags, bottles and straws are a big problem.', 'An opinion essay has an introduction that states your opinion, body paragraphs with reasons and examples, and a conclusion that restates your opinion. Useful phrases: In my opinion… / Firstly… / Furthermore… / In conclusion…'] },
      learn: ['8 million tonnes of plastic enter the oceans each year.', 'Essay: introduction (opinion) → reasons → conclusion.', 'Phrases: In my opinion, Firstly, Furthermore, In conclusion.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the essay', items: [['Order', 'introduction and opinion|first reason|second reason|conclusion', 'introduction and opinion first reason second reason conclusion']] },
        { k: 'draw', t: 'Write an opinion essay plan: “Single-use plastic bags should be banned in Oman.” Write one reason for each paragraph.' }
      ],
      quiz: [
        ['About ___ tonnes of plastic enter the oceans each year.', ['8 million', '8 hundred', '8 thousand'], 'Fact.'],
        ['A plastic straw is a ___ plastic.', ['single-use', 'reusable', 'renewable'], 'Vocabulary.'],
        ['The writer’s opinion first appears in the ___.', ['introduction', 'conclusion only', 'title only'], 'Structure.'],
        ['“Furthermore” adds ___.', ['another reason', 'a contrast', 'the end'], 'Linking.'],
        ['“In conclusion” starts the ___ paragraph.', ['last', 'first', 'second'], 'Structure.'],
        ['Plastic in the ocean is also a threat to ___.', ['humans', 'the sun', 'rocks'], 'Detail.']
      ] },
    { u: 2, t: 'Project: a reusable shopping bag', page: 22, ic: '1f6cd-fe0f',
      read: { t: 'Our Reusable Shopping Bag', p: ['Your team designs a reusable shopping bag that people will want to use instead of plastic bags. Think about the material (cotton, jute, recycled plastic), the size, the handles and the design.', 'Then create a slogan and a short presentation explaining how the bag helps the environment. Each member has a role: designer, writer, presenter and researcher.'] },
      learn: ['Reusable bags replace single-use plastic bags.', 'Consider material, size, handles and design.', 'Add a slogan and present to the class.'],
      acts: [
        { k: 'pick', t: 'Good materials for a reusable bag', items: [['🪡', 'cotton'], ['🌾', 'jute'], ['♻️', 'recycled plastic'], ['🪡', 'wool']] },
        { k: 'draw', t: 'Draw your reusable shopping bag and write a catchy slogan on it.' }
      ],
      quiz: [
        ['A reusable bag can be used ___.', ['many times', 'once', 'never'], 'Vocabulary.'],
        ['Which is a natural material?', ['cotton', 'plastic', 'glass'], 'Materials.'],
        ['A slogan is ___.', ['a short, catchy phrase', 'a long essay', 'a price'], 'Vocabulary.'],
        ['The aim of the bag is to reduce ___.', ['plastic waste', 'shopping', 'money'], 'Aim.'],
        ['In a team, each member has a ___.', ['role', 'bag', 'problem'], 'Teamwork.'],
        ['“Recycled” means ___.', ['made from used materials', 'brand new', 'broken'], 'Vocabulary.']
      ] },
    { u: 3, t: 'Overview: types of renewable energy', page: 25, ic: '2600-fe0f',
      read: { t: 'Energy that never runs out', p: ['Renewable energy comes from sources that do not run out: the sun (solar), the wind, moving water (hydro), heat inside the Earth (geothermal) and plants (biofuel).', 'Non-renewable energy, like oil and gas, will run out one day and causes pollution. Oman has a lot of sunshine and wind, so solar and wind power are very useful here.'] },
      learn: ['Renewable: solar, wind, hydro, geothermal, biofuel.', 'Non-renewable: oil, gas, coal — they will run out.', 'Oman has strong sun and wind.'],
      acts: [
        { k: 'match', t: 'Source → type of energy', pairs: [['the sun', 'solar'], ['moving water', 'hydro'], ['heat inside the Earth', 'geothermal'], ['plants', 'biofuel'], ['moving air', 'wind']] },
        { k: 'match', t: 'Renewable or non-renewable?', fixed: ['renewable', 'non-renewable'], pairs: [['solar', 'renewable'], ['oil', 'non-renewable'], ['wind', 'renewable'], ['coal', 'non-renewable']] }
      ],
      quiz: [
        ['Energy from the sun is ___.', ['solar', 'hydro', 'geothermal'], 'Types.'],
        ['Geothermal energy comes from ___.', ['heat inside the Earth', 'the wind', 'the moon'], 'Types.'],
        ['Oil is ___.', ['non-renewable', 'renewable', 'endless'], 'Classification.'],
        ['Hydro power uses ___.', ['moving water', 'sunlight', 'sand'], 'Types.'],
        ['Oman is good for solar power because it has a lot of ___.', ['sunshine', 'snow', 'rain'], 'Oman.'],
        ['Renewable energy will ___.', ['not run out', 'run out soon', 'pollute more'], 'Definition.']
      ] },
    { u: 3, t: 'Reading: emails about an invention', page: 26, ic: '1f4e7',
      read: { t: 'Hi Bill…', p: ['Luke emails his friend Bill to ask for help with a school project: designing an invention powered by renewable energy. His idea is an automatic shopping trolley that moves by itself, powered by the lights in the mall through small solar panels.', 'Bill replies with advice and attaches an infographic about renewable energy facts. Informal emails start with Hi… and use contractions (I’m, it’s) and friendly phrases like Hope you’re well!'] },
      learn: ['Purpose of Luke’s email: asking for help with a project.', 'The trolley is powered by light through solar panels.', 'Informal emails: Hi, contractions, friendly tone.'],
      acts: [
        { k: 'match', t: 'Formal or informal?', fixed: ['formal', 'informal'], pairs: [['Hi Bill', 'informal'], ['Dear Mr Brown', 'formal'], ['See you soon!', 'informal'], ['Yours sincerely', 'formal'], ['I’m', 'informal']] },
        { k: 'pick', t: 'Renewable energy facts', items: [['☀️', 'solar panels use sunlight'], ['💨', 'wind turbines use wind'], ['💧', 'dams use moving water'], ['🌋', 'geothermal uses Earth’s heat']] }
      ],
      quiz: [
        ['Why does Luke email Bill?', ['to ask for help with a project', 'to complain', 'to invite him'], 'Purpose.'],
        ['Luke’s invention is an automatic ___.', ['shopping trolley', 'car', 'fan'], 'Detail.'],
        ['The trolley gets energy from ___.', ['the lights in the mall', 'petrol', 'batteries only'], 'Detail.'],
        ['Bill attaches ___.', ['an infographic', 'a video', 'a song'], 'Detail.'],
        ['“Hi Bill” is ___.', ['informal', 'formal', 'rude'], 'Register.'],
        ['Contractions like “I’m” are common in ___ writing.', ['informal', 'formal', 'legal'], 'Register.']
      ] },
    { u: 3, t: 'Grammar: conjunctions · adjective suffixes', page: 28, ic: '1f9e9',
      read: { t: 'Linking and describing', p: ['Conjunctions join ideas. To add: moreover, in addition, also. To contrast: however, although, but. To give results: therefore, as a result, so. To give reasons: because, since. Example: Renewable energy is clean. Moreover, it will not run out.', 'We form adjectives with suffixes: renew + able = renewable, beauty + ful = beautiful, fame + ous = famous, create + ive = creative, environment + al = environmental, use + less = useless.'] },
      learn: ['Add: moreover, in addition · Contrast: however, although.', 'Result: therefore, as a result · Reason: because, since.', 'Suffixes: -able, -ful, -ous, -ive, -al, -less.'],
      acts: [
        { k: 'match', t: 'Root + suffix → adjective', pairs: [['renew + able', 'renewable'], ['beauty + ful', 'beautiful'], ['fame + ous', 'famous'], ['create + ive', 'creative'], ['environment + al', 'environmental']] },
        { k: 'match', t: 'Conjunction → use', fixed: ['adding', 'contrasting', 'result'], pairs: [['moreover', 'adding'], ['however', 'contrasting'], ['therefore', 'result'], ['in addition', 'adding']] }
      ],
      quiz: [
        ['Solar power is clean. ___, it is cheap.', ['Moreover', 'However', 'Although'], 'Adding.'],
        ['Wind power is clean. ___, it is noisy.', ['However', 'Moreover', 'Therefore'], 'Contrast.'],
        ['It is sunny in Oman. ___, solar power works well.', ['Therefore', 'However', 'Although'], 'Result.'],
        ['create + ive = ___', ['creative', 'createful', 'createous'], 'Suffixes.'],
        ['Something that can be renewed is ___.', ['renewable', 'renewful', 'renewous'], 'Suffixes.'],
        ['Which suffix means “without”?', ['-less', '-ful', '-ous'], 'Suffixes.']
      ] },
    { u: 3, t: 'Listening & Speaking: advantages and disadvantages', page: 30, ic: '1f3a7',
      read: { t: 'Solar steam generator', p: ['In a presentation, students describe an invention: a solar steam generator that uses sunlight to heat water and make steam to produce electricity.', 'They talk about advantages (clean, free energy, good for sunny countries) and disadvantages (expensive to build, does not work well at night or when it is cloudy). Useful language: The greatest advantage of… is… / One disadvantage is… / Overall, the advantages outweigh the disadvantages.'] },
      learn: ['Advantages of solar: clean, free, good for sunny places.', 'Disadvantages: expensive to build, less power at night.', 'Overall, the advantages outweigh the disadvantages.'],
      acts: [
        { k: 'match', t: 'Advantage or disadvantage of solar power?', fixed: ['advantage', 'disadvantage'], pairs: [['It is clean.', 'advantage'], ['It is expensive to install.', 'disadvantage'], ['Sunlight is free.', 'advantage'], ['It works less at night.', 'disadvantage']] },
        { k: 'pick', t: 'Renewable energy ideas for Oman', items: [['☀️', 'solar farms'], ['💨', 'wind farms'], ['🏫', 'solar panels on schools'], ['🚗', 'electric cars']] }
      ],
      quiz: [
        ['The solar steam generator uses ___ to heat water.', ['sunlight', 'gas', 'coal'], 'Detail.'],
        ['A disadvantage of solar power is ___.', ['it works less at night', 'it is dirty', 'it runs out'], 'Disadvantages.'],
        ['“The main benefit of…” introduces an ___.', ['advantage', 'disadvantage', 'example'], 'Language.'],
        ['“Outweigh” means ___.', ['are more important than', 'are less than', 'are equal to'], 'Vocabulary.'],
        ['Solar power is good for ___ countries.', ['sunny', 'cold', 'cloudy'], 'Detail.'],
        ['“One disadvantage is…” introduces a ___.', ['problem', 'benefit', 'question'], 'Language.']
      ] },
    { u: 3, t: 'Writing: a request email', page: 32, ic: '1f4dd',
      read: { t: 'Dear Mr Brown', p: ['Mazin, a student at a college of science and technology, writes a formal email to Mr Brown at the Miraah solar project to ask if his class can visit. He explains who he is, why they want to visit, what they want to do and when.', 'A formal request email has a clear subject, a formal greeting (Dear Mr/Ms…), a polite request (I would be grateful if… / Would it be possible to…?), details, and a formal closing (I look forward to hearing from you. Yours sincerely,).'] },
      learn: ['Purpose: to make a request.', 'Polite requests: I would be grateful if… / Would it be possible…?', 'Closing: I look forward to hearing from you. Yours sincerely.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the email', items: [['Order', 'Dear Mr Brown,|who I am|my request and details|I look forward to hearing from you.|Yours sincerely, Mazin', 'Dear Mr Brown, who I am my request and details I look forward to hearing from you. Yours sincerely, Mazin']] },
        { k: 'draw', t: 'Write a formal email to a company asking if your class can visit their wind farm.' }
      ],
      quiz: [
        ['The purpose of Mazin’s email is to ___.', ['make a request', 'complain', 'invite'], 'Purpose.'],
        ['Mazin wants to visit the ___ project.', ['Miraah solar', 'wind', 'oil'], 'Detail.'],
        ['A polite request: “Would it be ___ to visit?”', ['possible', 'possibly', 'possibility'], 'Language.'],
        ['A formal email ends with ___.', ['Yours sincerely', 'See ya!', 'Bye bye'], 'Register.'],
        ['“I look forward to ___ from you.”', ['hearing', 'hear', 'heard'], 'Grammar.'],
        ['A formal greeting is ___.', ['Dear Mr Brown', 'Hey Bill', 'Hi mate'], 'Register.']
      ] },
    { u: 3, t: 'Project: an invention powered by renewable energy', page: 34, ic: '1f4a1',
      read: { t: 'Our Invention: The Solar Case', p: ['One team designed “The Solar Case”, a school bag with solar panels that charges phones and tablets while students walk to school.', 'To present an invention, explain the problem it solves, how it works, the type of renewable energy it uses, its advantages and disadvantages, and then answer questions from the audience.'] },
      learn: ['The Solar Case charges devices with sunlight.', 'Presentation: problem → how it works → energy → pros/cons.', 'End with “Any questions?”'],
      acts: [
        { k: 'order', words: 1, t: 'Order the presentation', items: [['Order', 'the problem|how it works|the energy source|advantages and disadvantages|any questions?', 'the problem how it works the energy source advantages and disadvantages any questions?']] },
        { k: 'draw', t: 'Draw and label an invention powered by solar or wind energy that would help people in Oman.' }
      ],
      quiz: [
        ['The Solar Case is a ___.', ['school bag', 'car', 'house'], 'Detail.'],
        ['It charges devices using ___.', ['sunlight', 'petrol', 'water'], 'Detail.'],
        ['A presentation starts by explaining the ___.', ['problem', 'price only', 'ending'], 'Structure.'],
        ['At the end, presenters ask ___.', ['Any questions?', 'Why are you here?', 'Who are you?'], 'Structure.'],
        ['An invention should ___ a problem.', ['solve', 'create', 'hide'], 'Purpose.'],
        ['A good team presentation shares ___.', ['the roles', 'one speaker only', 'no plan'], 'Teamwork.']
      ] },
    { u: 4, t: 'Overview: ancient civilisation facts', page: 37, ic: '1f3db-fe0f',
      read: { t: 'Great civilisations', p: ['A civilisation is an advanced society with cities, government, writing, art and trade. Famous ancient civilisations include Egypt, Mesopotamia (the Sumerians), Greece, Rome, China and the Indus Valley.', 'Oman also has an ancient history: the land of Magan traded copper with Mesopotamia, and frankincense from Dhofar was traded around the world.'] },
      learn: ['Civilisation = cities, government, writing, art, trade.', 'Egypt, Mesopotamia, Greece, Rome, China, Indus Valley.', 'Ancient Oman (Magan) traded copper and frankincense.'],
      acts: [
        { k: 'match', t: 'Civilisation → famous for', pairs: [['Egypt', 'the pyramids'], ['Sumerians', 'cuneiform writing'], ['Rome', 'the Colosseum'], ['China', 'the Great Wall'], ['Magan (Oman)', 'copper trade']] },
        { k: 'pick', t: 'Signs of a civilisation', items: [['🏙️', 'cities'], ['✍️', 'writing'], ['⚖️', 'laws'], ['⛵', 'trade']] }
      ],
      quiz: [
        ['Cuneiform was invented by the ___.', ['Sumerians', 'Romans', 'Chinese'], 'Facts.'],
        ['The pyramids are in ___.', ['Egypt', 'Greece', 'China'], 'Facts.'],
        ['Ancient Oman was called ___.', ['Magan', 'Ubar only', 'Persia'], 'Oman.'],
        ['Magan traded ___ with Mesopotamia.', ['copper', 'oil', 'cotton'], 'Oman.'],
        ['Frankincense comes from ___.', ['Dhofar', 'Musandam', 'Muscat'], 'Oman.'],
        ['A civilisation usually has ___.', ['writing and cities', 'no laws', 'no trade'], 'Definition.']
      ] },
    { u: 4, t: 'Reading: voices from the past', page: 38, ic: '1f4d6',
      read: { t: 'Voices from the Past', p: ['Four teenagers from the past describe their lives. Livia lives in Rome in 100 AD; her father took her to the Colosseum, which can seat 50,000 people and was built with a new material: concrete.', 'Other teenagers describe life in Ancient Egypt by the Nile, in China and in Mesopotamia. Using clues in the texts and a map, readers identify each civilisation.'] },
      learn: ['Livia: Rome, 100 AD, the Colosseum, concrete.', 'Use clues (places, buildings, inventions) to identify a civilisation.', 'Read for specific information.'],
      acts: [
        { k: 'match', t: 'Clue → civilisation', pairs: [['the Colosseum', 'Rome'], ['the River Nile', 'Ancient Egypt'], ['the Great Wall', 'Ancient China'], ['clay tablets with cuneiform', 'Mesopotamia']] },
        { k: 'pick', t: 'What did Livia see?', items: [['🏟️', 'the Colosseum'], ['🧱', 'concrete'], ['⚽', 'sports and games'], ['🏛️', 'the capital city']] }
      ],
      quiz: [
        ['Livia lives in ___.', ['Rome', 'Egypt', 'China'], 'Detail.'],
        ['The Colosseum can seat about ___ people.', ['50,000', '5,000', '500'], 'Detail.'],
        ['The Colosseum was built using ___.', ['concrete', 'plastic', 'steel'], 'Detail.'],
        ['Livia’s story takes place in ___.', ['100 AD', '2000 AD', '1500 BC'], 'Detail.'],
        ['Romans were very interested in ___.', ['sports and games', 'computers', 'flying'], 'Detail.'],
        ['To identify each civilisation, use ___.', ['clues in the text', 'the page number', 'the title only'], 'Reading skill.']
      ] },
    { u: 4, t: 'Grammar: the past passive · adverbs of degree', page: 40, ic: '1f9e9',
      read: { t: 'It was built…', p: ['We use the passive when the action is more important than who did it: The Colosseum was built in the 1st century. Form: was/were + past participle. We add “by” to say who did it: Cuneiform was invented by the Sumerians.', 'Adverbs of degree make adjectives stronger or weaker: extremely, very, really, quite, fairly, a bit. The pyramids are extremely old. The museum was quite interesting.'] },
      learn: ['Past passive: was/were + past participle.', 'Use “by” for who did it.', 'Degree: extremely > very > quite > a bit.'],
      acts: [
        { k: 'match', t: 'Active → passive', pairs: [['The Sumerians invented cuneiform.', 'Cuneiform was invented by the Sumerians.'], ['Archaeologists found Ubar.', 'Ubar was found by archaeologists.'], ['A volcano destroyed Pompeii.', 'Pompeii was destroyed by a volcano.']] },
        { k: 'order', words: 1, t: 'Make a passive sentence', items: [['Order', 'The pyramids|were|built|thousands of years ago', 'The pyramids were built thousands of years ago']] }
      ],
      quiz: [
        ['Cuneiform ___ by the Sumerians.', ['was invented', 'invented', 'is inventing'], 'Past passive.'],
        ['The pyramids ___ by the Egyptians.', ['were built', 'was built', 'built'], 'Plural.'],
        ['The Lost City of Ubar was ___ by archaeologists.', ['found', 'find', 'finding'], 'Past participle.'],
        ['We use the passive when the ___ is more important.', ['action', 'doer', 'place'], 'Use.'],
        ['Which is strongest?', ['extremely', 'quite', 'a bit'], 'Degree.'],
        ['Ahmed bin Majid ___ born in Oman.', ['was', 'were', 'is'], 'Passive-like.']
      ] },
    { u: 4, t: 'Listening & Speaking: great leaders · the United Nations', page: 42, ic: '1f3a7',
      read: { t: 'Ideas that changed the world', p: ['Many leaders had great ideas about living together: Martin Luther King dreamed of a world without racism; Gandhi said that “an eye for an eye” makes the whole world blind; Malala believes one child, one teacher, one book and one pen can change the world.', 'The United Nations was founded in 1945 to keep peace between nations. In 1948 it adopted the Universal Declaration of Human Rights. To vary responses we say: Absolutely! / I see what you mean. / That’s an interesting point.'] },
      learn: ['UN founded 1945 · Universal Declaration of Human Rights 1948.', 'Leaders: King (equality), Gandhi (peace), Malala (education).', 'Vary responses: Absolutely! / I see what you mean.'],
      acts: [
        { k: 'match', t: 'Leader → idea', pairs: [['Martin Luther King', 'equality'], ['Mahatma Gandhi', 'peace without violence'], ['Malala Yousafzai', 'education for all']] },
        { k: 'pick', t: 'Values of the United Nations', items: [['🕊️', 'peace'], ['🤝', 'cooperation'], ['⚖️', 'human rights'], ['📚', 'education']] }
      ],
      quiz: [
        ['The United Nations was founded in ___.', ['1945', '1900', '2000'], 'Fact.'],
        ['The Universal Declaration of Human Rights was adopted in ___.', ['1948', '1958', '1938'], 'Fact.'],
        ['Malala believes in ___.', ['education', 'war', 'money'], 'Idea.'],
        ['Gandhi believed in ___.', ['non-violence', 'revenge', 'wealth'], 'Idea.'],
        ['The UN’s main aim is to keep ___.', ['peace', 'secrets', 'borders closed'], 'Aim.'],
        ['“I see what you mean” is a way to ___.', ['respond', 'complain', 'say goodbye'], 'Function.']
      ] },
    { u: 4, t: 'Writing: a biography of Ahmed bin Majid', page: 44, ic: '1f4dd',
      read: { t: 'The Lion of the Sea', p: ['Ahmed bin Majid was a famous Omani sailor and navigator, known as the “Lion of the Sea”. He was born around 1421 in Oman into a family of professional sailors and learned navigation at a young age.', 'He was famous for his skill in sailing, for writing many books and poems about navigation, and for his knowledge of the stars and the Indian Ocean. A biography tells a life in time order using phrases like: was born in…, at the age of…, later…, in his final years…'] },
      learn: ['Ahmed bin Majid: Omani navigator, “Lion of the Sea”, born c. 1421.', 'Famous for sailing, navigation books and knowledge of stars.', 'Biography: time order + time phrases.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the biography', items: [['Order', 'He was born in Oman.|He learned sailing as a boy.|He became a famous navigator.|He wrote books about navigation.', 'He was born in Oman. He learned sailing as a boy. He became a famous navigator. He wrote books about navigation.']] },
        { k: 'draw', t: 'Write a short biography of a famous Omani person. Use time phrases: was born in, at the age of, later, today.' }
      ],
      quiz: [
        ['Ahmed bin Majid was known as the “Lion of the ___”.', ['Sea', 'Desert', 'Mountains'], 'Detail.'],
        ['He was born around ___.', ['1421', '1921', '1021'], 'Detail.'],
        ['His family were ___.', ['sailors', 'farmers', 'doctors'], 'Detail.'],
        ['He wrote books about ___.', ['navigation', 'cooking', 'football'], 'Detail.'],
        ['A biography is written in ___ order.', ['time', 'random', 'alphabetical'], 'Genre.'],
        ['Which is a time phrase?', ['at the age of', 'because of', 'in addition'], 'Language.']
      ] },
    { u: 4, t: 'Project: a leaflet about Al Baleed', page: 46, ic: '1f9ed',
      read: { t: 'Al Baleed Archaeological Park', p: ['Al Baleed in Salalah is the site of the ancient city of Zafar, an important port for the frankincense trade. It is part of the UNESCO World Heritage site “Land of Frankincense” and has a museum of history and the sea.', 'A tourist leaflet has a catchy title, short sections (history, what to see, opening times, how to get there), photos or drawings, and persuasive language to invite visitors.'] },
      learn: ['Al Baleed, Salalah: ancient port of Zafar.', 'Part of the UNESCO “Land of Frankincense”.', 'Leaflet: title, sections, pictures, persuasive language.'],
      acts: [
        { k: 'pick', t: 'Sections of a leaflet', items: [['🏛️', 'history'], ['👀', 'what to see'], ['⏰', 'opening times'], ['🧭', 'how to get there']] },
        { k: 'draw', t: 'Design a leaflet about an archaeological site in Oman, such as Bat, Bahla Fort or Al Baleed.' }
      ],
      quiz: [
        ['Al Baleed is in ___.', ['Salalah', 'Sohar', 'Sur'], 'Place.'],
        ['Al Baleed was an important port for ___.', ['frankincense', 'oil', 'cars'], 'History.'],
        ['Al Baleed is part of a ___ site.', ['UNESCO World Heritage', 'shopping', 'sports'], 'Heritage.'],
        ['A leaflet uses ___ language to invite visitors.', ['persuasive', 'angry', 'boring'], 'Genre.'],
        ['“Opening times” tell visitors ___.', ['when to visit', 'what to eat', 'who built it'], 'Sections.'],
        ['The ancient city at Al Baleed was called ___.', ['Zafar', 'Magan', 'Rome'], 'History.']
      ] },
    { u: 5, t: 'Overview: elements of a story', page: 2, ic: '1f4d6',
      read: { t: 'What makes a story?', p: ['Every story has characters (people or animals), a setting (where and when: a forest, the ocean, a city), and a plot with a beginning, a middle and an end.', 'There are many types of stories: fables with a moral, mysteries, comedies, science fiction and folk tales such as the adventures of Sinbad. Stories often include a problem (the conflict) and a climax, the most exciting moment.'] },
      learn: ['Characters · setting · plot (beginning, middle, end).', 'Types: fable, mystery, comedy, science fiction, folk tale.', 'Conflict = the problem · climax = the most exciting moment.'],
      acts: [
        { k: 'match', t: 'Word → category', fixed: ['characters', 'setting', 'parts of a story', 'type of story'], pairs: [['Sinbad', 'characters'], ['forest', 'setting'], ['beginning', 'parts of a story'], ['fable', 'type of story'], ['ocean', 'setting'], ['mystery', 'type of story']] },
        { k: 'pick', t: 'Types of stories', items: [['🦊', 'fable'], ['🔍', 'mystery'], ['😂', 'comedy'], ['🚀', 'science fiction']] }
      ],
      quiz: [
        ['Where and when a story happens is the ___.', ['setting', 'plot', 'moral'], 'Elements.'],
        ['A short story with animals and a moral is a ___.', ['fable', 'report', 'biography'], 'Types.'],
        ['The most exciting moment of a story is the ___.', ['climax', 'title', 'setting'], 'Plot.'],
        ['The problem in a story is the ___.', ['conflict', 'ending', 'character'], 'Plot.'],
        ['Sinbad is a ___.', ['character', 'setting', 'moral'], 'Elements.'],
        ['A plot has a beginning, a middle and an ___.', ['end', 'answer', 'index'], 'Plot.']
      ] },
    { u: 5, t: 'Reading: How the Bear Lost its Tail · Space Waste!', page: 4, ic: '1f43b',
      read: { t: 'Two very different stories', p: ['In the folk tale “How the Bear Lost its Tail”, Bear once had a long black tail. Fox, who had caught some fish, tricked Bear into putting his tail through a hole in the ice to fish. The water froze, and when Bear pulled, his tail broke off. That is why bears have short tails.', 'In the science fiction story “Space Waste!”, leaders meet because Earth is full of rubbish. A scientist suggests sending all the waste into space — but it comes back and causes disaster. Predicting from titles and pictures and finding key words in questions help us read faster.'] },
      learn: ['Fox tricked Bear → Bear lost his tail in the ice.', 'Space Waste!: sending rubbish into space was a bad solution.', 'Reading skills: predict, find key words in questions.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the bear story', items: [['Order', 'Bear had a long tail.|Fox tricked Bear.|Bear put his tail in the ice.|The water froze.|Bear lost his tail.', 'Bear had a long tail. Fox tricked Bear. Bear put his tail in the ice. The water froze. Bear lost his tail.']] },
        { k: 'match', t: 'Story → type', pairs: [['How the Bear Lost its Tail', 'folk tale'], ['Space Waste!', 'science fiction']] }
      ],
      quiz: [
        ['Who tricked Bear?', ['Fox', 'Wolf', 'Rabbit'], 'Detail.'],
        ['Bear lost his tail because the water ___.', ['froze', 'boiled', 'dried'], 'Detail.'],
        ['In Space Waste!, the waste was sent into ___.', ['space', 'the sea', 'the desert'], 'Detail.'],
        ['The story about Bear explains ___.', ['why bears have short tails', 'how to fish', 'why it snows'], 'Purpose.'],
        ['Predicting from the title happens ___ reading.', ['before', 'after', 'instead of'], 'Skill.'],
        ['A better solution for the waste would be ___.', ['recycling', 'more rubbish', 'burning everything'], 'Opinion.']
      ] },
    { u: 5, t: 'Grammar: past tenses for storytelling · similes and metaphors', page: 6, ic: '1f9e9',
      read: { t: 'Telling it in the past', p: ['Past simple: for finished actions and facts in the past: The train stopped in a dark tunnel. Long ago, Bear had a long black tail. Past continuous: for background actions and longer actions interrupted by a shorter one: The wind was blowing and snow was falling. While he was walking, he heard a noise.', 'Writers make stories vivid with similes (comparisons with like or as: as still as stone, ran like the wind), metaphors (saying one thing is another: The classroom was a zoo) and synonyms (big = huge, enormous).'] },
      learn: ['Past simple = finished actions · past continuous = background.', 'While + past continuous, past simple (interruption).', 'Simile (like/as) · metaphor · synonym.'],
      acts: [
        { k: 'match', t: 'Simile, metaphor or synonym?', fixed: ['simile', 'metaphor', 'synonyms'], pairs: [['as still as stone', 'simile'], ['The classroom was a zoo.', 'metaphor'], ['big / huge', 'synonyms'], ['ran like the wind', 'simile'], ['Time is money.', 'metaphor']] },
        { k: 'order', words: 1, t: 'Make a sentence', items: [['Order', 'While he|was walking|in the forest,|he heard|a noise', 'While he was walking in the forest, he heard a noise']] }
      ],
      quiz: [
        ['The wind ___ when they left.', ['was blowing', 'blows', 'blown'], 'Past continuous.'],
        ['While Said was sleeping, the wolf ___.', ['came', 'was come', 'comes'], 'Interruption.'],
        ['Long ago, Bear ___ a long tail.', ['had', 'was having', 'has'], 'Past simple (state).'],
        ['“as brave as a lion” is a ___.', ['simile', 'metaphor', 'synonym'], 'Figurative language.'],
        ['“He is a shining star” is a ___.', ['metaphor', 'simile', 'question'], 'Figurative language.'],
        ['A synonym of “frightened” is ___.', ['scared', 'happy', 'brave'], 'Synonyms.']
      ] },
    { u: 5, t: 'Listening & Speaking: telling a story', page: 8, ic: '1f5e3-fe0f',
      read: { t: 'Once upon a time…', p: ['Stories often begin with phrases like Once upon a time…, Many years ago…, Once, in a land far, far away… and end with …and they lived happily ever after, That’s the reason why…, And they never did that again.', 'The students listen to “A Little Knowledge is Dangerous”, a Kikuyu story from Kenya. Good storytellers change their voice for different characters, use pauses and facial expressions, and keep eye contact with listeners.'] },
      learn: ['Beginnings: Once upon a time… / Many years ago…', 'Endings: …happily ever after / That’s the reason why…', 'Techniques: voices, pauses, expressions, eye contact.'],
      acts: [
        { k: 'match', t: 'Beginning or ending?', fixed: ['beginning', 'ending'], pairs: [['Once upon a time…', 'beginning'], ['…and they lived happily ever after.', 'ending'], ['Many years ago…', 'beginning'], ['And they never did that again.', 'ending']] },
        { k: 'pick', t: 'Storytelling techniques', items: [['🎨', 'change your voice'], ['⏹️', 'pause'], ['🙂', 'use facial expressions'], ['👀', 'make eye contact']] }
      ],
      quiz: [
        ['“Once upon a time” is used at the ___ of a story.', ['beginning', 'end', 'middle'], 'Phrases.'],
        ['“That’s the reason why…” is often used at the ___.', ['end', 'beginning', 'title'], 'Phrases.'],
        ['“A Little Knowledge is Dangerous” is from ___.', ['Kenya', 'Japan', 'Brazil'], 'Listening.'],
        ['Changing your voice helps show different ___.', ['characters', 'pages', 'titles'], 'Technique.'],
        ['A pause can create ___.', ['suspense', 'noise', 'mistakes'], 'Technique.'],
        ['Good storytellers keep ___ with listeners.', ['eye contact', 'silence', 'distance'], 'Technique.']
      ] },
    { u: 5, t: 'Writing: planning a story (The Kraken)', page: 10, ic: '1f4dd',
      read: { t: 'The Kraken', p: ['The Kraken is a sea-monster story. Sailors set out on a voyage, the sea becomes strange and quiet, a giant creature with huge arms attacks the ship, and the brave crew must find a way to escape.', 'To plan a story we use a story mountain: the beginning (characters and setting), the build-up, the problem, the climax, the resolution and the ending. After writing, we self-edit and peer-edit for tenses, spelling and punctuation.'] },
      learn: ['Story mountain: beginning → build-up → problem → climax → resolution → ending.', 'Summarise each stage in one sentence.', 'Self-edit and peer-edit: tenses, spelling, punctuation.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the story mountain', items: [['Order', 'beginning|build-up|problem|climax|resolution|ending', 'beginning build-up problem climax resolution ending']] },
        { k: 'draw', t: 'Draw a story mountain for your own sea adventure and write one sentence for each stage.' }
      ],
      quiz: [
        ['The Kraken is a ___.', ['sea monster', 'king', 'desert'], 'Story.'],
        ['The highest point of the story mountain is the ___.', ['climax', 'beginning', 'title'], 'Structure.'],
        ['How the problem is solved is the ___.', ['resolution', 'setting', 'build-up'], 'Structure.'],
        ['Characters and setting are introduced in the ___.', ['beginning', 'ending', 'climax'], 'Structure.'],
        ['Peer-editing means ___.', ['a classmate checks your work', 'you copy a story', 'the teacher writes it'], 'Editing.'],
        ['When editing a story, check the ___ tenses.', ['past', 'future', 'no'], 'Editing.']
      ] },
    { u: 5, t: 'Project: a comic strip', page: 12, ic: '1f3a8',
      read: { t: 'A Whisper from a Wolf', p: ['Majid turned a story into a comic strip called “A Whisper from a Wolf”. Two friends are in the forest when they hear a rustling noise. A wolf appears; Said remembers that wolves do not like dead things, so he lies down and holds his breath. The wolf sniffs his head and walks away.', 'A comic strip uses panels (boxes), speech bubbles for words, thought bubbles for thoughts, captions for narration and sound effects. The message: true friends do not leave you in danger.'] },
      learn: ['Comic parts: panels, speech bubbles, thought bubbles, captions.', 'Said survived by staying still.', 'Message: a true friend stays with you in danger.'],
      acts: [
        { k: 'match', t: 'Comic part → use', pairs: [['panel', 'a box with one scene'], ['speech bubble', 'what a character says'], ['thought bubble', 'what a character thinks'], ['caption', 'narration by the writer']] },
        { k: 'draw', t: 'Turn a short story you know into a four-panel comic strip with speech bubbles.' }
      ],
      quiz: [
        ['What a character says goes in a ___.', ['speech bubble', 'caption', 'title'], 'Comic parts.'],
        ['Said stayed still because wolves do not like ___.', ['dead things', 'noise', 'water'], 'Story.'],
        ['Each box in a comic is a ___.', ['panel', 'chapter', 'page'], 'Comic parts.'],
        ['The message of the story is about ___.', ['true friendship', 'cooking', 'money'], 'Message.'],
        ['A caption gives ___.', ['narration', 'a sound only', 'the price'], 'Comic parts.'],
        ['“A rustling noise” creates ___.', ['suspense', 'humour', 'sleep'], 'Effect.']
      ] },
    { u: 6, t: 'Overview: habits for a healthy lifestyle', page: 14, ic: '1f3c3',
      read: { t: 'Six healthy habits', p: ['Six habits help us live a healthy life: getting enough sleep, eating a healthy, balanced diet, being active and exercising regularly, avoiding bad habits like smoking, managing stress, and drinking enough water.', 'Well-being is not only about the body: it also includes our feelings, our relationships and our mental health.'] },
      learn: ['Sleep · balanced diet · exercise · no smoking · manage stress · water.', 'Well-being = body + mind + relationships.', 'Small daily habits make a big difference.'],
      acts: [
        { k: 'pick', t: 'Healthy habits', items: [['😴', 'enough sleep'], ['🥦', 'balanced diet'], ['🏃', 'regular exercise'], ['💧', 'drink water']] },
        { k: 'match', t: 'Healthy or unhealthy?', fixed: ['healthy', 'unhealthy'], pairs: [['walking every day', 'healthy'], ['smoking', 'unhealthy'], ['eating fruit', 'healthy'], ['sleeping four hours', 'unhealthy']] }
      ],
      quiz: [
        ['A ___ diet has many types of healthy food.', ['balanced', 'empty', 'fast'], 'Vocabulary.'],
        ['Which is a bad habit?', ['smoking', 'drinking water', 'walking'], 'Habits.'],
        ['Well-being includes our ___.', ['mental health', 'phone', 'car'], 'Definition.'],
        ['Managing ___ keeps the mind healthy.', ['stress', 'sugar', 'games'], 'Habits.'],
        ['Exercising ___ is a healthy habit.', ['regularly', 'never', 'once a year'], 'Habits.'],
        ['We should drink enough ___.', ['water', 'cola', 'coffee'], 'Habits.']
      ] },
    { u: 6, t: 'Reading: healthy living for teens', page: 16, ic: '1f4d6',
      read: { t: 'Healthy Living for Teens', p: ['Teenagers need 8 to 10 hours of sleep, but many get much less because of screens. Regular exercise strengthens the heart, muscles and bones and improves mood.', 'The text uses numbers to support its advice, for example about the number of teenagers who are overweight, how much food a person eats in a lifetime and how much water we need. Reading numbers carefully helps us understand non-linear texts like charts and infographics.'] },
      learn: ['Teenagers need 8–10 hours of sleep.', 'Exercise strengthens the heart, muscles and bones.', 'Read numbers and charts carefully.'],
      acts: [
        { k: 'match', t: 'Habit → benefit', pairs: [['sleep', 'better concentration'], ['exercise', 'a stronger heart'], ['water', 'avoids dehydration'], ['fruit and vegetables', 'vitamins']] },
        { k: 'pick', t: 'Good food choices', items: [['🍎', 'fruit'], ['🥦', 'vegetables'], ['🐟', 'fish'], ['🥛', 'milk']] }
      ],
      quiz: [
        ['Teenagers need about ___ hours of sleep.', ['8–10', '3–4', '14–16'], 'Detail.'],
        ['Exercise strengthens the ___.', ['heart', 'phone', 'screen'], 'Detail.'],
        ['Not drinking enough water causes ___.', ['dehydration', 'growth', 'sleep'], 'Vocabulary.'],
        ['Charts and infographics are ___ texts.', ['non-linear', 'fiction', 'poems'], 'Text types.'],
        ['Screens at night can reduce ___.', ['sleep', 'hunger', 'height'], 'Detail.'],
        ['Fruit and vegetables give us ___.', ['vitamins', 'plastic', 'smoke'], 'Detail.']
      ] },
    { u: 6, t: 'Grammar: Yes/No questions and Wh- questions', page: 18, ic: '2753',
      read: { t: 'Forming questions', p: ['Yes/No questions start with an auxiliary verb (do, does, did, is, are, can, have) and are answered yes or no: Can humans breathe and swallow at the same time? Do right-handed people live longer?', 'Wh- questions ask for information: what, where, when, who, why, which, how, how many, how often, how long. What causes dehydration? How many hours of sleep do students need? We use them in surveys.'] },
      learn: ['Yes/No: auxiliary + subject + verb? (Do you exercise?)', 'Wh-: question word + auxiliary + subject + verb?', 'Survey questions: How often…? How many…?'],
      acts: [
        { k: 'match', t: 'Question → type', fixed: ['Yes/No question', 'Wh- question'], pairs: [['Do you eat breakfast?', 'Yes/No question'], ['How often do you exercise?', 'Wh- question'], ['Is sleep important?', 'Yes/No question'], ['What causes dehydration?', 'Wh- question']] },
        { k: 'order', words: 1, t: 'Make a question', items: [['Order', 'How many|hours|do you|sleep|every night?', 'How many hours do you sleep every night?']] }
      ],
      quiz: [
        ['___ you drink water every day?', ['Do', 'Does', 'Are'], 'Yes/No.'],
        ['___ does she go to the gym? – Twice a week.', ['How often', 'Where', 'Who'], 'Wh-.'],
        ['___ is the heaviest part of the body?', ['What', 'Who', 'When'], 'Wh-.'],
        ['___ he play football? – Yes, he does.', ['Does', 'Do', 'Is'], 'Yes/No.'],
        ['___ hours of sleep do you need?', ['How many', 'How much', 'How often'], 'Countable.'],
        ['A Yes/No question begins with ___.', ['an auxiliary verb', 'a Wh- word', 'a noun'], 'Rule.']
      ] },
    { u: 6, t: 'Listening & Speaking: at the doctor’s', page: 20, ic: '1fa7a',
      read: { t: 'What’s the problem?', p: ['Doctors ask: What’s the problem? Where does it hurt? When did it start? Patients describe symptoms: I have a fever / a sore throat / a runny nose / a headache. I feel sick. I fell over and hurt my arm.', 'To give advice we say: You should rest. You shouldn’t eat sweets. Why don’t you…? It’s a good idea to… Take this medicine three times a day. To ask for advice: What should I do?'] },
      learn: ['Symptoms: fever, sore throat, runny nose, headache.', 'Advice: You should… / You shouldn’t… / It’s a good idea to…', 'Doctor asks: Where does it hurt? When did it start?'],
      acts: [
        { k: 'match', t: 'Doctor or patient?', fixed: ['doctor', 'patient'], pairs: [['Where does it hurt?', 'doctor'], ['I feel sick.', 'patient'], ['Take a seat.', 'doctor'], ['How often do I take them?', 'patient'], ['Breathe in.', 'doctor']] },
        { k: 'pick', t: 'Common symptoms', items: [['🤒', 'fever'], ['🤒', 'runny nose'], ['🤕', 'headache'], ['🤒', 'cough']] }
      ],
      quiz: [
        ['“Where does it hurt?” is said by the ___.', ['doctor', 'patient', 'teacher'], 'Roles.'],
        ['A high body temperature is a ___.', ['fever', 'cough', 'sneeze'], 'Symptoms.'],
        ['You ___ drink lots of water when you are ill.', ['should', 'shouldn’t', 'mustn’t'], 'Advice.'],
        ['To ask for advice, say: ___', ['What should I do?', 'Take a seat.', 'Breathe in.'], 'Function.'],
        ['“It’s a good idea to rest” gives ___.', ['advice', 'a symptom', 'a diagnosis'], 'Function.'],
        ['“I have a sore ___.”', ['throat', 'nose', 'hair'], 'Collocation.']
      ] },
    { u: 6, t: 'Writing: a survey report', page: 22, ic: '1f4ca',
      read: { t: 'Sleep habits survey', p: ['Khalifa asked 15 Grade 10 classmates five multiple-choice questions about their sleep habits. His report has four parts: background information (why sleep matters), the survey (who and how), the main findings (what he found, with numbers) and a conclusion with recommendations.', 'Useful language: The main finding is that… / Most students… / Only a few… / Over half of… / In conclusion, I recommend that…'] },
      learn: ['Report: background → survey → main findings → conclusion.', 'Use numbers: most, over half, only a few.', 'End with recommendations.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the report', items: [['Order', 'background information|the survey|main findings|conclusion', 'background information the survey main findings conclusion']] },
        { k: 'draw', t: 'Write five survey questions about breakfast habits, then write one sentence of “main findings”.' }
      ],
      quiz: [
        ['Khalifa’s survey was about ___.', ['sleep habits', 'food prices', 'sports teams'], 'Detail.'],
        ['He asked ___ students.', ['15', '50', '5'], 'Detail.'],
        ['The results are described in the ___ section.', ['main findings', 'background', 'title'], 'Structure.'],
        ['Recommendations come in the ___.', ['conclusion', 'introduction', 'survey'], 'Structure.'],
        ['“Over half of the students” means more than ___.', ['50%', '10%', '90%'], 'Numbers.'],
        ['A report should be ___.', ['clear and factual', 'a fairy tale', 'a poem'], 'Genre.']
      ] },
    { u: 6, t: 'Project: a healthy living event', page: 24, ic: '1f4c5',
      read: { t: 'Active Teens!', p: ['Manar’s group plans a healthy living event for their school called “Active Teens!”. The event focuses on being active: students can try a new sport, listen to a special guest speaker and enjoy a healthy lunch.', 'A good event plan includes the date and time, location, theme, aim, activities, guests and what participants should bring. A flyer advertises the event with a catchy title and clear details.'] },
      learn: ['Event plan: date, time, location, theme, aim, activities.', 'A flyer: catchy title + clear details.', '“Active Teens!” focuses on being active.'],
      acts: [
        { k: 'pick', t: 'Activities at a healthy event', items: [['⚽', 'try a new sport'], ['🎤', 'guest speaker'], ['🥦', 'healthy lunch'], ['🙏', 'relaxation session']] },
        { k: 'draw', t: 'Design a flyer for a healthy living event at your school. Include date, time, location and three activities.' }
      ],
      quiz: [
        ['The event “Active Teens!” focuses on ___.', ['being active', 'video games', 'shopping'], 'Detail.'],
        ['Participants should wear ___.', ['sports gear', 'suits', 'pyjamas'], 'Detail.'],
        ['A flyer is used to ___ an event.', ['advertise', 'cancel', 'hide'], 'Purpose.'],
        ['The event is open to ___.', ['Grade 10 students', 'only teachers', 'nobody'], 'Detail.'],
        ['An event plan must include the ___.', ['date and time', 'weather only', 'prices of phones'], 'Planning.'],
        ['The aim of the event is to help students live ___.', ['more actively', 'less healthily', 'alone'], 'Aim.']
      ] },
    { u: 7, t: 'Overview: transport now and in the future', page: 26, ic: '1f686',
      read: { t: 'On the move', p: ['Transport has changed a lot: from camels and boats to cars, trains and planes. Today, engineers are developing new ways to travel that are faster, cleaner and safer.', 'Future transport ideas include driverless (autonomous) cars, electric vehicles, flying cars, drones that deliver parcels and the hyperloop. Many of them use renewable energy and smart technology.'] },
      learn: ['Past → present: camels, boats → cars, trains, planes.', 'Future: driverless cars, flying cars, hyperloop, drones.', 'Goals: faster, cleaner, safer.'],
      acts: [
        { k: 'match', t: 'Word → meaning', pairs: [['autonomous', 'drives itself'], ['electric vehicle', 'runs on batteries'], ['drone', 'small flying machine without a pilot'], ['hyperloop', 'pods in low-pressure tubes']] },
        { k: 'pick', t: 'Transport of the future', items: [['🚗', 'driverless car'], ['✈️', 'flying taxi'], ['🚆', 'hyperloop'], ['🚀', 'space travel']] }
      ],
      quiz: [
        ['An autonomous car ___.', ['drives itself', 'has no wheels', 'uses horses'], 'Vocabulary.'],
        ['Electric vehicles run on ___.', ['batteries', 'petrol', 'coal'], 'Vocabulary.'],
        ['A drone is a flying machine without a ___.', ['pilot', 'battery', 'camera'], 'Vocabulary.'],
        ['Future transport aims to be ___.', ['cleaner and safer', 'slower', 'more polluting'], 'Main idea.'],
        ['In the past, people in Oman travelled by ___.', ['camel and boat', 'hyperloop', 'drone'], 'History.'],
        ['The hyperloop uses ___.', ['tubes', 'rivers', 'roads only'], 'Vocabulary.']
      ] },
    { u: 7, t: 'Reading: the hyperloop and other ideas', page: 28, ic: '1f4d6',
      read: { t: 'Faster than a train', p: ['The hyperloop is a new form of ground transport being developed by several companies. Passengers travel in floating pods inside giant low-pressure tubes, above or below ground. The pods use magnetic levitation instead of wheels to reduce friction.', 'The suggested speed is about 1,080 km per hour — four to five times faster than a normal train. It could make travel between cities faster, safer and cleaner, but it will be very expensive to build.'] },
      learn: ['Hyperloop: pods in low-pressure tubes.', 'Magnetic levitation reduces friction.', 'Speed ≈ 1,080 km/h — 4–5 times faster than a train.'],
      acts: [
        { k: 'match', t: 'Question → answer', pairs: [['How do the pods move?', 'magnetic levitation'], ['Where do they travel?', 'inside low-pressure tubes'], ['How fast?', 'about 1,080 km/h'], ['Main problem?', 'very expensive to build']] },
        { k: 'pick', t: 'Benefits of the hyperloop', items: [['⚡', 'very fast'], ['🌱', 'clean'], ['💪', 'safe'], ['🏙️', 'connects cities']] }
      ],
      quiz: [
        ['Hyperloop pods travel inside ___.', ['tubes', 'rivers', 'clouds'], 'Detail.'],
        ['The pods float using ___.', ['magnetic levitation', 'wheels', 'wings'], 'Detail.'],
        ['The suggested speed is about ___ km/h.', ['1,080', '108', '10,800'], 'Detail.'],
        ['It is ___ times faster than a normal train.', ['4 to 5', '2', '20'], 'Detail.'],
        ['Magnetic levitation reduces ___.', ['friction', 'speed', 'safety'], 'Science.'],
        ['A disadvantage of the hyperloop is that it is ___.', ['expensive to build', 'slow', 'dirty'], 'Evaluation.']
      ] },
    { u: 7, t: 'Grammar: predicting the future · modal verbs', page: 30, ic: '1f9e9',
      read: { t: 'What will happen?', p: ['We use going to for predictions based on evidence: Look at the traffic — we are going to be late. We use will for predictions based on opinion: I think cars will fly one day.', 'Modal verbs show how possible something is: may / might / could (possible): Cars may soon communicate with each other. will definitely / be certain to (sure); won’t / definitely won’t (impossible). Adverbs help too: probably, possibly, certainly.'] },
      learn: ['going to = prediction with evidence.', 'will = prediction based on opinion.', 'may / might / could = possible · will definitely = certain.'],
      acts: [
        { k: 'match', t: 'Sentence → how sure?', fixed: ['certain', 'possible', 'impossible'], pairs: [['Cars will definitely use electricity.', 'certain'], ['We might travel by drone.', 'possible'], ['Petrol cars definitely won’t exist in 2100.', 'certain'], ['Flying cars could be common.', 'possible'], ['Horses won’t replace trains.', 'impossible']] },
        { k: 'order', words: 1, t: 'Make a prediction', items: [['Order', 'I think|people|will travel|in driverless cars', 'I think people will travel in driverless cars']] }
      ],
      quiz: [
        ['Look at those clouds! It ___ rain.', ['is going to', 'will', 'might not'], 'Evidence.'],
        ['I think robots ___ drive buses one day.', ['will', 'are going', 'did'], 'Opinion.'],
        ['Flying cars ___ be common in 2050. (possible)', ['might', 'must', 'did'], 'Modals.'],
        ['“Could” shows ___.', ['possibility', 'certainty', 'the past only'], 'Meaning.'],
        ['Which is most certain?', ['will definitely', 'might', 'could'], 'Degree.'],
        ['Cars ___ soon communicate with each other.', ['may', 'mays', 'are may'], 'Form.']
      ] },
    { u: 7, t: 'Listening & Speaking: Elon Musk · idioms', page: 32, ic: '1f3a7',
      read: { t: 'An entrepreneur of transport', p: ['Sophie and Jean talk about Elon Musk, an entrepreneur who created a video game when he was 12. He founded SpaceX, a company that builds spaceships, and works on electric cars and new means of transport. He is interested in climate change and space travel.', 'English uses idioms related to travel and movement: in the same boat (in the same situation), at a crossroads (must make a big decision), hit the road (start a journey), off the beaten track (far from popular places).'] },
      learn: ['Elon Musk: entrepreneur, SpaceX, electric cars.', 'Idioms: in the same boat, hit the road, at a crossroads.', 'Discuss opinions and evaluate ideas.'],
      acts: [
        { k: 'match', t: 'Idiom → meaning', pairs: [['in the same boat', 'in the same situation'], ['hit the road', 'start a journey'], ['at a crossroads', 'facing a big decision'], ['off the beaten track', 'far from popular places']] },
        { k: 'pick', t: 'Elon Musk’s interests', items: [['🚀', 'space travel'], ['🚗', 'electric cars'], ['🌍', 'climate change'], ['🎮', 'video games']] }
      ],
      quiz: [
        ['Elon Musk is an ___.', ['entrepreneur', 'actor', 'athlete'], 'Listening.'],
        ['He created a video game when he was ___.', ['12', '10', '20'], 'Listening.'],
        ['SpaceX manufactures ___.', ['spaceships', 'phones', 'clothes'], 'Listening.'],
        ['“We’re all in the same boat” means we are ___.', ['in the same situation', 'on a ship', 'lost'], 'Idioms.'],
        ['“Let’s hit the road!” means ___.', ['let’s start our journey', 'let’s break the road', 'let’s stop'], 'Idioms.'],
        ['An idiom’s meaning is ___ from its words.', ['different', 'always the same', 'not used'], 'Idioms.']
      ] },
    { u: 7, t: 'Writing: an opinion essay on flying cars', page: 34, ic: '1f4dd',
      read: { t: 'Flying Cars', p: ['Have you ever daydreamed about flying over the traffic? Companies have already started testing flying car prototypes. Flying cars could save time and reduce traffic jams.', 'However, they are very expensive, need new laws and air traffic control, and may be dangerous if they break down. An advantages-and-disadvantages essay has an introduction, a paragraph of advantages, a paragraph of disadvantages and a conclusion with the writer’s opinion.'] },
      learn: ['Advantages: save time, reduce traffic.', 'Disadvantages: expensive, new laws needed, safety.', 'Essay: intro → advantages → disadvantages → opinion.'],
      acts: [
        { k: 'match', t: 'Advantage or disadvantage of flying cars?', fixed: ['advantage', 'disadvantage'], pairs: [['They save time.', 'advantage'], ['They are very expensive.', 'disadvantage'], ['Fewer traffic jams.', 'advantage'], ['They need new laws.', 'disadvantage']] },
        { k: 'draw', t: 'Plan an essay: “Driverless cars: advantages and disadvantages.” Write two points for each side and your opinion.' }
      ],
      quiz: [
        ['Flying cars can ___ time.', ['save', 'waste', 'stop'], 'Advantages.'],
        ['A prototype is ___.', ['a first test model', 'a final product', 'a road'], 'Vocabulary.'],
        ['A disadvantage of flying cars is that they are ___.', ['expensive', 'fast', 'modern'], 'Disadvantages.'],
        ['The writer’s opinion usually appears in the ___.', ['conclusion', 'title only', 'first word'], 'Structure.'],
        ['“On the other hand” introduces ___.', ['the other side', 'an example', 'the end'], 'Linking.'],
        ['Flying cars are ___ cheap enough for everyone.', ['not', 'always', 'already'], 'Detail.']
      ] },
    { u: 7, t: 'Project: present a new means of transport', page: 36, ic: '1f6a2',
      read: { t: 'The Eco-Ship 2040', p: ['A student presents the Eco-Ship 2040, a cargo ship of the future. It will be autonomous, sailing without a crew, and powered by solar panels and wind sails, so it will produce no pollution.', 'In the project your team researches a new means of transport, describes its features, explains how it works and its advantages and disadvantages, and presents it to the class with pictures.'] },
      learn: ['Eco-Ship 2040: autonomous, solar panels and wind sails.', 'Describe features, how it works, pros and cons.', 'Present with pictures and clear language.'],
      acts: [
        { k: 'pick', t: 'Features of the Eco-Ship 2040', items: [['☀️', 'solar panels'], ['⛵', 'wind sails'], ['🤖', 'no crew needed'], ['🌱', 'zero pollution']] },
        { k: 'draw', t: 'Design a new means of transport for Oman in 2050. Draw it and label three features.' }
      ],
      quiz: [
        ['The Eco-Ship 2040 is a ___ ship.', ['cargo', 'fishing', 'war'], 'Detail.'],
        ['It will be autonomous, so it needs no ___.', ['crew', 'water', 'sails'], 'Detail.'],
        ['It will be powered by solar panels and ___.', ['wind sails', 'coal', 'oil'], 'Detail.'],
        ['A good presentation explains ___.', ['how it works', 'nothing', 'only the price'], 'Structure.'],
        ['“Cargo” means ___.', ['goods carried by ship', 'passengers', 'fuel'], 'Vocabulary.'],
        ['The ship will produce ___ pollution.', ['no', 'a lot of', 'more'], 'Detail.']
      ] },
    { u: 8, t: 'Overview: what is entrepreneurship?', page: 38, ic: '1f3c6',
      read: { t: 'Starting something new', p: ['Entrepreneurship is the process of planning and launching a new business, selling products or services. People who start and run these businesses are called entrepreneurs.', 'There are about 582 million entrepreneurs in the world — about one in every thirteen people. Successful entrepreneurs are creative, hard-working, ready to take risks, good at solving problems and able to learn from mistakes.'] },
      learn: ['Entrepreneurship = planning and launching a new business.', 'About 582 million entrepreneurs (1 in 13 people).', 'Qualities: creative, hard-working, risk-taking, problem-solving.'],
      acts: [
        { k: 'pick', t: 'Qualities of an entrepreneur', items: [['💡', 'creative'], ['💪', 'hard-working'], ['🎯', 'goal-focused'], ['🧩', 'problem solver']] },
        { k: 'match', t: 'Word → meaning', pairs: [['entrepreneur', 'person who starts a business'], ['launch', 'start something new'], ['risk', 'chance of losing'], ['start-up', 'a new small company']] }
      ],
      quiz: [
        ['An entrepreneur is someone who ___.', ['starts a business', 'only works for others', 'never takes risks'], 'Definition.'],
        ['About one in every ___ people owns a business.', ['thirteen', 'three', 'hundred'], 'Fact.'],
        ['To launch a business means to ___ it.', ['start', 'close', 'sell'], 'Vocabulary.'],
        ['Successful entrepreneurs learn from ___.', ['mistakes', 'nothing', 'luck only'], 'Qualities.'],
        ['A new small company is a ___.', ['start-up', 'museum', 'school'], 'Vocabulary.'],
        ['Entrepreneurs are ready to take ___.', ['risks', 'naps', 'holidays only'], 'Qualities.']
      ] },
    { u: 8, t: 'Reading: entrepreneurs and business', page: 40, ic: '1f4d6',
      read: { t: 'From idea to business', p: ['Every business starts with an idea that solves a problem or meets a need. Entrepreneurs research the market, make a business plan, find funding, create a product, and then market and sell it.', 'Oman supports young entrepreneurs through funds and programmes such as the Al Raffd Fund, which helps small and medium enterprises. Many Omani young people now run successful businesses in food, fashion, technology and tourism.'] },
      learn: ['Steps: idea → research → plan → funding → product → marketing.', 'Al Raffd Fund supports Omani small businesses.', 'A good idea solves a problem or meets a need.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the steps of starting a business', items: [['Order', 'have an idea|research the market|write a business plan|find funding|launch the product', 'have an idea research the market write a business plan find funding launch the product']] },
        { k: 'pick', t: 'Business ideas', items: [['☕', 'a café'], ['👕', 'printed T-shirts'], ['📱', 'a mobile app'], ['⛺', 'desert tours']] }
      ],
      quiz: [
        ['A good business idea ___ a problem.', ['solves', 'creates', 'ignores'], 'Main idea.'],
        ['Money to start a business is called ___.', ['funding', 'change', 'salary'], 'Vocabulary.'],
        ['The Al Raffd Fund supports ___.', ['small businesses', 'football teams', 'schools only'], 'Oman.'],
        ['Before launching, entrepreneurs research the ___.', ['market', 'weather', 'sky'], 'Steps.'],
        ['Telling people about your product is ___.', ['marketing', 'cooking', 'saving'], 'Vocabulary.'],
        ['A business plan describes ___.', ['goals and steps', 'a holiday', 'a story'], 'Vocabulary.']
      ] },
    { u: 8, t: 'Grammar: indefinite pronouns · compound adjectives', page: 42, ic: '1f9e9',
      read: { t: 'Someone, anything, nowhere', p: ['Indefinite pronouns refer to people, things and places in general. Affirmative: someone / somebody, something, somewhere. Questions and negatives: anyone, anything, anywhere. Negative meaning with a positive verb: no one / nobody, nothing, nowhere. Everyone, everything, everywhere mean all.', 'A compound adjective is made of two or more words, often with a hyphen: well-developed (adverb + past participle), man-eating (noun + -ing), long-term, part-time, eco-friendly, high-quality. “A man eating fish” is different from “a man-eating fish”!'] },
      learn: ['some- (positive) · any- (questions/negatives) · no- (negative meaning).', 'every- = all people/things/places.', 'Compound adjectives: well-known, part-time, eco-friendly.'],
      acts: [
        { k: 'match', t: 'Complete the dialogue', pairs: [['There is ___ more annoying than losing things.', 'nothing'], ['Have you looked ___ for your book?', 'everywhere'], ['Did ___ see my exercise book?', 'anyone'], ['It must be ___ in the classroom.', 'somewhere']] },
        { k: 'match', t: 'Compound adjective → meaning', pairs: [['eco-friendly', 'good for the environment'], ['part-time', 'working only some hours'], ['well-known', 'famous'], ['high-quality', 'very good']] }
      ],
      quiz: [
        ['Is there ___ in the box?', ['anything', 'something', 'nothing'], 'Questions.'],
        ['___ knocked on the door. Who was it?', ['Someone', 'Anyone', 'No one'], 'Affirmative.'],
        ['I looked, but I found ___.', ['nothing', 'anything', 'something'], 'Negative meaning.'],
        ['___ in the class passed the test. All of them!', ['Everyone', 'No one', 'Anyone'], 'every-.'],
        ['A product that is good for nature is ___.', ['eco-friendly', 'part-time', 'man-eating'], 'Compound adjectives.'],
        ['“A man-eating fish” is a fish that ___.', ['eats people', 'is eaten by a man', 'is a man'], 'Hyphen meaning.']
      ] },
    { u: 8, t: 'Listening & Speaking: persuasive language', page: 44, ic: '1f5e3-fe0f',
      read: { t: 'Safa’s products', p: ['Safa wants to start a business printing names, logos and photos on T-shirts and mugs, but she does not know how to advertise. Her friend Noor persuades her to sell online and use social media to market her products.', 'Persuasive language: You should definitely… / Why don’t you…? / Imagine how… / It’s the best way to… / Don’t miss this chance! / Believe me, … Good persuaders give reasons and examples, ask questions and speak confidently.'] },
      learn: ['Safa prints on T-shirts and mugs; Noor suggests online marketing.', 'Persuasive phrases: You should definitely… / Imagine…', 'Give reasons, examples and speak confidently.'],
      acts: [
        { k: 'pick', t: 'Persuasive phrases', items: [['👍', 'You should definitely try it!'], ['💬', 'Imagine how…'], ['⏳', 'Don’t miss this chance!'], ['🤔', 'Why don’t you…?']] },
        { k: 'match', t: 'Question → answer', pairs: [['What does Safa want to start?', 'a printing business'], ['What does she print on?', 'T-shirts and mugs'], ['What does Noor suggest?', 'selling online with social media']] }
      ],
      quiz: [
        ['Safa’s business prints on ___.', ['T-shirts and mugs', 'cars', 'books'], 'Listening.'],
        ['Noor suggests using ___ to market the products.', ['social media', 'newspapers only', 'radio only'], 'Listening.'],
        ['“Don’t miss this chance!” is ___ language.', ['persuasive', 'scientific', 'formal'], 'Function.'],
        ['Good persuaders give ___.', ['reasons', 'nothing', 'complaints'], 'Skill.'],
        ['“Imagine how happy your customers will be” tries to ___.', ['persuade', 'refuse', 'describe the weather'], 'Function.'],
        ['Advertising your products is called ___.', ['marketing', 'printing', 'borrowing'], 'Vocabulary.']
      ] },
    { u: 8, t: 'Writing: an application request email', page: 46, ic: '1f4e7',
      read: { t: 'Financial Assistance Needed!', p: ['Salima, a start-up entrepreneur, emails the Al Raffd Fund to ask for financial support through its “Ta’zeez Programme”. She plans to sell organic beauty products online and her company will be located in Al Duqm.', 'Her formal email explains who she is, what her business is, why she needs funding, how much and how she will use it. It ends politely: I would be grateful if you could consider my application. I look forward to hearing from you. Yours faithfully,'] },
      learn: ['Purpose: to send a request for funding.', 'Content: who I am → my business → what I need → why.', 'Formal ending: Yours faithfully (Dear Sir/Madam).'],
      acts: [
        { k: 'order', words: 1, t: 'Order the email', items: [['Order', 'Dear Sir/Madam,|introduce yourself|describe your business|make your request|Yours faithfully, Salima', 'Dear Sir/Madam, introduce yourself describe your business make your request Yours faithfully, Salima']] },
        { k: 'draw', t: 'Write a formal email asking a company to sponsor your school’s business fair.' }
      ],
      quiz: [
        ['The purpose of Salima’s email is to ___.', ['send a request', 'make a complaint', 'send an invitation'], 'Purpose.'],
        ['Salima wants to sell ___ products.', ['organic beauty', 'electronic', 'frozen'], 'Detail.'],
        ['Her company will be in ___.', ['Al Duqm', 'Nizwa', 'Khasab'], 'Detail.'],
        ['She asks the ___ for support.', ['Al Raffd Fund', 'bank only', 'school'], 'Detail.'],
        ['After “Dear Sir/Madam” we end with ___.', ['Yours faithfully', 'Love', 'See you'], 'Register.'],
        ['“I would be grateful if you could…” is a ___ request.', ['polite', 'rude', 'casual'], 'Language.']
      ] },
    { u: 8, t: 'Project: a business pitch', page: 48, ic: '1f4c8',
      read: { t: 'Igo-organic', p: ['Salima’s team presents a business pitch to investors. Their slides show the product (organic products that are healthy for the skin with no chemicals), the target customers, the funding (OMR 20,000 from the Al Raffd Fund paid back over five years), the risks (expensive machines, ingredients expire quickly) and their solutions.', 'A business pitch is short and persuasive. It introduces the team, the problem, the product, the market, the money needed and the plan for the future.'] },
      learn: ['Pitch: team → problem → product → market → money → future plan.', 'Show risks and solutions honestly.', 'Be short, clear and persuasive.'],
      acts: [
        { k: 'order', words: 1, t: 'Order the pitch', items: [['Order', 'introduce the team|the problem|our product|funding needed|future plans', 'introduce the team the problem our product funding needed future plans']] },
        { k: 'draw', t: 'Create a slide for a business pitch: your product name, logo, and three reasons customers will buy it.' }
      ],
      quiz: [
        ['A business pitch is presented to ___.', ['investors', 'patients', 'tourists'], 'Audience.'],
        ['Salima’s products contain no ___.', ['chemicals', 'ingredients', 'packaging'], 'Detail.'],
        ['The funding requested was OMR ___.', ['20,000', '2,000', '200,000'], 'Detail.'],
        ['One risk was that ingredients ___.', ['expire quickly', 'are free', 'never change'], 'Detail.'],
        ['A good pitch is ___.', ['short and persuasive', 'long and boring', 'without a plan'], 'Genre.'],
        ['The money will be paid back over ___ years.', ['five', 'one', 'twenty'], 'Detail.']
      ] }
  ];

  const BK = {}, cnt = {};
  U.forEach(u => { BK[u.n] = u.bk; });
  L.forEach((l, i) => {
    const b = BK[l.u]; cnt[b] = (cnt[b] || 0) + 1;
    l.id = 'g10-en-' + b + '-' + String(cnt[b]).padStart(2, '0'); l.i = i;
  });
  window.GradeData = window.GradeData || {};
  window.GradeData['g10/english'] = {
    grade: 10, subject: 'english', name: 'اللُّغَةُ الْإِنْجِلِيزِيَّةُ', units: U, lessons: L,
    source: 'English for Me — Classbook 10A and 10B (+ Skills Books) — Ministry of Education, Sultanate of Oman'
  };
})();
