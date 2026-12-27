# Slice 17 — the view's tests take the new names, second part

**Status:** done

## Files and commit

Commit `adb67bab` — test: :white_check_mark: write the editor tests with the new names of the conditions

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/program-editor.test.mjs` | 32 | 32 |
| `tests/view/rule-editor.test.mjs` | 4 | 4 |
| `tests/view/item-at-least-editor.test.mjs` | 96 | 73 |
| `tests/view/gear-editor.test.mjs` | 10 | 10 |
| `tests/view/gear-rule-panel.test.mjs` | 5 | 5 |

The worktree is clean after the commit. Nothing was pushed.

## Checks

Each test file ran alone through `python ../../heavy/heavy.py -- npm test -- <file>`.

| Command (file) | Exit | Result |
| --- | --- | --- |
| `tests/view/rule-editor.test.mjs` | 0 | 51 of 51 pass |
| `tests/view/item-at-least-editor.test.mjs` | 0 | 9 of 9 pass |
| `tests/view/gear-editor.test.mjs` | 0 | 10 of 10 pass |
| `tests/view/gear-rule-panel.test.mjs` | 0 | 4 of 4 pass |
| `tests/view/program-editor.test.mjs` | 1 | 60 pass, 1 fails, the one the slice's *Goal* leaves failing |
| `prettier --check` on the five files | 0 | clean |
| `eslint` on the five files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | not 0 | 50 errors, none in a file of this slice |

- The failing test is „the conditions of the pick stand in four named groups, in the order of D-290”. Its only difference is the extra cell „Mam co najmniej” in „Plecak”, which the pick shows until Slice 19. It was not run on the base: the slice's *Goal* announces it.
- The foundation check showed 65 errors before my edits, 15 of them in the five files of this slice. The 50 left are in files outside the slice.
- Not run: the full suite and `tests/quality`, by the limits of the handoff and of the method.

## Own-work check

Requirement: „what a test checks does not get weaker”. The risk is in the rewritten `item-at-least-editor.test.mjs` and in the walk over every kind.

- The same nine cases stand, each on `itemBelow` with `opposite: true`, and pass.
- The clamp below the minimum is still checked, now as „-7” held at 0 with no commit.
- The walk of `program-editor.test.mjs` chose items and numbers for `itemAtLeast`; it now chooses them for `itemBelow` in both directions. That the second direction is reached I verified by reading the loop, not by counting the programs it builds.
- The failing test fails for the expected reason alone, as above.

## Behaviour a user sees

The change alters none: it edits tests only, so there is no walk.

## Choices

| Choice | Way rejected | Cost if wrong |
| --- | --- | --- |
| The case „a switch between …” now checks that a change of direction keeps the item and the number (D-306), and that a fresh pick of „Zapas” after another kind starts in „poniżej” with 8 | Keep only a fresh condition on each pick: there is no second kind to pick any more | One test case to rewrite |
| The walk and the Plecak case of `item-at-least-editor.test.mjs` filter `itemAtLeast` out by its value; Slice 19 may drop the two filters and their comments once the data no longer hold it | Leave both failing until Slice 19: the section leaves out `itemAtLeast` and keeps only the whole-pick list failing | Two filters left as dead code |
| A second `decision:` line of D-290 on the pick test, for „Czas do możliwej napaści” last in „Inne” | The first sentence alone, which does not name it | None beyond the line |
| Test titles that name a condition with its direction („Zapas poniżej”, „Tu leży mniej niż” in a sentence or a kind switch) stay; titles that named an old name, or named a pick cell with its direction, changed | Rewrite every title | Wording of titles only |
| `item-at-least-editor.test.mjs` keeps its file name, as the section names it | Rename it | A name that speaks of the old condition |

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-288, D-289 and D-306, to quote sentences that stand (D-306 for the direction switch).
- `src/browser/sim/data/conditions.ts`, `src/browser/view/condition-edits.ts`, `src/browser/view/rule-sentence.ts`, part of `src/browser/view/rule-picks.ts`: the names, the direction and the order of the cells.

## Working copies

`.runs/executor-17/` held two edit scripts and the test logs. It was removed.

## Other places that state what changed

none: the change alters only what the tests of this slice state.

## Unread material

none

## Searches not found or unclear

none
