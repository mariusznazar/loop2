"""Best of outline and fill of the frost against every colour of the scene that touches it, on final shots."""
from PIL import Image
from collections import Counter
P=".playwright-cli/"
L=lambda c:sum(k*((v/255/12.92) if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for k,v in zip((.2126,.7152,.0722),c[:3]))
cr=lambda a,b:(max(L(a),L(b))+.05)/(min(L(a),L(b))+.05)
for n in ("wasteland","wasteland2","wasteland3","wastelandDen","wastelandDen2"):
    im=Image.open(P+f"pc-{n}-walk-900.png").convert("RGB"); W,H=im.size; px=im.load()
    fill=px[2,60]; cols=Counter(px[x,y] for x in range(0,W) for y in range(H) if x<60 or y<60 or y>H-60)
    out=min((c for c in cols if abs(c[0]-36)<12 and abs(c[1]-72)<14 and abs(c[2]-90)<18),key=lambda c:-cols[c])
    seen=set(); near=[]
    for x in range(4,W-4):
        for y in range(4,H-4):
            if px[x,y]!=out: continue
            for dx,dy in ((2,0),(-2,0),(0,2),(0,-2)):
                c=px[x+dx,y+dy]
                if c!=out and cr(c,fill)>1.3: near.append((x,y,c))
    r=sorted((max(cr(c,out),cr(c,fill)),x,y,c) for x,y,c in near); below=sum(q[0]<3 for q in r)
    print(n,"fill",fill,"outline",out,"touching",len(r),"worst",round(r[0][0],2),r[0][1:],"below 3:",below)
