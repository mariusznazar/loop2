import pathlib
import re
import subprocess

M = "archetypeId: 'elementalMage'"
PLACES = [
    ("picture band", "camp.js", "archetypeId: member.archetypeId, gear"),
    ("card on Siedziba", "team-cards.js", "archetypeId: character.archetypeId, size"),
    ("header card", "character-screen.js", "archetypeId: character.archetypeId, size"),
    ("slots", "character-gear.js", "archetypeId: character.archetypeId, gear"),
    ("send tile", "send-card.js", "archetypeId: character.archetypeId, size"),
]
TESTS = [
    f"tests/view/{n}.test.mjs"
    for n in ("headquarters-screen", "character-screen", "send-card")
]
for label, name, old in PLACES:
    path = pathlib.Path("dist/browser/view") / name
    original = path.read_bytes()
    text = original.decode("utf-8")
    assert text.count(old) == 1, (name, text.count(old))
    new = M + old[old.index(",") :]
    path.write_bytes(text.replace(old, new).encode("utf-8"))
    try:
        run = subprocess.run(
            ["node", "--test", "--test-concurrency=2", "--test-reporter=tap", *TESTS],
            capture_output=True,
            encoding="utf-8",
        )
    finally:
        path.write_bytes(original)
    failed = re.findall(r"^not ok \d+ - (.*)$", run.stdout, re.M)
    mine = [f for f in failed if f.startswith("a craftsman stands")]
    print(f"{label} ({name}): exit {run.returncode}, failed {len(failed)}")
    for f in mine:
        print("    new test failed:", f)
    for line in re.findall(r"^\s+(?:error: )?'?(the picture band|the card|the header card|among the slots)\b.*$", run.stdout, re.M):
        print("    at:", line)
