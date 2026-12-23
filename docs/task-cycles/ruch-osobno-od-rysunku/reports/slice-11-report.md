# Slice 11 report — the page's list has a row for every described movement

## Status

done with concerns:

1. `tests/quality/test_function_and_file_size.py` fails on `tests/png-check.test.mjs:112` (203 lines of 200). This slice did not touch that file or the rule's configuration.
2. Two small pieces of code are repeated, because the files to merge them with are outside *Change* (see "Repeats").

## Files and commit

Commit `da0b9f58` (base `a95edac8`), 5 files, +569 -26:

| File | Lines in the commit (changed) |
|---|---|
| `src/browser/drawings/drawings-list.ts` | 85 |
| `src/browser/drawings/motion.ts` | 37 |
| `src/browser/drawings/movement-rows.ts` (new) | 210 |
| `tests/view/drawings-list.test.mjs` | 206 |
| `tests/view/drawings-motion.test.mjs` | 57 |

## Checks

Failing runs, test first:

- `npm test -- tests/view/drawings-list.test.mjs` exit 1: 15 pass, the 8 new cases fail. Five failed on an assertion and three on a `TypeError`, because `data.figures` or the row did not exist yet.
- The same command on a temporary mutant where `movementRows` returns no row: exit 1, 15 pass, 8 fail. Seven fail on an assertion. The variant case ("a variant of a character is a gap...") fails on a `TypeError` (`row` undefined), so it has not been seen failing on an assertion. The mutant was reverted.
- `npm test -- tests/view/drawings-motion.test.mjs` exit 1: 12 pass, the 4 new cases fail.
- No invariant test was added or changed.

Final runs:

- `npm test -- tests/view/drawings-list.test.mjs` exit 0 (23)
- `npm test -- tests/view/drawings-motion.test.mjs` exit 0 (16)
- `npm test -- tests/view/drawings-page.test.mjs` exit 0 (11)
- `npm test -- tests/view/drawings-unit.test.mjs` exit 0 (23)
- `npm test -- tests/invariants/test_application_build_drawings.py` exit 0 (14, 174 s)
- `npm test -- tests/quality/test_function_and_file_size.py` exit 1: only `tests/png-check.test.mjs:112`. Result on the base: `git diff a95edac8 --stat -- tests/png-check.test.mjs tests/quality` is empty, so the file and the rule are byte for byte those of the base. It was not run in a separate working copy of the base. A try with `eslint --stdin` on the base text exited 2 ("No files matching") and measured nothing.
- `npx eslint` on `src/browser/drawings` and the two test files: exit 0. A first run exited 1 with 9 errors (untyped `Object.values`, unused import), which were fixed.
- `npx prettier --check` on the same: exit 0
- `npm run typecheck` exit 0
- `npm run drawings -- --build-only` exit 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- Full gate: not run (handoff and method).

## Own-work check

Requirement most likely to be missed: "every picture of the set to load is on the page, also with a play that names a described movement", since the rows collect pictures with their own code and not with the loader's. Check: the last case of `drawings-list.test.mjs` compares `picturesOfScene(data, data.figures)` with every load on the list, with a second thing given by a target's row. It passes.

## Walk

None. The change alters no behaviour a user sees: the game's data hold no described movement and no trial is handed to the list, so the page shows the same rows as before. Left to Slice 13: item 4 of the task's *To do* and the walk. Drawing a movement cell is Slice 12. Until then `drawing-unit.ts` would draw such a cell empty and treat it as not moving.

## Choices (way rejected; cost if wrong)

- **Trial type** (`movement-rows.ts`): `{ movement, play: Omit<PlayRow, "movements">, things, label }`. The hands are filled by `playedMovements` with a one-row play under the id `drawings-page-trial`, so no copy of the rule for held things. Rejected: a full `PlayRow` naming the movement. Cost: Slice 13 adjusts the shape.
- **Where the trial enters:** an optional field `trial` of `DrawingsData`.
- **Trial label:** used as given. Rejected: the list adding the word "próba". Cost: Slice 13's label must itself say it is a trial.
- **Label words:** `Zbierz · patyk`; `(w drodze)` / `(na miejscu)`, written only where the row has one of the two phases for that name. One movement playing both gives the name once.
- **Places of the two figures:** `stands` in the cell; the two 64-wide frames side by side about column 176, the right-facing one on the left, so the two face each other. Rejected: back to back. Cost: if held things overlap in the middle, Slice 12 or 13 moves two numbers. The group's crop now covers these frames too.
- **Gap words for the present figure:** `nearArm bent`, `torso leaning, nogi ahead/behind`, `rzecz <id>`.
- **Variant cell:** names all part pictures of the character's figure (`mage-bodies.png`, `mage-arms.png`), also where the present figure lacks a drawing.
- **A character with no figure** in the data gets no movement row. Every archetype has a figure by type; only invented test data lack one. Rejected: a gap with nothing to name.
- **Which image a cell shows:** `motionFrames` returns the index of the image in `movement.images`; the rest after a movement that does not repeat is `DEATH_REST_MS`.
- **File boundary:** `movement-rows.ts` imports nothing from `drawings-list.ts`, so the two files do not use each other's definitions.

## Repeats (named, not merged)

1. `partPictures`: `src/browser/drawings/movement-rows.ts:82` repeats `src/browser/view/scene-pictures.ts:43` (all pictures of the parts a figure draws apart). Difference: the page's takes one figure and lists each file once. Merge: export it from `scene-pictures.ts` (outside *Change*) and use it from the new file.
2. The length of a described movement (the sum of `beats × beatMs`): `src/browser/drawings/motion.ts:55` repeats `src/browser/view/scene-movement.ts:103`, inside `movementImage`. Merge: export a `movementLength` from `scene-movement.ts` (outside *Change*).

## Reach beyond the dispatch

- Foundation entries D-710 and D-711, named by the handoff: read after the commit; nothing in the code contradicts them.
- `scene-movement.ts`, `scene-figure.ts` (named by the *Goal*), `sim/data/movements.ts`, `figures.ts`, `figure-parts.ts`: the types the rows are made of.
- `drawing-unit.ts`, `drawing-rows.tsx`, `drawings-page.tsx`, `drawings.tsx`, `scene-pictures.ts`, `scripts/drawings.mjs`, `tests/view/drawings-page.test.mjs`: the callers of the list and the loader's set.
- `element-words.ts`, `scene-badge-words.test.mjs`: how the badge writes a target's name.
- A search for "trial" in `spec.md` and `plan.md`, to shape the trial's type. It printed the plan's lines of Slices 9, 12, 13 and 14, which are beyond my section.
- `walkthrough.md`, as the method asks for a slice that leaves a walk.

## Working copies

`.runs/executor-11/` was not made. Temporary files stood directly in `.runs/` of the worktree, outside the named directory: `slice11.py`, `executor-11-list.log`, `executor-11-motion.log`, `executor-11-mut.log`, `executor-11-rows.bak`, `executor-11-run.log`. All removed. No worktree or clone was made.

## Other places that state what changed

Searched for `drawings-list`, `drawingsList`, `motionFrames` and `rows of the drawings page` (any whitespace), outside `.the-way` and the decision log. Changed: the doc of `DrawingRow` in `drawings-list.ts` and the header of `motion.ts`. Nothing else says the old thing; the comment of `playedMovements` in `scene-movement.ts`, that the page's rows are made from its list, now holds. Repeats are above.

## Unread material

none

## Searches not found or unclear

none
