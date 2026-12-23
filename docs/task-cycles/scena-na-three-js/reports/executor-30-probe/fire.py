# no pixel of the burning fire darker than its file; the frame is the one of the four whose pixels fit
import sys
from PIL import Image
for f,sheet in zip(sys.argv[1::2],sys.argv[2::2]):
    a=Image.open('.runs/executor-30/shots/%s.png'%f).convert('RGB'); k=a.width//336; r=[]
    for fr in range(4):
        s=Image.open('assets/sprites/%s.png'%sheet).convert('RGBA').crop((fr*32,0,fr*32+32,32)); mn=9;dark=n=0
        for y in range(32):
            for x in range(32):
                p=s.getpixel((x,y))
                if p[3]==0: continue
                q=a.getpixel(((124+x)*k,(100+y)*k)); d=min(q[i]-p[i] for i in range(3)); n+=1; dark+=d<0; mn=min(mn,d)
        r.append((fr,n,dark,mn))
    snow=a.crop((90*k,133*k,336*k,152*k)).getextrema(); print(f,'frame,pixels,darker,least',r,'brightest snow',[m[1] for m in snow])
