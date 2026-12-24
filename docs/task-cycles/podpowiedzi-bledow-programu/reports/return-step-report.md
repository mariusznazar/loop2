# Report: the return step, `podpowiedzi-bledow-programu`

**Status:** done with concerns

- Commit: `f145f8d3` on `task/podpowiedzi-bledow-programu`, on top of ce1b8f26.
- Files (added / removed lines):
  - `foundations/decisions.md` 32 / 39
  - `tests/view/rule-fault-both.test.mjs` 14 / 2
  - `tests/view/rule-fault.test.mjs` 11 / 0
  - `tests/view/rule-editor.test.mjs` 2 / 2
  - `tests/browser/screen-layout.test.mjs` 2 / 1
  - `tests/sim/fault-marks.test.mjs` 1 / 1
  - `src/browser/program-panel.css` 2 / 1 (a comment)

## For the human at the merge

**D-305, one binding sentence changed to match the code and the task.** It said that for a covered rule and for a threshold a problem is in sight „once the rule would start but for the rule above or for the missing pieces alone”. The code also waits, for a threshold, until no rule gathers a missing item any more (`faultInSight` in `src/browser/sim/rule-faults.ts`), as *To do* 3 of the task asks („postać ma tyle, że żadna reguła już tego przedmiotu nie zbiera”). The sentence now ends: „for a covered rule once it would start but for the rule above, and for a threshold once no rule gathers a missing item any more and the rule would start but for the missing pieces alone.” The two tests that quote the sentence carry the new wording.

## The settlements and where each went

| Row of *Settlements to record* | Place |
|---|---|
| 1, 2, 3 | D-305 |
| 4 | D-288, with D-306 and D-396 |
| 5 | D-295 |
| 6 | D-810 (D-482 cannot hold it within its limit) |
| 7 | code: the required field `addsToBackpack` of `ActionDef`, `src/browser/sim/data/actions.ts` |
| 8 | `guidelines/styleguide-browser-view.md`, section "Program editor and the editing of a rule" |

No new entry, environment fact, glossary entry, invariant or change of the part map: the change rests on no source outside the product, and the foundation check claims every file.

## What was corrected

- **The lost texts of D-306** (finding 1 of `review-merge-2-report.md`): the *Rationale* sentence about the mark and „for the click on the mark, unknown” in *Rejected* are back, the latter after main's text on „Zaklnij”.
- **D-93, *Rationale*:** already carries the clause about the mark on the branch; nothing to change.
- **Pairs of examples cut to what no test holds, each held part named in the clause `tests:`:**
  - D-288: the click on the mark and the second button in a row left the pair.
  - D-306: the click on the mark and beside it left the pair.
  - D-295: the mark of a folded group left the pair.
  - D-305: the pace, the move of „Wędruj”, the chest, the silences of time and the earning loop left the pair; the pair on the style of „Wykonano 0×” stays.
  - D-396: the touch field of the mark left the pair.
  - D-482: the example of the advice on Programy left the pair (D-810 and its test hold it).
  - D-810: a `tests:` clause is new; the pair keeps what no test holds (the map run not paused, the order of the parts of a condition, a drag alone).
  - D-811: the folding of the lines left the pair; the look of the line stays.
- **Test lines `decision:`** added for D-288 and D-306 (`rule-fault.test.mjs`), D-295 and D-811 (`rule-fault-both.test.mjs`), D-396 on the touch targets (`screen-layout.test.mjs`).
- **Two tests strengthened so that a test holds the whole part removed:** a click beside the mark opens the editing (`rule-fault.test.mjs`); a folded group with two faulty rules shows one mark and explains the first from the top (`rule-fault-both.test.mjs`). The code already behaved so; neither was seen failing.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors` (after the last edit).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-fault-both.test.mjs tests/view/rule-editor.test.mjs tests/sim/fault-marks.test.mjs`: 83 passed, 0 failed, on the built `dist/` of the worktree. The handoff says "that one file" where a test changes; these are the four changed node test files in one run.
- `npx prettier --check` on the changed code and test files: first run exit non-zero on `tests/view/rule-fault.test.mjs`; after `npx prettier --write` on it, exit 0.
- `git diff --check`: no output. `node --check tests/browser/screen-layout.test.mjs`: exit 0.
- Not run: `tests/browser/screen-layout.test.mjs` (no browser while the `progression` measurement runs; its change is one new comment line and one reworded comment line), the whole suites, build, typecheck.

**Own-work check:** the requirement most likely missed was a binding sentence of the entries that the code does not meet. I read the sentences of D-288, D-295, D-305, D-810 and D-811 against `rule-faults.ts`, `rule-conditions.ts`, `fault-marks.ts`, `shared-condition.ts` and the view's diff; it showed the one mismatch of D-305 above.

The change alters no behaviour in the running product: foundation text, comments and tests.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The mismatch of D-305 corrected in the sentence | changing the code to the sentence: the task asks for the wait | a sentence put back and the code changed |
| The line for D-396 on touch targets stands at the existing browser test, which measures them with a mark standing and in a folded header | a new test | the line is moved to a new test |
| The tracker's memory of the advice and the open explanation left out of D-532 | a new member: the explanation is a component's own state (D-407), and the tracker's memory of hints had no member before this change either | one clause in D-532 |

## Reaches beyond the dispatch

- D-500, D-499, D-93, D-525 to D-528, D-532 in `foundations/decisions.md`, and `foundations/part_map.md` (the two touched parts): the search of the foundation. Nothing to change.
- `.the-way/elements/decisions/template.md`: the form of *Verification*.

**Working copies:** `.runs/return-step/` under the worktree held one script of the edits; removed. `.runs/measure/` untouched.

**Other places that state what changed:** searched, over the files git lists without `.the-way`, for phrases saying that a rule row holds no button, „nie oznacza”, „⊘”, „thirteen hints” and „other two reasons”.

- Changed: the comment of `src/browser/program-panel.css` at `.rule-list-body`; a comment and the name of one test case in `tests/view/rule-editor.test.mjs`; the quotations of D-305 in `tests/sim/fault-marks.test.mjs` and `tests/browser/screen-layout.test.mjs`.
- Named only: the comment above `RowText` in `src/browser/view/rule-row.tsx` (line 110) speaks of an element under the finger that „holds no button” as the way Chromium adjusts a tap; in a folded header with a mark that element holds the mark's button. It states a behaviour of the browser, still true; whether a tap beside that mark lands as intended was not checked here.
- Code taken over: none.

**Unread material:** `review-merge-2-report.md` and `foundation-report.md` read whole. The diff of `src/browser/view/tutorial-*.ts` and `rule-list.tsx` read; the diffs of `saved-game.ts`, `run-readouts.ts`, `skills.ts` and most test files of the change not read or read in part. D-206 and D-213 not read: the task says they do not change.

**Searches not found or unclear:** none
