import sys,glob
from PIL import Image
eo=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
for f in sorted(glob.glob(".runs/executor-31/shots/"+sys.argv[1])):
    i=Image.open(f).convert("RGB");k=i.width//336; b=i.crop((230*k,133*k,238*k,141*k)); p=list(b.get_flattened_data())
    y=sum(.2126*eo(r/255)+.7152*eo(g/255)+.0722*eo(c/255) for r,g,c in p)/len(p)
    print(f.split("new-")[-1],i.size,[round(sum(q[n] for q in p)/len(p)) for n in range(3)],"%.4f"%y)
