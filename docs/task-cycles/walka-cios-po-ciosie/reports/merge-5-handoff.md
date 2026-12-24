# Handoff - merge of main (hints of errors, PR 256)

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human.

- Worktree: `the worktree`, branch `task/walka-cios-po-ciosie`, clean at its head.
- Change: merge `origin/main` into the branch with a merge commit and resolve the conflict (`src/browser/sim/run-readouts.ts`), keeping what both sides do. Main brought the hints of errors in the program editor, the screen of a map run and the tutorial. This branch draws the fight turn by turn and bounds the count of turns in that file. Where both took one decision number, this branch keeps D-830 to D-849.
- Read `guidelines/coding.md` first. Others are waiting for this request: keep to what the merge needs.
- Checks: `npm run typecheck`, `npm run build` (outside the queue, 5 GB free); in the background through `python the shared queue script of the main checkout --`: `node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"`, and every test file of `tests/invariants/` and `tests/quality/`; `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, prettier and eslint on resolved files. Never the full gate. At most 2 test processes.
- Commit by path, English message; never push; never bare `git stash`.
- Report: `docs/task-cycles/walka-cios-po-ciosie/reports/merge-5-report.md`: each conflict and resolution, checks with exit codes, "Unread material", "Searches not found or unclear". `cycle.md` is not yours to read.
