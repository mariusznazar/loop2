import json,sys
sys.path.insert(0,'tools')
from PIL import Image,ImageDraw,ImageFont
import movesheet as ms
SKY=(170,188,215,255);LAND=(96,120,84,255);INK=(28,34,48);BG=(236,239,245,255);W=1900
F=lambda n:ImageFont.truetype('a system font folder/segoeui.ttf',n);FB=lambda n:ImageFont.truetype('a system font folder/segoeuib.ttf',n)
N=json.load(open('look/moves.json'));O=json.load(open('look/moves-old.json'));RN=json.load(open('look/ready.json'))
new=dict(ms.C); out=[]
def draw(l,old):
    ms.C.clear(); ms.A='wt/assets/sprites/'
    if old:
        for f in('cook-start-head-parts.png','cook-start-head.png','held-lantern.png'): ms.C[f]=Image.open('old/'+f).convert('RGBA')
    return ms.draw(l,110,100,22,24)
def cells(ls,S,old,bb):
    r=[]
    for l in ls:
        i=draw(l,old).crop((bb[0],bb[1],bb[2],92)); c=Image.new('RGBA',i.size,SKY); ImageDraw.Draw(c).rectangle([0,88-bb[1],i.width,i.height],fill=LAND); c.alpha_composite(i); r.append(c.resize((c.width*S,c.height*S),0))
    return r
def box(a,b):
    bs=[draw(l,True).getbbox() for l in a]+[draw(l,False).getbbox() for l in b]; return min(x[0] for x in bs)-4,min(x[1] for x in bs)-4,max(x[2] for x in bs)+4
def title(t,s=None):
    im=Image.new('RGBA',(W,92 if s else 60),BG);d=ImageDraw.Draw(im);d.text((24,10),t,font=FB(32),fill=INK)
    if s:d.text((24,56),s,font=F(20),fill=INK)
    out.append(im)
def groups(gs): # (label, cells)
    x=24;line=[]
    def fl(line):
        h=max(c.height for _,_,cs in line for c in cs); im=Image.new('RGBA',(W,h+44),BG);d=ImageDraw.Draw(im)
        for x,n,cs in line:
            d.text((x,2),n,font=F(20),fill=INK)
            for c in cs: im.paste(c,(x,32));x+=c.width+2
        out.append(im)
    for n,cs in gs:
        w=max(sum(c.width+2 for c in cs),int(F(20).getlength(n)))+22
        if x+w>W-10 and line: fl(line);line=[];x=24
        line.append((x,n,cs));x+=w
    fl(line)
title('Kucharz: przed i po poprawkach'); title('1. Lampa','Ten sam ruch, dwie klatki: trzyma lampę i pochyla ją do trawy.')
for w,n in(('cook','kucharz'),('craftsman','rzemieślnik')):
    a,b=O[w]['lantern'],N[w]['lantern'];bb=box(a,b)
    for S,t in((6,'powiększony 6 razy'),(2,'wielkość z gry na komputerze'),(1,'wielkość z gry na wąskim telefonie')):
        groups([(n+' — przed ('+t+')',cells(a,S,True,bb)),(n+' — po',cells(b,S,False,bb))])
L=[Image.open(f).convert('RGBA') for f in('old/held-lantern.png','wt/assets/sprites/held-lantern.png')]
def lone(i):
    r=[]
    for k in(0,1):
        c=Image.new('RGBA',(18,17),SKY);c.alpha_composite(i.crop((k*i.width//2,0,(k+1)*i.width//2,i.height)),(2,2));r.append(c.resize((180,170),0))
    return r
groups([('sama lampa — przed (10 razy)',lone(L[0])),('sama lampa — po',lone(L[1]))])
import arkusz_t
title('2. Chusta przy głowie odchylonej do tyłu','Każda klatka, w której kucharz odchyla głowę albo leży. Po lewej przed, po prawej po.')
g=[]
R=[('cook/none',c,t) for c,t in((10,'pada, klatka 1'),(15,'pada, klatka 6'),(16,'pada, klatka 7'),(17,'leży'))]
for k,c,t in R:
    l=RN[k][c];bb=box([l],[l]);g.append((t,cells([l],4,True,bb)+cells([l],4,False,bb)))
raised=json.load(open('look/raised.json'));seen=0
for n,i in raised:
    a,b=O['cook'][n][i],N['cook'][n][i];bb=box([a],[b]);g.append((arkusz_t.T[n]+', klatka %d'%(i+1),cells([a],4,True,bb)+cells([b],4,False,bb)))
groups(g);print(len(g))
H=sum(i.height for i in out);s=Image.new('RGB',(W,H+10),BG[:3]);y=0
for i in out:s.paste(i.convert('RGB'),(0,y));y+=i.height
s.save('.runs/show/kucharz-przed-po.png');print(s.size)
