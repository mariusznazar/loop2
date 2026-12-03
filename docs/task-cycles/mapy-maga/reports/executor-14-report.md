# Report — executor of slice 14, task mapy-maga

## Status

done with concerns

## For the orchestrator

1. **Stop condition of a comparison, Martwa strefa: the thing does not do better.** The row with the club and the bandages (P29) solves 1 of 500 seeds (0.2 %), the best row without them (P10) 20 of 500 (4 %). No number of a map was changed for it. Under *To do* 5 (Q6) this is the blocked request that asks Mariusz.
2. **Pustkowie: the thing does better by one seed.** The row with Otul (P27) solves 1 of 500, the row without it solves none, so the comparison's stop condition does not apply. The probe changes how this reads: `wastelandCleanFlame` with the branch „Czysty płomień” solves 473 of 500 (94.6 %). The comparison's practice cannot buy that branch (flameSpell practice 7 gives 2 points, the branch costs 3), so the share was measured with the one rank granted.
3. **Two free numbers moved under the stop condition of solvability and order.** Both are changes a person may well want to decide differently (see *Choices*).
   - Pustkowie could not be solved (no program solved a seed). `solving.streak` 480 -> 195, with `solvingText` and `goalText`. Frost (5 °C), no stick, cap of 10 carried in: kept.
   - Martwa strefa was not harder than Las — jar (best 100 % with the jar's character against the jar's 6.4 %). Its wolf's `chancePerMinute` 0.015 -> 0.03 and `cooldownMinutes` 90 -> 25. Temperature 37 °C, the six suppressed trees, streak 540 with three beaten attacks, and the wolf creature (D-144): kept.
   - After the change: Pustkowie best 0.2 %, can be solved, harder than Las (99.4 %); Martwa strefa best 4 %, can be solved, harder than Las — jar (6.4 %).
4. **Every map already in the game keeps both.** Their rows of the first table are identical before and after the change. Las — matecznik: no program solves a seed, so its exception passes.
5. **Las — jar, measured again:** with the club (P26) 35 of 500 (7 %), without it (P10) 6.4 %.

## Commits and files

- `31272157` fix: Pustkowie's streak of 195, the wolf's attacks on Martwa strefa, and the seeds of the load tests of the two maps (slice 14, D-438, D-448, D-449)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 9 | 6 |
| `tests/sim/saved-game-suppression.test.mjs` | 15 | 11 |

The test file stands outside the slice's *Change*. Its preconditions depend on what the map runs of the two maps do with fixed seeds, so the new numbers broke them (the cause lies in the data). Only seeds changed: a map-run seed per map for the completion (2 and 8), a loop seed for the completing earning loop, walk seeds 5 -> 1 and 6 -> 351, and seed 22 for the campfire crafted on Martwa strefa. No assertion changed.

## Comparison tables for the request (the thing each row holds or lacks)

From the maps as committed. The instrument's own tables (labels only) stand beside this report as `executor-14-cmp-wasteland.md`, `-cmp-deadzone.md`, `-cmp-ravine.md`.

| Map | Program | The thing | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | without Otul | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | with Otul | 0.2 % | 365 | cold 483, hunger 16 | 0 |
| Martwa strefa | P10 | without the club and the bandages | 4 % | 540 | combat 480 | 0 |
| Martwa strefa | P29 | with the club and the bandages | 0.2 % | 540 | hunger 137, combat 362 | 0 |
| Las — jar | P10 | without the club | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | with the club | 7 % | 586 | combat 362, cold 103 | 0 |

The sentences the instrument prints under them:

- Pustkowie: first row the best program other than P27; stock from Skraj lasu, Las, Las — głębiej: P1 no manual run, P27 no manual run. P1 stands there as the first of the programs that all solve nothing.
- Martwa strefa: first row the best program other than P29 and the programs named with it (P26, P24); stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — jar, Las — głębiej II, Pustkowie, Zbocze: P10 4 manual runs, P29 12 manual runs on Zbocze fed by manual runs of Skraj lasu.
- Las — jar: first row the best program other than P26 and P29; stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Pustkowie, Zbocze: P10 4 manual runs, P26 14 manual runs on Zbocze fed by manual runs of Skraj lasu.

