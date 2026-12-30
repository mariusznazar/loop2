# Executor report — slice 14: the drawing of the map and the list of tiles show those fed, and the icons of the two actions

**Status:** done with concerns

**Commits** (branch `task/pierwsza-mapa-kucharza`, on base `735e846be`):
- `6373ff5cf` test: :white_check_mark: write the fed on the drawing of the map and in the list of tiles — the new test file alone; at this commit the test is red.
- `a80bc9c2a` feat: :sparkles: draw those fed on their tile of the map and name them in the list of tiles — the code, the icon files and the two test lists.

**Concerns in one place**
1. No map of the game's data holds those fed yet (`fed:` appears nowhere in `src/browser/sim/data/`; „Las — rozstaje” is not in the data of this branch). So the running game shows none of this change yet. The tests lay those fed on the map Las with `withLaidMap` (`tests/sim/laid-map.mjs`), as `tests/sim/feed.test.mjs` does. The walk through the running product is therefore left to slice 26, as the plan says, and the browser verdicts below are unchecked.
2. `tests/view/icons.test.mjs` is outside the slice's *Change* list. I changed two hand-written lists there (see Choices).
3. `foundation_check.py` shows 2 errors, both on the base commit too (see Checks).

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `tests/view/fed-terrain.test.mjs` | 146 | 0 | new, written first |
| `assets/icons/wanderers.svg` | 1 | 0 | new, grid 98 of the JSON, no plate |
| `assets/icons/feed.svg` | 1 | 0 | new, grid 96 of the JSON, on plate `fire` |
| `assets/icons/walk-to-wanderers.svg` | 1 | 0 | new, grid 97 of the JSON, on plate `move` |
| `src/browser/sim/data/fed-people.ts` | 3 | 1 | `FED_GROUP.icon: "wanderers"` |
| `src/browser/view/terrain-picture.ts` | 22 | 13 | `fed` icon on the tile; icon places in a fixed order |
| `src/browser/view/terrain-drawing.tsx` | 5 | 2 | draws `tile.fed` in the group of its tile |
| `src/browser/view/tile-list.ts` | 14 | 0 | row field `fed` („wędrowcy”) on revealed tiles |
| `src/browser/view/tile-table.tsx` | 10 | 8 | shows `row.fed` first in the last cell |
| `tests/view/icons.test.mjs` | 4 | 0 | see Choices |

The three SVG files were generated from the grids in `ikony_mapa_kucharza_rysunki.json` by a one-off script in `.runs/executor-14/gen-icons.mjs`: one path per colour, made of runs of squares, the same form as the game's own drawings. Their dark edge `#17110d` comes from the grids.

## Checks (command → exit code)

