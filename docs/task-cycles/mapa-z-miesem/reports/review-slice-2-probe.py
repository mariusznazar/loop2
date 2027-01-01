"""Compare the sketch's own group() (stub for its helper module) with the game frames at columns 210 and 192; draw a preview."""
import ast
from PIL import Image

def put(im, grid, x, y, colours):
    for dy, row in enumerate(grid[1:].split("\n")):
        for dx, ch in enumerate(row):
            if ch != ".":
                im.putpixel((x + dx, y + dy), tuple(bytes.fromhex(colours[ch])) + (255,))

class W:
    W, H, FLOOR = 112, 74, 68
    put = staticmethod(put)
    high = staticmethod(lambda g: g.count("\n"))

tree = ast.parse(open(".runs/review-slice-2/zwierzeta.py", encoding="utf-8").read())
keep = [n for n in tree.body if (isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") in
        ("LYNX", "PALE", "MOTHER", "MOTHER_HUNGRY", "CUB", "CUB_HUNGRY")) or (isinstance(n, ast.FunctionDef) and n.name == "group")]
space = {"w": W, "Image": Image}
exec(compile(ast.Module(keep, []), "sketch", "exec"), space)

def game(index):
    out = []
    for name, x in (("fed-lynx", 210), ("fed-lynx-kitten", 192)):
        s = Image.open(f"assets/sprites/{name}.png").convert("RGBA")
        w = s.width // 2
        out.append((s.crop((index * w, 0, (index + 1) * w, s.height)), x))
    return out

scene = Image.open("assets/sprites/lair-scene.png").convert("RGBA")
mage = Image.open(".runs/review-slice-2/mage.png").convert("RGBA")
wolf = Image.open("assets/sprites/wolf-idle.png").convert("RGBA")
panels = []
for i, hungry in enumerate((False, True)):
    a = space["group"]("A", hungry)
    a = a.crop(a.getbbox())
    b = Image.new("RGBA", (336, 200))
    for frame, x in game(i):
        b.alpha_composite(frame, (x, 150 - frame.height))
    b = b.crop(b.getbbox())
    diff = a.size != b.size or a.tobytes() != b.tobytes()
    print("hungry" if hungry else "fed", "sketch", a.size, "game", b.size, "group differs:", diff)
    p = scene.copy()
    for frame, x in game(i):
        p.alpha_composite(frame, (x, 136 - frame.height))
    p.alpha_composite(mage.crop((0, 0, mage.height and mage.width, mage.height)), (144, 136 - mage.height))
    panels.append(p)
out = Image.new("RGBA", (1008, 608), (30, 26, 22, 255))
for r, p in enumerate(panels):
    out.paste(p.resize((672, 304), 0), (0, 304 * r))
    out.paste(p, (672, 304 * r))
x = 690
for n in ("lynx", "stew", "walk-to-wanderers"):
    import re
    im = Image.new("RGBA", (16, 16), (71, 112, 42, 255) if n.startswith("walk") else (0, 0, 0, 0))
    for c, d in re.findall(r'<path fill="(#\w+)" d="([^"]+)"', open(f"assets/icons/{n}.svg").read()):
        for px, py, k in re.findall(r"M(\d+) (\d+)h(\d+)", d):
            for q in range(int(k)):
                im.putpixel((int(px) + q, int(py)), tuple(bytes.fromhex(c[1:])) + (255,))
    for size, y in ((64, 160), (32, 232), (16, 272)):
        out.alpha_composite(im.resize((size, size), 0), (x, y))
    x += 90
out.save(".runs/review-slice-2/preview.png")

tree = ast.parse(open(".runs/review-slice-2/ikony.py", encoding="utf-8").read())
keep = [n for n in tree.body if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") in ("C", "STEW_A", "LYNX", "WALK")]
icons = {}
exec(compile(ast.Module(keep, []), "icons", "exec"), icons)
for name, key in (("stew", "STEW_A"), ("lynx", "LYNX"), ("walk-to-wanderers", "WALK")):
    want = Image.new("RGBA", (16, 16))
    put(want, icons[key], 0, 0, icons["C"])
    got = Image.new("RGBA", (16, 16))
    for c, d in re.findall(r'<path fill="(#\w+)" d="([^"]+)"', open(f"assets/icons/{name}.svg").read()):
        for px, py, k in re.findall(r"M(\d+) (\d+)h(\d+)", d):
            for q in range(int(k)):
                got.putpixel((int(px) + q, int(py)), tuple(bytes.fromhex(c[1:])) + (255,))
    bare = sum(
        1 for x in range(16) for y in range(16)
        if got.getpixel((x, y))[3] and got.getpixel((x, y)) != (23, 17, 13, 255)
        and any(not (0 <= x + a < 16 and 0 <= y + b < 16) or not got.getpixel((x + a, y + b))[3]
                for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    )
    print(name, "differs:", want.tobytes() != got.tobytes(), "pixels without dark edge:", bare)
