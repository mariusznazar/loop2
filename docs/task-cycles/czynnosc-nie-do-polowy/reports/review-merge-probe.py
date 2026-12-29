"""Compare the compiler's errors for the test's made-up action rows with those for rows that hold
every field an ActionDef requires after the merge. Run from the worktree's root."""
import os
import re
import sys
import tempfile

ROOT = os.getcwd()
sys.path.insert(0, os.path.join(ROOT, "tests", "invariants"))
tempfile.tempdir = os.path.join(ROOT, ".runs", "review-merge")
import test_new_mechanic_entries as t

BROKEN = t.ACTION_ROW
FIXED = 'label: "P", description: "P.", group: "fire", status: "P", icon: "campfire", plate: "fire"'


def run(row):
    copy = t.support.TreeCopy()
    try:
        t.ADDED = tuple(
            (n, o, t.rows(t.ACTIONS, row) if n == "data/actions.ts" else a) for n, o, a in t.ADDED
        )
        t.add_made_up_kinds(copy)
        _code, out = t.type_check(copy)
        return t.places_of(copy, out), out
    finally:
        copy.remove()


def lines(out):
    return {x for x in out.splitlines() if "error TS" in x}


a, out_a = run(BROKEN)
b, out_b = run(FIXED)
places = set(t.listed_places())
print("listed", len(places))
for name, got, out in (("as in the test", a, out_a), ("complete rows", b, out_b)):
    print(name, "errors", len(re.findall(r"error TS", out)), "missing places", sorted(places - got))
print("places reported only with the test's rows:", sorted(a - b))
print("only with the test's rows:")
for x in sorted(lines(out_a) - lines(out_b)):
    print("  ", x[:330])
print("only with complete rows:")
for x in sorted(lines(out_b) - lines(out_a)):
    print("  ", x[:330])

# The guard's own purpose: a listed place that later gets a branch for the rest must be missed by the
# compiler. `takenBy` gets one, in two spellings of its read of the action's row.
CAST = """      const tool =
        backpackToolKind(action.kind) ??
        (ACTIONS[action.kind] as ActionDef).needsInBackpack;
"""
HEAD = "function takenBy(action: CampAction, skills: Character[\"skills\"]): ItemId[] {\n"
BEFORE = "  const { needsInBackpack }: ActionDef = ACTIONS[action.kind];\n"
ANNOTATED = """      const tool = backpackToolKind(action.kind) ?? needsInBackpack;
"""
END = """        ...(tool === undefined ? [] : [tool]),
      ];
    }
"""
real_add = t.add_made_up_kinds


def silenced(read):
    def add(copy):
        path = copy.file("src/browser/sim/waited-things.ts")
        text = t.support.read_text(path)
        assert text.count(CAST) == 1 and text.count(END) == 1
        assert text.count(HEAD) == 1
        if read is ANNOTATED:
            text = text.replace(HEAD, HEAD + BEFORE)
        text = text.replace(CAST, read).replace(END, END + "    default:\n      return [];\n")
        with open(path, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        code, out = t.type_check(copy)
        assert code == 0, out
        real_add(copy)

    return add


for spelling, read in (("cast", CAST), ("annotated before the switch, as putsIn does", ANNOTATED)):
    for rows_name, row in (("as in the test", BROKEN), ("complete rows", FIXED)):
        t.add_made_up_kinds = silenced(read)
        got, _out = run(row)
        missed = sorted(places - got)
        print(f"takenBy with a default, {spelling}, {rows_name}: the test",
              f"FAILS on {missed}" if missed else "PASSES (the silence goes unseen)")
