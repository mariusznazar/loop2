# Executor report: slice 8, the tests of the simulation take version 22 and the new count

**Status:** done
**Commit:** `39bb8013` (`test: :white_check_mark: take the simulation tests to version 22 and the count of judging resets`), on `task/specjalizacja-w-drzewach`. The worktree is clean after the commit.
**Method:** `.the-way/task-cycle/change/SKILL.md`, variant "a slice", with `slice.md`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `guidelines/testing.md` | 2 | 2 |
| `tests/sim/previous-programs.test.mjs` | 35 (incl. reformatting) | ~14 |
| `tests/sim/saved-game-spells.test.mjs` | 24 | 6 |
| `tests/sim/saved-game.test.mjs` | 138 | 68 |
| `tests/sim/team.test.mjs` | 3 | 3 |

Total of the commit: 5 files, 141 insertions, 70 deletions (`git show --stat 39bb8013`).

## Checks

Run from the worktree root. Each focused test was run on the slice's base (`HEAD` 981274fc) with the test file taken from the base commit, then run again after the change.

| Check | Command | Base | After |
|---|---|---|---|
| saved-game | `npm test -- tests/sim/saved-game.test.mjs` | exit 1: 40 of 71 fail | exit 0: 72 pass |
| previous-programs | `npm test -- tests/sim/previous-programs.test.mjs` | exit 1: 1 fails | exit 0: 39 pass |
| team | `npm test -- tests/sim/team.test.mjs` | exit 1: 1 fails | exit 0: 27 pass |
| saved-game-spells | `npm test -- tests/sim/saved-game-spells.test.mjs` | exit 1: 2 fail | exit 0: 16 pass |
| loop-record | `npm test -- tests/sim/loop-record.test.mjs` | not run on base (file not changed) | exit 0: 24 pass |
| foundation check | `python -B .the-way/elements/common/foundation_check.py` | not run on base | exit 1: 9 errors |
| Prettier | `npx prettier --check` on the four changed `.mjs` files and `guidelines/testing.md` | base clean | clean after `--write` on two files |

Failing tests on the base, each with its result on the base:

- saved-game (40 fail on base): all of them fail on the version literal (`SAVED_GAME_VERSION` is 22, the fixtures are 21) or on the `gearChanges` field name. Among them: "a document of the current version loads into the state it describes", "the current version is the one the document of the current version is written with", "the server's save of the current version loads into the game it holds, its revision left out", "the document of version 20 is refused as version, whatever its game holds" (its last assertion loads the version-20 game under version 22 and needs the renamed field).
- previous-programs: "a document of each readable version, the current one included, gives its programs in order, a program without a trip plan skipped and named" fails on the precondition `SAVED_GAME_VERSION === 21`.
- team: "a created character joins the end of the team's list as an elemental mage, in the order of creation" fails on `gearChanges` against `judgingResets`.
- saved-game-spells: "a document of version 14 is refused as version, whatever its game holds" fails on `assert.equal(SAVED_GAME_VERSION, 21)`; "a turn of „Iskra”, one of „Podmuch” and one of „Zawierucha” load into the same state, the last for a character that bought its branch" fails on `SAVED_GAME_VERSION, 21, "no second raise of the version"`.

Invariant test seen failing: the new test "the document of version 21 is refused as version, whatever its game holds" (`invariant: save-version`). I broke the loader in the worktree for a moment, changing `version !== SAVED_GAME_VERSION` to also accept version 21 at `src/browser/sim/saved-game.ts:2055`, and ran `npm test -- tests/sim/saved-game.test.mjs`: exit 1, 2 fail (the new test and "the server's save of the current version loads into the game it holds, its revision left out"). I restored the file with `git checkout --` and checked that `git status` was clean before committing. Log: `.runs/executor-8/logs/executor-8-break-saved-game.log`.

Foundation check, exit 1, 9 errors, all in files this slice does not touch:
- `tests/view/character-screen.test.mjs:415` (D-287)
- `tests/view/judging-cache-gear.test.mjs:127, 153, 172, 195, 215, 357` (D-463)
- `tests/view/knowledge-screen.test.mjs:410` (D-416)
- `tests/view/maps-screen.test.mjs:1446` (D-287)

None of them is in `Change`, and none of the four `tests/sim` files or `guidelines/testing.md` appears in the output. I did not run this check on the base commit, so the statement that these 9 errors stand on the base rests on the files being untouched by this slice. The foundation check is therefore left as failing on a reason outside this slice, not as a pass.

The full gate `npm test` with no file was not run, as the handoff says. Logs of all runs are in `.runs/executor-8/logs/`.

## Choices

