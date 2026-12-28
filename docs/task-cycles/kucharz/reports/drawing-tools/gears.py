import sys
from fig import *
B=['body','start-legs','start-torso','start-head']
def outfit(w): # layers back to front, a worn thing in place of the starting clothes of its place
    sub={'fiber-cap':'start-head','fiber-leggings':'start-legs','hide-shield':None,'hide-carrier':None}
    top=[x for x in w if x.endswith('tunic') or x=='breastplate']; o=[]
    if 'hide-shield' in w:o.append('hide-shield')
    o+=['held','body','fiber-leggings' if 'fiber-leggings' in w else 'start-legs',top[0] if top else 'start-torso','fiber-cap' if 'fiber-cap' in w else 'start-head']
    if 'hide-carrier' in w:o.append('hide-carrier')
    return o
ROWS=[['fiber-tunic'],['leather-tunic'],['fur-tunic'],['breastplate'],['fiber-leggings','fiber-cap'],['hide-shield'],['hide-carrier'],['fiber-cap','fur-tunic','fiber-leggings','hide-shield','hide-carrier']]
if __name__=='__main__':
    k=Fig(sys.argv[1]); fr=[f for n in k.frames for f in k.frames[n]]; pick=[0,4,6,7,11,13,14,15,17]
    o=Image.new('RGBA',(len(pick)*52,len(ROWS)*46),(170,188,215,255))
    for r,w in enumerate(ROWS):
        if any(x not in k.im for x in w): continue
        for c,i in enumerate(pick):
            im,b=k.frame(fr[i],outfit(w)); o.alpha_composite(im.crop((8,20,60,64)),(c*52,r*46))
    S=4;o.resize((o.width*S,o.height*S),0).convert('RGB').save(sys.argv[2])
