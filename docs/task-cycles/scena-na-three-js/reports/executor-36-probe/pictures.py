from PIL import Image, ImageDraw
R=".runs/executor-36/"
def lab(img,text):
    out=Image.new("RGB",(img.width,img.height+16),"white"); out.paste(img,(0,16)); ImageDraw.Draw(out).text((4,2),text,fill="black"); return out
def stack(imgs,gap=8,horizontal=False):
    w=sum(i.width for i in imgs)+gap*(len(imgs)-1) if horizontal else max(i.width for i in imgs)
    h=max(i.height for i in imgs) if horizontal else sum(i.height for i in imgs)+gap*(len(imgs)-1)
    out=Image.new("RGB",(w,h),"white"); p=0
    for i in imgs:
        out.paste(i,(p,0) if horizontal else (0,p)); p+=(i.width if horizontal else i.height)+gap
    return out
def op(p): return Image.open(R+p).convert("RGB")
# scene beside the trial
trial=Image.open("(the trial's worktree)/.runs/shots/full-1440-1.png").convert("RGB")
stack([lab(op("shots/desk-scene.png"),"the game, computer layout, 672x304"),lab(trial,"the trial on three.js, window 1440")],horizontal=True).save(R+"beside-trial.png")
# effects
def crop(p,box,k=4): im=op(p).crop(box); return im.resize((im.width*k,im.height*k),Image.NEAREST)
dust=stack([lab(crop("shots/held/miss-stick-01020.png",(130,200,260,290)),"dust of a miss at the sticks"),lab(crop("shots/held/miss-moss-01020.png",(40,200,170,290)),"at the moss"),lab(crop("shots/held/wolfRight-02500.png",(100,200,230,290)),"dust of a scuffle, wolf"),lab(crop("shots/new/otulina-2.png",(60,190,190,280)),"glow of Otulina")],horizontal=True)
specks=lab(op("shots/held/done-01400.png"),"specks of light after a completion")
stack([dust,specks]).save(R+"effects.png")
