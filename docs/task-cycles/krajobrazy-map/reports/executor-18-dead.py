import sys
from brush import *
D=sys.argv[1]
CHAR=['#151318','#252127','#393339','#544c51','#7a7072']; OUT='#0b0a0e'
ASH=['#b3aca6','#a29b96','#8f8884']
GR='#98918c'
def char_marks(c,layer,seed):
    "the bark burnt into blocks: short cross splits, and a few seams of pale ash"
    r=random.Random(seed)
    P=[(x,y) for x,y in layer.each() if layer.c[y][x]]
    for _ in range(len(P)//26):
        x,y=r.choice(P); k=layer.c[y][x]
        if k==OUT: continue
        for q in range(r.randint(2,4)):
            if layer.get(x+q,y) not in('',OUT): c.put(x+q,y,CHAR[0])
        if r.random()<.5 and layer.get(x+1,y+1) not in('',OUT): c.put(x+1,y+1,CHAR[4])
    for _ in range(len(P)//120):
        x,y=r.choice(P)
        for q in range(r.randint(3,7)):
            if layer.get(x,y+q) not in('',OUT) and layer.get(x+1,y+q) not in('',): c.put(x,y+q,'#857c7a')
def heap(c,x0,x1,h,seed):
    n=noise(seed,(5,1)); m=noise(seed+1,(3,1.3))
    for x in range(x0,x1):
        t=min(1,(x-x0+1)/6,(x1-x)/6); top=int(round(c.h-1-h*t*(.45+.8*n(x,0))))
        for y in range(top,c.h): c.put(x,y,ASH[0] if y==top else ASH[1] if m(x,y)>.5 else ASH[2])
def trunk(c,pts,seed,**k):
    t=limb(c,pts,CHAR,OUT,seed,grain=(1.6,12),rough=.7,caps=False,**k); char_marks(c,t,seed); return t
def bough(c,p,i): 
    limb(c,p,CHAR[1:],OUT,i,rough=.4)
def jag(c,x0,x1,top,seed):
    "a burnt-off head: long spikes instead of a cut"
    r=random.Random(seed)
    for x in range(x0,x1):
        h=top+r.choice([0,2,5,9,12])
        for y in range(0,h):
            c.put(x,y,'') if c.get(x,y) else None
def cut(c,f):
    for x,y in c.each():
        if f(x,y): c.c[y][x]=''
def edge(c):
    for x,y in list(c.each()):
        if c.get(x,y) and c.get(x,y)!=OUT and not(c.get(x-1,y) and c.get(x+1,y) and c.get(x,y-1)): c.c[y][x]=OUT
def tall():
    W,H=50,96; c=Canvas(W,H)
    trunk(c,[(25,100,8.4),(24,80,6.6),(26,50,5.4),(24,24,4.4),(25,0,3.6)],3)
    e=[10,4,13,7,1,9,15,6,18,12]; cut(c,lambda x,y:y<e[x%10]+2 and 15<x<36); edge(c)
    for i,p in enumerate(([(21,46,2.6),(12,38,1.8),(7,27,1.1),(8,18,.5)],[(29,58,2.4),(38,52,1.6),(46,43,.6)],[(27,30,2),(35,24,1.3),(40,14,.5)],[(20,68,1.8),(12,65,1.1),(6,67,.5)],[(11,36,1.1),(5,35,.8),(2,30,.5)],[(37,53,1),(43,55,.7),(47,54,.5)])): bough(c,p,i+20)
    heap(c,8,43,5,1); c.lone(); c.crumbs(); return c
def forked():
    W,H=72,92; c=Canvas(W,H)
    trunk(c,[(44,46,5.6),(54,28,4.4),(59,6,2.8)],12)
    trunk(c,[(37,97,9.4),(36,76,7.6),(38,54,7),(30,34,5),(20,12,3.2)],11)
    cut(c,lambda x,y:y<14+(x*7)%9 and x<34); cut(c,lambda x,y:y<9+(x*5)%8 and x>=48); edge(c)
    for i,p in enumerate(([(26,30,2),(15,28,1.4),(8,20,.6)],[(56,24,1.8),(64,18,1.1),(68,9,.5)],[(31,62,2),(22,57,1.3),(14,59,.6)],[(43,66,1.8),(53,61,1.1),(60,62,.5)],[(15,28,1),(10,32,.7),(4,31,.5)])): bough(c,p,i+30)
    # the heart burnt out
    for y in range(58,86):
        w=2.7*math.sin((y-57)/29*math.pi)**.7
        for x in range(30,46):
            if abs(x-37.5+math.sin(y*.4)*.6)<=w: c.put(x,y,OUT if abs(x-37.5)<w-.8 else '#5b4a42')
    heap(c,16,58,6,2); c.lone(); c.crumbs(); return c
def leaning():
    W,H=68,80; c=Canvas(W,H)
    trunk(c,[(15,84,7.6),(19,66,6.2),(31,42,5),(43,22,3.8),(53,4,2.6)],22)
    cut(c,lambda x,y:y<8+(x*5)%9 and x>40); edge(c)
    for i,p in enumerate(([(28,46,2.2),(19,35,1.5),(17,24,.6)],[(37,32,2),(48,33,1.3),(57,28,.6)],[(43,22,1.6),(39,12,1),(41,5,.5)],[(48,33,1.1),(54,38,.8),(61,38,.5)],[(20,62,1.6),(11,58,1),(5,50,.5)])): bough(c,p,i+40)
    heap(c,3,32,5,3); c.lone(); c.crumbs(); return c
def stump():
    W,H=48,38; c=Canvas(W,H)
    trunk(c,[(24,42,17),(24,28,13.6),(24,4,12)],32)
    e=[7,3,9,13,10,15,12,16,14,11,15,8,5,9,2,6,10]; cut(c,lambda x,y:y<e[(x*3)%17]*.95+(5 if 16<x<32 else 0)); edge(c)
    for x in range(16,33):
        t=12+(x%3)
        for y in range(t,t+5): 
            if c.get(x,y): c.put(x,y,OUT if y<t+3 else '#5b4a42')
    heap(c,1,47,6,4); c.lone(); c.crumbs(); return c
def fallen():
    W,H=108,32; c=Canvas(W,H)
    trunk(c,[(4,23,5),(36,20,6.8),(72,19,7.8),(101,20,8.4)],42)
    cut(c,lambda x,y:x>96+(y*7)%8 or x<4+(y*5)%6); edge(c)
    for i,p in enumerate(([(30,16,1.8),(26,8,1.2),(29,2,.5)],[(58,13,2),(66,6,1.2),(76,3,.5)],[(84,14,1.6),(82,6,.9),(86,1,.5)])): bough(c,p,i+50)
    heap(c,0,W,5,5); c.lone(); c.crumbs(); return c

def crack(W,H,seed,lines,flat=.4,wide=1.0):
    """a gap in the earth from above: the far wall shows below its far lip, darkness under it, a pale lip on
    the near side. lines: points (x,y,halfwidth) of the main gap and of its branches"""
    r=random.Random(seed); ins=set()
    for pts in lines:
        q=[]
        for (x0,y0,w0),(x1,y1,w1) in zip(pts,pts[1:]):
            n=max(1,int(math.hypot(x1-x0,y1-y0)/7))
            for k in range(n):
                t=k/n; q.append((x0+(x1-x0)*t+r.uniform(-1.5,1.5),y0+(y1-y0)*t+r.uniform(-3.5,3.5),max(.8,(w0+(w1-w0)*t)*r.uniform(.7,1.3))))
        q.append(pts[-1])
        for (x0,y0,w0),(x1,y1,w1) in zip(q,q[1:]):
            d=math.hypot(x1-x0,y1-y0) or 1
            for y in range(int(min(y0,y1)-26),int(max(y0,y1)+27)):
                for x in range(int(min(x0,x1)-14),int(max(x0,x1)+15)):
                    t=min(1,max(0,((x-x0)*(x1-x0)+(y-y0)*(y1-y0))/d**2)); w=w0+(w1-w0)*t
                    if abs(x-x0-(x1-x0)*t)*wide+abs(y-y0-(y1-y0)*t)*flat<=w and 1<=x<W-1 and 3<=y<H-4: ins.add((x,y))
    c=Canvas(W,H)
    for x,y in ins:
        k=0
        while (x,y-k-1) in ins: k+=1
        t=k
        while (x,y+t-k+1) in ins: t+=1
        lit=(k+.5)/(t+1)
        c.put(x,y,'#5a504d' if t>5 and lit<.2 else '#3c3433' if t>3 and lit<.42 else '#120f12')
    for x,y in ins:
        if (x,y+1) not in ins:
            for q in range(1,6): 
                if (x,y+q) not in ins: c.put(x,y+q,'#c0b9b2' if q<4 else '#aca59f')
        if (x,y-1) not in ins:
            for q in (1,2,3):
                if (x,y-q) not in ins: c.put(x,y-q,'#7a736f')
        for d,col in ((-1,'#7a736f'),(1,'#b3aca6')):
            if (x+d,y) not in ins and not c.get(x+d,y): c.put(x+d,y,col)
    return c
def crack_broad(): return crack(200,120,7,[[(4,40,1.2),(44,52,4),(84,44,7),(122,62,8),(158,56,5),(196,74,1.2)],[(84,46,5),(70,82,3.4),(78,114,1)],[(122,60,5),(142,28,3),(136,6,1)],[(44,52,3),(28,80,2),(12,88,1)],[(150,58,3.4),(168,88,2.4),(160,112,1)],[(142,30,2),(164,20,1.2)]])
def crack_long(): return crack(86,150,17,[[(40,4,1.4),(50,34,4),(36,66,6),(48,102,7),(34,146,2)],[(48,36,3),(70,48,2),(82,44,1)],[(37,66,4),(14,84,2.4),(4,80,1)],[(47,100,4),(68,118,2.4),(80,140,1)]],.6,.75)
def crack_small(): return crack(104,60,27,[[(3,20,1),(30,30,3),(62,24,4),(100,38,1)],[(62,26,3),(72,44,2),(68,55,1)],[(30,30,2),(22,48,1)],[(60,24,2),(70,8,1)]])

def ground():
    W=32; c=Canvas(W,W); r=random.Random(11); s=[(3,4),(17,8),(29,1),(8,19),(25,21),(15,29)]
    tone=['#98918c','#9b948f','#958e89']; n=noise(5,(3,2))
    def d(x,y,p): a=abs(x-p[0])%W; b=abs(y-p[1])%W; return math.hypot(min(a,W-a),min(b,W-b)*.8)
    for x,y in c.each():
        q=sorted((d(x,y,p),i) for i,p in enumerate(s)); g=q[1][0]-q[0][0]
        c.put(x,y,tone[q[0][1]%3])
        if g<.9+n(x,y)*1.1: c.put(x,y,'#77706c')
        elif g<3 and (y-s[q[0][1]][1])%32<16: c.put(x,y,'#a39c97')
    for _ in range(9):
        x,y=r.randrange(W),r.randrange(W)
        if c.get(x,y)!='#77706c': c.put(x,y,r.choice(['#a39c97','#8b8480']))
    return c
def far():
    "ash hills with the burnt poles of a forest that stood there"
    W,H=336,44; c=Canvas(W,H); a=noise(3,(46,1)); b=noise(4,(23,1)); r=random.Random(6); g=noise(9,(9,2.4))
    ha=[H-10-13*a(x,0)-3*b(x+90,0) for x in range(W)]; hb=[H-3-9*b(x,0) for x in range(W)]
    def pole(x,base,h,col,w):
        lean=r.uniform(-.13,.13)
        for y in range(int(base-h),int(base)+1):
            for q in range(w if y>base-h*.7 else 1): c.put(x+lean*(base-y)+q,y,col[1] if q==w-1 and w>1 else col[0])
        for _ in range(r.randint(0,3)):
            y=base-h*r.uniform(.4,.9); d=r.choice([-1,1])
            for q in range(1,r.randint(3,5)): c.put(x+lean*(base-y)+q*d,y-q*.7,col[0])
    for x in range(3,W,1):
        if r.random()<.12: pole(x,ha[x]+2,r.uniform(9,22),['#857a80','#91868b'],1)
    for x in range(W):
        for y in range(int(ha[x]),H): c.put(x,y,'#a89ea1' if y<ha[x]+1 else '#9a9094' if g(x,y)>.45 else '#91878b')
    for x in range(3,W-3):
        if r.random()<.085: pole(x,hb[x]+2,r.uniform(13,28),['#594f56','#6d6268'],2)
    for x in range(W):
        for y in range(int(hb[x]),H): c.put(x,y,'#9b9290' if y<hb[x]+1 else '#877e7e' if g(x+50,y)>.42 else '#7c7374')
    return c
A={'trunk-tall':tall,'trunk-forked':forked,'trunk-leaning':leaning,'stump':stump,'trunk-fallen':fallen,'crack-broad':crack_broad,'crack-long':crack_long,'crack-small':crack_small,'ground':ground,'far':far}
for k in (sys.argv[2:] or A): A[k]().save('dead-zone-'+k,D)
