# Handoff — review of a balance fix and of a merge of `main`

You review, read-only, as an agent that did not make the change, in a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-s29`, detached at 4d842ba6, with `node_modules`. A balance measurement runs at the same time in the task's own worktree; leave that one alone.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Under review: (1) commit 3f6e5392, the fix of a failed balance measurement: „Szron” slows for 2 turns instead of 4 (`git show 3f6e5392`; author's report `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/diagnose-report.md`); (2) commit 855f8ca8, the merge of `main` 7abc3c23 (the orders mechanism, saved version 28) that raises this task's saved game to 29 (author's report `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/version29-report.md`), and 4d842ba6 that joins the two. The other task's own commits are not yours to review. The frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`.
- Questions: are the tests that moved to the new number as strong as before; does any text, comment or foundation entry still say 4 turns for „Szron”; do the two sides of the merge hold together, and does the carrying of a saved game from 27 and from 28 keep everything; which foundation entries `main` brought bear on the parts this task touches. The wording of the description of „Szron” is fixed by the frozen task.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-final-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-final/`.
- Memory: a measurement runs beside you: focused Node test files only, one at a time, at most 2 processes; no full gate, no `progression`, no browser.
