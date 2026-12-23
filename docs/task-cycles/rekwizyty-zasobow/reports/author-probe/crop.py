from PIL import Image
o=[]
for f,x,y in (("fiber",60,215),("stone",225,240),("mushroom",400,240),("herb",480,240)):
    for k in("bend","end1"):
        i=Image.open(f"shots/d-{f}-mage-{'miss'}-{k}.png").convert("RGB");o.append(i.crop((max(0,x-70),y-70,max(0,x-70)+160,y+60)).resize((480,390),0))
s=Image.new("RGB",(488*2,398*4),"white")
for n,i in enumerate(o):s.paste(i,(n%2*488,n//2*398))
s.save("dust.png")
