# Executor report — slice 11: the load refuses a game that cannot go on or disagrees with itself about its archetypes

**Status:** done

**Base:** 42297522503459e80ff129aad15a82dbdb0d1e34 · **Branch:** task/spotkanie-rzemieslnika · **Commit:** 64fd4a13 (not pushed)

## Commits

- 64fd4a13 `feat: :sparkles: refuse a saved game whose Understanding holds no archetype or whose character's archetype it lacks`

## Files changed (added / removed lines)

- `src/browser/sim/saved-game.ts` (+30 / −10): `team` takes the Understanding's `trees` and `archetypes` as one `known` argument; a character's archetype goes through a new `archetypeOf`, which refuses (`shape`) an archetype the Understanding does not hold; `game` refuses an Understanding with an empty `archetypes` list; the comments of `game`, `team` and `loadSavedGame` say the same.
- `tests/sim/saved-game-archetypes.test.mjs` (new, +121): six tests — empty archetype list refused as `shape`; craftsman alone and a list not starting with the mage load as they stand; character archetype missing from the Understanding refused as `shape` (both directions); archetype named twice or missing from the data in the Understanding refused as `shape`; character archetype missing from the data still refused as `archetype`; a version 24 small document refused as `version`.
- `tests/sim/previous-programs.test.mjs` (+22 / −4): version 25 entry added to `DOCUMENT_OF_VERSION` (the table had 24 as last); precondition 24 → 25; the joined-conditions loop runs over 21 to 25; comment on the readable versions says 9 to 25.
- `tests/sim/saved-game-pieces.test.mjs` (+2 / −2): version literal 24 → 25; version 24 added to the list of previous versions refused as `version`.
- `tests/sim/saved-game-spells.test.mjs` (+9 / −2): version literal 24 → 25 (two places); version 24 refused as `version`; comment updated.
- `guidelines/coding-saved-game.md` (+3 / −2): the exception sentence in „Odmowa zamiast wyjątku” now names the Understanding without any archetype; the list of agreements of one document names the character's archetype.

## Checks

