# Report: slice 3 — the fight leaves scene-picture.ts

**Status:** done with concerns

Concerns (both are about wording elsewhere, not about the code of the move):

1. The slice's *Goal* says that after the move `scene-picture.ts` "only joins the files of the scene into the description of a game state". The listed functions and types are all moved, but the file still holds more than the joining: `standingOf`, the met archetype (`metOf`), the badge (`badgeWords`, `badgeOf`), the fire (`fireOf`), the tint (`tintOf`, `TintShown`, `tintShown`) and the frost (`frostOf`). I moved only what the slice lists. It stands at 292 lines.
2. `guidelines/styleguide-browser-view.md:151-152` lists the files where the geometry and places of the scene's pictures stand in TypeScript; the creature's places now stand in `scene-fight.ts`, which the list does not name. The file is outside my *Change*, so it is only named here.

## Files and commit

Commit `4c46f71a7351eb6ca2fcc7b4c15e173602582027` — `refactor: :truck: move the fight out of scene-picture.ts`, on `task/scena-na-three-js`, base a87b1049.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-fight.ts` (new) | 211 | 0 |
| `src/browser/view/scene-picture.ts` | 3 | 204 |
| `src/browser/view/scene-memory.ts` | 4 | 12 |
| `src/browser/view/scene.tsx` | 4 | 2 |
| `src/browser/view/scene-archetype.ts` | 1 | 1 |
| `tests/view/scene-picture.test.mjs` | 3 | 1 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## Checks

- `npm run typecheck` — exit 0
- `npx eslint src/browser/view` — exit 0
- `npx prettier --check` over the seven files of *Change* — exit 0
- `npm test -- tests/view/scene-picture.test.mjs` — exit 0, 83 passed
- `npm test -- tests/view/scene-archetype.test.mjs` — exit 0, 8 passed
- `npm test -- tests/view/scene.test.mjs` — exit 0, 75 passed
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests
- Beyond the slice's *Checks*, because the slice adds a file: `python -B .the-way/elements/common/foundation_check.py` — exit 1, 8 errors, all "the quotation stands in no binding sentence" of D-271 or D-315 in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs`. They come from the decisions changed in 478c6ad7 (its message announces them for later slices); I changed neither those tests nor the foundation, so I did not run them on the base separately. It reports nothing about the new file.
- Not run: the full `npm test` and the balance measurement (the handoff forbids both).
- No test was written first: a pure move, covered by the existing tests.

## Own-work check

Requirement: a pure move, with no change of behaviour and no re-export. Checks and results:

- Every line removed from `scene-picture.ts` was searched for, as a whole line, in `scene-fight.ts`. Three did not match: the changed import of the scene data's types and the two signatures `creatureOf` and `drawnCreature`, which gained `export`.
- `scene-fight.ts` imports from `scene-sprite.js` among the view files and nothing from `scene-picture.js`, so the two files do not use each other's definitions. `scene-picture.ts` exports nothing of `scene-fight.ts`.

## Walk

The slice alters no behaviour a user sees in the running product: it only moves code between modules.

## Reaches beyond the dispatch

- The author's git rules file (`.ai/rules/git.md`, outside the repository), before the commit, as the user's global instructions require.
- The foundation check above.

## Working copies

None. The output of the foundation check went to `.runs/foundation-check-3.txt` of the worktree (not my directory `.runs/executor-3/`, which I did not create); removed.

## Choices

- `creatureOf` and `drawnCreature` are now exported under their own names, since `sceneDrawing` calls both. Rejected: one new function joining them, which would not be a pure move; cost if wrong, a rename.
- The local type aliases `SceneCreature` and `SceneCreatureEffect` of `scene.tsx`, derived from the drawing and the memory, stay as they were rather than being replaced by the imports from `scene-fight.ts`; cost if wrong, two lines.
- The row of `scene-fight.ts` in the table of `guidelines/coding-browser-module.md` has the status `copy`, as the file it left.

**Other places that state what changed:** searched the repository (without `.the-way` and `dist`) for `scene-picture`, `creatureEffect`, `creaturePlace`, `scuffleCloud`, `creatureOf`, `drawnCreature`, `SceneCreature`, `CreaturePlace`, `SceneCreatureEffect`; `guidelines`, `foundations`, `.claude` and `src/browser/AGENTS.md` for the names of the other scene files; and the first three of these directories for "geometria i położenia obrazków", "scuffle" and "szamotanin". Changed: the importers in `scene-memory.ts`, `scene.tsx`, `scene-archetype.ts` and `tests/view/scene-picture.test.mjs`, and the table of `guidelines/coding-browser-module.md`. Only named, outside my *Change*: `guidelines/styleguide-browser-view.md:151-152` (concern 2; it also names none of the files that earlier slices split off). Left as they are: the imports of `scene-archetype-figure.tsx` and `world-area.tsx` from `scene-picture.js`, which take what still lies there. No repeated code was taken over.

**Unread material:** `tests/view/scene-picture.test.mjs` — lines 1-60 (the dispatch's range is the imports) and the lines the searches showed. `src/browser/view/scene-memory.ts`, a file of *Change* — only lines 1-45, where its imports stand, and the lines the search showed; I did not read it whole before changing it.

**Searches not found or unclear:** none
