# Report — executor of Slice 15, the finished slice (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** Zbocze reads 99.4 % and stays harder than Las — głębiej, and Zbocze — grań passes after its frost went from 0 °C to -20 °C (98.6 % against Zbocze's 99.4 %, a margin of 4 seeds of 500); the raise of „nosidło ze skóry” stays 5; the fed stock attempt of the instrument is repaired; Las — wyręb now reads not harder than its opener, left to Slice 17.

## Concerns, in order of weight

1. **The stock of the carrier and of the tunic hangs on `forestClearcutMaker` (P36) being the best program of a wolf map, by very little.** On Las — głębiej IV, which gives the stock in the final measurement, it solves 100 % with a median of 864 against 865 of `wastelandDenFight` (P34). On Las — wyręb it solves 100 %, with P37 at 99.8 % and `slopeRidgeTunic` (P39) at 99.6 % with a median of 1042 against its 1044. A program of Slice 16 that becomes the best on both and brings neither thing leaves the stocks of P37 and P39 incomplete, and both figures of this slice fall. It happened once while I built the programs: a program of Zbocze with „Druga skóra” took Las — wyręb from a maker without it.
2. **Zbocze — grań passes by 4 seeds of 500.** At -24 °C the margin on seeds 1-100 is wide (90 % against 100 %), see *Choices*.
3. **Las — wyręb reads not harder than Las — głębiej IV** (100 % against 100 %, before this slice 92.6 % against 100 %), by the maker; Slice 17 (answer 2 of the second handoff).
4. **The comparisons of Slice 14 are stale** for the request: the four new programs all walk or wander to other fields, so a new comparison of Las — wyręb has to name `forestClearcutMaker,slopeStoneCarrier,slopeRidgeFire,slopeRidgeTunic` among `--holder-programs`; on Pustkowie — legowisko the best program without „Podmuch” is now P39 (22.6 %) in place of P34 (22.4 %), the row with it unchanged (P35, 98 %). Not measured anew here.
5. **The screen „Postać” showed no slot „Plecy”** on the walk (below, *Walk*). It is no part of this slice's *Change*; I did not find out which slice brings it.

## Commits

Branch `task/sciany-drabiny`, base `0d08b3ae`, nothing pushed to it, worktree clean at `760a138f`.

- `36780cdd` test: a fed stock attempt is fed by a supplier that is none of the maps that open the candidate, failing until the attempt opens the supplier's map
- `5031a960` fix: the state of a fed stock attempt holds solved the supplier's map and the maps that open it
- `504f8f95` test: the four reference programs and what they name
- `760a138f` feat: Zbocze — grań lies at -20 °C in place of 0 °C

| File | Added | Removed |
|---|---|---|
| `balance/progression.mjs` | 8 | 5 |
| `tests/balance/progression-feed.test.mjs` | 39 | 1 |
| `tests/sim/reference-programs.mjs` | 165 | 1 |
| `src/browser/sim/data/maps.ts` | 5 | 3 |

`src/browser/sim/data/items.ts` and `tests/invariants/test_map_run_tiles.py` are unchanged: the raise stays 5 and no stock changed.

## The repair of the instrument (answer 1)

`stockState` takes the maps the attempt makes runs of; a fed attempt names the candidate's map and the supplier's, and each is solved in its state together with the maps that open it. The new case lays a made-up map „Store”, opened by „Pit”, as the supplier of „Quarry”, which neither opens.

- Before the repair: `npm test -- tests/balance/progression-feed.test.mjs`, exit 1, 13 pass, 1 fail, `Error: send: map feedStore is not available`.
- After it: the same command, exit 0, 14 pass.

## The new reference programs

