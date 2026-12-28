# Draws the materials of the cook (assets/sprite-sources/cook/) from the grids and limb shapes below.
import json, math, os, sys
from PIL import Image
OUT = 'wt/assets/sprite-sources/cook/'
PLATE = '--plate' in sys.argv
DRAW = {'farArm':0,'farLeg':1,'nearLeg':2,'torso':3,'head':4,'nearArm':5}
ARMS = ['straight','slanted','bent','folded']; LEGS = ['straight','ahead','behind','bent']
def pal(s): return {p[0]:p[2:] for p in s.split()}
SKIN = pal('k:6b3f33 s:b97f62 t:dba583 u:f0c6a4')
BODY = {**SKIN, **pal('h:3a2418 H:5e3a22 J:86552f r:d98c74 E:2b1c24 m:4a4038 n:8a7a66 o:b3a58c p:d3c8b0 b:1f1719 B:38292a C:51403d D:6d5852')}
START = pal('o:6e4a1c y:a97830 Y:d6a644 Z:f2d070 w:6d6457 W:b3a893 V:e2dac6 X:f7f1e2 g:1f3327 G:335a3c L:4f7f50 l:79a868 p:33241b P:5c4433 Q:7a5d46 R:97785c')
FIBER = pal('a:4a3018 b:5f3f20 c:6f5224 d:7d562e e:9a7040 f:a88543 g:cfae66 h:ead193')
LEATHER = pal('a:2b1a12 b:3b1f12 c:4f3322 d:6b3a1e e:94552a f:b9763e g:d6a644 i:d79a5c h:e2bd84')
FUR = pal('a:2a1e1b b:4a342a c:6a4e3d d:8a6b52 e:83735f f:aa8a6b g:ab9a81 h:cdbea3 i:e6dbc5')
SHIELD = pal('a:33241b b:6b4526 c:a07040 d:83735f e:ab9a81 f:cdbea3')
PACK = pal('a:2a1e1b b:4a342a c:5a4234 d:6a4e3d e:7a5c2c f:8a6b52 g:83735f h:ab9a81 i:cfae66 j:cdbea3')
METAL = pal('a:2b1a12 b:262a34 c:6b3a1e d:3c4353 e:596273 f:d6a644 g:98a3b1 h:e3eaee')
NAMES = ['body','start','fiber-cap','fiber-tunic','leather-tunic','fur-tunic','fiber-leggings','hide-shield','hide-carrier'] + (['breastplate'] if PLATE else [])
L = {n: Image.new('RGBA',(192,288),(0,0,0,0)) for n in NAMES}
def rgb(h): return tuple(bytes.fromhex(h))+(255,)
def put(layer, part, col, px, palette):
    im = L.get(layer)
    if im is None: return
    for (x,y),c in px.items():
        assert 0<=x<48 and 0<=y<48,(layer,part,col,x,y)
        im.putpixel((col*48+x, DRAW[part]*48+y), rgb(palette[c]))
def grid(text, x0, y0):
    return {(x0+x,y0+y):c for y,r in enumerate(text.strip('\n').split('\n')) for x,c in enumerate(r) if c not in '. '}
def move(px, f): 
    o={}
    for (x,y),c in px.items():
        dx,dy=f(x,y); o[(x+dx,y+dy)]=c
    return o
lean = lambda x,y: (round((30-y)*3/11),0) if y<30 else (0,0)

# ---- limbs: a line of points with radii; tones by the side the light (from the right, above) falls on
def limb(points, tones, start=-9, end=None, grow=0.0, light=(0.85,-0.55)):
    """tones: outline, shade, mid, light. `start` and `end` cut it along the line, in pixels from its start."""
    segs=[];s=0
    for (a,b) in zip(points,points[1:]):
        l=math.hypot(b[0]-a[0],b[1]-a[1]); segs.append((a,b,s,l)); s+=l
    end = s+9 if end is None else end
    ins={}
    for y in range(48):
        for x in range(48):
            best=None
            for i,(a,b,s0,l) in enumerate(segs):
                ux,uy=(b[0]-a[0])/l,(b[1]-a[1])/l
                raw=(x-a[0])*ux+(y-a[1])*uy
                t=max(0,min(l,raw)); cx,cy=a[0]+ux*t,a[1]+uy*t
                r=a[2]+(b[2]-a[2])*t/l+grow; d=math.hypot(x-cx,y-cy)
                if d<=r and (best is None or d/r<best[0]):
                    along=s0+(raw if (i==0 and raw<0) or (i==len(segs)-1 and raw>l) else t)
                    best=(d/r,((x-cx)*light[0]+(y-cy)*light[1])/r,along)
            if best and start<=best[2]<=end: ins[(x,y)]=best
    out={}
    for (x,y),(d,n,al) in ins.items():
        edge=any((x+i,y+j) not in ins for i,j in ((1,0),(-1,0),(0,1),(0,-1)))
        out[(x,y)]=tones[0] if edge else tones[3] if n>0.18 else tones[1] if n<-0.22 else tones[2]
    return out
