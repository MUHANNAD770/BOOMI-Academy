/* grammar.js — «موسوعة قواعد اللغة العربية»
   البيانات: data/grammar/index.json (فهرس خفيف: الأبواب والمستويات وعناوين الدروس للبحث والتنقّل)
             data/grammar/<section>.json (دروس الباب كاملة؛ يُحمَّل عند فتح الباب أو أحد دروسه فقط)
   التقدّم: P.gram[lessonId] = { b: أفضل نسبة، n: عدد المحاولات، t: تاريخ آخر محاولة } — يُتقن الدرس عند ٨٠٪ فأكثر.
   المستويات: تُفتح حسب عمر الطالب، أو بإتقان ٨٠٪ من دروس المستوى السابق، أو بخيار «فتح جميع الدروس» في لوحة ولي الأمر.
   الصوت: صوت الجهاز فقط (speechSynthesis) عند ضغط الطالب زر الاستماع؛ لا ملفات صوتية خارجية. */
(() => {
  'use strict';
  const VER = 2, BASE = 'data/grammar/', PASS = 80;
  const $ = id => document.getElementById(id);
  const E = s => (window.esc ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const N = n => (window.D ? D(n) : String(n));
  const fm = (m, f) => (window.P && P.gender === 'female' ? f : m);
  const strip = s => String(s || '').replace(/[ً-ْٰـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
  const at = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

  let IDX = null;
  const SEC = {};
  const fetchJ = async f => { const r = await fetch(BASE + f + '?v=' + VER); if (!r.ok) throw new Error(f); return r.json(); };
  const index = async () => IDX || (IDX = await fetchJ('index.json'));
  const section = async id => SEC[id] || (SEC[id] = await fetchJ(id + '.json'));

  const prog = () => { if (!window.P) return {}; if (!P.gram || typeof P.gram !== 'object') P.gram = {}; return P.gram; };
  const mastered = id => ((prog()[id] || {}).b || 0) >= PASS;
  const lessonsOf = (I, sid) => I.lessons.filter(l => l.s === sid);
  const levelLessons = (I, lv) => I.lessons.filter(l => l.lv === lv);
  const ageLevel = () => { const a = +(window.P && P.age) || 7; return a <= 6 ? 1 : a <= 8 ? 2 : a <= 10 ? 3 : 4; };
  function levelOpen(I, lv) {
    if (lv <= 1 || (window.P && P.unlockAll) || lv <= ageLevel()) return true;
    const prev = levelLessons(I, lv - 1);
    return levelOpen(I, lv - 1) && prev.length > 0 && prev.filter(l => mastered(l.id)).length / prev.length >= 0.8;
  }
  const lockMsg = lv => `يُفتح هذا الْمُسْتَوَى بِإِتْقَانِ ٨٠٪ مِنْ دُرُوسِ الْمُسْتَوَى السَّابِقِ، أَوْ يَفْتَحُهُ وَلِيُّ الْأَمْرِ مِنْ لَوْحَتِهِ.`;

  const wait = () => h(`<section class="sec">${window.Lazy && Lazy.Skeleton ? Lazy.Skeleton.cards() : '<p class=mut>جارٍ التحميل…</p>'}</section>`);
  const fail = back => h(`<section class="sec"><p class=mut>تعذّر تحميل الموسوعة. تأكّد من الاتصال ثم أعد المحاولة.</p><button class=big onclick="${back}">🔁 إعادة المحاولة</button></section>`);
  const ic = s => window.Quest ? Quest.img(s) : '';
  const pct = (a, b) => (b ? Math.round(a * 100 / b) : 0);

  /* ---------- الصفحة الرئيسة للموسوعة ---------- */
  async function grammar(lv) {
    window.V = 'sec'; window.CS = 'ar';
    let I; try { if (!IDX) wait(); I = await index(); } catch (_) { return fail('grammar()'); }
    lv = +lv || 0;
    const tabs = [[0, 'الْكُلُّ'], ...I.levels.map(l => [l.n, l.title])].map(([n, t]) =>
      `<button type=button class="gm-tab${lv === n ? ' on' : ''}" onclick="grammar(${n})">${t}</button>`).join('');
    const secs = I.sections.filter(s => !lv || s.lv === lv);
    let html = '';
    I.levels.filter(L => !lv || L.n === lv).forEach(L => {
      const open = levelOpen(I, L.n), ss = secs.filter(s => s.lv === L.n);
      const all = levelLessons(I, L.n), dn = all.filter(l => mastered(l.id)).length;
      html += `<h3 class=gm-lvh>${E(L.title)} <small>${E(L.age)} • ${N(dn)}/${N(all.length)} ${fm('أَتْقَنْتَ', 'أَتْقَنْتِ')}</small></h3>${open ? '' : `<p class=gm-lock>🔒 ${lockMsg(L.n)}</p>`}
        <div class=qx-path>${ss.map((s, i) => {
          const ls = lessonsOf(I, s.id), m = ls.filter(l => mastered(l.id)).length;
          return Quest.card({ c: (s.n + i) % 8, ic: `<span class="gm-ic">${E(s.icon)}</span>`, t: E(s.title), s: `${N(ls.length)} دَرْسًا • ${m ? N(m) + ' مُتْقَنٌ' : E(s.sub || '')}`, go: open ? `gramSec('${s.id}')` : '', locked: !open, n: 0 });
        }).join('')}</div>`;
    });
    h(`<section class="sec qx gm" data-raw>${Quest.head({ t1: 'مَوْسُوعَةُ', t2: 'قَوَاعِدِ اللُّغَةِ الْعَرَبِيَّةِ', sub: `${N(I.lessons.length)} دَرْسًا فِي ${N(I.sections.length)} أَبْوَابٍ`, back: "sec('ar')" })}
      <div class=gm-search><input id=gm-q type=search dir=rtl placeholder="🔎 ابحث باسم القاعدة…" aria-label="ابحث باسم القاعدة" oninput="gramFind(this.value)"><div id=gm-res class=gm-res></div></div>
      <div class=gm-tabs role=tablist>${tabs}</div>${html}
      <p class=gm-src>📚 المحتوى مأخوذ من أمهات كتب النحو والصرف والإملاء والبلاغة والعروض (مذكورة في كل درس). الصف المقترح تقدير تربوي، وما يتجاوز المقرر المدرسي مُعلَّم بـ«إثراء».</p>${Quest.foot()}</section>`);
  }
  window.gramFind = q => {
    const box = $('gm-res'); if (!box || !IDX) return;
    const s = strip(q);
    if (s.length < 2) { box.innerHTML = ''; return; }
    const r = IDX.lessons.filter(l => strip(l.t).includes(s) || strip(l.k || '').includes(s)).slice(0, 25);
    box.innerHTML = r.length ? r.map(l => {
      const sc = IDX.sections.find(x => x.id === l.s), open = levelOpen(IDX, l.lv);
      return `<button type=button class="row${open ? '' : ' locked'}" ${open ? `onclick="gramLesson('${l.id}')"` : 'aria-disabled=true'}><span>${mastered(l.id) ? '✅' : open ? '📘' : '🔒'}</span><b>${E(l.t)}<small>${E(sc ? sc.title : '')}</small></b></button>`;
    }).join('') : '<p class=mut>لا توجد قاعدة بهذا الاسم.</p>';
  };

  /* ---------- صفحة الباب ---------- */
  async function gramSec(sid) {
    window.V = 'sec'; window.CS = 'ar';
    let I; try { if (!IDX) wait(); I = await index(); } catch (_) { return fail(`gramSec('${sid}')`); }
    const s = I.sections.find(x => x.id === sid); if (!s) return grammar();
    if (!levelOpen(I, s.lv)) return grammar(s.lv);
    section(sid).catch(() => {}); /* تحميل مسبق لدروس الباب */
    const ls = lessonsOf(I, sid), m = ls.filter(l => mastered(l.id)).length;
    const nx = ls.find(l => !mastered(l.id) && levelOpen(I, l.lv));
    h(`<section class="sec qx gm" data-raw>${Quest.head({ t1: E(I.levels.find(l => l.n === s.lv).title), t2: E(s.title), sub: `${N(m)} مِنْ ${N(ls.length)} ${fm('أَتْقَنْتَهَا', 'أَتْقَنْتِهَا')}`, back: 'grammar()' })}
      <div class=gm-bar><i style="width:${pct(m, ls.length)}%"></i></div>
      ${nx ? `<button class=big onclick="gramLesson('${nx.id}')">▶️ ${m ? 'تابع' : 'ابدأ'}: ${E(nx.t)}</button>` : '<p class=gm-done>🏆 أتقنت جميع دروس هذا الباب!</p>'}
      <div class="list gm-list">${ls.map((l, i) => { const g = prog()[l.id], op = levelOpen(I, l.lv); return `<button type=button class="row${op ? '' : ' locked'}" ${op ? `onclick="gramLesson('${l.id}')"` : 'aria-disabled=true title="يُفتح في مستوى أعلى"'}><span>${!op ? '🔒' : g && g.b >= PASS ? '✅' : g ? '📝' : N(i + 1)}</span><b>${E(l.t)}${l.x ? ' <i class=gm-x>إثراء</i>' : ''}</b><small>${g ? N(g.b) + '٪' : E(l.d)}</small></button>`; }).join('')}</div>${Quest.foot()}</section>`);
  }

  /* ---------- صفحة الدرس ---------- */
  let CUR = null;
  /* صوت بومي الموحّد (src/shared/voice.js): صوت الخادم أولًا ثم صوت الجهاز احتياطًا */
  const say = t => { try { window.say ? window.say(t, 'ar') : speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(t), { lang: 'ar-SA' })); } catch (_) {} };
  window.gramSay = el => { const t = el && el.closest('[data-say]'); if (t) say(t.getAttribute('data-say')); };
  const sp = t => `<button type=button class=gm-say onclick="gramSay(this)" aria-label="استمع">🔊</button>`; /* صوت بومي من الخادم يعمل حتى لو لم يكن في الجهاز صوت */
  const list = (a, cls) => a && a.length ? `<ul class="gm-ul ${cls || ''}">${a.map(x => `<li>${E(x)}</li>`).join('')}</ul>` : '';
  const box = (t, body, cls) => body ? `<div class="gm-box ${cls || ''}"><h4>${t}</h4>${body}</div>` : '';

  async function gramLesson(id) {
    window.V = 'lesson'; window.CS = 'ar';
    let I; try { if (!IDX) wait(); I = await index(); } catch (_) { return fail(`gramLesson('${id}')`); }
    const li = I.lessons.find(l => l.id === id); if (!li) return grammar();
    if (!levelOpen(I, li.lv)) return grammar(li.lv);
    let S; try { if (!SEC[li.s]) wait(); S = await section(li.s); } catch (_) { return fail(`gramLesson('${id}')`); }
    const L = S.lessons.find(x => x.id === id); if (!L) return gramSec(li.s);
    const ls = lessonsOf(I, li.s), k = ls.findIndex(x => x.id === id), prev = ls[k - 1], next = ls[k + 1];
    const sc = I.sections.find(x => x.id === li.s), lvl = I.levels.find(x => x.n === li.lv), g = prog()[id];
    const ex = (L.examples || []).map(x => `<li data-say="${E(x.t)}"><span class=gm-ar>${E(x.t)}</span>${sp()}${x.n ? `<small>${E(x.n)}</small>` : ''}</li>`).join('');
    const bad = (L.incorrect_examples || []).map(x => `<li><span class=gm-wrong>✗ ${E(x.wrong)}</span><span class=gm-right>✓ ${E(x.correct)}</span>${x.why ? `<small>${E(x.why)}</small>` : ''}</li>`).join('');
    const nav = `<div class=gm-nav>${prev ? `<button type=button class=alt onclick="gramLesson('${prev.id}')">→ السَّابِقُ</button>` : '<span></span>'}<button type=button class=alt onclick="gramSec('${li.s}')">📑 الْبَابُ</button>${next ? `<button type=button class=alt onclick="gramLesson('${next.id}')">التَّالِي ←</button>` : '<span></span>'}</div>`;
    h(`<section class="sec gm gm-lesson" dir=rtl lang=ar data-raw>
      <button class=link onclick="gramSec('${li.s}')">← ${E(sc.title)}</button>
      <h2 class=gm-title>${E(L.title)}</h2>
      <div class=gm-meta><span>📶 ${E(lvl.title)}</span><span>🎓 ${E(L.grade_label || '')}</span><span>⚖️ ${E(L.difficulty)}</span>${L.track === 'إثراء' ? '<span class=gm-x>إثراء</span>' : '<span>📗 مقرّر</span>'}${g ? `<span>🏅 ${N(g.b)}٪</span>` : ''}</div>
      ${box('📌 التَّعْرِيفُ', `<p>${E(L.definition)}</p>`, 'def')}
      ${box('💡 بِبَسَاطَةٍ', `<p>${E(L.simple_explanation)}</p>`, 'simple')}
      ${L.details ? `<details class=gm-box><summary><h4>📖 شَرْحٌ تَفْصِيلِيٌّ</h4></summary>${(Array.isArray(L.details) ? L.details : [L.details]).map(p => `<p>${E(p)}</p>`).join('')}</details>` : ''}
      ${box('✅ الشُّرُوطُ وَالضَّوَابِطُ', list(L.conditions))}
      ${box('✍️ أَمْثِلَةٌ صَحِيحَةٌ', ex ? `<ul class="gm-ul gm-ex">${ex}</ul>` : '')}
      ${box('🛠️ أَخْطَاءٌ شَائِعَةٌ وَتَصْحِيحُهَا', bad ? `<ul class="gm-ul gm-bad">${bad}</ul>` : '')}
      ${box('⚠️ الِاسْتِثْنَاءَاتُ', list(L.exceptions), 'warn')}
      ${box('📝 مُلَاحَظَاتٌ مُهِمَّةٌ', list(L.notes))}
      <div class="gm-box gm-quiz" id=gm-quiz></div>
      <p class=gm-src>📚 الْمَرْجِعُ: ${(L.official_sources || []).map(E).join('؛ ')}</p>
      ${nav}
    </section>`);
    CUR = { L, i: 0, ok: 0 };
    exStart();
  }

  /* ---------- التمارين ---------- */
  function exStart() {
    if (!CUR) return;
    CUR.i = 0; CUR.ok = 0; CUR.done = false; CUR.wrong = [];
    const n = CUR.L.exercises.length;
    $('gm-quiz').innerHTML = `<h4>🎯 تَمَارِينُ تَطْبِيقِيَّةٌ (${N(n)})</h4><div id=gm-q-body></div>`;
    exShow();
  }
  const TYPE = { mc: 'اختر الإجابة الصحيحة', tf: 'صواب أم خطأ؟', fill: 'أكمل الفراغ', ident: 'استخرج / حدّد', fix: 'صحّح الخطأ' };
  function exShow() {
    const x = CUR.L.exercises[CUR.i], b = $('gm-q-body'); if (!b) return;
    const opts = x.type === 'tf' ? ['صواب', 'خطأ'] : x.options;
    b.innerHTML = `<div class=gm-qn>${N(CUR.i + 1)} / ${N(CUR.L.exercises.length)} • ${TYPE[x.type] || ''}</div>
      <p class=gm-qq>${E(x.q)}</p>
      <div class=gm-opts>${opts.map((o, i) => `<button type=button class=gm-opt data-i=${i} onclick="gramAns(${i})">${E(o)}</button>`).join('')}</div><div id=gm-fb></div>`;
  }
  window.gramAns = i => {
    if (!CUR || CUR.locked) return;
    const x = CUR.L.exercises[CUR.i], opts = x.type === 'tf' ? ['صواب', 'خطأ'] : x.options;
    const ok = opts[i] === x.answer, bs = [...document.querySelectorAll('.gm-opt')];
    CUR.locked = true;
    bs.forEach((b, k) => { b.disabled = true; if (opts[k] === x.answer) b.classList.add('ok'); else if (k === i) b.classList.add('no'); });
    if (ok) CUR.ok++; else CUR.wrong.push(CUR.i);
    try { window.snd && snd(ok ? 'ok' : 'no'); } catch (_) {}
    const last = CUR.i + 1 >= CUR.L.exercises.length;
    $('gm-fb').innerHTML = `<div class="gm-fb ${ok ? 'ok' : 'no'}"><b>${ok ? fm('✔ إِجَابَةٌ صَحِيحَةٌ، أَحْسَنْتَ!', '✔ إِجَابَةٌ صَحِيحَةٌ، أَحْسَنْتِ!') : '✘ الْإِجَابَةُ الصَّحِيحَةُ: ' + E(x.answer)}</b><p>${E(x.explanation)}</p></div>
      <button type=button class=big onclick="${last ? 'gramEnd()' : 'gramNext()'}">${last ? '🏁 النَّتِيجَةُ' : 'السُّؤَالُ التَّالِي ←'}</button>`;
  };
  window.gramNext = () => { if (!CUR) return; CUR.locked = false; CUR.i++; exShow(); try { $('gm-quiz').scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (_) {} };
  window.gramEnd = () => {
    if (!CUR) return;
    CUR.locked = false;
    const n = CUR.L.exercises.length, p = pct(CUR.ok, n), id = CUR.L.id, g = prog(), o = g[id] || { b: 0, n: 0 };
    const first = !(o.b >= PASS) && p >= PASS;
    g[id] = { b: Math.max(o.b || 0, p), n: (o.n || 0) + 1, t: window.day ? day() : Date.now() };
    if (first) P.star = (+P.star || 0) + 2;
    try { save(); } catch (_) {}
    const wr = CUR.wrong.map(k => CUR.L.exercises[k]);
    $('gm-q-body').innerHTML = `<div class="gm-end ${p >= PASS ? 'ok' : ''}"><span>${p >= PASS ? '🏆' : '💪'}</span><b>${N(CUR.ok)} / ${N(n)} (${N(p)}٪)</b>
      <small>${p >= PASS ? fm('أَتْقَنْتَ هَذِهِ الْقَاعِدَةَ', 'أَتْقَنْتِ هَذِهِ الْقَاعِدَةَ') + (first ? ' • +٢ ⭐' : '') : fm('تَحْتَاجُ ٨٠٪ لِإِتْقَانِ الْقَاعِدَةِ؛ رَاجِعِ الشَّرْحَ وَأَعِدِ الْمُحَاوَلَةَ', 'تَحْتَاجِينَ ٨٠٪ لِإِتْقَانِ الْقَاعِدَةِ؛ رَاجِعِي الشَّرْحَ وَأَعِيدِي الْمُحَاوَلَةَ')}</small></div>
      ${wr.length ? `<div class=gm-review><h5>رَاجِعْ أَخْطَاءَكَ:</h5>${wr.map(x => `<p><b>${E(x.q)}</b><br>✓ ${E(x.answer)} — ${E(x.explanation)}</p>`).join('')}</div>` : ''}
      <div class=gm-nav><button type=button class=alt onclick="gramRetry()">🔁 أَعِدِ التَّمَارِينَ</button><button type=button class=alt onclick="gramLesson('${id}')">📖 أَعِدِ الدَّرْسَ</button></div>`;
  };
  window.gramRetry = () => exStart();

  /* ---------- تقدّم الموسوعة (للوحة ولي الأمر) ---------- */
  window.GrammarStats = () => { const g = (window.P && P.gram) || {}, ids = Object.keys(g); return { tried: ids.length, mastered: ids.filter(k => (g[k].b || 0) >= PASS).length }; };

  window.grammar = grammar;
  window.gramSec = gramSec;
  window.gramLesson = gramLesson;
  const oh = window.h;
  if (typeof oh === 'function') window.h = x => { CUR = null; try { speechSynthesis.cancel(); } catch (_) {} return oh(x); };
})();
