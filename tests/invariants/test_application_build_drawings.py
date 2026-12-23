"""`npm run drawings -- --build-only` builds the drawings page of D-600 into `dist/drawings/` and
writes nothing else; a stopped command leaves no `dist/drawings/`. Each run happens in a fresh
temporary copy of the working tree; the real tree is never written.

Invariant application-build-drawings: nothing `npm run build` writes holds the drawings page or a
file of `assets/sprite-variants/`. Covers, by the `invariant:` lines below:
- made-up game code that imports a module of the page, imports only a type of it, or imports a
  variant's picture: `npm run build` stops, naming the file, and leaves no file below `dist/`;
- a variant that nobody imports: `npm run build` succeeds and leaves it out of `dist/`.
Does NOT cover: a variant reached by a route other than the game's imports, which review keeps out.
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
GAME_PAGE = "dist/public/index.html"
# Made-up game code, written as the game's own module beside its entry. Each probe is the way
# page code or a variant could reach the game's build despite tsconfig.browser.json.
PROBE_MODULE = "src/browser/invariant_check_drawings_module.ts"
PROBE_TYPE = "src/browser/invariant_check_drawings_type.ts"
PROBE_PICTURE = "src/browser/invariant_check_drawings_picture.ts"
PROBE_IMPORTS_VALUE = (
    "// Written by the invariant check application-build-drawings.\n"
    'import { GAME_DRAWINGS } from "./drawings/drawings-list.js";\n'
    "export const invariantCheckDrawingsModule = GAME_DRAWINGS;\n"
)
PROBE_IMPORTS_TYPE = (
    "// Written by the invariant check application-build-drawings.\n"
    'import type { DrawingsData } from "./drawings/drawings-list.js";\n'
    "export type InvariantCheckDrawingsType = DrawingsData;\n"
)
PROBE_IMPORTS_PICTURE = (
    "// Written by the invariant check application-build-drawings.\n"
    'import picture from "../../assets/sprite-variants/things/dust/proba-1/picture.png";\n'
    "export const invariantCheckDrawingsPicture = picture;\n"
)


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


def write_text(copy, relative, text):
    with open(copy.file(relative), "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)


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

    def assert_build_refused_naming(self, copy, name):
        # invariant: application-build-drawings
        code, output = copy.npm("run", "build")
        self.assertNotEqual(code, 0, output[-2000:])
        self.assertIn(name, output)
        # A refused build removes dist/browser/ and dist/public/ (the spec's decision 11); the
        # server's output stays, and holds no page or variant.
        for directory in ("dist/browser", "dist/public"):
            self.assertFalse(os.path.exists(copy.file(directory)), f"{directory} is left behind")
        built = support.files_under("dist", copy.path) if os.path.isdir(copy.file("dist")) else []
        self.assertEqual([p for p in built if "drawings" in p or "sprite-variants" in p], [])

    def test_game_code_importing_a_page_module_stops_the_build_by_its_name(self):
        # invariant: application-build-drawings
        # decision: D-600 "A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing."
        copy = self.fresh_copy()
        write_text(copy, PROBE_MODULE, PROBE_IMPORTS_VALUE)
        self.assert_build_refused_naming(copy, "drawings/drawings-list.js")

    def test_game_code_importing_only_a_type_of_the_page_stops_the_build_by_its_name(self):
        # invariant: application-build-drawings
        # decision: D-600 "A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing."
        copy = self.fresh_copy()
        write_text(copy, PROBE_TYPE, PROBE_IMPORTS_TYPE)
        self.assert_build_refused_naming(copy, "drawings/drawings-list.js")

    def test_game_code_importing_a_variant_picture_stops_the_build_by_its_name(self):
        # invariant: application-build-drawings
        # decision: D-600 "A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing."
        copy = self.fresh_copy()
        write(copy, VARIANT + "picture.png", PICTURE)
        write_text(copy, PROBE_PICTURE, PROBE_IMPORTS_PICTURE)
        # The bundle starts from the game's entry, so the probe must be reached from it; a module the
        # entry never imports is compiled but not bundled.
        with open(copy.file("src/browser/main.ts"), "a", encoding="utf-8", newline="\n") as main:
            main.write('import "./invariant_check_drawings_picture.js";\n')
        self.assert_build_refused_naming(copy, "sprite-variants/things/dust/proba-1/picture.png")

    def test_a_variant_nobody_imports_stays_out_of_the_build(self):
        # invariant: application-build-drawings
        # decision: D-600 "A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing."
        copy = self.fresh_copy()
        write(copy, VARIANT + "picture.png", PICTURE)
        code, output = copy.npm("run", "build")
        self.assertEqual(code, 0, output[-2000:])
        self.assertTrue(os.path.isfile(copy.file(GAME_PAGE)), "the build wrote no game page")
        built = support.files_under("dist", copy.path)
        self.assertEqual([p for p in built if "sprite-variants" in p], [])


if __name__ == "__main__":
    unittest.main()
