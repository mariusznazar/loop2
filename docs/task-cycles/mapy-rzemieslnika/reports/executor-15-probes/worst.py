import re,sys,glob
from PIL import Image
tok=open("../../src/browser/tokens.css",encoding="utf8").read()
T=[(lambda c:c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4)(i/255) for i in range(256)]
lum=lambda p:.2126*T[p[0]]+.7152*T[p[1]]+.0722*T[p[2]]
def t(n):
    h=re.search(n+": #([0-9a-fA-F]{6});",tok)[1]; return lum([int(h[i:i+2],16) for i in (0,2,4)])
O,F=t("--scene-frost-outline"),t("--scene-frost-fill")
r=lambda a,b:(max(a,b)+.05)/(min(a,b)+.05)
q=lambda p:max(r(O,lum(p)),r(F,lum(p)))
for m in sys.argv[1:]:
    row=[]
    for s in range(4):
        best=(9e9,)
        files=glob.glob(f"frost/{m}-*-?-{s}-?.png"); assert len(files)==16
        for f in files:
            im=Image.open(f).convert("RGB"); w,h=im.size; k=w//336; e=16*k
            assert w in (336,672) and h==152*k,(f,im.size)
            px=set()
            for box in [(0,0,w,e),(0,h-e,w,h),(0,0,e,h),(w-e,0,w,h)]:
                px|={c for _,c in im.crop(box).getcolors(1<<20)}
            for p in px:
                v=q(p)
                if v<best[0]: best=(v,"#%02x%02x%02x"%p,f[6:])
        row.append(best)
    print(m,[b[1] for b in row],[round(b[0],4) for b in row],[b[2] for b in row])
