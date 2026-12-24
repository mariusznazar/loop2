import sys; sys.path.insert(0,".runs/executor-5")
import bear,fox
from PIL import Image
for a,m in (("bear",bear),("fox",fox)):
    s=Image.new("RGBA",(704,64))
    for i,f in enumerate(m.P): s.paste(f,(i*64,0))
    s.save(f".runs/executor-5/{a}-strip.png")
    from look import sheet
    src=set()
    for t in ("idle","run","bite","death"): src|={c for _,c in Image.open(f"assets/sprites/{a}-{t}.png").convert("RGBA").getcolors(9999) if c[3]}
    n={c for _,c in s.getcolors(9999) if c[3]}
    print(a,"colours",len(n),"new:",n-src,"alphas",{c[3] for _,c in s.getcolors(9999)})
