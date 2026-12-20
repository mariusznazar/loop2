# Handoff — the return step (task podzial-game-i-run)

You are the one author, resumed for the return step (step 11 of the cycle). Worktree
`the root of the task's worktree`, branch `task/podzial-game-i-run`, head `02271471`
(whole-change review: PASS 4b01f04d; fix of M1 and M7: PASS 02271471).
Method: `.the-way/task-cycle/change/SKILL.md` (section 1, the return step) and
`.the-way/task-cycle/skill/return_step.md` — read the latter whole now. Where it writes an entry it follows
`.the-way/task-cycle/skill/foundation_step.md`.

Do: compare with the code the entries the change writes or changes (D-35, D-425, D-248, D-25, D-190, D-71
and the rows of *Settlements to record*), the part map for `simulation`, and run the search by the names and words
the code adds (`resurrection.ts`, `run-readings.ts`, `landing.ts`, `safe-moment.ts`, `teamAfterFirstCompletion`,
`withUsesAt`), plus every other place that states as what holds today what the change altered (comments, test case
names, guidelines, `.md` files — `guidelines/coding-simulation-module.md` row for `knowledge-seen.ts` is outside the
task). Correct whatever no longer matches in a commit; if nothing mismatches, commit nothing and say so.
Do not add an entry for something the task excludes; the review's Minor findings outside scope (types.ts re-export,
loop.ts guard copies, reach of row 3, knowledge-seen row) are no foundation entries and are not yours.
Run no npm test, progression, full Stryker. Run `python -B .the-way/elements/common/foundation_check.py` if you changed a foundation file.

Report: `.runs/task-cycles/podzial-game-i-run/reports/author-return-report.md` with the sections the
record's *Return step* lists (foundation compared with code, decisions, invariants, environment facts, glossary
terms, part-map changes, projected entries, rows of settlements and where each went), plus checks with commands and exit codes,
Unread material, Searches not found or unclear, and working copies (directory `.runs/author-return/`, removed
before you return). Return status, commits, check result and report path.
