"""measure.py <dir> <pc|phone> <docs.json> <out.json>: the ground and the frost's edge of every map, from the shots."""
import sys, json, os, re
import numpy as np
from PIL import Image
D, W, OUT = sys.argv[1:4]
S = 2 if W == "pc" else 1
hexc = lambda c: "#%02x%02x%02x" % tuple(int(v) for v in c)
def lin(a):
    a = np.asarray(a, float) / 255
    return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
lum = lambda a: lin(a) @ np.array([.2126, .7152, .0722])
def lab(a):
    l = lin(a) @ np.array([[.4122214708, .2119034982, .0883024619], [.5363325363, .6806995451, .2817188376], [.0514459929, .1073969566, .6299787005]])
    l = np.cbrt(l)
    return l @ np.array([[.2104542553, 1.9779984951, .0259040371], [.793617785, -2.428592205, .7827717662], [-.0040720468, .4505937099, -.808675766]])
tok = open("src/browser/tokens.css", encoding="utf8").read()
T = lambda n: np.array([int(re.search(n + r": #(\w{6})", tok)[1][i:i + 2], 16) for i in (0, 2, 4)])
Lo, Lf = lum(T("--scene-frost-outline")), lum(T("--scene-frost-fill"))
r = lambda a, b: (np.maximum(a, b) + .05) / (np.minimum(a, b) + .05)
load = lambda n: np.asarray(Image.open(n).convert("RGB")) if os.path.exists(n) else None
maps = re.findall(r"^  (\w+): \{$", open("src/browser/sim/data/maps.ts", encoding="utf8").read(), re.M)
res, rows = {}, []
for m in maps:
    g = {}
    for how, t in (("zero", 2900), ("full", 2900), ("solved", 5000), ("death", 5000)):
        best = None
        for fire in ("none", "flame"):
            for at in ((900, 2900) if t == 2900 else (t,)):
                im = load(f"{D}/{W}-{m}-{how}-{fire}-{at}.png")
                if im is None: continue
                h, w, _ = im.shape
                ring = np.ones((h, w), bool); ring[16*S:h-16*S, 16*S:w-16*S] = False
                px = np.unique(im[ring], axis=0); L = lum(px); b = np.maximum(r(L, Lo), r(L, Lf)); i = int(np.argmin(b))
                e = dict(colour=hexc(px[i]), better=float(b[i]), dark=hexc(px[np.argmin(L)]), light=hexc(px[np.argmax(L)]), outlineOnly=float((r(lum(im[ring]), Lo) >= 3).mean()), fire=fire)
                if best is None or e["better"] < best["better"]: best = e
        if best: res.setdefault(m, {})[how] = best
        im = load(f"{D}/{W}-{m}-{how}-none-{t}.png")
        if im is not None: g[how] = im
    if {"zero", "full", "solved"} <= g.keys():
        gr = lambda k: g[k][122*S:152*S, 16*S:320*S].reshape(-1, 3)
        sk = lambda k: g[k][0:6*S, 60*S:276*S].reshape(-1, 3)
        d = lambda a, b, f: float(np.median(np.linalg.norm(lab(f(a)) - lab(f(b)), axis=1)))
        md = lambda k, f: np.median(f(k), axis=0)
        res[m]["ground"] = {k: [hexc(md(k, gr)), float(np.median(lum(gr(k))))] for k in ("zero", "full", "solved")}
        res[m]["sky"] = {k: hexc(md(k, sk)) for k in ("zero", "full", "solved")}
        res[m]["d"] = dict(zf=d("zero", "full", gr), fs=d("full", "solved", gr), zs=d("zero", "solved", gr), skyfs=d("full", "solved", sk), skyzf=d("zero", "full", sk))
        q = res[m]; print(m.ljust(16), *[q["ground"][k][0] + " %.3f" % q["ground"][k][1] for k in q["ground"]], "| zf %.3f fs %.3f zs %.3f sky fs %.3f sky zf %.3f" % tuple(q["d"].values()))
print()
for m, q in res.items(): print(m.ljust(16), *[f"{k[0]} {q[k]['colour']} {q[k]['better']:.2f} out {q[k]['outlineOnly']:.2f} |" for k in ("zero", "full", "solved", "death") if k in q])
json.dump(res, open(OUT, "w"), indent=1)
