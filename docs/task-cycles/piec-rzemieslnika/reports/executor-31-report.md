# Report: executor of slice 31

**Status:** done

## Commit and files

`003c9ee3` test: hold Zbocze — stary piec in the tests that write out every map (base `11571c95`).

| File | Added | Removed |
| --- | --- | --- |
| `tests/sim/content-identifiers.test.mjs` | 1 | 0 |
| `tests/sim/data.test.mjs` | 6 | 2 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/kept-out-items.test.mjs` | 26 | 13 |
| `tests/sim/map-run-tiles.test.mjs` | 5 | 0 |
| `tests/sim/order-data.test.mjs` | 16 | 13 |
| `tests/sim/ore-maps.test.mjs` | 3 | 2 |

## Checks

Each `npm test -- tests/sim/<file>.test.mjs`, at least 12 GB free.

| File | Before the change (base code of the slice) | After |
| --- | --- | --- |
| `data` | 1 (3 failing: regions, order, openers) | 0, 86 pass |
| `content-identifiers` | 1 (tripwire) | 0, 6 pass |
| `former-names` | 1 (register) | 0, 20 pass |
| `map-run-tiles` | 1 (tripwire) | 0, 6 pass |
| `order-data` | 1 (ready pieces) | 0, 11 pass |
| `kept-out-items` | 0 | 0, 13 pass |
| `ore-maps` | 1 (order) | 0, 3 pass |

- `npm test -- tests/sim/furnace-map.test.mjs`: 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0, 0 errors.
- `npx prettier --check` of the seven files: 0. `npx eslint` of `data`, `order-data`, `kept-out-items`, `ore-maps`: 0.
- Not run: the full suite (the cycle's run).

## Own-work check

- Requirement most at risk: the numbers of the tuning of slice 30 and the furnace on its tile. None of the seven files writes them all out; `tests/sim/furnace-map.test.mjs` does (map deep-equal, `furnace: { col: 2, row: 2 }`, ore 0.75 / 3), and it passes (exit 0). I did not repeat them in the seven files.
- Second point: „a sword worn on the gear goes in” is held by the new case in `kept-out-items` (a sword in the main hand is in the hand after `send`).

## Choices

- `order-data`, the case „a mage that brings as many ready pieces…”: it failed because the new map keeps the ordered sword itself in the chest, so its precondition (the ready piece arrives from the chest) cannot hold. The cause lies in the requirement (the map keeps out the sword). The case now lays each order map with `keepsOut: []` for its run; the assertions are unchanged, and the other order maps' lists hold only materials, which the chest there does not hold. Rejected: leaving `slopeFurnace` out of the loop, which would drop the check that a ready sword counts nothing there. Cost if wrong: the case no longer runs with the maps' real lists; those are held by `kept-out-items` and the first order-data cases.
- `slopeFurnace` is not added to `ORDER_MAP_IDS` of `order-data`: that list is for maps that keep out the whole material, and the task lets rope in.
- `kept-out-items`: the two cases per map of ore became a table that also holds `slopeFurnace`.
- `data.test`: added a `decision:` line quoting the D-466 sentence on the place of Zbocze — stary piec, and extended the title of the openers' case.

## Walk

The slice changes tests only and alters nothing a user sees; no walk.

## Working copies

No worktree or clone. Temporary files (one edit script and nine test logs) stood directly in `.runs/` as `executor-31-*`, not in `.runs/executor-31/`; all are removed.

## Other places that state what changed

Searched `slopeGully2` and „żleb II” over the files git lists, without `.the-way`.

- Named only, outside my Change, held by later slices of the plan: `tests/view/` `catalog-lines`, `map-catalog`, `map-lines` (slice 32); `strip-lines`, `region-strips`, `scene-frost-contrast`, `end-window-lines`, `drawings-list` (slice 33); `.claude/skills/loop2-balance/SKILL.md:52-66` and its twin `.agents/skills/loop2-balance/SKILL.md`, which list every map identifier and do not name `slopeFurnace` (slices 34, 35).
- `src/browser/sim/data/map-rows-ore.ts`, `tests/sim/reference-programs.mjs`, `foundations/decisions.md`: the hits read in the first two state nothing this slice changed; the hits in the decision log were not read beyond D-466.

Repeated code: none added.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: read whole, but after the commit (the first output was cut by its size); nothing in them asked for a change. The file threshold of D-425 does not apply under `tests/`.
- `tests/sim/data.test.mjs`, `content-identifiers`, `former-names`, `map-run-tiles`: read by ranges, the places changed found by search. `.the-way/task-cycle/change/slice.md` and `SKILL.md`: whole.

## Searches not found or unclear

none

## Process observations

- The hook of rules on demand stopped two commands once each (rules for scripts and for git); both were repeated after reading.
