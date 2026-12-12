/* /src/parent/parent-panel.js — لوحة ولي الأمر الشاملة: التقدم، الدروس المكتملة وغير المكتملة، الاختبارات، الأخطاء، والتحكم */
(() => {
  'use strict';
  let ok1 = 0, rs = 0;
  const AD = '٠١٢٣٤٥٦٧٨٩', D = n => String(n).replace(/\d/g, d => AD[d]);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tmTxt = t => {
    t = +t || 0;
    let h = Math.floor(t / 3600), m = Math.round((t % 3600) / 60);
    if (m === 60) { h++; m = 0; }
    /* بالكلمات مع مطابقة العدد: ساعة واحدة، ساعتان، ٣ ساعات، ١١ ساعة */
    const w = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : `${D(n)} ${n <= 10 ? few : many}`;
    const hs = h ? w(h, 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة') : '', ms = m ? w(m, 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة') : '';
    return hs && ms ? `${hs} و${ms}` : hs || ms || 'أقل من دقيقة';
  };

  /* مؤقّت وقت التعلّم النشط */
  let lastAct = Date.now();
  ['pointerdown', 'keydown', 'touchstart'].forEach(e => {
    document.addEventListener(e, () => { lastAct = Date.now(); }, { passive: true, capture: true });
  });
  setInterval(() => {
    try {
      if (window.P && document.visibilityState === 'visible' && Date.now() - lastAct < 60000 && window.V !== 'setup' && window.V !== 'who') {
        P.tm = (+P.tm || 0) + 15;
        if ((P.tm / 15) % 4 === 0) save();
      }
    } catch (_) {}
  }, 15000);

  /* المظهر (حسب الهاتف / فاتح / داكن) */
  const TH = [['auto', '📱', 'حسب الهاتف'], ['light', '☀️', 'فاتح'], ['dark', '🌙', 'داكن']];
  const curTheme = () => {
    try {
      const t = localStorage.getItem('ui-theme');
      return t === 'light' || t === 'dark' ? t : 'auto';
    } catch (_) { return 'auto'; }
  };
  function themeCard() {
    const c = curTheme();
    return `<div class=th-card><b>🎨 المظهر</b><div class=th-opts role=radiogroup>${TH.map(([k, i, t]) => `<button class="th-o${k === c ? ' on' : ''}" role=radio aria-checked=${k === c} onclick="setTheme('${k}')"><span>${i}</span>${t}</button>`).join('')}</div></div>`;
  }
  const syncMeta = () => {
    const m = document.querySelector('meta[name=theme-color]');
    const d = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    if (m) m.content = d ? '#15163a' : '#6a4cf0';
  };
  window.setTheme = function (k) {
    try { k === 'auto' ? localStorage.removeItem('ui-theme') : localStorage.setItem('ui-theme', k); } catch (_) {}
    const de = document.documentElement;
    if (k === 'auto') delete de.dataset.theme;
    else de.dataset.theme = k;
    syncMeta();
    document.querySelectorAll('.th-o').forEach((b, i) => {
      const on = TH[i][0] === k;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    });
  };
  syncMeta();
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncMeta); } catch (_) {}

  function academyProgressHTML() {
    const P0 = window.P || {};
    const done = P0.done || {}, sc = P0.sc || {};
    const byLang = lang => {
      const all = S.flatMap((st, si) => st.u.filter(u => u.l === lang).map(u => ({ ...u, stN: st.n, si })));
      const comp = all.filter(u => done[u.id]);
      const inc = all.filter(u => !done[u.id]);
      const pct = all.length ? Math.round((comp.length / all.length) * 100) : 0;
      const stageBars = S.map((st, si) => {
        const su = st.u.filter(u => u.l === lang);
        const sd = su.filter(u => done[u.id]).length;
        const sp = su.length ? Math.round((sd / su.length) * 100) : 0;
        return `<div class=pr-stbar><span>م${D(si + 1)}: ${esc(st.n)}</span><i><b style="width:${sp}%"></b></i><em>${D(sd)}/${D(su.length)}</em></div>`;
      }).join('');
      return { all, comp, inc, pct, stageBars };
    };
    const ar = byLang('ar'), en = byLang('en');
    const rowU = u => `<button class=row onclick="lesson('${u.id}')"><span>${done[u.id] ? '✅' : sc[u.id] != null ? '🔸' : '⚪'}</span><b>${esc(u.n)}</b><small>${sc[u.id] != null ? D(sc[u.id]) + '/٥' : esc(u.stN)}</small></button>`;

    return `<div class=pdash id=acad-progress>
      <h3>📚 التقدّم في الأكاديميتين (المراحل ١–٥)</h3>
      <div class=pr-acads>
        <div class="pr-ac ar"><b>🔤 اللغة العربية (${ar.pct}٪)</b><small>${D(ar.comp.length)} من ${D(ar.all.length)} درسًا مكتملًا</small>${ar.stageBars}</div>
        <div class="pr-ac en"><b>🔠 اللغة الإنجليزية (${en.pct}٪)</b><small>${D(en.comp.length)} من ${D(en.all.length)} درسًا مكتملًا</small>${en.stageBars}</div>
      </div>
      <details style="margin-top:10px">
        <summary>✅ الدروس المكتملة (${D(ar.comp.length + en.comp.length)})</summary>
        <div class=list>${[...ar.comp, ...en.comp].map(rowU).join('') || '<p class=mut>لم يكتمل درس بعد.</p>'}</div>
      </details>
      <details style="margin-top:8px">
        <summary>📌 الدروس غير المكتملة (${D(ar.inc.length + en.inc.length)})</summary>
        <div class=list>${[...ar.inc, ...en.inc].slice(0, 30).map(rowU).join('') || '<p class=mut>أكمل الطالب جميع الدروس المتاحة! 🏆</p>'}</div>
      </details>
    </div>`;
  }

  /* أكاديمية الرياضيات: المستوى، الوحدات المتقنة، الدقة، اختبارات المراحل، ونقاط الضعف (من P.math) */
  function mathHTML(r) {
    if (!r) return `<div class=pdash id=math-progress><h3>🧮 أكاديمية الرياضيات</h3><p class=mut>لم يبدأ الطالب أكاديمية الرياضيات بعد.</p><button class=alt onclick="mathAcademy()">🧮 فتح أكاديمية الرياضيات</button></div>`;
    const pct = r.units ? Math.round(r.mastered / r.units * 100) : 0;
    const tm = t => { try { return D(new Date(t).toLocaleDateString('ar', { day: 'numeric', month: 'short' })); } catch (_) { return ''; } };
    const K = { unit: '📘', stage: '🏁', place: '🎯', review: '🔁' };
    return `<div class=pdash id=math-progress>
      <h3>🧮 أكاديمية الرياضيات (${D(pct)}٪)</h3>
      <ul class=pm-st>
        <li><span>📍</span>المستوى${r.place ? '' : ' (بلا اختبار)'}<b>${esc(r.place ? r.place.stage : 'المرحلة الأولى')}</b></li>
        <li><span>✅</span>وحدات متقنة<b>${D(r.mastered)}/${D(r.units)}</b></li>
        <li><span>🎯</span>دقّة الإجابات<b>${r.accuracy == null ? '—' : D(r.accuracy) + '٪'}</b></li>
        <li><span>✍️</span>أسئلة محلولة<b>${D(r.answered)}</b></li>
      </ul>
      ${r.place ? `<p class=mut>اختبار تحديد المستوى (${tm(r.place.at)}): ${D(r.place.total)} من ${D(r.place.of)}${r.place.review.length ? ' · يحتاج مراجعة: ' + r.place.review.map(esc).join('، ') : ''}</p>` : ''}
      <div class=math-pbars>${r.stages.map(s => `<div class=math-pbar><span>${s.passed ? '🏆 ' : ''}${esc(s.name)}</span><i><b style="width:${s.units ? Math.round(s.mastered / s.units * 100) : 0}%"></b></i><em>${D(s.mastered)}/${D(s.units)}${s.best ? ` · اختبار ${D(s.best)}٪` : ''}</em></div>`).join('')}</div>
      ${r.weak.length ? `<p><b>🌱 تحتاج شرحًا مبسّطًا وتمارين أسهل:</b> ${r.weak.map(esc).join('، ')}</p>` : ''}
      ${r.practicing.length ? `<p><b>🎯 قيد التدريب (٦٠–٨٤٪):</b> ${r.practicing.map(esc).join('، ')}</p>` : ''}
      ${r.wrong ? `<p class=mut>🔁 أخطاء محفوظة للمراجعة: ${D(r.wrong)}</p>` : ''}
      ${r.recent.length ? `<details><summary>🕒 آخر النشاطات</summary><div class=list>${r.recent.map(x => `<div class=row><span>${K[x.kind] || '📘'}</span><b>${esc(x.name)}</b><small>${D(x.pc)}٪ · ${tm(x.t)}</small></div>`).join('')}</div></details>` : ''}
      <button class=alt onclick="mathAcademy()">🧮 فتح أكاديمية الرياضيات</button></div>`;
  }
  function mathReportHost() {
    setTimeout(() => {
      const host = document.getElementById('math-report-host');
      if (!host || !window.MathAcademy) return;
      MathAcademy.load().then(() => { const e = document.getElementById('math-report-host'); if (e) e.innerHTML = mathHTML(MathAcademy.summary()); }).catch(() => {});
    }, 0);
    return '<div id=math-report-host></div>' + tvHTML() + gramHTML();
  }
  /* دروس الفيديو التفاعلية: ما شاهده الطالب ونتيجة أسئلة كل درس (P.tv) */
  function tvHTML() {
    const tv = (window.P && P.tv) || {}, ids = Object.keys(tv);
    if (!ids.length) return `<div class=pdash id=tv-progress><h3>🎬 الدروس المرئية</h3><p class=mut>لم يشاهد الطالب الدروس المرئية بعد.</p><button class=alt onclick="videos()">🎬 فتح الدروس المرئية</button></div>`;
    const name = id => { try { return (window.find && find(id) || {}).n || id; } catch (_) { return id; } };
    const ok = ids.filter(id => (tv[id].best || 0) >= 85).length;
    return `<div class=pdash id=tv-progress><h3>🎬 الدروس المرئية</h3><p>شاهد ${D(ids.length)} درسًا · فهم ${D(ok)} منها (٨٥٪ فأكثر)</p>
      <div class=list>${ids.sort((a, b) => (tv[b].d || 0) - (tv[a].d || 0)).slice(0, 12).map(id => `<div class=row><span>${(tv[id].best || 0) >= 85 ? '✅' : '🔁'}</span><b>${esc(name(id))}</b><small>${D(tv[id].best || 0)}٪ · ${D(tv[id].n || 1)} مرة</small></div>`).join('')}</div>
      <button class=alt onclick="videos()">🎬 فتح الدروس المرئية</button></div>`;
  }
  /* موسوعة قواعد اللغة العربية: القواعد التي درسها الطالب وأتقنها (P.gram) */
  function gramHTML() {
    const g = (window.P && P.gram) || {}, ids = Object.keys(g), ok = ids.filter(id => (g[id].b || 0) >= 80).length;
    return `<div class=pdash id=gram-progress data-raw><h3>📚 موسوعة قواعد اللغة العربية</h3>${ids.length ? `<p>درس ${D(ids.length)} قاعدة · أتقن ${D(ok)} منها (٨٠٪ فأكثر في التمارين)</p>` : '<p class=mut>لم يبدأ الطالب دروس الموسوعة بعد.</p>'}<button class=alt onclick="grammar()">📚 فتح الموسوعة</button></div>`;
  }
  window.mathParentHTML = () => window.MathAcademy ? mathHTML(MathAcademy.summary()) : '';

  function examsAndMistakesHTML() {
    const P0 = window.P || {};
    const exams = P0.exams || {};
    const tiers = (window.ExamEngine && ExamEngine.TIERS) || [
      { id: 'beginner', name: 'مُبْتَدِئٌ', icon: '🌱', count: 8 },
      { id: 'intermediate', name: 'مُتَوَسِّطٌ', icon: '📘', count: 10 },
      { id: 'advanced', name: 'مُتَقَدِّمٌ', icon: '🚀', count: 12 },
      { id: 'master', name: 'مُتْقِنٌ', icon: '🏆', count: 14 }
    ];
    const calcLabel = l => {
      if (!window.ExamEngine || !ExamEngine.calcLevel) return '—';
      const lv = ExamEngine.calcLevel(l);
      return lv && typeof lv === 'object' ? `${lv.icon || ''} ${lv.name || lv.enName || '—'}`.trim() : String(lv || '—');
    };
    const tierRow = (lang, label) => `<div style="margin:8px 0"><b>${label} · المستوى المحسوب: <span class=exam-badge>${esc(calcLabel(lang))}</span></b>
      <div class=exam-tiers style="margin-top:6px">${tiers.map(t => {
        const e = exams[lang + '_' + t.id];
        return `<div class="exam-tier${e && e.pass ? ' done' : ''}" style="cursor:default"><span>${t.icon || t.ic || '📝'}</span><b>${t.name || t.n}</b><small>${e ? `أفضل: ${D(e.best)}٪ (${D(e.correct ?? 0)}/${D(e.total ?? t.count ?? 0)})` : 'لم يُختبر بعد'}</small></div>`;
      }).join('')}</div></div>`;

    const allM = Object.values(P0.mistakes || {});
    const unres = allM.filter(m => m && (m.n || 0) > (m.fixed || 0)).sort((a, b) => (b.n || 1) - (a.n || 1));
    const arUnres = unres.filter(m => m.l === 'ar'), enUnres = unres.filter(m => m.l === 'en');

    return `<div class=pdash id=exam-report>
      <h3>📝 نتائج الاختبارات المتدرجة ومستوى الإتقان</h3>
      ${tierRow('ar', '🔤 العربية')}
      ${tierRow('en', '🔠 الإنجليزية')}
      <button class=alt onclick="examHub()">فتح بوابة الاختبارات 🎯</button>
    </div>
    <div class=pdash id=mistakes-report>
      <h3>🩹 الأخطاء المسجّلة ونقاط التحسين</h3>
      ${unres.length ? `
        <p class=mut>يوجد ${D(unres.length)} نقطة تحتاج إلى تثبيت (${D(arUnres.length)} عربي · ${D(enUnres.length)} إنجليزي):</p>
        <ul class=plan>${unres.slice(0, 10).map(m => `<li><b>${esc(m.expected || m.k)}</b> <small>(${m.l === 'en' ? 'إنجليزي' : 'عربي'} · أخطأ ${D(m.n || 1)} مرة${m.given ? ' — كتب/اختار: ' + esc(m.given) : ''})</small></li>`).join('')}</ul>
        <div class=row style="gap:8px;flex-wrap:wrap;margin-top:8px">
          ${arUnres.length ? `<button class=big onclick="practiceMistakes('ar')">🩹 تدرّب على أخطاء العربية (${D(arUnres.length)})</button>` : ''}
          ${enUnres.length ? `<button class=big onclick="practiceMistakes('en')">🩹 تدرّب على أخطاء الإنجليزية (${D(enUnres.length)})</button>` : ''}
        </div>
      ` : '<p class=mut>لا توجد أخطاء متبقية تحتاج لمراجعة حاليًا 🌟 أحسنت!</p>'}
    </div>`;
  }

  function mindCard() {
    const M = window.Mind;
    if (!M) return '';
    const bs = M.bySubject(), w = M.weak(4), g = M.strong(3), nx = M.next();
    let errs = [];
    try { errs = (window.MindMemory && MindMemory.summary().errs) || []; } catch (_) {}
    const bars = Object.values(bs).map(x => `<li><span>${esc(x.name)}</span><i><b style="width:${M.pct(x.p)}%"></b></i><em>${M.pct(x.p)}٪</em></li>`).join('');
    const go = c => String(c || '').replace(/"/g, '&quot;');
    const body = !bars && !w.length
      ? '<p class=mc-empty>سيبدأ بومي تحليل مستوى الطالب بعد بضع إجابات في الدروس والألعاب والاختبارات.</p>'
      : `${bars ? `<ul class=mc-bars>${bars}</ul>` : ''}
         ${w.length ? `<h4>🎯 يحتاج تدريبًا</h4><div class=mc-weak>${w.map(s => `<button onclick="${go(s.go)}"${s.go ? '' : ' disabled'}><b>${esc(s.name)}</b><small>${M.pct(s.p)}٪ · ${esc(M.NAME[s.sub] || '')}</small></button>`).join('')}</div>` : ''}
         ${g.length ? `<h4>🌟 متقن</h4><p class=mc-tags>${g.map(s => `<span>${esc(s.name)}</span>`).join('')}</p>` : ''}
         ${errs.length ? `<h4>🔍 أخطاء متكررة</h4><p class=mc-tags>${errs.slice(0, 4).map(e => `<span>${esc(e.label)} ×${e.n}</span>`).join('')}</p>` : ''}`;
    return `<div class=mind-card><b class=mc-h>🎯 خطة بومي لطفلك</b>${body}${nx ? `<button class=mc-next onclick="${go(nx.go)}"><span>${nx.icon}</span><div><small>الخطوة المقترحة · ${esc(nx.why || '')}</small><b>${esc(nx.t)}</b></div></button>` : ''}</div>`;
  }

  function mathTxt() {
    try {
      const r = window.MathAcademy && MathAcademy.summary(); if (!r) return '';
      return `\nالرياضيات: ${r.place ? r.place.stage : 'المرحلة الأولى'} | وحدات متقنة ${r.mastered}/${r.units} | الدقة ${r.accuracy == null ? '—' : r.accuracy + '%'}${r.weak.length ? ' | تحتاج مراجعة: ' + r.weak.join('، ') : ''}`;
    } catch (_) { return ''; }
  }
  function rtxt() {
    const E = Object.entries(P.sk || {}).filter(([k]) => !k.startsWith('ai:'));
    const st = P.stat || {};
    const pc = k => st[k] && st[k][0] ? Math.round((st[k][1] / st[k][0]) * 100) + '%' : '—';
    const strong = E.filter(([, s]) => s.n >= 3 && (s.e || 0) / s.n < 0.2).map(x => x[0]).slice(0, 8);
    const weak = E.filter(([, s]) => s.n >= 2 && (s.e || 0) / s.n >= 0.4).map(x => x[0]).slice(0, 8);
    const wl = Object.entries(P.wl || {}).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]).join(' ');
    const pw = Object.entries(P.pr || {}).filter(([, v]) => v[0] >= 2 && v[1] / v[0] < 0.5).map(x => x[0]).join('، ');
    const dn = Object.keys(P.done || {}).map(k => {
      try {
        const u = find(k);
        return u.n + (P.fd && P.fd[k] ? ` (${Math.max(1, Math.round((new Date(P.done[k].d) - new Date(P.fd[k])) / 864e5) + 1)} يوم)` : '');
      } catch (_) { return k; }
    });
    const exLines = Object.entries(P.exams || {}).map(([k, v]) => `${k}: أفضل ${v.best}%`);
    const unres = Object.values(P.mistakes || {}).filter(m => m && (m.n || 0) > (m.fixed || 0)).slice(0, 8).map(m => `${m.expected || m.k} (×${m.n})`);
    return `تقرير ${P.name}
المرحلة: ${S[P.stage].n} | النجوم: ${P.star} | وقت التعلّم: ${tmTxt(P.tm)}
القراءة والاستماع: ${pc('r')} | الكتابة: ${pc('w')} | النطق: ${pc('p')}
دروس متقنة (${dn.length}): ${dn.join('، ') || '—'}
نتائج الاختبارات: ${exLines.join('، ') || '—'}
نقاط القوة: ${strong.join('، ') || '—'}
تحتاج مراجعة: ${weak.join('، ') || '—'}
أخطاء قيد التدريب: ${unres.join('، ') || 'لا توجد'}
حروف يجد صعوبة فيها: ${wl || '—'}
نطق يحتاج تدريبًا: ${pw || '—'}${mathTxt()}`;
  }

  const yn = (f, v) => `<select onchange="P.${f}=+this.value;save()"><option value=1 ${v !== 0 && v ? 'selected' : ''}>مسموح</option><option value=0 ${v === 0 || (!v && f === 'mic') ? 'selected' : ''}>غير مسموح</option></select>`;

  /* أقسام اللوحة: تبويب واحد ظاهر في كل مرة، ويُتذكّر آخر قسم مفتوح */
  /* بطاقة تطبيق الأندرويد ووضع الأداء */
  function appCard() {
    const ua = navigator.userAgent, inApp = /BoomiApp/.test(ua), android = /Android/i.test(ua);
    const tab = /BoomiTablet/.test(ua) || Math.min(screen.width, screen.height) >= 600;
    let ul = null; try { ul = localStorage.getItem('ui-lite'); } catch (_) {}
    const lite = document.documentElement.classList.contains('lite');
    const ver = (ua.match(/BoomiApp\/([\d.]+)/) || [])[1];
    const dev = `${tab ? '📲 جهاز لوحي' : '📱 هاتف'} · ${lite ? 'وَضْعٌ خَفِيفٌ (أسرع للأجهزة القديمة)' : 'وَضْعٌ كَامِلٌ (حركات كاملة)'}`;
    return `<div class=pdash id=app-card data-raw>
        <h3>📱 تطبيق الأندرويد</h3>
        ${inApp ? `<p>✅ أنت تستعمل التطبيق الآن${ver ? ' (الإصدار ' + D(ver) + ')' : ''}. يتحدّث محتواه تلقائيًا مع الموقع.</p>` : `
        <p>ثبّت «حروفي» على هاتف أو جهاز لوحي بنظام أندرويد ٥ فما فوق. يفتح بشاشة كاملة، ويعمل بلا إنترنت بعد أول فتح، ويتحدّث تلقائيًا.</p>
        <a class="big app-dl" href="apk/hurufi.apk" download="hurufi.apk">⬇️ تنزيل التطبيق (APK)</a>
        ${android ? '' : '<p class=app-note>افتح هذه الصفحة من جوال الأندرويد لتنزيل التطبيق وتثبيته عليه مباشرة.</p>'}
        <details class=app-steps><summary>طريقة التثبيت</summary><ol>
          <li>اضغط «تنزيل التطبيق»، ثم افتح الملف <b dir=ltr>hurufi.apk</b> من الإشعارات أو من مجلد التنزيلات.</li>
          <li>إذا طلب الجوال السماح بـ«تثبيت التطبيقات من مصادر غير معروفة»، فاسمح بذلك للمتصفح.</li>
          <li>اضغط «تثبيت». وإن ظهر تحذير Google Play Protect فاختر «التثبيت على أي حال».</li>
          <li>إن كان عندك إصدار أقدم من التطبيق، فاضغط «تحديث»، وتبقى بيانات الطالب كما هي.</li>
        </ol></details>`}
        <label for=plite>سرعة العرض</label>
        <select id=plite onchange="try{this.value==='auto'?localStorage.removeItem('ui-lite'):localStorage.setItem('ui-lite',this.value)}catch(_){};location.reload()">
          <option value=auto ${ul == null ? 'selected' : ''}>تلقائي حسب الجهاز (مستحسن)</option>
          <option value=1 ${ul === '1' ? 'selected' : ''}>خفيف وسريع — للأجهزة القديمة</option>
          <option value=0 ${ul === '0' ? 'selected' : ''}>كامل — حركات وتأثيرات كاملة</option>
        </select>
        <p class=app-note>جهازك: ${dev}</p>
      </div>`;
  }
  const TABS = [['prog', '📊', 'التقدّم'], ['exams', '📝', 'الاختبارات والأخطاء'], ['kid', '👤', 'الطالب'], ['voice', '🔊', 'الصوت والمظهر'], ['report', '📄', 'التقرير والحفظ']];
  let tab = 'prog';
  window.ppTab = k => {
    if (!TABS.some(t => t[0] === k)) return;
    tab = k;
    document.querySelectorAll('.pp-tabs button').forEach(b => { const on = b.dataset.t === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    document.querySelectorAll('.pp-sec').forEach(x => { x.hidden = x.dataset.t !== k; });
    /* المحتوى يبدأ تحت الشاشة (الهاتف) أو صار شريط الأقسام فوقها: نُظهر بداية القسم */
    const sec = document.querySelector('.pp-sec:not([hidden])'), bar = document.querySelector('.pp-tabs');
    if (sec && bar) { const r = sec.getBoundingClientRect(); if (r.top > innerHeight * 0.7 || bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  };

  function parentPanel(open) {
    if (typeof open === 'string') tab = open;
    window.V = 'parent';
    window.CS = 'set';
    rs = 0;
    pinMigrate();
    if (DB.pinH && !(ok1 && Date.now() - ok1 < 15 * 60 * 1000)) {
      ok1 = 0;
      return h(`<button class=link onclick="home()">رجوع ←</button><h2>🔒 لوحة ولي الأمر</h2>
        <p class=mut>اللوحة محمية برقم سري، فلا يغيّر الطالب الإعدادات ولا يحذف البيانات.</p>
        <label for=pn>الرقم السري</label><input id=pn type=password inputmode=numeric autocomplete=off maxlength=8 onkeydown="if(event.key==='Enter'){event.preventDefault();__pinTry()}">
        <button id=pn-btn class=big onclick="__pinTry()">دخول</button><p id=pn-msg class=mut aria-live=polite></p>`);
    }

    const P0 = window.P || {};
    const SP = window.studentProgress ? studentProgress() : { mastery: 0, accuracy: null, done: 0, all: 0, by: {} };
    const pct = SP.mastery;
    const done = SP.done;
    const byTxt = Object.entries(SP.by).map(([l, x]) => `<li><span>${l === 'ar' ? '📗' : '📘'}</span>${l === 'ar' ? 'العربية' : 'الإنجليزية'}<b>${D(x.done)} من ${D(x.all)}</b></li>`).join('');
    let bd = 0; /* نفس عدد الشارات في بطاقة الطالب وصفحة الإنجازات */
    try { bd = window.earnedBadges ? earnedBadges().length : Object.keys(P0.badges || {}).length; } catch (_) { bd = Object.keys(P0.badges || {}).length; }
    const st = +P0.star || 0, R = 44, C = 2 * Math.PI * R;

    const sel = (id, arr, curVal, fn) => `<select id=${id} onchange="${fn}">${arr.map(x => `<option value="${x[0]}" ${x[0] == curVal ? 'selected' : ''}>${x[1]}</option>`).join('')}</select>`;

    h(`<button class=link onclick="goBack()">← رجوع</button><h2>⚙️ لوحة ولي الأمر</h2>${DB.pinH ? '' : `<p class=pp-warn onclick="ppTab('kid')">🔓 اللوحة غير محمية. ضع رقمًا سريًا من تبويب «الطالب» ليمنع تغيير الإعدادات أو حذف البيانات.</p>`}
      <div class=pm-card>
        <div class=pm-ring>
          <svg viewBox="0 0 110 110" aria-hidden=true><circle cx=55 cy=55 r=${R} class=pm-bg /><circle cx=55 cy=55 r=${R} class=pm-fg stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" /></svg>
          <b>${D(pct)}٪</b><small>إتقان المنهج</small>
        </div>
        <div class=pm-who><span class=pm-av>${P0.gender === 'female' ? '👧' : '👦'}</span><div><b>${esc(P0.name)}</b><small>${P0.age ? D(esc(P0.age)) + ' سنوات' : ''}</small></div></div>
        <ul class=pm-st>
          <li><span>🏆</span>الإنجازات<b>${D(bd)}</b></li>
          <li><span>⭐</span>النجوم<b>${D(st)}</b></li>
          <li><span>📚</span>الدروس المتقنة<b>${D(done)}</b></li>
          <li><span>🎯</span>دقة الإجابات<b>${SP.accuracy == null ? '—' : D(SP.accuracy) + '٪'}</b></li>
          ${byTxt}
          ${SP.stageName ? `<li><span>📍</span>المرحلة الحالية<b>${esc(SP.stageName)}</b></li>` : ''}
          <li><span>⏱️</span>وَقْتُ التَّعَلُّمِ<b>${tmTxt(P0.tm)}</b></li>
        </ul>
      </div>
      <nav class=pp-tabs role=tablist aria-label="أقسام لوحة ولي الأمر">${TABS.map(t => `<button type=button role=tab data-t=${t[0]} class="${t[0] === tab ? 'on' : ''}" aria-selected=${t[0] === tab} onclick="ppTab('${t[0]}')"><span>${t[1]}</span><b>${t[2]}</b></button>`).join('')}</nav>
      <section class=pp-sec data-t=prog ${tab === 'prog' ? '' : 'hidden'}>
      ${mindCard()}
      ${academyProgressHTML()}
      ${mathReportHost()}
      </section>
      <section class=pp-sec data-t=exams ${tab === 'exams' ? '' : 'hidden'}>
      ${examsAndMistakesHTML()}
      ${(window.MindCoach && MindCoach.report()) || ''}
      <div id=bank-report-host>${(window.BankReport && !window.BankReport.__lazyStub && BankReport()) || ''}</div>
      ${(window.G2summary && G2summary()) || ''}
      </section>
      <section class=pp-sec data-t=voice ${tab === 'voice' ? '' : 'hidden'}>
      ${themeCard()}
      ${appCard()}
      <div class=pdash id=parent-tools>
        <h3>🛠️ أدوات سريعة وإعدادات الصوت</h3>
        <div class=row style="gap:8px;flex-wrap:wrap">
          <button class=big onclick="voiceSet()">🔊 إعدادات الصوت</button>
          <button class=alt onclick="teacher()">👩‍🏫 لوحة المعلّم</button>
          <button class=alt onclick="examHub()">🏆 بوابة الاختبارات</button>
          <button class=alt onclick="sec('les')">📘 جميع دروس الأكاديميتين</button>
          <button class=alt onclick="sec('ach')">⭐ إنجازاتي</button>
          <button class=alt onclick="bomi()">🦉 التحدّث مع بومي</button>
        </div>
      </div>
      </section>
      <section class=pp-sec data-t=kid ${tab === 'kid' ? '' : 'hidden'}>
      <div class=pdash id=parent-settings>
        <h3>👤 الملف الشخصي وإعدادات الطالب</h3>
        <label for=pk>تبديل الطالب</label>${sel('pk', DB.kids.map((k, i) => [i, esc(k.name)]), DB.cur, 'DB.cur=+this.value;P=load();ens();parentPanel()')}
        <button class=link onclick="setup()">+ إضافة طالب جديد</button>
        <label for=pname>اسم الطالب</label><input id=pname autocomplete=off value="${esc(P0.name || '')}" onchange="P.name=this.value.replace(/[<>&\\x22\\x27\\x60]/g,'').trim()||P.name||'صديقي';save();parentPanel()">
        <label for=page>عمر الطالب</label>${sel('page', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => [n, `${D(n)} سنوات`]), +(P0.age || 6), 'P.age=+this.value;save();parentPanel()')}
        <label for=ps>المرحلة الحالية</label>${sel('ps', S.map((s, i) => [i, `${i + 1}. ${s.n} (${s.a})`]), P0.stage, 'P.stage=+this.value;save()')}
        <label for=pl>مسار اللغة</label>${sel('pl', [['both', 'العربية والإنجليزية'], ['ar', 'العربية'], ['en', 'الإنجليزية']], P0.lang, 'P.lang=this.value;save()')}
        <label for=pg>جنس الطالب</label>${sel('pg', [['male', 'ذَكَر'], ['female', 'أُنْثَى']], P0.gender, 'P.gender=this.value;save();parentPanel()')}
        <label for=pul>فتح جميع الدروس مباشرة</label>${sel('pul', [[0, 'مُغلق — التقدّم بالترتيب (مستحسن)'], [1, 'مفتوح — إتاحة جميع الدروس']], P0.unlockAll ? 1 : 0, 'P.unlockAll=+this.value?1:0;save()')}
        <label>السماح باستخدام الميكروفون</label>${yn('mic', P0.mic)}
        <label for=pp>${DB.pinH ? 'تغيير الرقم السري للوحة (اتركه فارغًا واضغط «حفظ» لإلغائه)' : 'رقم سري للوحة (٤–٨ أرقام): يحمي الإعدادات والبيانات من التغيير والحذف'}</label>
        <input id=pp type=password inputmode=numeric autocomplete=new-password maxlength=8 placeholder="${DB.pinH ? '••••' : 'مثال: ٤ أرقام'}">
        <input id=pp2 type=password inputmode=numeric autocomplete=new-password maxlength=8 placeholder="أعد كتابة الرقم للتأكيد">
        <button class=alt onclick="__pinSet()">💾 حفظ الرقم السري</button><p id=pp-msg class=mut aria-live=polite></p>
      </div>
      </section>
      <section class=pp-sec data-t=report ${tab === 'report' ? '' : 'hidden'}>
      <div class=pdash id=parent-report>
        <h3>📄 تقرير ${esc(P0.name)}</h3>
        <pre class=pp-report>${esc(rtxt())}</pre>
        <label for=em>بريد ولي الأمر</label><input id=em type=email value="${esc(P0.em || '')}" onchange="P.em=this.value.trim();save();parentPanel()">
        <div class=row style="gap:8px;flex-wrap:wrap">
          <a class="big" href="mailto:${esc(P0.em || '')}?subject=${encodeURIComponent('تقرير تقدّم ' + P0.name)}&body=${encodeURIComponent(rtxt())}">إرسال التقرير بالبريد</a>
          <button class=alt onclick="copyReport(this)">📋 نسخ التقرير</button>
          <button class=alt onclick="window.print()">🖨️ طباعة التقرير</button>
        </div>
        <p class=mut style="margin-top:10px">🔒 بيانات الطالب محفوظة على هذا الجهاز أو عبر رمز المزامنة الخاص بك فقط. لا إعلانات ولا تواصل خارجي.</p>
        <button class=alt onclick="window.__deleteCurrentKid(this)">حذف ملف هذا الطالب</button>
      </div>
      ${(window.HurufiSync && HurufiSync.box()) || ''}
      </section>`);
    if ((!window.BankReport || window.BankReport.__lazyStub) && window.Lazy && Lazy.loadBundle) {
      Lazy.loadBundle(['src/curriculum/course-data.js', 'src/curriculum/course-text.js', 'src/curriculum/course.js', 'src/curriculum/bank.js', 'src/curriculum/practice.js']).then(() => {
        const host = document.getElementById('bank-report-host');
        if (host && window.BankReport && !window.BankReport.__lazyStub) host.innerHTML = BankReport();
      }).catch(() => {});
    }
  }

  window.__parentUnlock = () => { ok1 = Date.now(); };

  /* الرقم السري: يُحفظ مُجزّأً (SHA-256 مع ملح عشوائي) لا نصًّا، مع إيقاف مؤقت بعد ٥ محاولات خاطئة */
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const normPin = v => String(v || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g, '');
  const hashPin = async (pin, salt) => {
    try { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin))); }
    catch (_) { let x = 5381; for (const c of salt + ':' + pin) x = ((x << 5) + x + c.charCodeAt(0)) >>> 0; return 'd' + x.toString(16); }
  };
  const newSalt = () => { try { return hex(crypto.getRandomValues(new Uint8Array(12))); } catch (_) { return String(Math.random()).slice(2); } };
  function pinMigrate() {
    if (DB.pin && !DB.pinH) { const v = normPin(DB.pin), salt = newSalt(); delete DB.pin; if (v) hashPin(v, salt).then(hh => { DB.pinS = salt; DB.pinH = hh; save(); }); else save(); }
  }
  window.__pinTry = async () => {
    const msg = document.getElementById('pn-msg'), e = document.getElementById('pn');
    const wait = (DB.pinLock || 0) - Date.now();
    if (wait > 0) { if (msg) msg.textContent = `محاولات كثيرة خاطئة. حاول بعد ${D(Math.ceil(wait / 1000))} ثانية.`; return; }
    const v = normPin(e && e.value);
    if (v && await hashPin(v, DB.pinS || '') === DB.pinH) { DB.pinBad = 0; save(); window.__parentUnlock(); parentPanel(); return; }
    DB.pinBad = (DB.pinBad || 0) + 1;
    if (DB.pinBad >= 5) { DB.pinLock = Date.now() + 60 * 1000 * Math.min(30, 2 ** (DB.pinBad - 5)); }
    save();
    if (e) e.value = '';
    if (msg) msg.textContent = DB.pinBad >= 5 ? 'محاولات كثيرة خاطئة. تمّ الإيقاف مؤقتًا.' : `الرقم غير صحيح، حاول مرة أخرى (${D(5 - DB.pinBad)} محاولات متبقية).`;
  };
  setTimeout(() => { try { pinMigrate(); } catch (_) {} }, 0);
  window.__pinSet = async () => {
    const e1 = document.getElementById('pp'), e2 = document.getElementById('pp2');
    if (!e1 || !e2) return; /* الحقول ليست ظاهرة: لا نغيّر الرقم السري أبدًا */
    const a = normPin(e1.value), b = normPin(e2.value), msg = document.getElementById('pp-msg');
    const say = t => { if (msg) msg.textContent = t; };
    if (!a && !b) { if (!DB.pinH) return say('اكتب رقمًا سريًا أولًا.'); delete DB.pinH; delete DB.pinS; save(); return say('أُلغي الرقم السري. اللوحة الآن مفتوحة لأي شخص.'); }
    if (a.length < 4) return say('الرقم السري ٤ أرقام على الأقل.');
    if (a !== b) return say('الرقمان غير متطابقين.');
    const salt = newSalt(); DB.pinS = salt; DB.pinH = await hashPin(a, salt); DB.pinBad = 0; delete DB.pin; save();
    document.getElementById('pp').value = document.getElementById('pp2').value = '';
    say('✅ حُفظ الرقم السري. احفظه جيدًا، فلا يظهر مرة أخرى.');
  };
  window.__deleteCurrentKid = btn => {
    if (rs++) {
      window.HurufiSync && HurufiSync.remove(DB.kids[DB.cur]);
      DB.kids.splice(DB.cur, 1);
      DB.cur = 0;
      P = load();
      ens();
      save();
      rs = 0;
      P ? home() : setup();
    } else {
      btn.textContent = `اضغط مرة أخرى لحذف ملف ${P.name} نهائيًا`;
    }
  };

  window.copyReport = function (b) {
    const t = rtxt();
    const ok = () => { b.textContent = 'تم النسخ ✓'; };
    const no = () => { b.textContent = 'تعذّر النسخ — حدّد النص يدويًا'; };
    const old = () => {
      try {
        const a = document.createElement('textarea');
        a.value = t;
        a.setAttribute('readonly', '');
        a.style.cssText = 'position:fixed;opacity:0;top:0';
        document.body.appendChild(a);
        a.select();
        const r = document.execCommand('copy');
        a.remove();
        r ? ok() : no();
      } catch (_) { no(); }
    };
    try {
      navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(t).then(ok, old)
        : old();
    } catch (_) { old(); }
  };

  window.parentPanel = parentPanel;
  window.rtxt = rtxt;
})();
