"""Lay the chosen grids of the sketch as the pictures of the fed; the sketch scripts are only read."""
import os
import sys

from PIL import Image

SKETCH = sys.argv[1]
OUT = sys.argv[2]
sys.dont_write_bytecode = True
sys.path.insert(0, SKETCH)
import wedrowcy as w  # noqa: E402
import wedrowcy_wybrani as c  # noqa: E402

F = w.FLOOR


def layer():
    return Image.new("RGBA", (w.W, w.H))


def log():
    im = layer()
    w.put(im, w.LOG, 38, F - 9, w.BASE)
    return im


def man(hungry):
    im = layer()
    skin = w.PALE if hungry else w.SKIN
    face = w.closed if hungry else (lambda t: t)
    body = c.MAN_CURLED if hungry else w.MAN_SIT
    colours = {**w.BASE, **skin, **w.OLIVE}
    top, x = F - w.high(body), 41
    w.staff(im, x + 17, top + (4 if hungry else -7), F - 1)
    w.put(im, body, x, top, colours)
    head = face(w.MAN_BALD)
    w.put(im, head, x + (7 if hungry else 3), top - w.high(w.MAN_BALD) + (12 if hungry else 7), colours)
    w.put(im, w.HAND, x + 15, top + (9 if hungry else 5), colours)
    return im


def girl(hungry):
    im = layer()
    skin = w.PALE if hungry else w.SKIN
    face = w.closed if hungry else (lambda t: t)
    body = c.GIRL_HUNGRY if hungry else c.GIRL_FED
    colours = {**w.BASE, **skin, **w.RUST}
    top, x = F + 1 - w.high(body), 66
    head = face(w.GIRL_BRAID)
    w.put(im, body, x, top, colours)
    w.put(im, head, x + (7 if hungry else 4), top - w.high(head) + (7 if hungry else 3), colours)
    return im


def save(name, frames):
    """Crops all frames to their common columns and first row, down to the girl's feet, and joins them."""
    boxes = [f.getbbox() for f in frames]
    left = min(b[0] for b in boxes)
    top = min(b[1] for b in boxes)
    right = max(b[2] for b in boxes)
    bottom = F + 1
    width, height = right - left, bottom - top
    sheet = Image.new("RGBA", (width * len(frames), height))
    for i, f in enumerate(frames):
        sheet.paste(f.crop((left, top, right, bottom)), (i * width, 0))
    sheet.save(os.path.join(OUT, name))
    print(name, "left", left, "width", width, "height", height, "bottoms", [b[3] for b in boxes])


save("fed-log.png", [log()])
save("fed-old-man.png", [man(False), man(True)])
save("fed-girl.png", [girl(False), girl(True)])
