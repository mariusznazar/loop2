# Handoff 2 — executor of slice 22 of the task katalog-przedmiotow

Your first handoff (`executor-22-handoff.md`) holds, with this addition. Your slice is `2cdc9be2`.

Your report names places outside your *Change* that your slice made stale. Change now those that no later slice's *Change* holds: the *Verification* of D-58, D-478, D-481, D-471, D-337 and D-333 in `foundations/decisions.md`. Say what the tests hold since your slice and what stays unheld (the shield's part, which the next slice makes, and what the later screens' slices make). Change no binding sentence, D-333's included: the task leaves D-333 as it is. A decision is written by following `.the-way/elements/decisions/skill/SKILL.md`; add `// decision:` lines to your tests where the entry's rules ask for one; run `python -B .the-way/elements/common/foundation_check.py` after, and the test files you change; run `npx prettier --check` on them. Commit on the task branch, files by path.

`src/browser/view/body-row.ts`, its explanation and its comment, goes to a later slice.

Name the files in your report as changed outside your *Change*, `tests/sim/data.test.mjs` of your first commit among them. Write the report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-22-report-2.md` (an input of the cycle's scripts, so a file), with your checks, **Unread material** and **Searches not found or unclear**. Your working directory is `.runs/executor-22/`, by the same rule; remove it before you return. The limits of your first handoff hold.
