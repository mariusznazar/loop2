# Report: executor of Slice 23

## Status

done

## Files and commits

Commit `dd54e34a` (base `8c2a7671`), not pushed. No product code changed; the reader is untouched.

| File | Added | Removed |
|---|---|---|
| `tests/sim/carried-versions.test.mjs` | 91 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 85 | 15 |
| `tests/sim/saved-game.test.mjs` | 47 | 7 |

- Fixture `DOCUMENT`: the seven branches bought by Ala (team and the character of the manual run); rules 7 to 11 in „Trzy czasowniki” with the five actions and the condition; turns with „Kopnij w łapę” and „Rzuć” at the end of the manual run's last combat; the trees, actions and condition added to its Understanding. The warm meal minutes were already there.
- `carried-versions`: the point of the new threshold (version 29); the actions and condition at the end of their lists, unseen (versions 24 to 29); two cases of a tree not known.
- `saved-game.test`: preconditions that the document holds the new things; updated counts and the list of turns; one crafted case changed (below).
- `carried-save.test`, `carried-fields.test`, `saved-game-made-here.test` are in *Change* and needed no edit.

The failing tests the *Goal* and the plan's note name were not red on the base: the slice's files and `saved-game-made-here` gave 230 tests, 230 pass, 0 fail at `8c2a7671`.

## Checks

Free memory was read before the base run (13.2 GB), before the first run of the new cases (11.9 GB) and before the last run of the slice's *Checks* (11.9 GB). The other test runs were started without a new reading, against the cycle's rule.

- `npm run build`, exit 0.
- Slice *Checks*, `node --test --test-concurrency=2` on the eight files, on `dd54e34a`'s content: exit 0, 231 tests, 231 pass, about 590 s.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on the three changed files: exit 0.
- Seen failing once (mutation in `dist/browser/sim/completed-understanding.js`, then restored), `node --test --test-concurrency=2 tests/sim/carried-versions.test.mjs`: with `treeDiscovered` answering `false`, exit 1, 7 fail (the six per-version cases and the „Wyczucie” case); answering `true`, exit 1, 2 fail (the two cases of a tree not known). Unmutated: exit 0, 29 of 29. The test of the point of the new threshold was not seen failing: it reads data and `skillProgress`, which the mutation does not touch.
- Earlier runs that failed while I wrote the fixture, on twelve test files (the eight, `saved-game-made-here`, `carried-combat-set`, `tests/view/page-carried-save`, `tests/view/page-restore`): first 259 tests, 36 fail (my „Przywołaj” rule named `item` where the action takes `resource`); then 259 tests, 1 fail (the crafted case below). After the fix that case passed alone (`--test-name-pattern`), and the eight-file run above passed. The four extra files were not run again after that last edit, which touches `saved-game.test.mjs` alone.
- Not run: `npm test` and `tests/quality` (the gate is CI's).

## Own-work check

Requirement most likely to be missed: "gets the five actions and the condition at the end of their lists, unseen". Check: `assertAddedUnseen` asserts that the held list is an unchanged prefix, that the opened ids follow it in the order of the data, and that the count of the Wiedza does not pass the held length. It showed this to hold for versions 24 to 29. Other actions of combat are appended beside them (a held creature reveals them), so the test does not ask that the five stand last.

## Walk

No behaviour a user sees changes: the slice changes tests and a test fixture alone.

## Reach beyond the dispatch

- `src/browser/sim/data/skills.ts`, `actions.ts`, `conditions.ts`, `branches-without-number.ts`, `skills.ts` of the simulation (`skillProgress`), `saved-game.ts` (reading of a turn): identifiers, shapes, thresholds and costs for hand-written values.
- `tests/sim/carried-documents.mjs`: what the older documents' Understanding holds.
- `.the-way/task-cycle/change/slice.md`: the method sends a slice there.

## Working copies

`.runs/executor-23/` (edit scripts, a load probe, a copy of one built file, logs): removed.

## Other places that state what changed

Searched `16\s+trees`, `18\s+actions`, `10\s+conditions` with `rg -U` over the tracked files outside `.the-way`: the comment at `SEEN` in `saved-game-fixture.mjs` and `lengths` in `saved-game.test.mjs`, both changed. None other found. No code was taken over.

## Unread material

none. D-531, save-version and saved-game-reader were read after the commit and ask for no change (the new ids stand after the last of their kind past the counts of Wiedza). `guidelines/coding-saved-game.md` was read from line 115 to 209.

## Searches not found or unclear

none

## Choices, with the way rejected and its cost if wrong

- A changed invariant case, `saved-game.test.mjs`, "a rank bought in a tree the Understanding lacks": its tree was „Jedzenie”, which `DOCUMENT` now knows because Ala bought „Ciepły posiłek” (the load refuses a rank in an unknown tree). It now buys „Wprawne krzesanie” in „Krzesanie ognia”, still unknown there. The cause is the fixture's new data (*Goal*). Rejected: leaving „Jedzenie” out of the Understanding, which would make the document one the load refuses.
- Changed expectations for data reasons: `lengths` 16/18/10 to 19/23/11; two more turns in the list of the fight.
- The new rules went into „Trzy czasowniki”, not a new program. Rejected: a new program, which changes program names and numbers asserted by many tests.
- The new turns went into the manual run's fight, and its outcome became `creatureDefeated` with the creature at 0, since a throw of a club beats the wolf. The record's gear still shows the club after the throw; the hand-written record already strikes with a stick while its gear names a club, and the load reads no such link. Rejected: emptying the hand, which other cases that edit that gear stand on (not verified). Cost if wrong: the fixture's fight reads as impossible play.
- The new cases for older versions stand in `carried-versions.test.mjs`, one loop over the six documents.

## Problems observed

- `tests/sim/discovery.test.mjs` fails `npx prettier --check`. My commit does not touch it (`git diff --quiet HEAD~1` exit 0), so it stood so at the base. The `prettier-source-format` test of the gate would report it. Outside my *Change*; left as it is.
