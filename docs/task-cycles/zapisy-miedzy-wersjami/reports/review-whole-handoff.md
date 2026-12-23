# Review of the whole change

Root: the worktree of the task (every path starts with it; the main checkout outside it is the main checkout and is never written). Branch task/zapisy-miedzy-wersjami. Base 32172129, head 450e7852.

Method: `.the-way/task-cycle/review/SKILL.md` whole, and `.the-way/task-cycle/review/whole_change.md`. Variant: the review of the whole change.

Record directory, `R` = .runs/task-cycles/zapisy-miedzy-wersjami/:
- the frozen task `R/task.md` (whole), the spec `R/spec.md`, the plan `R/plan.md`;
- report path: `R/reports/review-whole-report.md`; directory for working copies: `.runs/review-whole/`.

## Slices: range, and whether it had a review of its own

- Foundation entries: 32172129..93f757ab — own review: no; mechanical check: commit present, worktree clean; concerns P3, P4
- 1: 93f757ab..e05a44b7 — own review: no; mechanical check: clean; 7 files, 2 outside *Change* (programs-pull.ts, programs-reset.ts) passed to the whole review; focused tests, typecheck and size test pass; the foundation check's 5 reports in saved-game-controls.test.mjs are lines about „Zacznij od zera” moved from program-list.test.mjs, red on the base and planned to stay until slices 26 and 29; no red run of the new case; phone layout not walked
- 2: e05a44b7..a97b6b23 — own review: no; mechanical check: clean; 5 files, all in *Change*; focused tests and typecheck pass; 10 foundation-check reports in previous-save.test.mjs are the planned „Zacznij od zera” quotations, the same on the base
- 3: a97b6b23..5cffabc4 — own review: yes
- 4: 5cffabc4..75edb237 — own review: no; mechanical check: clean; 5 files (guidelines/coding-content-data.md added to *Change* by the plan); focused tests pass; no foundation-check report on the slice's files
- 5: 75edb237..6fbda7b0, formatting 90e49373 — own review: no; mechanical check: clean; 8 files; focused checks and typecheck pass; Prettier failure found by slice 6, fixed by the slice's executor in 90e49373
- 6: 6fbda7b0..fb88842e — own review: no; mechanical check: clean; 9 files; focused checks and typecheck pass; no foundation-check report on the slice's files; run-readouts.ts of *Change* not edited, with its reason; places it named added to the goals of slices 10 and 32
- 7: 90e49373..0061e82a — own review: no; mechanical check: clean; 6 files, all in *Change*; focused checks, typecheck and size test pass; tests written after the code; repeat of the gone words given to slice 34, added at the end of the plan; chronicle and end window say the words without the warning colour, left to the whole review
- 8: 0061e82a..2087d7d4 — own review: no; mechanical check: clean; 4 files, all in *Change*; focused tests pass, fail 7 of 13 on the base code; code written before the tests
- 9: 2087d7d4..29172095 — own review: no; mechanical check: clean; 4 files; focused tests, typecheck, size test pass; new test fails 6 of 7 on the base; widened types leave errors only in trip-plan.tsx
- 10: 011689f4..db5c613b — own review: no; mechanical check: clean; 5 files; focused tests, typecheck, size test pass; test written after the code
- 11: db5c613b..0f33923b — own review: yes
- 12: 312462eb..cd177436, fix ca5dcaec — own review: yes
- 13: ca5dcaec..0624e0dc — own review: no; mechanical check: clean; 3 files, all in *Change*; focused tests pass; foundation check names no file of the slice; the executor started an empty python heredoc once and stopped it; duties of the callers given to slices 18 and 23
- 14: 0624e0dc..7a4677f5 — own review: no; mechanical check: clean; 5 files, all in *Change*; focused tests and tsc pass; foundation check names no file of the slice; the executor twice edited the main checkout and reverted, main checkout verified clean
- 15: 7a4677f5..e8ed69c1 — own review: no; mechanical check: clean; 5 files, all in *Change*; focused tests pass; foundation check names no file of the slice; archetypes never added by the completion, as the spec says; practice 0 is Slice 16
- 16: e8ed69c1..953724f9, fix 45fccb50 — own review: yes
- 17: 45fccb50..0395db74, fix 236d4508, extra fix 1c988ff1 — own review: yes
- 18: 1c988ff1..d728b055, fix 98cb893a — own review: yes
- 19: 98cb893a..a8b71961 — own review: no; mechanical check: clean; 3 files; focused tests pass; no move out of saved-game.test.mjs (slice 18 had made it); seven documents, two fields exempt from holding a value
- 20: a8b71961..dd32fc46 — own review: no; mechanical check: clean; 3 files; focused test passes; the invariant test was not seen failing on a break of the product; trip positions, waiting practice and renames not covered
- 21: dd32fc46..25175830 — own review: no; mechanical check: clean; 2 files, all in *Change*; focused test passes; new tests not seen failing; the Slice 20 test seen failing on a break
- 22: 25175830..7be50915 — own review: yes
- 23: 7be50915..3e8ac6d9 — own review: no; mechanical check: clean; 4 files; focused tests pass, the announced case of page-screens-by-address now passes; a Programy reset keeps the counts while a run goes on, since the load refuses null there
- 24: 3e8ac6d9..78b56570 — own review: yes
- 25: 78b56570..5480ca63 — own review: no; mechanical check: clean; focused tests and typecheck pass; foundation check names no file of the slice
- 26: 5480ca63..42b304a9, fix 6f526412 — own review: yes
- 27: 6f526412..fead1599 — own review: no; mechanical check: clean; focused tests pass; one rule in kitchen-sink.css beyond *Change*; the executor edited the main checkout twice and reverted, verified clean; computer layout not looked at after the last stylesheet fix
- 28: fead1599..11df392f — own review: no; mechanical check: clean; 4 files, all in *Change*; focused tests pass; main checkout clean
- 29: 11df392f..787ff920 — own review: no; mechanical check: clean; 10 files, 3 test files beyond *Change* with reasons; focused tests pass; walk partial (run in progress, loop, reload, touch not checked); focus falls to the page after a part reset, given to slice 30
- 30: 787ff920..36d0160f — own review: yes
- 31: 36d0160f..fd293e0e — own review: no; mechanical check: clean; files beyond *Change* with reasons; focused tests pass; walk partial: a reset or restore with a run, unsaved copy changes or a loop, and a stored save of version 23, not walked
- 32: fd293e0e..089367dd — own review: no; mechanical check: clean; 6 guideline files, the styleguide among them beyond *Change*; both grep checks pass; foundation check names no file of the slice
- 33: 089367dd..e281c7c6 — own review: no; mechanical check: clean; 4 files; accounts-screen test passes; foundation check names no file of the slice; old mentions left outside *Change* given to slice 37
- 34: e281c7c6..c0680cf0 — own review: no; mechanical check: clean; 2 files, all in *Change*; focused tests and typecheck pass
- 35: c0680cf0..ecb7a2b4 — own review: no; mechanical check: clean; 2 byte-identical copies; deploy-skill test and instruction check pass
- 37: ecb7a2b4..2623bb39 — own review: no; mechanical check: clean; focused tests and typecheck pass
- 36: 2623bb39..450e7852 — own review: no; mechanical check: clean; deploy skill copies and four test files; foundation check 0 errors, two listed notices for the request

