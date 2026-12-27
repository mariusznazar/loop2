import io, re
R=".runs/task-cycles/wydobycie-rzemieslnika/measurements/"
def parse(name):
    lines=open(R+name,encoding="utf-8").read().splitlines()
    tables=[];cur=None
    for l in lines:
        if l.startswith("|"):
            if cur is None: cur=[]; tables.append(cur)
            cur.append([c.strip() for c in l.strip("|").split("|")])
        else: cur=None
    other=[l for l in lines if l and not l.startswith("|")]
    return tables,other
(bt,bo),(at,ao)=parse("progression-base.txt"),parse("progression-after.md")
out=[]
out.append("tables %d %d; header1 %s"%(len(bt),len(at),at[0][0]))
rows=lambda t:t[2:]
second=lambda T:{r[0]:r for r in rows(T[1])}
bs,as_=second(bt),second(at)
def best(T,sec):
    res={}
    for r in rows(T[0]):
        share=float(r[2].split()[0])
        if r[0] in sec and r[2]==sec[r[0]][1]:
            res.setdefault(r[0],[]).append(r)
    return res
out.append(str(at[1][0]))
for r in rows(at[1]):
    out.append(" | ".join(r))
for m in bs:
    if m not in as_: out.append("MISSING "+m)
    elif bs[m]!=as_[m]: out.append("DIFF2 %s %s %s"%(m,bs[m],as_[m]))
out.append("new maps: "+str([m for m in as_ if m not in bs]))
# best rows
for r in rows(at[0]):
    m=r[0]
    if m not in bs: out.append("NEWBEST "+str(r)); continue
    cands=[x for x in rows(bt[0]) if x[0]==m and x[1]==r[1]]
    if not cands or cands[0]!=r: out.append("DIFF1 %s %s"%(r,cands))
out.append("rows after first table: %d"%len(rows(at[0])))
out.append("--- base other")
out+=bo
out.append("--- after other")
out+=ao
open(".runs/executor-33/compare.txt","w",encoding="utf-8").write("\n".join(out))
