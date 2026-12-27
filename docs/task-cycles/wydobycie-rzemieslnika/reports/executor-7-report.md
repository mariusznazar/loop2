# Report — executor of slice 7: the rock with ore on the scene and the place of the eighth prop

**Status:** done with concerns

Concerns: two test files outside the slice's *Change* had to be changed, and two places outside it still state the old thing (the scene-art skill, one *Verification* sentence of D-622).

## Files and commits (base `5bbf2165`)

Commits:

- `727191e2` feat: :art: give the rock with ore a picture of its own and keep eight places for props
- `a15d4fec` test: :white_check_mark: expect the picture of the ore among those the scene loads

| File | + | - |
|---|---|---|
| assets/sprites/ore.png (new, 17 × 13, IHDR/IDAT/IEND) | binary | |
| assets/sprite-variants/things/ore/A/picture.png (new) | binary | |
| assets/sprite-variants/things/ore/B/picture.png (new) | binary | |
| src/browser/sim/data/scene.ts | 2 | 2 |
| tests/view/layout-rules.mjs | 3 | 3 |
| tests/view/scene-landscape.test.mjs | about 20 | about 17 |
| README.md | 1 | 1 |
| guidelines/styleguide-browser-view.md | 1 | 1 |
| tests/view/icons.test.mjs (outside Change) | 1 | 0 |
| tests/view/scene-pictures.test.mjs (outside Change) | 1 | 0 |

`tests/view/scene-props.test.mjs` is in *Change* but needed no edit: it counts no places and reads `SCENE_PROPS`.

The place of the prop stays the one slice 6 chose (x 59, line 132). Every present layout keeps it clear; no layout moved and `ROOM_EXCEPTIONS` stays empty.

The pictures are the boulders of `stones.png` with veins: the stand-in rust orange, variant A copper green, variant B gold. They wait for the human's choice.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-props.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/scene-fight-places.test.mjs` | 0 | 3 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` (through the queue) | 0 | 6 pass |
| `npm run drawings -- --build-only`, then served on 127.0.0.1 with `python -m http.server` | 0 | the row „ruda” shows obecny, A, B |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 | 32 pass |
| `npm test -- tests/view/icons.test.mjs` | 1 | 39 pass, 13 fail |
| `node --test` on `tests/view/{scene,draw,held}*.test.mjs`, `tests/drawing-variants.test.mjs`, `tests/scene-stills.test.mjs` (through the queue, concurrency 2) | 1 | 922 tests, 910 pass, 12 fail, all in `scene-pictures.test.mjs` |
| `node --test tests/view/scene-pictures.test.mjs` after the fix | 0 | 14 pass |
| `npm run typecheck`; `npx eslint` and `npx prettier --check` on the changed JS/TS | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; the same `trip-plan-progress` note slice 6 reported |

- The 13 failures of `icons.test.mjs` (credits section) fail on the base `5bbf2165` too, with the same names (run in a worktree of the base). Announced until slice 21.
- The 12 failures of `scene-pictures.test.mjs` came from this slice: its written-out list `COMMON` of props did not hold `ore.png`. Fixed in `a15d4fec`. Not run on the base, since the cause is the new file in the assertion's diff.
- Not run: `npm run drawings` without `--build-only`, which opens the default browser; the same build was served and read with a headless Playwright CLI browser. `tests/invariants/test_application_build_drawings.py`, `tests/quality` and the full gate: not in the slice's *Checks*.
- No test was written first: the change is a picture, one data row and counts in existing tests. No new invariant test.

## Own-work check

The requirement most likely unmet: the eighth place is clear in every present layout and the layout rules really count it. Check: `scene-landscape.test.mjs` runs every layout against the room with `PLACES` taken from `SCENE_PROPS`, and it now asserts that taking column 75 alone leaves 7 places and columns 53 to 58 leave 8. It passed.

## Walk

The change alters what the drawings page shows. The game shows the prop first on the map of slice 20, so no map shows it yet; the walk on the map is left to slice 20.

