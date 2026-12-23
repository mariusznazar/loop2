import glob,struct,os
from PIL import Image
S='../../assets/sprites/'
def chunks(p):
    b=open(p,'rb').read();a=8;r=[]
    while a<len(b):
        n=struct.unpack('>I',b[a:a+4])[0];r.append(b[a+4:a+8].decode());a+=12+n
    return r
def frames(p,w):
    i=Image.open(p).convert('RGBA');return [i.crop((x,0,x+w,i.height)) for x in range(0,i.width,w)]
cols=set()
N={'idle':1,'run':5,'bite':5,'death':4}
F={v:{m:frames(f'v/{v}/{m}.png',64) for m in N} for v in '123'}
alpha=set()
for m in N:
    print(m,chunks(f'v/3/{m}.png'),os.path.getsize(f'v/3/{m}.png'))
    for f in F['3'][m]:
        for p in f.getdata():
            alpha.add(p[3])
            if p[3]: cols.add(p[:3])
print('colours',len(cols),'alpha',alpha)
fs=F['3']
for m in N:
    d=[f.tobytes() for f in fs[m]];print(m,'distinct',len(set(d)))
print('bite0==idle',fs['bite'][0].tobytes()==fs['idle'][0].tobytes())
# shared colours with every sprite of the game
for p in sorted(glob.glob(S+'*.png')):
    c={q[:3] for q in Image.open(p).convert('RGBA').getdata() if q[3]}
    k=c&cols
    if k: print('shared colour',os.path.basename(p),['#%02x%02x%02x'%x for x in k])
# best-shift silhouette IoU against each creature frame, both directions
def mask(f): return {(x,y) for y in range(f.height) for x in range(f.width) if f.getpixel((x,y))[3]>127}
def iou(a,b):
    best=0
    bx=min(x for x,_ in b);by=max(y for _,y in b);ax=min(x for x,_ in a);ay=max(y for _,y in a)
    for dx in range(-8,9):
        for dy in range(-4,5):
            t={(x-bx+ax+dx,y-by+ay+dy) for x,y in b};i=len(a&t);best=max(best,i/(len(a)+len(b)-i))
    return best
idle=mask(fs['idle'][0])
sizes={}
for n in ['wolf','bear','fox']:
    im=Image.open(S+n+'-idle.png');print(n,'idle sheet',im.size)
    for w in ({'wolf':[64]}.get(n) or [im.width]):
        g=mask(frames(S+n+'-idle.png',w)[0]);
        fl={(-x,y) for x,y in g};print('iou idle vs',n,round(iou(idle,g),3),'flipped',round(iou(idle,fl),3),'pixels',len(g),'w,h',max(x for x,_ in g)-min(x for x,_ in g)+1,max(y for _,y in g)-min(y for _,y in g)+1)
for v in '12': print('iou idle vs own',v,round(iou(idle,mask(F[v]['idle'][0])),3))
# loose pixels, edge colours
for m in N:
    for i,f in enumerate(fs[m]):
        a=mask(f);seen=set();comps=[]
        for s in a:
            if s in seen: continue
            q=[s];seen.add(s)
            for x,y in q:
                for d in ((1,0),(-1,0),(0,1),(0,-1)):
                    t=(x+d[0],y+d[1])
                    if t in a and t not in seen: seen.add(t);q.append(t)
            comps.append(len(q))
        touch=(sum((0,y) in a for y in range(32)),sum((63,y) in a for y in range(32)),sum((x,0) in a for x in range(64)))
        print(m,i,'components',comps,'touch L R T',touch,'bottom',sum((x,31) in a for x in range(64)))
# sheets
bg=(200,212,224,255)
def sheet(rows,out,s=5,sil=False):
    W=max(sum(f.width+4 for f in r) for r in rows);H=sum(max(f.height for f in r)+4 for r in rows)
    im=Image.new('RGBA',(W,H),bg);y=2
    for r in rows:
        x=2;h=max(f.height for f in r)
        for f in r:
            g=f
            if sil:
                g=Image.new('RGBA',f.size,(20,20,20,255));g.putalpha(f.getchannel('A').point(lambda v:255 if v>127 else 0))
            im.alpha_composite(g,(x,y+h-f.height));x+=f.width+4
        y+=h+4
    im.resize((W*s,H*s),0).save(out)
sheet([fs['idle']+fs['run'][:2],fs['run'][2:],fs['bite'][1:4],fs['bite'][4:]+fs['death'][:2],fs['death'][2:]],'all3.png',7)
t=[frames(S+'wolf-idle.png',64)[0]]+[Image.open(S+n+'-idle.png').convert('RGBA') for n in ('bear','fox')]
own=[F[v]['idle'][0] for v in '123']
sheet([own,t],'side.png',6);sheet([own,t],'side-sil.png',6,True)
sheet([frames(S+'wolf-run.png',64)[:5],fs['run'],frames(S+'wolf-bite.png',64)[:5],fs['bite'],frames(S+'wolf-death.png',64)[:4],fs['death']],'today-vs-3.png',5)
