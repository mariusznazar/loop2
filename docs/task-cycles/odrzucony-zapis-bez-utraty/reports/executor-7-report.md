Status: done with concerns

# Executor 7 report — the tests of tiers, suppression, spells cast, team and „Ucisk” follow the new load

## Commit

- `dc209dc6` test: let the saved game's tiers, suppression, spells cast, team and „Ucisk” cases load the states beyond today's rules and data.
- Range: `6abb6523..dc209dc6` (one commit on `task/odrzucony-zapis-bez-utraty`).

## Files changed

| File | Changed lines (insertions + deletions) |
|---|---|
| `tests/sim/saved-game-tiers.test.mjs` | 55 |
| `tests/sim/saved-game-suppression.test.mjs` | 34 |
| `tests/sim/saved-game-spells-cast.test.mjs` | 57 |
| `tests/sim/team.test.mjs` | 54 |
| `tests/sim/pressure.test.mjs` | 8 |

Total: 82 insertions, 126 deletions (`git show --stat dc209dc6`).

No file left without a case, so no file was deleted and `stryker.config.json` is unchanged. The plan's `*Change*` lists it only for the deletion case.

## What was done

Each case that failed was a refusal expectation that Slice 5 dropped: the load now admits the state, as D-213 row 1 and D-386 row 2 require. Each failing refusal was checked against the data it reads; none was one of the eight restored refusals or D-403, so none was kept.

- **Refusals converted to loads** (the loading halves already in the case stay, and the refusal half now asserts `ok: true`):
  - `saved-game-tiers`: rank above its tier, at the team, the map run and the earning loop (3 cases); dodge damage with no bought „Kontra” at the map run. `assertRefused` is removed from the file because nothing uses it. Titles, comments and the D-494 and D-144 decision lines that the cases no longer guard are changed.
  - `saved-game-suppression`: all refusals of suppressed-skill states on Martwa strefa (the SPELL_LEAVES matrix, 52 assertions, and the minutes and earning-loop practice test) now load. The test titles change, and D-120 is removed from the decision lines and the header.
  - `saved-game-spells-cast`: Otulina minutes beyond the most and blows without „Druga skóra”, both maps' places; „Druga skóra” at 4 blows; blows with another tree's branch; each cast of „Zawierucha” changed to a kick; a turn of „Zawierucha” with no character action; a lost turn in an encounter of kicks; „Podmuch” and „Zawierucha” with damage 6 and 0.5. `assertRefused` is removed, titles and comments updated, D-58, D-140 and D-144 decision lines removed.
  - `pressure`: the case „a turn of „Ucisk” dealing 3” is removed (healing damage reads the data, as Slice 6 removed its sibling); the title no longer says "deals damage".
  - `team`: the three "uses spent above the data's count" entries in the crafted-team refusals are removed (team field, settlement above, settlement far above). Three cases that expected the refusal of a lowered count (the 3 → 1 case, the save with uses spent, the settlement above the count) now assert `ok: true`. The two decision lines quoting the old "Lowering the number of uses…" sentence, at 782 and 820, now quote the D-386 sentence the Foundation entries row 2 wrote: "Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load…". The comments and titles that claimed the refusal are updated.
- The cases that stay as refusals are untouched: the crafted-team entries for a negative, fractional, text, non-finite count, the moments, the old keys, the settlement's zero, null, missing and text counts; and the walk-heading refusal in `saved-game-suppression` (line 260), which the Slice 5 reports list as restored.

## Checks

Before the edits (base `6abb6523`), `npm test -- <file>`, exit codes and counts from the logs:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-tiers.test.mjs` | 1 | 4 fail |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 1 | 2 fail |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 1 | 3 fail |
| `npm test -- tests/sim/team.test.mjs` | 1 | 4 fail |
| `npm test -- tests/sim/pressure.test.mjs` | 1 | 1 fail (the case at line 672) |

After the edits (commit `dc209dc6`):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-tiers.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | 5 pass |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/team.test.mjs` | 0 | 27 pass |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 17 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test OK |
| `npx prettier --check` on the five files | 0 | all formatted |
| `npx eslint` on the five files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all expected for later slices: `tests/account-storage.test.mjs:1569`, `:1686`, `:1774` and `tests/http.test.mjs:4619` (D-399, Slices 14 and 15); `foundations/invariants.md:1512` `over-limit-game-state` uncited (Slice 10). One listing line for `previous-save-slot` at `foundations/invariants.md:1378`, already named in the foundation report. The two D-386 quote errors of `team.test.mjs` (784, 833) are gone. |

The full gate (`npm test` with no file) was not run; the handoff holds it back. The foundation check reports the errors above and no other.

Failing check that passed on rerun: none. There was one bad first run, explained under **Problems observed**.

Working copies (`.runs/executor-7/`): a probe copy of the five files in `probe/`, with a non-throwing assert shim and a rewritten import path, used to list every failing refusal of each file, plus logs and a patch of the misplaced edit. All were removed (`rm -rf .runs/executor-7`), and the directory no longer exists.

## Own-work check

- Requirement most likely unmet: a case that guarded one of the eight restored refusals (rank only in a tree the Understanding holds, damage-less „Załóż”, broken-weapon mark only on a strike, place of a turn without creature action, move step of one tile, deposit within the bring plan, earning loop only on a completed map, report line with no minute) or D-403 was removed or converted. Check: the failing refusals of the five files, listed by the probe, were compared against that list; none matches. The restored guards in other files were not touched, and their files pass in the cycle's earlier reports.
- Second: the converted cases are behaviour the load now admits, and their loading halves already pass. Check: each of the five files passes its focused run (above).
- Mutation check not run: the testing guideline's mutation tool is not adopted for these files, and I did not mutate the product code. The converted cases lose refusal expectations only; the kept refusal entries are unchanged.

