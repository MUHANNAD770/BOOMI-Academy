/* src/shared/voice.js — نطق بومي:
   (١) صوت بومي من الخادم: Microsoft Edge العصبي المجاني بلا مفتاح (edge-tts.mjs)، ثم Google Gemini TTS إن أُضيف مفتاحه (speak.mjs):
       صوت واحد واضح لا يعتمد على إعدادات الهاتف.
       كل نص يُولَّد مرة واحدة ويُحفظ على الخادم وفي الجهاز، فيُسمع بعدها فورًا.
   (٢) صوت الجهاز (Web Speech API: speechSynthesis) احتياطًا فقط: بلا إنترنت، أو إذا تعذّر Gemini.
   • العربي يُنطق بلغة عربية يدعمها الجهاز، والإنجليزي بالإنجليزية؛ النص المختلط يُقسَّم إلى أجزاء كل جزء بلغته.
   • النص يُرسل كما هو بتشكيله الكامل (الحركات والشدّة والتنوين): لا حذف ولا إضافة ولا تصحيح.
   • لا صوت تلقائي: النطق يحدث فقط بعد ضغطة من الطالب في الصفحة الحالية (أو متابعةً لنطق بدأه بضغطته)،
     فلا يتكلّم الموقع عند فتحه ولا عند الانتقال إلى درس جديد.
   • نطق جديد يوقف السابق فورًا (speechSynthesis.cancel) فلا تتداخل الأصوات. */
