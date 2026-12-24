PASS f346280b

Review of slice 5, range `508473b3..f346280b` (one commit, 5 test files, no product code). Judged by `git diff` of the two commits, since later slices stand on the branch.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. The refusal tests moved to version 30 do not refuse version 29, the version that just stopped being current.**
- Place: `tests/sim/saved-game-pieces.test.mjs:284-286` (list ends at 28), `tests/sim/saved-game-spells.test.mjs:230` and `:299-303` (comment "versions 17 to 28", last case 28).
- What is wrong: the slice changed only the number of the current version. The comment above the pieces test says "Every version from 13 up to the one before the current version is refused the same way", which is now untrue: the one before is 29. The earlier raise, commits `a9e5d137` and `32239d86`, extended the pieces list and the comment of the spells file together with the number. The same gap stands in `tests/sim/saved-game.test.mjs` outside this slice's files: the comment at line 238 names 29, but the first case is 28, and `DOCUMENT_OF_VERSION` ends at 28.
- Why it matters: these are tests of the invariant `save-version`, and 29 is the older version players actually hold. A load that also took version 29 as current passes every simulation test of the saved game.
- Evidence: in the built `dist/browser/sim/saved-game.js` the check `version !== SAVED_GAME_VERSION` was changed to `version !== SAVED_GAME_VERSION && version !== 29`. Command: `node --test --test-concurrency=3 tests/sim/carried-versions.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-made-here.test.mjs`: 152 pass, 0 fail.
- Why not Important: the full gate does catch the fault. With the same change `tests/view/page-screens-by-address.test.mjs` and `tests/view/refused-load-mark.test.mjs` fail, because they use `SAVED_GAME_VERSION - 1`; without it they pass.
- Fix: add 29 to the pieces list, a case 29 and "17 to 29" in the spells file, and 29 in both places of `saved-game.test.mjs`.

**M2. Version 29 gets a thinner, copied test instead of the cases versions 27 and 28 have.**
- Place: `tests/sim/carried-versions.test.mjs:307-352`.
- What is wrong: the two new tests repeat about 40 lines of the loop over `[DOCUMENT_OF_27, DOCUMENT_OF_28]` and leave out what that loop also holds: the chest and its pieces, the ropes, the craftsman's trees and the unsettled solved order. The executor gives as reason that the chest and rope counts were not derived.
- Why it matters: a chest lost for version 29 is not named by the tests that say what stays of it. With a reader that empties the chest of version 29 alone, `carried-versions.test.mjs` passes 18 of 18. The field test `every field of the document of version 29 is carried or listed as skipped` does fail, so the fault is not unseen.
- Evidence: with `DOCUMENT_OF_29` added to the loop and `ROPES` given `29: 4`, the file passes 21 of 21 with no other change. The loop could hold version 29, leaving only the `ruleFaults` assertion as a test of its own.
- The plan asks for characters, programs, no loss and no fault of a rule, and those are met.

**M3. Two comments about the documents are out of date.**
- `tests/sim/carried-document-29.mjs:4-5`: the copied first comment says "The full documents of the current version" directly under the new heading that says version 29 is no longer current. The plan mandates the unchanged copy, and the heading above corrects the reader.
- `tests/sim/carried-documents.mjs:1-8`: the heading names 24 to 28 as the documents of the carried versions. The plan mandates leaving the file unchanged.
- The whole copy also brings exports no test imports from it: `HEADQUARTERS`, `HOSTILE_VALUES`, `placesIn` and `editedAt`, about 450 lines from line 1690 to the end. Also mandated by the plan ("copied whole").

## What was verified and holds

- The body of `carried-document-29.mjs` from line 4 is byte for byte `tests/sim/saved-game-fixture.mjs` at `6f6a61a5` (`cmp`). `carried-documents.mjs` is unchanged since that commit.
- The new test fails when the reader gives a carried version 29 game a fault of a rule (see checks), so its `ruleFaults` assertion is not empty.
- The expected 14 and 30 of Ola are the sum of the document's own waiting practice and run practice, not the reader's output.
- The quote of D-206 in the new test, which the executor said it did not check, stands in D-206 word for word.
- Trust boundary: `src/browser/sim/carried-save.ts` is unchanged in the range. The hostile numbers at their edge now run over the version 29 document too.
- No screenshot among the commits, no reserved choice, no foundation entry or invariant changed. Tests of the invariants `save-version` and `saved-game-reader` changed: `carried-versions`, `carried-fields`, `saved-game-pieces`, `saved-game-spells`; none weakened.
- The executor's judgment that no behaviour a user sees changes agrees with the diff.

## Declined to judge

- The missing 29 in `tests/sim/saved-game.test.mjs`: that file belongs to slice 4, not to this slice's Change list. Named under M1 because one fix covers it; out of scope of this slice.

## Checks

All in a worktree of `f346280b`.

| Check | Result |
|---|---|
| `python the heavy-command queue script of the main checkout -- npm run build` | exit 0 (a first run failed only for lack of `node_modules` in the worktree) |
| `node --test --test-concurrency=3` on the slice's five files and `tests/sim/saved-game.test.mjs` | exit 0, 156 pass, 0 fail, 232 s |
| `python -B .the-way/elements/common/foundation_check.py` | "0 errors" (exit code not captured, output piped) |
| `prettier --check` on `tests/sim/carried-*.mjs` and `tests/sim/saved-game-*.mjs` | all pass (exit code not captured) |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold |
| Mutation A: load takes 29 as current | survives the five simulation files; caught by two view files (M1) |
| Mutation B: reader empties the chest of version 29 | survives `carried-versions`; caught by `carried-fields` (M2) |
| Mutation C: reader gives version 29 a non-empty `ruleFaults` | 3 tests of `carried-versions` fail, the new one among them |
| Probe D: `DOCUMENT_OF_29` added to the 27/28 loop, `ROPES[29] = 4` | 21 pass |
| Five view files that read an older version, unmutated | 50 pass |

Not run: the full `npm test` (the cycle's limit; CI is the gate), typecheck, ESLint's blocking rules and Stryker (not checks of this slice; no product code changed).

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/invariants.md`, `save-version`: the invariant the two version tests carry.
- `tests/sim/saved-game.test.mjs` (lines 225-275 and 775-815), and `tests/view/page-screens-by-address.test.mjs`, `page-setup.mjs`: to see whether any test refuses version 29.
- `git show` of `32239d86` and `a9e5d137`: how the earlier raise treated the same tests.

## Working copies

Under `.runs/review-slice-5/`: `wt` (worktree of `f346280b`), `mut` and `mutA` (copies of its build and tests for the mutations), backups, `diff.mjs` and logs. All removed; the commands above reproduce each probe.

**Unread material:** `guidelines/testing.md`: the table of trust boundaries was read with its padding squeezed and its first rows only by a search for the save's files; `tests/sim/saved-game-fixture.mjs`: read as its copy, first 100 lines or so; `tests/sim/carried-documents.mjs`: heading by search and a value comparison with the version 29 document, not read. Everything else named was read whole.

**Searches not found or unclear:** none.
