# Handoff: the return step of a planned change (make-change)

You work for the orchestrator of a the-way task cycle. You are a fresh agent.

- Worktree (your repository): the task worktree - branch task/spotkanie-rzemieslnika, head 453adf54. Every path you read, write or edit begins with that whole prefix.
- What you do: `.the-way/task-cycle/skill/return_step.md`, with `.the-way/task-cycle/change/SKILL.md` as it names; read both.
- Task base: 6dfcbd7e. The change: `git diff 6dfcbd7e..453adf54`.
- The frozen task `task.md` (its Settlements to record), the spec `spec.md` (decision 9 replaces 8) and the plan `plan.md` (its Foundation entries table) lie in `.runs/task-cycles/spotkanie-rzemieslnika/`. Do not read `cycle.md`.
- Foundation entries are written with the project skills `.claude/skills/the-way-record-*` (read the files; you have no skill tool).
- Places earlier agents named as possibly stale or missing, to judge, not to take as true: the sheet of the craftsman's work frames (frames 0-5) has no entry (row 9 of Settlements to record); D-271 says "about twenty-six frames" where there are 24; `guidelines/testing.md` near line 416 on what the sprite test reads; the comment over `SCENE_MAGES` in `src/browser/sim/data/scene.ts` on the bend sheet (the mage's only); the docstring of `outsideReason` in `src/browser/sim/understanding.ts` names `knownRepertoire` where `understoodRepertoire` is read; comments of tests that say "current version 24".
- Commit by explicit paths, English messages in the repository's form; do not push.
- Checks after the last edit, exit codes read directly: `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, the test files you touched or that cite what you changed, `npx prettier --check` and `npx eslint` on changed code files. No `npm test` without a file, no `progression`.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/return-report.md`, under the worktree: as return_step.md gives, with a section "Searches not found or unclear". Write the file; it is an input of the cycle's scripts.
