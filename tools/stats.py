import json,sys,re,os,collections,statistics,datetime as dt
sys.stdout.reconfigure(encoding='utf-8')
SRC=sys.argv[1]
M=json.load(open('full_chat.json',encoding='utf-8'))
M=[m for m in M if m[1].startswith('2026')]
T=lambda s: dt.datetime.strptime(s,'%Y-%m-%d %H:%M:%S')
P=('F','L')
R={}
R['range']=[M[0][1],M[-1][1]]
cnt=collections.Counter(m[0] for m in M); R['msgs']=dict(cnt)
kind=lambda m: (re.search(r'-(PHOTO|AUDIO|VIDEO|STICKER|GIF|DOCUMENT)-',m[3]) or [None,'TEXT'])[1] if m[3] else 'TEXT'
kc=collections.Counter((m[0],kind(m)) for m in M); R['kinds']={f'{a}_{b}':c for (a,b),c in kc.items()}
# words
txt=[m for m in M if not m[3]]
R['words']={p:sum(len(m[2].split()) for m in txt if m[0]==p) for p in P}
# reply times
rt={p:[] for p in P}
for a,b in zip(M,M[1:]):
    if a[0]!=b[0]:
        g=(T(b[1])-T(a[1])).total_seconds()
        if g<12*3600: rt[b[0]].append(g)
R['reply_median_s']={p:statistics.median(v) for p,v in rt.items()}
R['reply_mean_s']={p:statistics.mean(v) for p,v in rt.items()}
R['reply_under_1min_pct']={p:round(100*sum(x<60 for x in v)/len(v)) for p,v in rt.items()}
# laughs: other person's laugh within next 3 msgs credited to the person who spoke
LAUGH=re.compile(r'(😂|🤣|💀|\bl+o+l+\b|\blmf?ao+\b|\bha(ha)+h?\b|\bhehe|\bdying\b|\bim dead\b|😭)',re.I)
laughs={p:0 for p in P}
for i,m in enumerate(M):
    if not m[3] and LAUGH.search(m[2]):
        j=i-1
        while j>=0 and M[j][0]==m[0]: j-=1
        if j>=0: laughs[M[j][0]]+=1
R['laughs_caused']=laughs
R['laughs_sent']={p:sum(1 for m in M if m[0]==p and not m[3] and LAUGH.search(m[2])) for p in P}
MEAN=re.compile(r'(\bstupid\b|\bidiot|\bbitch|\bshut up\b|\bhate you\b|\bdumb\b|🖕|\bloser\b|\bfuck (you|off)\b|\bannoying\b|\bugly\b|\bclown\b|🤡|\bshush\b|\bstfu\b|\bweirdo\b|\bblock(ed)? you\b|\bkys\b|\bdisgusting\b|\bgo away\b)',re.I)
R['mean']={p:sum(len(MEAN.findall(m[2])) for m in M if m[0]==p and not m[3]) for p in P}
meanw=collections.Counter((m[0],x[0].lower()) for m in M if not m[3] for x in MEAN.findall(m[2]))
R['mean_top']={p:[(w,c) for (q,w),c in meanw.most_common() if q==p][:6] for p in P}
R['sorry']={p:sum(bool(re.search(r'\bsorry\b',m[2],re.I)) for m in M if m[0]==p) for p in P}
R['loveyou']={p:sum(bool(re.search(r'\blove (you|u|ya)\b|\bily\b',m[2],re.I)) for m in M if m[0]==p) for p in P}
R['yap']={p:sum(1 for m in M if m[0]==p and re.search(r'yap',m[2],re.I)) for p in P}
# late night 0-5
R['latenight']={p:sum(1 for m in M if m[0]==p and T(m[1]).hour<5) for p in P}
hours=collections.Counter(T(m[1]).hour for m in M); R['top_hour']=hours.most_common(3)
days=collections.Counter(m[1][:10] for m in M); R['top_days']=days.most_common(5)
months=collections.Counter(m[1][:7] for m in M); R['months']=sorted(months.items())
R['active_days']=len(days)
wd=collections.Counter(T(m[1]).strftime('%A') for m in M); R['weekday']=wd.most_common(7)
# emojis
EM=re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF]')
for p in P:
    R['emoji_'+p]=collections.Counter(e for m in M if m[0]==p for e in EM.findall(m[2])).most_common(8)
# top words
STOP=set('the a an i you to and it is of in that my me for on was so be this just but im i\'m its it\'s are have not do at with what like your if no yes ok okay we he she they all can how u lol oh will about from or did dont don\'t get know too one up there go out am haha then when why ya yeah ye why been more got also even ur really would was were by as had who'.split())
for p in P:
    R['words_'+p]=collections.Counter(w for m in txt if m[0]==p for w in re.findall(r"[a-zA-Z']+",m[2].lower()) if w not in STOP and len(w)>2).most_common(25)
# longest msg
lm={p:max((m for m in txt if m[0]==p),key=lambda m:len(m[2])) for p in P}
R['longest_msg_chars']={p:[len(lm[p][2]),lm[p][1]] for p in P}
# longest streak of consecutive msgs
best={p:(0,'') for p in P}; cur=0
for i,m in enumerate(M):
    cur = cur+1 if i and M[i-1][0]==m[0] else 1
    if cur>best[m[0]][0]: best[m[0]]=(cur,m[1])
R['streak']=best
# double texting starts: who starts convo after 6h silence
st={p:0 for p in P}
for a,b in zip(M,M[1:]):
    if (T(b[1])-T(a[1])).total_seconds()>6*3600: st[b[0]]+=1
R['starts']=st
# voice note durations from ogg
def dur(fn):
    p=os.path.join(SRC,fn)
    try:
        d=open(p,'rb').read()
        i=d.rfind(b'OggS')
        g=int.from_bytes(d[i+6:i+14],'little')
        return g/48000
    except Exception: return 0
vd={p:[] for p in P}
for m in M:
    if 'AUDIO' in m[3] and m[3].endswith('.opus'): vd[m[0]].append((dur(m[3]),m[1],m[3]))
R['voice_total_min']={p:round(sum(x[0] for x in v)/60) for p,v in vd.items()}
R['voice_count']={p:len(v) for p,v in vd.items()}
R['voice_longest']={p:max(v) for p,v in vd.items()}
# voice-note streaks
vs={p:(0,'') for p in P}; cur=0
for i,m in enumerate(M):
    isv='AUDIO' in m[3]
    cur = cur+1 if isv and i and M[i-1][0]==m[0] and 'AUDIO' in M[i-1][3] else (1 if isv else 0)
    if isv and cur>vs[m[0]][0]: vs[m[0]]=(cur,m[1])
R['voice_streak']=vs
json.dump(R,open('stats.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(json.dumps(R,ensure_ascii=False,indent=0)[:9000])
