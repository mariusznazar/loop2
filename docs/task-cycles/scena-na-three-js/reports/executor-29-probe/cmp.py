import sys,glob,os
from PIL import Image
tot=0
for f in sorted(glob.glob('.runs/executor-29/shots/base-m-*.png')):
    n=os.path.basename(f)[7:]; m=Image.open(f).convert('RGB'); a=Image.open(f.replace('base-m','new-s')).convert('RGB'); b=Image.open(f.replace('base-m','base-s')).convert('RGB')
    assert m.size==a.size==b.size
    pm,pa,pb=m.load(),a.load(),b.load(); w,h=m.size; inside=bad=0; worst=0; glow=0; gb=0
    for y in range(h):
        for x in range(w):
            c=pm[x,y]
            if c==(255,0,255): continue
            if pb[x,y]!=c: # partly transparent: the ground shows through
                glow+=1; continue
            inside+=1
            d=max(abs(p-q) for p,q in zip(pa[x,y],c))
            if d>0: bad+=1; worst=max(worst,d)
    print(n[:-4],m.size[0],'opaque',inside,'differ',bad,'worst',worst,'transparent',glow)
