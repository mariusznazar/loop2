import math, random
from brush import *
from waste import ground, frost, E0, E1, E2, E3, E4, F1, F2, F3
# rock of the outcrop: warm grey, apart from the earth and from the grey stone to gather
R = ["#231c1f", "#3b3034", "#54464a", "#6f5f60", "#8c7b78", "#a99891", "#c3b4aa"]
B = ["#4a3a30", "#8f7c64", "#bfae92", "#ddd0b6", "#efe7d6"]
BLACK, DEEP = "#0b080b", "#171216"

def rock(name, w, h, top, floor, seed, mouth=None, shelf=None, back=None):
    """Beds of stone lying on one another. top(x) is the upper edge; every bed ends in a lit rim and an undercut."""
    p = Pic(w, h); a = noise(seed, w, w, 11); b = noise(seed+1, w, w, 4); r = random.Random(seed)
    joints = {}
    beds = []
    y = -6
    while y < h: beds.append(y); y += r.choice((7, 9, 10, 12, 13))
    for i in range(len(beds)): joints[i] = [(r.randrange(w), r.uniform(-.9, .9)) for _ in range(w//44)]
    for x in range(w):
        t = top(x)
        if t is None: continue
        for y in range(max(0, int(t)), h):
            dip = (x-w/2)*.07 + (a(x, 3)-.5)*11 + (b(x, 5)-.5)*2
            v = y + dip; i = max(k for k, q in enumerate(beds) if q <= max(v, beds[0]))
            into = v-beds[i]; size = (beds[i+1] if i+1 < len(beds) else h+9)-beds[i]
            lines = [x-j-k*into for j, k in joints[i]]
            side = min((q for q in lines if q >= 0), default=99)
            near = min((-q for q in lines if q < 0), default=99)
            light = 2.3 + x/w*1.5 + (b(x, y)-.5)*1.5 + (a(x, y)-.5)*1.3
            if into < 1.2: light += 1.5
            elif into > size-1.8: light = 1.0
            elif into > size-3.6: light -= .9
            if side < 1: light = 1.0
            elif near <= 2: light += .9
            elif side < 3: light -= .5
            p.put(x, y, R[max(1, min(6, int(light)))])
    if shelf: shelf(p)
    if mouth: mouth(p)
    p.outline(R[0])
    for x in range(w):                        # hoarfrost along the upper edges, broken
        col = [y for y in range(h) if p.get(x, y)]
        if col and b(x*2, 9) > .36:
            p.put(x, col[0], F3 if b(x*2, 9) > .5 else F2)
            if b(x*3, 1) > .5: p.put(x, col[0]+1, F2)
    for x in range(w):                        # earth drifted against the foot
        if not floor(x): continue
        up = 2 + int(a(x, 5)*4)
        for y in range(h-up, h): p.put(x, y, (F2 if b(x, 7) > .58 else E3) if y == h-up else E2 if b(x, y) > .4 else E1)
    if back:                                  # the foot runs away from the viewer toward the right
        for x in range(w):
            up = back(x)
            if not up: continue
            col = [(y, p.get(x, y)) for y in range(h)]
            for y in range(h): p.put(x, y, col[y+up][1] if y >= h-up-14 and y+up < h else col[y][1] if y < h-up-14 else None)
    p.save(name)
def line(pts):
    def f(x):
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            if x0 <= x < x1: return y0 + (y1-y0)*(x-x0)/(x1-x0)
        return None
    return f

def ledge():
    edge = line([(7, 84), (10, 70), (13, 62), (15, 46), (18, 26), (27, 23), (30, 16), (47, 13), (53, 6), (70, 3), (86, 6), (90, 13), (108, 18), (113, 28), (127, 33), (131, 45), (143, 52), (147, 66), (157, 80)])
    a = noise(77, 158, 158, 9); c = noise(6, 158, 158, 4)
    def mouth(p):
        # the hollow under the jutting shelf: low, wide and crooked, open to the ground
        for x in range(20, 92):
            t = (x-50)/(30 if x < 50 else 41)
            if abs(t) >= 1: continue
            up = 41 + abs(t)**2.6*44 + (a(x, 0)-.5)*9 + (c(x, 0)-.5)*4
            for y in range(int(up), 88):
                d = y-up; e = min(x-20, 91-x)
                p.put(x, y, R[1] if d < 1.8 else DEEP if d < 4 or e < 3 else BLACK)
        for x in range(56, 86):               # stones on the lit side of the way in
            low = 85 - int((c(x, 9)-.35)*(x-56)*.35)
            for y in range(low, 88):
                if p.get(x, y) in (BLACK, DEEP): p.put(x, y, R[3] if y == low else R[2] if y == low+1 else R[1])
    def shelf(p):
        # the slab over the mouth juts out past the rock: bright above, thick in front, black under it
        for x in range(1, 118):
            y0 = 30 + (x-1)*.03 + (a(x, 9)-.5)*4; end = min(1, (x+3)/16, (120-x)/34)
            thick = (11 + (c(x, 40)-.5)*4)*end
            for y in range(int(y0), int(y0+thick+3*end)+1):
                d = y-y0; g = c(x, y*2)
                k = R[6] if d < 1 else R[5] if d < 2.6 else R[4] if d < thick*.5+g*3 and x > 26 else R[3] if d < thick-1 else R[1]
                if abs(d-thick*.55-(a(x, 70)-.5)*5) < .6 and x > 8: k = R[2]
                p.put(x, y, k)
    rock("den-ledge", 158, 88, edge, lambda x: not 25 < x < 84, 41, mouth, shelf, lambda x: min(7, max(0, (x-54)//4)) if x < 82 else min(9, 6+(x-82)//22))

def slab():
    edge = line([(1, 34), (6, 24), (10, 22), (13, 12), (34, 8), (38, 3), (58, 5), (61, 13), (74, 16), (77, 27), (87, 33)])
    rock("den-slab", 88, 42, edge, lambda x: True, 62)

BP = {"o": B[0], "d": B[1], "m": B[2], "l": B[3], "w": B[4]}
def ribs():
    """The breast of a great beast on its side: a spine on the ground, ribs standing out of it."""
    p = Pic(74, 34)
    for i in range(8):
        x = 13+i*7; tall = [17, 23, 26, 27, 26, 23, 18, 12][i]
        pts = [(x, 31, 1.5)] + [(x + math.sin(t*2.5)*(-7)+t*5, 31-t*tall, 1.5-.8*t) for t in (.25, .5, .75, 1)]
        limb(p, pts, [B[0], B[1], B[2], B[3], B[4]], i, False)
    limb(p, [(4, 31, 1.6), (20, 30, 2.3), (50, 30, 2.3), (70, 32, 1.3)], B, 1, False)
    for x in range(6, 68, 5): p.put(x, 28, B[3]); p.put(x, 29, B[4]); p.put(x+2, 31, B[1])
    p.outline(B[0]); drift(p, 3, 71, 3); p.save("den-ribs")
def drift(p, x0, x1, seed):
    a = noise(seed, 74, 74, 5)
    for x in range(x0, x1):
        up = 1 + int(a(x, 1)*3)
        for y in range(p.h-up, p.h): p.put(x, y, F2 if y == p.h-up and a(x, 9) > .6 else E3 if y == p.h-up else E2)
def skull():
    """The skull of an aurochs, lying on its jaw, its horns wide."""
    p = Pic(50, 30)
    limb(p, [(17, 12, 2.4), (9, 11, 2.2), (4, 6, 1.4), (4, 1, .7)], B, 1, False)
    limb(p, [(32, 12, 2.4), (40, 11, 2.2), (45, 6, 1.4), (45, 1, .7)], B, 2, False)
    rows = ["....mlllllwww....", "..dmllllllwwwwl..", ".dmmlllllllwwwwl.", "dmmmllllllllwwwwl", "dmmmlllllllllwwwl", ".doodllllllldoow.", ".dooodlllllldooo.",
            ".ddooolllllwooow.", "..dmdllllllllwl..", "...dmlllllllww...", "...ddmllllllwl...", "....dmlllllwl....", "....dmllllllw....", "....ddmllllwl....", ".....dodllodw....", ".....doodlood....", ".....dmmlllwl....", "......dmmllw....."]
    p.text(16, 11, rows, BP); p.outline(B[0]); drift(p, 11, 40, 8); p.save("den-skull")
def bones():
    """Long bones of great beasts thrown on one heap, far thicker than a stick and with knuckled ends."""
    p = Pic(62, 22)
    for x, y, x1, y1, r in ((8, 16, 34, 8, 1.7), (30, 17, 55, 12, 1.8), (20, 6, 44, 17, 1.6), (12, 19, 38, 18, 1.8)):
        q = Pic(62, 22); L = math.hypot(x1-x, y1-y); ux, uy = (x1-x)/L, (y1-y)/L
        limb(q, [(x, y, r), (x1, y1, r)], [B[0], B[1], B[2], B[3], B[3]], 1, False)
        for ex, ey in ((x, y), (x1, y1)):
            for s in (-1, 1): limb(q, [(ex-uy*2.2*s, ey+ux*2.2*s, r+.4), (ex, ey, r)], [B[0], B[1], B[2], B[3], B[4]], 1, False)
        q.outline(B[0]); p.p.update(q.p)
    drift(p, 5, 58, 4); p.save("den-bones")
def far():
    """The same plain, broken by low table rocks."""
    p = Pic(336, 20); a = noise(8, 336, 336, 28); b = noise(2, 336, 336, 5)
    C1, C2, C3 = "#a98a7e", "#b5988c", "#c4aca2"; K = ["#8b7974", "#9b8984", "#b0a09a"]
    for x0, x1, h in ((22, 74, 9), (60, 88, 5), (150, 178, 4), (232, 300, 11), (288, 326, 6)):
        for x in range(x0, x1):
            e = min(x-x0, x1-1-x); top = 17-min(h, 1+e*2) + (1 if b(x, 0) > .6 else 0)
            for y in range(top, 18): p.put(x, y, K[2] if y == top else K[0] if (y-top) % 4 == 3 or b(x, y*3) < .3 else K[1])
    for x in range(336):
        top = 16 + int(a(x, 0)*2)
        for y in range(top, 20): p.put(x, y, C3 if y == top else C2 if (y*37 + x//9) % 5 else C1)
    p.save("den-far")

if __name__ == "__main__":
    ground("den-ground", 23, 13); far(); ledge(); slab(); ribs(); skull(); bones()
    frost("den-frost-broad", 170, 100, 15, [(60, 50, 58, 36), (116, 56, 50, 34)])
    frost("den-frost-small", 90, 60, 19, [(45, 30, 41, 25)])
