# Report — executor of slice 3

**Status:** done with concerns (no permanent test holds that a layout's place for those fed is counted per group; two comments outside the Change are stale — both below).

## Files and commit

Commit `3dc81a7f3` on `task/kolejne-mapy-kucharza-s3` (base `375b0e471`), not pushed.

| File | + | - |
|---|---|---|
| `src/browser/drawings/drawings-list.ts` | 73 | 16 |
| `tests/view/layout-rules.mjs` | 23 | 8 |
| `tests/view/drawings-list.test.mjs` | 95 | 0 |

## What it does

- `fedGroup` draws the group's backgrounds from `SCENE_FED.backgrounds`, one row for each state, then each of its people fed and hungry; no comparison with the owner of the log.
- Words come from `FED_BACKGROUND_WORDS`, keyed by the picture's file, passed as `names.fedBackgrounds`. Its type asks an entry for every background of the data, and `states.fed` / `states.hungry` for one with `frames`.
- The crop is centred on the group's backgrounds, without one on its people.
- `FED_PLACE` became `fedPlace(group)`; the option `fed` of `layoutFaults` is now the list of groups of the layout's maps (was a boolean; its only caller that passes it is `landscapeFaults`).

## Checks

Before each test run: free memory about 15 GB, disk about 52 GB.

| Command | Exit |
|---|---|
| `python .runs/heavy/heavy.py -- npm ci` | 0 |
| `npm test -- tests/view/drawings-list.test.mjs`, test written, code unchanged | 1 (36 pass, 1 fail: the new case, deep-equal assertion) |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 (37 pass) |
| `npm test -- tests/view/drawings-page.test.mjs` | 0 (13 pass) |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 (27 pass) |
| `npm test -- tests/view/scene-props.test.mjs` (added: it drives `landscapeFaults` with maps of those fed) | 0 (14 pass) |
| `npm test -- tests/view/forest-variants.test.mjs` (added: it imports `layoutFaults`) | 0 (7 pass) |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests) |
| `npx eslint` on the three files, after `npx prettier --write` on them | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |

Not run: `scene-fight-places.test.mjs` (it imports only `filledAt`, unchanged). No mutation run (browser-view).

## Own-work check

1. Requirement least held by the tests: "a wide background of one group asks nothing of the layouts of the others". A throwaway probe laid a 140 x 130 background over the data and listed the layouts with a fault of rule 9: as the data stand `[]`; as the lynxes' background `['lair3']`; as the wanderers' `['forest4']`. So it holds, but no permanent test holds it: the layout tests are outside this slice's Change.
2. "The type asks a word for every background": `tsc -p tsconfig.drawings.json --noEmit` with the entry `fed-log.png` removed gives TS2741 on that property; with `frames` added to the data of the log it gives TS2741 `states` is missing. Both edits were restored with `git checkout --`.

## Walk

Change for the user: none on the page for today's data; a background with two states would get two rows. Shared code touched: `thingGroup` and `frameRow` are called as before. Where: Windows, headless Chromium through `playwright-cli` 0.1.22 (own session), the pages built by `node scripts/drawings.mjs --build-only` from the base file and from the new one, served by `serveDrawings` on 127.0.0.1, with reduced motion.

| Case | By what | Verdict |
|---|---|---|
| „wędrowcy” at 1280 x 720: same rows and labels, same crop | screenshot of the group, base against new | pass, identical bytes |
| „rysie” at 1280 x 720 | the same | pass, identical bytes |
| Both groups at 360 x 740 with touch | the same | pass, identical bytes |
| Page does not scroll to the side | `scrollWidth` against `clientWidth` | pass: 1280/1280, 360/360 |
| Side observation | console | one „Failed to load resource … 404” per layout run; a second load that listened for responses of status 400 and above showed none. Guess, not verified: the browser's favicon request |

The crop of the lynxes is not closer: 160 x 104 is the least crop, and their people's middle is the log's middle (214.5).

Not checked: a background with two states in the browser (the data hold none; the test holds the rows and the crop); `phone-measure.js`, since the page's layout did not change. Left to later slices: the words and pictures of the hut and of the wagon (Slice 7). No screenshot is shown to the human; those compared were removed.

## Choices

- Crop anchored on the backgrounds, not on the span of everything shown: the span would move the wanderers' crop by 2 columns against "look as before". Cost if wrong: for a background standing far from its people the crop is wider than needed (never cuts: `cropOf` grows round every drawing).
- The words stand in `names`, so that a test can give words to an invented background; rejected: reading the constant inside `fedGroup`, which an invented background could not extend.
- Row keys of a background are its file name (`fed-log.png`, with `-fed` / `-hungry` for two states), in place of `log`.
- `fedPlace` takes all the people of the group from `FED_PEOPLE`, not only those a map lists.
- The test's `decision:` line holds D-600; no line for D-1097, whose *Verification* says no test checks the background pictures (the new cases test the page, not the scene).

## Other places that state what changed

Searched over the files git lists, without `.the-way` and `foundations/`: `SCENE_FED.log`, `FED_PLACE`, `LOG_LABEL`, "log lies", "log once more", "its log", "do not take the list", "wanderers' log", "place of the log"; „pień” in `src`, `tests`, `guidelines`, `.claude/skills`. No reader of `SCENE_FED.log` is left in `src` or `tests`.

Named only, outside my Change:

- `src/browser/sim/data/scene.ts:323-324` — the comment says `log` serves "the readers that do not take the list"; there are none now. The field (with its type at line 361) goes by the plan with Slice 7.
- `src/browser/view/stage-things.ts:2` — "those fed and the wanderers' log" stand on the stage; it is now the background pictures of the group.
- `.claude/skills/loop2-scene-art/SKILL.md:614` and its copy in `.agents/skills/` — "the log lies there only on a map of the wanderers" stays true (the rules now match it); it does not mention other background pictures.

No repeat of code taken over.

## Reaches beyond the dispatch

- `task.md` whole and `plan.md` lines 1-60 and 71-82, and a search for `log` in the plan: I opened more than the *Read* passages (the first two before reading `slice.md`, which says not to). From the plan: the field `log` stays until Slice 7.
- `scene-picture.ts` (`fedOf`), `sim/data/fed-people.ts`, `tests/view/scene-props.test.mjs:140-230`, `fed-pictures.test.mjs:45-110`, `drawings-modules.mjs`: to see the data and the callers of the layout rules.
- `ui_check.md`, `walkthrough.md`, `loop2-play/SKILL.md` lines 1-258 and 757-783, `loop2-scene-art/SKILL.md:590-620`, `scripts/drawings.mjs`, `drawings-page.tsx` and `drawing-rows.tsx` in part: for the walk and the search.

## Unread material

`tests/view/drawings-list.test.mjs`, a file I changed, was read in part (lines 1-140 and 780-909), not whole. Everything the dispatch names was read.

## Searches not found or unclear

- The slice says "by the key of the picture"; the data give a background picture no key, so its file name serves.
- "The crop of the lynxes may be closer" does not fit the code's least crop of 160 x 104 (see the walk).

## Working copies

`.runs/executor-3/` of the task's worktree (probe, edit script, logs, the base build of the page, screenshots, browser files): removed. The server is stopped and the browser session closed. `node_modules/` and `dist/` stay in `wt-3` as products of `npm ci` and the builds.
