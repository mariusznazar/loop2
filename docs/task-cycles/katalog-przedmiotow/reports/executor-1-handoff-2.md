# Handoff 2 — executor of slice 1 of the task katalog-przedmiotow

Your first handoff (`executor-1-handoff.md`) holds, with this addition. Your slice is `acea52f5`; the head is the same.

Your report names places outside your *Change* that still state what you altered, and no later slice's *Change* holds their files. Change them now, each by the rule of its place, and commit them on the task branch, files by path:

1. `src/browser/view/program-editor.ts`, the comment of `ResourceAction` (your report: lines 129–133). Change the comment alone. The file is of the part `browser-view`: read `src/browser/AGENTS.md` and `guidelines/coding-browser-module.md` before you change it.
2. `foundations/decisions.md`, the passages of *Verification* of D-380, D-63, D-72, D-177 and D-363 that say no test holds something your new cases now hold in part: say what the tests hold and what stays unheld. Change no binding sentence. A decision is written by following `.the-way/elements/decisions/skill/SKILL.md`; run `python -B .the-way/elements/common/foundation_check.py` after.

The two places `tests/invariants/test_simulation_inputs.py` holds go to the slice that already changes that file.

Name these files in your report as changed outside your *Change*. Write the report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-1-report-2.md` (an input of the cycle's scripts, so a file), with your checks, unread material and searches. Your working directory is `.runs/executor-1/`, by the same rule. The limits of your first handoff hold.
