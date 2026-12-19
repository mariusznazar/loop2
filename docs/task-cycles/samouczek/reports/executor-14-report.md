Status: done

# Executor report — slice 14 (the tests of the saved games read version 23)

## Status

`done`. The three files now hold version 23 as the current version, and their tests pass.

## Commits (branch `task/samouczek`, base `93a0010e`)

- `10caaca6` test: :white_check_mark: the tests of the saved games read version 23, the previous-programs reader reads a document of each version up to it
- `e3f9f0a3` test: :white_check_mark: the comment of the list of conditions names version 21 alone as its writer

## Files changed

- `tests/sim/previous-programs.test.mjs`: 30 lines changed (per `git diff --stat 93a0010e HEAD`; the three files together: 32 insertions, 17 deletions)
  - new `23:` entry in `DOCUMENT_OF_VERSION`, with `LAS_JOINED` and `hints: { shown: ["headquartersSteps"], restored: false }`
  - precondition `SAVED_GAME_VERSION, 22` → `23`
  - the joined-conditions loop `[21, 22]` → `[21, 22, 23]`, with its comment
  - the `hints` fixtures of versions 18 to 22 changed from `"streak"` (not an identifier of the data) to `"headquartersSteps"` (an identifier of `HINTS` in `src/browser/sim/data/hints.ts`)
  - comments at the table and at `LAS_JOINED` updated to the current version 23
- `tests/sim/saved-game-pieces.test.mjs`: 8 lines — `assert.equal(SAVED_GAME_VERSION, 23)`, the refusal loop now `[13 … 22]`, its comment updated
- `tests/sim/saved-game-spells.test.mjs`: 11 lines — `SAVED_GAME_VERSION, 23` in two places (`no second raise of the version` included), an added `assertRefused` for version 22, comments updated

## Checks

Base = `93a0010e`, run before any edit (logs in `.runs/executor-14/base-*.log`):

- `npm test -- tests/sim/previous-programs.test.mjs` — exit 1 on base (2 of 39 failed)
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 1 on base (1 of 23 failed)
- `npm test -- tests/sim/saved-game-spells.test.mjs` — exit 1 on base (2 of 16 failed)

After the change (logs in `.runs/executor-14/after-*.log`, `after2-previous-programs.log`):

- `npm test -- tests/sim/previous-programs.test.mjs` — exit 0 (39 pass, 0 fail)
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0 (23 pass, 0 fail)
- `npm test -- tests/sim/saved-game-spells.test.mjs` — exit 0 (16 pass, 0 fail)

Failing tests on the base (result on `93a0010e`):

- previous-programs: "a document of each readable version, the current one included, …" — `AssertionError: precondition: the last document of the table is the current version`, `23 !== 22`; and "no value a document can hold, at any place of it, throws out of the reading, …" — `precondition: the sweep reaches game.programs.1.program.groups.1.condition.connective` (the table had no version-23 document).
- saved-game-pieces: "a document of version 13 is refused as version, whatever its game holds" — `23 !== 22`.
- saved-game-spells: "a document of version 14 is refused as version, whatever its game holds" — `23 !== 22`; "a turn of „Iskra”, one of „Podmuch” and one of „Zawierucha” load into the same state, …" — `no second raise of the version`, `23 !== 22`.

Not run: the full gate `npm test` (forbidden for this slice); `foundation_check.py` (not named by this slice's *Checks*). Time of each focused run: under 20 seconds.

## Changed test and its cause

Three expected values were moved from 22 to 23 (`SAVED_GAME_VERSION`) in the pieces, spells and previous-programs tests, and the refusal lists gained version 22. Cause: the requirement itself — the current version is 23 (commit `93a0010e`, D-206 and the slice 13 raise). No assertion was weakened; the refusal tests now cover 13 … 22 for the current version 23.

## Own-work check

- Requirement (plan slice 14, trust boundary): every version from 1 to 23 is read by `readPreviousPrograms`; a version-13 to 22 document of the current game is refused as `version` by `loadSavedGame`; no second raise of the version.
- Check: the three focused runs above, with the base runs as the proof that the tests fail for the expected reason (version 22 against 23) before the change.
- Mutation in the head: if the load accepted version 22, the refusal loops in the pieces and spells files (now including 22) would fail; if the reader dropped the version-23 items, the precondition and the items loop would fail.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "current version 22|version 22 is the current|SAVED_GAME_VERSION, 22|the current 22"` from the worktree root.

- `tests/sim/previous-programs.test.mjs:74` — changed (comment, now "LAS as version 21 writes it") in commit `e3f9f0a3`.
- `tests/sim/saved-game.test.mjs:2261` — `* The document of version 21, the one before the current version 22: …` — NOT changed; not in my *Change*, and the handoff says to leave it. Name it for the orchestrator (it states 22 as current).
- Comments in `saved-game-spells.test.mjs` (near line 223) and `saved-game-pieces.test.mjs` (near line 282) — changed in `10caaca6`.

## Unread material

- `tests/sim/previous-programs.test.mjs` — read lines 1–400 and the regions around each edit (about 1–160, 300–460, 985–1010, 1370–1400); not read whole (lines 400–1783 not read).
- `tests/sim/saved-game-spells.test.mjs` — read lines 1–300 and the regions around each edit (600–625); not read whole.
- `tests/sim/saved-game-pieces.test.mjs` — read lines 160–300 and the regions around each edit; not read whole (its lines 1–160 and 300–1440 not read).
- `foundations/invariants.md:1048-1056` (save-version) — read, as named.
- `guidelines/testing.md` and `guidelines/coding.md` — read whole.
- `tests/sim/saved-game-pieces.test.mjs:170-290` — read, as named.
- The plan `.runs/task-cycles/samouczek/plan.md` — not opened, as the handoff says.

## Searches not found or unclear

- none

## Reach beyond the handoff

- Read `src/browser/sim/saved-game.ts` lines 1820–1860 (the `hints` reader and the game reader) and the `HINTS` keys in `src/browser/sim/data/hints.ts` (lines 239–530), to pick a real hint identifier for the version fixtures. Reason: the handoff says documents holding hints hold identifiers of the data.
- Read `guidelines/testing.md` for the trust-boundary row of `save-version` (the refusal list is named there, in `# Trust boundaries`). Not edited; the row names the saved-game test file, not these three files.

## Defects left uncorrected

- none in my *Change*. The stale "current version 22" comment in `tests/sim/saved-game.test.mjs:2261` is named above and left as the handoff requires.

## Choices made

- Hint identifiers of versions 18 to 22 changed to `"headquartersSteps"`. Rejected: keep `"streak"` (not an identifier of the data, and the requirement says identifiers of the data). Cost if wrong: none found; the reader does not read hints.
- The version-22 refusal added to the spells test (`assertRefused` at version 22). Rejected: leave the list at 14 to 21 and only move the constant. Cost if wrong: a missing refusal case for 22 in that file; other tests (`saved-game.test.mjs`) already cover version 22 for the current game.

## Working copies

- None made. The `.runs/executor-14/` directory holds only the check logs (no worktree or clone); nothing to remove.
