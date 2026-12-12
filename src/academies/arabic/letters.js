/* letters.js — «منهج الحروف العربية» لمرحلة ما قبل التأسيس (٣–٤ سنوات): درس كامل لكل حرف من الألف إلى الياء.
   كل درس: ١) أتعرّف الحرف (اسمه ونطقه بالفتحة والكسرة والضمة)، ٢) أشكاله في الكلمة، ٣) كلمات وصور،
           ٤) أكتب الحرف بالتتبّع (فاحص الخطّ Ink)، ٥) تمرين من ستة أسئلة مسموعة ومصوّرة.
   التقدّم: P.done['ltr-NN'] = 1 عند الإتقان (٥ من ٦ فأكثر)، و P.sc['ltr-NN'] أفضل نتيجة — نفس مخزن الدروس الأساسية.
   الفتح: بالترتيب (الحرف التالي يُفتح بإتقان السابق)، أو بخيار «فتح جميع الدروس» لولي الأمر. */
(() => {
  'use strict';
  const PASS = 5, NQ = 6;
  /* [الحرف، اسمه مشكولًا، يتّصل بما بعده؟، كلمات تبدأ به [كلمة، صورة]، كلمة يقع فيها وسطًا أو آخرًا] */
  const L = [
    ['ا', 'أَلِف', 0, [['أَرْنَب', '🐰'], ['أَسَد', '🦁'], ['أَنَانَاس', '🍍']], ['بَاب', '🚪']],
    ['ب', 'بَاء', 1, [['بَطَّة', '🦆'], ['بَيْت', '🏠'], ['بَقَرَة', '🐄']], ['كَلْب', '🐕']],
    ['ت', 'تَاء', 1, [['تُفَّاح', '🍎'], ['تِمْسَاح', '🐊'], ['تَاج', '👑']], ['بَيْت', '🏠']],
    ['ث', 'ثَاء', 1, [['ثَعْلَب', '🦊'], ['ثَلْج', '❄️'], ['ثُوم', '🧄']], ['مُثَلَّث', '🔺']],
    ['ج', 'جِيم', 1, [['جَمَل', '🐪'], ['جَزَر', '🥕'], ['جَبَل', '⛰️']], ['دَجَاج', '🐔']],
    ['ح', 'حَاء', 1, [['حِصَان', '🐴'], ['حَلِيب', '🥛'], ['حُوت', '🐋']], ['بَحْر', '🌊']],
    ['خ', 'خَاء', 1, [['خَرُوف', '🐑'], ['خُبْز', '🍞'], ['خِيَار', '🥒']], ['بَطِّيخ', '🍉']],
    ['د', 'دَال', 0, [['دُبّ', '🐻'], ['دَجَاجَة', '🐔'], ['دُلْفِين', '🐬']], ['قِرْد', '🐒']],
    ['ذ', 'ذَال', 0, [['ذُرَة', '🌽'], ['ذِئْب', '🐺'], ['ذَهَب', '🥇']], ['قُنْفُذ', '🦔']],
    ['ر', 'رَاء', 0, [['رَجُل', '👨'], ['رِيشَة', '🪶'], ['رَادِيُو', '📻']], ['قَمَر', '🌙']],
    ['ز', 'زَاي', 0, [['زَرَافَة', '🦒'], ['زَهْرَة', '🌸'], ['زَيْتُون', '🫒']], ['مَوْز', '🍌']],
    ['س', 'سِين', 1, [['سَمَكَة', '🐟'], ['سَيَّارَة', '🚗'], ['سَاعَة', '⌚']], ['شَمْس', '☀️']],
    ['ش', 'شِين', 1, [['شَمْس', '☀️'], ['شَجَرَة', '🌳'], ['شَاي', '🍵']], ['فَرَاشَة', '🦋']],
    ['ص', 'صَاد', 1, [['صَقْر', '🦅'], ['صُنْدُوق', '📦'], ['صَابُون', '🧼']], ['قَمِيص', '👕']],
    ['ض', 'ضَاد', 1, [['ضِفْدَع', '🐸'], ['ضَوْء', '💡'], ['ضِرْس', '🦷']], ['بَيْض', '🥚']],
    ['ط', 'طَاء', 1, [['طَائِرَة', '✈️'], ['طَمَاطِم', '🍅'], ['طَبْل', '🥁']], ['بَطَّة', '🦆']],
    ['ظ', 'ظَاء', 1, [['ظَرْف', '✉️'], ['ظَبْي', '🦌'], ['ظُفْر', '💅']], ['نَظَّارَة', '👓']],
    ['ع', 'عَيْن', 1, [['عِنَب', '🍇'], ['عُصْفُور', '🐦'], ['عَيْن', '👁️']], ['ضِفْدَع', '🐸']],
    ['غ', 'غَيْن', 1, [['غَيْمَة', '☁️'], ['غَزَال', '🦌'], ['غُرَاب', '🐦‍⬛']], ['بَبَّغَاء', '🦜']],
    ['ف', 'فَاء', 1, [['فِيل', '🐘'], ['فَرَاشَة', '🦋'], ['فَرَاوْلَة', '🍓']], ['خَرُوف', '🐑']],
    ['ق', 'قَاف', 1, [['قِطَّة', '🐱'], ['قَمَر', '🌙'], ['قَلَم', '✏️']], ['بَقَرَة', '🐄']],
    ['ك', 'كَاف', 1, [['كُرَة', '⚽'], ['كِتَاب', '📖'], ['كَعْكَة', '🎂']], ['سَمَك', '🐟']],
    ['ل', 'لَام', 1, [['لَيْمُون', '🍋'], ['لُعْبَة', '🧸'], ['لِسَان', '👅']], ['فِيل', '🐘']],
    ['م', 'مِيم', 1, [['مَوْز', '🍌'], ['مِفْتَاح', '🔑'], ['مَسْجِد', '🕌']], ['قَلَم', '✏️']],
    ['ن', 'نُون', 1, [['نَحْلَة', '🐝'], ['نَمِر', '🐯'], ['نَجْمَة', '⭐']], ['لَيْمُون', '🍋']],
    ['ه', 'هَاء', 1, [['هِلَال', '🌙'], ['هَاتِف', '📱'], ['هَدِيَّة', '🎁']], ['نَهْر', '🏞️']],
    ['و', 'وَاو', 0, [['وَرْدَة', '🌹'], ['وَلَد', '👦'], ['وَطْوَاط', '🦇']], ['دَلْو', '🪣']],
    ['ي', 'يَاء', 1, [['يَد', '✋'], ['يَمَامَة', '🕊️'], ['يَقْطِين', '🎃']], ['كُرْسِي', '🪑']]
  ];
  const HAR = [['َ', 'فَتْحَة'], ['ِ', 'كَسْرَة'], ['ُ', 'ضَمَّة']];
  const T = 'ـ';
  const id = i => 'ltr-' + String(i + 1).padStart(2, '0');
    const syl = (i, k) => (L[i][0] === 'ا' ? ['أَ', 'إِ', 'أُ'][k] : L[i][0] + HAR[k][0]);
  const forms = i => {
    const c = L[i][0];
    if (c === 'ه') return [['مُنْفَصِل', 'ه'], ['فِي أَوَّلِ الْكَلِمَةِ', 'هـ'], ['فِي وَسَطِ الْكَلِمَةِ', 'ـهـ'], ['فِي آخِرِ الْكَلِمَةِ', 'ـه']];
    return L[i][2]
      ? [['مُنْفَصِل', c], ['فِي أَوَّلِ الْكَلِمَةِ', c + T], ['فِي وَسَطِ الْكَلِمَةِ', T + c + T], ['فِي آخِرِ الْكَلِمَةِ', T + c]]
      : [['مُنْفَصِل', c], ['مُتَّصِلٌ بِمَا قَبْلَهُ', T + c]];
  };
  const E = s => (window.esc ? esc(s) : String(s));
  const N = n => (window.D ? D(n) : String(n));
  const fm = (m, f) => (window.P && P.gender === 'female' ? f : m);
  const shuf = a => (window.shuf ? window.shuf(a.slice()) : a.slice().sort(() => Math.random() - 0.5));
  const others = (i, n) => shuf(L.map((_, j) => j).filter(j => j !== i && L[j][0] !== L[i][0])).slice(0, n);
  const sayAr = t => { try { window.say && say(t, 'ar'); } catch (_) {} };
  const done = i => !!(window.P && P.done && P.done[id(i)]);
  const open = i => i === 0 || !!(window.P && P.unlockAll) || done(i - 1);

  /* ---------- مدخلات مسار «ما قبل التأسيس» في الأكاديمية ---------- */
  function rows() {
    return L.map((x, i) => {
      const ok = open(i), sc = window.P && P.sc && P.sc[id(i)];
      return `<button class="row${ok ? '' : ' locked'}" onclick="letterLesson(${i})"><span>${done(i) ? '✅' : ok ? '🔤' : '🔒'}</span><b>${N(i + 1)}. حَرْفُ ${E(L[i][1])} «${E(L[i][0])}»</b><small>${sc != null ? N(sc) + ' / ' + N(NQ) : 'أَتَعَلَّمُ · أَكْتُبُ · أَتَدَرَّبُ'}</small></button>`;
    });
  }

  /* ---------- صفحة الدرس ---------- */
  function lessonPage(i) {
    i = +i;
    if (!L[i]) return;
    window.V = 'lesson';
    const x = L[i];
    if (!open(i)) {
      return h(`<button class=link onclick="goBack()">← رُجُوعٌ</button><div class=lock-screen><div class=lock-big>🔒</div><h2>حَرْفُ ${E(x[1])}</h2>
        <p class=mut>${fm('أَتْقِنْ', 'أَتْقِنِي')} حَرْفَ ${E(L[i - 1][1])} أَوَّلًا لِيُفْتَحَ هَذَا الدَّرْسُ.</p>
        <button class=big onclick="letterLesson(${i - 1})">▶️ حَرْفُ ${E(L[i - 1][1])}</button></div>`);
    }
    const words = [...x[3], x[4]];
    h(`<section class="sec ltr">
      <button class=link onclick="goBack()">← رُجُوعٌ</button>
      <div class=ltr-hero><button class=ltr-big onclick="letterSay(${i},'n')" aria-label="اسْتَمِعْ إِلَى اسْمِ الْحَرْفِ">${E(x[0])}</button>
        <div><h2>حَرْفُ ${E(x[1])}</h2><p class=mut>${N(i + 1)} مِنْ ${N(L.length)} · ${fm('اِضْغَطْ', 'اِضْغَطِي')} عَلَى الْحَرْفِ لِتَسْمَعَ اسْمَهُ 🔊</p></div></div>

      <h3>١. أَنْطِقُ الْحَرْفَ بِالْحَرَكَاتِ</h3>
      <div class=ltr-row>${HAR.map((hh, k) => `<button class=ltr-syl onclick="letterSay(${i},'s',${k})"><b>${E(syl(i, k))}</b><small>${E(hh[1])}</small></button>`).join('')}</div>

      <h3>٢. أَشْكَالُ الْحَرْفِ فِي الْكَلِمَةِ</h3>
      <div class=ltr-row>${forms(i).map(f => `<button class=ltr-form onclick="letterSay(${i},'n')"><b>${E(f[1])}</b><small>${E(f[0])}</small></button>`).join('')}</div>
      ${x[2] ? '' : `<p class=mut>💡 حَرْفُ ${E(x[1])} لَا يَتَّصِلُ بِالْحَرْفِ الَّذِي بَعْدَهُ.</p>`}

      <h3>٣. كَلِمَاتٌ فِيهَا حَرْفُ ${E(x[1])}</h3>
      <div class=grid>${words.map((w, k) => `<button class=card onclick="letterSay(${i},'w',${k})"><span>${w[1]}</span><b dir=auto>${E(w[0])}</b></button>`).join('')}</div>

      <h3>٤. أَكْتُبُ الْحَرْفَ</h3>
      <p class=mut>${fm('تَتَبَّعِ', 'تَتَبَّعِي')} الْحَرْفَ بِإِصْبَعِكَ فَوْقَ النَّمُوذَجِ.</p>
      <div class=ac-pad><canvas id=ag width=300 height=300></canvas><canvas id=au width=300 height=300></canvas></div>
      <p id=am class="mut ink-msg" aria-live=polite></p>
      <div class=ink-tools><button class=link onclick="ltrClr()">🧽 مَسْحٌ</button><button class=link onclick="ltrFree(this)">✍️ اكْتُبْ بِدُونِ نَمُوذَجٍ</button></div>

      <button class=big onclick="letterQuiz(${i})">٥. اِبْدَأِ التَّمْرِينَ ✨</button>
    </section>`);
    tracer(x[0]);
  }

  window.letterSay = (i, kind, k) => {
    const x = L[i];
    if (kind === 'n') return sayAr(x[0]); /* الحرف وحده: تسجيل بشري لاسمه (audio/ltr) */
    if (kind === 's') return sayAr(syl(i, k));
    const w = [...x[3], x[4]][k];
    if (w) sayAr(w[0]);
  };

  /* ---------- التتبّع (فاحص الخطّ نفسه في أنشطة الحروف) ---------- */
  function tracer(txt) {
    const cg = document.getElementById('ag'), cu = document.getElementById('au');
    if (!cg || !cu) return;
    const W = 300, c = cg.getContext('2d'), u = cu.getContext('2d');
    c.font = '900 210px Arial,sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#cfd8ff';
    c.fillText(txt, W / 2, W / 2 + 12);
    const gd = c.getImageData(0, 0, W, W).data;
    let d = 0, last = null, won = false;
    u.lineWidth = 18;
    u.lineCap = u.lineJoin = 'round';
    u.strokeStyle = '#ff7043';
    const msg = (t, mood) => { const m = document.getElementById('am'); if (m) { m.textContent = t; m.className = 'mut ink-msg ' + (mood || ''); } };
    const overlap = () => {
      const ud = u.getImageData(0, 0, W, W).data;
      let g = 0, n = 0, hit = 0;
      for (let k = 3; k < ud.length; k += 4) { const a = gd[k] > 100, b = ud[k] > 100; if (a) g++; if (b) n++; if (a && b) hit++; }
      return g && hit / g > 0.5 && hit / (n || 1) > 0.45;
    };
    const win = () => { msg(fm('أَحْسَنْتَ! 🌟', 'أَحْسَنْتِ! 🌟'), 'good'); if (!won) { won = true; sayAr(fm('أَحْسَنْتَ', 'أَحْسَنْتِ')); try { HurufiSound.play('ok'); } catch (_) {} } };
    const pt = e => { const r = cu.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
    cu.onpointerdown = e => { e.preventDefault(); try { cu.setPointerCapture(e.pointerId); } catch (_) {} d = 1; last = pt(e); u.beginPath(); u.moveTo(last[0], last[1]); u.lineTo(last[0] + 0.1, last[1]); u.stroke(); };
    cu.onpointermove = e => { if (!d) return; const p = pt(e); u.beginPath(); u.moveTo(last[0], last[1]); u.lineTo(p[0], p[1]); u.stroke(); last = p; };
    cu.onpointerup = cu.onpointercancel = () => { d = 0; if (!window.Ink && overlap()) win(); };
    if (window.Ink && Ink.attach) {
      Ink.attach(cu, {
        target: txt, wait: 850,
        onResult: r => {
          const guided = getComputedStyle(cg).opacity !== '0';
          if (r.ok || (guided && r.marks !== 'bad' && overlap())) return win();
          if (!r.empty) msg(r.tip, r.close ? 'near' : 'try');
        }
      });
    }
    window.ltrClr = () => { u.clearRect(0, 0, W, W); window.Ink && Ink.clear && Ink.clear(cu); won = false; msg(''); };
    window.ltrFree = b => { const off = cg.style.opacity === '0'; cg.style.opacity = off ? '1' : '0'; b.textContent = off ? '✍️ اكْتُبْ بِدُونِ نَمُوذَجٍ' : '👀 أَظْهِرِ النَّمُوذَجَ'; window.ltrClr(); };
  }

  /* ---------- التمرين: ستة أسئلة مسموعة ومصوّرة ---------- */
  function build(i) {
    const x = L[i], o2 = others(i, 2);
    const bare = s => String(s).replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا');
    const has = (word, c) => bare(word).includes(c === 'ا' ? 'ا' : c);
    const w = x[3][Math.floor(Math.random() * x[3].length)];
    /* صور مشتّتة: من حروف أخرى، صورتها مختلفة، وكلمتها لا تحتوي الحرف المطلوب */
    const pics = (target, n) => {
      const used = new Set([target[1]]), out = [];
      for (const j of shuf(L.map((_, m) => m).filter(m => m !== i))) {
        const c = shuf([...L[j][3], L[j][4]]).find(v => !used.has(v[1]) && !has(v[0], x[0]));
        if (c) { used.add(c[1]); out.push(c); }
        if (out.length === n) break;
      }
      return out;
    };
    const pa = pics(w, 2), pb = pics(x[4], 2);
    const k = Math.floor(Math.random() * 3);
    const otherForms = o2.map(j => forms(j)[L[j][2] ? 1 : 0][1]);
    return shuf([
      { q: '🔊 اسْتَمِعْ: أَيُّ حَرْفٍ هَذَا؟', speak: 'حَرْفُ ' + x[1], opts: [x[0], ...o2.map(j => L[j][0])], a: x[0], big: 1 },
      { q: `أَيُّ صُورَةٍ تَبْدَأُ بِحَرْفِ ${x[1]} «${x[0]}»؟`, speak: 'أَيُّ صُورَةٍ تَبْدَأُ بِحَرْفِ ' + x[1], opts: [w[1], ...pa.map(v => v[1])], a: w[1], pic: 1, say: w[0] },
      { q: '🔊 اسْتَمِعْ: بِأَيِّ حَرْفٍ تَبْدَأُ الْكَلِمَةُ؟', speak: w[0], opts: [x[0], ...o2.map(j => L[j][0])], a: x[0], big: 1, hint: w[1] },
      { q: '🔊 اسْتَمِعْ إِلَى الصَّوْتِ وَاخْتَرْهُ', speak: syl(i, k), opts: [0, 1, 2].map(m => syl(i, m)), a: syl(i, k), big: 1 },
      { q: `مَا شَكْلُ حَرْفِ ${x[1]} ${x[2] ? 'فِي أَوَّلِ الْكَلِمَةِ' : 'مُتَّصِلًا بِمَا قَبْلَهُ'}؟`, speak: 'مَا شَكْلُ حَرْفِ ' + x[1], opts: [forms(i)[1][1], ...otherForms], a: forms(i)[1][1], big: 1 },
      { q: `أَيُّ كَلِمَةٍ فِيهَا حَرْفُ ${x[1]} «${x[0]}»؟`, speak: 'أَيُّ كَلِمَةٍ فِيهَا حَرْفُ ' + x[1], opts: [x[4][1], ...pb.map(v => v[1])], a: x[4][1], pic: 1, say: x[4][0] }
    ]).map(q => ({ ...q, opts: shuf(q.opts) }));
  }

  let Q = null;
  window.letterQuiz = i => {
    i = +i;
    if (!open(i)) return lessonPage(i);
    Q = { i, qs: build(i), k: 0, ok: 0 };
    step();
  };
  function step() {
    const q = Q.qs[Q.k];
    if (!q) return finish();
    window.V = 'lesson';
    h(`<section class="sec ltr">
      <button class=link onclick="letterLesson(${Q.i})">← الدَّرْسُ</button>
      <p class=mut>سُؤَالٌ ${N(Q.k + 1)} مِنْ ${N(Q.qs.length)}</p>
      <h2>${E(q.q)} ${q.hint ? `<span class=ltr-hint>${q.hint}</span>` : ''}</h2>
      <button class=alt onclick="ltrRepeat()">🔊 ${fm('أَعِدْ', 'أَعِيدِي')} الِاسْتِمَاعَ</button>
      <div class="ltr-opts${q.pic ? ' pic' : ''}">${q.opts.map((o, n) => `<button class="ltr-opt" data-n="${n}" onclick="ltrPick(${n})">${E(o)}</button>`).join('')}</div>
      <p id=ltr-fb class=mut aria-live=polite></p>
    </section>`);
    sayAr(q.speak);
  }
  window.ltrRepeat = () => { const q = Q && Q.qs[Q.k]; if (q) sayAr(q.speak); };
  window.ltrPick = n => {
    const q = Q && Q.qs[Q.k];
    if (!q || q.picked) return;
    const v = q.opts[n], ok = v === q.a;
    q.picked = 1;
    if (ok) Q.ok++;
    document.querySelectorAll('.ltr-opt').forEach(b => {
      const o = q.opts[+b.dataset.n];
      b.disabled = true;
      if (o === q.a) b.classList.add('ok'); else if (+b.dataset.n === n) b.classList.add('no');
    });
    const fb = document.getElementById('ltr-fb');
    if (fb) fb.textContent = ok ? fm('أَحْسَنْتَ! 🌟', 'أَحْسَنْتِ! 🌟') : `الْإِجَابَةُ الصَّحِيحَةُ: ${q.a}`;
    try { HurufiSound.play(ok ? 'ok' : 'wrong'); } catch (_) {}
    if (q.pic && q.say) sayAr(q.say);
    setTimeout(() => { Q.k++; step(); }, ok ? 1100 : 2000);
  };
  function finish() {
    const i = Q.i, key = id(i), s = Q.ok, first = !done(i) && s >= PASS;
    if (window.P) {
      P.sc = P.sc || {};
      P.done = P.done || {};
      P.sc[key] = Math.max(+P.sc[key] || 0, s);
      if (s >= PASS) P.done[key] = 1;
      if (first) P.star = (+P.star || 0) + 6;
      else if (s >= PASS && window.giveStars) giveStars('ltr', 1);
      try { window.save && save(); } catch (_) {}
      try { window.checkBadges && checkBadges(); } catch (_) {}
    }
    const pass = s >= PASS, nx = i + 1 < L.length ? i + 1 : null;
    try { HurufiSound.play(pass ? 'finish' : 'wrong'); } catch (_) {}
    sayAr(pass ? fm('أَحْسَنْتَ! أَتْقَنْتَ الْحَرْفَ', 'أَحْسَنْتِ! أَتْقَنْتِ الْحَرْفَ') : fm('حَاوِلْ مَرَّةً أُخْرَى', 'حَاوِلِي مَرَّةً أُخْرَى'));
    h(`<section class="sec ltr ltr-end"><h1>${pass ? '🌟' : '💪'}</h1>
      <h2>${N(s)} مِنْ ${N(NQ)}</h2>
      <p>${pass ? `${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')} حَرْفَ ${E(L[i][1])}${first ? ' · +٦ ⭐' : ''}` : `${fm('تَحْتَاجُ', 'تَحْتَاجِينَ')} ${N(PASS)} إِجَابَاتٍ صَحِيحَةٍ لِلْإِتْقَانِ.`}</p>
      ${pass && nx != null ? `<button class=big onclick="letterLesson(${nx})">▶️ الْحَرْفُ التَّالِي: ${E(L[nx][1])}</button>` : ''}
      <button class=${pass ? 'alt' : 'big'} onclick="letterQuiz(${i})">🔁 ${fm('أَعِدِ', 'أَعِيدِي')} التَّمْرِينَ</button>
      <button class=alt onclick="letterLesson(${i})">📖 الدَّرْسُ</button>
      <button class=link onclick="sec('ar')">🏠 أَكَادِيمِيَّةُ الْعَرَبِيَّةِ</button></section>`);
  }

  window.letterLesson = lessonPage;
  window.ArLetters = { L, id, rows, forms, syl, count: () => L.length, doneCount: () => L.filter((_, i) => done(i)).length, ids: () => L.map((_, i) => id(i)), build, _q: () => Q, tracer };
})();
