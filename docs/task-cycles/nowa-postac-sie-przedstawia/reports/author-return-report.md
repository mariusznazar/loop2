# Report of the return step: nowa-postac-sie-przedstawia

Status: done. Commit `4ea2c9ea3` on `8e3ac742e`. `origin/main` not merged, nothing pushed.

## Not checked

- No test batch beyond `tests/view/unusable-rules-card.test.mjs`; product code did not change in this step. The full gate stays for the merge.
- For parts whose sentence did not change I read which tests quote it, not each test's body.

## What was corrected

1. **D-329, Verification.** It said that no test checks the roles of the card. Tests do hold them (frames, colours, the main look), so the part and its examples now speak only of where the card and the bar lie in a real window. Binding sentences untouched.
2. **A part of D-329 with no test.** Its altered sentence says that with no character to pick the card has no rules listed. No test asked that, so one was added in `unusable-rules-card.test.mjs`, for the card and the bar, with a precondition that both stand while a character is picked.

## Where each settlement went

| Row | Place |
|---|---|
| 1 | D-1019; named in D-482; its return in D-528 |
| 2 | D-272, last sentence of its second paragraph |
| 3 | D-1020, first and second paragraphs |
| 4 | D-1020, third paragraph |
| 5 | D-329, paragraph of the phone layout |

No row and no projected entry was missed. No environment fact, since the change rests on no outside source. No glossary term: no new word used in the foundation needs a meaning of its own. No invariant: the task sets no rule for one. The part map claims every new file.

## Entries compared and left

- D-504 lists the upper part of the card without the warnings, as before, and now without the rules too. What it says still holds: a card taller than the window scrolls in itself. Left, since it is no complete list.
- D-526: its order is narrowed by D-1019 and stays. D-540 already excepts a figure in a window of the tutorial from wearing gear. D-289, D-310, D-280, D-285, D-523, D-525, D-530, D-501 and the invariant `solved-map-manual-run` still match.
- `tests/browser` composes games with every hint shown, so the new windows do not cover its screens.
- Search by the words of the change over all tracked files but `.the-way`: no other place states the old state.

## Change of marks

- D-329: beside row 5, its pair of examples was rewritten; `the cycle's` for that pair. Complies: "in a window of 1280 × 720 px the card beside „Cel”, staying in the window while the page scrolls on from the moment the page has scrolled it to the top of the window (D-504); at a page area 360 px wide the bar at the bottom of the window while the card lies below it". Violates: "at a page area 360 px wide no bar at the bottom while the card lies below the window; the card under the left column at 1280 px".
- The other marks stand as in `author-report.md`.

**Parts and their checks:**

Files under `tests/view` unless named otherwise.

| Part | Held by |
|---|---|
| D-1019: every archetype met on a map has a window in the data, with its parts | `tests/sim/hints.test.mjs` (both windows word for word; an archetype on a map with no window fails) |
| D-1019: at the meeting, then paused with the band | `tutorial-archetype-window`, "at the meeting…" |
| D-1019: else at the next entry to Siedziba: known before, run ended in that minute, brought back | same file, one test each |
| D-1019: before the step of the discovery; after the first-visit steps; order of several | same file, one test each |
| D-1019: the points are true of the archetype | unchecked, named in Verification with a pair |
| D-272: the figure at the top, with no gear | `tutorial-archetype-window`, "at the top of the window…" |
| D-1020: every such rule, in `warning`, under the sentence | `tests/sim/unusable-rules.test.mjs`, `unusable-rules-card` |
| D-1020: entry, judging and earning loop stay open | `tests/sim/unusable-rules.test.mjs`, last test; the button in `unusable-rules-card` |
| D-1020: same reason and order of causes as in the run; a passing lack adds nothing | `tests/sim/unusable-rules.test.mjs`, with its test of the order of causes |
| D-1020: order of lines, repeats once, what a line names, one line for a group | `tests/sim/unusable-rules.test.mjs` |
| D-1020: lightings, their item, undiscovered too, no reason beside them | `tests/sim/unusable-rules.test.mjs`, `unusable-rules-card` |
| D-1020: when no lighting stands; other actions have the reason alone | `tests/sim/unusable-rules.test.mjs` |
| D-1020: how the lines lie in a browser | unchecked, named in Verification with a pair |
| D-329: rules after the warnings, before the button; the note under the program, in `warning` | `unusable-rules-card` |
| D-329: none with no character to pick | `unusable-rules-card`, added in this step |
| D-329: where the card and the bar lie | unchecked, named in Verification with a pair |
| D-489: the two wordings of the practice line (moved) | `send-card`, "the line of the practice reads…" |
| D-482: a window for an archetype met on a map | `tutorial-archetype-window`; its place in the middle, `tutorial-window` |
| D-528: when brought-back hints return (moved) | `tutorial-paths`, `tutorial-tracker`, `tutorial-campfire-editing`, `tests/sim/hints.test.mjs` |
| D-528: the exception, after a reload too | `tutorial-archetype-window`, three tests |
| D-528: every single hint of the game coming back | unchecked, named in Verification |

