# Breaks one behaviour of the built view at a time and says whether the view tests see it. Prints ASCII only.
import pathlib, re, subprocess
V = pathlib.Path("dist/browser/view")
T = ["maps-who", "strip-lines", "region-strips", "region-strip-layer", "catalog-lines", "map-catalog",
     "maps-screen", "maps-scroll", "maps-record", "send-card", "map-page"]
PICK = "const picked = pickAfter(state, wanted);"
OPENS = "const picked = viewerId !== null && onPage === null && pickAfter(state, wanted) !== wanted ? %s : pickAfter(state, wanted);"
M = [
    ("control: opening map ignores the character", "strip-lines.js", r"if \(next !== undefined\)", "if (false)"),
    ("change of pick keeps old strip places", "maps-screen.js", r"stripPlaces\.clear\(\);", ""),
    ("strip not remounted at a change of pick", "region-strips.js", r'viewer\?\.id \?\? "team"', '"x"'),
    ("card falls back to the team's old pick", "card-pick.js", re.escape(PICK), OPENS % "pickAfter(state, teamPick)"),
    ("card stays empty where the character takes no pick", "card-pick.js", re.escape(PICK), OPENS % "null"),
    ("region counter of Postep counts the team, unnamed", "catalog-lines.js",
     re.escape("${owner(context)}${solvedCount(context, all)} z"), "${all.filter((id) => context.solved.has(id)).length} z"),
    ("no fallback opening place for a character", "strip-lines.js", r"if \(next !== undefined\)\s*return next\.id;",
     "return next === undefined ? null : next.id;"),
    ("bar of a region shows the team's share", "strip-lines.js", r"share: [^\n]*",
     "share: total === 0 ? 0 : Math.round((ids.filter((id) => solved.has(id)).length / total) * 100),"),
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
