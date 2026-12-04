FAIL a7c0ecef45a01fb269c493d27c3b8ced162a03e2

# Review of the whole change, task pierwsze-narzedzie

- Range `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f..a7c0ecef45a01fb269c493d27c3b8ced162a03e2`, 21 commits; `git rev-parse HEAD` in the worktree is the head given. The worktree `the task's worktree` was left as it stood (`git status --short` empty).
- Counts: blocking 4 (Important), Minor 16 (of which out of scope 2), out of scope 2 findings and 4 lines of Declined to judge.

## Findings

### Critical

none

### Important

#### 1. A missed gathering with a toporek in a pocket adds no practice, and no test holds it

- **Place:** `src/browser/sim/run.ts:663-665` (`minuteBeforePick`): `if (gathered.character.backpack !== character.backpack) practice = practiced(practice, action.kind);`, written by slice 8 in place of `gathered.character !== character`.
- **What is wrong:** since slice 8 a gathering with a toporek changes the character even on a miss (the piece wears), so the old comparison of the character would add practice on every miss with a toporek. The change rightly compares the backpack instead, so that a gathering with a toporek grows what one without it grows (task, question 2, point 9; D-193 „An action ending in effect adds one practice”; D-66). No test holds this: put the old comparison back and every test of the toporek and of gathering still passes.
- **Why it matters:** the condition exists only because of this change, and the requirement it serves (question 2, point 9: „zbieranie z toporkiem rozwija to samo co zbieranie bez niego”) has no test. A later edit of this line, or of `finishGathering` returning a new backpack object on a miss, gives the character a practice point for every missed gathering with a toporek, and nothing in the gate turns red. The mutation section of `guidelines/testing.md` calls a surviving change of required behaviour „rzeczywista luka wymagająca asercji”.
- **Evidence:** in a worktree of the head (`.runs/review-whole/wt`), the line changed back to `if (gathered.character !== character)`, `node scripts/build.mjs`, then `node --test tests/sim/hatchet-gathering.test.mjs` (13 pass), `tests/sim/gather.test.mjs` (16 pass), `tests/sim/skills.test.mjs` (27 pass), all exit 0. The probe `reports/review-whole-probe-practice.mjs` (output `reports/review-whole-probe-practice.out`, run on the head) ends a „Zbierz — Patyk” on a tile with no stick: practice `{}` with and without a toporek; run on the changed worktree it gives `{"smallItemGathering":1}` with a toporek.
- **Fix:** one case in `tests/sim/hatchet-gathering.test.mjs`: a gathering with a toporek in a pocket that ends with no piece moved (a miss, or no stick on the tile) adds no practice, and one that moves a piece adds one, quoting D-193.
- **Slice:** 8, commit `d45b9573`.

Contradiction: no

#### 2. No test holds that the screen Postać puts a second toporek into another pocket, which row 18 asks of the Verification of D-458

