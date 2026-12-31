import sys; src=open('.runs/author/balance.py').read().split("N=int(sys.argv[1])")[0]; exec(src)
sys.path.insert(0,'scripts'); import test as g
new='tests/sim/carried-version-groups.test.mjs'
def B(f,t):
    m=re.search(r'carried-fields-(\d\d)\.',f)
    if m: return 30 if int(m[1])<28 else 1.7+(int(m[1])-28)*.16
    return t
T3={f:B(f,t) for f,t in T.items()}; T3[new]=18; T[new]=0
for name,t in (('A',T),('B',T3)):
    print(name,{p:round(FIXED[p]+wall([f for f in g.node_files(q.node_shares) if f in t],t)) for p,q in g.PARTS.items()}, 'carried sum',round(sum(v for f,v in t.items() if '/carried-' in f)), 'node sum', round(sum(t.values())))
