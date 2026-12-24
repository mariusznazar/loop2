# Report — fourth merge of main, task krajobrazy-map

**Status:** done. The merge broke one thing, the size limit on `maps.ts`; mended. No slice still to be made (22a to 26) is too large.

## Commits

- `35ebf785` — the merge of `origin/main` at 6f6a61a5, made by the orchestrator; not changed.
- `3848f76f` — `refactor: :recycle: move the shape of a map out of the maps data`. Not pushed.

## What the merge broke and the mend

`src/browser/sim/data/maps.ts` had 807 counted lines, over the 800 of D-425 (`tests/quality/test_function_and_file_size.py`). The parents hold 946 and 882 total lines, the merge 1004; the branch added the four landscape fields, main the order maps. origin/main was not run for the size test; its file is 122 total lines shorter than the merged one.

Mend, with no change of behaviour: the types of a map and of a row, `REGIONS`, `RegionName` and `REGION_PICTURES` moved to a new file `src/browser/sim/data/map-defs.ts` (202 lines). `maps.ts` keeps the composing of rungs and the rows. Imports in `src/` and `tests/` point at the new file; nothing is re-exported, and `map-defs.ts` uses nothing of `maps.ts`. The table of exemplars in `guidelines/coding-content-data.md` has a row for the new file.

Rejected: moving the composing of rungs (D-465 names `maps.ts` for it); moving the regions alone (about 7 counted lines, plus an import back: not enough).

Conflict-free sides otherwise hold: the files both sides changed pass their tests and checks.

## Checks

First round, on 35ebf785:

| Command | Exit | Result |
|---|---|---|
| `npm run build`, `npm run typecheck`, `npx eslint src tests scripts`, `npx prettier --check src tests scripts` | 0 | |
| `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs` | 1 | 6540 tests, 3 expected failures |
| `npm test -- tests/quality/test_function_and_file_size.py` | 1 | `maps.ts:992: File has too many lines (807)` |
| `npm test -- tests/invariants/<file>`: application build drawings, output, kitchen sink; view framework, token values, focus outline; token sources, token contrast; cross-part imports; icon file content, sprite file content; simulation isolation, simulation type check; node script rules; balance instrument file writes, repeatability | 0 | |
| `npm test -- tests/agent_workflow/test_loop2_{balance,play,scene_art}_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

After the move:

- build, typecheck, eslint, prettier, size test, foundation check, instruction check: exit 0.
- Node tests, same set: exit 1, 6540 tests, 4 failures: the 3 expected and `tests/view/icons.test.mjs:902` (it reads `REGIONS` through `import * as maps`, which my repointing missed). Import repointed; `node --test tests/view/icons.test.mjs` then 53 of 53, exit 0. The whole set was not run again after that one-line change.
- Python tests of application build (three), view framework, cross-part imports, simulation isolation, simulation type check, balance instrument (two): exit 0.

Expected failures, red until slice 25a: `drawings-page.test.mjs:353`, `drawings-unit.test.mjs:321`, `drawings-unit.test.mjs:631`. Not run on origin/main.

`package-lock.json` did not change, so no `npm ci`. Not run: `npm test` whole (CI is the gate), `tests/browser/`, `tests/balance/`, the other Python tests, mutation tests. The look in the running game is left to slice 26.

**Own-work check.** Most likely unmet: that every importer follows the moved names. Search for imports of `data/maps.js`, then for namespace imports and `.REGIONS` / `.REGION_PICTURES`; the second search found the one above. `tests/balance/` and `tests/browser/` import only `MAPS` from the built file.

## Sizes (`slice_size.py` on the plan, run after the merge; `plan-size.md` not rewritten)

From slice 16 on the script calls two too large, both already made: **17** (157440 tokens) and **20** (157715). Fitting: 16 (149866), 18 (147098), 19 (149692), 21 (133441), 22a (135823), 22b (99713), 23 (133692), 24 (113029), 25a (142242), 25b (147522), 26 (138186). 16, 18, 19, 22a, 23, 25b and 26 fit only by ranges of one file.

## For slices 22a to 26

Line ranges of the plan that moved (computed from f9ae2102 to 35ebf785; the plan was not changed):

| File | Plan | Now | Slices |
|---|---|---|---|
| `foundations/decisions.md` D-271 | 5580-5727 | 5589-5736 | 22b |
| D-600 | 6117-6135 | 6126-6144 | 25a, 25b |
| D-601 | 6136-6152 | 6145-6161 | 24 |
| D-320 | 13882-13921 | 14040-14079 | 22a |
| D-372 | 14074-14107 | 14232-14265 | 22a, 23 |
| D-415 | 14108-14128 | 14266-14286 | 22b, 23 |
| D-551 | 14144-14162 | 14302-14320 | 22a |
| D-555 | 14195-14207 | 14353-14365 | 26 |
| D-620 | 14208-14224 | 14366-14382 | 25a |
| D-622 | 14240-14258 | 14398-14416 | 22b |
| `src/browser/run-screen.css` | 1195-1235 | 1201-1241 | 22a |

- `guidelines/styleguide-browser-view.md:1846-1889` keeps its place; main changed one line in it (the warnings beside „Restart” in the end window). Main's other changes to the file (order maps) stay when 22a edits.
- The types of a map (`MapDef` and the rest) and the regions are now in `src/browser/sim/data/map-defs.ts`. No slice from 22a on lists `maps.ts` in its *Change*.

## The rest

- **Other places that state what changed:** searched `maps.ts`, `data/maps.js`, `REGIONS`, `REGION_PICTURES` over tracked files. Changed: the table in `coding-content-data.md`, the imports. D-465 and the skill `loop2-balance` speak of the rows and the composing, which stay in `maps.ts`. No code was taken over.
- **Reaches beyond the handoff:** `.the-way/task-cycle/slice_size.py` found by listing that directory; `tests/view/icons.test.mjs` around line 902.
- **Unread material:** `task.md` not read; `plan.md` read through the file view in one call.
- **Working copies:** `.runs/merge-4/` (check scripts, logs, the move script); removed. `.runs/executor-7/` and `.runs/executor-21/` are not mine and were left.
- **Searches not found or unclear:** none.
- **Questions:** none.
