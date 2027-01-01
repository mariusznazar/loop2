FAIL 1e530a7af0852ed0ab24f72c00a32a49b7ce27a2

# Review of Slice 15: the saved game is raised to version 51

Range `7dca09160..1e530a7af`. One blocking finding, and it is in the test fixture. The product change (the version constant) and the carrying of a version-50 game hold.

## Findings

### Important

**I1. The fixture change breaks a test that passed before it, and keeps a second one failing, for a reason other than the version number.** (blocking)

- Place: `tests/sim/saved-game-fixture.mjs:551` (rules 17 and 18 appended after rules 15 and 16) and `tests/sim/saved-game-fixture.mjs:785` (`"stew"` appended after `"club"` in `understanding.items`).
- `tests/sim/carried-versions.test.mjs:1523`, "the dish, the actions and the condition of those fed stay in the game carried from the current version" (`invariant: saved-game-reader`, D-206). It reads `held.slice(-2)` of the program "Trzy czasowniki" and expects "Nakarm" with mushrooms and "Idź" to those fed. It now gets the two new rules. It passes on `7dca09160` and fails on the head.
- `tests/sim/saved-game.test.mjs:3980`, "the document of the current version holds counts of blows ...". It expects `understanding.items.slice(-3)` to be stone, rope, club, and gets rope, club, stew. On the base it failed earlier, at the load (no `stew` in the fixture). The fixture repair should have made it pass.
- Why it matters: the slice may leave failing only the tests that name the current version by its number. Neither of these does. Slice 16 is described as taking version numbers, so nobody is named to repair them. The executor did not run either file and said the effect was unchecked.
- Fix, inside the slice's own file: put rules 17 and 18 before rule 15, and `"stew"` before `"stone"`. No test needs an edit. I applied exactly this to a copy of the head and both tests pass (2 of 2). Probe: `reports/review-slice-15-reorder.mjs`, run from the root of a checkout of the head. I ran only these two tests on the reordered fixture.

### Minor

**M1. One more failure in `saved-game.test.mjs` is not a version number.** `tests/sim/saved-game.test.mjs:3775`, "a document at the edges of what the gear admits loads", is refused as `shape`. The file's own helper `withCatalogItems` (line 62) has no `stew`, so a backpack it builds lacks the key. It failed before the slice too, and the file is not in the slice's *Change*. Slice 16 must be told, because its description (version numbers) does not cover this.

**M2. The reason `guidelines/testing.md` gives no longer covers every carried version.** About line 191 it says the journey places are taken out only for the current version "bo wersje do 49 podróży nie mają". Version 50 is now a carried version with a journey. `merge-2-report.md` asked the slice to consider this sentence. The executor named it and left it.

**M3. No document of the current version holds a stew in a backpack that the reader takes to the chest.** The one stew with a count of 1 lies in the backpack of the last combat's result (`saved-game-fixture.mjs:1685`). The map run's backpack was avoided because `carried-journey.test.mjs` counts its things. The reader carries backpack items in general, so I found no fault in behaviour. This is coverage only.

Not counted as a finding (the handoff names it as known): `tests/sim/saved-game-fight.test.mjs:148` asserts the literal 50.

## Version 50 is carried whole (own probe)

`DOCUMENT_OF_50` is deep-equal to `DOCUMENT` of `cfd1bea36`. I built `cfd1bea36` and took 16 version-50 documents from its fixtures: `DOCUMENT`, `HEADQUARTERS`, `WITH_JOURNEY`, and all of `DOCUMENTS` and `JOURNEY_DOCUMENTS`. Among them are journeys going on and ended, loops, and programs with `walkToWanderers` and `fedSatietyBelow`. The base loads each of them. The head refuses each as `version`, carries it with `lost: []`, and the carried game loads again.

Compared with what the base reader makes of the same document, the state is identical in all 16. The only difference in the report is `rescued: true -> false`. So nothing is lost or added beyond the existing rules of D-206, D-546 and D-1010. Differences from the raw documents (`contentRevision` reset, kept copies of programs) come from those existing rules and are the same on the base.

