import sys
from brush import *
D=sys.argv[1]
SN=['#f3fbff','#d3e2f1','#bccae5']; SNB='#93a8cf'
WOOD=['#24191a','#3d2a26','#573c31','#74523f','#927058']; OUT='#1a1214'
DEAD=['#2b2324','#443833','#5f4f45','#7b685a','#988473']
EARTH=['#1c1416','#2f2120','#453028','#5c4132','#76563f']
ROOT=['#33241f','#54392b','#79553c','#9c7550','#bd9669']
LIT=['#2a1f22','#3d2d2b','#523d35','#6b5141','#86694f']
VOID=['#07060a','#100c11','#1a1317']

def litter_bank(c,x0,x1,base,h,seed):
    n=noise(seed,(6,1)); m=noise(seed+5,(3,1.4))
    for x in range(x0,x1):
        t=min(1,(x-x0+1)/7,(x1-x)/7); top=int(round(base-h*t*(.4+.9*n(x,0))))
        for y in range(top,c.h):
            v=m(x,y); c.put(x,y,LIT[4] if y==top and v>.4 else LIT[min(3,int(v*4.2))])
def snowline(c,x0,x1,seed,h=3):
    bank(c,x0,x1,c.h-1,h,SN,seed)

def rootplate(c,cx,cy,rx,ry,seed,roots):
    """the torn-up root plate seen from below: a ragged disc of earth, the roots spreading from its middle"""
    e=Canvas(c.w,c.h); w=noise(seed,1.0); g=noise(seed+3,(4.2,3.2)); f=noise(seed+4,(1.7,1.7))
    for x,y in e.each():
        dx,dy=(x+.5-cx)/rx,(y+.5-cy)/ry; r=math.hypot(dx,dy); a=math.atan2(dy,dx)
        lim=1+.17*(w((a+4)*2.4,0)-.5)+.13*(w((a+4)*6,9)-.5)
        if r<lim:
            s=.40+.26*dx-.24*dy+(g(x,y)-.5)*.75+(f(x,y)-.5)*.25-.12*(r>.86)
            e.put(x,y,EARTH[min(4,max(0,int(s*5)))])
    e.outline(OUT); c.over(e)
    # stones held in the earth
    r=random.Random(seed)
    for _ in range(9 if rx>20 else 2):
        a=r.uniform(0,6.28); q=r.uniform(.45,.85); x,y=cx+rx*q*math.cos(a),cy+ry*q*math.sin(a); k=r.choice([1.6,2,2.6])
        for j in range(-3,4):
            for i in range(-3,4):
                if math.hypot(i,j*1.25)<=k+.6: c.put(x+i,y+j,OUT)
        for j in range(-3,4):
            for i in range(-3,4):
                if math.hypot(i,j*1.25)<=k-.3: c.put(x+i,y+j,'#8d8a8c' if i-j>0 else '#5d5a5f')
    for i,(w,p) in enumerate(roots):
        n_=len(p)-1; pts=[(cx+x*rx,cy+y*ry,max(.6,w*(1-.82*k/n_))) for k,(x,y) in enumerate(p)]
        pts=[(min(c.w-2,max(1.5,x)),max(1.5,y),q) for x,y,q in pts]
        limb(c,pts,ROOT,OUT,seed+i,grain=(1.6,7),rough=.45)
    # the torn heart of the trunk
    h=Canvas(c.w,c.h)
    for x,y in h.each():
        q=math.hypot((x+.5-cx)/(rx/6.5),(y+.5-cy)/(rx/7.5))
        if q<1: h.put(x,y,ROOT[4] if (x-cx)-(y-cy)>2.5 else ROOT[3] if (x-cx)-(y-cy)>-3 else ROOT[2])
    h.outline(OUT,True); c.over(h)
    for i,j in ((-2,0),(-1,-1),(0,0),(1,1),(1,-1)): c.put(cx+i,cy+j,ROOT[1])

