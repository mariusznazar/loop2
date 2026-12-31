# The colour of the outer 16 scene pixels at which the better of the frost's outline and fill is lowest.
import sys, glob, re
from PIL import Image
def lum(c):
    f = lambda v: v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4
    r, g, b = (f(x/255) for x in c)
    return .2126*r + .7152*g + .0722*b
O, F = lum((0x23,0x47,0x56)), lum((0xf3,0xfb,0xff))
rat = lambda a, b: (max(a,b)+.05)/(min(a,b)+.05)
for m in sys.argv[1:]:
    out = []
    for i in range(4):
        best = (99, None, None)
        for f in glob.glob(f".runs/author/w/{m}/*-{i}-*.png"):
            im = Image.open(f).convert("RGB"); w, h = im.size
            k = 16*round(w/336); cols = set()
            for box in ((0,0,w,k),(0,h-k,w,h),(0,0,k,h),(w-k,0,w,h)):
                cols |= {c for _, c in im.crop(box).getcolors(10**7)}
            for c in cols:
                l = lum(c); v = max(rat(l,O), rat(l,F))
                if v < best[0]: best = (v, "#%02x%02x%02x" % c, f, (w,h))
        out.append(best)
    print(m, [b[1] for b in out], ["%.2f" % b[0] for b in out], out[0][3])