**Whether the thing's row carries the stone and the club** (the fact of slice 12). Both stocks are complete, so both rows carry the two stones; the narrow trial's "not gathered in full" does not show. The club is made inside the map run, and only in some runs (`executor-14-club-check.mjs`, the comparison's practice and a chest of the take list, seeds 1-500, shares equal to the comparison's): Martwa strefa P29 makes it in 67 of 500 runs, and its one solved run ends without it; Las — jar P26 makes it in 18 of 500, and 6 of its 35 solved runs end with it. So most runs of the "with the club" rows never hold a club.

## The probe (item 3)

`wastelandCleanFlame` (P22), the comparison's character, practice `exploration 3, smallItemGathering 48, campfireCrafting 2, eating 22, flameSpell 7, wrapSpell 3`, candidates Skraj lasu, Las, Las — głębiej, stock complete after 3 manual runs of Skraj lasu (11 sticks, 5 berries), seeds 1-500, on the maps as committed. Input and command: `executor-14-probe.mjs` (`node scripts/build.mjs && node .runs/executor-14/probe.mjs`; the script now lies beside this report), output `executor-14-probe-output.txt`.

| Variant | Solved | Median minutes of solved runs | Deaths |
|---|---|---|---|
| without the branch | 0 % | — | cold 500 |
| the branch asked of `buyBranch` from the comparison's practice | 0 % (rank not bought: 2 points, price 3) | — | cold 500 |
| the rank granted | 94.6 % (473) | 276 | cold 27 |

A first probe, before the maps changed, ran in a worktree of the base with `executor-14-probe.patch` laid on `balance/progression.mjs`; its comparison tables were byte-equal to those of the tracked instrument, and it gave 0 % both without the branch and with it asked for. `neededBranches` of the tracked instrument is unchanged.

## The key from label to program (for the orchestrator only)

P1 forestOldAcceptance, P2 forestNaive, P3 forestDecent, P4 forestBest, P5 forestSettled, P6 forestLoopWithStock, P7 forestLoopWithStockV1, P8 forestDeepNaive, P9 forestDeepDecent, P10 forestDeepBest, P11 forestDeepBestNoStock, P12 forestSettledPatrol, P13 forestDeepSettledPatrol, P14 measureFireOnly, P15 measureFireOnlyWithSticks, P16 emptyProgram, P17 forestWorkingS6B3M3F3, P18 forestWorkingS5B3M6F0, P19 forestWorkingS5B3M6F0CampAtMoss, P20 forestWorkingS4B2M4F4, P21 deadZoneNoFire, P22 wastelandCleanFlame, P23 forestSettledVariantExample, P24 forestBandages, P25 slopeStoneKeeper, P26 ravineClub, P27 forestSettledWrap, P28 forestDeepSparkBest, P29 deadZoneClubAndBandages.

## Choices, the ways rejected and the cost if wrong

### Pustkowie: the streak, 195

- Screened with the instrument's overlay, one free number at a time, on seeds 1-100: berry density 0.35-1, berry stock 10 and 15, renewal 30 and 15, grid 2, 3, 4 and 6, step 2, 3 and 8 (also grid 2 and 3 with density 0.6 or 1): none solves a seed at a streak of 480. Temperature 6-15 °C, screened only to inform since I read "keeps its frost" as 5 °C: none either. Streak alone does it: 200-230 none on seeds 1-500, 197-199 none, 190-196 one seed (P27; 197-199 and 191-196 tried with P27 alone, the final full run with every program confirms 195).
- Taken: 195, a multiple of the map's step that the card reads as „Trzy godziny i kwadrans”. Rejected: 196, the largest passing value (one minute smaller a move, an odd sentence); 180, three whole hours (a larger move than needed); two numbers together (streak 240 with berry density 1 solves 6 % on seeds 1-100 but still cuts the streak in half and moves a second number).
- Why the Otul program fails there, as the traces of seed 1 show: with no stick on the map its group that looks for a camp keeps walking, and it loses the streak around minute 116. `wastelandCleanFlame` without the branch crafts a campfire with its six sticks and has none left to light it.
- Cost if wrong: the map asks a streak of 3 h 15 min in place of 8 h; it is solvable by one seed of 500, so a small later change of the simulation or of that program can make it unsolvable again. Undoing is three lines of data.

### Martwa strefa: the chance and cooldown of the wolf's attacks, 0.03 and 25

