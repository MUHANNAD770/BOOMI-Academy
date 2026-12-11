#!/bin/bash
# ينزّل تلاوة آيات المنهج (كل مقاطع دروس السور في الصفوف الدراسية) من موقع تنزيل نفسه إلى audio/quran/<القارئ>/
# الملفات تُحفظ كما هي من tanzil.net/res/audio دون أي تعديل.
# ويشمل الآيات المقتبسة في نصوص الدروس كلها (tools/quran/refs-ayat.txt، يولّدها build-refs.js).
# الاستعمال: bash tools/quran/fetch-audio.sh [husary]
set -e
R=${1:-husary}
cd "$(dirname "$0")/../.."
D=audio/quran/$R; mkdir -p "$D"
node -e "
global.window={GradeData:{}};global.document={addEventListener(){}};const fs=require('fs');
for(const f of fs.readdirSync('src/grades').filter(f=>/^g\d\d-.*\.js$/.test(f)))eval(fs.readFileSync('src/grades/'+f,'utf8'));
window.P={};eval(fs.readFileSync('src/grades/quran.js','utf8'));const set=new Set(['001001']);const p=n=>String(n).padStart(3,'0');
for(const k in window.GradeData)window.GradeData[k].lessons.forEach(l=>{const f=window.Quran.find(l.t);if(f)for(let a=f.a;a<=f.b;a++)set.add(p(f.s)+p(a))});
for(const x of fs.readFileSync('tools/quran/refs-ayat.txt','utf8').split('\n'))if(x)set.add(x);
console.log([...set].sort().join('\n'))" | xargs -P 6 -I{} sh -c "[ -s $D/{}.mp3 ] || curl -sf --retry 4 -m 120 -o $D/{}.mp3 https://tanzil.net/res/audio/$R/{}.mp3 || echo 'تعذّر: {}'"
echo "$R: $(ls "$D" | wc -l) ملف، الحجم $(du -sh "$D" | cut -f1)"