# from the back to the front: half the width at the thick end, then points in shares of the plate
DEN_ROOTS=[(1.5,((-.45,-.4),(-.72,-.42),(-.95,-.62))),(1.5,((.4,-.45),(.52,-.75),(.8,-.93))),(1.4,((.5,.25),(.8,.2),(1.02,.38))),(1.4,((-.5,.35),(-.75,.5),(-1.0,.48))),
 (1.5,((-.15,-.6),(-.32,-.85),(-.28,-1.12))),(1.5,((.62,-.1),(.8,-.3),(1.08,-.36))),(1.3,((-.62,-.02),(-.8,.18),(-1.05,.16))),
 (2.6,((0,0),(.12,-.45),(.05,-.85),(.16,-1.2))),(2.4,((0,.05),(.3,.35),(.62,.52),(.86,.8))),(2.6,((0,.05),(-.3,.3),(-.6,.62),(-.92,.74))),
 (3.2,((0,0),(-.3,-.32),(-.52,-.72),(-.86,-.98))),(3.4,((0,0),(.36,-.22),(.68,-.52),(.98,-.68))),(3.3,((0,0),(-.38,-.04),(-.78,-.2),(-1.24,-.1))),(3,((0,0),(.4,.06),(.76,.04),(1.14,.14))),
 (1.8,((-.03,.1),(-.1,.45),(-.04,.7)))]
def den():
    W,H=136,82; c=Canvas(W,H)
    # the fallen trunk runs away to the right behind the plate
    t=limb(c,[(44,42,12),(80,54,10),(110,62,7.6),(134,69,5.8)],WOOD,OUT,5,grain=(2,13),rough=.7,caps=False)
    for p in ([(86,48,2.6),(90,34,1.8),(98,21,.7)],[(102,56,2.1),(106,43,1.5),(104,31,.6)],[(118,62,1.7),(124,52,1.1),(132,47,.5)],[(91,32,1.2),(85,24,.8),(84,16,.5)],[(105,45,1.1),(111,38,.7),(113,31,.5)]):
        limb(c,p,WOOD[1:],OUT,int(p[0][0]),rough=.3)
    snow_on(c,t,[SN[0],SN[2]],2,12,.78)
    # broken end
    for y in range(62,82):
        for x in range(129,136):
            if c.get(x,y) and x>131+((y*7)%4): c.c[y][x]=''
    for y in range(63,81):
        for x in range(128,135):
            if c.get(x,y) and not c.get(x+1,y): c.put(x,y,'#c79a62'); c.put(x-1,y,'#a87846')
    # the earth it tore up, and the dark hollow under it
    m=Canvas(W,H); n=noise(77,(5,1)); g=noise(78,(3.4,2))
    for x in range(1,92):
        t_=min(1,(x)/20,(92-x)/22); top=80-26*t_**.7*(.8+.35*n(x,0))
        for y in range(int(top),H):
            s=.35+.3*(x/92)+(g(x,y)-.5)*.8-.2*(y-top)/28; m.put(x,y,EARTH[min(4,max(0,int(s*5)))])
    m.outline(OUT,False); c.over(m)
    rootplate(c,44,33,33,27,21,DEN_ROOTS)
    v=Canvas(W,H); w=noise(31,(4,1))
    for x,y in v.each():
        dx=(x+.5-46)/25; k=1-abs(dx)**2.3
        if k>0:
            top=79-27*k**.62-2.4*w(x,0)
            if y>=top and y<79: 
                q=(y-top)/(79-top+.1); v.put(x,y,VOID[2] if q<.09 or abs(dx)>.93 else VOID[1] if q<.2 or abs(dx)>.84 else VOID[0])
    c.over(v)
    # roots hanging over its mouth
    r=random.Random(8)
    for x in (24,29,34,38,43,49,54,58,63,67):
        k=1-abs((x-46)/25)**2.3; top=79-27*k**.62-3; L=r.uniform(6,15)*(.5+.5*k)
        limb(c,[(x,top-3,1.5),(x+r.uniform(-1.5,1.5),top+L*.5,1),(x+r.uniform(-3,3),top+L,.5)],ROOT[1:4],None,x,rough=.2)
    litter_bank(c,1,104,80,4,50)
    # dark mouth stays open to the ground
    for x in range(30,63):
        for y in range(73,79):
            c.put(x,y,VOID[0] if y<77 else LIT[0])
    snowline(c,0,24,3,4); 
    bank(c,72,136,76,3,SN,4)
    # the ground right of the plate lies farther away, so what stands on it ends higher
    for y in range(77,H):
        for x in range(75+(80-y)*0,W): c.c[y][x]=''
    for y in range(78,H):
        for x in range(68,75): c.put(x,y,SN[2])
    # snow caught on the upper roots
    for x in range(12,78):
        ys=[y for y in range(0,30) if c.get(x,y)]
        if ys and all(c.get(x,ys[0]+k) for k in range(6)) and noise(61,(5,1))(x,0)>.3: c.put(x,ys[0],SN[0]); c.put(x,ys[0]+1,SN[1] if x%3 else SN[2])
    c.lone(); c.crumbs(); return c

