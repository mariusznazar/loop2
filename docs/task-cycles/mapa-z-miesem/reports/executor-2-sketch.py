"""Make the lynx sheets and the three icons from the sketches, and compare them pixel for pixel.

Run from the worktree root: python -B .runs/executor-2/sketch.py build|compare|look
The sketch files are parsed, not run, and only read.
"""

import ast
import re
import sys

from PIL import Image

SKETCHES = ".runs/refine/mapa-z-miesem/"
OUT = ".runs/executor-2/"


def constants(name):
    """The module-level grids and palettes of a sketch file."""
    tree = ast.parse(open(SKETCHES + name, encoding="utf-8").read())
    found = {}
    for node in tree.body:
        if not isinstance(node, ast.Assign) or not isinstance(node.targets[0], ast.Name):
            continue
        key, value = node.targets[0].id, node.value
        if isinstance(value, ast.Constant):
            found[key] = value.value
        elif isinstance(value, ast.Call) and getattr(value.func, "id", "") == "dict":
            colours = {}
            for word in value.keywords:
                if word.arg is not None:
                    colours[word.arg] = word.value.value
            found[key] = colours
        elif isinstance(value, ast.Dict):
            colours = dict(found[value.values[0].id])
            for k, v in zip(value.keys[1:], value.values[1:]):
                colours[k.value] = v.value
            found[key] = colours
    return found


def rows(grid):
    return grid.strip("\n").split("\n")


def rgba(colour):
    return tuple(bytes.fromhex(colour)) + (255,)


def laid(grid, colours, width, height, x, y):
    image = Image.new("RGBA", (width, height))
    for dy, row in enumerate(rows(grid)):
        for dx, key in enumerate(row):
            if key != ".":
                assert 0 <= x + dx < width and 0 <= y + dy < height
                image.putpixel((x + dx, y + dy), rgba(colours[key]))
    return image


# name: (frame width, frame height, rows under the feet, {grid: column in the frame})
# The sketch lays the grown lynx at x 66 fed and 64 hungry, the kitten at x 46 in both, and the
# kitten's lowest row one below the grown one's.
SHEETS = {
    "fed-lynx": (27, 28, 1, (("MOTHER", 2), ("MOTHER_HUNGRY", 0))),
    "fed-lynx-kitten": (16, 17, 0, (("CUB", 0), ("CUB_HUNGRY", 0))),
}
ICONS = {"stew": "STEW_A", "lynx": "LYNX", "walk-to-wanderers": "WALK"}


def frames(name):
    animals = constants("zwierzeta.py")
    width, height, under, grids = SHEETS[name]
    for (grid, x), colours in zip(grids, (animals["LYNX"], animals["PALE"])):
        y = height - under - len(rows(animals[grid]))
        yield grid, laid(animals[grid], colours, width, height, x, y)


def icon_pixels(grid_name):
    icons = constants("ikony.py")
    return laid(icons[grid_name], icons["C"], 16, 16, 0, 0)


def svg_of(image):
    paths = {}
    for y in range(16):
        x = 0
        while x < 16:
            pixel = image.getpixel((x, y))
            end = x + 1
            while end < 16 and image.getpixel((end, y)) == pixel:
                end += 1
            if pixel[3]:
                colour = "#%02x%02x%02x" % pixel[:3]
                paths.setdefault(colour, []).append(f"M{x} {y}h{end - x}v1h-{end - x}z")
            x = end
    body = "".join(f'<path fill="{c}" d="{"".join(d)}"/>' for c, d in paths.items())
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" '
        f'shape-rendering="crispEdges">{body}</svg>\n'
    )


def read_svg(name):
    image = Image.new("RGBA", (16, 16))
    text = open(f"assets/icons/{name}.svg", encoding="utf-8").read()
    for colour, d in re.findall(r'<path fill="#(\w+)" d="([^"]+)"', text):
        for x, y, n in re.findall(r"M(\d+) (\d+)h(\d+)", d):
            for at in range(int(x), int(x) + int(n)):
                image.putpixel((at, int(y)), rgba(colour))
    return image


