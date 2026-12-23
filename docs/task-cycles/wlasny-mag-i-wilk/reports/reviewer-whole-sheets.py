# Run from the root of the repository: python -B <this file> <output directory>
import glob
import itertools
import sys

from PIL import Image

OUT = sys.argv[1]
V = "assets/sprite-variants/"
S = "assets/sprites/"
BG = (205, 216, 224, 255)
MAGES = ("today", "1", "1-kaftan", "2", "2-kaftan", "3", "3-kaftan")


def frames(p, w):
    im = Image.open(p).convert("RGBA")
    return [im.crop((i * w, 0, i * w + w, im.height)) for i in range(im.width // w)]


def sil(f):
    o = Image.new("RGBA", f.size, (0, 0, 0, 0))
    o.paste((20, 20, 30, 255), (0, 0), f.getchannel("A"))
    return o


def grid(rows, out, z, top=0):
    w = max(sum(f.width for f in r) for r in rows)
    h = sum(max(f.height for f in r) - top for r in rows)
    o = Image.new("RGBA", (w, h), BG)
    y = 0
    for r in rows:
        x = 0
        rh = max(f.height for f in r)
        for f in r:
            c = f.crop((0, top, f.width, f.height))
            o.alpha_composite(c, (x, y + rh - f.height))
            x += f.width
        y += rh - top
    o.resize((w * z, h * z), 0).save(f"{OUT}/{out}")


def M(label, m):
    return S + f"mage-{m}.png" if label == "today" else V + f"characters/elementalMage/{label}/{m}.png"


def W(label, m):
    return S + f"wolf-{m}.png" if label == "today" else V + f"creatures/wolf/{label}/{m}.png"


def over(a, b):
    o = Image.new("RGBA", a.size, (0, 0, 0, 0))
    for y in range(a.height):
        for x in range(a.width):
            p = a.getpixel((x, y))[3] > 0
            q = b.getpixel((x, y))[3] > 0
            if p or q:
                o.putpixel((x, y), (120, 60, 160, 255) if p and q else (230, 60, 50, 255) if p else (40, 110, 230, 255))
    return o


def pts(a):
    return {(x, y) for x in range(a.width) for y in range(a.height) if a.getpixel((x, y))[3]}


def iou(a, b):
    A, B, best = pts(a), pts(b), 0
    for dx in range(-6, 7):
        for dy in range(-3, 4):
            C = {(x + dx, y + dy) for x, y in B}
            best = max(best, len(A & C) / len(A | C))
    return best


def cols(p):
    im = Image.open(p).convert("RGBA")
    return {c for _, c in im.getcolors(999999) if c[3]}


craft = frames(S + "craftsman-idle.png", 64)[0]
row = [frames(M(n, "idle"), 64)[0] for n in MAGES] + [craft]
grid([row, [sil(f) for f in row]], "mages.png", 4, 24)
for m in ("idle", "run", "bend", "death"):
    grid([frames(M(n, m), 64) for n in MAGES], f"mage-{m}.png", 4, 24)
for m in ("idle", "run", "bite", "death"):
    grid([frames(W(n, m), 64) for n in ("today", "1", "2", "3")], f"wolf-{m}.png", 5)

fm = {n: f for n, f in zip(MAGES + ("craftsman",), row)}
for a, b in itertools.combinations(fm, 2):
    print("mage", a, b, round(iou(fm[a], fm[b]), 2))
fw = {n: frames(W(n, "idle"), 64)[0] for n in ("today", "1", "2", "3")}
for a, b in itertools.combinations(fw, 2):
    print("wolf", a, b, round(iou(fw[a], fw[b]), 2))
print([(p, Image.open(p).size) for p in glob.glob(S + "bear*") + glob.glob(S + "fox*")])

allc = set().union(*[cols(p) for p in glob.glob(S + "*.png")])
for n in MAGES[1:]:
    c = set().union(*[cols(M(n, m)) for m in ("idle", "run", "bend", "death")])
    print("mage", n, "colours", len(c), "also in sprites", sorted(c & allc))
for n in "123":
    c = set().union(*[cols(W(n, m)) for m in ("idle", "run", "bite", "death")])
    print("wolf", n, "colours", len(c), "also in sprites", sorted(c & allc))

mp = (("idle", 0), ("run", 0), ("run", 2), ("bend", 0), ("bend", 1), ("death", 2), ("death", 5))
grid([[over(frames(M("today", m), 64)[i], frames(M(n, m), 64)[i]) for m, i in mp] for n in "123"], "mage-over.png", 3, 22)
wp = (("idle", 0), ("run", 0), ("run", 2), ("bite", 2), ("death", 1), ("death", 3))
grid([[over(frames(W("today", m), 64)[i], frames(W(n, m), 64)[i]) for m, i in wp] for n in "123"], "wolf-over.png", 4)
# bounds
for n in MAGES[1:]:
    for m, c in (("idle", 4), ("run", 6), ("bend", 4), ("death", 6)):
        fs = frames(M(n, m), 64)
        print(n, m, len(fs) == c, [f.getchannel("A").getbbox() for f in fs])
for n in "123":
    for m in ("idle", "run", "bite", "death"):
        print("wolf", n, m, [f.getchannel("A").getbbox() for f in frames(W(n, m), 64)])
