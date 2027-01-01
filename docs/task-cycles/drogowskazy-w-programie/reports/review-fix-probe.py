# Run from a built tree of the fix head: breaks one place of the built game at a time, names the tests that fail, restores it.
import re, subprocess
OLD = '{ actions: ["walkToCamp"], conditions: [] }'
S, V = "tests/sim/", "tests/view/"
SIGN = [S + "journey-signposts.test.mjs"]
DATA = [S + "data.test.mjs"]
PICK = [V + "rule-pick-view.test.mjs"]
ALL = SIGN + DATA + PICK + [S + "carried-journey.test.mjs", S + "journey-opening.test.mjs", S + "land-bounds.test.mjs", V + "journey-signposts.test.mjs"]
CASES = [
 ("0 unbroken", "sim/wander.js", r"^", "", ALL),
 ("1a carry, old lessons", "sim/carried-save.js", r"withJourneyLessons\(completed, solvedMaps\)", f"withJourneyLessons(completed, solvedMaps, {OLD})", [S + "carried-journey.test.mjs"]),
 ("1b reset, old lessons", "sim/reset-scope.js", r"withJourneyLessons\(newUnderstanding\(\), solvedMaps\)", f"withJourneyLessons(newUnderstanding(), solvedMaps, {OLD})", [S + "journey-opening.test.mjs"]),
 ("2 distance reads the farthest", "sim/program.js", r'(case "campDistanceBelow":).*?(case "farthestBelow":)', r"\1 \2", SIGN),
 ("3a farthest first 11", "sim/data/conditions.js", r"(farthestBelow: \{.*?defaultValue: )10", r"\g<1>11", DATA),
 ("3b farthest max 300", "sim/data/conditions.js", r"(farthestBelow: \{.*?max: )200", r"\g<1>300", DATA),
 ("3c distance first 11", "sim/data/conditions.js", r"(campDistanceBelow: \{.*?defaultValue: )10", r"\g<1>11", DATA),
 ("4a land pick off", "view/rule-panel-edits.js", r'kind === "inLand"', "false", PICK),
 ("4b direction pick off", "view/rule-panel-edits.js", r'action\.kind === "wander"', "false", PICK),
 ("4c field without direction", "view/program-editor.js", r'action\.kind === "wander" && action\.away', "false", PICK),
 ("5 no farther tile unrevealed", "sim/wander.js", r"unrevealed\.length > 0", "true", SIGN),
 ("7 first and third land", "sim/rule-conditions.js", r"slice\(index \+ 1\)", "slice(index - 1)", SIGN),
 ("8 list as a land", "sim/surroundings.js", r'typeof value !== "string"', "false", SIGN),
 ("9 no step after a reset", "view/rule-picks.js", r" && !held\.away", "", [V + "journey-signposts.test.mjs"]),
 ("6 group condition always met", "sim/surroundings.js", r'(return "world" in at \? )journeyStanding\(at\)\.land', r'\1"forest"', SIGN),
]
for name, path, pattern, new, tests in CASES:
    path = "dist/browser/" + path
    with open(path, encoding="utf-8", newline="") as f: text = f.read()
    broken, n = re.subn(pattern, new, text, count=1, flags=re.S)
    assert n == 1, name
    try:
        with open(path, "w", encoding="utf-8", newline="") as f: f.write(broken)
        r = subprocess.run(["node", "--test", "--test-concurrency=2", "--test-reporter=tap", *tests], capture_output=True, text=True, encoding="utf-8")
        bad = re.findall(r"^not ok \d+ - (.*)$", r.stdout, re.M)
        ran = re.findall(r"^# tests (\d+)", r.stdout, re.M)
        print(name, "| exit", r.returncode, "| tests", ran, "|", "; ".join(b[:90] for b in bad) or "none fails", flush=True)
    finally:
        with open(path, "w", encoding="utf-8", newline="") as f: f.write(text)
