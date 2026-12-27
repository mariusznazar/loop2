PASS 874838753bd768b97cc362bfbed80e9ef15513b1

# Review of slice 2 — saved game version 33 with the generator of extraction

Range `548a01d3..87483875` (one commit). Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Minor

1. `tests/sim/carried-documents.mjs:10-11` — the header says where the frozen documents stand and names versions 30 and 31 only; `carried-document-32.mjs` is not named. A reader looking for the version 32 document from this file is not sent to it. Evidence: the file's header against `tests/sim/carried-versions.test.mjs:1-6`, which this range updated to "versions 30 to 32". The executor's report names it and leaves it, since the file is outside the slice's *Change*.

## What was verified

- **Trust boundary, `saved-game.ts`.** `extractionRandom` is in `MAP_RUN_KEYS` and read by `uint32`, so the manual map run and a loop's map run are both held to it. A probe put 21 crafted values into the manual run's field (absent value, null, string, boolean, object, array, NaN, both infinities, negative, fraction, 2^32, 2^53, bigint, symbol, function, object with throwing `valueOf`, boxed number, 0, -0, 2^32-1): the load answered `shape` for all but 0, -0 and 2^32-1, which loaded, and nothing threw. An inherited key and a loop's run without the field were refused as `shape`. In every case the reader of carried saves answered `carried` and threw nothing.
- **Frozen document of version 32.** `DOCUMENT_OF_32` is deep-equal (strict) to `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `548a01d3`.
- **Stream.** The new constant differs from the seven others. `streamState(seed, "extraction")` agrees with a separate BigInt computation of the finaliser for five seeds. `newMapRun` starts the field from that stream.
- **Version.** Raised once, 32 to 33. The carried reader takes 32 (range up to the current version). The search for version literals and `SAVED_GAME_VERSION` found no other code that holds the number.
- **Tests.** The new tests fail for the behaviour they protect: the expected stream states are written out, the refusal cases cover absent, above 32 bits, negative and fraction. No assertion was weakened; the changed version literals follow the raise.
- **Files outside *Change*** (`random.ts`, `random.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`): each is needed by the stream or by the raise.
- **`guidelines/coding-saved-game.md` unchanged:** its steps 1, 2 and 4 are done in the tests, step 3 has nothing to add in this range. Agreed.
- **Reserved choice:** none taken. **Foundation entries:** none changed by the range.
- **Executor's walk:** its judgment that a version 32 save now opens as a carried one agrees with the change; its cases follow D-206 and D-546. I did not repeat it.

## Declined to judge

- `tests/sim/saved-game.test.mjs:276-277` says "32 is the current version since the raise", now false, and `DOCUMENT_OF_VERSION` has no entry for version 32: the plan gives this file to slice 3 ("hold version 33"). The refusal of a version 32 document is already held by `carried-versions.test.mjs`. Slice 3 should cover both points; note that the plan expected the file to fail after slice 2 and it passes, so no failing test will point there.
- `tests/sim/simulation-randomness.test.mjs` has no record or control for `extractionRandom`: slice 3 by the plan.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs` | 0 | 43/43 |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 9/9 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 26/26 |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16/16 |
| `npm test -- tests/sim/random.test.mjs` | 0 | 16/16 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 88/88 |
| `npm test -- tests/sim/simulation-randomness.test.mjs` | 0 | 7/7 |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 | 51/51 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; one "listed" line on `foundations/invariants.md:1027` (`trip-plan-progress`), from an earlier change of the branch, to be named in the request |
| `npx prettier --check` and `npx eslint` on the range's files | 0 | clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| `npm run typecheck` | 0 | no diagnostics |
| probe script (crafted input, frozen document, stream states) | 0 | as above |

Not run: the full gate and `tests/quality` (the cycle's run), mutation testing (the review of the whole change), the walk in the browser. No check ran over 15 minutes.

## Reaches beyond the dispatch

- `carried-save.ts` (`carriedSave` and the end of the carried answer) and a search for version literals: to see that 32 is carried and no other code holds the number.
- `tests/sim/saved-game.test.mjs` ranges 255-295 and 768-885, and the plan's slice 3 *Goal* with its slice headings: to see who owns the stale comment.
- `tests/sim/carried-documents.mjs` and `carried-document-31.mjs` headers: how the earlier frozen documents were made.

## Working copies

`.runs/review-slice-2/` (the base fixture, the probe, test logs) — removed. No worktree or clone was made. The focused tests built `dist/` in the reviewed worktree; its index, branch and tracked files are unchanged.

## Unread material

- `tests/sim/carried-document-32.mjs`: the head read; the rest compared by script, not read.
- The changed test files and `saved-game.ts` outside lines 1440-1662 and the version's comment: read by the diff and ranges.
- `task.md`: not read, the slice's section names no passage of it.

## Searches not found or unclear

none
