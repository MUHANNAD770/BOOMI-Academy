# add_en_batches.py — يضيف دفعات تمارين الإنجليزية الجديدة (en_s<المرحلة>_e<الرقم>) المراجَعة إلى data/en-bank.json.
#  • الدفعات كما أُرسلت: tools/bank/en-batches/batches-*.raw.txt (سطر لكل تمرين) + fixes.json (التصحيحات وما لم يُضف ولماذا).
#  • البنك القديم (EN-xxxx) يبنيه build_en.py ولا يُمسّ؛ بعد تشغيل build_en.py شغّل هذه الأداة مرة أخرى.
#  • كل تشغيل يعيد بناء دروس الدفعات من جديد (لا تكرار ولا فقدان)، ويحذف آليًا المكرر حرفيًا (السؤال والجواب نفسهما)، ويرفض:
#    جوابًا ليس ضمن الخيارات، خيارات مكررة، ترتيبًا لا يطابق الجواب، معرّفًا مكررًا أو بصيغة خاطئة.
#  • المعرّف في البنك: ENB<رقم الدفعة>-<المعرّف الأصلي> (مثل ENB02-en_s3_e009)؛ المعرّف الأصلي في الحقل src.
#  • المراحل: stage_1..7 ← مراحل البنك 3..9 (تظهر في مراحل الأكاديمية الإنجليزية السبع، src/curriculum/bank.js)؛ دروس من ١٠ أسئلة.
#  • تحويل الصيغة: «(ترجمة عربية)» في آخر السؤال ← tr، و«Read: …» ← نص قراءة p، والرمز التعبيري ← صورة img، وسؤال «اختر الحرف الذي تسمعه» ← au (يُسمع ولا يُكتب).
#  الاستعمال: python3 tools/bank/add_en_batches.py        (--check: فحص فقط، يستعمله npm test)
import json, os, re, glob, sys
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(R))
BANK = os.path.join(ROOT, 'data', 'en-bank.json'); BD = os.path.join(R, 'en-batches')
FIRST = 3  # stage_1 ← مرحلة البنك 3
STAGES = [('تمارين المرحلة الأولى', '٣–٤ سنوات'), ('تمارين الحروف والأصوات', '٥–٦ سنوات'), ('تمارين القراءة والكتابة', '٧–٨ سنوات'),
          ('تمارين تطوير المهارات', '٩–١٠ سنوات'), ('تمارين الإتقان', '١١–١٢ سنة'), ('تمارين المرحلة المتوسطة', '١٣–١٥ سنة'), ('تمارين المرحلة المتقدمة', '١٦–١٨ سنة')]
LEVEL = {1: 'easy', 2: 'easy', 3: 'easy', 4: 'medium', 5: 'medium', 6: 'hard', 7: 'hard'}
PER = 10
AD = '٠١٢٣٤٥٦٧٨٩'; ad = lambda n: ''.join(AD[int(c)] for c in str(n))
EMO = re.compile('[\U0001F300-\U0001FAFF☀-➿]️?')
AR = re.compile('[؀-ۿ]')
norm = lambda s: re.sub(r'[^a-z0-9ء-ي]', '', (s or '').lower())
NEWLOG = lambda: {'recv': 0, 'added': 0, 'skip': {}, 'auto': {}, 'fix': {}, 'fmt': {}}

bank = json.load(open(BANK, encoding='utf8'))
st = bank['stages']
for s in st: s['lessons'] = [l for l in s['lessons'] if 'batch' not in l]
while len(st) < FIRST + 7: st.append({'name': '', 'level': '', 'lessons': []})
for k, (n, g) in enumerate(STAGES): st[FIRST + k].update({'name': n, 'level': g})
seen = {}
def key(q): return norm(q['t'] + (q.get('p') or '') + (q.get('au') or '')) + '|' + norm(q['a'])
for s in st:
    for l in s['lessons']:
        for q in l['q']: seen[key(q)] = q['id']
ids = {q['id'] for s in st for l in s['lessons'] for q in l['q']}
errs = []; log = {}; out = {k: [] for k in range(1, 8)}

