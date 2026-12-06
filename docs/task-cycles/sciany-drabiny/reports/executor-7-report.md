# Report — executor of Slice 7 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** the saved game is of version 19 and its tests pass (67 of 67). The load needed one new refusal, a map run whose counted backpack stands above its height, which it did not check before. `tests/sim/team.test.mjs` fails one case on the base and on the head alike.

## Commits and files

On `task/sciany-drabiny`, base `d162ce56`, head `0937a5fc`, no push, worktree clean.

- `6bcc5d70` test: the saved game's tests expect version 19 (failing until the next commit)
- `d13b70af` feat: version 19 and the refusal of a map run's backpack above its height
- `0937a5fc` docs: the two rows of the table of trust boundaries

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game.test.mjs` | 305 | 68 |
| `src/browser/sim/saved-game.ts` | 10 | 8 |
| `guidelines/testing.md` | 2 | 2 |

`src/browser/sim/previous-programs.ts` is not changed.

## What changed

- `saved-game.ts`: `SAVED_GAME_VERSION = 19` with its sentence in the comment; in `plainMapRun`, `backpackCount(carriedCounts) > height` refuses as `shape`, for the manual map run and an earning loop's. The slot `back`, the item `hideCarrier` and the key `drop` needed no code: the load reads them from the data.
- The test: the document of version 18 and its headquarters document are kept and refused as version in „the document of version 18 is refused as version, whatever its game holds”; the document of version 19 holds `hideCarrier` on „Plecy” of Ala, of her map run and of her combat result's gear, one in the chest, a run's backpack of 18 pieces and 3 minutes of `drop`; a new case reads those back; crafted entries for the slot and the height; edges that load at 20 and 15; the sweep of hostile values asserts as a precondition that it reaches the new places; the quotation of D-456 holds the nine slots, with the sentence of D-456 on the hide carrier and the sentence of D-64 on the height beside it.

## Checks

The slice's *Checks*:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs`, base, before any edit | 1 | 36 pass, 29 fail |
| same, tests written, code unchanged | 1 | 27 pass, 40 fail; the current-version case `18 !== 19`; „the document of version 18 is refused as version…” got `shape` for `version` |
| same, version risen, no new refusal | 1 | 66 pass, 1 fail: the crafted case at „the map run's backpack of 21 pieces, above its height…”, which loaded |
| same, with the refusal, and again on the final files | 0 | 67 pass, 0 fail |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` (twice) | 0 | 5 pass |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | 4 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` (before the commits and on the head) | 1 | 9 errors, all quotations left to other slices: `progression.test.mjs:577`, `:604` (D-468), `data.test.mjs:460` (D-438), `pieces-transfer.test.mjs:466` (D-439), `end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158` (D-188). The error at `saved-game.test.mjs` (D-456) is gone |
| `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the two code files | 0, 0 | |

The save-version cases written first are seen failing in the second and third rows and passing in the fourth.

Other tests the change reaches (one `npm run build`, then `node scripts/test-node-file.mjs <file>`):

- exit 0: `tests/sim/` `catch-up`, `content-revision`, `death`, `discovery`, `judging-record`, `loop-record`, `loop`, `pressure`, `program-list`, `saved-game-spells-cast`, `weapon-wear`, `drop`, `trip`, `gather`, `loot`; `tests/view/` `account-screen`, `combat-line-spells`, `end-question`, `end-window-game`, `game-saver`, `judging-cache-page`, `login-card-focus`, `owner-panel`, `previous-save`, `scene-picture`, `trip`, `uncaught-failure`; `tests/account-api`.
- `tests/sim/team.test.mjs`: exit 1, 26 pass, 1 fail („a created character joins the end of the team's list…”: its hand-written gear lacks `back`). Base `d162ce56`, `npm test -- tests/sim/team.test.mjs`: exit 1, 26 and 1, the same case. Not a failure of this slice; not repaired, outside my *Change*.
- Announced as left failing (Slice 8): `saved-game-pieces` exit 1 (17/6), `saved-game-spells` exit 1 (14/2), `pieces-run` exit 1 (5/6), `pieces-transfer` exit 1 (4/5), `previous-programs` exit 1 (36/1). With the new refusal switched off in the built file the same case names fail in each of the five, so none of these failures comes from it.
- A measure of the new refusal for Slice 8: on a working copy of `69be2447` (version 18, before Slices 5 and 6) with the same refusal added to that code, exit 0 for `saved-game-pieces` 23/0, `saved-game-spells` 16/0, `pieces-run` 11/0, `pieces-transfer` 9/0, `previous-programs` 37/0, `saved-game-suppression` 5/0. `saved-game` there exits 1 (38/27) and measures nothing; that its cause is Slice 4's `drop` key is a guess.

Not run: the full gate, by the handoff. No check ran longer than 15 minutes.

## Own-work check

**Requirements judged most likely unmet:** (a) a crafted case is refused by another check than the one its name gives, so a missed refusal at the boundary would pass unseen; (b) D-386, the new refusal discards a state the game's own functions make.

**(a)** `node .runs/task-cycles/sciany-drabiny/reports/executor-7-probe-masks.mjs` (after `npm run build`), exit 0: each of four checks of the load is switched off in a copy of the built file and the crafted entries that then load are listed. `executor-7-probe-masks.log` holds the final run.
- First run: „a combat result whose backpack holds 16 pieces, over the carrying capacity” did not load without the combat result's check. Its backpack counted no club beside the one club piece of the result, so the piece count refused it, as since the pieces came in. I gave it one club in place of one fiber; on the rerun it loads without the check, so it now holds it.
- Final run: without the counted-backpack check 4 entries load; without the combat result's check 3; without the entered-with check 4; without `fitsSlot` in `gear()` 17 of the slot, among them every „in a pocket” and „on the head” entry. The three entries of another item on „Plecy” at the map run's gear stay refused by the height (that backpack holds 18); the other three gears hold them. `testing.md` says so.

**(b)** `node .runs/task-cycles/sciany-drabiny/reports/executor-7-probe-play.mjs`, exit 0: 150 map runs on Las — głębiej played minute by minute, half starting with the item worn, tiles stocked and the body set back each minute; 75000 states saved and loaded, 31942 with a full backpack, 217 attacks beaten, 75 runs putting the item on mid-run. Two earlier runs of it exited 1, both faults of the probe: it saved an unsettled death (`shape` at seed 0, minute 218; D-221), then it never filled a backpack nor met a fight (its reach assertion). By the code too: gathering and loot stop at the height, „Wytwórz” uses at least one piece, „Załóż” moves no more in than out, and nothing empties a run's „Plecy”.

**Slice 6's probe:** `node .runs/task-cycles/sciany-drabiny/reports/executor-6-probe-load.mjs` now exits 1 at „15 pieces bare”: that state it builds holds 15 berries and 15 clubs, 30 counted pieces, which the new refusal rightly refuses. A copy with the berries at 0 (made in my directory, the original untouched) exits 0, „13 load verdicts as expected”.

## Walk through the running product

The slice alters what a player sees: which saves load. It alters no screen, so no screenshot. Windows 11, Chromium through `playwright-cli` 0.1.22 (session `exec7`), `npm run local` at `https://127.0.0.1:53353`, one made-up account at `example.test`. Documents from `reports/executor-7-walk-compose.mjs`, sent by the ordinary save request. The document of version 18 was composed by this build with the new keys stripped, not written by an older build.

