"""The specks of a completion on every map: the better of the light and the dark pixel against the pixel beside each."""
import re, statistics as st
from PIL import Image
D = ".runs/executor-23/light/"; maps = re.findall(r"^  (\w+): \{$", open("src/browser/sim/data/maps.ts", encoding="utf8").read(), re.M)
f = lambda v: v / 255 / 12.92 if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4
L = lambda c: .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); r = lambda a, b: (max(L(a), L(b)) + .05) / (min(L(a), L(b)) + .05)
A, B = (255, 242, 194), (74, 36, 16)
for m in maps:
    out = []
    for fire in ("none", "flame"):
        im = Image.open(f"{D}pc-{m}-solved-{fire}-2300.png").convert("RGB"); p = im.load(); n = 0
        for y in range(220, 272, 2):
            for x in range(200, 500, 2):
                if p[x, y] == A and p[x + 2, y] == B: n += 1; out.append(max(r(A, p[x - 2, y]), r(B, p[x + 4, y])))
    print(m.ljust(16), "pairs", len(out), "better: least %.2f median %.2f" % (min(out), st.median(out)))
