"""Part-by-part posing of an animal from its own sheets, at one pixel to a pixel."""
import math
from PIL import Image
N=64; K=8
def hexc(h): return tuple(bytes.fromhex(h))+(255,)
def load(f,n): return Image.open(f"assets/sprites/{f}.png").convert("RGBA").crop((n*64,0,n*64+64,64))
def inside(poly,x,y):
    r=False; j=len(poly)-1
    for i in range(len(poly)):
        (xi,yi),(xj,yj)=poly[i],poly[j]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi)+xi: r=not r
        j=i
    return r
def cut(im,poly,out=()):
    o=im.copy(); p=o.load()
    for y in range(N):
        for x in range(N):
            if not inside(poly,x+.5,y+.5) or any(inside(q,x+.5,y+.5) for q in out): p[x,y]=(0,0,0,0)
    return o
def epx(im):
    W,H=im.size; s=im.load(); o=Image.new("RGBA",(W*2,H*2)); d=o.load(); e=(0,0,0,0)
    g=lambda x,y: s[x,y] if 0<=x<W and 0<=y<H else e
    for y in range(H):
        for x in range(W):
            P=s[x,y]; A,B,C,D=g(x,y-1),g(x+1,y),g(x-1,y),g(x,y+1)
            a=b=c=dd=P
            if C==A and C!=D and A!=B: a=A
            if A==B and A!=C and B!=D: b=B
            if D==C and D!=B and C!=A: c=C
            if B==D and B!=A and D!=C: dd=D
            d[2*x,2*y]=a; d[2*x+1,2*y]=b; d[2*x,2*y+1]=c; d[2*x+1,2*y+1]=dd
    return o
def big(im):
    for _ in range(3): im=epx(im)
    return im
def place(base,part,inv):
    """Lay `part` on `base`; `inv` gives for a point of the frame the point of the part shown there."""
    b=big(part).load(); d=base.load()
    for y in range(N):
        for x in range(N):
            u,v=inv(x+.5,y+.5); i,j=math.floor(u*K),math.floor(v*K)
            if 0<=i<N*K and 0<=j<N*K and b[i,j][3]: d[x,y]=b[i,j]
    return base
def turn(deg,pivot,to=None,sx=1,sy=1):
    """Turn clockwise by `deg` about `pivot`, which lands on `to`; sx, sy scale before the turn."""
    t=math.radians(deg); c,s=math.cos(t),math.sin(t); to=to or pivot
    def inv(x,y):
        dx,dy=x-to[0],y-to[1]
        return pivot[0]+(dx*c+dy*s)/sx, pivot[1]+(-dx*s+dy*c)/sy
    return inv
def move(dx,dy): return lambda x,y:(x-dx,y-dy)
def ss(a,b,x):
    t=max(0,min(1,(x-a)/(b-a))); return t*t*(3-2*t)
def drop(f,top,ground=60):
    """Lower column x by f(x) above row `top`, squeezing what lies between it and the ground."""
    def inv(x,y):
        d=f(x)
        if y<=top+d: return x,y-d
        if y>=ground: return x,y
        return x, top+(y-top-d)*(ground-top)/(ground-top-d)
    return inv
def stamp(im,x0,y0,rows,key):
    p=im.load()
    for j,r in enumerate(rows):
        for i,c in enumerate(r):
            if c=='.' : continue
            if 0<=x0+i<N and 0<=y0+j<N: p[x0+i,y0+j]=(0,0,0,0) if c=='_' else hexc(key[c])
    return im
def finish(im,edge,inner,ground):
    """Edge pixels in the darkest shade of their material, no such shade inside; the feet on the ground."""
    p=im.load()
    for y in range(N):
        for x in range(N):
            if y>=ground: p[x,y]=(0,0,0,0)
    nb=lambda x,y:sum(1 for i,j in((1,0),(-1,0),(0,1),(0,-1)) if 0<=x+i<N and 0<=y+j<N and p[x+i,y+j][3])
    for _ in range(2):
        for x,y in [(x,y) for y in range(N) for x in range(N) if p[x,y][3] and nb(x,y)==0]: p[x,y]=(0,0,0,0)
    for x,y in [(x,y) for y in range(N) for x in range(N) if not p[x,y][3] and nb(x,y)==4]:
        p[x,y]=p[x,y-1]
    seen=set()          # one figure: scraps apart from it go
    for a in [(x,y) for y in range(N) for x in range(N)]:
        if a in seen or not p[a][3]: continue
        seen.add(a); part=[a]
        for x,y in part:
            for i in(-1,0,1):
                for j in(-1,0,1):
                    b=(x+i,y+j)
                    if 0<=b[0]<N and 0<=b[1]<N and b not in seen and p[b][3]: seen.add(b); part.append(b)
        if len(part)<20:
            for b in part: p[b]=(0,0,0,0)
    s=im.copy(); q=s.load()
    op=lambda x,y:0<=x<N and 0<=y<N and q[x,y][3]>0
    for y in range(N):
        for x in range(N):
            if not q[x,y][3]: continue
            h="%02x%02x%02x"%q[x,y][:3]
            e=not(op(x-1,y) and op(x+1,y) and op(x,y-1) and op(x,y+1))
            if e and h not in inner: p[x,y]=hexc(edge[h])
            if not e and h in inner: p[x,y]=hexc(inner[h])
    return im
