# Executor report — slice 17: the reader of the outings of an old document

**Status:** done with concerns

**Commit:** `0395db74` on `task/zapisy-miedzy-wersjami` — `feat: :sparkles: read the outings of an old saved game state for their closing`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/carried-outings.ts` (new) | 356 | 0 |
| `tests/sim/carried-outings.test.mjs` (new) | 356 | 0 |
| `stryker.config.json` | 1 | 0 |
| `foundations/part_map.md` | 1 | 0 |

The part map change is one line: `src/browser/sim/carried-outings.ts` added to the simulation *Trust boundary*, after `carried-numbers.ts`. The stryker line adds `tests/sim/carried-outings.test.mjs` to the tap test files. I did not run the full `the-way-update-part-map` skill flow; the edit is the single trust-boundary line the slice names.

## What the reader gives (`carriedOutings(run, loops, team, programs, source?)`)

- `run`: null, or for the manual run its `characterId` (null where the team no longer lists it), `mapId` (null where unknown, the backpack still given), `end` (`{kind: "death"|"completion", settled}` or null while it goes on), `holding` (`onCharacter` gear, gearPieces and wear, or null; `pile` of gear to the chest) and `backpack` (counts and pieces).
- `loops`: one per canonical character key, with `characterId`, `practice` (loop practice plus its run's practice while the run has no death, each sum stopped at the largest safe integer; none for a lost character), `holding` and `backpack`.
- `copy`: null without a manual run; else `program` and `base` (undefined where unreadable; an unreadable base counts as a difference), `programId` (kept only where the program is on the list), `deletedName` and `name`.
- `lost`: an unreadable copy as `{name: "{name} (z wyprawy)"}`, plus the named lost items of listed characters' gear and backpack.

Reuse: the team reader (`carriedTeam`) reads each outing's gear, wear and backpack through a synthetic one-character team and chest, so no gear or chest code is copied; the program reader (`carriedPrograms`) reads the copy and base one element at a time; `formerIdentifier`, `count`, `givenName`, `orNothing`, `addedUpTo`, `isPlainObject`, `ownField`, `programById`, `suggestedProgramName` and `keptPieceByPiece` are used as exported. `carried-team.ts`, `carried-programs.ts`, `closed-outings.ts` and `kept-copy.ts` are not modified.

## Checks

- `npm test -- tests/sim/carried-outings.test.mjs` — exit 0, 16 of 16 pass (run log at `.runs/executor-17/executor-17-restored-run.txt`).
- Invariant seen failing once: the canonical-key regex `^(0|[1-9]\d*)$` was replaced with `^.*$` in the worktree; `npm test -- tests/sim/carried-outings.test.mjs` exited 1 with "a loop key that is no canonical number names no character" failing (`reports/executor-17-mutation-run.txt`). The regex was restored and the file re-run to exit 0.
- `npm test -- tests/quality/test_mutation_test_selection.py` — exit 0 (`.runs/executor-17/executor-17-mut-sel.txt`).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests (`.runs/executor-17/executor-17-size.txt`).
- `npx prettier --check` on the two new files and `stryker.config.json` — pass. `npx eslint` on the two new files — pass.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 39 errors, none naming `carried-outings`, `part_map.md` or `stryker.config.json` (log at `.runs/executor-17/executor-17-foundation.txt`). The errors are in other files: withdrawn `D-401`/`D-403`/`previous-save-programs-reader` references, and quotations in `tests/view/*`, `tests/sim/carried-trees.test.mjs`, plus two `listed:` notices on `trip-run-end` and `understanding-order`. I did not check these against the base commit, so I cannot say whether they predate this branch. Per the handoff they do not stand against this slice's files.
- Not run: the full gate (`npm test` with no file) and any `progression` measurement, as the handoff forbids. The mutation tool (stryker) was not run.

## Concerns for the orchestrator

1. **Pile convention in the team reader (Slice 16).** `carriedTeam`'s `pile` counts the kinds kept piece by piece only through their pieces, not in `counts`; the chest counts them. My reader adds those counts in `withPieceCounts` so the pile fits the chest convention. Slice 13's `gearGoods` counts all items. Slice 18 should use one convention; I did not change `carried-team.ts`.
2. **Lost characters' names.** Outings of a character the team no longer lists give no lost names of their own: the team reader already names the character, and their items are not named separately. Cost: the player is not told item by item what a lost character's pile held.
3. **An unreadable end.** A `death` or `completion` field of an odd shape that is not null counts as ended; a missing field counts as going on, so its gear returns at closing. If the stored document really ended in an unreadable form, its gear could come back twice. The strict load refuses such a document, so this only matters where the carry does not use the strict load.
4. **Duplicate character numbers.** A second character with the same document number is treated as a lost character in its outings. This follows the team reader's "first holder keeps the number" rule.
5. **Copy name.** The name of an unreadable copy follows the rule in the handoff; a copy whose program is gone but readable uses its deleted name or the suggested name, not the name the lost program item had.

## Incident

An `npx eslint --fix` run corrupted the first version of `carried-outings.ts` (spans of the file were replaced with fragments). I rewrote the whole file from the same logic without the unnecessary casts, reran prettier and eslint on the final content, and only then ran the tests and committed. The committed content is the rewritten file.

## Unread material

- `foundations/decisions.md:682-765` (D-213): not read; the slice's sentences from D-546 (`foundations/decisions.md:4470-4488`) and the invariant `saved-game-reader` (`foundations/invariants.md:1387-1396`) were read.
- `src/browser/sim/types.ts`: read only for the names it defines (`GameMapRun`, `EarningLoop`, `ProgramCopy`), not whole.
- `src/browser/sim/saved-game.ts`: read at lines 1100-1892 and the helper functions it exports; lines 1-1099 not read whole.
- `src/browser/sim/carried-programs.ts`: lines 1-80 and 296-384 read; the middle not read.
- `.the-way/elements/decisions/template.md` ("Verification"): not read; the `decision:` line follows the form of `tests/sim/carried-team.test.mjs` and the foundation check accepts it.
- `.the-way/elements/part-map/skill/SKILL.md`: read the top and the projected-mode section; the steps it sends to `write.md` and `first_map.md` were not followed.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` and `task.md`: passages used are those the handoff copies; no other passage read.

## Searches not found or unclear

- No place in the repository states the list of outings' fields or the trust-boundary file list beyond `foundations/part_map.md` and `guidelines/testing.md` (its boundary table names `saved-game.ts`, `document-checks.ts` and `program-check.ts` only, not `carried-*`, which no slice changed). Nothing else needed a change.
- The foundation check's 39 errors: I could not establish from this worktree whether they predate the branch.

## Other places that state what changed

None: the change adds a file and a trust-boundary line; no count, name or rule stated elsewhere changed.

## Working copies

No worktree or clone was made. Scratch outputs were in `.runs/executor-17/` and were not removed: `executor-17-foundation.txt`, `executor-17-mut-sel.txt`, `executor-17-mutation-run.txt`, `executor-17-restored-run.txt`, `executor-17-size.txt`. The mutation probe output is also in `reports/executor-17-mutation-run.txt`. The temporary copy of the reader made for the mutation probe was removed.

## Defects left uncorrected

None in the slice's files. Pre-existing foundation errors listed above are not corrected.

## Fix round after review (`reports/review-17-report.md`)

**Commit:** `236d4508` — `fix: :bug: give no gear back for a run whose end cannot be read, and name the unknown gear of a lost character`. Files: `src/browser/sim/carried-outings.ts`, `src/browser/sim/carried-team.ts`, `tests/sim/carried-outings.test.mjs`, `tests/sim/carried-team.test.mjs` (145 added, 24 removed).

**Finding 1 (end key absent or of another shape).** Decision, since the spec does not name this shape: an end that cannot be told apart gives nothing back. `endOf` now reads a death or a completion of any shape that is not null as an end, as before. Only both keys held as `null` mean a run going on. Any other combination, an absent key included, becomes a new end kind `unreadable` with `settled: true` (nothing is owed for it). The outcome that cannot duplicate gear is the one chosen. Cost if wrong: a run that really was going on, with a broken key, loses its gear return at carrying. Tests: "a run whose end keys are absent gives no gear back…", "a run whose end key is of another shape than null…" (with `death: null` and `completion` absent), and "a run going on with both end keys held as null still gives its gear back". Without the fix the first two return `end: null` and fail.

**Finding 2 (unknown gear of a lost character not named).** `gearOfLost` in `carried-team.ts` now returns its unreadable names; `carriedCharacter` keeps them as `gearLost` (named with the character as `of`), and `carriedTeam` lists them after the character. `readOuting` keeps the names for an unlisted character (the team reader lists the character first, so it takes `lost.slice(1)`), and `loopOf` no longer drops them. Consequence: the team reader's own `lost` list now also names gear of lost characters, a change in Slice 16's behaviour, which the fix allowed. Tests: "the gear of an unknown item of a character the team no longer lists is named as lost" (outings) and "the gear of an unknown item of a lost character is named as lost, of that character" (team). Without the fix both see no `nosuchitem` entry and fail.

**Finding 5 (type comment).** The comment on `CarriedRun.holding` now says it is filled for ended runs too, and that the closing skips it where `end` is not null.

**Minor findings 3 and 4** stay as the review left them. Finding 4 is partly changed: the names of a lost character's gear and backpack are now reported; its name itself is still not listed separately.

**Checks (after the fix):**
- `npm test -- tests/sim/carried-outings.test.mjs` — exit 0, 20 of 20 pass (`.runs/executor-17/fix-outings.txt`).
- `npm test -- tests/sim/carried-team.test.mjs` — exit 0, 22 of 22 pass (`.runs/executor-17/fix-team.txt`).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK (`.runs/executor-17/fix-size.txt`).
- `npx prettier --check` on the four files — pass. `npx eslint` on the four files — pass. `eslint --fix` was not run.
- Not rerun in this round: the foundation check, the mutation-selection test, and StrykerJS (unverified, as in the first report).

## Fix round 2 (review verdict on `236d4508`, unreadable end names what it held)

**Commit:** `1c988ff1` — `fix: :bug: name what an outing with an unreadable end holds as lost`. Files: `src/browser/sim/carried-outings.ts`, `tests/sim/carried-outings.test.mjs` (54 added, 2 removed).

**Change.** When a manual run's end is `unreadable`, `manualRun` adds to `lost` one entry per item kind held: the gear on its character, its pile and its backpack, named with the item's name from the data and with `of` the team's name for the character where the team lists it. One entry per kind, not per item, so that a large count in a crafted document cannot make the list grow without bound. Unreadable items were already named by the team reader and stay as before.

**Test.** "an outing whose end cannot be read names what it held as lost, gear and backpack alike": both end keys absent, `club` on the gear with its piece, two `stone` in the backpack. It asserts the club is named once with `of: "Ola"` and the stone once.

**Red run on 236d4508.** The new test file was run against the reader of `236d4508` (the reader file swapped in temporarily, then restored): `npm test -- tests/sim/carried-outings.test.mjs` exit 1, 20 pass, 1 fail, the failing test being the new one (`.runs/executor-17/red-236d4508.txt`).

**Checks after the fix:**
- `npm test -- tests/sim/carried-outings.test.mjs` — exit 0, 21 of 21 pass (`.runs/executor-17/fix2-outings.txt`).
- `npm test -- tests/sim/carried-team.test.mjs` — exit 0, 22 of 22 pass (`.runs/executor-17/fix2-team.txt`); the team reader is unchanged in this round.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK (`.runs/executor-17/fix2-size.txt`).
- `npx prettier --check` on the two files — pass. `npx eslint` on the two files — pass. `eslint --fix` not run.
- Not rerun: the foundation check, the mutation-selection test, StrykerJS (as before).

**Consumer note for Slice 18.** `lost` now names what an unreadable end holds; the closing still has to skip `holding` and the ended run's backpack, as the review's consumer rule says.
