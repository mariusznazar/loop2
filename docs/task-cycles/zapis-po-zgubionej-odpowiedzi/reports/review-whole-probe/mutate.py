import subprocess, sys, pathlib
root = pathlib.Path(sys.argv[1])
out = open(sys.argv[2], "w", encoding="utf-8")
V = root / "src/browser/view"
S, A, F, T = V/"game-saver.ts", V/"app.ts", V/"save-failures.ts", V/"state-store.ts"
cases = [
 ("mark kept after own save", S, "    confirmed(held.revision);\n", "    revision = held.revision; unanswered = [];\n"),
 ("list not emptied at saved", S, "      confirmed(outcome.revision);\n", "      revision = outcome.revision; marked = false;\n"),
 ("only last two remembered", S, "unanswered = [...unanswered, saveTimeMs];", "unanswered = [...unanswered.slice(-1), saveTimeMs];"),
 ("401 of the fetch as failed", S, 'kind: noSession ? "signed-out" : "failed"', 'kind: noSession ? "failed" : "failed"'),
 ("known refusal stays on list", S, 'if (outcome.kind !== "failed") unanswered = unanswered.slice(0, -1);', ""),
 ("own save ends the sentence", S, "    if (!sendAwaited()) sendNow(purpose);", "    failures.saved(); if (!sendAwaited()) sendNow(purpose);"),
 ("logout decided by comparison", S, "    if (!sendAwaited()) sendNow(purpose);", '    if (purpose === "logout") { inFlight = false; finish({ kind: "saved" }); return; }\n    if (!sendAwaited()) sendNow(purpose);'),
 ("first save time repeated", S, "const saveTimeMs = options.moment();", "const saveTimeMs = unanswered[0] ?? options.moment();"),
 ("listener error not caught", F, "      try {\n        listener();\n      } catch (error) {", "      listener();\n      try {\n      } catch (error) {"),
 ("keep forgets the list", T, "unansweredSaves: saver.unansweredSaves(),", "unansweredSaves: [],"),
 ("memory carried into another account", A, "  memory.kept = null;\n  void loadGame(page, named);", "  (globalThis as any).leak = memory.kept?.unansweredSaves;\n  memory.kept = null;\n  void loadGame(page, named);"),
 ("error on the answer does not settle", S, "    if (inFlight) settled({ kind: \"failed\" }, purpose);", ""),
]
tests = ["game-saver","own-save-page","page-restore","state-store"]
def rd(p): return p.read_bytes().decode("utf-8")
def wr(p, s): p.write_bytes(s.encode("utf-8"))
for name, path, old, new in cases:
    src, asrc = rd(path), rd(A)
    assert src.count(old) == 1, name
    wr(path, src.replace(old, new))
    if "another account" in name:
        wr(A, rd(A).replace("unansweredSaves: start.unansweredSaves ?? [],", "unansweredSaves: start.unansweredSaves ?? (globalThis as any).leak ?? [],"))
    try:
        b = subprocess.run("npm run build", cwd=root, shell=True, capture_output=True, text=True, encoding="utf-8")
        if b.returncode:
            out.write(f"{name}: BUILD FAILED {b.stdout[-600:]}\n"); out.flush(); continue
        r = subprocess.run(["node","--test",*[f"tests/view/{t}.test.mjs" for t in tests]], cwd=root, capture_output=True, text=True, encoding="utf-8")
        bad = sorted({l.strip()[2:110] for l in r.stdout.splitlines() if l.strip().startswith("\u2716") and "failing" not in l})
        out.write(f"{name}: exit {r.returncode}; {len(bad)} failing: {bad[:2]}\n"); out.flush()
    finally:
        wr(path, src); wr(A, asrc)
