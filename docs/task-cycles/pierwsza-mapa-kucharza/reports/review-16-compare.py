import sys, struct
from PIL import Image
sys.dont_write_bytecode = True
sketch, root = sys.argv[1], sys.argv[2]
sys.path.insert(0, sketch)
import wedrowcy_wybrani as c
w = c.w
sp = root + "/assets/sprites/"
def load(n): return Image.open(sp + n).convert("RGBA")
log, man, girl = load("fed-log.png"), load("fed-old-man.png"), load("fed-girl.png")
pics = [(log, 192, 45, 0), (man, 196, 21, None), (girl, 220, 21, None)]
def compose(frame):
    im = Image.new("RGBA", (336, 152))
    for p, x, wd, f in pics:
        f = frame if f is None else f
        part = p.crop((f * wd, 0, (f + 1) * wd, p.height))
        im.alpha_composite(part, (x, 136 - p.height))
    return im
for frame, hungry in ((0, False), (1, True)):
    want = c.chosen(hungry)
    got = compose(frame)
    wb, gb = want.getbbox(), got.getbbox()
    a, b = want.crop(wb), got.crop(gb)
    diff = sum(1 for p, q in zip(a.getdata(), b.getdata()) if p != q and (p[3] or q[3])) if a.size == b.size else "size"
    print("frame", frame, "bbox want", wb, "got", gb, "diff", diff)
    for name, x, y, wd in (("herb",192,130,18),("mushrooms",233,132,16),("berry-bush",252,122,29),("moss",39,128,14),("sticks",80,132,22),("fire",124,132,32)):
        src = load(name + ".png")
        prop = src.crop((0, 0, wd, src.height))
        layer = Image.new("RGBA", (336, 152)); layer.alpha_composite(prop, (x, y - prop.height))
        n = sum(1 for p, q in zip(got.getdata(), layer.getdata()) if p[3] and q[3])
        if n: print("  shares opaque pixels with", name, n)
for n in ("fed-log.png", "fed-old-man.png", "fed-girl.png"):
    d = open(sp + n, "rb").read(); at = 8; types = []
    while at < len(d):
        ln = struct.unpack(">I", d[at:at+4])[0]; types.append(d[at+4:at+8].decode()); at += 12 + ln
    print(n, types, "trailing", len(d) - at, "alpha values", sorted(set(load(n).getchannel("A").getdata())))
