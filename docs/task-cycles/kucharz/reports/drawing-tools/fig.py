import json,os
from PIL import Image
SP='.runs/drawing/wt/assets/sprite-sources/'
ON=dict(farArm='farShoulder',farLeg='farHip',nearLeg='nearHip',head='neck',nearArm='nearShoulder')
KEY=dict(farArm='pivot',farLeg='pivot',nearLeg='pivot',torso='base',head='neck',nearArm='pivot')
GEAR=dict(farArm='torso',torso='torso',nearArm='torso',head='head',farLeg='legs',nearLeg='legs')
def turned(p,t):
    x,y=p
    for _ in range(t): x,y=y,-x
    return x,y
class Fig:
    def __init__(s,name,root=SP):
        d=root+name+'/'; P=json.load(open(d+'parts.json')); s.order=P['order']; s.frames=json.load(open(d+'frames.json'))
        s.im={l:Image.open(d+l+'.png').convert('RGBA') for l in ['body','start']+P['gear']['worn']}
        s.c={(c['part'],c['drawing']):c for c in P['cells']}; s.cache={}
    def px(s,part,dr,layer):
        k=(part,dr,layer)
        if k not in s.cache:
            c=s.c[(part,dr)]['at']; pl='start' if layer.startswith('start-') else layer
            if layer.startswith('start-') and layer[6:]!=GEAR[part]: s.cache[k]=[]
            else:
                im=s.im[pl].crop((c[0]*48,c[1]*48,c[0]*48+48,c[1]*48+48)); a=im.load()
                s.cache[k]=[(x,y,a[x,y]) for y in range(48) for x in range(48) if a[x,y][3]]
        return s.cache[k]
    def pts(s,part,dr): return s.c[(part,dr)]['points']
    def pixels(s,fr,layers,base=None,held=None):
        """held: {part: fn(hand)->[(x,y,rgba)] drawn before the arm's body}"""
        base=base or fr['base']; T=fr['parts']['torso']; tp=s.pts('torso',T['drawing']); out=[]
        for part in fr.get('order',s.order):
            m=fr['parts'][part]; t=m.get('turns',0); sh=m.get('shift',[0,0])
            if part=='torso': at=base
            else:
                o=tp[ON[part]]; d=turned((o[0]-tp['base'][0],o[1]-tp['base'][1]),T.get('turns',0)); at=(base[0]+d[0]+sh[0],base[1]+d[1]+sh[1])
            pp=s.pts(part,m['drawing']); pv=pp[KEY[part]]
            for l in layers:
                if l=='held':
                    if held and part in held:
                        h=pp['hand']; d=turned((h[0]-pv[0],h[1]-pv[1]),t); out+=held[part]((at[0]+d[0],at[1]+d[1]))
                    continue
                for x,y,c in s.px(part,m['drawing'],l):
                    d=turned((x-pv[0],y-pv[1]),t); out.append((at[0]+d[0],at[1]+d[1],c))
        return out
    def frame(s,fr,layers,base=None,held=None,size=64,off=(0,0)):
        im=Image.new('RGBA',(size,size),(0,0,0,0)); bad=0
        for x,y,c in s.pixels(fr,layers,base,held):
            x+=off[0];y+=off[1]
            if 0<=x<size and 0<=y<size: im.putpixel((x,y),c)
            else: bad+=1
        return im,bad
START=['body','start-legs','start-torso','start-head']
