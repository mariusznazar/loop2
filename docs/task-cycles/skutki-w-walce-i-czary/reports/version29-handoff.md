# Handoff — join `main` with the orders mechanism; the saved game becomes version 29

You reconcile two tasks in a task cycle of the-way, with `make-change` (`.the-way/task-cycle/change/SKILL.md`). The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-s29`, branch `task/skutki-w-walce-i-czary-s29`, at e07f6542, with `node_modules`. Merge `origin/main` (7abc3c23, the orders mechanism, saved game version 28) into it. Read `guidelines/coding.md`, `guidelines/testing.md` and, for views, what `AGENTS.md` names.
- This task's saved game version 28 becomes 29: `main`'s 28 keeps its meaning, this task's migration step goes on top of it. Make both hold: the carrying from 27 (through 28 to 29) and from 28. The decisions of this task that name the version say 29 (`.claude/skills/the-way-record-decision/SKILL.md`, read as a file); read both sides' entries on the saved game.
- A test of the carrying must cover a craftsman with bought ranks in the four new trees of the crafting task (now in `main`), so far checked only by hand: carried from 27 and from 28, the ranks and practice stay. Add what the existing tests lack.
- Confirm by diff and state in the report whether `main`'s change touches anything the balance measurement counts (curves of practice, tiers and prices of branches, healing, reference programs, `balance/`, simulation code a map run without orders passes through).
- Then: `npm run build`, `npm run typecheck`, the foundation check, prettier on the changed files, the Node tests over `tests/sim`, `tests/view`, `tests/balance`, `tests/*.test.mjs` with `--test-concurrency=2`, the size and cross-part and mutation-list test files. Another agent measures balance in the other worktree: start heavy runs only with 6 GB free. No `progression`, no full gate.
- Commit the merge and your changes; push nothing.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/version29-report.md`, written as a file.
