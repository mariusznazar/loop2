"""Breaks of the reader made by the reviewer, on copies `old` (base tests) and `new` (head tests)."""
import os, re, subprocess
A = os.path.dirname(os.path.abspath(__file__))
F = lambda *v: ["carried-fields-%s" % x for x in v]
G = ["carried-version-groups"]
P = ("programsPassedOver", None)
C = [
 ("A pace lost in 33 alone", [('pace: BALANCE.paces.includes(field("pace"))', 'pace: version !== 33 && BALANCE.paces.includes(field("pace"))')],
  [('pace: (BALANCE.paces as readonly unknown[]).includes(field("pace"))', 'pace: version !== 33 && (BALANCE.paces as readonly unknown[]).includes(field("pace"))')], F(33), F(33) + G),
 ("B pickedPrograms (old versions alone, in no full document) lost", [('...assigned("pickedPrograms", "map"),', '')], [('...assigned("pickedPrograms", "map"),', '')], F(26, 30, 34), F(26, 30, 34)),
 ("C pickedPrograms lost in 30 alone", [('...assigned("pickedPrograms", "map"),', '...(version !== 30 && assigned("pickedPrograms", "map")),')], [('...assigned("pickedPrograms", "map"),', '...(version !== 30 && assigned("pickedPrograms", "map")),')], F(30), F(30) + G),
 ("D invisible threshold 40 written as arithmetic", [("version < MAGE_PASSES_OVER_FROM", "version < ANNOUNCED_MOVES_FROM - 7")], [("version < MAGE_PASSES_OVER_FROM", "version < MAGE_PASSES_OVER_FROM || version < ANNOUNCED_MOVES_FROM - 7")], F(39), G),
 ("E invisible threshold 40, version read again from the document", [("return carriedGame(game, version, nowMs, source);", "const answer = carriedGame(game, version, nowMs, source); if (integer(ownField(saved, \"version\")) < 40) answer.report.programsPassedOver = namesPassedOver(answer.state.programs); return answer;")],
  [("return carriedGame(game, version, nowMs, source);", "const answer = carriedGame(game, version, nowMs, source); if (integer(ownField(saved, \"version\")) < 40) answer.report.programsPassedOver = namesPassedOver(answer.state.programs); return answer;")], F(39), G),
 ("F new entry of LIST_SINCE, creatures 35", [("archetypes: 25,", "archetypes: 25, creatures: 35,")], [("archetypes: 25,", "archetypes: 25, creatures: 35,")], F(33), G),
 ("G pace lost below 40 written as arithmetic", [('pace: BALANCE.paces.includes(field("pace"))', 'pace: version >= ANNOUNCED_MOVES_FROM - 7 && BALANCE.paces.includes(field("pace"))')],
  [('pace: (BALANCE.paces as readonly unknown[]).includes(field("pace"))', 'pace: version >= ANNOUNCED_MOVES_FROM - 7 && (BALANCE.paces as readonly unknown[]).includes(field("pace"))')], F(33), F(33) + G),
]
for name, js, ts, old, new in C:
    print("##", name, flush=True)
    for k, files in (("old", old), ("new", new)):
        paths = {"%s/%s/dist/browser/sim/carried-save.js" % (A, k): js, "%s/%s/src/browser/sim/carried-save.ts" % (A, k): ts}
        keep = {p: open(p, encoding="utf-8", newline="").read() for p in paths}
        try:
            for p, edits in paths.items():
                t = keep[p]
                for a, b in edits:
                    assert t.count(a) == 1, (p, a, t.count(a))
                    t = t.replace(a, b)
                open(p, "w", encoding="utf-8", newline="").write(t)
            for f in files:
                r = subprocess.run(["node", "--test", "--test-reporter=tap", "tests/sim/%s.test.mjs" % f], cwd="%s/%s" % (A, k), capture_output=True, encoding="utf-8")
                errs = re.findall(r"error: (?:\|-\n((?:\s{4,}.*\n|\n)+?)\s*code:|'(.*)'|(.*))", r.stdout)
                msg = [" ".join(" ".join(e).split())[:300] for e in errs]
                print("  ", k, f, "exit", r.returncode, *["\n      " + m for m in msg if "subtest" not in m and "test failed" not in m], flush=True)
        finally:
            for p, t in keep.items():
                open(p, "w", encoding="utf-8", newline="").write(t)
