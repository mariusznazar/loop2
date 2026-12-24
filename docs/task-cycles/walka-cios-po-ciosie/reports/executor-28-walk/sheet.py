"""sheet.py out name first last perRow [cropx0,y0,x1,y1] [scale] [t0,step]: a contact sheet"""
import sys
from PIL import Image,ImageDraw
out,name,first,last,per=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
crop=tuple(map(int,sys.argv[6].split(","))) if len(sys.argv)>6 and sys.argv[6]!="-" else None
sc=float(sys.argv[7]) if len(sys.argv)>7 else 1
stride=int(sys.argv[8]) if len(sys.argv)>8 else 1
ims=[]
for i in range(first,last+1,stride):
    im=Image.open(f".playwright-cli/shots/{name}-{i:03d}.png").convert("RGB")
    if crop: im=im.crop(crop)
    if sc!=1: im=im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS if sc<1 else Image.NEAREST)
    ImageDraw.Draw(im).text((2,2),str(i),fill=(255,0,0)); ims.append(im)
w,h=ims[0].size; rows=(len(ims)+per-1)//per
S=Image.new("RGB",(per*(w+2),rows*(h+2)),(255,255,255))
for k,im in enumerate(ims): S.paste(im,((k%per)*(w+2),(k//per)*(h+2)))
S.save(out)
