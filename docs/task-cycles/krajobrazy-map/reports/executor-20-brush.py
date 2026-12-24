"""Grids of letters painted by hand-set shapes; grid.mjs of the skill turns each into a PNG."""
import math, random, os
KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
class Pic:
    def __init__(s, w, h): s.w, s.h, s.p = w, h, {}
    def put(s, x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < s.w and 0 <= y < s.h:
            if c is None: s.p.pop((x, y), None)
            else: s.p[(x, y)] = c
    def get(s, x, y): return s.p.get((x, y))
    def text(s, x, y, rows, pal):
        for j, r in enumerate(rows):
            for i, k in enumerate(r):
                if k in pal: s.put(x + i, y + j, pal[k])
    def outline(s, c, skip_bottom=True):
        add = set()
        for (x, y) in s.p:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                q = (x + dx, y + dy)
                if q not in s.p and 0 <= q[0] < s.w and 0 <= q[1] < s.h: add.add(q)
        for q in add: s.p[q] = c
    def save(s, name):
        cols = sorted(set(s.p.values()))
        k = {c: KEYS[i] for i, c in enumerate(cols)}
        os.makedirs("grids", exist_ok=True)
        with open(f"grids/{name}.txt", "w", newline="\n") as f:
            for c in cols: f.write(f"{k[c]} {c}\n")
            f.write("---\n")
            for y in range(s.h):
                f.write("".join(k.get(s.p.get((x, y)), ".") for x in range(s.w)) + "\n")
def limb(pic, pts, ramp, seed=0, bark=True):
    """A tapering limb through (x, y, radius) points, lit from the right; ramp runs dark to light."""
    rnd = random.Random(seed)
    streak = [rnd.random() for _ in range(64)]
    cover = {}
    for (x0, y0, r0), (x1, y1, r1) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0) * 3))
        for i in range(n + 1):
            t = i / n; cx, cy, r = x0 + (x1-x0)*t, y0 + (y1-y0)*t, r0 + (r1-r0)*t
            nx, ny = (y1-y0), -(x1-x0); L = math.hypot(nx, ny) or 1; nx, ny = nx/L, ny/L
            if nx < 0 or (abs(nx) < .15 and ny > 0): nx, ny = -nx, -ny
            for y in range(int(cy-r-1), int(cy+r+2)):
                for x in range(int(cx-r-1), int(cx+r+2)):
                    d = math.hypot(x+.5-cx, y+.5-cy)
                    if d <= max(r, .55):
                        u = ((x+.5-cx)*nx + (y+.5-cy)*ny) / max(r, .55)
                        if (x, y) not in cover or d < cover[(x, y)][0]: cover[(x, y)] = (d, u, r, y)
    for (x, y), (d, u, r, _) in cover.items():
        if r < 1.0: c = ramp[1] if r < .75 else ramp[2]
        else:
            v = (u + 1) / 2 * (len(ramp) - 2) + 1
            if bark and r > 1.6:
                s = streak[(int(u * r * 1.0) * 7 + (y // 7) * 3 + seed) % 64]
                v += -1.1 if s < .22 else (.7 if s > .84 else 0)
            c = ramp[max(1, min(len(ramp) - 1, int(v)))]
        pic.put(x, y, c)
def noise(seed, w, h, cell):
    """Smooth value noise that repeats at w and h."""
    rnd = random.Random(seed); gw, gh = max(1, w // cell), max(1, h // cell)
    g = [[rnd.random() for _ in range(gw)] for _ in range(gh)]
    def at(x, y):
        fx, fy = (x % w) / w * gw, (y % h) / h * gh
        ix, iy = int(fx), int(fy); tx, ty = fx-ix, fy-iy
        tx, ty = tx*tx*(3-2*tx), ty*ty*(3-2*ty)
        a = g[iy % gh][ix % gw]*(1-tx) + g[iy % gh][(ix+1) % gw]*tx
        b = g[(iy+1) % gh][ix % gw]*(1-tx) + g[(iy+1) % gh][(ix+1) % gw]*tx
        return a*(1-ty) + b*ty
    return at
