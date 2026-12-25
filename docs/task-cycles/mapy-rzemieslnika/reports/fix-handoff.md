# Fix of the findings of the whole-change review

Read .the-way/task-cycle/change/SKILL.md in full and follow it as the agent that fixes a review's findings (the-way's make-change).

- Worktree: the task's worktree, branch task/mapy-rzemieslnika, head f10b33b88bfc27d9400aa3a0772c043fc9347db0. Do not push.
- Findings, the input of this fix: .runs/task-cycles/mapy-rzemieslnika/reports/findings.md. Fix I1 and M1 to M7; answer with evidence a finding you hold wrong. The blocking finding comes from slice 6, commit 8d881a12 (report: .runs/task-cycles/mapy-rzemieslnika/reports/executor-6-report.md).
- Frozen task: .runs/task-cycles/mapy-rzemieslnika/task.md. Plan: .runs/task-cycles/mapy-rzemieslnika/plan.md. Choices Q1 to Q4 of .runs/task-cycles/mapy-rzemieslnika/cycle.md bind.
- Entries of the foundation (M1, M2, M3, M6) are changed only through the skill files the product's AGENTS.md names (read the-way's record-decision under .the-way/elements/decisions/); decision lines of tests follow the template there.
- A sentence the instrument prints may be quoted by tests or a skill: search, line breaks included, and follow. The measurement files of the record are not rewritten; say in the report which printed lines of them are now different, and print the new sentence in the report.

## Limits of this computer

Before a test or a build check that at least 5 GB of memory is free; at most 2 test processes at once; tests/quality and larger packs of tests go in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Never run a test or a build while a measurement runs in this worktree. Do not run the full gate, `progression --full`, nor the quick measurement of all maps: this fix changes a printed sentence, comments, tests' decision lines and prose, no number. Where you find it must change a number, stop and report.

Write your report to .runs/task-cycles/mapy-rzemieslnika/reports/fix-report.md and return the short answer.
