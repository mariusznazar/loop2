"""The permanent refusal test of `sprite-file-content`: `npm run build` and `npm run drawings --
--build-only` take the files of `assets/sprites/` only when each PNG there holds pixels alone
(D-271, D-273). A file whose name ends in `.png` in any case of letters and that holds more, or is
no PNG, stops either build with its name, and the drawings page refuses the same at a picture under
`assets/sprite-variants/` (D-271). The whole directory is checked, and the probes are written into
a copy of the working tree, never into it.
"""

import os
import struct
import unittest
import zlib

import loop2_invariant_support as support

SPRITES = "assets/sprites/"
# A variant of the dust, whose one part is picture.png (the data of the drawings page).
VARIANT = "assets/sprite-variants/things/dust/loop2-probe/"
SIGNATURE = b"\x89PNG\r\n\x1a\n"
HEADER = struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0)
PIXEL = zlib.compress(bytes([0, 10, 20, 30, 255]))


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


# A one-pixel picture with a text chunk, which is more than pixels; and a file that is no PNG at all
# under an upper-case extension, which the check must still look at.
TEXT_PICTURE = (
    SIGNATURE
    + chunk(b"IHDR", HEADER)
    + chunk(b"tEXt", b"Comment\x00probe")
    + chunk(b"IDAT", PIXEL)
    + chunk(b"IEND", b"")
)
PROBES = {
    "loop2-probe-text.png": TEXT_PICTURE,
    "loop2-probe-upper.PNG": b"not a picture",
}
# The variant's part is picture.png, so the text picture there is refused by the picture check and
# not by the name of the part; the upper-case file is refused by its name.
VARIANT_PROBES = {
    "picture.png": TEXT_PICTURE,
    "loop2-probe-upper.PNG": b"not a picture",
}


class SpriteFileContent(unittest.TestCase):
    def test_the_build_takes_the_sprite_files_of_the_working_tree(self):
        # invariant: sprite-file-content
        # decision: D-271 "A sprite file holds pixels alone"
        copy = support.TreeCopy()
        try:
            code, output = copy.npm("run", "build", timeout=900)
        finally:
            copy.remove()
        self.assertEqual(code, 0, output[-2000:])

    def test_the_build_refuses_a_sprite_file_with_more_than_pixels_before_it_writes(self):
        # invariant: sprite-file-content
        # decision: D-273 "Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone"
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
                    code, output = copy.npm("run", "build", timeout=300)
                    self.assertNotEqual(code, 0, output[-2000:])
                    self.assertIn(name, output)
                    self.assertTrue(os.path.exists(kept), "the build removed its output first")
                finally:
                    copy.remove()

    def test_the_drawings_page_refuses_a_sprite_file_with_more_than_pixels(self):
        # invariant: sprite-file-content
        # decision: D-273 "Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone"
        # decision: D-271 "A sprite file holds pixels alone"
        for name, data in PROBES.items():
            with self.subTest(name):
                copy = support.TreeCopy()
                try:
                    with open(copy.file(SPRITES + name), "wb") as handle:
                        handle.write(data)
                    code, output = copy.npm("run", "drawings", "--", "--build-only")
                    self.assertNotEqual(code, 0, output[-2000:])
                    self.assertIn(name, output)
                finally:
                    copy.remove()

    def test_the_drawings_page_refuses_a_variant_picture_with_more_than_pixels(self):
        # invariant: sprite-file-content
        # decision: D-271 "A sprite file holds pixels alone"
        for name, data in VARIANT_PROBES.items():
            with self.subTest(name):
                copy = support.TreeCopy()
                try:
                    os.makedirs(copy.file(VARIANT), exist_ok=True)
                    with open(copy.file(VARIANT + name), "wb") as handle:
                        handle.write(data)
                    code, output = copy.npm("run", "drawings", "--", "--build-only")
                    self.assertNotEqual(code, 0, output[-2000:])
                    self.assertIn(name, output)
                    if name == "picture.png":
                        # The picture check's own words, with the chunk it refuses: not just the name.
                        self.assertIn(
                            "picture.png is no PNG image of pixels alone: it holds the chunk tEXt",
                            output,
                        )
                finally:
                    copy.remove()


if __name__ == "__main__":
    unittest.main()
