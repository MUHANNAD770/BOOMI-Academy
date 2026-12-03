# add_ar_batches.py — يضيف دفعات تمارين العربية المراجَعة إلى data/ar-bank.json.
#  • الدفعة ١: batch-01.raw.json (كما أُرسلت أولًا، ٢١ تمرينًا) + batch-01.json (مصحَّحة ومشكولة كاملة، fix/skip لكل تمرين)؛
#    ونسختها الكاملة (٣٥ تمرينًا، معرّفات s1_e01…) في batches-b01-full.raw.txt وتُعالَج آخرًا حتى لا تُزيح تمرينًا منشورًا.
#  • الدفعات ٢–٥٠: batches-*.raw.txt (كما أُرسلت، سطر لكل تمرين، «!» = تصحيح أرسله صاحب المشروع) + fixes.json (التصحيحات وما لم يُضف).
#  • كل تشغيل يعيد بناء دروس الدفعات كلها من جديد (لا تكرار ولا فقدان)، ويحذف آليًا المكرر حرفيًا (السؤال والجواب نفسهما بعد حذف التشكيل)
#    مع البنك الأصلي أو أي تمرين سابق، ويرفض: جوابًا ليس ضمن الخيارات، خيارات مكررة، ترتيبًا لا يطابق الجواب، معرّفًا مكررًا.
#  • المعرّف في البنك: ARB<رقم الدفعة>-<المعرّف الأصلي> (مثل ARB07-s3_e30)؛ المعرّف الأصلي محفوظ في الحقل src.
#  • المراحل: stage_1..7 = مراحل أكاديمية العربية السبع. «الإتقان والتطوير» (stage_5) مرحلة البنك ٦. تمارين كل مرحلة تُجمع في دروس من ١٠ أسئلة.
#  الاستعمال: python3 tools/bank/add_ar_batches.py        (--check: فحص فقط، يستعمله npm test)
import json, os, re, glob, sys
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(R))
BANK = os.path.join(ROOT, 'data', 'ar-bank.json'); BD = os.path.join(R, 'ar-batches')
STAGE_TO_BANK = {1: 0, 2: 1, 3: 2, 4: 3, 5: 6, 6: 4, 7: 5}
LEVEL = {1: 'سهل', 2: 'سهل', 3: 'متوسط', 4: 'متوسط', 5: 'متوسط', 6: 'صعب', 7: 'صعب'}
PER = 10
AD = '٠١٢٣٤٥٦٧٨٩'; ad = lambda n: ''.join(AD[int(c)] for c in str(n))
norm = lambda s: re.sub(r'[ً-ْٰ\s.،؛؟?!:«»"()ـ_\-…]', '', s or '').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ة', 'ه').replace('ى', 'ي')
ORDER_Q = {
    'v': 'رَتِّبِ الْكَلِمَاتِ لِتُكَوِّنَ جُمْلَةً فِعْلِيَّةً: الْفِعْلُ أَوَّلًا، ثُمَّ الْفَاعِلُ، ثُمَّ بَقِيَّةُ الْجُمْلَةِ.',
    'v1': 'رَتِّبِ الْكَلِمَاتِ لِتُكَوِّنَ جُمْلَةً تَبْدَأُ بِالْفِعْلِ.',
    'n': 'رَتِّبِ الْكَلِمَاتِ لِتُكَوِّنَ جُمْلَةً اسْمِيَّةً: الْمُبْتَدَأُ أَوَّلًا، ثُمَّ الْفِعْلُ، ثُمَّ بَقِيَّةُ الْجُمْلَةِ.'}
ORDER_WHY = 'يمكن ترتيب كلمات الجملة العربية بأكثر من طريقة صحيحة، فحُدِّد الترتيب المطلوب في نص السؤال'
TF = ['صَحِيحٌ', 'خَطَأٌ']
SPELL = re.compile(r'الكتابة|المكتوبة|مكتوبة|كُتبت|كتبت|كُتِبَتْ|الكلمة الصحيحة')
NEWLOG = lambda: {'recv': 0, 'added': 0, 'skip': {}, 'auto': {}, 'fix': {}, 'fmt': {}, 'own': []}

bank = json.load(open(BANK, encoding='utf8'))
st = bank['stages']
for s in st: s['lessons'] = [l for l in s['lessons'] if 'batch' not in l]
while len(st) < 7: st.append({'name': '', 'grades': '', 'lessons': []})
st[6]['name'], st[6]['grades'] = 'الإتقان والتطوير', '١١–١٢ سنة'
seen = {}
def key(q): return norm(q['t'] + (q.get('p') or '')) + '|' + norm(q['a'])
for s in st:
    for l in s['lessons']:
        for q in l['q']: seen[key(q)] = q['id']
ids = {q['id'] for s in st for l in s['lessons'] for q in l['q']}
errs = []; log = {}; out = {k: [] for k in range(1, 8)}

