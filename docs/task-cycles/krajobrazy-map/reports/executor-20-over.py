"""Stills of the layouts with the fire, the bush, the mage waiting and at the right edge, and the bear."""
import sys
from PIL import Image
S="assets/sprites/"; D=S+"../../.runs/executor-20/"
f=lambda n,w,i=0:(lambda m:m.crop((i*w,0,(i+1)*w,m.height)))(Image.open(S+n).convert("RGBA"))
rows=[]
for k in ("slope1","slope2","slope3","ridge1","ridge2","ridge3"):
    row=[]
    for s in ("p","e"):
        im=Image.open(f"{D}still/{s}-{k}.png").convert("RGBA")
        if "bare" not in sys.argv:
            b=f("berry-bush.png",Image.open(S+"berry-bush.png").width); im.paste(b,(252,122-b.height),b)
            m=f("mage-idle.png",64); im.paste(m,(144,136-m.height),m)
            if s=="e": im.paste(m,(275,136-m.height),m)
        row.append(im)
    rows.append(row)
o=Image.new("RGB",(336*4+8,(304+8)*6))
for j,r in enumerate(rows):
    for i,im in enumerate(r): o.paste(im.convert("RGB").resize((672,304),0),(i*680,j*312))
o.save(D+"over.png")
