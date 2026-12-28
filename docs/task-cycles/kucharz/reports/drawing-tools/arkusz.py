# the sheet for the human, labelled in Polish
import json,sys,os
sys.path.insert(0,'tools')
from PIL import Image,ImageDraw,ImageFont
import movesheet as ms, fig, gears
A='.runs/show/arkusz-kucharza.png'
SKY=(170,188,215,255); LAND=(96,120,84,255); INK=(28,34,48)
F=lambda n:ImageFont.truetype('a system font folder/segoeui.ttf',n); FB=lambda n:ImageFont.truetype('a system font folder/segoeuib.ttf',n)
ready=json.load(open('look/ready.json')); mv=json.load(open('look/moves.json'))
W=2400; M=30; out=[]
def strip(h): return Image.new('RGBA',(W,h),(236,239,245,255))
def title(t,sub=None):
    im=strip(96 if sub else 64); d=ImageDraw.Draw(im); d.text((M,12),t,font=FB(34),fill=INK)
    if sub: d.text((M,58),sub,font=F(22),fill=INK)
    out.append(im)
def cellimg(im,S,ground): # im: RGBA crop; ground: its row of the line of feet
    o=Image.new('RGBA',im.size,SKY); ImageDraw.Draw(o).rectangle([0,ground,im.width,im.height],fill=LAND); o.alpha_composite(im); return o.resize((im.width*S,im.height*S),0)
def flow(groups,S):
    # groups: (label,[cells]); laid left to right, a group never split
    x,y,hh=M,0,0; lines=[[]]
    for g in groups:
        w=max(sum(c.width for c in g[1]),int(F(22).getlength(g[0])))+4
        if x+w>W-M and lines[-1]: lines.append([]); x=M
        lines[-1].append((x,g)); x+=w+26
    for l in lines:
        h=max(c.height for _,g in l for c in g[1]); im=strip(h+50); d=ImageDraw.Draw(im)
        for x,g in l:
            d.text((x,4),g[0],font=F(22),fill=INK); px=x
            for c in g[1]: im.paste(c,(px,36)); px+=c.width
        out.append(im)
def trim(ims,S,ground): # one box for a group: what its images fill, with room
    bs=[i.getbbox() for i in ims]; l=min(b[0] for b in bs)-5; r_=max(b[2] for b in bs)+5; t=min(b[1] for b in bs)-5
    return [cellimg(i.crop((l,t,r_,ground+4)),S,ground-t) for i in ims]
def rds(key,cs,S): return trim([ms.draw(ready[key][c],110,100,22,24) for c in cs],S,88)
def rd(key,c,S,box=(4,8,78,74)): # ready frame, room round the frame for weapons
    im=ms.draw(ready[key][c],100,90,18,14); return cellimg(im.crop((box[0],box[1],box[2]+8,box[3]+12)),S,78-box[1])
T={'gatherSticks':'zbiera patyki','gatherBerries':'zbiera jagody','gatherMoss':'zbiera mech','gatherFibre':'zbiera włókno','gatherStone':'zbiera kamienie','gatherMushroom':'zbiera grzyby','gatherHerb':'zbiera zioła','explore':'zwiad (luneta)','wander':'wędruje','emptySack':'opróżnia worek','layHearth':'układa palenisko','lightHearth':'rozpala palenisko dłonią','strikeOverHearth':'krzesze ogień nad paleniskiem','feedFire':'dokłada do ognia','lightBranch':'zapala gałąź','strikeOnBranch':'krzesze ogień na gałąź','eat':'je','tend':'opatruje ranę','putOn':'zakłada rzecz','hammer':'młotkuje','pick':'kuje kilofem','bindHandle':'wiąże trzonek','sharpen':'ostrzy','sew':'szyje','wrap':'owija','sense':'szuka różdżką','renew':'odnawia (kula światła)','strike':'uderza','kick':'kopie','dodge':'robi unik','castSpark':'rzuca iskrę','castGust':'rzuca podmuch','castGale':'rzuca wichurę','castEmber':'rzuca żar','castFrost':'rzuca mróz','pressWound':'uciska ranę','takeHit':'dostaje cios','holdOffHit':'osłania się','standReady':'stoi w gotowości','pryHearth':'podważa palenisko łomem','ringBell':'dzwoni','raiseLight':'unosi światło','throwWeapon':'rzuca bronią','kickPaw':'kopie w łapę'}
assert set(T)|{'lantern'}==set(mv['cook']), set(mv['cook'])^set(T)
def move(who,n,S=3): return trim([ms.draw(l,110,100,22,24) for l in mv[who][n]],S,88)
title('Kucharz — arkusz rysunków','Każdy obrazek jest złożony z plików gry, powiększony bez wygładzania. Kucharza nie ma jeszcze w grze.')
title('1. Obok maga i rzemieślnika')
flow([(n,[rd(w+'/none',0,8,(12,30,72,74))]) for w,n in(('elementalMage','mag'),('craftsman','rzemieślnik'),('cook','kucharz'))],8)
for r,cs in(('stoi',range(4)),('biegnie',range(4,10))):
    flow([(n+' — '+r,rds(w+'/none',cs,3)) for w,n in(('elementalMage','mag'),('craftsman','rzemieślnik'),('cook','kucharz'))][:3],3)
