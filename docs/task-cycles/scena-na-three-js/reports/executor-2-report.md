# Report: executor of slice 2 — actions, gathering and moments leave scene-picture.ts

## Status

done

## Files and commits

Commit a87b1049 `refactor: :truck: move actions, gathering and moments out of scene-picture.ts`, base 3c9cd903.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-actions.ts` (new) | 49 | 0 |
| `src/browser/view/scene-gathering.ts` (new) | 148 | 0 |
| `src/browser/view/scene-moments.ts` (new) | 128 | 0 |
| `src/browser/view/scene-picture.ts` | 9 | 306 |
| `src/browser/view/scene-memory.ts` | 3 | 3 |
| `src/browser/view/run-screen-state.ts` | 1 | 1 |
| `tests/view/scene-picture.test.mjs` | 6 | 5 |
| `tests/view/gear-words.test.mjs` | 1 | 1 |
| `guidelines/coding-browser-module.md` | 3 | 0 |

## Checks

The tests and the final lint, format and type runs used the committed code (after Prettier rewrote the imports of `scene-picture.ts`).

- `npm run typecheck`: exit 0, before and after the Prettier rewrite.
- `npx eslint src/browser/view`: exit 0, before and after.
- `npx prettier --check` over the files of *Change*: exit 1 at the first run (`scene-picture.ts`, two import blocks left on several lines). After `npx prettier --write src/browser/view/scene-picture.ts`, `npx prettier --check src/browser/view`: exit 0. That second run covers `src/browser/view` only; the two tests and the guideline file passed in the first run.
- `npm test -- tests/view/scene-picture.test.mjs`: exit 0.
- `npm test -- tests/view/gear-words.test.mjs`: exit 0.
- `npm test -- tests/view/run-screen-state.test.mjs`: exit 0.
- `npm test -- tests/view/scene.test.mjs`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests, OK).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 8 errors, none naming a file of *Change*. All are "the quotation stands in no binding sentence": `tests/view/scene-frost-contrast.test.mjs:41` (D-271); `tests/view/scene.test.mjs` 1491, 1492, 2251, 2289, 2824 (D-315), 1717 and 2290 (D-271). Not measured on the base; this slice touches neither file.
- Not run: the full gate and `progression` (forbidden by the handoff).

No test was written first: a pure move has no failing test to name. No expectation changed. In `scene-picture.test.mjs` only the imports and two `decision:` lines changed: the D-314 quotation of the background case is removed (D-349 alone stays), and the specks case now quotes "The view may draw without a picture file only what has no drawing of its own" of D-271.

## Own-work check

Requirement: a pure move, with no change of behaviour, no re-export and no mutual use. Check: a script compared every top-level declaration of `scene-picture.ts` at 3c9cd903 with those of the four files now, leaving out imports and the word `export`. Result: identical, except that the one block of constants `STAYS`, `PROPS`, `MAGES`, `CREATURES` is now split over three files and `PROPS` got a one-line doc comment. Local imports of the new files: `scene-actions` → `scene-gathering`; `scene-gathering` → `scene-sprite`; `scene-moments` → `scene-sprite`. None imports `scene-picture`, and no file exports another's definition.

## Walk

The change alters no behaviour a user sees: it only moves definitions between modules.

## Choices

- `iconHref`, used by the plaques (moved) and the badge (stays), is defined and exported in `scene-moments.ts`, and `scene-picture.ts` imports it. Rejected: `scene-sprite.ts` as a third file, which is outside this slice's *Change*; a second copy, which would repeat code. Cost if wrong: one function and two import lines to move.
- `scene-gathering.ts` exports the mapping `PROPS` itself, read by `goalOf` and `sceneDrawing`. Rejected: a lookup function, which would be new code in a pure move and would not serve the listing of all props in `sceneDrawing`.
- The three new rows of the table in `coding-browser-module.md` have the status `copy`, as `scene-picture.ts`, which the code comes from.
- Each new file got a short header comment.

## Reaches beyond the dispatch

- D-271, D-314 and D-349 in `foundations/decisions.md`, read by search: to check the sentences the two changed quotations stand on.
- A search of `src/browser` for how icon addresses are built: to see whether `iconHref` has copies.
- `.the-way/task-cycle/change/slice.md`, as the method's row names it.

## Working copies

`.runs/executor-2/` held the move script, the comparison script and check logs. It is removed. No worktree or clone was made.

## Other places that state what changed

Searched: the four file names and every moved name (`goalOf`, `MageGoal`, `sceneEffect`, `SceneEffect`, `USES_BACKPACK`, `momentOf`, `momentBegins`, `endEffectBegins`, `SceneMoment`, `ScenePlaque`, `plaquesOf`, `bendingOf`, `bendFacingOf`) over `src`, `tests`, `scripts`, `guidelines`, `foundations`, `balance` and `.claude`.

- Changed: the imports in `scene-memory.ts`, `run-screen-state.ts`, `scene-picture.test.mjs`, `gear-words.test.mjs`, and the table of `coding-browser-module.md`.
- Only named, outside *Change*: `guidelines/styleguide-browser-view.md`, rule "No value in place of a design token", the paragraph on the exceptions of the scene (line 152). It lists `scene.tsx`, `scene-sheet.tsx`, `scene-picture.ts` and `scene-archetype.ts` as the files where the scene's geometry stands in TypeScript; positions of the mage, the effects and the plaques are now also computed in `scene-actions.ts`, `scene-gathering.ts` and `scene-moments.ts`.
- Repeats: this slice copied no code. The template `/icons/{icon}.svg` is written out in many files of `src/browser` that existed before (among them `terrain-picture.ts`, `tile-list.ts`, and the moved line of `sceneEffect`, now in `scene-gathering.ts`, beside `iconHref` in `scene-moments.ts`). Left as it was: the move is pure.

## Unread material

none

## Searches not found or unclear

none

## Problems observed

none beyond the foundation-check errors listed under Checks.
