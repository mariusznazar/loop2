# in daylight alone each colour of a picture's file gives one colour on the canvas, at the file's own place
from PIL import Image
def check(shot,sheet,w,h,x0,line,frames,k=2,skip=None):
    a=Image.open('.runs/executor-30/shots/%s.png'%shot).convert('RGB'); best=None
    for fr in range(frames):
        for mir in (0,1):
            s=Image.open('assets/sprites/%s.png'%sheet).convert('RGBA').crop((fr*w,0,fr*w+w,h))
            if mir: s=s.transpose(Image.FLIP_LEFT_RIGHT)
            m={};n=0
            for y in range(h):
                for x in range(w):
                    p=s.getpixel((x,y))
                    if p[3]==0 or (skip and skip(x0+x,line-h+y)): continue
                    for dx in range(k):
                        for dy in range(k):
                            m.setdefault(p[:3],set()).add(a.getpixel(((x0+x)*k+dx,(line-h+y)*k+dy))); n+=1
            r=(sum(len(v)-1 for v in m.values()),fr,mir,n,len(m))
            if best is None or r<best: best=r
    print(shot,sheet,'extra colours %d, frame %d, mirrored %d, pixels %d, colours %d'%best)
check('new-e-berry-00900','mage-bend',64,64,224,136,4)
check('new-e-stick-00900','mage-bend',64,64,42,136,4)
check('new-e-explore-00900','mage-idle',64,64,275,136,4)
check('new-e-explore-00900','berry-bush',29,27,252,122,1)
check('new-e-explore-00900','sticks',22,13,80,132,1)
check('new-e-explore-00900','moss',12,9,40,128,1)
check('new-e-fireOut-00900','fire',32,32,124,132,1)
check('new-q-stick-00900','mage-bend',64,64,42,136,4,4)