R=2.35
ARM={'straight':[(24,20,R),(24,26,2.3),(24.4,28,2.6)],
     'slanted':[(24,20,R),(28.4,24.4,2.3),(30,26,2.85)],
     'bent':[(24,20,R),(24,23.6,2.45),(29,24,2.2),(31,24,2.75)],
     'folded':[(24,20,R),(25,23,2.4),(28.7,21,2.2),(30,19,2.7)]}
HAND={'straight':(24,28),'slanted':(30,26),'bent':(31,24),'folded':(30,19)}
def far(p,*pairs):  # the far limb in darker tones
    q=dict(p)
    for a,b in pairs: q[a]=p[b]
    return q
LEN={'straight':8,'slanted':8.4,'bent':9.6,'folded':9.2}
for i,name in enumerate(ARMS):
    for part in ('nearArm','farArm'):
        f = part=='farArm'
        put('body',part,i,limb(ARM[name],'kstu'),far(SKIN,('u','t'),('t','s')) if False else (SKIN if not f else {**SKIN,'u':SKIN['t'],'t':'cb9374'}))
        n=LEN[name]
        put('start',part,i,limb(ARM[name],'gGLl',end=n*0.56,grow=0.75),START if not f else far(START,('l','L'),('L','G'),('G','G')))
        pf=far(FIBER,('h','g'),('g','f'))
        put('fiber-tunic',part,i,limb(ARM[name],'cfgh',end=n*0.74,grow=0.45),FIBER if not f else pf)
        put('leather-tunic',part,i,limb(ARM[name],'bdef',end=n*0.5,grow=0.6),LEATHER if not f else far(LEATHER,('f','e'),('e','d')))
        hem={k:'h' if c!='b' else c for k,c in limb(ARM[name],'bdef',start=n*0.5-1.6,end=n*0.5,grow=0.6).items()}
        edge={k:c for k,c in limb(ARM[name],'bdef',end=n*0.5-0.9,grow=0.6).items()}
        whole=limb(ARM[name],'bdef',end=n*0.5,grow=0.6)
        put('leather-tunic',part,i,{k:'h' if not f else 'i' for k,c in whole.items() if c=='b' and k not in edge and all((k[0]+dx,k[1]+dy) in limb(ARM[name],'bdef',end=n*0.5+3,grow=0.6) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)))},LEATHER)
        fur=limb(ARM[name],'acdf',end=n*0.78,grow=0.95)
        tex={}
        inner=limb(ARM[name],'acdf',end=n*0.78-1.9,grow=0.95)
        for (x,y),c in fur.items():
            if (x,y) not in inner: c='e' if c=='a' else 'gh'[(x+y)%2]
            elif c!='a': c={'c':'bc','d':'dc','f':'fd'}[c][(x*2+y*3)%5<2]
            tex[(x,y)]=c
        put('fur-tunic',part,i,tex,FUR if not f else far(FUR,('f','d'),('d','c'),('h','g')))
        put('breastplate',part,i,limb(ARM[name],'begh',end=3.1,grow=0.95),METAL if not f else far(METAL,('h','g'),('g','e'),('e','d')))

LR=2.6
LEG={'straight':[(24,20,LR),(24,28,2.35)],'ahead':[(24,20,LR),(28,26,2.35)],
     'behind':[(24,20,LR),(23.6,23,2.5),(19.5,26.4,2.3)],'bent':[(24,20.4,LR),(27.6,20.6,2.7),(28,24,2.3)]}
