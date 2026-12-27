# Executor report — slice 5: quotations in the simulation's tests, second part

**Status:** done

## Files changed and commit

Commit `c3b8c8ac` — `test: :white_check_mark: quote the reworded decisions on conditions in the simulation tests, second part`. 10 files, 23 lines added, 23 removed; not pushed; worktree clean.

| File | +/- |
| --- | --- |
| `tests/balance/craftsman-start.test.mjs` | 2/2 |
| `tests/sim/action-targets.test.mjs` | 4/4 |
| `tests/sim/craftsman-run.test.mjs` | 4/4 |
| `tests/sim/extraction.test.mjs` | 1/1 |
| `tests/sim/gear-combat-wear.test.mjs` | 3/3 |
| `tests/sim/gear-combat.test.mjs` | 1/1 |
| `tests/sim/gear-state.test.mjs` | 4/4 |
| `tests/sim/held-items.test.mjs` | 1/1 |
| `tests/sim/judging.test.mjs` | 1/1 |
| `tests/sim/spells-actions.test.mjs` | 2/2 |

Quotations now follow D-175, D-289, D-459, D-455 and D-305 as they stand. Comments, test titles and two assertion-message labels were renamed. No assertion expectation and no input changed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1 before the change (93 errors) and exit 1 after (79 errors). It names none of the files of this slice. The 14 removed errors are exactly the ones in these files. The remaining errors are in test files of later slices.
- `npx --no-install prettier --check` on the changed files: exit 0.
- Each through the shared queue, `python ../../heavy/heavy.py -- npm test -- <file>`, one after another in the background, all exit 0 with 0 failed (133 tests in all):
  - `tests/balance/craftsman-start.test.mjs` (2)
  - `tests/sim/craftsman-run.test.mjs` (5)
  - `tests/sim/judging.test.mjs` (22)
  - `tests/sim/spells-actions.test.mjs` (13)
  - `tests/sim/gear-combat-wear.test.mjs` (10)
  - `tests/sim/gear-combat.test.mjs` (10)
  - `tests/sim/gear-state.test.mjs` (13)
  - `tests/sim/held-items.test.mjs` (11)
  - `tests/sim/extraction.test.mjs` (22)
  - `tests/sim/action-targets.test.mjs` (25)
- Not run: the full suite (the cycle's own run or CI). No new test was written, so there is no failing-first run.
- No command ran longer than 15 minutes.

## Own-work check

Requirement most likely to be missed: "no assertion and no input changes", together with "titles and comments take the new name", including names broken across lines. Checks:

- The added non-comment lines of the diff are four test titles and two label keys (`"Tu leży on a rule"`, `"Tu leży on a group"` in `tests/sim/action-targets.test.mjs`). The keys only appear in assertion messages.
- A search of the changed files for the old names (`„Puste`, `„Tu leży mniej`, `„Mam co`, `„Zostało`, `„Z dala`, `„Przeciwnik ma`, `„Napaść możliwa`), also across a comment line break, printed no match. That search command then failed on a second part (argument list too long), which was rerun with `xargs` and succeeded.

## Walk

The change alters no behaviour a user sees: it touches only comments, titles, quotations and message labels of tests.

## Choices

- A sentence that carries a direction and a number stays as written: „Energia natury poniżej 101” (titles in `craftsman-start`, `craftsman-run`, `judging`) and „Zapas poniżej 1 szt. · Patyk” (`gear-combat`, `gear-state`), and the message `Zapas poniżej ${where}` in `action-targets`. These are the condition's sentence in the direction „poniżej”, not its old name. Rejected: stripping the direction, which would make the titles wrong. Cost if wrong: a few title edits.
- Where a title or comment names the condition without a number, it now says „Energia natury”, although the test exercises only „poniżej”. D-175 states the claim for the condition as a whole. Rejected: keeping „Energia natury poniżej” as the direction's name. Cost if wrong: four strings.
- The two label keys were renamed although the slice's Goal names only titles and comments. Cost if wrong: two strings.

## Reaches beyond the dispatch

- `git show 0d6604ca` (the first part of the same work), read to follow its way of renaming titles.

## Working copies

`.runs/executor-5/` in the worktree held the edit script and the test logs. It was removed; nothing remains.

## Other places that state what changed

- Searched all tracked files outside `.the-way` for the renamed titles' phrases (`never holds „Energia`, `never starts a rule of „Energia`, `sees the gear and the backpack`, `as the resource of „Idź`), with `\s+` between words. The only matches are the four renamed titles themselves; no other place quotes them.
- Old quotations still standing, outside my *Change* and only named here (foundation check, 79 errors):
  - `tests/sim/`: `craft-and-tend` 5, `data` 16, `discovery` 17, `extraction-discovery` 1, `item-at-least` 9, `rule-faults` 1, `rule-pick-data` 1, `rule-signs` 2, `summon` 1
  - `tests/view/`: `body-row-cells` 2, `gear-editor` 1, `gear-rule-panel` 1, `held-items-bar` 1, `item-at-least-editor` 9, `item-badges` 1, `program-editor` 2, `rule-editor` 2, `spells-pick` 2, `suppressed-pick` 2, `world-area` 2, `world-goods` 1

## Unread material

none (the task was read at lines 1-70, which covers the passage of *Read*).

## Searches not found or unclear

none
