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
| `tools/bank/ar-batches/` | دفعات تمارين العربية كما أُرسلت (`batch-01.raw.json`، `batches-*.raw.txt`) والتصحيحات بعد المراجعة اللغوية (`batch-01.json`، `fixes.json`: سبب كل تصحيح وكل تمرين مكرر لم يُضف)، والسجل `LOG.md`. البناء: `python3 tools/bank/add_ar_batches.py` (يحذف المكرر آليًا ويجمع تمارين كل مرحلة في دروس من ١٠ أسئلة) |
| `tools/bank/en-batches/` | دفعات تمارين الإنجليزية الجديدة (`en_s1..7_eNNN`) كما أُرسلت (`batches-*.raw.txt`) والتصحيحات وما لم يُضف لأنه مكرر (`fixes.json`)، والسجل `LOG.md`. البناء بعد `build_en.py`: `python3 tools/bank/add_en_batches.py` (مراحل البنك ٣–٩ = stage_1..7، تظهر في مراحل الأكاديمية الإنجليزية السبع) |
| `src/grades/` | **الصفوف الدراسية ١–١٢ والقرآن الكريم**: `grades.js` الواجهة، `gNN-<subject>.js` محتوى كل مادة (تُحمَّل عند فتحها فقط)، `index.js` فهرس المواد (يولّده `tools/grades/build-index.js`)، `quran.js` المصحف والتلاوة والتفسير |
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
| `audio/` | مؤثرات الواجهة (`*.wav`)، أسماء الحروف `ltr/`، الحروف بالحركات `syl2/`، تلاوة آيات المنهج `quran/husary/` |
| `android/` | تطبيق أندرويد (WebView للموقع)، البناء بـ `android/build.sh` |
| `docs/` | **دليل التحديث `docs/UPDATE-GUIDE.md`** (خطوات النشر وتعديل المواد والأصوات)، وجرد الكتب |
| `img/` | كل صور الموقع محفوظة محليًا (`3d`, `scenes`, `cut`, `stories`, `ui`) |
| `data/` | بنوك الأسئلة والقصص (JSON) |
| `server/`, `server.js` | خادم Node (للتشغيل المحلي/AI Studio): بومي الذكي |
| `netlify/functions/` | دوال Netlify: `edge-tts` (نطق Edge المجاني)، `speak` (نطق Gemini)، `tutor` و`tutor-stream` (بومي الذكي)، `sync` (حفظ التقدّم) |
| `tools/` | أدوات التسجيل والفحص والاختبارات |

> **قبل أي تعديل اقرأ [`docs/UPDATE-GUIDE.md`](docs/UPDATE-GUIDE.md)**: خطوات النشر، وكيف تضيف مادة أو درسًا، وأين الأصوات.

## نظام الصوت

`src/shared/voice.js` — بالترتيب:
1. **صوت بومي المجاني من الخادم: Microsoft Edge العصبي** (`netlify/functions/edge-tts.mjs`، المعلّم Hamed للعربية وBrian للإنجليزية) بلا أي مفتاح أو إعدادات في الهاتف، مع قواعد التنوين والتاء المربوطة (`src/voice/tamarbuta.js`).
2. **Google Gemini TTS** (`netlify/functions/speak.mjs`) إذا تعذّر Edge، ويعمل فقط إذا أُضيف المفتاح المجاني `GEMINI_TTS_KEY` في Netlify.
3. **صوت الجهاز** (Web Speech API) احتياطًا أخيرًا، أو إذا اختاره المستخدم في إعدادات الصوت.
- كل جملة تُولَّد مرة واحدة وتُحفظ (Netlify Blobs + ذاكرة الجهاز). النص المختلط يُقسَّم: عربي بصوت عربي وإنجليزي بصوت إنجليزي.
- التشكيل يُرسل كاملًا. لا صوت تلقائي: النطق فقط بعد ضغطة الطالب. نطق جديد أو انتقال يوقف السابق فورًا.
- مؤثرات الواجهة القصيرة (`audio/*.wav`) وتدريب نطق الطالب بالميكروفون (`src/shared/mic.js`) منفصلة عن النطق.

## الإتقان

لا ينتقل الطالب إلى الدرس أو المرحلة التالية إلا بعد الإتقان (٨٥٪) في الأكاديميات. دروس الصفوف الدراسية كلها مفتوحة.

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
