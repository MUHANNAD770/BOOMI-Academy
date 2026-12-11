/* src/grades/quran.js — قسم «القرآن الكريم»: المصحف كاملًا (١١٤ سورة) مع التلاوة الصوتية والتفسير الميسّر.
   - النص: data/quran/NNN.json من «نص تنزيل المبسَّط» (Tanzil.net، رواية حفص) حرفيًّا — انظر tools/quran/build-data.js.
   - التفسير: التفسير الميسّر (مجمع الملك فهد لطباعة المصحف الشريف).
   - التلاوة: ملفات الآيات من everyayah.com، وهو مصدر التلاوات الذي يستعمله موقع تنزيل نفسه؛ تُشغَّل من المتصفح مباشرة
     (تحتاج اتصالًا بالإنترنت).
   - Quran.find(عنوان) يحدد السورة ومقطع الآيات من عنوان درس في الصفوف الدراسية، فيظهر في الدرس زر الاستماع. */
(() => {
  'use strict';
  const N = n => (window.D ? D(n) : String(n));
  const fm = (m, f) => (window.P && P.gender === 'female' ? f : m);
  const E = s => (window.esc ? esc(s) : String(s == null ? '' : s));
  const NAMES = ['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
  const COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  /* المدنية (والباقي مكية) — حسب ترقيم مصحف المدينة */
  const MADANI = new Set([2,3,4,5,8,9,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110]);
  const RECITERS = [
    { id: 'Husary_128kbps', n: 'مَحْمُود خَلِيل الْحُصَرِيّ' },
    { id: 'Husary_Muallim_128kbps', n: 'الْحُصَرِيّ — الْمُصْحَفُ الْمُعَلِّمُ (لِلتَّرْدِيدِ)' },
    { id: 'Minshawy_Murattal_128kbps', n: 'مُحَمَّد صِدِّيق الْمِنْشَاوِيّ' },
    { id: 'Alafasy_128kbps', n: 'مِشَارِي رَاشِد الْعَفَاسِيّ' },
    { id: 'Abdul_Basit_Murattal_192kbps', n: 'عَبْد الْبَاسِط عَبْد الصَّمَد' }
  ];
  const AUDIO = 'https://everyayah.com/data/';
  /* بداية كل جزء من الأجزاء الثلاثين [سورة، آية] — مصحف المدينة */
  const JUZ = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
  const JN = ['الْأَوَّلُ','الثَّانِي','الثَّالِثُ','الرَّابِعُ','الْخَامِسُ','السَّادِسُ','السَّابِعُ','الثَّامِنُ','التَّاسِعُ','الْعَاشِرُ','الْحَادِي عَشَرَ','الثَّانِي عَشَرَ','الثَّالِثَ عَشَرَ','الرَّابِعَ عَشَرَ','الْخَامِسَ عَشَرَ','السَّادِسَ عَشَرَ','السَّابِعَ عَشَرَ','الثَّامِنَ عَشَرَ','التَّاسِعَ عَشَرَ','الْعِشْرُونَ','الْحَادِي وَالْعِشْرُونَ','الثَّانِي وَالْعِشْرُونَ','الثَّالِثُ وَالْعِشْرُونَ','الرَّابِعُ وَالْعِشْرُونَ','الْخَامِسُ وَالْعِشْرُونَ','السَّادِسُ وَالْعِشْرُونَ','السَّابِعُ وَالْعِشْرُونَ','الثَّامِنُ وَالْعِشْرُونَ','التَّاسِعُ وَالْعِشْرُونَ','الثَّلَاثُونَ'];
  const juzOf = (s, a) => { let j = 0; JUZ.forEach((x, i) => { if (s > x[0] || (s === x[0] && a >= x[1])) j = i; }); return j + 1; };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) { return null; } };
  const rec = () => { const r = ls('qr-rec'); return RECITERS.some(x => x.id === r) ? r : RECITERS[0].id; };
  const pad = n => String(n).padStart(3, '0');

  /* ---------- تحديد السورة والمقطع من عنوان درس ---------- */
  const sk = w => String(w).replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ء$/, '');
  const bare = w => sk(w).replace(/^(ال|و)/, '').replace(/^ال/, '');
  const NK = NAMES.map(n => bare(n.split(' ').pop()));
  const AR = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  function find(title) {
    const t = AR(title), words = sk(t).split(/[\s:()،]+/).filter(Boolean);
    const at = words.findIndex(w => /^(سوره|سورت)/.test(w));
    if (at < 0) return null;
    let s = 0;
    if ((words[at + 2] || '') === 'عمران') s = 3;
    else { const w = bare(words[at + 1] || ''); const i = NK.findIndex((k, j) => j !== 2 && k === w); if (i >= 0) s = i + 1; }
    if (!s) return null;
    let a = 1, b = COUNTS[s - 1];
    const m = t.match(/(\d+)\s*[–\-]\s*(\d+)/), one = t.match(/الْ?آيَةُ\s*\(?(\d+)\)?/);
    /* «من سورة …» بلا أرقام آيات: الدرس يقتبس منها فقط، فلا تُعَدّ السورة كلها مقطعَ الدرس */
    if (!m && !one && /^و?من$/.test(words[at - 1] || '')) return null;
    if (m) { a = +m[1]; b = +m[2]; } else if (one) { a = b = +one[1]; }
    if (a < 1 || b > COUNTS[s - 1] || a > b) return null;
    return { s, a, b, name: NAMES[s - 1] };
  }

  /* ---------- مشغّل التلاوة ---------- */
  const QA = { el: null, q: [], i: 0, rep: 1, left: 0, onAyah: null, onEnd: null };
  const url = (s, a) => AUDIO + rec() + '/' + pad(s) + pad(a) + '.mp3';
  function queue(s, a, b) {
    const q = [];
    for (let x = a; x <= b; x++) { if (x === 1 && s !== 1 && s !== 9) q.push({ s: 1, a: 1, bs: 1, of: s }); q.push({ s, a: x }); }
    return q;
  }
  function playAt(i) {
    QA.i = i;
    const it = QA.q[i];
    if (!it) { const f = QA.onEnd; stop(); f && f(); return; }
    if (!QA.el) {
      QA.el = new Audio();
      QA.el.addEventListener('ended', () => { if (!QA.q.length) return; if (--QA.left > 0) { QA.el.currentTime = 0; QA.el.play().catch(fail); } else next(); });
      QA.el.addEventListener('error', () => { if (QA.q.length && QA.el.getAttribute('src')) fail(); });
    }
    QA.left = QA.q[i].bs ? 1 : QA.rep;
    QA.el.src = url(it.s, it.a);
    QA.el.play().catch(fail);
    QA.onAyah && QA.onAyah(it.bs ? { s: it.of, a: 0 } : it);
  }
  function next() { playAt(QA.i + 1); }
  function fail(e) {
    if (e && e.name === 'AbortError') return;
    const st = document.getElementById('qr-status');
    if (st) st.textContent = '⚠️ تَعَذَّرَ تَشْغِيلُ التِّلَاوَةِ — تَأَكَّدْ مِنَ الِاتِّصَالِ بِالْإِنْتَرْنِتِ ثُمَّ أَعِدِ الْمُحَاوَلَةَ.';
    stop(1);
  }
  function play(s, a, b, o) {
    stop();
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (_) {}
    o = o || {};
    QA.q = queue(s, a, b); QA.rep = Math.max(1, +o.rep || 1); QA.onAyah = o.onAyah || null; QA.onEnd = o.onEnd || null;
    playAt(0);
  }
  function stop(keepMsg) {
    if (QA.el) { try { QA.el.pause(); } catch (_) {} }
    const had = QA.q.length; QA.q = []; QA.onAyah && QA.onAyah(null); QA.onAyah = null; QA.onEnd = null;
    if (had) document.querySelectorAll('.qr-playing').forEach(x => x.classList.remove('qr-playing'));
    if (!keepMsg) { const st = document.getElementById('qr-status'); if (st) st.textContent = ''; }
  }
  window.QuranAudio = { play, stop, playing: () => QA.q.length > 0 };

  /* ---------- البيانات ---------- */
  const cache = {};
  async function load(s) {
    if (cache[s]) return cache[s];
    const r = await fetch('data/quran/' + pad(s) + '.json');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return (cache[s] = await r.json());
  }

  /* خط المصحف (Amiri Quran) يُحمَّل عند أول فتح للقسم فقط */
  function font() {
    if (document.getElementById('qr-font')) return;
    const l = document.createElement('link');
    l.id = 'qr-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';
    document.head.appendChild(l);
  }

  const page = (cls, html) => { window.V = 'lesson'; window.h(`<section class="sec qx gr qr ${cls}" data-raw>${html}</section>`); window.scrollTo && scrollTo(0, 0); };
  const head = (t1, t2, sub, back) => (window.Quest ? Quest.head({ t1, t2, sub, back }) : `<h2>${t1} ${t2}</h2>`);
  const ICON = c => (window.Quest ? Quest.img(c) : '');

  /* سور منهج الصف المختار (من عناوين دروس التربية الإسلامية واللغة العربية) */
  function gradeSurahs(g) {
    const GD = window.GradeData || {}, out = [], seen = new Set();
    ['islamic', 'arabic'].forEach(sub => {
      const d = GD['g' + String(g).padStart(2, '0') + '/' + sub];
      (d ? d.lessons : []).forEach(l => { const f = find(l.t); if (f && !seen.has(f.s + ':' + f.a + ':' + f.b)) { seen.add(f.s + ':' + f.a + ':' + f.b); out.push(f); } });
    });
    return out;
  }
  const rng = f => (f.a === 1 && f.b === COUNTS[f.s - 1] ? 'كَامِلَةً' : `${N(f.a)}–${N(f.b)}`);

  /* ---------- فهرس السور ---------- */
  function quran() {
    font();
    const g = window.P && +P.grade;
    const mine = g ? gradeSurahs(g) : [];
    const mineH = mine.length ? `<div class="gr-box qr-mine"><h3>${ICON('1f3eb')} سُوَرُ مَنْهَجِ الصَّفِّ ${N(g)}</h3><div class=qr-chips>${mine.map(f =>
      `<button onclick="quranSurah(${f.s},${f.a})"><b>${f.name}</b><small>${rng(f)}</small></button>`).join('')}</div></div>` : '';
    const list = NAMES.map((n, i) => `<button class=qr-item data-k="${E(sk(n))} ${i + 1}" onclick="quranSurah(${i + 1})"><span class=qr-num>${N(i + 1)}</span><span class=qr-nm><b>سُورَةُ ${n}</b><small>${MADANI.has(i + 1) ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'} • ${N(COUNTS[i])} آيَةً • الْجُزْءُ ${N(juzOf(i + 1, 1))}</small></span></button>`).join('');
    page('qr-home', head('الْقُرْآنُ', 'الْكَرِيمُ', fm('اقْرَأْ وَاسْتَمِعْ وَتَدَبَّرْ: ١١٤ سُورَةً بِالتِّلَاوَةِ وَالتَّفْسِيرِ', 'اقْرَئِي وَاسْتَمِعِي وَتَدَبَّرِي: ١١٤ سُورَةً بِالتِّلَاوَةِ وَالتَّفْسِيرِ'), 'home()') +
      `${mineH}<input id=qr-q class=qr-search type=search placeholder="🔍 ابْحَثْ عَنْ سُورَةٍ بِاسْمِهَا أَوْ رَقْمِهَا" oninput="quranFilter(this.value)">
      <div class=qr-tabs role=tablist><button id=qr-t1 class=on onclick="quranTab(1)">📜 السُّوَرُ (١١٤)</button><button id=qr-t2 onclick="quranTab(2)">📚 الْأَجْزَاءُ (٣٠)</button></div>
      <div class=qr-list id=qr-list>${list}</div>
      <div class=qr-list id=qr-juz hidden>${JUZ.map((x, i) => `<button class=qr-item onclick="quranSurah(${x[0]},${x[1]})"><span class=qr-num>${N(i + 1)}</span><span class=qr-nm><b>الْجُزْءُ ${JN[i]}</b><small>يَبْدَأُ مِنْ سُورَةِ ${NAMES[x[0] - 1]}${x[1] > 1 ? ' • الْآيَةُ ' + N(x[1]) : ''}</small></span></button>`).join('')}</div>${credits()}`);
  }
  window.quranTab = n => {
    const L = document.getElementById('qr-list'), J = document.getElementById('qr-juz'), q = document.getElementById('qr-q');
    if (!L || !J) return;
    L.hidden = n !== 1; J.hidden = n !== 2; if (q) q.hidden = n !== 1;
    document.getElementById('qr-t1').classList.toggle('on', n === 1); document.getElementById('qr-t2').classList.toggle('on', n === 2);
  };
  window.quranFilter = v => {
    const q = sk(String(v || '').trim()).replace(/^سوره\s*/, ''), qd = AR(q);
    document.querySelectorAll('#qr-list .qr-item').forEach(b => { const k = b.dataset.k; b.style.display = !q || k.includes(q) || k.split(' ').pop() === qd ? '' : 'none'; });
  };
  const credits = () => `<p class=gr-src>📖 نَصُّ الْقُرْآنِ: <a href="https://tanzil.net" target=_blank rel=noopener>Tanzil.net</a> (رِوَايَةُ حَفْصٍ عَنْ عَاصِمٍ) • التَّفْسِيرُ: التَّفْسِيرُ الْمُيَسَّرُ — مُجَمَّعُ الْمَلِكِ فَهْدٍ لِطِبَاعَةِ الْمُصْحَفِ الشَّرِيفِ • التِّلَاوَاتُ: <a href="https://everyayah.com" target=_blank rel=noopener>EveryAyah.com</a> (مَصْدَرُ تِلَاوَاتِ تَنْزِيل)</p>`;

  /* ---------- صفحة السورة ---------- */
  async function quranSurah(s, a) {
    s = Math.min(114, Math.max(1, +s || 1)); a = +a || 0;
    font();
    page('qr-surah', head('سُورَةُ', NAMES[s - 1], `${MADANI.has(s) ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'} • ${N(COUNTS[s - 1])} آيَةً • الْجُزْءُ ${N(juzOf(s, 1))}`, 'quran()') + `<div id=qr-body><p class=mut>…</p></div>`);
    let d;
    try { d = await load(s); } catch (_) {
      const b = document.getElementById('qr-body');
      if (b) b.innerHTML = `<div class=gr-box><p>⚠️ تَعَذَّرَ تَحْمِيلُ السُّورَةِ. ${fm('تَأَكَّدْ', 'تَأَكَّدِي')} مِنَ الِاتِّصَالِ ثُمَّ ${fm('أَعِدْ', 'أَعِيدِي')} الْمُحَاوَلَةَ.</p><button class=big onclick="quranSurah(${s},${a})">↻ إِعَادَةُ الْمُحَاوَلَةِ</button></div>`;
      return;
    }
    const body = document.getElementById('qr-body');
    if (!body) return;
    const opts = RECITERS.map(r => `<option value="${r.id}"${r.id === rec() ? ' selected' : ''}>${r.n}</option>`).join('');
    const reps = [1, 2, 3, 5, 10].map(n => `<option value=${n}>${n === 1 ? 'مَرَّةً وَاحِدَةً' : N(n) + ' مَرَّاتٍ'}</option>`).join('');
    /* السورة نصًّا متصلًا كالمصحف؛ أزرار الآية (الاستماع والتفسير) مخفية وتظهر عند الضغط على الآية */
    QS.cur = { s, d, sel: 0 };
    const ay = d.a.map((t, i) => `<span class=qr-ay id=qr-a${i + 1} role=button tabindex=0 onclick="quranPick(${i + 1})">${E(t)} <span class=qr-end>﴿${N(i + 1)}﴾</span></span> `).join('');
    body.innerHTML = `<div class="gr-box gr-panel qr-ctl">
        <label>🎙️ الْقَارِئُ: <select id=qr-rec onchange="quranRec(this.value)">${opts}</select></label>
        <label>🔁 تَكْرَارُ كُلِّ آيَةٍ: <select id=qr-rep>${reps}</select></label>
        <div class=qr-btns><button class=big onclick="quranPlay(${s},1,${d.a.length})">▶ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى السُّورَةِ</button><button class=alt onclick="QuranAudio.stop()">⏹ إِيقَافٌ</button></div>
        <p class=mut>👆 ${fm('اضْغَطْ', 'اضْغَطِي')} عَلَى أَيِّ آيَةٍ لِتَظْهَرَ أَزْرَارُ الِاسْتِمَاعِ إِلَيْهَا وَتَفْسِيرِهَا.</p>
        <p id=qr-status class=qr-status aria-live=polite></p></div>
      <div class="gr-box qr-mushaf">${d.b ? `<p class=qr-bs>${E(d.b)}</p>` : ''}<p class=qr-txt>${ay}</p></div>
      <div id=qr-sheet class="qr-sheet gr-panel" hidden></div>
      <div class=qr-nav>${s > 1 ? `<button class=alt onclick="quranSurah(${s - 1})">→ سُورَةُ ${NAMES[s - 2]}</button>` : '<span></span>'}${s < 114 ? `<button class=alt onclick="quranSurah(${s + 1})">سُورَةُ ${NAMES[s]} ←</button>` : ''}</div>
      <button class=link onclick="quran()">← فِهْرِسُ السُّوَرِ</button>${credits()}`;
    if (a > 1) { const el = document.getElementById('qr-a' + a); if (el) { el.classList.add('qr-mark'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 60); } }
  }
  const QS = { cur: null };
  window.quranPick = i => {
    const c = QS.cur, sh = document.getElementById('qr-sheet');
    if (!c || !sh) return;
    document.querySelectorAll('.qr-sel').forEach(x => x.classList.remove('qr-sel'));
    if (c.sel === i && !sh.hidden) { c.sel = 0; sh.hidden = true; return; }
    c.sel = i;
    const el = document.getElementById('qr-a' + i); el && el.classList.add('qr-sel');
    sh.innerHTML = `<div class=qr-sh-top><b>سُورَةُ ${NAMES[c.s - 1]} • الْآيَةُ ${N(i)}</b><button class=qr-x onclick="quranPick(${i})" aria-label="إِغْلَاقٌ">✕</button></div>
      <div class=qr-tools><button onclick="quranPlay(${c.s},${i},${i})">▶ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى الْآيَةِ</button><button onclick="quranPlay(${c.s},${i},${c.d.a.length})">⏬ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} مِنْ هُنَا</button><button onclick="quranTafsir()">📖 التَّفْسِيرُ</button></div>
      <p class=qr-taf hidden><b>التَّفْسِيرُ الْمُيَسَّرُ:</b> ${E(c.d.t[i - 1])}</p>`;
    sh.hidden = false;
  };
  window.quranRec = v => { ls('qr-rec', v); QuranAudio.stop(); };
  window.quranTafsir = () => { const el = document.querySelector('#qr-sheet .qr-taf'); if (el) el.hidden = !el.hidden; };
  window.quranPlay = (s, a, b) => {
    const rep = +(document.getElementById('qr-rep') || {}).value || 1;
    const st = document.getElementById('qr-status');
    play(s, a, b, {
      rep,
      onAyah: it => {
        document.querySelectorAll('.qr-playing').forEach(x => x.classList.remove('qr-playing'));
        if (!it) return;
        const el = it.a ? document.getElementById('qr-a' + it.a) : document.querySelector('.qr-bs');
        if (el) { el.classList.add('qr-playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        if (st) st.textContent = it.a ? `🔊 الْآيَةُ ${N(it.a)}` : '🔊 الْبَسْمَلَةُ';
      },
      onEnd: () => { if (st) st.textContent = '✓ انْتَهَتِ التِّلَاوَةُ'; }
    });
  };

  /* ---------- مربع التلاوة داخل درس من دروس الصفوف ---------- */
  function lessonBox(title) {
    const f = find(title);
    if (!f) return '';
    return `<div class="gr-box qr-lesson"><h3>${ICON('1f3a7')} ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى التِّلَاوَةِ: سُورَةُ ${f.name} ${f.a === 1 && f.b === COUNTS[f.s - 1] ? '' : `(${N(f.a)}–${N(f.b)})`}</h3>
      <div class=qr-btns><button class=big onclick="quranLessonPlay(${f.s},${f.a},${f.b})">▶ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} بِصَوْتِ الْقَارِئِ</button><button class=alt onclick="QuranAudio.stop()">⏹ إِيقَافٌ</button>
      <button class=alt onclick="quranSurah(${f.s},${f.a})">📖 ${fm('اقْرَأْهَا', 'اقْرَئِيهَا')} فِي الْمُصْحَفِ مَعَ التَّفْسِيرِ</button></div><p id=qr-status class=qr-status aria-live=polite></p></div>`;
  }
  window.quranLessonPlay = (s, a, b) => {
    const st = document.getElementById('qr-status');
    play(s, a, b, { onAyah: it => { if (st && it) st.textContent = it.a ? `🔊 سُورَةُ ${NAMES[s - 1]} — الْآيَةُ ${N(it.a)}` : '🔊 الْبَسْمَلَةُ'; }, onEnd: () => { if (st) st.textContent = '✓ انْتَهَتِ التِّلَاوَةُ'; } });
  };

  window.Quran = { find, lessonBox, NAMES, COUNTS, RECITERS, url: (s, a) => url(s, a) };
  window.quran = quran;
  window.quranSurah = quranSurah;
})();
