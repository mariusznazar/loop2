# Executor report — slice 16

**Status:** done

## Files and commits

Commit `60611e55` — `test: :white_check_mark: write the first view tests with the new names of the conditions` (not pushed).

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/chronicle.test.mjs` | 2 | 2 |
| `tests/view/condition-frames.test.mjs` | 7 | 2 |
| `tests/view/condition-window.test.mjs` | 79 | 42 |
| `tests/view/discovery-band.test.mjs` | 3 | 3 |
| `tests/view/gone-part-edits.test.mjs` | 1 | 1 |
| `tests/view/rule-picks.test.mjs` | 14 | 2 |

- `itemAtLeast` is written as `itemBelow` with `opposite: true`, same item and number; its sentence reads „Zapas co najmniej N szt. · …”.
- „Zostało mniej niż — ognisko 20 min” is now „Czas palenia ogniska poniżej 20 min”; the pick cells are „Temperatura”, „Sytość” and „Zapas”.
- The band and the chronicle entry give the names alone: „Temperatura.”, „Tu leży, Zapas.”, „Czas do możliwej napaści.”.
- `condition-window.test.mjs`: the open part of a stock row lists „Kiedy spełniony”, „Liczba”, „Cel warunku”. Two added checks keep the tests as strong as before: the tap case asserts „co najmniej” is pressed (the cell alone is now „Zapas” in both directions), and the „W nawias” case picks „Zapas” and then presses „co najmniej” (helper `directionButton`).

## Checks

Base run, each as `python ../../heavy/heavy.py -- npm test -- <file>`, in the worktree at `39c280d9` before any edit (not in a separate copy of the base; the tree was clean then):

| File | Exit on base | Result on base | Exit after |
| --- | --- | --- | --- |
| `tests/view/condition-window.test.mjs` | 1 | 10 of 23 failed | 0 (23/23) |
| `tests/view/condition-frames.test.mjs` | 0 | 7/7 | 0 (7/7) |
| `tests/view/gone-part-edits.test.mjs` | 0 | 13/13 | 0 (13/13) |
| `tests/view/rule-picks.test.mjs` | 1 | 1 of 15 failed („the conditions stand in four named groups…”) | 0 (15/15) |
| `tests/view/discovery-band.test.mjs` | 1 | 7 of 10 failed | 0 (10/10) |
| `tests/view/chronicle.test.mjs` | 1 | 3 of 33 failed | 0 (33/33) |

- `eslint` on the six files: exit 0. `prettier --check` on them: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0.
- Not run: the full suite and `tests/quality` (not in the slice's checks; CI holds the full gate).

## Own-work check

Requirement most at risk: „what a test checks does not get weaker” — the direction of a stock condition, which the cell's name no longer tells. Check: I broke `DirectionRow` in `src/browser/view/rule-pick.tsx` so the switch always showed „poniżej” and ran `tests/view/condition-window.test.mjs`: exit 1, 22 passed, 1 failed („a tap on another row opens its pick of a condition…”). The source was restored with `git checkout`; the worktree was clean of it before the commit.

## Walk

None: the slice changes tests only and alters no behaviour a user sees.

## Choices

- `rule-picks.test.mjs`, the four groups: the data still hold `itemAtLeast` beside `backpackRoomBelow`, and the knowing-game fixture knows every kind of the data. The case now drops `itemAtLeast` from the Understanding it passes and expects the backpack group `["itemBelow", "backpackRoomBelow"]`, the two rows of the table of point 1. Rejected: expecting all three, which writes the old condition into the expectation and would break when the kind leaves the data. Cost if wrong: the case no longer notices `itemAtLeast` still standing in the pick for an Understanding that holds it. Once the kind is gone from the data, the filter does nothing and whoever removes the kind can delete it (it is the one mention of `itemAtLeast` left in the six files).

## Reaches beyond the dispatch

To get the new names, order and revelations from the code: `src/browser/sim/data/conditions.ts` (whole); `src/browser/view/rule-sentence.ts` and `discovery-band-text.ts` (read), `condition-edits.ts` (first lines); passages of `view/rule-picks.ts`, `view/rule-pick.tsx`, `view/status-row.ts`, `sim/element-words.ts`, `sim/understanding.ts`; `tests/sim/understanding-fixture.mjs`; `git log`.

## Working copies

`.runs/executor-16/` in the worktree held the rewrite script and the test logs. Removed. No copy of a commit was made.

## Other places that state what changed

Searched with `git grep` over `tests/view` for: `itemAtLeast`, „Mam co najmniej”, „Zostało mniej”, „Przeciwnik ma”, „Napaść możliwa”, „Z dala od”, „Zapas poniżej …”, „Temperatura poniżej"”, „Sytość poniżej"”. Found outside my *Change*, named only, not changed:

- `tests/view/archetype-band.test.mjs:30` („Z dala od — ognisko” in the band's text)
- `tests/view/condition-edits.test.mjs:39-40, 467-513`
- `tests/view/item-at-least-editor.test.mjs` (the whole file is on „Mam co najmniej”)
- `tests/view/program-editor.test.mjs:170, 546, 770, 854, 949, 1240-1258, 2180, 2192`
- `tests/view/rule-editing.test.mjs:344, 348`
- `tests/view/rule-editor.test.mjs:1165-1166 (quotes of decisions), 1486`
- `tests/view/rule-fault-both.test.mjs:59`
- `tests/view/rule-fault-words.test.mjs:14, 209, 229, 240`
- `tests/view/rule-fault.test.mjs:51`
- `tests/view/rule-pick-view.test.mjs:42, 254-282, 378-385, 615-616`
- `tests/view/status-row.test.mjs:222, 249, 278`
- `tests/view/tutorial-bracket.test.mjs:39, 249, 256`

These are presumably the later slices' files; I did not read the plan, so I cannot confirm each is covered. No repeat of code was taken over.

## Unread material

none

## Searches not found or unclear

- The slice does not say what `rule-picks.test.mjs` should expect for the backpack group while the data still hold `itemAtLeast` (see *Choices*).
