# Executor-13 report — Slice 13: an eaten dish works on a map

**Status:** done with concerns (see "Concerns" below).

**Commit:** `adff6aac0` on `task/potrawy-kucharza` (one commit, by path; nothing under `.runs/` committed).

## Files changed (added / removed lines, from `git show --numstat`)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/body.ts` | 62 | 13 |
| `src/browser/sim/worn.ts` | 33 | 6 |
| `src/browser/sim/landing.ts` | 11 | 0 |
| `src/browser/sim/run.ts` | 30 | 4 |
| `src/browser/sim/camp-landing.ts` | 1 | 0 |
| `tests/sim/dish-effect.test.mjs` (new) | 257 | 0 |

What the change does: `dishSlows` and `dishMinute` in `worn.ts` read the working dish; `coolingTakenAway` takes the brew's 25 points under the same cap of 70 %; `satietyFallOf` in `body.ts` gives the soup's half fall; `bodyMinute`, `minutesUntilChilled` and `minutesUntilStarving` take the slowed rate; `needNotes` passes `run.dish`. `landing.ts` sets the dish on „Zjedz” (`dishEaten`). `run.ts` decrements the dish in the body's step, keeps it still in combat, and adds the `dishReplaced` event (`item` = the dish replaced) where an eat replaces a dish still working. `camp-landing.ts` sets `dish: null`, so the camp keeps no dish (the camp is a later slice).

Line counts after the change (code lines, no comments or blanks, the D-425 measure): `run.ts` 684 (limit 800), `body.ts` 241, `landing.ts` 422. Functions edited are under 200: largest is `minuteBeforePick` at 134 (run.ts), `landUse` 125. Raw `wc -l` of `run.ts` is 825, but the limit does not count blank and comment lines.

## Checks run (command, exit code)

