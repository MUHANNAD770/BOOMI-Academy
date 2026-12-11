#!/usr/bin/env node
/* يبني بيانات «القرآن الكريم» في data/quran/NNN.json (ملف لكل سورة):
     a: نص الآيات من «نص تنزيل المبسَّط» الإصدار 1.0.2 (رواية حفص) كما هو حرفيًّا، والبسملة في أول السور
        مفصولة في الحقل b (تُعرض عنوانًا فوق السورة كما يعرضها موقع تنزيل) دون أي تغيير في نصّها.
     t: «التفسير الميسَّر» (مجمع الملك فهد لطباعة المصحف الشريف).
   المصادر:
     - npm: ar.tanzil.quran-simple.txt (content.json) — Tanzil.net، رخصة CC-BY 3.0، النسخ الحرفي دون تعديل.
     - Hugging Face: Nasaq-GP/Quran_tafsir (quran_tafsir_dataset.json) — العمود arabic_tafsir.
   التشغيل: node tools/quran/build-data.js <content.json> <quran_tafsir_dataset.json> */
'use strict';
const fs = require('fs'), path = require('path');
const [tzPath, tfPath] = process.argv.slice(2);
if (!tzPath || !tfPath) { console.error('الاستخدام: node tools/quran/build-data.js <content.json> <quran_tafsir_dataset.json>'); process.exit(1); }
const T = JSON.parse(fs.readFileSync(tzPath, 'utf8')), F = JSON.parse(fs.readFileSync(tfPath, 'utf8'));
if (T.length !== 6236 || F.length !== 6236) throw new Error('عدد الآيات غير صحيح');
const COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const BS = T[0] + ' '; /* البسملة كما هي في الآية الأولى من الفاتحة */
const clean = t => String(t).replace(/\s*\\\\\*\s*/g, '، ').replace(/\\([-\[\]\\*])/g, '$1').replace(/\u200c/g, '').replace(/\s+/g, ' ').trim();
const out = path.join(__dirname, '..', '..', 'data', 'quran');
fs.mkdirSync(out, { recursive: true });
let i = 0;
COUNTS.forEach((n, si) => {
  const s = si + 1, a = [], t = [];
  let b = '';
  for (let k = 1; k <= n; k++, i++) {
    const r = F[i];
    if (r.surah_n !== s || r.ayah_n !== k) throw new Error('ترتيب التفسير مختلف عند ' + s + ':' + k);
    let v = T[i];
    if (k === 1 && s !== 1 && s !== 9) { if (!v.startsWith(BS)) throw new Error('بسملة غير متوقعة في ' + s); b = BS.trim(); v = v.slice(BS.length); }
    a.push(v); t.push(clean(r.arabic_tafsir));
  }
  fs.writeFileSync(path.join(out, String(s).padStart(3, '0') + '.json'),
    JSON.stringify({ s, b, a, t, src: 'نص القرآن: Tanzil.net (Tanzil Quran Text, Simple 1.0.2, CC-BY 3.0) — التفسير: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف' }));
});
console.log('data/quran: ' + COUNTS.length + ' سورة، ' + i + ' آية');
