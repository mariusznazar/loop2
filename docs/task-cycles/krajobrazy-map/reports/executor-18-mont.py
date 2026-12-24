import sys
from PIL import Image
out,cols,*f=sys.argv[1:]; cols=int(cols); a=[Image.open(x).convert('RGB') for x in f]
w=max(i.width for i in a); h=max(i.height for i in a)
c=Image.new('RGB',(cols*(w+4),-(-len(a)//cols)*(h+4)))
for k,i in enumerate(a): c.paste(i,(k%cols*(w+4),k//cols*(h+4)))
c.save(out)
