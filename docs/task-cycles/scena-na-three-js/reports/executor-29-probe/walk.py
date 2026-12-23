# finds a frame of the run sheet, each pixel of it 2x2 pixels of the canvas, in every shot of a walk
import glob
from PIL import Image, ImageOps
S=Image.open('assets/sprites/mage-run.png').convert('RGBA')
fr=[]
for k in range(6):
    f=S.crop((k*64,0,k*64+64,64)); fr+= [(k,'R',f),(k,'L',ImageOps.mirror(f))]
def pts(f):
    p=f.load(); return [(x,y,p[x,y][:3]) for y in range(64) for x in range(64) if p[x,y][3]==255]
P=[(k,d,pts(f)) for k,d,f in fr]
for f in sorted(glob.glob('.runs/executor-29/shots/new-m-tour*.png')):
    im=Image.open(f).convert('RGB'); a=im.load(); hit=None
    for k,d,q in P:
        for X in range(-64,672-40):
            ok=True
            for x,y,c in q[::7]+q:
                for dx in (0,1):
                    for dy in (0,1):
                        u=X+2*x+dx
                        if 0<=u<672 and a[u,144+2*y+dy]!=c: ok=False; break
                    if not ok: break
                if not ok: break
            if ok: hit=(k,d,X); break
        if hit: break
    print(f.split('new-m-')[1], hit)
