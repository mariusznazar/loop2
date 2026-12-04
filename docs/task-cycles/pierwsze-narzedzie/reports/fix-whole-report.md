# Report: the fix of the review of the whole change, task pierwsze-narzedzie

- **Status:** done with concerns
- **Range:** `a7c0ecef45a01fb269c493d27c3b8ced162a03e2` to `f10d7de5a5a8f5704e539154e82d9e1cfdb56369`, branch `task/pierwsze-narzedzie`.

## Concerns

1. **The gate's Prettier check fails on three files, as it did at the reviewed head:** `src/browser/sim/tools.ts`, `tests/sim/skills.test.mjs` and `tests/sim/hatchet-gathering.test.mjs` (its lines that stood before this fix; the lines I added are as the formatter leaves them). No finding names this, so it is not corrected (see *Defects left uncorrected*). The full run before the request will fail on `prettier-source-format` until a reformat goes in.
2. Blocking finding 3: the reference program was not changed, because no list „Zabierz” can make it craft a toporek in the mode `progression`. The informative measurement with a toporek held from the start is below; it is not the measure D-438 and D-448 name.
3. Minor 11 and Minor 13 are contested. The example of Minor 13 does not hold in the data.

## Files changed and commits

Commits:

- `ed3a61af` test: the tests of blocking findings 1, 2 and 4 and of Minor 2, with the changes of Minor 5.
- `5812b580` test: Minor 6, 7, 8, 10 and 15.
- `f10d7de5` docs: Minor 1, 3, 4, 9 and 12.

| File | Added | Removed |
|---|---|---|
| `tests/sim/hatchet-gathering.test.mjs` | 58 | 0 |
| `tests/sim/gear-acts.test.mjs` | 32 | 0 |
| `tests/sim/pieces.test.mjs` | 16 | 2 |
| `tests/sim/previous-programs.test.mjs` | 149 | 147 |
| `tests/sim/saved-game.test.mjs` | 7 | 6 |
| `tests/sim/catalog-loot-weapons.test.mjs` | 1 | 1 |
| `tests/view/program-editor.test.mjs` | 2 | 1 |
| `src/browser/sim/data/items.ts` | 2 | 1 |
| `src/browser/sim/saved-game.ts` | 2 | 2 |
| `src/browser/sim/wear.ts` | 2 | 2 |
| `guidelines/testing.md` | 1 | 1 |
| `.claude/skills/loop2-balance/SKILL.md` | 1 | 1 |
| `.agents/skills/loop2-balance/SKILL.md` | 1 | 1 |

No product behaviour changed: the changes of `src/` are comments.

## Blocking findings

### 1. A missed gathering with a toporek adds no practice — fixed

New case in `tests/sim/hatchet-gathering.test.mjs`, „a gathering of sticks with a toporek adds one practice where a stick reaches the backpack, and none where it misses or no stick lies on the tile”, with `decision:` of D-193. It goes through `stepMinute` with three named variants (a hit, a miss, no stick on the tile), each with the toporek's use taken. Seen failing with the old comparison `gathered.character !== character` put back in `run.ts`: exit 1, 14 pass, 1 fail, „a miss: practice”. It passes on the fix (15/15).

### 2. A second toporek put on at the screen Postać — fixed

New case in `tests/sim/gear-acts.test.mjs` (the test of `gear.ts`), „a second toporek of the chest goes into another pocket while a pocket holds one”, with `decision:` of D-458's sentence „This holds for the action alone: …”. Seen failing with a refusal of a further piece added to `putOnPiece`: exit 1, 27 pass, 1 fail (`wrongPlace` where null was expected). It passes on the fix (28/28). The removal of the pair of D-458 is the return step's, as the finding says; I changed no foundation file.

### 3. No map run of the progression measurement holds a toporek — the program not changed, shown by evidence; informative measurement made

**No list „Zabierz” lets the program craft a toporek in the mode `progression`.** The recipe is 1 stone, 1 stick, 1 rope; the rope is 3 fibre. Stone lies on Zbocze alone, and no map opens from Zbocze, so stone enters no chest; the program gathers it during the map run on Zbocze. Zbocze lays no fibre, and no creature leaves fibre or rope. So fibre or rope can only come from the chest, that is from manual runs of the maps of the chain of Zbocze by the best program of each (D-477). None of those three programs has a rule that gathers fibre or makes rope, and the program with the toporek gathers no fibre itself, so with another list of its own it would bring neither where it stood as a candidate. The instrument was asked for a list of one fibre and of one rope, from each candidate alone and from all three: never complete, 0 pieces after 100 runs. Probe `reports/fix-whole-probe-stock.mjs`, output `reports/fix-whole-probe-stock.out`, exit 0. The program, its thresholds, every map and the instrument's rule of the stock are unchanged.

**The informative measurement** and what it shows against slice 12 are in the last sections. No number was changed on it.

### 4. A toporek in the third pocket — fixed

New case in `tests/sim/hatchet-gathering.test.mjs`, „a toporek in the third pocket alone shortens a gathering of sticks and takes its use, whether the two pockets before it hold bandages or nothing”, with `decision:` of D-387 and D-145. Seen failing with `index < POCKETS` in `tools.ts`: exit 1, 14 pass, 1 fail, „bandages before it: the minutes”. It passes on the fix.

