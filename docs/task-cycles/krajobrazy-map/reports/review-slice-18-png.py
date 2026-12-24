"""Reads each PNG of the slice by itself: chunks, checksums, tail, size, alpha and colours."""

import glob
import os
import re
import struct
import sys
import zlib

root = sys.argv[1]
sprites = os.path.join(root, "assets", "sprites")


def read(path):
    data = open(path, "rb").read()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", path
    at, kinds, body, ended = 8, [], b"", False
    while at < len(data):
        assert not ended, "bytes after IEND in " + path
        size = struct.unpack(">I", data[at : at + 4])[0]
        kind, chunk = data[at + 4 : at + 8], data[at + 8 : at + 8 + size]
        assert zlib.crc32(kind + chunk) == struct.unpack(">I", data[at + 8 + size : at + 12 + size])[0]
        kinds.append(kind.decode())
        if kind == b"IHDR":
            w, h, depth, colour, _, _, lace = struct.unpack(">IIBBBBB", chunk)
        if kind == b"IDAT":
            body += chunk
        ended = kind == b"IEND"
        at += 12 + size
    assert ended and depth == 8 and colour in (2, 6) and lace == 0, (depth, colour, lace)
    inflater = zlib.decompressobj()
    raw = inflater.decompress(body)
    assert not inflater.unused_data, "data after the stream in " + path
    n = 4 if colour == 6 else 3
    assert len(raw) == h * (w * n + 1), "extra image data in " + path
    prev, rows = bytearray(w * n), []
    for y in range(h):
        f, line = raw[y * (w * n + 1)], bytearray(raw[y * (w * n + 1) + 1 : (y + 1) * (w * n + 1)])
        for i in range(w * n):
            a = line[i - n] if i >= n else 0
            b, c = prev[i], prev[i - n] if i >= n else 0
            p = a + b - c
            pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
            paeth = a if pa <= pb and pa <= pc else b if pb <= pc else c
            line[i] = (line[i] + [0, a, b, (a + b) // 2, paeth][f]) & 255
        rows.append([tuple(line[x * n : x * n + n]) + ((255,) if n == 3 else ()) for x in range(w)])
        prev = line
    return w, h, kinds, rows


data = "".join(
    open(os.path.join(root, "src/browser/sim/data", f), encoding="utf-8").read()
    for f in ("landscape-lair.ts", "landscape-dead-zone.ts")
)
sizes = {
    m[0]: (int(m[1]), int(m[2]))
    for m in re.findall(r'file:\s*"([^"]+)",\s*width:\s*(\d+),\s*height:\s*(\d+)', data)
}
packs = set()
for old in glob.glob(sprites + "/forest-*.png") + glob.glob(sprites + "/tree*.png"):
    packs |= {p for row in read(old)[3] for p in row if p[3]}
for path in sorted(glob.glob(sprites + "/lair-*.png") + glob.glob(sprites + "/dead-zone-*.png")):
    name = os.path.basename(path)
    w, h, kinds, rows = read(path)
    pixels = [p for row in rows for p in row]
    shown = [p for p in pixels if p[3]]
    alpha = sorted({p[3] for p in pixels})
    hidden = {p for p in pixels if p[3] == 0} - {(0, 0, 0, 0)}
    colours = set(shown)
    lightest = max(colours, key=lambda p: sum(p[:3]))
    spread = max(max(p[:3]) - min(p[:3]) for p in colours)
    ok = sizes.get(name, (336, 152)) == (w, h)
    print(name, w, h, "size ok" if ok else "SIZE DIFFERS", sorted(set(kinds)), "alpha", alpha,
          "hidden colours", len(hidden), "colours", len(colours), "lightest", lightest[:3],
          "spread", spread, "shared with forest", len(colours & packs), "foot row", sum(p[3] > 0 for p in rows[-1]))
