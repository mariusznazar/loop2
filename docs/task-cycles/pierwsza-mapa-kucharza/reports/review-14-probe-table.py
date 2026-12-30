p = "src/browser/view/tile-table.tsx"
s = open(p, encoding="utf-8", newline="").read()
old = "{[...(row.fed === null ? [] : [row.fed]), ...row.fire].map("
assert old in s
open(p, "w", encoding="utf-8", newline="").write(s.replace(old, "{row.fire.map("))
