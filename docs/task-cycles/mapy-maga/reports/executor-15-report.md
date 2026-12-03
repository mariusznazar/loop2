# Report — executor of slice 15, task mapy-maga

## Status

done with concerns

The slice is made and its five checks pass. The concern is outside the slice: the foundation check fails with one error, on the base too (see "Concerns").

## Commits and files

- Base of the slice: `268dd64659f7f82608288c1db4b72507ba12a268`.
- Commit: `a603d0b03af5138f86b607543ebe338dbd435bdc` on `task/mapy-maga` (`test:`; author address `the author's private address`).

| File | Added | Removed |
|---|---|---|
| `tests/invariants/test_content_identifiers.py` | 2 | 0 |
| `tests/invariants/test_map_run_tiles.py` | 11 | 4 |
| `tests/view/catalog-lines.test.mjs` | 23 | 13 |
| `tests/view/map-catalog.test.mjs` | 11 | 4 |
| `tests/view/map-lines.test.mjs` | 8 | 0 |

Cause of every changed expectation, on the data side: Slice 2 added the maps `wasteland` (Pustkowie, opened by Las) and `deadZone` (Martwa strefa, opened by Las — jar) in the new region Pustkowie to `src/browser/sim/data/maps.ts`; their place in the order follows D-466 and their opening D-149. No expectation changed for another reason. No assertion was weakened and no case was removed.

## Failing tests, on the base and after the change

The base results were taken in the task's worktree at `268dd646`, with `git status --short` empty, before the first edit.

| Test file | Case | Base | After |
|---|---|---|---|
| `tests/view/map-lines.test.mjs` | the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list | fail | pass |
| `tests/view/map-catalog.test.mjs` | the catalog opens on „Dokąd” among three buttons of a group, with the search and its magnifying glass above them and the counter of the view under them | fail | pass |
| `tests/view/map-catalog.test.mjs` | the row of Zbocze stands in its own region and draws „10 × Kamień” as a fact of its own after the streak, in the role of the other facts | fail | pass |
| `tests/view/map-catalog.test.mjs` | a typed text finds the open maps by the name of the map or of a resource, ignoring case and the spaces around it, shows the solved ones, and the fold row folds and unfolds them | fail | pass |
| `tests/view/map-catalog.test.mjs` | every row, of every view, is a link to the address of its map | fail | pass |
| `tests/view/catalog-lines.test.mjs` | the pieces to hold in the backpack stand as „{n} × {Przedmiot}” after the streak and the attacks to beat, before what the map takes, the name capital and from the data | fail | pass |
| `tests/view/catalog-lines.test.mjs` | the facts of a row keep the old order: the demand, what the map takes with the mark on the first, the terrain | fail | pass |
| `tests/view/catalog-lines.test.mjs` | „Postęp” shows the three rungs in the data's order, after Las — wataha and before Las — matecznik, then the jar, and Zbocze in its region | fail | pass |
| `tests/view/catalog-lines.test.mjs` | the counters of „Dokąd” and „Postęp” decline the open maps and the solved ones by their number | fail | pass |
| `tests/invariants/test_map_run_tiles.py` | `test_tripwire_every_map_and_resource_is_written_out` | fail | pass |
| `tests/invariants/test_content_identifiers.py` | `test_tripwire_every_data_entry_is_written_out` | fail | pass |

Each failure on the base showed `wasteland` / `deadZone` / the region Pustkowie as the surplus, or a count of open maps that includes Pustkowie. The two tripwire runs on the base are the failing runs of the changed invariant tests; the same commands pass after.

The foundation check is the one check that fails after the change; it fails on the base too (below).

## Checks

On the base (`268dd646`, before any edit):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | 1 | 18 tests, 17 pass, 1 fail |
| `npm test -- tests/view/map-catalog.test.mjs` | 1 | 14 tests, 10 pass, 4 fail |
| `npm test -- tests/view/catalog-lines.test.mjs` | 1 | 16 tests, 12 pass, 4 fail |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 1 | 6 tests, 1 fail (the tripwire) |
| `npm test -- tests/invariants/test_content_identifiers.py` | 1 | 5 tests, 1 fail (the tripwire) |

