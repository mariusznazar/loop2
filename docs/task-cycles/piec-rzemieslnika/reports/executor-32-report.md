# Report: executor of slice 32

**Status:** done

## Commit and files

`91016522` test: hold Zbocze — stary piec in the tests of the catalogue and the lines of a map (base `003c9ee3`).

| File | Added and removed (diff stat) |
| --- | --- |
| `tests/view/catalog-lines.test.mjs` | 59 lines touched |
| `tests/view/map-catalog.test.mjs` | 29 lines touched |
| `tests/view/map-lines.test.mjs` | 74 lines touched |

Total: 132 insertions, 30 deletions.

- The existing counters, empty places and the list of the send card take the fortieth map (Zbocze has 13).
- New case in `catalog-lines`: the map is closed until Zbocze — żleb is solved; its row stands after Zbocze — żleb II with „4 h”, „1 × Miecz do zrobienia”, the terrain and the wolf's icon.
- New cases in `map-lines`: the two sentences of the goal, the bars (streak of 4 h, one sword), the sentence of the same minute, „Teren” with „piec”, the tuned resources, the wolf, the kept-out sentence.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/view/catalog-lines.test.mjs` | 0 (20 pass) |
| `npm test -- tests/view/map-catalog.test.mjs` | 0 (15 pass) |
| `npm test -- tests/view/map-lines.test.mjs` | 0 (24 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx eslint` of the three files | 0 |
| `npx prettier --write` of the three files | 0, nothing changed |

- At least 12 GB of memory free. The full suite was not run (the cycle's run).
- The new cases cover behaviour the code already had, so none was written test-first. They were seen failing on a broken map instead, see below.
- The old expectations of the three files were not run before the edit.

## Own-work check

- Requirement most at risk: the new cases hold the streak of 240 and the furnace in „Teren”, and do not pass whatever the data say.
- Check: in `src/browser/sim/data/map-rows-furnace.ts`, streak set to 300 and the line `furnace: { col: 2, row: 2 },` removed for a moment. `npm test -- tests/view/map-lines.test.mjs` exit 1 (the two new cases), `npm test -- tests/view/catalog-lines.test.mjs` exit 1 (the new case). The file was restored with `git checkout`, and `map-lines` run again: exit 0.

## Walk

The slice changes tests only and alters nothing a user sees; no walk.

## Choices

- `map-catalog` gets no case of its own for the row of the new map: the row's facts are held by `catalog-lines`, and the drawing of such a row by the case of Zbocze — żleb. Rejected: a second jsdom case. Cost if wrong: a fault of the drawing that shows for the furnace map alone is not caught, and the view has no code per map.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: „thirty-nine”, „39 maps”, „0 z 12”, „twelve of Zbocze”, „twelve maps”, „z 39”.

- Outside my Change, named only:
  - `tests/view/maps-screen.test.mjs:90` and `tests/view/region-strips.test.mjs:181,191` say „0 z 12” of Zbocze; slice 33 holds both files. `npm test -- tests/view/maps-screen.test.mjs` fails one case on the current commit (exit 1, 4 pass, 1 fail), as the plan announces until slice 33.
  - `.claude/skills/loop2-balance/SKILL.md:818` and its twin `.agents/skills/loop2-balance/SKILL.md:818`: „game now has 39 maps and 59 programs” (slices 34 and 35, as slice 31 reported). Line 414 of both, „39 maps checked”, reads as the record of a past check.
- The hits of `tests/view/judging-lines.test.mjs` („10 z 12”, „0 z 12”) count seeds, not maps.

Repeated code: none added.

## Reach beyond the dispatch

- `src/browser/sim/data/map-rows-furnace.ts` (whole), and by search and ranges `src/browser/view/map-lines.ts`, `catalog-lines.ts`, `src/browser/sim/data/furnace.ts`, `items.ts`: the values and functions the new cases hold.
- `foundations/decisions.md`: D-993, D-997, D-1000, D-187 and the heading above line 12224, for the sentences the new cases quote.
- `tests/sim/data.test.mjs`, `tests/sim/furnace-map.test.mjs` (ranges) and the start of `executor-31-report.md` with the names of the files of `reports/`: to see what the earlier slices left. The last two are of the record directory and the handoff does not name them.
- `plan.md`: a search for `maps-screen.test` and the slice headings printed the Goal of slice 1 and lines of slices 33 and 34, to learn which slice holds `maps-screen.test.mjs`.
- `tests/view/maps-screen.test.mjs:75-100`, and one run of that file.

## Working copies

No worktree or clone. An edit script and test logs stood in `.runs/executor-32/`; the directory is removed.

## Unread material

none

## Searches not found or unclear

none

## Process observations

- The hook of rules on demand stopped two commands once each (rules for scripts and for git); both were repeated after reading.
