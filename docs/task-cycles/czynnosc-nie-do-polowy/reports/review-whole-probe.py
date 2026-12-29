"""Scratch: which places the compiler reports, and whether the test sees a silent answer per place."""
import os, sys
sys.path.insert(0, os.path.abspath("tests/invariants"))
import loop2_invariant_support as support
import test_new_mechanic_entries as t
listed = t.listed_places()
def run(edits=()):
    copy = support.TreeCopy()
    try:
        for f, a, b in edits:
            p = copy.file(t.SIMULATION + f); s = support.read_text(p)
            assert s.count(a) >= 1, (f, a)
            open(p, "w", encoding="utf-8", newline="\n").write(s.replace(a, b, 1))
        code, out = t.type_check(copy)
        t.add_made_up_kinds(copy)
        _, out2 = t.type_check(copy)
        return code, out, t.places_of(copy, out2), out2
    finally:
        copy.remove()
if __name__ == "__main__":
    code, out, rep, out2 = run()
    print("listed", len(listed), "reported", len(rep))
    print("reported not listed", sorted(rep - set(listed)))
    print("listed not reported", sorted(set(listed) - rep))
    print(out2[:9000])
