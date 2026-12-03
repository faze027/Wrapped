import json,sys,re,statistics,datetime as dt
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('full_chat.json',encoding='utf-8'))
M=[m for m in M if m[1].startswith('2026')]
T=lambda s: dt.datetime.strptime(s,'%Y-%m-%d %H:%M:%S')
# bursts: consecutive messages by the same person
B=[]
for m in M:
    if B and B[-1]['who']==m[0]: B[-1]['msgs'].append(m)
    else: B.append({'who':m[0],'msgs':[m]})
# reply wait: from the FIRST message of a burst to the first message of the other person's next burst. No cap.
W={'F':[],'L':[]}
for a,b in zip(B,B[1:]):
    W[b['who']].append(((T(b['msgs'][0][1])-T(a['msgs'][0][1])).total_seconds(),a['msgs'][0][1],b['msgs'][0][1]))
for p in 'FL':
    v=[x[0] for x in W[p]]
    print(p,'n',len(v),'mean min',round(statistics.mean(v)/60,1),'median min',round(statistics.median(v)/60,1),
      'over1h',sum(x>3600 for x in v),'over6h',sum(x>6*3600 for x in v),'over1d',sum(x>86400 for x in v),
      'total days waiting',round(sum(v)/86400,1),'longest h',round(max(v)/3600,1),max(W[p])[1:])
# funniest
LAUGH=re.compile(r'(😂|🤣|💀|😭|\bl+o+l+\b|\blmf?ao+\b|\bha(ha)+h?\b|\bhehe|\bdying\b|\bim dead\b)',re.I)
JOKE=re.compile(r'(😝|😛|😜|🤪|🤓|🙃|😂|💀|🤡|\blol\b|\blmao\b|\bjk\b|\bhaha|\bjoking\b|\bkidding\b)',re.I)
isv=lambda m:'AUDIO' in m[3]
ismeme=lambda m:any(k in m[3] for k in ('PHOTO','STICKER','GIF','VIDEO'))
res={'F':dict(joke_bursts=0,voice_after_joke=0,text_laugh=0),'L':dict(joke_bursts=0,voice_after_joke=0,text_laugh=0)}
for a,b in zip(B,B[1:]):
    joke=any(ismeme(m) or (not m[3] and JOKE.search(m[2])) for m in a['msgs'])
    r=res[a['who']]
    first=b['msgs'][:3]
    laughed_text=any(not m[3] and LAUGH.search(m[2]) for m in first)
    if laughed_text: r['text_laugh']+=1
    if joke:
        r['joke_bursts']+=1
        if not laughed_text and isv(b['msgs'][0]): r['voice_after_joke']+=1
for p in 'FL': res[p]['total']=res[p]['text_laugh']+res[p]['voice_after_joke']
print(res)