## Choices

- **Converted refusals to loads, not removed the cases.** Way rejected: removing the whole cases. Kept because the loading halves check the states the game itself makes and the changed states the load now keeps. Cost if wrong: the cases assert more admission than the plan wanted; a reviewer could ask for them to go.
- **`each turn of „Zawierucha” with no action of the character`, `each cast of „Zawierucha” a kick` and `a lost turn in an encounter of kicks` are classified as the lost-turn agreement with the „Zawierucha” action.** That agreement reads `ACTIONS`, and Slice 5 dropped it ("Zawierucha for a lost turn"). I did not classify them as the restored "place of a turn without a creature action", which is a different check. If the orchestrator holds that the lost-turn agreement is a row 9 field agreement, these three refusals must be restored and the case kept.
- **Damage 0.5 of „Podmuch” and „Zawierucha” is dropped with the damage check.** The load's combat damage is `finite`, not whole (`src/browser/sim/saved-game.ts:900` area, `characterAction`), so 0.5 is admitted for a strike as well. The refusal of 0.5 for these spells depended on the spell's data, not on the number's form.
- **`invariant: save-version` lines kept** on the converted cases. The invariant's Method is `test` and has 10 citing files; the converted cases now assert loads of states, which is not a refusal of a previous version. Dropping the lines would change the citations the foundation check counts; I left them. A reviewer may want them removed.
- **Team, lowered count 3 → 1, `ok: true` only.** The test does not assert that no use is left to spend. D-386 row 2 says "zero remaining"; asserting it would need the stock function at a moment after the save, which the test does not compute here. Cost if wrong: the test would not catch a load that admits the count but then gives uses back.

## Other places that state what changed

Searched the tracked files (`git ls-files -- ':!.the-way' | xargs rg`):

- The old D-386 sentence "Lowering the number of uses … stays loadable" and "a count lowered … refuses": no hits outside the team test, which now quotes the new sentence. Changed in `tests/sim/team.test.mjs` at lines 770–772, 818, 820–822, 843, 921.
- The refusal wording "refused whole as shape" in other cases: the remaining hits are in other files (`saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`) and state refusals that still hold, or are other slices' files. Named only: `tests/sim/saved-game-spells.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` (Slice 8 and others).
- D-120 quoted in `tests/sim/suppression-effects.test.mjs`, `tests/sim/suppression.test.mjs`, `tests/sim/suppression-reasons.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/view/suppressed-pick.test.mjs`; D-494 quoted in `tests/sim/tiers.test.mjs` and `tests/view/character-skills.test.mjs`; D-144 quoted in `tests/sim/counter.test.mjs` and `tests/view/combat-line.test.mjs`. These quote sentences about the game's behaviour, not the load, and those sentences are unchanged. Not changed by me.
- `tests/sim/saved-game-admitted.test.mjs` already admits "a dodge dealing 3 without „Kontra”" and "uses of the resurrection spent above the data's number load as they stand", which matches this change. Not read whole; not changed.
- Foundation entries: none written here.

Repeated code taken over: none.

## Defects left uncorrected

None in the files I changed. Outside my Change, the foundation check errors listed above belong to Slices 14, 15 and 10.

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` line 35 (the *To do* line): not opened; the slice's own section was enough.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md`: not opened; the handoff copies my section word for word.
- `guidelines/testing.md`: read the first 35 KB of 61 KB (levels, trust boundaries, expected values, "Changing an existing test", "Behaviour, not implementation"); the tail (the decision table of the saved-game rows, from about the middle of the trust-boundary table) was not read.
- `guidelines/coding.md`: read the first 9 KB of 20 KB (linter, formatter, dependency audit, recording a failure); the rest was not read. The rules that apply to test files (lint and format) were followed, and both checks pass.
- `guidelines/coding-saved-game.md`: not read.
- `foundations/decisions.md` D-213 (line 684) and D-144: not read whole; D-213 known from `foundations/decisions.md` only via the foundation report's EN/PL lines. D-494 and D-120 read at the grep level only, their sentences as quoted in the tests.
- `foundations/decisions.md` D-386 (line 4327): read whole.
- The Slice 5 reports (`executor-5-report.md`, the fix reports, `review-slice-5-*`): read by grep, not whole, except `executor-6-report.md`, which I read whole.
- `foundations/invariants.md` `save-version` (line 1048): read.
- `foundations/part_map.md`, `cycle.md`: not read, not named for my slice.

## Searches not found or unclear

- Whether `guidelines/coding-saved-game.md` states a refusal that the change now contradicts: not searched; the file is the saved-game code guideline, outside my *Change*.
- Whether a restored refusal guard in another file still passes after the Slice 5 changes: not run by me (other slices' files).
- none else.

## Problems observed

- **A misplaced edit, corrected.** My first edits to `tests/sim/team.test.mjs` and `tests/sim/pressure.test.mjs` went to the main checkout at `the main checkout of the repository/tests/sim/` instead of the worktree. The first post-edit run therefore showed the old names and failures for those two files. I saved the diff to `.runs/executor-7/misedit.patch`, ran `git checkout --` on those two paths in the main checkout (that checkout had no other change; `git status` there was empty before and after), applied the patch in the worktree, and reran all five files. The main checkout's status is empty now. The worktree's diff is the committed `dc209dc6`.
- Consequence for the commit: none; the committed files are the worktree versions, and the checks above ran on them.
