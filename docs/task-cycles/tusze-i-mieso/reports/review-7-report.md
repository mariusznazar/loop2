PASS 01d25ceb417dd6e27301eabfd38664ee62532c34

Review of Slice 7, range 74400c7b9..01d25ceb4 (one commit). HEAD and the pinned `.the-way` were confirmed.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `tests/sim/saved-game-fixture.mjs:84-85`: the comment that states the exception for an unreleased version cites D-206. D-206 gives no such exception; it says only that the version rises with every change of the shape. The exception stands in `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem". A reader who follows the number to check the permission does not find it. Naming the guideline's rule, or dropping the number, settles it. Evidence: D-206 read whole. The content of the comment itself is right and is what the guideline asks for.

## What was checked against the section and the guidelines

- `SAVED_GAME_VERSION` is 48, the first free one: `origin/main` has 47.
- `DOCUMENT_OF_47` is the text of the base's `DOCUMENT`, character for character. `DOCUMENT` and `HEADQUARTERS` differ from the base by the version alone.
- A game saved at 47 is refused by the strict load as `version` and carried by the reader with `lost: []`, `emptiedTrees: []`, `rescued: false`, `fightChanged: false`. Its map run and loops end (`outingEnded: true`), which D-206 accepts for every raise.
- `GROUPS_FROM` needs no new number: the reader compares with no new version, and 47 and 48 are read alike.
- The test of the fields of 47 follows the pattern of 46 and fails when the reader drops a field under version 47 alone.
- The three failures left are all the literal `48 !== 47` in files that the *Goal* leaves to Slice 8. No other named test fails, and the three view tests of a carried or refused save pass.
- Search for other places that state the old version repeated by the number beside "version", "wersja" and `DOCUMENT_OF_`, and by `SAVED_GAME_VERSION`. Left at 47 as the current one, or ending at 46, all in the files of Slice 8: `saved-game-pieces.test.mjs:284`; `saved-game-spells.test.mjs:261,264,767`; `carried-versions.test.mjs:1-10`; and `saved-game.test.mjs:330` and `:848`, two comments that the executor's list does not name and no failing test will show. They are in the *Read* of Slice 8 and its last check looks for them.
- No reserved choice, no foundation entry, no invariant test changed, no code made for a test, no screenshot in the range. No walk was due by the section; the executor gives the reason.

## Trust boundary

Probe `reports/review-7-probe.mjs`, run as `node .runs/review-7/probe.mjs` after a build (its imports are relative to a directory two levels under the worktree root): exit 0.

- 13 crafted values of `version` (fraction, text, -0, NaN, Infinity, null, list, object with `valueOf`, 49, 2^53, 23, bigint, missing) are refused by the load and by the reader; none throws.
- 8196 crafted documents of version 47: one place of each of 1366 shapes of place, each with 6 bad values, `__proto__` keys among them. None throws, and the load accepts the saved document of every carried state.
- The document passed in is not changed.

## Declined to judge

- An empty list: nothing was set aside.

## Checks run

Through `python <the shared queue script of the main checkout> -- npm test -- <file>`, 17.7 GB free before the first:

| File | Exit | Pass / fail |
| --- | --- | --- |
| tests/sim/carried-fields-47.test.mjs | 0 | 1 / 0 |
| tests/sim/carried-fields-versions.test.mjs | 0 | 2 / 0 |
| tests/sim/carried-fields.test.mjs | 0 | 2 / 0 |
| tests/sim/saved-game-dish.test.mjs | 0 | 15 / 0 |
| tests/sim/saved-game-fight.test.mjs | 0 | 7 / 0 |
| tests/sim/carried-version-groups.test.mjs | 0 | 5 / 0 |
| tests/sim/saved-game-pieces.test.mjs | 1 | 30 / 1, left to Slice 8 |
| tests/sim/saved-game-spells.test.mjs | 1 | 12 / 2, left to Slice 8 |
| tests/sim/saved-game.test.mjs | 0 | 106 / 0 |
| tests/sim/carried-versions.test.mjs | 0 | 100 / 0 |
| tests/sim/carried-save.test.mjs | 0 | 55 / 0 |
| tests/view/page-carried-save.test.mjs | 0 | 7 / 0 |
| tests/view/page-restore.test.mjs | 0 | 8 / 0 |
| tests/view/refused-load-mark.test.mjs | 0 | 7 / 0 |

- Trial break in a copy of `dist` and `tests/sim`: the hints dropped for version 47 alone, then `node --test tests/sim/carried-fields-47.test.mjs`: fails, naming `game.hints`, `game.hints.shown`, `game.hints.shown.*`, `game.hints.restored`.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `npx prettier --check` on the four files with new text, and `git diff --check`: exit 0.
- Not run: the full gate (the handoff forbids it); ESLint (left to the gate; the executor reports exit 0).
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md`, `tests/sim/carried-fields-fixture.mjs`, `carried-version-groups.test.mjs`: named by the handoff's note on the merge.
- `src/browser/sim/carried-save.ts:520-686`, `src/browser/view/opened-save.ts`, `tests/sim/carried-reading.mjs`: the callers and the reading of the new version.
- `plan.md`, the section of Slice 8, and in passing Slices 9 and 10: to see that the failing tests and stale comments have an owner.

## Working copies

`.runs/review-7/`: logs, the base fixture, the probe and a copy of `dist` and `tests/sim` for the trial break. Removed; the probe is kept in `reports/review-7-probe.mjs`.

## Unread material

`guidelines/coding.md` was read with lines cut at 1500 characters; none is known to be cut. `guidelines/testing.md` was read the same way, so the ends of a few very long lines (rows of the trust-boundary table on `src/server/` and browser failures, and the integration test recipe) were not read; they do not concern the saved game. All else named was read whole.

## Searches not found or unclear

none
