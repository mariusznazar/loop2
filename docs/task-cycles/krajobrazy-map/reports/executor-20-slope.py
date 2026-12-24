from rock import *
def tor():
    p = Pic(118, 78)
    spire(p, [(20, 30), (34, 18), (52, 11), (78, 4)], [(20, 46), (40, 58), (78, 66)], [(20, 40), (45, 34), (78, 30)], WARM, 3, 10, 14, .1)
    spire(p, [(3, 56), (16, 48), (30, 44), (78, 34)], [(3, 68), (12, 78), (34, 84), (50, 92), (78, 98)], [(3, 63), (24, 60), (50, 66), (78, 60)], WARM, 11, 11, 15, .12)
    spire(p, [(34, 84), (48, 78), (78, 70)], [(34, 97), (50, 108), (78, 114)], [(34, 91), (78, 88)], WARM, 21, 10, 13, .1)
    spire(p, [(53, 26), (62, 19), (78, 14)], [(53, 44), (64, 52), (78, 56)], [(53, 36), (78, 33)], WARM, 31, 11, 12, .05)
    drift(p, 2, 0, 118); p.save("slope-tor")
def tooth():
    p = Pic(58, 86)
    spire(p, [(4, 24), (18, 19), (40, 14), (60, 10), (86, 5)], [(4, 33), (14, 38), (36, 41), (58, 46), (86, 50)], [(4, 30), (30, 27), (60, 31), (86, 27)], WARM, 8, 9, 15, .15)
    spire(p, [(46, 37), (60, 33), (86, 29)], [(46, 45), (62, 52), (86, 55)], [(46, 42), (86, 41)], WARM, 15, 9, 12, .05)
    drift(p, 5, 0, 58); p.save("slope-tooth")
def ledges():
    p = Pic(96, 46)
    spire(p, [(12, 14), (22, 8), (46, 3)], [(12, 44), (24, 56), (46, 62)], [(12, 34), (46, 30)], WARM, 5, 13, 10, .3)
    spire(p, [(4, 50), (18, 42), (46, 34)], [(4, 70), (14, 82), (30, 88), (46, 93)], [(4, 63), (46, 58)], WARM, 17, 13, 11, .3)
    drift(p, 9, 0, 96); p.save("slope-ledges")
def pine():
    """A pine bent low by the wind and the snow, its crown streaming to the left."""
    p = Pic(72, 66)
    limb(p, [(40, 34, 2.4), (28, 33, 1.7), (17, 37, 1.1)], W, 4); limb(p, [(46, 40, 2.2), (57, 34, 1.6), (62, 30, 1)], W, 5)
    limb(p, [(50, 66, 5), (49, 58, 3.6), (45, 46, 3.2), (41, 34, 2.7), (36, 22, 1.9), (29, 13, 1.1)], W, 7)
    p.outline(W[0])
    for i, (x, y, a, b) in enumerate(((60, 30, 10, 6), (16, 36, 12, 6), (50, 24, 10, 6), (27, 27, 13, 7), (40, 17, 12, 7), (25, 11, 12, 6))): tuft(p, x, y, a, b, 40+i)
    drift(p, 3, 34, 68, 4); p.save("slope-pine")
def creeping():
    """Dwarf mountain pine creeping over the ground in cushions."""
    p = Pic(88, 40)
    for a in ([(44, 40, 2.6), (30, 30, 2), (18, 25, 1.2)], [(46, 40, 2.6), (60, 29, 2), (72, 24, 1.2)], [(45, 40, 2.4), (44, 26, 1.8), (40, 14, 1.1)]): limb(p, a, W, 2)
    p.outline(W[0])
    for i, (x, y, a, b) in enumerate(((42, 13, 13, 8), (26, 19, 13, 8), (60, 17, 13, 8), (13, 27, 12, 7), (74, 26, 12, 7), (35, 27, 13, 7), (55, 28, 13, 7))): tuft(p, x, y, a, b, 60+i)
    drift(p, 8, 4, 84, 5); p.save("slope-creeping")
def ground():
    p = Pic(32, 32); a, b = noise(5, 32, 32, 8), noise(6, 32, 32, 4)
    for y in range(32):
        for x in range(32):
            v = a(x, y*2)*.6+b(x, y*2)*.4; p.put(x, y, "#b3c2e0" if v < .3 else "#c9d5ec" if v > .72 else S[2])
    r = random.Random(4)
    for _ in range(4):
        x, y = r.randrange(32), r.randrange(32)
        for i in range(r.randrange(3, 6)): p.put((x+i) % 32, y, "#dce5f4")
    p.save("slope-ground")
