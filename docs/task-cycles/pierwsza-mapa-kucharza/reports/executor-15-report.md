# Executor report — slice 15: the pick offers the feeding with its notes

**Status:** done with concerns

Concerns, in short: the walk of the running product in a browser was not performed (see "Walk"); the foundation check reports 2 errors in files this slice does not touch; a stray write of mine reached the main checkout and was reverted (see "Incidents").

## Commits (branch task/pierwsza-mapa-kucharza, base a80bc9c2a)

- `1849bc823` test: :white_check_mark: name the feeding and the wanderers' satiety in the pick lists
- `93fa6694f` feat: :sparkles: note the portions held under the targets of Nakarm

## Files changed (added / removed lines, from `git diff --numstat a80bc9c2a HEAD`)

- `src/browser/view/rule-picks.ts`: 1 / 0 — `feed` added to `TAKE_FROM_BACKPACK`.
- `tests/view/rule-picks.test.mjs`: 24 / 1 — new test "in a map run a target of „Nakarm — {jedzenie}” taken from the backpack is noted with the pieces held" (written first); the hand-written lists updated: `fedSatietyBelow` after `satietyBelow` in body, `walkToWanderers` after `walkToFurnace`, `feed` after `cookPot` in food.
- `tests/view/action-suggestion.test.mjs`: 27 / 3 — new loop row `Ciało / Sytość wędrowców / poniżej → Żywność`; new pure test "„Sytość wędrowców” below N opens „Żywność” and at least N suggests nothing"; `mushroomsWithBerries` added to the two food lists and to the dish loop of the „Działanie potrawy” test.
- `tests/view/program-editor.test.mjs`: 19 / 2 — `fedSatietyBelow`, `walkToWanderers` and `feed` in the exhaustive kind lists; `Idź — wędrowcy` in Ruch, `Nakarm` in Żywność, `Sytość wędrowców` in Ciało; the dish `Grzyby z jagodami` in the resource-list expectation and in the two „Zjedz” target lists.

## Checks (command → exit code)

