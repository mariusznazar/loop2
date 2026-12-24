from PIL import Image
D=""
P=D+".playwright-cli/"
o=Image.new("RGB",(1360,1500)); y=0
cells=[("phone-wastelandDen2-walk-900",(230,70,336,152),6),("phone-wasteland2-walk-900",(230,70,336,152),6),("pc-wastelandDen-miss-1150",(440,170,672,304),2.74),("pc-wastelandDen2-miss-1150",(440,170,672,304),2.74),("pc-wastelandDen-walk-900",(0,0,672,304),1),("pc-wasteland3-walk-900",(0,0,672,304),1)]
for i,(n,b,s) in enumerate(cells):
    c=Image.open(P+n+".png").convert("RGB").crop(b); c=c.resize((int(c.width*s),int(c.height*s)),0); o.paste(c,((i%2)*680,(i//2)*500))
o.save(D+".runs/executor-19/z.png")
L=lambda c:sum(k*((v/255/12.92) if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for k,v in zip((.2126,.7152,.0722),c[:3]))
def cr(a,b): a,b=sorted((L(a),L(b)),reverse=True); return round((a+.05)/(b+.05),2)
import statistics as st
for n in ("wasteland","wasteland2","wasteland3","wastelandDen","wastelandDen2"):
    im=Image.open(P+f"pc-{n}-walk-900.png").convert("RGB")
    med=lambda b:tuple(st.median(c) for c in zip(*im.crop(b).getdata()))
    g=med((400,250,470,264)); 
    robe=[im.getpixel((x,y)) for x in range(596,632) for y in range(228,240)]
    r=sorted(robe,key=L); print(n,"ground",g,"figure dark",r[len(r)//20],cr(g,r[len(r)//20]),"figure light",r[-len(r)//20],cr(g,r[-len(r)//20]))