| Label | Identifier | What it is | Names (`REFERENCE_PROGRAM_NEEDS`) |
|---|---|---|---|
| P36 | `forestClearcutMaker` | the maker: „Otul”, no campfire, fights with „Iskra”, stick and kick; makes the rope, „nosidło ze skóry” and „kaftan ze skóry” and brings both out; throws out the fangs; takes 8 berries and 2 sticks; wears nothing | `secondSkin`, `strongerSpark` |
| P37 | `slopeStoneCarrier` | Zbocze: „Otul”, the same fight, stones up to ten, „Wyrzuć — skóra wilka” and „Wyrzuć — kieł wilka” while it holds fewer than ten; takes 4 berries and 2 sticks | `secondSkin`, `strongerSpark`; gear `hideCarrier` |
| P38 | `slopeRidgeFire` | Zbocze — grań without clothing: „Otul”, and below 35.6 degrees a campfire it lights, walks to or builds; takes 2 sticks and 7 berries | `secondSkin`, `strongerSpark` |
| P39 | `slopeRidgeTunic` | the rules of P38 with „kaftan ze skóry” worn | `secondSkin`, `strongerSpark`; gear `leatherTunic` |

No program wears the fibre set: no stock holds it. The comment over `SPARK_FIGHT` now says „a creature” where it said „a bear”.

## For the request's description

All figures of this section on seeds 1-500 at `760a138f`, on 19 threads, unless a row says otherwise. No result is in the repository (D-429). The full outputs are `executor-15-probe-ladder-500.md` and `executor-15-probe-wall-500.md` beside this report.

### The whole ladder

`npm run --silent balance -- progression --out .runs/executor-15/ladder500.md`, exit 0, 7 min 25 s.

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 100 % | no |
| Las — głębiej | 100 % | yes | Las | 100 % | 100 % | no |
| Las — wataha | 93.6 % | yes | Las — głębiej | 100 % | 93.6 % | yes |
| Las — głębiej II | 100 % | yes | Las — głębiej | 100 % | 100 % | no |
| Las — głębiej III | 100 % | yes | Las — głębiej II | 100 % | 100 % | no |
| Las — głębiej IV | 100 % | yes | Las — głębiej III | 100 % | 100 % | no |
| Las — wyręb | 100 % | yes | Las — głębiej IV | 100 % | 100 % | no |
| Pustkowie | 100 % | yes | Las | 100 % | 100 % | no |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Zbocze | 99.4 % | yes | Las — głębiej | 100 % | 79.6 % | yes |
| Zbocze — grań | 98.6 % | yes | Zbocze | 99.4 % | 98.6 % | yes |
| Las — matecznik | 29.6 % | yes | Las — wataha | 93.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 93.6 % | 23 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 99.8 % | 2.8 % | yes |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 3 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 3 manual runs; Las — głębiej III: 3 manual runs; Las — głębiej IV: 5 manual runs; Las — wyręb: 3 manual runs; Pustkowie: 4 manual runs; Pustkowie — legowisko: 2 manual runs; Zbocze: 2 manual runs; Zbocze — grań: 3 manual runs; Las — matecznik: 2 manual runs; Las — jar: 3 manual runs; Martwa strefa: 4 manual runs).

Against the ladder of Slice 14 on the base: Zbocze 0.2 % to 99.4 %, harder both times; Zbocze — grań 98.8 %, not harder, to 98.6 %, harder.

**What the programs do to the maps before Zbocze**: Las — wyręb 92.6 % to 100 %, **Harder: yes to no**. Las, Las — głębiej, II, III, IV and Pustkowie stay 100 % and not harder; Las — wataha 93.6 % and Pustkowie — legowisko 98 % stay harder. After Zbocze: Las — jar 99.6 % to 99.8 %, Las — matecznik 29.6 % and Martwa strefa 2.8 % unchanged.

