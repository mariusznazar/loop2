## Notes of the orchestrator

- The branch holds parts 31 and 33 of the other task (f38013ce); find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-213 702-791, D-206 4033-4101, D-140 7603-7678, D-144 7759-7828, D-150 8003-8025, D-580 8090-8114, D-582 8116-8129, D-177 8184-8232, D-581 8845-8858, D-121 8974-9085, D-487 9363-9378, D-309 11676-11716. Row 4 of the plan's table is D-582, row 8 D-309, row 9 D-150, row 10 D-495, row 18 D-121, row 1 D-580.
- The comment about a turn lost to „Zawierucha” that your *Goal* names stands near the record of a turn in `types.ts`.
- The saved game is at version 28 (slice 5, a9e5d137); it does not rise again.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate. Another agent reviews slice 5 in a side worktree at the same time.
- Before your change, these tests are red from unfinished parts 37–39 of the other task and are not yours: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
