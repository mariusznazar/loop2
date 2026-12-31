# Executor report — Slice 7: the saved game is raised to version 48

**Status:** done

**Base:** 74400c7b9. **Commit:** 01d25ceb4 `feat: :bookmark: raise the saved game to version 48 and keep the document of 47`

## Files (added / removed)

- `src/browser/sim/saved-game.ts` 1 / 1: `SAVED_GAME_VERSION = 48`
- `tests/sim/saved-game-fixture.mjs` 4 / 2: `DOCUMENT` and `HEADQUARTERS` at 48; the comment over `DOCUMENT` states the exception for an unreleased version
- `tests/sim/carried-document-47.mjs` 2467 / 0: `DOCUMENT_OF_47`, the base `DOCUMENT` copied whole
- `tests/sim/carried-fields-47.test.mjs` 8 / 0: after the pattern of 46
- `tests/sim/saved-game-dish.test.mjs` 1 / 1, `tests/sim/saved-game-fight.test.mjs` 1 / 1: the number 48

No entry of the foundation changed; no `decision:` line added. Nothing new in the reader and no new group in `GROUPS_FROM`: version 48 has the shape of 47.

## Checks

Failing runs written first:

- `npm test -- tests/sim/carried-fields-47.test.mjs` against a stub `DOCUMENT_OF_47 = { version: 47, game: {} }` on version 47: exit 0. It did **not** fail: with an empty frozen document the full documents alone satisfy `checkFieldsOfVersion`, so this test has no failing state of that kind.
- The failing run of this slice is therefore `npm test -- tests/sim/carried-fields-versions.test.mjs` with the version at 48 and `carried-fields-47.test.mjs` moved aside: exit 1, `versions with no carried-fields-<version>: [47]`. With the file back: exit 0.

- Trial break, so that the invariant test of 47 is seen failing once (`saved-game-reader`): in `carried-save.ts` the hints were dropped for version 47 alone; `npm test -- tests/sim/carried-fields-47.test.mjs` through the queue: exit 1, `game.hints`, `game.hints.shown`, `game.hints.shown.*`, `game.hints.restored` under version 47. The file was restored with `git checkout` and the game rebuilt; the same test had passed before (exit 0).

After the change, each through `heavy.py -- npm test -- <file>` (15.5 GB free at the start):

| File | Exit | Pass / fail |
| --- | --- | --- |
| carried-fields-47.test.mjs | 0 | 1 / 0 |
| carried-fields-versions.test.mjs | 0 | 2 / 0 |
| carried-fields.test.mjs | 0 | 2 / 0 |
| saved-game-dish.test.mjs | 0 | 15 / 0 |
| saved-game-fight.test.mjs | 0 | 7 / 0 |
| carried-version-groups.test.mjs (beyond *Checks*; reads 47 and 48 as one group) | 0 | 5 / 0 |
| carried-versions.test.mjs | 0 | 100 / 0 |
| saved-game.test.mjs | 0 | 106 / 0 |
| carried-save.test.mjs | 0 | 55 / 0 |
| saved-game-pieces.test.mjs | 1 | 30 / 1 |
| saved-game-spells.test.mjs | 1 | 12 / 2 |

The three failures are the ones the *Goal* leaves to Slice 8, each `48 !== 47` on the literal version number:

- `saved-game-pieces.test.mjs:282` "a document of version 13 is refused as version..."
- `saved-game-spells.test.mjs:262` "a document of version 14 is refused as version..."
- `saved-game-spells.test.mjs:765` "a turn of „Iskra”..." ("the version of the record of a turn")

They were not run on the base: the *Goal* announces them. Of the five files it names, `carried-versions`, `saved-game` and `carried-save` do not fail.

- One first attempt passed eleven files to one `npm test`: exit 2, "Expected exactly one test file"; no test ran.
- `python -B .the-way/elements/common/foundation_check.py` (new files added to git): 0 errors.
- `npx prettier --check` on the new and fixture files and `npx eslint` on the six changed files: exit 0.
- Not run: the full gate (the handoff forbids it).

## Own-work check

Requirement: a game saved at 47 is carried whole, with nothing lost. `carriedSave(DOCUMENT_OF_47, …)` gave `kind: "carried"`, `lost: []`, `emptiedTrees: []`, `fightChanged: false`, `rescued: false`, `outingEnded: true`. `programsWithGone` names three programs, the ones the full document holds with gone things on purpose. The copy was also compared by `deepStrictEqual` with `DOCUMENT` of the fixture at 74400c7b9: equal.

The ordinary carrying still applies to a 47 save: map runs and loops end (D-206). "Carried whole, nothing lost" holds in that sense.

No behaviour a user sees was walked: no screen changes. A saved game of 47 now goes through the reader and no longer through the strict load, which ends outings (D-206). The walk of that is not in this slice's section.

## Differences from the guideline as it stands now

`guidelines/coding-saved-game.md`, "Co robi autor zmiany kształtu zapisu":

- Step 4 (the document of 47 whole in `tests/sim/carried-versions.test.mjs`) is not done here; the plan gives it to Slice 8.
- Step 1 (a new field in `saved-game.test.mjs`) has nothing to do here: no new field yet.
- Step 5: no new threshold, so `GROUPS_FROM` is unchanged, as the guideline says.

Nothing else in the plan's section differed from the guideline.

## Other places that state what changed

Searched: `SAVED_GAME_VERSION`, the literal 47 beside "version"/"wersj", "versions 24 to 4x". Changed: the six files above. Named only, all in Slice 8's files, outside my *Change*:

- `tests/sim/carried-versions.test.mjs:1-10`: the header says "versions 24 to 46" and lists the documents up to 46
- `tests/sim/saved-game-spells.test.mjs:261` (comment "the current version 47") and `:767`
- `tests/sim/saved-game-pieces.test.mjs`, the version number near line 282

No code was taken over that is to be merged: the frozen document and the fields test repeat the pattern of the earlier versions on purpose.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md` whole (the handoff points to it), `tests/sim/carried-fields-fixture.mjs`, `carried-fields-versions.test.mjs`, `carried-version-groups.test.mjs`: the handoff names them.
- `<the shared queue script of the main checkout>` (how the queue takes a command), lines of `plan.md` naming Slice 8 (found by search, to see where step 4 goes).

## Working copies

`.runs/executor-7/` (in the worktree): helper scripts, the base copy of the fixture and test logs; removed.

## Unread material

none of the *Read* that the slice needs: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`, D-206, D-213, save-version, saved-game-reader and the `simulation` entry of the part map were read whole (part of them after the commit; nothing in them changed the work). `src/browser/sim/carried-save.ts` and `task.md`: only the ranges named. `AGENTS.md` of `src/browser/` was not read: the change there is one number.

## Searches not found or unclear

none

## Choices

- The exception comment stands over `DOCUMENT` and names `HEADQUARTERS` too; the other way was a second comment. Cost if wrong: one comment.
- The comment at `SAVED_GAME_VERSION` was left as is; it states the general rule. Cost if wrong: one sentence.
