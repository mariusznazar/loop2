# Handoff — executor of slice 24

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 7f806f1cfa2aa488edab396703ecb4cf5231ba4f
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-24-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- D-206: `foundations/decisions.md:4122-4171`
- save-version: `foundations/invariants.md:1077-1086`
- saved-game-reader: `foundations/invariants.md:1427-1436`
- former-identifiers: `foundations/invariants.md:1437-1446`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 12 -> D-24: `foundations/decisions.md:6315-6356`
- Foundation entries, row 15 -> D-131: `foundations/decisions.md:6457-6488`

## Your section of the plan

### Slice 24 — AFTER THE MERGE OF MAIN: the new version of the saved game and its tests

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. This slice begins only after the orchestrator has merged `main`, with the tasks `loop2-krotsze-testy-zapisu` (already in `main`), `loop2-latarenka-na-uzycia` and `loop2-duza-mapa` in it, into this branch. The version of the saved game goes up by one from the one `main` then holds. It holds, for a map run played by hand and for a loop: the satiety and the working dish of each of the fed, `fedStreak` and `longestFedStreak`, and it knows the item `mushroomsWithBerries`, the actions `walkToWanderers` and `feed`, the condition `fedSatietyBelow` and the map `forestCrossroads`. Read first, on the merged branch, the list „what the author of a change of the save's shape does” of `guidelines/coding-saved-game.md` and follow it: the document of the version before this one is frozen as its own file, and that version is carried to the new one. *Change* names that version 42, since the task of the lantern raises 41 by one; where the merged `main` holds another number, its number stands in both names. An old game is carried over with every map run as it was; no old map run has those fed, so it gets null and zero counts. The current document of `tests/sim/saved-game-fixture.mjs` writes out the new item, actions, condition and fields. The names of the test files are those of the base; where the merge renamed or split one, the new one is taken and named in the report. The file of the frozen version only calls `checkFieldsOfVersion` with its document, and `tests/sim/carried-reading.mjs` holds the reading the carried tests share since the first of those tasks. All tests of the current document, listed at the head of the plan, pass at the end of this slice. The new file `tests/sim/saved-game-fed.test.mjs` holds that a map run with those fed, played by hand and in a loop, one of them hungry and one with a working dish, comes back from a save the same and goes on the same; and that the strict load refuses: `fed` on a map without them, its lack on a map with them, one person too few, too many or in another order, a satiety under 0, above 100 or no number, a dish that is none or with minutes out of its range, a count that is negative, no whole number or above the minutes of the map run, and a longest stretch under the present one, each with a refusal and never an exception. What they write out by hand is corrected, no check is loosened. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. `tests/sim/saved-game-dish.test.mjs` speaks near line 51 of „the two dishes”: correct it for the three. `guidelines/coding-saved-game.md`, „Odmowa zamiast wyjątku”, lists the agreements between fields and names the streak alone: add those of the count and the longest stretch of the fed. A satiety of one of the fed above 100 is loaded as it stands (D-386, the fix after slice 7's review): no refusal test asks otherwise, though this Goal speaks of a satiety above 100. The CI run on the merged branch also fails, as loads of the current document: `tests/sim/furnace-walk.test.mjs`, `saved-game-camp`, `saved-game-extracted-here`, `saved-game-made-here`, `saved-game-meal` and `enchanted-piece` (each `.test.mjs` under `tests/sim/`); they pass again with the new save version, or are corrected here.
- **Change:** `src/browser/sim/saved-game.ts` · `src/browser/sim/carried-save.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-42.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields-42.test.mjs` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fed.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-dish.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:65-65` To do, item 14 · `src/browser/sim/saved-game.ts:110-135` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:1460-1760` the reader of a map run · `foundations/decisions.md:4120-4167` D-206 · `foundations/invariants.md:1077-1085` save-version · `foundations/invariants.md:1427-1435` saved-game-reader · `foundations/invariants.md:1437-1445` former-identifiers · `tests/sim/saved-game.test.mjs:1-120` the head and the first cases · `tests/sim/saved-game-extracted-here.test.mjs` · Foundation entries, rows 1, 12 and 15
- **Model:** strongest — games of players pass through it
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts` and `src/browser/sim/carried-save.ts`
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/carried-fields-42.test.mjs tests/sim/saved-game-fed.test.mjs` · `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-fields-40.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-waiting-loop.test.mjs tests/sim/carried-fields-26.test.mjs tests/sim/carried-fields-27.test.mjs tests/sim/carried-fields-28.test.mjs tests/sim/carried-fields-29.test.mjs tests/sim/carried-fields-30.test.mjs tests/sim/carried-fields-31.test.mjs tests/sim/carried-fields-32.test.mjs tests/sim/carried-fields-33.test.mjs tests/sim/carried-fields-34.test.mjs tests/sim/carried-fields-35.test.mjs tests/sim/carried-fields-36.test.mjs tests/sim/carried-fields-37.test.mjs tests/sim/carried-fields-38.test.mjs tests/sim/carried-fields-39.test.mjs tests/sim/carried-save.test.mjs tests/sim/former-names.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-extracted-here.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/saved-game-moves.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/saved-game-suppression.test.mjs tests/sim/saved-game-waiting.test.mjs tests/sim/enchanted-piece.test.mjs tests/sim/furnace-walk.test.mjs`, through the heavy queue · `node --test --test-concurrency=2 tests/sim/carried-sweep-1.test.mjs tests/sim/carried-sweep-2.test.mjs tests/sim/carried-sweep-3.test.mjs tests/sim/carried-sweep-4.test.mjs`, which stand in `main`, through the heavy queue · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Slice 8 · Slice 9 · Slice 19 · Foundation entries, rows 1, 12 and 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 12 — D-24 — a map's data may hold those fed with their tile, and the dish whose recipe it gives — D-24
- Foundation entries, row 15 — D-131 — the new count falls to zero where a change of the program sets the streak to zero — D-131

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:65-65 (To do, item 14)

14. **Zapis gry.** Sytość wędrowców, działające na nich potrawy, licznik celu i jego najdłuższy ciąg wchodzą do nowej wersji zapisu, dla ręcznego przejścia i dla pętli.

## Working copies

Your directory for working copies is `.runs/executor-24/`.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
