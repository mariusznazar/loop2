# Executor report — slice 22 of the task katalog-przedmiotow

## Status

`done with concerns`. The slice is made and its checks pass. The concerns: one file outside my *Change* was changed (`tests/sim/data.test.mjs`), the number of the cap is my choice, four decision *Verification* texts now state the old thing, and the explanation of the temperature cell still gives the fall of a bare body.

## Commits and files

- `2cdc9be2e299054c4a01454c6d99ffed76ab430a` on `task/katalog-przedmiotow`, base `6c101f07`.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/worn.ts` (new) | 66 | 0 |
| `src/browser/sim/body.ts` | 40 | 15 |
| `src/browser/sim/run.ts` | 25 | 11 |
| `src/browser/sim/data/balance.ts` | 5 | 0 |
| `tests/sim/clothing.test.mjs` (new) | 400 | 0 |
| `stryker.config.json` | 1 | 0 |
| `tests/sim/data.test.mjs` (outside the *Change*) | 5 | 1 |

What was made:

- `worn.ts` holds `wornInsulation` (the percents of the worn clothing, added, up to the cap), `insulatedCooling` (cooling times (100 − sum) / 100), `wornMinute` (each worn piece of clothing one minute more worn, broken out of its slot at its minutes) and `nothingWorn`.
- `bodyMinute` takes the insulation percent as a fifth argument, 0 by default, and keeps the cooling at six decimal places. `minutesUntilChilled` takes what is worn, nothing by default, so the card of a map stays as it was. `needNotes` passes the character.
- `minuteBeforePick` cools with the clothing worn, then wears it, before the ending action lands; the death, the non-finishing and the finishing paths all carry the worn character.
- `BALANCE.body.insulationCap` is 70.

## Checks

Test written first, before any product code:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/clothing.test.mjs` (first run) | 1 | 2 pass, 15 fail, every failure an assertion. The „Załóż” case of this run was wrong in the test itself (it put a cap on a head holding a cap, which the game refuses as „już założone”); I changed it to a leather tunic over a fibre tunic, formatted the file with `prettier --write` and ran again, still before the code. |
| `npm test -- tests/sim/clothing.test.mjs` (second run, before the code) | 1 | 2 pass, 15 fail, every failure an assertion for the expected reason. The 2 that pass hold behaviour the code already had: a carried piece and a held shield insulate nothing, and a warm map reads not cooling. |
| `npm test -- tests/sim/clothing.test.mjs` (after the code, and again after the last edit) | 0 | 17 of 17 |

The slice's *Checks*:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/body.test.mjs` (again after the last edit) | 0 | 39 of 39 |
| `npm test -- tests/sim/otulina.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/sim/map-card.test.mjs` | 0 | 11 of 11 |
| `npm test -- tests/sim/catch-up.test.mjs` | 0 | 35 of 35 |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 | 5 of 5 |
| `npm test -- tests/invariants/test_minute_span_split.py` | 0 | 9 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` (again after the last edit) | 0 | 2 tests OK |
| `npm test -- tests/quality/test_mutation_test_selection.py` (again after the last edit) | 0 | 1 test OK |
| `python -B .the-way/elements/common/foundation_check.py` (again after the last edit) | 0 | 0 errors |

The last edit after the runs not marked „again” rewrapped one doc comment in `body.ts` and changed no code.

Tests of the code touched, beyond the *Checks*:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/data.test.mjs`, after the code, before its change | 1 | 62 of 63; „the body starts at its caps, with the rates and thresholds of D-387” fails on the new key `insulationCap`. It writes out the base's `BALANCE.body` whole, so the failure is this slice's. |
| `npm test -- tests/sim/data.test.mjs`, after its change (and again after the last edit) | 0 | 63 of 63 |
| `node --test tests/sim/<file>.test.mjs` for `rules`, `purity`, `catalog-wearables`, `saved-game-pieces`, `loop`, `judging`, `pieces-run`, `pieces-transfer`, `weapon-wear-runs`, `streak`, `death`, `time`, `encounters` | 0 each | 6, 3, 10, 19, 46, 20, 11, 9, 9, 19, 33, 19, 29 passed, none failed |
| `node --test tests/view/<file>.test.mjs` for `body-row`, `body-row-cells`, `body-row-otulina` | 0 each | 27, 9, 7 passed, none failed |
| `npm test -- tests/invariants/test_simulation_inputs.py`, `test_simulation_isolation.py`, `test_content_identifiers.py` | 0 each | 2, 5, 5 tests OK |
| `npx prettier --check` on every changed TypeScript and JavaScript file | 0 | all formatted |
| `npx eslint` on the changed source and test files (last run on `body.ts`, `worn.ts`, `run.ts`) | 0 | no report |

