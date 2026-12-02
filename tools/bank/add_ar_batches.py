# add_ar_batches.py — يضيف دفعات تمارين العربية المراجَعة (tools/bank/ar-batches/batch-NN.json) إلى data/ar-bank.json.
#  • الملف الخام كما أُرسل: batch-NN.raw.json. الملف المصحَّح: batch-NN.json (fix = وصف التصحيح، skip = ما لم يُضف ولماذا).
#  • كل تشغيل يعيد بناء دروس الدفعات كلها من جديد (لا تكرار ولا فقدان)، ويرفض:
#      - تمرينًا في الملف الخام غير موجود في المصحَّح ولا في skip (فقدان)،
#      - سؤالًا مكررًا (نفس السؤال والجواب) مع البنك أو دفعة سابقة،
#      - جوابًا ليس ضمن الخيارات، أو خيارات مكررة، أو ترتيبًا لا يطابق الجواب.
#  • المعرّف في البنك: ARB<رقم الدفعة>-<المعرّف الأصلي> (مثل ARB01-s1_e1)؛ المعرّف الأصلي محفوظ في الحقل src.
#  • المراحل: stage_1..7 = مراحل أكاديمية العربية السبع في الموقع. «الإتقان والتطوير» (stage_5) مرحلة البنك ٦.
#  الاستعمال: python3 tools/bank/add_ar_batches.py        (--check: فحص فقط، يستعمله npm test)
import json, os, re, glob, sys
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(R))
BANK = os.path.join(ROOT, 'data', 'ar-bank.json'); BD = os.path.join(R, 'ar-batches')
STAGE_TO_BANK = {1: 0, 2: 1, 3: 2, 4: 3, 5: 6, 6: 4, 7: 5}
LEVEL = {1: 'سهل', 2: 'سهل', 3: 'متوسط', 4: 'متوسط', 5: 'متوسط', 6: 'صعب', 7: 'صعب'}
AD = '٠١٢٣٤٥٦٧٨٩'; ad = lambda n: ''.join(AD[int(c)] for c in str(n))
norm = lambda s: re.sub(r'[ً-ْٰ\s.،؛؟?!:«»"()ـ]', '', s or '').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')

bank = json.load(open(BANK, encoding='utf8'))
st = bank['stages']
for s in st: s['lessons'] = [l for l in s['lessons'] if 'batch' not in l]
while len(st) < 7: st.append({'name': '', 'grades': '', 'lessons': []})
st[6]['name'], st[6]['grades'] = 'الإتقان والتطوير', '١١–١٢ سنة'

seen = {}
for si, s in enumerate(st):
    for l in s['lessons']:
        for q in l['q']: seen[(norm(q['t']), norm(q['a']))] = q['id']
ids = {q['id'] for s in st for l in s['lessons'] for q in l['q']}
errs = []; log = []
for f in sorted(glob.glob(os.path.join(BD, 'batch-[0-9][0-9].json'))):
    B = json.load(open(f, encoding='utf8')); n = B['batch']
    raw = json.load(open(os.path.join(BD, B['raw']), encoding='utf8'))
    raw_ids = [e['id'] for s in raw['stages'] for e in s['exercises']]
    got = {e['id'] for e in B['exercises']} | set(B.get('skip', {}))
    for i in raw_ids:
        if i not in got: errs.append(f'دفعة {n}: {i} غير موجود في المصحَّح ولا في skip')
    by = {}
    for e in B['exercises']:
        q = {'id': f'ARB{n:02d}-{e["id"]}', 'src': e['id'], 't': e['t'], 'a': e['a'], 'o': e['o'], 'e': e.get('e', ''), 'h': e.get('h', ''),
             'd': LEVEL[e['stage']], 'ty': 'ترتيب' if e.get('m') == 'order' else 'اختيار من متعدد'}
        for k in ('m', 'seq', 'p'):
            if k in e: q[k] = e[k]
        if q.get('m') == 'order':
            if sorted(q['seq']) != list(range(len(q['o']))) or ' '.join(q['o'][i] for i in q['seq']) != q['a']:
                errs.append(f'{q["id"]}: ترتيب البطاقات لا يطابق الجواب')
        elif q['a'] not in q['o']: errs.append(f'{q["id"]}: الجواب ليس ضمن الخيارات')
        if len(set(q['o'])) != len(q['o']) or len(q['o']) < 2: errs.append(f'{q["id"]}: خيارات مكررة أو أقل من خيارين')
        k = (norm(q['t'] + (q.get('p') or '')), norm(q['a']))
        if k in seen: errs.append(f'{q["id"]}: مكرر مع {seen[k]}')
        if q['id'] in ids: errs.append(f'{q["id"]}: معرّف مكرر')
        seen[k] = q['id']; ids.add(q['id'])
        by.setdefault(e['stage'], []).append(q)
    for sn in sorted(by):
        st[STAGE_TO_BANK[sn]]['lessons'].append({'name': f'مُرَاجَعَةٌ مُتَنَوِّعَةٌ (الدُّفْعَةُ {ad(n)})', 'domain': 'مراجعة متنوعة', 'batch': n, 'q': by[sn]})
    log.append((n, len(raw_ids), len(B['exercises']), len(B.get('skip', {})), sum(1 for e in B['exercises'] if e.get('fix')),
                [e['id'] for e in B['exercises'] if e.get('fix')], B.get('skip', {})))

if errs:
    print('\n'.join('✗ ' + e for e in errs)); sys.exit(1)
out = json.dumps(bank, ensure_ascii=False, separators=(',', ':'))
if '--check' in sys.argv:  # npm test: البنك المنشور يطابق الدفعات المصحَّحة
    if open(BANK, encoding='utf8').read() != out: print('✗ data/ar-bank.json لا يطابق الدفعات: شغّل python3 tools/bank/add_ar_batches.py'); sys.exit(1)
    print('✓ دفعات تمارين العربية سليمة ومطابقة للبنك (' + str(len(log)) + ' دفعة)'); sys.exit(0)
open(BANK, 'w', encoding='utf8').write(out)
md = ['# سجل دفعات تمارين العربية', '', 'يُحدَّث آليًا بـ `python3 tools/bank/add_ar_batches.py`.', '',
      '| الدفعة | المستلم | المضاف | غير المضاف (مكرر) | المصحَّح | معرّفات التمارين المصحَّحة |', '|---|---|---|---|---|---|']
for n, r, a, s, fx, fids, sk in log: md.append(f'| {n} | {r} | {a} | {s} | {fx} | {", ".join(fids)} |')
md += ['', '## غير المضاف', '']
for n, *_, sk in log:
    for i, why in sk.items(): md.append(f'- الدفعة {n} · `{i}`: {why}')
open(os.path.join(BD, 'LOG.md'), 'w', encoding='utf8').write('\n'.join(md) + '\n')
tot = sum(len(l['q']) for s in st for l in s['lessons'])
print('✓ دفعات:', len(log), '· أسئلة البنك:', tot, '·', ' | '.join(f'دفعة {n}: {a} مضاف، {s} مكرر، {fx} مصحَّح' for n, r, a, s, fx, *_ in log))
