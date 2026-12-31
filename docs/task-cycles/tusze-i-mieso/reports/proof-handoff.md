# Handoff — preparation of the rebuild proof

Stage (not a slice, no code of the product changes, no commit): prepare the `sweep` proof of step 2 of `docs/task-cycles/tusze-i-mieso/plan.md` and prove that your script works; do not run the whole measurement.

- Worktree (work from its root): the worktree of the task. Another agent is writing `foundations/` there now; touch no tracked file.
- Your directory: `.runs/proof/`. Make the checkout of the base 41339c38bb9069d641334a831165bf981af6c45c with `git worktree add --detach .runs/proof/base 41339c38b`, populate its `.the-way` only if the run needs it, install its dependencies (`npm ci` through the queue below) and keep it: the orchestrator removes it later. This copy stays after you return.
- What the proof is: `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation". Read that section and what it points at, not the whole skill.
- Write `.runs/proof/sweep_all.py <checkout> <outdir>`: for every program of `REFERENCE_PROGRAMS` in `tests/sim/reference-programs.mjs` of that checkout it derives the flags the section gives (map, ranks, gear, chest, overlay for another archetype), builds once, runs `sweep` on the seeds 1-500 and writes `<outdir>/<program>.json`; it skips a file already written, so an interrupted run resumes; it prints one line per program with its time and ends with a list of those that failed. Run it with at most 2 processes at a time.
- Prove it: run it on the base checkout for three programs, one of them of the craftsman or the cook with an overlay (add an option for a subset), then report how long one program takes and the estimate for all of them.
- Machine limits: at least 5 GB of memory free before a build or a test; a wait is a loop, never a fixed long sleep; `npm ci` and larger batches in the background through `python <the shared queue script of the main checkout> -- <command>`.
- Report: `docs/task-cycles/tusze-i-mieso/reports/proof-report.md` — the command that runs the whole proof on a checkout, the number of programs, the time estimate, what could not be derived, **Unread material** and **Searches not found or unclear** (each `none` or a list).
