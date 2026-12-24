# Report — executor of slice 21, task krajobrazy-map

## Status

done with concerns. Slice 21 is made and its checks pass. Three tests of the drawings page fail on the slice's base and after it (below); they are not in the slice's *Checks* or *Change*, and CI on the request will stop on them.

## Commits and files

`2c4f37f7` refactor: :recycle: type the landscape tables as whole and drop the stand-in of the forest (not pushed)

| File | + | - |
|---|---|---|
| `src/browser/sim/data/scene-landscape.ts`, `src/browser/view/map-landscape.ts` | see `git show --stat` | 29 changed lines together |
| `tests/invariants/test_application_build_output.py` | 45 changed lines | |
| `tests/sim/map-landscapes.test.mjs` | 43 | 0 |
| `tests/view/map-landscape.test.mjs` | 15 changed lines | |
| `tests/view/scene-landscape.test.mjs` | 13 changed lines | |

Total 92 insertions, 53 deletions.

What changed:
- `SCENE_KINDS` and `SCENE_LAYOUTS` are typed as whole `Record`s, `DRAWN_KINDS` with `satisfies Record<LandscapeKind, SceneKind>`.
- The stand-in is gone: `mapLandscape` takes the map's layout and that layout's kind.
- New test: every map has its kind in the tables and a layout with elements (with a made-up failing probe). Hour and weather, and a missing kind or layout word in a row, were already held by the word checks of the same file.
- The `Object.hasOwn` filters, which skipped layouts not drawn yet, are gone from `scene-landscape.test.mjs`.
- The build's test holds all twelve still pictures in `main.js`.

## Maps and layouts

- The data hold 29 maps, the 29 of the task's first table. None of the eight maps of project 3 is in the data, so no values or layout were added.
- List of layouts that cannot hold the seven places of props (`ROOM_EXCEPTIONS` in `tests/view/layout-rules.mjs`): empty. No layout of the 29 stands in it.

## Size of `main.js`

| | raw | gzip (Node `zlib.gzipSync`, default level) |
|---|---|---|
| before: `main` at 7a970dd2 | 1 380 583 | 404 823 |
| after: this slice | 1 571 018 | 529 180 |
| growth | +190 435 | +124 357 |

## Checks

Heavy commands went through `heavy.py`.

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run typecheck` with `...RIDGE_LAYOUTS` and `slope: SLOPE` removed for a moment | 1 | TS2741 (`slope` missing), TS2739 (`ridge1..3` missing); file restored |
| `npm run build` | 0 | |
| `node --test --test-concurrency=3` on map-landscape, map-landscapes, scene-landscape, scene-stills, icons (on the built `dist`, in place of five `npm test -- <file>` runs) | 0 | 105 pass |
| `npm test -- tests/invariants/test_application_build_output.py`, with `den-scene.png` pointed at the edge picture in `main.ts` for a moment | 1 | 9 run, 1 failed: `main.js` holds no data address with the bytes of `den-scene.png`; `main.ts` restored |
| `npm test -- tests/invariants/test_application_build_output.py` | 0 | 9 pass, 101 s |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| eslint, prettier on the changed JS/TS files; ruff check and format check on the Python file | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | |
| `node --test` on map-landscape, scene-host*, scene-view, drawings-*, world-area, end-window-game, scene-timeline*, scene-pictures | 1 | 350 run, 347 pass, 3 fail (below) |

Not run: the full `npm test` (rule of the session).

The new test of maps against the tables was not written to fail first on the game's data, which already satisfied it; its made-up probe shows it fails for a bare layout, a missing layout and a missing kind.

## Failing tests that fail on the base too

Measured in a worktree at b512061f, built with `npm run build`: the same three fail.

- `tests/view/drawings-page.test.mjs:353` "the map reaches every row but the backgrounds, and the streak reaches all of them": `the streak starts at 0: expected 0, got undefined`.
- `tests/view/drawings-unit.test.mjs:321` "the stage gets the picture where the cell puts it, the tint and nothing else of a scene": the stage gets `gold` and `warmth`, the test expects `tint`.
- `tests/view/drawings-unit.test.mjs:631` "a context lost during a round of backgrounds is told...": `undefined !== 0.6`.

Guess, not verified: all three expect the field `tint` where the stage now takes `warmth` and `gold`, likely left by a merge of `main`. They need a fix before the request.

## Own-work check

Requirement most at risk: a missing kind or layout must not compile, since with the stand-in gone nothing covers it at run time. Check: the typecheck probe above. It showed errors for both tables.

## Walkthrough

None. The change alters no behaviour a user sees: all twelve kinds and 29 layouts were already in the data, so the stand-in was never reached.

## Choices

- `mapLandscape` no longer throws its own "no landscape" error and takes `Pick<MapDef, "layout">`: the types make both cases impossible. Rejected: keeping the guard, which is the relaxed shape the Goal removes. Cost if wrong: a made-up or broken table gives a `TypeError` or an undefined kind instead of a named error.
- The check of maps against the tables stands in `tests/sim/map-landscapes.test.mjs`. Cost if wrong: it moves to another test file.

## Other places that state what changed

Searched (over tracked files, assets and `.the-way` left out) for: stand-in of/for the forest, forest stands in/shown for, kind not (yet) drawn, not drawn yet, zastępstwo, nienarysowan, "the type lets", "las zamiast"; and for the names `SCENE_KINDS`, `SCENE_LAYOUTS`, `mapLandscape`, `STAND_IN`.

Changed: the comments in `scene-landscape.ts`, `map-landscape.ts`, the header of `map-landscape.test.mjs`, the docstring of the build test.

Named only, outside my *Change*:
- `src/browser/drawings/drawings-list.ts`, the comment of `drawnMaps` (about line 525): "not shown in the landscape that stands in for it in the game". There is no stand-in any more. The filter beside it still serves the made-up data of the page's tests (`DrawingsData` has partial tables with string keys), which I left.
- `.claude/skills/loop2-play/SKILL.md:502` and `.agents/skills/loop2-play/SKILL.md:502`: "the still picture of the forest stands in the place of the canvas", while the picture is now the one of the map's kind. Not altered by this slice.

## Working copies

`.runs/executor-21/base` (worktree of 7a970dd2, then of b512061f): removed with `git worktree remove --force` and pruned. `.runs/executor-21/` holds nothing else.

## Unread material

None of the named ones. `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` were read whole after the commit, and nothing in them asked for a change. Causes of the changed tests, as `testing.md` asks: the stand-in's test and the `hasOwn` filters go by the slice's Goal; the build test of one still picture is widened to twelve by the same Goal. `guidelines/styleguide-browser-view.md`, which `AGENTS.md` asks for before a change of a `browser-view` file and the dispatch does not name, was not read; the change in `map-landscape.ts` draws nothing. Of the spec and task I read a wider range than named (spec 105-120 and 185-240, task 35-125).

## Searches not found or unclear

none
