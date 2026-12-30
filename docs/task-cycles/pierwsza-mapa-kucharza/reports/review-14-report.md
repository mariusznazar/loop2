PASS a80bc9c2a6e0fb616d23788d7c6dc7ad3ec4e87f

# Review of slice 14 (735e846be..a80bc9c2a)

No blocking finding. Three Minor findings. Nothing out of scope.

The change does what the slice asks at code level:

- Those fed get one icon on their tile from the entry, revealed or not, and none of that tile's resources is drawn before the reveal.
- Resource, campfire and those fed take separate places. The furnace now has an explicit slot, and the furnace tests pass.
- The row of the revealed tile carries „wędrowcy”, and the table puts it in the last cell.
- The change is kept to the data of `terrain-picture.ts` and small additions in the two drawing files. The large map window (`src/browser/view/map-card.tsx`) draws the same `TerrainDrawing`, so it gets the icon without a change.
- The three SVG files match grids 96, 97 and 98 of `ikony_mapa_kucharza_rysunki.json` pixel for pixel.

## Findings

### Minor 1 — nothing fails when the list of tiles stops showing „wędrowcy”

- Place: `src/browser/view/tile-table.tsx:73`; `tests/view/fed-terrain.test.mjs`, last case.
- What: the test checks only the `fed` field that `tileList` returns. No test renders `TileTable` with those fed.
- Why it matters: the requirement, and the D-19 sentence the test quotes, are about what the row of the list shows the player. The render can be dropped in a later change (for example the large-map work or a split of the cell) with every test green.
- Evidence: `reports/review-14-probe-table.py` replaces `[...(row.fed …), ...row.fire]` with `row.fire`. Run it from the root of a copy of the head, then `npm run build` and `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs tests/view/tile-list.test.mjs tests/view/world-area.test.mjs`: 40 of 40 pass.
- The behaviour itself is correct in the code. Slice 26 walks it in a browser.

### Minor 2 — the *Verification* of D-19 says no test checks what this slice now tests

- Place: `foundations/decisions.md`, D-19, *Verification*: "No invariant and no test checks … or those fed on the drawing".
- What: `tests/view/fed-terrain.test.mjs` now holds the icon on the drawing and the row data, with `decision: D-19` lines. D-1090 likewise says "No invariant and no test checks any part of this decision", while the first case quotes its first sentence.
- Why it matters: a later review would take the part for unchecked. It is for the return step or a foundation correction; the range writes no foundation entry.

### Minor 3 — comments

- `src/browser/view/terrain-picture.ts`, "The places follow one order: resources, campfire, figure, furnace, those fed (D-543)": it restates the four lines below and gives no reason (coding guidelines, "Comments"). D-543 says nothing about the furnace or those fed; the comment it replaces cited it only for the figure following the campfire.
- The edited header comments of `terrain-drawing.tsx` and `tile-table.tsx` have lines far longer than their neighbours.

## Executor's report, checked

- Red first: confirmed. With `src` of `735e846be` under the new test file, 4 of 5 cases fail and the guard case passes.
- Changes in `tests/view/icons.test.mjs` (outside the slice's *Change* list): needed and correct. They add the new meaning from the data and the two action icons to the plate table; no check is weakened.
- "The running game shows none of this yet" (no map of the data holds `fed`): consistent with the plan. The walk and the screenshot are left to slice 26, with the reason given. The appearance in a browser is unchecked here too.
- Furnace and those fed on one tile: untested, as the report says. The code gives each its slot; no map has both.

## Trust boundary `assets/icons/**`

The three files hold one `svg` element with the SVG namespace and `path` elements with `fill` and `d` only. `tests.invariants.test_icon_file_content` passes, its control with crafted SVG included. Their colours all occur in other icons of the game. The icon name reaches the page from game data, not from input. A crafted save cannot put `fed` on a map without those fed: `fedPeople` in `saved-game.ts` refuses it, so `fedTile`, which the drawing and the list now call, cannot throw on it.

## Declined to judge

- none

## Checks

| Command or method | Result |
|---|---|
| `npm ci`, `npm run build` in a copy of the head (through `heavy.py`) | exit 0 |
| `node --test --test-concurrency=2` over `fed-terrain`, `terrain-picture`, `terrain-drawing-numbers`, `tile-list`, `furnace-terrain`, `icons`, `icon-credits`, `world-area` | 121 of 121 pass |
| The same new test file over `src` of `735e846be` | 4 fail, 1 passes (expected) |
| Probe of Minor 1 | 40 of 40 pass with the render removed |
| `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_icon_file_content` | exit 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 2 errors, the two D-466 quotations the handoff announces |
| `prettier --check` and `eslint` on the seven touched source and test files | exit 0 |
| Script comparing each SVG with its grid | all three match, no overlap, nothing but `svg` and `path` |

Not run: `npm test` (forbidden here), `tests/quality`, the rest of `tests/view` and `tests/sim`, a browser. No command ran longer than 15 minutes. The first test attempt in the copy failed only because it had no `node_modules` yet.

The `.the-way` commit equals the pinned one (`9614d4fd`). No row words were missing from the handoff.

## Reach beyond the dispatch

- `src/browser/sim/fed.ts` (`fedTile`) — what the drawing now calls.
- `src/browser/sim/saved-game.ts`, `fedPeople` — whether a crafted save can make `fedTile` throw.
- `src/browser/view/map-card.tsx`, `tileLine` in `tile-list.ts` — other users of the drawing and of the rows; the line under the drawing gives stock only, so no "wędrowcy" is due there.
- `src/browser/styles.css`, rules of `.tile-fire` — the cell in the phone layout.
- `foundations/decisions.md`, D-543 — the number the new comment cites.
- `tests/view/world-area.test.mjs` — the test that renders `TileTable`.
- `assets/icons/*.svg` — colours of the existing icons.

## Working copies

`.runs/review-14/` held a worktree of the head (`wt`) and two scripts. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the directory with it. The probe script is kept as `reports/review-14-probe-table.py`. The reviewed worktree is unchanged (`git status` clean).

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` — only the passages the handoff carries.
- `ikony_mapa_kucharza_rysunki.json` — its opening with the descriptions of the three icons read by eye; the grids compared by script.
- `guidelines/*` named by the plan, `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

- none
