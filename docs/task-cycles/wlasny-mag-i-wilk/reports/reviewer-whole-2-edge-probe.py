from PIL import Image
import collections
C=['#83735f','#2c2930','#332f38','#443e42']
for fr in (True,False):
  for diag in (True,False):
    inn=collections.Counter();where={}
    for k in ['idle','run','bite','death']:
        im=Image.open(f'assets/sprites/wolf-{k}.png').convert('RGBA');W,H=im.size;p=im.load()
        for i in range(W//64):
            pts={(x,y) for x in range(64) for y in range(H) if p[i*64+x,y][3]}
            for x,y in pts:
                nb=[(a,b) for a in(-1,0,1) for b in(-1,0,1) if (a or b) and (diag or not(a and b))]
                e=any((x+a,y+b) not in pts and (fr or (0<=x+a<64 and 0<=y+b<H)) for a,b in nb)
                c='#%02x%02x%02x'%p[i*64+x,y][:3]
                if not e and c in C: inn[c]+=1; where.setdefault(c,(k,i,x,y))
    print('frame edge counts outside',fr,'diagonal',diag,dict(inn),where)
