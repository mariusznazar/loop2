# Return step: rekordy-i-wprawa

**Status:** done

## Commit

- `3a3b7bf76` on `task/rekordy-i-wprawa`, on top of `219366eed`, not pushed.
- 8 files, comments and *Verification* fields only, no product code: `foundations/decisions.md`, `tests/sim/carried-journey.test.mjs`, `tests/sim/journey-practice.test.mjs`, `tests/sim/journey-run.test.mjs`, `tests/sim/saved-game-records.test.mjs`, `tests/view/journey-end-window.test.mjs`, `tests/view/journey-page.test.mjs`, `tests/view/journey-records-card.test.mjs`.

## What was corrected

- *Verification* of several entries described test files by path and content, which "Verification" of `elements/decisions/template.md` forbids, and several parts those tests held had no `decision:` line. D-190, D-287, D-492, D-1013 and D-1470 are back to the form without descriptions; D-447, D-1530, D-1531, D-1532 and D-1533 are rewritten; lines `decision:` were added to the tests that hold D-1530 to D-1533.
- D-200: *Verification* now also names the unchecked parts of its new sentence.
- D-931 and D-368: the branch had changed only their *Verification*, into test descriptions; both are back to the text of `origin/main`.

## Settlements, where each went

| Row | Place | Note |
|---|---|---|
| 1 | D-447 | |
| 2 | D-1470 and D-1013 | |
| 3 | D-201 | |
| 4 | D-1533 (new decision) | the column named a sentence of D-368; why the branch split it off I did not verify |
| 5 | D-1531 | the column named a sentence of D-402; D-402 itself is unchanged, why I did not verify |
| 6 | D-1531 | |
| 7 | D-1470 | |
| 8 | D-447 | |
| 9 | D-200, D-287, D-492 | |

Projected entries: D-1530, D-1531, D-1532, invariant `journey-practice`. No new entry, environment fact or glossary term was written in this step. The part map needs no change (the foundation check passes with the new file `journey-records.ts`).

**Parts and their checks:**

- D-190, a death that takes all practice zeroes „Najdalej z powrotem” and leaves „Najdalej”: `journey-practice.test.mjs`.
- D-200, a rank bought on a journey, paused or not, acts from the next game minute: `journey-purchases.test.mjs`, `journey-skills-tab.test.mjs`.
- D-200, bought after the journey's end it acts from the next start: unchecked.
- D-200, a manual map run closes the purchases of a travelling character: unchecked (the test of a going map run has no journey).
- D-200, „Restart” takes the present skills: `journey-purchases.test.mjs`, `journey-run.test.mjs`.
- D-200, one journey does not close another character's purchases: `journey-purchases.test.mjs`.
- D-201, the journey's line (threshold, nothing at 0, then the paid practice): `journey-practice-line.test.mjs`.
- D-287, the two sentences of the screen Postać on a journey and none in „Umiejętności” after it: `journey-elsewhere.test.mjs`, `journey-skills-tab.test.mjs`.
- D-447, one line of both records once „Najdalej” exceeds 0: `journey-records-card.test.mjs`.
- D-447, the screen Postać gives no records: unchecked.
- D-492, no take-back while the journey goes on: `journey-purchases.test.mjs`, `journey-skills-tab.test.mjs`.
- D-546, a carried journey raises records and pays practice, the camp tile's too for an older save: `carried-journey.test.mjs`, invariant `journey-practice`.
- D-1013, the switch picks whose records the strip shows: `journey-strip.test.mjs`.
- D-1470, the strip's records and the page's section: `journey-strip.test.mjs`, `journey-page.test.mjs`.
- D-1530, return to the camp ends the journey with loot in the chest: `journey-run.test.mjs`; that a step onto the camp tile by an action other than „Idź” does so: unchecked.
- D-1530, practice only beyond the threshold: `journey-practice.test.mjs`, `carried-journey.test.mjs`, invariant `journey-practice`.
- D-1530, cost of a death: `journey-practice.test.mjs`; cost of „Zakończ” and „Restart”: `journey-run.test.mjs`.
- D-1530, carrying as a return, no record without a distance, reset with no practice or record: `carried-journey.test.mjs`, `closed-outings.test.mjs`, `reset-scope.test.mjs`.
- D-1531, all sentences: `saved-game-records.test.mjs`, `carried-journey.test.mjs`, `carried-team.test.mjs`, `reset-scope.test.mjs`, `journey-practice.test.mjs`, `journey-records-card.test.mjs`, `journey-page.test.mjs`.
- D-1532, a change of the program alters neither records nor practice: `journey-practice.test.mjs`; that it leaves the loot: unchecked.
- D-1533, new record and the practice or why none: `journey-end-window.test.mjs`.
- D-164, the clause on a change of program during a journey moved to D-1532; no part lost a test.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, before and after the commit.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npx prettier --check` and `npx eslint` on the 7 changed test files, then `npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2` on the 7 changed test files (19 GB free): 112 pass, 0 fail, exit 0.
- Not run: the full set and whole directories of tests (the user's limit).
- Own-work check: the requirement most likely missed was that each new `decision:` line quotes the entry word for word from the start of a sentence; the foundation check compares exactly that and reported 0 errors.
- Walk: none, the step alters no behaviour a user sees.

## Other places that state what changed

Searched the tracked files (kept documents of older versions left out) for the former rules: no practice paid, purchases in a pause of a journey, „Restart” with the skills of the journey, a rank acting from the next journey, discoveries known by the growth of practice, a journey with no line of practice. Nothing found that still states them as current, outside *Rationale* and *Rejected*. No code was taken over.

## Choices

- Added `decision:` lines to existing tests rather than naming parts unchecked where a test already asserts them; rejected: leaving them unchecked. Cost if wrong: a line removed.
- The lines on D-1533 and D-1531 rest on my reading of the test bodies; no test was broken on purpose to confirm each.

## Observed, not corrected

- `foundations/decisions.md`, D-368 *Verification* (text of `origin/main`) names "the middle part scrolling while the buttons stay fixed" as unchecked, while tests carry `decision:` lines on the sentence about that scrolling. It is not of this change.
- The sentence of the invariant `journey-practice` does not name the exception of a save from before the records (the camp tile is paid too); D-546 names it, as the task directed.

## Reach, copies, material

- Reach beyond the dispatch: `elements/decisions/template.md`, "Verification", by search.
- Working copy: `.runs/return-step/` (the base decisions file, an edit script, the test log), removed.
- **Unread material:** the SKILL.md of the elements, since no entry was created; `task.md` read whole; `plan.md` *Foundation entries*, slices 1 to 13, coverage and choices, some lines cut by output limits; the test part of the diff read in parts.

**Searches not found or unclear:** none
