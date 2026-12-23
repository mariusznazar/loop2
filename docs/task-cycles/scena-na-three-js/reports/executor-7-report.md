# Report: executor of slice 7 — the forest as data, and the one place of far scale

- **Status:** done with concerns
- **Commits:** f5d7ef32 `feat: :sparkles: add the forest as data and the one place of far scale`, c53aa48a `test: :white_check_mark: take the sizes of a plaque at both sizes of the scene` (base 3618723b)

## Concerns

1. `tests/view/scene.test.mjs` is outside the slice's *Change* and was changed: one expected value, the first speck's `top`, `112 / 152` to `127 / 152`. The cause is the requirement (the specks start lower). The case passed on the base and failed after my change.
2. New file `tests/view/png-pixels.mjs`, outside *Change*: `decodePng` moved there from `tests/view/scene-picture.test.mjs`, because the new test needs it too. A first version imported `.claude/skills/loop2-scene-art/image.mjs`; `tests/invariants/test_cross_part_imports.py` refused that (browser-view does not depend on agent-workflow).
3. The walk did not reach a completion in the running game, so the new speck places were not seen in a browser (see the walk).

## What was made

- `src/browser/sim/data/scene-landscape.ts`: `SCENE_TREE_PICTURES` (six), `SCENE_SNOW`, `SceneTree` (`picture`, `x`, `y`, `mirrored`), `SCENE_FOREST` (22 trees, farthest line first). No colour, size or scale of a tree.
- `src/browser/view/scene-depth.ts`: `FarScale`, `FAR_SCALE = "perspective"`, `HORIZON_LINE = 80`, `depthOfLine(line)`, `treeSize(picture, line, farScale?)`, `snowPoint(x, y, farScale?)` (the point of the pattern before it repeats; meant for lines below the horizon).
- `SCENE_MOMENTS`: the 24 specks keep x, delay and shade; y is now 127 to 135 and rise 12 to 22, so every path stays on lines 113 to 135. The places the plaques come from, (120,50) and (265,50), already meet condition 6 and stay.
- Condition 7: nothing overlaps today, so nothing moved. The nearest case is the smaller scene: plaques end at line 66, the badge starts at line 75.4.
- Trees against the designer's list: x and lines shifted by a few pixels, mirroring no longer alternates, the right snow tree moved from 288 to 284 and the pine by the bush from 266 to 258. Least visible tree: 29 % at perspective, 38 % at equal (the probe's sampling, fog not counted). Widest run of columns with no tree box on lines 70, 85 and 100: 2 px at perspective, 9 px at equal.

## Files (base to HEAD)

