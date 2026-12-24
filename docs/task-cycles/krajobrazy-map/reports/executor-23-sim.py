"""The step of the finish that lays a hue, over the shots of streak 0: checked on the shots of the full streak, then tried with other strengths."""
import sys, re, numpy as np
from PIL import Image
src = open(".runs/executor-23/measure.py", encoding="utf8").read(); ns = {}
exec(src[src.index("def lin"):src.index("tok =")], {"np": np}, ns) if False else None
def lin(a):
    a = np.asarray(a, float) / 255; return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
def enc(l): l = np.clip(l, 0, 1); return np.where(l <= .0031308, l * 12.92, 1.055 * l ** (1 / 2.4) - .055)
Y = np.array([.2126, .7152, .0722]); S = np.array([.3, .59, .11])
def lab(a):
    l = np.cbrt(lin(a) @ np.array([[.4122214708, .2119034982, .0883024619], [.5363325363, .6806995451, .2817188376], [.0514459929, .1073969566, .6299787005]]))
    return l @ np.array([[.2104542553, 1.9779984951, .0259040371], [.793617785, -2.428592205, .7827717662], [-.0040720468, .4505937099, -.808675766]])
def inrange(c, lv):
    lv = lv[:, None]; lo = c.min(1, keepdims=True); hi = c.max(1, keepdims=True)
    c = np.where(lo < 0, lv + (c - lv) * lv / np.maximum(lv - lo, 1e-9), c)
    return np.where(hi > 1, lv + (c - lv) * (1 - lv) / np.maximum(hi - lv, 1e-9), c)
def hued(px, hexv, op):
    w = px / 255; h = np.array([int(hexv[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    lv = w @ S; laid = inrange(h + (lv - h @ S)[:, None], lv); mix = w * (1 - op) + laid * op
    kept = lin(px) @ Y; l = lin(mix * 255); l = l * (kept / np.maximum(l @ Y, 1e-6))[:, None]
    return enc(inrange(l, kept)) * 255
def get(m, how):
    im = np.asarray(Image.open(f".runs/executor-23/light/pc-{m}-{how}-none-{5000 if how == 'solved' else 2900}.png").convert("RGB"), float)
    return im[244:304, 32:640].reshape(-1, 3), im[0:12, 120:552].reshape(-1, 3)
med = lambda a: float(np.median(a))
def row(m, hue, op):
    out = []
    for z, f in zip(get(m, "zero"), get(m, "solved")):
        n = hued(z, hue, op); ln = lab(n); out += [med(np.linalg.norm(ln - lab(z), axis=1)), med(np.linalg.norm(ln - lab(f), axis=1)), med(np.linalg.norm(ln[:, 1:], axis=1))]
    return "ground zf %.3f fs %.3f chroma %.3f | sky zf %.3f fs %.3f chroma %.3f" % tuple(out)
if __name__ == "__main__":
    z = get("wastelandDen2", "zero")[0]; f = get("wastelandDen2", "full")[0]
    print("check: median error of the reckoning", med(np.abs(hued(z, "#e08a4a", .45) - f).max(1)))
    for m, ops in (("wastelandDen2", (.45, .4, .35, .3)), ("slopeRidge3", (.45, .4, .35, .3)), ("forestPack3", (.45, .4, .35, .3)), ("wastelandDen", (.27, .35, .45)), ("forestDeep", (.27, .35, .45)), ("slope2", (.27, .35)), ("forestEdge", (.28, .35)), ("wasteland", (.27, .35)), ("wasteland3", (.28, .35)), ("wasteland2", (.38,)), ("deadZone2", (.38,))):
        for hue in ("#e08a4a", "#e07a4a"):
            for o in ops: print(m.ljust(14), hue, o, row(m, hue, o))
