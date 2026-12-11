/* يبني src/grades/quran-refs.js: لكل اقتباس قرآني ﴿…﴾ في نصوص الدروس وفقرات «أتعلم» في الصفوف الدراسية
   تُحدَّد آياته (سورة، آية) من نص تنزيل الكامل (data/quran)، لتُتلى بصوت القارئ عند الضغط عليها.
   - الاقتباس يُقسَّم عند الفواصل (۝ * … ...)، ولكل جزء: الآيات التي يحتويها كاملة، أو الآية الوحيدة التي يكون جزءًا منها
     (عند التكرار تُفضَّل سورة الدرس أو الآية المجاورة للجزء السابق).
   - الاقتباس الذي فيه فراغ «......» (سؤال إكمال) لا يُربط، حتى لا يكشف الجواب.
   الاستعمال: node tools/quran/build-refs.js */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..');
global.window = { GradeData: {} }; global.document = { addEventListener() {} };
for (const f of fs.readdirSync(path.join(ROOT, 'src/grades')).filter(f => /^g\d\d-.*\.js$/.test(f))) eval(fs.readFileSync(path.join(ROOT, 'src/grades', f), 'utf8'));
window.P = {}; eval(fs.readFileSync(path.join(ROOT, 'src/grades/quran.js'), 'utf8'));
const SK = window.Quran.SK, H = window.Quran.hash;
const Q = [];
for (let s = 1; s <= 114; s++) JSON.parse(fs.readFileSync(path.join(ROOT, 'data/quran', String(s).padStart(3, '0') + '.json'))).a.forEach((t, i) => Q.push({ s, a: i + 1, k: SK(t) }));
const quotes = new Map();
const add = (txt, ctx) => (String(txt).match(/﴿[^﴾]*﴾/g) || []).forEach(q => { if (!quotes.has(q)) quotes.set(q, new Set()); quotes.get(q).add(ctx); });
for (const k in window.GradeData) window.GradeData[k].lessons.forEach((l, i) => { (l.read ? l.read.p : []).forEach(p => add(p, k + '#' + i)); (l.learn || []).forEach(t => add(t, k + '#' + i)); });
function frag(k, pref, prev, wc) {
  const used = [], hits = [];
  Q.filter(x => x.k.length >= 6 && k.includes(x.k)).sort((x, y) => y.k.length - x.k.length).forEach(x => {
    let at = k.indexOf(x.k);
    while (at >= 0 && used.some(([u, v]) => at < v && at + x.k.length > u)) at = k.indexOf(x.k, at + 1);
    if (at >= 0) { used.push([at, at + x.k.length]); hits.push([at, x]); }
  });
  const cov = used.reduce((n, [u, v]) => n + v - u, 0);
  if (hits.length && cov >= k.length * 0.8) {
    /* آية مكررة النص في أكثر من سورة: تُفضَّل سورة الدرس أو جوار الجزء السابق */
    return hits.sort((x, y) => x[0] - y[0]).map(([, x]) => {
      const same = Q.filter(y => y.k === x.k);
      if (same.length > 1) return (same.find(y => prev && y.s === prev[0] && Math.abs(y.a - prev[1]) <= 3) || same.find(y => pref.includes(y.s)) || x);
      return x;
    });
  }
  /* جزء من آية: كلمتان على الأقل، فالكلمة المفردة (مثال تجويد أو مفردة) لا تُربط بآية كاملة */
  if (k.length < 8 || wc < 2) return [];
  let c = Q.filter(x => x.k.includes(k));
  if (c.length > 1) { const n = c.filter(x => prev && x.s === prev[0] && Math.abs(x.a - prev[1]) <= 3); if (n.length) c = n.slice(0, 1); }
  if (c.length > 1) { const p = c.filter(x => pref.includes(x.s)); if (p.length) c = p; }
  if (c.length > 1 && c.every(x => x.k === c[0].k)) c = c.slice(0, 1);
  return c.length === 1 ? c : [];
}
const out = {}; let n = 0, miss = [];
for (const [q, ctx] of quotes) {
  if (/\.{4,}|…{2,}/.test(q)) continue;
  const pref = [...ctx].map(c => { const [k, i] = c.split('#'); const f = window.Quran.find(window.GradeData[k].lessons[+i].t); return f && f.s; }).filter(Boolean);
  const list = []; let prev = null;
  q.replace(/[﴿﴾]/g, '').split(/۝|\*|…|\.{2,}/).forEach(part => {
    frag(SK(part), pref, prev, part.trim().split(/\s+/).filter(w => SK(w)).length).forEach(x => { if (!list.some(y => y[0] === x.s && y[1] === x.a)) list.push([x.s, x.a]); prev = [x.s, x.a]; });
  });
  if (list.length) { out[H(SK(q))] = list; n++; } else if (SK(q).length >= 8) miss.push(q);
}
fs.writeFileSync(path.join(ROOT, 'src/grades/quran-refs.js'),
  '/* مولَّد آليًّا بـ tools/quran/build-refs.js — لا يُعدَّل يدويًّا.\n   مفتاح كل اقتباس قرآني في الدروس (بصمة نصه بلا تشكيل) ← آياته [سورة، آية] من مصحف تنزيل */\nwindow.QuranRefs = ' + JSON.stringify(out) + ';\n');
const ay = new Set(); Object.values(out).forEach(l => l.forEach(([s, a]) => ay.add(String(s).padStart(3, '0') + String(a).padStart(3, '0'))));
fs.writeFileSync(path.join(ROOT, 'tools/quran/refs-ayat.txt'), [...ay].sort().join('\n') + '\n');
console.log('اقتباسات:', quotes.size, '• مربوطة:', n, '• آيات مختلفة:', ay.size, '• لم تُحدَّد:', miss.length);
if (process.argv[2] === '-v') console.log(miss.join('\n'));