Crafted input: the reader's and the load's code is unchanged except for the constant. A version above 51 is `notReadable`. The test files for hostile values and the four sweep files pass.

Probe: `reports/review-slice-15-probe.mjs`. Its imports are relative to `.runs/review-slice-15/`, with a build of `cfd1bea36` in `base/`.

## Other checks of the change

- The document of the current version gains the stew in a backpack, in the chest (2), as a working dish (100 minutes), in `understanding.items`, and in two rules, one of them "Nakarm" with meat, and `forestUprooted` in `solvedMaps`. `WITH_JOURNEY` got `stew: 0`.
- `DOCUMENT_OF_50` without a journey: accepted. The reader compares no version between 50 and 51, and my probe with journeys shows no difference.
- No new reserved choice. No user interface change in the diff.

## Declined to judge

- Failures by version number in `saved-game-pieces`, `saved-game-spells`, `carried-save`, `saved-game`: Slice 16, named in the handoff.
- The walk of a carried version-50 game in the running product: left to Slice 17.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `.the-way` against the pinned commit | head `1e530a7af`; both `05c7b272` |
| `npm run build` in the reviewed worktree (ignored `dist` only) | exit 0 |
| `heavy.py -- node --test --test-concurrency=2 <56 test files>`: every `tests/sim` and `tests/view` test file that imports a saved-game fixture, a carried document or the sweep fixture, plus `carried-version-groups` and `carried-fields-versions`, which include all the test files of the slice's *Checks* | exit 1; 541 tests, 537 pass, 4 fail: the two of I1, `saved-game:3775` (M1), `saved-game-fight:148` (known) |
| the three cases of I1 and M1 on `7dca09160` | `carried-versions` case passes; both `saved-game` cases fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| version-50 probe (above) | as above |

Not run: `npm test`, `tests/quality`, `npm run typecheck`, ESLint, `saved-game-pieces`, `saved-game-spells`, browser and balance tests. I did not break the code again to see `carried-fields-50` fail. The executor reports that it did.

Long command: the 56-file run took 979 s (04:46:40 to 05:02:59), with no wait in the queue. It ran in 2 processes, as the computer's rules require. The four sweep files and the full-document cases of the fields tests dominate. The sweep is already split into four files, so more processes would run them side by side.

## Reaches beyond the dispatch

- `tests/sim/carried-versions.test.mjs`, `saved-game.test.mjs` and `saved-game-documents.mjs`, the failing cases and helpers: to find the cause of the failures and build the probe.
- `src/browser/sim/carried-save.ts` beyond the two named ranges (version comparisons, camp, outings, assembly of the state): the handoff asks whether version 50 is carried whole.
- Commits `cfd1bea36` and `7dca09160` built in my directory: to compare behaviour with the base.
- `reports/executor-15-report.md` and `merge-2-report.md`, as the handoff names them.

## Working copies

`.runs/review-slice-15/`, with a worktree `base/` (checked out in turn at `cfd1bea36`, `7dca09160`, `1e530a7af` with the reordered fixture, `.the-way` populated, compiled with the worktree's `tsc`). Removed with `git worktree remove --force` and `git worktree prune`; the directory is removed. The two probes are kept in `reports/`.

## Unread material

`src/browser/sim/carried-save.ts` was read in ranges, not whole. The invariant-test sections of the trust-boundary files the slice does not change were not opened. `.runs/task-cycles/mapa-z-miesem/task.md` was read at lines 54-61. `plan.md` was not read; the slice's section is the one in the handoff. Of D-549, the statement was read; its rationale and verification as printed. The method file, `coding.md`, `testing.md` and `coding-saved-game.md` were read whole.

## Searches not found or unclear

- The slice's *Goal* says it leaves failing "the tests that name the current version by its number" and then lists whole files "as far as they fail". I read the first as the rule, which is what makes I1 and M1 failures outside the allowance.
