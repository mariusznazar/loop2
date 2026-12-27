import re
inv=open('foundations/invariants.md',encoding='utf-8').read().split('\n')
heads=[i for i,l in enumerate(inv) if l.startswith('## ')]
def rng(name):
    i=next(k for k in heads if inv[k].strip()=='## '+name)
    j=next((k for k in heads if k>i),len(inv))
    while not inv[j-1].strip(): j-=1
    return f'`foundations/invariants.md:{i+1}-{j}` {name}'
add={6:['content-identifiers'],8:['content-identifiers'],9:['content-identifiers','program-closed-lists'],10:['content-identifiers'],
     32:['instrument-game-agreement'],33:['instrument-game-agreement','balance-instrument-repeatability'],24:['content-identifiers']}
raise_={2,3,6,8,10,13,14,16,23,24,31}
p='.runs/task-cycles/wydobycie-rzemieslnika/plan.md'
s=open(p,encoding='utf-8',newline='').read()
parts=re.split(r'(?=^### Slice )',s,flags=re.M)
for k in range(1,len(parts)):
    n=int(re.match(r'### Slice (\d+)',parts[k]).group(1))
    if n in add:
        names=[x for x in add[n] if x not in re.search(r'\*\*Read:\*\* .*',parts[k]).group(0)]
        parts[k]=re.sub(r'(\*\*Read:\*\* [^\r\n]*)',lambda m:m.group(1)+''.join(' · '+rng(x) for x in names),parts[k],count=1)
    if n in raise_:
        parts[k]=re.sub(r'\*\*Model:\*\* cheaper',"**Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on",parts[k],count=1)
open(p,'w',encoding='utf-8',newline='').write(''.join(parts))