| Case | By what | Verdict |
|---|---|---|
| A save of version 18 is discarded as another version and a new game saved | `PUT` to a new account, reload, `GET /api/saved-game` | pass: „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.”; the server holds version 19 |
| The programs of that previous save, now of an earlier version, are pulled (D-401) | `account-previous-save grant`, „Wciągnij programy z poprzedniego zapisu” | pass: „Wciągnięto 1 program.”, „Jagody z wersji 18” appended, saved as 19 |
| A save of version 19 with „nosidło ze skóry” on „Plecy” and 20 pieces loads whole | `PUT`, reload, the run's screen | pass: minute 0 paused, „Plecak 20/20: jagoda 19, mech 1” |
| The page's own save after „Wyrzuć” loads back | „Wznów”, reload, `GET` | pass: „Plecak 19/20: jagoda 19”; version 19, `gear.back` `hideCarrier`, `minutesByAction.drop` 1, minute 5 paused, no discard sentence; console 0 messages |
| A save with 21 pieces under a height of 20 is refused as damaged | `PUT`, reload | pass: „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.”; a new game of version 19, no run, no character; console 0 messages |
| side observation | — | nothing noticed |

**What I did not check:** the phone layout, touch and motion (no screen altered); an earning loop, a death and „Restart” in the browser (the tests and probe (b) cover their loads, probe (b) the manual run only); a save written by the build of `main`; the test server.

