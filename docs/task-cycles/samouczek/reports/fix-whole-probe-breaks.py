"""Breaks the code once for each new case, runs its test file, and restores the file by git."""

import re
import subprocess
import sys

BREAKS = {
    "m1-order": (
        "src/browser/view/program-panel.tsx",
        r'"campfire",\s+"copyChange",',
        '"copyChange",\n  "campfire",',
        "tests/view/hints-program-panel.test.mjs",
    ),
    "m2-app": (
        "src/browser/view/app.ts",
        r"if \(shown\.kind === \"game\"\) shown\.view\.restoreHints\(\);",
        "void shown;",
        "tests/view/account-screen.test.mjs",
    ),
    "m2-view": (
        "src/browser/view/game-view.ts",
        r"take\(\{ state: restoreHints\(store\.get\(\)\), events: \[\] \}\),",
        "take({ state: ((f) => store.get())(restoreHints), events: [] }),",
        "tests/view/account-screen.test.mjs",
    ),
    "m3-craft": (
        "src/browser/sim/data/hints.ts",
        r'"craftCampfire",',
        "",
        "tests/view/hints-program-panel.test.mjs",
    ),
    "m3-feed": (
        "src/browser/sim/data/hints.ts",
        r',\s*"feedCampfire"',
        "",
        "tests/view/hints-program-panel.test.mjs",
    ),
    "m6-describedby": (
        "src/browser/view/controls/react-button.tsx",
        r"aria-describedby=\{describedBy\}",
        'data-unused={describedBy === "" ? "" : undefined}',
        "tests/view/shared-controls.test.mjs",
    ),
}


def main(name: str) -> None:
    path, pattern, new, test = BREAKS[name]
    with open(path, encoding="utf-8", newline="") as file:
        text = file.read()
    broken, count = re.subn(pattern, lambda _: new, text, count=1)
    assert count == 1, name
    with open(path, "w", encoding="utf-8", newline="") as file:
        file.write(broken)
    try:
        run = subprocess.run(
            f"npm test -- {test}",
            shell=True,
            capture_output=True,
            timeout=580,
            check=False,
        )
        with open(f".runs/fix-whole/break-{name}.log", "wb") as log:
            log.write(run.stdout + run.stderr)
        print(name, "exit", run.returncode)
    finally:
        subprocess.run(["git", "checkout", "--", path], check=True)


for each in sys.argv[1:]:
    main(each)