Rows of the new programs and their neighbours:

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — głębiej IV | P34 | 100 % | 865 | none | 0 |
| Las — głębiej IV | P36 | 100 % | 864 | none | 0 |
| Las — wyręb | P34 | 92.6 % | 1083 | hunger 13, cold 14, combat 10 | 0 |
| Las — wyręb | P36 | 100 % | 1044 | none | 0 |
| Las — wyręb | P37 | 99.8 % | 1075 | cold 1 | 0 |
| Las — wyręb | P39 | 99.6 % | 1042 | hunger 2 | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko | P39 | 22.6 % | 240 | combat 387 | 0 |
| Zbocze | P25 | 0.2 % | 2202 | hunger 156, cold 243, combat 87 | 13 |
| Zbocze | P30 | 0.2 % | 1554 | hunger 160, cold 247, combat 81 | 11 |
| Zbocze | P37 | 99.4 % | 480 | hunger 3 | 0 |
| Zbocze — grań | P28 | 14.4 % | 1191 | cold 280, combat 143, hunger 5 | 0 |
| Zbocze — grań | P31 | 23.8 % | 1318 | cold 302, combat 78, hunger 1 | 0 |
| Zbocze — grań | P32 | 14.4 % | 795 | cold 340, combat 87 | 1 |
| Zbocze — grań | P38 | 40.4 % | 752 | cold 202, combat 50, hunger 46 | 0 |
| Zbocze — grań | P39 | 98.6 % | 574 | combat 1, cold 5, hunger 1 | 0 |

### Zbocze

Data row, **no number changed**: grid 5 × 5, entrance drawn, 7 °C, step 8 min; stone density 0.3 stock 15, no renewal; stick 0.5 / 8 / 40 min; berry 0.4 / 6 / 50; mushroom 0.3 / 5 / 60; herb 0.3 / 5 / 60; wolf 0.004 a minute, calm 240; streak 480 and 10 stones in the backpack; opened by Las — głębiej. Both checks pass, so question 10.1 a asks for no change.

„nosidło ze skóry”: 2 skóry wilka and 1 sznur, 20 min, **raise 5, kept**.

**The raise tried.** `node .runs/executor-15/lab.mjs jobs --spec .runs/executor-15/zbocze-probe.mjs --base <captured inputs> --seeds <seeds> --out <file>`: the instrument's `measureProgram` with the raise laid by an overlay on `ITEMS`; the inputs for seeds 1-500 captured by `lab.mjs chain --spec spec-none.mjs --seeds 1-500 --maps slope` (about 5 min; its Zbocze rows 99.4 % and 79.6 % are those of the ladder), for seeds 1-100 by the same chain over every map at an earlier frost of Zbocze — grań, which stands after Zbocze. The probe on 500 seeds took 40 s.

| Raise | P37, carrier from its stock, seeds 1-100 | P37, seeds 1-500 | P25 (campfire), carrier given as the caller's gear, seeds 1-100 | P25, seeds 1-500 |
|---|---|---|---|---|
| 1 | 100 % | 99 % | 0 % | 0.2 % |
| 2 | 100 % | 99.2 % | 1 % | 0.6 % |
| 3 | 100 % | 99.2 % | 1 % | 0.6 % |
| 5 | 100 % | 99.4 % | 1 % | 1.2 % |
| 7 | 100 % | 99.4 % | 2 % | 2.2 % |
| 10 | 100 % | 99.4 % | 3 % | 3.8 % |

P25 takes 8 sticks, which the stock that holds the carrier cannot give, so the carrier is given to it.

**Carrier and „Wyrzuć”** (same probe, seeds 1-500, `executor-15-probe-zbocze-500.txt`):

| P37 | Zbocze's own character | With the character of Las — głębiej (its stock holds no carrier) |
|---|---|---|
| carrier and „Wyrzuć” | 99.4 % | 79.6 % |
| carrier, no „Wyrzuć” | 99.4 % | 73.8 % |
| no carrier, „Wyrzuć” | 84 % | 79.6 % |
| neither | 79.8 % | 73.8 % |

### Zbocze — grań

Data row: grid 5 × 5, entrance drawn, **-20 °C (was 0 °C; required by „harder than Zbocze”, D-448)**, step 8 min; stick density 0.2 stock 4, renews in 40 min; berry 0.3 / 6 / 50; wolf 0.006 a minute, calm 200; streak 540; opened by Zbocze; no cap carried in or out.

