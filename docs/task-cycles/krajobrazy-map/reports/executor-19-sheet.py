import sys,glob,os
from PIL import Image,ImageDraw
out,cols,*fs=sys.argv[1:]; cols=int(cols)
im=[Image.open(f).convert('RGB') for f in fs]; w,h=max(i.width for i in im),max(i.height for i in im)+14
o=Image.new('RGB',(cols*(w+4),-(-len(im)//cols)*h)); d=ImageDraw.Draw(o)
for k,(f,i) in enumerate(zip(fs,im)):
    x,y=(k%cols)*(w+4),k//cols*h; o.paste(i,(x,y+14)); d.text((x+4,y+1),os.path.basename(f),fill='white')
o.save(out)
