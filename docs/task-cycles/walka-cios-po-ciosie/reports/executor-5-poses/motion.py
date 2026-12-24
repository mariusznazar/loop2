import json
from PIL import Image, ImageDraw
R=json.load(open(".runs/executor-5/rows.json")); OUT="docs/task-cycles/walka-cios-po-ciosie/reports/executor-5-poses/"
rows=["threat","bite","biteHeldOff","dodge","hurt","lostTurn","balanceLost","fall"]
SN=(188,202,229,255)
def cell(a,im):
    s=im["sheet"]; f=im["frame"]; sh=im.get("shift",{"forward":0,"up":0})
    p=Image.open(f"assets/sprites/{a}-{s}.png").convert("RGBA").crop((f*64,0,f*64+64,64))
    c=Image.new("RGBA",(84,76),SN); ImageDraw.Draw(c).line([(0,72 if a=="bear" else 60),(84,72 if a=="bear" else 60)],fill=(160,175,205,255))
    c.alpha_composite(p,(12-sh["forward"],12-sh["up"])); return c
for a in("bear","fox"):
    o=Image.new("RGB",(60+4*84*2,len(rows)*152),(255,255,255)); d=ImageDraw.Draw(o)
    for r,k in enumerate(rows):
        d.text((2,r*152+60),k[:10],fill=0)
        for i,im in enumerate(R[a][k]["images"]): o.paste(cell(a,im).resize((168,152),0).convert("RGB"),(60+i*168,r*152))
    o.save(OUT+a+"-rows-2x.png")
    # all rows moving at once, 100 ms to a picture, each row held 500 ms at its end
    T=24; fr=[]
    for t in range(T):
        g=Image.new("RGB",(4*170,2*168),(255,255,255)); d=ImageDraw.Draw(g)
        for n,k in enumerate(rows):
            m=R[a][k]; seq=[]
            for im in m["images"]: seq+= [im]*max(1,round(im.get("beats",1)*m["beatMs"]/100))
            im=seq[t%len(seq)] if m["repeats"] else seq[min(t%12,len(seq)-1)]
            x,y=(n%4)*170,(n//4)*168
            g.paste(cell(a,im).resize((168,152),0).convert("RGB"),(x,y+14)); d.text((x+4,y+1),k,fill=0)
        fr.append(g)
    fr[0].save(OUT+a+"-motion.gif",save_all=True,append_images=fr[1:],duration=100,loop=0)
    A,B=[Image.open(f"assets/sprites/{a}-poses.png").convert("RGBA").crop((f*64,0,f*64+64,64)).load() for f in(2,9)]
    op=[(x,y) for x in range(64) for y in range(64) if A[x,y][3] or B[x,y][3] ]
    print(a,"held-off first image vs loss of balance first image: pixels that differ",sum(A[q]!=B[q] for q in op),"of",len(op),"; silhouette only",sum((A[q][3]>0)!=(B[q][3]>0) for q in op))
    # mage, creature, dust in their places of the scene
    pu=[]
    def put(f,n,w,X,Y):
        b=Image.open(f"assets/sprites/{f}.png").convert("RGBA").crop((n*w,0,n*w+w,999 if w==0 else Image.open(f"assets/sprites/{f}.png").height)).getbbox()
        pu.append(f"--put assets/sprites/{f}.png@{X+b[0]},{Y+b[1]}#{n}/{w}")
    sink={"bear":4,"fox":16}[a]
    for j,f in enumerate((0,2,9)):
        X=-14+j*110
        mh=Image.open("assets/sprites/mage-idle.png").height
        put("mage-idle",0,64,X,144-mh); put(a+"-poses",f,64,X+46,144+sink-64); put("dust",1,16,X+45-8,144-3-16)
    open(f".runs/executor-5/{a}-layers.txt","w").write(" ".join(pu))
