/* يبني src/grades/index.js: فهرس خفيف لمواد الصفوف الدراسية (عدد الدروس والوحدات ومعرّفات الدروس وبصمة الملف).
   ملفات المواد (src/grades/gNN-<subject>.js) لا تُحمَّل عند فتح الموقع؛ تُحمَّل المادة فقط عند فتحها.
   شغّله بعد أي تعديل في ملف مادة:  node tools/grades/build-index.js   (و npm test يفشل إن نُسي: --check) */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..'), DIR = path.join(ROOT, 'src', 'grades'), OUT = path.join(DIR, 'index.js');
const files = fs.readdirSync(DIR).filter(f => /^g\d\d-[a-z_]+\.js$/.test(f)).sort();
const idx = {};
for (const f of files) {
  const src = fs.readFileSync(path.join(DIR, f), 'utf8');
  const window = { GradeData: {} };
  new Function('window', src)(window);
  const keys = Object.keys(window.GradeData);
  const k = f.replace('.js', '').replace('-', '/');
  if (keys.length !== 1 || keys[0] !== k) throw new Error(`${f}: يجب أن يعرّف window.GradeData['${k}'] فقط (وجدت: ${keys.join(', ')})`);
  const d = window.GradeData[k];
  idx[k] = { v: crypto.createHash('sha1').update(src).digest('hex').slice(0, 8), n: d.lessons.length, u: d.units.length, ids: d.lessons.map(l => l.id) };
}
const body = `/* src/grades/index.js — مولَّد آليًا بـ tools/grades/build-index.js، لا تعدّله يدويًا.
   فهرس مواد الصفوف الدراسية: v بصمة الملف، n عدد الدروس، u عدد الوحدات، ids معرّفات الدروس (لحساب التقدّم دون تحميل المادة). */
window.GradeIndex = ${JSON.stringify(idx)};
`;
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== body) { console.error('src/grades/index.js قديم: شغّل node tools/grades/build-index.js'); process.exit(1); }
  console.log('grades index: ' + files.length + ' مادة (محدَّث)');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), hv = crypto.createHash('sha1').update(body).digest('hex').slice(0, 8);
  if (!html.includes('src/grades/index.js?v=' + hv + '"')) { console.error('index.html: رقم نسخة src/grades/index.js قديم: شغّل node tools/grades/build-index.js'); process.exit(1); }
} else {
  fs.writeFileSync(OUT, body);
  /* رقم النسخة في index.html = بصمة الفهرس، فيصل الفهرس الجديد للأجهزة بعد كل تعديل */
  const hp = path.join(ROOT, 'index.html'), hv = crypto.createHash('sha1').update(body).digest('hex').slice(0, 8);
  fs.writeFileSync(hp, fs.readFileSync(hp, 'utf8').replace(/src\/grades\/index\.js\?v=[0-9a-z]+/, 'src/grades/index.js?v=' + hv)); console.log('grades index: ' + files.length + ' مادة، ' + Object.values(idx).reduce((s, x) => s + x.n, 0) + ' درسًا'); }
