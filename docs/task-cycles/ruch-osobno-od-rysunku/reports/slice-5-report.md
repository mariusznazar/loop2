# Report: slice 5

**Status:** done

**Commit:** 2173c9a8 feat: :sparkles: draw a figure of layers as one on the stage

| File | Added | Removed |
|---|---|---|
| src/browser/view/stage-things.ts | 104 | 38 |
| src/browser/view/scene-timeline.ts | 23 | 4 |
| src/browser/view/stage-light.ts | 2 | 0 |
| src/browser/drawings/drawing-unit.ts | 1 | 0 |
| tests/view/scene-stage-figure.test.mjs | 302 | 0 |
| tests/view/scene-marks.test.mjs | 1 | 1 |
| tests/view/drawings-unit.test.mjs | 1 | 0 |

## What later slices take over

- `SceneFigure` (scene-timeline.ts): `x`, `y` (the line it stands on), `faces`, `width`, `height` (the figure's frame), `sink`, `layers: readonly FigureLayer[]`. `SceneShown.things` is `(SceneThing | SceneFigure)[]`; the two are told apart by `"layers" in thing`.
- `SceneShown.character` is a reference to the entry of `things` that is the character, or null (drawings page).
- `badgePlace` and `glowOf` already take either kind and measure a figure by its `width` and `height`. The timeline gives no figure yet, so no test reaches that branch of `badgePlace`.
- The stage takes the texture of a layer from the pictures it is given under the sprite's `href`; loading them is not part of this slice.

## Checks

- Failing first: `npm test -- tests/view/scene-stage-figure.test.mjs`, with the types added and the stage skipping figures and still searching by address: exit 1, 12 of 13 failed. Ten stopped on assertions or on the missing card (nothing was drawn for a figure), the two glow cases on the glow's place. The timeline case passed, since its field was part of that stub.
- Same command on the finished code: exit 0, 13 passed.
- `npm test -- tests/view/<name>.test.mjs`, exit 0 each: scene-marks (9), drawings-unit (23), scene-timeline-moments (25, file unchanged), scene-timeline-effects (33, file unchanged), scene-timeline (31), scene-stage-landscape (4), scene-stage-shader (1), scene-view (10), scene-host (45), drawings-motion (12). The last six of these ran before the two edits of the new test file, which touch no product code.
- `npx eslint` and `npx prettier --check` over the changed files: exit 0 each.
- `npm run typecheck`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (scene-timeline.ts 718 lines, stage-things.ts 340).
- `python -B .the-way/elements/common/foundation_check.py`, run because the new test has `decision:` lines: first run exit 1, 4 errors, all my quotations not starting a sentence of D-711; after the fix exit 0, 0 errors.
- Not run: the full gate, as the handoff says. No browser, as the Goal asks none.

## Own-work check

- Requirement most likely unmet: a turned and mirrored cell shows each pixel where `figureLayers` placed it (mirror first, turn after); the test writes 6 of the 8 combinations by hand. `slice-5-probe.mjs` (beside this report; `node <path>` from the worktree's root after a build) compares every pixel of all 8 against the forward rule of `setCell`: 120 checked, 0 wrong.
- `slice-5-mutations.py` (beside this report, same way of running) breaks the built stage-things.js one line at a time, 10 breaks. First run: 9 caught, 1 survived (each layer's lower edge rounded by itself), because at density 1.25 the made arm's height is a whole number of canvas pixels. The test now uses 1.3; second run: 10 of 10 caught.

**Walk:** none. No picture of the game changes: the timeline gives only things of one picture, whose card arithmetic is the same as before, and the glow lies under the same thing. The comparison of pixels is Slice 9.

## Choices

- **The character is a reference**, not an index or a flag on the thing. Rejected: an index, which every change of the list's order could break; a flag, which the drawings page's description would not have to give. Cost if wrong: small, one field.
- **A layer's turn and mirror are in the card's texture coordinates**, and its mesh is never scaled negatively. Rejected: mirroring by negative scale, as for one picture, which would mirror after the turn. A thing of one picture stays mirrored by scale.
- **A figure carries no `grey`, `mirrored` or `mark`.** Its layers are mirrored already, the dead character stays one picture, and no figure is a flame. Cost if wrong: a field to add.
- **A figure's plane is the line `y`, clamped to the ground line** as for any thing; its rows below the line reach under the feet by `sink`.

No mismatch between plan and code, and no invariant test changed. In tests/view/scene-marks.test.mjs the call now gives `character: null`, and drawings-unit expects the new field: both follow from the Goal's new field.

## Other matters

- **Other places that state what changed:** searched `CHARACTER_HREFS` over all tracked files outside `.the-way`: none left. The header comment of stage-things.ts now names figures of layers. The styleguide's sentence that the canvas draws the glow right under the mage stays true. D-711's *Verification* has no `tests:` clause although tests now hold its first sentence (slice 2 named this too); foundations/decisions.md is outside this *Change*.
- **Code taken over:** none merged. Two likenesses, named: the corner table in `frameGeometry` is the inverse, in shares of a card, of `turned` in scene-figure.ts (in pixels, forward); and "width and height swap on an odd turn" stands in both `layerCard` and `setCell` as a two-line expression, since `FigureLayer` carries no size.
- **Reaches beyond the dispatch:** src/browser/sim/data/figures.ts (types and `sink`), src/browser/view/scene-sprite.ts, `textureOf` and `EDGE_SETTLED` in stage-landscape.ts, src/browser/view/scene-depth.ts, scene-timeline-fixture.mjs and part of scene-timeline-moments.test.mjs for test helpers, tests/view/scene-figure.test.mjs (first lines) for style.
- **Unread material:** none.
- **Searches not found or unclear:** none.
- **Process note:** the first commit staging used `git add -A src tests`; the machine's git rules ask for explicit paths. The tree was clean at the start and the commit holds only the seven files above.
- **Working copies:** .runs/executor-5/ (edit scripts, probe, outputs of test runs), removed. No worktree or clone.
- **Long commands:** none over 15 minutes.
