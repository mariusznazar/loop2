## Notes of the orchestrator

- The branch holds slices 6–8 and 10 and parts 31 and 33 of the other task (54d1999f); find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-213 702-791, D-206 4033-4101, D-548 4580-4597, D-143 7735-7757, D-144 7759-7828, D-150 8003-8025, D-580 8090-8114, D-582 8116-8129, D-495 8741-8757, D-581 8845-8858, D-121 8974-9085, D-128 9255-9313, D-290 11468-11501, D-309 11676-11716, D-440 14537-14586.
- Other agents work at the same time in other worktrees of this task. Run focused test files only, one at a time, never two builds of your own at once; never the full gate and never the full `progression`. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
- Your worktree is a side worktree, on its own branch; the orchestrator brings your commits to the task branch.
- Slice 9 is made at the same time in another worktree, so do not run `tests/sim` or `tests/view` whole: run your ten files, and the orchestrator runs the two directories after both slices stand on the task branch.
- Rows of the plan: 9 and 10 are D-495, D-496, D-497 and D-581, 11 D-143, 12 D-128, 13 D-581, 16 D-143, 17 D-128, 18 D-121, 20 D-290.