The breaks of findings 1, 2 and 4 and of Minor 2, their diffs and the failing output stand in `reports/fix-whole-seen-failing.txt`; each source file was restored with `git checkout` before the commits.

## Minor findings

| # | Verdict | How, and the check |
|---|---|---|
| 1 | fixed | The doc comment of `piece()` in `saved-game.ts` says „the blows, the minutes or the uses it has borne”. `saved-game.test.mjs` 63/63. |
| 2 | fixed | Case „a row of a tool kept piece by piece that names no verb and target it serves is named as a fault” in `pieces.test.mjs`. Seen failing with the guard removed: exit 1, „Missing expected exception”; passes (20/20). |
| 3 | fixed | `wornOnce` says „a blow, a minute or a use”. |
| 4 | fixed | The comment of the row in `items.ts` says the shortening and the uses are the centres of the draw, and the widths and bonuses are the club's. |
| 5 | fixed | The case is „… carries the mark of its keeping, and the club, the weapons, the clothing and the shield of the catalog and the toporek are kept piece by piece”; the repeating comment is gone. |
| 6 | fixed | The case is „making the three weapons and the toporek and repairing the spear grow the tree of making simple tools, as the club does” (10/10). |
| 7 | fixed | Neither comment of `saved-game.test.mjs` calls version 15 the one before the current version. |
| 8 | fixed | The comment of `withHatchetCounts` says a backpack holds every item and the chest, which may hold any subset, gets the count too. `withCatalogItems` left, as outside the task. |
| 9 | fixed | The row of `saved-game.ts` in `guidelines/testing.md` lists the crafted values of the toporek's refusal case in brackets, read from the case. |
| 10 | fixed | The table of documents moved out of the case into the constant `DOCUMENT_OF_VERSION`, its literals unchanged but for the indent; the six references were renamed. ESLint `max-lines-per-function` set to 50 no longer lists the case. `previous-programs.test.mjs` 37/37. |
| 11 | contested | `program-editor.ts` holds 793 lines of code (787 at the base `f56b65ba`) against the limit of 800 (ESLint `max-lines` with comments and blank lines skipped), and `tests/quality/test_function_and_file_size.py` exits 0. D-425 and „Size of a function and a file” ask a move first only of a change that adds to a function or file already over the threshold. The finding asks nothing of this change („the next change to the file will have to move a part out first”); a move now would be a restructuring beyond it. |
| 12 | fixed | Both copies of the skill say the 284 seconds were taken with 29 reference programs; not measured again. `test_loop2_balance_skill.py` 3/3, `check_instructions.py` 0 errors. |
| 13 | contested | The change a player would see, which the finding gives, does not happen. „Sprawne ręce” has the effect `{"kind":"grownDuration","actions":["craft"],"amount":2}`: it shortens crafting alone, so „Napraw — Włócznia” reads 10 minutes with the target and without it. Over every action with fixed minutes (a movement with a made-up step of 20), every item of the data as target and every branch at its highest rank, with empty pockets: 432 pairs, 0 differ. Crafting takes its time from the target's recipe on a path this change did not alter. So passing the target changes what a player sees only for a gathering a toporek shortens, which D-387 and D-293 ask. The request needs no further sentence. Probe `reports/fix-whole-probe-editor-time.mjs`, output `.out`, exit 0. |
| 14 | fixed | The three cases walked, below. All pass. |
| 15 | fixed | The comment of `program-editor.test.mjs` says the list stands in the order of the data, the toporek last (66/66). |

## Walk of the three cases of Minor 14

Windows 11, Chromium through `playwright-cli` 0.1.22, the local start (`npm run local`) at `https://127.0.0.1:50153`, a made-up account at `example.test`, states composed with the built simulation (`reports/fix-whole-walk-compose.mjs camp|run|loop|away`) and sent by the ordinary save request. Readings in `reports/fix-whole-walk.out`; a screenshot, looked at and not shown to the human, a screenshot of the gear line at 360 px, looked at and kept in the task's worktree alone.

