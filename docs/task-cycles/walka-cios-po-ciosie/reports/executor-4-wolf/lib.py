from art import *
CREAM = set("QTUVWM"); GREY = set("CDEFGHIJKLNORSXY"); EDGE = set("MCDG")
def rect(f, x0, y0, x1, y1): return {p: c for p, c in f.items() if x0 <= p[0] <= x1 and y0 <= p[1] <= y1}
def without(f, *boxes):
    return {p: c for p, c in f.items() if not any(a <= p[0] <= d and b <= p[1] <= e for a, b, d, e in boxes)}
def move(f, dx, dy): return {(x + dx, y + dy): c for (x, y), c in f.items()}
def ramp(*pts):
    """Whole-pixel offset by a line through the points (x, d)."""
    def at(x):
        if x <= pts[0][0]: return round(pts[0][1])
        for (a, da), (b, db) in zip(pts, pts[1:]):
            if x <= b: return round(da + (db - da) * (x - a) / (b - a))
        return round(pts[-1][1])
    return at
def warp(f, dy):
    """Columns moved down by dy(x); the gap a step opens is filled from the column's own pixel."""
    return {(x, y + dy(x)): c for (x, y), c in f.items()}
def lean(f, dx): return {(x + dx(y), y): c for (x, y), c in f.items()}
def over(*layers):
    out = {}
    for l in layers: out.update(l)
    return out
def stamp(x, y, text):
    return {(x + i, y + j): c for j, row in enumerate(text.strip("\n").split("\n")) for i, c in enumerate(row) if c not in ". "}
def put(f, x, y, text):
    """Like stamp, but `_` clears a pixel."""
    f = dict(f)
    for j, row in enumerate(text.strip("\n").split("\n")):
        for i, c in enumerate(row):
            if c == "_": f.pop((x + i, y + j), None)
            elif c not in ". ": f[(x + i, y + j)] = c
    return f
def recolour(f, box, table):
    return {p: table.get(c, c) if box[0] <= p[0] <= box[2] and box[1] <= p[1] <= box[3] else c for p, c in f.items()}
def close(f):
    """One-pixel holes that a join left take a neighbour's colour; pixels below the ground go."""
    f = {p: c for p, c in f.items() if p[1] < H}
    for x in range(W):
        for y in range(H):
            if (x, y) in f: continue
            near = [f.get(p) for p in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1))]
            if all(near): f[(x, y)] = near[0]
    return f
def edge(f):
    """The rim takes the darkest shade of its material, and a rim shade left inside goes a shade up."""
    out = dict(f)
    for (x, y), c in f.items():
        rim = any((x + a, y + b) not in f for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        if rim:
            if c in "QTUV": out[(x, y)] = "M"
            elif c in "RSOLNYJXK": out[(x, y)] = "D" if (x, y - 1) not in f and x < 50 else "G"
            elif c in "IHFE": out[(x, y)] = "D"
        elif c == "M" : out[(x, y)] = "Q"
        elif c in "DG": out[(x, y)] = "K" if x < 34 else "L"
    return out
def fits(name, f):
    bad = [p for p in f if not (0 <= p[0] < W and 0 <= p[1] < H)]
    if bad: print(name, "outside the frame:", len(bad), sorted(bad)[:6])
    low = max(y for _, y in f)
    if low != H - 1: print(name, "lowest row", low)
def sheet(frames, out):
    for n, f in frames: fits(n, f)
    rows = ["".join(f.get((x, y), ".") for _, f in frames for x in range(W)) for y in range(H)]
    path = os.path.join(ROOT, ".runs/executor-4/sheet.txt")
    used = {c for r in rows for c in r} - {"."}
    with open(path, "w", newline="\n") as o:
        o.write("".join(f"{k} #{p}\n" for p, k in NAME.items() if k in used) + "---\n" + "\n".join(rows) + "\n")
    print(run(SK + "grid.mjs", "to-png", ".runs/executor-4/sheet.txt", out).strip())