title('2. Kucharz stoi, biegnie i pada: wszystkie klatki')
for r,cs in(('stoi (4 klatki)',range(4)),('biegnie (6 klatek)',range(4,10)),('pada i leży (8 klatek)',range(10,18))): flow([(r,rds('cook/none',cs,4))],4)
title('3. Ubrania, tarcza i nosidło na kucharzu','Od lewej: stoi, cztery klatki biegu, pada (trzy klatki), leży. Napierśnik wejdzie do gry dopiero z gałęzią rzeczy z pieca.')
k=fig.Fig('cook'); k.im['breastplate']=Image.open('tools/plate/breastplate.png').convert('RGBA'); fr=[f for n in k.frames for f in k.frames[n]]
NG=[([],'ubranie startowe: żółta chusta, fartuch'),(['fiber-cap'],'czapka z włókna zamiast chusty'),(['fiber-tunic'],'kaftan z włókna'),(['leather-tunic'],'kaftan ze skóry'),(['fur-tunic'],'kaftan z futra'),(['breastplate'],'napierśnik (wariant 1)'),(['fiber-leggings'],'nogawice z włókna'),(['hide-shield'],'tarcza ze skóry'),(['hide-carrier'],'nosidło ze skóry'),(['fiber-cap','fur-tunic','fiber-leggings','hide-shield','hide-carrier'],'komplet: czapka, futro, nogawice, tarcza, nosidło'),(['fiber-cap','breastplate','fiber-leggings','hide-shield'],'komplet z napierśnikiem')]
for g,n in NG:
    cs=[]
    for i in [0,4,6,7,8,11,13,14,17]:
        im,b=k.frame(fr[i],gears.outfit(g)); cs.append(cellimg(im.crop((2,20,64,68)) if im.height>=68 else (lambda q:(q.paste(im.crop((2,20,64,64)),(0,0)),q)[1])(Image.new('RGBA',(62,48),(0,0,0,0))),4,44))
    flow([(n,cs)],4)
title('4. Rzeczy w ręce','Od lewej: stoi, trzy klatki biegu, pada (trzy klatki), leży. Żelazny kilof wejdzie do gry dopiero z gałęzią rzeczy z pieca.')
for w,n in(('stick','kij'),('club','maczuga'),('stoneKnife','kamienny nóż'),('spear','włócznia'),('fangKnife','nóż z kła'),('sword','miecz'),('pickaxe','kilof'),('iron','żelazny kilof (wariant 1)')):
    if w=='iron':
        for l in ready['cook/pickaxe']:
            for q in l:
                if q['picture']['file']=='held-pickaxe.png': q['picture']['file']='held-iron-pickaxe.png'
        ms.C['held-iron-pickaxe.png']=Image.open('look/held-iron-pickaxe.png').convert('RGBA'); w='pickaxe'
    flow([(n,rds('cook/'+w,(0,4,6,7,11,13,14,17),4))],4)
title('5. Lampa w ręce','Ruch jest ten sam co przy krzesaniu ognia; zmienia się tylko rzecz w ręce.')
flow([('lampa — '+n,move(w,'lantern',5)) for w,n in(('cook','kucharz'),('craftsman','rzemieślnik'))],5)
lam=Image.open('wt/assets/sprites/held-lantern.png').convert('RGBA'); flow([('sama lampa: prosto i pochylona',[cellimg(lam.crop((i*14-0,0,i*14+14,10)),12,10) for i in(0,1)])],12)
title('6. Kucharz w każdym ruchu: wszystkie klatki')
flow([(T[n],move('cook',n)) for n in T],3)
H=sum(i.height for i in out); s=Image.new('RGB',(W,H),(236,239,245)); y=0
for i in out: s.paste(i.convert('RGB'),(0,y)); y+=i.height
os.makedirs(os.path.dirname(A),exist_ok=True); s.save(A); print(s.size)
