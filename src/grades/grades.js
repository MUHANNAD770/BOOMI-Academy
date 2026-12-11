/* src/grades/grades.js — «الصفوف الدراسية»: الصفوف ١–١٢ في ثلاث حلقات، وداخل كل صف مواده.
   محتوى كل مادة في window.GradeData['gNN/<subject>'] (مثل src/grades/g01-identity.js).
   التقدّم في P.done / P.sc بمعرّفات الدروس (g01-id-01 …)، والصف المختار في P.grade. */
(() => {
  'use strict';
  const PASS_RATIO = 0.8;
  const E = s => (window.esc ? esc(s) : String(s == null ? '' : s));
  const N = n => (window.D ? D(n) : String(n));
  const fm = (m, f) => (window.P && P.gender === 'female' ? f : m);
  const shuf = a => (window.shuf ? window.shuf(a.slice()) : a.slice().sort(() => Math.random() - 0.5));
  /* أيقونات img/3d: بعضها باسم ‎-fe0f، وما لا صورة له يُعرض رمزًا تعبيريًّا */
  const ALIAS = { '1f3db': '1f3db-fe0f', '1f54a': '1f54a-fe0f', '1f5fa': '1f5fa-fe0f', '270f': '270f-fe0f', '1f3d8': '1f3e1', '1f46a': '1f468-200d-1f469-200d-1f467', '1f468-200d-1f469-200d-1f467-200d-1f466': '1f468-200d-1f469-200d-1f467' };
  const NOIMG = new Set(['1f1f4-1f1f2', '1f97d', '1f9d8', '1f9ec', '1faaa', '2697']);
  const emo = c => c.split('-').map(x => String.fromCodePoint(parseInt(x, 16))).join('');
  const I = (c, alt) => (NOIMG.has(c) || !window.Quest ? `<span class=gr-emo aria-hidden=true>${emo(c)}</span>` : Quest.img(ALIAS[c] || c, alt));
  const plain = t => String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/[«»()]/g, '').trim();
  /* نصّ بلا أي حرف عربي (دروس الإنجليزية) يُنطق بالصوت الإنجليزي، وغيره بالعربي */
  const sayAr = t => { try { const s = plain(t); window.say && say(s, /[؀-ۿ]/.test(s) ? 'ar' : 'en'); } catch (_) {} };
  const snd = k => { try { HurufiSound.play(k); } catch (_) {} };
  const save = () => { try { window.save && window.save(); } catch (_) {} };

  const CYCLES = [
    { t: 'التَّعْلِيمُ الْأَسَاسِيُّ — الْحَلْقَةُ الْأُولَى', g: [1, 2, 3, 4] },
    { t: 'التَّعْلِيمُ الْأَسَاسِيُّ — الْحَلْقَةُ الثَّانِيَةُ', g: [5, 6, 7, 8, 9, 10] },
    { t: 'التَّعْلِيمُ مَا بَعْدَ الْأَسَاسِيِّ', g: [11, 12] }
  ];
  const GN = ['', 'الْأَوَّلُ', 'الثَّانِي', 'الثَّالِثُ', 'الرَّابِعُ', 'الْخَامِسُ', 'السَّادِسُ', 'السَّابِعُ', 'الثَّامِنُ', 'التَّاسِعُ', 'الْعَاشِرُ', 'الْحَادِيَ عَشَرَ', 'الثَّانِيَ عَشَرَ'];
  const SUBJ = {
    islamic: ['التَّرْبِيَةُ الْإِسْلَامِيَّةُ', '1f54c'], arabic: ['اللُّغَةُ الْعَرَبِيَّةُ', '1f4d6'], english: ['اللُّغَةُ الْإِنْجِلِيزِيَّةُ', '1f1ec-1f1e7'],
    math: ['الرِّيَاضِيَّاتُ', '1f522'], science: ['الْعُلُومُ', '1f52c'], identity: ['الْهُوِيَّةُ وَالْمُوَاطَنَةُ', '1f1f4-1f1f2'],
    social: ['الدِّرَاسَاتُ الِاجْتِمَاعِيَّةُ', '1f30d'], life_skills: ['الْمَهَارَاتُ الْحَيَاتِيَّةُ', '1f9e9'], ict: ['تَقْنِيَةُ الْمَعْلُومَاتِ', '1f4bb'],
    physics: ['الْفِيزِيَاءُ', '1f9f2'], chemistry: ['الْكِيمْيَاءُ', '2697'], biology: ['الْأَحْيَاءُ', '1f9ec'],
    math_basic: ['الرِّيَاضِيَّاتُ الْأَسَاسِيَّةُ', '1f9ee'], env_science: ['الْعُلُومُ الْبِيئِيَّةُ', '1f33f'], geo_tech: ['الْجُغْرَافِيَا وَالتِّقَانَاتُ الْحَدِيثَةُ', '1f5fa-fe0f']
  };
  /* مواد كل صف: «الهوية والمواطنة» هو اسم مادة الدراسات الاجتماعية في كتب الصفوف الأول إلى الرابع؛ والمهارات الحياتية لا تُدرَّس في الصفوف 1–4 فلا تظهر لها خانة */
  /* مواد الصفين 11 و12 الإضافية تظهر فقط إن وُجد ملفها (ليست كل المواد في الصفين) */
  const OPT = ['math_basic', 'env_science', 'geo_tech'];
  const subjectsOf = g => {
    const base = ['islamic', 'arabic', 'english', 'math', ...(g >= 11 ? ['math_basic'] : [])];
    const mid = g >= 11 ? ['physics', 'chemistry', 'biology', 'env_science', 'geo_tech'] : ['science'];
    return [...base, ...mid, g <= 4 ? 'identity' : 'social', ...(g >= 5 ? ['life_skills'] : []), 'ict'].filter(s => !OPT.includes(s) || data(key(g, s)));
  };
  const key = (g, s) => 'g' + String(g).padStart(2, '0') + '/' + s;
  const data = k => (window.GradeData || {})[k];
  const isDone = id => !!(window.P && P.done && P.done[id]);
  const doneCount = d => d.lessons.filter(l => isDone(l.id)).length;
  const isOpen = (d, i) => !!(i === 0 || (window.P && P.unlockAll) || isDone(d.lessons[i].id) || isDone(d.lessons[i - 1].id));
  const passOf = n => Math.ceil(n * PASS_RATIO);
  const lt = l => l.short || l.t;

  const page = (cls, html) => { window.V = 'lesson'; window.h(`<section class="sec qx gr ${cls}">${html}</section>`); window.scrollTo && scrollTo(0, 0); };
  const head = (t1, t2, sub, back) => (window.Quest ? Quest.head({ t1, t2, sub, back }) : `<h2>${t1} ${t2}</h2>`);
  const card = o => (window.Quest ? Quest.card(o) : `<button onclick="${o.go}">${o.t}</button>`);

  /* ---------- الصفوف ---------- */
  function grades() {
    const cy = CYCLES.map((c, ci) => `<h3 class=gr-cyc>${c.t}</h3><div class=qx-path>${c.g.map(g => {
      const ready = subjectsOf(g).filter(s => data(key(g, s))).length;
      return card({ c: (g + ci) % 8, ic: `<span class=gr-num>${N(g)}</span>`, t: 'الصَّفُّ ' + GN[g],
        s: ready ? `${N(ready)} ${ready === 1 ? 'مَادَّةٌ جَاهِزَةٌ' : 'مَوَادُّ جَاهِزَةٌ'}` : 'الْمَوَادُّ قَرِيبًا', badge: window.P && +P.grade === g ? `<span class=qx-badge><small>صَفِّي</small><b>${I('2b50')}</b></span>` : '', go: `gradePage(${g})` });
    }).join('')}</div>`).join('');
    page('gr-home', head('الصُّفُوفُ', 'الدِّرَاسِيَّةُ', fm('اِخْتَرْ صَفَّكَ لِتَرَى مَوَادَّهُ وَدُرُوسَهَا', 'اِخْتَارِي صَفَّكِ لِتَرَيْ مَوَادَّهُ وَدُرُوسَهَا'), 'home()') + cy + (window.Quest ? Quest.foot() : ''));
  }

  function gradePage(g) {
    g = +g || 1;
    if (window.P && +P.grade !== g) { P.grade = g; save(); }
    const L = subjectsOf(g).map((s, i) => {
      const d = data(key(g, s)), [t0, ic] = SUBJ[s], t = s === 'math' && g >= 11 ? 'الرِّيَاضِيَّاتُ الْمُتَقَدِّمَةُ' : t0;
      return d ? card({ c: i, ic: I(ic), t, s: `${N(d.lessons.length)} دَرْسًا • ${N(d.units.length)} وَحَدَاتٍ`, n: doneCount(d) || 0, go: `gradeSubject('${key(g, s)}')` })
               : card({ c: i, ic: I(ic), t, s: 'قَرِيبًا', locked: 1 });
    }).join('');
    page('gr-grade', head('الصَّفُّ', GN[g], 'مَوَادُّ الصَّفِّ ' + GN[g], 'grades()') + `<div class=qx-path>${L}</div>` + `<button class=link onclick="grades()">← كُلُّ الصُّفُوفِ</button>`);
  }

  /* ---------- المادة: الوحدات والدروس ---------- */
  function gradeSubject(k) {
    const d = data(k);
    if (!d) return grades();
    const total = d.lessons.length, dn = doneCount(d);
    let sem = 0;
    const units = d.units.map(u => {
      const ls = d.lessons.filter(l => l.u === u.n);
      const semH = u.sem !== sem ? `<h3 class=gr-cyc>الْفَصْلُ الدِّرَاسِيُّ ${u.sem === 1 ? 'الْأَوَّلُ' : 'الثَّانِي'}</h3>` : '';
      sem = u.sem;
      const udn = ls.filter(l => isDone(l.id)).length;
      return `${semH}<details class="gr-unit"${ls.some(l => isOpen(d, l.i) && !isDone(l.id)) ? ' open' : ''}><summary>${I(u.ic)}<span><b>الْوَحْدَةُ ${N(u.n)}: ${u.t}</b><small>${N(udn)}/${N(ls.length)} ${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')}</small></span></summary>
        <p class=gr-ask>${I('2753')} ${u.ask}</p>
        <div class=qx-path>${ls.map(l => card({ c: l.i, ic: I(l.ic), t: `${N(ls.indexOf(l) + 1)}. ${lt(l)}`, s: isDone(l.id) ? `${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')} ✓ • ${N(P.sc[l.id] || 0)}/${N(l.quiz.length)}` : 'قِرَاءَةٌ • أَنْشِطَةٌ • اخْتِبَارٌ', locked: !isOpen(d, l.i), go: `gradeLesson('${k}',${l.i})` })).join('')}</div>
      </details>`;
    }).join('');
    page('gr-subj', head('الصَّفُّ ' + GN[d.grade], d.name, `${N(dn)}/${N(total)} ${fm('دَرْسًا أَتْقَنْتَهَا', 'دَرْسًا أَتْقَنْتِهَا')}`, `gradePage(${d.grade})`) +
      `<div class=gr-bar><i style="width:${Math.round(dn * 100 / total)}%"></i></div>${units}<p class=gr-src>📘 ${d.source}</p>`);
  }

  /* ---------- الدرس ---------- */
  function lockPage(k, i) {
    const d = data(k);
    page('gr-lock', `<div class=lock-screen><h1>🔒</h1><h2>${fm('أَتْقِنِ', 'أَتْقِنِي')} الدَّرْسَ السَّابِقَ أَوَّلًا</h2>
      <button class=big onclick="gradeLesson('${k}',${i - 1})">▶ ${lt(d.lessons[i - 1])}</button>
      <button class=link onclick="gradeSubject('${k}')">← الدُّرُوسُ</button></div>`);
  }
  const ACT_IC = { form: '1faaa', pick: '1f446', match: '1f517', order: '1f524', draw: '1f3a8', steps: '1f9d8', feel: '1f60a' };
  function gradeLesson(k, i) {
    const d = data(k); i = +i;
    if (!d || !d.lessons[i]) return gradeSubject(k);
    if (!isOpen(d, i)) return lockPage(k, i);
    const l = d.lessons[i], u = d.units.find(x => x.n === l.u), ls = d.lessons.filter(x => x.u === l.u), n = ls.indexOf(l) + 1;
    const first = n === 1;
    const read = l.read ? `<div class="gr-box gr-read"><h3>${I('1f4d6')} أَقْرَأُ / أَسْتَمِعُ: ${l.read.t}</h3>
        <button class=alt onclick="grReadAll('${k}',${i})">🔊 ${fm('اسْتَمِعْ', 'اسْتَمِعِي')} إِلَى النَّصِّ كَامِلًا</button>
        ${l.read.p.map((p, j) => `<p class=gr-par dir=auto onclick="grSayPar('${k}',${i},${j})">${p} <span class=gr-spk>🔊</span></p>`).join('')}</div>` : '';
    const learn = `<div class="gr-box gr-learn"><h3>${I('1f4a1')} أَتَعَلَّمُ</h3><ul>${l.learn.map(t => `<li dir=auto onclick="grSay(this)">${t}</li>`).join('')}</ul></div>`;
    const acts = `<div class="gr-box gr-acts"><h3>${I('270f')} الْأَنْشِطَةُ</h3><div class=gr-actlist>${l.acts.map((a, j) => `<button class=gr-act onclick="gradeAct('${k}',${i},${j})">${I(ACT_IC[a.k] || '2b50')}<span><small>النَّشَاطُ ${N(j + 1)}</small><b>${a.t}</b></span>${actDone(l, j) ? '<i>✓</i>' : ''}</button>`).join('')}</div></div>`;
    const unitBox = first ? `<div class="gr-box gr-unitbox"><h3>${I(u.ic)} الْوَحْدَةُ ${N(u.n)}: ${u.t}</h3>
        <p><b>${fm('بَعْدَ أَنْ أُنْهِيَ هَذِهِ الْوَحْدَةَ أَسْتَطِيعُ أَنْ:', 'بَعْدَ أَنْ أُنْهِيَ هَذِهِ الْوَحْدَةَ أَسْتَطِيعُ أَنْ:')}</b></p><ul>${u.goals.map(g => `<li>${g}</li>`).join('')}</ul>
        <div class=gr-tri><div><b>مَفَاهِيمُ أَتَعَلَّمُهَا</b>${u.concepts.map(x => `<span>${x}</span>`).join('')}</div><div><b>مَهَارَاتٌ أُمَارِسُهَا</b>${u.skills.map(x => `<span>${x}</span>`).join('')}</div><div><b>قِيَمٌ أَكْتَسِبُهَا</b>${u.values.map(x => `<span>${x}</span>`).join('')}</div></div></div>` : '';
    const sc = window.P && P.sc ? P.sc[l.id] : null;
    page('gr-lesson', `<button class=link onclick="gradeSubject('${k}')">← ${d.name}</button>
      <div class=gr-lhead>${I(l.ic)}<div><small>الْوَحْدَةُ ${N(u.n)}: ${u.t} • الدَّرْسُ ${N(n)}</small><h2>${l.t}</h2></div></div>
      ${unitBox}${read}${learn}${acts}${exBox(k, i, l)}
      <button class="big gr-go" onclick="gradeQuiz('${k}',${i})">${I('1f3c6')} ${fm('اخْتَبِرْ نَفْسَكَ', 'اخْتَبِرِي نَفْسَكِ')} (${N(l.quiz.length)} أَسْئِلَةٍ)${sc != null ? ` • ${fm('أَفْضَلُ نَتِيجَةٍ', 'أَفْضَلُ نَتِيجَةٍ')} ${N(sc)}/${N(l.quiz.length)}` : ''}</button>
      <p class=gr-src>📘 ${l.src || 'كِتَابُ الطَّالِبِ'}: الْفَصْلُ الدِّرَاسِيُّ ${u.sem === 1 ? 'الْأَوَّلُ' : 'الثَّانِي'}، صَفْحَةُ ${N(l.page)}</p>${bookBtns(k, u, l)}`);
  }
  /* زر «افتح الكتاب»: يفتح نسخة الكتاب الأصلية (روابط عمان سكول في src/grades/books.js) ليحل الطالب تمارين الكتاب نفسها */
  function bookBtns(k, u, l) {
    const B = ((window.GradeBooks || {})[k] || {})[u.sem] || [];
    return B.length ? `<div class=gr-books><p class=mut>${fm('حُلَّ', 'حُلِّي')} تَمَارِينَ الْكِتَابِ نَفْسِهِ: صَفْحَةُ ${N(l.page)} فِي ${l.src || 'كِتَابِ الطَّالِبِ'}</p>${B.map(b => `<a class="alt gr-book" href="${b.id[0] === '@' ? 'https://ict.moe.gov.om/book/PDF/' + b.id.slice(1) + '/index.html' : 'https://drive.google.com/file/d/' + b.id + '/view'}" target=_blank rel=noopener>📖 ${fm('افْتَحْ', 'افْتَحِي')}: ${b.t}</a>`).join('')}</div>` : '';
  }
  /* تمارين كتابية: يكتب الطالب الجواب بنفسه (من l.ex إن وُجدت، وإلا من أسئلة الدرس) ثم يتحقق */
  const exOf = l => l.ex || l.quiz.map(q => [q[0], q[1][0], q[2], q[1].slice(1)]);
  /* تصحيح التمارين الكتابية: يقبل المعنى الصحيح — أرقام (7 / ٧ / سبعة / seven)، دون تشكيل، مع «ال» أو بدونها، وأخطاء إملائية صغيرة */
  const norm = t => String(t).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).toLowerCase();
  const NUMW = (() => {
    const m = {}, add = (v, ...w) => w.forEach(x => { m[x] = v; });
    add(0, 'صفر', 'zero'); add(1, 'واحد', 'واحده', 'احد', 'اول', 'اولي', 'one', 'first'); add(2, 'اثنان', 'اثنين', 'اثنتان', 'اثنتين', 'ثنتان', 'ثاني', 'ثانيه', 'two', 'second');
    add(3, 'ثلاث', 'ثلاثه', 'ثالث', 'ثالثه', 'three', 'third'); add(4, 'اربع', 'اربعه', 'رابع', 'رابعه', 'four', 'fourth'); add(5, 'خمس', 'خمسه', 'خامس', 'خامسه', 'five', 'fifth');
    add(6, 'ست', 'سته', 'سادس', 'سادسه', 'six', 'sixth'); add(7, 'سبع', 'سبعه', 'سابع', 'سابعه', 'seven', 'seventh'); add(8, 'ثمان', 'ثماني', 'ثمانيه', 'ثامن', 'ثامنه', 'eight', 'eighth');
    add(9, 'تسع', 'تسعه', 'تاسع', 'تاسعه', 'nine', 'ninth'); add(10, 'عشر', 'عشره', 'عاشر', 'عاشره', 'ten', 'tenth'); add(11, 'eleven'); add(12, 'twelve');
    ['thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'].forEach((w, i) => add(13 + i, w));
    [['عشرون', 'عشرين', 'twenty'], ['ثلاثون', 'ثلاثين', 'thirty'], ['اربعون', 'اربعين', 'forty'], ['خمسون', 'خمسين', 'fifty'], ['ستون', 'ستين', 'sixty'], ['سبعون', 'سبعين', 'seventy'], ['ثمانون', 'ثمانين', 'eighty'], ['تسعون', 'تسعين', 'ninety']].forEach((w, i) => add(20 + 10 * i, ...w));
    add(100, 'مئه', 'مائه', 'hundred'); add(200, 'مئتان', 'مئتين', 'مائتان', 'مائتين'); add(1000, 'الف', 'thousand'); add(2000, 'الفان', 'الفين');
    return m;
  })();
  const STOP = new Set(['في', 'من', 'علي', 'الي', 'عن', 'هو', 'هي', 'ان', 'او', 'ثم', 'مع', 'ذلك', 'هذا', 'هذه', 'التي', 'الذي', 'the', 'a', 'an', 'of', 'to', 'is', 'are', 'and', 'in']);
  const NEG = new Set(['لا', 'ليس', 'ليست', 'لم', 'لن', 'غير', 'not', 'no', 'dont', 'doesnt', 'isnt', 'arent', 'cant', 'never']);
  const SYM = { '>': ['اكبر', 'greater', 'more'], '<': ['اصغر', 'اقل', 'less', 'smaller'], '=': ['يساوي', 'تساوي', 'equal', 'equals'], '+': ['جمع', 'زائد', 'plus', 'add'], '−': ['طرح', 'ناقص', 'minus'], '-': ['طرح', 'ناقص', 'minus'], '×': ['ضرب', 'times'], '÷': ['قسمه', 'divide'] };
  const stripPre = w => { if (/^[a-z0-9]/.test(w)) return w; for (const p of ['وبال', 'وال', 'بال', 'فال', 'كال', 'لل', 'ال']) if (w.startsWith(p) && w.length - p.length >= 2) return w.slice(p.length); if (/^[وب]/.test(w) && w.length > 3) return w.slice(1); return w; };
  const toks = t => norm(t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => 'e' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/(\d)[.,٫](?=\d)/g, '$1p').replace(/[’'`]/g, '').split(/[^0-9a-z\u0621-\u064A]+/).filter(Boolean);
  const raw = t => String(t).normalize('NFC').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/\u0640/g, '').replace(/[\s.,،؛;:!?؟"«»()’'`]/g, '').toLowerCase();
  const numOf = w => { if (/^\d+$/.test(w)) return +w; if (/^\d+p\d+$/.test(w)) return parseFloat(w.replace('p', '.')); const s = stripPre(w); for (const x of [w, s, w.replace(/^و/, '')]) if (x in NUMW) return NUMW[x]; return null; };
  function nums(t) {
    const out = []; const T = toks(t);
    for (let i = 0; i < T.length; i++) {
      const v = numOf(T[i]); if (v === null) continue;
      if (/^\d+$/.test(T[i]) && T[i + 1] === '000') { out.push(v * 1000); i++; continue; }
      if (v < 10 && T[i + 1] && /^(عشر|عشره)$/.test(T[i + 1])) { out.push(v + 10); i++; continue; }
      const nx = T[i + 1] && numOf(T[i + 1]);
      if (v < 10 && nx >= 20 && nx < 100 && /^و/.test(T[i + 1])) { out.push(v + nx); i++; continue; }
      if (v >= 1 && v < 10 && nx === 100) { out.push(v * 100); i++; continue; }
      out.push(v);
    }
    return out;
  }
  const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
  const negs = t => toks(t).filter(w => NEG.has(w)).length;
  const words = t => toks(t).filter(w => numOf(w) === null && !NEG.has(w)).map(stripPre).filter(w => w.length > 1 && !STOP.has(w));
  const wEq = (a, b) => a === b || (Math.min(a.length, b.length) >= 4 && lev(a, b) <= (Math.min(a.length, b.length) >= 7 ? 2 : 1)) || (/^[\u0621-\u064A]/.test(a) && Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a)) && Math.abs(a.length - b.length) <= 2);
  /* درجة تطابق الإجابة مع نصّ (0..1)؛ 0 = لا تُقبل */
  function score(input, target) {
    const v = toks(input).join(' '), a = toks(target).join(' ');
    if (!a) { const r = raw(target), ri = raw(input); if (ri === r) return 1; const s = SYM[r]; return s && toks(input).some(w => s.includes(stripPre(w))) ? 0.9 : 0; }
    if (!v) return 0;
    if (v === a) return 1;
    if (negs(input) !== negs(target)) return 0;
    const na = nums(target), nv = nums(input);
    if (na.length) {
      if (!nv.length) return 0;
      const okN = na.length === nv.length ? na.every((x, i) => x === nv[i]) : nv.length > na.length && na.every(x => nv.includes(x));
      if (!okN) return 0;
      const A = words(target), V = words(input);
      if (!V.length || !A.length) return 0.95;
      const hit = A.filter(x => V.some(y => wEq(x, y))).length, bad = V.filter(y => !A.some(x => wEq(x, y))).length;
      return bad > A.length + 1 ? 0 : 0.9 + 0.05 * hit / A.length;
    }
    const A = words(target), V = words(input);
    if (!A.length || !V.length) return lev(v, a) <= Math.floor(a.length * 0.2) ? 0.8 : 0;
    const hit = A.filter(x => V.some(y => wEq(x, y))).length, exact = A.filter(x => V.includes(x)).length, extra = V.filter(y => !A.some(x => wEq(x, y))).length;
    const need = A.length <= 2 ? A.length : Math.ceil(A.length * 0.6);
    if (hit < need || extra > Math.max(2, A.length)) return 0;
    return 0.5 + 0.3 * hit / A.length + 0.15 * exact / A.length - 0.02 * extra;
  }
  /* مستويات المقارنة: k0 دقيق (تشكيل وترقيم وحالة الأحرف) ← k1 (دون ترقيم) ← k2 (دون تشكيل) */
  const k0 = x => String(x).normalize('NFC').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/\u0640/g, '').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim().replace(/ (?=[^\p{L}\p{N}\p{M}])|(?<=[^\p{L}\p{N}\p{M}]) /gu, '');
  const k1 = x => k0(x).toLowerCase().replace(/[.,،؛;:!?؟"«»()\[\]'\-–—…]/g, '').replace(/\s+/g, ' ').trim();
  const k2 = x => toks(x).join(' ');
  const KS = [k0, k1, k2];
  /* true = صحيح، false = خطأ، 'near' = الكلمة صحيحة لكن التشكيل/الترقيم يحدّد الجواب */
  function grCheck(input, answer, wrongs) {
    if (!String(input).trim()) return false;
    const W = (wrongs || []).filter(w => k0(w) !== k0(answer));
    let dl = 2; while (dl > 0 && (W.some(w => KS[dl](w) === KS[dl](answer)) || !KS[dl](answer))) dl--;
    if (KS[dl](input) === KS[dl](answer)) return true;
    if (W.some(w => k0(input) === k0(w) || (KS[dl](input) === KS[dl](w)))) return false;
    if (dl < 2) {
      if (k2(answer) && k2(input) === k2(answer)) return 'near';
      if (k2(answer)) return false;
    }
    const s = score(input, answer);
    if (!s) return false;
    const sw = Math.max(0, ...W.map(w => score(input, w)));
    return s > sw;
  }
  window.grCheck = grCheck;
  function exBox(k, i, l) {
    return `<div class="gr-box gr-ex"><h3>${I('270d-fe0f')} تَمَارِينُ كِتَابِيَّةٌ</h3><p class=mut>${fm('اكْتُبِ', 'اكْتُبِي')} الْجَوَابَ ثُمَّ ${fm('اضْغَطْ', 'اضْغَطِي')} «تَحَقَّقْ».</p>
      ${exOf(l).map((e, j) => `<div class=gr-exq><p dir=auto>${N(j + 1)}. ${e[0]}</p><div class=gr-exrow><input dir=auto id="grx${j}" onkeydown="if(event.key==='Enter')grEx('${k}',${i},${j})"><button class=alt onclick="grEx('${k}',${i},${j})">تَحَقَّقْ</button></div><p class=gr-exa id="gra${j}"></p></div>`).join('')}</div>`;
  }
  window.grEx = (k, i, j) => {
    const e = exOf(data(k).lessons[i])[j], inp = document.getElementById('grx' + j), out = document.getElementById('gra' + j);
    if (!inp || !out) return;
    const ok = grCheck(inp.value, e[1], e[3]);
    if (ok === 'near') { out.className = 'gr-exa no'; out.innerHTML = '✏️ ' + fm('قَرِيبٌ جِدًّا! انْتَبِهْ', 'قَرِيبٌ جِدًّا! انْتَبِهِي') + ' لِلتَّشْكِيلِ وَعَلَامَاتِ التَّرْقِيمِ ثُمَّ ' + fm('حَاوِلْ', 'حَاوِلِي') + ' مَرَّةً أُخْرَى'; return; }
    out.className = 'gr-exa ' + (ok ? 'ok' : 'no');
    out.innerHTML = (ok ? '✅ ' + fm('أَحْسَنْتَ', 'أَحْسَنْتِ') : '💡 الْجَوَابُ: <b dir=auto>' + e[1] + '</b>') + (e[2] ? ' — ' + e[2] : '');
  };
  window.grSay = el => sayAr(el.textContent);
  window.grSayPar = (k, i, j) => sayAr(data(k).lessons[i].read.p[j]);
  window.grReadAll = (k, i) => { const r = data(k).lessons[i].read; sayAr(r.t + '. ' + r.p.join(' ')); };

  /* ---------- الأنشطة ---------- */
  const actDone = (l, j) => !!(window.P && P.gract && P.gract[l.id + ':' + j]);
  const markAct = (l, j) => { if (!window.P) return; P.gract = P.gract || {}; if (!P.gract[l.id + ':' + j]) { P.gract[l.id + ':' + j] = 1; save(); } };
  let A = null;
  const FEEL = ['😊 سَعَادَةٌ', '😢 حُزْنٌ', '😠 غَضَبٌ', '😨 خَوْفٌ'];
  function gradeAct(k, i, j) {
    const d = data(k), l = d && d.lessons[+i], a = l && l.acts[+j];
    if (!a) return gradeLesson(k, i);
    A = { k, i: +i, j: +j, a, l, step: 0, ok: 0 };
    if (a.k === 'match' || a.k === 'feel') {
      const pairs = a.k === 'feel' ? a.items.map(([q, f]) => [q, FEEL[f]]) : a.pairs;
      A.qs = shuf(pairs).map(([q, r]) => ({ q, a: r, opts: a.k === 'feel' ? FEEL.slice() : shuf(a.fixed || [...new Set(pairs.map(p => p[1]))]) }));
    }
    if (a.k === 'order' && !a.words && a.items.some(it => String(it[1]).includes('|'))) a.words = 1; /* قطع مفصولة بـ| تُعامَل كلمات وإن نُسي العَلَم */
    if (a.k === 'order') A.qs = a.items.map(([q, s, show]) => ({ q, show, parts: a.words ? s.split('|') : [...s] })), A.pick = [];
    actStep();
  }
  const actTop = () => `<button class=link onclick="gradeLesson('${A.k}',${A.i})">← الدَّرْسُ</button><p class=mut>النَّشَاطُ ${N(A.j + 1)}</p><h2 class=gr-at>${A.a.t}</h2>`;
  function actStep() {
    const a = A.a;
    if (a.k === 'form') {
      const v = (window.P && P.idCard) || {};
      return page('gr-actp', actTop() + `<div class="gr-box gr-idcard"><h3>🪪 بِطَاقَةُ هُوِيَّتِي</h3>${a.fields.map((f, n) => `<label>${f}<input data-n="${n}" value="${E(v[n] || '')}" oninput="grIdIn(this)"></label>`).join('')}</div>
        <button class=big onclick="grActEnd()">✓ ${fm('أَنْهَيْتُ', 'أَنْهَيْتُ')} الْبِطَاقَةَ</button>`);
    }
    if (a.k === 'pick') {
      A.sel = A.sel || {};
      return page('gr-actp', actTop() + `<div class=gr-pick>${a.items.map(([e, w], n) => `<button class="gr-pk${A.sel[n] ? ' on' : ''}" onclick="grPick(${n})"><span>${e}</span><b dir=auto>${w}</b></button>`).join('')}</div>
        <button class=big onclick="grActEnd()">✓ ${fm('انْتَهَيْتُ', 'انْتَهَيْتُ')}</button>`);
    }
    if (a.k === 'draw') {
      page('gr-actp', actTop() + `<div class=gr-pal>${['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#6d4c41', '#212121'].map(c => `<button style="background:${c}" onclick="grColor('${c}')"></button>`).join('')}<button class=gr-er onclick="grColor('#fff')">🧽</button></div>
        <canvas id=gr-cv width=600 height=420></canvas>
        <div class=gr-row><button class=alt onclick="grClear()">🗑️ مَسْحٌ</button><button class=big onclick="grActEnd()">✓ ${fm('أَنْهَيْتُ', 'أَنْهَيْتُ')} الرَّسْمَ</button></div>`);
      return drawInit();
    }
    if (a.k === 'steps') {
      const s = A.step, last = s >= a.steps.length;
      if (!last) sayAr(a.each + ' ' + a.steps[s]);
      return page('gr-actp', actTop() + `<div class=gr-breath><div class="gr-ball b${s % 2}">${last ? '😌' : N(s + 1)}</div>
        <p>${last ? fm('أَحْسَنْتَ! أَصْبَحْتَ أَهْدَأَ الْآنَ.', 'أَحْسَنْتِ! أَصْبَحْتِ أَهْدَأَ الْآنَ.') : `${a.each} <b>(${a.steps[s]})</b>`}</p></div>
        ${last ? `<button class=big onclick="grActEnd()">✓ انْتَهَى التَّمْرِينُ</button>` : `<button class=big onclick="grNextStep()">🌬️ الْخُطْوَةُ ${N(s + 1)}: ${fm('خُذْ', 'خُذِي')} نَفَسًا</button>`}`);
    }
    const q = A.qs[A.step];
    if (!q) return actResult();
    if (a.k === 'order') {
      const pool = A.pool || (A.pool = shuf(q.parts.map((p, n) => ({ p, n }))));
      return page('gr-actp', actTop() + `<p class=mut>${N(A.step + 1)} / ${N(A.qs.length)}</p><div class=gr-box><p class=gr-q>${q.q} …</p>
        <div class="gr-slot${a.words ? ' w' : ''}" dir=auto>${A.pick.map(x => `<span>${E(x.p)}</span>`).join('') || '<em>اضْغَطْ عَلَى الْقِطَعِ بِالتَّرْتِيبِ</em>'}</div>
        <div class="gr-tiles${a.words ? ' w' : ''}">${pool.map((x, n) => `<button ${A.pick.includes(x) ? 'disabled' : ''} onclick="grTile(${n})">${E(x.p)}</button>`).join('')}</div>
        <p id=gr-fb class=mut aria-live=polite></p><button class=alt onclick="grUndo()">↩️ تَرَاجُعٌ</button></div>`);
    }
    page('gr-actp', actTop() + `<p class=mut>${N(A.step + 1)} / ${N(A.qs.length)}</p><div class=gr-box><p class=gr-q dir=auto onclick="grSay(this)">${q.q} 🔊</p>
      <div class="ltr-opts gr-opts">${q.opts.map((o, n) => `<button class=ltr-opt dir=auto data-n="${n}" onclick="grMatch(${n})">${o}</button>`).join('')}</div><p id=gr-fb class=mut aria-live=polite></p></div>`);
    sayAr(q.q);
  }
  window.grIdIn = el => { if (!window.P) return; P.idCard = P.idCard || {}; P.idCard[el.dataset.n] = el.value.slice(0, 60); save(); };
  window.grPick = n => { A.sel[n] = !A.sel[n]; sayAr(A.a.items[n][1]); actStep(); };
  window.grNextStep = () => { A.step++; actStep(); };
  window.grMatch = n => {
    const q = A.qs[A.step];
    if (q.done) return;
    q.done = 1;
    const ok = q.opts[n] === q.a;
    if (ok) A.ok++;
    snd(ok ? 'ok' : 'wrong');
    document.querySelectorAll('.gr-opts .ltr-opt').forEach(b => { const v = q.opts[+b.dataset.n]; if (v === q.a) b.classList.add('ok'); else if (+b.dataset.n === n) b.classList.add('no'); });
    const fb = document.getElementById('gr-fb');
    if (fb) fb.textContent = ok ? fm('أَحْسَنْتَ! ✓', 'أَحْسَنْتِ! ✓') : 'الْإِجَابَةُ: ' + plain(q.a);
    sayAr(ok ? fm('أَحْسَنْتَ', 'أَحْسَنْتِ') : q.a);
    setTimeout(() => { A.step++; actStep(); }, ok ? 900 : 1900);
  };
  window.grTile = n => {
    const q = A.qs[A.step], x = A.pool[n];
    if (!x || A.pick.includes(x)) return;
    A.pick.push(x);
    if (A.pick.length < q.parts.length) return actStep();
    const ok = A.pick.map(y => y.p).join('') === q.parts.join('');
    actStep();
    const fb = document.getElementById('gr-fb');
    if (ok) {
      A.ok++; snd('ok'); sayAr(q.show);
      if (fb) fb.innerHTML = `✓ <b>${q.show}</b>`;
      setTimeout(() => { A.step++; A.pick = []; A.pool = null; actStep(); }, 1400);
    } else {
      snd('wrong');
      if (fb) fb.textContent = fm('حَاوِلْ مَرَّةً أُخْرَى', 'حَاوِلِي مَرَّةً أُخْرَى');
      setTimeout(() => { A.pick = []; actStep(); }, 1200);
    }
  };
  window.grUndo = () => { A.pick.pop(); actStep(); };
  function actResult() {
    const n = A.qs.length;
    markAct(A.l, A.j);
    snd(A.ok >= n - 1 ? 'finish' : 'ok');
    const nx = A.j + 1 < A.l.acts.length;
    page('gr-actp', `<div class=ltr-end><h1>${A.ok === n ? '🌟' : '👍'}</h1><h2>${N(A.ok)} مِنْ ${N(n)}</h2>
      <p>${A.ok === n ? fm('مُمْتَازٌ! أَنْجَزْتَ النَّشَاطَ', 'مُمْتَازَةٌ! أَنْجَزْتِ النَّشَاطَ') : fm('أَنْجَزْتَ النَّشَاطَ، وَيُمْكِنُكَ إِعَادَتُهُ', 'أَنْجَزْتِ النَّشَاطَ، وَيُمْكِنُكِ إِعَادَتُهُ')}</p>
      ${nx ? `<button class=big onclick="gradeAct('${A.k}',${A.i},${A.j + 1})">▶ النَّشَاطُ التَّالِي</button>` : `<button class=big onclick="gradeQuiz('${A.k}',${A.i})">🏆 ${fm('اخْتَبِرْ نَفْسَكَ', 'اخْتَبِرِي نَفْسَكِ')}</button>`}
      <button class=alt onclick="gradeAct('${A.k}',${A.i},${A.j})">🔁 ${fm('أَعِدِ', 'أَعِيدِي')} النَّشَاطَ</button>
      <button class=link onclick="gradeLesson('${A.k}',${A.i})">📖 الدَّرْسُ</button></div>`);
  }
  window.grActEnd = () => {
    markAct(A.l, A.j); snd('finish');
    const nx = A.j + 1 < A.l.acts.length;
    if (nx) gradeAct(A.k, A.i, A.j + 1); else gradeLesson(A.k, A.i);
  };

  /* لوحة الرسم */
  let cx = null, col = '#e53935', drawing = false;
  window.grColor = c => { col = c; };
  window.grClear = () => { if (cx) { cx.fillStyle = '#fff'; cx.fillRect(0, 0, 600, 420); } };
  function drawInit() {
    const cv = document.getElementById('gr-cv');
    if (!cv) return;
    cx = cv.getContext('2d'); window.grClear();
    cx.lineCap = cx.lineJoin = 'round';
    const pt = e => { const r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return [(t.clientX - r.left) * 600 / r.width, (t.clientY - r.top) * 420 / r.height]; };
    const down = e => { drawing = true; const [x, y] = pt(e); cx.beginPath(); cx.moveTo(x, y); e.preventDefault(); };
    const move = e => { if (!drawing) return; const [x, y] = pt(e); cx.strokeStyle = col; cx.lineWidth = col === '#fff' ? 28 : 9; cx.lineTo(x, y); cx.stroke(); e.preventDefault(); };
    const up = () => { drawing = false; };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => cv.addEventListener(ev, up));
    cv.style.touchAction = 'none';
  }

  /* ---------- الاختبار ---------- */
  let Q = null;
  function gradeQuiz(k, i) {
    const d = data(k); i = +i;
    if (!d || !d.lessons[i]) return gradeSubject(k);
    if (!isOpen(d, i)) return lockPage(k, i);
    const l = d.lessons[i];
    Q = { k, i, l, k0: 0, ok: 0, qs: shuf(l.quiz).map(([q, o, why]) => ({ q, a: o[0], opts: shuf(o), why })) };
    quizStep();
  }
  function quizStep() {
    const q = Q.qs[Q.k0];
    if (!q) return quizEnd();
    page('gr-quiz', `<button class=link onclick="gradeLesson('${Q.k}',${Q.i})">← الدَّرْسُ</button>
      <p class=mut>سُؤَالٌ ${N(Q.k0 + 1)} مِنْ ${N(Q.qs.length)}</p><div class=gr-qbar><i style="width:${Math.round(Q.k0 * 100 / Q.qs.length)}%"></i></div>
      <h2 class=gr-q dir=auto onclick="grSay(this)">${q.q} <span class=gr-spk>🔊</span></h2>
      <div class="ltr-opts gr-opts gr-col">${q.opts.map((o, n) => `<button class=ltr-opt dir=auto data-n="${n}" onclick="grQ(${n})">${o}</button>`).join('')}</div>
      <p id=gr-fb class=gr-why aria-live=polite></p><div id=gr-nx></div>`);
    sayAr(q.q);
  }
  window.grQ = n => {
    const q = Q.qs[Q.k0];
    if (q.done) return;
    q.done = 1;
    const ok = q.opts[n] === q.a;
    if (ok) Q.ok++;
    snd(ok ? 'ok' : 'wrong');
    document.querySelectorAll('.gr-opts .ltr-opt').forEach(b => { const v = q.opts[+b.dataset.n]; if (v === q.a) b.classList.add('ok'); else if (+b.dataset.n === n) b.classList.add('no'); });
    const fb = document.getElementById('gr-fb');
    if (fb) fb.innerHTML = `${ok ? '✅ ' + fm('أَحْسَنْتَ!', 'أَحْسَنْتِ!') : '💡'} ${q.why}`;
    sayAr((ok ? fm('أَحْسَنْتَ. ', 'أَحْسَنْتِ. ') : '') + q.why);
    const nx = document.getElementById('gr-nx');
    if (nx) nx.innerHTML = `<button class=big onclick="grQNext()">${Q.k0 + 1 < Q.qs.length ? 'السُّؤَالُ التَّالِي ▶' : 'النَّتِيجَةُ 🏁'}</button>`;
  };
  window.grQNext = () => { Q.k0++; quizStep(); };
  function quizEnd() {
    const { l, k, i } = Q, n = Q.qs.length, s = Q.ok, need = passOf(n), pass = s >= need, first = pass && !isDone(l.id);
    if (window.P) {
      P.sc = P.sc || {}; P.done = P.done || {};
      P.sc[l.id] = Math.max(+P.sc[l.id] || 0, s);
      if (pass) P.done[l.id] = 1;
      if (first) P.star = (+P.star || 0) + 5;
      else if (pass && window.giveStars) giveStars('grade', 1);
      save();
      try { window.checkBadges && checkBadges(); } catch (_) {}
    }
    snd(pass ? 'finish' : 'wrong');
    sayAr(pass ? fm('أَحْسَنْتَ! أَتْقَنْتَ الدَّرْسَ', 'أَحْسَنْتِ! أَتْقَنْتِ الدَّرْسَ') : fm('رَاجِعِ الدَّرْسَ وَحَاوِلْ مَرَّةً أُخْرَى', 'رَاجِعِي الدَّرْسَ وَحَاوِلِي مَرَّةً أُخْرَى'));
    const d = data(k), nx = i + 1 < d.lessons.length ? i + 1 : null;
    page('gr-end', `<div class=ltr-end><h1>${pass ? '🌟' : '💪'}</h1><h2>${N(s)} مِنْ ${N(n)}</h2>
      <p>${pass ? `${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')} دَرْسَ «${lt(l)}»${first ? ' • +٥ ⭐' : ''}` : `${fm('تَحْتَاجُ', 'تَحْتَاجِينَ')} ${N(need)} إِجَابَاتٍ صَحِيحَةٍ لِلْإِتْقَانِ. ${fm('رَاجِعِ', 'رَاجِعِي')} الدَّرْسَ ثُمَّ ${fm('حَاوِلْ', 'حَاوِلِي')} مَرَّةً أُخْرَى.`}</p>
      ${pass && nx != null ? `<button class=big onclick="gradeLesson('${k}',${nx})">▶ الدَّرْسُ التَّالِي: ${lt(d.lessons[nx])}</button>` : ''}
      ${pass && nx == null ? `<p>🎉 ${fm('أَنْهَيْتَ', 'أَنْهَيْتِ')} كُلَّ دُرُوسِ الْمَادَّةِ!</p>` : ''}
      <button class=${pass ? 'alt' : 'big'} onclick="gradeLesson('${k}',${i})">📖 ${fm('رَاجِعِ', 'رَاجِعِي')} الدَّرْسَ</button>
      <button class=alt onclick="gradeQuiz('${k}',${i})">🔁 ${fm('أَعِدِ', 'أَعِيدِي')} الِاخْتِبَارَ</button>
      <button class=link onclick="gradeSubject('${k}')">📚 دُرُوسُ ${d.name}</button></div>`);
  }

  Object.assign(window, { grades, gradePage, gradeSubject, gradeLesson, gradeAct, gradeQuiz });
  window.Grades = { subjectsOf, key, data, isOpen, passOf, _A: () => A, _Q: () => Q };
})();
