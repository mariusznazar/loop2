# Slice 15 — the parts' pictures and a movement's length stand once

- **Status:** done
- **Commit:** `5748b0db` (base `31d1d0bb`), 6 files, not pushed.

## Files (added + removed lines, from `git diff --stat` before the last reorder of one import)

| File | Changed |
|---|---|
| `src/browser/view/scene-pictures.ts` | 14 |
| `src/browser/view/scene-movement.ts` | 10 |
| `src/browser/view/scene-timeline.ts` | 27 |
| `src/browser/drawings/movement-rows.ts` | 24 |
| `src/browser/drawings/motion.ts` | 10 |
| `src/browser/drawings/drawing-unit.ts` | 12 |

`src/browser/view/scene-figure.ts`, named in *Change*, is unchanged.

## What was merged

- `partPictures` is exported from `scene-pictures.ts`; the page's copy is gone. The page calls `onceByFile(partPictures([figure]))`.
- `onceByFile` (new, exported from `scene-pictures.ts`) is the "each file once" step, which the page's copy and `picturesOfScene` both had.
- `movementLength` is exported from `scene-movement.ts`; `movementImage` and `motion.ts` use it.
- `sceneFigure` is exported from `scene-timeline.ts`; `characterThing` and `figuresOf` use it.

## Choices

- `sceneFigure` stands in `scene-timeline.ts`, beside the type `SceneFigure` it returns. Rejected: `scene-figure.ts`, which would then use a type of `scene-timeline.ts` while that file uses its functions, or would need the type moved and importers outside *Change* repointed. Cost if wrong: a move of one function.
- The two copies had drifted in the error's words ("a movement was chosen that the figure cannot draw" / "a cell holds a movement its figure cannot draw"). Both now throw "the figure cannot draw the movement". No test or caller reads the words. The other difference, where the line comes from, stays in the callers: `sceneFigure` takes the line, `figuresOf` passes `y - figure.sink`.

## Checks

All run after the last edit of the code, exit 0:

| Command | Result |
|---|---|
| `npm test -- tests/view/scene-pictures.test.mjs` | 10/10 |
| `npm test -- tests/view/scene-movement.test.mjs` | 21/21 |
| `npm test -- tests/view/drawings-list.test.mjs` | 23/23 |
| `npm test -- tests/view/drawings-motion.test.mjs` | 16/16 |
| `npm test -- tests/view/drawings-unit.test.mjs` | 26/26 |
| `npm test -- tests/view/scene-described-movement.test.mjs` | 27/27 |
| `npm run drawings -- --build-only` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npx eslint`, `npx prettier --check` over the changed files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` (extra) | 0 functions and files over a threshold |

Not run: the full gate (the handoff leaves it to CI). No new test: behaviour is unchanged.

## Own-work check

Requirement: the page still needs each file once. `tests/view/drawings-list.test.mjs` compares a movement cell's `loads` and a variant's `missing` with exact lists, on a figure whose drawings share files, so dropping `onceByFile` in the page would fail it. Read in the test, not run as a mutation. It passes.

## Walk

The change alters no behaviour a user sees: it merges repeated code, and only the text of an error that should never be thrown differs.

## Reaches beyond the dispatch

- `tests/quality/eslint-size-rules.mjs` and line counts: to check that the addition to `scene-timeline.ts` stays under D-425.
- `scripts/test.py` (start) and `tests/view/drawings-list.test.mjs` (the passages on `loads` and `missing`).

## Working copies

`.runs/executor-15/` (two edit scripts and test logs; no worktree or clone): removed.

## Other places that state what changed

Searched the files git lists, outside `.the-way` and `foundations/decisions.md`, for `partPictures`, `movementLength`, `figureLayers`, `beats ?? 1`, the image sum, `new Map(...picture.file` and `cannot draw the movement`. No prose states any of them, and no further copy of the three repeats shows. `tests/view/scene-figure.test.mjs` calls `figureLayers` to test it, which is no copy. `(image.beats ?? 1) * beatMs` also stands in the loop of `movementImage` that finds the image; it is one image's time, not the sum, and was left.

## Unread material

none

## Searches not found or unclear

none
