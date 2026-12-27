# Executor report — slice 2: saved game version 33 with the generator of extraction

**Status:** done

**Commit:** `87483875` — feat: raise the saved game to version 33 with the generator of extraction (branch `task/wydobycie-rzemieslnika`, not pushed)

## Files (added / removed lines)

| File | + | - |
|---|---|---|
| src/browser/sim/random.ts (outside *Change*) | 9 | 1 |
| src/browser/sim/run.ts | 1 | 0 |
| src/browser/sim/saved-game.ts | 3 | 1 |
| src/browser/sim/types.ts | 5 | 0 |
| tests/sim/carried-document-32.mjs (new) | 2735 | 0 |
| tests/sim/carried-fields.test.mjs | 4 | 1 |
| tests/sim/carried-versions.test.mjs | 18 | 4 |
| tests/sim/random.test.mjs (outside *Change*) | 27 | 0 |
| tests/sim/saved-game-fixture.mjs | 10 | 7 |
| tests/sim/saved-game-pieces.test.mjs (outside *Change*) | 22 | 1 |
| tests/sim/saved-game-spells.test.mjs (outside *Change*) | 8 | 3 |

`guidelines/coding-saved-game.md` is in *Change* and is not changed: none of its sentences states something this raise alters. The slice adds no identifier of the data (step 3), and steps 1, 2 and 4 are done in the tests.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs`, before the code | 1 | 40 pass, 3 fail: the new first failing test and the two tests that now take the version 32 document as a carried one |
| the same, after the code | 0 | 43/43 |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 9/9 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; one "listed" line, below |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs" tests/view/page-carried-save.test.mjs tests/view/page-restore.test.mjs` (heavy queue) | 0 | 2934/2934 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` with `run.ts` broken to start the generator from "sparing" | 1 | the new test failed (25 pass, 1 fail) |
| the same, restored | 0 | 26/26 |
| `npm test -- tests/sim/random.test.mjs` | 0 | pass |
| `npm run typecheck` | 0 | no diagnostics |
| `prettier --check` and `eslint` on the changed files | 0 | clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |

The full sim run was made before the last added test ("a map run starts the generator of extraction from its seed"); that file was run again after it. Not run: the full gate (the cycle's run), `tests/quality`, mutation testing (the reviewer's). No check took over 15 minutes.

The line of the foundation check: `foundations/invariants.md:1027: listed: trip-plan-progress reads test and its sentence is changed by this change, while no file citing it changed (tests/sim/trip.test.mjs): name it in the request`. This slice touches no foundation file, so the sentence was changed earlier on the branch.

The plan announced `tests/sim/saved-game.test.mjs` and `tests/sim/simulation-randomness.test.mjs` as left failing until slice 3. Both pass after this slice.

## Own-work check

Requirement most likely unmet: a sent map run starts `extractionRandom` from its own stream, not another one. The tests of the load and of `streamState` would not catch a wrong stream in `run.ts`. Check: the new test in `saved-game-pieces.test.mjs`, seen failing with `"sparing"` and passing after restore (above).

## Walk in the running product

The change alters one behaviour a user sees: a saved game of version 32 now opens as a carried one (its map run and loops end, the notice says so). Checked on the local game (`scripts/local-start.mjs` behind the helpers of `tests/browser/local-game.mjs`), headless Chromium, Windows 11, 1280x720, saved games put through `PUT /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| A version 32 save opens with „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.” and „Trwające wyprawy i pętle zostały zakończone.” | screen | pass |
| After that the server holds version 33, no map run, no loop, the three characters, the chest pieces grown from 4 to 7 | reading of the server's save | pass |
| After a reload no notice of carrying stands | screen | pass |
| A version 33 save with a map run and a loop opens with no carrying, and `extractionRandom` stays 3141592653 | screen and server's save | pass |
| Side observation | — | nothing |

