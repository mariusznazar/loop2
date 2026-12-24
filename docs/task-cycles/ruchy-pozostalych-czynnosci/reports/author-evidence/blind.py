import glob,os,random,shutil,json
from PIL import Image
key={}
for who,d,seed in (('mage','a',417),('craftsman','b',902)):
    ks=sorted({os.path.basename(p)[len(who)+1:-8] for p in glob.glob(f'.runs/author/blind/{who}-*.png')}-{'tend-poultice'})
    assert len(ks)==21,ks
    random.Random(seed).shuffle(ks)
    for i,k in enumerate(ks,1):
        lab=f'{d}{i:02d}'; key[lab]=k; os.makedirs(f'.runs/author-frames/{d}/{lab}',exist_ok=True)
        fs=sorted(glob.glob(f'.runs/author/blind/{who}-{k}-*.png'))[:13]
        ims=[]
        for n,p in enumerate(fs,1):
            im=Image.open(p).convert('RGB').crop((0,0,336,152)); im.save(f'.runs/author-frames/{d}/{lab}/{lab}-{n:02d}.png'); ims.append(im)
        W=Image.new('RGB',(336*3+8,152*5+16),(0,0,0))
        for n,im in enumerate(ims): W.paste(im,(n%3*340,n//3*156))
        W.save(f'.runs/author-frames/{d}/{lab}-strip.png')
json.dump(key,open('.runs/author/key.json','w')); print(key)
