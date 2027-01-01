# Report of the merge of main: caly-odkryty-swiat

**Status:** done

Merge commit `0c2e13ad5` of `70e42b454` and `origin/main` at `5e4e7628a` (PR 337). Not pushed.

## What conflicted and how it was resolved

One file, `guidelines/styleguide-browser-view.md`, section "The screen of a map run", two lines that both sides had lengthened:

- the line **Decision:** keeps both sides: D-1473 · D-1476 · D-1490 · D-1491 · D-1595;
- the line of the files keeps the files of the drawings of a journey, from this task, and `scene-passage.ts` with `scene-going.ts`, from main.

Git merged `foundations/decisions.md` and the two copies of `loop2-play` itself. In the decisions it had put D-1595 before D-1490; I moved D-1595 after D-1491, its text unchanged. The copies of the skill are identical.

## The entries of both sides

D-1490 and D-1491 agree with D-1476, D-1595, D-1100 and D-41. They speak of the picture of the scene; ours speak of the drawing of the map. At a border the drawing changes at once (styleguide), while the scene passes over in 1.5 s; both start with the same step. No source file was changed by both sides.

## Checks

Each exited 0, on the merged tree:

- `npm run build`, `npm run typecheck`; the foundation check (0 errors); the instruction check (0 errors, 0 warnings);
- `node --test` of 22 files of `tests/view`, 242 passed: journey-map, -pan, -terrain, -scene, -scene-host, -screen, -strip, scene-passage, map-window, terrain-picture, terrain-drawing-numbers, tile-list, world-area, world-goods, world-goods-look, world-look, run-screen, run-screen-phone, -acts, -look, fed-terrain, furnace-terrain;
- `node --test tests/browser/journey.test.mjs tests/browser/screen-layout.test.mjs`: 42 passed in 205 s. A first run was cut by my own limit of 118 s before it gave a result;
- `python -B -m pytest -q tests/quality` through the shared queue: 131 passed in 10 min 56 s.

**Not run:** the whole suite, which is CI's; the other tests of the scene that came with main.

## The look at the real game

Local game, headless Chromium, one browser, 7 GB free. A composed journey of seed 1: 43 tiles from the camp in Las, all three lands on its way, one minute before the step into Martwa strefa.

| Seen | Verdict |
|---|---|
| Computer 1280 × 720, before and after the border: the scene goes from the forest to the dead zone, the header names „Martwa strefa”; „Okolica” beside it holds 37 tiles with the character in the middle, its target and the arrow, and the distance goes from 43 to 44 with the same step | as required |
| The window: 1075 × 576 px, the whole world with camp and character inside, nothing scrolls, no arrow, the legend and the line of the tile | as required |
| Phone 360 × 740: a swipe moves the world and brings „Pokaż postać”; after the step into the new land the camp stands on the same pixel of the frame, while the scene shows the new landscape | as required |
| „Pokaż postać” brings the character back to the middle, with the arrow, and goes | as required |
| The measure on both: no scroll of the page to the side, no text over its frame; on the phone only the frame of the world scrolls to the side and no touch target is under 48 px | as required |

The dashed white edge of the scene in these pictures is the frost of a character at 36.6 °C, not an effect of the merge.

**Not seen:** the middle of the 1.5 s passage, since a screenshot took longer than it. That picture belongs to PR 337, whose tests pass here.

**Defects met:** none

**Working copies:** `.runs/author/` (scripts, pictures) and `.runs/quality.log` in this worktree: removed. The local games ended and took their databases with them.

**Searches not found or unclear:** none

**Unread material:** D-1490 and D-1491 were read whole. Read in part: `guidelines/styleguide-browser-view.md`, for this merge only the conflicting lines and what main changed in it; of PR 337, its list of files and its changes to the styleguide, to `loop2-play` and to `guidelines/coding-browser-module.md`. Its source, its tests and its changes to other decisions in `foundations/decisions.md` were not read.
