/* src/shared/voice.js — نطق بومي بصوت الجهاز فقط (Web Speech API: speechSynthesis).
   • لا ملفات صوتية، ولا خوادم أو خدمات نطق خارجية، ولا تخزين صوتي: محرّك النطق والأصوات من نظام الهاتف أو الكمبيوتر.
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
    if (window.caches) caches.keys().then(ks => ks.filter(k => /^hurufi-.*(clips|myvoice|tts|model)/i.test(k)).forEach(k => caches.delete(k))).catch(() => {});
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
      return { provider: 'device', rate, vol, autoSpeak: false, enabled: !(p.muted || p.snd === 0) };
    },
    updateSettings(patch = {}) {
      if (!window.P) return this.getSettings();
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
  const gesture = () => { G.at = Date.now(); G.ep = navEpoch; };
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => document.addEventListener(t, gesture, { capture: true, passive: true }));
  const allowed = () => (G.ep === navEpoch && Date.now() - G.at < 3500) || (G.chainEp === navEpoch && Date.now() - G.chainAt < 1500);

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
      .replace(/[*_~|<>^$\\{}[\]=#@&%+]/g, ' ')
      .replace(/[«»"“”„‟`´]/g, ' ')
      .replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}️‍⃣←-⇿⬀-⯿■-◿✀-➿]/gu, ' ')
      .replace(/\s+([،؛؟!.?,:])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (!/[\p{L}\p{N}]/u.test(t)) return '';
    return t.normalize('NFC').slice(0, 3000);
  }

  /* نص مختلط ← أجزاء [نص، لغة]: الحروف العربية للعربية واللاتينية للإنجليزية، والأرقام والعلامات تتبع ما قبلها */
  const AR = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/, LA = /[A-Za-z]/;
  function splitParts(text, hint) {
    const out = [];
    let cur = '', lang = null;
    for (const w of String(text).split(/(\s+)/)) {
      const l = AR.test(w) ? 'ar' : LA.test(w) ? 'en' : null;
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

  /* onEnd يُستدعى أيضًا إذا لم يُنطق النص (صامت، بلا دعم، أو بلا ضغطة) كي لا يتوقف الدرس أو اللعبة */
  const later = (fn, ms, ep) => { if (typeof fn === 'function') setTimeout(() => { if (ep === navEpoch) try { fn(); } catch (_) {} }, ms); };
  function say(text, lang = 'ar', onEnd) {
    stop();
    const ep = navEpoch;
    const clean = cleanSpeechText(text);
    if (!clean || window.muted()) { later(onEnd, 20, ep); return 0; }
    if (!HAS) { note('🔇 هذا المتصفح لا يدعم النطق. يمكنك متابعة الدرس بالقراءة'); later(onEnd, 300, ep); return 0; }
    if (!allowed()) { later(onEnd, Math.min(4000, Math.max(500, clean.length * 55)), ep); return 0; }
    run(splitParts(clean, lang), onEnd, { kind: 'text', text, lang });
    return say.tk;
  }
  say.tk = 0;

  /* قائمة [[نص، لغة]…] تُنطق بالتتابع كنطق واحد */
  function sayList(list, done) {
    const cb = typeof done === 'function' ? done : null;
    stop();
    const ep = navEpoch;
    const L = (Array.isArray(list) ? list : []).map(x => [cleanSpeechText(x && x[0]), (x && x[1]) || 'ar']).filter(x => x[0]);
    if (!L.length || window.muted()) { later(cb, 20, ep); return 0; }
    if (!HAS) { note('🔇 هذا المتصفح لا يدعم النطق. يمكنك متابعة الدرس بالقراءة'); later(cb, 300, ep); return 0; }
    if (!allowed()) { later(cb, Math.min(4000, Math.max(500, L.reduce((a, x) => a + x[0].length, 0) * 55)), ep); return 0; }
    run(L.flatMap(([t, l]) => splitParts(t, l)), cb, { kind: 'list', list });
    return say.tk;
  }

  function pause() { try { if (HAS && SS.speaking) { SS.pause(); setState('paused'); return true; } } catch (_) {} return false; }
  function resume() { try { if (HAS && playState === 'paused') { SS.resume(); setState('playing'); return true; } } catch (_) {} return false; }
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
      <p class="mut">بومي ينطق بصوت جهازك (الهاتف أو الكمبيوتر)، ولا يتكلّم إلا عندما تضغط زر الاستماع 🔊. الأصوات المتاحة تختلف من جهاز لآخر.</p>
      <div class="voice-plan">
        <h3>🗣️ أصوات هذا الجهاز</h3>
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