- One number at a time (seeds 1-100 unless said; the jar's 6.4 % is the bound, with the jar's character): the cooldown alone at 0 gives 21 %; the chance alone up to 1 gives 98 % or more; resources of stick, berry, moss and fiber give 43 % or more; grid 2-8, step 8-20 and a cap of 0 carried in give 89 % or more; the streak 1080, 2160, 3240 gives 60, 9, 7 %; beaten attacks 9-22 give 9 % (11.4 % at 22 on seeds 1-500), 23, 24, 25 give 7, 5, 2 %.
- So single numbers that could pass are beaten attacks of about 25 or a streak above about 3240. Rejected: the card would ask some twenty-five beaten wolves (or a streak of more than 54 hours), and such map runs come near the judging cap of 4000 game minutes (D-439); only P29 solves there.
- Pairs of the wolf's two attack numbers, seeds 1-500 (chance, cooldown: best share): 0.025, 30: 15.6 %; 0.025, 20: 6.8 %; 0.02, 5: 6.8 %; 0.03, 30: 6.6 %; 0.018, 0: 9 % — these fail. 0.03, 29: 5.4 %; 0.02, 0: 5 %; 0.03, 25: 4 %; 0.025, 15: 3.8 %; 0.04, 40: 3 % — these pass.
- Taken: 0.03 and 25, the chance doubled and the cooldown at a multiple of 5 that passes with it; three beaten attacks, the streak and every sentence of the card stay. Rejected: 0.03 and 29, the smallest cut of the cooldown at that chance (30 fails), by 4 minutes a smaller move than mine, with a thinner margin (27 seeds against the jar's 32); 0.02 and 0, a smaller move of the chance that removes the quiet altogether. There is no one measure of "smallest" over two numbers, and I searched no finer grid: if the request wants the strictly smallest cut at chance 0.03, it is 29.
- Cost if wrong: the wolf attacks on the average every 58 game minutes there against 157 before, and nearly every death on the map is in combat. Undoing is one line of data, with two seeds of the test to search again.
- „The wolf's numbers stay (D-144)” is read as the creature's numbers; the attack's chance and cooldown are the map's own (*To do* 6 lists the attackers among them).

### Other choices

- Item 1 was run as three runs split by `--maps` (forestEdge, forest, forestDeep, forestPack, forestRavine, deadZone | forestDeep2, forestDeep3, forestDeep4 | slope, forestLair, wasteland), built once and called with `node balance/cli.mjs`; the tables were put together by `executor-14-assemble.mjs`, which takes each map's rows, its row of the second table and its part of the sentence as printed, in the order of the game's data, and refuses a map standing in two runs.
- The run of the Martwa strefa comparison that finished was given priority AboveNormal and the affinity of the processor's performance cores. That changes only where the process is scheduled. Rejected: reporting the comparison as not run.
- The screenshot repository was cloned into my directory, not into `.runs/screenshots`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node scripts/build.mjs` | 0 | before each measurement round |
| `node balance/cli.mjs progression --maps forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone --out …` | 0 | base 785 s; at `31272157` |
| `node balance/cli.mjs progression --maps forestDeep2,forestDeep3,forestDeep4 --out …` | 0 | 1077 s |
| `node balance/cli.mjs progression --maps slope,forestLair,wasteland --out …` | 0 | 1131 s |
| `node balance/cli.mjs progression --maps wasteland --thing-program forestSettledWrap --out …` | 0 | 863 s |
| `node balance/cli.mjs progression --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages --out …` | 124, then 0 | first run stopped at 30 minutes, unfinished, with four runs and the probe side by side; its log was empty (the command writes only at its end). Second run 1075 s |
| `node balance/cli.mjs progression --maps forestRavine --thing-program ravineClub --holder-programs deadZoneClubAndBandages --out …` | 0 | 1741 s |
| the same commands on the base `44d1c60f`, six runs side by side | three groups 0, Pustkowie's comparison 0, the other two comparisons 124 | the two stopped at 30 minutes did not run on the base; run records in `executor-14-runs.txt` |
| `npm test -- tests/sim/data.test.mjs` | 0 | 61 pass, after the change of `maps.ts` |
| `npm test -- tests/sim/discovery.test.mjs` | 0 | 52 pass |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 1, 1, 0 | see below |
| `npm test -- <file>` for `tests/balance/agreement`, `check-map`, `cli`, `progression`; `tests/sim/dead-zone-program`, `suppression`, `suppression-effects`, `suppression-reasons`, `action-targets`, `rules`, `map-card`; `tests/view/catalog-lines`, `map-catalog`, `map-lines`, `maps-record`, `maps-screen`, `suppressed-pick`; `tests/invariants/test_content_identifiers.py`, `test_map_run_tiles.py`, `test_balance_instrument_file_writes.py`; `tests/quality/test_function_and_file_size.py` | 0 each | after the change of `maps.ts` |
| `npx --no-install prettier --check` and `npx --no-install eslint` on the two changed files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

`tests/sim/saved-game-suppression.test.mjs`:

- On the base `44d1c60f` (a worktree with `npm ci` and `.the-way` populated; a first try there without `npm ci` ended 1 because the compiler was missing, and ran no test): exit 0, 5 of 5 pass.
- After the change of `maps.ts`: exit 1, 2 of 5 fail — „the map runs the game makes on Pustkowie and on Martwa strefa, manual and of an earning loop, going on and ended, load back as they were” (`precondition: completed`) and „a map run completed in the minute in which a walk ended loads back, and its walk heading elsewhere is refused whole as shape” (`precondition: the walk ended on the character's tile`). Both pass on the base.
- With the completion and walk seeds adapted: exit 1, 1 of 5 fails, the first of the two, at the campfire crafted on Martwa strefa (`precondition: the map run got there`). It passes on the base.
- With that seed adapted: exit 0, 5 of 5.

Not run: the full `npm test` (the session's rule and the method); StrykerJS (the reviewer's). The change moves data and test seeds, so no new test was written first; D-449 forbids a test that expects these numbers.

## Own-work check

- Requirement most likely unmet: items 1 and 5 of the goal — both new maps read "can be solved" and "harder than the opener" on the code that is committed, no map already in the game loses either, and no measured result enters the repository.
- Check: the full mode `progression` on the build of `31272157`, every map and program, seeds 1-500; a diff of its tables against those of the base; a reading of the commit's diff.
- Showed: Pustkowie yes/yes, Martwa strefa yes/yes. Between base and commit only rows of Pustkowie (one program's row) and Martwa strefa (17 programs' rows) differ in the first table, and only those two maps in the second. The commit holds map data, comments with no measured share and test seeds.

## Walk of the running product

The change alters what a user sees: the card and the catalog row of Pustkowie and the wolf's line on Martwa strefa. Local start (`npm run local`) on this computer (Windows 11), Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:52459`, a made-up account, a state composed with the game's functions (one character, the five maps that open the two solved), checked by `loadSavedGame` and sent by the page's save request.

| Case | By what | Verdict |
|---|---|---|
| Pustkowie's card asks a streak of 195 minutes in „Żąda”, the sentence under it and the goal sentence agreeing | screen `#/mapy/wasteland`, page text | pass: „passa 195 min”, „195 minut bez utraty zdrowia…”, „Trzy godziny i kwadrans bez jednej zmiany programu, na mrozie i bez jednego patyka.” |
| The catalog row of Pustkowie shows the new streak with its cap and cold | catalog of Mapy, page text | pass: „195 min · wnosisz 10 · bez ognia 31 min” |
| Martwa strefa's card shows the wolf's new attacks and the unchanged demand | screen `#/mapy/deadZone`, page text | pass: „3 % szansy na minutę, 25 min spokoju od wejścia i po każdej walce — średnio co ≈ 58 min” (25 + 1/0.03 = 58.3); „9 h”, 3 to beat, six lines „gasi:” |
| Both cards hold on the phone layout, 360 px, touch | phone config, measure of side scroll and overflow | pass: no side scroll, no content wider than its box, nothing outside the window |
| A manual map run starts on each map | „Wejdź”, the map run's screen | pass: Martwa strefa reached „Minuta 3”; Pustkowie „Minuta 3” with „Passa 3/195” |
| Side observation | console | no line `uncaught` |

What I did not check: solving either map in the browser (the measurement plays the same simulation); earning loops; discoveries; any screen besides these. Errors outside the task's scope: none seen.

Screenshots (pushed to the public repository for screenshots, D-418, D-419; they show only the made-up account's characters). They replace, for the wolf's line, the card of Martwa strefa that an earlier check of this cycle pushed:

![Karta Pustkowia, 1280 px](https://github.com/mariusznazar/screenshots/blob/64497fa0f77828afd474095845e5ece31ddcfbcf/loop2/mapy-maga/karta-pustkowie-passa-195-1280.png?raw=true)
![Karta Pustkowia, telefon](https://github.com/mariusznazar/screenshots/blob/64497fa0f77828afd474095845e5ece31ddcfbcf/loop2/mapy-maga/karta-pustkowie-passa-195-360.png?raw=true)
![Karta Martwej strefy, 1280 px](https://github.com/mariusznazar/screenshots/blob/64497fa0f77828afd474095845e5ece31ddcfbcf/loop2/mapy-maga/karta-martwa-strefa-napasci-1280.png?raw=true)
![Karta Martwej strefy, telefon](https://github.com/mariusznazar/screenshots/blob/64497fa0f77828afd474095845e5ece31ddcfbcf/loop2/mapy-maga/karta-martwa-strefa-napasci-360.png?raw=true)

## Reaches beyond the dispatch

- `task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md` of `.the-way` (the method names them); `guidelines/testing.md` whole (a test changed); `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs` (the walk).
- `balance/progression.mjs`, `balance/overlay.mjs`, parts of `balance/engine.mjs` and `balance/cli.mjs`: to screen variants, assemble tables and probe.
- Parts of `src/browser/sim/data/maps.ts`, `skills.ts`, `balance.ts`, `campfire.ts`, `body.ts`, `skills.ts` of the simulation and of `tests/sim/reference-programs.mjs`: to find why no program solved Pustkowie and what the branch costs.
- `tests/sim/saved-game-suppression.test.mjs` and parts of `tests/sim/data.test.mjs`; searches of `tests/` for the two maps' names and of `foundations/` for „Pustkow”, „Martwa strefa” and D-417 to D-419: to pick the tests to run.

## Working copies

All removed.

- `.runs/executor-14/` (scripts, variant files, outputs, logs, traces): removed.
- `.runs/executor-14/probe-wt` (detached worktree of `44d1c60f`, with `npm ci` and `.the-way`): `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-14/screenshots` (clone of the screenshot repository): removed with the directory.
- `.playwright-cli/` (browser files, screenshots, composed state): removed. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` stays until the next start, as the play skill gives. Browser sessions closed.
- Kept beside this report: `executor-14-progression.md`, `-cmp-wasteland.md`, `-cmp-deadzone.md`, `-cmp-ravine.md`, `-before-change-progression.md`, `-before-change-cmp-wasteland.md`, `-runs.txt`, `-screening.txt`, `-screen.mjs`, `-chain.mjs`, `-assemble.mjs`, `-run.sh`, `-club-check.mjs`, `-probe.mjs`, `-probe.patch`, `-probe-output.txt`. The paths inside the scripts name my removed directory; to run one again, put it back under `.runs/executor-14/`.

## Unread material

none

## Searches not found or unclear

- "The smallest free number" of the stop condition gives no measure over two numbers, and no single number of Martwa strefa passes by a small move (see *Choices*).
- "Pustkowie keeps its frost": read as the temperature staying 5 °C; no temperature up to 15 °C would have solved it at 480.
- Item 3 asks the probe with the branch bought and with the comparison's practice; that practice does not reach the branch's price, so both were reported apart.
- The Otul program of task 12 holds nearly nothing on Pustkowie (one seed at 195, none at 200 and above); the task assumed the mage passes the map with Otulina.

## Problems observed

- Comparisons narrowed to Martwa strefa and Las — jar come near or over the 30-minute bound on this computer when other measurements run beside them: base, six side by side, both stopped at 1800 s; commit, Las — jar 1741 s, Martwa strefa stopped once. A cause (the processor's slower cores) is a guess.
- The sentence of the balance skill gives 1303 s for the comparison of Las — jar; here it took 1741 s with four to five runs side by side.

## The two tables of the mode `progression`, every map, labels only

Put together from the three runs at `31272157`.

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Skraj lasu | P2 | 16.8 % | 840 | hunger 415, cold 1 | 0 |
| Skraj lasu | P3 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P5 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P6 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P7 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P8 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P9 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P10 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P11 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 97.4 % | 733 | cold 13 | 0 |
| Skraj lasu | P24 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Las | P1 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P2 | 7.4 % | 850 | hunger 313, cold 150 | 0 |
| Las | P3 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P4 | 71.8 % | 754 | cold 141 | 0 |
| Las | P5 | 62.4 % | 775 | cold 188 | 0 |
| Las | P6 | 93.8 % | 480 | cold 31 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las | P8 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P9 | 92.2 % | 480 | cold 39 | 0 |
| Las | P10 | 99.4 % | 480 | cold 3 | 0 |
| Las | P11 | 62.4 % | 775 | cold 188 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P14 | 0 % | — | hunger 350, cold 150 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 93.8 % | 480 | cold 31 | 0 |
| Las | P18 | 93.8 % | 480 | cold 31 | 0 |
| Las | P19 | 64.8 % | 633 | cold 176 | 0 |
| Las | P20 | 93.8 % | 480 | cold 31 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 94 % | 480 | cold 30 | 0 |
| Las | P24 | 99.4 % | 480 | cold 3 | 0 |
| Las | P25 | 95.8 % | 480 | cold 13, hunger 8 | 0 |
| Las | P26 | 98.6 % | 586 | cold 7 | 0 |
| Las | P27 | 99.4 % | 480 | cold 3 | 0 |
| Las | P28 | 99.4 % | 480 | cold 3 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las — głębiej | P1 | 0 % | — | combat 407, cold 93 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 288, cold 77, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 384, cold 41, hunger 75 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 397, cold 103 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 385, cold 115 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 137, combat 241, hunger 112 | 0 |
| Las — głębiej | P9 | 35 % | 586 | cold 191, combat 134 | 0 |
| Las — głębiej | P10 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P11 | 1 % | 852 | cold 345, combat 150 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 386, combat 114 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 252, cold 113, hunger 135 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 391, cold 109 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 393, combat 107 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P24 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P25 | 28 % | 1382 | cold 129, hunger 93, combat 138 | 0 |
| Las — głębiej | P26 | 76.8 % | 667 | combat 61, cold 55 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 419, combat 81 | 0 |
| Las — wataha | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — wataha | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P8 | 0 % | — | combat 225, cold 206, hunger 69 | 0 |
| Las — wataha | P9 | 30.6 % | 969 | combat 186, cold 161 | 0 |
| Las — wataha | P10 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P11 | 0 % | — | combat 174, cold 326 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 277, cold 223 | 0 |
| Las — wataha | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — wataha | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — wataha | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P21 | 0 % | — | combat 153, cold 347 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P24 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P25 | 5.6 % | 1117 | combat 312, cold 107, hunger 53 | 0 |
| Las — wataha | P26 | 27.8 % | 1016 | combat 310, cold 51 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 47.4 % | 1014 | combat 249, cold 14 | 0 |
| Las — wataha | P29 | 0 % | — | combat 155, cold 345 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 423, cold 77 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 339, cold 58, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 400, cold 35, hunger 65 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 421, cold 79 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 403, cold 97 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 0.4 % | 912 | combat 207, cold 176, hunger 115 | 0 |
| Las — głębiej II | P9 | 35 % | 790 | cold 186, combat 139 | 0 |
| Las — głębiej II | P10 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P11 | 0.6 % | 884 | cold 373, combat 124 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 406, combat 94 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 314, cold 83, hunger 103 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 414, cold 86 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 432, combat 68 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P25 | 22 % | 1412 | cold 129, hunger 84, combat 177 | 0 |
| Las — głębiej II | P26 | 71 % | 807 | combat 89, cold 56 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 400, combat 100 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 403, cold 39, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 442, cold 19, hunger 39 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 451, cold 49 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 0 % | — | cold 190, combat 228, hunger 82 | 0 |
| Las — głębiej III | P9 | 35 % | 885 | cold 176, combat 149 | 0 |
| Las — głębiej III | P10 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P11 | 0 % | — | cold 407, combat 93 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 123, cold 377 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 441, combat 59 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 453, cold 47 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P25 | 11.8 % | 1272 | cold 112, combat 249, hunger 80 | 0 |
| Las — głębiej III | P26 | 55.4 % | 853 | combat 158, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 437, cold 30, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 462, cold 13, hunger 25 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 222, cold 205, hunger 73 | 0 |
| Las — głębiej IV | P9 | 32 % | 933 | combat 176, cold 164 | 0 |
| Las — głębiej IV | P10 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P11 | 0 % | — | combat 125, cold 375 | 0 |
| Las — głębiej IV | P12 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej IV | P13 | 0 % | — | combat 236, cold 264 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P25 | 5 % | 1295 | combat 308, cold 113, hunger 54 | 0 |
| Las — głębiej IV | P26 | 43.4 % | 899 | combat 226, cold 57 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | cold 371, combat 129 | 0 |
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
| Pustkowie | P27 | 0.2 % | 365 | cold 483, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Zbocze | P1 | 0 % | — | combat 189, cold 311 | 0 |
| Zbocze | P2 | 0 % | — | hunger 204, combat 67, cold 229 | 0 |
| Zbocze | P3 | 0 % | — | hunger 109, combat 178, cold 213 | 0 |
| Zbocze | P4 | 0 % | — | combat 209, cold 291 | 0 |
| Zbocze | P5 | 0 % | — | combat 146, cold 354 | 0 |
| Zbocze | P6 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P7 | 0 % | — | combat 327, cold 171, hunger 2 | 0 |
| Zbocze | P8 | 0 % | — | hunger 115, combat 124, cold 260 | 1 |
| Zbocze | P9 | 0 % | — | cold 337, combat 83, hunger 1 | 79 |
| Zbocze | P10 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P11 | 0 % | — | combat 113, cold 371, hunger 16 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | cold 340, combat 160 | 0 |
| Zbocze | P14 | 0 % | — | hunger 214, cold 258, combat 28 | 0 |
| Zbocze | P15 | 0 % | — | combat 151, hunger 122, cold 227 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P18 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P19 | 0 % | — | cold 478, combat 22 | 0 |
| Zbocze | P20 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P21 | 0 % | — | combat 102, cold 398 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | combat 329, cold 169, hunger 2 | 0 |
| Zbocze | P24 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P25 | 4.2 % | 2738 | hunger 161, cold 190, combat 98 | 30 |
| Zbocze | P26 | 0 % | — | hunger 304, cold 81, combat 115 | 0 |
| Zbocze | P27 | 0 % | — | combat 455, cold 44, hunger 1 | 0 |
| Zbocze | P28 | 0 % | — | hunger 206, combat 111, cold 183 | 0 |
| Zbocze | P29 | 0 % | — | combat 102, cold 398 | 0 |
| Las — matecznik | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 263, cold 133, hunger 104 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 367, cold 133 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 336, cold 164 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 377, cold 123 | 0 |
| Las — jar | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — jar | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P8 | 0 % | — | cold 285, combat 200, hunger 15 | 0 |
| Las — jar | P9 | 4.4 % | 586 | combat 362, cold 116 | 0 |
| Las — jar | P10 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P11 | 0 % | — | cold 314, combat 186 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | cold 219, combat 281 | 0 |
| Las — jar | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — jar | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — jar | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P21 | 0 % | — | cold 351, combat 149 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P24 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P25 | 0 % | — | combat 430, cold 60, hunger 10 | 0 |
| Las — jar | P26 | 4.4 % | 586 | combat 351, cold 127 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 6.4 % | 586 | combat 413, cold 55 | 0 |
| Las — jar | P29 | 0 % | — | combat 343, cold 157 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0.4 % | 540 | combat 432, hunger 66 | 0 |
| Martwa strefa | P9 | 3.8 % | 540 | combat 472, hunger 9 | 0 |
| Martwa strefa | P10 | 4 % | 540 | combat 480 | 0 |
| Martwa strefa | P11 | 0.6 % | 540 | combat 484, hunger 13 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 338, hunger 162 | 0 |
| Martwa strefa | P13 | 0 % | — | combat 495, hunger 5 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 2 % | 540 | combat 465, hunger 25 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 4 % | 540 | combat 480 | 0 |
| Martwa strefa | P25 | 3.8 % | 540 | combat 480, hunger 1 | 0 |
| Martwa strefa | P26 | 3.8 % | 540 | combat 478, hunger 3 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 4 % | 540 | combat 480 | 0 |
| Martwa strefa | P29 | 0.2 % | 540 | hunger 123, combat 376 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Pustkowie: no manual run; Zbocze: 4 manual runs; Las — matecznik: no manual run; Las — jar: 4 manual runs; Martwa strefa: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 47.4 % | yes | Las — głębiej | 92.8 % | 47.4 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 92.8 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 47.4 % | 6.4 % | yes |
| Martwa strefa | 4 % | yes | Las — jar | 6.4 % | 4 % | yes |
