import json,sys
from PIL import Image,ImageDraw
A='wt/assets/sprites/'; C={}
def pic(f):
    if f not in C: C[f]=Image.open(A+f.split('/')[-1]).convert('RGBA')
    return C[f]
def draw(layers,W=100,H=80,ox=18,oy=14):
    im=Image.new('RGBA',(W,H),(0,0,0,0))
    for l in layers:
        p=l['picture']; w,h=p['width'],p['height']; n=l['cell']
        c=pic(p['file']).crop((n%p['frames']*w,n//p['frames']*h,n%p['frames']*w+w,n//p['frames']*h+h))
        if l['mirrored']: c=c.transpose(Image.FLIP_LEFT_RIGHT)
        c=c.rotate(90*l['turns'],expand=True)
        t=Image.new('RGBA',(W,H),(0,0,0,0)); t.paste(c,(l['x']+ox,l['y']+oy)); im.alpha_composite(t)
    return im
if __name__=='__main__':
    M=json.load(open('look/moves.json')); names=list(M['cook']); a,b=int(sys.argv[1]),int(sys.argv[2]); who=sys.argv[3].split(',')
    if len(sys.argv)>5: names=sys.argv[5].split(',');a,b=0,99
    rows=[(n,w) for n in names[a:b] for w in who]; S=3; mx=max(len(M[w][n]) for n,w in rows)
    o=Image.new('RGBA',(mx*82*S,len(rows)*66*S),(170,188,215,255)); d=ImageDraw.Draw(o)
    for r,(n,w) in enumerate(rows):
        for i,ls in enumerate(M[w][n]):
            im=draw(ls).crop((10,14,92,80)); d.line([(i*82*S,(r*66+64)*S),((i+1)*82*S,(r*66+64)*S)],fill=(120,130,160,255)); im=im.resize((82*S,66*S),0); o.alpha_composite(im,(i*82*S,r*66*S))
        d.text((2,r*66*S+2),n+' '+w,fill=(0,0,0,255))
    o.convert('RGB').save(sys.argv[4]); print(o.size,names[a:b])
