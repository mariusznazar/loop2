# Cycle record — Potrawy kucharza — gotowanie na mapie i w obozie

- Task source: the task's note in the author's backlog, ready for cycle, updated 2026-12-28
- Task relation: plan item: plan_projektu_6_loop2.md — potrawy-kucharza
- Product repository: github.com/mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, e31111dfa459d93e5108d090a8d0426be2134bad; main 459233816 merged between slices 10 and 11 (d24ded8c6), so the change of the task alone is the difference from 459233816
- Task branch: task/potrawy-kucharza
- Status: running

## Two questions at start

- Trust boundary: yes — network/files from outside: src/browser/sim/saved-game.ts and carried-*.ts (new save version), src/browser/sim/program-check.ts (camp program actions and conditions), assets/icons/** (three icons from game-icons.net), assets/sprites/** (pot and ladle drawings). Every code review is told to check crafted input there.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task settles behaviour, numbers, names, icons, camp rules, discovery and save contents; what stays open (field names, module split, which dish a character without a camp program takes first) is how to make it
- Reserved choice: none
- Execution route and reason: planned slices — two dishes, a new tree, a new condition, map and camp cooking, save version, view, icons and drawings are more than one agent holds
- Author: none (planned route)
- Strongest class: session bce3ac95: probe 1 asked opus, worked on claude-opus-5-6; fixed claude-opus-5-6
- Plan: 25 slices; plan-size.md: every slice fits, six by ranges (5, 7, 11, 12, 18, 20); plan.md checked against the selection, action-duration-minimum added to slice 6, size script run again (exit 0); go-ahead provisional
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review:
- Review rounds:
  - fix `reports/fix-return-report.md`, da8a36452 (sonnet); review of the fix PASS da8a36452, `reports/review-fix-return-report.md`: 0 findings
  - review `reports/review-return-report.md`, FAIL 54e9afc19: the return step (opus): 2 blocking (D-344, D-196), 1 Minor (D-992); findings `reports/review-return-findings.md`
  - fix `reports/fix-whole-report.md`, e10c8c8a4 (sonnet); review of the fix PASS e10c8c8a4, `reports/review-fix-whole-report.md`: 0 blocking, 1 new Minor for the request (comment of `cookPot`, src/browser/sim/types.ts:128, cites D-1024 for what D-1026 states)
  - review `reports/review-whole-report.md`, FAIL bb366ff5e: the whole change, range origin/main...HEAD (opus): 1 blocking (slice 18, the explanation of temperature), 10 Minor, 1 outside the task (a running cooking shows the reason „tu nie płonie ognisko”); findings `reports/review-whole-findings.md`; StrykerJS once, 1 min 22 s, 307 mutants
  - findings `reports/review-slice-11-findings.md`: slice 11; the rest stands in its row of Slices
  - review `reports/review-merge-report.md`, PASS: the reconciliation with the target branch, d85dfcaaf, d24ded8c6 and 29a439ce6
  - findings `reports/review-slice-4-findings.md`: slice 4; the rest stands in its row of Slices
  - review `reports/review-slice-5-report.md`, PASS: slice 5, 1497299fb..f6a7a4f0a
  - review `reports/review-slice-7-report.md`, PASS: slice 7, 9654cbec0..d2e0a6e99
- Weakest-point checks:

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | e31111dfa | same, sonnet | none | dff88ca1a | one commit, foundation files only; foundation check 0 errors | judged by the whole-change review |
| 1 | dff88ca1a | cheaper, haiku (asked) | none | d4013b2d3 | pass: clean, in Change, checks with exit codes, sweep cmp identical; guideline table rows sent back and added; report first written into the main checkout, moved | judged by the whole-change review |
| 2 | d4013b2d3 | cheaper, haiku (asked) | none | 614372226 | pass: clean, in Change, checks with exit codes; walk left to slice 5 as the plan says | judged by the whole-change review |
| 3 | 614372226 | cheaper, haiku (asked) | none | 4d365e8ed | pass: clean; activity-start.ts outside Change (two lines of fixed minutes, the file is Slice 14's); walk left to slice 5; checks with exit codes | judged by the whole-change review |
| 4 | 4d365e8ed | cheaper, haiku (asked) | trust boundary — `src/browser/sim/program-check.ts`, the check of a program from outside | edf3a3b5b | pass: clean, in Change, checks with exit codes | FAIL edf3a3b5b (I-1 untested burning stick, I-2 prettier); Minor M-1 (invariant line of the new test), M-2 (Verification of D-1024 and D-290 stale); report reports/review-slice-4-report.md; fix 1497299fb (haiku); review of the fix PASS 1497299fb, reports/review-fix-slice-4-report.md |
| 5 | 1497299fb | cheaper, haiku (asked) | trust boundary — `assets/icons/**` | f6a7a4f0a | pass: clean, in Change, checks with exit codes; walk: greyed Ugotuj at a non-cook moved to slice 6 | PASS f6a7a4f0a, 1 Minor, 1 out of scope; reports/review-slice-5-report.md |
| 6 | f6a7a4f0a | cheaper, haiku (asked) | none | 9654cbec0 | pass: clean; archetypes.test.mjs outside Change (predispositions of the cook), passed to the whole-change review; guideline tables sent back and added; walk done save a finished cooking (slice 14) | judged by the whole-change review |
| 7 | 9654cbec0 | same, sonnet (asked) | trust boundary — `assets/sprites/**` | d2e0a6e99 | pass: clean, in Change, checks with exit codes | PASS d2e0a6e99, 2 Minor (M1 scene-pictures.test.mjs red until slice 8 plays the two pictures; M2 the pot handle nearly gone on dead zone and wasteland); reports/review-slice-7-report.md |
| 8 | d2e0a6e99 | same, sonnet (asked) | none | b90050531 | pass: clean; drawings-list test row and three texts listing the movement files outside Change (sent back for the texts); scene-pictures green again | judged by the whole-change review |
| 9 | b90050531 | cheaper, haiku (asked) | none | 4256dab94 | pass: clean, checks with exit codes; saved-game.ts (defaults for the two fields, needed by the build) and dismantle.test.mjs outside Change; coding-saved-game.md unread, carried to slice 10; no background process left | judged by the whole-change review |
| 10 | 4256dab94 | same, sonnet (asked) | trust boundary — `src/browser/sim/saved-game.ts`, the reader of a saved game | 7a4ee254e | pass: clean; six test files outside Change (version and fields); left over: three bad quotations of D-1024 in slice 9's test, completion and data tests without the ember fields, hand-built campfires in saved-game-admitted and saved-game-suppression, the maker's word in carried-programs.ts (the cook instead of the craftsman), line of coding-saved-game.md; all given to slice 10b | PASS 7a4ee254e, 2 Minor; reports/review-slice-10-report.md |
| 11 | 29a439ce6 | cheaper, haiku (asked) | trust boundary — `src/browser/sim/program-check.ts`, the check of a program from outside | 8e66784b6 | pass: clean, in Change, checks with exit codes; the 72 sim failures are the 71 of the save documents and the former-names register left to slice 12; walk without the minutes reading in a run (unit tests hold it) | FAIL 8e66784b6 (4 bad decision quotations in dish-condition.test.mjs, the executor had reported 0 errors), 3 Minor; reports/review-slice-11-report.md; fix fb6428419 (haiku); review of the fix PASS fb6428419, reports/review-fix-slice-11-report.md |
| 12 | fb6428419 | cheaper, haiku (asked) | none | 6533b9721 | pass: clean; carried-save.ts and carried-save.test.mjs outside Change; a cook with cooking and the carriedCamp docstring sent back and added; camp rules of the cooking to the document given to slice 15; foundation check 0 errors run by the orchestrator | judged by the whole-change review |
| 13 | 6533b9721 | cheaper, haiku (asked) | none | adff6aac0 | pass: clean, in Change; foundation check 0 errors run by the orchestrator; walk of the eating in the browser; the refused backpack of the report probed: a team character has no backpack field, so the composed document was wrong, not the reader; body-row's coolingTakenAway without the dish goes to slice 18 | judged by the whole-change review |
| 14 | adff6aac0 | cheaper, haiku (asked) | none | a831153fd | pass: clean, in Change; foundation check 0 errors run by the orchestrator; walk of the cooking in the browser; the doubted rule counter diagnosed: the number read was the group header, the counter is right | judged by the whole-change review |
| 15 | a831153fd | cheaper, haiku (asked) | none | e736682f1 | pass: clean, in Change but camp-programs.test.mjs and camp-pick.test.mjs, the fixture; foundation check 0 errors run by the orchestrator; walk not run, added to slice 16; its saved-game tests ran in 2 processes outside the queue; its doubt about D-992 checked: the entry holds the cooking | judged by the whole-change review |
| 16 | e736682f1 | same, sonnet (asked) | none | 66364c4a9 | pass: clean; world.ts, camp-fixture.mjs, camp-return.test.mjs outside Change; foundation check 0 errors run by the orchestrator; walk passed; the 13-file list not rerun after the last edit of camp-cooking.test.mjs (5 files rerun, pass); its report names out-of-date statements (types.ts CampCharacter comment, Verification lines) for the whole review | judged by the whole-change review |
| 17 | 66364c4a9 | cheaper, haiku (asked) | none | 2b89e03f3 | pass with a ruling: the test added, 63 sweeps on each side; cmp differs only by the two dish keys at 0 (63 of 63, no other difference), taken as the same results (see questions) | judged by the whole-change review |
| 18 | 2b89e03f3 | cheaper, haiku (asked) | none | b4d9b4a7c | pass: clean; control-samples.tsx outside Change, added on the orchestrator's word (styleguide); foundation check 0 errors run by the orchestrator; walk in both layouts | judged by the whole-change review |
| 19 | b4d9b4a7c | cheaper, haiku (asked) | none | 7106e2470 | pass: clean; foundation check 0 errors run by the orchestrator; walk in the game; edits that landed in the main checkout restored, main checkout clean | judged by the whole-change review |
| 20 | 7106e2470 | cheaper, haiku (asked) | none | 94cedeba9 | pass: clean, tests only; foundation check 0 errors run by the orchestrator; Verification of D-988 and D-376 now stale, for the return step | judged by the whole-change review |
| 21 | 94cedeba9 | cheaper, haiku (asked) | none | 5225ba037 | pass: clean; camp-programs.test.mjs outside Change repaired on the orchestrator's word (stale since slice 15); foundation check 0 errors run by the orchestrator; walk in both layouts; an edit that landed in the main checkout restored, main clean | judged by the whole-change review |
| 22 | 5225ba037 | cheaper, haiku (asked) | none | c6a24035d | pass: clean; foundation check 0 errors at its commit; walk completed on a second dispatch: fight break-off not walked (no map to compose it; unit tests hold it), pot and ladle of low contrast on the scene, the reason beside a running cooking left (see questions) | judged by the whole-change review |
| 23 | c6a24035d | cheaper, haiku (asked) | none | 96c5c888a | pass: clean; foundation check 0 errors run by the orchestrator; walk at Siedziba and the character screen; the wrapping number and „min” repaired after; the body row's „zupa {n} min” still has plain spaces (minor, for the whole review) | judged by the whole-change review |
| 24 | 96c5c888a | cheaper, haiku (asked) | none | 8d72871f8 | pass: clean; foundation check 0 errors run by the orchestrator; walk of the card on a composed state; D-487 lists where a thing comes from without „Ugotuj” (for the return step) | judged by the whole-change review |
| 25a | 8d72871f8 | cheaper, haiku (asked) | none | c6b792192 | pass: clean; foundation check 0 errors run by the orchestrator; walk did not reach the cook's meeting (cold hint stopped the run): given to slice 25b | judged by the whole-change review |
| 25b | c6b792192 | cheaper, haiku (asked) | none | 203ac6c55 | pass: clean; foundation check 0 errors run by the orchestrator; walk in both layouts, the cook's window among them; the sending card at a mage and a craftsman not walked (for the whole review) | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-29 | model probe 1 | the-way-stage, claude-opus-5-6 | ready | — | strongest class fixed |
| 2026-12-29 | planner | the-way-stage, claude-opus-5-6 (asked) | reports/planner-handoff.md, task-cycle/plan/SKILL.md | reports/planner-report.md | dispatched; strongest class for a change across many parts |
| 2026-12-29 | plan review | orchestrator | — | plan.md | accepted with one added Read; next: foundation entries |
| 2026-12-29 | foundation entries | the-way-stage, sonnet (asked) | reports/foundation-handoff.md | reports/foundation-report.md | dispatched |
| 2026-12-29 01:23 | foundation entries | the-way-stage, sonnet | reports/foundation-handoff.md | reports/foundation-report.md | done with concerns, dff88ca1a; D-1023 to D-1027 new; numbers settled at the merge |
| 2026-12-29 01:23 | slice 1 | the-way-stage, haiku (asked) | reports/executor-1-handoff.md | reports/executor-1-report.md | dispatched |
| 2026-12-29 01:31 | slice 2 | the-way-stage, haiku (asked) | reports/executor-2-handoff.md | reports/executor-2-report.md | dispatched |
| 2026-12-29 01:40 | slice 3 | the-way-stage, haiku (asked) | reports/executor-3-handoff.md | reports/executor-3-report.md | dispatched |
| 2026-12-29 01:45 | slice 4 | the-way-stage, haiku (asked) | reports/executor-4-handoff.md | reports/executor-4-report.md | dispatched |
| 2026-12-29 01:50 | review slice 4 | the-way-stage, sonnet (asked) | reports/review-slice-4-handoff.md | reports/review-slice-4-report.md | dispatched |
| 2026-12-29 01:53 | fix slice 4 | the-way-stage, haiku (resumed) | reports/fix-slice-4-handoff.md | reports/fix-slice-4-report.md | review FAIL edf3a3b5b (2 Important, 2 Minor); dispatched |
| 2026-12-29 01:54 | review of the fix of slice 4 | the-way-stage, sonnet (resumed) | reports/review-fix-slice-4-handoff.md | reports/review-fix-slice-4-report.md | fix done 1497299fb; review dispatched |
| 2026-12-29 01:55 | slice 5 | the-way-stage, haiku (asked) | reports/executor-5-handoff.md | reports/executor-5-report.md | dispatched |
| 2026-12-29 02:06 | review slice 5 | the-way-stage, sonnet (asked) | reports/review-slice-5-handoff.md | reports/review-slice-5-report.md | dispatched |
| 2026-12-29 02:09 | slice 6 | the-way-stage, haiku (asked) | reports/executor-6-handoff.md | reports/executor-6-report.md | dispatched |
| 2026-12-29 02:32 | slice 7 | the-way-stage, sonnet (asked) | reports/executor-7-handoff.md | reports/executor-7-report.md | dispatched |
| 2026-12-29 02:37 | review slice 7 | the-way-stage, sonnet (asked) | reports/review-slice-7-handoff.md | reports/review-slice-7-report.md | dispatched |
| 2026-12-29 02:37 | variants of the pot and the ladle for the human | the-way-stage, sonnet (slice 7 executor resumed) | message | reports/executor-7-report.md | asked by Pętla /doradca-dnia: two variants each and one picture in .runs/show/; writes no tracked file |
| 2026-12-29 02:42 | slice 8 | the-way-stage, sonnet (asked) | reports/executor-8-handoff.md | reports/executor-8-report.md | dispatched |
| 2026-12-29 02:53 | slice 9 | the-way-stage, haiku (asked) | reports/executor-9-handoff.md | reports/executor-9-report.md | dispatched |
| 2026-12-29 03:23 | slice 10 | the-way-stage, sonnet (asked) | reports/executor-10-handoff.md | reports/executor-10-report.md | dispatched |
| 2026-12-29 04:00 | review slice 10 | the-way-stage, sonnet (asked) | reports/review-slice-10-handoff.md | reports/review-slice-10-report.md | dispatched |
| 2026-12-29 04:07 | renumbering | orchestrator | none | git log | D-1019->D-1022 (45 refs), D-1020->D-1023 (70), D-1021->D-1024 (15), D-1022->D-1025 (35), D-1023->D-1026 (8); counts equal after; commit d85dfcaaf |
| 2026-12-29 04:08 | merge of main and slice 10b | the-way-stage, sonnet (asked) | reports/merge-handoff.md | reports/merge-report.md | merge of 459233816 started, 6 conflicts; dispatched |
| 2026-12-29 05:03 | merge done | the-way-stage, sonnet | reports/merge-handoff.md | reports/merge-report.md | d24ded8c6 and slice 10b 29a439ce6; 77 tests fail, all owned by slices 12 and 20; plan slices 12, 20, 25 extended |
| 2026-12-29 05:03 | review of the merge | the-way-stage, sonnet (asked) | reports/review-merge-handoff.md | reports/review-merge-report.md | dispatched |
| 2026-12-29 05:17 | slice 11 | the-way-stage, haiku (asked) | reports/executor-11-handoff.md | reports/executor-11-report.md | dispatched |
| 2026-12-29 05:53 | review slice 11 | the-way-stage, sonnet (asked) | reports/review-slice-11-handoff.md | reports/review-slice-11-report.md | dispatched |
| 2026-12-29 05:56 | fix slice 11 | the-way-stage, haiku (resumed) | reports/fix-slice-11-handoff.md | reports/fix-slice-11-report.md | review FAIL; dispatched |
| 2026-12-29 05:57 | review of the fix of slice 11 | the-way-stage, sonnet (resumed) | reports/review-fix-slice-11-handoff.md | reports/review-fix-slice-11-report.md | fix fb6428419, foundation check 0 errors; dispatched |
| 2026-12-29 05:57 | slice 12 | the-way-stage, haiku (asked) | reports/executor-12-handoff.md | reports/executor-12-report.md | dispatched |
| 2026-12-29 07:17 | slice 13 | the-way-stage, haiku (asked) | reports/executor-13-handoff.md | reports/executor-13-report.md | dispatched |
| 2026-12-29 07:34 | slice 14 | the-way-stage, haiku (asked) | reports/executor-14-handoff.md | reports/executor-14-report.md | dispatched |
| 2026-12-29 07:49 | slice 15 | the-way-stage, haiku (asked) | reports/executor-15-handoff.md | reports/executor-15-report.md | dispatched |
| 2026-12-29 08:19 | slice 16 | the-way-stage, sonnet (asked) | reports/executor-16-handoff.md | reports/executor-16-report.md | dispatched |
| 2026-12-29 08:33 | slice 17 | the-way-stage, haiku (asked) | reports/executor-17-handoff.md | reports/executor-17-report.md | dispatched |
| 2026-12-29 08:57 | slice 18 | the-way-stage, haiku (asked) | reports/executor-18-handoff.md | reports/executor-18-report.md | dispatched |
| 2026-12-29 09:14 | slice 19 | the-way-stage, haiku (asked) | reports/executor-19-handoff.md | reports/executor-19-report.md | dispatched |
| 2026-12-29 09:25 | slice 20 | the-way-stage, haiku (asked) | reports/executor-20-handoff.md | reports/executor-20-report.md | dispatched |
| 2026-12-29 09:30 | slice 21 | the-way-stage, haiku (asked) | reports/executor-21-handoff.md | reports/executor-21-report.md | dispatched |
| 2026-12-29 09:46 | slice 22 | the-way-stage, haiku (asked) | reports/executor-22-handoff.md | reports/executor-22-report.md | dispatched |
| 2026-12-29 10:10 | slice 23 | the-way-stage, haiku (asked) | reports/executor-23-handoff.md | reports/executor-23-report.md | dispatched |
| 2026-12-29 10:20 | slice 24 | the-way-stage, haiku (asked) | reports/executor-24-handoff.md | reports/executor-24-report.md | dispatched |
| 2026-12-29 10:29 | slice 25a | the-way-stage, haiku (asked) | reports/executor-25a-handoff.md | reports/executor-25a-report.md | dispatched |
| 2026-12-29 10:35 | slice 25b | the-way-stage, haiku (asked) | reports/executor-25b-handoff.md | reports/executor-25b-report.md | dispatched |
| 2026-12-29 10:47 | second merge of main | the-way-stage, sonnet (asked) | reports/merge2-handoff.md | reports/merge2-report.md | aa9dd939 (PR 291); dispatched: renumbering D-1022..D-1026 to D-1023..D-1027, save version 41 |
| 2026-12-29 12:20 | second merge done | the-way-stage, sonnet | reports/merge2-handoff.md | reports/merge2-report.md | e29fa9ab2 renumbering D-1022..D-1026 to D-1023..D-1027, b1f31b229 merge (save 41), bb366ff5e repairs; D-244 changed, D-1028 new (split off D-447); record renumbered; its review is part of the whole-change review |
| 2026-12-29 12:21 | review of the whole change | the-way-stage, opus (strongest, asked) | reports/review-whole-handoff.md | reports/review-whole-report.md | range origin/main...HEAD at bb366ff5e; dispatched |
| 2026-12-29 12:39 | fix of the whole review | the-way-stage, sonnet (asked): findings in several slices | reports/fix-whole-handoff.md | reports/fix-whole-report.md | dispatched |
| 2026-12-29 12:51 | review of the fix of the whole review | the-way-stage, opus (resumed) | reports/review-fix-whole-handoff.md | reports/review-fix-whole-report.md | fix e10c8c8a4, foundation check 0 errors; dispatched |
| 2026-12-29 12:56 | return step | the-way-stage, sonnet (asked) | reports/return-step-handoff.md | reports/return-step-report.md | dispatched |
| 2026-12-29 13:05 | return step done; its review | the-way-stage, opus (asked), fresh | reports/review-return-handoff.md | reports/review-return-report.md | 54e9afc19, foundation check 0 errors; D-363 not widened (600 words); review dispatched |
| 2026-12-29 13:33 | fix of the return step | the-way-stage, sonnet (resumed) | reports/fix-return-handoff.md | reports/fix-return-report.md | review FAIL 54e9afc19; dispatched |
| 2026-12-29 13:57 | review of the fix of the return step | the-way-stage, opus (resumed) | reports/review-fix-return-handoff.md | reports/review-fix-return-report.md | fix da8a36452, foundation check 0 errors; dispatched |
| 2026-12-29 14:08 | third merge of main | orchestrator | none | git log | e78eadf3c (PR 292): one conflict in waited-things.test.mjs, both sides kept, a D-244 quotation updated; no new decision, nothing renumbered; build and 30 tests pass; review dispatched (the-way-stage, sonnet): reports/review-merge3-report.md |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | How are tests run on this shared computer (human, at the start) | Always 2 processes, never heavy.py --free 10; every larger package through `python the shared test queue script -- <command>` in the background, waited for with a loop; at least 5 GB free before tests and builds; no local full gate, CI on the PR; one headless browser at a time with at least 6 GB free | the start message | 6 processes | a session of another cycle runs out of memory | every handoff |
| Q2 | Parallel work of loop2-rzeczy-z-pieca (takes save version 39) and loop2-nowa-postac (human) | Take their changes once, before the PR; settle the save version and decision numbers then | the start message | merging along the way | renumbering at the end | step 12 |
| Q3 | planner, plan.md Choices | Slice 1 moves the walk targets out of `program.ts` (791 of 800 lines; the change adds about 15: two actions, their price, a condition) and `startActivity` out of `run.ts` (775; the change adds about 20 to 30: an event, two fields, the dish in the step of the body, the embers at a start) | plan.md | Adding first and moving when the test of size fails | A move in the middle of a slice that changes behaviour; if the estimate for `run.ts` is high, one move was not needed | the slices |
| Q4 | planner, plan.md Choices | A dish has a property of its own, `dish`, not a `recipe` | plan.md | A recipe with a mark of cooking | With a recipe „Wytwórz”, the marks of making and the balance instrument would each need an exception; with `dish` the lines of „Wiedza” and the price read a second place | the slices |
| Q5 | planner, plan.md Choices | The actions are named `cookDish` and `cookPot`, the skill `cooking` | plan.md | `cook` for the action | `cook` is the archetype's identifier, so content-identifiers fails in every file outside the data | the slices |
| Q6 | planner, plan.md Choices | A campfire holds two values, the minutes of its embers and whether they were used, kept for every campfire whoever plays | plan.md | One value, or only for a cook with the branch | About ten hand-written campfires in tests change; one value cannot tell embers used before fuel brought the fire back | the slices |
| Q7 | planner, plan.md Choices | The version of the save rises once, in Slice 10, and its document is written once, in Slice 12; between them tests of the save fail | plan.md | A raise and a document in every slice that changes the shape | Tests of the save show no fault made in Slices 2 to 11 until Slice 12 | the slices |
| Q8 | planner, plan.md Choices | A later change of the version passes over a dish that works at the camp, its embers and its generator | plan.md | Carrying them through `carried-save.ts` | At the next version a player loses at most 4 hours of game time of one dish at the camp | the slices |
| Q9 | planner, plan.md Choices | The extra portion is drawn from a generator of its own, and only where a rank is bought | plan.md | One of the generators that exist | One more field in the save; a shared one would change runs without a dish | the slices |
| Q10 | planner, plan.md Choices | Slice 3 holds the actions with no test, and Slice 4 their tests | plan.md | One slice | One slice reads more than the limit allows, since an exhaustive list of the view ties the actions to the guidelines of the view; between the two the refusals stand untested | the slices |
| Q11 | planner, plan.md Choices | New behaviour gets new test files; the large ones change only where they list the data by hand | plan.md | Adding cases to the large files | More, smaller files | the slices |
| Q12 | planner, plan.md Choices | The entry of a replaced dish is of the kind of what happens around the character, as that of a lantern that went out | plan.md | The kind of the character's action | A filter of the chronicle shows it in the other group | the slices |
| Q13 | planner, plan.md Choices | The field `note` of an archetype goes whole | plan.md | Removing only the cook's sentence | A later archetype that waits for a change needs the field written again | the slices |
| Q14 | planner, plan.md Choices | The proof of an unchanged balance is one `sweep` of all reference programs in Slice 17, and of two programs in Slice 1 | plan.md | A `sweep` after each slice of the simulation | A difference is found late and has to be traced to its slice | the slices |
| Q15 | Foundation step: D-121 left unchanged (at 600 words), row 5 written in D-1017; new D-1027 beside D-337; D-387 changed; added sentences in D-992, D-447, D-1004 | accepted as the writer chose | reports/foundation-report.md | editing the old sentences | a quotation in a test breaks | slices 3, 4, 11, 18, 20 |
| Q16 | Doradca dnia (session message): PR 289 merged (window Nowa postać, list of rules a character will not carry out on the sending card; D-1019, D-1020); what to do when taking main | at the one merge before the request: fix every place saying the cook does not cook yet or that dishes come later (window Nowa postać of the cook, tile of creating a character, screen of skills); check the sending card for Ugotuj and Ugotuj garnek at a mage and a craftsman; decision numbers and save version after the furnace things (save 39, decisions from D-1021); loop2-czekaj-na-komplet merges after this task | message of Pętla /doradca-dnia, 2026-12-29 | merging main now | places of PR 289 left stale | step 12 |
| Q17 | executor-5 read testing.md, styleguide-browser-view.md and coding.md in part; the walk case of the greyed Ugotuj cannot hold before slice 6 gives the skill | the unread guidelines are carried to the review of slice 5; the walk case goes to slice 6 | reports/executor-5-report.md | resuming the executor to read them | a guideline broken in three list edits of tests | review slice 5, slice 6 |
| Q18 | Doradca dnia: the human picks drawings of things; two variants of the pot and the ladle, one labelled picture of the cook stirring, a recommendation, without waiting; the icons of the dishes are not new (the human picked them, task question 2) | variants made beside the committed ones, the committed are recommended and stay; a swap replaces PNG files alone | message of the advisor | waiting for the choice | a rework of two drawings | slice 7, slice 8 |
| Q19 | Doradca dnia: PR 290 (furnace things) is on main as 45923381, save version 39, decisions up to D-1021; take main now, between slices, before the save slice closes; the cook may wear the breastplate and hold the iron pickaxe, the balance instrument gives the craftsman ore from home; this request merges next, before Czekaj na komplet | take main once, right after slice 10 returns and before slice 12 writes the documents of the version: renumber the task's decisions to D-1022..D-1026 first, save version 40 | message of the advisor; the human asked to take the parallel changes once before the request | merging at step 12 alone | documents of the save written twice | slices 10 to 25, step 12 |
| Q20 | plan 25a (planner): the first point of the window of the cook reads „Tylko on gotuje.” in place of „Tylko on będzie gotował. Potrawy dojdą w jednej z następnych zmian gry.” | taken as proposed; a text of the game, named to the human in the request | plan.md slice 25a; task item 11 | keeping the future tense | one string to change | slice 25a |
| Q21 | Doradca dnia: Czekaj na komplet now merges before this task and takes save version 40 and decisions from D-1022 | keep 40 and D-1022..D-1026 now; when that request is on main the advisor says the last number taken; then take main once before this request, save version 41, decisions renumbered by the procedure; keep the version and decision numbers in as few places as possible | message of Pętla /doradca-dnia | renumbering now | a second merge and renumbering before the request | later slices, step 12 |
| Q22 | slice 17: the sweeps of all 63 reference programs differ from main by cmp; the only difference is that every item tally holds two more keys, berrySoup and mossBrew, at 0 | the results are the same, so the task's acceptance criterion holds; no code changes. The instrument lists every item of the game in its tallies, so any new item adds such keys; the plan's cmp was stricter than the criterion asks | reports/executor-17-probe/compare-all.txt: 63 pairs, otherDifferences=0; task.md acceptance criteria | leaving dishes out of the tallies, which needs a change of the simulation or the instrument | a reader comparing sweep files byte by byte sees the two keys; named to the human in the request | slice 17, whole review, request |
| Q23 | slice 20: what „Zapas” of a dish „co najmniej N” suggests; the slice's Goal can be read as nothing, the code opens „Żywność” as for any food | keep the code: D-988 and the task speak of nothing only for „Działanie potrawy” „co najmniej” and of „Zapas” of a dish only below N, so the direction „co najmniej” of a dish stays under the rule of every food | task.md line 40; D-988 answer | making the at-least direction of a dish suggest nothing | one row of the data and its test | slice 20 |
| Q24 | slice 22: a running cooking shows „tu nie płonie ognisko” beside „teraz — ta czynność trwa” once the fire is out | left as it is: the reason is computed for every rule of a map run, and the cooking itself goes on and ends rightly, as task item 1 asks; asked of Pętla /doradca-dnia, not waited for; named to the human in the request | reports/executor-22-report.md; src/browser/sim/program.ts about line 906 | hiding the reason on the row of a running action | a player may read the cooking as stopped | slice 22, request |
| Q25 | Doradca dnia: PR 291 (Czekaj na komplet) is on main as aa9dd939; save version 40, last decision D-1022; a new rule for StrykerJS accepted by the human today; the hint „obóz też tego używa” has to cover the ingredients of the camp's cooking | take main once after the last slices and before the whole review: save version 41, the task's decisions from D-1023; StrykerJS in the whole review once, at most 15 minutes with warm-up, one batch, only the changed statements of game rules (cooking, embers, the dish's effect) with their tests, most dangerous first, the report names what was not covered, not a merge condition and not in „Needed from you”; the hint covers the camp's cooking | message of Pętla /doradca-dnia | merging now, between slices | a third merge | merge of main, whole review, request |
| Q26 | Doradca dnia: the human chose variant 1 of the pot and ladle (dark iron pot, wooden ladle) | kept as built; the request's description does not put the drawings to a decision | message of Pętla /doradca-dnia quoting the human | none | none | request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | refinement | accepted |
| plan | plan.md, plan-size.md | planner | checked by the orchestrator |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `python -B task-cycle/remove_merged_worktrees.py --apply --target main` | orchestrator, main checkout | 0; removed wybor-rzeczy-w-regule | — |
| final gate | CI | — | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in *Checks* of the request's description and not in the copy | — |
| `review_reminder.py origin/main` | orchestrator, worktree | 0; tag foundation-review/2026-11-13, merges 176, threshold 60, reminder yes; the backlog holds an open line of the review of this repository, so the description says nothing | — |
| `cycle_stages.py`, `cycle_measures.py` | orchestrator, worktree | 0, 0 | — |
| `request_check.py`, `private_paths_check.py` on request.md | orchestrator | 0, 0; one run each | — |
| `remarks_check.py --apply` on the original; `private_paths_check.py`, `image_files_check.py`, `remarks_check.py` on the copy | orchestrator | 0 (50 items added); 0, 0, 0 on 173 files, three runs of each: the cleaning was widened to the author's address and rerun | — |

## Return step

- `reports/return-step-report.md`, 54e9afc19 (sonnet): entries corrected to the code, D-487 and D-318 gained a sentence, temporary pairs removed; D-363 not widened (limit of words). Review FAIL, fix `reports/fix-return-report.md` da8a36452, review of the fix PASS.

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/294, draft
- Description: request.md; screenshots in mariusznazar/screenshots at faaf81ca6331efd680118176d622b0998ac4392c, pushed by the orchestrator
- Writes to the task's line in the backlog:
- Working copies left: none
- Directories of earlier tasks kept:
  - nowa-postac-sie-przedstawia | task/nowa-postac-sie-przedstawia | commits not on origin; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - rzeczy-z-pieca | task/rzeczy-z-pieca | uncommitted changes; commits not on origin; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/executor-1-report.md: The handoff expects a browser walk of this slice; `walkthrough.md` says a pure rebuild has none. Unclear which the orchestrator wants. Stated above; not resolved here.
  - reports/executor-1-report.md: Nothing else not found.
  - reports/executor-12-report.md: Which slice owns the three view tests in the merge report (`program-editor`, `thing-pick`, `action-suggestion`). The merge report says no owner was given in the handoff. I did not look.
  - reports/executor-12-report.md: Whether `carriedCamp`'s docstring belongs to this slice: the plan's bullet lists it, the *Change* list does not.
  - reports/executor-13-report.md: `body-row.ts` line 319 compares `coolingTakenAway(worn, meal)` with `coolingTakenAway(worn, null)` to decide the warm-clothing note, and line 367 calls `coolingTakenAway(character, meal)`. Neither passes the working dish. With a brew working, the view's warm-clothing note may not match `needNotes`. Not changed (view work is Slice 18); flagged for that slice.
  - reports/executor-13-report.md: Decisions D-22 (`foundations/decisions.md:6191-6238`) and D-206 (`:4088-4135`) named in the dispatch: not read (see Unread material).
  - reports/executor-14-report.md: The decision text of D-1024 for the embers start: I did not open `foundations/decisions.md`, so the test carries no `decision:` line (I took out a paraphrased one, since it was not an exact quote).
  - reports/executor-14-report.md: Whether `skillsOn` suppresses the embers branch on any map: not checked; no map in the data suppresses it today as far as I saw.
  - reports/executor-15-report.md: A prose search for the old camp action list across the repository (as section 1 asks) was not run; only the places above were found.
  - reports/executor-15-report.md: The reachable refusal of a full chest (`{ kind: "full" }`, `cookingRefusalAt`): with the chest held within `BALANCE.chestCapacity` (60) the sum `pieceCount - need.count + portions` never exceeds the capacity, because the pieces taken are at least the portions. So this branch cannot be reached by any chest the game can hold. I kept it because the slice's Goal names the room check "as for Wytwórz", and no test exercises it. The orchestrator should decide whether to keep it as a guard or drop it.
  - reports/executor-17-report.md: None that affect the work. The base build needed a second run (the first was started before `npm ci` had finished; see the table).
  - reports/executor-18-report.md: Whether a kitchen-sink sample must show a new part of `value-cell` in the same change: unclear from the styleguide text alone; see concern 1.
  - reports/executor-18-report.md: The rule for which quotations the foundation check accepts in a test: found in `.the-way/elements/common/foundation_check.py` (`check_decision_line`, lines ~926–970); it needs an exact substring of a binding paragraph that starts a sentence. I read that function to fix my quotations.
  - reports/executor-18-report.md: The text of D-58 and D-1023: found with grep and read in those lines; not read whole.
  - reports/executor-19-report.md: The sentence of the chronicle the decision holds is in English inside a Polish decision; the test's decision line quotes its Polish sentence, which the foundation check accepts.
  - reports/executor-20-report.md: Whether „at least N” of „Zapas” of a dish suggests nothing: unclear, see Questions.
  - reports/executor-20-report.md: `project-level/technology/reserved_choices.md`: not read; no technology choice was needed for a test-only change.
  - reports/executor-21-report.md: The reset control „Zacznij od nowa” did not appear on Programy in the composed state; I did not find the condition that shows it (its component is in `src/browser/view/saved-game-controls.tsx`, and `reset === null` hides it). Not traced further.
  - reports/executor-21-report.md: `src/browser/AGENTS.md`, the styleguide and `coding-browser-module.md` were read in part (see Reaches). Unread parts are the rest of those files.
  - reports/executor-22-report.md: A map with wolves that a run can start on: none found with an entrance; recorded above as the reason the fight case is not checked.
  - reports/executor-22-report.md: The stirring beat under reduced motion: not visible at the stills' size.
  - reports/executor-23-report.md: `campLine` cases with a dish at a cook under way and the „Zjedz” action with a dish: not in the task; the line uses the action sentence as the rule names it (`actionSentence`), which gave „Ugotuj — Zupa jagodowa” for `cookDish`.
  - reports/executor-23-report.md: The word of the dish: the task says „the property `dish` of the thing”. I took `dish.note` (short „zupa”), as `body-row.ts` does, since D-447's example „zupa 140 min” needs the short word.
  - reports/executor-24-report.md: None that were not reported above. The D-487 list (see "Other places") is named, not found-and-changed.
  - reports/executor-24-report.md: The guideline files in "Unread material" were not read in full; a reviewer may want that done before merge.
  - reports/executor-25a-report.md: How to reach the cook's meeting quickly in the browser: the composed state did not get there. I did not find a shorter path than exploring to the entrance tile of `forestDeep`.
  - reports/executor-25b-report.md: The handoff's claim that the send card names „Ugotuj” and „Ugotuj garnek” rightly at a mage and at a craftsman: not verified (no mage or craftsman in the composed team; the cook's card shows no such text). Unclear what the expected result is.
  - reports/executor-25b-report.md: Searched for other cook-not-yet or dishes-later words in `src/browser/view/team-cards.tsx`, `character-screen.tsx`, `character-trees.tsx`, `character-skills.ts`, `hints.ts`, `skills.ts`, `branches-of-cooking.ts` (words: jeszcze, następn, później, kolejn, potraw, dani, gotow): none of the matches states that the cook does not cook yet or that dishes come later.
  - reports/executor-3-report.md: The icon folder for `camp-cooking-pot`: an `ls` of `assets/icons` found nothing, and the asset location of the repository was not established. The handoff says the icon comes with Slice 5, so this is named, not solved.
  - reports/executor-3-report.md: Whether a cooking must check the skill at start in `cookingRefusal`: the plan says the character without the skill does not cook; I relied on the repertoire check that already holds the rule to the archetype, and did not verify how it handles a cook action with no skill.
  - reports/executor-5-report.md: The walk's plan of cases lists „Ugotuj” as greyed „robi to kucharz” once the cook is met; the code gives no such reason today (see case 3). Unclear whether the plan expects this before Slice 6: the plan's Slice 3 says „for now nobody cooks”, Slice 5 says the walk covers it, Slice 6 says „A cook is now able to pick „Ugotuj”; others see „robi to kucharz””.
  - reports/executor-5-report.md: The scratch-state script `compose-cook.mjs` is not a repository file; the skill's `compose-state.mjs` gives no cook state. Nothing else was missing.
  - reports/executor-6-report.md: The guideline table of `coding-content-data.md` does not list the new data file (see Other places).
  - reports/executor-6-report.md: Whether the map editor's „wybierzesz w przejściu postaci” reason for a branch-opened pot is intended outside a run (walk case 4): the code says yes; the Goal reads as if the reason is only for camp programs.
  - reports/executor-6-report.md: No ambiguity over the placement of the tree: see Choices.
  - reports/executor-7-report.md: The skill `loop2-scene-art` gives no command that writes a standing cook for the scale check (`--standing` exists for the mage alone).
  - reports/executor-9-report.md: A search for the shape of `Campfire` in the save guideline found none; the save guideline's stated rules for the reader were not read whole (concern 3).
  - reports/foundation-report.md: `foundation-handoff.md` did not exist at the first read; it was there after 20 seconds.
  - reports/planner-report.md: no test file of the card of adding a character by the name of its module, `team-cards.tsx`; `archetype-choice.test.mjs` and `headquarters-screen.test.mjs` cover it. Whether `styles.css` needs an own style for the second line of a cell in the phone layout was not measured.
  - reports/review-fix-slice-4-report.md: The handoff names no directory for working copies; I used `.runs/review-slice-4/`, the one of the slice review.
  - reports/review-merge3-report.md: The handoff says the changes of `decisions.md` by PR 292 have D-244 among them. `git diff aa9dd939 e78eadf3c` changes D-94 only; D-244 is the same at aa9dd939 and e78eadf3c.
  - reports/review-return-report.md: A test of a rule kept after a reset of the characters: not found. A test of the event or entry at the end of a dish's time: not found.
  - reports/review-slice-4-report.md: The handoff file was not there at the first read; it was at the second, about 20 seconds later.
  - reports/review-slice-4-report.md: `node_modules/typescript/bin/tsc` does not exist; the compiler is `node_modules/typescript-compiler/bin/tsc`.
  - reports/review-slice-4-report.md: No row of *Settlements to record* or *Foundation entries* lacked its words.
  - reports/review-slice-5-report.md: The comment of `ICON_SOURCE_COMMIT` in `src/browser/view/credits.ts:19` says every icon file outside a named list was copied from that commit of the game-icons repository. Whether the three new files (and the earlier later additions in `icon-credits.ts`) come from that commit or from the icons' pages is not stated anywhere I read; the constant is not shown to a player. Not graded.
  - reports/review-slice-5-report.md: Where the greyed "Ugotuj" is to be walked: see Declined to judge.
  - reports/review-slice-7-report.md: The handoff's selection names no test that enumerates `assets/sprites/` beside `icons.test.mjs`; `scene-pictures.test.mjs` does.
  - reports/review-slice-7-report.md: No row of the task's *Settlements to record* or of the plan's *Foundation entries* is named by the section.
  - reports/review-whole-report.md: Whether the row of a running action should still show why it could not start now: no decision I read says it.