def check(q):
    if q.get('m') == 'order':
        if sorted(q['seq']) != list(range(len(q['o']))) or ' '.join(q['o'][i] for i in q['seq']) != q['a']: errs.append(f'{q["id"]}: ترتيب البطاقات لا يطابق الجواب')
    elif q.get('m') == 'match':
        if len(q['pr']) < 2: errs.append(f'{q["id"]}: توصيل بأقل من زوجين')
    else:
        if q['a'] not in q['o']: errs.append(f'{q["id"]}: الجواب ليس ضمن الخيارات')
        if len(set(q['o'])) != len(q['o']) or len(q['o']) < 2: errs.append(f'{q["id"]}: خيارات مكررة أو أقل من خيارين')
    if q['id'] in ids: errs.append(f'{q["id"]}: معرّف مكرر')
    ids.add(q['id'])

def add(sn, q, L):
    k = key(q)
    if k in seen: L['auto'][q['src']] = seen[k]; return
    seen[k] = q['id']; check(q); out[sn].append(q); L['added'] += 1

# ---------- الدفعة ١ (ملف مصحَّح كامل) ----------
B = json.load(open(os.path.join(BD, 'batch-01.json'), encoding='utf8'))
raw = json.load(open(os.path.join(BD, B['raw']), encoding='utf8'))
raw_ids = [e['id'] for s in raw['stages'] for e in s['exercises']]
L = log[1] = NEWLOG(); L['recv'] = len(raw_ids); L['skip'] = dict(B.get('skip', {}))
got = {e['id'] for e in B['exercises']} | set(B.get('skip', {}))
for i in raw_ids:
    if i not in got: errs.append(f'دفعة 1: {i} غير موجود في المصحَّح ولا في skip')
for e in B['exercises']:
    q = {'id': f'ARB01-{e["id"]}', 'src': e['id'], 't': e['t'], 'a': e['a'], 'o': e['o'], 'e': e.get('e', ''), 'h': e.get('h', ''), 'd': LEVEL[e['stage']], 'ty': 'ترتيب' if e.get('m') == 'order' else 'اختيار من متعدد'}
    for k in ('m', 'seq', 'p'):
        if k in e: q[k] = e[k]
    if SPELL.search(q['t']) and q.get('m') != 'order': q['raw'] = 1
    if e.get('fix'): L['fix'][e['id']] = e['fix']
    add(e['stage'], q, L)

# ---------- الدفعات ٢–٥٠ (ملفات خام + تصحيحات) ----------
FX = json.load(open(os.path.join(BD, 'fixes.json'), encoding='utf8'))
EXP = json.load(open(os.path.join(BD, 'explain.json'), encoding='utf8'))['e']  # شرح «لماذا» لأسئلة البلاغة
rows, over, b = [], {}, 0
for f in sorted(glob.glob(os.path.join(BD, 'batches-*.raw.txt'))):
    for ln in open(f, encoding='utf8'):
        ln = ln.rstrip('\n'); m = re.match(r'# batch (\d+)', ln)
        if m: b = int(m.group(1)); continue
        if not ln.strip() or ln.startswith('#'): continue
        own = ln.startswith('! '); p = [x.strip() for x in (ln[2:] if own else ln).split(' | ')]
        e = {'b': b, 'id': p[0], 'ty': p[1], 'topic': p[2], 't': p[3], 'o': [x.strip() for x in p[4].split(' ; ')], 'a': p[5], 'p': p[6] if len(p) > 6 else ''}
        if own:  # «! 3:s7_e10» = تصحيح لمعرّف الدفعة ٣ تحديدًا (حين يتكرر المعرّف بين دفعتين)
            ok = e['id']; e['id'] = ok.split(':')[-1]; over[ok] = (b, e)
        else: rows.append(e)
from collections import Counter
DUP = {i for i, c in Counter(e['id'] for e in rows).items() if c > 1}  # معرّف مكرر بين دفعتين (s1_e10 في الدفعة ٣ والنسخة الكاملة للدفعة ٢)
K = lambda e: f"{e['b']}:{e['id']}" if e['id'] in DUP else e['id']  # فيُكتب التصحيح له بصيغة «رقم الدفعة:المعرّف»
known = {K(e) for e in rows}
for i in list(FX['fix']) + list(FX['skip']) + list(over) + list(EXP):
    if i not in known: errs.append(f'تصحيح لمعرّف غير موجود: {i}')
