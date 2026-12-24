import json
from PIL import Image
S='../../assets/sprites/'; P=json.load(open('props.json')); o=[]
for l in P:
    a=Image.open(f'st/p-{l}.png').convert('RGBA')
    def put(f,x,y,w,h):
        im=Image.open(S+f).convert('RGBA').crop((0,0,w,h)); a.alpha_composite(im,(x,y-h))
    for q in P[l]: put(*q)
    put('mage-idle.png',144,136,64,Image.open(S+'mage-idle.png').height)
    b='bear-idle.png' if l=='lair1' else 'wolf-idle.png'; put(b,196,136,64,Image.open(S+b).height)
    o.append(a)
c=Image.new('RGB',(1348,612))
for i,x in enumerate(o): c.paste(x.convert('RGB').resize((672,304),0),((i%2)*676,(i//2)*308))
c.save('c.png')
