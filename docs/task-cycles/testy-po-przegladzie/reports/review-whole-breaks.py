"""Break one place of the code at a time in a copy of the tree and see which changed test fails.

usage: python review-whole-breaks.py <directory of the copy, built, with its dependencies>
Each case: name, file, text, new text, test file, which occurrence of the text (all where None).
"""
import os, re, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8")
os.chdir(sys.argv[1])
S, V = "src/browser/sim/", "src/browser/view/"
SAVE, TEAM, PROG = ("tests/sim/carried-%s.test.mjs" % n for n in ("save", "team", "programs"))
CASES = [
    ("owner without former names", S + "carried-closing.ts", 'formerIdentifier("archetypes", archetype, source)', 'formerIdentifier("archetypes", archetype)', SAVE, None),
    ("owner: the last kept", S + "carried-closing.ts", "places.find((at)", "[...places].reverse().find((at)", SAVE, None),
    ("understanding lists without former names", S + "carried-save.ts", "LIST_CATALOGUES[key], entry, source)", "LIST_CATALOGUES[key], entry)", SAVE, None),
    ("solved maps without former names", S + "carried-save.ts", 'formerIdentifier("maps", entry, source)', 'formerIdentifier("maps", entry)', SAVE, None),
    ("camp items without former names", S + "carried-save.ts", 'formerIdentifier("items", key, source)', 'formerIdentifier("items", key)', SAVE, None),
    ("practice without former names", S + "carried-outings.ts", 'formerIdentifier("skills", key, source)', 'formerIdentifier("skills", key)', SAVE, None),
    ("branches without former names", S + "carried-team.ts", 'formerIdentifier("branches", key, source)', 'formerIdentifier("branches", key)', SAVE, None),
    ("connectives without former names", S + "carried-programs.ts", 'formerIdentifier("connectives", connective, reading.source)', 'formerIdentifier("connectives", connective)', SAVE, None),
    ("targets without former names", S + "carried-programs.ts", "TARGET_CATALOGUES[field], id, source)", "TARGET_CATALOGUES[field], id)", SAVE, None),
    ("gear of a lost one without former names", S + "carried-team.ts", 'ownField(ownField(raw, "gearPieces"), slot),\n      source,', 'ownField(ownField(raw, "gearPieces"), slot),', TEAM, 1),
    ("a piece of another kind dropped", S + "carried-team.ts", "if (spare && !(piled && kept)) read.pile.pieces.push(spare);", "", TEAM, None),
    ("a gone position read as an item", S + "carried-programs.ts", "`gone ${thing.gone}`", "`${thing.gone}`", PROG, None),
    ("a carried game without its mark", V + "app.ts", 'sentences: opened.sentences },\n        afterRefusedLoad: true,', 'sentences: opened.sentences },\n        afterRefusedLoad: false,', "tests/view/page-saved-game.test.mjs", None),
    ("closing a sentence moves no focus", V + "page-places.ts", "if (screen !== null) focusContainer(screen);", "void focusContainer;", "tests/view/page-carried-save.test.mjs", None),
    ("the closed sentence moves focus to a hidden screen", V + "page-places.ts", ':scope > [tabindex="-1"]:not([hidden])', ':scope > [tabindex="-1"]', "tests/view/page-carried-save.test.mjs", None),
    ("text fades in jumps", "src/browser/run-screen.css", "    animation-timing-function: ease-in;", "    animation-timing-function: steps(4);", "tests/view/body-row-motion.test.mjs", None),
    ("text moves by its margin", "src/browser/run-screen.css", "@keyframes body-blow-text-fade {\n  to {", "@keyframes body-blow-text-fade {\n  to {\n    margin-top: 4px;", "tests/view/body-row-motion.test.mjs", None),
    ("step gets no zone", V + "tutorial-layer.tsx", "return { elements, windows, clear };", "return { elements, windows, clear: clear.slice(0, 0) };", "tests/view/tutorial-campfire-editing.test.mjs", None),
    ("threads: no cap", "balance/threads.mjs", "fits, DEFAULT_THREADS_CAP)", "fits)", "tests/balance/threads.test.mjs", None),
    ("threads: cap of 9", "balance/threads.mjs", "DEFAULT_THREADS_CAP = 8", "DEFAULT_THREADS_CAP = 9", "tests/balance/threads.test.mjs", None),
    ("threads: memory not read", "balance/cli.mjs", "freeBytes: freemem(),", "freeBytes: 100 * 1024 ** 3,", "tests/balance/threads.test.mjs", None),
]
# The long sweep of carried-save alone takes minutes, so of that file only the tests the change adds or alters run.
ONLY = {SAVE: ["--test-name-pattern=of two characters of one number|a full document whose|practice that waits"]}
def run(test):
    r = subprocess.run(["node", "--test", "--test-concurrency=2", "--test-reporter=spec", *ONLY.get(test, []), test], capture_output=True, text=True, encoding="utf-8", errors="replace")
    out = r.stdout
    failed = sorted(set(re.findall(r"^\s*✖ (.*?) \(\d", out, re.M)))
    return r.returncode, (re.findall(r"ℹ pass (\d+)", out) or ["?"])[0], failed
def build():
    return subprocess.run(["node", "scripts/build.mjs"], capture_output=True, text=True, encoding="utf-8", errors="replace")
print("baseline build", build().returncode)
for test in dict.fromkeys(case[4] for case in CASES):
    print("baseline", test, run(test), flush=True)
for name, path, old, new, test, at in CASES:
    data = open(path, "rb").read()
    text = data.decode().replace("\r\n", "\n")
    n = text.count(old)
    if not n:
        print("NOT FOUND", name); continue
    if at is None:
        changed = text.replace(old, new)
    else:
        parts = text.split(old)
        changed = old.join(parts[:at + 1]) + new + old.join(parts[at + 1:])
    try:
        open(path, "wb").write(changed.encode())
        b = build()
        code, passed, failed = run(test)
    finally:
        open(path, "wb").write(data)
    print(f"{'CAUGHT' if code else 'SURVIVED'} | {name} ({n} place) | build {b.returncode} | {[f[:110] for f in failed][:4]}", flush=True)
build()
