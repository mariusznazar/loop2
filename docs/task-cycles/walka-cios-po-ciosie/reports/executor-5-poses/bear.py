import sys; sys.path.insert(0,".runs/executor-5")
from kit import *
from zoom import zoom
I=load("bear-idle",0); B2=load("bear-bite",2); D0=load("bear-death",0); D3=load("bear-death",3); B1=load("bear-bite",1)
inner={"0f0d10":"221c20","151216":"221c20","19151a":"221c20","1f191b":"2a2327","594535":"7d634b","6b6155":"cdbd9d","7d6c56":"a08263","b5a88e":"cdbd9d","5a1f27":"8e2f39"}
edge={}
for h in "171216 171418 221c20 2a2327 2f272a 352b2b 3c3235 3f3537 4b3d3a 4b434a 54474a 66544c 716263 857063 d98f2c".split(): edge[h]="19151a" if h in("54474a","716263","4b434a") else "1f191b"
for h in "7d634b a08263 c2a582 dac3a2 918575 7d7264".split(): edge[h]="594535"
for h in "cdbd9d d6cab0 e7dbc1 efe7d3 f6efdf fbf7ea".split(): edge[h]="6b6155"
for h in "8e2f39 c05a5c".split(): edge[h]="5a1f27"
fin=lambda im:finish(im,edge,inner,60)
ALL=[(0,0),(64,0),(64,64),(0,64)]
# the head with its ears, cheek and dark throat, and what is left without it
HI=[(0,8),(23,8),(24,14),(27,18),(28,26),(27,33),(23,37),(14,37),(0,37)]
HB=[(0,8),(24,8),(27,14),(28,24),(27,31),(21,35),(13,36.5),(0,38)]
HD=[(0,20),(16,20),(25,17),(28,24),(28,33),(24,40),(17,43),(12,47),(0,47)]
headI,headO,headD=cut(I,HI),cut(B2,HB),cut(D0,HD)
KEY={'k':"171216",'n':"0f0d10",'t':"c2a582",'l':"dac3a2",'b':"a08263",'d':"7d634b",'w':"fbf7ea",'c':"e7dbc1",'r':"8e2f39",'p':"c05a5c",'o':"d98f2c",'f':"66544c",'g':"857063",'e':"4b3d3a",'v':"352b2b"}
P=[]
def body(src,out): return cut(src,ALL,[out])

def threat(dy,dx,jaw):
    im=Image.new("RGBA",(64,64))
    f=lambda x: dy*(1-ss(16,36,x)) - 2*ss(24,31,x)*(1-ss(38,50,x))
    place(im,cut(D0,ALL,[ [(0,30),(17,30),(17,47),(0,47)] ]),drop(f,46))
    h=headD.copy()
    # an open eye under a brow, and teeth bared over a wrinkled nose
    stamp(h,10,29,["kkkk","gkok"],KEY)
    if jaw==0:
        stamp(h,5,34,["ndllltttt.","btltbtltbb","dbdbdbdbtb","wkwkwkwkbd","rrrrrrrrbd","kwkwkwkkbd","tbtbtbtbdd","_dddddddd.","___________","___________","__________.","_________.."],KEY)
    else:
        stamp(h,5,34,["ndllltttt.","btltbtltbb","dbdbdbdbtb","wkwkwkwkbd","rrprprrrbd","rpppppprbd","kwkwkwkkbd","tbtbtbtbdd","_ddddddd..","__________.","_________.."],KEY)
    place(im,h,move(dx,dy))
    return fin(im)
P+=[threat(6,-1,0),threat(4,-2,1)]

def held(deg,head,poly_src,pivot,to):
    im=Image.new("RGBA",(64,64))
    src=cut(D0,ALL,[ [(0,0),(18,0),(26,14),(25,30),(22,44),(13,48),(0,48)] ])
    place(im,src,move(0,0))
    place(im,head,turn(deg,pivot,to))
    return fin(im)
P+=[held(32,headO,None,(25,26),(27,27)),held(42,headI,None,(25,26),(28,26))]

PAWS=cut(I,[(12,56),(33,56),(33,60),(12,60)]); HIND=cut(I,[(34,55),(58,55),(58,60),(34,60)])
def crouch():
    im=Image.new("RGBA",(64,64))
    f=lambda x: 15-6*ss(26,54,x)
    place(im,D0,drop(f,43))
    im2=cut(im,ALL,[ [(0,0),(22,0),(22,40),(18,55),(18,60),(0,60)] ])
    place(im2,PAWS,move(-1,0))
    place(im2,headI,move(1,17))
    return fin(im2)
P+=[crouch()]

def rear():
    im=Image.new("RGBA",(64,64))
    place(im,body(I,[(0,0),(23,0),(25,34),(14,37),(0,37)]),turn(24,(50,60),(37,60)))
    place(im,headI,turn(10,(26,28),(28,21)))
    return fin(im)
P+=[rear()]

def hurt():
    im=Image.new("RGBA",(64,64))
    f=lambda x: 9*(1-ss(12,30,x))-4*ss(24,36,x)*(1-ss(40,56,x))
    place(im,cut(B1,ALL,[ [(0,0),(15,0),(20,40),(14,48),(0,48)] ]),drop(f,46))
    place(im,headD,turn(-34,(25,28),(27,32)))
    stamp(im,18,39,["k...","kkk.",".fkk"],KEY)
    return fin(im)
P+=[hurt()]

def sit(deg,dy):
    im=Image.new("RGBA",(64,64))
    f=lambda x: 17*ss(24,54,x)+9*(1-ss(20,34,x))
    src=cut(I,ALL,[ [(0,0),(22,0),(25,34),(14,37),(0,37)] ])
    place(im,src,drop(f,44))
    place(im,HIND,move(-3,0)); place(im,PAWS,move(0,0))
    h=headI.copy(); stamp(h,9,22,["ggggg","kkkkf"],KEY)
    place(im,h,turn(deg,(25,28),(26,30+dy)))
    return fin(im)
P+=[sit(-34,0),sit(-42,3)]

def tip():
    im=Image.new("RGBA",(64,64))
    place(im,I,turn(-30,(20,60),(33,59)))
    return fin(im)
P+=[tip()]

def back():
    fl=Image.new("RGBA",(64,64)); place(fl,I,lambda x,y:(x,60-(y-16)*49/44))
    fl=cut(fl,ALL,[ [(25,10),(46,10),(42,25),(36,28),(30,26)] ])
    im=Image.new("RGBA",(64,64))
    place(im,fl,turn(9,(36,60),(35,61.5)))
    return fin(im)
P+=[back()]
if __name__=="__main__":
    for i in range(0,11,4): zoom(P[i:i+4],f".runs/executor-5/b{i//4}.png",7)