No unhandled page error. Not checked: the phone layout (no look changes), and a map run sent through the screen with its `extractionRandom` read back (the simulation tests cover the send's start state). No requirement is left to a later slice by the slice's *Goal*. No error outside the task's scope was seen.

## Choices and adaptations

- **Stream `"extraction"`, constant `0x45585452` in `random.ts`.** `random.ts` is not in *Change*; `streamState` needs a named stream. Rejected: reusing `"sparing"` (against D-22, one generator per kind of draw). Cost if wrong: the name or constant changes before any save of version 33 exists.
- **Version literals in `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs`.** Both assert the current version and the plan did not list them. Changed 32 to 33 and added 32 to the refused versions; cause: the required raise. Earlier raises changed the same lines (commit `faa9efc4`).
- **Refusal cases and two new tests** (load refusals of `extractionRandom` in `saved-game-pieces.test.mjs`, the stream's states in `random.test.mjs`, the run's start state). The trust boundary of the saved game needs a refusal test. Expected states of the stream were computed with an independent Python copy of the fmix32 step.
- **`carried-document-32.mjs`** is `DOCUMENT` of the base commit `548a01d3` whole and unchanged, compared deep-equal before the fixture moved to 33. Nothing was written into Ala as for version 31, since `DOCUMENT` already holds what version 32 added.
- **Comment over `DOCUMENT`** now says version 33 is raised once and also covers the items, actions, skill and branches that later slices add under it.
- No invariant test was weakened.

## Other places that state what changed

Searched: `flintRandom`, `"sparing"`, `SAVED_GAME_VERSION`, `carried-document-3x`, "version(s)/wersja 31/32", "24 to 31", "30 and 31" across the repository.

- Changed: the headers of `carried-versions.test.mjs` and `carried-fields.test.mjs`, the comment over `DOCUMENT`, the comment in `saved-game-spells.test.mjs` (outside *Change*).
- Named only, outside *Change*: `tests/sim/carried-documents.mjs:10-11` says "Versions 30 and 31 are `carried-document-30.mjs` and `carried-document-31.mjs`" and does not name version 32's file.
- Named only: `tests/sim/saved-game.test.mjs`, `DOCUMENT_OF_VERSION` (around lines 680-760) and the refusal cases around line 278 have no entry for version 32, as earlier raises added for the version before.
- Named only: `tests/sim/simulation-randomness.test.mjs` records `flintRandom` and has a control for its generator, none for `extractionRandom`; this fits the slice where the draw arrives (slice 11).

No code was taken over from existing code; `carried-document-32.mjs` is a frozen copy, repeated on purpose as its predecessors are.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method sends there.
- `guidelines/coding.md` named files and `foundations/decisions.md` D-425 (size thresholds), to see that the added lines stay under them.
- `tests/browser/local-game.mjs` and `.claude/skills/loop2-play/SKILL.md` (first 80 lines): for the walk.
- `src/browser/sim/random.ts`, `tests/sim/random.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`: needed by the stream and the version literals.
- `git show faa9efc4`: what an earlier raise of the version changed in the tests.

## Working copies

`.runs/executor-2/` (generator and edit scripts, logs, the walk script) — removed. The local game removed its own start directories.

## Unread material

- `tests/sim/saved-game-fixture.mjs` (a file I changed): read by ranges and searches, not whole.
- `tests/sim/saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, `random.test.mjs` (changed): read by ranges.
- `guidelines/coding-saved-game.md`, `coding.md`, `coding-simulation-module.md`, `testing.md`, `src/browser/sim/types.ts`, `run.ts`: whole. `saved-game.ts`: whole across the reads. `foundations/part_map.md`, D-22, D-546, the two invariants, spec lines 49-59: the named ranges.
- `types.ts`, `run.ts` and most of `saved-game.ts` were read whole only after the first failing test was written.

## Searches not found or unclear

- The plan's sentence "`guidelines/coding-saved-game.md` gets what its steps of a new version ask": I found nothing its steps ask to be written into the guideline for this raise.

## Addition on the orchestrator's message

Commit `60d9f476` — docs: name the document of version 32 in the header of the carried documents. It changes only the header comment of `tests/sim/carried-documents.mjs` (3 lines added, 2 removed), a file **outside the slice's *Change***, changed because the orchestrator sent this back. It replaces the "Named only" line about that file under "Other places that state what changed". Check: `npx prettier --check tests/sim/carried-documents.mjs`, exit 0; no test run, since only a comment changed. The working tree is clean.