Parts whose invariant the change took away: none.

## Checks

| Command | Result |
|---|---|
| `node --test tests/view/unusable-rules-card.test.mjs` | 6 pass |
| eslint, prettier on that file | clean |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 error, 0 warn |

## Copies

`.runs/author/` of the worktree (one script): removed.

## Added after the return step

The sections below were missing and were written later, from the record of the session's commands. Nothing was run again for them. The numbers D-1019 and D-1020 in this report are those after the orchestrator's renumbering; in commit `4ea2c9ea3` the entries stand as D-1018 and D-1019.

**Files changed** (`8e3ac742e..4ea2c9ea3`, added/removed lines):

```
+4 -4 foundations/decisions.md
+23 -0 tests/view/unusable-rules-card.test.mjs
```

**Own-work check:**

- Requirement: each part of each binding sentence the change wrote or altered is held by a test or named as unchecked. Check: the list of test quotations of the seven entries, set beside their sentences. It showed one part of D-329 with no test (no character to pick) and a *Verification* of D-329 that named held parts as unchecked. Both were corrected.
- The added test passed when first run. I did not break the code to see it fail; the reviewer of this step did, for the card and for the bar, and it failed each time (`review-return-report.md`).

**Walk:** none. This step alters no behaviour a user sees; it changes one *Verification* and one test.

**Long checks:** none.

**Other places that state what changed:**

- Searched in `foundations/decisions.md`, in binding sentences and *Verification*: „Wejdzie: …”, „Wyślij na wyprawę” near hold, warning or line, "robi to {", "window of the tutorial" and "window of the first", „Poznano: …”, and the names of the phone's bar.
- Searched in all tracked files but `.the-way` and `decisions.md`: "picture at its top", "opens a new part", "warnings of what the entry", "under it the name of the program", "order their moments began", „krok i okno”, „okna samouczka”. In `tests/browser`, the skills and `scripts`: hints and archetypes. In `invariants.md`: the numbers of the changed decisions.
- Changed: only D-329, *Verification*.
- Found and left, since they still hold: the entries under "Entries compared and left"; the comment of `src/browser/view/controls/react-tutorial-window.tsx` that gives a new part of the game as an example of a picture; the comment on made-up pictures in `src/browser/kitchen-sink/tutorial-samples.tsx`; the header of `tutorial-tracker.ts` on what a reload empties.

**Defects left uncorrected:** no further one. The two double spaces in D-121 and D-581 are named in `author-fix-report.md`.

**Reaches beyond the dispatch:**

- D-504, D-280, D-285, D-523, D-525, D-530, D-289 and D-510, their fields before the *Rationale*: whether they still agree with the change.
- `tests/view/send-card.test.mjs`, in parts, and searches in `maps-screen`, `shared-controls` and `page-earning-loops`: which roles of the card tests hold.

**Unread material:**

- `.the-way/task-cycle/skill/foundation_step.md`: from line 60 on in this step; the lines before it were read in the first turn.
- The bodies of the tests that hold parts whose sentence did not change.
- D-501, D-526 and D-540, named under "Entries compared and left", were seen in this step only as excerpts of a search. D-526 was read whole in the first turn; D-501 and D-540 were not.
- `foundations/glossary.md` and the part map: searched here, not read again.

**Choices of how to make it:**

- The test for no character to pick was added, and the part was not named as unchecked. If wrong: one test to remove.

**Searches not found or unclear:** none
