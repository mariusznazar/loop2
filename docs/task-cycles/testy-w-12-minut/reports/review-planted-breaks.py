"""The reviewer's breaks of the reader: each built once, then the old and the new journey test on it.

usage: python review-planted-breaks.py <worktree of the head, built, with node_modules> <result directory>
       [<name of a break>...]
"""

import os
import shutil
import subprocess
import sys
import time

BASE = "0b3b7d76ac4961565c9df1e25c9db88b503f5a52"
OUT, SAV = "src/browser/sim/carried-outings.ts", "src/browser/sim/carried-save.ts"
P = "(globalThis as { planted?: number }).planted"
SET = "  return carriedGame(game, version, nowMs, source);\n"
TRAVEL = "): CarriedTravel {\n  return {\n"
FAR = '    farthest: orNothing(() => count(ownField(journey, "farthest"))) ?? 0,\n'
SUM = "      practice[skill] = addedUpTo(practice[skill] ?? 0, amount);\n"
BREAKS = {
    # A document the reader cannot read whole under one version.
    "whole-throws-54": (
        OUT,
        TRAVEL,
        f'): CarriedTravel {{\n  if ({P} === 54 && journey !== undefined) throw new Error("planted");\n'
        "  return {\n",
    ),
    # Lost from a middle version up.
    "farthest-lost-from-54": (
        OUT,
        FAR,
        FAR.replace(
            'ownField(journey, "farthest")',
            f'{P}! >= 54 ? undefined : ownField(journey, "farthest")',
        ),
    ),
    # Shows only without a later place of the field `gear.*`, which is taken out beside others.
    "later-pocket-absent-53": (
        OUT,
        FAR,
        f"    farthest: (orNothing(() => count(ownField(journey, \"farthest\"))) ?? 0) + ({P} === 53 && "
        'ownField(ownField(ownField(journey, "character"), "gear"), "pocket1") === undefined ? 1 : 0),\n',
    ),
    "nothing": None,
}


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


results = os.path.abspath(sys.argv[2])
os.makedirs(results, exist_ok=True)
os.chdir(sys.argv[1])
shutil.rmtree("tests/simold", ignore_errors=True)
shutil.copytree("tests/sim", "tests/simold")
old = subprocess.run(
    ["git", "show", f"{BASE}:tests/sim/carried-fields-fixture.mjs"], capture_output=True, check=True
)
with open("tests/simold/carried-fields-fixture.mjs", "wb") as handle:
    handle.write(old.stdout)
for name in sys.argv[3:] or BREAKS:
    subprocess.run(["git", "checkout", "-q", "--", "src"], check=True)
    if BREAKS[name]:
        path, before, after = BREAKS[name]
        once(path, before, after)
        once(SAV, SET, f"  {P} = version;\n" + SET)
    built = subprocess.run(
        ["node", "scripts/build.mjs"], capture_output=True, text=True, encoding="utf-8"
    )
    if built.returncode:
        print(name, built.stdout, built.stderr, flush=True)
        continue
    for which in ("sim", "simold"):
        if which == "simold" and not BREAKS[name]:
            continue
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
        write(f"{results}/{name}.{which}.txt", done.stdout + done.stderr)
        print(name, which, done.returncode, f"{time.monotonic() - started:.0f} s", flush=True)
subprocess.run(["git", "checkout", "-q", "--", "src"], check=True)
shutil.rmtree("tests/simold")
