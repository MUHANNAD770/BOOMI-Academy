#!/usr/bin/env python3
"""تدقيق آلي لبنكَي التمارين (العربية والإنجليزية): البنية، المعرّفات، الإجابة بين الخيارات، الخيارات المكررة،
الأسئلة المكررة بعد التطبيع، الحقول الفارغة. ويُخرج نسخة مضغوطة من كل سؤال للمراجعة اليدوية.
الاستعمال: python3 tools/audit/audit.py   ← يكتب tools/audit/auto-<lang>.json و tools/audit/dump-<lang>.txt"""
import json, os, re, collections
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'tools', 'audit')
DIA = re.compile(r'[ً-ْٰـ]')
def norm(s):
    s = DIA.sub('', str(s or '')).lower()
    s = re.sub(r'[\s.,،؛;:؟?!«»"\'()\-_…]', '', s)
    return s.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ة', 'ه').replace('ى', 'ي')

for lang in ('ar', 'en'):
    d = json.load(open(os.path.join(ROOT, 'data', f'{lang}-bank.json'), encoding='utf8'))
    rows, issues = [], collections.defaultdict(list)
    for si, s in enumerate(d['stages']):
        for li, l in enumerate(s['lessons']):
            for q in l['q']:
                rows.append((si, li, l.get('batch'), q))
    ids = collections.Counter(q['id'] for *_, q in rows)
    for i, c in ids.items():
        if c > 1: issues['معرّف مكرر'].append(i)
    seen = {}
    for si, li, b, q in rows:
        i = q['id']
        for k in ('id', 't', 'a'):
            if not str(q.get(k) or '').strip(): issues[f'حقل فارغ: {k}'].append(i)
        o = q.get('o') or []
        if q.get('m') == 'order':
            if sorted(q['a'].split()) != sorted(sum((x.split() for x in o), [])) and o: pass
        elif o:
            if q['a'] not in o: issues['الإجابة ليست بين الخيارات حرفيًّا'].append(i)
            no = [norm(x) for x in o]
            if len(set(o)) != len(o): issues['خيارات مكررة حرفيًّا'].append(i)
            elif len(set(no)) != len(no): issues['خياران متطابقان بعد حذف التشكيل'].append(i)
            if len(o) < 2: issues['أقل من خيارين'].append(i)
        else:
            if q.get('m') not in ('order', 'match', 'write', 'type'): issues['بلا خيارات'].append(i)
        k = norm(q['t'] + (q.get('p') or '')) + '|' + norm(q['a'])
        if k in seen: issues['سؤال مكرر (النص والإجابة بعد التطبيع)'].append(f'{i} = {seen[k]}')
        else: seen[k] = i
    json.dump({'total': len(rows), 'issues': issues}, open(os.path.join(OUT, f'auto-{lang}.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, f'dump-{lang}.txt'), 'w', encoding='utf8') as f:
        for si, li, b, q in rows:
            o = ' ; '.join(q.get('o') or [])
            f.write(f"{si}|{q['id']}|{q.get('topic') or ''}|{q['t']}{(' «' + q['p'] + '»') if q.get('p') else ''}|{o}|=> {q['a']}" + (f"|m={q['m']}" if q.get('m') else '') + '\n')
    print(lang, len(rows), {k: len(v) for k, v in issues.items()})