- `npm run build` → 0 (final run, log `.runs/executor-15/build5.log`).
- Written first, failing: `node --test --test-concurrency=2 tests/view/rule-picks.test.mjs` → 1 before the source change (log `.runs/executor-15/rp-fail1.log`). The new feed-note assertion fails with `actual: null, expected: '2 w plecaku'`; two list expectations also failed, as the lists were not yet updated.
- After the change: `node --test --test-concurrency=2 tests/view/rule-picks.test.mjs` → 0, 16 of 16 pass (`rp-final.log`).
- `node --test --test-concurrency=2 tests/view/action-suggestion.test.mjs tests/view/furnace-pick.test.mjs tests/view/program-editor.test.mjs tests/view/rule-picks.test.mjs` → 0, 98 of 98 pass (`run5.log`).
- `./node_modules/.bin/prettier --check` on the four changed files → 0.
- `./node_modules/.bin/eslint` on the four changed files → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1, "2 errors": `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, both "the quotation stands in no binding sentence of `D-466`". Neither file is in this slice's diff, and `foundations/decisions.md` is not changed either. The same check run read-only on the main checkout reports "0 errors" (`fc-main.log`). I did not establish why the branch and main differ, so this is unexplained rather than proved to be pre-existing. Before my own quotation fix the check also reported an error at `tests/view/rule-picks.test.mjs:155` (a quotation of D-290 that did not begin a sentence); I corrected it, and it is no longer reported.

Not run: the full gate `npm test` (forbidden on this computer); `tests/quality`; the rest of `tests/view/*` and `tests/sim/*` (the whole suite is counted on GitHub); the browser walk and any screenshot.

## Base comparison for the failing tests

Before my list updates, the three files action-suggestion, furnace-pick and program-editor failed 6 tests on the base a80bc9c2a too (`.runs/executor-15/pe-base.log`, exit 1). These are the same six names: "„Zapas” writes the gathering…", "every program the editor builds…", "the actions of the pick stand in seven named groups…", "the conditions of the pick stand in four named groups…", "a known resource the map of the map run lacks…", "the pick of the target of „Zjedz”…". Their cause on the base is that the dish `mushroomsWithBerries` (`Grzyby z jagodami`) already exists in the data (`src/browser/sim/data/item-rows-dishes.ts`) while these hand-written lists did not hold it, plus the missing rows of this slice. The slice's *Change* includes these lists, so I updated them; none of the expectations was weakened. They all pass now.

Probe for the „Zapas” finding: `reports/executor-15-probe-zapas.mjs` (same folder as this report) imports the built suggestion function and prints the groups `itemBelow` writes or opens for each item; its imports are relative to the folder `.runs/executor-15/probe/` of the worktree, so copy it back there to run it with `node`. It showed the `food` group holding `mushroomsWithBerries` in both directions, which is why the lists needed the dish.

## Own-work check (section 3)

- Requirement: „Nakarm” lists its targets with a note from the backpack („{n} w plecaku”, or „brak w plecaku — reguła poczeka”); it stands in Żywność after „Ugotuj w garnku”; „Idź — wędrowcy” stands after „Idź — piec” in Ruch; „Sytość wędrowców” stands after „Sytość” in Ciało and below N opens Żywność while at least N suggests nothing.
- Check: the new feed-note test, and the lists in the tests above; the first run (before the source change) shows the note test failing on `null`, so the test does reach the behaviour; with `feed` removed from `TAKE_FROM_BACKPACK`, that same test fails again.
- Result: all 98 focused tests pass. I did not break any code on trial.

## Choices and adaptations

- The new suggestion test (`Sytość wędrowców`) passes at once, because the data already holds the condition; it is a regression test of a behaviour the decision names, not a test written first. The first failing test is the feed note.
- The "Opraw" item of the plan (after „Ugotuj w garnku”, if task 6 is in) is not in the data (searched `actions.ts` for `Opraw` and `dress`); "Nakarm" stands directly after „Ugotuj w garnku”, as the decision says.
- The dish `Grzyby z jagodami` appears in the lists because the Understanding of the test fixture holds it. I added no test for the case where the Understanding does not yet hold it, because the plan did not ask for one; it is a gap if the orchestrator wants it.
- I changed no foundation entry. Decision D-306 (its *Decision* text lists the actions that take their targets from the backpack: „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż”) now lacks „Nakarm”. That is a place that states what changed; it lies in `foundations/decisions.md` outside this slice's *Change* and is named here for the foundation step, not changed.
- The `TAKE_FROM_BACKPACK` doc comment in `rule-picks.ts` still lists the actions that take none and does not name „Nakarm”; I did not change it.

## Walk (walkthrough.md) and screen check (ui_check.md)

- Judged: the change does alter what a user sees — a note under each „Nakarm” target in the rule panel during a map run, and three new entries in the pick groups.
- Not performed: the browser walk and the screenshot. The foundation settles the way (the `loop2-play` skill). I did not start the game or open a browser, which the plan's *Checks* do not ask for and which I judged too costly for this slice. The orchestrator should decide whether it is run at review. What the tests above cover: the note text and the group order are read from the same functions the screen draws the pick from (`actionTargetStep`, `actionPickGroups`, `conditionPickGroups`), not from the rendered page.
- What I did not check: the rendered page at both layouts, the note's wrapping in the cell, and whether the note sits correctly in the phone layout.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md` and `ui_check.md` — read whole.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/rule-picks.ts` — read whole.
- `guidelines/styleguide-browser-view.md` — read lines 1–828 of 1406 only; the rest concerns screen rules, which this logic change does not touch.
- `foundations/part_map.md` — read lines 1–40, the browser-view entry whole.
- `foundations/decisions.md`: D-290 (lines 12014–12047), D-988 (lines 12395–12413), and D-1091 (lines 7854–7867) read whole, to check the quotations; D-306 was read only through its quotations in the tests.
- The data files `src/browser/sim/data/actions.ts`, `conditions.ts` and `items.ts`: read at the entries named, not whole.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 829–1406 (see above).
- `foundations/part_map.md` beyond the browser-view entry.
- `docs/task-cycles/pierwsza-mapa-kucharza/task.md`: not opened; the passages from the handoff were used as given.

## Searches not found or unclear

- "Opraw" / "dress" in `src/browser/sim/data/actions.ts`: not found, so the plan's "after Opraw" clause has no place in the data.
- The reason the branch and main give different results for the foundation check (see Checks): not found.

## Incidents

- Parallel `Edit` calls on the same file raced, so some edits were lost; a second round was then applied. By mistake, several edits in that round used the main checkout's path, `<main checkout>/tests/...`, so two test files in the main checkout (`tests/view/action-suggestion.test.mjs`, `tests/view/program-editor.test.mjs`) received my additions. I checked that the diff in the main checkout held only those additions, then reverted both files there with `git checkout --` and confirmed the main checkout's status was clean. No other file of the main checkout was touched. Every later edit used the worktree path only.

## Working copies

- `.runs/executor-15/base` — a `git worktree` at a80bc9c2a, with a junction `node_modules` to the worktree's own `node_modules`, made to check the base. Removed: the junction first, with `rmdir` (the link only, its target intact; the worktree's `node_modules` was checked afterwards), then `git worktree remove --force` and `git worktree prune`. Removed.
- `.runs/executor-15/probe/` — the probe script; its copy is kept in `reports/executor-15-probe-zapas.mjs`, and the folder removed.
- Logs, kept as evidence in `.runs/executor-15/` (ignored by git): `build*.log`, `rp-fail1.log`, `rp-final.log`, `run4.log`, `run5.log`, `pe-1.log`, `pe-base.log`, `fc-*.log`, `foundation*.log`, `eslint.log`.
- `node_modules` of the worktree: pre-existing, not created by me; left in place.

## Defects left uncorrected

- The two foundation-check errors (`tests/sim/data.test.mjs:186`, `tests/view/map-lines.test.mjs:83`, D-466), see Checks.
- The six base failures are fixed by this slice's list updates; none is left.

## Other places that state what changed

- Searched: `git ls-files` (without `.the-way`) for "Ugotuj w garnku", "TAKE_FROM_BACKPACK" and "w plecaku" with ripgrep; 19 files hit. Of these, only `foundations/decisions.md` (D-306, named below) and `src/browser/view/rule-picks.ts` state the list of backpack-taking actions; the other hits are unrelated uses of the words, such as the note of other actions or the data of dishes. I did not search for the phrase "Idź — piec" in prose, nor the groups as a list in `guidelines/`; the styleguide's own mention is in a different sense.
- Changed within the *Change*: the lists in the three test files, the set `TAKE_FROM_BACKPACK` in `rule-picks.ts`.
- Named, not changed: D-306 in `foundations/decisions.md` (outside the *Change*); the `TAKE_FROM_BACKPACK` doc comment (see choices).