1. **Rank fixtures moved to the tier level.** The fixtures had the spell ranks of the branches with tier 5 (`firstBlow`, „Rozbłysk”, and `galeOpening`, „Zawierucha”) at practice below their level. I raised the practice to 130 of Iskra (`sparkSpell`) and to 55 of Podmuch (`gustSpell`) in `OLA_FLARE_SKILLS` in `saved-game.test.mjs`, in `FLARE_BOUGHT` and `GALE_BOUGHT` in `saved-game-spells.test.mjs`, and in the expectation at `saved-game.test.mjs` near "sparkSpell, { practice: 130". Rejected: lowering the tier or removing the ranks, since the tests check the ranks themselves. Cost if wrong: none for today's load, which has no tier check; the threshold data is read from `src/browser/sim/data/skills.ts` (see Reach beyond the dispatch).
2. **Version 22 fixture by a helper.** `inShapeOf22` in `saved-game.test.mjs` copies the version-21 document (`DOCUMENT_V21`, `HEADQUARTERS_V21`) and renames each `gearChanges` key to `judgingResets`, at any depth. Rejected: rewriting the chain's fixtures by hand, which means many literal documents. Cost if wrong: the helper renames any key of that name at any depth; only characters carry it today, so a later save key with the same name would be renamed silently.
3. **New refusal test for version 21**, placed before the version-20 refusal test, with the same `decision:` line for D-206 that the version-20 test carries. I removed a `decision:` line I had first drafted for D-463, because the sentence I wrote was not a quotation of D-463.
4. **Version-20 test** now loads its game under version 22 through `inShapeOf22`, since its field has the new name. Its comment says so.
5. **Other version cases:** saved-game-spells gets refusal cases for versions 20 and 21 in the list of refused versions, and `SAVED_GAME_VERSION` assertions move to 22; previous-programs gets a version-22 document in `DOCUMENT_OF_VERSION` and reads versions 21 and 22 as current-shape documents.
6. **Renamed fields in the simulation tests.** `gearChanges` became `judgingResets` in the team expectations (3 places), and in the mutation cases of `saved-game.test.mjs` at about lines 4773-4821 and 5653-5656, with their case names changed from "gear changes" to "judging resets". The `geared` helper and the version-16 literal (`gearChanges: 2`, near line 2020) keep the old name, since they build documents of earlier versions.

## Other places that state what changed

- `guidelines/testing.md:176` (row of `saved-game.ts`): changed. A case for version 21 added ("od wersji 22 także przypadek „the document of version 21 is refused as version, whatever its game holds”").
- `guidelines/testing.md:177` (row of `previous-programs.ts`): changed. "od 1 do 21, a 21 jest bieżącą" became "od 1 do 22, a 22 jest bieżącą".
- `tests/sim/saved-game-pieces.test.mjs:281`: outside my `Change`, not changed. A comment says "which is one before version 20, which is one before the current version 21". It is now stale. The orchestrator should send me back to it or name it for a later slice.
- `tests/view/judging-cache.test.mjs`, `tests/view/judging-cache-gear.test.mjs`, `tests/view/judging-cache-record.test.mjs`: outside my `Change`, not changed. They use `gearChanges` as the key of the stored judging value (`src/browser/view/judging-cache.ts` lines 88, 176-236), which D-463 keeps in the stored form. Named only, so the orchestrator can decide whether this is the old name still in use.
- `src/browser/sim/saved-game.ts` lines 128-135 hold the version-22 note; nothing to change there.
- The search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `wersj[aię]\s+21\b`, `version\s+21\b`, `gearChanges`, `gear changes`. The hits are the places above.

## Reach beyond the dispatch

- `src/browser/sim/data/skills.ts` (lines 122-144 and 559-600): read to check the tier of "Rozbłysk" (tier 5), "Zawierucha" (tier 5), "Druga skóra" (tier 4), "Mocniejsza iskra" (tier 1) and the thresholds of the spell trees.
- `src/browser/sim/skills.ts` (lines 44-82): read to check that the level is the count of thresholds reached plus one, so that tier 5 needs practice 130 of Iskra and 55 of Podmuch.
- `git show 981274fc`: read the slice-7 diff to see what changed in the product.
- Own-work check, with `node -e` on `dist/browser/sim/skills.js`: `tierReached` gives true for the new practice (130 and 55) and false for the old (70 and 30).

## Unread material

- `foundations/decisions.md:3896-3948` (D-206): not read by me. The quoted sentence in the new decision line comes from the existing version-20 test, not from the entry.
- `foundations/decisions.md:14170` (D-463): read only its first two paragraphs and "Verification" heading. Not read whole.
- `foundations/invariants.md:1048-1057` (save-version): not read.
- `foundations/part_map.md:35-66` (simulation): not read.
- `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81`: taken from the handoff text, not opened.
- `tests/sim/saved-game.test.mjs`: read in part, at lines 338-366, 1054-1078, 1640-1760, 1998-2030, 2108-2320, 2928-2990, 3075-3110 (lines 3080-3096 only), 4750-4830, 5640-5662. Lines 1-60 of the header, and 1695-1745 apart from the fixture and its comments, not read.
- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`: read whole; `guidelines/testing.md` in pages.

## Searches not found or unclear

- None of the four `tests/sim` files mentions "Kontra", "Zwinny odskok", "Parowanie" or "Podcięcie". The branches of the dodge are not in these files, so no ranks of them needed a tier change here. Counter tests in `tests/sim/counter.test.mjs` are not in this slice.
- `guidelines/coding-saved-game.md` does not name the version number, so nothing in it needed a change for this slice. Whether its paragraph listing the load's checks needs the new checks is for a later slice (the handoff names it in the spec, section 2).
