# Report: executor of slice 17

**Status:** done

Every file of the slice's *Checks* passes. Four test files stay failing for Slice 18, which the *Goal*
announces; one of them, `saved-game.test.mjs`, fails for a missing item in its own helper and not for a
version number (see "Left failing for Slice 18").

## Change

Commit `cecfa9a1c` on base `f2575455c`. `main`, merged into the base, holds version 52, as the *Goal* requires.

| File | + | - |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-document-52.mjs` (new) | 4293 | 0 |
| `tests/sim/carried-fields-52.test.mjs` (new) | 8 | 0 |
| `tests/sim/saved-game-dish.test.mjs` | 5 | 1 |
| `tests/sim/saved-game-fed.test.mjs` | 42 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 29 | 7 |

- `SAVED_GAME_VERSION` is 53. The reader needs no change: it compares no new version, so 52 joins the group from 47.
- `carried-document-52.mjs` is `WITH_JOURNEY` of the fixture at `62b15e56e` (`main`), compared with it by `deepStrictEqual`: the same.
- `DOCUMENT` of 53 holds: both dishes counted in every backpack, one of each in the backpack of the last
  combat's result; 2 and 3 in the chest; both among the known items; „pemikan” working on the character 2 of the camp
  (300 minutes); `slopeHut` and `wastelandWreck` solved. `HEADQUARTERS` counts both at none.
- `saved-game-fed.test.mjs` gains a map run on „Zbocze — chata” with its three residents and both dishes working.

## Why enchanted-piece, furnace-walk and carried-fields failed

All three load a document of the current version. Since Slices 5 and 7 a backpack must count `pemmican`
and `herbBroth`, and the fixture did not, so the load answered `shape`. The fixture repairs all three.

## Checks

The final runs are `npm test -- tests/sim/<file>.test.mjs`, one after another through `heavy.py`, each after
5 GB of memory and disk were free, on the content of the commit.

| File | Before | After |
|---|---|---|
| `carried-fields-52` | 0 (see below) | 0 |
| `carried-fields-versions` | 1 with the version at 53 and the file of 52 moved away: "versions with no carried-fields-<version>", 52 | 0 |
| `carried-fields` | 1 | 0 |
| `carried-version-groups` | not run | 0 |
| `saved-game-dish` | 1 | 0 |
| `saved-game-fed` | 1 | 0 |
| `saved-game-camp`, `-journey`, `-functions`, `-meal` | not run | 0 |
| `carried-journey` | not run | 0 (1 on an earlier state of my fixture, see "Choices") |
| `enchanted-piece` | 1 | 0 |
| `furnace-walk` | 1 | 0 |

"Before" was run with `node scripts/test-node-file.mjs <file>` after one `npm run build`, two files at a time.

- `python -B .the-way/elements/common/foundation_check.py`: 0, "0 errors". `npx eslint` and
  `npx prettier --check` on the changed files: 0.
- Also run because they read the changed fixture, all 0: `carried-versions`, `carried-save`, `journey-size`,
  `saved-game-made-here`, `saved-game-extracted-here`, `saved-game-waiting`. `carried-functions` and
  `carried-waiting-loop`: 0, run before the last fixture edit (2 berries out of the combat result's backpack) and not after it.
- **Not written-first-failing as the plan says:** `carried-fields-52.test.mjs` passed before the version was
  raised, because the reader also carries a refused document of the current version. What fails without the
  file is `carried-fields-versions`. The new case on „Zbocze — chata” in `saved-game-fed` also passed on the
  base: it builds its own state, so it guards the shape and does not show the raise.
- The cases of the two dishes in `saved-game-dish` did fail first, but for the missing counts in the
  backpack, as the whole file did, not for the dishes themselves.
- Not run: the full suite, `tests/view`, `tests/browser`, `tests/quality`, `carried-sweep-*`, `carried-team`,
  `carried-trees` (outside my *Checks*).
- No check ran longer than 15 minutes. Longest: `carried-version-groups` about 6.5 minutes, `saved-game` 5,
  `carried-fields` 3.5. No long measurement is left.

## Left failing for Slice 18

| File | Case | Cause | On the base |
|---|---|---|---|
| `saved-game-pieces.test.mjs:284` | version 13 refused | `SAVED_GAME_VERSION` against 52 | passes |
| `saved-game-spells.test.mjs:264`, `:767` | version 14 refused; a turn of „Iskra” | the same | passes |
| `saved-game-fight.test.mjs:148` | the document of the current version loads | `DOCUMENT.version` against 52 | fails |
| `saved-game.test.mjs:3793` | the edges of what the gear admits | its helper `withCatalogItems` lacks both dishes | fails |

- For `saved-game.test.mjs` I added `pemmican: 0` and `herbBroth: 0` to `withCatalogItems` for one run: the whole
  file then passed (exit 0). I took the edit back, since the file is not in my *Change*. Slice 18 needs those two lines.
- The base was measured with the build of this slice and its version constant set back to 52, the only line
  of product code that differs. For `saved-game` only the named case was run there.
- `carried-versions` and `carried-save` pass, though the *Goal* lists them as possibly failing. Slice 18 still
  has to add the case of 52 to the first.

## Own-work check

Requirement most at risk: a game of 52 is carried whole, with nothing lost and nothing added beyond the rules.
`executor-17-probe-52.mjs` (beside this report; it ran from a directory two levels under the worktree's root)
carries the whole document of 52.

- The strict load refuses it as `version`; the reader answers `carried`, and the load accepts the result.
- `lost` and `emptiedTrees` are empty; nothing known is gone; the 2 stews, the solved maps and both paces stay.
- The run and the journey end, and their things go to the chest, as for any other version.
- Neither „pemikan” nor „polewka ziołowa” nor a new map appears in the carried game.
- The Understanding gains entries the reader completes for any version (for example `flintCampfire` and
  `berrySoup`), none of them from this change.

Permanent tests do not yet assert this for 52 as a whole; that case is Slice 18's, in `carried-versions.test.mjs`.

**Walk:** none. The slice alters no screen, answer or command; a player meets it only as a carried older save.

## Choices

- Both dishes stand in the combat result's backpack, where the stew already stood, and not in the map run's.
  In the run's backpack they broke `carried-journey.test.mjs:125`, which counts its 19 things. I took 2 berries
  out of that backpack, so its 8 things beside the sticks, which a comment of `saved-game.test.mjs` names, still hold.
  Cost if wrong: one line of the fixture.
- New entries stand before the last one of each list, since tests read the last ones.
- The document of 52 was written by a script and not copied as text, so the comments inside the fixture are not in it, as in 51.

## Reaches beyond the dispatch

- `carried-fields-fixture.mjs`, `saved-game-documents.mjs`, `carried-versions.test.mjs`, `carried-journey.test.mjs`,
  `saved-game.test.mjs`: passages, to see what the fixture feeds and why a case failed.
- The diff of `src/browser/sim` against `main`: for the identifiers and effects of the dishes and maps.

## Working copies

All stood under `.runs/executor-17/` of the slice's worktree: scripts, logs and `base-wt`, a worktree of the base.
`base-wt` was removed with `git worktree remove --force` and `git worktree prune`, and the directory was removed.
No remainder. The probe is kept beside this report.

## Other places that state what changed

Searched: `SAVED_GAME_VERSION`, "version"/"wersja" with 50, 51 or 52, "four dishes", over the tracked files
without `.the-way`, and the numbers 51 to 53 in `tests/sim/carried*` and `saved*`. Changed: the files above.
Only named, all outside my *Change*:

- `guidelines/testing.md:192`: "wersje 50 i 51 mogły ją mieć" (a journey) now holds for 52 too.
- `tests/sim/carried-versions.test.mjs:1-13`: the header names versions up to 51; no case of 52 yet.
- `tests/sim/carried-save.test.mjs:197`: the list of versions ends at 52; 53 is missing.
- `tests/sim/carried-journey.test.mjs:349`, `:361`, `:380`: lists of older documents without 52. The title of the
  case at 342 says an older version gets „1×”, but a game of 52 keeps its own pace, so 52 does not fit the list at 349.
- `tests/sim/saved-game.test.mjs:115`: "the four dishes … all at none but one stew"; `:337` and `:875`: 52 as the current version.
- `tests/sim/saved-game-spells.test.mjs:261`: 52 as the current version.

No code was taken over.

**Unread material:** `foundations/part_map.md:37-57`, of which I read the rows shown by lines 35-58; the files
`saved-game.ts` (lines 1-185 and searches) and `saved-game-fixture.mjs` (the passages around each change) were not read whole.

**Searches not found or unclear:** the handoff's section "Foundation entries of your Read, ranges as they stand now" is
empty; I used the plan's ranges, and they matched.
