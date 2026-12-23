"""`npm run drawings -- --build-only` builds the drawings page of D-600 into `dist/drawings/` and
writes nothing else; a stopped command leaves no `dist/drawings/`. Each run happens in a fresh
temporary copy of the working tree; the real tree is never written.
"""

import json
import os
import re
import struct
import unittest
import zlib

import loop2_invariant_support as support

OUTPUT = "dist/drawings"
SPRITES = "assets/sprites/"
VARIANT = "assets/sprite-variants/things/dust/proba-1/"
LICENCE = "node_modules/three/LICENSE"
MARKER = b"loop2-drawings-page"
# A tree and the tile of snow of the landscape, two pictures the page takes from the game's data.
DATA_PICTURES = ("forest-tree-snow.png", "forest-ground.png")
ROOT_ADDRESS = re.compile(r"""(?:\b(?:href|src)\s*=\s*|url\(\s*|@import\s+)["']?/""")


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


# A picture of one pixel holding pixels alone.
PICTURE = (
    b"\x89PNG\r\n\x1a\n"
    + chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0))
    + chunk(b"IDAT", zlib.compress(bytes([0, 10, 20, 30, 255])))
    + chunk(b"IEND", b"")
)


def read_bytes(path):
    with open(path, "rb") as handle:
        return handle.read()


def write(copy, relative, data):
    path = copy.file(relative)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as handle:
        handle.write(data)


def files_of(copy):
    """Each file of the copy outside node_modules, with its size and modification time."""
    state = {}
    for current, directories, files in os.walk(copy.path):
        if os.path.samefile(current, copy.path) and "node_modules" in directories:
            directories.remove("node_modules")
        for name in files:
            path = os.path.join(current, name)
            status = os.stat(path)
            relative = os.path.relpath(path, copy.path).replace(os.sep, "/")
            state[relative] = (status.st_size, status.st_mtime_ns)
    return state


class DrawingsPageBuild(unittest.TestCase):
    def fresh_copy(self):
        copy = support.TreeCopy()
        self.addCleanup(copy.remove)
        return copy

    def build(self, copy):
        return copy.npm("run", "drawings", "--", "--build-only", timeout=300)

    def assert_stops_naming(self, copy, name):
        # An output of an earlier run would be uploaded as if it were the page of this one.
        write(copy, OUTPUT + "/kept.txt", b"")
        code, output = self.build(copy)
        self.assertNotEqual(code, 0, output[-2000:])
        self.assertIn(name, output)
        self.assertFalse(os.path.exists(copy.file(OUTPUT)), f"{OUTPUT} is left behind")

    def test_the_command_builds_the_page_and_writes_nothing_else(self):
        # decision: D-600 "The drawings page is built from `src/browser/drawings/` and opened on the developer's machine, where the game is made, by one command of its own, `npm run drawings`."
        copy = self.fresh_copy()
        write(copy, VARIANT + "picture.png", PICTURE)
        before = files_of(copy)
        code, output = self.build(copy)
        self.assertEqual(code, 0, output[-2000:])
        after = files_of(copy)
        changed = [path for path, state in after.items() if before.get(path) != state]
        changed += [path for path in before if path not in after]
        self.assertEqual([p for p in changed if not p.startswith(OUTPUT + "/")], [])

        built = support.files_under(OUTPUT, copy.path)
        for name in ("index.html", "drawings.js", "tokens.css", "styles.css", "drawings.css"):
            self.assertIn(f"{OUTPUT}/{name}", built)
        self.assertEqual([p for p in built if "/staging/" in p or p.endswith(".woff2")], [])
        for name in ("index.html", "drawings.js"):
            self.assertIn(MARKER, read_bytes(copy.file(f"{OUTPUT}/{name}")), name)
        for path in built:
            if path.endswith((".html", ".css")):
                text = read_bytes(copy.file(path)).decode("utf-8")
                self.assertNotRegex(text, ROOT_ADDRESS, path)
                self.assertNotIn("@font-face", text, path)

        self.assertEqual(
            read_bytes(copy.file(OUTPUT + "/three-LICENSE.txt")), read_bytes(copy.file(LICENCE))
        )
        sprites = [n for n in os.listdir(copy.file(SPRITES[:-1])) if n.endswith(".png")]
        for name in sprites:
            self.assertEqual(
                read_bytes(copy.file(f"{OUTPUT}/sprites/{name}")),
                read_bytes(copy.file(SPRITES + name)),
                name,
            )

        address = "sprite-variants/things/dust/proba-1/picture.png"
        self.assertEqual(read_bytes(copy.file(f"{OUTPUT}/{address}")), PICTURE)
        listed = json.loads(read_bytes(copy.file(OUTPUT + "/variants.json")))
        file = {"part": "picture", "address": address, "width": 1, "height": 1, "frames": 1}
        self.assertIn(
            {"kind": "things", "identifier": "dust", "label": "proba-1", "files": [file]}, listed
        )

    def test_a_picture_of_the_data_with_no_file_stops_the_command_by_its_name(self):
        # decision: D-600 "The page shows everything the game's data give the scene to draw"
        for name in DATA_PICTURES:
            with self.subTest(name):
                copy = self.fresh_copy()
                os.remove(copy.file(SPRITES + name))
                self.assert_stops_naming(copy, name)

    def test_a_bad_description_of_a_variant_stops_the_command_by_its_name(self):
        # decision: D-600 "The page shows everything the game's data give the scene to draw"
        copy = self.fresh_copy()
        write(copy, VARIANT + "picture.png", PICTURE)
        write(copy, VARIANT + "variant.json", b"{")
        self.assert_stops_naming(copy, "variant.json")

    def test_a_sprite_file_with_more_than_pixels_stops_the_command_by_its_name(self):
        # decision: D-273 "Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone"
        copy = self.fresh_copy()
        write(copy, SPRITES + "loop2-probe.PNG", b"not a picture")
        self.assert_stops_naming(copy, "loop2-probe.PNG")

    def test_a_font_rule_left_in_the_tokens_stops_the_command(self):
        # decision: D-600 "The drawings page is built from `src/browser/drawings/` and opened on the developer's machine, where the game is made, by one command of its own, `npm run drawings`."
        copy = self.fresh_copy()
        with open(copy.file("src/browser/tokens.css"), "a", encoding="utf-8", newline="\n") as css:
            css.write('@font-face /* probe */ {\n  src: url("/fonts/probe.woff2");\n}\n')
        self.assert_stops_naming(copy, "@font-face")


if __name__ == "__main__":
    unittest.main()