**Requirements left to later slices:** the slice's *Goal* leaves no walk. It leaves five test files to Slice 8.

**Errors outside the task's scope:** none seen in the product. In the tests, see "Problems observed".

## Other places that state what changed

Searched, outside `.the-way`, `dist`, `node_modules` and `.runs`: `SAVED_GAME_VERSION|version 18|wersj(a|i|ę) 18|version: 18|od 1 do 18`, `eight slots|eight tiles|osiem miejsc|ośmiu miejsc`, and the foundation's *Verification* lines saying no test holds a part about „Plecy” or the raised height.

Changed, all in my *Change*: the version and its comment and the comment of `plainMapRun` in `saved-game.ts`; in `saved-game.test.mjs` the header comment, the comments of `EMPTY_GEAR`, `NO_GEAR_PIECES`, `withHints`, the documents of versions 17 and 18, the comments over the entered-with and combat-result entries, the quotation of D-456; in `guidelines/testing.md` the rows of `saved-game.ts` and `previous-programs.ts`.

Named only, all outside my *Change*:
- Version 18 as the current one: `tests/sim/previous-programs.test.mjs:286`, `:298-304`; `tests/sim/saved-game-pieces.test.mjs:275-279`; `tests/sim/saved-game-spells.test.mjs:223-226`, `:590` (Slice 8).
- Eight slots or tiles: `src/browser/view/character-gear.tsx:4`; `tests/sim/actions.test.mjs:506`, `gear-combat-wear.test.mjs:36`, `gear-combat.test.mjs:24`, `gear-transfer.test.mjs:48`, `gear-wear.test.mjs:56`, `piece-wear.test.mjs:31`, `pieces-run.test.mjs:46`, `pressure.test.mjs:51`, `saved-game-pieces.test.mjs:51`, `weapon-wear-runs.test.mjs:60`, `:72`, `weapon-wear.test.mjs:47`; `tests/view/character-gear.test.mjs:1`, `:166`.
- `foundations/decisions.md` *Verification*: D-64 (`:6901`) says no invariant and no test holds the height raised by the item, and D-456 (`:13690`) that no test holds the slot „Plecy” and its item; the load's part of both is now held by `saved-game.test.mjs`. D-479 (`:8040`), D-188 (`:9516`) and D-455 (`:13669`) also name „Plecy” as unheld; I saw those three only as search fragments and do not judge them.
- `guidelines/coding-saved-game.md`, "Wczytanie sprawdza też wobec danych": its list does not name the backpack's height, neither the three checks of Slice 6 nor the new one.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The load refuses a map run whose counted backpack is above its height (the *Goal*: „a run's backpack above its height”; D-64). Review 6 had noted this missing check as outside Slice 6 | reading the phrase as the checks that already stood (pieces list, combat result), leaving 100 counted sticks loadable | lowering `carries.pieces` in the data after release discards saves of wearers holding more, with no version rise, as the entered-with, pieces and combat-result checks already do. Slice 15's tuning stands before release |
| The document of version 19 is derived from that of version 18 by `inShapeOf19` plus six assignments | writing it out by hand | none seen; the sizes it asserts are literals |
| Its Understanding gains neither `drop` nor `hideCarrier` | adding them | the document is no state of play in that detail; the load compares neither, and two existing `slice(-n)` assertions would move |
| Existing entries and edges about the carrying capacity keep their numbers and take the item off the run first (`nothingOnBack`) | raising their numbers to the height of 20 | none seen; both heights have their own entries |

