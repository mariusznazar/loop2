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
    ("own maps first in Co daje", "catalog-lines.js", r"(?s)\.\.\.found\.filter\(\(holding\) => context\.solved.*?!context\.solved\.has\(holding\.id\)\),",
     "...found.filter((holding) => context.solved.has(holding.id) && !solvedByOther(context.viewer, true, holding.id)), ...found.filter((holding) => !(context.solved.has(holding.id) && !solvedByOther(context.viewer, true, holding.id))),"),
    ("own maps first in Postep", "catalog-lines.js", r"\.map\(\(id\) => mapRow\(context, id\)\),",
     ".map((id) => mapRow(context, id)).sort((a, b) => (a.byOther ? 1 : 0) - (b.byOther ? 1 : 0)),"),
]
p = V / "map-catalog.js"
s = p.read_text("utf-8"); 
p.write_bytes(s.replace("const viewer = who", "const viewer = globalThis.__viewer = who").encode("utf-8"))
print("unbroken", *tests(), flush=True)
for name, f, a, b in M:
    if b is None: continue
    p = V / f; o = p.read_bytes(); s, n = re.subn(a, lambda _: b, o.decode("utf-8"))
    if n != 1: print("NOT APPLIED", n, name, flush=True); continue
    p.write_bytes(s.encode("utf-8"))
    try: print("exit", *tests(), "|", name, flush=True)
    finally: p.write_bytes(o)
