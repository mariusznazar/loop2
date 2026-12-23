import math
def eo(c): return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def oe(c): return c*12.92 if c<=.0031308 else 1.055*c**(1/2.4)-.055
W=(.2126,.7152,.0722); L=(.3,.59,.11)
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
def clip(c,y):
    lo,hi=min(c),max(c)
    if lo<0: c=[y+(x-y)*y/(y-lo) for x in c]
    if hi>1: c=[y+(x-y)*(1-y)/(max(c)-y) for x in c]
    return c
mix=lambda a,b,t:[x+(y-x)*t for x,y in zip(a,b)]
def css(c,T,s):
    l=dot(c,L); d=l-dot(T,L); return mix(c,clip([x+d for x in T],l),s)
def scale(c,T,s):
    c=list(map(eo,c));T=list(map(eo,T));y=dot(c,W);k=y/dot(T,W)
    return list(map(oe,mix(c,clip([x*k for x in T],y),s)))
def shift(c,T,s):
    c=list(map(eo,c));T=list(map(eo,T));y=dot(c,W);d=y-dot(T,W)
    return list(map(oe,mix(c,clip([x+d for x in T],y),s)))
def lab(c):
    r,g,b=map(eo,c)
    l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3);m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3);s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    return (.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.8086757660*s)
def show(c):return ",".join("%3d"%round(x*255) for x in c)
h=lambda s:[int(s[i:i+2],16)/255 for i in(0,2,4)]
Y=lambda c:dot(list(map(eo,c)),W)
for n,T,s in(("cool","6f8f6a",.4),("warm","e8a838",.5)):
  for nm,c in(("snow",(198,201,229)),("shade",(120,130,170)),("sky",(189,172,194)),("pine",(60,80,70)),("robe",(110,60,140)),("dark",(25,20,35)),("skin",(230,170,130)),("white",(255,250,250))):
    c=[x/255 for x in c];r=css(c,h(T),s);a=scale(c,h(T),s);b=shift(c,h(T),s)
    print(n,nm,"css",show(r),"Yr %.3f"%(Y(r)/Y(c)),"|scale",show(a),"%.3f"%math.dist(lab(r)[1:],lab(a)[1:]),"|shift",show(b),"%.3f"%math.dist(lab(r)[1:],lab(b)[1:]))