for e in rows:
    n = e['b']; L = log.setdefault(n, NEWLOG()); L['recv'] += 1
    rk = K(e)
    if rk in over:
        ob, oe = over[rk]; log.setdefault(ob, NEWLOG())['own'].append(e['id'])
        e = {**oe, 'b': n}
    sn = int(e['id'][1]); rk = K(e); fx = FX['fix'].get(rk, {})
    if fx.get('stage'): sn = fx['stage']  # نقل السؤال إلى مرحلة أنسب لعمره (قرار صاحب المشروع)؛ المعرّف لا يتغيّر
    q = {'id': f'ARB{n:02d}-{e["id"]}', 'src': e['id'], 't': e['t'], 'a': e['a'], 'o': e['o'], 'e': EXP.get(rk, ''), 'h': '', 'd': LEVEL[sn], 'ty': 'اختيار من متعدد', 'topic': e['topic']}
    if e['p']: q['p'] = e['p']
    if e['ty'] == 'order' or fx.get('order'):
        o = fx.get('o', e['o']); a = fx.get('a', e['a'])
        import itertools  # البطاقة قد تكون أكثر من كلمة («في الماءِ»): أول ترتيب يطابق الجواب
        seq = next((list(pr) for pr in itertools.permutations(range(len(o))) if ' '.join(o[i] for i in pr) == a), [-1])
        q.update({'m': 'order', 'o': o, 'a': a, 'seq': seq, 'ty': 'ترتيب', 't': ORDER_Q[fx.get('order', 'v')]})
    elif e['ty'] == 'tf' or fx.get('m') == 'tf':
        q.update({'t': 'صَحِيحٌ أَمْ خَطَأٌ: ' + e['t'], 'o': TF, 'a': TF[0] if e['a'] == 'true' else TF[1], 'ty': 'صح أو خطأ'})
    elif e['ty'] == 'match' or fx.get('m') == 'match':
        q.update({'m': 'match', 'pr': fx['pr'], 'a': fx['a'], 'ty': 'توصيل'}); q.pop('o', None)
    else:
        for k in ('t', 'o', 'a'):
            if k in fx: q[k] = fx[k]
        if SPELL.search(q['t']): q['raw'] = 1
    if fx.get('why'): L['fix'][e['id']] = fx['why']
    elif fx.get('order'): L['fix'][e['id']] = ORDER_WHY
    if fx.get('fmt'): L['fmt'][e['id']] = fx['fmt']
    if rk in FX['skip']:
        L['skip'][e['id']] = FX['skip'][rk]
        seen.setdefault(key(q), q['id'])  # نسخ لاحقة من المكرر تُحذف أيضًا
        continue
    add(sn, q, L)

# ---------- دروس من ١٠ أسئلة لكل مرحلة ----------
for sn, qs in out.items():
    for i in range(0, len(qs), PER):
        part = qs[i:i + PER]
        st[STAGE_TO_BANK[sn]]['lessons'].append({'name': f'تَمَارِينُ مُتَنَوِّعَةٌ ({ad(i // PER + 1)})', 'domain': 'تمارين متنوعة', 'batch': int(part[0]['id'][3:5]), 'q': part})

if errs:
    print('\n'.join('✗ ' + e for e in errs)); sys.exit(1)
txt = json.dumps(bank, ensure_ascii=False, separators=(',', ':'))
if '--check' in sys.argv:  # npm test: البنك المنشور يطابق الدفعات المصحَّحة
    if open(BANK, encoding='utf8').read() != txt: print('✗ data/ar-bank.json لا يطابق الدفعات: شغّل python3 tools/bank/add_ar_batches.py'); sys.exit(1)
    print('✓ دفعات تمارين العربية سليمة ومطابقة للبنك (' + str(len(log)) + ' دفعة)'); sys.exit(0)
open(BANK, 'w', encoding='utf8').write(txt)
md = ['# سجل دفعات تمارين العربية', '', 'يُحدَّث آليًا بـ `python3 tools/bank/add_ar_batches.py`. «مكرر» = موجود في البنك أو في دفعة سابقة بالسؤال والجواب نفسيهما (حرفيًا: آليًا، أو في المعنى: بالمراجعة).', '',
      '| الدفعة | المستلم | المضاف | مكرر حرفيًا | مكرر في المعنى | أخطاء صُحِّحت | تصحيح صاحب المشروع |', '|---|---|---|---|---|---|---|']
T = [0] * 6
for n in sorted(log):
    L = log[n]; r = [L['recv'], L['added'], len(L['auto']), len(L['skip']), len(L['fix']), len(L['own'])]; T = [a + c for a, c in zip(T, r)]
    md.append(f'| {n} | ' + ' | '.join(map(str, r)) + ' |')
md.append('| **المجموع** | ' + ' | '.join(f'**{x}**' for x in T) + ' |')
for title, field in (('الأخطاء المصحَّحة', 'fix'), ('تحويل صيغة (ليس خطأ)', 'fmt'), ('مكرر في المعنى (لم يُضف)', 'skip')):
    md += ['', '## ' + title, '']
    for n in sorted(log):
        for i, why in log[n][field].items(): md.append(f'- الدفعة {n} · `{i}`: {why}')
md += ['', '## مكرر حرفيًا (لم يُضف، آليًا)', '']
for n in sorted(log):
    for i, w in log[n]['auto'].items(): md.append(f'- الدفعة {n} · `{i}` = `{w}`')
open(os.path.join(BD, 'LOG.md'), 'w', encoding='utf8').write('\n'.join(md) + '\n')
tot = sum(len(l['q']) for s in st for l in s['lessons'])
print('✓ دفعات:', len(log), '· مستلم', T[0], '· مضاف', T[1], '· مكرر حرفيًا', T[2], '· مكرر في المعنى', T[3], '· أخطاء صُحِّحت', T[4], '· أسئلة البنك:', tot)
