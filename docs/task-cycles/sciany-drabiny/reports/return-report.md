# Report — the return step (task cycle `sciany-drabiny`)

**Status:** done

Worktree `the task's worktree`, branch `task/sciany-drabiny`, from head `0ed0dc30`; nothing pushed, worktree clean.

## Commits

| Commit | What | Files (added / removed lines) |
|---|---|---|
| `2c01351a` | the *Verification* of D-290, D-363, D-380, D-484, D-318, D-367, D-64 and D-369 follow the tests; D-369 reads the backpack's height | `foundations/decisions.md` |
| `3bb63b5b` | `pieceList` parameter `capacity` renamed `limit`, its doc says the chest's capacity or the backpack's height | `src/browser/sim/saved-game.ts` |
| `172b9dff` | comment of `recordLine` gives „z 70”, „z 24” in place of „ze 120”, „z 24” | `src/browser/view/map-lines.ts` |
| `57101415` | names and comments of the judging and trip tests say the backpack's height | `tests/sim/judging.test.mjs`, `tests/sim/trip.test.mjs` |

## Foundation compared with the code

Method read as files: `task-cycle/change/SKILL.md`, `task-cycle/skill/return_step.md`, `task-cycle/skill/foundation_step.md`, `elements/decisions/skill/SKILL.md` with `read.md` and `decide_entry.md`, `elements/decisions/template.md`, `elements/common/way_of_working.md`, `elements/glossary/template.md` (the part on which words take an entry).

Each entry below was read against the code (data, source, tests and their lines `decision:`) and the tests that hold it.

