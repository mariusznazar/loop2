"""Reviewer probe of slice 10. Works only inside the detached worktree `wt` beside this file.

Usage: python -B probe.py red | crafted
"""

import pathlib
import struct
import subprocess
import sys
import zlib

WT = pathlib.Path(__file__).resolve().parent / "wt"
TEST = "tests/invariants/test_sprite_file_content.py"


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


SIG = b"\x89PNG\r\n\x1a\n"
IHDR = chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0))
PIXELS = bytes([0, 10, 20, 30, 255])
IDAT = chunk(b"IDAT", zlib.compress(PIXELS))
IEND = chunk(b"IEND", b"")
GOOD = SIG + IHDR + IDAT + IEND


def run(args):
    done = subprocess.run(args, cwd=WT, capture_output=True, shell=False, check=False)
    return done.returncode, (done.stdout + done.stderr).decode("utf-8", "replace")


def test():
    code, output = run([sys.executable, "-B", TEST])
    lines = [
        line
        for line in output.splitlines()
        if line.startswith(("FAIL", "ERROR", "Ran ", "OK", "FAILED"))
    ]
    return code, "\n".join(lines)


def mutate(path, old, new):
    file = WT / path
    original = file.read_bytes()
    assert original.count(old.encode()) == 1, (path, old)
    file.write_bytes(original.replace(old.encode(), new.encode()))
    return lambda: file.write_bytes(original)


def red():
    print("green", *test(), sep="\n")
    cases = [
        ("drawings check out", [("scripts/drawings.mjs", "await checkSpriteFiles(root);", "")]),
        (
            "variant check out",
            [("scripts/drawing-variants.mjs", "checkPng(bytes, path);", "")],
        ),
        (
            "variant check out, the dust's part renamed",
            [
                ("scripts/drawing-variants.mjs", "checkPng(bytes, path);", ""),
                ("scripts/drawings.mjs", 'dust: ["picture"]', 'dust: ["cloud"]'),
            ],
        ),
    ]
    for label, changes in cases:
        undo = [mutate(*change) for change in changes]
        try:
            print(label, *test(), sep="\n")
        finally:
            for restore in reversed(undo):
                restore()


def crafted():
    sprites = {
        "probe-trailing.PnG": GOOD + b"tail",
        "probe-zlib-tail.png": SIG + IHDR + chunk(b"IDAT", zlib.compress(PIXELS) + b"x") + IEND,
        "probe-iccp.png": SIG + IHDR + chunk(b"iCCP", b"p\0\0" + zlib.compress(b"x")) + IDAT + IEND,
        "probe-private.png": SIG + IHDR + IDAT + chunk(b"prVt", b"secret") + IEND,
        ".png": b"not a picture",
    }
    nested = "probe-dir.png"
    cases = [("assets/sprites/" + name, data) for name, data in sprites.items()]
    variant = "assets/sprite-variants/things/dust/probe/"
    cases += [
        (variant + "picture.png", GOOD + b"tail"),
        (variant + "picture.PNG", GOOD),
        ("assets/sprite-variants/stray.png", b"not a picture"),
    ]
    builds = [["node", "scripts/build.mjs"], ["node", "scripts/drawings.mjs", "--build-only"]]
    for path, data in cases:
        file = WT / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(data)
        try:
            for build in builds[1:] if "sprite-variants" in path else builds:
                report(path, build)
        finally:
            file.unlink()
    directory = WT / "assets/sprites" / nested
    directory.mkdir()
    try:
        for build in builds:
            report("directory " + nested, build)
    finally:
        directory.rmdir()


def report(path, build):
    code, output = run(build)
    errors = [line for line in output.splitlines() if "Error" in line]
    print(path, build[1], code, errors[:1])


if __name__ == "__main__":
    {"red": red, "crafted": crafted}[sys.argv[1]]()
