import glob,os,random,json
from PIL import Image
ks=['walkTo','craftCampfire','lightCampfire','flintItem','eat','equip','craft','repair','patch','renew']
key={}
for who,d,seed in (('mage','a',5531),('craftsman','b',7919)):
    o=ks[:]; random.Random(seed).shuffle(o)
    for i,k in enumerate(o,1):
        lab=f'{d}{i:02d}'; key[lab]=k; os.makedirs(f'.runs/author-frames-2/{d}/{lab}',exist_ok=True)
        ims=[]
        for n,p in enumerate(sorted(glob.glob(f'.runs/author/blind/{who}-{k}-*.png'))[:13],1):
            im=Image.open(p).convert('RGB').crop((0,0,336,152)); im.save(f'.runs/author-frames-2/{d}/{lab}/{lab}-{n:02d}.png'); ims.append(im)
        W=Image.new('RGB',(1016,776),(0,0,0))
        for n,im in enumerate(ims): W.paste(im,(n%3*340,n//3*156))
        W.save(f'.runs/author-frames-2/{d}/{lab}-strip.png')
print(json.dumps(key))
