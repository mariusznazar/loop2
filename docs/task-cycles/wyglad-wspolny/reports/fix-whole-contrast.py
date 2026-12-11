def lin(c):
    c/=255
    return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
def L(h):
    h=h.lstrip('#'); r,g,b=[int(h[i:i+2],16) for i in (0,2,4)]
    return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)
def ratio(a,b):
    x,y=L(a),L(b)
    if x<y: x,y=y,x
    return (x+0.05)/(y+0.05)
import re,sys
css=open('src/browser/tokens.css',encoding='utf-8').read()
tok=dict(re.findall(r'--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})',css))
pairs=[('satiety-fill','highlight'),('satiety-fill','panel'),('chill-zone','panel'),('scale-marker','chill-zone'),('safe-zone','panel'),('scale-marker','safe-zone'),('warming-frame','panel'),('danger','panel'),('scale-marker','danger'),('text-secondary','panel'),('text-secondary','highlight'),('text-secondary','page')]
for a,b in pairs:
    print(a,tok[a],b,tok[b],'%.2f'%ratio(tok[a],tok[b]))
