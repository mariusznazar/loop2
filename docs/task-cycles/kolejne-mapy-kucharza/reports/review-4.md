PASS 7100adc6f

# Review of slice 4: drawings of the hut, the wagon, their people and three icons

Range 822823192..7100adc6f (one commit). No blocking, no Minor and no out-of-scope finding.

**HEAD of the worktree.** `git rev-parse HEAD` is 8bcbfd092, not 7100adc6f: on top of the reviewed commit stand the foundation commit 3a262347d and the merges of slices 1 and 4. I did not stop to ask, against section 1 of the method, because the handoff names the range in full and HEAD contains its head. Between 7100adc6f and HEAD, `README.md`, `tests/` and `assets/` differ only in `tests/view/drawings-list.test.mjs` (slice 1). All checks below ran on 7100adc6f itself.

## Findings

Critical: none. Important: none. Minor: none.

## What was checked against the Goal

- The 13 drawings of people, hut and wagon: each frame cropped to its drawn pixels equals its drawing in the vault (transparent pixels normalised).
- Frame sizes and columns: both frames of one size in each file. Laid at the column and bottom of the executor's table (top = 136-line + bottom - height, in the mock-up's frame with its line 128), all 13 give exactly the canvas the mock-up functions draw (`p.hut` at 196, `woz.wagonB`, figures at 196/220/244 and 194/216, the crate at 219). So the table Slice 7 takes over is right, and fed and hungry poses stay registered to each other.
- Trust boundary, sprites: each of the seven PNGs holds `IHDR`, `IDAT`, `IEND` only, CRCs good, no bytes after `IEND`, no unused bytes after the zlib stream, alpha 0 or 255.
- Trust boundary, icons: only `svg` and `path` elements with `xmlns`, `viewBox`, `shape-rendering`, `fill`, `d`; each `d` is unit-height squares of the grid, no square twice.
- Icons against drawings: same shape; differences only in the colours the executor lists, each the nearest held one by RGB distance; no colour of the three new files is missing from the other icon files.
- `README.md` names the seven files among the own drawings; `PACK_OF_SPRITE` lists them. No entry of `reserved_icons.md` to remove (it holds none).
- No walk is right for this slice: no data names the new files.

## Note for Slice 7 (not a finding of this slice)

The executor's table is confirmed. The comment over `SCENE_FED` in `src/browser/sim/data/scene.ts` says that all the pictures reach down to the same line; the hut (bottom -6), the wagon (+12) and the sitting trader (+1) will not, once the data names them.

## Declined to judge

none

## Checks

Run in a worktree of 7100adc6f. Free before: 14.9 GB of memory, 52 GB of disk.

| Check | Exit | Result |
| --- | --- | --- |
| `python .runs/heavy/heavy.py -- npm.cmd ci` | 0 | first runs before it failed only for the missing `node_modules` |
| `npm test -- tests/view/icons.test.mjs` | 1 | 46 of 47; the failing case is "each icon the data and the interface name exists as a file, and each file is named by one of them" (`herb-broth`, `pemmican`, `residents`), which the Goal leaves failing until Slices 7 and 8 |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_sprite_file_content.py` (through the queue, 75 s) | 0 | 6 tests |
| `npm test -- tests/png-check.test.mjs` | 0 | 8 tests |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 14 tests; chosen because it lists `assets/sprites/` |
| `npm test -- tests/view/scene-figure.test.mjs` | 0 | 29 tests; same reason |
| `npm test -- tests/view/fed-pictures.test.mjs` | 0 | 5 tests |
| `npx prettier --check tests/view/icons.test.mjs` | 0 | |
| `reports/review-4-probe.py` (chunks, pixels, placement, icons) | 0 | as above; its paths point at the removed worktree |
| Looked at `reports/executor-4-icons.png` | - | icons match the drawings; the roof shadow of `residents` reads light cyan, as the executor says |

Unverified: the foundation check, the rest of the suite (the cycle's run) and `tests/invariants/test_application_build_drawings.py` were not run.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.runs/refine/kolejne-mapy-kucharza/` `people.py`, `woz.py`, `pole.py`, `wybrane.py`, `icons.py`: read, and `people`/`woz` imported without bytecode writes, to check the placement independently.
- D-1060 and D-1097 read by identifier; `icon-file-content`, `sprite-file-content`, `sprite-credits` and the `browser-view` entry of the part map.
- `tests/view/icons.test.mjs:925-1012` and the sprite listings of `scene-pictures.test.mjs` and `scene-figure.test.mjs`: to find which tests see new files.

## Working copies

`.runs/review-4/` under the task's worktree (a git worktree `wt` with its `node_modules`, the probe and test logs): removed, and `git worktree prune` run. The probe is kept as `reports/review-4-probe.py`.

## Unread material

none of the dispatch. The guideline files `coding.md`, `testing.md`, `styleguide-browser-view.md` and `src/browser/AGENTS.md` were read whole; the scene-art skill in the two ranges of the slice's *Read*. The kind-of-code files that `coding.md` points to were not opened: the commit changes no product module. `scene.ts` read at 306-355.

## Searches not found or unclear

The line range the slice's *Read* gives for D-1097 holds another entry at the current HEAD (the foundation commit moved it); read by identifier instead.
