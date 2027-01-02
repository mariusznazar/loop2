"""Plant one break of the reader at a time and run the old and the new test on the same build.

usage: python breaks.py <tree of the base commit> <name of a break>...
"""

import os
import shutil
import subprocess
import sys
import time

ROOT = "the task's worktree"
P = "(globalThis as { planted?: number }).planted"
OUT, CLO, SAV = (f"src/browser/sim/carried-{n}.ts" for n in ("outings", "closing", "save"))
FAR = '    farthest: orNothing(() => count(ownField(journey, "farthest"))) ?? 0,\n'
FARTHEST = '(orNothing(() => count(ownField(journey, "farthest"))) ?? 0)'
PRA = '    ...practiceOf(ownField(journey, "practice"), source),\n'
COPY = 'copyOf(ownField(run, "copy"), programs, source)'
LOST = "  if (copy && copy.program === undefined)\n"
TRAVEL = "): CarriedTravel {\n  return {\n"
FATE = "  const fate = runFate(journey);\n"
PIECES = 'ownField(ownField(journey, "character"), "backpackPieces")'
BREAKS = {
    "1-lost-from-53": (
        OUT,
        FAR,
        FAR.replace(
            'ownField(journey, "farthest")',
            f'{P}! >= 53 ? undefined : ownField(journey, "farthest")',
        ),
    ),
    "2-lost-only-53": (
        OUT,
        PRA,
        PRA.replace(
            'ownField(journey, "practice")',
            f'{P} === 53 ? undefined : ownField(journey, "practice")',
        ),
    ),
    "3-lost-only-57": (
        OUT,
        COPY,
        f'copyOf(from === "journey" && {P} === 57 ? undefined : ownField(run, "copy"), programs, source)',
    ),
    "4-throws-only-54": (
        OUT,
        TRAVEL,
        f'): CarriedTravel {{\n  if ({P} === 54 && {PIECES} === undefined) throw new Error("planted");\n  return {{\n',
    ),
    "5-absent-only-52": (OUT, FAR, FAR.replace("?? 0", f"?? ({P} === 52 ? 7 : 0)")),
    "6-second-practice-55": (
        OUT,
        FAR,
        f"    farthest: {FARTHEST} + ({P} === 55 && "
        'ownField(ownField(journey, "practice"), "cooking") === undefined ? 1 : 0),\n',
    ),
    "7-death-doc-56": (
        CLO,
        FATE,
        f'  const fate = {P} === 56 && ownField(journey, "death") != null && '
        'ownField(journey, "deathSettlement") === undefined ? "unreadable" : runFate(journey);\n',
    ),
    "8-second-function-51": (
        OUT,
        LOST,
        f'  if (copy && from === "journey" && {P} === 51 && ((ownField(ownField(run, "copy"), "functions")'
        ' ?? []) as object[]).slice(1).some((each) => ownField(each, "name") === undefined))'
        " copy.program = undefined;\n" + LOST,
    ),
    "9-new-look-53": (
        OUT,
        FAR,
        f"    farthest: {FARTHEST} + ({P} === 53 && "
        'ownField(journey, "seed") === undefined ? 1 : 0),\n',
    ),
}
BREAKS["10-whole-throws-54"] = (  # the reviewer's break
    OUT,
    TRAVEL,
    f'): CarriedTravel {{\n  if ({P} === 54 && journey !== undefined) throw new Error("planted");\n  return {{\n',
)
SET = "  return carriedGame(game, version, nowMs, source);\n"


def read(path):
    with open(path, encoding="utf-8", newline="") as handle:
        return handle.read()


def write(path, text):
    with open(path, "w", encoding="utf-8", newline="") as handle:
        handle.write(text)


def once(path, old, new):
    text = read(path)
    assert text.count(old) == 1, (path, old, text.count(old))
    write(path, text.replace(old, new))


def restore():
    subprocess.run(["git", "checkout", "-q", "--", "src"], check=True)


os.chdir(sys.argv[1])
shutil.rmtree("tests/simnew", ignore_errors=True)
shutil.copytree(f"{ROOT}/tests/sim", "tests/simnew")
for name in sys.argv[2:]:
    restore()
    path, old, new = BREAKS[name]
    once(path, old, new)
    once(SAV, SET, f"  {P} = version;\n" + SET)
    built = subprocess.run(
        ["node", "scripts/build.mjs"], capture_output=True, text=True, encoding="utf-8"
    )
    if built.returncode:
        print(name, built.stdout, built.stderr)
        continue
    for which in ("simnew", "sim"):
        started = time.monotonic()
        done = subprocess.run(
            [
                "node",
                "--test",
                "--test-name-pattern=^a journey is read alike",
                f"tests/{which}/carried-version-groups.test.mjs",
            ],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        write(
            f"{ROOT}/.runs/author/results/{name}.{which}.txt",
            f"exit {done.returncode} {time.monotonic() - started:.1f} s\n"
            + done.stdout
            + done.stderr,
        )
        print(name, which, done.returncode, f"{time.monotonic() - started:.1f}", flush=True)
restore()
