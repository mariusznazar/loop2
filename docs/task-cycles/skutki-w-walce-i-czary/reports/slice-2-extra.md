## Notes of the orchestrator

- Current ranges of the entries in `foundations/decisions.md` (the foundation entries of stage 1 are written, commit 6f5f50a5; where they differ from the plan's ranges, these hold): D-18 299-323, D-140 7600-7675, D-141 7677-7702, D-144 7757-7826, D-146 7899-7922, D-147 7924-7982, D-150 8001-8019, D-580 8084-8108 (row 1), D-193 8290-8311, D-440 14501-14550 (row 6), D-444 7547-7560 (row 7), D-498 8772-8785. Row 2 is D-140, row 3 D-144, row 5 D-147. Slice 1 (commit ac1f7e9e) changed `src/browser/sim/types.ts`, `data/actions.ts`, `combat.ts` and `combat-spells.ts`, so find a named place there by search, not by the line range.
- From the report of slice 1: `leftOn` in `combat-spells.ts` runs after `castInCombat`, once in `characterTurn` after any action; `Fight.lasting` holds at most one entry per kind with `turns` still to come, and slowing needs more than the turns left to know its first, third, fifth turn.
- Four quotations of the changed D-144 sentence in `tests/sim/weakening.test.mjs` (lines 112, 167, 182, 201) no longer follow the decision; your slice holds that file.
- Slice 3 is made at the same time in another worktree (the paragraph of a fight); you do not touch its files.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate.
