import json,sys,re,collections,datetime as dt
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('full_chat.json',encoding='utf-8'))
M=[m for m in M if m[1].startswith('2026')]
T=lambda s: dt.datetime.strptime(s,'%Y-%m-%d %H:%M:%S')
P='FL'
def c(rx,fl=re.I): r=re.compile(rx,fl); return {p:sum(1 for m in M if m[0]==p and r.search(m[2])) for p in P}
print('call lines', collections.Counter(m[2][:40] for m in M if re.search(r'call',m[2],re.I) and len(m[2])<40).most_common(8))
print('deleted',c(r'This message was deleted|You deleted this message'))
print('edited',c(r'<This message was edited>'))
print('goodmorning',c(r'\bgood ?morning\b|\bgm\b|\bmirmengjes'))
print('goodnight',c(r'\bgood ?night\b|\bgn\b|\bnatën|\bnaten e mire|\bsleep well'))
print('missyou',c(r'\bmiss (you|u)\b'))
print('questions',{p:sum(m[2].count('?') for m in M if m[0]==p) for p in P})
caps=re.compile(r'^[^a-z]*[A-Z]{3,}[^a-z]*$')
print('allcaps',{p:sum(1 for m in M if m[0]==p and not m[3] and caps.match(m[2]) and len(m[2])>=6) for p in P})
print('shpirt',c(r'shpirt'),'habibi',c(r'habib'),'brother',c(r'\bbrother\b'),'bestie',c(r'bestie'))
print('thank',c(r'\bthank'),'proud',c(r'\bproud\b'),'hate you',c(r'hate (you|u)'))
print('hahaha longest',max((m for m in M if not m[3]),key=lambda m:len(max(re.findall(r'(?:[hH][aA]){2,}[hH]?',m[2]) or [''],key=len)))[:3])
# names
names=collections.Counter(w for m in M if not m[3] for w in re.findall(r"\b[A-Z][a-z]{2,}\b",m[2]))
print('names',[x for x in names.most_common(80)])
# day streak
days=sorted(set(m[1][:10] for m in M)); best=cur=1; bs=days[0]; s=days[0]
for a,b in zip(days,days[1:]):
    if (dt.date.fromisoformat(b)-dt.date.fromisoformat(a)).days==1: cur+=1
    else: cur=1; s=b
    if cur>best: best=cur; bs=s
print('day streak',best,'from',bs)
# longest silence
g=max(((T(b[1])-T(a[1])).total_seconds(),a[1],b[1],b[0]) for a,b in zip(M,M[1:])); print('silence h',g[0]/3600,g[1:])
# earliest/latest
print('hours F',collections.Counter(T(m[1]).hour for m in M if m[0]=='F').most_common(3),'L',collections.Counter(T(m[1]).hour for m in M if m[0]=='L').most_common(3))
print('first msg 2026',M[0][:3][:2],M[0][2][:80])
st=[m for m in M if 'STICKER' in m[3]]; print('stickers',collections.Counter(m[0] for m in st))
print('media',collections.Counter((m[0],re.search(r'-(PHOTO|VIDEO|GIF|DOCUMENT)-',m[3]).group(1)) for m in M if re.search(r'-(PHOTO|VIDEO|GIF|DOCUMENT)-',m[3])))
print('words per msg',{p:round(sum(len(m[2].split()) for m in M if m[0]==p and not m[3])/sum(1 for m in M if m[0]==p and not m[3]),1) for p in P})
print('ok/k',c(r'^(ok|okay|k|kk|okk)\W*$'))
print('😭',c('😭',0),'🤨',c('🤨',0))
