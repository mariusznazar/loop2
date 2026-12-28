# Handoff — review of the whole change (stage `review-whole`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` with `whole_change.md`. You change nothing.

## Range

The task's base is e3bcef95, the head 8e2ba6ed4. Between them `origin/main` (7c87b2e14: PR 285, the scene shows only what lies on the character's tile; PR 286, a switch of characters on the screen Mapy) was merged in d03911724; those commits of main were reviewed on their own requests. The task's change is `git diff 7c87b2e14...8e2ba6ed4`; judge also that the two sides hold together (the merge d03911724; before it 0e3703d85 renumbered the task's decisions D-1012→D-1016 and D-1013→D-1017; after it 8e2ba6ed4 mends a test of main). Older commits and reports name the decisions by the old numbers only where written after that pass; D-1012 to D-1015 of main are other decisions.

## Task and plan

Frozen task: `docs/task-cycles/kucharz/task.md`. Plan: `docs/task-cycles/kucharz/plan.md` (slices 1, 1b, 2–26). No spec.

## What the human has decided

- The drawn look of the cook (sheet shown to the human) is accepted, his hand over the face included; after that the human asked for a smaller lantern with a visible handle and a scarf covering the forehead in the tilted frames (commit af3e6515). The human's words: „wszystkie tak jak rekomendujesz jeśli chodzi o kucharza”. The cook's shield and carrier wider than the usual columns are accepted with that look.
- Screenshots of the cook may be public in the request.
- The sibling session's breastplate and iron pickaxe are not on main yet and are no part of this change.

## Reviewer's runs

Test runs that break the code on purpose (mutation runs) run one at a time through the queue with a memory limit; tests in 2 processes; never the whole `npm test` locally (CI is the final gate).

## Slices

Each slice's range is base..head; "review" says whether it had a review of its own. Executors' reports are `reports/slice-N-report.md`: read those of every slice with no review of its own, and of slices 13, 20, 21, 22, 23 for their walks. Drawing reports: `reports/drawing-report.md`, `drawing-2-report.md` (commits 198624f2, af3e6515). Foundation entries agent: `reports/foundation-report.md` (commit 8d90dd40; slice 1 had no review of its own). Proof of slice 2: `reports/proof-report.md`. After the merge: `reports/after-merge-report.md`. The Minor and out-of-scope findings of the slice reviews are in `reports/review-slice-{3,4,9,10,15}-report.md`; the camp-energy one of slice 9 was taken into slice 13, the `USES_BACKPACK` one of slice 10 into slice 23, the README claim of slice 3 into slice 6. Still open for your judgement among them: the stale comment in the revelations module (slice 10) and „for both” in the part map (slice 3).

