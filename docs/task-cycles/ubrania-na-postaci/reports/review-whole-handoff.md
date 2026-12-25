# Handoff: reviewer of the whole change (review-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/review/SKILL.md, with .the-way/task-cycle/review/whole_change.md: the review of the whole change.
Range: 8f9d9abf..826de63a. The task's pin of .the-way did not move.
Frozen task: .runs/task-cycles/ubrania-na-postaci/task.md (whole). Spec: spec.md. Plan: plan.md (all in that directory).
Foundation report: reports/foundation-report.md.
Reports of executors: reports/executor-<N>-report.md for every slice with no review of its own (1, 2, 4, 5, 6, 10 to 20, 22, 24) and for the slices with a walk (their reports say so), slice 23's walk included, which takes over walks of slices 7, 8 and 9.
Slice reviews, with their Minor and out-of-scope findings: reports/review-slice-3.md, -7.md, -8.md, -9.md, -21.md, -21-2.md, -23.md.
Named by executors and reviewers, for your own judgement: executor-24-report.md (a third listing of the layers in standing-strip.ts), executor-23-report.md (the card „Wyposażenie" on the run screen), executor-22-report.md (D-445 and D-389 still say "idle sheet").
Report path: .runs/task-cycles/ubrania-na-postaci/reports/review-whole.md (write it).
Working copies: .runs/review-whole/

## The slices (base, class, risk, head, mechanical check, review)

| Slice | Base | Class | Risk | Head | Check | Review |
|---|---|---|---|---|---|---|
| 1 | 47e564eb | same, sonnet (asked) | none | 3bad38d6 | pass; also changed tests/sim/encounter-turns.test.mjs outside its Change (for the whole review) | judged by the whole-change review |
| 2 | 3bad38d6 | same, sonnet (asked) | none | 8ff35990 | pass; concern: D-640 hiding is held by no test until slice 4 | judged by the whole-change review |
| 3 | 8ff35990 | same, sonnet (asked) | trust boundary | 66084764 | pass; stale comments named for slices 20-22 | review PASS, 2 Minor (stale statements, owned by slices 20-22; a worn layer named bend overwrites mage-bend.png), reports/review-slice-3.md |
| 4 | 66084764 | same, sonnet (asked) | none | c1ac584f | pass | judged by the whole-change review |
| 5 | c1ac584f | same, sonnet (asked) | none | bb9ea282 | pass; also changed tests/view/worn-layers.test.mjs and drawings-unit.test.mjs outside its Change; guidelines read whole only after the commit | judged by the whole-change review |
| 6 | bb9ea282 | same, sonnet (asked) | none | a5aa19e4 | pass; the page, unit and motion cases written after the code | judged by the whole-change review |
| 7 | a5aa19e4 | strongest, claude-opus-5-6 (asked) | trust boundary | 56b2e69a | pass; also changed tests/view/drawings-list.test.mjs and drawings-page.test.mjs | review PASS, 1 Minor (the craftsman's leather kaftan: a point at the back hem, a spike in the last two dying frames), reports/review-slice-7.md |
| 8 | 56b2e69a | strongest, claude-opus-5-6 (asked) | trust boundary | f1d55bdc | pass | review PASS, 1 Minor (walk lists unchecked cases without a reason), reports/review-slice-8.md |
| 9 | f1d55bdc | strongest, claude-opus-5-6 (asked) | trust boundary | fe772223 | pass; the shield unseen on the dead craftsman, lying on the far arm | review PASS, 4 Minor (shield unseen on the dead craftsman; craftsman shield 2.5 px off the forearm axis; worn-coverage passes if a character names the other's pictures, worn-layers catches it; walk gaps without reasons), reports/review-slice-9.md |
| 10 | fe772223 | same, sonnet (asked) | none | 4d284d25 | pass; a repeat with movement-rows.ts left, given slice 24 | judged by the whole-change review |
| 11 | 4d284d25 | same, sonnet (asked) | none | 5756b9bf | pass; scene-fight-end.test.mjs changed outside its Change; a cut badge of Eksploruj at the right edge seen, outside the task | judged by the whole-change review |
| 12 | 5756b9bf | same, sonnet (asked) | none | cff4d712 | pass; scene-host-failures.test.mjs changed outside its Change | judged by the whole-change review |
| 13 | cff4d712 | same, sonnet (asked) | none | ed1c3a9b | pass; D-322 and D-540 Verification now say no test checks what the met archetype wears, and one does (return step) | judged by the whole-change review |
| 14 | ed1c3a9b | same, sonnet (asked) | none | b5010396 | pass; scene-thing.ts, scene-timeline.ts and scene-picture.ts changed outside its Change; scene-memory.ts at 796 of 800 lines; attack set-up repeated from tests/sim | judged by the whole-change review |
| 15 | b5010396 | same, sonnet (asked) | none | e36ccd0d | pass; test_browser_view_token_values fails on scene-thing.ts:67 since slice 5, given to slice 16; a screen test cannot load pictures in jsdom | judged by the whole-change review |
| 16 | e36ccd0d | same, sonnet (asked) | none | 6f35a320 | pass; page-document.mjs changed outside its Change | judged by the whole-change review |
| 17 | 6f35a320 | same, sonnet (asked) | none | 1ffbf51c | pass | judged by the whole-change review |
| 18 | 1ffbf51c | same, sonnet (asked) | none | 032cf2c4 | pass | judged by the whole-change review |
| 19 | 032cf2c4 | same, sonnet (asked) | none | 18c7a68e | pass; stale statements given to slices 22 and 24 | judged by the whole-change review |
| 20 | 18c7a68e | same, sonnet (asked) | none | 41b7b10e | pass; its Change list was too short, the files that read the removed data changed too | judged by the whole-change review |
| 21 | 41b7b10e | same, sonnet (asked) | trust boundary | 4090ab05 | pass; craftsman-sprites.test.mjs changed outside its Change; the search of the old names still matches made-up names in tests | review FAIL on the how-to, one fix d9c925ae, review PASS |
| 22 | d9c925ae | same, sonnet (asked) | none | fcf257eb | pass; headquarters.css and tokens.css changed (moved from slice 24); D-445 and D-389 still say idle sheet (return step) | judged by the whole-change review |
| 23 | fcf257eb | strongest, claude-opus-5-6 (asked) | trust boundary | 449fc87e | pass; only the hem needed a correction | review PASS, 2 Minor (the hem spike shortened by one pixel, not removed; the report wrongly calls the hidden shield a drawing the human chose), reports/review-slice-23.md |
| 24 | 449fc87e | same, sonnet (asked) | none | 826de63a | pass; tests/quality whole: 1 failure from 3bad38d6 fixed; a third listing of the layers in standing-strip.ts named | judged by the whole-change review |
| 1 | 47e564eb | same, sonnet (asked) | none | 3bad38d6 | pass; also changed tests/sim/encounter-turns.test.mjs outside its Change (for the whole review) | judged by the whole-change review |
| 2 | 3bad38d6 | same, sonnet (asked) | none | 8ff35990 | pass; concern: D-640 hiding is held by no test until slice 4 | judged by the whole-change review |
| 3 | 8ff35990 | same, sonnet (asked) | trust boundary | 66084764 | pass; stale comments named for slices 20-22 | review PASS, 2 Minor (stale statements, owned by slices 20-22; a worn layer named bend overwrites mage-bend.png), reports/review-slice-3.md |
| 4 | 66084764 | same, sonnet (asked) | none | c1ac584f | pass | judged by the whole-change review |
| 5 | c1ac584f | same, sonnet (asked) | none | bb9ea282 | pass; also changed tests/view/worn-layers.test.mjs and drawings-unit.test.mjs outside its Change; guidelines read whole only after the commit | judged by the whole-change review |
| 6 | bb9ea282 | same, sonnet (asked) | none | a5aa19e4 | pass; the page, unit and motion cases written after the code | judged by the whole-change review |
| 7 | a5aa19e4 | strongest, claude-opus-5-6 (asked) | trust boundary | 56b2e69a | pass; also changed tests/view/drawings-list.test.mjs and drawings-page.test.mjs | review PASS, 1 Minor (the craftsman's leather kaftan: a point at the back hem, a spike in the last two dying frames), reports/review-slice-7.md |
| 8 | 56b2e69a | strongest, claude-opus-5-6 (asked) | trust boundary | f1d55bdc | pass | review PASS, 1 Minor (walk lists unchecked cases without a reason), reports/review-slice-8.md |
| 9 | f1d55bdc | strongest, claude-opus-5-6 (asked) | trust boundary | fe772223 | pass; the shield unseen on the dead craftsman, lying on the far arm | review PASS, 4 Minor (shield unseen on the dead craftsman; craftsman shield 2.5 px off the forearm axis; worn-coverage passes if a character names the other's pictures, worn-layers catches it; walk gaps without reasons), reports/review-slice-9.md |
| 10 | fe772223 | same, sonnet (asked) | none | 4d284d25 | pass; a repeat with movement-rows.ts left, given slice 24 | judged by the whole-change review |
| 11 | 4d284d25 | same, sonnet (asked) | none | 5756b9bf | pass; scene-fight-end.test.mjs changed outside its Change; a cut badge of Eksploruj at the right edge seen, outside the task | judged by the whole-change review |
| 12 | 5756b9bf | same, sonnet (asked) | none | cff4d712 | pass; scene-host-failures.test.mjs changed outside its Change | judged by the whole-change review |
| 13 | cff4d712 | same, sonnet (asked) | none | ed1c3a9b | pass; D-322 and D-540 Verification now say no test checks what the met archetype wears, and one does (return step) | judged by the whole-change review |
| 14 | ed1c3a9b | same, sonnet (asked) | none | b5010396 | pass; scene-thing.ts, scene-timeline.ts and scene-picture.ts changed outside its Change; scene-memory.ts at 796 of 800 lines; attack set-up repeated from tests/sim | judged by the whole-change review |
| 15 | b5010396 | same, sonnet (asked) | none | e36ccd0d | pass; test_browser_view_token_values fails on scene-thing.ts:67 since slice 5, given to slice 16; a screen test cannot load pictures in jsdom | judged by the whole-change review |
| 16 | e36ccd0d | same, sonnet (asked) | none | 6f35a320 | pass; page-document.mjs changed outside its Change | judged by the whole-change review |
| 17 | 6f35a320 | same, sonnet (asked) | none | 1ffbf51c | pass | judged by the whole-change review |
| 18 | 1ffbf51c | same, sonnet (asked) | none | 032cf2c4 | pass | judged by the whole-change review |
| 19 | 032cf2c4 | same, sonnet (asked) | none | 18c7a68e | pass; stale statements given to slices 22 and 24 | judged by the whole-change review |
| 20 | 18c7a68e | same, sonnet (asked) | none | 41b7b10e | pass; its Change list was too short, the files that read the removed data changed too | judged by the whole-change review |
| 21 | 41b7b10e | same, sonnet (asked) | trust boundary | 4090ab05 | pass; craftsman-sprites.test.mjs changed outside its Change; the search of the old names still matches made-up names in tests | review FAIL on the how-to, one fix d9c925ae, review PASS |
| 22 | d9c925ae | same, sonnet (asked) | none | fcf257eb | pass; headquarters.css and tokens.css changed (moved from slice 24); D-445 and D-389 still say idle sheet (return step) | judged by the whole-change review |
| 23 | fcf257eb | strongest, claude-opus-5-6 (asked) | trust boundary | 449fc87e | pass; only the hem needed a correction | review PASS, 2 Minor (the hem spike shortened by one pixel, not removed; the report wrongly calls the hidden shield a drawing the human chose), reports/review-slice-23.md |
| 24 | 449fc87e | same, sonnet (asked) | none | 826de63a | pass; tests/quality whole: 1 failure from 3bad38d6 fixed; a third listing of the layers in standing-strip.ts named | judged by the whole-change review |