BOOT={'straight':('''
bBCCb..
bBBCDb.
bBBBCDb
bbbbbbb''',22,28),'ahead':('''
.bBCb...
bBBCDb..
bBBBCDbb
.bBBBCDb
..bbbbbb''',26,26),'behind':('''
.bbb..
bBBCb.
bBBCCb
bBBBCb
bBBCb.
bBBb..
.bb...''',15,24),'bent':('''
.bBCb..
.bBCCb.
.bBBCDb
.bBBBCb
..bbbbb''',25,24)}
for i,name in enumerate(LEGS):
    g,x0,y0=BOOT[name]; boot=grid(g,x0,y0)
    for part in ('nearLeg','farLeg'):
        f=part=='farLeg'
        put('body',part,i,limb(LEG[name],'kstu'),{**SKIN,'u':SKIN['t'],'t':'cb9374'} if f else SKIN)
        put('body',part,i,boot,far(BODY,('D','C'),('C','B')) if f else BODY)
        tr={k:c for k,c in limb(LEG[name],'pPQR',grow=0.3).items() if k not in boot}
        put('start',part,i,tr,far(START,('R','Q'),('Q','P')) if f else START)
        lg=limb(LEG[name],'cfgh',grow=0.5)
        knee=limb(LEG[name],'aaaa',start=3.2,end=4.1,grow=0.5)
        px={}
        for k,c in lg.items():
            x,y=k
            if k in boot:  # a ragged end over the top of the boot
                top = (k not in boot) or ((x,y-1) not in boot if name!='behind' else (x+1,y) not in boot)
                if not top or (x+y)%2: continue
                c='c'
            elif k in knee: c='d' if c!='c' else 'a'
            px[k]=c
        put('fiber-leggings',part,i,px,far(FIBER,('h','g'),('g','f'),('f','e')) if f else FIBER)

# ---- torso
UP_BODY=grid('''
.....kkkkkk.....
...kksttuukkk...
.kksttttttuuukk.
ksttttttttttttuk
ksttttttttttttuk
ksttttttttttttuk
kssttttttttttuuk
.ksttttttttttuk.
..kstttttttuuk..
..kstttttttuuk..
..kssttttttuuk..
..mnooooooooopm.
..mnnoooooooopm.
..mnnooomnoooom.
...mmmmm.mmmmm..''',15,18)
ST_BODY=grid('''
........kkkkkk.......
.....kkkstttukkk.....
...kkstttttttuuukk...
..kstttttttttttuuuk..
.ksttttttttttttttuuk.
.ksttttttttttttttttuk
kstttttttttttttttttuk
kmstttttttttttttttuk.
mnossttttttttttttuk..
mnnoosttttttttskkk...
mnnooossttttkkk......
mnnnoooopkkk.........
.mmmmmmmm............''',15,20)
def torso(layer,up,st,p,leanfix=None):
    put(layer,'torso',0,up,p); put(layer,'torso',1,move(up,lean) if leanfix is None else leanfix,p); put(layer,'torso',2,st,p)