def check(q):
    if q.get('m') == 'order':
        end = q['a'][-1] if q['a'][-1] in '?.!' else ''
        if sorted(q['seq']) != list(range(len(q['o']))) or ' '.join(q['o'][i] for i in q['seq']) + end != q['a']:
            errs.append(f'{q["id"]}: ترتيب البطاقات لا يطابق الجواب')
    else:
        if q['a'] not in q['o']: errs.append(f'{q["id"]}: الجواب ليس ضمن الخيارات')
        if len(set(x.lower() for x in q['o'])) != len(q['o']) or len(q['o']) < 2: errs.append(f'{q["id"]}: خيارات مكررة أو أقل من خيارين')
    if q['id'] in ids: errs.append(f'{q["id"]}: معرّف مكرر')
    ids.add(q['id'])

def seq_of(o, w):  # البطاقة المكررة (she … she) تأخذ أول نسخة لم تُستعمل
    used, out = set(), []
    for x in w:
        i = next((k for k, t in enumerate(o) if t == x and k not in used), -1); used.add(i); out.append(i)
    return out

FX = json.load(open(os.path.join(BD, 'fixes.json'), encoding='utf8'))
rows, b, raw_ids = [], 0, set()
for f in sorted(glob.glob(os.path.join(BD, 'batches-*.raw.txt'))):
    for ln in open(f, encoding='utf8'):
        ln = ln.rstrip('\n'); m = re.match(r'# batch (\d+)', ln)
        if m: b = int(m.group(1)); continue
        if not ln.strip() or ln.startswith('#'): continue
        p = [x.strip() for x in ln.split(' | ')]
        if len(p) != 7: errs.append(f'سطر غير مكتمل: {ln[:60]}'); continue
        e = {'b': b, 'id': p[0], 'ty': p[1], 'topic': p[2], 't': p[3], 'o': [x.strip() for x in p[4].split(' ; ')], 'a': p[5], 'pt': int(p[6])}
        if not re.fullmatch(r'en_s[1-7]_e\d{3}', e['id']): errs.append(f'{e["id"]}: معرّف بصيغة غير متوقعة')
        if e['id'] in raw_ids: errs.append(f'{e["id"]}: معرّف مكرر في الدفعات')
        raw_ids.add(e['id']); rows.append(e)
for i in list(FX['fix']) + list(FX['skip']):
    if i not in raw_ids: errs.append(f'تصحيح لمعرّف غير موجود: {i}')

for e in rows:
    n = e['b']; L = log.setdefault(n, NEWLOG()); L['recv'] += 1
    sn = int(e['id'][4]); fx = FX['fix'].get(e['id'], {})
    t = fx.get('t', e['t']); fmt = []
    q = {'id': f'ENB{n:02d}-{e["id"]}', 'src': e['id'], 'topic': fx.get('topic', e['topic']), 'd': LEVEL[sn], 'pt': e['pt'], 'e': fx.get('e', ''), 'ty': 'multiple_choice'}
    em = EMO.findall(t)
    if em: q['img'] = em[0]; t = EMO.sub('', t).replace(' :', ':'); fmt.append('الرمز التعبيري صار صورة')
    m = re.match(r'^(.*?)\s*\(([^()]*[؀-ۿ][^()]*)\)\s*$', t)
    if m and not AR.search(m.group(1)): t, q['tr'] = m.group(1), m.group(2); fmt.append('الترجمة العربية تظهر تحت السؤال')
    m = re.match(r'^Read:\s*(.*[.!])\s+([^.!]*\?)$', t)
    if m: q['p'], t = m.group(1), m.group(2); fmt.append('نص القراءة منفصل عن السؤال')
    if 'au' in fx: q['au'] = fx['au']
    q['t'] = re.sub(r'\s+', ' ', t).strip()
    if e['ty'] == 'order':
        toks = fx.get('o', e['o']); want = fx.get('seq_words', [x.strip() for x in e['a'].split(' ; ')])
        punct = ''.join(x for x in want if x in '?.!')
        o = [x for x in toks if x not in '?.!']; w = [x for x in want if x not in '?.!']
        if sorted(o) != sorted(w): errs.append(f'{e["id"]}: كلمات الترتيب لا تطابق الخيارات')
        q.update({'m': 'order', 'ty': 'ordering', 'o': o, 'seq': seq_of(o, w), 'a': ' '.join(w) + punct})
        if punct: fmt.append('علامة الاستفهام في آخر الجملة لا بطاقة مستقلة')
    else:
        q.update({'m': 'mc', 'o': fx.get('o', e['o']), 'a': fx.get('a', e['a'])})
    if fx.get('alt'): q['alt'] = fx['alt']
    if fx.get('why'): L['fix'][e['id']] = fx['why']
    if fmt: L['fmt'][e['id']] = '، '.join(fmt)
    if e['id'] in FX['skip']:
        L['skip'][e['id']] = FX['skip'][e['id']]; seen.setdefault(key(q), q['id']); continue
    k = key(q)
    if k in seen: L['auto'][e['id']] = seen[k]; continue
    seen[k] = q['id']; check(q); out[sn].append(q); L['added'] += 1

