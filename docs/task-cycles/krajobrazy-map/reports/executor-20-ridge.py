from rock import *
def rime(p, seed, x0=0, x1=999, from_y=0):
    """Ice blown onto the side of the wind, the left one, in short feathers."""
    n = noise(seed, 256, 256, 4)
    for y in range(from_y, p.h):
        xs = [x for x in range(p.w) if p.get(x, y) and x0 <= x < x1]
        if not xs or n(5, y*2) < .3: continue
        k = int(1+n(5, y*2)*5)
        for i in range(k): p.put(xs[0]+i-1, y, ICE[4] if i == 0 else ICE[3] if i < k-1 else ICE[2])
def icicles(p, spots):
    for x, y, l in spots:
        for i in range(l): p.put(x, y+i, ICE[4] if i < l*.4 else ICE[3] if i < l*.7 else ICE[2]); (p.put(x+1, y+i, ICE[1]) if i < l*.5 else None); (p.put(x-1, y+i, ICE[2]) if i < l*.3 else None)
def needle():
    p = Pic(50, 95)
    spire(p, [(3, 27), (20, 21), (48, 16), (70, 10), (96, 4)], [(3, 32), (14, 36), (40, 37), (62, 43), (96, 47)], [(3, 30), (40, 27), (96, 26)], COLD, 6, 8, 17, .14, .3, cap=2)
    spire(p, [(58, 11), (72, 7), (96, 2)], [(58, 18), (74, 23), (96, 26)], [(58, 15), (96, 14)], COLD, 13, 8, 12, .05, .3)
    rime(p, 3); drift(p, 5, 0, 50, 4); p.save("ridge-needle")
def fin():
    """A blade of rock tilted to the left, its crest in teeth."""
    p = Pic(124, 72)
    spire(p, [(22, 86), (36, 82), (72, 72)], [(22, 94), (40, 110), (72, 120)], [(22, 91), (72, 92)], COLD, 9, 10, 13, -.3)
    spire(p, [(10, 56), (30, 50), (72, 40)], [(10, 64), (24, 76), (44, 86), (72, 96)], [(10, 61), (72, 66)], COLD, 19, 10, 15, -.35)
    spire(p, [(2, 22), (14, 20), (40, 12), (72, 4)], [(2, 29), (18, 42), (34, 56), (72, 70)], [(2, 26), (72, 40)], COLD, 29, 10, 16, -.35)
    rime(p, 8, 0, 40); icicles(p, ((38, 36, 10), (42, 39, 7), (46, 40, 12), (72, 42, 9), (76, 44, 6), (98, 52, 7))); drift(p, 6, 0, 124, 5); p.save("ridge-fin")
def shards():
    p = Pic(74, 50)
    spire(p, [(10, 48), (50, 38)], [(10, 53), (26, 62), (50, 70)], [(10, 51), (50, 55)], COLD, 4, 8, 12, -.2)
    spire(p, [(3, 24), (20, 18), (50, 14)], [(3, 29), (24, 39), (50, 47)], [(3, 27), (50, 30)], COLD, 24, 8, 13, -.2)
    spire(p, [(24, 9), (50, 4)], [(24, 14), (50, 24)], [(24, 12), (50, 14)], COLD, 34, 8, 11, -.1)
    rime(p, 12, 0, 30); drift(p, 7, 0, 74, 4); p.save("ridge-shards")
def ground():
    p = Pic(32, 32); a, b = noise(5, 32, 32, 8), noise(6, 32, 32, 4); r = random.Random(3)
    A, B, C, D, F = "#5d6a80", "#69778d", "#76859a", "#4c586e", "#a9b8ca"
    for y in range(32):
        for x in range(32):
            v = a(x, y)*.6+b(x+y, y)*.4; p.put(x, y, A if v < .36 else C if v > .64 else B)
    for x, y, n in ((2, 5, 11), (17, 13, 13), (5, 22, 9), (22, 28, 12)):      # seams of the rock
        for i in range(n):
            Y = y+(i*3)//7; p.put((x+i) % 32, Y % 32, D); p.put((x+i) % 32, (Y+1) % 32, C if i % 4 else F)
    for _ in range(14): x, y = r.randrange(32), r.randrange(32); p.put(x, y, F); p.put((x+1) % 32, y, F if r.random() < .5 else C)
    p.save("ridge-ground")
def ice(name, w, h, seed, blobs):
    p = Pic(w, h); n = noise(seed, w, h, 14); m = noise(seed+1, w, h, 5); f = Facets(seed, w, h, 34, 40, .8)
    def sheet(x, y): return max(1-math.hypot((x-a)/b, (y-c)/d) for a, c, b, d in blobs) + (n(x, y)-.5)*.6 > .14 and 2 < x < w-3 and 3 < y < h-4
    for y in range(h):
        for x in range(w):
            if sheet(x, y):
                _, gap, _ = f.of(x, y); v = n(x*2 % w, y)
                p.put(x, y, ICE[4] if gap < 1.3 and m(x, y) > .4 else ICE[3] if (x+y*.5) % 46 < 9 and v > .4 else ICE[1] if v < .36 else ICE[2])
            elif sheet(x, y-3): p.put(x, y, ICE[0])
            elif sheet(x-2, y) or sheet(x+2, y) or sheet(x, y+3): p.put(x, y, S[4])
    p.save(name)