Check and comparison: `npm run --silent balance -- progression --maps slopeRidge --thing-program slopeRidgeTunic --out .runs/executor-15/wall500.md`, exit 0, 4 min. No holders: no other reference program wears clothing (the maker makes the tunic and does not wear it).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Zbocze — grań | 98.6 % | yes | Zbocze | 99.4 % | 98.6 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Zbocze — grań | P38 | 40.4 % | 752 | cold 202, combat 50, hunger 46 | 0 |
| Zbocze — grań | P39 | 98.6 % | 574 | combat 1, cold 5, hunger 1 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P39 and then with P39, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Zbocze — grań, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze: P38 3 manual runs, P39 3 manual runs).

What the rows stand for: P38 casts „Otul” and keeps a campfire without clothing; P39 is the same rules in „kaftan ze skóry”. The wall refuses neither entry nor solving without clothing: no rule of the data does, and P38 solves 40.4 %.

**The frost tried**, seeds 1-100, with Zbocze's character (`executor-15-probe-ridge.mjs`, `-ridge-100.txt`); the third column is P39 without its campfire group, no reference program:

| Ambient temperature | P38 | P39 | P39 without the campfire |
|---|---|---|---|
| 0 °C (before) | 100 % | 100 % | 100 % |
| -12 °C | 84 % | 100 % | 100 % |
| -16 °C | 38 % | 99 % | 99 % |
| -18 °C | 35 % | 98 % | 97 % |
| **-20 °C** | 31 % | 97 % | 96 % |
| -24 °C | 21 % | 90 % | 94 % |
| -28 °C | 7 % | 38 % | 0 % |
| -32 °C | 6 % | 33 % | 0 % |

Zbocze's best on seeds 1-100 with these inputs is 100 %.

## Checks

Run from the worktree's root, on the content of `760a138f`. Each `npm test -- <file>` builds first. The full gate was not run, by the handoff.

| Command | Exit |
|---|---|
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 (6 OK) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66) |
| `npm test -- tests/sim/traits.test.mjs` | 0 (16) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (21) |
| `npm test -- tests/balance/progression-feed.test.mjs` | 1 before the repair, then 0 (14) |
| `npm test --` each of `tests/sim/map-card.test.mjs`, `acceptance.test.mjs`, `catalog-maps.test.mjs`, `tests/balance/cli.test.mjs`, `check-map.test.mjs`, `progression.test.mjs`, `progression-character.test.mjs`, `threads.test.mjs`, `tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `npx prettier --check` and `npx eslint` on the four changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | **1**, 5 errors, „the quotation stands in no binding sentence of `D-188`” (`tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158`), left to other slices by the first handoff |
| the same on a worktree of the base `0d08b3ae` | **1**, the same 5 errors |
| progression of every map and comparison of Zbocze — grań, seeds 1-500 | 0 |

The defect's probe `executor-15-probe-feed.mjs` exits 0 with the repair. No check or measurement ran longer than 15 minutes; the longest was the full ladder, 7 min 25 s.

## Own-work check

- **Requirement judged most likely unmet:** the *Goal*'s programs that **wear** „nosidło ze skóry” and clothing. A stock that lacks a named piece leaves the slot empty and still prints a row, also with the character Zbocze — grań is compared with Zbocze with.
- **Check:** `node .runs/task-cycles/sciany-drabiny/reports/executor-15-probe-ownwork.mjs` after `npm run build`: the mode `progression` on seeds 1-500 for Zbocze and Zbocze — grań; for each measurement of P37 and P39 it puts the program's gear on from the row's stock with the instrument's `wornFromStock` and fails where the named piece of P37 on Zbocze, or of P39 on the wall in either character, is not worn from a complete stock.
- **Showed:** exit 0 (about 5 min; `executor-15-probe-ownwork.log`). P37 on Zbocze: stock complete from Las — głębiej IV in 2 runs, worn. P39 on the wall, with Zbocze's character and with its own: complete from Las — głębiej IV in 3 runs, worn. With the character of Las — głębiej the stock of P37 is not complete and the carrier is not worn, as expected: that is the 79.6 % of the ladder.

## Walk through the running product

The slice changes the card, the catalog row and the body notes of Zbocze — grań; the raise of the item did not change. Windows 11, Git Bash; browser: the one of `playwright-cli` 0.1.22, page area 1280 × 720; local start of `npm run local` at `https://127.0.0.1:59891`, made-up account `walk15@example.test`; state composed by `executor-15-probe-walk-compose.mjs` with the simulation's functions and sent by the page's own save request (a walk aid, not a state reached by play): 2 skóry wilka, 1 sznur, 1 kaftan ze skóry and berries in the chest, the maps that open the wall solved.

