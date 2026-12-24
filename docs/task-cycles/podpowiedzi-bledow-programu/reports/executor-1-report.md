# Report: executor of slice 1, `podpowiedzi-bledow-programu`

**Status:** done

**Commit:** `c4b40d41` on `task/podpowiedzi-bledow-programu`, "feat: :sparkles: name in each action row how it adds an item to the backpack".

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 44 | 0 |
| `src/browser/sim/gathering.ts` | 13 | 1 |
| `tests/sim/data.test.mjs` | 6 | 0 |
| `tests/sim/item-sources.test.mjs` (new) | 18 | 0 |

Total: 4 files, 81 added, 1 removed.

What changed:
- `actions.ts`: new type `BackpackSource = "gathers" | "makes" | "putsBack" | "none"`; new required field `addsToBackpack: BackpackSource` on `ActionDef`. All 32 action rows carry it: `gather` and `patrol` are `gathers`, `craft` is `makes`, `equip` is `putsBack`, the other 28 are `none`.
- `gathering.ts`: new exported `gatheringAmount(skills, patrol)` returning `PATROL_LIMIT` for a patrol and `1 + skillBonus(skills, "gatherAmount")` otherwise. `gatherPieces` now calls it inside the same `Math.min`. No change of what a gathering gives.
- `tests/sim/item-sources.test.mjs`: one test that checks every action's `addsToBackpack` against the four kinds, with `none` for the rest.
- `tests/sim/data.test.mjs`: added `addsToBackpack: "none"` to the six expected literal rows (explore, wander, walkTo, strike, kick, dodge). See reach below.

## Checks

- `npm run build` (run through `heavy.py`): exit 0.
- `node --test tests/sim/item-sources.test.mjs`, first run before the change: exit 1. The assertion failed on the expected reason: `explore`, actual `undefined`, expected `'none'`.
- `node --test tests/sim/item-sources.test.mjs`, after the change: exit 0, 1 pass, 0 fail.
- `node --test --test-concurrency=3 tests/sim/gather.test.mjs tests/sim/hatchet-gathering.test.mjs tests/sim/data.test.mjs tests/sim/actions.test.mjs tests/sim/simulation-inputs.test.mjs`, after the new field but before the test fix: exit 1, 138 pass and 2 fail. The two failures were `actions carry their labels, status texts and the fixed explore duration` and `combat actions carry their item requirement, combat effect and attack revelation` in `tests/sim/data.test.mjs`. Both compare whole action rows with `deepEqual`, so the new field made them differ.
- The same group after adding `addsToBackpack: "none"` to the six expected rows: exit 0, 140 pass, 0 fail.
- `npm run typecheck` (through `heavy.py`), with the change: exit 0.
- Failure demonstration: I removed `addsToBackpack` from the `craft` row, ran `npm run typecheck`, and got exit 1 with `src/browser/sim/data/actions.ts(496,3): error TS2741: Property 'addsToBackpack' is missing in type ... but required in type 'ActionDef'`. I restored the row; the typecheck then returned exit 0.

Not run:
- `npm test`: excluded by the cycle's limits.
- `python -B .the-way/elements/common/foundation_check.py`: not in this slice's Checks; not run.
- `simulation-isolation` invariant: not run separately; the change adds no imports and no reads of system state.

## Own-work check

Requirement: "each kind of action says in one place whether it can add an item to the backpack, and a new kind that does not say it does not compile."
Check: the new test (no field value for a kind outside the four) and the typecheck demonstration above (a row without the field fails to compile).
Result: the test passes on the change; the typecheck fails on a row without the field and passes with it.

## Reach beyond the dispatch

- `tests/sim/data.test.mjs` is not in the slice's *Change* list. I edited it because the existing whole-row comparisons broke on the new required field. The cause is the field the task adds; no behaviour changed. The six expected rows now carry `addsToBackpack: "none"`.
- I read `guidelines/coding-simulation-module.md` in full, `guidelines/coding.md` and `guidelines/coding-content-data.md` through their first 400 lines of output, and `guidelines/testing.md` only partly (the level table and the choosing rules).

## Choices

- Field name `addsToBackpack`, with values `gathers`, `makes`, `putsBack`, `none`, as the slice's text gives. Rejected: a field on the item rows. The rejected choice would have spread the answer over the items and given no compile error for a new action kind.
- Function name `gatheringAmount` in `gathering.ts`, not in `skills.ts` or `data/skills.ts`. Rejected: keeping the expression inline in `gatherPieces`, which would leave slice 3 without a shared source for the number.
- No direct unit test of `gatheringAmount`. Its behaviour is covered by the existing gathering tests, which passed.

## Other places that state what changed

Searched for `PATROL_LIMIT` and `gatherAmount` with `rg` over the tracked files: the constant is used in `gathering.ts` only through the new function; `skills.ts` and `data/skills.ts` are unchanged. Searched the `ActionDef` description text for lists of kinds: none. No other file states the set of kinds in a way the change alters. Result: none found beyond the files changed.

## Unread material

- `foundations/decisions.md` lines 59-200 (D-04) and 7657-7730 (D-140): not read. The change touches neither the simulation-isolation rule nor the combat effect.
- `foundations/invariants.md` lines 214-224 (simulation-isolation): not read; see the Checks note above.
- `foundations/part_map.md` lines 1-60: not read.
- `src/browser/sim/landing.ts`: not read; the change does not touch it.
- `src/browser/sim/loot.ts`: read whole; no change needed there.
- `src/browser/sim/gear.ts` lines 1-60: read.
- `guidelines/testing.md`: read partly, see reach.

## Searches not found or unclear

- `tests/sim/item-sources.test.mjs` did not exist at the start, though the slice's *Change* lists it. I created it.
- The handoff's *Read* names `task.md:32-39` and `task.md:174-187`; I read them as named.

## Working copies

None made. `.runs/executor-1/` was not created, so nothing to remove.

## Mismatches

- The slice lists `tests/sim/item-sources.test.mjs` as an existing file to change; it was new. Recorded above.
- The commit went to the task branch, which is the non-default branch the worktree is on; no new branch was created.
