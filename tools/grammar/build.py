#!/usr/bin/env python3
"""بناء «موسوعة قواعد اللغة العربية» والتحقق منها.

المصدر: tools/grammar/src/arabic_NN.txt (باب واحد في كل ملف) + tools/grammar/curriculum.json (الأبواب والموضوعات كما أرسلها صاحب المشروع).
الناتج: data/grammar/arabic_NN.json (دروس الباب كاملة) + data/grammar/index.json (فهرس خفيف للبحث والتنقّل).

صيغة الملف المصدر — كل درس يبدأ بـ «## اسم الموضوع» مطابقًا حرفيًّا لموضوع في curriculum.json، ثم أسطر «مفتاح: قيمة»:
  title: عنوان الدرس          lv: 1..4 (اختياري؛ الافتراضي مستوى الباب)     grades: 1-2     diff: سهل|متوسط|صعب
  track: مقرر|إثراء           def: التعريف     simple: الشرح المبسط     details: فقرة تفصيلية (تتكرر)
  cond: شرط (يتكرر)          ex: مثال مشكول | تعليق (يتكرر)
  bad: الخطأ | الصواب | السبب (يتكرر)           exc: استثناء (يتكرر)    note: ملاحظة (يتكرر)
  q: نوع | السؤال | خيار ; خيار ; خيار | الإجابة | التفسير    (الأنواع: mc tf fill ident fix؛ في tf تُترك الخيارات فارغة والإجابة صواب أو خطأ)
  src: مرجع (يتكرر؛ إن غاب استُعمل مرجع الباب من سطر «@src:» أعلى الملف)

المعرّفات ثابتة: الدرس arabic_NN_lMM بترتيب الموضوع في curriculum.json، والتمرين arabic_NN_lMM_qK.
التشغيل: python3 tools/grammar/build.py (يبني) أو --check (يتحقق أن الناتج مطابق للمصدر، ضمن npm test).
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'tools', 'grammar', 'src')
OUT = os.path.join(ROOT, 'data', 'grammar')
CUR = json.load(open(os.path.join(ROOT, 'tools', 'grammar', 'curriculum.json'), encoding='utf8'))

LEVELS = [
    {'n': 1, 'title': 'التَّأْسِيسُ', 'age': 'من ٥ إلى ٧ سنوات • الصفوف ١–٢'},
    {'n': 2, 'title': 'الْمُبْتَدِئُ', 'age': 'من ٧ إلى ٩ سنوات • الصفوف ٢–٤'},
    {'n': 3, 'title': 'الْمُتَوَسِّطُ', 'age': 'من ٩ إلى ١٢ سنة • الصفوف ٤–٧'},
    {'n': 4, 'title': 'الْمُتَقَدِّمُ', 'age': 'من ١٢ سنة فأكثر • الصفوف ٧–١٢'},
]
SEC_LV = {s: i + 1 for i, L in enumerate(CUR['learning_levels']) for s in L['sections']}
META = {
    'arabic_01': ('🔤', 'حُرُوفٌ • حَرَكَاتٌ • مُدُودٌ • تَنْوِينٌ'),
    'arabic_02': ('✍️', 'هَمَزَاتٌ • أَلِفٌ لَيِّنَةٌ • تَاءَاتٌ • تَرْقِيمٌ'),
    'arabic_03': ('🧱', 'اسْمٌ • فِعْلٌ • حَرْفٌ • ضَمَائِرُ'),
    'arabic_04': ('⚙️', 'أَزْمِنَةٌ • مِيزَانٌ صَرْفِيٌّ • مُشْتَقَّاتٌ'),
    'arabic_05': ('🧩', 'اسْمِيَّةٌ • فِعْلِيَّةٌ • مُطَابَقَةٌ'),
    'arabic_06': ('🎯', 'إِعْرَابٌ • نَوَاسِخُ • مَنْصُوبَاتٌ • تَوَابِعُ'),
    'arabic_07': ('💬', 'اسْتِفْهَامٌ • نَفْيٌ • تَعَجُّبٌ • قَسَمٌ'),
    'arabic_08': ('🌸', 'تَشْبِيهٌ • اسْتِعَارَةٌ • كِنَايَةٌ • بَدِيعٌ'),
    'arabic_09': ('📖', 'فَهْمٌ • تَلْخِيصٌ • كِتَابَةٌ • أَدَبٌ'),
    'arabic_10': ('🎼', 'وَزْنٌ • تَفْعِيلَاتٌ • بُحُورٌ • قَافِيَةٌ'),
}
TYPES = {'mc', 'tf', 'fill', 'ident', 'fix'}
DIFF = {'سهل', 'متوسط', 'صعب'}
AD = '٠١٢٣٤٥٦٧٨٩'
ad = lambda s: re.sub(r'\d', lambda m: AD[int(m.group())], str(s))
MULTI = {'details', 'cond', 'ex', 'bad', 'exc', 'note', 'q', 'src'}
TASH = re.compile('[ً-ْ]')

errs = []
def err(where, msg): errs.append(f'{where}: {msg}')


def parse(path, sec):
    topics = sec['topics']
    lessons, cur, dsrc = [], None, []
    for n, raw in enumerate(open(path, encoding='utf8'), 1):
        line = raw.rstrip('\n').strip()
        if not line or line.startswith('#!'):
            continue
        if line.startswith('@src:'):
            dsrc.append(line[5:].strip()); continue
        if line.startswith('## '):
            cur = {'topic': line[3:].strip(), '_line': n}
            lessons.append(cur); continue
        m = re.match(r'^([a-z]+):\s*(.*)$', line)
        if not m or cur is None:
            err(f'{os.path.basename(path)}:{n}', f'سطر غير مفهوم: {line[:60]}'); continue
        k, v = m.group(1), m.group(2).strip()
        if k in MULTI: cur.setdefault(k, []).append(v)
        elif k in cur: err(f'{os.path.basename(path)}:{n}', f'المفتاح {k} مكرر')
        else: cur[k] = v
    out = []
    seen = set()
    for c in lessons:
        w = f"{sec['id']} «{c['topic']}»"
        if c['topic'] not in topics: err(w, 'الموضوع غير موجود في curriculum.json'); continue
        if c['topic'] in seen: err(w, 'موضوع مكرر'); continue
        seen.add(c['topic'])
        idx = topics.index(c['topic']) + 1
        lid = f"{sec['id']}_l{idx:02d}"
        for k in ('title', 'def', 'simple', 'grades', 'diff', 'track'):
            if not c.get(k): err(w, f'الحقل {k} فارغ')
        for k, mn in (('cond', 1), ('ex', 3), ('bad', 1), ('note', 1), ('q', 4)):
            if len(c.get(k, [])) < mn: err(w, f'يلزم {mn} على الأقل من {k}')
        if c.get('diff') not in DIFF: err(w, f"الصعوبة غير صحيحة: {c.get('diff')}")
        if c.get('track') not in ('مقرر', 'إثراء'): err(w, 'track يجب أن يكون مقرر أو إثراء')
        g = re.match(r'^(\d+)-(\d+)$', c.get('grades', ''))
        if not g or not (1 <= int(g.group(1)) <= int(g.group(2)) <= 12): err(w, 'grades بصيغة 1-2'); g = None
        lv = int(c.get('lv') or SEC_LV[sec['id']])
        examples = []
        for e in c.get('ex', []):
            p = [x.strip() for x in e.split('|')]
            if not TASH.search(p[0]): err(w, f'مثال بلا تشكيل: {p[0]}')
            examples.append({'t': p[0], **({'n': p[1]} if len(p) > 1 and p[1] else {})})
        bad = []
        for e in c.get('bad', []):
            p = [x.strip() for x in e.split('|')]
            if len(p) < 2 or not p[0] or not p[1] or p[0] == p[1]: err(w, f'مثال خاطئ ناقص: {e}'); continue
            bad.append({'wrong': p[0], 'correct': p[1], **({'why': p[2]} if len(p) > 2 and p[2] else {})})
        exs = []
        for k, q in enumerate(c.get('q', []), 1):
            p = [x.strip() for x in q.split('|')]
            if len(p) != 5: err(w, f'تمرين {k}: يلزم ٥ أجزاء مفصولة بـ | ووُجد {len(p)}'); continue
            t, qq, ops, ans, why = p
            if t not in TYPES: err(w, f'تمرين {k}: نوع غير معروف {t}')
            opts = ['صواب', 'خطأ'] if t == 'tf' else [o.strip() for o in ops.split(';') if o.strip()]
            if t != 'tf' and len(opts) < 2: err(w, f'تمرين {k}: الخيارات أقل من اثنين')
            if len(set(opts)) != len(opts): err(w, f'تمرين {k}: خيارات مكررة')
            if ans not in opts: err(w, f'تمرين {k}: الإجابة «{ans}» ليست بين الخيارات')
            if not qq or not why: err(w, f'تمرين {k}: السؤال أو التفسير فارغ')
            e = {'id': f'{lid}_q{k}', 'type': t, 'q': qq}
            if t != 'tf': e['options'] = opts
            e.update({'answer': ans, 'explanation': why})
            exs.append(e)
        srcs = c.get('src') or dsrc
        if not srcs: err(w, 'لا مرجع')
        gl = f"الصف {ad(g.group(1))}" + (f"–{ad(g.group(2))}" if g and g.group(1) != g.group(2) else '') + ' (مقترح)' if g else ''
        L = {'id': lid, 'section_id': sec['id'], 'topic': c['topic'], 'title': c.get('title', ''), 'level': lv,
             'definition': c.get('def', ''), 'simple_explanation': c.get('simple', '')}
        if c.get('details'): L['details'] = c['details']
        L.update({'conditions': c.get('cond', []), 'examples': examples, 'incorrect_examples': bad,
                  'exceptions': c.get('exc') or ['لا استثناء لهذه القاعدة في المستوى المدروس.'], 'notes': c.get('note', []),
                  'exercises': exs, 'difficulty': c.get('diff', ''), 'grade_range': [int(g.group(1)), int(g.group(2))] if g else [],
                  'grade_label': gl, 'track': c.get('track', ''), 'official_sources': srcs})
        out.append(L)
    missing = [t for t in topics if t not in seen]
    out.sort(key=lambda L: L['id'])
    return out, missing


def build():
    secs, idx_lessons, files = [], [], {}
    total_missing = []
    for sec in CUR['sections']:
        p = os.path.join(SRC, sec['id'] + '.txt')
        if not os.path.exists(p):
            total_missing.append((sec['id'], len(sec['topics']))); continue
        ls, missing = parse(p, sec)
        if missing: err(sec['id'], f'موضوعات بلا درس ({len(missing)}): ' + '، '.join(missing))
        ic, sub = META[sec['id']]
        n = len(secs)
        secs.append({'id': sec['id'], 'n': n, 'title': sec['title'], 'lv': SEC_LV[sec['id']], 'icon': ic, 'sub': sub, 'count': len(ls)})
        for L in ls:
            idx_lessons.append({'id': L['id'], 's': sec['id'], 't': L['title'], 'k': L['topic'], 'lv': L['level'], 'd': L['grade_label'], **({'x': 1} if L['track'] == 'إثراء' else {})})
        files[sec['id'] + '.json'] = {'section_id': sec['id'], 'title': sec['title'], 'lessons': ls}
    ids = [l['id'] for l in idx_lessons] + [e['id'] for f in files.values() for L in f['lessons'] for e in L['exercises']]
    if len(ids) != len(set(ids)): err('index', 'معرّفات مكررة')
    files['index.json'] = {'curriculum_id': CUR['curriculum_id'], 'title': CUR['title'], 'version': 1,
                           'levels': [L for L in LEVELS if any(s['lv'] == L['n'] for s in secs)], 'sections': secs, 'lessons': idx_lessons}
    return files, total_missing


if __name__ == '__main__':
    files, pending = build()
    if errs:
        print('✗ أخطاء في الموسوعة:'); [print('  - ' + e) for e in errs]; sys.exit(1)
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')) + '\n'
    nl = sum(len(f['lessons']) for k, f in files.items() if k != 'index.json')
    nq = sum(len(L['exercises']) for k, f in files.items() if k != 'index.json' for L in f['lessons'])
    if '--check' in sys.argv:
        bad = [k for k, v in files.items() if not os.path.exists(os.path.join(OUT, k)) or open(os.path.join(OUT, k), encoding='utf8').read() != dump(v)]
        extra = [f for f in os.listdir(OUT) if f.endswith('.json') and f not in files] if os.path.isdir(OUT) else []
        if bad or extra:
            print('✗ ملفات الموسوعة غير مطابقة للمصدر — شغّل python3 tools/grammar/build.py:', bad + extra); sys.exit(1)
        print(f'✓ موسوعة القواعد سليمة: {len(files) - 1} أبواب · {nl} درسًا · {nq} تمرينًا')
        sys.exit(0)
    os.makedirs(OUT, exist_ok=True)
    for k, v in files.items():
        open(os.path.join(OUT, k), 'w', encoding='utf8').write(dump(v))
    print(f'✓ بُنيت الموسوعة: {len(files) - 1} أبواب · {nl} درسًا · {nq} تمرينًا' + (f' · أبواب لم تُكتب بعد: {pending}' if pending else ''))