- `npm test -- tests/sim/saved-game-archetypes.test.mjs` — written first: exit 1, 2 of 6 failing (empty archetype list loaded; character with an archetype the Understanding lacks loaded), each on its assertion. After the change: exit 0, 6 pass.
- `npm test -- tests/sim/previous-programs.test.mjs` — exit 0, 39 pass (was failing on the version literal, slice 10's leftover).
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0, 25 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs` — exit 0, 16 pass.
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 79 pass.
- `npx prettier --check` on the five changed `.ts`/`.mjs` files — exit 0 (the new test file was reformatted with `prettier --write` before commit).
- `npx eslint` on the same files — exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0.
- Not run: the full gate (`npm test` without a file) — limit of the human; `progression` measurement — not required by this slice.

## Own-work check (section 3)

- Requirement: the load refuses an Understanding with no archetype and a character whose archetype the Understanding lacks, and loads the craftsman-alone and not-mage-first documents as they stand.
- Check: the new archetype test file, run on the change and before it. Before: the empty-list and disagreement cases loaded (failing as expected). After: all six pass, including the two loading cases, so the change did not over-refuse.
- Probe: `.runs/executor-11/` held a one-off script that showed the base document was refused as `shape` because `saveTimeMs` was null; the test helper now uses `withSaveTime`. The probe was removed.

## Other places that state what changed

- Searched the repository (excluding `.the-way`) for the exception sentence: `guidelines/coding-saved-game.md:97-98` changed; `foundations/decisions.md:703` (D-213) already states the archetype exception as a foundation entry and was not touched by this slice.
- Searched the version literal `SAVED_GAME_VERSION, 24` and `version: 24`-as-current across `tests/sim/`: the three slice-10 tests named by the plan changed; `tests/sim/saved-game.test.mjs` already uses 25.
- Not searched further: `balance/engine.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/invariants/program_fixture.py` (the handoff does not name them for this slice; the task's Change list for slice 11 does not include them).

## Walk of the product

Not required: the change alters no behaviour a user sees on a screen (a refused save shows the same sentence, D-96, as before).

## Reaches beyond the dispatch

- Read `src/browser/sim/saved-game.ts` whole, the decision and invariant passages named (D-213, D-206, D-403, save-version), and `guidelines/coding-saved-game.md` whole. Did not read `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md` or `src/browser/AGENTS.md` in full; they were named in *Read*. Unread material: those four files, and the task's passages at `task.md:61-184` and `task.md:323`, which were given in full in the handoff.

## Working copies

- `.runs/executor-11/` holds build and test output files (logs of the checks above) and no working copy of the repository; no worktree was made. Nothing to remove beyond these logs.

## Choices

- The archetype check sits in `team` through a single `known` argument rather than a second parameter, so the call site reads the Understanding once. Cost if wrong: none; the reader is local.
- The archetype of a figure on the map (`run.figure`) is not compared with the Understanding: the plan names only characters. Cost if wrong: a crafted document with a figure of an archetype the Understanding lacks would load; the next slice or the review can add it.

## Problems observed

- During the work my first edits of `guidelines/coding-saved-game.md` and `tests/sim/previous-programs.test.mjs` went to the main checkout `` by a wrong absolute path. I found it by `git status` on the main checkout, moved the same changes into the worktree as a patch, and reverted the main checkout's two files with `git checkout --` only after confirming their diff held just those edits. The main checkout is clean for these files now.
- Slice 10's three tests failed on their version literals as the plan said; they pass now.

## Fix of the review of slice 11 (findings file `reports/slice-11-findings.md`)

Commit `ba10d48d` (on top of `64fd4a13`); the source `src/browser/sim/saved-game.ts` is unchanged by the fix.

### Finding 1 — foundation check fails on the new test file (Important, blocking)

- Fixed: `tests/sim/saved-game-archetypes.test.mjs:53` now quotes the D-213 sentence that begins "The load refuses a document only where it is badly formed …"; `:75` now quotes the binding sentence "The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused".
- Check: `python -B .the-way/elements/common/foundation_check.py`, run after `git add` of the file, exit 0, `0 errors`.

### Finding 2 — no test protects the refusal of an Understanding with no archetype (Important, blocking)

- Fixed: the first test now also refuses a new game with no character and an empty archetype list (`documentWithoutCharacters([])`, `shape`); the second test also loads the same empty team with `["craftsman"]`.
- Check with the empty-list check removed from `saved-game.ts` (temporarily, then restored from a copy; `git diff` of the source is empty afterwards): exit 1, one failing test, `no archetype in the Understanding, no character at all`: `actual: { ok: true, state: … }`, `expected: { ok: false, reason: 'shape' }`. Head: exit 0, 6 pass.

### Checks after the fix

- `npm test -- tests/sim/saved-game-archetypes.test.mjs` — exit 0, 6 pass.
- `npm test -- tests/sim/previous-programs.test.mjs` — exit 0, 39 pass.
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0, 25 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs` — exit 0, 16 pass.
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 79 pass.
- `npx prettier --check` on `src/browser/sim/saved-game.ts`, the four test files and `guidelines/coding-saved-game.md` — exit 1, but only for `guidelines/coding-saved-game.md`: its table at lines 16–18 (`| File | Status | Decision |`) is not in prettier's form, and the same holds for the base commit `42297522`, so the failure is pre-existing and not fixed here (the table is outside this slice's change). The test file passes after `prettier --write`.
- `npx eslint` on the five changed `.ts`/`.mjs` files — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.

### Notes

- The earlier own-work check of this report said the foundation check was 0 errors before the file was tracked; the review found the file's quotations failing, and this fix corrects them.
- Probe output is in `.runs/executor-11/` (logs only, under the ignored `.runs/`); no working copy was made, and the probe copy of the source was restored, not removed.
