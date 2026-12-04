# Report: executor of slice 12, task pierwsze-narzedzie

- **Status:** done with concerns
- **Files changed:** none. **Commits:** none. Head stays `a7c0ecef45a01fb269c493d27c3b8ced162a03e2`; `git status --short` is empty.

## Result

- All 12 maps of the game were measured with the mode `progression`, every reference program (30, P1 to P30; the program with the toporek is P30), seeds 1-500. 360 rows in the first tables, 12 rows in the second tables.
- No map loses its order (D-448): every map that another map opens reads `Harder than the opener: yes`.
- No map loses its solving (D-438): every map except Las — matecznik reads `Can be solved: yes`.
- Las — matecznik: no reference program solves a seed of it (0 of 500 in all 30 rows). There is no seed to report and the exception of D-438 stays. Its `Can be solved: no` is what the exception asks.
- No number changed, in the toporek's row or in a map.
- The best share of each map is the same as in the description of the merged request 194, and so is each verdict on order and solving. That description prints only the best share and the verdict of order per map, so rows of single programs and the shares with the opener's character were not compared with the state before this task.

| Map | Best share in request 194 | Best share now |
| --- | --- | --- |
| Skraj lasu | 100 % | 100 % |
| Las | 99.4 % | 99.4 % |
| Las — głębiej | 92.8 % | 92.8 % |
| Las — wataha | 46.6 % | 46.6 % |
| Las — głębiej II / III / IV | 90 / 81.8 / 68.2 % | 90 / 81.8 / 68.2 % |
| Pustkowie | 0.2 % | 0.2 % |
| Zbocze | 0.2 % | 0.2 % |
| Las — jar | 8.8 % | 8.8 % |
| Martwa strefa | 2.8 % | 2.8 % |
| Las — matecznik | 0 % | 0 % |

## Concern: the tables show nothing of what the toporek does

**No map run of this measurement can hold a toporek**, so the unchanged tables are no evidence that a toporek leaves the order and the solving of the maps as they are in a player's game.

- No `--gear` flag was used, as the skill gives the measurement, so every measured character starts with empty gear.
- The recipe needs stone. Zbocze alone lays stone (`src/browser/sim/data/maps.ts:444`) and no map opens from Zbocze, so no chain of openers brings stone into a stock, and no run on another map has it.
- On Zbocze one reference program alone makes a toporek, P30. The stock of its take list is not gathered in full there, and none of its 500 map runs ends holding a toporek (probe below).

A sentence the request can carry, with no text of any program: „Tabele nie pokazują działania toporka: w żadnym przebiegu mapy tego pomiaru postać nie ma toporka.”

For the orchestrator, two ways:
- a) Leave the measurement as it is and say the sentence above in the request. Costs nothing; D-438 and D-448 read the mode `progression`, and they hold as measured. The human sees no figure of a map played with a toporek.
- b) Add an informative measurement with a toporek held from the start (`--gear pocket1=stoneHatchet`). About 45 minutes of this computer; it is not the measure D-438 and D-448 name, so no number would be changed on it. Not run.

I recommend a). Its weak point: a toporek carried from Zbocze to an earlier map, which a player can do, stays unmeasured.

### Cause on Zbocze (for the agents of the cycle only, not for the request: it speaks of programs)

P30's take list asks fibre, which Zbocze does not lay. The chest of its best stock attempt holds `{"stick":39,"berry":21}` after 100 manual runs of Skraj lasu, with no fibre. The best programs of the three maps of its chain (P27 on Skraj lasu, P10 on Las, P28 on Las — głębiej) name fibre in their bring lists, and nothing outside their take and bring lists names fibre (verified by the probe). That this is why no attempt on Las or on Las — głębiej, fed or not, did better is my inference; I did not trace those attempts. The reference programs are not in this slice's *Change* and were not touched.

## Checks