def flat(name, w, h, seed, blobs):
    """Rock lying level with the snow: great slabs parted by seams the snow has filled, a dark lip at the near
    side. All is drawn long, because the ground shows it from low down."""
    p = Pic(w, h); n = noise(seed, w, h, 18); m = noise(seed+1, w, h, 6); f = Facets(seed, w, h, 34, 62, .35)
    def rock(x, y): return max(1-math.hypot((x-a)/b, (y-c)/d) for a, c, b, d in blobs) + (n(x, y)-.5)*.55 + (m(x, y*.5)-.5)*.12 > .16 and 2 < x < w-3 and 4 < y < h-12
    for y in range(h):
        for x in range(w):
            if rock(x, y):
                (_, _, tone, luck), gap, _ = f.of(x, y); wide = gap*(1.8 if luck > .5 else 1)
                if wide < 4: p.put(x, y, S[3] if wide > 1.5 else S[1])
                elif not rock(x, y-7): p.put(x, y, WARM[5])
                else: p.put(x, y, WARM[4 if tone > .1 else 3])
            elif rock(x, y-7): p.put(x, y, WARM[1])
            elif rock(x, y-11): p.put(x, y, S[1])
            elif rock(x, y+6) or rock(x-2, y) or rock(x+2, y): p.put(x, y, S[4])
    p.save(name)
def rise(name, seed, top, ribs, face, trees):
    """The slope that climbs behind: planes of snow under a crest, ribs of rock down its fall, tiny pines."""
    p = Pic(336, 92); n = noise(seed, 336, 336, 24); m = noise(seed+1, 336, 336, 6); f = Facets(seed, 336, 92, 30, 17, -face*1.1)
    C = ["#7d90b6", "#93a6c9", "#adbdda", "#c8d5ea", "#e4ecf7"]; K = ["#55566a", "#6a6b7e", "#84869a"]
    crest = [at([(a, b) for a, b in top], x) + (n(x, 2)-.5)*5 + (m(x, 5)-.5)*2.5 for x in range(336)]
    for x in range(336):
        for y in range(max(0, int(crest[x])), 92):
            d = y-crest[x]; (_, _, tone, luck), gap, _ = f.of(x, y)
            v = 2.0 + face*.75 + tone*.6 + (n(x, y*2)-.5)*1.3 + (1.2 if d < 2 else 0) - d*.006
            p.put(x, y, C[max(0, min(4, int(v+.5)))])
    for cx, cy, w, h in ribs:                         # rock standing out of the snow, broken down the slope
        q = noise(cx, 256, 256, 8); z = Facets(cx, 336, 92, 7, 11, -face*.6)
        for y in range(cy-h, cy+h):
            for x in range(cx-w*2, cx+w*2):
                u = (x-cx+face*(y-cy)*.7)/w; t = (y-cy)/h
                if x < 0 or x > 335 or not p.get(x, y) or y < crest[x]+1: continue
                if u*u+t*t + (q(x*2, y*2)-.5)*1.3 < .62:
                    up = u*u+((y-2-cy)/h)**2 + (q(x*2, (y-2)*2)-.5)*1.3 >= .62
                    p.put(x, y, C[4] if up and q(x, 9) > .35 else K[2 if z.of(x, y)[0][2] > .3 else 1 if z.of(x, y)[0][2] > -.4 else 0])
    r = random.Random(seed)
    for x, y in trees:                                # dwarf pines far up
        for j in range(5):
            half = (1, 2, 3, 3, 2)[j] + r.choice((0, 0, 1))
            for i in range(-half, half+1): p.put(x+i, y-5+j, "#4d6f78" if i < half-1 else "#6a8b8d")
        for i in range(-1, 2): p.put(x+i, y-6, C[4])
    p.save(name)
def grove(top, seed, spots): 
    r = random.Random(seed); return [(x+dx, y+dy) for x, y, k in spots for dx, dy in [(r.randrange(-13, 14), r.randrange(-5, 6)) for _ in range(k)]]
if __name__ == "__main__":
    tor(); tooth(); ledges(); pine(); creeping(); ground()
    flat("slope-rock-broad", 150, 110, 7, [(50, 55, 48, 46), (100, 50, 46, 38)]); flat("slope-rock-small", 84, 70, 12, [(42, 34, 38, 28)])
    rise("slope-rise-right", 3, [(0, 58), (60, 54), (120, 43), (180, 35), (235, 18), (290, 8), (336, 2)], [(262, 36, 20, 15), (205, 46, 12, 10), (312, 28, 15, 18), (150, 62, 12, 7), (300, 66, 18, 9)], -1, grove(0, 1, [(180, 60, 4), (120, 68, 3), (240, 70, 4)]))
    rise("slope-rise-left", 14, [(0, 3), (40, 7), (95, 24), (140, 33), (200, 44), (270, 53), (336, 58)], [(38, 30, 18, 17), (96, 46, 15, 11), (150, 52, 12, 8), (24, 66, 20, 9), (205, 68, 13, 6)], 1, grove(0, 2, [(120, 66, 4), (72, 62, 3), (180, 70, 3), (240, 76, 3)]))
    rise("slope-rise-head", 25, [(0, 46), (50, 38), (100, 18), (140, 6), (170, 4), (215, 17), (260, 34), (300, 38), (336, 48)], [(128, 30, 16, 16), (182, 26, 18, 13), (224, 46, 14, 11), (76, 50, 14, 9), (160, 62, 17, 7), (290, 58, 13, 9)], .3, grove(0, 3, [(40, 64, 4), (110, 68, 3), (260, 70, 4), (310, 66, 3)]))