| Case | By what | Verdict |
|---|---|---|
| The catalog row of Zbocze — grań gives the time without fire for -20 °C (2 degrees at 0.114 a minute) | page snapshot | pass: „9 h · bez ognia 17 min · krok 8 min” |
| The card shows the data row | page text and a screenshot | pass: „17 min — otoczenie -20 °C”, 5 × 5, krok 8 min, wilk 0,6 % and 200 min, patyk ≈ 5 z 25 po 4, jagoda ≈ 8 z 25 po 6, „540 minut…”, „Wejdzie: skóra wilka 2, sznur 1, kaftan ze skóry 1, jagoda 6” |
| In a run the character puts the tunic on, makes the carrier from 2 hides and 1 rope, puts it on, and the backpack's height rises by 5 | page text and chronicle | pass: „Zakłada kaftan ze skóry”, „Wytwórz — Nosidło ze skóry”, „zostało … z 20 min”, „Zakłada nosidło ze skóry”, „Plecak 6/20” |
| The note of „Temperatura” gives the cooling with the tunic worn | page text | pass: „Otoczenie -20 °C: temperatura spada tu o 0,08436 °C na minutę w tym, co postać ma na sobie” (0.114 × 0.74) |
| The card of the crafting: the window of the rule „Wytwórz” | page snapshot and a screenshot | pass: „Wytwórz — Nosidło ze skóry (2 skóry wilka, 1 sznur)”, 20 min |
| The raise itself on a card | Wiedza and the rule window | no card I opened states the raise; Wiedza lists the item by its name |
| side observation | console, screens passed | 0 errors after sign-in (the two lines before it are of the page with no session); the card writes „-20 °C” with a hyphen; the line „Plecak 6/20” stood in the page's text but I did not get it into a screenshot at this size (not looked into); „Postać” during the run shows the slots Głowa, Tułów, Nogi, both hands and three pockets, **no „Plecy”** |

