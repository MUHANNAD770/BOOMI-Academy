/* src/grades/quran.js — قسم «القرآن الكريم»: المصحف كاملًا (١١٤ سورة) مع التلاوة الصوتية والتفسير الميسّر.
   - النص: data/quran/NNN.json من «نص تنزيل المبسَّط» (Tanzil.net، رواية حفص) حرفيًّا — انظر tools/quran/build-data.js.
   - التفسير: التفسير الميسّر (مجمع الملك فهد لطباعة المصحف الشريف).
   - التلاوة: ملفات الآيات من موقع تنزيل نفسه (tanzil.net/res/audio). آيات المنهج بصوت الحصري محفوظة داخل الموقع
     (audio/quran/husary — ملفات تنزيل الأصلية دون تعديل، تُنزَّل بـ tools/quran/fetch-audio.sh)، وبقية الآيات والقرّاء تُشغَّل من تنزيل مباشرة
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
  /* معرّفات القرّاء كما في موقع تنزيل (tanzil.net) */
  const RECITERS = [
    { id: 'husary', n: 'مَحْمُود خَلِيل الْحُصَرِيّ' },
    { id: 'minshawi', n: 'مُحَمَّد صِدِّيق الْمِنْشَاوِيّ' },
    { id: 'abdulbasit', n: 'عَبْد الْبَاسِط عَبْد الصَّمَد' },
    { id: 'afasy', n: 'مِشَارِي رَاشِد الْعَفَاسِيّ' },
    { id: 'husary-mjwd', n: 'الْحُصَرِيّ (مُجَوَّد)' },
    { id: 'minshawi-mjwd', n: 'الْمِنْشَاوِيّ (مُجَوَّد)' }
  ];
  const AUDIO = 'https://tanzil.net/res/audio/';
  /* آيات المنهج المحفوظة داخل الموقع بصوت الحصري: {سورة: [[من، إلى]…]} */
  const LOCAL = {"1":[[1,7]],"2":[[183,185]],"3":[[14,17],[190,195]],"5":[[110,115]],"6":[[95,99]],"7":[[55,58]],"12":[[94,101]],"14":[[35,41]],"15":[[87,99]],"17":[[23,30],[78,82],[105,111]],"18":[[60,70]],"19":[[1,35]],"20":[[9,36],[116,124]],"22":[[8,14]],"24":[[35,38]],"25":[[63,67]],"26":[[176,190]],"29":[[41,44]],"31":[[17,19]],"34":[[10,14]],"36":[[20,30]],"38":[[41,44]],"48":[[28,29]],"49":[[1,13]],"55":[[46,60]],"58":[[1,22]],"59":[[1,24]],"68":[[17,33]],"71":[[1,12]],"73":[[20,20]],"74":[[11,27]],"76":[[23,31]],"77":[[20,28]],"78":[[1,16],[31,40]],"79":[[15,26]],"80":[[1,16]],"81":[[1,29]],"82":[[1,19]],"83":[[1,36]],"84":[[1,25]],"85":[[1,22]],"86":[[1,17]],"87":[[1,19]],"88":[[1,26]],"89":[[1,30]],"90":[[1,20]],"91":[[1,15]],"92":[[1,21]],"93":[[1,11]],"94":[[1,8]],"95":[[1,8]],"96":[[1,19]],"97":[[1,5]],"99":[[1,8]],"106":[[1,4]],"107":[[1,7]],"108":[[1,3]],"111":[[1,5]],"112":[[1,4]],"113":[[1,5]],"114":[[1,6]]};
  /* وكذلك كل آية مقتبسة في نصوص الدروس (src/grades/quran-refs.js) محفوظة في الموقع */
  let REFSET = null;
  const refSet = () => REFSET || (REFSET = new Set([].concat(...Object.values(window.QuranRefs || {})).map(x => x[0] * 1000 + x[1])));
  const isLocal = (s, a) => (LOCAL[s] || []).some(r => a >= r[0] && a <= r[1]) || refSet().has(s * 1000 + a);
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
  const remote = (s, a) => AUDIO + rec() + '/' + pad(s) + pad(a) + '.mp3';
  const url = (s, a) => (rec() === 'husary' && isLocal(s, a) ? 'audio/quran/husary/' : AUDIO + rec() + '/') + pad(s) + pad(a) + '.mp3';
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
      QA.el.addEventListener('error', () => {
        if (!QA.q.length || !QA.el.getAttribute('src')) return;
        /* إن تعذّر الملف المحفوظ في الموقع، يُجرَّب ملف تنزيل نفسه مرة واحدة */
        const it = QA.q[QA.i], r = it && remote(it.s, it.a);
        if (r && QA.el.getAttribute('src') !== r) { QA.el.src = r; QA.el.play().catch(fail); } else fail();
      });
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
    QA.q = o.items ? o.items.map(x => ({ s: x.s, a: x.a })) : o.list ? o.list.map(x => ({ s, a: x })) : queue(s, a, b); QA.rep = Math.max(1, +o.rep || 1); QA.onAyah = o.onAyah || null; QA.onEnd = o.onEnd || null;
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
  /* قائمة سور منهج الصف تُحفظ على الجهاز بعد أول حساب، فتظهر فورًا في المرات التالية بلا انتظار ملفات المواد */
  const MK = g => 'qr-mine-' + g;
  function mineList(g) {
    let m = g ? gradeSurahs(g) : [];
    if (m.length) { try { localStorage.setItem(MK(g), JSON.stringify(m.map(f => [f.s, f.a, f.b, f.name]))); } catch (_) {} }
    return m;
  }
  function mineCached(g) {
    try { const r = JSON.parse(localStorage.getItem(MK(g)) || 'null'); return r ? r.map(([s, a, b, name]) => ({ s, a, b, name })) : null; } catch (_) { return null; }
  }
  function mineOf(g, list) {
    const mine = list || (g ? mineList(g) : []);
    return mine.length ? `<div class="gr-box qr-mine"><h3>${ICON('1f3eb')} سُوَرُ مَنْهَجِ الصَّفِّ ${N(g)}</h3><div class=qr-chips>${mine.map(f =>
      `<button onclick="quranSurah(${f.s},${f.a})"><b>${f.name}</b><small>${rng(f)}</small></button>`).join('')}</div></div>` : '';
  }
  function quran() {
    font();
    const g = window.P && +P.grade;
    const gk = g ? ['islamic', 'arabic'].map(sub => 'g' + String(g).padStart(2, '0') + '/' + sub) : [];
    /* مواد الصف تُحمَّل عند الطلب: إن لم تكن محمَّلة بعد تُحمَّل ثم تُعرض «سور منهج الصف» */
    if (gk.length && window.GradeLoad && gk.some(k => window.GradeIndex && GradeIndex[k] && !(window.GradeData || {})[k])) {
      /* بعد التحميل تُضاف «سور منهج الصف» في مكانها فقط، بلا إعادة رسم الصفحة كلها */
      /* مكانها محجوز مسبقًا (.qr-mine-ph) حتى لا تنزل قائمة السور عند وصولها */
      const fill = () => {
        const ph = document.querySelector('.qr-mine-ph');
        if (!ph) return;
        const h2 = mineOf(g);
        h2 ? ph.outerHTML = h2 : ph.remove();
      };
      GradeLoad(gk).then(fill, fill);
    }
    const ready = !gk.length || !gk.some(k => window.GradeIndex && GradeIndex[k] && !(window.GradeData || {})[k]);
    const cached = !ready && mineCached(g);
    const mineH = ready ? mineOf(g) : cached ? mineOf(g, cached).replace('class="gr-box qr-mine"', 'class="gr-box qr-mine qr-mine-ph"') : `<div class="gr-box qr-mine-ph" aria-hidden=true><h3>${ICON('1f3eb')} سُوَرُ مَنْهَجِ الصَّفِّ ${N(g)}</h3><div class=qr-chips></div></div>`;
    const list = NAMES.map((n, i) => `<button class=qr-item data-k="${E(sk(n))} ${i + 1}" onclick="quranSurah(${i + 1})"><span class=qr-num>${N(i + 1)}</span><span class=qr-nm><b>سُورَةُ ${n}</b><small>${MADANI.has(i + 1) ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'} • ${N(COUNTS[i])} آيَةً • الْجُزْءُ ${N(juzOf(i + 1, 1))}</small></span></button>`).join('');
    page('qr-home', head('الْقُرْآنُ', 'الْكَرِيمُ', fm('اقْرَأْ وَاسْتَمِعْ وَتَدَبَّرْ: ١١٤ سُورَةً بِالتِّلَاوَةِ وَالتَّفْسِيرِ', 'اقْرَئِي وَاسْتَمِعِي وَتَدَبَّرِي: ١١٤ سُورَةً بِالتِّلَاوَةِ وَالتَّفْسِيرِ'), 'home()') +
      `${(b => b ? `<button class="qr-bmgo" onclick="quranSurah(${b.s},${b.a})">🔖 ${fm('أَكْمِلْ', 'أَكْمِلِي')} مِنَ الْعَلَامَةِ: سُورَةُ ${NAMES[b.s - 1]} • الْآيَةُ ${N(b.a)}</button>` : '')(BM.get())}${mineH}<input id=qr-q class=qr-search type=search placeholder="🔍 ابْحَثْ عَنْ سُورَةٍ بِاسْمِهَا أَوْ رَقْمِهَا" oninput="quranFilter(this.value)">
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
  const credits = () => `<p class=gr-src>📖 نَصُّ الْقُرْآنِ: <a href="https://tanzil.net" target=_blank rel=noopener>Tanzil.net</a> (رِوَايَةُ حَفْصٍ عَنْ عَاصِمٍ) • التَّفْسِيرُ: التَّفْسِيرُ الْمُيَسَّرُ — مُجَمَّعُ الْمَلِكِ فَهْدٍ لِطِبَاعَةِ الْمُصْحَفِ الشَّرِيفِ • التِّلَاوَاتُ: <a href="https://tanzil.net" target=_blank rel=noopener>Tanzil.net</a></p>`;

  /* ---------- صفحة السورة ---------- */
  /* ---------- صفحات المصحف (٦٠٤ صفحات كمصحف المدينة) ---------- */
  const PG = () => window.QuranPages || null;
  const cmp = (x, y) => x[0] - y[0] || x[1] - y[1];
  function pageOf(s, a) { /* رقم صفحة المصحف للآية */
    const P = PG(); if (!P) return 1;
    let lo = 0, hi = Math.min(603, P.length - 1);
    while (lo < hi) { const m = (lo + hi + 1) >> 1; cmp(P[m], [s, a]) <= 0 ? lo = m : hi = m - 1; }
    return lo + 1;
  }
  function surahPages(s, n) { /* صفحات السورة: [رقم الصفحة، أول آية، آخر آية] */
    const out = []; let a = 1;
    while (a <= n) {
      const p = pageOf(s, a), P = PG(), nx = P && P[p] ? P[p] : [115, 1];
      const b = nx[0] === s ? nx[1] - 1 : n;
      out.push([p, a, Math.max(a, b)]); a = Math.max(a, b) + 1;
    }
    return out;
  }
  /* ---------- علامة الحفظ: آية واحدة يرجع إليها الطالب ليكمل منها ---------- */
  const BM = {
    get() { try { const b = (window.P && P.qbm) || JSON.parse(localStorage.getItem('qr-bm') || 'null'); return b && b.s ? b : null; } catch (_) { return null; } },
    set(b) {
      try { if (window.P) { if (b) P.qbm = b; else delete P.qbm; window.save && save(); } } catch (_) {}
      try { b ? localStorage.setItem('qr-bm', JSON.stringify(b)) : localStorage.removeItem('qr-bm'); } catch (_) {}
    }
  };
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
    const bm = BM.get(), bmA = bm && bm.s === s ? bm.a : 0;
    const ayH = (t, i) => `<span class="qr-ay${i + 1 === bmA ? ' qr-bm' : ''}" id=qr-a${i + 1} role=button tabindex=0 onclick="quranPick(${i + 1})">${E(t)} <span class=qr-end>﴿${N(i + 1)}﴾</span></span> `;
    /* السورة صفحات كالمصحف: صفحة واحدة على الشاشة، وأزرار «الصفحة التالية/السابقة» والسحب يمينًا ويسارًا */
    const pages = surahPages(s, d.a.length);
    QS.cur.pages = pages; QS.cur.ayH = ayH;
    const start = a > 1 ? a : 1;
    QS.cur.pi = Math.max(0, pages.findIndex(x => start >= x[1] && start <= x[2]));
    body.innerHTML = `<div class="gr-box gr-panel qr-ctl">
        <label>🎙️ الْقَارِئُ: <select id=qr-rec onchange="quranRec(this.value)">${opts}</select></label>
        <label>🔁 تَكْرَارُ كُلِّ آيَةٍ: <select id=qr-rep>${reps}</select></label>
        <div class=qr-btns><button class=big onclick="quranPlay(${s},1,${d.a.length})">▶ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى السُّورَةِ</button><button class=alt onclick="quranPlay(${s},QS_pageA(),${d.a.length})">▶ مِنْ هَذِهِ الصَّفْحَةِ</button><button class=alt onclick="QuranAudio.stop()">⏹ إِيقَافٌ</button></div>
        <p class=mut>👆 ${fm('اضْغَطْ', 'اضْغَطِي')} عَلَى أَيِّ آيَةٍ لِيَظْهَرَ فَوْقَهَا زِرُّ الِاسْتِمَاعِ وَالتَّفْسِيرِ وَالْعَلَامَةِ 🔖.</p>
        <p id=qr-status class=qr-status aria-live=polite></p></div>
      ${bm ? `<button class="qr-bmgo" onclick="quranSurah(${bm.s},${bm.a})">🔖 ${fm('أَكْمِلْ', 'أَكْمِلِي')} مِنَ الْعَلَامَةِ: سُورَةُ ${NAMES[bm.s - 1]} • الْآيَةُ ${N(bm.a)}</button>` : ''}
      <div class="qr-pager qr-pager-top"></div>
      <div class="gr-box qr-mushaf" id=qr-mushaf data-raw><div id=qr-pgbody></div>
        <div id=qr-pop class=qr-pop hidden><button onclick="quranPopPlay()">▶ اسْتِمَاعٌ</button><button onclick="quranTafsir()">📖 تَفْسِيرٌ</button><button id=qr-bmbtn onclick="quranMark()">🔖 عَلَامَةٌ</button></div></div>
      <div class="qr-pager qr-pager-bot"></div>
      <div class=qr-nav>${s > 1 ? `<button class=alt onclick="quranSurah(${s - 1})">→ سُورَةُ ${NAMES[s - 2]}</button>` : '<span></span>'}${s < 114 ? `<button class=alt onclick="quranSurah(${s + 1})">سُورَةُ ${NAMES[s]} ←</button>` : ''}</div>
      <button class=link onclick="quran()">← فِهْرِسُ السُّوَرِ</button>${credits()}`;
    showPage(QS.cur.pi);
    swipe(document.getElementById('qr-mushaf'));
    if (a > 1) { const el = document.getElementById('qr-a' + a); if (el) { el.classList.add('qr-mark'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 60); } }
  }
  /* عرض صفحة من صفحات السورة */
  function showPage(i, keep) {
    const c = QS.cur; if (!c || !c.pages) return;
    i = Math.max(0, Math.min(c.pages.length - 1, i)); c.pi = i;
    const [p, a, b] = c.pages[i], box = document.getElementById('qr-pgbody'); if (!box) return;
    popHide();
    box.innerHTML = `${a === 1 && c.d.b ? `<p class=qr-bs>${E(c.d.b)}</p>` : ''}<p class=qr-txt>${c.d.a.slice(a - 1, b).map((t, j) => c.ayH(t, a - 1 + j)).join('')}</p>`;
    const n = c.pages.length, nav = `<button class=alt onclick="quranPage(-1)" ${i ? '' : 'disabled'}>→ السَّابِقَةُ</button>
      <span class=qr-pgno>صَفْحَةُ الْمُصْحَفِ ${N(p)}<small>${n > 1 ? `${N(i + 1)} مِنْ ${N(n)} فِي السُّورَةِ` : 'السُّورَةُ كَامِلَةً'}</small></span>
      <button class=alt onclick="quranPage(1)" ${i < n - 1 ? '' : 'disabled'}>التَّالِيَةُ ←</button>`;
    document.querySelectorAll('.qr-pager').forEach(x => { x.innerHTML = nav; x.classList.toggle('one', n < 2); x.hidden = n < 2 && x.classList.contains('qr-pager-bot'); });
    if (!keep) { const top = document.querySelector('.qr-pager-top'); if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' }); }
  }
  window.quranPage = d => { const c = QS.cur; if (c) showPage(c.pi + d); };
  window.QS_pageA = () => { const c = QS.cur; return c && c.pages ? c.pages[c.pi][1] : 1; };
  /* السحب: يسارًا للصفحة التالية ويمينًا للسابقة (كتقليب المصحف) */
  function swipe(el) {
    if (!el) return; let x0 = 0, y0 = 0, t0 = 0;
    el.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', e => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - t0 < 700) quranPage(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  /* وضع العلامة على الآية المختارة، أو إزالتها إن كانت عليها */
  window.quranMark = () => {
    const c = QS.cur; if (!c || !c.sel) return;
    const b = BM.get(), same = b && b.s === c.s && b.a === c.sel;
    BM.set(same ? null : { s: c.s, a: c.sel, at: Date.now() });
    document.querySelectorAll('.qr-bm').forEach(x => x.classList.remove('qr-bm'));
    if (!same) { const el = document.getElementById('qr-a' + c.sel); if (el) el.classList.add('qr-bm'); }
    const st = document.getElementById('qr-status');
    if (st) st.textContent = same ? '🔖 أُزِيلَتِ الْعَلَامَةُ' : `🔖 حُفِظَتِ الْعَلَامَةُ عِنْدَ الْآيَةِ ${N(c.sel)}`;
    popHide();
  };
  const QS = { cur: null };
  /* الضغط على آية: يظهر فوقها زرّان صغيران (استماع، تفسير)؛ والضغط عليها مرة أخرى أو خارجها يخفيهما */
  function popHide() {
    const pop = document.getElementById('qr-pop');
    if (pop) pop.hidden = true;
    document.querySelectorAll('.qr-sel').forEach(x => x.classList.remove('qr-sel'));
    if (QS.cur) QS.cur.sel = 0;
  }
  window.quranPick = i => {
    const c = QS.cur, pop = document.getElementById('qr-pop'), box = document.getElementById('qr-mushaf'), el = document.getElementById('qr-a' + i);
    if (!c || !pop || !box || !el) return;
    if (c.sel === i && !pop.hidden) return popHide();
    popHide();
    c.sel = i; el.classList.add('qr-sel');
    const bb = document.getElementById('qr-bmbtn'), b0 = BM.get();
    if (bb) bb.textContent = b0 && b0.s === c.s && b0.a === i ? '🔖 إِزَالَةُ الْعَلَامَةِ' : '🔖 عَلَامَةٌ';
    pop.hidden = false;
    /* يوضع فوق أول سطر من الآية، داخل حدود المربع */
    const r = el.getClientRects()[0] || el.getBoundingClientRect(), br = box.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let x = r.right - br.left - w; x = Math.max(6, Math.min(x, br.width - w - 6));
    let y = r.top - br.top - h - 6; if (y < 4) y = r.bottom - br.top + 6;
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
  };
  window.quranPopPlay = () => { const c = QS.cur; if (c && c.sel) quranPlay(c.s, c.sel, c.sel); };
  /* نافذة التفسير */
  window.quranTafsir = i => {
    const c = QS.cur; i = +i || (c && c.sel);
    if (!c || !i) return;
    quranTafClose();
    const m = document.createElement('div');
    m.id = 'qr-modal'; m.className = 'qr-modal'; m.setAttribute('data-raw', '');
    m.onclick = e => { if (e.target === m) quranTafClose(); };
    m.innerHTML = `<div class="qr-dlg gr-panel" role=dialog aria-modal=true aria-label="التَّفْسِيرُ">
      <div class=qr-dlg-top><b>📖 تَفْسِيرُ الْآيَةِ ${N(i)} • سُورَةُ ${NAMES[c.s - 1]}</b><button class=qr-x onclick="quranTafClose()" aria-label="إِغْلَاقٌ">✕</button></div>
      <p class=qr-dlg-ay>${E(c.d.a[i - 1])} <span class=qr-end>﴿${N(i)}﴾</span></p>
      <div class=qr-dlg-taf><small>التَّفْسِيرُ الْمُيَسَّرُ</small><p>${E(c.d.t[i - 1])}</p></div>
      <div class=qr-dlg-nav>${i > 1 ? `<button class=alt onclick="quranTafsir(${i - 1})">→ الْآيَةُ ${N(i - 1)}</button>` : '<span></span>'}<button class=alt onclick="quranPlay(${c.s},${i},${i})">▶ اسْتِمَاعٌ</button>${i < c.d.a.length ? `<button class=alt onclick="quranTafsir(${i + 1})">الْآيَةُ ${N(i + 1)} ←</button>` : '<span></span>'}</div></div>`;
    (document.querySelector('.qr-surah') || document.body).appendChild(m);
    document.addEventListener('keydown', tafKey);
  };
  const tafKey = e => { if (e.key === 'Escape') quranTafClose(); };
  window.quranTafClose = () => { const m = document.getElementById('qr-modal'); if (m) m.remove(); document.removeEventListener('keydown', tafKey); };
  document.addEventListener('click', e => {
    if (!QS.cur || !QS.cur.sel) return;
    if (e.target.closest && (e.target.closest('.qr-ay') || e.target.closest('#qr-pop') || e.target.closest('#qr-modal'))) return;
    popHide();
  });
  window.quranRec = v => { ls('qr-rec', v); QuranAudio.stop(); };
  window.quranPlay = (s, a, b) => {
    const rep = +(document.getElementById('qr-rep') || {}).value || 1;
    const st = document.getElementById('qr-status');
    play(s, a, b, {
      rep,
      onAyah: it => {
        document.querySelectorAll('.qr-playing').forEach(x => x.classList.remove('qr-playing'));
        if (!it) return;
        const c = QS.cur;
        if (it.a && c && c.pages && c.s === s && !document.getElementById('qr-a' + it.a)) { const k = c.pages.findIndex(x => it.a >= x[1] && it.a <= x[2]); if (k >= 0) showPage(k); }
        const el = it.a ? document.getElementById('qr-a' + it.a) : document.querySelector('.qr-bs');
        if (el) { el.classList.add('qr-playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        if (st) st.textContent = it.a ? `🔊 الْآيَةُ ${N(it.a)}` : '🔊 الْبَسْمَلَةُ';
      },
      onEnd: () => { if (st) st.textContent = '✓ انْتَهَتِ التِّلَاوَةُ'; }
    });
  };

  /* ---------- أزرار التلاوة في مربع «أقرأ / أستمع» لدرس سورة ----------
     يحل زر «استمع بصوت القارئ» محل «استمع إلى النص كاملًا» (القراءة الآلية)، والضغط على فقرة فيها آيات يتلوها القارئ */
  function readCtl(title, paras) {
    const f = find(title);
    if (!f) {
      /* درس غير درس سورة فيه آيات مقتبسة: زر لتلاوتها بصوت القارئ إلى جانب القراءة الآلية للنص */
      if (!paras || !refsOf(paras.join(' ')).length) return '';
      return `<div class="qr-btns qr-readctl"><button class=big onclick="quranRefsPlay(this)">🎧 ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى الْآيَاتِ بِصَوْتِ الْقَارِئِ</button><button class=alt onclick="QuranAudio.stop()">⏹ إِيقَافٌ</button></div><p id=qr-status class=qr-status aria-live=polite></p>`;
    }
    return `<div class="qr-btns qr-readctl"><button class=big onclick="quranLessonPlay(${f.s},${f.a},${f.b})">▶ ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} بِصَوْتِ الْقَارِئِ</button><button class=alt onclick="QuranAudio.stop()">⏹ إِيقَافٌ</button>
      <button class=alt onclick="quranSurah(${f.s},${f.a})">📖 ${fm('اقْرَأْهَا', 'اقْرَئِيهَا')} فِي الْمُصْحَفِ مَعَ التَّفْسِيرِ</button></div><p id=qr-status class=qr-status aria-live=polite></p>`;
  }
  /* بصمة النص للمطابقة: بلا تشكيل ولا همزات، والألفات واحدة (يتجاوز فروق الرسم مثل مسؤولا/مسئولا وداود/داوود) */
  const SK = t => String(t).replace(/[ً-ٰٟۖ-ۭـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ؤئء]/g, '').replace(/[^ء-ي]/g, '').replace(/وو/g, 'و');
  const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36); };
  /* آيات الاقتباسات ﴿…﴾ في نص (من src/grades/quran-refs.js) */
  const refsOf = text => { const R = window.QuranRefs || {}, out = []; (String(text).match(/﴿[^﴾]*﴾/g) || []).forEach(q => (R[hash(SK(q))] || []).forEach(x => { if (!out.some(y => y.s === x[0] && y.a === x[1])) out.push({ s: x[0], a: x[1] }); })); return out; };
  function playRefs(items, fallback) {
    if (!items.length) return fallback && fallback();
    const st = document.getElementById('qr-status');
    play(0, 0, 0, { items, onAyah: it => { if (st && it && it.a) st.textContent = `🔊 سُورَةُ ${NAMES[it.s - 1]} — الْآيَةُ ${N(it.a)}`; }, onEnd: () => { if (st) st.textContent = '✓ انْتَهَتِ التِّلَاوَةُ'; } });
  }
  /* يحدد آيات الفقرة: لكل اقتباس بين ﴿ ﴾ (أو للفقرة كلها إن لم يكن فيها اقتباس) الآياتُ التي يحتويها كاملة،
     أو الآية التي يكون الاقتباس جزءًا منها. يُعيد قائمة أرقام الآيات بالترتيب */
  async function paraAyat(title, text) {
    const f = find(title);
    if (!f) return null;
    let d; try { d = await load(f.s); } catch (_) { return null; }
    const A = d.a.map(SK), got = new Set();
    const parts = String(text).match(/﴿[^﴾]*﴾/g) || [text];
    parts.forEach(q => {
      const p = SK(q);
      if (p.length < 6) return;
      /* الآيات الأطول أولًا، ولا تُحسب آية قصيرة وُجدت داخل موضع آية أطول (مثل «الرحمن الرحيم» داخل البسملة) */
      let n = 0; const used = [];
      A.map((a, i) => [a, i]).filter(([a]) => a.length >= 6 && p.includes(a)).sort((x, y) => y[0].length - x[0].length).forEach(([a, i]) => {
        let at = p.indexOf(a);
        while (at >= 0 && used.some(([u, v]) => at < v && at + a.length > u)) at = p.indexOf(a, at + 1);
        if (at >= 0) { used.push([at, at + a.length]); got.add(i + 1); n++; }
      });
      if (!n && p.length >= 8) { const i = A.findIndex(a => a.includes(p)); if (i >= 0) got.add(i + 1); }
    });
    return got.size ? { s: f.s, list: [...got].sort((x, y) => x - y) } : null;
  }
  async function playPara(title, text, fallback) {
    const r = await paraAyat(title, text);
    if (!r) return playRefs(refsOf(text), fallback);
    const st = document.getElementById('qr-status');
    play(r.s, 0, 0, { list: r.list, onAyah: it => { if (st && it && it.a) st.textContent = `🔊 سُورَةُ ${NAMES[r.s - 1]} — الْآيَةُ ${N(it.a)}`; }, onEnd: () => { if (st) st.textContent = '✓ انْتَهَتِ التِّلَاوَةُ'; } });
  }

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

  window.quranRefsPlay = btn => { const box = btn.closest('.gr-read'); playRefs(refsOf([...box.querySelectorAll('.gr-par')].map(p => p.textContent).join(' '))); };
  window.Quran = { find, lessonBox, readCtl, playPara, paraAyat, refsOf, playRefs, SK, hash, NAMES, COUNTS, RECITERS, url: (s, a) => url(s, a) };
  window.quran = quran;
  window.quranSurah = quranSurah;
})();
