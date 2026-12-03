/* en-letters.js — «منهج الحروف الإنجليزية A–Z» لمرحلة ما قبل التأسيس (٣–٤ سنوات): درس كامل لكل حرف.
   كل درس: ١) أتعرّف الحرف (اسمه بالإنجليزية)، ٢) الحرف الكبير والصغير، ٣) صوت الحرف في كلمات «A is for apple»،
           ٤) كلمات وصور، ٥) كتابة الحرف الكبير والصغير بالتتبّع (فاحص الخطّ Ink)، ٦) تمرين من ستة أسئلة.
   التقدّم: P.done['ltr-en-NN'] و P.sc['ltr-en-NN'] — مخزن الدروس الأساسية نفسه. الفتح بالترتيب أو بـ«فتح جميع الدروس».
   يعتمد على letters.js (التتبّع والتنسيق). */
(() => {
  'use strict';
  const PASS = 5, NQ = 6;
  /* [الحرف، كلمات تبدأ به [كلمة، صورة]، كلمة يقع فيها الحرف وسطًا أو آخرًا] */
  const L = [
    ['A', [['apple', '🍎'], ['ant', '🐜'], ['airplane', '✈️']], ['cat', '🐱']],
    ['B', [['ball', '⚽'], ['bear', '🐻'], ['banana', '🍌']], ['crab', '🦀']],
    ['C', [['cat', '🐱'], ['car', '🚗'], ['cake', '🎂']], ['duck', '🦆']],
    ['D', [['dog', '🐶'], ['duck', '🦆'], ['drum', '🥁']], ['bird', '🐦']],
    ['E', [['egg', '🥚'], ['elephant', '🐘'], ['envelope', '✉️']], ['bed', '🛏️']],
    ['F', [['fish', '🐟'], ['frog', '🐸'], ['flower', '🌸']], ['leaf', '🍃']],
    ['G', [['goat', '🐐'], ['grapes', '🍇'], ['gift', '🎁']], ['pig', '🐷']],
    ['H', [['hat', '🎩'], ['horse', '🐴'], ['house', '🏠']], ['chicken', '🐔']],
    ['I', [['ice cream', '🍦'], ['island', '🏝️'], ['insect', '🐞']], ['fish', '🐟']],
    ['J', [['juice', '🧃'], ['jellyfish', '🪼'], ['jeans', '👖']], ['ninja', '🥷']],
    ['K', [['kite', '🪁'], ['key', '🔑'], ['kangaroo', '🦘']], ['book', '📕']],
    ['L', [['lion', '🦁'], ['lemon', '🍋'], ['leaf', '🍃']], ['owl', '🦉']],
    ['M', [['moon', '🌙'], ['monkey', '🐒'], ['milk', '🥛']], ['drum', '🥁']],
    ['N', [['nose', '👃'], ['nest', '🪺'], ['nut', '🥜']], ['sun', '☀️']],
    ['O', [['orange', '🍊'], ['owl', '🦉'], ['octopus', '🐙']], ['dog', '🐶']],
    ['P', [['pig', '🐷'], ['pen', '🖊️'], ['pizza', '🍕']], ['cup', '☕']],
    ['Q', [['queen', '👸'], ['question', '❓'], ['quiet', '🤫']], ['squid', '🦑']],
    ['R', [['rabbit', '🐰'], ['rainbow', '🌈'], ['robot', '🤖']], ['car', '🚗']],
    ['S', [['sun', '☀️'], ['snake', '🐍'], ['star', '⭐']], ['bus', '🚌']],
    ['T', [['tiger', '🐯'], ['tree', '🌳'], ['tomato', '🍅']], ['hat', '🎩']],
    ['U', [['umbrella', '☂️'], ['unicorn', '🦄'], ['up', '⬆️']], ['bus', '🚌']],
    ['V', [['van', '🚐'], ['violin', '🎻'], ['volcano', '🌋']], ['dove', '🕊️']],
    ['W', [['whale', '🐳'], ['watch', '⌚'], ['watermelon', '🍉']], ['cow', '🐄']],
    ['X', [['x-ray', '🩻']], ['fox', '🦊']],
    ['Y', [['yo-yo', '🪀'], ['yarn', '🧶'], ['yacht', '⛵']], ['key', '🔑']],
    ['Z', [['zebra', '🦓'], ['zero', '0️⃣'], ['zipper', '🤐']], ['pizza', '🍕']]
  ];
  const id = i => 'ltr-en-' + String(i + 1).padStart(2, '0');
  const E = s => (window.esc ? esc(s) : String(s));
  const N = n => (window.D ? D(n) : String(n));
  const fm = (m, f) => (window.P && P.gender === 'female' ? f : m);
  const shuf = a => (window.shuf ? window.shuf(a.slice()) : a.slice().sort(() => Math.random() - 0.5));
  const lo = c => c.toLowerCase();
  const others = (i, n) => shuf(L.map((_, j) => j).filter(j => j !== i)).slice(0, n);
  const sayEn = t => { try { window.say && say(t, 'en'); } catch (_) {} };
  const done = i => !!(window.P && P.done && P.done[id(i)]);
  const open = i => i === 0 || !!(window.P && P.unlockAll) || done(i - 1);
  const words = i => [...L[i][1], L[i][2]];
  const forWord = (i, w) => `${L[i][0]} is for ${w}`;

  function rows() {
    return L.map((x, i) => {
      const ok = open(i), sc = window.P && P.sc && P.sc[id(i)];
      return `<button class="row${ok ? '' : ' locked'}" onclick="enLetterLesson(${i})"><span>${done(i) ? '✅' : ok ? '🔠' : '🔒'}</span><b dir=auto>${N(i + 1)}. Letter ${x[0]}${lo(x[0])} · حَرْفُ ${x[0]}</b><small>${sc != null ? N(sc) + ' / ' + N(NQ) : 'Learn · Write · Practice'}</small></button>`;
    });
  }

  function lessonPage(i) {
    i = +i;
    if (!L[i]) return;
    window.V = 'lesson';
    const x = L[i], U = x[0];
    if (!open(i)) {
      return h(`<button class=link onclick="goBack()">← رُجُوعٌ</button><div class=lock-screen><div class=lock-big>🔒</div><h2 dir=ltr>Letter ${U}${lo(U)}</h2>
        <p class=mut>${fm('أَتْقِنْ', 'أَتْقِنِي')} حَرْفَ ${L[i - 1][0]} أَوَّلًا لِيُفْتَحَ هَذَا الدَّرْسُ.</p>
        <button class=big onclick="enLetterLesson(${i - 1})">▶️ Letter ${L[i - 1][0]}</button></div>`);
    }
    h(`<section class="sec ltr ltr-en">
      <button class=link onclick="goBack()">← رُجُوعٌ</button>
      <div class=ltr-hero><button class=ltr-big dir=ltr onclick="enLetterSay(${i},'n')" aria-label="Listen">${U}${lo(U)}</button>
        <div><h2 dir=ltr>Letter ${U}</h2><p class=mut>${N(i + 1)} مِنْ ${N(L.length)} · ${fm('اِضْغَطْ', 'اِضْغَطِي')} عَلَى الْحَرْفِ لِتَسْمَعَ اسْمَهُ 🔊</p></div></div>

      <h3>١. الْحَرْفُ الْكَبِيرُ وَالصَّغِيرُ · Big and small</h3>
      <div class=ltr-row dir=ltr><button class=ltr-form onclick="enLetterSay(${i},'u')"><b>${U}</b><small>capital · كَبِيرٌ</small></button><button class=ltr-form onclick="enLetterSay(${i},'l')"><b>${lo(U)}</b><small>small · صَغِيرٌ</small></button></div>

      <h3>٢. صَوْتُ الْحَرْفِ · ${U} is for…</h3>
      <div class=ltr-row dir=ltr>${x[1].map((w, k) => `<button class=ltr-syl onclick="enLetterSay(${i},'f',${k})"><b style="font-size:1.4rem">${U} is for</b><small style="font-size:1rem">${w[1]} ${E(w[0])}</small></button>`).join('')}</div>

      <h3>٣. كَلِمَاتٌ فِيهَا حَرْفُ ${U} · Words</h3>
      <div class=grid>${words(i).map((w, k) => `<button class=card onclick="enLetterSay(${i},'w',${k})"><span>${w[1]}</span><b dir=ltr>${E(w[0])}</b></button>`).join('')}</div>

      <h3>٤. أَكْتُبُ الْحَرْفَ · Trace</h3>
      <div class=ltr-row dir=ltr><button class="ltr-form on" id=en-tu onclick="enLetterTrace(${i},0)"><b>${U}</b><small>capital</small></button><button class=ltr-form id=en-tl onclick="enLetterTrace(${i},1)"><b>${lo(U)}</b><small>small</small></button></div>
      <p class=mut>${fm('تَتَبَّعِ', 'تَتَبَّعِي')} الْحَرْفَ بِإِصْبَعِكَ فَوْقَ النَّمُوذَجِ.</p>
      <div class=ac-pad id=en-pad><canvas id=ag width=300 height=300></canvas><canvas id=au width=300 height=300></canvas></div>
      <p id=am class="mut ink-msg" aria-live=polite></p>
      <div class=ink-tools><button class=link onclick="ltrClr()">🧽 مَسْحٌ</button><button class=link onclick="ltrFree(this)">✍️ اكْتُبْ بِدُونِ نَمُوذَجٍ</button></div>

      <button class=big onclick="enLetterQuiz(${i})">٥. اِبْدَأِ التَّمْرِينَ · Practice ✨</button>
    </section>`);
    trace(i, 0);
  }
  function trace(i, small) {
    const pad = document.getElementById('en-pad');
    if (!pad) return;
    pad.innerHTML = '<canvas id=ag width=300 height=300></canvas><canvas id=au width=300 height=300></canvas>';
    const a = document.getElementById('en-tu'), b = document.getElementById('en-tl');
    if (a && b) { a.classList.toggle('on', !small); b.classList.toggle('on', !!small); }
    window.ArLetters && ArLetters.tracer && ArLetters.tracer(small ? lo(L[i][0]) : L[i][0]);
  }
  window.enLetterTrace = (i, small) => { trace(+i, small); sayEn(small ? 'small ' + lo(L[i][0]) : 'capital ' + L[i][0]); };
  window.enLetterSay = (i, kind, k) => {
    const U = L[i][0];
    if (kind === 'n') return sayEn(U + '. ' + forWord(i, L[i][1][0][0]));
    if (kind === 'u') return sayEn('capital ' + U);
    if (kind === 'l') return sayEn('small ' + lo(U));
    if (kind === 'f') return sayEn(forWord(i, L[i][1][k][0]));
    const w = words(i)[k];
    if (w) sayEn(w[0]);
  };

  /* ---------- التمرين ---------- */
  function build(i) {
    const x = L[i], U = x[0], o2 = others(i, 2);
    const has = (word, c) => word.toLowerCase().includes(lo(c));
    const w = x[1][Math.floor(Math.random() * x[1].length)];
    const pics = (target, n, test) => {
      const used = new Set([target[1]]), out = [];
      for (const j of shuf(L.map((_, m) => m).filter(m => m !== i))) {
        const c = shuf(words(j)).find(v => !used.has(v[1]) && test(v[0]));
        if (c) { used.add(c[1]); out.push(c); }
        if (out.length === n) break;
      }
      return out;
    };
    const pa = pics(w, 2, v => lo(v[0]) !== lo(U)), pb = pics(x[2], 2, v => !has(v, U));
    /* حروف صغيرة متشابهة تُستعمل مشتّتات للحرف الصغير/الكبير */
    const SIM = { b: 'dpq', d: 'bpq', p: 'qbd', q: 'pdb', m: 'nw', n: 'mu', u: 'nv', w: 'mv', i: 'lj', l: 'it', c: 'eo', e: 'co', o: 'ca' };
    const simLow = (SIM[lo(U)] || o2.map(j => lo(L[j][0])).join('')).split('').filter(c => c !== lo(U));
    const lows = shuf([...new Set([...simLow, ...o2.map(j => lo(L[j][0]))])]).slice(0, 2);
    return shuf([
      { q: '🔊 Listen: which letter?', ar: 'اسْتَمِعْ: أَيُّ حَرْفٍ؟', speak: 'Letter ' + U, opts: [U, ...o2.map(j => L[j][0])], a: U },
      { q: `Which picture begins with ${U}?`, ar: `أَيُّ صُورَةٍ تَبْدَأُ بِحَرْفِ ${U}؟`, speak: 'Which picture begins with ' + U, opts: [w[1], ...pa.map(v => v[1])], a: w[1], pic: 1, say: w[0] },
      { q: '🔊 Listen: what letter does it begin with?', ar: 'بِأَيِّ حَرْفٍ تَبْدَأُ الْكَلِمَةُ؟', speak: w[0], opts: [U, ...o2.map(j => L[j][0])], a: U, hint: w[1] },
      { q: `Find small ${lo(U)}`, ar: `أَيْنَ الْحَرْفُ الصَّغِيرُ لِـ ${U}؟`, speak: 'Find small ' + lo(U), opts: [lo(U), ...lows], a: lo(U) },
      { q: `Find capital ${U}`, ar: `أَيْنَ الْحَرْفُ الْكَبِيرُ لِـ ${lo(U)}؟`, speak: 'Find capital ' + U, opts: [U, ...lows.map(c => c.toUpperCase())], a: U },
      { q: `Which word has ${U}?`, ar: `أَيُّ كَلِمَةٍ فِيهَا حَرْفُ ${U}؟`, speak: 'Which word has the letter ' + U, opts: [x[2][1], ...pb.map(v => v[1])], a: x[2][1], pic: 1, say: x[2][0] }
    ]).map(q => ({ ...q, opts: shuf(q.opts) }));
  }

  let Q = null;
  window.enLetterQuiz = i => {
    i = +i;
    if (!open(i)) return lessonPage(i);
    Q = { i, qs: build(i), k: 0, ok: 0 };
    step();
  };
  function step() {
    const q = Q.qs[Q.k];
    if (!q) return finish();
    window.V = 'lesson';
    h(`<section class="sec ltr ltr-en">
      <button class=link onclick="enLetterLesson(${Q.i})">← الدَّرْسُ</button>
      <p class=mut>سُؤَالٌ ${N(Q.k + 1)} مِنْ ${N(Q.qs.length)}</p>
      <h2 dir=ltr style="text-align:left">${E(q.q)} ${q.hint ? `<span class=ltr-hint>${q.hint}</span>` : ''}</h2>
      <p class=mut dir=rtl>${E(q.ar)}</p>
      <button class=alt onclick="enLtrRepeat()">🔊 ${fm('أَعِدْ', 'أَعِيدِي')} الِاسْتِمَاعَ · Listen again</button>
      <div class="ltr-opts${q.pic ? ' pic' : ''}" dir=ltr>${q.opts.map((o, n) => `<button class="ltr-opt" data-n="${n}" onclick="enLtrPick(${n})">${E(o)}</button>`).join('')}</div>
      <p id=ltr-fb class=mut aria-live=polite></p>
    </section>`);
    sayEn(q.speak);
  }
  window.enLtrRepeat = () => { const q = Q && Q.qs[Q.k]; if (q) sayEn(q.speak); };
  window.enLtrPick = n => {
    const q = Q && Q.qs[Q.k];
    if (!q || q.picked) return;
    const ok = q.opts[n] === q.a;
    q.picked = 1;
    if (ok) Q.ok++;
    document.querySelectorAll('.ltr-opt').forEach(b => {
      b.disabled = true;
      if (q.opts[+b.dataset.n] === q.a) b.classList.add('ok'); else if (+b.dataset.n === n) b.classList.add('no');
    });
    const fb = document.getElementById('ltr-fb');
    if (fb) fb.textContent = ok ? 'Great job! 🌟' : `The answer: ${q.a}`;
    try { HurufiSound.play(ok ? 'ok' : 'wrong'); } catch (_) {}
    sayEn(q.pic && q.say ? q.say : ok ? 'Great job!' : '');
    setTimeout(() => { Q.k++; step(); }, ok ? 1100 : 2000);
  };
  function finish() {
    const i = Q.i, key = id(i), s = Q.ok, first = !done(i) && s >= PASS, pass = s >= PASS;
    if (window.P) {
      P.sc = P.sc || {};
      P.done = P.done || {};
      P.sc[key] = Math.max(+P.sc[key] || 0, s);
      if (pass) P.done[key] = 1;
      if (first) P.star = (+P.star || 0) + 6;
      else if (pass && window.giveStars) giveStars('ltr', 1);
      try { window.save && save(); } catch (_) {}
      try { window.checkBadges && checkBadges(); } catch (_) {}
    }
    const nx = i + 1 < L.length ? i + 1 : null;
    try { HurufiSound.play(pass ? 'finish' : 'wrong'); } catch (_) {}
    sayEn(pass ? 'Well done! You learned the letter ' + L[i][0] : 'Try again!');
    h(`<section class="sec ltr ltr-end"><h1>${pass ? '🌟' : '💪'}</h1>
      <h2>${N(s)} مِنْ ${N(NQ)}</h2>
      <p>${pass ? `${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')} حَرْفَ ${L[i][0]}${first ? ' · +٦ ⭐' : ''}` : `${fm('تَحْتَاجُ', 'تَحْتَاجِينَ')} ${N(PASS)} إِجَابَاتٍ صَحِيحَةٍ لِلْإِتْقَانِ.`}</p>
      ${pass && nx != null ? `<button class=big onclick="enLetterLesson(${nx})">▶️ Next: Letter ${L[nx][0]}</button>` : ''}
      <button class=${pass ? 'alt' : 'big'} onclick="enLetterQuiz(${i})">🔁 ${fm('أَعِدِ', 'أَعِيدِي')} التَّمْرِينَ</button>
      <button class=alt onclick="enLetterLesson(${i})">📖 الدَّرْسُ</button>
      <button class=link onclick="sec('en')">🏠 أَكَادِيمِيَّةُ الْإِنْجِلِيزِيَّةِ</button></section>`);
  }

  window.enLetterLesson = lessonPage;
  window.EnLetters = { L, id, rows, ids: () => L.map((_, i) => id(i)), build, _q: () => Q };
})();
