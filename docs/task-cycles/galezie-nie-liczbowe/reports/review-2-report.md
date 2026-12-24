PASS faa9efc4

# Review of Slice 2: saved game version 30, document of version 29 kept

Range `34f7dc85..faa9efc4` (one commit, 8 files). `git rev-parse HEAD` = `faa9efc46a732622b3e9b6fbe242d296209e9b54`.

## Findings

Critical: none. Important: none. Minor: none. Out of scope: none.

## What was verified

- **The kept document.** `DOCUMENT_OF_29` was compared key by key, key order included, with `DOCUMENT` of `saved-game-fixture.mjs` at `34f7dc85`. The only differences are the ones the head comment names: Ala (team and run character) has practice and ranks in the seven trees, with `senseSpell` and `renewSpell` as new skill entries and 900 of `campfireCrafting` (last threshold 650), and the Understanding has the three trees and the actions `eat`, `sense` and `renew`. Nothing else was added, removed, changed or reordered.
- **What version 29 allows.** Skill data did not change in the range. The new test asserts `emptiedTrees` and `lost` empty, so every written rank passes the affordability rule (D-545). Loaded with version 30, the document is accepted and gives a state equal to its `game`.
- **The raise.** The reader takes its upper bound from `SAVED_GAME_VERSION`, so 29 is carried without a code change. The reader's per-version gates (mage passing over, lists added since a version) need nothing for 29 to 30, because the shape is the same. No other literal of the current version 29 was found in `src`, `tests`, `scripts`, `balance` or `.claude/skills`.
- **Trust boundary, crafted input** (probe below):
  - a version 29 document is refused by the load as `version`;
  - 31 is refused as `version` by the load and `notReadable` by the reader;
  - 29.5, `"29"` and `"30"` are `shape` and `notReadable`;
  - 23 and -1 are `tooOld`;
  - 28,140 cases of a hostile value (`HOSTILE_VALUES`) at every place of the version 29 game, carried by the reader: 0 throws, the source document unchanged.
- **Tests.** The literal changes follow the raise (a data cause, D-206), and none weakens a check. The refusal of 29 is added to the `save-version` tests. The expected values of the seven-trees test are written out by hand, and its D-545 quote is verbatim. Changed invariant tests (`save-version`): `saved-game.test.mjs`, `saved-game-spells.test.mjs`, `saved-game-pieces.test.mjs`.
- **Files outside the plan's *Change*.** `saved-game.test.mjs` and `carried-fields.test.mjs`: both changes are required by the slice's goal and by `coding-saved-game.md`.
- **The author's walk.** Its judgment that a player sees a changed behaviour (an older save is now carried and announced) agrees with the change. The unchecked cases give reasons. The walk was not repeated.

## Declined to judge

- The new shape (warm-meal minutes, new actions and condition), the new thresholds and the entry of the five actions into the Understanding: later slices.

## Checks

| Check | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=1 tests/sim/carried-versions.test.mjs` | 0 | 20 pass |
| same, `tests/sim/carried-fields.test.mjs` | 0 | 6 pass |
| same, `tests/sim/saved-game.test.mjs` | 0 | 84 pass |
| same, `tests/sim/saved-game-pieces.test.mjs` | 0 | 25 pass |
| same, `tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass |
| same, `tests/sim/carried-save.test.mjs` | 0 | 51 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| scratch probes: document comparison, crafted input | 0 | as above |

The tests ran on the `dist/` already in the worktree (its `SAVED_GAME_VERSION` is 30; `src` differs from the base only in that constant). Not run: `npm run build`, `npm test`, `tests/quality`, ESLint and Prettier (CI is the gate; the author reports the last two clean), StrykerJS (belongs to the review of the whole change; the only product change is a constant). No check ran longer than 15 minutes.

## Probe method

Both probes were Node scripts importing `dist/browser/sim/` and `tests/sim/`. The comparison ran a recursive diff of `git show 34f7dc85:tests/sim/saved-game-fixture.mjs` against `DOCUMENT_OF_29`. The hostile sweep ran `carriedSave(editedAt(DOCUMENT_OF_29, ["game", ...path], ...), 2e12)` for each `placesIn(game)` path and each hostile value. No finding rests on them, so no copy is kept.

## Reach beyond the dispatch

- `src/browser/sim/carried-save.ts` (version bounds and gates): to see what the raise changes in the reader.
- `src/browser/sim/data/skills.ts` (thresholds): to check the "beyond its last threshold" claim.
- D-545 (the passage): to check the test's quote.
- D-206 (search hits only): the carried range.

## Working copies

`.runs/review-2/` (old fixture and two probe scripts), removed.

## Unread material

The older documents in `tests/sim/carried-documents.mjs` were not read. `DOCUMENT_OF_29` was read by programmatic comparison, not line by line. Otherwise none.

## Searches not found or unclear

none
