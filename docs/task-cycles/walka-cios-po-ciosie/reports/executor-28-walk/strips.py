"""One row a turn, shuffled; frames of the turn blended by windows of W frames (an eye keeps some 50 ms)."""
import json,random,sys
from PIL import Image,ImageDraw
W=int(sys.argv[1]); random.seed(int(sys.argv[2]))
k=json.load(open(".runs/executor-28/COVER.json")); rows=[]
for n,f in k.items():
    p=f["pace"]; skip=1000//p; start=750 if p==2 else 475; end=(5000//p)+skip; T=(end-start)/f["N"]
    for a,t in f["picks"]:
        b=start+t*T+T*0.45; e=start+(t+1)*T
        fr=[i for i in range(160) if b<=skip+16*(i+1)<e]
        rows.append((n,f["label"],a,fr))
random.shuffle(rows); C=(230,120,560,304); out=[]
for r,(n,l,a,fr) in enumerate(rows):
    ims=[]
    for s in range(0,len(fr),W):
        g=[Image.open(f".playwright-cli/shots/{n}-{i:03d}.png").convert("RGB").crop(C) for i in fr[s:s+W] ]
        if len(g)<W and s: continue
        im=g[0]
        for j,x in enumerate(g[1:],2): im=Image.blend(im,x,1/j)
        ims.append(im.resize((264,147),Image.LANCZOS))
    out.append(ims)
per=max(map(len,out)); cols=2; h=149
S=Image.new("RGB",(cols*(per*266+30),((len(rows)+1)//2)*h),(255,255,255)); d=ImageDraw.Draw(S)
for r,ims in enumerate(out):
    x0=(r%2)*(per*266+30); y=(r//2)*h; d.text((x0+4,y+60),str(r+1),fill=(0,0,0))
    for c,im in enumerate(ims): S.paste(im,(x0+30+c*266,y))
half=S.height//2//h*h
S.crop((0,0,S.width,half)).save(".runs/executor-28/strips1.png"); S.crop((0,half,S.width,S.height)).save(".runs/executor-28/strips2.png")
json.dump([(l,a,n,fr) for n,l,a,fr in rows],open(".runs/executor-28/STRIPS.json","w")); print(S.size,len(rows))
