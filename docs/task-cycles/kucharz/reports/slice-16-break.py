import os
import pathlib
import subprocess
import sys

F = pathlib.Path("src/browser/sim/saved-game.ts")
BREAKS = {
    "version37": (
        "if (version !== SAVED_GAME_VERSION) return",
        "if (version !== SAVED_GAME_VERSION && version !== 37) return",
        "tests/sim/saved-game.test.mjs",
        "37",
    ),
    "wear": (
        "if (wear >= wearLimit({ kind, numbers })) refuse();",
        "if (wear > wearLimit({ kind, numbers })) refuse();",
        "tests/sim/saved-game-pieces.test.mjs",
        "lantern",
    ),
    "number": (
        "  const given = fields(read.numbers, names);\n  const numbers = {} as Piece[\"numbers\"];\n  for (const name of names) {\n",
        "  const given = plainObject(read.numbers) as Record<string, unknown>;\n  const numbers = {} as Piece[\"numbers\"];\n  for (const name of names) {\n    if (kind === \"lantern\" && given[name] === undefined) continue;\n",
        "tests/sim/saved-game-pieces.test.mjs",
        "lantern",
    ),
    "energy": (
        "  energy: (value) => {\n    fields(value, [\"kind\"]);\n",
        "  energy: () => {\n",
        "tests/sim/saved-game-camp.test.mjs",
        "camp",
    ),
}
original = F.read_bytes()
env = dict(os.environ, NODE_OPTIONS="--max-old-space-size=2048")
for name, (old, new, test, _) in BREAKS.items():
    text = original.decode("utf-8").replace("\r\n", "\n")
    assert text.count(old) == 1, name
    try:
        F.write_bytes(text.replace(old, new).encode("utf-8"))
        with open(f".runs/executor-16/break-{name}.log", "wb") as log:
            code = subprocess.call(
                ["npm.cmd", "test", "--", test], stdout=log, stderr=log, env=env
            )
        print(name, test, "exit", code, flush=True)
    finally:
        F.write_bytes(original)
