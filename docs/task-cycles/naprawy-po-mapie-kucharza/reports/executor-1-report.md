# Executor report — slice 1 (zasady karmienia w pliku karmienia)

**Status:** done

**Commits:** `cd4050be8` on `task/naprawy-po-mapie-kucharza` (base `98dace9c4`). Nothing pushed.

## Files changed

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/character.ts` | 18 | 0 |
| `src/browser/sim/fed.ts` | 40 | 3 |
| `src/browser/sim/landing.ts` | 2 | 31 |
| `src/browser/sim/run.ts` | 2 | 6 |

Total: 4 files, 61 insertions, 38 deletions (`git show --stat cd4050be8`).

## What changed

- `fed.ts` gets `feedLanded(state, item)`, the body of the old `feed` branch of `landUse`: the same refusal test (`!state.fed || backpack[item] < 1`, returns the state as it was), the same portion taken from the backpack, the same `fedPortion`. It is the counterpart of `cookingLanded`.
- `fed.ts` gets `portionGivenEvent(before, landed, action, map, minute)`: returns the `fedPortion` event only when `action.kind === "feed"` and `landed !== before`. This is the check that was in `usedHere`. `fedPortionEvent` is no longer exported (its only caller was `run.ts`).
- `landing.ts`: the `feed` case is now `return feedLanded(state, action.item);`. No condition or cost of feeding is left in it.
- `run.ts`: `usedHere` calls `portionGivenEvent(left, used, action, map, minute)`. No condition of feeding is left in it.
- `using` and `without` move from `landing.ts` to `character.ts`, exported, unchanged. `fed.ts` and `landing.ts` both use them. Choice made: moving them rather than writing a second copy in `fed.ts` (the repeat rule of the-way) and rather than re-exporting them from `landing.ts` (forbidden by the no-re-export rule) or importing `landing.ts` from `fed.ts` (forbidden by the import-cycle rule). Cost if wrong: none seen; they are pure helpers.
- Kept the literal `backpack[item] < 1` test rather than reusing `shortOfOne`, because `holds` is `>=` and the two differ only for a missing (undefined) count, which I did not verify is impossible. Cost: one duplicated comparison that the `feedRefusal` path also has in a different form.
- The comment about "a portion given, not one that found nobody to feed" moved from `run.ts` to the doc of `portionGivenEvent` in `fed.ts`.
- `landing.ts` lost one unused type import (`Backpack`) after the move; `npx eslint` is clean on the four files.
- The save-game version is not raised. No new decision, invariant or test was written. The new exports are not named in any foundation entry.

## Checks run

| Check | Command | Result |
| --- | --- | --- |
| typecheck | `npm run typecheck` (through `heavy.py`) | exit 0 |
| lint, changed files | `npx eslint` on the four files | exit 0 (after removing the unused import) |
| format, changed files | `npx prettier --write` then `--check` | exit 0 (`landing.ts` reformatted to one import line; no code change) |
| `tests/sim/feed.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/sim/feed-skill.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/sim/fed.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/sim/import-cycles.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/sim/map-run-repeatability.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/sim/rules.test.mjs` | `npm test -- <file>` | exit 0 |
| `tests/invariants/test_simulation_isolation.py` | `npm test -- <file>` | exit 0 |
| Rebuild proof: `sweep` of all 65 reference programs, seeds 1-500, base vs change | `balance sweep` per program, through `heavy.py` | 65 of 65 ran on both sides with exit 0; the 65 `--out` files compared with `cmp`: 65 identical, 0 differing |

No test was written, so there was no failing-first run and no mutation probe. Tests were run only as named files; the full directories were not run locally.

## Checks not run

- The full `npm test` suite and the foundation check, `check_instructions`: not in this slice's list; the cycle runs them.
- `tests/quality` (including the function-and-file-size invariant): not in this slice's list. By hand, the sizes are far under D-425 (`fed.ts` 193 lines, `landing.ts` 527, `run.ts` 889, `character.ts` 168; the limit is 800 per file and 200 per function; the new functions are 10-20 lines).
- The invariants `new-mechanic-entries` and `simulation-import-cycles` were run only through `import-cycles.test.mjs`; `new-mechanic-entries` was not run. `landing.ts`, `landUse` remains the listed place and its `feed` branch only calls `fed.ts`, as the rule asks.

## Own-work check

- Requirement (task point 1 and 2, acceptance criterion 2): no condition or cost of feeding in `landing.ts` and `run.ts`, and the same behaviour.
- Check: `grep` of `landing.ts` and `run.ts` for the feed condition finds only the dispatch to `feedLanded` and the call to `portionGivenEvent`; the sweep of all 65 reference programs is byte-identical between base and change; the named simulation tests pass.
- Caveat on the sweep: only one reference program uses the `feed` action (`forestDeepSoup`, line 2352 of `tests/sim/reference-programs.mjs`). The sweep output does not record feed events, so the sweep shows the feed path is unchanged only for that program. `tests/sim/feed-skill.test.mjs` (passing) covers the event itself.
- Caveat on the sweep flags: I built them from `balance/program-needs.mjs` (`needsOf`) and `neededBranches` from `balance/character.mjs` (every branch at its highest rank = its `costs` length; gear on the first free slot; chest from the trip plan). The SKILL names the same rule for `--ranks`, `--gear`, `--chest`. The overlay `measuredBy` was written for all 16 programs whose archetype is not `elementalMage` (14 craftsman, 2 cook), not only the two the SKILL names; the flags were the same on both sides, so the comparison holds, but the coverage is the one the flags give.

## Walk (walkthrough.md)

The change alters no behaviour a user sees: the same refusal, the same portion, the same event, the same screen, by the sweep and the named tests. No walk was run.

## Working copies

- Base checkout for the "before" side, `.runs/executor-1/base` (detached at `98dace9c4`, with a copy of `.the-way` and a directory link `node_modules` to the worktree's install). Removed: the link was removed with `rmdir` (the link only; the worktree's `node_modules` was checked afterwards, 274 entries intact), then `git worktree remove --force` and `git worktree prune`. It no longer appears in `git worktree list`.
- Sweep outputs under `.runs/sweep-change/` and `.runs/executor-1/` (logs, plan, overlays, scratch): removed after the comparison. The inputs that the sweep result depends on are kept in `reports/executor-1-probe/`: `plan.psv` (flags of every program), `run-sweeps.sh` (the runner), `sweep-plan.mjs` (the generator of `plan.psv`), `overlays/` (16 overlay files).
- `node_modules` in the worktree was installed with `npm ci` through `heavy.py` and is kept, because the checks need it.

## Other places that state what changed

Searched: the names `fedPortion`, `fedPortionEvent`, `using`, `without` and the comment about the portion given, across `src`, `tests` and `balance`. The callers are only those in the four files of the commit; `fedPortion` stays exported for its tests. No file states a count, a name, a list or a path of what changed. Result: none.

**Other places that state what changed**, repeats: `using` and `without` were moved, not copied; no repeat was added. Nothing drifted.

## Unread material

- `guidelines/testing.md`: not read. No test was written or changed, and the method reads it only before a test change.
- `foundations/part_map.md:37-56`: not read; the slice's files are named in the handoff and the copy/exemplar status is in `guidelines/coding-simulation-module.md`, which I read whole.
- `src/browser/sim/cooking.ts`: read 140-190 (the dispatch gave 150-185).
- `foundations/decisions.md:7850-7866` (D-1091), `foundations/invariants.md:165-175`, `215-225`, `1608-1617`: read in the given ranges.
- `guidelines/coding.md`: read whole.
- `.claude/skills/loop2-balance/SKILL.md:838-893`: read; I also read the balance helpers `balance/program-needs.mjs`, `balance/character.mjs` (in part) and the reference-programs file (in part) to build the sweep flags. These reaches are not in the dispatch: they are for the sweep flags.

## Searches not found or unclear

- None that changed the result. The rule `Nakarm` / portion in `docs` was not searched, since the change states no rule.

## Defects left uncorrected

None seen.

## Questions

None.
