# Report — executor of slice 15

## Status

done with concerns. One view test outside the list, caused by the two maps, stays failing:
`tests/view/scene-frost-contrast.test.mjs`, "every map on which a body cools has its measured ground".

### The concern

`WORST_GROUND` in that file lacks `slopeLong` and `slopeForge`. Its values are colours measured in
screenshots of the built game (both scene sizes, frost drawing taken out, four states, without and
with a campfire, furnace cold and burning; see the comment above the table). I did not measure them
and invented none. `slopeForge` is the first map with `dusk` + `lightSnow`, so its ground cannot be
taken over from another map. If no other slice of the plan measures these two maps, one is needed.
Whether one does, I do not know: I did not read the plan beyond my section.

## Commit

`ea542ed8` test: :white_check_mark: hold the two new furnace maps in the view tests

| File | + | - |
|---|---|---|
| tests/view/catalog-lines.test.mjs | 14 | 14 |
| tests/view/map-catalog.test.mjs | 14 | 14 |
| tests/view/map-lines.test.mjs | 10 | 6 |
| tests/view/drawings-list.test.mjs | 2 | 0 |
| tests/view/maps-screen.test.mjs | 1 | 1 |
| tests/view/region-strips.test.mjs (outside Change) | 10 | 10 |
| tests/view/strip-lines.test.mjs (outside Change) | 20 | 0 |
| tests/view/end-window-lines.test.mjs (outside Change) | 11 | 1 |
| tests/view/scene-look.test.mjs (outside Change) | 1 | 0 |

No product code changed.

## Failing tests outside the Change, fixed

All were caused by the two maps.

- `region-strips.test.mjs` (4 cases): Zbocze counts 15 maps; its path is 2120 px wide; the last two
  circles stand at 1900/124 and 2040/72; 15 padlocks. The case "a strip that fits its area" gave the
  strip 2000 px, which Zbocze no longer fits. It now gives 2400 px, which Zbocze (2120) fits and Las
  (2680) does not, so the case checks the same thing.
- `strip-lines.test.mjs` (1 case): two more padlocks with the condition „?”.
- `end-window-lines.test.mjs` (1 case): Zbocze — stary piec now opens two maps, so it has an
  assertion of its two buttons; in the list "opens no map" `slopeFurnace` gave way to `slopeLong` and
  `slopeForge`.
- `scene-look.test.mjs` (1 case): row `dusk lightSnow` added to `JOINED`
  (`0x64645a, 33, 27, 0.375, 3, 0.2`), reckoned by hand from the made-up values in the file by the
  relation its `noon lightSnow` and `noon overcast` rows follow.

## One expected value that is not a count

`map-lines.test.mjs`, case of Zbocze — stary piec: the kept-out sentence now reads „miecz, ruda,
żelazny kilof”. Cause: commit `6fb2f9d4` (the maps' slice) added `ironPickaxe` to `keepsOut` of
`slopeFurnace`. Source of the requirement: `foundations/decisions.md:14991`, "no map with ore takes
an iron pickaxe from the chest into a map run on it (D-187)". The case's title and comment say so too.

## Checks

The tests ran through the common queue. The slice changes tests only, so the failing runs below are
runs on the slice's base.

- `npm test -- tests/view/<file>` for `catalog-lines`, `map-catalog`, `map-lines`, `drawings-list`,
  `maps-screen`: exit 1 each before the edits (4, 4, 2, 1, 1 failing cases); exit 0 each after
  (20, 15, 24, 35, 5 passing).
- `npm test -- tests/view/region-strips.test.mjs`: exit 1 (4 cases), then exit 0 (29 passing).
- `npm test -- tests/view/{strip-lines,end-window-lines,scene-look}.test.mjs`: exit 0 after the edits.
- `npm test -- tests/view/{map-page,send-card,drawings-page,drawings-unit,drawings-motion}.test.mjs`:
  exit 0 each.
- `node --test --test-concurrency=2 "tests/view/*.test.mjs"`, once, after the first edits, to find
  other failures: exit 1, 4366 tests, 4362 passing, 4 failing (the three files fixed above and
  `scene-frost-contrast`), 364 s. Not run again after the last three files were edited; each of them
  was run alone. `scene-frost-contrast` still fails.
- `npx eslint` on the changed files: exit 0. `npx prettier --write` left them unchanged.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (after the commit).
- Not run: the full gate (CI's), and the tests outside `tests/view/`.

## Own-work check

Requirement: the tests of the catalogue, the lines of a map and the drawings page pass with the two
maps. Likeliest miss: a view test outside the list that the maps broke. Check: the run of all of
`tests/view/` above. It showed four such failures; three are fixed, one is the concern.

## Walk

Alters no behaviour a user sees: only tests changed.

## Reaches beyond the dispatch

- `tests/view/{region-strips,strip-lines,end-window-lines,scene-look,scene-frost-contrast}.test.mjs`
  (in part, the failing cases and their surroundings): to find the cause of each failure.
- `foundations/decisions.md`: a search for the iron pickaxe, to source the kept-out sentence.
- `src/browser/sim/data/maps.ts`: the place of `FURNACE_ROWS`, for the order of the maps.

## Working copies

`.runs/executor-15/` (in the worktree) held my scripts and test logs; removed. No worktree or clone made.

## Other places that state what changed

Searched for the old counts (13 of Zbocze, 40 maps) over the files git lists, `.the-way` left out.

- Changed, in my Change: the counts and comments in the five files of the list.
- Changed, outside my Change: the four files fixed above.
- Named only: `.claude/skills/loop2-balance/SKILL.md:830` and its copy
  `.agents/skills/loop2-balance/SKILL.md:830`, "game now has 40 maps and 60 programs" (the maps are
  now 42). Line 426 of both reports a past run and stays.

## Unread material

none. `tests/view/drawings-list.test.mjs` was read in part (lines 420-589 and the matches of a
search); it is not foundation material, and the change there is two added names.

## Searches not found or unclear

- Unclear: whether another slice of the plan measures the frost ground of the two new maps.

## Choices

- Fixed the three failing files outside the list whose values derive by hand, as the Goal says.
  Rejected: leaving them for a later slice. Cost if wrong: a later slice finds them passing already.
- Left `scene-frost-contrast` failing. Rejected: measuring in the browser inside this slice of view
  tests; values not measured would pass the test and guard nothing. Cost if wrong: one more dispatch.
