PASS e8d34c52ac495fbfa1ae406c6965e1c6834996ba

# Review of Slice 15, range 02ef4142..e8d34c52

No blocking finding. One Minor.

## Findings

### Critical
none

### Important
none

### Minor
1. `tests/sim/saved-game-fixture.mjs`, `DOCUMENT.game.camp.report[0].stops` (the line `{ stop: { kind: "energy" }, minutes: 0 }`): the full document holds the new stop only in the camp report, not as the `stop` of a character at the camp, which the Goal names ("the stop `energy` of a character at the camp"). The load is right: a character's `{ kind: "energy" }` loads and an extra key gives `shape` (my probe). Both places go through the one `campStop`, so the risk is small. Slice 16 may put the stop on a character.

## Judged against the slice
- `SAVED_GAME_VERSION` is 38; `origin/main` (e3bcef95) holds 37.
- Load: the `energy` entry reads exactly `{ kind: "energy" }`. Lantern pieces go through `piece()` with the `lamp` row (`minutes`, wear below minutes), and the action through the program check, so no further load code is needed.
- Hostile input (probe on the build of the head): lantern with wear at its limit, minutes 0, 1e300 or a string, an extra or missing number, an enchantment, a count that disagrees with the pieces, a lantern in a gear slot, the stop or the current action with a foreign key: the load answers `shape` in each case. For each of these the reader carried the document into a game the load accepts and threw nothing.
- `carried-document-37.mjs` is deep-equal to `DOCUMENT` of the fixture at e3bcef95.
- A version 37 document is refused as `version` and carried with `lost: []` and `rescued: false`.
- The reader has no new branch; `carried-save.ts` is unchanged. `former-names.test.mjs` already registers `lantern` and `lanternCampfire`.
- No changed invariant test. No foundation entry is written or changed in the range. No reserved choice.
- Walk: the author's judgment agrees with the change; what a user sees differs only in that a version 37 save goes through the reader.
- Search for the old value repeated (version 36 and 37 in text): besides the files the author changed, `tests/sim/saved-game-spells.test.mjs:230` (comment) and `tests/sim/camp-programs.test.mjs:488` (assertion) still say 37; both are files announced as left failing (Slices 16 and 17).

## Declined to judge
- Tests announced as left failing (Slices 16 and 17): not run and not judged, out of this slice by the dispatch.
- The reader keeps a lantern whose wear is at its limit, with wear 0: the reader's handling of pieces, unchanged by this range.
- The notice and camp screen for a carried version 37 save in a real browser: no view code in the range.

## Checks
Run in a worktree of e8d34c52 unless said otherwise.
- `node scripts/build.mjs --check` (typecheck): exit 0.
- `node --test --test-concurrency=2` through `heavy.py` over `carried-versions`, `carried-fields`, `carried-fields-versions` and `carried-fields-37` test files: exit 0, 69 tests, 69 pass.
- Mutation (`energy` entry back to `refuse()`, rebuilt), `carried-versions`, `carried-fields`, `carried-fields-37`: exit 1, 68 tests, 1 fail ("every field of a full document of the current version is carried or listed as skipped"). The new reading is guarded by a passing test.
- `python -B .the-way/elements/common/foundation_check.py` (in the task worktree, read only): 0 errors.
- Probe of hostile documents (`loadSavedGame` and `carriedSave` over edited copies of `DOCUMENT` and `DOCUMENT_OF_37`): results above.
- Deep-equality script of `DOCUMENT_OF_37` against the base fixture: true.
- Not run: `npm test` (CI on the pull request is the gate). I did not repeat the author's first run on version 37, lint, formatter or size rules.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch
- `saved-game.ts` around `piece()`, `program-check.ts` (`lanternCampfire`), `run.ts` (`lanternWentOut` is an event, not saved state), `items.ts`, and the diff e3bcef95..HEAD of `types.ts`, `pieces.ts`, `wear.ts`, `actions.ts`, `archetypes.ts`, `understanding.ts`: to see whether the branch adds saved shape the load or the version misses.
- `former-names.test.mjs`: step 3 of the steps of a shape change.

## Working copies
`.runs/review-slice-15/`: a worktree `wt` (with a junction `node_modules` to the task worktree's, removed first; the target is intact), the base fixture, a comparison script, the probe and logs. The worktree was removed with `git worktree remove --force` and pruned; the directory is removed.

## Unread material
none of the named foundation entries and guideline files. Of the fixture, lines 1-160 and the diff; of `carried-save.ts`, the two named ranges.

## Searches not found or unclear
none
