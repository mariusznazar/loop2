import math
def load(n):
    s=open(f"g/{n}.txt",encoding="utf8").read(); h,b=s.split("---\n"); return h,[list(r) for r in b.rstrip("\n").split("\n")]
def save(n,h,g):
    open(f"g/{n}.new.txt","w",encoding="utf8",newline="\n").write(h+"---\n"+"\n".join("".join(r) for r in g)+"\n")

# the far strip of the dead zone: poles of one shade
h,g=load("dead-zone-far"); n=0
for r in g:
    for x in range(1,len(r)):
        if r[x]=="B":
            n+=1
            r[x]="A"
h="".join(l+"\n" for l in h.splitlines() if not l.startswith("B "))
print("poles",n); save("dead-zone-far",h,g)

# the right limb of the broad tree: light on its upper side
h,g=load("wasteland-tree-broad")
for x in range(58,75):
    ys=[y for y in range(33,45) if g[y][x]!="."]
    a=[y for y in ys if g[y][x]=="A"]
    if not a: continue
    top=a[0]; bottom=a[-1]
    if bottom-top<2: continue
    rows=list(range(top+1,bottom))
    if any(g[y][x]=="." for y in rows): print("gap",x); continue
    v=[g[y][x] for y in rows][::-1]
    for y,c in zip(rows,v): g[y][x]=c
# the joint of the limb and the trunk
for y,x0,t in((38,59,"GG"),(39,56,"GGGGG"),(40,56,"GDGDDD"),(41,56,"DDDDCC"),(42,55,"GDDCCCC"),(43,55,"GGDCCBB"),(44,54,"GGDDCCB"),(45,57,"DC")):
    for i,c in enumerate(t):
        assert g[y][x0+i] not in ".A",(y,x0+i,"".join(g[y]))
        g[y][x0+i]=c
save("wasteland-tree-broad",h,g)

# a drift against the left of the stack
h,g=load("clearcut-stack")
def top(x):
    if x<5 or x>33: return 99
    t=41+(abs(x-19)/ (14 if x<19 else 14))**3*9
    return round(t+[0,0,1,0,0,-1,0][x%7]*.6)
for x in range(78):
    t=top(x)
    old=next(y for y in range(53) if all(g[k][x] in "LKIG." for k in range(y,53)))
    if t>=old: continue
    for y in range(t,50):
        g[y][x]="L" if y<t+2 else "K" if y<t+3+(x%3==0) else "I"
save("clearcut-stack",h,g)

# bones with broad heads
W,H=46,17
g=[["."]*W for _ in range(H)]
def bone(x0,y0,x1,y1,shaft=1.25,knob=1.75,off=1.8):
    dx,dy=x1-x0,y1-y0; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; nx,ny=-uy,ux
    def inside(px,py):
        t=max(0,min(L,(px-x0)*ux+(py-y0)*uy))
        if math.hypot(px-x0-t*ux,py-y0-t*uy)<=shaft: return True
        return any(math.hypot(px-ex-s*off*nx,py-ey-s*off*ny)<=knob for ex,ey in((x0,y0),(x1,y1)) for s in(-1,1))
    body={(x,y) for x in range(W) for y in range(H) if inside(x+.5,y+.5)}
    for x,y in body:
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+a,y+b) not in body and 0<=x+a<W and 0<=y+b<H: g[y+b][x+a]="A"
    for x,y in body: g[y][x]="B" if (x,y+1) not in body or (x-1,y) not in body and (x,y-1) in body else "C"
bone(8,5,21,5.6,1.1,1.6,1.7)
bone(8,11.8,37,5.2)
bone(17,13,40.5,13)
# snow at the foot
for x in range(W):
    ys=[y for y in range(H) if g[y][x]!="."]
    if not ys or ys[-1]<13: continue
    b=ys[-1]
    for y in range(max(b-1,14),H):
        g[y][x]="E" if y<=b-1+(x%5==0) else "D"
h=load("pack-bones")[0]; save("pack-bones",h,g)

# the rock right under the rim of the ridge's edge, darker
h,g=load("ridge-edge-right")
step={"B":"A","C":"A","D":"B","E":"B"}
soft={"B":"B","C":"B","D":"C","E":"C"}
for x in range(336):
    y=next(y for y in range(74) if g[y][x]!=".")
    while y<74 and g[y][x] in "FG": y+=1
    d=[9,11,10,12,9,10,11,8][(x//3)%8]
    for k in range(y,min(74,y+d+5)):
        g[k][x]=(step if k<y+d else soft).get(g[k][x],g[k][x])
save("ridge-edge-right",h,g)
