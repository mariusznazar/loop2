import json
from PIL import Image
D='.runs/review-merge/'; o=json.load(open(D+'layers.json')); W=120;H=80; names=[]
rows=[]
for e in o:
    k=(e['who'],e['name'])
    if k not in rows: rows.append(k)
im=Image.new('RGB',(W*4,H*len(rows)),(214,222,235))
for e in o:
    if not e['layers']: print('null',e['who'],e['name'],e['i']); continue
    oy=20; low=-99
    for l in e['layers']:
        p=l['picture']; s=Image.open('assets/sprites/'+p['file']).convert('RGBA'); w,h=p['width'],p['height']; c=l['cell']; cols=s.width//w
        cell=s.crop(((c%cols)*w,(c//cols)*h,(c%cols)*w+w,(c//cols)*h+h))
        if l['mirrored']: cell=cell.transpose(Image.FLIP_LEFT_RIGHT)
        cell=cell.rotate(90*l['turns'],expand=True)
        x=30+l['x']+W*e['i']; y=oy+l['y']+H*rows.index((e['who'],e['name']))
        bb=cell.getbbox()
        if 'held' in p['file'] and bb: print(e['who'],e['name'],e['i'],p['file'],'lowest row',l['y']+bb[3]-1,'ground row',e['ground']-1)
        im.paste(cell,(x,y),cell)
    y=oy+e['ground']+H*rows.index((e['who'],e['name']))
    for x in range(W*e['i'],W*e['i']+W): im.putpixel((x,min(y,im.height-1)),(150,150,170))
im.resize((im.width*3,im.height*3),0).save(D+'figs.png')