| Entry | Compared with | Result |
|---|---|---|
| D-438, D-448, D-468, D-477 (binding sentences) | `balance/progression.mjs`, `balance/character.mjs`, their tests; no `forestLair` branch left in `balance/` | match; their *Verification* matches the tests (no change) |
| D-466 (*Verification*, order of the maps) | `src/browser/sim/data/maps.ts` rows and rungs, `tests/sim/data.test.mjs` | match |
| D-64, D-187 | `backpackCap` in `character.ts`, `gathering.ts`, `loot.ts`, `trip.ts`, `judging.ts`, `saved-game.ts` | match. *Verification* of D-64 said nothing of the height read by the warning of a cut plan, which view tests now hold: **corrected** |
| D-188, D-439 | `trip-lines.ts`, `maps-screen.tsx`, `run-header.tsx`, `end-window.tsx`, `judging.ts` | match; *Verification* of D-188 (fix of m-6) and D-439 true as they stand |
| D-369 | `saved-game.ts` (`tripList`, the check against `backpackCap(run.character)`), tests of the crafted documents | *Verification* said „above the carrying capacity”: **corrected** to „above the height of the character's backpack (D-64), the carrying capacity raised by the item worn on „Plecy””; *Relations* gain `derives from D-64` |
| D-456, D-455, D-481, D-479 | `data/gear.ts`, `data/items.ts`, `data/skills.ts`, tests `data`, `gear-state`, `catalog-loot-weapons`, `drop` | match. *Verification* of D-479 and D-481 (not checked by the whole-change review) read against the tests: true as they stand — no test plays the item worn through the minutes of map runs and asserts no wear (D-481 pair stays); the making is held (D-479) |
| D-484 | `src/browser/sim/` (drop), `tests/sim/drop.test.mjs`, `data.test.mjs` | *Verification* read „an agent compares a change with the decision” while tests carry its lines: **corrected** to `tests:` plus a pair for the one part no test holds (a thing in a pocket) |
| D-474, D-121, D-455 (*Verification*) | `drop.test.mjs`, `discovery.test.mjs`, `catalog-loot-weapons.test.mjs` | true as they stand (the pairs name parts no test holds: unequal wear, a wolf's loot that fills the backpack, the carrier brought in a map run, a thing in a pocket) |
| D-290 | `tests/view/rule-editor.test.mjs`, `program-editor.test.mjs` hold „Wyrzuć” after „Obchód” with its minute and icon | **corrected**: `tests:` names the rule panel, the pair is removed |
| D-363 | `rule-editor.test.mjs` | **corrected**: `tests:` names the cell with no price, „Patyk (1 patyk)” at the target, „Wyrzuć — Patyk (1 patyk)” beside 1 minute; the pair keeps only the row of a rule |
| D-380 | `rule-editor.test.mjs` (the lack named in the row of a map run's copy) | **corrected**: `tests:` gains it |
| D-318 | `tests/view/scene-picture.test.mjs` (stays where it stands for „Wyrzuć — Patyk” and „Wyrzuć — Opatrunek”) | **corrected**: `tests:` holds it; the pair loses the „Wyrzuć” parts; the clause naming a test file and a test's name (against the template) is gone |
| D-367 | `scene-picture.test.mjs` (the end of „Wyrzuć” beside a gathering starts no effect) | **corrected**: `tests:` says „„Wyrzuć” among them” |
| D-144, D-478, D-459 | tests and data | *Verification* matches (the bear's shield example is gone; the wolf's stands) |
| D-388 | `data/maps.ts` (berries 0.35 on Las and Las — głębiej) | match |
| invariants icon-credits, trip-transfer; facts `game-icons-trash-can-title`, `game-icons-knapsack-title` | `credits.ts`, `tests/invariants/test_icon_credits.py`, `trip.ts` | match |
| glossary: `gear` („apart from its backpack”), `wall`, `trait`, `practice` | the item of „Plecy”, the three walls, the trait carrying capacity | match; no term used against its entry |
| part map (`foundations/part_map.md`) | files of the change: `balance/character.mjs`, `tests/sim/drop.test.mjs`, `tests/balance/progression-character.test.mjs`, the two icons | every new file falls under the globs of its part (`balance-tools`, `simulation`, `browser-view`); the paragraphs of the parts name no slot, chain or number the change altered; `foundation_check.py` lists no unclaimed file |
| the skill `loop2-balance` (both copies) | `maps.ts` openers, `REFERENCE_PROGRAMS` (40 keys counted), `balance/cli.mjs` help | copies equal byte for byte (`cmp`, exit 0); the list of maps with openers, „40 programs”, „What a reference program names”, the order of the data, the packing by the backpack's height, and the timing section match the code; none changed |
| `guidelines/coding-balance-instrument.md`, `guidelines/coding-saved-game.md` | files of `balance/`, `saved-game.ts` | table lists `balance/character.mjs`; the saved-game sentence counts the height from `backpackCap` with the result's own gear; match, none changed |
| `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` | nine tiles, the bear's „z 70”, version 19 | match |

### What no longer matched, and its correction

1. *Verification* of D-290, D-363, D-380, D-318, D-367, D-484, D-64, D-369 — see the table; commit `2c01351a`.
2. `src/browser/sim/saved-game.ts` `pieceList`: the parameter `capacity` took the chest's capacity and the backpack's height; renamed `limit`, its doc updated (`3bb63b5b`). The handoff's remedy (“rename it if nothing else of the rename follows”) held: nothing else follows; the two callers pass `BALANCE.chestCapacity` and `height`.
3. `src/browser/view/map-lines.ts:234`: the example „ze 120” named the old bear's health; „z 70” now (`172b9dff`). The same example list in `guidelines/styleguide-browser-view.md:1069` illustrates the rule of „ze” and „z” and was left.
4. Tests that stated the carrying capacity where the code cuts by the backpack's height: the title and the line of `tests/sim/judging.test.mjs:269`, the comments, titles and one message of `tests/sim/trip.test.mjs` (the `sendTake` cases, lines 586, 611, 633, 474, 740–767); names only, no assertion (`57101415`).

Left as they are, because they state the carrying capacity as the trait or describe a state with nothing on „Plecy”, where the height equals it: `tests/sim/saved-game.test.mjs` (the crafted documents and the comments at lines 181, 1213, 2956, 3650, 4496, with their cases of the item worn), `tests/sim/saved-game-pieces.test.mjs:419`, `tests/sim/traits.test.mjs`, `tests/view/body-row.test.mjs:59`, `tests/sim/judging.test.mjs:294` (the trait set to 2), `tests/balance/progression.test.mjs:95` (describes the bug it catches).

## Entries written or changed in this step

- **Decisions changed:** D-290, D-363, D-380, D-484, D-318, D-367, D-64, D-369 — in *Verification* (and *Relations* of D-369); no binding sentence, *Rationale* or *Rejected*. No decision written.
- **Invariants written or changed:** none.
- **Environment facts:** none. The change rests on no source outside the product that the foundation lacks: the two icon pages are the facts the foundation step wrote; the Playwright and other tools the executors used are the product's own.
- **Glossary terms:** none written or corrected. „Height of the backpack” is the ordinary word with the meaning D-64 gives it, and no sentence of the files reads it in another meaning; „reference program”, „passive branch”, „stock” and „maps before” are not words a reader who knows the field reads wrongly (WAY-95).
- **Part-map changes:** none.
- **Projected entries written whole or in part:** none; the task says the projected entries it realises (D-448, D-449, D-438 and the term `wall`) were written by task 3.
- **Rows of *Settlements to record* written:** the rows were written by the foundation step and the slices; this step wrote none. Where each stands: row 1 → D-438, D-448, D-468, D-477; row 2 → D-438, D-477; row 3 → D-456; row 4 → D-64; row 5 → D-481; row 6 → D-455; row 7 → D-484; row 8 → `src/browser/sim/data/items.ts` (code); row 9 → `src/browser/sim/data/maps.ts` (code); row 10 → `maps.ts` and `src/browser/sim/data/creatures.ts` (code); row 11 → D-121.
- **A choice that binds after the merge, not written yet:** none found. Those the plan lists go to an entry (C2 → D-290, C3 → D-380, C5 → D-363, C9 → D-479, C21 → D-144 and D-478, C23 and C29 → D-459, C28 → D-318), to the skill `loop2-balance`, which states them (C14, C15, C16, C17: `REFERENCE_PROGRAM_NEEDS`, the gear put on from the stock, the stock runs, `--gear`), to the styleguide (C11, the ninth tile) or to the data and code (C6, C7, C8, C10, C13, C18, C22, C24 to C26). The choices the executors reported in reports this handoff does not name (all but those of slices 4, 7, 12, 17 and the fix) I did not read.

## Pairs of examples reworded or removed, word for word (the cycle's, for the human at the merge)

Only a part no test holds stays in a pair, as `return_step.md` gives.

**D-363** (reworded, the row of a rule is the one part no test holds)
- complies: the row of a rule with „Ucisk — Opatrunek” standing with the action's name and no price, and with „Zjedz”, „Zasil”, „Zapal” and „Wyrzuć” standing with their names and no price; „Zapal — Patyk (1 patyk, 10 energii natury)” as the action chosen in the panel with the stick
- violates: the row of a rule with „Ucisk — Opatrunek” showing a price; the row of a rule with „Zasil — Patyk” showing a price; the row of a rule with „Wyrzuć — Patyk” showing a price

(Before: complies also held „the cell „Wyrzuć” showing no price, the pick of its target showing „Patyk (1 patyk)” and the action chosen in the panel „Wyrzuć — Patyk (1 patyk)””; violates also held „the cell „Wyrzuć” showing a price”; a test holds both now.)

**D-484** (the pair kept for a thing in a pocket; the rest moved to `tests:`)
- complies: „Wyrzuć — opatrunek” with a bandage in a pocket and none in the backpack passed over for a later rule, the pocket keeping its bandage
- violates: „Wyrzuć” taking a piece out of a pocket

(Removed from the pair, held by tests: „Wyrzuć — skóra wilka” taking one piece in 1 game minute with none left on the tile or put into the chest; a thrown-out piece lying on the tile or put into the chest; every piece thrown out at once; „carried out in a turn of combat” stays only as the data mark of no action of combat, which `tests:` names.)

**D-318**
- complies: „Zasil — Szczapa” taking the mage to the place of the campfire; „Zbierz — Grzyb” leaving it where it stands
- violates: „Zapal — Pochodnia” taking the mage to the campfire; a mage walking to a place of its own for „Zbierz — Zioło”

(The examples of „Wyrzuć — Patyk” are removed: a test holds them.)

**D-290** — the pair is removed (complies: „Wyrzuć” as the cell of the group Zbieranie after „Obchód”; violates: „Wyrzuć” in the group „Żywność i walka”, or in a group of its own); a test holds the place in the data and in the rule panel.

The pairs of D-64 (reworded by executor 7's second report), D-121, D-438, D-448, D-455, D-456, D-474, D-477 and D-481 were read against the tests and stay: each part left in them is a part no test holds.

Meaning of each changed entry, one sentence in English and in the task document's language:

| Entry | English | Polski |
|---|---|---|
| D-290 | The tests hold „Wyrzuć” in Zbieranie after „Obchód” in the rule panel too. | Testy trzymają „Wyrzuć” w Zbieraniu po „Obchodzie” także w panelu reguły. |
| D-363 | The tests hold the price of „Wyrzuć” at its target and in the chosen action; only the row of a rule stays unheld. | Testy trzymają cenę „Wyrzuć” przy celu i w wybranej czynności; niesprawdzony zostaje tylko wiersz reguły. |
| D-380 | The tests hold the lack of „Wyrzuć — Patyk” named in the row of a rule of a map run's copy. | Testy trzymają brak „Wyrzuć — Patyk” nazwany w wierszu reguły kopii przejścia. |
| D-484 | The tests hold what „Wyrzuć” does; only a thing in a pocket stays unheld. | Testy trzymają to, co robi „Wyrzuć”; niesprawdzona zostaje tylko rzecz w kieszeni. |
| D-318 | The tests hold that „Wyrzuć” leaves the mage where it stands. | Testy trzymają, że „Wyrzuć” zostawia maga tam, gdzie stoi. |
| D-367 | The tests hold that the end of „Wyrzuć” starts no effect of a gathering. | Testy trzymają, że koniec „Wyrzuć” nie rozpoczyna efektu zbierania. |
| D-64 | The tests hold the raised height in the warning of a cut trip plan too. | Testy trzymają podniesioną wysokość także w ostrzeżeniu o przyciętym planie wyprawy. |
| D-369 | The load of the items entered with is bounded by the backpack's height, the item of „Plecy” counted. | Wczytanie rzeczy, z którymi postać weszła, ogranicza wysokość plecaka z przedmiotem na „Plecy”. |

## Checks (command, exit code)

All from the worktree's root, after the commits unless said.

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before my edits) | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` (after my edits, again after the commits) | 0, 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm run typecheck` | 0 | |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 68 tests, 68 pass |
| `npm test -- tests/sim/trip.test.mjs` | 0 | 27/27 |
| `npm test -- tests/sim/judging.test.mjs` | 0 | 21/21 |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 18/18 |
| `npx prettier --check` on the four code and test files | 0 | formatted |
| `npx eslint` on the same | 0 | |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | equal |

`npm test` takes one file, so the files were run one by one. Not run, by the handoff: the product's full gate, every test file of a directory, CI. No command ran longer than a few minutes. `npx prettier --check foundations/decisions.md` warns, and does so at `HEAD` without my edits (the file is not formatted by Prettier in this repository), so it is no check of this change.

The tests that changed carry no new assertion: the names and comments only, so no test written first and no failing run to report.

## Own-work check

**Requirement most likely unmet:** no *Verification* says „no test holds” of a part a test of this change now holds, and none names a part no test holds as held (`return_step.md`: a pair only for a part no test holds).

**Check:** for each decision the handoff names, I read its *Verification* beside the tests that carry its lines `decision:` (a `git diff` of the lines `decision:` in `tests/` against the base, 91 lines), and, for each part called unheld, searched `tests/` for a case that plays it (`hideCarrier`, `kind: "drop"`, the pocket, the row of a rule, the end of „Wyrzuć” beside a gathering). It showed seven mismatches (D-290, D-363, D-380, D-318, D-367, D-484 and the one of D-64), corrected above; D-121, D-455, D-456, D-474, D-477, D-481, D-479 stood as written. I did not break the code to see each claim fail, as the executors of slices 4 and 7 did; a part I judged held, I judged from the test's assertions read in the file.

**Weakest claim:** D-484's „no mark of an action of combat” is held by a data test (`ACTIONS.drop.combat` and `alsoInCombat` undefined), not by a combat turn that offers „Wyrzuć”; the pair keeps no example of a turn of combat, and the binding sentence „carried out outside combat” rests on D-140 for the rest.

## Other places that state what changed

Searched, without `.the-way`, `.runs`, `dist`, `node_modules`: `eight`, `seven`, `8 slots` and Polish forms; `carrying capacity`, `carryingCapacity` and `capacity` in `src/`, `balance/`, `guidelines/`, `.claude/`, `.agents/`, `tests/`; `chain`, `widened`, `excepted`, `chain of openers`, `łańcuch`; the bear's old numbers (`120`, `20`, `ze 120`); `version 18`, `wersji 18`; the names the code adds (`drop`, `Wyrzuć`, `hideCarrier`, `backpackFull`, `REFERENCE_PROGRAM_NEEDS`, `character.mjs`) in the skills, the guidelines and `AGENTS.md`; `foundations/` for „no test holds” beside „Wyrzuć”, „Plecy” and the carrier; the part map, the glossary and the invariants for slots, the chain, `progression`, the height.

- **Changed:** the places of "What no longer matched" above.
- **Named, not changed, still true:** `guidelines/styleguide-browser-view.md:1069` (the rule of „ze” and „z”, an example of a number, not the bear); `tests/sim/saved-game.test.mjs` comments of versions 11 to 18 (“eight slots”, true of those versions); `tests/balance/pieces.test.mjs:186` („no map of the chain”, about the mode `pieces`, which this change does not touch); `tests/sim/saved-game.test.mjs:125` („eight character skills”, another count); the tests that name the carrying capacity for a state with nothing on „Plecy”.
- **Named, not mine:** `.claude/skills/loop2-balance/SKILL.md` and its copy keep one historic timing, „all 30 reference programs took 56 seconds” of `check-map` (line 420), a measurement dated by its own text; the game has 40 reference programs now, and the sentence says which it measured.

## Reach beyond the dispatch

`foundations/decisions.md`: D-367, D-128, D-206 (searched by word), the *Verification* of D-144, D-478, D-459, D-466, D-187, D-188, D-439 and the binding sentences of D-363, D-318, D-484, D-466; `elements/glossary/template.md` (which words take an entry); `tests/sim/saved-game.test.mjs` (lines 3640–3700, 5590–5610), `tests/sim/trip.test.mjs`, `tests/sim/drop.test.mjs`, `tests/view/rule-editor.test.mjs` (diff), `tests/view/scene-picture.test.mjs` (diff), `tests/sim/discovery.test.mjs` and `data.test.mjs` (the cases named); `src/browser/sim/saved-game.ts`, `balance/cli.mjs`, `src/browser/sim/data/maps.ts`, `creatures.ts`. The two rules of the computer for scripts and git, which a hook put before the first script and the first commit.

## Unread material

- `reports/executor-12-report.md`, `executor-17-report.md`: read in part (the commits, the foundation entries, the *Other places* and *Searches* sections, the D-388 section and the measurement summary); the appendix of executor 17 (the full ladder) not read.
- `reports/foundation-report.md`, `foundation-report-2.md`, `executor-4-report-2.md`, `executor-7-report-2.md`, `fix-whole-report.md`, `return-handoff.md`, `task.md`: read whole. `plan.md`: *Foundation entries*, *Coverage* and *Choices* read whole; the slices not read.
- `.claude/skills/loop2-balance/SKILL.md`: lines 1–135 and 180–320 read; the rest (lines 135–180 and 320–433) searched by word, not read whole.
- The decisions I changed: D-290, D-363, D-380, D-484, D-318, D-367, D-64, D-369 read to the fields I changed (binding sentences and *Verification*); their *Rationale* and *Rejected* not read, as I changed neither. D-438, D-448, D-468, D-477, D-466, D-188, D-187, D-439, D-455, D-456, D-479, D-481, D-474, D-121, D-144, D-478, D-459: binding sentences or *Verification* read, *Rationale* and *Rejected* not.
- `guidelines/coding.md` and `guidelines/testing.md` (asked before changing product code and tests): not read whole; my code and test changes are a parameter name, a comment and test names. The sections of the two guidelines the change had touched were compared by diff (`coding-saved-game.md` line 128, `testing.md` table lines).
- The Playwright tools and `.the-way/elements/common/reaching_another_skill.md` were not needed.

## Searches not found or unclear

- The handoff names “the record's *Return step*” as the shape of the report; the template of the record is `task-cycle/record_template.md`, which I read for it (section *Return step*). The handoff's list of items asks for „projected entries written” and „rows of *Settlements to record* written” of a step that, here, writes none of either; I name where each row stands, as the template's text for a row that goes to code asks.
- No test holds the default order of the game's maps in `progression` (a map measured in the order of the rows of the data when the caller gives none); D-438's pair keeps it, and the foundation step's text said so. Not corrected, since no test exists.
- Unclear whether the line of the choices C12 (the line of the gear on the screen of a map run keeps naming the hand and the pockets, the item shows through „Plecak {n}/20”) binds after the merge: D-311 already says the line names the hand and the pockets, and the height shows in the line the backpack already has, so I wrote no entry; the plan lists it as a choice with its cost.
- The size of the work (120 files in the range) made me read the entries by their binding sentences and *Verification* and the tests by their lines `decision:`, not each of the 91 changed lines `decision:` against its test body.

## Working copies

`.runs/return/` in the worktree: logs of the checks, the list of the lines `decision:` of the diff, two temporary Prettier outputs. Removed whole (`rm -rf` of its full path); nothing remains. No worktree, clone or file in the scratch directory or in the system's temporary directory. Nothing kept beside this report.