def blown(name, w, h, seed, tongues):
    """Snow the wind has laid in tongues, long with the wind and thin at their ends."""
    p = Pic(w, h); n = noise(seed, w, h, 9); m = noise(seed+1, w, h, 4)
    for y in range(h):
        for x in range(w):
            best = max(((1-abs((y-cy-(x-x0)*sl)/r)/max(.02, min(1, (x-x0)/26)*min(1, (x1-x)/60)))) if x0 < x < x1 else -9 for x0, x1, cy, r, sl in tongues) + (n(x, y)-.5)*.7 + (m(x, y)-.5)*.35
            if best > .12: p.put(x, y, S[4] if best > .75 else S[3] if best > .38 or (y % 9) < 3 else S[2])
    p.save(name)
def edge(name, seed, top):
    """The broken edge of the ridge, seen from its back: teeth of rock with the wind's snow on them."""
    p = Pic(336, 74); n = noise(seed, 336, 336, 12); m = noise(seed+1, 336, 336, 4); f = Facets(seed, 336, 74, 13, 14, .3)
    r = random.Random(seed); xs = [0]
    while xs[-1] < 336: xs.append(xs[-1]+r.choice((7, 9, 12, 16, 21)))
    teeth = [(x, at(top, x)+r.uniform(-7, 5)+(3 if i % 2 else -3)) for i, x in enumerate(xs)]
    line = [at(teeth, x)+(m(x, 6)-.5)*3 for x in range(336)]
    f = Facets(seed, 336, 74, 17, 24, .35)
    K = ["#262f42", "#3a475d", "#4f5e76", "#697a92", "#8b9cb1"]
    for x in range(336):
        t = int(line[x]); slope = line[min(335, x+2)]-line[max(0, x-2)]
        for y in range(max(0, t), 74):
            (_, _, tone, luck), gap, cell = f.of(x, y); lean = at(teeth, x-(y-t)*.35+2)-at(teeth, x-(y-t)*.35-2)
            v = 2.0+tone*.75+(.8 if lean > .4 else -.8 if lean < -.4 else 0)-(1 if gap < 1.3 and luck > .4 else 0)
            p.put(x, y, K[max(0, min(4, int(v+.5)))])
            if luck < .16 and 1.3 < gap < 3 and m(x*2, y) > .5: p.put(x, y, S[3])
        if n(x, 50) > .34 and abs(slope) < 5:
            for d in range(2+int(m(x, 70)*3)): p.put(x, t+d-1, S[4] if d < 2 else S[3])
        else: p.put(x, t, K[0])
    p.save(name)
def peaks(name, seed, tops):
    """Far peaks: (x, top, half width to the left, to the right); each a lit and a dark side, snow above."""
    H = 66; p = Pic(336, H); n = noise(seed, 336, 336, 10); m = noise(seed+1, 336, 336, 4)
    for k, (cx, t, wl, wr, far) in enumerate(tops):
        L = ["#96a5c6", "#a9b7d3", "#c3cfe3", "#dbe4f1"] if far else ["#6c7ea6", "#8596bb", "#b7c5de", "#eef4fb"]
        for x in range(max(0, cx-wl-8), min(336, cx+wr+8)):
            u = (x-cx)/(wl if x < cx else wr); y0 = t + abs(u)**.85*(H-t) + (n(x, k*20)-.5)*9*min(1, abs(u)*5) + (m(x, k*9)-.5)*3
            for y in range(max(0, int(y0)), H):
                d = y-t; c = cx + (n(y*3, k*31)-.5)*14 + d*.12
                rib = m((x*2-y) % 336, y)+(n((x*2-y) % 336, y+k*50)-.5)*.6
                lit = x > c
                if lit: q = L[3] if rib > .4+d*.004 else L[2] if rib > .24 else L[1]
                else: q = L[2] if rib > .72-d*.001 else L[1] if rib > .38 else L[0]
                if y < y0+1 and not lit: q = L[1]
                p.put(x, y, q)
    for y in range(H-13, H):                      # they sink from sight below, with no foot
        for x in range(336):
            if n(x*.7 % 336, y*5) < (y-H+15)/15: p.put(x, y, None)
    p.save(name)
if __name__ == "__main__":
    needle(); fin(); shards(); ground()
    ice("ridge-ice-broad", 170, 110, 5, [(60, 58, 54, 44), (116, 50, 48, 34)]); ice("ridge-ice-small", 90, 66, 9, [(45, 33, 40, 26)])
    blown("ridge-snow-broad", 200, 100, 6, [(4, 190, 30, 20, .06), (20, 150, 62, 17, .1), (80, 197, 78, 12, .03)]); blown("ridge-snow-small", 110, 60, 8, [(3, 106, 22, 14, .08), (30, 100, 42, 10, .05)])
    edge("ridge-edge-left", 3, [(0, 6), (22, 14), (48, 24), (80, 38), (120, 50), (170, 49), (220, 54), (270, 46), (336, 40)])
    edge("ridge-edge-right", 13, [(0, 42), (60, 49), (120, 55), (170, 51), (215, 45), (250, 34), (280, 18), (310, 10), (336, 4)])
    edge("ridge-edge-notch", 23, [(0, 22), (40, 28), (80, 38), (110, 52), (180, 57), (220, 48), (260, 40), (300, 28), (336, 24)])
    peaks("ridge-peaks-broad", 5, [(40, 26, 70, 60, 1), (300, 22, 70, 60, 1), (190, 20, 70, 80, 1), (112, 4, 74, 78, 0), (250, 18, 62, 80, 0)])
    peaks("ridge-peaks-lone", 15, [(90, 30, 90, 70, 1), (170, 24, 60, 60, 1), (30, 16, 60, 70, 0), (232, 3, 84, 90, 0), (320, 24, 50, 40, 1)])