for sn, qs in out.items():
    for i in range(0, len(qs), PER):
        part = qs[i:i + PER]
        tops = list(dict.fromkeys(q['topic'] for q in part))
        st[FIRST + sn - 1]['lessons'].append({'name': f'تمارين متنوعة {ad(i // PER + 1)}', 'en': ' • '.join(tops[:4]) + (' …' if len(tops) > 4 else ''), 'ic': '🧩', 'batch': int(part[0]['id'][3:5]), 'q': part})

if errs:
    print('\n'.join('✗ ' + e for e in errs)); sys.exit(1)
txt = json.dumps(bank, ensure_ascii=False, separators=(',', ':'))
if '--check' in sys.argv:
    if open(BANK, encoding='utf8').read() != txt: print('✗ data/en-bank.json لا يطابق دفعات الإنجليزية: شغّل python3 tools/bank/add_en_batches.py'); sys.exit(1)
    print('✓ دفعات تمارين الإنجليزية سليمة ومطابقة للبنك (' + str(len(log)) + ' دفعة)'); sys.exit(0)
open(BANK, 'w', encoding='utf8').write(txt)
md = ['# سجل دفعات تمارين الإنجليزية', '', 'يُحدَّث آليًا بـ `python3 tools/bank/add_en_batches.py`. «مكرر» = موجود في البنك أو في دفعة سابقة (حرفيًا: آليًا، أو في المعنى: بالمراجعة).', '',
      '| الدفعة | المستلم | المضاف | مكرر حرفيًا | مكرر في المعنى | أخطاء صُحِّحت |', '|---|---|---|---|---|---|']
T = [0] * 5
for n in sorted(log):
    L = log[n]; r = [L['recv'], L['added'], len(L['auto']), len(L['skip']), len(L['fix'])]; T = [a + c for a, c in zip(T, r)]
    md.append(f'| {n} | ' + ' | '.join(map(str, r)) + ' |')
md.append('| **المجموع** | ' + ' | '.join(f'**{x}**' for x in T) + ' |')
for title, field in (('الأخطاء المصحَّحة', 'fix'), ('مكرر في المعنى (لم يُضف)', 'skip'), ('مكرر حرفيًا (لم يُضف، آليًا)', 'auto'), ('تحويل صيغة (ليس خطأ)', 'fmt')):
    md += ['', '## ' + title, '']
    for n in sorted(log):
        for i, why in log[n][field].items(): md.append(f'- الدفعة {n} · `{i}`: {why if field != "auto" else "= `" + why + "`"}')
open(os.path.join(BD, 'LOG.md'), 'w', encoding='utf8').write('\n'.join(md) + '\n')
total = sum(len(l['q']) for s in st for l in s['lessons'])
print(f'✓ دفعات: {len(log)} · مستلم {T[0]} · مضاف {T[1]} · مكرر حرفيًا {T[2]} · مكرر في المعنى {T[3]} · أخطاء صُحِّحت {T[4]} · أسئلة البنك: {total}')
