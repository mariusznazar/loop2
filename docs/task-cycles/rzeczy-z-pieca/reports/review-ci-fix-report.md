PASS c6ef0182c57afe9926b8901d4194d9472417a850

Review of one commit, `HEAD~1..HEAD` (c6ef0182c): in `src/browser/sim/data/items.ts` the inferred type parameter `Element` of `KnownKeys` is renamed to `Entry`.

## Findings

Critical: none. Important: none. Minor: none.

**The finding of CI: fixed.** `Element` is on the list of host names in `tests/invariants/test_simulation_isolation.py:135`, and that test now passes. Both places of the name are changed, no other `Element` is left in `src/browser/sim`, and `Entry` hides no name of the file. The commit changes a type alone, so the built code is the same and the check of the worn rows keeps its meaning.

My earlier reviews passed this name: they listed the invariant tests I ran, and this one was not among them.

**Declined to judge:** none

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git status --short` | 0 | clean before and after |
| `npm run typecheck` | 0 | |
| `python -B scripts/test.py tests/invariants/test_simulation_isolation.py` | 0 | 6 pass |
| `python -B scripts/test.py tests/invariants/test_simulation_type_check.py` | 0 | 4 pass |
| `npx prettier --check`, `npx eslint` on the file | 0; 0 | |

**Not run:** the isolation test on the parent commit (its failure is taken from CI), the probe with a misspelled key again (a pure rename), and the full gate, which CI runs on the request. The two commits between 76fa8504b and this one (b6d83a2b3, 36e2fdf9a, the record of the cycle added and removed) lie outside the range and were not reviewed.

No command ran longer than 15 minutes.

**Reaches beyond the dispatch:** none. **Working copies:** none; no command left queued or running.

**Unread material:** none

**Searches not found or unclear:** none