torso('body',UP_BODY,ST_BODY,BODY)
UP_START=grid('''
...ggg....ggg...
.ggGLg....gLlgg.
gGLlLgg..ggLllGg
gGLLlLwXVVXwLlGg
gGLLLGwVXXVwGLGg
gGGLLGwVXXVwGLGg
.gGLGwVVXXVVwGg.
..gGGwVVXXVVwGg.
..gGGwVVXXVVwGg.
..gGwWVVXVVVWwg.
..oooyyyyYyyooo.
..gwVVVXXVVVVwg.
..gwVwwwwwwWVwg.
..gwVWVXXVWWVwg.
..gwVWWWWWWWVwg.
...wwwwwwwwwww..''',15,19)
ST_START=grid('''
.........gggggg.......
......gggGLLlllgg.....
....ggGLLLLlllllLgg...
...gGLLLLLLLllllLLLgg.
..gGLLLLLLLLLLLLLLLLGg
.gGLLyLLLLLLLLLLLLLGgw
.gGLoyLLLLLLLLLLLLGwVw
gGLLoLLLLLLLLLLLLGwVXw
gGGLoGLLLLLLLLLGGwVXw.
gGGoyGGLLLLLGGwwwVVw..
gGGoGGGGGGwwwwVVVVw...
wwwowwwwwwVVVVVwww....
wVVoVVVXXVVVwww.......
wVVVwwwwVVww..........
wWVVVVVVVw............
.wwwwwwwww............''',14,19)
torso('start',UP_START,ST_START,START)
UP_FIBER=grid('''
....cccccccc....
.cccfhhhhhhhccc.
cfhhgggggggggghc
cfgggggggggggghc
cfgggggggggggghc
cffggggggggggghc
.cfgggggggggghc.
.cfgggggggggghc.
.cfgggggggggghc.
.abddddddddddea.
.cfggggghdggghc.
.cfggggghdggghc.
cffggggghdgggghc
cfffffffffffffgc
.cccccccccccccc.''',15,19)
ST_FIBER=grid('''
.........cccccc.......
......cccffhhhhcc.....
....ccffggggggghhcc...
...cfggggggggggggghcc.
..cfgggggggggggggggghc
.cfddggggggggggggggggc
.cfgdcgggggggggggggggc
cfggdcggggggggggggggc.
cfggdcgggggggggggggfc.
cfgggdcggggggggggffc..
cfgggdcggggggggfcccc..
cfgffgdcgggffccc......
cfffffdcffcc..........
.ccccccccc............''',14,19)
torso('fiber-tunic',UP_FIBER,ST_FIBER,FIBER)
UP_LEATHER=grid('''
.....bbbbdbb....
..bbbeefdddffbb.
bbeeeeffddhfffbb
bdeeeefffdhffffb
bdeeeeefdhdffffb
bddeeeeffdhfffdb
.bdeeeeedhffffb.
.bdeeeeefdhfffb.
.aaaaaaaaaggaaa.
.accccccccggcca.
.bdeeeeeeedeffb.
.bdeeeeeeedeffb.
bddeeeeeeedeefdb
bddddddddbddddfb
bbbbbbbbb.bbbbbb''',15,19)
ST_LEATHER=grid('''
.........bbbbbb.......
......bbbeefffdbb.....
....bbeeeeefffffdbb...
...bacgeeeeeffffffdbb.
..bdeacgeeeeeffffffhdb
.bdeeacgeeeeeeffffhfdb
.bdeeacgeeeeeeeefhffdb
bdeeeeacgeeeeeeeehfdb.
bdeeeeacgeeeeeeeefhdb.
bdeeeeeacgeeeeeeddhb..
bdeeeeeacgeeeedbbbb...
bdeeeeeeacgddbbb......
bdddddddacbbb.........
.bbbbbbbbb............''',14,19)
torso('leather-tunic',UP_LEATHER,ST_LEATHER,LEATHER)
UP_FUR=grid('''
....eghhiihhhge...
..eeghhihhiihihgee
.eghghhihghihhghge
aaeghgghgehghgheea
abddcddfccdehgcdga
abcddbdddfcchgdbfa
.abbccbbccbchgdda.
.abddfbdddfbhgdfa.
.acddfcdddfchgdda.
.abbccbbccbbhgcca.
.abdddbdddbdhgdfa.
.acdddcdddfchgdda.
abbccbbccbbchgcbfa
eghgghgghgghhgghge
ehgeghgeghgeehgehe
.e..ege..ege..ege.''',14,19)
ST_FUR=grid('''
..........aaaeeee.......
.......aabddfghhieee....
.....aabddfddceghihhge..
....abddfddcddfeghihhge.
...abddcddfdcddfeghihhge
..egbdcddfddcddfdeghihge
.eghbcddcddfdcddfdeghhe.
.eghbddbcddcddfdcddeghe.
eghgbddfbcddcddcddcbege.
ehhgbcddbbcddccddcba....
eghgbdcddfbccddbbaaa....
eghhgbddcdbbbaaa........
.eghghbccbaa............
.ehgeghba...............
..e.ege.................''',12,19)
torso('fur-tunic',UP_FUR,ST_FUR,FUR)
UP_PLATE=grid('''
....bbbbbbbb....
..bbdgghhhhhbb..
bbeeeeeeeeeeeebb
begggggghhhhhegb
beggggggghhhhegb
beegggggghhhgegb
.beggggggghhheb.
.beeggggggghgeb.
..bdeegggggeeb..
.acccccccccffca.
.beggggbbeggghb.
.beggggbbeggghb.
beegggebbegggghb
bdeeeeebbdeeeegb
bbbbbbb..bbbbbbb''',15,19)
ST_PLATE=grid('''
.........bbbbbb.......
......bbbhhhhhebb.....
....bbafgghhhhhehbb...
...bebacfegghhhhehhbb.
..beggbacfeggggggehhhb
.begggbacfeggggggeghhb
.begggbacfeggggggegghb
beggggebacfegggggeggb.
beggggebacfeggggeeggb.
beegggebbacfegggeegb..
bdegggebbacfeggeebbb..
bdeeggebbbacfebbb.....
bddeeeebbacabb........
.bbbbbbbbbbb..........''',14,19)
torso('breastplate',UP_PLATE,ST_PLATE,METAL)
PACK_G='''
...aaaa...
..ajjjha..
.ajjijhga.
.ahhehhga.
.aaaaaaaa.
affffffdca
affiiiidca
afffeeddca
abbbbbbbba
afdddddcba
afdddddcba
afdddddcba
addddccbba
.aaaaaaaa.'''
def strap(pts):
    o={}
    for (a,b) in zip(pts,pts[1:]):
        n=max(abs(b[0]-a[0]),abs(b[1]-a[1]))
        for i in range(n+1):
            x=round(a[0]+(b[0]-a[0])*i/n);y=round(a[1]+(b[1]-a[1])*i/n)
            o[(x,y)]='d'; o.setdefault((x+1,y),'f') if o.get((x+1,y))!='d' else None
    return o
