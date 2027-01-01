# Handoff — fix of the findings of the review of the whole change

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: the one fix of a review's findings, with `make-change`: .the-way/task-cycle/change/SKILL.md (read it whole; a file it names only when the step that names it comes).
- Worktree (work from its root and commit there, on its branch): .runs/slice-33 . Its `node_modules` is a junction: do not run `npm ci`, never delete it.
- Findings file: docs/task-cycles/pierwsza-podroz/reports/review-whole-report.md. Fix the blocking finding and all 15 Minor ones. The blocking one is already mended by commit 28dc81711, which is merged into your base: check it and say so. The "out of scope" item needs nothing.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. Plan: docs/task-cycles/pierwsza-podroz/plan.md.
- For Minor 4, add the `decision:` lines as the-way's template of decisions gives them (.the-way/elements/decisions/template.md, Verification) and correct the entries that then read as checked; foundation entries are written by the method of `.claude/skills/the-way-record-decision/SKILL.md`, read as a file. For Minor 15, walk the listed items in the running game (`.claude/skills/loop2-play/SKILL.md`), headless, one browser at a time with 6 GB free, each with a verdict; a fault found goes into your report, and you mend it where the mend is small and within the task.
- A Minor finding you judge wrong or not worth mending you leave, with the reason in your report under **Defects left uncorrected**.
- Report: docs/task-cycles/pierwsza-podroz/reports/fix-whole-report.md. Your directory for working copies: .runs/slice-33/.runs/fix/ .
- Limits of this computer: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view`; 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); `tests/quality`, `tests/browser` and larger packs through `python .runs/heavy/heavy.py -- <command>`, waiting by a loop on the condition. Do not push and do not merge.
- New decision numbers up to D-1489 belong to this task. Code, comments and commit messages in English; `git add` by explicit paths.
