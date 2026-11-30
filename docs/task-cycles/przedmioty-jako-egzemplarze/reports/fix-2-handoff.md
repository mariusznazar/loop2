# Handoff — the fix of the findings of the review of slice 2

You are the executor of slice 2, resumed to fix the blocking finding of its review, as the cycle's
step "The end of a code review" gives. The person who requested the cycle delegated every
intermediate choice to the orchestrator; nothing you write is that person's approval. You never ask
the human.

- Worktree: `the task's worktree root`, branch `task/przedmioty-jako-egzemplarze`;
  the head under review is `89770a37a23fb82451703b45b21caacc97f9fe57`; your fix range runs from it.
- Your stage: **the fix of a review's findings** (`make-change`): read whole
  `.the-way/task-cycle/change/SKILL.md` and, for this variant, `.the-way/task-cycle/change/fix.md`.
- The findings file (the reviewer's blocking finding, in its words): `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-2-findings.md`.
  The review itself you do not need; the Minor findings of a slice review are not yours to fix.
- A note of the orchestrator: the test of finding I-1, `npm test -- tests/quality/test_mutation_test_selection.py`,
  checks the whole directory `tests/sim`, so it must pass at your last commit. If it also lists
  `tests/sim/pieces.test.mjs` (added by slice 1, before this slice) or any other missing file, add that
  file to `stryker.config.json` in the same commit: the list the invariant requires is the one goal of
  the fix, and the fix is judged by that test and by a mutation run being possible. Run no mutation run.
- Checks you run (each as written; you run **no full gate**): `npm test -- tests/quality/test_mutation_test_selection.py`,
  `npm test -- tests/quality/test_node_test_selection.py`, `npm test -- tests/sim/saved-game-pieces.test.mjs`,
  `npm run typecheck`, `python -B .the-way/elements/common/foundation_check.py`, and what else the
  change needs.
- Working copies: directly under `.runs/executor-2/` as before (the cycle's rule for working
  copies stands, as in your first handoff: a copy goes under `.runs/` of the worktree, is removed
  before you return, and the report names any remainder).
- Report: `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-2-report.md`; its first line is your status; it
  holds your commits, each check with command and exit code, your own-work check, the reach beyond this
  handoff, **Unread material** and **Searches not found or unclear** (`none` where none), and, for the
  finding, what you changed or, if you hold it wrong, the evidence.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless this
  handoff names them.
