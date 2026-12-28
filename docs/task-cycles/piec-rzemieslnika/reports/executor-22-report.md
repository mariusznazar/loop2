# Report: executor of slice 22

**Status:** done with concerns

The concern: two foundation sentences now read behind D-19 (see "Other places that state what changed").
The code of the slice is complete and its checks pass.

## Commits and files

- `ef7e51f59b49362f0cbf320c92d730b3afb324e8` — feat: :sparkles: show the furnace on the drawing of the map, in the list of tiles and on the map's page

| File | Added | Removed |
|---|---|---|
| `src/browser/view/terrain-picture.ts` | 19 | 3 |
| `src/browser/view/terrain-drawing.tsx` | 6 | 3 |
| `src/browser/view/tile-list.ts` | 14 | 4 |
| `src/browser/view/map-lines.ts` | 7 | 2 |
| `tests/view/furnace-terrain.test.mjs` (new) | 151 | 0 |

## Checks

- First run, test written before the code: `npm test -- tests/view/furnace-terrain.test.mjs`, failing on
  assertions (the furnace missing from the picture, the drawn markup, the row and „Teren”). The output was
  read through `tail`, so the exit code shown was that of `tail`, not of the test run.
- After the code, each exit 0: `npm test -- tests/view/furnace-terrain.test.mjs` (8 pass),
  `npm test -- tests/view/terrain-picture.test.mjs` (21), `npm test -- tests/view/tile-list.test.mjs` (15),
  `npm test -- tests/view/map-lines.test.mjs` (22),
  `npm test -- tests/view/terrain-drawing-numbers.test.mjs` (3; invariant of the drawing I changed).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` on the five files: exit 0. `npx prettier --write` on them changed only the new test.
- `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold.
- Not run: the full suite (the cycle's run), `tests/view/map-page.test.mjs` and
  `tests/view/world-area.test.mjs` (not in *Checks*; no map holds a furnace, so their states are unchanged).

## Own-work check

- Requirement most likely unmet: no part of the page but „Teren”, and not the catalogue, gives a map with a
  furnace the sign „Ktoś tu jest”.
- Check: read where the sign comes from. `src/browser/view/maps-screen.tsx` gives `somebody` from
  `unmetFigure(MAPS[open], ...)`, which is the map's `figure`; the slice adds nothing to it. This is a reading
  of the code, not a test.
- The other risk, a resource shown on the furnace's tile not revealed, is the first case of the new test and
  passes.

## Walk and screenshot

- No walk: the section and the handoff leave it to slice 27. Left to slice 27: task, To do item 2, as far as
  this slice serves it (the furnace on the drawing, its row in the list, the map's page).
- Screenshot unchecked: no map holds a furnace before slice 27, so the running product shows none of this.
  For slice 27 to look at: the icon on a dark tile not revealed, and four icons on one tile (resources,
  campfire, figure, furnace).

## Choices

- Words of „Teren”, which neither the section, D-1000 nor task item 2 gives: label `FURNACE.name` („piec”),
  value „widać od wejścia”, as the last row. Rejected: value „tak”, which tells the player nothing, and a row
  in „Co tu jest”, which D-1000 rules out. Cost if wrong: one string and one expected value in the test.
  The request should put the wording before the human.
- The furnace's icon takes the last place among a tile's icons, so the figure's icon keeps following the
  campfire's (D-543). Rejected: before the campfire. Cost if wrong: the order in one function.
- The furnace is read from the map run (`run.furnace`), not from the map's data, on the drawing and in the
  list. Cost if wrong: none known.
- The component case of the new test draws with `renderToStaticMarkup` and reads the string, with no
  `page-document.mjs`, since it loads no document imitation. Cost if wrong: moving one case onto the page.
- The icon on a tile not revealed uses the existing `.terrain-drawing .icon` rule (`text-strong`); no CSS
  change. `#fbf4ea` on `tile-hidden` `#1c1814` is 16.16:1, computed; the invariant
  `design-token-contrast` does not hold this pair.

## Other places that state what changed

Searched with `rg -U` over the files git lists (without `.the-way`, `dist`, `assets`): the campfire's icon,
the icons of the resources, the burning items of a row, a tile not revealed with no icons, the icons of the
drawing on `tile-revealed`, the rows of „Teren”.

Changed, in the files of *Change*: the doc comments of `terrain-picture.ts`, `terrain-drawing.tsx` (module and
component), `tile-list.ts` (the row's `fire` field, `SEPARATOR`, `fireOn`) and `map-lines.ts` (`terrainRows`).

Named only, outside *Change*:

- `foundations/decisions.md:13515`, D-512: „The icons of the drawing of the game map (D-19), which stand on
  `tile-revealed` (D-41)”. The furnace's icon now also stands on `tile-hidden`. The role stays `text-strong`.
  `tests/view/world-area.test.mjs:730` quotes this sentence.
- `foundations/decisions.md:5438`, D-41 *Verification*: „the revealed tiles holding the icons of what lies
  there and a tile not revealed none”. A tile not revealed now holds the furnace's icon (D-19).
- `src/browser/view/tile-table.tsx:4` and `:25`: comments give the texts of the last cell as those of the
  campfire and the burning items; the furnace's text now stands there first.

## Reaches beyond the dispatch

- `src/browser/sim/data/furnace.ts`, `map-defs.ts`, `types.ts`, `furnace.ts` (searched for `furnace`): the
  names and shape of the furnace in data and map run.
- `foundations/decisions.md`, D-1000 (row 27 names it), D-41, D-512, D-543: the roles of the tile and the
  order of its icons.
- `task.md`, searched for „piec” and „Teren”: whether the wording of „Teren” is given. It is not.
- `tests/view/scene-furnace.test.mjs` and `terrain-drawing-numbers.test.mjs`: how a furnace is put in a run
  and how the drawing is rendered in a test.
- `map-page.tsx`, `maps-screen.tsx`: the source of „Ktoś tu jest”.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`, as `SKILL.md` section 3 requires.

## Working copies

No copy of the repository. A one-off edit script and six run logs stood directly in the worktree's `.runs/`
(`.runs/executor-22-*`), not in `.runs/executor-22/`; all removed.

## Unread material

- `guidelines/testing.md`: read from the start through "Where in code" of the output; the file was read in
  pages of a saved output, lines 1-549 of it.
- `guidelines/styleguide-browser-view.md`: lines 55-1364 read; of lines 1-54 (header and the Roles table) the
  first 60 lines were printed cut at 600 characters a line.
- Else none.

## Searches not found or unclear

- The words of the furnace's row in „Teren” are given nowhere (see "Choices").
- `git add -A src tests` was used once before the commit, against the author's rule of adding by path; the
  staged list was checked and held exactly the five files of *Change*.
