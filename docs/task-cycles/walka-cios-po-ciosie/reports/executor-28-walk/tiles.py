"""tiles.py out scale per crop name:frame..."""
import sys
from PIL import Image,ImageDraw
out,sc,per,crop=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
ims=[]
for a in sys.argv[5:]:
    n,f=a.rsplit(":",1); im=Image.open(f".playwright-cli/shots/{n}-{int(f):03d}.png").convert("RGB")
    if crop!="-": im=im.crop(tuple(map(int,crop.split(","))))
    im=im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS if sc!=int(sc) else Image.NEAREST); ImageDraw.Draw(im).text((3,3),a,fill=(255,0,0)); ims.append(im)
w,h=ims[0].size; S=Image.new("RGB",(per*(w+2),-(-len(ims)//per)*(h+2)),(255,255,255))
for k,im in enumerate(ims): S.paste(im,((k%per)*(w+2),(k//per)*(h+2)))
S.save(out)
