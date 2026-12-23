import sys
from PIL import Image
out,cols,*fs=sys.argv[1:]
ims=[Image.open(f).convert("RGB") for f in fs]
c=int(cols);w=max(i.width for i in ims)+8;h=max(i.height for i in ims)+8
s=Image.new("RGB",(w*c,h*((len(ims)+c-1)//c)),"white")
for n,i in enumerate(ims):s.paste(i,(n%c*w,n//c*h))
s.save(out);print(s.size)
