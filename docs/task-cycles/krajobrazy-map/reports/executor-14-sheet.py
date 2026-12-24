import sys, math
from PIL import Image, ImageDraw
pre, wait, out = sys.argv[1:4]; maps = sys.argv[4:]
lin = lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4
def oklch(px):
    r, g, b = [sum(lin(p[i]/255) for p in px)/len(px) for i in range(3)]
    Y = .2126*r+.7152*g+.0722*b
    l = (.4122214708*r+.5363325363*g+.0514459929*b)**(1/3); m = (.2119034982*r+.6806995451*g+.1073969566*b)**(1/3); s = (.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    a = 1.9779984951*l-2.428592205*m+.4505937099*s; B = .0259040371*l+.7827717662*m-.808675766*s
    return Y, .2104542553*l+.793617785*m-.0040720468*s, a, B
W, H = 672, 304
sheet = Image.new("RGB", (W*3, H*len(maps)))
f = {}
for r, m in enumerate(maps):
    row = []
    for c, how in enumerate(["zero", "full", "solved"]):
        im = Image.open(f".runs/executor-14/shots/{pre}{m}-{how}-{wait}.png").convert("RGB").resize((W, H))
        sheet.paste(im, (c*W, r*H))
        row.append([oklch(list(im.crop(box).get_flattened_data())) for box in [(420, 250, 480, 262), (300, 4, 420, 20)]])
    for k, nm in enumerate(["ground", "sky"]):
        z, u, s = [x[k] for x in row]
        d = lambda p, q: math.dist(p[1:], q[1:])
        ch = lambda p: "%.3f/%3.0f" % (math.hypot(p[2], p[3]), math.degrees(math.atan2(p[3], p[2])))
        print(f"{m:15}{nm:7} Y {z[0]:.3f} {u[0]:.3f} {s[0]:.3f} C/h {ch(z)} {ch(u)} {ch(s)} dE zero-full {d(z,u):.3f} full-solved {d(u,s):.3f}")
        f[m, nm] = z, u, s
for nm in ["ground", "sky"]:
    print(nm, "any full nearest any solved of like lightness:", sorted((math.dist(f[a, nm][1][2:], f[b, nm][2][2:]), a, b) for a in maps for b in maps)[:4])
sheet.save(out)
