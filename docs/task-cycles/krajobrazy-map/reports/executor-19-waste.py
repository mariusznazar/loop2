import math, random
from brush import *
# earth of rust, and hoarfrost
E0, E1, E2, E3, E4 = "#7a5645", "#9b705a", "#a97f67", "#b58c74", "#c39d84"
F1, F2, F3 = "#b9a09a", "#cdbdbb", "#e0d8da"
# dry wood, weathered
W = ["#2c211f", "#46362f", "#64503f", "#86705a", "#a8937a", "#c4b297"]

def ground(name, seed, gravel):
    p = Pic(32, 32); a, b = noise(seed, 32, 32, 8), noise(seed+1, 32, 32, 3); r = random.Random(seed+2)
    for y in range(32):
        for x in range(32):
            v = a(x, y*1.6)*.55 + b(x*.8 % 32, y*1.6)*.45
            p.put(x, y, E1 if v < .34 else E3 if v > .66 else E2)
    for _ in range(9):                       # short dry grooves
        x, y, n = r.randrange(32), r.randrange(32), r.randrange(3, 7)
        for i in range(n): p.put((x+i) % 32, (y + (i > n//2)) % 32, E1); 
        p.put((x+1) % 32, (y+1) % 32, E4)
    for _ in range(gravel):                  # grit
        x, y = r.randrange(31), r.randrange(31)
        p.put(x, y, E4); p.put(x+1, y, E3); p.put(x, y+1, E0); p.put(x+1, y+1, E1)
    for _ in range(9):                      # hoarfrost in the grain
        x, y = r.randrange(31), r.randrange(32); p.put(x, y, F1)
        if r.random() < .5: p.put(x+1, y, F1)
    p.save(name)

def frost(name, w, h, seed, blobs):
    """Hoarfrost lies as a lace of crystals, not a sheet: the earth shows through all of it."""
    p = Pic(w, h); a = noise(seed, w, h, 14); b = noise(seed+1, w, h, 4); r = random.Random(seed)
    for y in range(h):
        for x in range(w):
            d = max(1 - math.hypot((x-cx)/rx, (y-cy)/ry) for cx, cy, rx, ry in blobs)
            v = d*1.5 + (a(x, y)-.5)*.9 + (b(x, y)-.5)*.75
            if v < .16: continue
            lace = b(x*2+5, y*3+7)
            if v < .5 and (x + y*2 + int(lace*5)) % 3: continue
            if v < .9 and (x*2 + y + int(lace*4)) % 4 == 0: continue
            if v >= .5 and lace < .3: continue
            p.put(x, y, F3 if v > .8 and lace > .62 else F2 if v > .42 else F1)
    p.save(name)

def clay(name, w, h, seed):
    """A dried puddle: plates of paler earth parted by cracks, broken off at the rim. The plates are drawn
    long, because the ground shows them from low down."""
    p = Pic(w, h); r = random.Random(seed); a = noise(seed, w, h, 12)
    pts = [(x*28 + r.uniform(2, 24) + (y % 2)*14, y*34 + r.uniform(2, 28)) for x in range(-1, w//28+2) for y in range(-1, h//34+2)]
    for y in range(h):
        for x in range(w):
            if 1 - math.hypot((x-w/2)/(w/2), (y-h/2)/(h/2)) + (a(x, y)-.5)*.35 < .1 or not 3 < x < w-4: continue
            d = sorted((math.hypot(x-px, (y-py)*.62), i) for i, (px, py) in enumerate(pts))[:2]
            gap = d[1][0]-d[0][0]
            if gap < 3.4: p.put(x, y, E0)
            elif gap < 6.5 and y < pts[d[0][1]][1]: p.put(x, y, F1)
            else: p.put(x, y, E3 if (d[0][1] % 3) else E4)
    p.save(name)

def twig(p, x, y, ang, length, r, forks):
    """A bare branch: it runs on in crooked steps and lets go of a few single twigs."""
    n = max(2, round(length/5)); step = length/n; pts = [(x, y)]
    side = r.choice((-1, 1))
    for i in range(n):
        ang += r.uniform(-.38, .38)*(1 if i else .3)
        x += math.cos(ang)*step; y -= math.sin(ang)*step; pts.append((x, y))
        if forks and 0 < i+1 < n:
            side = -side
            twig(p, x, y, ang + side*r.uniform(.6, .95), length*r.uniform(.32, .5)*(1.15-i/n*.5), r, forks-1)
    for k, ((x0, y0), (x1, y1)) in enumerate(zip(pts, pts[1:])):
        m = int(max(abs(x1-x0), abs(y1-y0))*2)+1
        thick = forks == 2 and k < n*.45
        for i in range(m+1):
            X, Y = int(x0+(x1-x0)*i/m), int(y0+(y1-y0)*i/m)
            if (X, Y) not in p.p or p.p[(X, Y)] not in TRUNK: p.put(X, Y, W[1])
            if thick:
                q = (X, Y+1) if abs(x1-x0) > abs(y1-y0) else (X+1, Y)
                if q not in p.p: p.put(*q, W[0] if q[0] == X else W[3])
TRUNK = set()
def crown(p, seed, branches):
    r = random.Random(seed)
    TRUNK.clear(); TRUNK.update(W[2:])
    for x, y, a, l, f in branches: twig(p, x, y, a, l, r, f)

def foot(p, x, w, seed):
    """Earth heaped at the foot, with hoarfrost on it, so that the drawing sits on the ground."""
    r = random.Random(seed); h = p.h
    for i in range(-w, w+1):
        t = 1-(i/w)**2; top = int(1 + 3*t + r.random()*1.2)
        for j in range(top): p.put(x+i, h-1-j, (F2 if r.random() < .45 else E3) if j == top-1 else E1 if j == 0 or i < -w*.4 else E2)

def broad():
    p = Pic(104, 84)
    limb(p, [(51, 44, 3.6), (43, 37, 2.8), (34, 33, 2.0), (26, 27, 1.3)], W, 8)
    limb(p, [(52, 45, 3.6), (63, 40, 2.8), (72, 39, 2.0), (80, 34, 1.3)], W, 2)
    limb(p, [(50, 84, 8.5), (51, 76, 5.6), (49, 64, 4.9), (47, 54, 4.7), (51, 44, 4.5), (54, 34, 3.2), (52, 25, 2.2), (55, 16, 1.2)], W, 5)
    p.outline(W[0])
    crown(p, 12, [(26, 27, 2.7, 20, 2), (35, 32, 1.9, 22, 2), (31, 32, 3.7, 14, 1), (43, 37, 1.9, 15, 1), (55, 16, 1.2, 14, 1), (52, 25, 2.2, 21, 2), (54, 31, .9, 24, 2),
                  (80, 34, .5, 21, 2), (72, 38, 1.1, 24, 2), (68, 41, -.5, 16, 1), (46, 55, 2.8, 15, 1)])
    knot(p, 48, 60); foot(p, 51, 17, 1); p.save("wasteland-tree-broad")

def knot(p, x, y):
    p.text(x, y, [".ab.", "acca", "accb", ".ba."], {"a": W[1], "b": W[4], "c": W[0]})

def bent():
    """Leaned over by the wind: every branch streams to the left."""
    p = Pic(92, 74)
    limb(p, [(58, 38, 3), (47, 36, 2), (38, 37, 1.2)], W, 6)
    limb(p, [(70, 74, 7.5), (69, 66, 5), (67, 54, 4.5), (61, 42, 4), (53, 32, 3.3), (44, 24, 2.4), (33, 18, 1.4)], W, 3)
    p.outline(W[0])
    crown(p, 41, [(33, 18, 3.0, 26, 2), (38, 20, 2.3, 20, 1), (43, 24, 3.5, 20, 1), (49, 28, 2.2, 24, 2), (38, 37, 3.3, 22, 2), (47, 36, 3.8, 13, 1), (57, 36, 2.0, 20, 1)])
    knot(p, 65, 55); foot(p, 71, 14, 2); p.save("wasteland-tree-bent")

def slim():
    p = Pic(60, 96)
    limb(p, [(30, 47, 2.6), (37, 38, 1.9), (40, 28, 1.2)], W, 4)
    limb(p, [(30, 96, 6.5), (30, 87, 4.3), (32, 70, 3.8), (29, 54, 3.3), (29, 42, 2.8), (25, 30, 1.9), (26, 19, 1.1)], W, 7)
    p.outline(W[0])
    crown(p, 7, [(26, 19, 1.7, 17, 1), (25, 28, 2.5, 20, 2), (28, 40, 2.4, 22, 2), (40, 28, 1.3, 22, 2), (38, 36, .5, 18, 1), (32, 62, .6, 16, 1), (28, 56, 2.9, 14, 1)])
    knot(p, 30, 74); foot(p, 30, 12, 3); p.save("wasteland-tree-slim")

def far():
    """The plain runs on to an even line; three trees no larger than a thumb tell how far."""
    p = Pic(336, 15); a = noise(3, 336, 336, 40)
    C1, C2, C3, T = "#a98a7e", "#b5988c", "#c4aca2", "#8a716a"
    for x in range(336):
        top = 11 + int(a(x, 0)*2)
        for y in range(top, 15): p.put(x, y, C3 if y == top else C2 if (y*37 + x//9) % 5 else C1)
    for x, rows in ((31, ["#..#.", ".#.#.#", "..##.", "...#..", "...#..", "...#.."]), (120, [".#..#", "..##.", "...#.", "...#."]), (214, ["#.#..#", ".##.#.", "..##..", "..#...", "..#...", "..#..."]), (293, ["#..#", ".##.", "..#.", "..#."])):
        p.text(x, 12-len(rows), rows, {"#": T})
    p.save("wasteland-far")

if __name__ == "__main__":
    ground("wasteland-ground", 11, 5); far(); broad(); bent(); slim()
    frost("wasteland-frost-broad", 190, 110, 5, [(70, 60, 66, 40), (128, 48, 58, 34)])
    frost("wasteland-frost-small", 100, 62, 9, [(50, 31, 46, 26)])
    clay("wasteland-clay", 150, 104, 4)
