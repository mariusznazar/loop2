from PIL import Image
from collections import Counter
V="assets/sprite-variants/";O=".runs/review-whole/old/"+V;BG=(205,216,224,255)
def fr(p):
    im=Image.open(p).convert("RGBA");return [im.crop((i*64,0,i*64+64,im.height)) for i in range(im.width//64)]
def sheet(rows,out,z,top):
    H=[r[0].height-top for r in rows];o=Image.new("RGBA",(64*max(map(len,rows)),sum(H)),BG);y=0
    for r,h in zip(rows,H):
        for i,f in enumerate(r):o.alpha_composite(f.crop((0,top,64,f.height)),(i*64,y))
        y+=h
    o.resize((o.width*z,o.height*z),0).save(".runs/review-whole/"+out)
w="creatures/wolf/3/";m="characters/elementalMage/"
sheet([fr(b+w+k+".png") for k in("run","bite","death") for b in(O,V)],"w3.png",5,0)
sheet([fr(b+m+k+".png") for k in("1/run","1/bend","1-kaftan/bend","2/bend","2/death","2-kaftan/death") for b in(O,V)],"m.png",4,24)
sheet([fr(b+m+"3-kaftan/"+k+".png") for k in("bend","death") for b in(O,V)],"m3.png",4,24)
import glob
def comps(f):
    P={(x,y) for x in range(64) for y in range(f.height) if f.getpixel((x,y))[3]};n=0
    while P:
        n+=1;s=[P.pop()]
        while s:
            x,y=s.pop()
            for a in(-1,0,1):
                for b in(-1,0,1):
                    q=(x+a,y+b)
                    if q in P:P.remove(q);s.append(q)
    return n
for p in sorted(glob.glob(V+"*/*/*/*.png")):
    p=p.replace(chr(92),"/");a,b=fr(".runs/review-whole/old/"+p),fr(p)
    d=[i+1 for i,(x,y) in enumerate(zip(a,b)) if x.tobytes()!=y.tobytes()]
    if d or len(a)!=len(b):print(p[23:],"changed frames",d,"boxes",[b[i-1].getchannel("A").getbbox() for i in d],"pieces",[comps(b[i-1]) for i in d],"old top",[a[i-1].getchannel("A").getbbox()[1] for i in d])
c=Counter()
for k in("idle","run","bite","death"):
    for f in fr(V+w+k+".png"):
        for y in range(32):
            for x in range(64):
                q=f.getpixel((x,y))
                assert q[3] in(0,255)
                if q[3] and any(0<=x+a<64 and 0<=y+b<32 and not f.getpixel((x+a,y+b))[3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):c["#%02x%02x%02x"%q[:3]]+=1
print("wolf 3 edge",c.most_common());print("bite1==idle",fr(V+w+"bite.png")[0].tobytes()==fr(V+w+"idle.png")[0].tobytes())
allc=set()
for p in glob.glob("assets/sprites/*.png"):allc|={q for _,q in Image.open(p).convert("RGBA").getcolors(999999) if q[3]}
for p in glob.glob(V+"*/*/*/*.png"):
    s={q for _,q in Image.open(p).convert("RGBA").getcolors(999999) if q[3]}&allc
    if s:print(p,"shares",s)