up={**strap([(26,20),(24,24),(21,27),(17,30)]),**grid(PACK_G,6,18)}
ln={**strap([(29,20),(27,24),(22,27),(18,30)]),**{(x+round((30-y)*2/11),y):c for (x,y),c in grid(PACK_G,6,18).items()}}
st={**strap([(30,21),(30,25),(27,29)]),**grid('''
...........aaa..
.........aahjja.
.....aaaafhjjija
...aafffdahjehja
.aafffifdahhehga
.afdfiidcahhhga.
adddbidddcagaa..
adddbeifdcaa....
adddbbddcca.....
accdbcdcca......
.accbcca........
..aabaa.........
....a...........''',14,11)}
torso('hide-carrier',up,st,PACK,ln)

# ---- shield: a round of hide on a rim, a little larger than the craftsman's
def shield(cx,cy,rx,ry,band):
    ins={}
    for y in range(48):
        for x in range(48):
            d=((x-cx)/rx)**2+((y-cy)/ry)**2
            if d<=1: ins[(x,y)]=d
    out={}
    edge=lambda s,k:any((k[0]+i,k[1]+j) not in s for i,j in ((1,0),(-1,0),(0,1),(0,-1)))
    rim={k for k in ins if not edge(ins,k)}; core={k for k in rim if not edge(rim,k)}
    for k in ins:
        x,y=k; n=((x-cx)*0.6+(y-cy)*0.8)
        if k not in rim: c='a'
        elif k not in core: c='c' if n<1 else 'b'
        else:
            b=(x-cx)*band[0]+(y-cy)*band[1]
            c='c' if -1.2<=b<0 else 'b' if 0<=b<1.2 else 'f' if n<-3 else 'e' if n<2.2 else 'd'
        out[k]=c
    return out
for i,(c,b) in enumerate([((26,25,5.4,6.6),(0,1)),((29.8,22.9,6.4,6.4),(.71,.71)),((29,24,7.4,6.4),(1,0)),((28.5,21.5,6.8,6.8),(-.71,.71))]):
    put('hide-shield','farArm',i,shield(*c,b),SHIELD)

