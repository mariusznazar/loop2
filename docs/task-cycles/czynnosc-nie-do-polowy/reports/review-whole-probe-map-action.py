"""Scratch: only one made-up action of the map (fixed minutes, no gathering), given every entry of the
map it is asked for; which listed places still ask for it. Then silent answers in single places."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib; probe = importlib.import_module("review-whole-probe")
t, support = probe.t, probe.support
full_a, full_c, full_added = t.ACTIONS, t.CONDITIONS, t.ADDED
t.ADDED = (
    ("types.ts", "export type Action =\n", t.shapes(full_a[:1])),
    ("data/actions.ts", "export const ACTIONS = {\n", t.rows(full_a[:1], t.ACTION_ROW)),
)
code, out, rep, out2 = probe.run()
listed = set(probe.listed)
print("ONLY A MAP ACTION: asks", sorted(rep & listed))
print("silent though listed", sorted(listed - rep))
t.ADDED = full_added
SIL = [
 ("landing.ts", "    case \"craftCampfire\":\n    case \"lightCampfire\":\n    case \"flintCampfire\":\n    case \"lanternCampfire\":\n    case \"dismantleCampfire\":\n    case \"lightItem\":\n    case \"flintItem\":\n    case \"feedCampfire\":\n      return campfireUse(state, action, skills);\n", "    default:\n      return campfireUse(state, action as CampfireUse, skills);\n", "landUse"),
 ("camp-pick.ts", "      return cookingRefusalAt(store, character, action);\n  }", "      return cookingRefusalAt(store, character, action);\n    default:\n      return null;\n  }", "refusalOf"),
 ("camp-pick.ts", "const READ_BY_CONDITION: Record<\n  CampCondition[\"kind\"],\n  keyof CampPickReads | null\n>", "const READ_BY_CONDITION: Record<\n  string,\n  keyof CampPickReads | null\n>", "READ_BY_CONDITION"),
 ("program-check.ts", "shown(kind satisfies never)} is not on the closed list`,\n      );\n  }\n}\n\n", "shown(kind)} is not on the closed list`,\n      );\n  }\n}\n\n", "first satisfies"),
]
for f, a, b, name in SIL:
    code, out, rep, _ = probe.run([(f, a, b)])
    print(name, "unchanged copy exit", code, "| missing now:", sorted(listed - rep))
