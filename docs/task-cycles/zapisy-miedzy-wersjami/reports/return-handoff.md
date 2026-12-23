# The return step

Root: the worktree of the task (every path you read or write starts with it; the main checkout outside it is the main checkout and is never written). Branch task/zapisy-miedzy-wersjami, head f400095e, base of the task 32172129. The review of the whole change and of its fixes have passed.

Read whole: `.the-way/task-cycle/skill/return_step.md`, `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/change/SKILL.md`. Open an element's `SKILL.md` when you write an entry of that element.

Record directory `R` = .runs/task-cycles/zapisy-miedzy-wersjami/: the task `R/task.md`, the spec `R/spec.md`, the plan `R/plan.md` (its Foundation entries), `R/reports/foundation-report.md`, `foundation-report-2.md`, `foundation-report-3.md`.

Known to be open, besides your own search:
- D-402 says one sentence stands above the game after a part reset; since f400095e what a reset loses stands as a loss notice of its own (D-286).
- The example of D-547, and the same example near `foundations/decisions.md` D-308 to D-310, write the target of a gone action in lower case („Wytwórz — tłuk”); the game writes it as a rule reads today, „Wytwórz — Tłuk”.
- The day advisor asked to check whether the change touches D-255 and D-256, and to record the result: say it in your report.
- Rulings of the day advisor made in the cycle, to hold against the entries: the notice of carrying stands until closed (D-286, D-96, already changed); lost practice of an outing is not named.

Checks after your commits: `python -B .the-way/elements/common/foundation_check.py` (0 errors before), `python -B .the-way/instruction-files/check_instructions.py`, and the focused tests of any test file you change. One Node test run at a time, never `npm test` with no file. No `python -` with a heredoc, nothing left running. Commit by path, in English. Report: `R/reports/return-report.md`, naming the place each settlement you write went to.
