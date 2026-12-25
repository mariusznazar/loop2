# Return step — report

Status: done. Compared range b4980988..dce3cfa3; own commits efdce788 and 6ae62548 (head 6ae625486703ffadf2b92ba681667753e2c1aa17), not pushed.

## What was corrected

- D-481 *Verification* (no mark): "the chronicle at the break of a shield" is named as unchecked again, with its "violates" example (N1 of the fix review).
- D-271 *Verification* (the entry keeps its mark `the cycle's`): "that the campfire behind the login card is dimmed with the rest of the picture" added to the unchecked part.
- `tests/sim/encounter-gear.test.mjs`: the line `decision:` of D-481 on the test that holds the missing event and record at a shield's break.
- `tests/sim/clothing.test.mjs`: the comment listed "an event of its break" among what the test catches; it now reads "one with no event of its break" (N2).

No new entry, no new number. No invariant, glossary term, environment fact or part of the map: the change adds no tracked product file, and the search by the names it adds found no other place that states the old behaviour.

## Where each settlement went

| Settlement | Place |
|---|---|
| Row 1, break of clothing | D-481, D-340 |
| Row 2, flinch at the hit | D-831 |
| Row 3, height of the end window on a phone | D-370 |
| Row 4, retry of the local start | comment in `tests/invariants/test_local_start_access.py`, no entry |
| Campfire behind the login card (To do 2) | D-271, `the cycle's`; README.md |
| Dust after the mage (To do 8) | `guidelines/styleguide-browser-view.md` |
| Step brought out from under the bar of tabs (To do 11) | D-536, `the cycle's` |
| Window never lower than heading, buttons and a line (the fix's choice) | D-370, `the cycle's` |
| Badge gap 4 px, haze bound 0.65, shortest answer 100 ms, sign shift of the leaping fox, value under its name on a phone, minus sign | the product's code and data, no entry |

For the request: the entries marked `the cycle's` are D-271, D-536 and D-370 (its new last two sentences, "Where that room is too low ... scrolls to its buttons" being the one the fix chose).

## Parts and their checks

| Part | Check |
|---|---|
| D-271: the campfire behind the login card is the scene's, dimmed with the picture | unchecked |
| D-340: one entry for each broken piece, its words and gender, no actor, its minute | `tests/view/chronicle-entries.test.mjs` |
| D-340: order of the slots, after what ended, before the next start and a death | `tests/view/chronicle-entries.test.mjs` |
| D-481: one event at a break of clothing | `tests/sim/clothing.test.mjs` |
| D-481: one entry at a break of clothing | `tests/view/chronicle-entries.test.mjs` (lines of D-340) |
| D-481: no event at a break of a shield, nothing of it in the record of a turn | `tests/sim/encounter-gear.test.mjs`, `tests/sim/shield.test.mjs` |
| D-481: no entry of the chronicle at a break of a shield | unchecked |
| D-831: the answer to a blow, a kick and a throw begins at the hit, the turn no longer | `tests/view/scene-fight-frame.test.mjs` |
| D-831: time from the threat, else shorter, else with the movement | `tests/view/scene-fight-plan.test.mjs`, `scene-fight-plan-changes.test.mjs`, `scene-fight-frame.test.mjs` |
| D-370: height in the computer layout | unchecked |
| D-370: height in the phone layout | `tests/view/end-window.test.mjs` (the declaration and the measured offsets, no real layout) |
| D-370: room too low for heading, buttons and a line | `tests/browser/end-window.test.mjs` |
| D-536: the later step's scroll under a bar of tabs; what the bar covers | `tests/view/tutorial-step.test.mjs`, `tutorial-step-place.test.mjs` |
| D-536: no bar in the computer layout; ranking of a first-visit step's scrolls under the bar | unchecked |
| D-379, D-311 | *Verification* only, no binding sentence changed |

D-379: the size of the gain of „Wprawne oko” stays named as unchecked. `character-skills.test.mjs` reads the preview (`preview.step`), and the draw of `skills.test.mjs` (0.71 to 0.74) does not tell an effect of 0.04 from 0.05 for certain. Read, not probed.

## For the request

- D-379 *Verification* no longer holds any count of spell trees: To do 16 asked to change "six" to "eight", and the sentence left with the `tests:` clause.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, also after the last edit.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- No test run: the two edits of test files are comment lines. The full gate was not run; CI runs it.

## Working copies

`.runs/return/` of the worktree (a search script, its output, two edit scripts) — removed.

## Unread material

The reports of executors 1 and 2 and the reviews were read; of the diff, the foundation, README and part of `src/` (up to the tutorial step), the rest through the reports. `guidelines/styleguide-browser-view.md` searched by words, not read whole. Of the decisions' skill, the files it sends to (`read.md`, `decide_entry.md`, `way_of_working.md`) were not read, the edits being of *Verification* alone.
