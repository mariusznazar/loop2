PASS 2c3e5b097494a79c81e33198f699c186857fcf39

Review of the whole change `089ac980d..2c3e5b097`. No blocking finding; nine Minor findings, all within the task.

## Critical

None.

## Important

None.

## Minor

1. **The test of the split plays only the first two rules of the group** (slice 6, 801f7692e). `tests/sim/program-advice.test.mjs:195`, "a long group split as point 8 says plays the same course as before the split". Its eight rules are all „Zawsze” with „Eksploruj” or „Wędruj”, so rule 1 or 2 always starts. The counts after 90 minutes are 4 and 3 for rules 1 and 2 and 0 for rules 3 to 8, for both seeds. The rules the advice moves, 7 and 8, never act. The test does catch a split that drops the moved rules (their rows of counts are missing), one with another condition of the new group and one with the groups the other way round. It passes a split with the two moved rules in reverse order, although the decision it quotes says "in the same order". Not Important: the test does tell broken splits apart, no product code makes the split (the player does), the words „w tej samej kolejności” are held by the test of the texts, and slice 8 compared a program whose rules do act over 400 minutes. A group whose first rules have conditions that fail part of the time would make the moved rules act. Evidence: `reports/review-whole-probe-split.mjs`. The function test under it (`:208`) has the same limit for the third of its rules, by reading: a „Zawsze → Wędruj” stands above it.

2. **On a phone the mark of the pick fills the whole width of a group header** (slice 4, b27ea41c5). `src/browser/program-panel.css:1471`. The new rule stacks the parts of the header with `align-items: stretch`, and the pill „grupa spełniona” of the animation of the pick (D-518, `PickWords` in `rule-row.tsx:842`) is one of those parts. It is now 209 px wide where the base drew it 99 px wide, while the same pill in the rows of rules keeps the width of its words, so in the header it looks like a field. The words stay readable and nothing is covered. The header grows by 23 px while the animation plays, and it did so in the base too, so that is no new jump. `align-items: flex-start` with the count's line kept as it is would mend it. Evidence: `reports/review-whole-probe-pick.test.mjs`, which measures the header with the change's rule and with the base's put back.

3. **The comment of `stepPlace` stands over another function** (slice 2, b1b6caf62). `src/browser/view/controls/react-tutorial-step.tsx`, just above `fittingPlace` (line 217). `fittingPlace` was put between the long comment and `stepPlace` (line 227), so two comments stand one after the other, the exported function has none, and a reader takes the rules of the last resort for those of `fittingPlace`.

4. **Two default branches left from the step in which the new hints had no case yet** (slices 5 and 8). `src/browser/view/tutorial-moments.ts:132` ("A kind of moment the game state does not hold yet") and `src/browser/view/tutorial-tracker.ts:443` ("a kind added to the data before its case is read"). `sameRules` and `longGroup` have their cases since slice 8, so no kind reaches them. They now only keep the compiler from naming a kind of moment added later without a case, which would then silently never stand.

5. **Comments point at ids of the plan and points of the task** (slices 6 to 8). "P-8" in `program-advice-report.ts:85` and `tutorial-layer.tsx:89`, "P-9" in `program-advice-words.ts:26` and `tutorial-shared.ts:23`, "P-11" in the two places of finding 4, "task point 9" in `sim/program-advice.ts:26` and `program-advice-words.ts:42`, "the task's points 7 to 9" in `sim/data/hints.ts:755`, and the same in `tests/sim/program-advice.test.mjs`, `tests/view/program-advice-words.test.mjs` and `tests/view/tutorial-program-advice.test.mjs`. The plan and the task are not in the repository, so a reader cannot open them, and `guidelines/testing.md` says a test's comment points at no document outside the foundation. The "P-" ids are new in this repository; references to a task's points stood in some older tests already. D-1190, D-1191 and D-1192 carry the same content.

6. **A header of a test file is out of date** (slice 7, 46554b638). `tests/view/program-advice-words.test.mjs:4` says "the tracker raises these hints only from a later slice"; the tracker raises them now.

7. **Names that say "shared" for three kinds of advice** (slice 8, c669047e9). `SharedReport`, `SharedHeld`, `nextShared` and `memory.shared` in `src/browser/view/tutorial-shared.ts` and `tutorial-tracker.ts` were named for the common condition alone and now carry the same rules and the long group too. A reader looking for the advice of the long group does not expect it there.

8. **"the transit" for a map run in a comment** (slice 6, 801f7692e). `src/browser/sim/data/hints.ts:223`. The glossary's word is "map run".

9. **The memory of a framed step outlives the step** (slice 2, b1b6caf62). `src/browser/view/tutorial-layer.tsx:731`, `framedAt` keeps `{key, on: true}` after the hint has gone. By reading only: after „Pokaż podpowiedzi od nowa”, the same hint coming back while an open sheet leaves its frame no room could be counted as shown before the player saw it. No screen of the game has a later hint beside a real sheet today, so no player meets it. No probe was run.

