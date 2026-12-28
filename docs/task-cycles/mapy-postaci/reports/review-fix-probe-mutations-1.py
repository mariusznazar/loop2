# Breaks the built view of the copy, one behaviour at a time, and runs tests/view/maps-who.test.mjs. ASCII output.
import ctypes, pathlib, re, subprocess, time
V = pathlib.Path("dist/browser/view")
class Mem(ctypes.Structure):
    _fields_ = [("n", ctypes.c_ulong), ("load", ctypes.c_ulong)] + [(k, ctypes.c_ulonglong) for k in ("tp", "ap", "tpf", "apf", "tv", "av", "ext")]
def free():
    m = Mem(); m.n = ctypes.sizeof(m); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)); return min(m.ap, m.apf) / 2**30
def tests():
    while free() < 5: time.sleep(5)
    r = subprocess.run(["node", "--test", "--test-concurrency=2", "tests/view/maps-who.test.mjs"], capture_output=True)
    out = r.stdout.decode("utf-8")
    failed = sorted(set(re.findall(r"^\s*(?:not ok \d+ - |\S+ )(.{40})[^\n]*\(\d", out.split("failing tests")[-1], re.M))) if r.returncode else []
    return r.returncode, re.findall(r"(?:pass|fail) \d+", out)[-2:], [f.encode("ascii", "replace").decode() for f in failed]
PICK = "const picked = pickAfter(state, wanted);"
A = "const picked = viewerId !== null && onPage === null && pickAfter(state, wanted) !== wanted ? pickAfter(state, teamPick) : pickAfter(state, wanted);"
B = "const picked = viewerId !== null && pickAfter(state, viewerId) !== viewerId ? null : pickAfter(state, wanted);"
M = [
    ("card falls back to the team's old pick", "card-pick.js", re.escape(PICK), A),
    ("card stays empty on every pass", "card-pick.js", re.escape(PICK), B),
    ("places kept at a change of pick", "maps-screen.js", r"stripPlaces\.clear\(\);", ""),
    ("places kept only at the return to the team", "maps-screen.js", r"stripPlaces\.clear\(\);", "if (next !== null) stripPlaces.clear();"),
    ("places cleared also when the pick does not change", "maps-screen.js", r"if \(next === shownViewer\)\s*return;", ""),
    ("strip not remounted at a change of pick", "region-strips.js", r'viewer\?\.id \?\? "team"', '"x"'),
    ("no fallback opening place", "strip-lines.js", r"if \(next !== undefined\)\s*return next\.id;", "return next === undefined ? null : next.id;"),
    ("rows of others go last in Postep", "map-catalog.js", r"region\.rows\.map", "[...region.rows].sort((a, b) => (a.byOther ? 1 : 0) - (b.byOther ? 1 : 0)).map"),
    ("own completion read otherwise on the strip", "region-strips.js", 'solved: "Rozwi\u0105zana"', 'solved: "x"'),
    ("own completion read otherwise in the list", "map-catalog.js", '"\u25cf", "Rozwi\u0105zana"', '"\u25cf", "x"'),
    ("bar of the team", "strip-lines.js", r"share: [^\n]*", "share: total === 0 ? 0 : (100 * ids.filter((id) => solved.has(id)).length) / total,"),
    ("region counter of Postep of the team", "catalog-lines.js", re.escape("${owner(context)}${solvedCount(context, all)} z"), "${all.filter((id) => context.solved.has(id)).length} z"),
    ("tab counters follow the character", "map-catalog.js", r'\} = stripLines\(solvedMaps, "computer", archetypes\)',
     '} = (v => { const l = stripLines(solvedMaps, "computer", archetypes); return v ? { counters: { krainy: null, postep: "x" } } : l; })(globalThis.__viewer)'),
    ("Co daje counter named", "catalog-lines.js", r"return `\$\{countText\(reach", "return `${owner(context)}${countText(reach"),
]
p = V / "map-catalog.js"
s = p.read_text("utf-8"); assert s.count("const viewer = who") == 1
p.write_bytes(s.replace("const viewer = who", "const viewer = globalThis.__viewer = who").encode("utf-8"))
print("unbroken", *tests(), flush=True)
for name, f, a, b in M:
    if b is None: continue
    p = V / f; o = p.read_bytes(); s, n = re.subn(a, lambda _: b, o.decode("utf-8"))
    if n != 1: print("NOT APPLIED", n, name, flush=True); continue
    p.write_bytes(s.encode("utf-8"))
    try: print("exit", *tests(), "|", name, flush=True)
    finally: p.write_bytes(o)