def build():
    for name, (width, height, _, _) in SHEETS.items():
        sheet = Image.new("RGBA", (width * 2, height))
        for index, (_, frame) in enumerate(frames(name)):
            sheet.paste(frame, (index * width, 0))
        sheet.save(f"assets/sprites/{name}.png", optimize=True)
    for name, grid in ICONS.items():
        with open(f"assets/icons/{name}.svg", "w", encoding="utf-8", newline="\n") as file:
            file.write(svg_of(icon_pixels(grid)))


def compare():
    """Each file against its sketch: the drawn pixels, cut to their box, and where the box stands."""
    animals = constants("zwierzeta.py")
    failed = 0
    for name, (width, height, _, grids) in SHEETS.items():
        sheet = Image.open(f"assets/sprites/{name}.png").convert("RGBA")
        for index, ((grid, _), colours) in enumerate(zip(grids, ("LYNX", "PALE"))):
            frame = sheet.crop((index * width, 0, (index + 1) * width, height))
            keys = rows(animals[grid])
            box = frame.getbbox()
            expected = {
                (x, y): rgba(animals[colours][key])
                for y, row in enumerate(keys)
                for x, key in enumerate(row)
                if key != "."
            }
            left = min(x for x, _ in expected)
            top = min(y for _, y in expected)
            moved = {(x - left, y - top): v for (x, y), v in expected.items()}
            actual = {
                (x - box[0], y - box[1]): frame.getpixel((x, y))
                for y in range(box[1], box[3])
                for x in range(box[0], box[2])
                if frame.getpixel((x, y))[3]
            }
            differing = sum(moved.get(k) != actual.get(k) for k in moved.keys() | actual.keys())
            failed += differing
            print(f"{name} {grid}: {differing} of {len(moved)} differ, box {box}, frame {frame.size}")
    for name, grid in ICONS.items():
        a, b = read_svg(name), icon_pixels(grid)
        differing = sum(
            a.getpixel((x, y)) != b.getpixel((x, y)) for x in range(16) for y in range(16)
        )
        failed += differing
        print(f"{name}.svg {grid}: {differing} of 256 differ")
    sys.exit(1 if failed else 0)


def look():
    """The two frames on the lair's still picture, at the columns given, at both sizes; the icons."""
    scene = Image.open("assets/sprites/lair-scene.png").convert("RGBA")
    pictures = []
    for index in (0, 1):
        panel = scene.copy()
        for name, x in (("fed-lynx", 210), ("fed-lynx-kitten", 192)):
            width, height = SHEETS[name][:2]
            sheet = Image.open(f"assets/sprites/{name}.png").convert("RGBA")
            frame = sheet.crop((index * width, 0, (index + 1) * width, height))
            panel.alpha_composite(frame, (x, 136 - height))
        pictures.append(panel)
    out = Image.new("RGBA", (672 + 336, 304 * 2), (30, 26, 22, 255))
    for row, panel in enumerate(pictures):
        out.paste(panel.resize((672, 304), 0), (0, row * 304))
        out.paste(panel, (672, row * 304))
    out.save(OUT + "scene.png")
    icons = Image.new("RGBA", (3 * 180, 110), (38, 32, 27, 255))
    for column, name in enumerate(ICONS):
        image = read_svg(name)
        if name == "walk-to-wanderers":
            image = Image.alpha_composite(Image.new("RGBA", (16, 16), rgba("47702a")), image)
        for size, dx in ((96, 0), (32, 108), (16, 150)):
            big = image.resize((size, size), 0)
            icons.alpha_composite(big, (column * 180 + dx, 6))
    icons.save(OUT + "icons.png")


{"build": build, "compare": compare, "look": look}[sys.argv[1]]()