### Tests that fail, with their result on the base

The base is `6c101f07`, checked out in a working copy and compiled there with `tsc -p tsconfig.browser.json`; each file was run with `node --test`. For all six files the failing names and the failure details are identical on the base and on my change (paths, timings and stack lines left out of the comparison). None is this slice's.

| File | Base (exit, pass/fail) | Change (exit, pass/fail) | Failing case |
|---|---|---|---|
| `tests/sim/gear-state.test.mjs` | 1, 11/1 | 1, 11/1 | „the stick and the club fit the main hand and the bandage each pocket, and nothing fits the other slots, …” |
| `tests/sim/gear-wear.test.mjs` | 1, 15/1 | 1, 15/1 | „the targets of „Załóż” are the items whose row names a place of the gear, …” |
| `tests/sim/gear-combat-wear.test.mjs` | 1, 9/1 | 1, 9/1 | „the map run takes the gear and the backpack the turns of „Załóż” left, when the turns resolve” |
| `tests/sim/combat.test.mjs` | 1, 18/2 | 1, 18/2 | „a weapon laid on the data is a target of the strike …” and „the program check accepts the strike with a weapon of the data …” |
| `tests/sim/pressure.test.mjs` | 1, 15/1 | 1, 15/1 | „the targets of „Ucisk” are the items the data give a healing: …” |
| `tests/sim/actions.test.mjs` | 1, 34/1 | 1, 34/1 | „the targets of „Napraw” are the items whose row carries the mark of repair: …” |

Not run: the full gate (`npm test` with no file), as the handoff and the method give; the mutation tool (the reviewer's); the instruction-files check (not in the slice's *Checks*, no instruction file changed).

## Own-work check

- **Requirement most likely not met:** „the wear lasts at the piece between map runs, in the chest and the backpack too” on the paths my tests do not take: a completion of an earning loop's map run, a completion of a manual map run, and a worn cap that the trip plan takes into the backpack (my tests end map runs with „Zakończ” and „Zatrzymaj” only).
- **Check:** a one-time script on the built simulation: a character wearing a cap worn 100 minutes, a second cap worn 7 minutes in the chest, a trip plan that takes and brings one cap; 10 minutes, then a completion in minute 11, once in an earning loop followed by `endLoopRun` and once in a manual map run (`node .runs/executor-22/probe.mjs`, exit 0).
- **Shown:** earning loop: completed; run number 2; head wear of the next run 111 and of the character 111; the next run's backpack holds the cap worn 7; the chest is empty. Manual: completed; the character's head wear 111; the chest's cap still worn 7. As required.

## Walk

The change alters behaviour a user sees (the temperature, the note under it, a piece of clothing that breaks), so I walked it. Where: Windows 11, `npm run local` at `https://127.0.0.1:64598`, Playwright CLI 0.1.22 in its own session `k22`, the browser it opens by default, page area 1280 × 720. State: composed with the simulation's functions and sent by `PUT /api/saved-game` (200) to a made-up account: one character in a fibre cap (insulation 10, 5 of its 480 minutes left) and fibre leggings (insulation 15, unworn), sent to Las.

| Case | By what | Verdict |
|---|---|---|
| The note under temperature at minute 0 counts both pieces and the cap's 5 minutes: 98 (a bare body: 83) | screen of the map run, paused | pass: „37,0 °C”, „bez ognia 98 min” |
| After minute 5 the cap is gone, the leggings alone slow the cooling | screen and `GET /api/saved-game` at minute 12 | pass: temperature 36.7672 (37 − 5 × 0.018 − 7 × 0.0204), note „bez ognia 86 min”, head empty in the map run, leggings wear 12 |
| The break leaves no entry of the chronicle | „Kronika” of the map run at minute 12 | pass: „Nic tu jeszcze nie ma.” |
| After „Zakończ” the character has the broken cap gone and the worn leggings | screen Postać and `GET /api/saved-game` | pass: tile „Głowa” empty, tile „Nogi: nogawice z włókna”, saved wear 12, chest empty |
| The card of Las, with a clothed character, counts a body with no clothing | screen Mapy | pass: „bez ognia 83 min”, „83 min — otoczenie 25 °C” |
| The next map run starts with the leggings' wear | second map run on Las, saved game at minute 5 | pass: wear 17, temperature 36.898, note „bez ognia 93 min” |
| side observation | screens and console on the way | The explanation of the temperature cell says „temperatura spada tu o 0,024 °C na minutę” for the clothed character (left to a later slice, below). The tile „Nogi” shows no wear (later slice). The console showed only the 401 of the account request before sign-in and the 404 of the favicon, both expected. |

