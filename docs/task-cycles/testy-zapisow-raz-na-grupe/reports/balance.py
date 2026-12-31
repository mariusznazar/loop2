import json,re,sys,zlib,heapq,random,statistics as st
B='.runs/author/'
runs=[json.load(open(B+n)) for n in ('t0.json','t1.json','t-52893490753.json','t-52903927615.json')]
files=[f for f in runs[0] if 'tests/browser' not in f]
T={f:st.mean(r[f][0] for r in runs if f in r) for f in files}
OVER=0.35
def wall(fs,t):
    h=[0,0,0]
    for f in sorted(fs): heapq.heapreplace(h,h[0]+t[f]+OVER)
    return max(h)
# calibration: the model on each measured part
real={0:(22.5,211,258,524),2:(19.2,217,437,284),3:(28.6,215,328,344)}
for i,w in real.items():
    print('run',i,[(round(wall([f for f in files if runs[i][f][2]=='part (%d)'%p],{f:runs[i][f][0] for f in files})),w[p-1]) for p in (1,2,3,4)])
def after(f,t):
    if re.search(r'carried-fields-(2[89]|3\d|4\d)\.',f): return 2.5
    return t
T2={f:after(f,t) for f,t in T.items()}
FIXED={'1':285,'2':175,'3':0,'4':85+14+145+4}
N=int(sys.argv[1]); random.seed(int(sys.argv[2]))
S={}
for f in files: S.setdefault(zlib.crc32(f.encode())%N,[]).append(f)
def parts(a,t): return {p:FIXED[p]+wall([f for s in range(N) if a[s]==p for f in S.get(s,[])],t) for p in FIXED}
def cost(a):
    x=parts(a,T); y=parts(a,T2)
    return max(x.values())/436+max(y.values())/390+ .2*(max(x.values())-min(x.values()))/400+.2*(max(y.values())-min(y.values()))/400
best=None
for k in range(int(sys.argv[3])):
    a=[random.choice('1123334') for _ in range(N)]; c=cost(a)
    for _ in range(1500):
        b=a[:]
        for _ in range(random.choice((1,2,2,3))): b[random.randrange(N)]=random.choice('1234')
        d=cost(b)
        if d<c: a,c=b,d
    if best is None or c<best[0]: best=(c,a); print(c,{p:round(v) for p,v in parts(a,T).items()},{p:round(v) for p,v in parts(a,T2).items()},flush=True)
c,a=best
for p in FIXED:
    fs=[f for s in range(N) if a[s]==p for f in S.get(s,[])]
    print(p,tuple(s for s in range(N) if a[s]==p),len(fs),[(f.split('/')[-1][:-9],round(T[f])) for f in sorted(fs,key=lambda f:-T[f])[:9]])
