import glob,os,random
from PIL import Image,ImageDraw,ImageFont
D='.runs/author/shots/'
N={'explore':'Eksploruj','wander':'Wędruj','walkTo':'Idź','walkToCampfire':'Idź — ognisko','drop':'Wyrzuć','craftCampfire':'Wytwórz — ognisko','lightCampfire':'Zapal — ognisko','flintCampfire':'Skrzesaj — ognisko','feedCampfire':'Zasil','lightItem':'Zapal (rzecz)','flintItem':'Skrzesaj (rzecz)','eat':'Zjedz','tend-bandage':'Opatrz (opatrunek)','tend-poultice':'Opatrz (okład)','equip':'Załóż','craft':'Wytwórz','repair':'Napraw','sharpen':'Naostrz','patch':'Załataj','wrap':'Otul','sense':'Wyczuj','renew':'Odnów'}
def x0(k):
    b=k.split('-')[0]
    return 256 if b in('explore','wander','walkTo','walkToCampfire') else 84 if 'Campfire' in b else 136
# length of one pass in 100 ms steps, so that a cell repeats evenly
L={'explore':50,'wander':13,'walkTo':6,'walkToCampfire':17,'drop':10,'craftCampfire':23,'lightCampfire':16,'flintCampfire':5,'feedCampfire':23,'lightItem':26,'flintItem':6,'eat':16,'tend-bandage':11,'tend-poultice':11,'equip':20,'craft':8,'repair':9,'sharpen':5,'patch':17,'wrap':21,'sense':15,'renew':16}
def frames(who,k): return [Image.open(p).convert('RGB') for p in sorted(glob.glob(f'{D}{who}-{k}-???.png'))]
F=ImageFont.truetype('segoeui.ttf',15)
def gif(fs,out,ms=100):
    out=out.replace('.gif','.png')
    fs[0].save(out,save_all=True,append_images=fs[1:],duration=ms,loop=0,optimize=True)
    print(out,os.path.getsize(out)//1024,'KB',fs[0].size,len(fs))
if __name__=='__main__':
    ks=list(N); cw,ch=74*2+6,50*2+24
    for who in('mage','craftsman'):
        S={k:[f.crop((x0(k),101,x0(k)+74,151)).resize((148,100),0) for f in frames(who,k)] for k in ks}
        out=[]
        for t in range(50):
            W=Image.new('RGB',(cw*6+6,ch*4+6),(29,26,21)); d=ImageDraw.Draw(W)
            for i,k in enumerate(ks):
                x,y=6+i%6*cw,6+i//6*ch
                W.paste(S[k][min(t%L[k],len(S[k])-1)],(x,y)); d.text((x+2,y+100),N[k],font=F,fill=(235,225,205))
            out.append(W)
        gif(out,f'.runs/author/out/{"mag" if who=="mage" else "rzemieslnik"}-czynnosci.gif')
    out=[]
    for who,k in (('mage','wander'),('mage','walkTo'),('craftsman','walkToCampfire')):
        out+=[Image.open(p).convert('RGB').resize((672,304),0) for p in sorted(glob.glob(f'.runs/author/way/{who}-way_{k}-???.png'))[8:50]]
    gif(out,'.runs/author/out/chodzenie-przy-brzegu.gif')