Screenshots, published by D-418 and D-419 to `mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, commit `68419d8d6fb412aa6905e555025439c9fb14dfdf`:

![Card of the map Zbocze — grań at -20 °C](https://github.com/mariusznazar/screenshots/blob/68419d8d6fb412aa6905e555025439c9fb14dfdf/loop2/sciany-drabiny/card-ridge-minus-20.png?raw=true)

![Window of the rule „Wytwórz — Nosidło ze skóry” in a run on Zbocze — grań](https://github.com/mariusznazar/screenshots/blob/68419d8d6fb412aa6905e555025439c9fb14dfdf/loop2/sciany-drabiny/rule-window-craft-carrier.png?raw=true)

**What I did not check:** a solved run of either map in the browser (hours of game time); „Wyrzuć” and a wolf's loot in the browser; the phone layout (no layout changed); the card of Zbocze (no number changed); the slot „Plecy” on any other screen.
**Errors outside the task's scope:** none established. No requirement of my slice is left to a later slice.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| A new maker (P36) as the source of the carrier and the tunic | Adding lines of „Przynieś” and making rules to programs of earlier slices | one more program; concern 1 |
| The maker holds `secondSkin` and takes 8 berries: with 7 and no „Druga skóra” it read 98.2 % on Las — wyręb on seeds 1-500, below the program of Zbocze (99.8 %), and no stock held the carrier | Dropping `secondSkin` from P37 (it read 99 % there, still above 98.2 %) | a stronger maker makes Las — wyręb easier |
| P37 lives on „Otul” and holds `secondSkin` (without it, in a probe on an earlier chain, 97.8 % against 99.4 %) | A campfire program of Zbocze wearing the carrier: P25 with it reads 1.2 % | a high Zbocze leaves little room above it for the wall |
| Raise 5 kept: P37 gains nothing beyond it and no check asks another (D-449) | 7 or 10, which lift the campfire program a little; `tests/sim/saved-game.test.mjs` writes the heights 20 and 21 out, outside this slice | one number of data |
| The pair of the wall: the best program without clothing I found, which keeps a campfire, and the same rules in the leather tunic | The fibre set (no stock holds it); a clothed program with no campfire (96 % at -20 °C, below P39) | a better program without clothing than P38 would raise the first row of the comparison |
| -20 °C: at 0 °C the wall is not harder (100 % against 100 % on seeds 1-100), at -16 °C it passes by one seed of 100, at -20 °C by three; below the -13 °C at which „Otul” alone stops holding a bare body warm | -24 °C: a wider margin (90 % on seeds 1-100), but there the clothed program without a campfire is better than P39, and the map is colder than the check needs; fewer sticks instead of frost (P39 hardly depends on them) | concern 2: one number of data |

## Reaches beyond the dispatch

- Those of the first report.
- `balance/cli.mjs`, `engine.mjs` (parts); `tests/balance/progression-feed.test.mjs` whole; `tests/quality/eslint-size-rules.mjs` and D-425 by its identifier, for the size of `balance/progression.mjs`.
- View sources, parts (`map-lines.ts`, `body-row.ts`, `gear-lines.ts`, `rule-panel.tsx`) and `.claude/skills/loop2-play/compose-state.mjs`, for the walk.

## Working copies

- `.runs/executor-15/` (made anew for this part): probe scripts, logs, measurement outputs, the walk's composer, a worktree of the base at `.runs/executor-15/base` (removed with `git worktree remove --force`, then `git worktree prune`) and a clone of the screenshots repository. Removed whole.
- `.playwright-cli/`: the composed state, the send file, screenshots and the CLI's files. Removed whole. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` is the product's own.
- Kept beside this report: `executor-15-probe-ladder-500.md`, `-wall-500.md`, `-lab.mjs`, `-zbocze.mjs`, `-zbocze-100.txt`, `-zbocze-500.txt`, `-ridge.mjs`, `-ridge-100.txt`, `-spec-none.mjs`, `-ownwork.mjs`, `-ownwork.log`, `-walk-compose.mjs`, `-checks.txt`. The lab and the specs run from `.runs/executor-15/` under the names `lab.mjs`, `spec-none.mjs`, `zbocze-probe.mjs`, `ridge-probe.mjs`.
- Of the files the first report kept, `executor-15-probe-ridge-frost.mjs`, `-ridge-frost.txt` and `-chain.txt` I removed as drafts superseded by the measurements above; `-spec-chain.mjs`, `-feed.mjs` and `-feed.diff` remain.
- I put no file into the session's scratch directory or the system's temporary directory; the harness keeps the output of background commands there by itself, and the existing tests make and remove their own directories.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for the count of reference programs („35 programs”, „30 reference programs”, `REFERENCE_PROGRAMS).length`), for `slopeRidge` and „grań”, and for the wording of the stock state („its chain”).

- Changed, in my *Change*: the comment of Zbocze — grań in `maps.ts`; the comments of `stockState` in `balance/progression.mjs`; the header of `progression-feed.test.mjs`; the comment over `SPARK_FIGHT`.
- Named, not changed, **outside my *Change***: `.claude/skills/loop2-balance/SKILL.md:121` and `.agents/skills/loop2-balance/SKILL.md:121` say „35 programs, about 1 minute for one map”; there are 39, and the time was not measured anew.
- Named, not changed, **outside my *Change***: the section „Timing” of both copies says a run of `progression` over every map has no measured time; one reading here, on seeds 1-500, 19 threads, 39 programs: 7 min 25 s. The „all 30 reference programs took 56 seconds” of line 420 records a past measurement.

## Unread material

none

## Searches not found or unclear

- A card of the game that states by how much „nosidło ze skóry” raises the backpack: not found on the screens walked; the *Goal* speaks of „the cards … of the crafting of „nosidło ze skóry” show the tuned numbers”.
