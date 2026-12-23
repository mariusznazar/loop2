import sys
from PIL import Image
out,cols,*fs=sys.argv[1:]; cols=int(cols)
ims=[Image.open('.runs/executor-30/shots/'+f+'.png').convert('RGB') for f in fs]
w=max(i.width for i in ims);h=max(i.height for i in ims)
s=Image.new('RGB',(cols*(w+6),((len(ims)+cols-1)//cols)*(h+6)),(255,255,255))
for n,i in enumerate(ims): s.paste(i,((n%cols)*(w+6),(n//cols)*(h+6)))
s.save('.runs/executor-30/'+out)
