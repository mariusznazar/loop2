import sys; sys.path.insert(0,".runs/executor-5")
from kit import *
from zoom import zoom
I=load("fox-idle",0); B1=load("fox-bite",1); B2=load("fox-bite",2); D0=load("fox-death",0); D1=load("fox-death",1); R1=load("fox-run",1); R2=load("fox-run",2)
edge={}; inner={"141012":"171315","181214":"221a1c","1f1719":"2d2224","3a1a14":"3b1b15","3f1c14":"3b1b15","561a22":"8c2c38","5e2616":"8a3a1c","8c7a72":"b5a59c","b9ab9e":"b5a59c"}
for h in "171315 221a1c 2d2224 2f2526 40312f 4b4044 574440 3b1b15".split(): edge[h]="1f1719"
for h in "5a2918 74371d 8a3a1c b04e22 cf6a2c e58a42 f2ab66 f4b433".split(): edge[h]="5e2616"
for h in "b5a59c d8ccc2 efe7de fdfaf4 fffdf6".split(): edge[h]="8c7a72"
for h in "8c2c38 c45c60".split(): edge[h]="561a22"
fin=lambda im:finish(im,edge,inner,48)
new=lambda:Image.new("RGBA",(64,64))
ALL=[(0,0),(64,0),(64,64),(0,64)]
KEY={'k':"171315",'w':"fffdf6",'c':"efe7de",'r':"8c2c38",'p':"c45c60",'o':"f4b433",'a':"e58a42",'l':"f2ab66",'d':"cf6a2c",'b':"3b1b15",'g':"b5a59c"}
# head with ears and the ruff under the jaw; torso; tail; each leg pair
HI=[(0,14),(23,14),(23,26),(27,30),(27,37),(23,41),(19,42),(0,42)]
TAIL=[(46,14),(64,14),(64,36),(46,36)]
LEGS_F=[(17,38.5),(30,38.5),(30,48),(17,48)]
LEGS_H=[(36,39),(49,39),(49,48),(36,48)]
headI,tailI,foreI,hindI=cut(I,HI),cut(I,TAIL),cut(I,LEGS_F,[ [(14,36),(22,36),(22,42),(14,42)] ]),cut(I,LEGS_H)
torso=cut(I,[(21,20),(47,20),(47,41),(21,41)],[LEGS_F,LEGS_H,[(18,20),(23.5,20),(23.5,27),(18,27)] ])
nearF,farF=cut(foreI,[(25,38),(30,38),(30,48),(24,48)]),cut(foreI,[(17,38),(25,38),(24,48),(17,48)])
nearH,farH=cut(hindI,[(43,39),(49,39),(49,48),(42,48)]),cut(hindI,[(36,39),(43,39),(42,48),(36,48)])
headO=cut(B2,[(0,14),(20,14),(21,26),(21,33),(17,36),(0,36)])
P=[]
stamp(headO,2,24,[".kk","kkkk",".kk"],KEY)
torsoL=cut(torso,ALL,[ [(20,18),(29,18),(28,25),(22,34),(20,34)] ])
def threat(hy,hx,jaw):
    im=new()
    place(im,cut(B1,[(47,14),(64,14),(64,32),(47,32)]),turn(-18,(47,28),(47,26)))
    place(im,nearH,move(0,0)); place(im,farH,move(0,0)); place(im,farF,move(-2,0)); place(im,nearF,move(-1,0))
    f=lambda x: 3*(1-ss(22,34,x))-3*ss(26,34,x)*(1-ss(38,46,x))
    place(im,torso,lambda x,y:(x,y-f(x)))
    h=cut(B1,[(0,14),(24,14),(24.5,32),(29,34),(28,41),(23,42),(0,42)])
    rows=["........","kkkkkkkkk","kwrwrwrwk","rwrwrwrwr",".kkkkkkkk"] if jaw==0 else ["........","kkkkkkkkk","kwrwrwrwk",".rpppppprk",".wrwrwrwkg","..kkkkkkg"]
    stamp(h,10,34,rows,KEY)
    place(im,h,move(hx,hy))
    return fin(im)
P+=[threat(4,-1,0),threat(2,-3,1)]
def held(head,deg,piv,to):
    im=new()
    place(im,tailI,turn(38,(47,29),(47,29)))
    place(im,farH,move(0,0)); place(im,nearH,move(0,0))
    place(im,farF,turn(22,(25,39),(24,38),1,1.35)); place(im,nearF,turn(18,(28,39),(28,38),1,1.3))
    place(im,torso,move(0,0))
    place(im,head,turn(deg,piv,to))
    return fin(im)
