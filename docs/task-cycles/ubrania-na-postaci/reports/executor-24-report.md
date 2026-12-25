# Executor, slice 24 — One place lists the layers of an archetype

**Status:** done with concerns (a third copy of the list stands in `src/browser/view/standing-strip.ts`, outside the slice's *Change*).

## Commits and files

- `0a6e39dd` refactor: :recycle: list the layers of an archetype in one place
  - `src/browser/view/scene-pictures.ts` +12 -5: new export `layersOfArchetype(layers: ArchetypeLayers): LayerPictures[]`; `layerPictures` calls it.
  - `src/browser/drawings/movement-rows.ts` +6 -3: `layersOfWardrobe` calls it.
  - `src/browser/view/scene-thing.ts` +5 -5: the comment of `SceneFigure` says a ready figure is one too.
- `826de63a` test: :white_check_mark: run the gear turns test under the mutation tool
  - `stryker.config.json` +1: adds `tests/sim/encounter-gear.test.mjs` (outside *Change*, as the handoff allows for a failure this task made).

## Checks

- `npm test -- tests/view/scene-pictures.test.mjs` — exit 0, 14 pass.
- `npm test -- tests/view/drawings-list.test.mjs` — exit 0, 32 pass.
- `npm run typecheck` — exit 0.
- `npx eslint` on the three source files — exit 0; `npx prettier --write` on them changed nothing; `npx prettier --check stryker.config.json` — clean.
- `tests/quality` whole, through the shared queue, after `0a6e39dd`: `python <the shared queue script outside the repository> -- python -B .the-way/gate/run_tests.py tests/quality` — exit 1, 123 tests in 183 s, **1 failure**: `test_mutation_test_selection...test_every_simulation_test_except_source_rules_is_listed` (`tests/sim/encounter-gear.test.mjs` not listed). Log: `reports/executor-24-quality.log`.
  - On main 8f9d9abf: does **not** fail (`python -B <base copy>/tests/quality/test_mutation_test_selection.py` — exit 0). The test file came with this task's commit `3bad38d6`, so it is this task's failure; fixed in `826de63a`.
  - After the fix: `python -B tests/quality/test_mutation_test_selection.py` — exit 0. The whole directory was not run a second time.
- Not run: `npm test` (full gate, per common.md). The mutation tool itself was not run.

## Own-work check

Requirement most likely unmet: "one place lists the layers of an archetype". Check: `grep -rnE "Object\.(values|entries|keys)\((start|worn)\)|\.\.\.(start|worn)\b" src tests/view`. It showed a third production listing, `standingHrefs` in `src/browser/view/standing-strip.ts` (see below). Unchanged behaviour (same layers, same order) is covered by the two focused test files above.

## Walk

None: the slice alters no behaviour a user sees; it only moves one list into one function and rewords a comment.

## Other places that state what changed

Searched (rg over `git ls-files`, without `.the-way`): `layersOfWardrobe`, `layerPictures`, "figure of a described movement", "layers of an/one/every archetype"; and the grep above for the list itself.

- Changed: the three files of *Change*.
- **Repeat, only named (outside *Change*):** `src/browser/view/standing-strip.ts`, `standingHrefs` (about line 53): `[body, ...Object.values(start), ...Object.values(worn)]` over `ARCHETYPE_LAYERS[archetypeId]`, the same list, mapped to the frames URLs. No drift. Added within this task (`e36ccd0d`, `41b7b10e`). Merge proposed: `layersOfArchetype(ARCHETYPE_LAYERS[archetypeId]).map(({ frames }) => spriteOf(frames).href)`; the file already imports from `./scene-pictures.js`.
- Left as it is: `tests/view/scene-picture.test.mjs` (about line 699) lists the layers itself to derive its expected values without the code under test.
- "figure of a described movement" elsewhere (`drawing-unit.ts`, D-711 in `foundations/decisions.md`, tests' `decision:` lines) speaks of described movements alone and stays true.

## Choices

- The shared function stands in `scene-pictures.ts` (the view), since `movement-rows.ts` already imports from it. Rejected: `sim/data/worn-things.ts`, which the plan's "stands in the view" excludes. Cost if wrong: one function to move.
- `layersOfWardrobe` stays as the wrapper that picks the archetype, since `drawings-list.ts` calls it.

## Reaches beyond the dispatch

- `src/browser/view/standing-strip.ts`, to confirm the repeat the grep showed.
- `scripts/test.py` and `.the-way/gate/run_tests.py` (parts), to find the command that runs one test directory.
- `stryker.config.json` and `tests/quality/test_mutation_test_selection.py`, for the failure.

## Working copies

`.runs/executor-24/` in the worktree (two edit scripts, a copy of the base's `tests/sim`, the quality test file and `stryker.config.json`, the quality log): removed. The log is kept as `reports/executor-24-quality.log`.

**Unread material:** none.

**Searches not found or unclear:** none.
