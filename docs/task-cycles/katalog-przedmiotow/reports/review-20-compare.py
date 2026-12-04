"""Compare each prepared icon with its source: the source with its background path removed and
every fill set to #f4f4f5 must equal the prepared file byte for byte; report structure too."""

import re
import sys

ROOT = "the task's worktree"
NAMES = ["winter-hat", "poncho", "trousers", "leather-vest", "fur-shirt", "tribal-shield"]

ok = True
for name in NAMES:
    with open(f"{ROOT}/.runs/review-20/src/{name}.svg", encoding="utf-8", newline="") as f:
        src = f.read()
    with open(f"{ROOT}/assets/icons/{name}.svg", encoding="utf-8", newline="") as f:
        out = f.read()
    src_elems = sorted(set(re.findall(r"<([A-Za-z][\w:-]*)", src)))
    src_attrs = sorted(set(re.findall(r"\s([A-Za-z][\w:-]*)\s*=", src)))
    src_paths = re.findall(r"<path\b[^>]*>", src)
    expected = src.replace('<path d="M0 0h512v512H0z"/>', "")
    expected = expected.replace('fill="#fff"', 'fill="#f4f4f5"')
    src_d = re.findall(r'\sd="([^"]*)"', src)
    out_d = re.findall(r'\sd="([^"]*)"', out)
    same = expected == out
    ok = ok and same
    print(name, "src_bytes", len(src), "out_bytes", len(out))
    print("  src elements", src_elems, "attrs", src_attrs, "paths", len(src_paths))
    print("  src head", src[:120].encode("ascii", "replace").decode())
    print("  out == transformed src:", same)
    print("  out d == src shape d:", out_d == [d for d in src_d if d != "M0 0h512v512H0z"])
    print("  src trailing newline:", src.endswith("\n"), "out trailing newline:", out.endswith("\n"))
sys.exit(0 if ok else 1)