P+=[held(headO,18,(18,28),(23,27)),held(headI,38,(23,31),(24,28))]
def crouch():
    im=new()
    place(im,tailI,turn(-40,(47,29),(47,34)))
    for l in (farH,nearH,farF,nearF): place(im,l,lambda x,y:(x,48-(48-y)*1.0 if y>44 else y-3+ (0)))
    place(im,torso,lambda x,y:(x,y-(8-3*ss(28,46,x))))
    place(im,headI,move(-3,6))
    return fin(im)
P+=[crouch()]
def leap():
    im=new()
    a=32
    T=lambda p:p
    piv,to=(45,44),(42,45)
    place(im,tailI,turn(a+22,(47,29),(51.3,33)))
    place(im,farH,turn(-8,(40,40),(42,39))); place(im,nearH,turn(0,(45,40),(45,40)))
    place(im,torsoL,turn(a,(46,38),(46,39)))
    place(im,farF,turn(62,(25,39),(27,28))); place(im,nearF,turn(75,(28,39),(30,31)))
    place(im,headI,turn(6,(24,31),(28,19)))
    out=new(); place(out,im,move(-3,0))
    return fin(out)
P+=[leap()]
def hurt():
    im=new()
    place(im,tailI,turn(62,(47,29),(45,33)))
    place(im,farH,move(-2,0)); place(im,nearH,move(-3,0)); place(im,nearF,move(1,0)); place(im,farF,turn(30,(25,39),(24,38)))
    f=lambda x: 3*(1-ss(22,32,x))-4*ss(24,34,x)*(1-ss(38,48,x))+2*ss(40,48,x)
    place(im,torso,lambda x,y:(x,y-f(x)))
    h=headI.copy(); stamp(h,13,26,["bbb","aba"],KEY); stamp(h,9,31,["rrrrrr",".ppp"],KEY)
    place(im,h,turn(-38,(23,31),(25,33)))
    return fin(im)
P+=[hurt()]
def sit(deg,dy):
    im=new()
    place(im,tailI,turn(26,(47,29),(45,40)))
    place(im,farF,move(0,0)); place(im,nearF,move(0,0))
    t=cut(I,[(21,20),(47,20),(47,42),(21,42)],[LEGS_F,LEGS_H,[(18,20),(23.5,20),(23.5,27),(18,27)] ])
    f=lambda x: 11*ss(25,46,x)+(3+dy)*(1-ss(22,33,x))
    place(im,t,lambda x,y:(x,y-f(x)))
    place(im,nearH,turn(0,(45,47),(39,47),1.1,.5))
    h=headI.copy(); stamp(h,13,26,["aaa","bbb"],KEY)
    place(im,h,turn(deg,(23,31),(24,30+dy)))
    return fin(im)
P+=[sit(-32,0),sit(-42,2)]
def tip():
    im=new(); a=-28; o=(26,46); t=(31,45)
    g=turn(a,o,t)
    place(im,tailI,turn(a-25,(47,29),(33.4,20)) if False else turn(a-20,(47,29),(41.6,20.1)))
    q=lambda x,y:g(x,y)
    place(im,farH,q); place(im,nearH,q)
    place(im,farF,turn(40,(25,39),(28,40))); place(im,nearF,turn(0,(28,39),(32,39)))
    place(im,torso,q)
    place(im,headI,q)
    return fin(im)
P+=[tip()]
def back():
    im=new()
    v=lambda x,y:(x,75-y)           # upside down, the back on the snow
    fl=new()
    for l,d in ((farF,-40),(farH,-12)): place(fl,l,turn(d,(25 if l is farF else 40,39),None,1,1.3))
    place(fl,torso,move(0,0))
    for l,d in ((nearF,8),(nearH,42)): place(fl,l,turn(d,(28 if l is nearF else 45,39),None,1,1.3))
    place(im,fl,lambda x,y:(x,73-y))
    place(im,tailI,turn(16,(47,29),(46,42)))
    h=cut(I,HI); place(im,h,(lambda g:lambda x,y:(g(x,y)[0],62-g(x,y)[1]))(turn(0,(23,31),(24,39))))
    return fin(im)
P+=[back()]
if __name__=="__main__":
    for i in range(0,11,4): zoom(P[i:i+4],f".runs/executor-5/f{i//4}.png",7,2,50)
