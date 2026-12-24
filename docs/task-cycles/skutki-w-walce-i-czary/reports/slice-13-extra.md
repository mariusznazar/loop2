## Notes of the orchestrator

- The branch holds slices 6–8, 10 and 11 and parts 31 and 33 of the other task (your base is 8d514017); find a named place in code by search, not by a line range.
- Your worktree is a side worktree, on its own branch; the orchestrator brings your commits to the task branch. Slice 9 (the saved game) is made at the same time in another worktree, and so is the other of slices 12 and 13.
- Run focused test files only, never two builds of your own at once; never the full gate and never the full `progression`; do not run `tests/sim` or `tests/view` whole. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
- Today the data hold the icon `whirlwind` for both spells, a stand-in; `tests/sim/spells-data.test.mjs` leaves the two spells out of its list for the icon test, which your slice completes (report of slice 11).
- Your walk in the browser, if the slice has one: one browser at a time on this computer (other cycles use it too) and at least 6 GB free.
