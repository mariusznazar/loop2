"""Boxes and chunks of the wolf's sheets, and how many pixels the mage and the wolf share.

Run in the repository root. Reads the sheets from commits, writes nothing.
"""
import io
import struct
import subprocess

from PIL import Image

BASE, HEAD = "8bc47261", "5761feb9"
COUNTS = {"wolf": {"idle": 1, "run": 5, "bite": 5, "death": 4},
          "mage": {"idle": 4, "run": 6, "bend": 4, "death": 6},
          "craftsman": {"idle": 4, "death": 8}}


def blob(commit, name):
    return subprocess.run(["git", "show", f"{commit}:assets/sprites/{name}.png"],
                          capture_output=True, check=True).stdout


def chunks(data):
    at, names = 8, []
    while at < len(data):
        size = struct.unpack(">I", data[at:at + 4])[0]
        names.append(data[at + 4:at + 8].decode())
        at += 12 + size
    return names


def frames(commit, who, motion):
    image = Image.open(io.BytesIO(blob(commit, f"{who}-{motion}"))).convert("RGBA")
    count = COUNTS[who][motion]
    width = image.width // count
    return image, [{(x, y - image.height) for x in range(width) for y in range(image.height)
                    if image.getpixel((k * width + x, y))[3]} for k in range(count)]


def mirrored(points):
    return {(63 - x, y) for x, y in points}


for motion in COUNTS["wolf"]:
    data = blob(HEAD, f"wolf-{motion}")
    image, cells = frames(HEAD, "wolf", motion)
    print(motion, image.size, sorted(set(chunks(data))), "alpha", sorted(set(image.getchannel("A").getdata())))
    for k, cell in enumerate(cells):
        xs, ys = [p[0] for p in cell], [p[1] for p in cell]
        print("   frame", k, "columns", min(xs), max(xs), "rows from the bottom", min(ys), max(ys))

for commit in (BASE, HEAD):
    for who in ("mage", "craftsman"):
        for mine, theirs in (("idle", "idle"), ("idle", "bite"), ("death", "idle")):
            own = frames(commit, who, mine)[1]
            if mine == "death":
                own = own[-1:]
            wolf = frames(commit, "wolf", theirs)[1]
            # Right side: the wolf's frame starts at 44 + 1 + 2. Left side: it ends 2 before 63 - 44.
            right = [len(a & {(x + 47, y) for x, y in b}) for a in own for b in wolf]
            left = [len(mirrored(a) & {(x + 19 - 2 - 64, y) for x, y in map(lambda p: (63 - p[0], p[1]), b)})
                    for a in own for b in wolf]
            print(commit, who, mine, "x wolf", theirs, "shared pixels right", min(right), max(right),
                  "left", min(left), max(left))
