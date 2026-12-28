# Report: executor of slice 33

## Status

done

## Commit and files

- `9295c83b` test: hold Zbocze — stary piec in the other tests of the screens (base `91016522`)
- `tests/view/strip-lines.test.mjs` +10 -0 · `tests/view/region-strips.test.mjs` +7 -6 ·
  `tests/view/maps-screen.test.mjs` +1 -1 · `tests/view/scene-frost-contrast.test.mjs` +6 -4 ·
  `tests/view/end-window-lines.test.mjs` +11 -3 · `tests/view/drawings-list.test.mjs` +1 -0 ·
  `tests/view/scene-look.test.mjs` +1 -0
- `tests/view/maps-scroll.test.mjs`: unchanged, it passed on the base and passes now.

## Checks

Each as `npm test -- tests/view/<name>.test.mjs`, through the heavy queue.

| File | On the base `91016522` | After the change |
| --- | --- | --- |
| strip-lines | exit 1 (1 case) | exit 0 |
| maps-scroll | exit 0 | exit 0 |
| region-strips | exit 1 (3 cases) | exit 0 |
| maps-screen | exit 1 (1 case) | exit 0 |
| scene-frost-contrast | exit 1 (1 case) | exit 0 |
| end-window-lines | exit 1 (1 case) | exit 0 |
| drawings-list | exit 1 (1 case) | exit 0 |
| scene-look (named by the Goal) | exit 1 (1 case) | exit 0 |

- `prettier --check` and `eslint` on the changed files: exit 0.
- Not run: the full gate (the cycle's run); the foundation check (no `decision:` line changed).

## Own-work check

Requirement most likely to be missed: the frost test holds colours really measured on the new map, not
colours that merely pass the test.

- Measured in the built game, with `const thickness = strengths.frost;` of
  `src/browser/view/stage-overlay.ts` set to `0 * strengths.frost` for the measuring build only, then
  restored with `git checkout`; the test runs after it rebuilt from the restored source.
- Headless Chromium drawing with the card (`ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU ...
  Direct3D11 ...)`), density 1, clock held, both layouts, four states, without and with a full
  campfire, the character on its starting tile and on the furnace's tile with the furnace burning, all
  three resources of the map on the tile, two moments each.
- Controls: the same run measured `slopeGully` and `slopeGully2` and gave all eight colours the test
  already holds, exactly.
- `slopeFurnace`: `#8a8ea0` `#a28888` `#b3873d` `#758ecf`; lowest contrasts 3.11, 3.13, 3.11, 3.10.
- The script was then run a second time for `slopeFurnace` alone with a third place, the furnace's tile
  with the furnace cold (48 variants in all, the same patch, restored again): the same four colours;
  the lowest contrast of the cold-furnace variants was above the worst of the whole run or equal to it.
  The furnace is drawn only while the character stands on its tile.

## Walk

The slice changes tests only and alters no behaviour a user sees, so no walk.

## Probe kept

- `reports/executor-33-measure.mjs` and `reports/executor-33-measured.json` (every variant with its
  worst pixel). To run again: put the script in a directory `.runs/executor-33/` (its `OUT` and relative
  imports expect that place), set the thickness to 0 as above, `npm run build`, then
  `node .runs/executor-33/measure.mjs slopeFurnace slopeGully slopeGully2` from the worktree root.

## Choices

- `strip-lines`: the new circle is a padlock reading „?”, since Zbocze — żleb is not open in that case.
  That Zbocze — żleb opens the new map is held by the way-on buttons of `end-window-lines`.
- The measurement patched the worktree's source for one build instead of making a second worktree with
  its own dependencies; cost if wrong: none left behind, `git status` was clean after the commit.
- The measurement ran a script of its own rather than the Playwright CLI way of `loop2-play`, to repeat
  the 48 variants of the new map; rejected: copying a neighbour's colours, which nothing would check.

## Reaches beyond the dispatch

To learn how to measure the frost, which the section does not say: `.claude/skills/loop2-play/SKILL.md`
(lines 30-129 and 385-564), `compose-state.mjs`, `tests/browser/local-game.mjs`, parts of
`src/browser/sim/saved-game.ts`, `run.ts`, `data/scene.ts`, `data/map-rows-furnace.ts`,
`view/scene-picture.ts`, `view/stage-overlay.ts`, and the messages of the two earlier frost commits. One
search of the headings of slices 27 and 31-33 in `plan.md` showed their title and dependency lines.

## Working copies

`.runs/executor-33/` (check script, edit script, measurement script, logs, screenshots), made twice:
removed. The temporary source patch was restored. Directories of the local game's database may remain under
`.runs/local-start/40804-52525-3e71486213f39bd1`:
a file the product's own tool makes and removes at its next start.

## Other places that state what changed

Searched the changed test files for `12 maps`, `12 circles`, `twelve`, `ten maps` and `1700`; the counts
and comments they found are changed in the commit. The change alters tests only, so no other file of the
repository states it: none.

## Unread material

`tests/view/drawings-list.test.mjs`: lines 1-600 read, the rest searched by the words `slope`, `maps`,
`furnace` and the test names. `task.md` and `plan.md`: only the passages the handoff carries.

## Searches not found or unclear

- The section does not say how the ground under the frost is measured; the way stands only in the
  comment of the test and in no script or skill of the repository.
