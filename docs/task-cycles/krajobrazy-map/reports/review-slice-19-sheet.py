from PIL import Image
S=Image.new('RGBA',(1300,900),(150,150,170,255));x=y=0;h=0
for n in ['wasteland-tree-broad','wasteland-tree-bent','wasteland-tree-slim','den-slab','den-ledge','den-ribs','den-skull','den-bones','den-ground','wasteland-ground']:
    i=Image.open('assets/sprites/%s.png'%n).convert('RGBA');i=i.resize((i.width*4,i.height*4),0)
    if x+i.width>1300:x=0;y+=h;h=0
    S.alpha_composite(i,(x,y));x+=i.width+4;h=max(h,i.height+4)
S.save('.runs/review-slice-19/sheet.png')
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
for n in ['wasteland-tree-broad','wasteland-tree-bent','wasteland-tree-slim','den-slab','den-ledge','den-skull']:
    i=Image.open('assets/sprites/%s.png'%n).convert('RGBA');L=[];R=[]
    for y in range(i.height):
        o=[x for x in range(i.width) if i.getpixel((x,y))[3]]
        if len(o)<8 or y<i.height*.6:continue
        k=len(o)//2;L+=[lum(i.getpixel((x,y))) for x in o[:k]];R+=[lum(i.getpixel((x,y))) for x in o[k:]]
    print(n,'left',round(sum(L)/len(L)),'right',round(sum(R)/len(R)))