After the change:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 18 of 18 pass |
| `npm test -- tests/view/map-catalog.test.mjs` | 0 | 14 of 14 pass |
| `npm test -- tests/view/catalog-lines.test.mjs` | 0 | 16 of 16 pass |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 | 6 tests OK |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests OK |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK (lint and format of the touched files among them) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npx --no-install prettier --check` on the three `.mjs` files | 0 | all use Prettier style |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 1 | 1 error, not of this slice |
| the same command in a working copy of the base | 1 | the same 1 error |

Not run: the full `npm test`, by the rule of this session; so the whole gate, and any other test that may fail since an earlier slice, is unchecked by me.

## Concerns

`python -B .the-way/elements/common/foundation_check.py` reports, on the base and after the change alike:

```
tests/sim/suppression-reasons.test.mjs:185: the quotation does not begin a sentence of `D-289`
1 error
```

`git blame` gives line 185 to commit `72b00af4`, an earlier commit of this branch. The file is outside this slice's *Change*, so I left it. The full gate runs this check, so I expect it to stop there until the line is corrected (an inference from `AGENTS.md`; the full gate was not run).

## Own-work check

- Requirement most likely not met: the tiles check (`map-run-tiles`) takes the two new maps as the data hold them without a change of control. The tripwire alone would pass once the rows are written out, even if the starts did not reach the new maps; and Martwa strefa opens only after Las — jar, which the driver did not count as solved.
- Check: `python -B .runs/executor-15/own_check.py`, kept as `reports/executor-15-own-check.py`. It runs the test's own driver with the run's `mapId` recorded, then without the added solved map.
- Result, exit 0:
  - `wasteland`: 45 starts, all 45 runs on that map, 25 tiles each; berry stands with stock 6 on 326 tiles.
  - `deadZone`: 45 starts, all 45 on that map, 25 tiles each; tiles with the written stock: stick 790, berry 558, moss 415, fiber 456.
  - The 495 starts of the other eleven maps are identical with and without `forestRavine` among the solved maps.
  - Without `forestRavine` the driver fails on `deadZone` with `Error: send: map deadZone is not available`, so the added solved map is needed.
- No check failed and then passed on a rerun of the same content.

## Walk

The slice alters no behaviour a user sees in the running product: it changes tests only. For the same reason `ui_check.md` was not read.

## Choices and adaptations

- Changed invariant tests, named:
  - `test_map_run_tiles.py` (`map-run-tiles`): `MAP_RESOURCES` gains `wasteland` and `deadZone` in the data's order; the driver's `solvedMaps` gains `forestRavine`, and the docstring says so. This is the input that opens the maps, not a control: the controls and assertions are unchanged. Rejected: leaving `deadZone` out of the starts (the tripwire demands it in the same table the starts read). Cost if wrong: small; the own-work check shows the other maps' tiles unchanged.
  - `test_content_identifiers.py` (`content-identifiers`): `ENTRIES` gains the two maps with their names; the scan of `src/browser/` now looks for them and passes.
- `catalog-lines.test.mjs`, the „Postęp” case: besides the counter (10 to 11 known maps) I added assertions on the third region, as the case writes out Zbocze: header „Pustkowie · 0 z 2”, the row of `wasteland`, one empty place for Martwa strefa. Rejected: changing the counter alone. Cost if wrong: three assertions more to update when a map joins that region.
- Assertion messages and comments that named the regions or the number of open maps („Las and Zbocze”, „one to eight open maps”) now name what the new expectations hold; one comment line added in `map-lines.test.mjs`.
- Observation, left as it is: the case of `map-lines.test.mjs` „the short sentence of each map's demand comes from its data …” lists seven maps, without `wasteland`, `deadZone` and the three rungs. It passes on the base, so it is outside this slice's *Goal*.
- No adaptation of the plan was needed.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: named by the method for a slice.
- `src/browser/view/catalog-lines.ts` (whole): to see what the search matches and which counters and regions the catalog gives, behind the failing cases.
- `src/browser/sim/data/resources.ts` (whole): the names of the resources the search matches („las”, „mech”).
- `src/browser/sim/types.ts`, a search for the `mapId` field of a map run: for the own-work check.
- `.the-way/task-cycle/remarks_check.py`, a search for the form of the section this report gives.
- `git blame` of `tests/sim/suppression-reasons.test.mjs:185`: to name the origin of the foundation error.
- The rules on scripts and on git of the user's instructions, handed to me by a hook of the session before the first script and the first git write.

## Working copies

- `.runs/executor-15/`: base logs, after logs, the edit script, the own-work script and, in `.runs/executor-15/base/`, a detached worktree of `268dd646` with `.the-way` initialized for the foundation check. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the whole directory removed. Kept: `reports/executor-15-own-check.py` (to run it again, from the root of the worktree, it needs the directory `.runs/executor-15/` for its log of the refused run).
- `.runs/quality-venv/` is made by the product's own tests and stays. The temporary copies the invariant tests and the own-work script build go through the product's own test support.

## Unread material

none

## Searches not found or unclear

none