# ---- head
HEAD=grid('''
........hhhhhh..........
.......hHHJJJJh.........
......hHHJJJJJuk........
......hHHHJJHsttk.......
.....hHHHHHHsttuk.......
.....hHHHHsssttuk.......
......hHHsttttttuuk.....
......hHsttEttEtuk......
......hHsttEttEtuuk.....
......hHstrttttrtuuk....
......hhssHHHHHHJkk.....
.......kksHJkkJHk.......''',13,17)
SCARF=grid('''
........oooooo..........
.......oYYYYYYo.........
......oyYYZZZYYo........
.....oyyYYYYZYYYo.......
.....oyyyyyyyyyyo.......
.oo..ooooooooooooo......
.oyoo...................
..oyyo..................
..oyoo..................
.oyo....................
.oo.....................''',13,17)
CAP=grid('''
.........cccccc.........
.......ccghhhhhcc.......
......cfgffgghhhhc......
.....cffggfggfgghgc.....
.....abdddddddddeea.....
....cfghfghfghfghhhc....
....cffggfggfggfgghc....
.....cccccccccccccc.....''',13,16)
bow=lambda x,y:(2 if y<23 else 1,1)
def nod(px,hinge=23): return move(px,lambda x,y:(2 if y<hinge else 1,1))
RAISED=grid('''
..........hhkkk.........
........hhHJutukk.......
.......hHJJsttEuuk......
......hHJJstttEttuk.....
.....hHJJstttttttuuk....
.....hHJstttEtttJuuk....
.....hHJsttttEttHJk.....
.....hHHstttrttJHHk.....
.....hhHHstttttHkHk.....
......hhHssstttHHk......
.......hhkssttttk.......
.........kkkkkkk........''',13,17)
SCARF_R=grid('''
........oooo............
......ooYYYYo...........
.....oYYYZZYYo..........
....oyYYZZZYYoo.........
...oyYYYZZYYoo..........
...oyYYYYYYoo...........
..oyyYYYYYoo............
..oyyyYYYyo.............
..oyyyyyyo..............
..oyyyyyoo..............
...oyyyoo...............
...ooyoo................
..ooooo.................
.oyyo...................
oyo.oyo.................
oo..oyo.................
.....oo.................''',13,13)
CAP_R=grid('''
......cccc......
....ccghhhcc....
...cfggghhheac..
..ccfggfggeeghc.
..ccfggfgddghfgc
.ccfgggfddgghfgc
.cfgfgfddghfggc.
.cffggddgghfgc..
.cfgfddgghfgc...
..cabdgghfgc....
..caaggghfc.....
...cfgghfc......
....cfffc.......
.....ccc........''',13,12)
for layer,(a,b,c),p in (('body',(HEAD,nod(HEAD),RAISED),BODY),('start',(SCARF,nod(SCARF),SCARF_R),START),('fiber-cap',(CAP,nod(CAP,24),CAP_R),FIBER)):
    for i,px in enumerate((a,b,c)): put(layer,'head',i,px,p)

# ---- the split and the frames
cells=[]
def cell(at,part,drawing,**pts): cells.append({'at':list(at),'part':part,'drawing':drawing,'points':{k:list(v) for k,v in pts.items()}})
for i,n in enumerate(ARMS): cell((i,0),'farArm',n,pivot=(24,20),hand=HAND[n])
for i,n in enumerate(LEGS): cell((i,1),'farLeg',n,pivot=(24,20))
for i,n in enumerate(LEGS): cell((i,2),'nearLeg',n,pivot=(24,20))
cell((0,3),'torso','upright',base=(22,30),neck=(23,19),nearShoulder=(18,23),farShoulder=(29,23),nearHip=(20,29),farHip=(26,29))
cell((1,3),'torso','leaning',base=(22,30),neck=(25,19),nearShoulder=(21,23),farShoulder=(31,23),nearHip=(20,29),farHip=(25,29))
cell((2,3),'torso','stooped',base=(22,30),neck=(33,24),nearShoulder=(28,26),farShoulder=(32,27),nearHip=(20,29),farHip=(24,29))
for i,n in enumerate(['level','bowed','raised']): cell((i,4),'head',n,neck=(24,28))
for i,n in enumerate(ARMS): cell((i,5),'nearArm',n,pivot=(24,20),hand=HAND[n])
src='wt/assets/sprite-sources/craftsman/'
P=json.load(open(src+'parts.json')); P['cells']=cells; P['gear']['worn']=NAMES[2:]
os.makedirs(OUT,exist_ok=True)
for n,im in L.items(): im.save(OUT+n+'.png')
json.dump(P,open(OUT+'parts.json','w',newline='\n'),indent=2)
F=json.load(open('tools/frames.json')) if os.path.exists('tools/frames.json') else json.load(open(src+'frames.json'))
json.dump(F,open(OUT+'frames.json','w',newline='\n'),indent=2)
