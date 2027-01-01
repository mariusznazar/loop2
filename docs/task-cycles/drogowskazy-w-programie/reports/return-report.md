# Return report: drogowskazy-w-programie

Status: done. Head `ab3fbf2192fc018cbd06360ada41c43c5d440abf`, pushed. `origin/main` had not moved past the merged state.

## What the step changed (one commit, `ab3fbf219`)

No binding sentence changed, so no entry takes a new mark.

- `foundations/decisions.md`, *Verification* only:
  - D-375: unchecked that „Dalej od obozu” draws among equally good tiles.
  - D-443: added the unchecked part that the chronicle and „Teraz” write the direction of „Wędruj”.
  - D-1577: unchecked that the mark stands at such a rule in a journey and in a map run themselves.
- Lines `decision:` added where a test already held a sentence without one: `tests/sim/journey-signposts.test.mjs` (D-375, D-1575, D-1576, D-1579), `tests/sim/camp-walk.test.mjs` (D-1575), `tests/sim/carried-journey.test.mjs` (D-1575).

## Comparison with the code

- Compared: the entries the change writes or changes, those the task names, those found by a search for the new names and words, the invariants near them (walk, program, understanding, rule state), the glossary terms "journey" and "land", and the part map. Nothing else states as current what the change altered.
- The badge over the mage's head writes „Wędruj” alone for both directions. This agrees with D-320 (the direction is no target) and D-443 (which names the rule, the chronicle and „Teraz”); nothing was changed.
- Environment facts: none (the change rests on no outside source). Glossary: none. Part map: no change, every new file falls under an existing part. Invariants: none, neither the task nor a decision sets a rule for one.

## Where each settlement went

| Row | Place |
|---|---|
| projected "By what does a program steer a journey?" | D-1575 (with the third condition) |
| 1 | D-443 (not D-306, which stands at its word limit) |
| 2 | D-1576 |
| 3 | D-1577 (not D-305) |
| 4 | D-118 |
| 5 | D-375 |
| 6 | D-118 and D-548 |
| 7 | D-988 |
| 8 | D-1578 (not D-376) |
| 9 | D-1579 |
| the cycle's: place of the three conditions in the pick | D-290 |

## Parts and their checks

"Test" means a test with a line `decision:` for that entry.

- D-1575
  - actions of a game map on a journey, „Idź” to the camp, „Wędruj” anywhere or farther: tests (journey-signposts)
  - the three conditions in a rule and in a rule group: test (journey-signposts)
  - turning back is no state of a journey: unchecked
  - on a game map: „Idź” to the camp not feasible (camp-walk), farther goes anywhere, the two distances never met, „Jestem w” met on a map of that land: tests (journey-signposts)
  - each map of a land names the land by that word: test (land-bounds)
  - given at the solving of „Las — głębiej” (journey-signposts) and at the load where already solved (carried-journey): tests
- D-1576: one land, no opposite direction: tests (journey-signposts)
- D-1577
  - two different lands required at once never hold together; no mark for a condition of a journey as such: test (journey-signposts, the fault function)
  - the mark standing at the rule in a journey and in a map run: unchecked
  - the explanation, the first pair, group and rule: tests (view and sim journey-signposts)
- D-1578: range, step, first number, no unit: tests (data, journey-signposts); what it reads, never met without a camp: tests (journey-signposts)
- D-1579: the farthest distance of the journey under way, staying met on the way back: tests; numbers, directions, unit and game maps as D-1578: tests (data, journey-signposts)
- D-443 (added sentences)
  - the second step of „Wędruj”, also for a held direction after a reset: tests (view journey-signposts)
  - how the rule writes it: test; how the chronicle and „Teraz” write it: unchecked
- D-375 (added sentences): a step farther, unrevealed first: tests; draw among equals: unchecked; on a game map as „Gdziekolwiek”: test
- D-118 (added sentences): enter and stay as „Idź — obóz”, no announcement at a load or a reset: tests (journey-opening, carried-journey, journey-signposts)
- D-548 (added sentence): test (carried-journey)
- D-988 (added sentence): test (view journey-signposts)
- D-290 (added sentence): test (view journey-signposts)
- Parts whose invariant the change took away: none

## Checks

- `foundation_check.py`: 0 errors. Prettier and ESLint on the three changed test files: clean.
- CI on `ab3fbf219`, run https://github.com/mariusznazar/loop2/actions/runs/53158121749: success (parts 1-4 and tests-manual).
- The added lines are comments, so no test was run locally in this step.
- Working copies of this step are removed.

## Unread material

- The change, `git diff origin/main...HEAD`: not read again as a whole in this step; I wrote it, and read in this step only the parts of code and tests that a comparison or a check needed.
- The decisions the task names and those compared: the binding sentences and the fields, not *Rationale* or *Rejected*. Entries my word search hit outside that list were seen as a short excerpt around the first hit.
- `.the-way/elements/decisions/skill/SKILL.md` was read whole; `read.md` and `decide_entry.md` beside it and `elements/common/way_of_working.md` not read in this step. Of `elements/decisions/template.md`, the section "Verification" only.
- `foundations/environment_facts.md`: not opened. Of `invariants.md`, `glossary.md` and `part_map.md`, only the entries and lines the searches reached.

## Searches not found or unclear

none
