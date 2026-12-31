"""List each `decision:` quote of the tests that its entry of the merged foundation does not hold."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parents[4]
norm = lambda s: " ".join(s.split())
text = (root / "foundations/decisions.md").read_text(encoding="utf-8")
entries = {m[1]: norm(m[0]) for m in re.finditer(r"^### (D-\d+) .*?(?=^##+ |\Z)", text, re.M | re.S)}
n = bad = 0
for f in sorted((root / "tests").rglob("*")):
    if f.suffix not in (".mjs", ".py") or not f.is_file(): continue
    for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        m = re.match(r'\s*(?://|#)\s*decision:\s*(D-\d+)\s+"(.*)"\s*$', line)
        if not m: continue
        n += 1
        if norm(m[2]) not in entries.get(m[1], ""):
            bad += 1
            print(f.relative_to(root).as_posix(), i, m[1], ascii(m[2][:110]))
print("quotes", n, "bad", bad, "entries", len(entries))