- **Place:** `foundations/decisions.md`, D-458 *Verification* (the pair of examples „the player putting a second hatchet from the chest into another pocket on the screen Postać” / „the screen Postać refusing a second hatchet”); `src/browser/sim/gear.ts:188` (`putOnPiece`, unchanged); no test file.
- **What is wrong:** row 18 of *Settlements to record* sends the settlement to „sentences of D-458 and D-380 …, each with its *Verification* (a test of each refusal and of the second toporek put on at the screen Postać)”. The refusals have tests (`tests/sim/gear-wear.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/pressure.test.mjs`); the second toporek put on at the screen Postać has none. A search of `tests/` for `putOnPiece` with the toporek finds only the import in `tests/sim/saved-game-pieces.test.mjs`, used with clubs and sticks. The plan's slice 7 names the behaviour in its *Goal* („`putOnPiece` … unchanged”) but not among its *Tests*, so no slice wrote it, and D-458 keeps the pair of examples in place of the test the row asks for.
- **Why it matters:** half of row 18 — „Odmowa dotyczy samej czynności „Załóż”: na ekranie Postać gracz może włożyć drugi toporek ze skrzynki do innej kieszeni” — is the line the human drew between the new refusal and the screen; a later change that makes `putOnPiece` share the refusal of `equipRefusal` (an obvious „cleanup”) passes the gate.
- **Evidence:** the behaviour holds today: `reports/review-whole-probe-pockets.mjs` (output `reports/review-whole-probe-pockets.out`) puts two toporki from the chest into pockets 1 and 3 with `putOnPiece` (both accepted), sends the character to Las with a program that gathers sticks, and shows the toporek of pocket 1 wearing 27 → 29, breaking (one `pieceBroke`), and then the toporek of pocket 3 serving (wear 0 → 18). So the finding is the missing test, not the code.
- **Fix:** a case, in `tests/sim/gear-wear.test.mjs` or a test of `gear.ts`, in which `putOnPiece` puts a second toporek into another pocket while one pocket holds one, with the line `decision:` of D-458's sentence „This holds for the action alone …”; then the return step removes that pair of D-458.
- **Slice:** a gap of the plan (slice 7's *Tests*), commit range of slice 7 `29ba6cee..85668c2e`.

Contradiction: no

#### 3. No map run of the progression measurement holds a toporek, so the measurement the human chose the reference program for does not see the change

- **Place:** `tests/sim/reference-programs.mjs`, `slopeToporekKeeper` (its list „Zabierz”: `fiber 3`, `stick 8`, `berry 4`); the measurement of slice 12 (report `reports/executor-12-report.md`, section „Concern”).
- **What is wrong:** question 5 was answered a — one reference program that makes a toporek, puts it on and gathers sticks with it — against way b, whose cost the task states as „pomiar z pytania 4 nie widzi zmiany tego zadania, więc mapa, którą toporek ułatwia bardziej niż mapę, która ją otwiera, wchodzi niezauważona”. The program needs fibre for the rope; Zbocze lays none, and the stock the mode `progression` brings out for it (D-477) holds none, since no best program of the chain of Zbocze gathers fibre. In the measurement the program never makes a toporek: P30 solves 0 of 500 on Zbocze, and none of its map runs ends holding one. Every table of slice 12 equals the state before the task. So the outcome is the one way b was rejected for: the measurement of *To do* 14 cannot show a map losing its order (D-448) or its solving (D-438) through the toporek. The agreement test of slice 11 makes a toporek only because it hands the chest `{ fiber: 3, stick: 8, berry: 4 }` itself.
- **Why it matters:** the request would report „no map loses its order or its solving” as the result of a measurement that holds no toporek; the human chose 5 a to get that measurement. Fixing it is not mechanical (another take list, a fibre supply in the chain, or a measurement with `--gear` which D-438 and D-448 do not name), so it is the human's choice through the orchestrator, and it should not go to merge silently.
- **Evidence:** `reports/executor-12-probe-hatchet.mjs` and `.out` (stock chest `{"stick":39,"berry":21}`, „map runs that end holding a hatchet: 0”); `reports/executor-12-report.md` tables (P30 on Zbocze 0 %); `tests/balance/agreement.test.mjs`, the last case, chest given by the test.
- **Slice:** spans slice 11 (`15bca6f7`, the program and its list „Zabierz”) and slice 12 (no commit, the measurement).

Contradiction: no

#### 4. A toporek in the third pocket serves the gathering, and no test holds it

- **Place:** `src/browser/sim/tools.ts:33` (`toolPocket`): `for (let index = 1; index <= POCKETS; index += 1)`.
- **What is wrong:** the mutation tool's change of `<= POCKETS` into `< POCKETS` survives every test: with it a toporek in the third pocket neither shortens a gathering nor wears. The tests of the pocket order (`tests/sim/hatchet-gathering.test.mjs:142-161`) hold pockets 1 and 2 only.
- **Why it matters:** the third pocket is where a toporek most often lands: „Załóż — Toporek” puts it into the first empty pocket (D-458), and the task's own picture is two pockets left to bandages (*Context*; question 6.1); D-23 has „the next in that order serving … once it breaks”, and my probe shows the toporek of pocket 3 serving after that of pocket 1 broke. A break of this bound would leave a player with a toporek in the belt that does nothing, and the gate would stay green — a gap the mutation section of `guidelines/testing.md` asks an assertion for.
- **Evidence:** StrykerJS on `gathering.ts,tools.ts` (check table), survivor at `tools.ts:33:23`, kept in `reports/review-whole-stryker-survivors.txt`; `reports/review-whole-probe-pockets.out` (pocket 3 wear 0 → 18 after pocket 1 broke).
- **Fix:** one more case in `tests/sim/hatchet-gathering.test.mjs`: a toporek in pocket 3 alone, pockets 1 and 2 holding bandages or empty, shortens „Zbierz — Patyk” and takes its use.
- **Slice:** 8, commit `d45b9573`.

Contradiction: no

### Minor

Each is within the task unless it says otherwise.

1. `src/browser/sim/saved-game.ts:739-741` — the doc comment of `piece()` still says the wear is „the blows or the minutes it has borne”, while the function at the trust boundary checks a tool's wear in uses (D-471 „the blows, the minutes or the uses it has already borne”). The code is right (it reads the limit through `wearLimit`); the comment understates it. Finding 1 of review 2, still standing.
2. `src/browser/sim/pieces.ts:92-93` — the refusal of a tool row with no `serves` has no test; removing `(given[0] === "tool" && row.serves === undefined)` fails nothing (`serves` appears in `tests/sim/pieces.test.mjs` only in the fixture at :355 and a quotation at :365). It is the only guard of the plan's Choice 2 at run time. Finding 2 of review 2, still standing.
3. `src/browser/sim/wear.ts:125` — `wornOnce` says „The piece one unit more worn, a blow or a minute”, though since slice 8 it wears a toporek by a use too. Finding 4 of review 2 (its half on `gear-lines.ts` was fixed by slice 10).
4. `src/browser/sim/data/items.ts:520` — „The shortening and the uses of a piece are the centres of its draw, the club's (D-472, D-18).” reads as if 4 and 30 were the club's numbers; what is the club's is the widths and bonuses of the draw. Finding 5 of review 3, still standing.
5. `tests/sim/pieces.test.mjs:62` — the case name „… the club and the weapons, the clothing and the shield of the catalog are kept piece by piece” leaves out the tool its exact list now holds, and the comment at :82 „The hatchet, a tool, is kept piece by piece too (D-469, quoted above).” repeats the quotation two lines above it (`guidelines/testing.md`, „Where the expected value comes from”: a comment without information is not written). Finding 6 of review 3, still standing.
6. `tests/sim/catalog-loot-weapons.test.mjs:192` — the case „making the three weapons and repairing the spear grow the tree of making simple tools, as the club does” now also holds the making of the toporek (the fix of slice 3), and its name does not say so; named by the fix report of slice 3, not fixed.
7. `tests/sim/saved-game.test.mjs:1732` and `:2586` — „The document of version 15, the one before the current version 16” and „The document of version 15 is the one before the current version”: since slice 6 the version before the current one is 16. Finding M1 of review 6, still standing.
8. `tests/sim/saved-game.test.mjs:1899` — the comment says „a backpack or a chest holds every item of the data”; the load admits a chest with any subset of keys (`guidelines/coding-saved-game.md`, „Skrzynię czyta `chest`: … klucz z liczbą 0 dozwolony”). The same wording in `withCatalogItems` (:38-39) is older than this task and outside it. Finding M2 of review 6.
9. `guidelines/testing.md:176` — the row of `saved-game.ts` names the toporek's refusal case without the crafted values it holds, which its sibling cases list in brackets. Finding M3 of review 6, still standing.
10. `tests/sim/previous-programs.test.mjs:136` — the table test stands at 200 lines, the limit of D-425, after slice 6 added the row of version 17; the next raise of the version pushes it over. Below the threshold, so Minor (WAY-363). Finding M4 of review 6.
11. `src/browser/view/program-editor.ts` — 793 lines of code against the 800 of D-425 (787 before slice 9, by the plan): slice 9 added 6 lines of code to a file 7 lines under the threshold. Below the threshold, Minor (WAY-363); the next change to the file will have to move a part out first (`guidelines/coding.md`, „Size of a function and a file”).
12. `.claude/skills/loop2-balance/SKILL.md:336` and `.agents/skills/loop2-balance/SKILL.md:336` — „`check-map` … with the 30 reference programs took 284 seconds in one run”: the time was measured with 29 programs (executor 11's second report). Either measure again or say the time is of 29.
13. `src/browser/view/program-editor.ts:887-894` (`actionTime`), `src/browser/view/rule-list.tsx:279`, `src/browser/view/rule-panel.tsx:588` — the time shown for an action with a fixed time and a target now passes that target to `actionMinutes`, so a branch that shortens a pair with an item now shows in the editor as it already acted in the simulation (for instance „Napraw — Włócznia” with „Sprawne ręce”, the pair `repair spear` growing „Wytwarzanie prostych narzędzi”). This agrees with D-293 and with `startActivity`, but nobody asked for it and no test of this change holds it; the request should name it as a change a player sees.
14. `reports/executor-10-report.md`, „What I did not check” — three cases left unchecked without a reason of their own: an earning loop on screen, the pick of an empty pocket listing the toporek in the browser, and the line of the gear with a club beside toporki at 360 px. The walk of every requirement slices 3, 7, 8 and 9 left to slice 10 has a case and a verdict (see „Walks taken over”), so these are cases of slice 10's own walk.
15. `tests/view/program-editor.test.mjs:1522` — „and so are the four made items of the catalog, in the order of the data (D-478, D-479)”: the list that comment introduces ends since slice 5 with the toporek too, which is not one of the four (named by executor 5, not changed).
16. **Out of scope** (no line of this change causes it; seen in slice 10's walk): on Programy at 1280 × 720 the first click on the cell „Wytwórz” of the pick of actions of a rule's window does nothing — the page scrolls 13 px on mouse down and the button is released beside the cell (`reports/executor-10-report.md`, side observation, probe `reports/executor-10-click-probe.js`). Not compared with the product before the task; worth a task of its own.

### Out of scope

- Minor 16 above.
- Minor 8, its part in `withCatalogItems` (:38-39), older than this task.

## Declined to judge

- The *Verification* of D-374, D-387, D-145, D-121, D-23, D-456, D-457, D-458, D-469 and D-471, which still say that no test holds parts of the hatchet that tests of this change now hold (executor 10's second report lists them; D-469's „every other kind of the data counted” does not yet except the hatchet): the handoff gives their comparison to the return step.
- D-311's sentence „The line gives the damage of a piece kept piece by piece beside its wear”, which meets in the toporek the first such piece in that line with no damage: the task keeps D-311 unchanged (orchestrator's answer 6), and D-467 says outright that the toporek stands there with its uses and no minutes; the code follows D-467.
- Whether a game state holding toporki made by the game's own functions saves and loads back (D-386), which review 6 declined: my probe could not show it, since the fixture game (`newKnowingGame` with Ala) is refused by the load even with no toporek (control), so it is unverified by me. By reading: the load admits shortening and uses from 1 and a wear below the uses (`saved-game.ts:735-736`), every drawn toporek has shortening of at least 2 and uses of at least 27 at the first level and more at higher ones, a toporek whose wear reaches its uses leaves its pocket in the same step (`gathering.ts:59-67`), and slice 6's tests load a toporek at six places; I found no state the game makes that the load would refuse.
- The plural forms „toporki” and „toporków” on a screen: no screen shows an item's count in a price for the toporek, which is an ingredient of nothing (executor 10); nothing to judge in the running product.

## Against the task

- *To do* 1–3, 5–8, 10–12: met by the commits (data row `items.ts:503-530`, `skills.ts:105-106`, `gathering.ts`, `tools.ts`, `skills.ts:142-169`, `program.ts`, the view, the icon and its credit, version 17, the agreement case). Row 16: the lowest shortening at the first level is 2 (`hatchet-gathering.test.mjs:122-133`).
- *To do* 4 / rows 17 and 18: `equipRefusal` and `missingInCombat` say what D-380 and D-458 say; the second toporek at the screen Postać is untested (Important 2).
- *To do* 9 / row 8: words „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej” and „toporek pod ręką (Toporek — 24/30 użyć)” per D-467 and the orchestrator's answer 2.
- *To do* 13 and 14: the program and the tables stand; the measurement holds no toporek (Important 3).
- *To do* 15: dropped (orchestrator's answer 3). *To do* 16: entries written; D-451 unchanged in wording and made true by `toolPocket`.
- *Questions carried to cycle*: answered in the plan's *Coverage* from the planner's report.
- Reserved choices: none taken; no language, library, store, sign-in or place to run is settled.
- Hidden test-passing code: none found; no branch or value in the product made for a test's input.

## Against the foundation

D-23 (with `narrows D-474`), D-121, D-145, D-340, D-374 and `action-duration-minimum`, D-380, D-387, D-456, D-457, D-458, D-467, D-469, D-471: their binding sentences say what the code does (read against `tools.ts`, `gathering.ts`, `skills.ts`, `run.ts`, `program.ts`, `gear-lines.ts`, `character-gear.tsx`, `chronicle-entries.ts`, `items.ts`). D-367 and D-366 (the scene's dust and flying icon) read the backpack, not the character (`scene-picture.ts:628-663`), so a worn toporek on a miss shows no hit. Invariant tests changed by the range: `tests/invariants/test_content_identifiers.py` (an ENTRIES row for `stoneHatchet`), `tests/invariants/test_icon_credits.py` (the hatchet's title and credit), the case of `tests/sim/skills.test.mjs` marked `action-duration-minimum`, and cases marked `save-version`, `previous-save-programs-reader`, `instrument-game-agreement` in the saved-game, previous-programs and agreement tests.

## Trust boundaries

- `assets/icons/hatchet.svg`: 522 bytes, one `svg` with `xmlns` and `viewBox` and one `path` with `fill` and `d`; no `script`, `foreignObject`, `href` or `on…` attribute (search count 0); `tests/invariants/test_icon_file_content.py` was run by review 3, and review 3 compared the file byte for byte with the page's download.
- `src/browser/sim/saved-game.ts`: the bounds of `shortening` and `uses` from 1, wear below `wearLimit`; slice 6's tests and review 6's hostile probe (wrong place, counts against pieces, `__proto__`, `null`, `1e400`) cover crafted toporek input; `tests/sim/saved-game-pieces.test.mjs` passes (23).
- `src/browser/sim/previous-programs.ts`: only its version table moved to 17; `previous-programs.test.mjs` passed in review 6.

## Walks taken over

Slice 10 (`reports/executor-10-report.md`, walk table) covers what was left to it: slice 3 — Wiedza after the first gathered stone (case 6), the pick of „Wytwórz” (case 7), the credit (case 5); slice 7 — „już założone: toporek” and „kieszenie pełne” at the rule rows (case 15); slice 8 — a shorter gathering (12), the break and the next pocket serving (13), the wear from map run to map run (14), no toporek taken from elsewhere (11); slice 9 — „6 min” and „10 min” in the row and the panel, with and without a toporek, and the bare cell (9–11). Each has a case and a verdict.

## Own-work checks of the slices with no review of their own

- Slice 1: the move checked by diff and the gathering tests — fits.
- Slice 4: the binding mark checked by a mutant that turned the test red — fits.
- Slice 5: literal lists — fits.
- Slice 7: the reasons table seen failing on the old code — fits.
- Slice 8: named the floor and the pocket order; did not reach its weakest points, the practice condition it rewrote and the last pocket of the order (Important 1 and 4).
- Slice 9: the cases of the bare verb and other resources — fits.
- Slice 10: the D-462 split between the screen and the line — fits.
- Slice 11: agreement on 40 seeds; it said itself that it did not check the program in the measurement, which is where it is weakest (Important 3).
- Slice 12: its probe found the gap it reports.

## Structure of the code

`python -B .the-way/task-cycle/change_file_sizes.py f56b65ba a7c0ecef` (exit 0): `run.ts` 936 → 889 lines, `program.ts` 874 → 907, `program-editor.ts` 1013 → 1020, `gear-lines.ts` 106 → 139, new `gathering.ts` 114 and `tools.ts` 53. Lines of code by ESLint's size rules (probe `.runs/review-whole/size-probe.mjs`, limits lowered): `run.ts` 747, `program.ts` 658, `program-editor.ts` 793, `minuteBeforePick` 169, `landUse` 137 — nothing over a threshold; `npm test -- tests/quality/test_function_and_file_size.py` passes on the head, and the invariant is not marked violated, so nothing was pushed over (Minor 10 and 11 stand near the limit). No code left without a user: `itemOf` in `rule-panel.tsx` and the import of `namesItem` in `rule-list.tsx` were removed with their last use.

## Checks

| Command (worktree root unless said) | Exit | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 122 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py f56b65ba a7c0ecef` | 0 | table above |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 OK |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 13 pass |
| `npm test -- tests/sim/hatchet.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | 17 pass |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 | 10 pass |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 27 pass |
| `npm test -- tests/sim/gather.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/gear-lines.test.mjs` | 0 | 15 pass |
| `npm test -- tests/view/character-gear-pieces.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/hatchet-time.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/chest-pieces.test.mjs` | 0 | 4 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | OK |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 | OK |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 21 pass |
| mutant of `run.ts:664` in `.runs/review-whole/wt`, then `node --test` on hatchet-gathering, gather, skills | 0 each | all pass: the mutant survives (Important 1) |
| `node reports/review-whole-probe-practice.mjs <root>` on the head and on the mutant | 0 | practice `{}` / `{"smallItemGathering":1}` with a toporek on a miss |
| `node reports/review-whole-probe-pockets.mjs <root>` | 0 | second toporek put on; pocket 1 serves, breaks, pocket 3 serves |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/gathering.ts,src/browser/sim/tools.ts" --concurrency 1`, in `.runs/review-whole/wt`, 16:40–16:59 | 0 | 91 mutants, 85 killed, 6 survived (93.41 %); survivors in `reports/review-whole-stryker-survivors.txt`, classified below |

Survivors of StrykerJS, classified: `tools.ts:33` `<=` → `<` — a real gap (Important 4); `tools.ts:16` `row.tool !== undefined` → `true` and `tools.ts:17` `row.serves?.` → `row.serves.` — equivalent with today's data, where only the toporek has `serves` and no other piece kept piece by piece fits a pocket (`pieces.ts` refuses a tool row without `serves`); `tools.ts:32` the early return for no target — equivalent, since `servesUse` compares the target and fails for none; `gathering.ts:82` `here?.` → `here.` and `gathering.ts:85` `<` → `<=` — lines moved unchanged from `run.ts` by slice 1, older than this task, the first unreachable for a character on the map and the second a boundary of a draw not worth pinning.

Not run: the whole suite (the handoff forbids it; the cycle's own run before the request); a check of the size rule in a worktree of the base, since the run on the head reports nothing over a threshold; StrykerJS on the other changed simulation files (`run.ts`, `program.ts`, `skills.ts`, `pieces.ts`, `saved-game.ts`, `items.ts`) — one narrowed run at a time on a computer low on memory, and `run.ts:664`, the change in `run.ts` that matters, was mutated by hand above; the save and load of game states with toporki made by the game's functions (control refused, see Declined to judge); a walk of the running product (slice 10's walk is judged above); `tests/invariants/test_loop2_container_icons.py` (Docker, memory).

## Reaches beyond the dispatch

- `src/browser/view/scene-picture.ts:578-663` (search for `backpack`): whether the scene's hit and miss read the character, which a worn toporek changes on a miss.
- `src/browser/sim/gear.ts:188-200` (`putOnPiece`): the second toporek at the screen Postać.
- `tests/sim/saved-game-pieces.test.mjs:1218-1250`, `:1340-1375`: a fixture for the probes.
- `tests/quality/eslint-size-rules.mjs:55-80`: the options of the size rules for the probe.
- `stryker.config.json`: the mutation run's settings.
- `reports/executor-12-probe-hatchet.mjs` and `.out`: evidence of Important 3.

## Working copies

- `.runs/review-whole/`: the decision index, the size probe, two control probes, logs, and the git worktree `.runs/review-whole/wt` of `a7c0ecef` with a junction `node_modules` to the worktree's dependencies, and StrykerJS's `.stryker-tmp` in it. Removed: the junction with `rmdir` (the dependencies it pointed to stayed), the worktree with `git worktree remove --force` and `git worktree prune`, then the directory by its full path; `git worktree list` no longer shows it.
- Kept in `reports/` for the findings: `review-whole-probe-practice.mjs` and `.out` (Important 1), `review-whole-probe-pockets.mjs` and `.out` (Important 2 and 4), `review-whole-stryker-survivors.txt` (Important 4).

## Unread material

- Decisions: of the 77 the index of my selection lists in full (sections „Gathering, campfire and backpack”, „Gear of a character”, „Items kept piece by piece”, „Catalog of items”, „Balance measurement”, parts simulation, browser-view and balance-tools, and the decisions of *Decisions in play* and of the altered tests' lines `decision:` near the changed lines), I read 6 whole (D-20, D-123, D-364, D-365, D-366, D-367); the other 71 by their binding sentences in the index, and the changed *Verification* and *Rejected* lines of the changed entries from the diff. Decisions that bear on the change and stayed unread whole: D-145, D-387, D-374, D-380, D-456, D-457, D-458 (its *Verification* read), D-467, D-340, D-469, D-471, D-23 (its first two paragraphs and *Relations* read), D-311, D-293, D-206, D-386, D-401. Of the 320 decisions listed by heading, I opened the six above by their questions.
- Guidelines: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md` and `src/browser/AGENTS.md` (9 lines, from the instructions) read whole. `guidelines/testing.md` read whole except the bodies of the two tables of trust boundaries (lines 176-192 and 205-249), of which I read the first 200 characters of each row of the first. `guidelines/coding-saved-game.md` read whole, its longest line cut at 700 characters. `guidelines/coding-browser-module.md` not read. `guidelines/styleguide-browser-view.md` read only in the hunks this change made to it (rules „The screen Postać”, „The body row of a map run”, „The section „Skrzynka” of Siedziba”).
- Invariants read whole: `action-duration-minimum`, `instrument-game-agreement`, `save-version`, `content-identifiers`, `icon-credits`, `program-world-reference`, `simulation-inputs`, `function-and-file-size`. Not read: `simulation-randomness`, `map-run-repeatability`, `first-map-balance`, `new-account-first-pass`, `icon-file-content`. Glossary: not read.
- Of the reports: all the handoff names read; `executor-12-report.md` read to line 200 (summary, concern, probe, the first tables).

## Searches not found or unclear

- A test of `putOnPiece` with a toporek: none (Important 2).
- A test of the practice of a gathering with a toporek: none (Important 1).
- A test of a toporek serving from the third pocket: none (Important 4).
- A coherent game state in the test fixtures that saves and loads back outside `withShortForest`: `newKnowingGame` with Ala, as `gameWith` builds it, is refused by the load as `shape`; I did not find why.
