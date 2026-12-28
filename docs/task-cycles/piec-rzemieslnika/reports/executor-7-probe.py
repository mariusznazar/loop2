p = "src/browser/sim/data/icon-credits.ts"
s = open(p, encoding="utf-8", newline="").read()
old = "export const CONTENT_ICON_CREDITS = {\n"
assert s.count(old) == 1
new = old + '  broadsword: {\n    author: "Lorc",\n    sourceUrl: "https://game-icons.net/1x1/lorc/broadsword.html",\n    changes: CHANGES,\n  },\n'
open(p, "w", encoding="utf-8", newline="").write(s.replace(old, new))
