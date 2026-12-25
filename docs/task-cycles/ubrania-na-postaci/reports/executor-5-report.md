# Executor report — slice 5

**Status:** done with concerns

## Commit and files
`bb9ea282` feat: dress a figure of layers and grey it in the scene

| File | + | - |
|---|---|---|
| src/browser/view/scene-figure.ts | 50 | 7 |
| src/browser/view/scene-thing.ts | 23 | 5 |
| src/browser/view/stage-things.ts | 16 | 13 |
| src/browser/view/worn-layers.ts | 4 | 2 |
| tests/view/scene-figure.test.mjs | 104 | 0 |
| tests/view/scene-stage-figure.test.mjs | 47 | 1 |
| tests/view/worn-layers.test.mjs (outside Change) | 100 | 1 |
| tests/view/drawings-unit.test.mjs (outside Change) | 1 | 1 |

## Made
- `figureLayers(figure, image, held, things, faces, dress?)`: each part is the dress layers that cover it, on the body drawing's cell, place and turn; the held thing stands at "held" of `LAYER_ORDER`. Without a dress, the figure's own cells.
- `DressLayer.entry` added.
- `SceneFigure.grey`; `sceneFigure(..., dress?)`; `readyFigure(figure, dress, column, place)` (frame and sink of the figure, mirrored whole facing left). No caller passes a dress or uses `readyFigure` yet.
- Stage: a cell is read along the lines of its picture (`rows`); a layer's card takes its figure's grey.

## Checks
Failing runs first (stubs: `dress` ignored, `readyFigure` returning null):
- `npm test -- tests/view/scene-figure.test.mjs` exit 1 (3 new tests fail)
- `npm test -- tests/view/scene-stage-figure.test.mjs` exit 1 (4 new tests fail)
- `npm test -- tests/view/worn-layers.test.mjs` exit 1 (2 new tests fail)

After the code, on the committed content, each exit 0: the six `npm test -- tests/view/<f>.test.mjs` for scene-figure, scene-stage-figure, worn-layers, fight-movements, scene-props, drawings-unit; `npm run typecheck`; prettier and eslint on the 8 files; `python -B .the-way/elements/common/foundation_check.py`.
`python -B .the-way/instruction-files/check_instructions.py` exit 0 (before the last comment-only edits).
`heavy.py -- node --test --test-concurrency=2 "tests/view/scene-*.test.mjs" "tests/view/drawings-*.test.mjs" "tests/view/sprite-*.test.mjs"`: exit 0, 832 pass (before the last edits: two comment rewraps and the quotation on a `decision:` line).

Failures on the way, both fixed:
- drawings-unit exit 1: a whole comparison of a `SceneFigure` lacked the new `grey`. The cause is the requirement (SceneFigure gets `grey`); added `grey: false` to the expected figure. Passed on the rerun, exit 0.
- foundation_check exit 1: my `decision: D-322` quotation did not begin a sentence. Replaced by the sentence start the other D-322 lines use; exit 0.

`heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` exit 0.\n\nNot run: full gate (common.md).

## Own-work check
Requirement most at risk: "every part cell laid from the committed parts files equals joinFigure in the order of the data, undressed, for each item alone and for all outfits". Check: the two new tests in worn-layers.test.mjs, comparing 22 part drawings per gear per character, byte for byte; pass. Concern: the only worn item with layers today is `fiberTunic`, so "all outfits" is two outfits until more items get layers; the test enumerates them from the data.

## Walk
The change alters no behaviour a user sees: no screen gives a dress, and no figure is made grey or of a ready frame yet. The section says the slice has no walk.

## Choices and adaptations
- The part-cell equality test stands in worn-layers.test.mjs, not scene-figure.test.mjs, to reuse its helpers (`outfits`, `joined`, `materials`) without a second copy. Rejected: copy them, or move them to a fixture file. Cost if wrong: one test to move.
- `sceneFigure` takes an optional `dress`, not named by the section; rejected: leave it for the caller's slice. Cost if wrong: one parameter.
- `scene-figure.ts` and `worn-layers.ts` now import each other's types (`import type` only, erased at build). Rejected: a third file for `DressLayer`/`FigureLayer`.
- With no dress the part cells stay the figure's own, as the section says; the spec (5) says "lays the body alone". The spec (3) also says the part cells of `ARCHETYPE_FIGURES` will name the body's parts picture, which would make the two agree; that data is not in this slice's Change.

## Reaches beyond the dispatch
- `figures.ts` cell data and sink, `scene.ts` (`SCENE_MAGES`, `SCENE_LAYER_SHEETS`), `scripts/mage-sprites.mjs` (`joinFigure`), `scripts/mage-materials.mjs` (`readFigure`): to lay a part cell by the script.
- `scene-fight-frame.ts`, `scene-timeline.ts`, `stage-landscape.ts` `textureOf`, grep of callers of `figureLayers`/`SceneFigure`: to see who the changed signatures reach.
- `tests/view/drawings-unit.test.mjs` (failing case), `scene-marks.test.mjs` (how a card's grey is read), `.the-way/elements/decisions/template.md` (form of the `decision:` line).

## Working copies
None made. `.runs/executor-5/` was not created; my logs directly under `.runs/` were removed.

## Other places that state what changed
Searched `SceneFigure`, `figureLayers`, `grey`, "lays the body alone" in `foundations/part_map.md`, `guidelines/*.md`, `README.md`, the scene-art skill and the src/tests callers: no place states the old behaviour as holding. Comments of the changed functions updated. Code taken over: none merged; `greyShareOf` in scene-stage-figure.test.mjs repeats the made-up shader of `uniformsOf` in `tests/view/scene-marks.test.mjs:196-204` (outside Change, named only).

## Unread material
`guidelines/coding.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` came truncated at first and were read whole after the commit; nothing in them asked for a change. `guidelines/testing.md` was read by the named ranges only. None other.

## Searches not found or unclear
none
