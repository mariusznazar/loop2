"""Shapes to grids of letters: whole pixels, flat shades, a dark outline, the light from the right."""
import math, random, subprocess
KEYS="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
class Canvas:
    def __init__(s,w,h): s.w,s.h=w,h; s.c=[['']*w for _ in range(h)]
    def put(s,x,y,c):
        x,y=math.floor(x),math.floor(y)
        if 0<=x<s.w and 0<=y<s.h: s.c[y][x]=c
    def get(s,x,y): return s.c[y][x] if 0<=x<s.w and 0<=y<s.h else ''
    def each(s): return ((x,y) for y in range(s.h) for x in range(s.w))
    def over(s,o,dx=0,dy=0):
        for x,y in o.each():
            if o.c[y][x]: s.put(x+dx,y+dy,o.c[y][x])
    def outline(s,col,below=True):
        e=[(x,y) for x,y in s.each() if s.c[y][x] and not(s.get(x-1,y) and s.get(x+1,y) and s.get(x,y-1) and (s.get(x,y+1) or not below))]
        for x,y in e: s.c[y][x]=col
    def lone(s):
        for x,y in [(x,y) for x,y in s.each() if s.c[y][x] and not(s.get(x-1,y) or s.get(x+1,y) or s.get(x,y-1) or s.get(x,y+1))]: s.c[y][x]=''
    def crumbs(s,least=7):
        "drops the bits that hang loose in the air"
        seen=set()
        for p in s.each():
            if p in seen or not s.get(*p): continue
            part=[p]; seen.add(p)
            for x,y in part:
                for q in ((x+i,y+j) for i in (-1,0,1) for j in (-1,0,1)):
                    if q not in seen and s.get(*q): seen.add(q); part.append(q)
            if len(part)<least:
                for x,y in part: s.c[y][x]=''
    def save(s,name,dest):
        cols=sorted({c for r in s.c for c in r}-{''}); assert len(cols)<=62,(name,len(cols))
        k=dict(zip(cols,KEYS)); k['']='.'
        t='\n'.join(f'{k[c]} {c}' for c in cols)+'\n---\n'+'\n'.join(''.join(k[c] for c in r) for r in s.c)+'\n'
        open(f'grids/{name}.txt','w',newline='').write(t)
        r=subprocess.run(['node','../../.claude/skills/loop2-scene-art/grid.mjs','to-png',f'grids/{name}.txt',f'{dest}/{name}.png'],capture_output=True,text=True)
        msg=(r.stdout+r.stderr).strip().splitlines(); print(name,s.w,s.h,len(cols),r.returncode,(msg[-1][:90] if msg else ''))
def noise(seed,cell):
    r=random.Random(seed); g={}
    def at(i,j):
        if (i,j) not in g: g[i,j]=random.Random(hash((seed,i,j))).random()
        return g[i,j]
    cx,cy=cell if isinstance(cell,tuple) else (cell,cell)
    def f(x,y):
        x/=cx;y/=cy;i,j=math.floor(x),math.floor(y);a,b=x-i,y-j;a=a*a*(3-2*a);b=b*b*(3-2*b)
        return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b
    return f
def spline(p,n=14):
    "a smooth line through points (x,y,w)"
    q=[p[0]]+list(p)+[p[-1]]; o=[]
    for i in range(1,len(q)-2):
        for k in range(n):
            t=k/n; o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for a,b,c,d in zip(q[i-1],q[i],q[i+1],q[i+2])))
    return o+[tuple(p[-1])]
def limb(cv,pts,shades,out,seed=0,grain=(2.2,11),rough=.55,light=None,smooth=True,rag=0,caps=True):
    """a trunk, bough or root along points (x,y,halfwidth). shades from dark to light; the light is on the
    right and above."""
    line=spline(pts) if smooth else pts
    n=noise(seed,grain); m=noise(seed+91,3.1); layer=Canvas(cv.w,cv.h)
    seg=[];L=0
    for (x0,y0,w0),(x1,y1,w1) in zip(line,line[1:]):
        d=math.hypot(x1-x0,y1-y0)
        if d>1e-6: seg.append((x0,y0,w0,x1,y1,w1,d,L)); L+=d
    mw=max(p[2] for p in pts)+2
    xs=[p[0] for p in line]; ys=[p[1] for p in line]
    for y in range(max(0,int(min(ys)-mw)),min(cv.h,int(max(ys)+mw)+1)):
        for x in range(max(0,int(min(xs)-mw)),min(cv.w,int(max(xs)+mw)+1)):
            px,py=x+.5,y+.5; best=None
            for x0,y0,w0,x1,y1,w1,d,l in seg:
                dx,dy=(x1-x0)/d,(y1-y0)/d; t=(px-x0)*dx+(py-y0)*dy
                if not caps and ((l==0 and t<0) or (l+d>=L-1e-6 and t>d)): continue
                t=min(d,max(0,t)); ex,ey=px-x0-dx*t,py-y0-dy*t; r=math.hypot(ex,ey); w=w0+(w1-w0)*t/d
                if best is None or r-w<best[0]: best=(r-w,r,w,ex,ey,l+t,dx,dy)
            if best is None: continue
            _,r,w,ex,ey,v,dx,dy=best
            if rag: w+=(m(v,0)-.5)*rag
            if r>max(w,.55): continue
            nx,ny=ex/max(w,.6),ey/max(w,.6); side=(ex*-dy+ey*dx)
            s=.5+.42*(nx*.8-ny*.55)+(n(side+50,v)-.5)*rough
            k=min(len(shades)-1,max(0,int(s*len(shades)))); layer.put(x,y,shades[k])
    if out: layer.outline(out)
    cv.over(layer); return layer
def snow_on(cv,layer,cols,depth=2,seed=0,frac=.7,minrun=3,cell=5):
    "snow on the upper edge of a layer: white above, bluish below"
    n=noise(seed,(cell,1))
    for x in range(cv.w):
        ys=[y for y in range(cv.h) if layer.c[y][x]]
        if not len(ys) or n(x,0)>frac: continue
        y=ys[0]; d=1+int(n(x+300,3)*depth+.5)
        for k in range(-1,d): cv.put(x,y+k,cols[0] if k<d-1 else cols[1])
def bank(cv,x0,x1,base,h,cols,seed=0,cell=6):
    "a low heap of snow, litter or ash at the foot: fills up to the last row"
    n=noise(seed,(cell,1))
    for x in range(x0,x1):
        t=min(1,(x-x0+1)/5,(x1-x)/5); top=int(round(base-h*t*(.45+.8*n(x,0))))
        for y in range(top,cv.h):
            i=0 if y==top else 1 if y<top+2 else 2
            cv.put(x,y,cols[min(i,len(cols)-1)])
