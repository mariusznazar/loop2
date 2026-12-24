import sys
from PIL import Image, ImageDraw
def zoom(items,out,s=14,y0=0,y1=64):
    W=len(items)*(64*s+30); H=(y1-y0)*s+20
    o=Image.new("RGB",(W,H),(222,232,240)); d=ImageDraw.Draw(o)
    for i,im in enumerate(items):
        X=i*(64*s+30)+24
        c=im.crop((0,y0,64,y1)).resize((64*s,(y1-y0)*s),0)
        o.paste(c,(X,16),c)
        for k in range(0,65,4):
            d.line([(X+k*s,16),(X+k*s,H)],fill=(120,140,230) if k%8==0 else (190,200,240)); d.text((X+k*s-5,2),str(k),fill=0)
        for k in range(y0,y1+1,4):
            d.line([(X,16+(k-y0)*s),(X+64*s,16+(k-y0)*s)],fill=(120,140,230) if k%8==0 else (190,200,240)); d.text((X-18,10+(k-y0)*s),str(k),fill=0)
    o.save(out)
def fr(f,n): return Image.open(f"assets/sprites/{f}.png").convert("RGBA").crop((n*64,0,n*64+64,64))
if __name__=="__main__":
    a=sys.argv
    zoom([fr(*(lambda p:(p[0],int(p[1])))(q.split(":"))) for q in a[4:] ],a[1],11,int(a[2]),int(a[3]))
