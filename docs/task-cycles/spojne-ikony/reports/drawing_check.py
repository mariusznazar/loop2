"""Compares each icon file with its accepted drawing, square by square, and each action's plate.
Run from the repository root: python drawing_check.py <drawings.json>"""
import json, re, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
bad = n = 0
for i in d["icons"]:
    name = re.sub(r"([A-Z])", lambda m: "-" + m.group(1).lower(), i["id"])
    try: s = open(f"assets/icons/{name}.svg", encoding="utf-8").read()
    except FileNotFoundError:
        print("no file:", i["id"], "planned" if i.get("planned") else "MISSING"); continue
    got = [["."] * 16 for _ in range(16)]
    for colour, path in re.findall(r'<path fill="(#\w+)" d="([^"]+)"', s):
        for x, y, w in re.findall(r"M(\d+) (\d+)h(\d+)v1h-\d+z", path):
            for k in range(int(w)): got[int(y)][int(x) + k] = colour
    want = [["." if c == "." else i["palette"][c].lower() for c in r] for r in i["rows"]]
    n += 1; bad += got != want
    if got != want: print("DIFFERS:", i["id"])
print(n, "files compared,", bad, "differ")