| File | + | - |
|---|---|---|
| `src/browser/sim/data/scene-landscape.ts` | 71 | 0 |
| `src/browser/sim/data/scene.ts` | 29 | 29 |
| `src/browser/view/scene-depth.ts` | 68 | 0 |
| `tests/view/scene-landscape.test.mjs` | 271 | 0 |
| `tests/view/scene-picture.test.mjs` | 8 | 70 |
| `tests/view/png-pixels.mjs` | 78 | 0 |
| `tests/view/scene.test.mjs` | 1 | 1 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs`, stubs and an empty forest (first run) | not recorded (output piped) | 7 cases failed on assertions, 4 passed vacuously on the empty forest |
| same, after the data and `scene-depth.ts` | 0 | 11 pass |
| same, after a first move of three trees | 1 | 10 pass, 1 fail: the snow tree at 246,108 showed 0.04; moved, then 11 pass |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 pass |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | OK, 6 tests |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | OK, 4 tests |
| `npm test -- tests/invariants/test_cross_part_imports.py` (beyond *Checks*), with the skill import | 1 | the refusal of concern 2 |
| same, with `png-pixels.mjs` | 0 | OK, 10 tests |
| `npm test -- tests/view/scene.test.mjs` (beyond *Checks*), after my change | 1 | 74 pass, 1 fail: the case of the specks |
| same, on the base 3618723b in `.runs/executor-7/base` | 0 | 75 pass (a first try there failed before any test, `node_modules` missing; `npm ci` first) |
| same, after the new value | 0 | 75 pass |
| `npm test -- tests/view/{scene-archetype,scene-archetype-figure,scene-badge-words,scene-otulina}.test.mjs` | not recorded (output piped) | 8, 3, 5, 5 pass, 0 fail |
| `npm run typecheck` | 0 (no error printed) | run before `png-pixels.mjs`, which is no TypeScript |
| `npx eslint src/browser/view`, and on the changed data and test files | 0 | clean |
| `npx prettier --check` over the files of *Change* | 1 | only `guidelines/coding-content-data.md`; its base version fails the same check, so left as it is |
| `python -B .the-way/elements/common/foundation_check.py` (beyond *Checks*) | not recorded (output piped) | 8 errors "the quotation stands in no binding sentence" (D-271, D-315) in `scene-frost-contrast.test.mjs` and `scene.test.mjs`, the same that slice 6 reported; no decision or quotation changed here; not rerun on the base |

Not run: the full `npm test` and `progression` (limits of the handoff).

## Own-work check

- Requirement most likely unmet: "the plaques and the badge do not overlap", because the test holds the stylesheet's sizes as literals and no layout is computed by it.
- Check: the boxes read from the running game at a discovery, both sizes of the scene.
- Shown: at 672 × 304 the badge 139.8 × 24.8 at top 175.5, two plaques 36 × 36 at top 94; at 336 × 152 the badge top 75.4, plaques 20 × 20 at top 46. No overlap. It also showed my first literal was wrong for the smaller scene (36 px; the plaque there is 20 px), fixed in c53aa48a; the case passed with the wrong value too, since it was the stricter one.
- The test still cannot see a later change of the stylesheet's sizes.

## Walk through the running product

The change a user sees: the specks of a completion start lower and rise less, over the old picture of the forest until slice 8. Plaques and badge stand where they stood.

| Case | By what | Verdict |
|---|---|---|
| Plaques and badge at a discovery do not overlap at 672 × 304 | `npm run local` on Windows, Playwright CLI, window 1280 × 800, boxes read from the page | pass |
| The same at 336 × 152 | the same, window 360 × 780 | pass |
| Specks of a completion rise over open snow below the trees | a completion in the game | unchecked: a composed save carries no events, so the effect does not play from it, and playing the map to its solving was not attempted |
| Side observation | screenshots of both sizes | the discovery stop draws as before; nothing else noted |

What I did not check: the specks in a browser (above); a discovery of more than two plaques in a browser (held by the test with the whole set); the forest of the data in the game, which draws nothing of it until slice 8 (the pictures and fog of the new forest belong to that slice and the still picture to slice 9). Errors outside the task's scope: none seen. The screenshots were not for the human and were removed.

## Pictures of the layout

In `reports/`, made by `executor-7-forest-probe.mjs` (run from the worktree's root after a build):

- `(a screenshot, executor-7-forest-perspective-672x304, not kept in the record)`
- `(a screenshot, executor-7-forest-equal-672x304, not kept in the record)`

The sky colour and the fog numbers in the probe are the designer's; neither is product code yet. The wolf is not drawn.

## Choices

- A tree's entry holds its `ScenePicture` (with the file's frame size), as the other data of the scene do. Rejected: the file name alone, which leaves the view to learn the size from a loaded image. Cost if wrong: one field.
- `treeSize` and `snowPoint` take the far scale as an optional argument with the setting as default, so tests hold both values while the request still changes one constant. Rejected: reading the constant only, which leaves *equal* untested.
- Camera distance 240 and the growth 2 stand in `scene-depth.ts`, the ground line and the frame's width come from `SCENE`.
- The condition 7 case takes the badge as wide as the frame, so it holds at every place of the mage without listing places.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`: the walk.
- `tests/view/scene.test.mjs` around line 2284: the failing case.
- `src/browser/view/scene.tsx`, `scene-moments.ts`, `scene-picture.ts`, `run-screen.css`, `styles.css`, `tokens.css` by search: the sizes of the badge and the plaques.

## Working copies

- `.runs/executor-7/base` (worktree of 3618723b): removed, twice made and removed.
- `.runs/executor-7/` (probe, gap script, walk script, two screenshots): removed; the probe is kept in `reports/`.
- `.playwright-cli/`: removed. The local start was ended with `npm run local:stop` (1 start of this checkout stopped) and the browser session `exec7` closed.

## Other places that state what changed

Searched: `speck|drobin|iskier|SCENE_MOMENTS`, `265|270 … 50`, `lowest row|trunks|tall pine`, `decodePng`. Changed: the comment of `SCENE_MOMENTS` (`src/browser/sim/data/scene.ts`), the two tables of files of the guidelines, the value in `tests/view/scene.test.mjs` (outside *Change*). Nothing else states the old places. Repeat: `decodePng`, merged into `tests/view/png-pixels.mjs`.

## Unread material

The plan's passages were read as the handoff copied them. `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`: read in part (searches for the scene, and the start of the Rules section), not whole. `foundations/decisions.md` D-18, D-314, D-349 and `foundations/invariants.md` simulation-isolation: read. `guidelines/coding-browser-module.md`: the Rules and Examples, and the table's rows of the scene.

## Searches not found or unclear

none
