# Report — executor of slice 3

- **Status:** done
- **Commit:** 53e63d9e `test: :white_check_mark: hold the strict load and the generators at version 33`
- **Files:** `tests/sim/saved-game.test.mjs` (+14 -4), `tests/sim/simulation-randomness.test.mjs` (+32 -1).

## What changed

- `saved-game.test.mjs`: the two comments name 33 as current; the server's-save test and the "another version" loop refuse 32; `DOCUMENT_OF_VERSION` has an entry for 32; `CRAFTED` holds "a generator state of extraction as text".
- `simulation-randomness.test.mjs`: new control test "two map runs of one seed start the generator of extraction alike, apart from the others" (records now hold `extractionRandom`, `wanderRandom`, `pieceRandom`, `attackRandom`); the header's coverage list names it.

## Adaptation (small mismatch with the plan)

Slice 2 had already added, in `tests/sim/saved-game-pieces.test.mjs`, the refusals of an absent, too large, negative and fractional `extractionRandom` and a test that `newMapRun` starts it from `streamState(seed, "extraction")`; `tests/sim/random.test.mjs` holds that the stream differs from the others. I did not copy them into my two files. I added only what they lacked: the refusal of a text value, and the alike/apart check on the map run the game's `send` makes.

## Checks

- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 89 pass.
- `npm test -- tests/sim/simulation-randomness.test.mjs` — exit 0, 8 pass.
- `python -B .the-way/elements/common/foundation_check.py` (after `git add`) — exit 0, 0 errors. It printed one `listed:` line, `foundations/invariants.md:1027`, `trip-plan-progress` (sentence changed by this change, no file citing it changed, `tests/sim/trip.test.mjs`): to be named in the request. Not from this slice's files.
- `npx prettier --check` and `npx eslint` on both files — exit 0.
- Not run: the full suite (the cycle's run), StrykerJS (the reviewer's).

## Seen failing (command `npm test -- tests/sim/<file>.test.mjs`, product code broken for the run, then restored with `git checkout`; passing runs above)

- `run.ts` seeds `extractionRandom` from stream `"sparing"`: simulation-randomness exit 1, the new test fails on `!others.includes(first.extractionRandom)`.
- `run.ts` adds a per-call counter to the seed: simulation-randomness exit 1, the new test fails on the equality of the two starts.
- `saved-game.ts` reads `uint32(Number(read.extractionRandom))`: saved-game exit 1, "a generator state of extraction as text" not refused (the sweep "no value a document can hold ... throws" failed too).
- A first try of the second break used `performance.now()` and stopped at the build (TS2304), exit 1: no test ran, so it proves nothing and was replaced by the counter.

## Own-work check

Requirement most likely unmet: "differs from the state of every other generator". The map run's generators are attack, wander, gather, piece, flint and extraction (`types.ts`); the new test compares with all five others at the `send` step, and the break with `"sparing"` showed it catches a shared stream.

## Walk

None: the slice changes tests only, no behaviour a user sees.

## Choices

- Text case placed in `saved-game.test.mjs` beside the other generator case, not with slice 2's four cases in `saved-game-pieces.test.mjs` (outside my *Change*). Cost if wrong: the extraction refusals stand in two files.
- The new test stands in `simulation-randomness` under `invariant: simulation-randomness`, like the flint's control test. `map-run-repeatability` keeps its own test.

## Reach beyond the dispatch

`tests/sim/saved-game-pieces.test.mjs`, `tests/sim/random.test.mjs`, `tests/sim/saved-game-fixture.mjs` (diff of slices 1-2 and passages): to find what was already held. `tests/quality/eslint-size-rules.mjs`: that test files are outside the file-size rule.

## Working copies

`.runs/executor-3/` (logs and a mutation script) — removed. One edit script stood in the session's scratch directory (`a file in the session's scratch directory`), against the handoff's rule on where copies stand — removed.

## Other places that state what changed

none — the slice alters tests only; a search for "32 is the current" / "current version 32" / "SAVED_GAME_VERSION = 32" over tracked files (without the carried documents) found nothing after the edit.

## Unread material

none

## Searches not found or unclear

The plan's slice 3 asks for new cases that slice 2 had already added outside slice 3's *Change* (see Adaptation).