def plate_side():
    "a smaller uprooted tree seen from its side: the plate stands on edge at the left, the trunk lies to the right"
    W,H=112,62; c=Canvas(W,H)
    t=limb(c,[(20,32,9),(50,40,8),(82,49,6.4),(109,55.5,4.8)],DEAD,OUT,15,grain=(1.8,14),rough=.7,caps=False)
    for p in ([(46,33,2.2),(49,20,1.5),(45,9,.6)],[(63,38,2),(70,26,1.4),(78,18,.6)],[(81,44,1.7),(85,33,1.1),(83,25,.5)],[(95,49,1.4),(101,41,.9),(108,38,.5)],[(69,27,1),(67,18,.7),(69,12,.5)]):
        limb(c,p,DEAD[1:],OUT,int(p[0][0])+9,rough=.3)
    snow_on(c,t,[SN[0],SN[2]],2,33,.8)
    e=Canvas(W,H); n=noise(15,(1,4)); g=noise(16,(3,3))
    for x,y in e.each():
        k=1-abs((y-33)/29)**2.4
        if k<=0: continue
        l=17-9*k**.5-3*n(0,y); r_=20+5*k**.6+2.6*n(5,y)
        if l<=x<=r_:
            s=.3+.45*(x-l)/(r_-l)+(g(x,y)-.5)*.7; e.put(x,y,EARTH[min(4,max(0,int(s*5)))])
    e.outline(OUT); c.over(e)
    r=random.Random(4)
    for i,(y,w,p) in enumerate(((9,2.4,((-6,-3),(-9,-8))),(6,1.7,((3,-3),(9,-5))),(15,1.5,((-6,1),(-13,-2))),(21,3,((-7,3),(-14,1),(-19,5))),(30,1.6,((-5,-3),(-11,-5))),(36,2.6,((-8,-1),(-15,4),(-17,9))),(44,1.7,((-7,4),(-12,3))),(50,2.4,((-7,3),(-13,8))),(16,1.8,((5,-4),(9,-3))),(26,1.3,((-9,-3),(-12,-9))))):
        x=19 if p[0][0]<0 else 22; pts=[(x,y,w)]+[(max(1.5,x+dx),max(1.5,y+dy),max(.5,w*(1-.8*(k+1)/len(p)))) for k,(dx,dy) in enumerate(p)]
        limb(c,pts,ROOT,OUT,60+i,grain=(1.6,7),rough=.45)
    for x in range(10,28):
        ys=[y for y in range(0,20) if c.get(x,y)]
        if ys and all(c.get(x,ys[0]+k) for k in range(5)) and x%7!=3: c.put(x,ys[0],SN[0]); c.put(x,ys[0]+1,SN[2])
    litter_bank(c,4,40,59,3,51); snowline(c,30,112,7,5); snowline(c,0,12,9,3)
    c.lone(); c.crumbs(); return c

