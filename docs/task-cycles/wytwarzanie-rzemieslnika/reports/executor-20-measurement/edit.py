import sys
path = "tests/sim/reference-programs.mjs"
text = open(path, encoding="utf-8", newline="").read()
def sub(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)
if sys.argv[1] == "dress":
    sub("function stoneCarrier({ bandages = 0 } = {}) {", "function stoneCarrier() {")
    sub('      ...(bandages > 0 ? (a note in the author's backlog) : []),\n    ],\n    bring: (a note in the author's backlog),', '      ["bandage", 3],\n    ],\n    bring: (a note in the author's backlog),')
    sub("      ...(bandages > 0 ? [dressingBelow(90)] : []),\n", "      dressingBelow(90),\n")
    sub("export const slopeBandages = stoneCarrier({ bandages: 3 });", "export const slopeBandages = stoneCarrier();")
if sys.argv[1] == "stick":
    sub('    bring: (a note in the author's backlog),\n    groups: [\n      { name: "Jedzenie"', '    bring: [\n      ["stone", 15],\n      ["stick", 1],\n    ],\n    groups: [\n      { name: "Jedzenie"')
    sub('          [itemBelow("stone", 10), gather("stone")],\n          [always, explore],\n          [itemBelow("berry", 5), walkTo("berry")],\n          [itemBelow("stone", 10), walkTo("stone")],', '          [itemBelow("stone", 10), gather("stone")],\n          [itemBelow("stick", 1), gather("stick")],\n          [always, explore],\n          [itemBelow("berry", 5), walkTo("berry")],\n          [itemBelow("stone", 10), walkTo("stone")],')
open(path, "w", encoding="utf-8", newline="").write(text)
if sys.argv[1] in ("nostick", "notake"):
    text = open(path, encoding="utf-8", newline="").read()
    old = 'export const forestClearcut2Bandages = program({\n  take: [\n    ["berry", 8],\n    ["stick", 2],\n  ],\n'
    new = 'export const forestClearcut2Bandages = program({\n  take: [\n    ["berry", 8],\n  ],\n' if sys.argv[1] == "nostick" else 'export const forestClearcut2Bandages = program({\n'
    assert text.count(old) == 1
    open(path, "w", encoding="utf-8", newline="").write(text.replace(old, new))
if sys.argv[1] == "make3":
    text = open(path, encoding="utf-8", newline="").read()
    old = '  name: "Opatrunki",\n  when: itemBelow("bandage", 1),\n  rules: [\n    [always, craft("bandage")],'
    assert text.count(old) == 1
    open(path, "w", encoding="utf-8", newline="").write(text.replace(old, old.replace('itemBelow("bandage", 1)', 'itemBelow("bandage", 3)')))
if sys.argv[1] in ("take1", "take2"):
    text = open(path, encoding="utf-8", newline="").read()
    old = '      ["stick", 2],\n      ["bandage", 3],\n'
    assert text.count(old) == 1
    open(path, "w", encoding="utf-8", newline="").write(text.replace(old, old.replace("3]", sys.argv[1][-1] + "]")))
