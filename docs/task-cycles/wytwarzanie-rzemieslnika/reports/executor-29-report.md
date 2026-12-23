# Executor report — slice 29: „Oszczędne krzesanie” spares a use of the flint by a chance of its own generator

**Status:** done with concerns

Concerns for the orchestrator:
1. Save version: I did not raise `SAVED_GAME_VERSION` (it stays 27). Version 27 was raised on this branch in commit f62c0911 and is not on `main` (main has 26), and slices 21–25 added shape under 27 the same way. The guideline `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") would ask for 28 for a new `MapRun` field. This is a decision for the human/orchestrator; if 28 is wanted, the change is one constant plus the fixture and the carried-documents note.
2. The stream name is `"sparing"`, not `"flint"`: `tests/sim/content-identifiers.test.mjs` flagged the string `"flint"` in `src/browser/sim/random.ts` and `run.ts` as naming the item by identifier. The stream constant `0x464c4e54` is kept.
3. Not checked: no browser run (memory rule and the slice's section names no walk). The change alters what a player sees (a flint wears more slowly at rank ≥ 1), so a human walk of a lighting at rank 2 is still open.

**Commit:** `cc0f74ec` on `task/wytwarzanie-rzemieslnika` (one commit, `feat:`, on top of slice base `d96dcd49`). Not rebased, not amended, nothing fetched or merged.

## Files changed

| File | +/− |
|---|---|
| `src/browser/sim/random.ts` | +2 −1 (stream `sparing` added to `Stream` and `STREAM_CONSTANT`) |
| `src/browser/sim/types.ts` | +6 (`MapRun.flintRandom`, documented) |
| `src/browser/sim/run.ts` | +2 (`newMapRun` starts `flintRandom` from the seed; the landing's `before` carries it) |
| `src/browser/sim/landing.ts` | +40 −2 (`flintUsed`; `Landing` picks `flintRandom`; both flint lightings draw through `flintUsed`) |
| `src/browser/sim/saved-game.ts` | +2 (`MAP_RUN_KEYS` and the strict reader take `flintRandom`) |
| `tests/sim/flint.test.mjs` | +104 (new tests, see below; `at()` takes a `seed`) |
| `tests/sim/saved-game-fixture.mjs` | +3 (`flintRandom` at the four map-run places of the current document) |
| `tests/sim/carried-fields.test.mjs` | +1 (`flintRandom` listed among the `RUN_LOST` fields) |
| `tests/sim/simulation-randomness.test.mjs` | +24 (records carry `seed` and `flintRandom`; new control test) |

Total: 9 files, 181 insertions, 6 deletions.

## What the code does

- `newMapRun` starts `flintRandom = streamState(seed, "sparing")`, like the other generators (D-22).
- `landUse` for `flintCampfire` and `flintItem` calls `flintUsed`. It takes the use as `toolUsed` does, and returns null (refusal, no draw) where no flint is in the backpack. Only if `skillBonus(skills, "flintSpare") > 0` is one value drawn from `flintRandom`: when the draw is below the chance, the use is not taken (the character keeps the flint's wear and count). With no rank nothing is drawn. `lightCampfire`/`lightItem` never draw.
- Sticks, campfire, burning item, practice and nature energy are unchanged; only the flint's wear differs.
- The strict load requires `flintRandom` as a uint32; the carried reader does not carry map-run fields (`RUN_LOST`), so it lists `flintRandom` only in the test.

## Tests and checks

Test-first: the new `flint.test.mjs` tests were run before the code and failed on assertions (`undefined` vs number for `flintRandom`; wear 1 vs 0 for the spare cases; wear sequence `[1,2,3,4,5,6]` vs `[0,1,2,3,3,3]`). Probe for the literal seeds: `reports/executor-29-probe.mjs` (run with `node`). First draws of the stream: seed 5 → 0.3645, seed 42 → 0.2253, seed 4 → 0.5708, seed 3 → 0.5090.

Checks, final tree, each as `npm test -- <file>` (exit codes):

- `tests/sim/flint.test.mjs`: 20/20 pass, exit 0 (red first; then after the helper fix, green).
- `tests/sim/carried-fields.test.mjs`: 3/3 pass, exit 0 (final run).
- `tests/sim/saved-game.test.mjs`: 81/81 pass, exit 0 (final run).
- `tests/sim/simulation-randomness.test.mjs`: 7/7 pass, exit 0.
- `tests/sim/map-run-repeatability.test.mjs`: 3/3 pass, exit 0 (unchanged file; it compares whole runs and passes).
- `tests/sim/content-identifiers.test.mjs`: 6/6 pass, exit 0 (first run exit 1 on the `"flint"` stream name, fixed by the rename).
- `tests/sim/rules.test.mjs`: 6/6 pass, exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: "0 errors", exit 0.
- `npx eslint` on the changed `.ts`/`.mjs` files: exit 0.
- `npx prettier --check` on the changed files: all pass.

Red not seen for: `carried-fields` (the list edit and the fixture were applied together) and `saved-game` (same), and `simulation-randomness`'s new control (red by inference: records held no `flintRandom` before). Those three were not run against the unchanged code; they pass now.

Not run: the full `npm test` (the handoff forbids it for this slice); the browser walk (no browser, per memory rule); `npm test` on other files.

## Own-work check (section 3)

- Requirement: "one seed gives one result on every run and another seed another; at rank 2 some lightings of a long run spare and some do not; gathering, attacks, wandering and pieces draws unchanged with and without the branch; spared lighting keeps practice-related pieces, sticks and campfire as without the branch." Check: the flint tests listed above. Result: all pass.
- Mutation in my head: a draw taken with no rank is caught only by the start equality in "with no bought rank ... draws nothing", which is weak (both sides read the same value); the seed and long-run tests catch a wrong draw order. A chance of `<=` instead of `<` is not caught by any test, since no literal seed draws exactly 0.5 (the closest is seed 3 at 0.5090). A missing `flintRandom` in the strict load fails `saved-game`. I did not run StrykerJS (the reviewer runs it for simulation changes per the testing guideline).

## Choices

- Generator stream name `"sparing"` (not `"flint"`), because `content-identifiers` forbids the item identifier outside `sim/data`. Rejected: keeping `"flint"` with an exemption in the test (weakens a guard).
- Draw placed in `landing.ts` `flintUsed`, reusing the existing `toolUsed`, so the existence check and wear logic stay in one place. Rejected: a separate branch in `landUse` for each flint case (duplicates the wear logic).
- The draw happens only after the flint is found, so a refused lighting draws nothing. Cost if wrong: none found by tests.
- No version bump (see concern 1).
- `map-run-repeatability.test.mjs` was not changed: its scenario has no bought ranks, so no flint draw occurs in it; its passing is a regression check only. The handoff listed it in *Change*; I left it as is for that reason.

## Other places that state what changed

- Searched: `pieceRandom` across `foundations`, `guidelines`, `README.md`, `src`, `tests`. Foundation prose names the generator kinds only in D-22 ("attacks, gathering, the map's layout and wandering among them"); the flint stream fits "among them", so no prose changed. Places in code that list the fields of a map run: `saved-game.ts` (`MAP_RUN_KEYS`, reader), `carried-fields.test.mjs`, `saved-game-fixture.mjs` — all changed.
- No place outside the change was changed. Named only: `guidelines/coding-saved-game.md` and D-22 do not list the streams exhaustively; no edit needed.
- Searches not found or unclear: none.

## Reach beyond the dispatch

- Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, the vault's `git.md` and `scripts.md` (hook-required).
- Read in part: `src/browser/sim/types.ts` 420–500, `run.ts` 215–315 and 345–425 and 560–650, `landing.ts` whole, `saved-game.ts` 1235–1290 and 1380–1430, `tests/sim/flint.test.mjs` whole, `carried-fields` 1–40 and 130–200, `simulation-randomness` 425–460 and 540–601.
- Searched, not read whole: `foundations/decisions.md` D-22 (lines 6142–6150 read), invariants `simulation-randomness`, `map-run-repeatability`, `save-version` (not read; the plan's ranges were not opened, per the handoff).

## Unread material

- `foundations/invariants.md` ranges for `simulation-randomness` (176–185), `map-run-repeatability` (165–174), `save-version` (1047–1055): not read.
- `foundations/decisions.md` D-22 read only at 6142–6150, not 6151–6201.
- Foundation entries rows 6 and 14 of the plan: not read (not needed for code; this slice writes no foundation entry).
- `src/browser/sim/saved-game.ts` outside the two ranges named: not read.

## Working copies

- No worktree was made. The only copy was the directory `.runs/executor-29/` (probe script and logs); it was removed by its full path. The probe was kept as `docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-29-probe.mjs`.

## Problems observed

- None in the code beyond the two items above. The `content-identifiers` guard is strict about any string literal equal to an item identifier, including a stream name; a future generator name should avoid item ids (`flint`, `stick`, ...).
