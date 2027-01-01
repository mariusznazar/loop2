import os, sys, re, struct, zlib, glob
R = ".runs/refine/kolejne-mapy-kucharza"
sys.dont_write_bytecode = True
sys.path.insert(0, R)
WT = ".runs/review-4/wt"
D = "the drawings folder of the mockups in the author's private notes"
from PIL import Image
NAMES = ["grandfather", "mother", "daughter", "standing-trader", "sitting-trader", "hut", "wagon"]
print("== chunks")
for n in NAMES:
    b = open(f"{WT}/assets/sprites/fed-{n}.png", "rb").read()
    i, kinds, idat = 8, [], b""
    while i < len(b):
        ln = struct.unpack(">I", b[i:i+4])[0]; k = b[i+4:i+8]; d = b[i+8:i+8+ln]
        assert zlib.crc32(k+d) == struct.unpack(">I", b[i+8+ln:i+12+ln])[0]
        kinds.append(k.decode()); i += 12+ln
        if k == b"IDAT": idat += d
        if k == b"IHDR": w, h, depth, ct, *_ = struct.unpack(">IIBBBBB", d)
        if k == b"IEND": break
    o = zlib.decompressobj(); raw = o.decompress(idat)
    im = Image.open(f"{WT}/assets/sprites/fed-{n}.png").convert("RGBA")
    print(n, w, h, depth, ct, kinds, "trailing", len(b)-i, "zlib-unused", len(o.unused_data), len(raw), "alphas", sorted({p[3] for p in im.getdata()}))
def norm(im):
    im = im.convert("RGBA")
    px = [p if p[3] else (0,0,0,0) for p in im.getdata()]
    out = Image.new("RGBA", im.size); out.putdata(px); return out
def crop(im): return im.crop(im.getchannel("A").getbbox())
def same(a, b): return a.size == b.size and a.tobytes() == b.tobytes()
frames = {}
print("== frames against drawings")
SRC = {"grandfather": ["dziadek-najedzony", "dziadek-glodny"], "mother": ["matka-najedzony", "matka-glodny"], "daughter": ["corka-najedzony", "corka-glodny"],
 "standing-trader": ["handlarz-stojacy-najedzony", "handlarz-stojacy-glodny"], "sitting-trader": ["handlarz-siedzacy-najedzony", "handlarz-siedzacy-glodny"],
 "hut": ["chata-okno-swieci", "chata-okno-ciemne"], "wagon": ["woz-z-plandeka"]}
for n, src in SRC.items():
    s = norm(Image.open(f"{WT}/assets/sprites/fed-{n}.png"))
    fw = s.width // len(src)
    assert fw * len(src) == s.width
    for j, name in enumerate(src):
        f = s.crop((j*fw, 0, (j+1)*fw, s.height)); frames[n, j] = f
        d = norm(Image.open(D + name + ".png"))
        print(n, j, (fw, s.height), "bbox", f.getchannel("A").getbbox(), "equal", same(crop(f), crop(d)))
print("== placement against the mock-up scripts")
import people as p, woz
w = p.w
F = p.F
def figure(l, x, h, a):
    head, stand, bent, colour, hx, over = a; p.figure(l, x, head, bent if h else stand, colour, h, hx, over)
FAMILY = [(w.MAN_CAP, p.STAND, p.BENT, w.BROWN, 2, 7), (w.GIRL_HOOD, p.GSTAND, p.GHUG, w.PLUM, 1, 2), (w.GIRL_TAILS, p.GSTAND, w.GIRL_BALL, w.MUST, 1, 3)]
TR = [(w.MAN_HOOD, p.STAND, p.BENT, w.MOSS, 2, 7), (w.MAN_HOOD, w.MAN_SIT, w.MAN_SIT_BENT, w.RUST, 2, 7)]
TABLE = {"grandfather": (197, 0), "mother": (220, 0), "daughter": (244, 0), "standing-trader": (195, 0), "sitting-trader": (217, 1), "hut": (194, -6), "wagon": (236, 12)}
print("F", F, "groundLine 136")
def pose(n, h):
    im = woz.new()
    if n == "hut": p.hut(im, 196, 120, not h)
    elif n == "wagon": woz.wagonB(im)
    elif n == "grandfather": figure(im, 196, h, FAMILY[0])
    elif n == "mother": figure(im, 220, h, FAMILY[1])
    elif n == "daughter": figure(im, 244, h, FAMILY[2])
    elif n == "standing-trader": figure(im, 194, h, TR[0])
    else:
        woz.crate(woz.ImageDraw.Draw(im), 219, F); figure(im, 216, h, TR[1])
    return norm(im)
for (n, j), f in frames.items():
    ref = pose(n, bool(j)); bb = ref.getchannel("A").getbbox()
    x, bot = TABLE[n]
    c = woz.new(); c.alpha_composite(f, (x, F + bot - f.height))
    c = norm(c)
    alt = None
    print(n, j, "script bbox", bb, "table placement equal", same(c, ref), "table bbox", c.getchannel("A").getbbox())
print("== icons")
have = {}
for path in glob.glob(WT + "/assets/icons/*.svg"):
    nm = os.path.basename(path)[:-4]
    if nm in ("pemmican", "herb-broth", "residents"): continue
    for c in re.findall(r'fill="(#[0-9a-fA-F]{6})"', open(path, encoding="utf-8").read()): have.setdefault(c.lower(), nm)
for nm, src in (("pemmican", "ikona-pemikan"), ("herb-broth", "ikona-polewka"), ("residents", "ikona-mieszkancy")):
    t = open(f"{WT}/assets/icons/{nm}.svg", encoding="utf-8").read()
    d = Image.open(D + src + ".png").convert("RGBA")
    grid = {}
    for fill, path in re.findall(r'<path fill="(#[0-9a-f]{6})" d="([^"]*)"/>', t):
        assert re.fullmatch(r"(M\d+ \d+h\d+v1h-\d+z)+", path)
        for x, y, l, back in re.findall(r"M(\d+) (\d+)h(\d+)v1h-(\d+)z", path):
            assert l == back
            for k in range(int(l)):
                key = (int(x)+k, int(y)); assert key not in grid; grid[key] = fill
    print(nm, d.size, "elements", sorted(set(re.findall(r"<(\w+)", t))), "attrs", sorted(set(re.findall(r" ([\w:-]+)=", t))), "not-held", sorted(set(grid.values()) - set(have)))
    shape = {(x, y) for y in range(d.height) for x in range(d.width) if d.getpixel((x, y))[3]}
    print(" shape equal", shape == set(grid), "partial alpha", sorted({p[3] for p in d.getdata()}))
    m = {}
    for k in shape & set(grid): m.setdefault("#%02x%02x%02x" % d.getpixel(k)[:3], set()).add(grid[k])
    for src_c, got in sorted(m.items()):
        rgb = lambda c: tuple(int(c[i:i+2], 16) for i in (1,3,5))
        near = min(have, key=lambda c: sum((a-b)**2 for a, b in zip(rgb(c), rgb(src_c))))
        if got != {src_c}: print("  ", src_c, "->", got, "held" if src_c in have else "not held", "nearest", near)