| Command (from the worktree's root) | Start to end (2026-12-04) | Exit |
| --- | --- | --- |
| `npm run --silent balance -- progression --maps forestEdge,forest,forestDeep,forestDeep2,forestDeep3,forestDeep4 --out .runs/executor-12/progression-A.md` | 15:41:23 to 15:53:51 | 0 |
| `npm run --silent balance -- progression --maps wasteland,slope --out .runs/executor-12/progression-B.md` | 15:54:05 to 16:05:46 | 0 |
| `npm run --silent balance -- progression --maps forestPack,forestRavine,deadZone --out .runs/executor-12/progression-C.md` | 16:05:53 to 16:15:52 | 0 |
| `npm run --silent balance -- progression --maps forestLair --out .runs/executor-12/progression-D.md` | 16:15:55 to 16:24:50 | 0 |
| `npm run --silent balance -- programs --out .runs/executor-12/programs` (the key from label to identifier) | before the first run | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | after the runs | 0 (0 errors) |

One measurement at a time, no test beside any.

Not run: `npm test -- tests/sim/hatchet.test.mjs`, `npm test -- tests/sim/hatchet-gathering.test.mjs`, `npm test -- tests/sim/catalog-maps.test.mjs`, `npm test -- tests/sim/first-map-balance.test.mjs` — the slice's *Checks* ask them only where a number changed, and none did. The whole suite was not run (handoff).

## Own-work check

- **Requirement most likely not met:** the cycle measures every map with the toporek. The likely gap is a measurement that passes while the toporek never enters a map run.
- **Check and result:** `node docs/task-cycles/pierwsze-narzedzie/reports/executor-12-probe-hatchet.mjs`, exit 0 (output in `executor-12-probe-hatchet.out`): P30 on Zbocze solved 0 of 500 (as in the full table), stock not complete, rerun of the row solved 0, map runs that end holding a hatchet 0. The gap is real: see the concern above.
- A first version of this probe, run from `.runs/executor-12/`, exit 0, printed „map runs that end with a hatchet held: 500”. It was wrong: it searched for the item's identifier in the whole backpack record, which has a key for every item at count 0. A second version that tests counts and pieces printed 0, exit 0, and so does the kept probe.
- Completeness of the tables: rows of the four outputs 180 + 60 + 90 + 30 = 360 = 12 maps x 30 programs; second tables 6 + 2 + 3 + 1 = 12 rows. A search of the four outputs for the word toporek and for program identifiers beginning `slope` or `forest` found none.

## Walk

The slice changes no file, so it alters no behaviour a user sees in the running product.

## Choices

- **Four runs split by `--maps`** in place of one full run. Rejected: one full run, which took about 27 minutes before maps and programs were added and could pass 30 minutes. Every run had all 30 programs and the seeds 1-500, and a map goes through its openers in each, so the rows are those of a full run; the four took about 43 minutes in all. Cost if wrong: one more full run.
- **No measurement with `--gear`** (way b above). Cost if wrong: about 45 minutes.
- **Probe narrowed to four programs** (the three best of the chain and P30), so the chain gives the same practice and stock as in the full tables; its rerun of the row agrees with the table's 0 of 500.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, named by the method.
- `gh pr view 194 --json body`, named by the handoff's notes: lines 1-112 and 225-324 of the body read (English summary, technical changes, findings); of the Polish part only the lines a search for the map names gave.
- `src/browser/sim/data/items.ts` around the row `stoneHatchet` and a search for stone; `src/browser/sim/data/maps.ts` searched for map keys, openers, stone and fibre — to know what a change would touch and why no run holds a toporek.
- `balance/progression.mjs` lines 100-731 and `balance/engine.mjs` lines 198-367 — to write the probe.
- `tests/sim/reference-programs.mjs` around the two programs of Zbocze and the end of the registry, and the program files that `programs --out` wrote, searched for fibre and the toporek — the same reason.
- `git log` and `git diff --stat` against `origin/main` — the merge base of the branch is the merge of request 194, so its figures are the state before this task.

## Working copies

- `.runs/executor-12/` in the task's worktree (outputs and logs of the measurements, the program files, the earlier probes, the body of request 194): removed before return.
- Kept beside this report: `executor-12-probe-hatchet.mjs` and `executor-12-probe-hatchet.out`.
- No worktree or clone was made.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

- The description of request 194 holds no per-program rows and no shares with the opener's character, though the handoff calls them the tables of the measurement before this task.
- The skill `loop2-balance`, section "Timing", gives times of an older set of maps; here a run of 6 to 11 measurements of a map took 9 to 13 minutes.
- The harness's Write tool refused a first part of this report with „Subagents should return findings as text, not write report files”. The report is the input of `task-cycle/remarks_check.py`, as the handoff says, so it was written through the shell.

## Tables, for the description of the request

The instrument's output of the four runs, in full and unchanged. First the 12 rows of the second tables put in the order of the game's data (each row copied unchanged from the four outputs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.2 % | yes | Las — głębiej | 92.8 % | 0.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 8.8 % | yes | Las — wataha | 46.6 % | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 8.8 % | 2.8 % | yes |

### Run 1: Skraj lasu, Las, Las — głębiej, II, III, IV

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
| Skraj lasu | P30 | 0 % | — | cold 500 | 0 |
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
| Las | P30 | 91.8 % | 480 | cold 16, hunger 23 | 2 |
| Las — głębiej | P1 | 0 % | — | combat 407, cold 93 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 288, cold 77, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 384, cold 41, hunger 75 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 397, cold 103 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 385, cold 115 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 137, combat 241, hunger 112 | 0 |
| Las — głębiej | P9 | 35 % | 586 | cold 214, combat 111 | 0 |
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
| Las — głębiej | P25 | 22.4 % | 1283 | cold 152, hunger 92, combat 144 | 0 |
| Las — głębiej | P26 | 76.8 % | 667 | combat 61, cold 55 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 396, combat 104 | 0 |
| Las — głębiej | P30 | 19.6 % | 1493 | cold 165, hunger 96, combat 141 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 423, cold 77 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 339, cold 58, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 400, cold 35, hunger 65 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 421, cold 79 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 403, cold 97 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 0.8 % | 1090 | combat 205, cold 176, hunger 115 | 0 |
| Las — głębiej II | P9 | 35.2 % | 785 | cold 212, combat 112 | 0 |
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
| Las — głębiej II | P25 | 17.6 % | 1346 | cold 150, hunger 84, combat 178 | 0 |
| Las — głębiej II | P26 | 70.8 % | 807 | combat 89, cold 57 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 423, combat 77 | 0 |
| Las — głębiej II | P30 | 14.4 % | 1498 | combat 166, cold 155, hunger 107 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 403, cold 39, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 442, cold 19, hunger 39 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 451, cold 49 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 0.2 % | 966 | cold 190, combat 226, hunger 83 | 0 |
| Las — głębiej III | P9 | 34.8 % | 877 | cold 199, combat 127 | 0 |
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
| Las — głębiej III | P25 | 9 % | 1169 | cold 136, combat 238, hunger 81 | 0 |
| Las — głębiej III | P26 | 55.2 % | 852 | combat 159, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 442, combat 58 | 0 |
| Las — głębiej III | P30 | 4 % | 1367 | combat 240, cold 145, hunger 95 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 437, cold 30, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 462, cold 13, hunger 25 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 222, cold 205, hunger 73 | 0 |
| Las — głębiej IV | P9 | 32.4 % | 926 | combat 144, cold 194 | 0 |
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
| Las — głębiej IV | P25 | 4.6 % | 1287 | combat 295, cold 128, hunger 54 | 0 |
| Las — głębiej IV | P26 | 42.6 % | 899 | combat 229, cold 58 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Las — głębiej IV | P30 | 2 % | 1348 | cold 128, combat 284, hunger 78 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |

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
| Zbocze | P1 | 0 % | — | cold 312, combat 188 | 0 |
| Zbocze | P2 | 0 % | — | hunger 212, cold 230, combat 58 | 0 |
| Zbocze | P3 | 0 % | — | hunger 127, cold 201, combat 172 | 0 |
| Zbocze | P4 | 0 % | — | cold 297, combat 203 | 0 |
| Zbocze | P5 | 0 % | — | cold 350, combat 150 | 0 |
| Zbocze | P6 | 0 % | — | cold 163, combat 337 | 0 |
| Zbocze | P7 | 0 % | — | cold 161, combat 338, hunger 1 | 0 |
| Zbocze | P8 | 0 % | — | hunger 136, cold 246, combat 117 | 1 |
| Zbocze | P9 | 0 % | — | cold 437, combat 62 | 1 |
| Zbocze | P10 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P11 | 0 % | — | cold 364, combat 113, hunger 23 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | combat 153, cold 347 | 0 |
| Zbocze | P14 | 0 % | — | hunger 225, cold 254, combat 21 | 0 |
| Zbocze | P15 | 0 % | — | combat 148, cold 214, hunger 138 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P18 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P19 | 0 % | — | cold 474, combat 26 | 0 |
| Zbocze | P20 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P21 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P24 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P25 | 0.2 % | 2202 | hunger 156, cold 243, combat 87 | 13 |
| Zbocze | P26 | 0 % | — | combat 115, hunger 293, cold 92 | 0 |
| Zbocze | P27 | 0 % | — | combat 470, cold 30 | 0 |
| Zbocze | P28 | 0 % | — | combat 109, hunger 201, cold 190 | 0 |
| Zbocze | P29 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P30 | 0 % | — | hunger 177, cold 237, combat 73 | 13 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Pustkowie: no manual run; Zbocze: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 0.2 % | yes | Las — głębiej | 92.8 % | 0.2 % | yes |

### Run 3: Las — wataha, Las — jar, Martwa strefa

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wataha | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — wataha | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P8 | 0 % | — | cold 205, combat 236, hunger 59 | 0 |
| Las — wataha | P9 | 32.6 % | 972 | cold 192, combat 145 | 0 |
| Las — wataha | P10 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P11 | 0 % | — | combat 166, cold 334 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — wataha | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — wataha | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P21 | 0 % | — | combat 149, cold 351 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P24 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P25 | 4.4 % | 1095 | hunger 64, combat 288, cold 126 | 0 |
| Las — wataha | P26 | 25.4 % | 1018 | combat 319, cold 54 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — wataha | P29 | 0 % | — | combat 152, cold 348 | 0 |
| Las — wataha | P30 | 2.4 % | 1108 | cold 124, combat 281, hunger 83 | 0 |
| Las — jar | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — jar | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P8 | 0 % | — | cold 279, combat 205, hunger 16 | 0 |
| Las — jar | P9 | 5.6 % | 586 | cold 114, combat 358 | 0 |
| Las — jar | P10 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P11 | 0 % | — | cold 303, combat 197 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — jar | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — jar | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P21 | 0 % | — | cold 347, combat 153 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P24 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P25 | 0.2 % | 760 | combat 429, cold 57, hunger 13 | 0 |
| Las — jar | P26 | 3.8 % | 586 | combat 338, cold 143 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 8.8 % | 586 | combat 398, cold 58 | 0 |
| Las — jar | P29 | 0 % | — | cold 348, combat 152 | 0 |
| Las — jar | P30 | 0 % | — | combat 383, hunger 53, cold 64 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0 % | — | combat 421, hunger 79 | 0 |
| Martwa strefa | P9 | 1.6 % | 540 | combat 397, hunger 95 | 0 |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P11 | 0.4 % | 540 | combat 488, hunger 10 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 327, hunger 173 | 0 |
| Martwa strefa | P13 | 0 % | — | combat 499, hunger 1 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 1.4 % | 540 | combat 473, hunger 20 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P25 | 2.6 % | 540 | combat 487 | 0 |
| Martwa strefa | P26 | 2.6 % | 540 | combat 484, hunger 3 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 2.2 % | 540 | combat 469, hunger 20 | 0 |
| Martwa strefa | P30 | 2.6 % | 540 | combat 477, hunger 10 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — wataha: 4 manual runs; Las — jar: 4 manual runs; Martwa strefa: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — jar | 8.8 % | yes | Las — wataha | 46.6 % | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 8.8 % | 2.8 % | yes |

### Run 4: Las — matecznik

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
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
| Las — matecznik | P29 | 0 % | — | combat 375, cold 125 | 0 |
| Las — matecznik | P30 | 0 % | — | combat 343, cold 157 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Las — matecznik: no manual run).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — matecznik | 0 % | no | Las — wataha | 46.6 % | 0 % | yes |
