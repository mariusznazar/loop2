"""dustnum.py: the cloud before (dust0) and after (dust1) the recolouring at the same moment of the running game. The light pixels of the
cloud are those that differ; its dark ones the pixels beside them darker than they. Surroundings: the ring of three pixels round both.
Prints, before > after, the median contrast of the old body, and of the better of the light and the dark pixels now."""
import glob, os, re, numpy as np
from PIL import Image
B = ".runs/executor-23/"
def lum(a):
    a = np.asarray(a, float) / 255; return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4) @ np.array([.2126, .7152, .0722])
r = lambda a, b: (np.maximum(a, b) + .05) / (np.minimum(a, b) + .05)
def grow(m, k):
    m = m.copy()
    for _ in range(k): m[1:] |= m[:-1].copy(); m[:-1] |= m[1:].copy(); m[:, 1:] |= m[:, :-1].copy(); m[:, :-1] |= m[:, 1:].copy()
    return m
rows = {}
for f in sorted(glob.glob(B + "dust1/pc-*.png")):
    n = os.path.basename(f); m = re.match(r"pc-(\w+)-(miss_\w+|fight)-(1060|1700)", n)
    if not m: continue
    a, b = (np.asarray(Image.open(B + d + n).convert("RGB")).astype(int)[190:276:2, ::2] for d in ("dust0/", "dust1/"))
    d = np.abs(a - b).max(2) > 24
    if d.sum() < 4: rows.setdefault(m[1], []).append(f"{m[2]} -"); continue
    L, L0 = lum(b), lum(a); edge = grow(d, 1) & ~d; ring = grow(d, 4) & ~grow(d, 1); s = np.median(L[ring])
    dark = edge & (L < np.median(L[d]) / 2.5)
    lt = float(np.median(r(L[d], s))); dk = float(np.median(r(L[dark], s))) if dark.any() else 0
    rows.setdefault(m[1], []).append(f"{m[2].replace('miss_', '')} {np.median(r(L0[d], s)):.1f}>{max(lt, dk):.1f}{'l' if lt > dk else 'd'}")
for k, v in rows.items(): print(k.ljust(16), " | ".join(v))
