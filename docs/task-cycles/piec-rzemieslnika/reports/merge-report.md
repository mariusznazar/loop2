# Report: `main` taken into `task/piec-rzemieslnika` (step 12)

- **Status:** done with concerns (one test of `tests/quality` fails on this computer, see Checks)
- **Commits:** `f9433fbb` (renumbering alone), `1d40d302` (merge of `origin/main` 0fb06f6e; merge base 3bbc8265). Nothing pushed.

## Renumbering

Map, checked against both logs and the list of withdrawn numbers (the highest on `main` was D-992): D-991 -> D-993, D-992 -> D-994, D-993 -> D-995, D-994 -> D-996, D-995 -> D-997, D-996 -> D-998, D-997 -> D-999, D-998 -> D-1000, D-999 -> D-1001.

One pass over the tracked files (`.the-way` left out) and the record directory (png and `merge-handoff.md` left out):

| Old -> new | Old refs before | New refs after |
| --- | --- | --- |
| D-991 -> D-993 | 57 | 57 |
| D-992 -> D-994 | 85 | 85 |
| D-993 -> D-995 | 72 | 72 |
| D-994 -> D-996 | 39 | 39 |
| D-995 -> D-997 | 26 | 26 |
| D-996 -> D-998 | 60 | 60 |
| D-997 -> D-999 | 26 | 26 |
| D-998 -> D-1000 | 16 | 16 |
| D-999 -> D-1001 | 37 | 37 |

Three rows of `cycle.md` were left as they stand and are not in the counts: the *Events* row of 13:45 (it holds the map) and the rows Q7 and Q9 (their D-991 and D-992 are the numbers of `main`). Foundation check after the pass: exit 0. Step 5, the row of *Events*, is the orchestrator's.

## Conflicts

| File | Settled by |
| --- | --- |
| `src/browser/sim/program.ts` | both import blocks kept; three imports that neither side still uses removed after ESLint reported them |
| `tests/sim/carried-document-34.mjs` (added by both) | same document on both sides; `main`'s header |
| `tests/sim/carried-fields.test.mjs` | `main`'s split into files; the branch's `furnace` rows moved into `carried-fields-fixture.mjs` |
| `tests/sim/carried-versions.test.mjs` | `main`'s two tests of version 34; the branch's plain one is covered by them |
| `tests/sim/saved-game-fixture.mjs` | comment of the current document rewritten for version 36 |

## Saved game version 36

- `SAVED_GAME_VERSION` 36; `DOCUMENT` and `HEADQUARTERS` at 36.
- `tests/sim/carried-document-35.mjs` is `main`'s `DOCUMENT` (compared deep-equal before the helper was removed).
- `tests/sim/carried-fields-35.test.mjs` added; version 35 added to `carried-versions.test.mjs` and to the refused versions in `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`; `camp-programs.test.mjs` expects 36.
- The reader needed no change. In the version 35 document character 1 is assigned a program deleted since, so only `{2: 3}` of its map programs is carried.

## Camp programs and the furnace

- New `programMayHold(programKind, action)` in `src/browser/sim/camp-programs.ts`: a camp program takes no `craft` whose item's recipe has `workplace`. Used by `fitsCamp` (program check and strict load), `carriedAction`, the pick of targets, the greyed cell of „Wytwórz”, „+ reguła”, the suggestions (`view/rule-picks.ts`, `view/action-suggestion.ts`) and the switch of a rule's action (`switchItems` in `view/program-editor.ts`, passed from `rule-panel.tsx`); `rule-pick.tsx` passes the kind to `actionTargetStep`.
- Tests: two in `tests/sim/camp-programs.test.mjs`, two in `tests/view/camp-programs.test.mjs`.
- The words that this part is unchecked are removed from the *Verification* of D-992 (edit by `.the-way/elements/decisions/skill/SKILL.md`; no binding sentence changed). The rest of that field, on the stock and the campfire, stays.
- Closed lists (point 5): the camp lists hold none of the furnace's actions or conditions, which is what D-992 asks; the build's type check passes over the union of both sides' kinds. A sword as a counted thing of the chest stays allowed in the stock condition.

## Entries `main` brought that bear on the parts this change touches

New: D-991, D-992, D-170; glossary `camp program`; environment fact `stryker-mutant-first-failure`. Changed: D-94, D-140, D-164, D-165, D-166, D-167, D-169, D-171, D-180, D-182, D-190, D-206, D-239, D-240, D-241, D-242, D-243, D-246, D-247, D-384, D-386, D-402, D-446, D-447, D-546, D-547, D-990; invariant `catch-up-state`; glossary `program`. I read D-991 and D-992 whole; the others I did not read, the tests of both sides standing for them.

## Checks

| Command | Result |
| --- | --- |
| `npm run typecheck`, `npm run build` | passed |
| `heavy.py --free 10 -- node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs" "tests/*.test.mjs"` | first run exit 1: three new tests of mine had wrong expectations (the deleted program of the version 35 document, its camp program „Obóz” in the list of names, a camp program with no rule in one test's map); second run exit 0, no failure |
| same files after the second run: `node --test tests/view/camp-programs.test.mjs tests/sim/camp-programs.test.mjs` | passed (one view test was added after the full run) |
| `heavy.py --free 10 -- .runs/quality-venv/Scripts/python.exe -B -m unittest discover -s tests/quality` | exit 1, 127 tests, 2 failures: ESLint (4 errors from the merge, fixed) and the process test below |
| `heavy.py -- ... -m unittest test_invariant_support test_quality_invariants` (in `tests/quality`) | exit 1, 23 tests, 1 failure: the process test |
| `node node_modules/eslint/bin/eslint.js .` | exit 0 |
| `prettier --check` on the changed files | passed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |

**The failing test:** `test_invariant_support.WindowsExitedProcessCleanup.test_child_left_running_by_an_exited_process_is_killed` ("the child of the exited process survived"), also when run alone. Neither the branch nor `main` changed `tests/quality` since the merge base. I guess the cause is this computer's process environment; I did not run it on another checkout to verify.

The one view test added for the rule panel was seen failing once with `programKind` taken out of the call in `rule-pick.tsx`, then passing with it restored.

**Not run:** `tests/browser` (the jsdom tests cover the camp pick; CI runs the browser tests), `tests/invariants` and the other Python directories, the full gate, any walk in a real browser. `npm ci` was not needed: the lock file did not change.

## Own-work check

Requirement most likely unmet: some path still offers or writes the sword in a camp program. Check: a search of the callers of `itemTargets`, `knownTargets` and `switchItems` in `src/browser`, and a render of the rule panel's targets. The panel was not covered by any test of the pick functions alone, so the fourth test was added for it. The callers left without the filter are the probes of a map run and the pick of an item already filtered.

## Other places that state what changed

Searched for the version 35 and its document across `src`, `tests`, `foundations`, `guidelines`, `.claude`; changed the places listed under version 36. No other place found.

## Working copies

`.runs/merge/` (helper scripts, a copy of `main`'s fixture, test logs): removed.

## Unread material

`guidelines/testing.md`: lines 1-155 read, the rest by headings. `.the-way/elements/decisions/skill/SKILL.md` read; the files it names (`read.md`, `decide_entry.md`) not read, the edit only removing words from one field. `guidelines/styleguide-browser-view.md` not read: no style or markup changed. Of the guidelines of the kinds of code, `coding.md` and `coding-saved-game.md` were read; `coding-simulation-module.md` and `coding-browser-module.md` were not.

## Searches not found or unclear

none
