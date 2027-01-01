# Breaks one place of the built game at a time and names the test files that notice; the place is put back after.
import subprocess, sys
D = "dist/browser/"
COND = ["tests/sim/data.test.mjs","tests/sim/rule-pick-data.test.mjs","tests/sim/new-condition.test.mjs","tests/sim/conditions.test.mjs","tests/sim/journey-signposts.test.mjs","tests/sim/journey-opening.test.mjs","tests/sim/program-closed-lists.test.mjs","tests/view/journey-signposts.test.mjs","tests/view/rule-picks.test.mjs","tests/view/program-editor.test.mjs","tests/view/rule-pick-view.test.mjs"]
VIEW = ["tests/view/journey-signposts.test.mjs","tests/view/rule-picks.test.mjs","tests/view/program-editor.test.mjs","tests/view/rule-pick-view.test.mjs","tests/view/rule-sentence.test.mjs","tests/view/now-lines.test.mjs"]
OLD = '{ actions: ["walkToCamp"], conditions: [] }'
import re, os
def sub(text, pattern, new):
    out, n = re.subn(pattern, new, text, count=1, flags=re.S)
    assert n == 1, pattern
    return out
CASES = [
 ("none", "sim/wander.js", r"^", "", sorted(set(COND+VIEW+["tests/sim/carried-journey.test.mjs","tests/sim/reset-scope.test.mjs"]))),
 ("carry teaches the camp walk alone", "sim/carried-save.js", r"withJourneyLessons\(completed, solvedMaps\)", f"withJourneyLessons(completed, solvedMaps, {OLD})", ["tests/sim/carried-journey.test.mjs","tests/sim/carried-save.test.mjs","tests/sim/completed-understanding.test.mjs","tests/sim/carried-versions.test.mjs"]),
 ("reset keeps the camp walk alone", "sim/reset-scope.js", r"withJourneyLessons\(newUnderstanding\(\), solvedMaps\)", f"withJourneyLessons(newUnderstanding(), solvedMaps, {OLD})", ["tests/sim/reset-scope.test.mjs","tests/sim/journey-opening.test.mjs"]),
 ("farthest default 11", "sim/data/conditions.js", r"(farthestBelow: \{.*?defaultValue: )10", r"\g<1>11", COND),
 ("farthest max 300", "sim/data/conditions.js", r"(farthestBelow: \{.*?max: )200", r"\g<1>300", COND),
 ("distance default 11", "sim/data/conditions.js", r"(campDistanceBelow: \{.*?defaultValue: )10", r"\g<1>11", COND),
 ("step 2 closed also for a held direction", "view/rule-picks.js", r"!journeysOpen\(state\.solvedMaps\) && !held\.away", "!journeysOpen(state.solvedMaps)", VIEW),
 ("field of the action without the direction", "view/program-editor.js", r'action\.kind === "wander" && action\.away', "false", VIEW),
 ("pick of the land does nothing", "view/rule-panel-edits.js", r'kind === "inLand"', "false", VIEW),
 ("pick of the direction does nothing", "view/rule-panel-edits.js", r'action\.kind === "wander"', "false", VIEW),
]
for name, path, pattern, new, tests in CASES:
    tests = [t for t in tests if os.path.exists(t)]
    with open(D+path, encoding="utf-8", newline="") as f: text = f.read()
    try:
        with open(D+path, "w", encoding="utf-8", newline="") as f: f.write(sub(text, pattern, new))
        r = subprocess.run(["node","--test","--test-concurrency=2","--test-reporter=tap",*tests],capture_output=True,text=True,encoding="utf-8")
        bad = re.findall(r"^\s*not ok \d+ - (.*)$", r.stdout, re.M)
        print(name, "| exit", r.returncode, "|", "; ".join(b[:110] for b in bad) or "NOBODY NOTICES", flush=True)
    finally:
        with open(D+path, "w", encoding="utf-8", newline="") as f: f.write(text)
