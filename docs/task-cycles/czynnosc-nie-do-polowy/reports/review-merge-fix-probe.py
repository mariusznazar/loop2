"""Run the fixed test itself: as it stands; with the old rows; with one bad condition row; and with
`takenBy` silenced in the copy as in review-merge-probe.py. Run from the worktree's root."""
import io
import os
import sys
import tempfile
import unittest

ROOT = os.getcwd()
sys.path.insert(0, os.path.join(ROOT, "tests", "invariants"))
tempfile.tempdir = os.path.join(ROOT, ".runs", "review-merge")
import test_new_mechanic_entries as t

ADDED, ADD = t.ADDED, t.add_made_up_kinds
OLD = 'label: "P", description: "P.", group: "fire", status: "P", icon: "sun", iconTitle: "Sun icon"'
HEAD = 'function takenBy(action: CampAction, skills: Character["skills"]): ItemId[] {\n'
CAST = "(ACTIONS[action.kind] as ActionDef).needsInBackpack;"
END = "        ...(tool === undefined ? [] : [tool]),\n      ];\n    }\n"


def go(name):
    out = io.StringIO()
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(t.NewMechanicEntries)
    result = unittest.TextTestRunner(stream=out).run(suite)
    print(name, "->", "PASSES" if result.wasSuccessful() else "FAILS")
    for case, trace in result.failures + result.errors:
        print("   ", str(case)[-90:].replace("\n", " "), "|", trace.strip().splitlines()[-1][:200])


def silenced(copy):
    path = copy.file("src/browser/sim/waited-things.ts")
    text = t.support.read_text(path)
    assert text.count(HEAD) == text.count(CAST) == text.count(END) == 1
    text = text.replace(CAST, "needsInBackpack;").replace(END, END + "    default:\n      return [];\n")
    text = text.replace(HEAD, HEAD + "  const { needsInBackpack }: ActionDef = ACTIONS[action.kind];\n")
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    code, out = t.type_check(copy)
    assert code == 0, out
    ADD(copy)


go("as it stands")
t.ADDED = tuple((n, o, t.rows(t.ACTIONS, OLD) if n == "data/actions.ts" else a) for n, o, a in ADDED)
go("old action rows")
t.ADDED = tuple((n, o, a.replace("place: 99", "") if n == "data/conditions.ts" else a) for n, o, a in ADDED)
go("condition rows with no place")
t.ADDED = ADDED
t.add_made_up_kinds = silenced
go("takenBy silenced")