Where checked: Windows 11, headless Chromium of Playwright CLI, `http://127.0.0.1:53987/` (the built `dist/drawings/`).

| Case | By what | Verdict |
|---|---|---|
| The page has a thing „ruda” with cells obecny, A, B | drawings page, text of the section | pass |
| Each cell shows the rock on the ground of a scene, the three told apart by the colour of the veins | screenshot of the section | pass; rust, green, gold |
| side observation | the same run | one console error: 404 for `favicon.ico` from the plain static server, not from the product |

What I did not check: the rock in the game itself (slice 20), other places and times of day than the page's first („Skraj lasu”), the phone width.

Screenshot (D-418, D-419), for the request, which also says that the drawing waits for the human's choice:

`https://github.com/mariusznazar/screenshots/blob/183253b97fe6af149323d772612986a510b5f082/loop2/wydobycie-rzemieslnika/slice7-ore-drawings-page.png?raw=true`

## Other places that state what changed

Searched the repository without `.the-way` for "seven/siedem/siedmiu" with props, places, „rekwizytów”, for `stones.png`, and for the sentences on the ore having no picture.

Changed, in *Change*: `guidelines/styleguide-browser-view.md` (osiem rekwizytów, ośmiu), `tests/view/layout-rules.mjs`, `tests/view/scene-landscape.test.mjs`, `README.md`, the comment over `SCENE_PROPS.ore`.

Changed outside *Change*, because the slice's new file failed a test without it: `tests/view/icons.test.mjs` (`PACK_OF_SPRITE`, `ore.png` as own drawing), `tests/view/scene-pictures.test.mjs` (`COMMON`).

Named only, outside *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:564` and `.agents/skills/loop2-scene-art/SKILL.md:564`: "the room for seven props" — should say eight.
- `foundations/decisions.md`, D-622 *Verification* (about line 14640): "No invariant and no test checks ... that each layout leaves room for an eighth prop, that of the ore" — the layout tests now check it.

`src/browser/sim/data/movements-gathering.ts:342` ("The stone's movement until the ore has one of its own") speaks of the movement and stays true.

Repeats: none taken over.

## Choices

- Place of the prop unchanged from slice 6. Rejected: moving it. Cost if wrong: one row of data.
- Vein colours: stand-in rust orange, A copper green, B gold, on the same vein shape. Rejected: different vein shapes per variant. Cost if wrong: redraw of one picture. The rust stays below the shader's ember threshold, which applies to the fire alone anyway.
- Adapted the two tests outside *Change* (above). Rejected: leaving them failing. Cost if wrong: two lines.

## Working copies

All in `.runs/executor-7/` of the worktree: edit and drawing scripts, logs, local pictures, a shallow clone `screens/` of the screenshots repository, and a worktree `base/` of `5bbf2165` (with `.the-way` populated and `npm ci` run through the queue). All removed; the worktree with `git worktree remove --force` and `git worktree prune`. The files Playwright CLI wrote into `.playwright-cli/` were removed, the browser closed and the static server stopped. `dist/` holds the product's own build output.

## Reaches beyond the dispatch

- `tests/view/icons.test.mjs` (`PACK_OF_SPRITE`) and `tests/view/scene-pictures.test.mjs`: failing on the new sprite.
- D-418 and D-419, read whole: where the screenshot of a stand-in goes.
- `src/browser/view/stage-things.ts` (ember rule): whether orange veins would glow.
- `scripts/drawings.mjs`, head: how to serve the page without opening the human's browser.

## Unread material

- `guidelines/styleguide-browser-view.md`: the rule on props and searches by word, not the whole file.
- `.claude/skills/loop2-scene-art/SKILL.md`: about lines 420–640, which covers the named range.
- `guidelines/testing.md`: the first 200 lines.
- `src/browser/AGENTS.md` and `foundations/part_map.md:3-35`: whole, but after the commits (the first output was truncated); nothing in them changes the slice.
- `.the-way/task-cycle/change/SKILL.md`, its companions and `guidelines/coding.md`: whole.

## Searches not found or unclear

none
