#!/usr/bin/env python3
"""Apply data/rivian.json to the site's HTML.

Visible values live in <span data-r="KEY">...</span> and are rewritten in place.
Values inside <script> blocks (FAQ schema, picker text) can't hold spans, so for
any key whose value changed since the last run, the old text is replaced with the
new text inside scripts. The last-applied values are kept in data/.applied.json.

Run from the repo root:  python3 scripts/apply_data.py
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data', 'rivian.json')
APPLIED = os.path.join(ROOT, 'data', '.applied.json')

def money(s):
    return int(re.sub(r'[^\d]', '', s))

def fmt_money(n):
    return '${:,}'.format(n)

def load_values():
    d = json.load(open(DATA))
    vals = {}
    vals['meta.checked'] = d['meta']['checked']
    for k, v in d['prices'].items():
        vals[k] = v
    for k, v in d['availability'].items():
        vals['avail.' + k] = v
    for k, expr in d['derived'].items():
        m = re.fullmatch(r'\s*([\w.]+)\s*([+-])\s*([\w.]+)\s*', expr)
        if not m:
            sys.exit(f'Bad derived formula for {k}: {expr}')
        a, op, b = money(d['prices'][m.group(1)]), m.group(2), money(d['prices'][m.group(3)])
        vals[k] = fmt_money(a + b if op == '+' else a - b)
    return vals

SPAN = re.compile(r'(<span data-r="([\w.]+)">)(.*?)(</span>)', re.S)
SCRIPT = re.compile(r'(<script\b[^>]*>)(.*?)(</script>)', re.S)

def main():
    vals = load_values()
    old = json.load(open(APPLIED)) if os.path.exists(APPLIED) else {}
    changed = {k: (old[k], v) for k, v in vals.items() if k in old and old[k] != v}
    unknown, touched = set(), []
    for path in sorted(glob.glob(os.path.join(ROOT, '**', '*.html'), recursive=True)):
        src = open(path, encoding='utf-8').read()
        def span_sub(m):
            key = m.group(2)
            if key not in vals:
                unknown.add(key); return m.group(0)
            return m.group(1) + vals[key] + m.group(4)
        out = SPAN.sub(span_sub, src)
        if changed:
            def script_sub(m):
                body = m.group(2)
                for k, (o, n) in changed.items():
                    if k == 'meta.checked' or len(o) < 4:
                        continue
                    body = body.replace(o, n)
                    # Plain numbers in code (e.g. compare page: price: 57990). Prices >= $10,000 only,
                    # so small numbers like timeouts are never touched.
                    if o.startswith('$') and n.startswith('$') and money(o) >= 10000:
                        body = re.sub(r'\b%d\b' % money(o), str(money(n)), body)
                return m.group(1) + body + m.group(3)
            out = SCRIPT.sub(script_sub, out)
        if out != src:
            open(path, 'w', encoding='utf-8').write(out)
            touched.append(os.path.relpath(path, ROOT))
    json.dump(vals, open(APPLIED, 'w'), indent=2, sort_keys=True)
    if unknown:
        print('WARNING: unknown keys in pages:', ', '.join(sorted(unknown)))
    print('Changed values:', ', '.join(f'{k}: {o} -> {n}' for k, (o, n) in changed.items()) or 'none')
    print('Pages updated:', ', '.join(touched) or 'none')

if __name__ == '__main__':
    main()
