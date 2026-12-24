# crops.py who keys scale dir size-factor step out
import sys; sys.argv0=sys.argv; from PIL import Image,ImageDraw
import glob
exec(open('.runs/author/rec.py',encoding='utf-8').read().split('def frames')[0])
who,ks,s,d,k,st,out=sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]),sys.argv[4],int(sys.argv[5]),int(sys.argv[6]),sys.argv[7]
n=9
W=Image.new('RGB',(n*78*s,len(ks)*88*s))
for r,a in enumerate(ks):
    fs=sorted(glob.glob(f'{d}/{who}-{a}-???.png')); L_=max(1,-(-L[a]*100//st))
    idx=sorted({min(len(fs)-1,round(i*L_/n)) for i in range(n)})
    for c,i in enumerate(idx):
        x=x0(a)-2
        im=Image.open(fs[i]).convert('RGB').crop((x*k,64*k,(x+78)*k,152*k)).resize((78*s,88*s),0)
        W.paste(im,(c*78*s,r*88*s))
    ImageDraw.Draw(W).text((3,r*88*s+3),a,fill=(255,60,60))
W.save(out);print(W.size)