Matters the executors left open: nothing holds the 10 minutes of the lantern's making by a test (slice 9 review); `sweep` of the balance instrument differs from the base only by added `lantern: 0` keys (slice 26); „Latarenka zgasła” takes its name from the first data row with a lamp mark (second repair of slice 20); the slanted grip of the lantern is (2,4), since (0,5) was a transparent pixel (slice 23); several haiku executors did not read the guideline files whole (slices 17, 21, 22).

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | e3bcef95 | strongest, opus | none | 8d90dd40 | report complete; 31 quotations left to slices 1, 1b | judged by the whole-change review |
| 1 | 8d90dd40 | cheaper, haiku | none | 2665bc3e | pass: clean, in Change, checks with exit codes | judged by the whole-change review |
| 1b | 2665bc3e | cheaper, haiku | none | 0741a3b7 | pass: clean, in Change | judged by the whole-change review |
| 2 | 0741a3b7 | cheaper, haiku | none | 2175a309 | pass: clean, in Change; sweep proof only for one program (handed to a proof agent); the executor also started a full measurement and stopped it at 30 min | judged by the whole-change review |
| 3 | 2175a309 | cheaper, haiku | trust boundary | 198624f2 | pass | PASS 198624f2, 4 Minor (M1 README/skill test claim, M2 test decision lines, M3 cook shield and carrier outside columns 20-44, M4 part map wording), report reports/review-slice-3-report.md |
| 4 | 198624f2 | same, sonnet | trust boundary | f307f03d | pass | PASS f307f03d, 3 Minor, 1 out of scope; report reports/review-slice-4-report.md |
| 5 | af3e6515 | cheaper, haiku | none | c2725fd0 | pass: clean, in Change | judged by the whole-change review |
| 6 | c2725fd0 | cheaper, haiku | none | d9884fd0 | pass: clean; README outside Change (step 7 text) | judged by the whole-change review |
| 7 | d9884fd0 | cheaper, haiku | none | 57d9563c | pass: clean; 3 test files outside Change; short check of forestDeep: can be solved yes, harder than opener yes; walk gaps given to slice 23 | judged by the whole-change review |
| 8 | 57d9563c | strongest, opus | none | e6dfff2b | pass: clean, in Change | judged by the whole-change review |
| 9 | e6dfff2b | same, sonnet | trust boundary | c05445ac | pass | PASS c05445ac, 2 Minor (camp energy at end, added to slice 13; no test holds the 10 minutes) |
| 10 | c05445ac | same, sonnet | trust boundary | 84967d83 | pass | PASS 84967d83, 4 Minor (scene USES_BACKPACK to slice 23, rule-pick-view to 25, hint in slice 21, stale comment in revelations.ts) |
| 11 | 84967d83 | same, sonnet | none | 51917157 | pass: sweep base-head identical; vs e3bcef95 only added lantern: 0 keys; D-71 order for the return step | judged by the whole-change review |
| 12 | 51917157 | same, sonnet | none | b6532f1b | pass | judged by the whole-change review |
| 13 | b6532f1b | same, sonnet | none | 0745779b | pass; saved-game.ts entry refusing the energy stop outside Change (replaced by slice 15); saved-game-camp 5 failures also on the base | judged by the whole-change review |
| 14 | 0745779b | cheaper, haiku | none | 02ef4142 | pass after the answer: module renamed to burning-pieces.ts, files outside Change by that answer | judged by the whole-change review |
| 15 | 02ef4142 | same, sonnet | trust boundary | e8d34c52 | pass | PASS e8d34c52, 1 Minor (energy stop held only in the camp report of the full document) |
| 16 | e8d34c52 | same, sonnet | none | aa20af45 | pass | judged by the whole-change review |
| 17 | aa20af45 | cheaper, haiku | none | 57a46950 | pass; saved-game-made-here outside Change (same cause); report written into the main checkout, moved; guidelines unread, the change being two literals this bears on nothing | judged by the whole-change review |
| 18 | 57a46950 | cheaper, haiku | none | b675d1e3 | pass; discovery and order tests unchanged, the behaviour held by lantern-fire.test.mjs | judged by the whole-change review |
| 19 | b675d1e3 | cheaper, haiku | none | 3b941f30 | pass; all 251 sim test files pass (3413 tests) | judged by the whole-change review |
| 20 | 3b941f30 | cheaper, haiku | none | 5eaa364c6 | pass after two repairs (quotations 77f1cc6f2, content identifier 5eaa364c6) | judged by the whole-change review |
| 21 | 31f003a8 | cheaper, haiku | none | 452a54b6 | pass; rule-picks.ts needed no change; foundation check found 4 bad quotations of slice 20, sent back to its executor; guidelines unread, the change being one hint and a test | judged by the whole-change review |
| 22 | 77f1cc6f2 | cheaper, haiku | none | cab169aea | pass; content-identifiers fails on chronicle-entries.ts of slice 20, sent back; walk before the last move not repeated, slice 23 walks it | judged by the whole-change review |
| 23 | 5eaa364c6 | same, sonnet | none | 42aa3e203 | pass; drawings-list test outside Change; slanted grip (2,4) since (0,5) is transparent; icons.test 14 failures left to slice 24; walk complete | judged by the whole-change review |
| 24 | 42aa3e203 | cheaper, haiku | none | b9765fdb6 | pass; icons.test repaired | judged by the whole-change review |
| 25 | b9765fdb6 | cheaper, haiku | none | ee349270a | pass; memory not checked before queued runs by the executor | judged by the whole-change review |
| 26 | ee349270a | same, sonnet | none | 23dd6075e | pass; sweep differs from e3bcef95 only by the added lantern: 0 keys; progression identical | judged by the whole-change review |

## Report

`docs/task-cycles/kucharz/reports/review-whole-report.md`; your directory for working copies `.runs/review-whole/`.
