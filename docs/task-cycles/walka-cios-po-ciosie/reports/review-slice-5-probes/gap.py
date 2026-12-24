# For each frame: columns where a run of filled pixels standing on the feet row region is separated from the body above by empty rows
from PIL import Image
S='assets/sprites/fox-'
for n,fs in (('poses',(0,1,6,9)),('idle',(0,)),('bite',(0,1,2,3)),('run',(0,1,2,3)),('death',(0,1))):
    im=Image.open(S+n+'.png').convert('RGBA')
    for f in fs:
        out=[]
        for x in range(64):
            c=[y for y in range(64) if im.getpixel((f*64+x,y))[3] ]
            for a,b in zip(c,c[1:]):
                if b-a>1 and b<45 and a>25: out.append((x,a,b,b-a-1))
        print(n,f,'(x, last body row, first leg row, empty rows)',out)
