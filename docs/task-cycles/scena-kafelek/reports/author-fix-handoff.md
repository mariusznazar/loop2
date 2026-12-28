# Handoff — the fix of a review's findings

- Worktree: the task's worktree, branch task/scena-kafelek.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Findings: `reports/review-whole-findings.md` (in `.runs/task-cycles/scena-kafelek/`). The probe and the alteration of the reviewer: `reports/mutate-fire.mjs`, `reports/probe-fire.mjs`.
- The fix's range starts at 7fd82ab5.
- Report path: `.runs/task-cycles/scena-kafelek/reports/author-fix-report.md`; the file is the input of the cycle's scripts. If the write is refused, return the report whole as your answer.
- Your directory for working copies stays `.runs/author/`.
- The rules of the human from your first handoff hold. Added since: every larger batch of tests goes through the shared queue `python <main checkout>.runs/heavy/heavy.py -- <command>`, in the background; read the free memory (at least 5 GB) before every test run and build.
