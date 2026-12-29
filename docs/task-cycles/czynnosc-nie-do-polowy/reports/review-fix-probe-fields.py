"""Do an action with an item or a resource and no row of targets compile, as the guideline says?"""
import importlib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
probe = importlib.import_module("review-whole-probe")
t = probe.t
bare = 'minutes: 40, addsToBackpack: "none", question: "Co?"'
kinds = (("probeItem", "; item: ItemId", bare), ("probeResource", "; resource: ResourceId", bare))
t.ADDED = (
    ("types.ts", "export type Action =\n", t.shapes(kinds)),
    ("data/actions.ts", "export const ACTIONS = {\n", t.rows(kinds, t.ACTION_ROW)),
)
_, _, rep, out = probe.run()
print(sorted(rep)); print(out[:2500])
