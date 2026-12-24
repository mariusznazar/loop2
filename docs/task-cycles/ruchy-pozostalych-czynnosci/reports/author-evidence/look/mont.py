import sys; from PIL import Image
out,s,cols=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); f=[Image.open(x).convert('RGB') for x in sys.argv[4:]]
w,h=f[0].size; r=(len(f)+cols-1)//cols; m=Image.new('RGB',(w*cols*s,h*r*s))
for i,x in enumerate(f): m.paste(x.resize((w*s,h*s),0),((i%cols)*w*s,(i//cols)*h*s))
m.save(out); print(m.size)
