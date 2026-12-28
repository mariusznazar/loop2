PASS ff063972224147207b9c9c7a6bf18bd57ff1312a

# Review of the fix of the whole-change findings (caf00d7b..ff063972)

Blocking: 0. Minor: 2 remain from the findings file, 0 new. Out of scope: 0.

## The findings of the findings file

**Important 1, D-306 — fixed.** D-306 now lists „Dołóż do pieca” among the actions that take their targets from the backpack
and „Przekuj” among those that count as neither. All the `decision:` lines that quote the sentence follow it (the foundation check
compares them), and the comment of `rule-picks.ts` names „Przekuj”. The fix drops "so their targets take no note" from the
sentence. Nothing is lost by it: the sentence before it gives a note only at a target sought on the map or taken from the backpack,
and the next one says that a target of any other action stands with none. Tests hold both the note and its absence, at „Przekuj” now
too. Probe: without `feedFurnace` in the list, `furnace-pick.test.mjs` fails.

**Minor:**

| # | Result | Evidence |
| --- | --- | --- |
| 1 | fixed | each of the two mutations that drop `piece.kind === item` now fails `reforge.test.mjs` |
| 2 | fixed | the mutation that lets „Przekuj” give back any item now fails `reforge.test.mjs` |
| 3 | remains, for the return step | the reason holds: my finding named the return step as the place of it. D-622, edited here, belongs to the same list |
| 4 | fixed | a search for the old sentences in `tests`, `src` and `balance` finds none |
| 5 | fixed | a document with a lit furnace in the manual run and embers in the loop's run loads as it stands; the two rows left the list of the fields empty in every save, and `carried-fields.test.mjs` passes |
| 6 | fixed | the head comment of `furnace.ts` agrees with D-999 |
| 7 | fixed | `firstFire` counts a burning furnace and no embers; the trace shows its minutes on a map with a furnace alone; `trace.test.mjs` asserts both |
| 8 | fixed | D-622 has the sentence on the far strip |
| 9 | fixed | with the character set at 264, over the furnace, `scene-props.test.mjs` now fails |
| 10 | fixed | a refusal is asserted, not its words |
| 11 | remains | my finding asked for no change before the merge; I keep it as an observation |
| 12 | no longer open | `tests/browser/credits-window.test.mjs` opens the list in both layouts, by the fixer's report; I did not run it |

## What the fix itself broke

Nothing found. The new sentence of D-622 is held by a test: with the far strips counted among what may not stand over the
furnace, `scene-landscape.test.mjs` fails on the layout of „Zbocze — stary piec”. No code was written to pass a test, and no test was
weakened; the assertion of Minor 10 was loosened for the reason the finding gives. No other place still states what the fix altered.

## Declined to judge

none.

## Checks

| Command or method | Exit | Result |
| --- | --- | --- |
| `npm test -- <file>` for the 19 `*.test.mjs` files of the range and `tests/balance/engine.test.mjs` | 0 | all 20 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 | OK |
| six probes on a copy of the build and the tests, each one line changed | 1 each | each fails as it should; the four files pass unchanged |

Not run: the full gate, by the handoff; the browser tests; StrykerJS, since the fix changes only comments in `simulation`.

## Checks longer than 15 minutes

none.

## Reaches beyond the dispatch

`tests/view/layout-rules.mjs` and `scene-landscape.test.mjs`, outside the diff, for the new sentence of D-622.

## Working copies

A copy of `dist`, `tests`, `assets` and `balance` in `.runs/review-whole/`, removed.

## Unread material:

none.

## Searches not found or unclear:

none.
