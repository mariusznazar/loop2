# Report — correction 1, part B (task cycle `sciany-drabiny`)

**Status:** questions

Pustkowie, an old map, now reads „not harder than its opener” (Las): its own „Otul” program and the programs of Las — wyręb solve 100 % of its runs with Las's character, against Las's 94 %. By the handoff I changed nothing of it and stopped the work that depends on it (Pustkowie — legowisko, opened by Pustkowie). Las — wyręb is retuned and passes. Zbocze — grań and Las — matecznik pass without a change. A second question: the club no longer reaches Las — matecznik's character. Matecznik still passes without it.

## Questions

1. **Pustkowie (an old map, main's numbers) is not harder than Las.** Under the rule, seeds 1-500, Las's character: the programs that count on Pustkowie solve it in 100 % of the runs: P32 `forestClearcutRoam`, P36 `forestClearcutMaker` (both written for Las — wyręb, which stands before Pustkowie in the data), P33 `wastelandWrap` (written for Pustkowie, answer 5 a). Las's best, P7 `forestLoopWithStockV1`, solves 94 %. To pass, Pustkowie's best share with Las's character has to fall below 94 %, which is 31 more lost runs of 500. The cause is not the programs of Las — wyręb alone. With them left out, P33, Pustkowie's own program with „Otul”, still solves 100 %. P22 `wastelandCleanFlame`, the wood program, solves 0 % with Las's character, since Las's practice buys no „Czysty płomień”. Las counts no program with „Otul”. So the check compares a map that asks for „Otul” with a map whose programs have none.
   - Measured, for the question only, nothing changed (`correction-1-b-variants-pustkowie-500.txt`, with Las's character): Pustkowie's best counting program stays at 98.6 % to 100 % at a streak of 300, 400 or 480, at 0 °C, at -3 °C, and with a berry stock of 3. No single number within reach brings it below 94 %.
   - The ways I see:
     - (a) Let Pustkowie through as not harder than Las. Recorded as an exception in D-448, or by the human's word in the request. Cost: the check says nothing of Pustkowie.
     - (b) Make Pustkowie much harder. Probably a far deeper frost or a cap well below 10. That is a large change of an old map, and no variant I tried was enough.
     - (c) Change the rule so that Pustkowie is compared with what counts on it. For example, a program written for a map counts on the maps after it only within the opener chain of that map, or a map's own programs are excluded from the comparison with its opener. That changes D-438 and D-448 again.
   - I recommend (a), with the reason written down: Pustkowie is the map of „Otul”, and its opener Las counts no „Otul” program. Weak point: the check of „harder than the opener” then has an exception on the second branch of the ladder.
   - **Depends on it:** Pustkowie — legowisko, whose check compares it with Pustkowie's best share. Today: 98 % against 100 %, 10 runs of margin on 1-500, 3 on 1-100, so it passes. If Pustkowie gets harder (way b), legowisko must be retuned against the new share. Measured for that (`correction-1-b-variants-legowisko-500.txt`, Pustkowie's character): the program with „Podmuch” solves 98 % at the bear's calm of 50 (today) and 40, 95.2 % at 30, and 97.8 % with a chance of 0.03. The programs without „Podmuch” fall from 22.4 % to 7.8 %-16.6 %. I left legowisko unchanged.
2. **The club no longer reaches Las — matecznik** (and so not Martwa strefa either). Matecznik passes: 38.6 % on 1-500 (34 % on 1-100) with the character's stock of `forestLairClub` „not gathered in full after 100 runs”. Slice 17 had 54.8 % with the club.
   - Cause, verified (`correction-1-b-probe-lair-stock.txt`): the list is one stone and the club. Zbocze's best program, `slopeStoneCarrier`, now lives through runs from an empty chest and brings 60 stones out of 100 runs. It makes no club, since its rope needs fibre the empty chest lacks and Zbocze lays none.
   - Because that attempt holds the stone, Zbocze has no item of the list left „that the attempt holding the most pieces holds fewer of”. So D-477 makes no fed attempt, and only a fed attempt would give the runs fibre for the rope and the club. No other map brings either.
   - The change of the character (more practice from the maps the rule now counts) let `slopeStoneCarrier` survive from an empty chest; in Slice 17 it did not, so the fed attempt was made.
   - No number of Matecznik's map changes this, and the handoff allows nothing else, so I changed nothing.
   - Martwa strefa: P40 solved it in 45.4 % with the club in Slice 17; now its best is P10 at 2.8 %. Still solvable and harder than Las — jar.
   - Ways:
     - (a) Let it through. Matecznik asks for the club only on paper; its comparison was never a requirement (D-449).
     - (b) Change D-477 so that a fed attempt is also made where the list holds an item that no candidate brings from an empty chest, as the club. That is a change of the instrument and a decision.
     - (c) Change the take list of `forestLairClub` until no empty-chest attempt holds its stone. That bends a program to the instrument.
   - I recommend (b) as a task, and (a) for this request.

## Commits

- `9dfc4f6d` feat: the wolves of Las — wyręb come back after 40 game minutes of calm, not 100 (`src/browser/sim/data/maps.ts`, 4 added, 3 removed: the number and the row's comment)

Nothing pushed; worktree clean; head `9dfc4f6d`. No test, decision or card text quotes the cooldown of Las — wyręb (searched: `780`, `0.014`, `forestClearcut`, „wyręb” across `tests/`, `foundations/`, `guidelines/`, `.claude/`, `src/`), so nothing else changed.

## 1. The ladder under the new rule, before any change

`npm run --silent balance -- progression --jobs 18 --seeds 1-100 --out …` exit 0, 08:45:59 to 08:49:37. The 1-500 run was made by Slice 17's lab (`correction-1-b-lab.mjs`, which runs the instrument's own `measureProgression` on threads and lists the best rows per map): `node lab.mjs --seeds 1-500 --jobs 18 --top 40 --out …`, exit 0, 08:49:58 to 08:57:51. Both outputs are kept (`correction-1-b-ladder-before-100.md`, `-before-500.md`). The best program is picked among the programs that count on the map (`correction-1-b-summary.mjs`).

Seeds 1-500, numbers of the branch at `ff2cb8c7`:

| Map | Best share | Best program | Can be solved | Opener | Opener's best share | With the opener's character | Harder | Margin in seeds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | P4 forestBest | yes | — | — | — | — | — |
| Las | 94 % | P7 forestLoopWithStockV1 | yes | Skraj lasu | 97 % | 71.8 % | yes | 126 |
| Las — głębiej | 92.8 % | P28 forestDeepSparkBest | yes | Las | 94 % | 92.8 % | yes | 6 |
| Las — wataha | 46.6 % | P28 forestDeepSparkBest | yes | Las — głębiej | 92.8 % | 46.6 % | yes | 231 |
| Las — głębiej II | 90 % | P28 | yes | Las — głębiej | 92.8 % | 90 % | yes | 14 |
| Las — głębiej III | 81.8 % | P28 | yes | Las — głębiej II | 90 % | 81.8 % | yes | 41 |
| Las — głębiej IV | 68.2 % | P28 | yes | Las — głębiej III | 81.8 % | 68.2 % | yes | 68 |
| Las — wyręb | 99.2 % | P36 forestClearcutMaker | yes | Las — głębiej IV | 68.2 % | 99 % | **no** | -154 |
| Pustkowie | 100 % | P32 forestClearcutRoam | yes | Las | 94 % | 100 % | **no** | -30 |
| Pustkowie — legowisko | 98 % | P35 wastelandDenGust | yes | Pustkowie | 100 % | 98 % | yes | 10 |
| Zbocze | 97.4 % | P37 slopeStoneCarrier | yes | Las — głębiej | 92.8 % | 81.8 % | yes | 55 |
| Zbocze — grań | 63.8 % | P39 slopeRidgeTunic | yes | Zbocze | 97.4 % | 53.6 % | yes | 219 |
| Las — matecznik | 38.6 % | P40 forestLairClub | yes | Las — wataha | 46.6 % | 0 % | yes | 233 |
| Las — jar | 99.8 % | P38 slopeRidgeFire | yes | Las — wataha | 46.6 % | 23 % | yes | 118 |
| Martwa strefa | 2.8 % | P10 forestDeepBest | yes | Las — jar | 99.8 % | 2.8 % | yes | 485 |

On 1-100 the verdicts were the same. Las — wyręb read 100 % against 63 %, Pustkowie 100 % against 96 %, Pustkowie — legowisko passed by 3 runs and Las — głębiej II by 2.

## 2. The old maps

Every old map keeps main's numbers and is solvable. All read „harder than the opener” except Pustkowie (question 1). The thinnest margins on 1-500 are Las — głębiej against Las, 6 runs, and Las — głębiej II, 14.

## 3. The walls and Las — matecznik

**Las — wyręb** was the only wall that failed: 99 % against Las — głębiej IV's 68.2 %. Counting on it: P36, the maker (99 %), P32, the roamer (46.8 %), P31, the one that stays (0 %), and older programs at 0 %. P37, which was the obstacle in Slice 17, is written for Zbocze and no longer counts here.

Variants tried, with the maker, the roamer and the one that stays. Characters were captured by the lab (`--capture forestClearcut`) and measured by Slice 17's `jobs.mjs` with overlays. Shares are with IV's character (the verdict's); kept in `correction-1-b-variants-wyreb-100.txt` and `-500.txt`, overlays in `correction-1-b-overlays/`.

| Variant (one change unless named) | Maker 1-100 | Maker 1-500 | Roam 1-500 | Note |
|---|---|---|---|---|
| as on the branch (berries 0.5, wolf 0.014 / calm 100, 7 °C, streak 780, 6 attacks) | 100 % | 99 % | 46.8 % | |
| berries density 0.4 / 0.3 / 0.25 / 0.2 / 0.15 | 98 / 88 / 81 / 62 / 45 % | — / — / 80.8 / 67.4 / 48.6 % | — / — / 23.2 / 16.8 / 11.2 % | at 0.15 the whole ladder on 1-100 lost the tunic of Zbocze — grań (P39 5 %, its stock not gathered: the maker takes 8 berries per run and brings fewer back) |
| berries 0.2 with a stock of 6 | 50 % | 53.6 % | 7.4 % | two numbers; the same risk to the tunic |
| berry stock 4 | 95 % | — | — | |
| 0 °C / 4 °C (with 0.2) / -5 °C | 92 % / 58 % / — | — / — / 23 % | | |
| 9 or 10 attacks to beat | 98 % | — | 10 % | |
| streak 1080 | 97 % | — | — | |
| wolves 0.02 / calm 80 | 90 % | — | — | |
| wolves 0.025 / 60; 0.022 / 60; 0.02 / 60; 0.02 / 70; 0.022 / 70; 0.025 / 80 | — | 48.6 / 52.2 / 59.2 / 76 / 71.2 / 78.6 % | 22.8-39.2 % | two numbers each |
| wolves 0.035 / 45, 0.05 / 30 | — | 2.6 % / 0 % | | too hard |
| **calm 70 / 60 / 50 / 45 / 40** (wolves 0.014) | — / — / — / 57 / **51 %** | 91.2 / 82.2 / 69.2 / 61.2 / **53.2 %** | — / 38 / 38.8 / — / **29.2 %** | one number |

**Chosen: calm 40.** It changes one number, the wolf's `cooldownMinutes` (100 → 40). The maker solves 53.2 % with IV's character on 1-500 against 68.2 %, 75 runs of margin, and 51 % against 63 % on 1-100, 12 runs. With its own character it solves 84 % (86 % on 1-100), so the map's „Best share” is 84 %. The wall still asks for its idea: the program that goes further solves 29.2 %, the one that stays 7 %. Way rejected: fewer berries, which matches the idea of the wall better but starves the tunic chain of Zbocze — grań; the variants with two numbers. Cost if wrong: Las — wyręb becomes a map of wolves as much as of going further.

The whole ladder with calm 40 (lab, exit 0; 1-100 09:08:58 to 09:12:36, 1-500 09:12:41 to 09:20:15; `correction-1-b-ladder-after-100.md`, `-after-500.md`). Every map except Las — wyręb keeps its share. Zbocze — grań keeps the tunic (63.8 %, 18 manual runs on 1-100), Zbocze the carrier (97.4 %).

**Pustkowie — legowisko:** passes, unchanged, and depends on question 1 (variants above).

**Zbocze — grań:** passes with 219 runs of margin and still asks for clothing: P39 with the tunic 63.8 %, P38 without it below 7.6 % with the wall's character. No change.

**Las — matecznik:** solvable, 38.6 % on 1-500 (P40), harder than Las — wataha (0 % with its character). Its stock lacks the club (question 2). Without the bandages its program solves as before the club question (Slice 17: 49.6 % without the club, 54.8 % with it). No change of its numbers.

## 4. For the description

Margins on seeds 1-500, final data (`9dfc4f6d`):

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener | Margin in runs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes | 126 |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes | 6 |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes | 231 |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes | 14 |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes | 41 |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes | 68 |
| Las — wyręb | 84 % | yes | Las — głębiej IV | 68.2 % | 53.2 % | yes | 75 |
| Pustkowie | 100 % | yes | Las | 94 % | 100 % | **no** | -30 |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes | 10 |
| Zbocze | 97.4 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes | 55 |
| Zbocze — grań | 63.8 % | yes | Zbocze | 97.4 % | 53.6 % | yes | 219 |
| Las — matecznik | 38.6 % | yes | Las — wataha | 46.6 % | 0 % | yes | 233 |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 23 % | yes | 118 |
| Martwa strefa | 2.8 % | yes | Las — jar | 99.8 % | 2.8 % | yes | 485 |

Best programs: Skraj lasu P4, Las P7, Las — głębiej, wataha and the rungs P28, Las — wyręb P36, Pustkowie P32, legowisko P35, Zbocze P37, grań P39, Matecznik P40, jar P38, Martwa strefa P10.

On 1-100 the final margins: Las 15, Las — głębiej 5, wataha 42, II 2, III 12, IV 14, Las — wyręb 12, Pustkowie -4, legowisko 3, Zbocze 9, grań 47, Matecznik 49, jar 25, Martwa strefa 97.

**Programs with their map:** part A's table stands (`correction-1-a-report.md`). Counting on the three walls and Matecznik (part A's probe, `correction-1-a-probe-counting.txt`):

- **Las — wyręb:** P1-P20, P23, P24, P27, P28 and its own P31, P32, P36 (27 programs).
- **Pustkowie — legowisko:** those, plus P22 and P33 (Pustkowie) and its own P34, P35 (31).
- **Zbocze — grań:** those, plus P25, P30, P37 (Zbocze) and its own P38, P39 (36).
- **Las — matecznik:** all but P21, P26 and P29 (37), its own P40 among them.

## Checks

| Command | Exit |
|---|---|
| the two ladders before the change (1-100 by the command, 1-500 by the lab) | 0 each |
| the captures and the variant measurements of Las — wyręb (lab `--capture`, `jobs.mjs`, 1-100 and 1-500) | 0 each |
| the two ladders with calm 40 (1-100, 1-500) | 0 each |
| captures and variants of Pustkowie and Pustkowie — legowisko (1-500, for the questions) | 0 |
| the capture of Las — matecznik and `correction-1-b-probe-lair-stock.mjs` | 0 |
| `tests/sim/data.test.mjs`, `map-card.test.mjs`, `tests/view/map-lines.test.mjs`, `map-catalog.test.mjs`, `catalog-lines.test.mjs`, `maps-screen.test.mjs`, `npm test -- tests/invariants/test_map_run_tiles.py` (one build, then each file as `npm test -- <file>` runs it) | 0 each |
| `npx prettier --check src/browser/sim/data/maps.ts` | 0 |
| `npm run --silent typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |

Not run: the full gate (no start signal). Nothing stays red.

Long runs: the ladders on 1-500 took 7 min 53 s and 7 min 34 s on 18 threads; none ran longer than 15 minutes.

## Own-work check

- **Requirement judged most likely unmet:** that the retune of Las — wyręb leaves the walls after it with what they need from it. The maker of Las — wyręb brings the carrier to Zbocze and the tunic to Zbocze — grań. The first variant I took, berries 0.15, broke exactly that.
- **Check:** the whole ladder with the chosen number, 1-100 and 1-500.
- **Showed:** Zbocze 97.4 % (P37 with the carrier) and Zbocze — grań 63.8 % (P39 with the tunic, 18 manual runs on 1-100), as before the change.

## Walk through the running product

A correction reports no walk. The card of Las — wyręb now shows its wolf's calm of 40 minutes, a figure the card computes from the data; part C makes the screenshots.

## Reaches beyond the dispatch

- `plan.md` lines 215-262 (the slices of the walls), `src/browser/sim/data/creatures.ts` (the bear), the rows of Pustkowie and Las — matecznik in `maps.ts`.
- The scripts of Slice 17 kept in `reports/` (`executor-17-probe-lab.mjs`, `-jobs.mjs`), copied and used.

## Working copies

`.runs/correction-1-b/` held the lab, the jobs script, the overlays, the captures, the outputs and a test runner. It was removed whole. Kept beside this report:

- the ladders before and after, on 1-100 and 1-500 (`correction-1-b-ladder-*.md`);
- the variant tables (`correction-1-b-variants-*.txt`) and the overlays (`correction-1-b-overlays/`);
- the scripts: `correction-1-b-lab.mjs`, `-jobs.mjs`, `-summary.mjs`, `-make-overlay.mjs`, and the stock probe `correction-1-b-probe-lair-stock.mjs` with its output.

The scripts import `../../balance/…` and `../../dist/…`, so they run from a directory two levels under the worktree's root after a build:

- `node lab.mjs --overlay <files> --seeds 1-500 --jobs 18 --out <file>` (optionally `--maps <id> --capture <id>`);
- `node jobs.mjs --base <capture> --programs <ids> --variants "name=files;…" --seeds 1-500 --out <file>`;
- `node summary.mjs <ladder> <seed count>`;
- `node lair-stock-probe.mjs <capture of forestLair> <out>`.

## Other places that state what changed

Searched `tests/`, `foundations/`, `guidelines/`, `.claude/`, `.agents/` and `src/` for the cooldown, `0.014`, `780`, `forestClearcut` and „wyręb”. Only the row and its comment held the number; both changed.

Named, not mine to change:

- The request's description and the screenshot of the card of Las — wyręb at 4 °C and 900 minutes (`request.md`), stale since part A.
- `.claude/skills/loop2-balance/SKILL.md` „Timing” (a full run of `progression`: 8 min 44 s); today's were 7 min 34 s to 7 min 53 s with the lab.

## Defects left uncorrected

- The stock rule of D-477 makes no fed attempt for an item that no map lays but a candidate makes from fed supplies, the club. Question 2.

## Unread material

- `reports/executor-17-report.md` beyond line 449, and the reports of Slices 11, 12, 14, 15 and 16. The method came from the lines read and from the lab and jobs scripts themselves.

## Searches not found or unclear

- The handoff asks a margin „as large as the numbers can give” and a change only „as far as they need it”. I read it as: the smallest set of changed numbers (one) that gives a margin of tens of runs on 1-500 and keeps the walls after it whole.
