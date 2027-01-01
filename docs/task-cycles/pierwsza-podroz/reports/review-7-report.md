PASS be2294c9c41fe0c2425b926d0c1855eb2b4940c4

# Review — slice 7, range 680ec3bee..be2294c9c

No blocking finding. The *Goal* holds in the code:

- A document with no valid `journeyPace` gets „1×”, and one that holds a valid pace keeps it.
- „Idź — obóz” is added from the carried solved maps, including a map a character completed.
- It is appended last, so Wiedza counts it as not seen. No tree and no entry is revealed by holding it: `skills.ts:425-428` names it in a branch effect, not in `grownBy`.
- Journeys in older saves end as before.
- The old version has its frozen document, its case in the test of the versions and its file of the test of the fields.

Hostile input at the trust boundary is covered. `journeyPace` passes only if it is in `BALANCE.journeyPaces`, and the maps come from the already checked `maps.maps`.

## Findings

### Critical
None.

### Important
None.

### Minor

1. **The comment at `src/browser/sim/carried-save.ts:649` states a wrong reason.**
   - It says „A version before the journeys holds no pace of theirs (D-130)”.
   - Version 50 already held journeys and had no `journeyPace`, which came with 51.
   - `tests/sim/carried-document-50.mjs` holds `journey` and no `journeyPace`.
   - A reader would conclude that every version with journeys holds a pace. It should say "a version before 51".

2. **The widened check rests on a premise that no test holds** (`tests/sim/carried-fields-fixture.mjs:536-544`). This is the handoff's question.
   - **The check can still fail for a field the reader neither carries nor skips.**
     - A made-up `game.journey.madeUp` added to the frozen version 50 document fails `checkFieldsOfVersion` with that name.
     - A journey field of the current shape is proven carried or skipped by `carried-fields.test.mjs`, which runs `faults` over `made` and `withJourneys`.
     - A journey field that only an old document holds is not in the journey documents, so it still fails in its version's file.
   - **What now passes only through the new clause** in the version 50 file: `game.journey.copy.deletedName` and `game.journey.deathSettlement`, both `null` in the frozen document. I checked this by replacing the clause with `false`.
   - **The remaining gap.** The clause is sound only while the reader compares no version where it reads a journey. That is true today: the only uses of `version` are in `carried-save.ts`, and none of them is on the journey path.
     - No test keeps it true. `checkGroupIsReadAlike` carries only `madeUnder(first)`, which is `made` without journeys.
     - A later version comparison in journey reading would therefore leave these two fields unchecked for older versions. `carried-version-groups` would ask for a new number in `GROUPS_FROM`, but would not read a journey under it.
   - Carrying the journey documents in the group check, or a frozen journey document that fills the two fields, would close the gap.

3. **Rule texts and foundation lines now disagree with the code.** All are outside the slice's *Change*, so they count as out of scope. They are for the return step.
   - `guidelines/testing.md:194-197` says a field that no full document holds has to be shown by the old version's own document. The widened check now also accepts the journey documents for `game.journey.*`.
   - The *Verification* of D-548 says no test checks that carrying adds „Idź — obóz”. `carried-journey.test.mjs` now checks it.
   - The *Verification* of D-118 and D-130 says no test checks when the action is known or where the journey's pace is kept. Both are now checked in part, for a carried game.
   - `tests/sim/saved-game-spells.test.mjs:261` still calls 50 the current version. This comes from slice 6; I took it from the executor's report and did not open the file.

## Claims of the executor's report, checked

- The frozen document of 50 equals `WITH_JOURNEY` at `095ad10f2` (`isDeepStrictEqual` true), and the version there is 50.
- `main` is at version 49, so no version 50 save of another shape exists from `main`. I did not check what any server runs.
- The change to the existing test is a widening with its reason in the data (the two `null` fields) and written in the comment. I accept it, with finding 2.

No foundation entry is written by this range and no invariant test is weakened in its assertion of `saved-game-reader` or `save-version` beyond finding 2. No reserved choice is taken. No test-only branch is in the product code.

## Declined to judge

- The walk in a browser of what the player sees after a load: left by the plan to Slice 25, and the handoff forbids a browser.
- A strict load of a version 51 save made before this commit with the map solved and no action: such a save exists only if the task branch was run between slices 6 and 7, and D-118 speaks of older saves.
- The window after solving the map and the reset of „Odkrycia”: other slices.

## Checks run

In a detached worktree at `be2294c9c`, with `LOOP2_INVARIANT_PROCESSES=2`, 16.7 GB free:

- `npm test -- tests/sim/<file>.test.mjs`, exit 0 for each of `saved-game`, `carried-fields-50`, `carried-fields`, `carried-fields-versions`, `carried-version-groups`, `carried-versions`, `carried-journey` and `carried-save`.
- Scratch probes:
  - frozen 50 against the fixture at `095ad10f2`: equal;
  - the widened clause replaced by `false`: `carried-fields-50` fails with the two fields above;
  - a made-up journey field in frozen 50: the check fails with its name.

Not run:

- ESLint, Prettier and the function and file size test (the executor reports 0).
- `carried-fields-26` to `-49` and the `carried-sweep-*` files.
- The full suite, which is CI's run.
- The failing runs the executor reports from before the code and under a temporary break. I did not repeat them.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `journey-opening.ts`, `completed-understanding.ts`, `skills.ts` (the lines with `walkToCamp`): whether adding the action after completion loses a tree or an entry.
- `carried-fields-fixture.mjs`, `carried-fields.test.mjs`, `carried-fields-49.test.mjs`, `carried-fields-versions.test.mjs`, `carried-version-groups.test.mjs` (by search): the widened check.
- `SAVED_GAME_VERSION` at `095ad10f2` and on `main`, and the fixture at `095ad10f2`: the source of the frozen document.

No row named by the plan section lacked its words in the handoff.

## Working copies

`.runs/review-7/` under the task worktree, with the detached worktree `wt`, its `node_modules` junction, scratch probes and test logs. The junction was removed with `rmdir`, then the worktree and the logs. Nothing remains.

## Unread material

`tests/sim/carried-document-50.mjs` was not read line by line: I read its head and searched it, and compared it whole by script. Of `foundations/invariants.md` I read only `save-version` and the part of `saved-game-reader` given. The test files changed by the range were read through the diff.

## Searches not found or unclear

None.