## Changed tests

Cause: the requirement adds a slot, an item and an action and raises the version and the height (D-206, D-456, D-479, D-484, D-64). No assertion is weakened. Changed cases marked `save-version` or standing on it: „a document of another version…” (18 added, 20 in place of 19), „the server's save of the current version…” (19; 18 refused), „a crafted document of the current version…” (new entries and quotations; the entry that writes a gear as a list of its slots gains a ninth element; the 16-piece entry repaired as in the own-work check), „a document at the edges of what the gear admits loads” (nine changed slots; four edges rebuilt on the nine-slot gear or a bare run; new edges), „the record loads back whole…” and „a record at the edges…” (`MINUTES_BY_ACTION_19`; new edges), „no value a document can hold…” (preconditions). New: the case of version 18 and the case reading back the new content.

## Problems observed

- In `saved-game.test.mjs` the entries „the game minutes by action with „Załóż” below 0”, „… „Załóż” fractional”, „… „Wytwórz” below 0” and „… „Opatrz” fractional” set `gather` to a value with which the counts do not sum to the game minute 212 (by arithmetic, on the base too: 222, 222, 222 and 217), so the sum refuses them whatever the checked count does. Not corrected: outside what this slice changes.
- `tests/sim/team.test.mjs` as under "Checks".
- Review 6's M-2 (the combat result's backpack checked against the run's height) is untouched, by the handoff.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts` and the test file read whole as files I change.
- The diff of Slices 4 and 6 for `data/items.ts`, `data/gear.ts`, `data/actions.ts`, `character.ts`; parts of `pieces.ts`, `loot.ts`, `run.ts`, searches of `src/browser/sim`: whether any function of the game can overfill a run's backpack.
- `reports/executor-6-report.md`, `review-6-report.md`, `executor-6-probe-load.mjs`, as the handoff allows. I also printed `reports/executor-6-compose.mjs`, which the handoff does not name, to build my walk's documents.
- `src/browser/AGENTS.md`; `tests/quality/eslint-size-rules.mjs`; `scripts/test-node-file.mjs`, `scripts/test.py` and `package.json` (searches): how to run several files after one build.
- `.claude/skills/loop2-play/SKILL.md` for the walk; searches of `src/browser/view/app.ts` and `src/server/account-previous-save.ts` for the sentences and the command.
- `foundations/decisions.md`, search fragments and headings for the *Verification* lines above.
- The computer's rule files `git.md` and `scripts.md`.

## Working copies

- `.runs/executor-7/` (logs, probes, composed documents): removed whole. Its `base/`, a worktree with `.the-way` at the pin and `npm ci`, first of `d162ce56`, then of `69be2447` with the refusal patched in: removed with `git worktree remove --force`, then `git worktree prune`. Its `masks/`: removed by the probe.
- `.playwright-cli/`: removed. Browser session closed, `npm run local:stop` ended the one start; `.runs/local-start/` stays, as the skill says.
- `dist/browser/sim/saved-game.js` was patched for one comparison and rebuilt.
- Kept beside this report: `executor-7-probe-masks.mjs` and `.log`, `executor-7-probe-play.mjs`, `executor-7-walk-compose.mjs`.

I put no file into the session's scratch directory or the system's temporary directory; the harness wrote the output file of my one background command in its own directory.

## Unread material

none

## Searches not found or unclear

- The *Goal* asks for „a run's backpack above its height” refused; the load had no such check on the counted backpack, and neither the *Goal* nor the handoff says a refusal has to be added.
- The *Goal* asks the quotation brought „to the words of row 8 of Foundation entries”; the row is a summary in English, so the quotation takes the sentence of D-456 itself.
- Which slice repairs `tests/sim/team.test.mjs` is not in the handoff.