def crossed():
    "two trunks fallen across each other, with bare boughs"
    W,H=132,56; c=Canvas(W,H)
    a=limb(c,[(5,47,4.6),(45,39,6),(85,31,7),(114,26,7.6)],DEAD,OUT,25,grain=(1.8,14),rough=.7,caps=False)
    for p in ([(34,38,1.6),(30,28,1.1),(33,19,.5)],[(56,33,1.8),(52,21,1.2),(57,10,.5)],[(80,28,1.9),(77,16,1.2),(84,6,.5)],[(78,18,1),(72,12,.7),(71,6,.5)]): limb(c,p,DEAD[1:],OUT,int(p[0][0]),rough=.3)
    snow_on(c,a,[SN[0],SN[2]],2,43,.8)
    rootplate(c,113,31,12,21,33,[(1.4,((-.2,.2),(-.6,.5),(-1.1,.45))),(1.6,((0,0),(-.4,-.6),(-.5,-1.2))),(2,((0,0),(.7,-.5),(1.35,-.75))),(2.2,((0,0),(.8,.1),(1.4,.3))),(1.8,((0,0),(.3,-.7),(.8,-1.3))),(1.8,((0,.1),(.5,.6),(1.2,.9)))])
    b=limb(c,[(4,30,4.6),(40,35,5.8),(84,43,7),(100,46.5,7.4)],WOOD,OUT,35,grain=(2,13),rough=.7,caps=False)
    for p in ([(20,28,1.4),(24,19,1),(20,12,.5)],[(66,36,1.8),(70,26,1.3),(67,17,.6)]): limb(c,p,WOOD[1:],OUT,int(p[0][0])+3,rough=.3)
    snow_on(c,b,[SN[0],SN[2]],2,53,.75)
    for y in range(39,55):
        e=96+(y*5)%7
        for x in range(94,112):
            if c.get(x,y) in WOOD+[OUT] and x>=e and x<109 and y>40: c.put(x,y,'#dcb377' if (y*5)%3 else '#a87846')
        if y>40:
            for x in range(e+4+(y*3)%3,111):
                if c.get(x,y) in('#dcb377','#a87846'): c.put(x,y,OUT)
    snowline(c,0,W,17,5);
    c.lone(); c.crumbs(); return c

def snapped():
    "a trunk snapped high above the ground, its top hanging down beside it"
    W,H=58,92; c=Canvas(W,H)
    limb(c,[(40,34,4.4),(28,48,3.8),(17,66,2.8),(9,84,1.6)],WOOD[:4],OUT,45,grain=(1.6,10),rough=.6)
    for p in ([(27,49,1.4),(20,46,1),(13,47,.5)],[(20,60,1.3),(12,58,.9),(6,60,.5)],[(16,69,1.1),(20,76,.8),(19,83,.5)],[(31,45,1.3),(30,54,.9),(33,62,.5)]): limb(c,p,WOOD[1:4],OUT,int(p[0][0]),rough=.3)
    t=limb(c,[(42,94,9),(41,76,7.4),(41,50,6.4),(42,28,5.8)],WOOD,OUT,46,grain=(1.7,14),rough=.75,caps=False)
    # the splinters of the break
    for x,h in ((36,19),(38,14),(40,22),(42,8),(44,17),(46,24)):
        for y in range(h,29+(x*5)%7): c.put(x,y,'#c79a62'); c.put(x+1,y,'#a87846'if y>h+2 else '#dcb377')
    for x,y in list(c.each()):
        if y<31 and c.get(x,y) in('#c79a62','#a87846','#dcb377') and not(c.get(x-1,y) and c.get(x+1,y) and c.get(x,y-1)): c.put(x,y,WOOD[1])
    for p in ([(46,56,1.8),(52,50,1.2),(56,43,.5)],[(36,70,1.6),(30,67,1),(27,62,.5)]): limb(c,p,WOOD[1:],OUT,int(p[0][0]),rough=.3)
    snowline(c,24,58,27,4); snowline(c,2,16,28,3); c.lone(); c.crumbs(); return c

