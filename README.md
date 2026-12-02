# حُرُوفِي — البومة التعليمية الذكية (Boomi Academy)

منصة لتعلّم **العربية** و**الإنجليزية** للأطفال من ٣ إلى ١٢ سنة، مع المعلّم الذكي بومي.
الموقع المنشور: https://boomi-academy.netlify.app (يُنشر تلقائيًا من فرع `main` على Netlify).

## بنية المشروع

| المجلد | المحتوى |
|---|---|
| `index.html`, `sw.js`, `manifest.webmanifest` | الصفحة الرئيسية وعامل الخدمة (عمل بلا إنترنت) |
| `src/core/` | النواة: المنهج الموحّد (`curriculum-core.js`)، التخزين، التنقل، الاختبار، الشارات |
| `src/academies/arabic/`, `src/academies/english/`, `src/academies/math/` | أكاديميات العربية والإنجليزية والرياضيات (منفصلة) |
| `data/math/` | بنك الرياضيات: ٤٦٥ سؤالًا في ٧ دفعات و٧ مراحل، أولها «ما قبل التأسيس» (`batch-00.json` يولّدها `tools/math/pre_foundation.py`، أسئلة بالصور) |
| `tools/math/` | الدفعات كما أُرسلت (`raw/`)، وأداة البناء والمراجعة: `python3 tools/math/build_batches.py` ثم `python3 tools/math/review.py data/math/*.json` و`node tools/tests/math-bank-check.js`. سجل التصحيحات في `tools/math/REVIEW.md` |
| `src/curriculum/` | الدروس النصية، بنك الأسئلة، التدريب |
| `src/stories/` | مكتبة القصص |
| `src/assessment/` | الاختبارات المتدرّجة |
| `src/tutor/` | المعلّم الذكي بومي (الواجهة والعقل والتحليل) |
| `src/parent/` | لوحة ولي الأمر |
| `src/activities/`, `src/games/` | الأنشطة والألعاب التعليمية، و«دروس الفيديو التفاعلية» (`video-lessons.js`) |
| `src/shared/quest.js`, `src/styles/quest.css` | التصميم الموحّد «رحلة بومي» للرئيسية وكل الأقسام |
| `src/shared/` | مكوّنات مشتركة: النطق بصوت الجهاز `voice.js`، الميكروفون، البطاقات، الحركات |
| `src/voice/` | التشكيل المعروض في الواجهة: `tashkeel.js`، `lex.js`، `lex-ext.js`، `pron.js` |
| `src/styles/` | التصميم الموحّد (tokens, base, components, features) |
| `audio/*.wav` | مؤثرات الواجهة |
| `img/` | كل صور الموقع محفوظة محليًا (`3d`, `scenes`, `cut`, `stories`, `ui`) |
| `data/` | بنوك الأسئلة والقصص (JSON) |
| `server/`, `server.js` | خادم Node (للتشغيل المحلي/AI Studio): بومي الذكي |
| `netlify/functions/` | دوال Netlify: `speak` (نطق Gemini)، `tutor` و`tutor-stream` (بومي الذكي)، `sync` (حفظ التقدّم) |
| `tools/` | أدوات التسجيل والفحص والاختبارات |

## نظام الصوت

`src/shared/voice.js`:
1. **Google Gemini TTS** (الافتراضي) عبر `netlify/functions/speak.mjs` بمفتاح `GEMINI_TTS_KEY` المجاني (Google AI Studio): صوت واحد واضح لا يعتمد على إعدادات الهاتف.
   كل نص يُولَّد مرة واحدة فقط ويُحفظ في Netlify Blobs لكل الطلاب، وفي ذاكرة الجهاز، فلا تُستهلك الحصة المجانية مرتين.
2. **صوت الجهاز** (Web Speech API) احتياطًا: بلا إنترنت، أو إذا تعذّر Gemini (بلا مفتاح أو تجاوز الحد المجاني). يمكن اختياره دائمًا من إعدادات الصوت.
- التشكيل يُرسل كاملًا كما كُتب. لا صوت تلقائي: النطق فقط بعد ضغطة الطالب. نطق جديد أو انتقال إلى صفحة أخرى يوقف السابق فورًا.
- مؤثرات الواجهة القصيرة (`audio/*.wav`) و تدريب نطق الطالب بالميكروفون (`src/shared/mic.js`) منفصلة عن النطق.

## الإتقان

لا ينتقل الطالب إلى الدرس أو المرحلة التالية إلا بعد الإتقان (٨٥٪) في كل الأكاديميات.

## العمل بلا إنترنت

- عامل الخدمة `sw.js` يحفظ **كل** ملفات الموقع (الكود، البيانات، الصور والأيقونات، المكتبات، المؤثرات) من أول زيارة.
  القائمة تُولَّد آليًا: بعد إضافة أي ملف شغّل `node tools/offline/gen-sw-list.js` (و`npm test` يفشل إن نُسيت).
- الجمل التي سُمعت بصوت Gemini تبقى محفوظة في الجهاز وتعمل بلا إنترنت؛ غيرها يُنطق بصوت الجهاز.

## المتغيّرات على Netlify (لا تُرفع أبدًا إلى GitHub)

- `GEMINI_TTS_KEY`: مفتاح Google AI Studio المجاني لنطق بومي بصوت Gemini (اختياري: `GEMINI_TTS_MODEL`).
- `GEMINI_API_KEY`: اختياري، لبومي الذكي عبر Gemini.
- بومي الذكي يعمل أيضًا عبر Netlify AI Gateway إن لم يوجد مفتاح Gemini.

## التشغيل محليًا

```
npm install
npm start        # http://localhost:3000
npm test         # الاختبارات الآلية
```
