# Report 2 of the executor of slice 14: the places outside the Change that the slice made stale

## Status

**done.**

## Commit

- `215ba013` docs: the Verification of D-121 and D-456, and the comment of the program reference's item list.

Base of this step: `62741d73`. Head: `215ba013`. Nothing pushed, no request opened. The tree is clean.

## Files changed outside the slice's Change

- `foundations/decisions.md`: the *Verification* of D-121 and of D-456 only. No binding sentence, *Rationale*, *Rejected* or *Origin* changed (checked with `git diff -U0`: every removed or added line lies in a *Verification* field).
- `tests/invariants/test_program_world_reference.py`: the comment at lines 86–88 only. The list `ITEM_IDS` and the check are unchanged.

## What the Verification now says

**D-121** (the reveals):
- *tests:* now also holds "the first gathered berry, stick, fibre and herb bringing the dried berry, the firewood, the torch and the poultice, in the data and in the game minute of each discovery". Held by `tests/sim/data.test.mjs` (the revealing-event table) and `tests/sim/discovery.test.mjs` (the rows of the discovery). Words only, no test names.
- Still unheld: what reveals the mushroom and the herb by a tile that holds them (no map holds them yet; the next slice puts them on the maps); what reveals the knives, the spear, the clothing, the shield and the loot (later slices).
- The pair of examples keeps only the unheld parts: the complies example loses the torch (now held); the violates example (stone knife, fur tunic) is unheld and stays.

**D-456** (the places):
- *tests:* now also holds the poultice fitting a pocket beside the bandage, and the whole list of the places of the items the data hold now (the dried berry, the mushroom, the firewood, the torch and the herb fit no slot). Held by `tests/sim/gear-state.test.mjs` (the exhaustive list of items per slot), `tests/sim/gear-wear.test.mjs` (the targets of „Załóż”) and `tests/sim/catalog-food-fire.test.mjs` (the herb has no property of a slot; the poultice fits a pocket).
- Still unheld: the places of the items of later slices (the knives, the spear, the clothing, the shield). The exhaustive list in `gear-state.test.mjs` covers the current data; each later slice that adds an item extends it.
- The pair: the complies example keeps the tunic on „Tułów”; the poultice complies line is dropped (its place is now held); the violates line (a torch or a mushroom on a slot) is dropped, since the exhaustive list holds it.

**Not changed:** D-478's *Verification*, as the handoff says (still true). D-444 is met once the maps hold the mushroom and the herb (next slice).

## The comment in `test_program_world_reference.py`

The old comment said the identifiers were "those of the items of the data, those of the resources and the bandage". That was already untrue at the base: the list never held stone, rope or club. The check reads only this list (line 427, `value not in ITEM_IDS`). The comment now says the list is a subset written out for the checks, names its five items, and says that items the data add are in no check until the list names them. The list and the check are unchanged, as the handoff asks.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| The changed test file | `npm test -- tests/invariants/test_program_world_reference.py` | 0 | `Ran 3 tests … OK` |

The foundation check ran after both edits and before the commit; the test file ran after the comment edit. No other test was touched by this step.

## Unread material

- `.the-way/elements/decisions/skill/SKILL.md`: read whole. `read.md` and `decide_entry.md`: read whole.
- `.the-way/elements/decisions/template.md`: read the parts on *Verification* (lines 40–60, 83–95, 130, 135–160, 190–232, 268–300). Not read: the rest, including the section "Where it goes" and the template's "Recovered decisions".
- `.the-way/elements/common/way_of_working.md` (212 lines) and `.the-way/elements/common/rules.md` (95 lines): **not read**. The skill says to follow `way_of_working.md`; I followed the decision skill's own steps and the *Verification* rules only. The step-4 procedure of `way_of_working.md` is not applied.
- `.the-way/elements/decisions/projected.md` and `elements/common/projected_mode.md`: not read; the mode is not projected.
- `foundations/decisions.md` for D-478 and D-444: not re-read in this step (read in step 1).
- `foundations/invariants.md`: not read. I did not search it for invariants whose *Derives from* names D-121 or D-456.

## Searches not found or unclear

- I did not search `foundations/invariants.md` for a *Derives from* naming D-121 or D-456. The edit changes no binding sentence, so the rule of step 4.4 (invariants derived from a changed sentence) should not apply; the foundation check reports no error, which is the only evidence I have for that.
- The rule that a *tests:* clause names no path or test name: I wrote words only. Whether the clause should name the two test files as places is not settled by my reading of the template.
- Whether the poultice's equip into a pocket (complies example dropped) is held by a test of the equip act itself: not searched; I dropped the example on the basis of the fit test.

## Working copies

- None left. Two temporary logs (`.runs/fc-h2.log`, `.runs/pwr-h2.log`) were written to the root of `.runs/` and removed by their full paths. The `.runs/executor-14/` directory was already removed after step 1 and was not recreated.
