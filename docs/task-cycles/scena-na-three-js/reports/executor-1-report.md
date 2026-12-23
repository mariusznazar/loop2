# Report of the executor of slice 1: the shapes of a sprite get a file of their own

## Status

done

## Commit and files

Commit `3c9cd903` "refactor: :truck: move the shapes of a sprite to scene-sprite.ts", on base `478c6ad7`.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-sprite.ts` (new) | 37 | 0 |
| `src/browser/view/scene-picture.ts` | 7 | 31 |
| `src/browser/view/scene.tsx` | 7 | 10 |
| `src/browser/view/scene-sheet.tsx` | 1 | 1 |
| `src/browser/view/scene-archetype.ts` | 2 | 1 |
| `src/browser/view/camp.tsx` | 1 | 1 |
| `src/browser/view/camp-picture.ts` | 2 | 10 |
| `src/browser/view/character-figure.tsx` | 3 | 8 |
| `src/browser/view/body-row-cells.tsx` | 1 | 1 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## Checks

Commands of the slice:

- `npm run typecheck`: exit 0 (run again after the formatting fix: exit 0).
- `npx eslint src/browser/view`: exit 0.
- `npx prettier --check` over the files of *Change*: first run exit 1 (`scene.tsx`, the line breaks of one type alias), fixed with `prettier --write`; then `npx prettier --check src/browser/view guidelines/coding-browser-module.md`: exit 0.
- `npm test -- tests/view/scene-picture.test.mjs`: exit 0, 83 of 83.
- `npm test -- tests/view/scene.test.mjs`: exit 0, 75 of 75.
- `npm test -- tests/view/camp-picture.test.mjs`: exit 0, 7 of 7.
- `npm test -- tests/view/character-screen.test.mjs`: exit 0, 47 of 47.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 of 2.

Tests of the code touched, beyond the slice's list:

- `npm test -- tests/view/<name>.test.mjs` for `scene-archetype` (8 of 8), `scene-archetype-figure` (3 of 3), `body-row-cells` (9 of 9), `body-row-motion` (9 of 9), `world-area` (20 of 20), `character-gear` (21 of 21): each exit 0.

Also run:

- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with 10 errors. On the base `478c6ad7`, in a detached worktree: exit 1 with byte-identical output. All are quotations in `tests/view/` that stand in no binding sentence of D-271, D-314 or D-315, so they are not this slice's. A later step of the cycle has to clear them before the full gate can pass.

Not run: the full gate and `progression` (ruled out by the handoff). No test was written first: a pure move, covered by the existing tests.

## Own-work check

Requirement: `scene-picture.ts` does not re-export the moved names, and every file that takes one takes it from `scene-sprite.ts`. Check: a multiline search over `src/` for an import of one of the six names from `scene-picture`, and for any `export … from "./scene-…"`. No match. The typecheck passes, so no old import is left.

## Walk through the product

The slice alters no behaviour a user sees: it moves types and two functions, and replaces two identical copies of `spriteOf` with the function itself.

## Choices

- Merged two copies of `spriteOf` in the same commit: the local `spriteOf` of `camp-picture.ts` and the body of `figureSprite` in `character-figure.tsx`. Both were identical to the moved function, and both files are in *Change*. `figureSprite` stays as the exported function that picks the archetype's sheet. Rejected: leaving the copies and naming them. Cost if wrong: two files to revert.
- `scene.tsx` declares `SceneCreature`, `SceneMoment`, `SceneEffect` and `SceneCreatureEffect` as local aliases through `SceneDrawing` and `SceneMemory`. Rejected: exporting aliases from another file, which would be a re-export in effect.
- `scene.tsx` still takes `CreaturePlace` (and `scuffleCloud`) from `scene-picture.js`. Neither shape the plan names holds `CreaturePlace`. So a move of these two in Slice 2 will touch this import, though the *Goal* says Slice 2's moves need not touch `scene.tsx`. Slice 2 lists `scene.tsx` in its *Change*, so nothing is blocked.
- `standingOf` stays in `scene-picture.ts`; only the type `SceneStanding` moved, as the *Goal* lists.

## Reaches beyond the dispatch

- `.runs/task-cycles/scena-na-three-js/plan.md`: one search for `scuffleCloud|CreaturePlace|scene-sprite|scene-fight`, reading the matched lines (the *Change* lines of Slices 1 and 2, one row of the rejected ways), to decide whether `CreaturePlace` should be reached another way.
- `src/browser/view/scene-memory.ts`, lines 1 to 150: the shape of `SceneMemory` for the aliases.

## Working copies

- `.runs/executor-1/base`, a detached worktree of `478c6ad7` for the foundation check: removed with `git worktree remove --force` and pruned.
- `.runs/executor-1/`, holding the edit script and check outputs: files and directory removed.

## Other places that state what changed

Searched `src/`, `tests/`, `scripts/`, `balance/`, `guidelines/` and `foundations/` for `scene-picture`, `scene-sprite`, the six moved names, `figureSprite` and `/sprites/`.

- Changed: the imports in the files of *Change*; the new row of the table "Files of this kind" in `guidelines/coding-browser-module.md`.
- Named only, outside *Change*: `guidelines/styleguide-browser-view.md`, rule "No value in place of a design token", the line that lists where the scene's geometry and picture positions stand in TypeScript (`scene.tsx`, `scene-sheet.tsx`, `scene-picture.ts`, `scene-archetype.ts`, near line 152). `scene-sprite.ts` now holds `placedOf`, so the list could name it.
- Tests take none of the moved names from `scene-picture`, so none changed.

Repeats: the two copies of `spriteOf` above were merged. `character-portrait.tsx` and `region-strips.tsx` also build a `/sprites/<file>` URL, but only as a CSS background string, not the sprite shape; left apart as deliberately different.

## Defects and problems observed

- The 10 errors of the foundation check on the base, listed under Checks. Guess, not verified: the decision changes of the base commit `478c6ad7` caused them.

## Unread material

none

## Searches not found or unclear

- The plan's *Goal* says Slice 2's moves need not touch `scene.tsx`, while Slice 2's *Change* lists `scene.tsx` (see Choices).