- **What I did not check:** an earning loop in the browser (held by two cases of the new test and the probe); combat minutes and a death in clothing in the browser (held by cases of the new test); the phone layout (no layout changed); Otulina or a fire together with clothing in the browser; putting clothing on from the chest by the screen Postać (its words for clothing belong to a later slice); other maps.
- **Fell wrong and corrected:** nothing in the running game.
- **Left to later slices:** task point 7's „Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi”; the numbers of worn clothing in the pick of a slot and the wear on the slot tiles of the screen Postać; the shield (slice 23).
- **Errors outside the task's scope:** none seen.
- **Screenshot (`ui_check.md`):** I looked at one screenshot of the screen Postać after the map run. It is not shown: the place D-418 settles is a repository that is reached by a push, and my handoff forbids pushing. No screenshot is kept.

## Other places that state what changed

Searched: `clothing|insulation|cooling|cools` in `src/`, in `foundations/decisions.md` by entry, and `clothing|insulation|cooling|odzież|wychładz|stygn` in `guidelines/` and the glossary; `bodyMinute|minutesUntilChilled|needNotes|cooling` in `src/`, `tests/`, `balance/` and `scripts/`; „no test holds yet” in the decision log; `BALANCE` in the tests.

Changed in my *Change*: the doc comments of `bodyMinute`, `minutesUntilChilled` and `needNotes` (`src/browser/sim/body.ts`) and of `minuteBeforePick` (`src/browser/sim/run.ts`); the list of `stryker.config.json`.

Changed outside my *Change* (not sent back to it by the orchestrator; changed as a test of behaviour the requirement changes, method section 2):

- `tests/sim/data.test.mjs:796-807`, „the body starts at its caps, with the rates and thresholds of D-387”: it compared `BALANCE.body` whole. Cause: D-58 (Foundation entries row 16) puts „a cap in the body's data”. The case now drops `insulationCap` from a copy and compares the same D-387 literal as before, so every other key, an extra one included, still fails it; the free number of the cap is pinned nowhere.

Only named, outside my *Change*:

- `foundations/decisions.md:6463-6468`, D-58 *Verification*: „For worn clothing, which no test holds yet” and its pair — `tests/sim/clothing.test.mjs` now holds the sum, the cap, the share of the cooling and the carried piece.
- `foundations/decisions.md:13805-13812`, D-478 *Verification*: „For the cooling of the body in worn clothing … which no test holds yet” — the cooling is now held; the shield's part stays unheld.
- `foundations/decisions.md:13636-13643`, D-481 *Verification*: names no `tests:` — tests now hold the clothing's minute in each minute outside combat, on a warm map too, none in an encounter, the break in its last minute with no event, and the wear lasting through manual map runs, into the chest and through an earning loop; the shield's part is slice 23's.
- `foundations/decisions.md:13697-13700`, D-471 *Verification*: „For the counting of the minutes a piece of clothing is worn … in a map run, and their staying with the piece as it moves, which no test holds yet” — now held for clothing; the shield's blows stay unheld.
- `foundations/decisions.md:11764-11782`, D-337 *Verification*: its `tests:` clause does not say that {n} counts with the clothing worn and its breaking, which two cases now hold.
- `foundations/decisions.md:11145` and `11150-11151`, D-333 and its *Verification*: the minutes without fire are those of a body „with no warmth”; the card counts a body with no clothing either, which the entry does not say.
- `src/browser/view/body-row.ts:265` onward, `bodyExplanation`: counts the cooling by a formula of its own from the map alone and so states 0,024 °C a minute for a clothed character on Las (seen in the walk). Left to a later slice.
- `src/browser/view/body-row.ts:176-179`, `temperatureFrame`: asks `bodyMinute(run.body, 0, map)`, a bare body, „as the body's own step reads it”. Its answer is the same while the cap is below 100; the comment is now loose.
- `src/browser/sim/map-card.ts:4-8`: the comment says „with no warmth”; still true, and the body is also bare.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The cap is 70 percent. No source gives a number. | 75, the most today's rows can draw together (cap 13, fur tunic 45, leggings 17), so the cap would never bind; 60, the centres of the cap, the fur tunic and the leggings, which would swallow what a better maker adds. | One number of the data. |
| The cap is `BALANCE.body.insulationCap`. | A key outside `BALANCE.body`, which would have left `data.test.mjs` as it was but put the cap outside „the body's data”. | The one case of `data.test.mjs` and the place of one number. |
| The note's count wears the clothing minute by minute, so a piece that breaks on the way counts only for its minutes left (85, not 111, in the test's case). | Counting with the clothing as it stands, which overstates „the whole game minutes … left until the character starts to be chilled” (D-337). | One line of `minutesUntilChilled` and one test. |
| In a minute the body cools with what is worn and then the clothing wears, so a piece insulates through the minute that breaks it; the wear comes before the ending action lands, so the piece „Załóż” takes off bears the minute and the one put on does not; the minute of a death wears too. | Wearing first, or after the action lands. | The order of two lines and their cases. |
| Worn clothing is every piece in a slot of the gear whose kind's row carries `clothing`; by the rows' places and the load's refusal that is Głowa, Tułów and Nogi alone. | A literal list of the three slots in `worn.ts`. | A later row of clothing for another place counts as worn. |
| `bodyMinute` takes the percent, `minutesUntilChilled` takes what is worn; the break reuses `wornOnce` of `wear.ts`. | `bodyMinute` taking the gear. | A signature. |
| The test of the cap reads the cap from the data and builds pieces of 50 percent past it. | Writing 70 into the expectation, which would pin a number no requirement gives. | None known. |

