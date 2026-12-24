import os
from PIL import Image
D='.runs/executor-26/frost/'
L=lambda c:sum(k*((v/255/12.92) if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for k,v in zip((.2126,.7152,.0722),c))
r=lambda a,b:(max(a,b)+.05)/(min(a,b)+.05)
H=lambda s:tuple(int(s[i:i+2],16) for i in (0,2,4))
lo,lf=L(H('234756')),L(H('f3fbff'))
for m in ('wastelandDen','wastelandDen2','wasteland3'):
    out=[]
    for how in ('zero','full','solved','death'):
        best=(9,None,None); n=0
        for w,S in (('pc',2),('phone',1)):
            for fire in ('none','flame'):
                for t in (900,2900,5000):
                    p=f'{D}{w}-{m}-{how}-{fire}-{t}.png'
                    if not os.path.exists(p): continue
                    n+=1; im=Image.open(p).convert('RGB'); W,Hh=im.size; k=16*S; cs=set()
                    for b in ((0,0,W,k),(0,Hh-k,W,Hh),(0,0,k,Hh),(W-k,0,W,Hh)): cs|={c for _,c in im.crop(b).getcolors(10**7)}
                    for c in cs:
                        l=L(c); v=max(r(l,lo),r(l,lf))
                        if v<best[0]: best=(v,'#%02x%02x%02x'%c,w+fire)
        out.append((best[1],round(best[0],3),n))
    print(m,out)
