import re, json, sys
sys.stdout.reconfigure(encoding='utf-8')
src = sys.argv[1]
txt = open(src + '/_chat.txt', encoding='utf-8').read().replace('\u200e', '')
pat = re.compile(r'^\[(\d{4}-\d\d-\d\d), (\d{1,2}):(\d\d):(\d\d)\s?([AP]M)\] ([^:]+): ', re.M)
ms = list(pat.finditer(txt)); out = []
for i, m in enumerate(ms):
    body = txt[m.end(): ms[i+1].start() if i+1 < len(ms) else len(txt)].strip()
    h = int(m[2]) % 12 + (12 if m[5] == 'PM' else 0)
    who = 'L' if m[6].startswith('Leona') else 'F'
    att = re.search(r'<attached: ([^>]+)>', body)
    out.append([who, f'{m[1]} {h:02d}:{m[3]}:{m[4]}', body, att[1] if att else ''])
json.dump(out, open('full_chat.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), out[0][1], out[-1][1])
