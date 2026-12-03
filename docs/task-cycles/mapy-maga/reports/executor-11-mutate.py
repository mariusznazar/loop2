"""Break balance/progression.mjs one way at a time, run the new tests, and restore the file."""

import subprocess

PATH = "balance/progression.mjs"
TEST = "tests/balance/progression-feed.test.mjs"
MUTATIONS = {
    "density ignored": ("id === item && density > 0", "id === item"),
    "no closing fill": ("  fill(take.filter((entry) => !ownItems.includes(entry)));\n", ""),
    "fed attempts first": ("  const attempts = [nearest];\n", "  const attempts = [];\n"),
    "ranks not switched": (
        "  const skilled = { ...character, skills: skillsFor(program, practice) };",
        "  const skilled = character;",
    ),
    "seeds per map": (
        "state = manualRun({ ...ready, lastSeed: runs }, mapId, characterId);",
        "const own = (ready.seedsOf?.[mapId] ?? 0) + 1;\n    state = { ...manualRun({ ...ready, lastSeed: own }, mapId, characterId), seedsOf: { ...ready.seedsOf, [mapId]: own } };",
    ),
    "target not cut": ("count: Math.min(count, map.stockChest[item] ?? 0),", "count,"),
    "failed fill goes on": ("    } else if (!fill(feed.target)) break;", "    } else if (!fill(feed.target)) { runOf(candidate); candidateRuns += 1; }"),
    "own items not filtered by lack": ("      (chest[item] ?? 0) < count &&\n", ""),
    "fill is one run": ("    for (let made = 0; made < maxRuns && !holds(list); made += 1) runOf(feed);", "    if (!holds(list)) runOf(feed);"),
}

with open(PATH, "rb") as handle:
    original = handle.read()
try:
    for name, (old, new) in MUTATIONS.items():
        text = original.decode("utf-8")
        eol = "\r\n" if "\r\n" in text else "\n"
        old, new = old.replace("\n", eol), new.replace("\n", eol)
        assert text.count(old) == 1, name
        with open(PATH, "wb") as handle:
            handle.write(text.replace(old, new).encode("utf-8"))
        done = subprocess.run(
            ["node", "--test", "--test-reporter=tap", TEST],
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=120,
            check=False,
        )
        failed = [line for line in done.stdout.splitlines() if line.startswith("not ok")]
        print(f"{name}: exit {done.returncode}, {len(failed)} failing")
        for line in failed:
            print("    " + line[:150].encode("ascii", "replace").decode())
finally:
    with open(PATH, "wb") as handle:
        handle.write(original)
