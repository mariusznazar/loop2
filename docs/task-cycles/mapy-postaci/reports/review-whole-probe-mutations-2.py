# Breaks one behaviour of the built view at a time and says whether the view tests see it. Prints ASCII only.
import pathlib, re, subprocess
V = pathlib.Path("dist/browser/view")
T = ["maps-who", "strip-lines", "region-strips", "region-strip-layer", "catalog-lines", "map-catalog",
     "maps-screen", "maps-scroll", "maps-record", "send-card", "map-page"]
PICK = "const picked = pickAfter(state, wanted);"
OPENS = "const picked = viewerId !== null && onPage === null && pickAfter(state, wanted) !== wanted ? %s : pickAfter(state, wanted);"
M = [
    ("bar of a region shows the team's share", "strip-lines.js", r"share: [^\n]*",
     "share: total === 0 ? 0 : (100 * ids.filter((id) => solved.has(id)).length) / total,"),
    ("tab counter of Krainy and Postep take the character", "map-catalog.js", r"\} = stripLines\(solvedMaps, \"computer\", archetypes\)",
     '} = (viewer => { const l = stripLines(solvedMaps, "computer", archetypes); return viewer ? { counters: { krainy: null, postep: "x" } } : l; })(globalThis.__viewer)'),
    ("counter of Co daje carries the character's name", "catalog-lines.js", r"return `\$\{countText\(reach", "return `${owner(context)}${countText(reach"),
]
for name, f, a, b in M:
    p = V / f
    o = p.read_bytes()
    s, n = re.subn(a, lambda _: b, o.decode("utf-8"))
    assert n == 1, (name, n)
    p.write_bytes(s.encode("utf-8"))
    try:
        r = subprocess.run(["node", "--test", "--test-concurrency=2"] + [f"tests/view/{t}.test.mjs" for t in T],
                           capture_output=True)
        out = r.stdout.decode("utf-8")
        print("exit", r.returncode, re.findall(r"(pass \d+|fail \d+)", out)[-2:], "|", name, flush=True)
    finally:
        p.write_bytes(o)
