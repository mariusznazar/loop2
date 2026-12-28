# sets the base row of every frame so that the lowest pixel in the starting clothes lies on row 63
import json
from fig import *
k=Fig('cook'); F=k.frames
for n,fs in F.items():
    for i,f in enumerate(fs):
        px=k.pixels(f,START); f['base'][1]+=63-max(p[1] for p in px)
        px=k.pixels(f,START)
        al=[p for l in k.im for p in k.pixels(f,['body',l])]
        print(n,i,'base',f['base'],'x',min(p[0] for p in px),max(p[0] for p in px),'y',min(p[1] for p in px),'| all x',min(p[0] for p in al),max(p[0] for p in al),'y',min(p[1] for p in al),max(p[1] for p in al), 'body low',max(p[1] for p in k.pixels(f,['body'])))
json.dump(F,open('tools/frames.json','w'),indent=1)
json.dump(F,open(SP+'cook/frames.json','w',newline='\n'),indent=2)
