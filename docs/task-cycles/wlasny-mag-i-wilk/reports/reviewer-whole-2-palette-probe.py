from PIL import Image
import re,collections
S='assets/sprites/'
sg=open('guidelines/styleguide-browser-view.md',encoding='utf-8').read()
sec=sg[sg.index('### The style of the mage and of the wolf'):sg.index('### The screen Siedziba')]
m,w=sec.split('\nWilk:\n')
for n,t,ms,fw in(('mage',m,['idle','run','bend','death'],64),('wolf',w,['idle','run','bite','death'],64)):
    tab={c for l in t.splitlines() if l.strip().startswith('|') for c in re.findall('#[0-9a-f]{6}',l)}
    cols=set();edge=collections.Counter();inn=collections.Counter()
    for k in ms:
        im=Image.open(S+f'{n}-{k}.png').convert('RGBA');W,H=im.size;p=im.load()
        for i in range(W//fw):
            pts={(x,y) for x in range(fw) for y in range(H) if p[i*fw+x,y][3]}
            xs=[a for a,_ in pts];ys=[b for _,b in pts]
            print(n,k,i,min(xs),max(xs),min(ys),max(ys), {p[i*fw+x,y][3] for x,y in pts})
            for x,y in pts:
                c='#%02x%02x%02x'%p[i*fw+x,y][:3];cols.add(c)
                e=any((x+a,y+b) not in pts and y+b<H for a,b in((1,0),(-1,0),(0,1),(0,-1)))
                (edge if e else inn)[c]+=1
    print(n,'table',len(tab),'cols',len(cols),tab^cols)
    print('edge',edge.most_common());print('edge colours inside',{c:inn[c] for c in edge})
# contact sheet
sh=Image.new('RGBA',(64*6,64*4+32*4),(200,220,235,255));y=0
for f in ['mage-idle','mage-run','mage-bend','mage-death','wolf-idle','wolf-run','wolf-bite','wolf-death']:
    im=Image.open(S+f+'.png').convert('RGBA');sh.alpha_composite(im,(0,y));y+=im.size[1]
sh.resize((sh.width*4,sh.height*4),0).save('.runs/review-whole-2/sheet.png')
# dead mage at the sticks with the wolf to the right, and mirrored
d=Image.open(S+'mage-death.png').convert('RGBA').crop((320,0,384,64));w0=Image.open(S+'wolf-idle.png').convert('RGBA')
out=Image.new('RGBA',(300,70),(225,235,240,255))
out.alpha_composite(w0,(10+44+1+2,6+32));out.alpha_composite(d,(10,6))
out.resize((1200,280),0).save('.runs/review-whole-2/over.png')
