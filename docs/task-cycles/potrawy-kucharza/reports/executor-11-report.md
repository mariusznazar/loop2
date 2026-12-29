# Executor-11 report — slice 11, the condition „Działanie potrawy”

**Status:** `done with concerns`

Concerns in short: the browser walk covered the pick, not the minutes read in a running map run (no dish could be put in the backpack of the composed state); 72 failing tests in `tests/sim` against 71 on the base, of which the one new failure is the register the plan leaves to slice 12; the view tests the plan leaves failing fail as it says, and five others of those files already fail on the base.

## Commit and files

- Commit `8e66784b6` on `task/potrawy-kucharza`: `feat: :sparkles: add the condition of the minutes left to the working dish`. Committed by path. Nothing under `.runs/` is committed.
- 10 files, 159 insertions, 7 deletions:
  - `src/browser/sim/types.ts` +2: the kind `dishBelow` in the union `Condition`.
  - `src/browser/sim/data/conditions.ts` +23/-1: the entry `dishBelow` after `emptyPlace` (group body, place 6, `poniżej`/`co najmniej`, first 1, range 0 to 240 step 1, unit min, revealed by `{kind:"met", archetype:"cook"}`, suggests `opens food` in plain only); `itemBelow` plain opens `{holds:"dish", group:"food"}` first.
  - `src/browser/sim/program.ts` +4: `kindHolds` case `dishBelow` = `(run.dish?.minutesLeft ?? 0) < value`; `"dish"` added to the `Pick` of `RunView`.
  - `src/browser/sim/rule-conditions.ts` +1: `dishBelow: 0` in `LOWEST_READ`.
  - `src/browser/sim/program-check.ts` +5/-2: `dishBelow` in the number-taking case list of `checkKind`.
  - `src/browser/sim/camp-pick.ts` +1: `dish: camp.dish` in `campView`.
  - `tests/sim/data.test.mjs` +19/-4: group, words, suggestions, revealing row of the meeting of the cook (`conditions: ["dishBelow"]`), and the `itemBelow` plain writes row (now with `["dish","food"]`).
  - `tests/sim/rule-pick-data.test.mjs` +2: group and target of `dishBelow`.
  - `tests/sim/program-closed-lists.test.mjs` +1: `"dishBelow"` in `CONDITION_KINDS`.
  - `tests/sim/dish-condition.test.mjs` new, +108: six tests (data entry; check of 0 to 240 in both directions and refusals; „poniżej” and „co najmniej” on a map run's dish; no dish reads 0; the camp view reads `camp.dish`).

## Reach beyond the dispatch

- `foundations/decisions.md` D-376, D-290, D-1023 and D-1017 read by search, each entry whole as the dispatch ranges give.
- `guidelines/testing.md` read whole; `guidelines/coding.md` read whole; `coding-content-data.md`, `coding-simulation-module.md`, `src/browser/AGENTS.md` read whole.
- `.claude/skills/loop2-play/compose-state.mjs` read (the composer) and used as the base of a composer copy (see walk).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `walkthrough.md` read whole; `.runs/task-cycles/potrawy-kucharza/reports/common.md` read whole.
- `src/browser/view/action-suggestion.ts` read by grep only (the suggestion reader; not changed).
- `.ai/rules/git.md` read before the commit (a hook asked for it).

## Checks run

- `npm run build`: exit 0, before and after the change.
- `npm run typecheck` (`node scripts/build.mjs --check`): exit 0 after the change. The first run failed with `RunView` lacking `dish`; fixed by adding `"dish"` to the `Pick` in `program.ts`.
- `npx prettier --check` on the 10 changed files: "All matched files use Prettier code style!" (after `--write` on the two test files). The comment in `dish-condition.test.mjs` was edited afterwards; the check was rerun on that file, passes.
- `npx eslint` on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: `0 errors`, exit 0 (run after the change and after the last test edit).
- Red run (written first): `tests/sim/dish-condition.test.mjs` before the change: exit 1, pass 0, fail 6 (the data entry missing; `not on the closed list`; the holds assertions). File `.runs/task-cycles/potrawy-kucharza/reports/executor-11-evidence/red-1.txt`.
- Green run of the dish test after the change: exit 0, 6 pass. (`final-focused.txt`.)
- Focused list from the dispatch (`dish-condition`, `data`, `program-closed-lists`, `rule-pick-data`, `conditions`, `condition-directions`, `condition-direction-check`, `condition-contradictions`, `condition-discovery`, `rule-conditions`, `rule-signs`, `camp-pick`): exit 0, 325 pass, 0 fail. The listed `tests/sim/conditions.test.mjs` is included.
- Base run of the same list without `dish-condition.test.mjs`, which did not exist yet (`base-focused.txt`): 319 pass, 0 fail.
- The five files the plan leaves failing (`tests/sim/former-names.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/action-suggestion.test.mjs`):
  - on the base: 5 failing, 121 pass. The failures are "a known resource the map of the map run lacks stands greyed…", "every program the editor builds passes setProgram…", "the actions of the pick stand in seven named groups…", "the pick of the target of „Zjedz”, „Zasil” and „Zapal”…" and "„Zapas” writes the gathering…" (`base-view.txt`).
  - after the change: 9 failing, 117 pass. The same 5 stay; the 4 new are "a click on the row of a condition unfolds… the names of the four groups…", "the conditions of the pick stand in four named groups, in the order of D-290", "the conditions stand in four named groups, in the order of the data" and the former-names register "the register, the data and the former names agree". The first three are lists that gain „Działanie potrawy”; the last is the register slice 12 owns.
- Full `tests/sim/*.test.mjs` (not the full gate; this is the simulation directory only, 2 processes):
  - after the change: 3548 tests, 3476 pass, 72 fail (`sim-all.txt`, names in `change-fail-names.txt`).
  - on the base (same command, the change removed for the run and restored after): 3542 tests, 3471 pass, 71 fail (`base-sim-all.txt`, names in `base-fail-names.txt`).
  - The only new failing test is "the register, the data and the former names agree" (expected by the plan until slice 12). The other 71 failures are on the base too; I did not diagnose them. Their messages show `reason: 'version'` on saved documents (the current version is 40 in `src/browser/sim/saved-game.ts:125`); that is a guess from the messages, not verified.
- Not run: `npm test` (the gate, forbidden by the cycle's rules); `tests/view/*` in full; `tests/balance/*`; `tests/browser/*`; `tests/quality` and the Python tests. Stryker not run (the slice's checks do not name it).
- Own-work check (section 3 of the method): the requirement most likely missed is that the condition reads the working dish of the map run and not the camp's or a stale one; checked by the unit tests on a map run with a dish, a map run with none, and `campView` with a camp dish (all pass). The second likely miss, the pick's group opening, was checked in the browser (below).

## Walk (`walkthrough.md`)

**What the change alters that the user sees:** the rule panel's condition pick (a new cell in Ciało), the action pick that opens after a condition of a dish or a rule below a number (the group Żywność), and the Wiedza/knowledge of the cook's meeting (not checked, see below). It also changes the simulation's reading of the condition in a map run and at the camp, which the user sees only through a rule that uses it (not walked in the browser).

**Where checked:** the game run locally (`npm run local`, headless Playwright CLI, Chromium) at `https://127.0.0.1:<port>` of that start (port 61156 for this run); one account made through the login card with the made-up address `agent11@example.test`. The state was composed by a copy of `.claude/skills/loop2-play/compose-state.mjs` with one added step: `discover` of the cook's meeting, as `meetings()` in `src/browser/sim/revealing-events.ts` reads it (an `explore` finished with a tile of the cook's figure revealed). The composed document (`composed-state.json`, with `compose-dish.mjs`) holds the condition `dishBelow`, the two dishes (`berrySoup`, `mossBrew`), the lantern and the archetype `cook`. It was sent by the ordinary `PUT /api/saved-game` (answer `200 {"revision":1}`).

