"""The game's build takes the files of `assets/sprites/` only when each PNG there holds pixels
alone (D-271, D-273): a file whose name ends in `.png` in any case of letters and that holds more,
or is no PNG, stops `npm run build` with its name, before the build removes or writes anything.
The whole directory is checked, and the probes are written into a copy of the working tree, never
into it.
"""

import os
import shutil
import struct
import unittest
import zlib

import loop2_invariant_support as support

SPRITES = "assets/sprites/"
SIGNATURE = b"\x89PNG\r\n\x1a\n"
HEADER = struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0)
PIXEL = zlib.compress(bytes([0, 10, 20, 30, 255]))


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


# A one-pixel picture with a text chunk, which is more than pixels; and a file that is no PNG at all
# under an upper-case extension, which the check must still look at.
PROBES = {
    "loop2-probe-text.png": SIGNATURE
    + chunk(b"IHDR", HEADER)
    + chunk(b"tEXt", b"Comment\x00probe")
    + chunk(b"IDAT", PIXEL)
    + chunk(b"IEND", b""),
    "loop2-probe-upper.PNG": b"not a picture",
}


def node():
    path = shutil.which("node")
    if path is None:
        raise AssertionError("node is not on PATH")
    return path


class SpriteFileContent(unittest.TestCase):
    def test_the_build_takes_the_sprite_files_of_the_working_tree(self):
        # decision: D-271 "A sprite file holds pixels alone"
        copy = support.TreeCopy()
        try:
            code, output = support.run([node(), "scripts/build.mjs"], copy.path, timeout=900)
        finally:
            copy.remove()
        self.assertEqual(code, 0, output[-2000:])

    def test_the_build_refuses_a_sprite_file_with_more_than_pixels_before_it_writes(self):
        # decision: D-271 "A sprite file holds pixels alone"
        for name, data in PROBES.items():
            with self.subTest(name):
                copy = support.TreeCopy()
                try:
                    kept = os.path.join(copy.path, "dist", "public", "kept.txt")
                    os.makedirs(os.path.dirname(kept), exist_ok=True)
                    open(kept, "w", encoding="utf-8").close()
                    with open(copy.file(SPRITES + name), "wb") as handle:
                        handle.write(data)
                    code, output = support.run(
                        [node(), "scripts/build.mjs"], copy.path, timeout=300
                    )
                    self.assertNotEqual(code, 0, output[-2000:])
                    self.assertIn(name, output)
                    self.assertTrue(os.path.exists(kept), "the build removed its output first")
                finally:
                    copy.remove()


if __name__ == "__main__":
    unittest.main()