(() => {
  'use strict';
  const SS = window.speechSynthesis || null;
  const HAS = !!(SS && window.SpeechSynthesisUtterance);

  /* بقايا نظام الصوت القديم في أجهزة المستخدمين: نحذف ذاكرة الأصوات فقط (تبقى ذاكرة الموقع كما هي) */
  try {
    if (window.caches) caches.keys().then(ks => ks.filter(k => /^hurufi-.*(clips|myvoice|gemini-tts|model|speech-v[12]$)/i.test(k)).forEach(k => caches.delete(k))).catch(() => {});
    ['hurufi-tts', 'hurufi-studio-tok', 'hurufi-studio-code', 'hurufi-rec-on', 'hurufi-soundcheck', 'hurufiVoiceDev', 'hurufiCollect', 'hurufiPhrases'].forEach(k => localStorage.removeItem(k));
    if (window.indexedDB && indexedDB.deleteDatabase) indexedDB.deleteDatabase('hurufi-studio');
  } catch (_) {}

  window.muted = () => !!(window.P && (P.muted || P.snd === 0));

  /* ---------- الإعدادات: تشغيل/إيقاف، السرعة، الارتفاع (افتراضيًا إعدادات الجهاز) ---------- */
  const BumiVoiceConfig = {
    provider: 'device',
    getSettings() {
      const p = window.P || {};
      const rate = Math.max(0.6, Math.min(1.4, Number(p.rate) || 1));
      const vol = p.vol == null ? 1 : Math.max(0.1, Math.min(1, Number(p.vol)));
      return { provider: p.vsrc === 'device' ? 'device' : 'gemini', rate, vol, autoSpeak: false, enabled: !(p.muted || p.snd === 0) };
    },
    updateSettings(patch = {}) {
      if (!window.P) return this.getSettings();
      if (patch.provider !== undefined) { P.vsrc = patch.provider === 'device' ? 'device' : 'gemini'; stop(); }
      if (patch.rate !== undefined) P.rate = Math.max(0.6, Math.min(1.4, Number(patch.rate) || 1));
      if (patch.vol !== undefined) P.vol = Math.max(0.1, Math.min(1, Number(patch.vol)));
      if (patch.enabled !== undefined) { P.snd = patch.enabled ? 1 : 0; P.muted = !patch.enabled; if (!patch.enabled) stop(); }
      try { window.save && window.save(); } catch (_) {}
      return this.getSettings();
    }
  };
  window.BumiVoiceConfig = BumiVoiceConfig;
  /* إعدادات الأنظمة السابقة في ملف الطالب: تُحذف (P.rate القديمة كانت 0.95 لصوت آخر: نعيدها لسرعة الجهاز) */
  function migrate() {
    const p = window.P; if (!p) return;
    let d = false;
    for (const k of ['voice', 'voiceCloud', 'voiceId', 'myv', 'vmode', 'autoSpeak']) if (k in p) { delete p[k]; d = true; }
    if (p.rate != null && !p.rateDev) { p.rate = 1; p.rateDev = 1; d = true; }
    if (d) try { window.save && window.save(); } catch (_) {}
  }

  /* ---------- التنقل: كل صفحة جديدة توقف الصوت وتمنع النطق التلقائي فيها ---------- */
  let navEpoch = 0;
  window.BumiAudio = {
    epoch: () => navEpoch,
    navigate: () => { navEpoch++; stop(); return navEpoch; },
    within: arg => (typeof arg === 'function' ? arg() : arg === navEpoch),
    stale: ep => (ep === undefined ? false : ep !== navEpoch)
  };

  /* ضغطة الطالب تسمح بالنطق في الصفحة نفسها لمدة قصيرة؛ ونهاية نطقٍ مسموح تسمح بالجزء التالي من السلسلة نفسها (قراءة القصة) */
  const G = { at: -1e9, ep: -1, chainAt: -1e9, chainEp: -1 };
  const gesture = () => { G.at = Date.now(); G.ep = navEpoch; unlockAudio(); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => document.addEventListener(t, gesture, { capture: true, passive: true }));
  /* لا صوت عند فتح الموقع أو صفحة/درس جديد حتى يضغط الطالب فيها؛ بعد أول ضغطة في الصفحة يتكلّم بومي فيها عاديًا
     (جولات الألعاب، الخطوة التالية في الدرس، قراءة القصة متتابعة) */
  const allowed = () => G.ep === navEpoch || (G.chainEp === navEpoch && Date.now() - G.chainAt < 1500);

  /* ---------- تنظيف النص: لا نطق للأكواد أو الروابط أو أسماء الملفات أو الرموز. التشكيل يبقى كاملًا كما كُتب ---------- */
  function cleanSpeechText(raw) {
    let t = String(raw == null ? '' : raw);
    t = t
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`[^`]*`/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\b(?:https?:\/\/|www\.)\S+/gi, ' ')
      .replace(/\S+@\S+\.\S+/g, ' ')
      .replace(/\b[\w-]+\.(?:js|json|css|html?|mp3|wav|ogg|m4a|png|jpe?g|webp|svg|gif|pdf|txt|md|py|ts|tsx|zip)\b/gi, ' ')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/_{2,}/g, ' … ') /* فراغ «___» في سؤال أكمل: وقفة قصيرة بدل حذفه (I ___ happy ← I … happy) */
      .replace(/(?<!\d)\s*\/\s*(?!\d)/g, '، ') /* «يلعب / الطفل» تُقرأ وقفة لا «شرطة مائلة»؛ الكسور 1/2 تبقى */
      .replace(/[*_~|<>^$\\{}[\]=#@&%+]/g, ' ')
      .replace(/[«»"“”„‟`´]/g, ' ')
      .replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}️‍⃣←-⇿⬀-⯿■-◿✀-➿]/gu, ' ')
      .replace(/\s+([،؛؟!.?,:])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (!/[\p{L}\p{N}]/u.test(t)) return '';
    return t.normalize('NFC').slice(0, 3000);
  }

  /* النص المنطوق = النص الظاهر للطالب (src/shared/phase9.js يعرض الكلمة المنفردة بتنوينها وتشكيلها الكامل):
     • الكلمة المنفردة في الدرس والتمارين تُنطق بتنوينها كما تظهر (أَرْنَبٌ لا أَرْنَب) — نفس Tashkeel.nunWord المستعمل في العرض.
     • النص غير المشكول يُشكَّل بالقاموس نفسه (Tashkeel.apply)، والحرف المنفرد يُنطق باسمه (ب ← بَاء).
     • الشدّة قبل الحركة (الترتيب الذي تفهمه محركات النطق). لا يُحذف أي تشكيل مكتوب. */
  const NAMES = { 'ا': 'أَلِف', 'ب': 'بَاء', 'ت': 'تَاء', 'ث': 'ثَاء', 'ج': 'جِيم', 'ح': 'حَاء', 'خ': 'خَاء', 'د': 'دَال', 'ذ': 'ذَال', 'ر': 'رَاء', 'ز': 'زَاي', 'س': 'سِين', 'ش': 'شِين', 'ص': 'صَاد', 'ض': 'ضَاد', 'ط': 'طَاء', 'ظ': 'ظَاء', 'ع': 'عَيْن', 'غ': 'غَيْن', 'ف': 'فَاء', 'ق': 'قَاف', 'ك': 'كَاف', 'ل': 'لَام', 'م': 'مِيم', 'ن': 'نُون', 'ه': 'هَاء', 'و': 'وَاو', 'ي': 'يَاء', 'ء': 'هَمْزَة', 'ة': 'تَاءٌ مَرْبُوطَة', 'ى': 'أَلِفٌ مَقْصُورَة' };
  const fixAr = t => String(t).replace(/[\u200E\u200F\u061C\u0640]/g, '').replace(/([\u064B-\u0650])\u0651/g, '\u0651$1').replace(/([\u064B-\u0652])\1+/g, '$1');
  function spoken(t, lang) {
    if (lang === 'en' || !AR.test(t)) return t;
    let x = fixAr(t).trim();
    if (NAMES[x]) return NAMES[x];
    try { if (window.Tashkeel && Tashkeel.apply) x = fixAr(Tashkeel.apply(x)); } catch (_) {}
    const m = x.match(/^([\u0621-\u064A\u064B-\u0652\u0670]+)([.!؟?،]*)$/);
    if (m && !/\u0652$/.test(m[1])) try { if (Tashkeel.nunWord) x = fixAr(Tashkeel.nunWord(m[1])) + m[2]; } catch (_) {}
    return x;
  }

  /* نص مختلط ← أجزاء [نص، لغة]: الحروف العربية للعربية واللاتينية للإنجليزية، والأرقام والعلامات تتبع ما قبلها */
  const AR = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/, LA = /[A-Za-z]/;
  /* لغة الكلمة بحروفها لا بعلاماتها: «A؟» إنجليزية رغم علامة الاستفهام العربية الملتصقة بها */
  const ARL = /[\u0621-\u064A\u0671-\u06D3\uFB50-\uFDFF\uFE70-\uFEFC]/;
  function splitParts(text, hint) {
    const out = [];
    let cur = '', lang = null;
    /* «وHat» ← «وَ Hat»: حرف العطف بالعربي والكلمة بصوتها الإنجليزي */
    text = String(text).replace(/(^|[\s(«])([وبفلك])[\u064B-\u0652]?(?=[A-Za-z])/g, (m, a, c) => a + c + (c === 'ب' || c === 'ل' ? '\u0650' : '\u064E') + ' ');
    for (const w of String(text).split(/(\s+)/)) {
      const l = ARL.test(w) ? 'ar' : LA.test(w) ? 'en' : null;
      if (l && lang && l !== lang) { out.push([cur.trim(), lang]); cur = ''; }
      if (l) lang = l;
      cur += w;
    }
    if (cur.trim()) out.push([cur.trim(), lang || (hint === 'en' ? 'en' : 'ar')]);
    return out.filter(p => /[\p{L}\p{N}]/u.test(p[0]));
  }
  /* جمل قصيرة (بعض المتصفحات تقطع النطق الطويل) */
  function chunks(t) {
    if (t.length <= 220) return [t];
    const out = [];
    let cur = '';
    for (const s of t.split(/(?<=[.!?؟،,;؛:])\s+/)) {
      if ((cur + ' ' + s).length > 220 && cur) { out.push(cur); cur = s; } else cur = cur ? cur + ' ' + s : s;
    }
    if (cur) out.push(cur);
    return out.flatMap(c => c.length <= 300 ? [c] : c.match(/\S[\s\S]{0,280}(?=\s|$)/g) || [c]);
  }

  /* ---------- أصوات الجهاز: لا نفرض صوتًا؛ نطلب اللغة فقط، ونمرّر صوتًا من الجهاز للغة إن لم يكن الافتراضي بلغتها ---------- */
  let VOICES = [];
  const loadVoices = () => { try { VOICES = SS ? SS.getVoices() || [] : []; } catch (_) { VOICES = []; } };
  if (HAS) { loadVoices(); try { SS.addEventListener ? SS.addEventListener('voiceschanged', loadVoices) : (SS.onvoiceschanged = loadVoices); } catch (_) {} }
  function pickVoice(lang) {
    if (!VOICES.length) loadVoices();
    if (!VOICES.length) return { ok: true, voice: null, tag: lang === 'en' ? 'en-US' : 'ar-SA' }; /* القائمة غير متاحة بعد: نطلب اللغة ويختار الجهاز */
    const m = VOICES.filter(v => String(v.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
    if (!m.length) return { ok: false };
    const nav = String(navigator.language || '').toLowerCase();
    const v = m.find(v => v.default) || m.find(v => v.localService && String(v.lang).toLowerCase().startsWith(nav)) || m.find(v => v.localService) || m[0];
    return { ok: true, voice: v, tag: v.lang };
  }
  const voicesFor = lang => { if (!VOICES.length) loadVoices(); return VOICES.filter(v => String(v.lang || '').toLowerCase().startsWith(lang)); };

  let warnAt = 0;
  function note(msg) {
    if (Date.now() - warnAt < 8000) return;
    warnAt = Date.now();
    try { const e = document.createElement('div'); e.className = 'mv-toast'; e.setAttribute('role', 'status'); e.textContent = msg; document.body.appendChild(e); setTimeout(() => e.remove(), 4200); } catch (_) {}
  }

  /* ---------- الحالة والتشغيل ---------- */
  let playState = 'idle', lastJob = null, keep = 0;
  const listeners = new Set();
  function setState(s) {
    if (playState === s) return;
    playState = s;
    try { document.getElementById('mc')?.classList.toggle('talk', s === 'playing'); } catch (_) {}
    listeners.forEach(fn => { try { fn(s); } catch (_) {} });
  }
  function stop() {
    say.tk++;
    clearInterval(keep);
    try { if (HAS) SS.cancel(); } catch (_) {}
    try { if (AU) { AU.onended = AU.onerror = null; AU.pause(); } } catch (_) {}
    if (AUend) { const f = AUend; AUend = null; f(); }
    try { document.getElementById('mc')?.classList.remove('phoneme'); } catch (_) {}
    setState('idle');
  }

  /* أجزاء [نص، لغة] تُنطق بالتتابع؛ onEnd عند اكتمالها كلها فقط (لا عند الإيقاف) */
  function run(parts, onEnd, rawForReplay) {
    const tk = say.tk, ep = navEpoch;
    const live = () => tk === say.tk && ep === navEpoch;
    const cfg = BumiVoiceConfig.getSettings();
    const queue = [];
    for (const [t, l] of parts) {
      const pv = pickVoice(l);
      if (!pv.ok) { note(l === 'en' ? '🔇 جهازك لا يحتوي على صوت إنجليزي. أضفه من إعدادات الجهاز: اللغة ← تحويل النص إلى كلام' : '🔇 جهازك لا يحتوي على صوت عربي. أضفه من إعدادات الجهاز: اللغة ← تحويل النص إلى كلام'); continue; }
      for (const c of chunks(t)) queue.push([c, l, pv]);
    }
    lastJob = rawForReplay;
    const finish = () => {
      if (!live()) return;
      clearInterval(keep);
      setState('idle');
      G.chainAt = Date.now(); G.chainEp = navEpoch;
      if (typeof onEnd === 'function') try { onEnd(); } catch (_) {}
    };
    if (!queue.length) { setTimeout(finish, 400); return; }
    setState('loading');
    let i = 0;
    const next = () => {
      if (!live()) return;
      if (i >= queue.length) return finish();
      const [t, l, pv] = queue[i++];
      const u = new SpeechSynthesisUtterance(t);
      u.lang = pv.tag;
      if (pv.voice) u.voice = pv.voice;
      u.rate = cfg.rate;
      u.volume = cfg.vol;
      let done = false;
      const end = () => { if (done) return; done = true; next(); };
      u.onstart = () => { if (live()) setState('playing'); };
      u.onboundary = () => { try { const mc = document.getElementById('mc'); if (mc) { mc.classList.add('phoneme'); setTimeout(() => mc.classList.remove('phoneme'), 140); } } catch (_) {} };
      u.onend = end;
      u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) { done = true; return; } end(); };
      try { SS.speak(u); } catch (_) { end(); }
    };
    /* Chrome على الكمبيوتر يتوقف عن النطق الطويل بعد ~١٥ ثانية: نُبقيه مستمرًا */
    clearInterval(keep);
    keep = setInterval(() => { try { if (!live()) return clearInterval(keep); if (SS.speaking && !SS.paused && playState === 'playing' && !/Android|iPhone|iPad/i.test(navigator.userAgent)) { SS.pause(); SS.resume(); } } catch (_) {} }, 10000);
    next();
  }

  /* ---------- Gemini: الصوت من الخادم (يُحفظ في الجهاز بعد أول مرة) ---------- */
  const SC = 'hurufi-speech-v3' /* v3: يُسقط النطق القديم المحفوظ في الأجهزة لكلمات صُحِّح نطقها (أزرق، قرد، ظل…) */, MEM = new Map();
  let AU = null, AUend = null, unlocked = false;
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  /* الجوال (خاصة iPhone) يسمح بتشغيل الصوت بعد ضغطة فقط: نفتح عنصر الصوت عند أول ضغطة ثم نستعمله دائمًا */
  function unlockAudio() {
    if (unlocked) return;
    try { AU = AU || new Audio(); AU.src = SILENT; const pr = AU.play(); unlocked = true; if (pr && pr.catch) pr.catch(() => { unlocked = false; }); } catch (_) {}
  }
  /* صوت الخادم: (أ) Microsoft Edge العصبي المجاني بلا مفتاح (netlify/functions/edge-tts.mjs، المعلّم Hamed / Brian)،
     (ب) Gemini إن أُضيف مفتاحه (netlify/functions/speak.mjs). كلاهما يُحفظ على الخادم وفي الجهاز بعد أول مرة */
  const OFF = { edge: 0, gem: 0 };
  const useGemini = () => BumiVoiceConfig.getSettings().provider === 'gemini' && navigator.onLine !== false && (Date.now() > OFF.edge || Date.now() > OFF.gem);
  const SRC = [
    ['edge', (t, l) => '/.netlify/functions/edge-tts?w=male&l=' + (l === 'en' ? 'en' : 'ar') + '&t=' + encodeURIComponent(t), 'audio/mpeg'],
    ['gem', (t, l) => '/.netlify/functions/speak?l=' + (l === 'en' ? 'en' : 'ar') + '&t=' + encodeURIComponent(t), 'audio/wav']
  ];
  async function fetchOne(u, type, off) {
    let c = null;
    try { c = window.caches && await caches.open(SC); const h = c && await c.match(u); if (h) return await h.blob(); } catch (_) {}
    if (Date.now() < OFF[off]) return null;
    const ac = new AbortController(), k = setTimeout(() => ac.abort(), 12000);
    try {
      const r = await fetch(u, { signal: ac.signal });
      if (!r.ok || !/audio/.test(r.headers.get('content-type') || '')) {
        if ([401, 403, 429, 502, 503].includes(r.status)) OFF[off] = Date.now() + 10 * 60e3; /* بلا مفتاح، تجاوز الحد، أو الخدمة متوقفة: نتركها ١٠ دقائق */
        return null;
      }
      const b = await r.blob();
      if (c) try { await c.put(u, new Response(b, { headers: { 'content-type': type } })); } catch (_) {}
      return b;
    } catch (_) { return null; } finally { clearTimeout(k); }
  }
  /* الحرف المفرد بحركته (بَ، بِ، بُ … من أ إلى ي): تسجيل بشري ثابت لكل مقطع (audio/syl2، tools/audio/syl-denoise.py ثم tools/audio/syl-cut.py)
     لأن المحرك العصبي يُسقط الحركة أو يغيّرها حين يقرأ الحرف وحده */
  const NAME2L = Object.fromEntries(Object.entries(NAMES).map(([k, v]) => [v, k])); /* بَاء ← ب */
  const NOSYL = new Set(), SYL_L = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي', SYL_V = { 'َ': 'a', 'ِ': 'i', 'ُ': 'u' };
  const sylFile = t => {
    const x = String(t).replace(/[.،!؟\s]/g, '');
    /* الحرف وحده بلا حركة (ب، ت، …): تسجيل بشري لاسم الحرف من Lingua Libre (audio/ltr، والمصادر والتراخيص في audio/ltr/CREDITS.txt) */
    const c0 = /^[أإ]$/.test(x) ? 'ا' : NAME2L[x] || x;
    if (c0.length === 1 && SYL_L.includes(c0)) return 'audio/ltr/' + SYL_L.indexOf(c0) + '.mp3';
    const m = x.match(/^([ء-ي])([َُِ])$/);
    if (!m) return null;
    const c = /[أإآء]/.test(m[1]) ? 'ا' : m[1], i = SYL_L.indexOf(c);
    return i < 0 ? null : 'audio/syl2/' + i + '_' + SYL_V[m[2]] + '.mp3';
  };
  function speech(t, l) {
    const key = l + '|' + t;
    const sf = l !== 'en' && !NOSYL.has(t) && sylFile(t);
    if (sf && !MEM.has(key)) {
      const pr = fetch(sf).then(r => (r.ok ? r.blob() : null)).catch(() => null).then(b => b && b.size ? b : (NOSYL.add(t), MEM.delete(key), speech(t, l)));
      MEM.set(key, pr);
      return pr;
    }
    if (MEM.has(key)) return MEM.get(key);
    const pr = (async () => {
      for (const [off, url, type] of SRC) { const b = await fetchOne(url(t, l), type, off); if (b && b.size) return b; }
      return null;
    })().then(b => { if (!b) MEM.delete(key); return b; });
    MEM.set(key, pr);
    if (MEM.size > 60) MEM.delete(MEM.keys().next().value);
    return pr;
  }
  function playBlob(b, live) {
    return new Promise(res => {
      if (!live()) return res(false);
      AU = AU || new Audio();
      const url = URL.createObjectURL(b);
      const done = ok => { if (AUend !== fin) return; AUend = null; try { URL.revokeObjectURL(url); } catch (_) {} res(ok); };
      const fin = () => done(false);
      AUend = fin;
      AU.onended = () => done(true);
      AU.onerror = () => done(false);
      AU.src = url;
      AU.volume = BumiVoiceConfig.getSettings().vol;
      try { AU.playbackRate = BumiVoiceConfig.getSettings().rate; AU.preservesPitch = true; } catch (_) {}
      const pr = AU.play();
      if (pr && pr.then) pr.then(() => { if (live()) setState('playing'); }, () => done(false)); else setState('playing');
    });
  }
  /* أجزاء [نص، لغة] بصوت Gemini؛ أي جزء يتعذّر يكمل هو وما بعده بصوت الجهاز */
  async function runGemini(items, onEnd, job) {
    const tk = say.tk, ep = navEpoch;
    const live = () => tk === say.tk && ep === navEpoch;
    const segs = items.flatMap(([t, l]) => splitParts(t, l)).flatMap(([t, l]) => chunks(t).map(c => [c, l])); /* كل جزء بلغته: صوت عربي للعربي وإنجليزي للإنجليزي */
    lastJob = job;
    setState('loading');
    for (let i = 0; i < segs.length; i++) {
      const b = await speech(segs[i][0], segs[i][1]);
      if (!live()) return;
      if (segs[i + 1]) speech(segs[i + 1][0], segs[i + 1][1]);
      const ok = b ? await playBlob(b, live) : false;
      if (!live()) return;
      if (!ok) {
        if (!HAS) break;
        return run(segs.slice(i).flatMap(([t, l]) => splitParts(t, l)), onEnd, job);
      }
    }
    if (!live()) return;
    setState('idle');
    G.chainAt = Date.now(); G.chainEp = navEpoch;
    if (typeof onEnd === 'function') try { onEnd(); } catch (_) {}
  }
  function speakItems(items, onEnd, job) {
    /* الحرف بحركته يُشغَّل من تسجيله الثابت حتى مع صوت الجهاز */
    if (useGemini() || (items.length === 1 && items[0][1] !== 'en' && sylFile(items[0][0]))) return runGemini(items, onEnd, job);
    return run(items.flatMap(([t, l]) => splitParts(t, l)), onEnd, job);
  }

  /* onEnd يُستدعى أيضًا إذا لم يُنطق النص (صامت، بلا دعم، أو بلا ضغطة) كي لا يتوقف الدرس أو اللعبة */
  const later = (fn, ms, ep) => { if (typeof fn === 'function') setTimeout(() => { if (ep === navEpoch) try { fn(); } catch (_) {} }, ms); };
  /* خيار هو صورة أو علامة ترقيم فقط (🦁، ؟، .): يُنطق اسمه بدل الصمت */
  const SYM = { '🦁': ['أَسَدٌ', 'lion'], '🐱': ['قِطَّةٌ', 'cat'], '🐟': ['سَمَكَةٌ', 'fish'], '🐶': ['كَلْبٌ', 'dog'], '🐰': ['أَرْنَبٌ', 'rabbit'], '🐘': ['فِيلٌ', 'elephant'], '🍎': ['تُفَّاحَةٌ', 'apple'], '⚽': ['كُرَةٌ', 'ball'], '🚗': ['سَيَّارَةٌ', 'car'], '🐄': ['بَقَرَةٌ', 'cow'], '🐪': ['جَمَلٌ', 'camel'], '🦆': ['بَطَّةٌ', 'duck'], '🐦': ['عُصْفُورٌ', 'bird'], '🌳': ['شَجَرَةٌ', 'tree'], '🏠': ['بَيْتٌ', 'house'], '☀️': ['شَمْسٌ', 'sun'], '🌙': ['قَمَرٌ', 'moon'], '⭐': ['نَجْمَةٌ', 'star'],
    '.': ['نُقْطَةٌ', 'full stop'], '؟': ['عَلَامَةُ اسْتِفْهَامٍ', 'question mark'], '?': ['عَلَامَةُ اسْتِفْهَامٍ', 'question mark'], '!': ['عَلَامَةُ تَعَجُّبٍ', 'exclamation mark'], '،': ['فَاصِلَةٌ', 'comma'], ',': ['فَاصِلَةٌ', 'comma'], ':': ['نُقْطَتَانِ', 'colon'], '؛': ['فَاصِلَةٌ مَنْقُوطَةٌ', 'semicolon'], ';': ['فَاصِلَةٌ مَنْقُوطَةٌ', 'semicolon'] };
  const nameOf = (t, lang) => { const k = String(t == null ? '' : t).replace(/[\uFE0F\u200D\s]/g, ''); const n = SYM[k] || SYM[k + '\uFE0F']; return n ? n[lang === 'en' ? 1 : 0] : ''; };
  function say(text, lang = 'ar', onEnd) {
    stop();
    const ep = navEpoch;
    const clean = cleanSpeechText(text) || nameOf(text, lang);
    if (!clean || window.muted()) { later(onEnd, 20, ep); return 0; }
    if (!allowed()) { later(onEnd, Math.min(4000, Math.max(500, clean.length * 55)), ep); return 0; }
    if (!HAS && !useGemini() && !sylFile(clean)) { note('🔇 لا يتوفر النطق الآن. تحقّق من الإنترنت، ويمكنك متابعة الدرس بالقراءة'); later(onEnd, 300, ep); return 0; }
    speakItems([[spoken(clean, lang), lang === 'en' ? 'en' : 'ar']], onEnd, { kind: 'text', text, lang });
    return say.tk;
  }
  say.tk = 0;

  /* قائمة [[نص، لغة]…] تُنطق بالتتابع كنطق واحد */
  function sayList(list, done) {
    const cb = typeof done === 'function' ? done : null;
    stop();
    const ep = navEpoch;
    const L = (Array.isArray(list) ? list : []).map(x => [cleanSpeechText(x && x[0]) || nameOf(x && x[0], x && x[1]), (x && x[1]) || 'ar']).filter(x => x[0]);
    if (!L.length || window.muted()) { later(cb, 20, ep); return 0; }
    if (!allowed()) { later(cb, Math.min(4000, Math.max(500, L.reduce((a, x) => a + x[0].length, 0) * 55)), ep); return 0; }
    if (!HAS && !useGemini()) { note('🔇 لا يتوفر النطق الآن. تحقّق من الإنترنت، ويمكنك متابعة الدرس بالقراءة'); later(cb, 300, ep); return 0; }
    speakItems(L.map(([t, l]) => [spoken(t, l), l]), cb, { kind: 'list', list });
    return say.tk;
  }

  function pause() {
    try { if (AU && AUend && !AU.paused) { AU.pause(); setState('paused'); return true; } } catch (_) {}
    try { if (HAS && SS.speaking) { SS.pause(); setState('paused'); return true; } } catch (_) {} return false;
  }
  function resume() {
    if (playState !== 'paused') return false;
    try { if (AU && AUend && AU.paused) { AU.play(); setState('playing'); return true; } } catch (_) {}
    try { if (HAS) { SS.resume(); setState('playing'); return true; } } catch (_) {} return false;
  }
  function replay() {
    if (!lastJob) return 0;
    gesture();
    return lastJob.kind === 'list' ? sayList(lastJob.list) : say(lastJob.text, lastJob.lang);
  }
  function togglePause() {
    if (playState === 'paused') return resume();
    if (playState === 'playing' || playState === 'loading') return pause();
    return replay();
  }

  say.stop = stop;
  say.pause = pause;
  say.resume = resume;
  say.togglePause = togglePause;
  say.replay = replay;
  say.state = () => playState;
  say.last = () => lastJob;
  say.onState = fn => { if (typeof fn === 'function') listeners.add(fn); return () => listeners.delete(fn); };
  say.clean = cleanSpeechText;
  say.nameOf = nameOf;
  say.spoken = spoken;
  say.parts = splitParts;
  say.supported = () => HAS;
  window.say = say;
  window.sayList = sayList;

  /* الخروج من التطبيق أو تصغيره: يتوقف كل صوت فورًا */
  const hush = () => {
    try { stop(); } catch (_) {}
    try { document.querySelectorAll('audio,video').forEach(m => { try { m.pause(); } catch (_) {} }); } catch (_) {}
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  addEventListener('pagehide', hush);
  window.BumiHush = hush;
  window.HurufiVoice = { say, sayList, config: BumiVoiceConfig, cleanSpeechText, stop };

  /* ---------- صفحة إعدادات الصوت ---------- */
  window.voiceSet = function () {
    if (!window.P) return;
    migrate();
    window.V = 'sec';
    window.CS = 'set';
    const cfg = BumiVoiceConfig.getSettings();
    const D = window.D || (n => String(n));
    const ar = voicesFor('ar'), en = voicesFor('en');
    const st = (vs, name) => !HAS ? '✗ المتصفح لا يدعم النطق' : !VOICES.length ? '… يحدّده الجهاز عند أول نطق' : vs.length ? `✓ متوفر (${D(vs.length)})` : `✗ غير متوفر: أضف صوتًا ${name} من إعدادات الجهاز`;
    h(`<section class="sec voice-sec" id="voice-set-sec">
      <button class="link" onclick="goBack()">← رجوع</button>
      <h2>🔊 إعدادات الصوت</h2>
      <p class="mut">بومي لا يتكلّم إلا عندما تضغط زر الاستماع 🔊.</p>
      <div class="voice-plan">
        <h3>🎙️ مصدر الصوت</h3>
        <label for="vs-src">النطق</label>
        <select id="vs-src" onchange="BumiVoiceConfig.updateSettings({provider:this.value})">
          <option value="gemini" ${cfg.provider === 'gemini' ? 'selected' : ''}>صوت بومي المجاني (لا يحتاج إعدادات الهاتف)</option>
          <option value="device" ${cfg.provider === 'device' ? 'selected' : ''}>صوت الجهاز</option>
        </select>
        <p class="mut">صوت بومي عربي عصبي واضح بالتشكيل، يحتاج الإنترنت أول مرة لكل جملة ثم يُحفظ في الجهاز. بلا إنترنت أو عند تعذّره ينطق بصوت الجهاز تلقائيًا.</p>
      </div>
      <div class="voice-plan">
        <h3>🗣️ أصوات هذا الجهاز (الاحتياط)</h3>
        <p>العربية: <b>${st(ar, 'عربيًا')}</b></p>
        <p>الإنجليزية: <b>${st(en, 'إنجليزيًا')}</b></p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          <button type="button" class="big" onclick="say('مَرْحَبًا، أَنَا بُومِي. هَيَّا نَتَعَلَّمُ مَعًا.','ar')">🔊 جرّب العربية</button>
          <button type="button" class="big" onclick="say('Hello, I am Boomi. Let us learn together!','en')">🔊 Try English</button>
          <button type="button" class="alt" onclick="say.stop()">⏹️ إيقاف</button>
        </div>
      </div>
      <div class="voice-plan">
        <h3>🎛️ الصوت</h3>
        <label for="vs-enabled">النطق</label>
        <select id="vs-enabled" onchange="BumiVoiceConfig.updateSettings({enabled:this.value==='1'})">
          <option value="1" ${cfg.enabled ? 'selected' : ''}>مفعّل</option>
          <option value="0" ${!cfg.enabled ? 'selected' : ''}>متوقف</option>
        </select>
        <label for="vs-vol">مستوى الصوت (<span id="vs-vol-v">${D(Math.round(cfg.vol * 100))}٪</span>)</label>
        <input id="vs-vol" type="range" min="0.1" max="1" step="0.05" value="${cfg.vol}" oninput="BumiVoiceConfig.updateSettings({vol:+this.value});document.getElementById('vs-vol-v').textContent=(window.D?D:String)(Math.round(this.value*100))+'٪'">
        <label for="vs-rate">سرعة النطق (<span id="vs-rate-v">${D(Math.round(cfg.rate * 100))}٪</span>)</label>
        <input id="vs-rate" type="range" min="0.6" max="1.4" step="0.05" value="${cfg.rate}" onchange="BumiVoiceConfig.updateSettings({rate:+this.value});document.getElementById('vs-rate-v').textContent=(window.D?D:String)(Math.round(this.value*100))+'٪'">
      </div>
      <button type="button" class="big" onclick="goBack()">حفظ والعودة ✓</button>
    </section>`);
  };

  window.Tashkeel = window.Tashkeel || { apply: t => t, learn: () => {}, nunWord: w => w };
  migrate();
  addEventListener('load', migrate);
})();
