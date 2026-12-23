# Draft of the request's description

Root: the worktree of the task (never write outside it). `R` = .runs/task-cycles/zapisy-miedzy-wersjami/. Write `R/request.md` and nothing else; publish nothing, commit nothing.

Read whole: `.the-way/task-cycle/skill/request_template.md`, `.the-way/task-cycle/skill/long_checks.md`. Sources: `R/task.md`, `R/spec.md` (Decisions), `R/cycle.md` (questions and rulings table C1, Q15, S1, P1-P4, A1-A7; Verification; slices), `R/reports/` (whole-change review and its fix reviews, fix-whole-report.md, return-report.md, review-return*.md, foundation-report*.md, the Minor findings of the slice reviews, screenshots-report.md).

Block language: Polish with full diacritics, plain words. Top part in English, plain words, no file names or entry identifiers.

Facts the description must carry, ordered by the template's kinds:
- The day advisor decided for the human while he slept: say so where a ruling is named (A2, A5, A6, A7).
- Both departures from the process (A5: extra fix round in slice 17; A7: extra fix round after the whole-change review) with their reasons, among what the human accepts.
- Lost practice of an outing is not named in three cases (A6): an open finding, accepted by the day advisor.
- How the reset during a map run (the Critical finding, now fixed) was checked in the real game: quote the reviewer's lines in `R/reports/review-whole-fix2-report.md`, translated in the Polish block.
- The screenshots with the embed addresses of screenshots-report.md (window and notice, computer and phone, loss notice). The item „hammerstone” on the notice pictures is an identifier invented for the test save: say so. The window is taller than a 720/740 px screen, so the player scrolls to the buttons.
- A check the human can do by hand, with steps: whether his own saved game of version 24 carries over whole (the task asks the request to ask him). It is his first entry to the server after the break; the server holds one previous save, „Przywróć poprzedni zapis” brings it back.
- A4 remarks of the foundation review: made F-38, F-40, F-41 part a, #183-5, #195-10, #231-14 (already met); not made F-39 (split database.ts: not grown past the size limit) and #227-2 (mutation run over saved-game.ts): propose a task. A1: D-255 and D-256 checked, no binding sentence altered. Restore reference of the deploy skill corrected.
- StrykerJS in the review of slice 3 was stopped unfinished after about 29 minutes: a long check, handle as long_checks.md gives. StrykerJS over the whole change not run.
- foundation_check `listed:` lines `trip-run-end` and `understanding-order`: say what the sentences now say.
- The branch must be merged whole (no partial merge: pull of programs removed first, restore added last).
- A new shared checkbox component was added. A gone action is written capitalised, as a rule reads today („Wytwórz — Tłuk”), while the task's example has lower case.
- The final gate is CI on the last head (the full gate was not run on this computer). Node tests last full run: 5882 of 5882 pass (after the fixes).
- Minor findings left: those the fix reviews say remain or are partly fixed, and the old lower-case example left in foundations/decisions.md, and pairs of examples not moved under tests (return report).
- Cost, record link, request URL, CI results: write `TBD` for the orchestrator.

Then run `python -B .the-way/task-cycle/request_check.py R/request.md --task R/task.md` and `python -B .the-way/task-cycle/private_paths_check.py R/request.md` until both exit 0 (TBD may stay). Report back: the check results and anything you could not establish from the sources.