Adaptation: `tests/sim/data.test.mjs` added to the files changed (above). One staging before the checks used `git add -u`; only my own files stood changed, and the commit holds the seven files listed.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`; `.the-way/elements/decisions/template.md`, the passage on the line `decision:` and *Verification* — the method and the form of a test's line.
- D-71 (`foundations/decisions.md:5799-5812`) — the order of a game minute; D-425 (`854-885`) — the thresholds of size; D-471 (`13690-13705`) — the wear that counts at the piece, quoted by a test; D-450 (its first lines, from `12068`) — the explanation of the cell; D-417, and `.claude/skills/loop2-play/SKILL.md` with `compose-state.mjs` — the way to the running game; passages of D-372, D-469 and D-479 met in the search.
- Product code: `src/browser/sim/pieces.ts`, `gear.ts`, `wear.ts`, `data/gear.ts` (whole), parts of `types.ts`, `data/items.ts`, `program.ts` (`equipped`), `loop.ts`, `map-card.ts`, `view/body-row.ts` — what to call and what reads the change.
- Tests: parts of `catalog-wearables`, `catalog-loot-weapons`, `piece-wear`, `pieces-transfer`, `loop`, `body`, `otulina`, `map-card`, `data`, and `program-fixture.mjs`, `understanding-fixture.mjs`, `test_simulation_inputs.py`, `test_mutation_test_selection.py`, `eslint-size-rules.mjs` — fixtures, patterns and what would count the new module.

## Working copies

All stood under `the task's worktree`:

- `.runs/executor-22/` — logs, `probe.mjs`, `compose.mjs`, the composed state, the send script, the screenshot, and `base/`, a worktree of `6c101f07`. The worktree was removed with `git worktree remove --force` and pruned, then the directory. Removed.
- `.playwright-cli/` — the browser tool's own files of session `k22`. Removed; the session was closed.
- The local start was ended with `npm run local:stop`; its database directory `.runs/local-start/44964-64598-89a5b68bfd4a165f/` is a file the product's own tool makes and stays, as its skill says.

## Unread material

`tests/sim/data.test.mjs`, a file I changed, was not read whole before the change: I read about lines 780–830 and the matches of a search for `BALANCE`. Nothing else the dispatch names was read in part.

## Searches not found or unclear

- The number of the cap on the insulation: looked for in the slice's section, Foundation entries rows 9, 16 and 17, D-58, D-387, D-481 and the task passages given; none gives it.
- The slice's *Change* and *Checks* leave out `tests/sim/data.test.mjs`, which writes out `BALANCE.body` whole and so fails at the new number the *Goal* asks for.
- Which slice makes the explanation of the temperature cell give the fall of a clothed body: the task passage on line 46 asks for it, and my section's *Goal* neither leaves it to a slice nor takes it.
