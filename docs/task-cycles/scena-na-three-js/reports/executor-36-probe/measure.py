# luminance of the dust pixels of a held frame against what the same pixels and the prop beside them hold without dust
from PIL import Image
import sys
def L(p):
    f=lambda v:(v/255/12.92) if v/255<=0.04045 else ((v/255+0.055)/1.055)**2.4
    return 0.2126*f(p[0])+0.7152*f(p[1])+0.0722*f(p[2])
def cr(a,b): return (max(a,b)+0.05)/(min(a,b)+0.05)
def med(v): v=sorted(v); return v[len(v)//2] if v else None
def is_snow(p): return p[2]>150 and p[1]>150
for name, box, ref in [("miss-stick",(150,230,215,270),"new/stick-1"),("miss-moss",(70,230,120,272),"new/moss-1")]:
    a=Image.open(f".runs/executor-36/shots/held/{name}-01020.png").convert("RGB")
    b=Image.open(f".runs/executor-36/shots/{ref}.png").convert("RGB")
    over_snow=[]; over_prop=[]; prop=[]; snow=[]; dust=[]
    for x in range(box[0],box[2]):
        for y in range(box[1],box[3]):
            p,q=a.getpixel((x,y)),b.getpixel((x,y))
            if is_snow(q): snow.append(L(q))
            elif max(q)-min(q)>20 and q[0]>=q[2]: prop.append((L(q),q))
            if sum(abs(i-j) for i,j in zip(p,q))>30 and not is_snow(p):
                dust.append(p)
                (over_snow if is_snow(q) else over_prop).append((L(p),L(q)))
    from collections import Counter
    print(name,"dust px",len(dust),"top",[('#%02x%02x%02x'%c,n,round(L(c),3)) for c,n in Counter(dust).most_common(4)])
    print(" median dust L",round(med([L(c) for c in dust]),3),"snow",round(med(snow),3),"prop",round(med([v for v,_ in prop]),3) if prop else None,[('#%02x%02x%02x'%c,n) for c,n in Counter([q for _,q in prop]).most_common(3)])
    print(" dust:snow",round(cr(med([L(c) for c in dust]),med(snow)),2)," dust:prop",round(cr(med([L(c) for c in dust]),med([v for v,_ in prop])),2) if prop else None,"over_prop",len(over_prop),"over_snow",len(over_snow))
