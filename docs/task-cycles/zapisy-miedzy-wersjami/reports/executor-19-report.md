# Report — executor of slice 19

**Status:** done with concerns

## Files and commits

Commit `a8b71961` — test: :white_check_mark: fail for a saved field the reader neither carries nor lists as skipped

| File | Added | Removed |
|---|---|---|
| `tests/sim/carried-fields.test.mjs` | 335 | 0 |
| `tests/sim/saved-game-documents.mjs` | 107 | 0 |
| `stryker.config.json` | 1 | 0 |

No product code changed. No field proved to be a fault of the reader, so no question is raised.

## Concerns and adaptations

1. **No move out of `tests/sim/saved-game.test.mjs`** (adaptation; the file is unchanged, though the slice's Change names it). Slice 18 had already moved `DOCUMENT` and `HEADQUARTERS` into `tests/sim/saved-game-fixture.mjs`, which both tests read. `saved-game-documents.mjs` holds only the variants built from them. Rejected: renaming the fixture, which changes files outside this slice. Cost if wrong: a rename.
2. **Seven documents, not three.** The three kinds of the spec cannot between them hold a value in every field: a run has a death or a completion, never both; a going run has an activity or a combat; a settled and an unsettled completion differ in what the reader reads. So there are two going runs, three ended runs, headquarters with a loop and headquarters with no outing. All seven pass the strict load (asserted as a precondition).
3. **Two fields are exempt from "holds a value that is not empty"** (`EMPTY_IN_EVERY_SAVE`): `game.loops.*.run.death` and `game.loops.*.run.completion`. The load refuses a loop whose run ended (D-241), so no full current document can hold them. `death` is read by the reader and is still required to change the outcome (it does, when taken out); `completion` is a skipped row. This departs from the letter of point 1 of the spec. Rejected: a document the load refuses. Cost if wrong: one more document and two lines removed.
4. **A "place" is read as a field**: list elements and table entries are written `*`, and a carried field must change the outcome at one of its places in one of the documents at least; a skipped one at none. Rejected: requiring each single element to change the outcome, which fails for values the reader completes from elsewhere. Cost if wrong: a field carried for one element and dropped for another passes this test.
5. **Which branches have one row for the whole branch:** `awayReport`, `stoppedLoops`; `ruleCounts` and `run.minutesByAction` (counters); `tiles`, `figure`, `campfires`, `burningItems` (read as the map of a run — `figure`, `campfires` and `burningItems` are my reading of that term); `current`; `activeCombat`, `lastCombat` (encounter). The test refuses a branch row outside this list. Everything else has one row per field, the loop's program among them (written by a helper that expands to one row each).
6. **Rows the spec does not name by itself**, for review: `lastSeed`, `paused`, `realMsCarry`, `saveTimeMs`, `madeAtMs` (the new game has its own); the loop's `runNumber`, `completed`, `inARow`, `loopRecord` (end with the loop); `countsProgram`; the content of `death`, `completion` and their settlements and of `deposited` (only whether an end is held is read); the loop character's `id` (the loop's key names it).
7. The test takes about 24 s alone (two cases; 4 s and 20 s), and it is now in the Stryker list, so mutation runs over the reader pay for it.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/carried-fields.test.mjs` with the reader mutated so that `pace` is not carried (the invariant test seen failing: `game.pace: neither carried nor listed as skipped`; the source was restored before the commit) | 1 |
| `npm test -- tests/sim/carried-fields.test.mjs` (2/2) | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` (80/80) | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx prettier --check` on the three files | 0 |
| `npx eslint` on the two test files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 — 39 errors, none naming a file of this slice's Change; not compared with the base |

Not run: the whole gate and the `progression` measurement (by the handoff). No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "a new field with neither handling nor a row fails with its name", and "a row that names no field fails". Checks: the first case of the test (a made-up field on a character fails as `game.team.characters.*.madeUp`; a made-up row `game.nothing` fails), and the mutation of `pace` above, which failed with exactly that name. Both behaved as required.

## Walk through the running product

The change alters no behaviour a user sees: it adds a test and test documents only.

## Reaches beyond the dispatch

- `src/browser/sim/kept-copy.ts`, `completed-understanding.ts`, `closed-outings.ts`, the `carried-*.ts` files and ranges of `saved-game.ts` (the reading of the run, its copy and its ends): to tell what the reader reads and why a test document was refused.
- `tests/quality/test_mutation_test_selection.py`, `tests/quality/eslint-size-rules.mjs`: the limits a new test file meets.

## Working copies

`.runs/executor-19/` in the worktree (probe scripts, their output, a copy of `carried-save.ts` for the mutation): removed.

## Other places that state what changed

Searched with `rg -n` over `git ls-files` (without `.the-way`) for `saved-game-documents`, `carried-fields`, `test of the fields`, `test pól` / `testu pól`: the only hit outside the two new files is the row added to `stryker.config.json`. No code was taken over.

## Unread material

`tests/sim/saved-game.test.mjs` was read by ranges (lines 1-370 and 874-1100, and its headings by search), as the handoff allows; the hostile values and `placesIn` were read in `saved-game-fixture.mjs`, where they now stand. Foundation entries rows 35 and 37 (`save-version`, `saved-game-reader`) were read whole.

## Searches not found or unclear

- The plan names `tests/sim/saved-game-documents.mjs` as the destination of a move that Slice 18 had already made into `saved-game-fixture.mjs` (concern 1).
- "The map of a run" in the list of allowed branch rows does not say which keys of a run it covers (concern 5).