def wall():
    "the far tangle: dark spruces with snapped and leaning trunks between them"
    W,H=336,62; c=Canvas(W,H); r=random.Random(14)
    sp=[['#4a6169','#536c74','#5d7780'],['#334b53','#3d5760','#48646c'],['#22373f','#2b434b','#365159']]
    def spruce(cx,h,w,pal,seed):
        q=random.Random(seed); top=H-h
        for y in range(top,H):
            t=(y-top)/h; tier=(t*h/6.4+.3)%1; half=max(.6,w*t**.72*(.55+.6*tier)+q.uniform(-1.1,1.1))
            for x in range(int(cx-half),int(cx+half)+1):
                s=(x-cx)/max(1,half); c.put(x,y,pal[2] if s>.35 and tier>.3 else pal[0] if s<-.45 or tier<.12 else pal[1])
        for y in range(top,H-4,7):
            if q.random()<.45: 
                x=cx+q.uniform(-.3,.4)*w*(y-top)/h
                for k in range(q.randint(2,3)): c.put(x+k,y+4,'#a9b9d2')
    x=-4
    while x<W+4: spruce(x,r.randint(34,54),r.uniform(8,11),sp[0],r.random()); x+=r.randint(9,16)
    for x0,x1,h in ((30,46,50),(88,70,44),(142,168,42),(206,200,56),(258,236,46),(312,322,54)):
        limb(c,[(x0,H,2.6),((x0+x1)/2,H-h*.5,2.1),(x1,H-h,1.2)],['#4b4349','#5c5257','#6e6266'],None,x0,rough=.5)
        for k in (.45,.62,.8):
            bx=x0+(x1-x0)*k; by=H-h*k; d=1 if r.random()<.5 else -1
            limb(c,[(bx,by,1),(bx+d*5,by-4,.6)],['#5c5257'],None,3)
    x=-2
    while x<W+4: spruce(x,r.randint(22,40),r.uniform(9,12),sp[1],r.random()); x+=r.randint(13,24)
    for x0,x1,h in ((8,-1,34),(60,84,30),(118,112,40),(176,150,26),(228,234,36),(286,264,30),(330,318,38)):
        limb(c,[(x0,H,2.9),((x0+x1)/2,H-h*.5,2.4),(x1,H-h,1.4)],['#332b31','#443a3e','#564a4c'],None,x0+1,rough=.5)
    x=2
    while x<W+4: spruce(x,r.randint(14,26),r.uniform(8,11),sp[2],r.random()); x+=r.randint(10,22)
    return c

def ground():
    c=Canvas(32,32); r=random.Random(3)
    for x,y in c.each(): c.put(x,y,'#bccae5')
    def dash(x,y,n,col):
        for k in range(n): c.c[y%32][(x+k)%32]=col
    for _ in range(26): dash(r.randrange(32),r.randrange(32),r.randint(2,5),'#b0bedb')
    for _ in range(9): dash(r.randrange(32),r.randrange(32),r.randint(1,3),'#d3e2f1')
    for _ in range(15): dash(r.randrange(32),r.randrange(32),r.randint(1,2),r.choice(['#8d8796','#77696b','#a39cab']))
    return c

def patch(W,H,seed,holes=.0):
    "dark litter laid bare in the snow, its edge ragged and with needles strewn round it"
    c=Canvas(W,H); n=noise(seed,(17,11)); f=noise(seed+1,(5,3)); g=noise(seed+2,(4.5,2.2)); r=random.Random(seed)
    for x,y in c.each():
        d=math.hypot((x+.5-W/2)/(W/2),(y+.5-H/2)/(H/2)); k=1-d-.38*(n(x,y)-.32)-.2*(f(x,y)-.5)
        if k>0.02:
            s=g(x,y)*.8+.12+(r.random()-.5)*.22; c.put(x,y,LIT[min(4,max(0,int(s*5)))] if k>.07 else '#8d7f8a')
        elif k>-.16 and r.random()<.09: 
            for q in range(r.randint(1,3)): c.put(x+q,y,LIT[2])
    for _ in range(W*H//330):
        x,y=r.randrange(W),r.randrange(H)
        if c.get(x,y) in LIT:
            for q in range(r.randint(3,6)): 
                if c.get(x+q,y): c.put(x+q,y+(q>2),r.choice([LIT[4],LIT[0]]) if q==0 else LIT[4])
    return c
A={'den':den,'uprooted':plate_side,'fallen':crossed,'snapped':snapped,'wall':wall,'ground':ground,'litter-broad':lambda:patch(170,112,5),'litter-small':lambda:patch(96,66,9)}
for k in (sys.argv[2:] or A): A[k]().save('lair-'+k,D)
