import sys
from PIL import Image, ImageDraw
def sheet(rows, scale, out, bg=(222,232,240)):
    # rows: list of (image) laid under one another
    w=max(r.width for r in rows); h=sum(r.height+2 for r in rows)
    im=Image.new("RGBA",(w,h),bg+(255,)); y=0
    for r in rows:
        im.alpha_composite(r,(0,y)); y+=r.height+2
    im=im.resize((w*scale,h*scale),0)
    d=ImageDraw.Draw(im)
    for x in range(0,w,8): d.line([(x*scale,0),(x*scale,h*scale)],fill=(150,150,200) if x%64 else (255,0,0))
    im.convert("RGB").save(out)
if __name__=="__main__":
    out,scale=sys.argv[1],int(sys.argv[2])
    sheet([Image.open(f).convert("RGBA") for f in sys.argv[3:] ],scale,out)