- `npm run build` → 0 (three runs; the last one after all code changes).
- `npm run typecheck` → 0.
- **Written first, failing:** `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs` before any source change → 1. Four of five cases failed: case 1 on `deepEqual` ([] for another note of the author's backlog), case 3 on a `TypeError` (no tile with the fed icon), case 4 on the regex for `icons/wanderers.svg`, case 5 on the empty list. The fifth case (no icon without those fed) passes on the base as a guard. **Caveat:** I added one precondition assertion to case 3 after this run (one tile of those fed) and did not run the red state again. On the base that precondition fails for the same reason as before, because no tile carries `fed`.
- After the change: `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs` → 0, 5 of 5 pass.
- `node --test --test-concurrency=2 tests/view/terrain-picture.test.mjs tests/view/terrain-drawing-numbers.test.mjs tests/view/tile-list.test.mjs tests/view/furnace-terrain.test.mjs` → 0 (and again in the final combined run below).
- `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_icon_file_content` → 0 (2 tests).
  - Trial of the invariant: a file `assets/icons/zz-trial-bad.svg` holding `<script>` → 1, message `assets/icons/zz-trial-bad.svg holds a script element`. The file was removed, and the run after the removal → 0.
- `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs` → 1 before the list changes (two failures: the meanings list had no `wanderers`; the plate table had no `feed` and no `walkToWanderers`); → 0, 48 of 48 after them. These two files are not in the slice's *Checks*; I ran them because this change adds icon files.
- Final combined run `node --test --test-concurrency=2` over fed-terrain, terrain-picture, terrain-drawing-numbers, tile-list, furnace-terrain, icons and icon-credits → 0, 101 of 101.
- `node_modules/.bin/prettier --check` on the seven touched source and test files → 0 (after one `--write` on `terrain-picture.ts`, which reflowed one line).
- `node_modules/.bin/eslint` on the same files → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1, 2 errors:
  - `tests/sim/data.test.mjs:186: the quotation stands in no binding sentence of D-466`
  - `tests/view/map-lines.test.mjs:83: the quotation stands in no binding sentence of D-466`
  - The same two errors on the base commit `735e846be`, checked in a temporary worktree that I removed afterwards. Neither file nor D-466 is changed by this slice. My new quotations of D-19 and D-1090 raise no error.
- **Not run:** `tests/quality` (the formatter and linter test; I ran prettier and eslint directly on the touched files); the rest of `tests/view` and `tests/sim` (not named by my *Checks*, and the rules say not to run them locally); the full gate `npm test` (forbidden on this computer). Each of these is for CI on the request.
- Memory: 16.8 GB free at the start; the builds and the typecheck ran through `heavy.py`. I did not re-check free memory before each test run.
- Nothing ran longer than 15 minutes.

## Own-work check (section 3 of the method)

- Requirement most likely missed: a fed tile not revealed must show its icon but no resource. Check: `fed-terrain.test.mjs` case 1 asserts `revealed === false`, `icons` empty and the icon `wanderers` on [3,3] only. It passes.
- Requirement: where resource, campfire and those fed share a tile, each has its place. Case 3 checks three distinct places on a revealed tile with one resource and a campfire. Not checked: a furnace on the same tile as those fed (the code gives it a place too, untested).
- Requirement: the row names „wędrowcy” only once the tile is revealed. Case 5 checks it both ways. It passes.
- Requirement: the icon is drawn in the group of its own tile and of no other. Case 4 passes.

## Walk through the running product (walkthrough.md)

**Judgement:** the change alters what a user sees (the map drawing and the list of tiles), but only on a map that holds those fed. No such map exists on this branch, so the running game shows no change now.

**Left to slice 26 (named as the plan names it):** the drawing on the map „Las — rozstaje” at the entry, and the walk through it in a browser.

**Plan of cases** (browser verdicts are unchecked: the running game has no map with those fed, and no screenshot was taken):

| Case | By what | Verdict |
|---|---|---|
| The icon of those fed stands on their tile at the entry, the tile not revealed | `terrainPicture` and the drawn `TerrainDrawing` on the map laid by `withLaidMap` (code level) | passes at code level; browser unchecked (no map in the running game) |
| No resource of that tile is drawn before the reveal | same, case 1 | passes at code level; browser unchecked |
| On a revealed tile, the icon of those fed takes its own place beside the resource and the campfire | `terrainPicture`, case 3 | passes at code level; browser unchecked |
| The list row of that tile reads „wędrowcy” only after the reveal | `tileList`, case 5 | passes at code level; browser unchecked |
| The icons of „Nakarm” and „Idź — wędrowcy” are files and stand on their plates | `tests/view/icons.test.mjs` (file level) | passes; the plate itself is drawn by the screen, not checked in a browser |
| Side observation: the furnace and those fed on one tile | not tested | unchecked, reason: not in the slice's tests |

Screenshot (`ui_check.md`): not taken. Reason: the running game has no such map, and the laid map is a test helper, not a product path. No screenshot place was checked for this slice.

**What I did not check:** the browser; touch layout at 360 px (the tile list and drawing are in the map run's screen, which slice 26 checks); the walk to „wędrowcy” and the feeding (slices 8 and 9 and the scene slice).

**Side observations:** the foundation check's two D-466 errors (above, pre-existing). The tile-list row field `fed` is a separate field and not a new entry in the `fire` cell, so the furnace and campfire texts keep their meaning.

## Choices

- **A new row field `fed` (tile-list.ts), not a text in `fire`.** `fire` holds the state of the furnace, the campfire and the burning items. „wędrowcy” is a group, not a fire, so a separate field keeps `fire` as it was. The cell shows it first. Rejected: adding it to `fire`. Cost if wrong: a reviewer may want the cell split into two columns; that is a visual change for slice 26.
- **Icon order on a tile: resources, campfire, figure, furnace, those fed.** The furnace's index was computed as `places.length - 1`, which breaks once something follows it. I replaced it with explicit slots. Cost if wrong: none for the current tests; a future icon has to take a slot in that order.
- **`tests/view/icons.test.mjs` changed in two places (outside the slice's Change list).**
  - The meanings list gains `["those fed on a map", FED_GROUP.icon]`, because the test lists every meaning from the data and the new `wanderers` icon has no other source.
  - The plate table gains `feed` (plate `fire`) and `walkToWanderers` (plate `move`). Both actions already exist in `actions.ts` with those plates (slices 8 and 9), and the table is written by hand; the test failed before this slice too.
- **`FED_GROUP.icon` in `fed-people.ts`** (the data file), not a literal in the view, to keep names out of the view (rule of content identifiers, D-18).
- **Two commits, the test first.** The first commit is red on purpose (test written first). Cost: a red commit in the history; `npm test` fails at that commit only.

## Other places that state what changed

Search: `git grep` for „ikon … pieca”, „furnace's icon”, „rysunku mapy” and „wędrowc” in `guidelines/`, `foundations/` and `src/browser/view/`.
- `foundations/decisions.md:13027–13029` (D-19) already states the fed on the drawing and in the row, and matches the code; not changed.
- `guidelines/styleguide-browser-view.md:1346` („Układ mapy z karmionymi … scena ich rysuje”) concerns the scene, not this slice; not changed.
- `src/browser/view/terrain-drawing.tsx` and `terrain-picture.ts` and `tile-table.tsx` header comments: updated in the same change.
- No other place states what the drawing or the list shows.

## Reach beyond the dispatch

- `src/browser/sim/fed.ts` (`fedTile`) — to get the tile of those fed from the map data, reused rather than rewritten.
- `src/browser/sim/data/actions.ts` (lines ~271–280, ~532–535) — names of the icons `walk-to-wanderers` and `feed`.
- `tests/sim/laid-map.mjs` and `tests/sim/feed.test.mjs` (the `withLaidMap` helper and its use).
- `tests/view/tile-list.test.mjs`, `terrain-picture.test.mjs`, `furnace-terrain.test.mjs` — read for shape assumptions (they compare no whole row or tile).
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` — read whole.
- `.claude/skills/loop2-scene-art/reserved_icons.md` — read whole; no entry for `wanderers`, `feed` or `walk-to-wanderers`.
- `.the-way/AGENTS.md` and `.the-way/task-cycle/...` as named by the method.

## Unread material

- `foundations/decisions.md` D-993 and D-1060 were read at the current ranges in the handoff (6921–6935 and 6203–6219), not at the plan's older ranges (6903–6916, 6199–6214).
- `guidelines/styleguide-browser-view.md` was read whole, in two reads of the tool (the first read was cut at line 828, the rest was read in one further call).
- `foundations/invariants.md` read at 318–329 (the entry `icon-file-content`), as the handoff's current range gives.
- `task.md` read only at 30–33 and 58–64, as the plan gives; the rest of the task not read.
- Nothing else named in the handoff was left unread.

## Searches not found or unclear

- The map „Las — rozstaje” (`forestCrossroads`) is not in the data of this branch (no match for `rozstaj` or `crossroads` in `src`, `tests`, `assets`). The plan names it as the map that carries those fed; it has to come from a slice that is not in this branch.
- No map in the data carries `fed` (grep over `src/browser/sim/data/`).
- No match for a rule that tells which slice adds the map.

## Working copies

- Temporary worktree of the base commit `735e846be` at `.runs/executor-14/base` — used for the foundation check on the base; removed with `git worktree remove --force` and `git worktree prune`.
- Directory `.runs/executor-14/` — build and test logs and the generator script `gen-icons.mjs`; removed at the end of this run, except this report (which lives in the task record folder).