**Plan of cases and verdicts:**

| Case | By what | Verdict |
|---|---|---|
| 1. The pick of a condition in a map run's rule shows the group Ciało with „Działanie potrawy” after „Miejsce wyposażenia” (and before any later cell). | Rule editor in the map run, group chip „Ciało” | Passed: the group lists Temperatura, Sytość, Zdrowie, Miejsce wyposażenia, Działanie potrawy (Energia natury is not yet known to this character, so it is not listed; the Understanding holds it only after the first lit fire). |
| 2. Choosing „Działanie potrawy” gives „poniżej 1 min” (the first direction and value). | Same editor | Passed: `Działanie potrawy poniżej 1 min`, the spinbutton shows 1. |
| 3. „poniżej” opens the group Żywność when the action is picked; the action itself stays Eksploruj. | Click the action row „Czynność: Eksploruj” | Passed: group Żywność pressed; Zjedz listed; Ugotuj and Ugotuj garnek greyed with „robi to kucharz” (the agent is a mage, D-289). The action was not rewritten. |
| 4. „co najmniej” suggests nothing after that: the action and the group stay as they stood. | Switch direction to „co najmniej” and open the action pick again | Passed in its literal form: the action stays Eksploruj and the pick shows the Żywność group left by the „poniżej” step. The case cannot be isolated in the UI: the cell is always picked in „poniżej” first (D-306), so the group from that step remains (D-988 "leave the group as it stands"). Also covered by the data test of the suggestion table. |
| 5. „Zapas” of a dish opens Żywność: stock condition set to „Zupa jagodowa” poniżej 8. | Condition pick: Plecak → Zapas → item „Zupa jagodowa” | Passed: the rule text changes to `Zapas poniżej 8 szt. · Zupa jagodowa`; the action stays `Zbierz — Patyk` (the suggestion from the stick was in place; the dish takes no written action, D-988); clicking the action row opens group Żywność. |
| 6. The camp program's condition pick does not offer „Działanie potrawy” (it is not in the camp's closed list until slice 15). | Programs → new camp program → rule → condition group Ciało | Passed: only „Sytość” is listed in Ciało (the camp list). |
| 7. The condition reads the minutes of the working dish in a map run and 0 where none works, and the camp view passes the camp's dish. | Unit tests `tests/sim/dish-condition.test.mjs` (sim functions, not the browser) | Passed at the unit level. Not walked in the browser: no dish could enter the backpack of the composed state, so no „Zjedz” of a dish was run in a map run. |
| 8. Side observation | Page | The knowledge page link „Wiedza” did not open in one attempt (the click came while a tutorial was open); not investigated, no bearing on the task. The tutorial windows („Samouczek”, „Jak myśli Agent”, the cook's notice) had to be dismissed to reach the editor; that is the existing first-run behaviour. |

**What I did not check, and why:**
- The reading of the minutes in a running map run after eating a dish (case 7 in browser): the composed state gives no dish in the backpack and I did not compose one; the unit test covers the reading.
- The `co najmniej`-alone case (case 4) as a fresh rule: not reachable through the UI (the cell starts in „poniżej”).
- The Gotowanie tree, the cooking itself and the camp's dish: those belong to slices 10, 15 and 20.
- The full map-run flow of the new condition under the pace (minutes passing): not run.
- Pick cells in the phone layout (360 px): not checked; the slice does not change the layout.

**Requirements left to a later slice:** the camp program may hold the condition (slice 15); the tests of the pick and the register (slice 12 and slice 20); the view tests named in the plan.

**Errors outside the task's scope:** 71 failing tests in `tests/sim` on the base (above), with the version message; not diagnosed; the rest of the view failures listed above exist on the base too.

## Other places that state what changed

Search of the product for lists that state the condition kinds or the groups, outside my *Change*:
- `tests/view/item-at-least-editor.test.mjs:205` quotes D-290's group list ("Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia …") in a comment; not changed (view slice 20 owns it).
- `tests/view/gear-editor.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/program-editor.test.mjs` and `tests/view/action-suggestion.test.mjs`: list the conditions of the pick; left failing per the plan (slice 20).
- `tests/sim/former-names.test.mjs`: the register; left failing per the plan (slice 12).
- `tests/sim/carried-*.test.mjs` and `tests/sim/carried-document-*.mjs`: fixtures of old versions that list the kinds of their version; not changed (they are records of earlier versions).
- `src/browser/sim/data/camp-programs.ts` `CAMP_CONDITIONS`: no entry for `dishBelow` (it is `Partial`); correct until slice 15, not changed.
- Foundation: `foundations/decisions.md` D-290 and D-376 state the lists; they are foundation entries and not edited by this slice.

Searches not found or unclear: none in the repository searches above.

**Unread material:** none of the named passages unread. `foundations/decisions.md` D-988 was read whole; D-289 read whole, D-290 whole, D-376 whole, D-1017 whole. `tests/sim/data.test.mjs` read in the ranges the dispatch gives (1106-1350, 2864-2959) plus the `ROWS` table around 2557 and the cook row near 2855, which the dispatch did not name but the row is in its range.

**Working copies:** `.playwright-cli/` (the composed state, the send script, the composer copy and the browser's snapshots and console logs) removed; the composed state and the composer copy kept in `reports/executor-11-evidence/`. The local game was stopped with `npm run local:stop` ("Local starts stopped: 1"); its database `.runs/local-start/...` stays until the next start (it is under the ignored `.runs/`). `.runs/executor-11/` holds the run logs and copies of the test file while the base run was made; the patches were removed. The worktree is clean after the commit.

**Choices made:**
- The `Zapas` item of a dish: opens Żywność before the recipe groups, as the plan asks, by putting `{holds:"dish", group:"food"}` first in the `opens` list of the plain direction. Cost if wrong: none seen; the `holds` rows read in order.
- `campView` passes `camp.dish` into the view; the `RunView` type gains `"dish"` in its `Pick` (the view was otherwise missing the field the condition reads). Cost if wrong: the camp program could read a dish it should not, but no camp program holds the condition before slice 15.
- The description text of the condition is one sentence without any number other than the zero spelled out as a word.
- `dishBelow` is placed in the `CONDITIONS` object right after `emptyPlace`, which gives the data order the plan asks.

**Problems as observed, with evidence:**
- 71 failing `tests/sim` tests on the base (`base-sim-all.txt`), with the message `reason: 'version'` in several; the root cause is not verified (guess: the saved-game fixtures still at an older version than `SAVED_GAME_VERSION = 40`).
- `tests/view` has five failing tests on the base (`base-view.txt`).