## Reports

- Foundation entries: `R/reports/foundation-report.md`, `foundation-report-2.md`, `foundation-report-3.md` (whichever stand; slice 1 had no review of its own).
- Executors of the slices with no review of their own, and of the slices that took a walk over: `R/reports/executor-<n>-report.md`.
- A repair outside the slices: `R/reports/view-repair-report.md` (commit 22fcdf23).
- Minor and out-of-scope findings of the slice reviews: in `R/reports/review-{3,11,12,16,17,18,22,24,26,30}-report.md`; grade each as a finding of this review.

## Rulings of the human's day advisor, given for the human during the cycle

- Q15 (in task.md): unsaved changes of the copy of a closed map run are kept as a new program.
- The notice of carrying stands until the player closes it (D-286 and D-96 say it).
- Lost practice of an outing is not named in „Przepadło” (point 4 of the task accepts the loss). Settled, not a finding.
- One extra fix round of Slice 17 was allowed.

## What the walks left unchecked

The walks of slices 29 and 31 did not all cover: a reset or restore with a map run in progress, with unsaved changes of its copy or with a loop, a reload after each, and a stored save of version 23. Read the report of slice 31 for what it did; where a case stays unwalked and you can walk it (`.claude/skills/loop2-play/SKILL.md`), walk it and say what you saw.

## Limits

Run one Node test run at a time and never the whole gate `npm test` with no file: CI runs it on the request. No `python -` with a heredoc. Where StrykerJS is called for, mutate only line ranges the change touched and stop it at 30 minutes. Leave no process, server or browser running.