| Case | Where | Verdict |
|---|---|---|
| The pick of an empty pocket lists the toporek (state `camp`, 1280 × 720) | Postać, the tile of the empty second pocket | pass: group „Kieszeń 2: nic” with the one cell „Toporek — 31/31 użyć, 3 min szybciej”; the club of the chest is not offered |
| An earning loop on screen, the loop's map run 60 minutes on (state `loop`) | Siedziba, Postać | pass: the card reads „Pętla: Skraj lasu · przejście 1 · minuta 61 · domknięte 0”; Postać reads „Postać jest w pętli. Zmiana działa od następnego przejścia.”; the tile and the line of the first pocket show the toporek as the game state keeps it, „24/30”, while the loop's map run has worn it to 15 of 30 uses (D-462); the pick of that pocket gives its numbers, the chest's toporek and „Zdejmij” |
| The same loop caught up over 12 real hours (state `away`) | Siedziba, Postać, the save read back | pass: „przejście 4 · minuta 51”; the first pocket is empty (its toporek is gone), the third reads „Toporek — 32/33 użyć, 5 min szybciej”; the save read back agrees (pocket 1 none, pocket 3 wear 1, in the character and in the loop's map run) |
| The line of the gear with the club beside two toporki, phone layout 360 × 740 with touch (state `run`) | the screen of the map run | pass: „Wyposażenie: tłuk w ręku (Tłuk — 17/20 ciosów, 12 obrażeń), toporek pod ręką (Toporek — 24/30 użyć), opatrunek pod ręką, toporek pod ręką (Toporek — 33/33 użyć)” in 4 lines, text within 21..328 px in a box 21..339, content as wide as the box, no sideways scroll of the page, no control under 48 px |

The measurement of that screen also lists the world area (content 330 px in a box of 318 px), the scene sheet and one picture past the edge; slice 10 noted the world area with the same numbers with the line of the gear hidden, and I did not repeat that comparison. The browser console held no error where read (after the `away` state and on the phone run screen).

## Checks

| Command (from the worktree's root) | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 15/15 |
| `npm test -- tests/sim/gear-acts.test.mjs` | 0 | 28/28 |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 20/20 |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 37/37 |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 | 10/10 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 63/63 |
| `npm test -- tests/view/program-editor.test.mjs` | 0 | 66/66 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 OK |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts` and `.mjs` files | 0 | |
| `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore` on the patterns of `src/browser`, `tests` and `balance` | 1 | the three files of concern 1 |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` with the break of finding 1, and again with that of finding 4 | 1, 1 | seen failing |
| `npm test -- tests/sim/gear-acts.test.mjs` with the break of finding 2 | 1 | seen failing |
| `npm test -- tests/sim/pieces.test.mjs` with the break of Minor 2 | 1 | seen failing |

The focused tests and checks ran on the staged tree that the three commits hold. Not run: the whole suite (handoff); the mutation tool; `tests/quality/test_quality_invariants.py` as a whole (ESLint and Prettier were run on their own as above; Ruff, ShellCheck and shfmt not, since no Python or Bash file changed); `tests/sim/saved-game-pieces.test.mjs` (neither it nor the code it reads changed beyond a comment).

## Own-work check

Requirement most likely not met: blocking finding 3, that the informative measurement really plays maps with a toporek, since slice 12's tables looked sound while no run held one. Check: `reports/fix-whole-probe-gear-held.mjs` (output `.out`), seeds 1-50 of Las with the program `forestDeepBest`, a chest of 8 sticks and 7 berries and `pocket1: stoneHatchet`: 45 map runs end with a worn toporek in pocket 1 (mean 23.1 uses) and 5 with that pocket empty, exit 0. So the toporek held from the start serves in the instrument's runs. The tables below also differ from slice 12's.

For blocking finding 1 the likely gap was a test that passes for the wrong reason: the case asserts the sticks in the backpack and the toporek's wear in each variant, so a miss that was in fact a hit, or a toporek that served nothing, fails it.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The practice case picks its draws as two literal generator states (1 a hit, 2 a miss) and shows which was drawn by the sticks moved | a copy of the generator written in the test file, as `gather.test.mjs` has | a changed generator turns the sticks assertion red and the states are picked again |
| The case of the screen Postać stands in `gear-acts.test.mjs` | `gear-wear.test.mjs`, which tests the action „Załóż” | a move of one case |
| The case of the third pocket quotes D-387 and D-145 | D-23's sentence, which the case of the order of the pockets already holds | another `decision:` line |
| Minor 10 by moving the table to a constant | building versions 9 to 17 in a loop, which computes the inputs; splitting the case | a move back |
| Minor 12 by naming the count of the measurement | measuring `check-map` again (about 5 minutes), which would also replace the time | one measurement later |
| Minor 14 by walking the three cases | giving each a reason for leaving it unchecked | none |
| The walk composed its states with the built simulation | playing to them, which takes hours | a state the game cannot reach would go unseen; the load of the game accepted each |
| The informative measurement in four runs split by `--maps`, as slice 12 | one full run, which could pass 30 minutes | none known: each run measures every map of its list after its chain of openers |
| The pre-existing format failure left | reformatting the three files in this fix, which no finding asks, and which the guideline keeps in a commit of its own | one more dispatch before the full run |

## The informative measurement: a toporek held from the start

It is not the measure D-438 and D-448 name, and no number was changed on it. Each measured map run of each program starts with a fresh toporek of the centre numbers (4 minutes, 30 uses) in the first pocket (`--gear pocket1=stoneHatchet`), so every program has one pocket fewer; the manual runs that bring out a stock start with it too. All 12 maps, all 30 reference programs, seeds 1-500, on the head `f10d7de5`, one run at a time with no test beside it, each in the background.

| Command (from the worktree's root) | Start to end (2026-12-04) | Exit |
|---|---|---|
| `npm run --silent balance -- progression --maps forestEdge,forest,forestDeep,forestDeep2,forestDeep3,forestDeep4 --gear pocket1=stoneHatchet --out .runs/fix-whole/gear-A.md` | 17:16:44 to 17:27:47 | 0 |
| `npm run --silent balance -- progression --maps wasteland,slope --gear pocket1=stoneHatchet --out .runs/fix-whole/gear-B.md` | 17:27:52 to 17:37:44 | 0 |
| `npm run --silent balance -- progression --maps forestPack,forestRavine,deadZone --gear pocket1=stoneHatchet --out .runs/fix-whole/gear-C.md` | 17:37:50 to 17:47:31 | 0 |
| `npm run --silent balance -- progression --maps forestLair --gear pocket1=stoneHatchet --out .runs/fix-whole/gear-D.md` | 17:47:36 to 17:56:35 | 0 |

The four outputs hold 360 rows (12 maps by 30 programs) and 12 rows of the second tables; a search of them for the toporek and for program identifiers found nothing.

### What the tables show against slice 12

- **No map loses its order (D-448) or its solving (D-438) with a toporek held from the start.** Every map that another map opens reads `Harder than the opener: yes`; every map but Las — matecznik can be solved; no program solves a seed of Las — matecznik (0 % in all 30 rows).
- **The best share** is unchanged on Skraj lasu, Las, Las — głębiej II, Pustkowie, Las — matecznik and Martwa strefa, and rises on Las — głębiej (0.2 point), Las — wataha (1.0), Las — głębiej III (0.4), Las — głębiej IV (0.8), Zbocze (0.4) and Las — jar (0.4).
- **The lead of an opener** (its best share less the share of the map it opens, measured with the opener's character) shrinks by at most 0.8 point, on Las — wataha (46.2 to 45.4); also Las — głębiej III (8.2 to 7.8), IV (13.6 to 13.2), Las — głębiej (6.6 to 6.4) and Zbocze (92.6 to 92.4). It is unchanged on Las, the smallest at 0.6, and on Pustkowie, and widens on the others.
- **Of the 360 rows** 83 are higher, 2 lower and 275 equal. The large gains are in programs below the best: P2 on Skraj lasu goes from 16.8 % to 91.8 %, P2 on Las from 7.4 % to 35.8 %. The two lower rows are P9 on Las — jar (5.6 % to 3.8 %) and P26 on Martwa strefa (2.6 % to 2.2 %); I did not trace their cause.
- **Pustkowie and Las — matecznik** have no row that moves.
- **The best program changes** on Zbocze (P25 to P30, the program with the toporek) and on Las — jar (P28 to P10). The sentence under the tables of run 2 then gives the stock of Zbocze as that of P30: 100 manual runs, not gathered in full (slice 12: 4 manual runs, for P25).

| Map | Best share, no toporek (slice 12) | Best share, toporek held | Best program, without / with | Harder than the opener, without / with | Can be solved, without / with | Programs of the 30 with a higher / lower / equal share | P30 without / with |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | 100 % | P27 / P27 | — / — | yes / yes | 15 / 0 / 15 | 0 % / 0 % |
| Las | 99.4 % | 99.4 % | P10 / P10 | yes / yes | yes / yes | 13 / 0 / 17 | 91.8 % / 96.6 % |
| Las — głębiej | 92.8 % | 93 % | P28 / P28 | yes / yes | yes / yes | 9 / 0 / 21 | 19.6 % / 28.6 % |
| Las — wataha | 46.6 % | 47.6 % | P28 / P28 | yes / yes | yes / yes | 7 / 0 / 23 | 2.4 % / 7.4 % |
| Las — głębiej II | 90 % | 90 % | P28 / P28 | yes / yes | yes / yes | 8 / 0 / 22 | 14.4 % / 24.2 % |
| Las — głębiej III | 81.8 % | 82.2 % | P28 / P28 | yes / yes | yes / yes | 9 / 0 / 21 | 4 % / 13 % |
| Las — głębiej IV | 68.2 % | 69 % | P28 / P28 | yes / yes | yes / yes | 10 / 0 / 20 | 2 % / 6.6 % |
| Pustkowie | 0.2 % | 0.2 % | P27 / P27 | yes / yes | yes / yes | 0 / 0 / 30 | 0 % / 0 % |
| Zbocze | 0.2 % | 0.6 % | P25 / P30 | yes / yes | yes / yes | 2 / 0 / 28 | 0 % / 0.6 % |
| Las — matecznik | 0 % | 0 % | P1 / P1 | yes / yes | no / no | 0 / 0 / 30 | 0 % / 0 % |
| Las — jar | 8.8 % | 9.2 % | P28 / P10 | yes / yes | yes / yes | 5 / 1 / 24 | 0 % / 0.2 % |
| Martwa strefa | 2.8 % | 2.8 % | P10 / P10 | yes / yes | yes / yes | 5 / 1 / 24 | 2.6 % / 2.6 % |

### Sentences the request can carry, with no text of any program

„Pomiar, który nazywają D-438 i D-448, nie pokazuje działania toporka: w żadnym przebiegu mapy postać go nie ma, bo na Zbocze nie trafia z poprzednich map włókno na sznur. Żadna mapa nie traci w nim kolejności ani rozwiązywalności.”

„Pomiar informacyjny, inny niż nazwany w D-438 i D-448: każde przejście zaczyna się z nowym toporkiem o liczbach ze środka przedziału (4 min, 30 użyć) w pierwszej kieszeni; wszystkie mapy, wszystkie programy wzorcowe, ziarna 1–500. Żadna mapa nie traci kolejności ani rozwiązywalności, a Las — matecznik dalej nie ma rozwiązanego ziarna. Najlepszy udział mapy rośnie najwyżej o 1 punkt procentowy (Las — wataha, z 46,6 % na 47,6 %), a przewaga mapy otwierającej nad otwieraną maleje najwyżej o 0,8 punktu. Nie zmieniono na nim żadnej liczby.”

## Other places that state what changed

Searched the tracked files outside `.the-way` for the old case names of Minor 5 and 6, „version 15, the one before”, „one before the current version”, „holds every item of the data”, „the four made items of the catalog”, „blows or the” at the end of a line, „a blow or a minute”, „the club's (D-472”, „30 reference programs”, „each of the 30” and „(30 programs”.

- Changed: the places of the findings alone; the search showed no other place that states what the fix altered.
- Left, and still true: „version 16 … one before the current version 17” in `tests/sim/saved-game.test.mjs` and `tests/sim/saved-game-pieces.test.mjs`; „(30 programs, about 5 minutes for one map)” in both copies of the skill, the count of today.
- Left, as outside the task: the comment of `withCatalogItems` in `tests/sim/saved-game.test.mjs:39`.
- Only named, a file of the foundation, for the return step: `foundations/decisions.md:13561` and the two lines after it, D-458 *Verification*, „For the refusal of a further piece … and for such a piece put on at the screen Postać, which no test holds yet” with its pair: the screen Postać is now held by the case of finding 2 (the refusal had its tests before).
- Only named: `foundations/decisions.md:6784`, D-387 *Verification*, „For the shortening of „Zbierz — Patyk” by a hatchet and the lowest end of the interval of its minutes, which no test holds yet”: cases of slice 8 hold it, and now the case of finding 4.
- Only named: `foundations/decisions.md` about line 7292, D-145 *Verification*, „and for the wear of a hatchet, which no test holds yet”: cases of slice 8 hold it, and the new cases quote D-145.

## Defects left uncorrected

- **Prettier, fails the gate.** `src/browser/sim/tools.ts`, `tests/sim/hatchet-gathering.test.mjs` and `tests/sim/skills.test.mjs` are not laid out as Prettier leaves them, so `prettier-source-format` of `tests/quality/test_quality_invariants.py` fails (the same command with the test's flags and patterns: exit 1, these three files). It entered with this change: `skills.test.mjs` passes at the base `f56b65ba`, the other two files did not exist there, and the commits of the change that touch the three are `d45b9573` and `ad48f5e4`. The fix is `node node_modules/prettier/bin/prettier.cjs --write` on the three files, in a commit of its own.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, the lines on `decision:`: named by the method, for the new cases.
- `balance/progression.mjs`, `balance/engine.mjs`, `tests/sim/reference-programs.mjs`, `src/browser/sim/data/maps.ts`, `creatures.ts` and `items.ts` by search and in ranges: blocking finding 3 and its probes.
- `src/browser/sim/tools.ts`, `gathering.ts`, and ranges of `run.ts`, `gear.ts`, `pieces.ts`, `skills.ts`, `data/skills.ts`, `data/actions.ts`; ranges and diffs of `src/browser/view/rule-panel.tsx`, `rule-list.tsx`, `program-editor.ts`: the tests of the findings and Minor 13.
- `src/browser/view/character-screen.tsx`, `team-lines.ts`, `src/browser/sim/loop.ts`, `.playwright/cli.phone.config.json`, and the helper scripts of the walk of slice 10: the walk of Minor 14.
- `tests/sim/gather.test.mjs`, `gear-wear.test.mjs` (ranges): the fixtures of the new cases.
- `tests/quality/test_quality_invariants.py`, the patterns of Prettier: the format failure.
- Rules a hook of this computer or the author's private instructions gave before a script, a commit and the change of a skill: a private rule file of the author, `git.md`, `knowledge_artifacts.md` of the author's private notes.

## Working copies

- `.runs/fix-whole/` in the task's worktree (logs, editing and comparing scripts, copies of files for Prettier, the outputs of the four measurements, whose tables stand below): removed before return.
- `.playwright-cli/` at the worktree's root, absent before (composed states, sending scripts, snapshots, console logs): removed. The browser session was closed and the local start stopped with `npm run local:stop` (1 start); its database under `.runs/local-start/` is the product's own file.
- Two files stood outside my directory for a moment and are removed: `.runs/fix-whole-lines.tmp`, an empty by-product of my first search, and `src/browser/view/_probe-base.ts`, the base text of `program-editor.ts` for the count of Minor 11, removed in the command that made it; `git status` was clean of both.
- No worktree or clone was made.
- Kept beside this report: `fix-whole-probe-stock.mjs` and `.out`, `fix-whole-probe-gear-held.mjs` and `.out`, `fix-whole-probe-editor-time.mjs` and `.out`, `fix-whole-seen-failing.txt`, `fix-whole-walk-compose.mjs`, `fix-whole-walk.out`, `a screenshot of the gear line at 360 px, looked at and kept in the task's worktree alone`.

## Unread material

- `plan.md`: lines 1 to 200 read (the foundation entries, slices 1 to 6 and the start of slice 7); the rest not read.
- Files I changed that I read in ranges around the places changed and not whole: `tests/sim/gear-acts.test.mjs`, `pieces.test.mjs`, `previous-programs.test.mjs`, `saved-game.test.mjs`, `catalog-loot-weapons.test.mjs`, `tests/view/program-editor.test.mjs`, `src/browser/sim/data/items.ts`, `saved-game.ts`, `wear.ts`.
- `guidelines/coding-browser-module.md`: read whole, but after the changes; no module of the view changed.
- Evidence the handoff allows: `executor-12-report.md` read to line 150 and by search, its tables by script; `executor-11-report-2.md` lines 5 to 30; `review-whole-probe-pockets.mjs` and `.out`, `review-whole-stryker-survivors.txt`: not read.

## Searches not found or unclear

- The Write tool of the harness refused the report as a file („Subagents should return findings as text”); it was written through the shell, as the handoff directs, since `task-cycle/remarks_check.py` reads it.

## Tables, for the description of the request

The instrument's output of the four runs of the informative measurement, in full and unchanged. First the 12 rows of the second tables put in the order of the game's data (each row copied unchanged from the four outputs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 93 % | yes | Las | 99.4 % | 93 % | yes |
| Las — wataha | 47.6 % | yes | Las — głębiej | 93 % | 47.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 93 % | 90 % | yes |
| Las — głębiej III | 82.2 % | yes | Las — głębiej II | 90 % | 82.2 % | yes |
| Las — głębiej IV | 69 % | yes | Las — głębiej III | 82.2 % | 69 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.6 % | yes | Las — głębiej | 93 % | 0.6 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.6 % | 0 % | yes |
| Las — jar | 9.2 % | yes | Las — wataha | 47.6 % | 9.2 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 9.2 % | 2.8 % | yes |

### Run 1: Skraj lasu, Las, Las — głębiej, II, III, IV

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P2 | 91.8 % | 755 | hunger 41 | 0 |
| Skraj lasu | P3 | 99.4 % | 653 | cold 1 | 2 |
| Skraj lasu | P4 | 99.8 % | 650 | cold 1 | 0 |
| Skraj lasu | P5 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P6 | 99.8 % | 682 | cold 1 | 0 |
| Skraj lasu | P7 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P8 | 99.4 % | 653 | cold 1 | 2 |
| Skraj lasu | P9 | 99.8 % | 650 | cold 1 | 0 |
| Skraj lasu | P10 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P11 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 500 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 500 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 99.8 % | 682 | cold 1 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 99.8 % | 660 | cold 1 | 0 |
| Skraj lasu | P24 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 99.6 % | 682 | cold 2 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P30 | 0 % | — | cold 500 | 0 |
| Las | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Las | P2 | 35.8 % | 748 | hunger 172, cold 149 | 0 |
| Las | P3 | 68.2 % | 767 | hunger 84, cold 73 | 2 |
| Las | P4 | 85 % | 694 | cold 75 | 0 |
| Las | P5 | 80 % | 712 | cold 100 | 0 |
| Las | P6 | 94 % | 480 | cold 30 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las | P8 | 68.2 % | 767 | hunger 84, cold 73 | 2 |
| Las | P9 | 95 % | 480 | cold 25 | 0 |
| Las | P10 | 99.4 % | 480 | cold 3 | 0 |
| Las | P11 | 80 % | 712 | cold 100 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P14 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 94 % | 480 | cold 30 | 0 |
| Las | P18 | 94 % | 480 | cold 30 | 0 |
| Las | P19 | 64.8 % | 596 | cold 176 | 0 |
| Las | P20 | 94 % | 480 | cold 30 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 94 % | 480 | cold 30 | 0 |
| Las | P24 | 99.4 % | 480 | cold 3 | 0 |
| Las | P25 | 97.8 % | 480 | cold 6, hunger 5 | 0 |
| Las | P26 | 98.6 % | 586 | cold 7 | 0 |
| Las | P27 | 99.4 % | 480 | cold 3 | 0 |
| Las | P28 | 99.4 % | 480 | cold 3 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las | P30 | 96.6 % | 480 | cold 10, hunger 7 | 0 |
| Las — głębiej | P1 | 0 % | — | combat 434, cold 66 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 371, cold 66, hunger 63 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 417, hunger 26, cold 57 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 432, cold 68 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 431, cold 69 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P8 | 11 % | 939 | combat 175, cold 151, hunger 119 | 0 |
| Las — głębiej | P9 | 41 % | 652 | cold 213, combat 82 | 0 |
| Las — głębiej | P10 | 92.8 % | 654 | combat 21, cold 15 | 0 |
| Las — głębiej | P11 | 25.4 % | 761 | cold 226, combat 147 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 386, combat 114 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 303, cold 102, hunger 95 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej | P24 | 92.8 % | 654 | combat 21, cold 15 | 0 |
| Las — głębiej | P25 | 32.2 % | 988 | cold 134, combat 122, hunger 83 | 0 |
| Las — głębiej | P26 | 83.6 % | 668 | combat 37, cold 45 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 93 % | 654 | combat 23, cold 12 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 399, combat 101 | 0 |
| Las — głębiej | P30 | 28.6 % | 1173 | cold 154, combat 121, hunger 82 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 447, cold 53 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 398, cold 50, hunger 52 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 431, hunger 23, cold 46 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 447, cold 53 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 442, cold 58 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 6.6 % | 973 | combat 179, hunger 134, cold 154 | 0 |
| Las — głębiej II | P9 | 39.6 % | 785 | cold 215, combat 87 | 0 |
| Las — głębiej II | P10 | 89.2 % | 753 | combat 33, cold 21 | 0 |
| Las — głębiej II | P11 | 15.4 % | 897 | cold 254, combat 169 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 406, combat 94 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 348, cold 75, hunger 77 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 415, cold 85 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 430, combat 70 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 89.2 % | 753 | combat 33, cold 21 | 0 |
| Las — głębiej II | P25 | 25 % | 1080 | combat 148, cold 142, hunger 85 | 0 |
| Las — głębiej II | P26 | 77.6 % | 768 | combat 64, cold 48 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 757 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 414, combat 86 | 0 |
| Las — głębiej II | P30 | 24.2 % | 1180 | cold 136, combat 154, hunger 89 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 444, cold 33, hunger 23 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 465, cold 26, hunger 9 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 467, cold 33 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 2 % | 861 | combat 234, hunger 123, cold 133 | 0 |
| Las — głębiej III | P9 | 38.4 % | 847 | cold 199, combat 109 | 0 |
| Las — głębiej III | P10 | 80.8 % | 826 | combat 72, cold 24 | 0 |
| Las — głębiej III | P11 | 2.8 % | 1013 | cold 303, combat 183 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 123, cold 377 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 419, cold 47, hunger 34 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 442, combat 58 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 453, cold 47 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 80.8 % | 826 | combat 72, cold 24 | 0 |
| Las — głębiej III | P25 | 19.2 % | 1106 | cold 133, combat 190, hunger 81 | 0 |
| Las — głębiej III | P26 | 64 % | 843 | cold 55, combat 125 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 82.2 % | 829 | cold 24, combat 65 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 434, combat 66 | 0 |
| Las — głębiej III | P30 | 13 % | 1216 | cold 124, hunger 82, combat 229 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 481, cold 19 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 462, cold 27, hunger 11 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 480, cold 16, hunger 4 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 481, cold 19 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 480, cold 20 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0.2 % | 1034 | combat 285, hunger 100, cold 114 | 0 |
| Las — głębiej IV | P9 | 35.2 % | 868 | combat 116, cold 208 | 0 |
| Las — głębiej IV | P10 | 67.8 % | 897 | cold 17, combat 144 | 0 |
| Las — głębiej IV | P11 | 0.2 % | 1363 | combat 213, cold 286 | 0 |
| Las — głębiej IV | P12 | 0 % | — | combat 176, cold 268, hunger 56 | 0 |
| Las — głębiej IV | P13 | 2.2 % | 882 | combat 384, cold 95, hunger 10 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 451, cold 35, hunger 14 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 67.8 % | 897 | cold 17, combat 144 | 0 |
| Las — głębiej IV | P25 | 8.8 % | 1067 | cold 123, combat 271, hunger 62 | 0 |
| Las — głębiej IV | P26 | 44.4 % | 889 | combat 231, cold 47 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 69 % | 897 | cold 16, combat 139 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 109, cold 391 | 0 |
| Las — głębiej IV | P30 | 6.6 % | 1123 | cold 103, combat 298, hunger 66 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 93 % | yes | Las | 99.4 % | 93 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 93 % | 90 % | yes |
| Las — głębiej III | 82.2 % | yes | Las — głębiej II | 90 % | 82.2 % | yes |
| Las — głębiej IV | 69 % | yes | Las — głębiej III | 82.2 % | 69 % | yes |

### Run 2: Pustkowie, Zbocze

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie | P22 | 0 % | — | cold 500 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie | P30 | 0 % | — | cold 500 | 0 |
| Zbocze | P1 | 0 % | — | cold 230, combat 266, hunger 4 | 0 |
| Zbocze | P2 | 0 % | — | combat 170, cold 221, hunger 109 | 0 |
| Zbocze | P3 | 0 % | — | combat 252, cold 186, hunger 62 | 0 |
| Zbocze | P4 | 0 % | — | cold 225, combat 275 | 0 |
| Zbocze | P5 | 0 % | — | cold 268, combat 231, hunger 1 | 0 |
| Zbocze | P6 | 0 % | — | cold 163, combat 337 | 0 |
| Zbocze | P7 | 0 % | — | cold 160, combat 339, hunger 1 | 0 |
| Zbocze | P8 | 0 % | — | combat 148, cold 262, hunger 88 | 2 |
| Zbocze | P9 | 0 % | — | cold 421, combat 77 | 2 |
| Zbocze | P10 | 0 % | — | combat 105, cold 87, hunger 308 | 0 |
| Zbocze | P11 | 0 % | — | cold 286, hunger 101, combat 113 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | combat 153, cold 347 | 0 |
| Zbocze | P14 | 0 % | — | combat 72, cold 244, hunger 184 | 0 |
| Zbocze | P15 | 0 % | — | combat 148, cold 214, hunger 138 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P18 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P19 | 0 % | — | cold 474, combat 26 | 0 |
| Zbocze | P20 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P21 | 0 % | — | cold 399, combat 101 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | cold 160, combat 339, hunger 1 | 0 |
| Zbocze | P24 | 0 % | — | combat 105, cold 87, hunger 308 | 0 |
| Zbocze | P25 | 0.6 % | 1849 | hunger 145, cold 248, combat 91 | 13 |
| Zbocze | P26 | 0 % | — | combat 103, hunger 300, cold 97 | 0 |
| Zbocze | P27 | 0 % | — | combat 471, cold 29 | 0 |
| Zbocze | P28 | 0 % | — | combat 98, cold 187, hunger 215 | 0 |
| Zbocze | P29 | 0 % | — | cold 399, combat 101 | 0 |
| Zbocze | P30 | 0.6 % | 1818 | hunger 162, cold 245, combat 78 | 12 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Pustkowie: no manual run; Zbocze: 100 manual runs, the stock not gathered in full).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.6 % | yes | Las — głębiej | 93 % | 0.6 % | yes |

### Run 3: Las — wataha, Las — jar, Martwa strefa

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wataha | P1 | 0 % | — | combat 494, cold 6 | 0 |
| Las — wataha | P2 | 0 % | — | combat 476, hunger 9, cold 15 | 0 |
| Las — wataha | P3 | 0 % | — | combat 487, cold 10, hunger 3 | 0 |
| Las — wataha | P4 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P5 | 0 % | — | combat 493, cold 7 | 0 |
| Las — wataha | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P8 | 0 % | — | combat 332, cold 84, hunger 84 | 0 |
| Las — wataha | P9 | 34 % | 971 | cold 196, combat 133, hunger 1 | 0 |
| Las — wataha | P10 | 46.8 % | 1015 | cold 19, combat 247 | 0 |
| Las — wataha | P11 | 0 % | — | combat 244, cold 256 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — wataha | P14 | 0 % | — | combat 462, cold 24, hunger 14 | 0 |
| Las — wataha | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P21 | 0 % | — | combat 155, cold 345 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P24 | 46.8 % | 1015 | cold 19, combat 247 | 0 |
| Las — wataha | P25 | 12 % | 1033 | hunger 65, cold 89, combat 286 | 0 |
| Las — wataha | P26 | 28 % | 1014 | combat 316, cold 44 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 47.6 % | 1017 | cold 18, combat 244 | 0 |
| Las — wataha | P29 | 0 % | — | combat 151, cold 349 | 0 |
| Las — wataha | P30 | 7.4 % | 1077 | combat 292, cold 97, hunger 74 | 0 |
| Las — jar | P1 | 0 % | — | combat 494, cold 6 | 0 |
| Las — jar | P2 | 0 % | — | combat 476, hunger 9, cold 15 | 0 |
| Las — jar | P3 | 0 % | — | combat 487, cold 10, hunger 3 | 0 |
| Las — jar | P4 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P5 | 0 % | — | combat 493, cold 7 | 0 |
| Las — jar | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P8 | 0 % | — | hunger 85, combat 291, cold 124 | 0 |
| Las — jar | P9 | 3.8 % | 586 | combat 404, cold 77 | 0 |
| Las — jar | P10 | 9.2 % | 586 | combat 387, cold 67 | 0 |
| Las — jar | P11 | 0 % | — | cold 290, combat 210 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — jar | P14 | 0 % | — | combat 462, cold 24, hunger 14 | 0 |
| Las — jar | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P21 | 0 % | — | cold 349, combat 151 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P24 | 9.2 % | 586 | combat 387, cold 67 | 0 |
| Las — jar | P25 | 0.2 % | 586 | combat 452, cold 35, hunger 12 | 0 |
| Las — jar | P26 | 4.2 % | 586 | combat 347, cold 132 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 9.2 % | 586 | combat 396, cold 58 | 0 |
| Las — jar | P29 | 0 % | — | cold 351, combat 149 | 0 |
| Las — jar | P30 | 0.2 % | 737 | combat 426, cold 37, hunger 36 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0.2 % | 540 | hunger 122, combat 377 | 0 |
| Martwa strefa | P9 | 1.6 % | 540 | combat 397, hunger 95 | 0 |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P11 | 0.6 % | 540 | combat 487, hunger 10 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 321, hunger 179 | 0 |
| Martwa strefa | P13 | 2.4 % | 540 | combat 481, hunger 7 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 1.8 % | 540 | combat 475, hunger 16 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P25 | 2.6 % | 540 | combat 487 | 0 |
| Martwa strefa | P26 | 2.2 % | 540 | combat 484, hunger 5 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 2.8 % | 540 | combat 470, hunger 16 | 0 |
| Martwa strefa | P30 | 2.6 % | 540 | combat 478, hunger 9 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — wataha: 4 manual runs; Las — jar: 4 manual runs; Martwa strefa: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — wataha | 47.6 % | yes | Las — głębiej | 93 % | 47.6 % | yes |
| Las — jar | 9.2 % | yes | Las — wataha | 47.6 % | 9.2 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 9.2 % | 2.8 % | yes |

### Run 4: Las — matecznik

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — matecznik | P1 | 0 % | — | combat 403, cold 97 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 325, cold 120, hunger 55 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 408, cold 64, hunger 28 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 410, cold 90 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 408, cold 64, hunger 28 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 410, cold 90 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 257, cold 167, hunger 76 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 257, cold 167, hunger 76 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 359, cold 141 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 394, cold 106 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 355, cold 145 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 352, cold 148 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 383, cold 117 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 389, cold 111 | 0 |
| Las — matecznik | P30 | 0 % | — | combat 355, cold 145 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — matecznik: no manual run).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — matecznik | 0 % | no | Las — wataha | 47.6 % | 0 % | yes |
