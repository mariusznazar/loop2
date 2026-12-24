"""Rock, snow and dwarf pines of Zbocze and of the ridge, as grids of letters; the light comes from the right."""
import math, random
from brush import *
S = ["#7f93bb", "#9db0d2", "#bccae6", "#d6e0f1", "#eef4fb"]            # snow, dark to light
WARM = ["#1f1b1e", "#383236", "#514a4b", "#6b6361", "#89807a", "#a89e93", "#c4bbae"]   # rock of Zbocze
COLD = ["#151a26", "#273044", "#3a465c", "#526178", "#6f8098", "#93a4b8", "#b9c7d6"]   # rock of the ridge
ICE = ["#3f7ea3", "#6fb0cc", "#9bd0e0", "#c5e8f0", "#f2fcff"]
G = ["#0b2226", "#123a39", "#1b524b", "#2d6c5a", "#4f8c6b"]            # needles
W = ["#22171a", "#453028", "#6b4a35", "#8f6848"]                      # bark

def at(pts, y):
    """The column of a hand-set line of (y, x) points at a row."""
    for (y0, x0), (y1, x1) in zip(pts, pts[1:]):
        if y0 <= y <= y1: return x0 + (x1-x0)*(y-y0)/max(1, y1-y0)
    return pts[0][1] if y < pts[0][0] else pts[-1][1]

class Facets:
    """Broken faces of rock: cells drawn long along the fall of the face."""
    def __init__(s, seed, w, h, cw, ch, lean=.25):
        r = random.Random(seed); s.lean, s.sx = lean, ch/cw
        s.pts = [((i+r.random())*cw, (j+r.random())*ch, r.uniform(-1, 1), r.random()) for i in range(-3, int(w/cw)+4) for j in range(-1, int(h/ch)+2)]
    def of(s, x, y):
        q = x - (y*s.lean)
        d = sorted((max(abs(q-px)*s.sx, abs(y-py)) + .35*(abs(q-px)*s.sx+abs(y-py)), i) for i, (px, py, _, _) in enumerate(s.pts))[:2]
        return s.pts[d[0][1]], d[1][0]-d[0][0], d[0][1]

def spire(p, left, right, crest, ramp, seed, cw=9, ch=13, lean=.18, snow=.35, base=3.0, contrast=1.0, ledge=S, bottom=None, cap=2):
    """One body of rock between two hand-set sides; `crest` parts its lit right face from the dark left one."""
    f = Facets(seed, p.w, p.h, cw, ch, lean); n = noise(seed+9, 256, 256, 5); m = noise(seed+4, 256, 256, 3)
    top = min(left[0][0], right[0][0]); end = bottom or p.h; body = {}
    for y in range(int(top), int(end)):
        jag = (n(3, y*2)-.5)*3; jag2 = (n(90, y*2)-.5)*3
        a, b = at(left, y)+jag, at(right, y)+jag2
        if y == int(top): b = max(b, a+1)
        for x in range(int(round(a)), int(round(b))+1):
            if not (0 <= x < p.w): continue
            (_, _, tone, luck), gap, cell = f.of(x, y)
            c = at(crest, y) + (n(170, y*3)-.5)*4
            v = base + tone*.95*contrast + (.95 if x > c else -.95)*contrast
            if abs(x-c) < 1.1 and x >= c: v += .8*contrast
            if gap < 1.3 and luck > .3: v -= 1.1*contrast
            elif gap < 3.2 and m(x*2, y*2) > .6: v += .6*contrast
            if x-a < 2.2: v -= .8*contrast
            if b-x < 1.6: v += .5*contrast
            body[(x, y)] = (max(1, min(len(ramp)-1, int(v+.5))), cell, luck)
    for (x, y), (v, cell, luck) in body.items(): p.put(x, y, ramp[v])
    for (x, y), (v, cell, luck) in body.items():        # the dark line around this body
        if any((x+dx, y+dy) not in body for dx, dy in ((-1, 0), (1, 0), (0, -1))): p.put(x, y, ramp[0])
    for (x, y), (v, cell, luck) in sorted(body.items()):   # snow on ledges and on the shoulders
        up = body.get((x, y-1))
        if up is None:
            steep = min(abs(k) for k in [next((d for d in range(-9, 10) if (x+s, y+d) in body and (x+s, y+d-1) not in body), 9) for s in (-1, 1)])
            deep = cap + (1 if n(x*3, 40) > .5 else 0) + (1 if n(x*2, 90) > .62 else 0)
            if steep <= 2:
                for d in range(-1, deep):
                    if d < 0 or (x, y+d) in body: p.put(x, y+d, ledge[4] if d < deep-2 else ledge[3] if d < deep-1 else ledge[1])
        elif up[1] != cell and luck < snow and n(x*3, y) > .3:
            c = at(crest, y)
            p.put(x, y, ledge[4] if x > c else ledge[2])
            if n(x*3, y) > .52: p.put(x, y+1, ledge[3] if x > c else ledge[1])

def drift(p, seed, x0, x1, high=5, colours=S):
    """Snow blown against the foot, so that the drawing sits on its ground."""
    n = noise(seed, 256, 256, 9)
    for x in range(max(0, x0), min(p.w, x1)):
        e = min(1, (x-x0)/6, (x1-1-x)/6)
        up = int((2 + n(x, 3)*high)*max(.3, e))
        for y in range(p.h-up, p.h): p.put(x, y, colours[4] if y == p.h-up else colours[3] if y < p.h-1-up*.35 else colours[2])

def tuft(p, cx, cy, rx, ry, seed, snow=True):
    """A cushion of long needles with snow lying on its upper side."""
    r = random.Random(seed); n = noise(seed, 256, 256, 4); body = {}
    for y in range(int(cy-ry-2), int(cy+ry+2)):
        for x in range(int(cx-rx-2), int(cx+rx+2)):
            u, v = (x+.5-cx)/rx, (y+.5-cy)/ry
            a = math.atan2(v, u); rag = 1 + (n(int(a*20) % 256, 7)-.5)*.42
            if u*u+v*v <= rag*rag*(1 if v < .35 else .8):
                k = 2.0 + u*.9 - v*1.5 + (n(x*3, y*3)-.5)*2.0
                body[(x, y)] = max(1, min(4, int(k+.5)))
    for (x, y), k in body.items(): p.put(x, y, G[k])
    for (x, y) in body:
        if any((x+dx, y+dy) not in body for dx, dy in ((-1, 0), (1, 0), (0, 1), (0, -1))): p.put(x, y, G[0])
    for _ in range(int(rx*ry*.22)):                     # needles standing out as short strokes
        a = r.uniform(-3.0, .1); d = r.uniform(.2, 1.0); x, y = cx+math.cos(a)*rx*d, cy+math.sin(a)*ry*d
        for i in range(3): p.put(x+math.cos(a)*i, y+math.sin(a)*i, G[4] if math.cos(a) > -.1 and i else G[2])
    if snow:
        for x in range(int(cx-rx), int(cx+rx)+1):
            ys = [y for y in range(int(cy-ry-3), int(cy+ry)) if (x, y) in body]
            if not ys: continue
            e = 1-abs(x-cx-1)/rx; deep = int(e*3.4*n(x*4, 77)*1.9)
            for d in range(deep): p.put(x, ys[0]+d-(1 if deep > 2 else 0), S[4] if d == 0 or x > cx and d < 2 else S[3] if d < deep-1 else S[1])