1. `npm run build` on the base, before the change: exit 0 (log `.runs/executor-13-build-base.log`).
2. Red run, before the implementation: `node --test --test-reporter=spec tests/sim/dish-effect.test.mjs`: exit 1. 12 of 16 failed, as expected: „Zjedz” sets the dish; the satiety fall slowed; the brew cooling slowed; the cap of 70 % with clothing and meal; the count to starvation; the count to chill; the same dish again; another dish replaces it with an event; a dish whose time passed gives none; ordinary food leaves the dish; the countdown; the soup eaten at a fire. Four passed on the red run and are guards of behaviour that already holds or stays unchanged: "the soup does not slow the cooling and the brew does not slow the satiety", "the dish stands still through a fight", "the soup's 50 satiety is added on top of the fall of the minute it is eaten in", "the working dish ends with the map run". Log `.runs/executor-13-dish-red.log`.
3. `npm run build` after the change: exit 0 (`.runs/executor-13-build-2.log`).
4. `node --test` on `tests/sim/dish-effect.test.mjs`: exit 0, 16 of 16 pass (`.runs/executor-13-dish-green2.log`).
5. Focused list from the handoff (`dish-effect`, `warm-meal`, `warm-clothing`, `clothing`, `body`, `eating-time`, `effect-branches`, `map-run-repeatability`, `map-card`, `camp-landing`, `view/body-row`, `view/chronicle-entries`): exit 0, 192 of 192 pass (`.runs/executor-13-focused-final.log`).
6. `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
7. `npx prettier --check` on the six changed files: exit 0 (after `prettier --write` on the test file and `run.ts`).
8. `npx eslint` on the changed `.ts` and test files: exit 0.
9. `python -B .the-way/elements/common/foundation_check.py`: exit 1 first run (12 errors: the `decision:` quotations in the test file were not whole sentences of D-1023 / D-58). I replaced each quotation with the exact sentence from `foundations/decisions.md`. Rerun: exit 1 (one more quotation, D-58 line 125), then exit 0 with "0 errors" after the fix. Rerun after the commit: exit 0, "0 errors" (`.runs/executor-13-foundation-final.log`).
10. `npm run local` (start of the game for the walk), then `npm run local:stop`: stop exit 0, "Local starts stopped: 1".
11. `git -C .the-way rev-parse HEAD` matches the pinned gitlink `bc3ad67ededbeea53e6687c27bc387b96603abf7`.

Not run, and why:
- `npm test` (the full gate): not run; the handoff forbids it on this computer, and CI is the gate.
- Mutation testing (StrykerJS): not run; the testing guidelines leave it to the reviewer of the change.
- The size-rule lint `tests/quality/eslint-size-rules.mjs`: not run; it lints the whole repository, which belongs to the quality suite. I checked the same measure by hand (above).
- `python -B .the-way/instruction-files/check_instructions.py`: not run by me; the change touches no instruction file.

## The own-work check

Requirement: a dish works from the end of its eating, sets its time anew, is replaced by another dish with an event, and ordinary food leaves it; the soup halves the fall of satiety, the brew cools 25 points less under the cap of 70 %; the minutes pass in the body's step and stand still in combat; the counts to hunger and to cold count the slowed rate. Check: the 16 tests above, and the browser walk below. Result: all pass; no failure to rerun.

## Walk of the Goal in the running game

Walk per `walkthrough.md`, through the browser (Playwright CLI 0.1.22, headless Chromium) against the local start, map "Skraj lasu" (`forestEdge`), account created on the login card. The state came from `.playwright-cli/compose-dish.mjs` (copy kept in `.runs/task-cycles/potrawy-kucharza/reports/executor-13-compose-dish.mjs`, its documents `executor-13-state-dish.json` and `executor-13-state-soup.json`): one character with a map program "Zjedz — Zupa jagodowa", then "Zjedz — Gorący wywar z mchu" (state-dish), or the soup alone (state-soup, with satiety set to 40). The state holds the two dishes in the run's backpack; the program's rules were made known with the test fixture's `fullUnderstanding()`. The readings came from `GET /api/saved-game` (the run's `dish`, `body`, `minute`) and from the page's numbers. The saved document lags the screen by 15 to 30 game minutes, so each reading pairs a saved minute with the screen's minute.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| „Zjedz” of the soup from the backpack sets the dish to 180 minutes, from the end of eating | saved document, run `dish` | holds: soup landed at minute 6, `dish` 165 at saved minute 21 (180 − 15) |
| The soup halves the fall of satiety for its 180 minutes | saved satiety and displayed "bez jedzenia" (soup-only state, satiety 40) | holds: 40 → 36.4 at minute 6, +50 → 86.4, then 0.3 a minute: 81.9 at minute 21, 72.9 at minute 51 (saved, exact); displayed "bez jedzenia 169 min" at 21 and "137 min" at 53, both matching the slowed-then-normal count |
| The soup's cooling is untouched | saved temperature | holds: 37 − 0.024 × 21 = 36.496 and 37 − 0.024 × 51 = 35.776, both saved values exact (map cooling 0.024 a minute) |
| „Zjedz” of the brew sets 240 minutes; the brew replaces the soup working | saved document, state-dish | holds: `dish` = mossBrew 240 at saved minute 11, the soup gone from the dish |
| The brew cools 25 points less | saved temperature and displayed "bez ognia" (state-dish) | holds: 36.736 at minute 11 (no brew yet); 36.196 at minute 41 = 36.736 − 0.018 × 30 (0.018 is 75 % of 0.024, exact); displayed "bez ognia 69 min" at 38 and "42 min" at 65, both matching the truncated values |
| The brew does not slow satiety | saved satiety | holds: 100 → 82 over minutes 11–41, 0.6 a minute |
| The dish ends with the map run | „Restart” in the page, then saved document | holds: saved minute 0, `dish` null |
| Dish replacement names the replaced dish | chronicle line | not checked in the browser: the chronicle line comes with Slice 19; the event is checked in the test |
| Ordinary food leaves the dish; the same dish again sets the minutes anew with no event; a fight stands the dish still; the 70 % cap with clothing and meal | unit tests (`tests/sim/dish-effect.test.mjs`) | not walked in the browser: no food other than the two dishes in the walk's backpack, no fight, no clothing were composed. Covered by the tests above |

What fell wrong: nothing in the product. The one console error (HTTP 401 from `/api/account`) comes from the page's check before sign-in, not from the game.

Side observation (outside the slice): a composed document whose team character's backpack held `berrySoup: 1` (the run's backpack also holding it) was refused by `loadSavedGame` with reason `shape`. The run-level backpack loads alone. Not investigated; I did not change the team backpack in the composer.

What I did not check: fights, clothing and the same dish eaten again, in the browser (see the table). The camp (no dish there yet). The chronicle line of the replacement (Slice 19).

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `common.md`: read whole, as the handoff names.
- `tests/sim/understanding-fixture.mjs`: read and used from the walk composer (`fullUnderstanding`).
- `.claude/skills/loop2-play/compose-state.mjs`: read to copy the composer's pattern.
- Global rules read on hook prompts: `the task's note in the author's backlog` and `git.md`, not named in the dispatch.
- `ui_check.md` not read: no look was changed (the body row's numbers change through `needNotes`, the screen's layout and drawing do not).

## Other places that state what changed

Search: I looked for statements of the dish rules that this change could make out of date. The rules as implemented are already stated in `foundations/decisions.md` D-1023 and D-58; the change alters no count, name, list or path that a file states; no text of the repository says that dishes do nothing on a map. Result: none to change, none named.

Code taken over from elsewhere: none. The satiety fall and the cooling reader are new code, not copies; `coolingTakenAway` keeps its old behaviour with the third parameter defaulting to none.

## Searches not found or unclear

- `body-row.ts` line 319 compares `coolingTakenAway(worn, meal)` with `coolingTakenAway(worn, null)` to decide the warm-clothing note, and line 367 calls `coolingTakenAway(character, meal)`. Neither passes the working dish. With a brew working, the view's warm-clothing note may not match `needNotes`. Not changed (view work is Slice 18); flagged for that slice.
- Decisions D-22 (`foundations/decisions.md:6191-6238`) and D-206 (`:4088-4135`) named in the dispatch: not read (see Unread material).

## Unread material

- `foundations/decisions.md:6191-6238` (D-22) and `:4088-4135` (D-206): not read; the slice does not touch saved-game reading and the map-run repeatability invariant is covered by its test, which passes.
- `task.md`: read lines 1–90; the passages the dispatch names (32–38, 61–64) are within that range.
- `src/browser/sim/types.ts`: read at the named lines (WarmMeal, WorkingDish, MapRun) only.

## Choices made

- Event name `dishReplaced` with `item` = the replaced dish. Rejected: naming the new dish, since the task says the event "names the one replaced". Cost if wrong: the chronicle (Slice 19) would name the wrong dish; easy to change.
- The satiety fall enters `bodyMinute` as a parameter (`satietyFall`, default the data's fall) rather than the dish, so the step does not read the run. Rejected: passing the dish into the step. Cost: callers pass both the cooling and the fall; existing callers keep the default.
- `dish` is an optional last parameter of `coolingTakenAway`, `minutesUntilChilled` and `minutesUntilStarving`, defaulting to none, so every existing caller is unchanged. Cost: the view's direct calls do not include a dish (see Searches).
- The camp gets `dish: null` in its landing; the camp's dish is for a later slice.
- No balance number was changed, and no measurement was made: the change adds or changes no map, and the project's measurement comes at its end.

## Concerns

- The view's direct `coolingTakenAway` calls (see Searches) do not include the working dish; Slice 18 must check the body row's warm-clothing note with a brew working.
- The mutation run, the full gate and the chronicle line are not checked here.
- The walk is partial (see the table); the unit tests carry the rest.

## Defects left uncorrected

None found in the product in this slice's scope. The team-backpack refusal above is a question, not a verified defect.

## Working copies

- The walk's composer and reader scripts and the two state documents: kept in `.runs/task-cycles/potrawy-kucharza/reports/` as `executor-13-compose-dish.mjs`, `executor-13-read-run.js`, `executor-13-state-dish.json`, `executor-13-state-soup.json`.
- `.playwright-cli/` (session files, state, send script) removed; `.playwright-cli-local.log` in the worktree root removed. The browser session is closed and the local start stopped.
- The tracked `.playwright/` folder (the repository's own CLI config) was left as it is.
- No worktree or clone was made for this slice.