## Compared with the task and the plan

- Every item of *To do*, every row of the settlements and the three acceptance criteria are met by the code. Criterion 1 is held by `tests/browser/tutorial-phone.test.mjs`, criterion 2 by jsdom tests alone, criterion 3 by the two course tests (finding 1) and slice 8's walk.
- The texts of points 8 and 9, their numbers and their forms („ośmiu”, „w grupie 2”) match the task word for word.
- D-1190 to D-1193 and the changed parts of D-482, D-536 and D-810 agree with the code. No test of an invariant was changed.
- Changes beyond a slice's *Change* (slice 3: `tutorial-reach.ts`, `tutorial-step.test.mjs`; slice 7: `tutorial-tracker.ts`; slice 8: `tutorial-moments.ts`) are each needed by the slice's goal. No defect comes from them, save the leftover branch in finding 4.
- The moves of slice 5 were compared with WAY-365, read whole: each takes out a part that changes on its own, nothing is re-exported, and the panel and `program-advice-report.ts` do not use each other's definitions.
- The walks taken over from other slices have a case for each requirement passed to them, save what stands under "not run" below.
- The pace buttons with a map run going on were left unmeasured by slice 3 (6d8143e9e), though its goal asked for them; its report says so. This review measured them: at 360 x 740 with no hint the buttons 1x to 16x are 48 x 48 px, paused and with the map run going on. Nothing is left to fix. Evidence: `reports/review-whole-probe-pick.test.mjs`.

## Declined to judge

- Point 9, „Odtąd poprawisz je w jednym miejscu”, is only partly true where the player makes a number a variable (slice 8's finding 1): the wording is the day advisor's answer, for the author to confirm.
- The group header on a phone is always three lines, about 22 px taller (measured 75 px against 53 px): a binding choice of the plan, for the author to confirm.
- The words „zapisz program” only over the copy of a map run: a binding choice of the plan, for the author to confirm.
- The shade of a later step also lies over an open sheet and dims the frame of a changed rule: behaviour of the step from before this task.

**Parts neither checked nor named:** none

## Checks the product gives this review:

- Mutation run of the changed simulation file with thresholds: run. 75 mutants of `src/browser/sim/program-advice.ts`, 75 killed, 0 survived.
- Comments of the change against `### Comments`: done, findings 3 to 6 and 8.
- Size of functions and files: the test is part of the green CI run; the diff adds no exception. The largest changed files stand at 871, 847 and 809 lines, comments counted.
- States of the shared control and both layouts: read against the styleguide's sections named below; screens looked at on the phone only, in this review.
- Dependency lists of effects and the sources of expected values: read; no finding beyond finding 1.

## Checks

Run:

- `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/program-advice.ts" --testFiles "tests/sim/program-advice.test.mjs"` through the shared queue: exit 0, 2 min 6 s.
- `node .runs/review-whole/review-whole-probe-split.mjs`: exit 0 (finding 1).
- `node --test --test-concurrency=1 .runs/review-whole/review-whole-probe-pick.test.mjs` through the shared queue: the first run exit 1, a fault of the probe, which scrolled to a hidden header; mended, exit 0 (finding 2 and the pace buttons).
- `python -B .the-way/task-cycle/change_file_sizes.py 089ac980d 2c3e5b097`: exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.

The two probes import from `../../tests/`; to run them again, copy them into a directory directly under `.runs/` of a built worktree.

Not run:

- The tests of the repository, the foundation check and the size test: CI run 52868568110 gave them on this commit, with success as the dispatch says.
- A later step beside a real bottom sheet, and a moment that ends under an open sheet: no screen of the game shows them; jsdom tests hold them.
- The scroll inside a window of the tutorial in a real browser: jsdom tests alone hold it, and this review did not check it.
- The computer layout in a browser: slice 8 walked it.

Commands over 15 minutes: none.

Reaches beyond the dispatch: none.

Working copies: a worktree of the head at `.runs/review-whole/head`, with the probes and logs beside it in `.runs/review-whole/`. Both were removed and `git worktree prune` was run. The tracked tree is unchanged.

**Unread material:** 31 decisions of the index read whole in their binding text. Of the other decisions, listed there by heading alone, none was opened; D-425, D-516 and D-931 bear on the change through the guidelines only. The rationales were read for D-482 and D-536 only. Not read whole: `guidelines/styleguide-browser-view.md` (read: its rules from "Each role in its meaning" to "A fault of one screen", "Everything is done by touch", "A change is checked in both layouts", "A block over the screen closes", "Program editor", "Hints of the tutorial", and "What a general rule holds" to "Nothing scrolls to the side"), `guidelines/coding-saved-game.md` (not opened; the saved shape does not change), `foundations/part_map.md`, `foundations/invariants.md` and `foundations/glossary.md` (searched only).

**Searches not found or unclear:** none
