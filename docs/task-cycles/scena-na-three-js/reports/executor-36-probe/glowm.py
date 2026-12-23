from PIL import Image
from collections import Counter
def L(p):
    f=lambda v:(v/255/12.92) if v/255<=0.04045 else ((v/255+0.055)/1.055)**2.4
    return 0.2126*f(p[0])+0.7152*f(p[1])+0.0722*f(p[2])
def cr(a,b): return (max(a,b)+0.05)/(min(a,b)+0.05)
a=Image.open(".runs/executor-36/shots/new/otulina-2.png").convert("RGB")
b=Image.open(".runs/executor-36/shots/new/stick-2.png").convert("RGB")
rows={}
for x in range(70,230):
    for y in range(190,270):
        p,q=a.getpixel((x,y)),b.getpixel((x,y))
        if p==q: continue
        kind="snow" if q[2]>180 and q[1]>180 else ("sticks" if q==(142,129,87) or (abs(q[0]-142)<8 and abs(q[1]-129)<8 and abs(q[2]-87)<8) else None)
        if kind and p[0]>p[2]+10: rows.setdefault(kind,[]).append((p,q))
for k,v in rows.items():
    for (p,q),n in Counter(v).most_common(3):
        print(k,n,"glow #%02x%02x%02x L %.3f"%(*p,L(p)),"bare #%02x%02x%02x L %.3f"%(*q,L(q)),"ratio %.2f"%cr(L(p),L(q)))
