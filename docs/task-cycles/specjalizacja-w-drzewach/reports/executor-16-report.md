# Report of executor 16 — slice 16: the full measurement, the balance skill's rule and the instructions

**Status:** done with concerns (concerns: the prettier check fails on two files for a reason the base commit already had; no number changed; the one-command gate was not run, as the handoff forbids)

**Commits:** `8c35e670` — `docs: :memo: name the tiers of the branches and the rule for a map that fails the full measurement`. Files: `AGENTS.md` (+1 −1), `.claude/skills/loop2-balance/SKILL.md` (23 lines changed), `.agents/skills/loop2-balance/SKILL.md` (same change, byte-identical to the `.claude` copy).

**Check result in one line:** the full `progression` measurement passes every map (29 of 29, "none failed"); the focused tests, `check_instructions.py`, `foundation_check.py` and `test_quality_invariants.py` pass; `prettier --check` fails on `AGENTS.md` and both skill copies, and the base commit already fails it at the same paths, so it is not caused by this slice.

## Number changes

**None.** The measurement passed every condition on the data as it stood (head `05ab1461` plus this slice's text-only edits), so no threshold, tier, price, branch, map, creature, healing item or reference program changed. `src/browser/sim/data/skills.ts` is untouched, no entry of D-379, D-495, D-496, D-497 or D-498 needs to follow a number change, and the computation of Slice 5 does not need to run again.

## Checks

| # | Command | Exit | Result |
|---|---|---|---|
| 1 | `npm run --silent balance -- progression --out .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-16-progression.md` | 0 | 6 min 37 s (23:35:41 → 23:42:18), 19 threads ("balance: counting on 19 threads"), no other process beside it; every map passes |
| 2 | `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests OK (both copies byte-identical, description check) |
| 3 | `npm test -- tests/balance/progression.test.mjs` | 0 | pass |
| 4 | `npm test -- tests/balance/campaign.test.mjs` | 0 | pass |
| 5 | `npm test -- tests/balance/overlay.test.mjs` | 0 | pass |
| 6 | `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 126 info |
| 7 | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (run before the commit; the slice adds no new file) |
| 8 | `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK |
| 9 | `npx prettier --check AGENTS.md .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 1 | Fails on all three. The same check fails on the base commit's content at the same paths (`git show HEAD:<path> | npx prettier --stdin-filepath <path>` differs by 2 lines in AGENTS.md and 30 in the skill: the table column widths, a blank line after `<!-- the-way:begin -->`, and lines 134, 159, 164 of the skill). None of the differing lines is in the paragraph this slice writes, which prettier keeps. I did not reformat: it would rewrite the table and the-way's generated block. Left unchecked for the request: this formatting debt predates the slice. |
| 10 | `npm test -- tests/quality/test_mutation_test_selection.py` | not run | no test file added under `tests/sim/`, so the handoff does not require it |

Not run: the one command of tests (`npm test` with no file), held back by the orchestrator. Unchecked by the one command: none of the two instruction and foundation checks is left unchecked; both ran on their own above.

## The measurement, as the instrument writes it

The instrument's file is `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-16-progression.md` (1256 lines). Its two tables follow, unchanged, with the sentence under the first table and the line under the second.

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
| Skraj lasu | P31 | 100 % | 480 | none | 0 |
| Skraj lasu | P32 | 100 % | 480 | none | 0 |
| Skraj lasu | P33 | 100 % | 480 | none | 0 |
| Skraj lasu | P34 | 100 % | 480 | none | 0 |
| Skraj lasu | P35 | 100 % | 480 | none | 0 |
| Skraj lasu | P36 | 100 % | 480 | none | 0 |
| Skraj lasu | P37 | 100 % | 480 | none | 0 |
| Skraj lasu | P38 | 100 % | 480 | none | 0 |
| Skraj lasu | P39 | 100 % | 480 | none | 0 |
| Skraj lasu | P40 | 100 % | 480 | none | 0 |
| Skraj lasu | P41 | 100 % | 480 | none | 0 |
| Skraj lasu | P42 | 100 % | 480 | none | 0 |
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
| Las | P31 | 100 % | 480 | none | 0 |
| Las | P32 | 100 % | 480 | none | 0 |
| Las | P33 | 100 % | 480 | none | 0 |
| Las | P34 | 100 % | 480 | none | 0 |
| Las | P35 | 100 % | 480 | none | 0 |
| Las | P36 | 100 % | 480 | none | 0 |
| Las | P37 | 100 % | 480 | none | 0 |
| Las | P38 | 100 % | 480 | none | 0 |
| Las | P39 | 100 % | 480 | none | 0 |
| Las | P40 | 89.8 % | 480 | cold 51 | 0 |
| Las | P41 | 100 % | 480 | none | 0 |
| Las | P42 | 100 % | 480 | none | 0 |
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
| Las — głębiej | P31 | 100 % | 543 | none | 0 |
| Las — głębiej | P32 | 100 % | 553 | none | 0 |
| Las — głębiej | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P34 | 100 % | 540 | none | 0 |
| Las — głębiej | P35 | 0 % | — | none | 500 |
| Las — głębiej | P36 | 100 % | 548 | none | 0 |
| Las — głębiej | P37 | 100 % | 636 | none | 0 |
| Las — głębiej | P38 | 100 % | 540 | none | 0 |
| Las — głębiej | P39 | 100 % | 540 | none | 0 |
| Las — głębiej | P40 | 80 % | 602 | cold 91, combat 9 | 0 |
| Las — głębiej | P41 | 99.8 % | 570 | cold 1 | 0 |
| Las — głębiej | P42 | 100 % | 636 | none | 0 |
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
| Las — wataha | P22 | 0 % | — | combat 500 | 0 |
| Las — wataha | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P24 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P25 | 4.4 % | 1095 | hunger 64, combat 288, cold 126 | 0 |
| Las — wataha | P26 | 25.4 % | 1018 | combat 319, cold 54 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — wataha | P29 | 0 % | — | combat 152, cold 348 | 0 |
| Las — wataha | P30 | 2.4 % | 1108 | cold 124, combat 281, hunger 83 | 0 |
| Las — wataha | P31 | 93.6 % | 963 | combat 32 | 0 |
| Las — wataha | P32 | 39.6 % | 1042 | cold 37, combat 263, hunger 2 | 0 |
| Las — wataha | P33 | 0 % | — | combat 500 | 0 |
| Las — wataha | P34 | 62.4 % | 1011 | combat 143, cold 45 | 0 |
| Las — wataha | P35 | 0 % | — | combat 107, cold 9 | 384 |
| Las — wataha | P36 | 64 % | 1018 | combat 137, cold 43 | 0 |
| Las — wataha | P37 | 56 % | 1034 | cold 67, combat 153 | 0 |
| Las — wataha | P38 | 54.6 % | 1026 | combat 186, cold 41 | 0 |
| Las — wataha | P39 | 54.6 % | 1026 | combat 186, cold 41 | 0 |
| Las — wataha | P40 | 49 % | 1073 | cold 186, combat 69 | 0 |
| Las — wataha | P41 | 74.2 % | 1073 | combat 58, cold 71 | 0 |
| Las — wataha | P42 | 56 % | 1034 | cold 67, combat 153 | 0 |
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
| Las — głębiej II | P22 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P25 | 17.6 % | 1346 | cold 150, hunger 84, combat 178 | 0 |
| Las — głębiej II | P26 | 70.8 % | 807 | combat 89, cold 57 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 423, combat 77 | 0 |
| Las — głębiej II | P30 | 14.4 % | 1498 | combat 166, cold 155, hunger 107 | 0 |
| Las — głębiej II | P31 | 100 % | 747 | none | 0 |
| Las — głębiej II | P32 | 100 % | 818 | none | 0 |
| Las — głębiej II | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P34 | 100 % | 737 | none | 0 |
| Las — głębiej II | P35 | 0 % | — | none | 500 |
| Las — głębiej II | P36 | 100 % | 748 | none | 0 |
| Las — głębiej II | P37 | 100 % | 842 | none | 0 |
| Las — głębiej II | P38 | 100 % | 737 | none | 0 |
| Las — głębiej II | P39 | 100 % | 737 | none | 0 |
| Las — głębiej II | P40 | 79.6 % | 765 | cold 83, combat 19 | 0 |
| Las — głębiej II | P41 | 100 % | 783 | none | 0 |
| Las — głębiej II | P42 | 100 % | 842 | none | 0 |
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
| Las — głębiej III | P12 | 0 % | — | combat 195, cold 251, hunger 54 | 0 |
| Las — głębiej III | P13 | 8.4 % | 970 | combat 336, cold 96, hunger 26 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 441, combat 59 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P25 | 9 % | 1169 | cold 136, combat 238, hunger 81 | 0 |
| Las — głębiej III | P26 | 55.2 % | 852 | combat 159, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 442, combat 58 | 0 |
| Las — głębiej III | P30 | 4 % | 1367 | combat 240, cold 145, hunger 95 | 0 |
| Las — głębiej III | P31 | 100 % | 829 | none | 0 |
| Las — głębiej III | P32 | 98.8 % | 1006 | hunger 2, cold 4 | 0 |
| Las — głębiej III | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P34 | 100 % | 817 | none | 0 |
| Las — głębiej III | P35 | 0 % | — | none | 500 |
| Las — głębiej III | P36 | 100 % | 825 | none | 0 |
| Las — głębiej III | P37 | 100 % | 942 | none | 0 |
| Las — głębiej III | P38 | 99.6 % | 826 | cold 2 | 0 |
| Las — głębiej III | P39 | 99.6 % | 826 | cold 2 | 0 |
| Las — głębiej III | P40 | 76.8 % | 868 | cold 96, combat 20 | 0 |
| Las — głębiej III | P41 | 100 % | 850 | none | 0 |
| Las — głębiej III | P42 | 100 % | 942 | none | 0 |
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
| Las — głębiej IV | P12 | 0 % | — | combat 176, cold 268, hunger 56 | 0 |
| Las — głębiej IV | P13 | 2.2 % | 882 | combat 384, cold 95, hunger 10 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P25 | 4.6 % | 1287 | combat 295, cold 128, hunger 54 | 0 |
| Las — głębiej IV | P26 | 42.6 % | 899 | combat 229, cold 58 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Las — głębiej IV | P30 | 2 % | 1348 | cold 128, combat 284, hunger 78 | 0 |
| Las — głębiej IV | P31 | 99.8 % | 874 | combat 1 | 0 |
| Las — głębiej IV | P32 | 88 % | 1114 | cold 33, combat 21, hunger 6 | 0 |
| Las — głębiej IV | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P34 | 100 % | 865 | none | 0 |
| Las — głębiej IV | P35 | 0 % | — | combat 23 | 477 |
| Las — głębiej IV | P36 | 100 % | 889 | none | 0 |
| Las — głębiej IV | P37 | 99.4 % | 1001 | combat 3 | 0 |
| Las — głębiej IV | P38 | 98.4 % | 890 | combat 5, hunger 2, cold 1 | 0 |
| Las — głębiej IV | P39 | 98.4 % | 890 | combat 5, hunger 2, cold 1 | 0 |
| Las — głębiej IV | P40 | 73.6 % | 915 | cold 114, combat 18 | 0 |
| Las — głębiej IV | P41 | 99.2 % | 915 | cold 4 | 0 |
| Las — głębiej IV | P42 | 99.4 % | 1001 | combat 3 | 0 |
| Las — wyręb | P1 | 0 % | — | combat 491, cold 9 | 0 |
| Las — wyręb | P2 | 0 % | — | combat 473, cold 16, hunger 11 | 0 |
| Las — wyręb | P3 | 0 % | — | combat 482, cold 6, hunger 12 | 0 |
| Las — wyręb | P4 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wyręb | P5 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wyręb | P6 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P7 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P8 | 0 % | — | combat 224, cold 241, hunger 35 | 0 |
| Las — wyręb | P9 | 0 % | — | cold 219, combat 281 | 0 |
| Las — wyręb | P10 | 0 % | — | cold 154, combat 346 | 0 |
| Las — wyręb | P11 | 0 % | — | combat 195, cold 305 | 0 |
| Las — wyręb | P12 | 0 % | — | cold 242, combat 212, hunger 46 | 0 |
| Las — wyręb | P13 | 0 % | — | cold 173, combat 327 | 0 |
| Las — wyręb | P14 | 0 % | — | combat 466, cold 23, hunger 11 | 0 |
| Las — wyręb | P15 | 0 % | — | combat 488, cold 10, hunger 2 | 0 |
| Las — wyręb | P16 | 0 % | — | combat 454, cold 46 | 0 |
| Las — wyręb | P17 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P18 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P19 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wyręb | P20 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P21 | 0 % | — | combat 169, cold 331 | 0 |
| Las — wyręb | P22 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P23 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb | P24 | 0 % | — | cold 154, combat 346 | 0 |
| Las — wyręb | P25 | 0 % | — | combat 296, cold 170, hunger 34 | 0 |
| Las — wyręb | P26 | 0 % | — | cold 168, combat 331, hunger 1 | 0 |
| Las — wyręb | P27 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P28 | 0 % | — | combat 341, cold 159 | 0 |
| Las — wyręb | P29 | 0 % | — | combat 170, cold 330 | 0 |
| Las — wyręb | P30 | 0 % | — | hunger 62, cold 147, combat 291 | 0 |
| Las — wyręb | P31 | 16.8 % | 780 | combat 161, hunger 166, cold 89 | 0 |
| Las — wyręb | P32 | 52.2 % | 780 | hunger 50, combat 146, cold 43 | 0 |
| Las — wyręb | P33 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P34 | 82.8 % | 780 | hunger 30, combat 53, cold 3 | 0 |
| Las — wyręb | P35 | 0 % | — | cold 192, combat 248, hunger 8 | 52 |
| Las — wyręb | P36 | 84 % | 780 | combat 79, cold 1 | 0 |
| Las — wyręb | P37 | 76 % | 780 | combat 120 | 0 |
| Las — wyręb | P38 | 80.2 % | 780 | combat 79, hunger 17, cold 3 | 0 |
| Las — wyręb | P39 | 80.2 % | 780 | combat 79, hunger 17, cold 3 | 0 |
| Las — wyręb | P40 | 42.4 % | 813 | combat 52, cold 236 | 0 |
| Las — wyręb | P41 | 87 % | 780 | cold 54, combat 11 | 0 |
| Las — wyręb | P42 | 76 % | 780 | combat 120 | 0 |
| Las — wyręb II | P1 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wyręb II | P2 | 0 % | — | combat 474, cold 16, hunger 10 | 0 |
| Las — wyręb II | P3 | 0 % | — | combat 483, cold 6, hunger 11 | 0 |
| Las — wyręb II | P4 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wyręb II | P5 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wyręb II | P6 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P7 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P8 | 0 % | — | combat 225, cold 245, hunger 30 | 0 |
| Las — wyręb II | P9 | 0 % | — | cold 233, combat 267 | 0 |
| Las — wyręb II | P10 | 0 % | — | cold 152, combat 348 | 0 |
| Las — wyręb II | P11 | 0 % | — | combat 211, cold 289 | 0 |
| Las — wyręb II | P12 | 0 % | — | cold 245, combat 200, hunger 55 | 0 |
| Las — wyręb II | P13 | 0 % | — | combat 327, cold 173 | 0 |
| Las — wyręb II | P14 | 0 % | — | combat 468, cold 22, hunger 10 | 0 |
| Las — wyręb II | P15 | 0 % | — | combat 489, cold 10, hunger 1 | 0 |
| Las — wyręb II | P16 | 0 % | — | combat 456, cold 44 | 0 |
| Las — wyręb II | P17 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P18 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P19 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wyręb II | P20 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P21 | 0 % | — | combat 176, cold 324 | 0 |
| Las — wyręb II | P22 | 0 % | — | combat 500 | 0 |
| Las — wyręb II | P23 | 0 % | — | combat 496, cold 4 | 0 |
| Las — wyręb II | P24 | 0 % | — | cold 152, combat 348 | 0 |
| Las — wyręb II | P25 | 0 % | — | cold 165, combat 307, hunger 28 | 0 |
| Las — wyręb II | P26 | 0 % | — | cold 168, combat 331, hunger 1 | 0 |
| Las — wyręb II | P27 | 0 % | — | combat 500 | 0 |
| Las — wyręb II | P28 | 0 % | — | combat 345, cold 155 | 0 |
| Las — wyręb II | P29 | 0 % | — | combat 179, cold 321 | 0 |
| Las — wyręb II | P30 | 0 % | — | combat 303, cold 136, hunger 61 | 0 |
| Las — wyręb II | P31 | 0 % | — | combat 162, hunger 225, cold 113 | 0 |
| Las — wyręb II | P32 | 37.2 % | 863 | hunger 63, combat 187, cold 64 | 0 |
| Las — wyręb II | P33 | 0 % | — | combat 500 | 0 |
| Las — wyręb II | P34 | 76 % | 840 | hunger 41, combat 75, cold 4 | 0 |
| Las — wyręb II | P35 | 0 % | — | combat 275, cold 170, hunger 5 | 50 |
| Las — wyręb II | P36 | 75.4 % | 840 | combat 120, cold 3 | 0 |
| Las — wyręb II | P37 | 64 % | 952 | combat 179, cold 1 | 0 |
| Las — wyręb II | P38 | 70.4 % | 840 | hunger 30, combat 110, cold 8 | 0 |
| Las — wyręb II | P39 | 89.2 % | 840 | combat 46, hunger 7, cold 1 | 0 |
| Las — wyręb II | P40 | 34 % | 939 | cold 251, combat 77, hunger 2 | 0 |
| Las — wyręb II | P41 | 80.2 % | 860 | cold 68, combat 31 | 0 |
| Las — wyręb II | P42 | 64 % | 952 | combat 179, cold 1 | 0 |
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
| Pustkowie | P22 | 91.8 % | 281 | cold 41 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0 % | — | cold 499, hunger 1 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie | P30 | 0 % | — | cold 500 | 0 |
| Pustkowie | P31 | 0.4 % | 227 | cold 480, hunger 18 | 0 |
| Pustkowie | P32 | 74.8 % | 227 | cold 126 | 0 |
| Pustkowie | P33 | 100 % | 227 | none | 0 |
| Pustkowie | P34 | 86.4 % | 227 | cold 67, hunger 1 | 0 |
| Pustkowie | P35 | 86.4 % | 227 | cold 67, hunger 1 | 0 |
| Pustkowie | P36 | 68.2 % | 383 | cold 159 | 0 |
| Pustkowie | P37 | 93 % | 196 | cold 35 | 0 |
| Pustkowie | P38 | 68.6 % | 383 | cold 157 | 0 |
| Pustkowie | P39 | 100 % | 196 | none | 0 |
| Pustkowie | P40 | 63.6 % | 227 | cold 182 | 0 |
| Pustkowie | P41 | 68.2 % | 383 | cold 159 | 0 |
| Pustkowie | P42 | 93 % | 196 | cold 35 | 0 |
| Pustkowie — legowisko | P1 | 0 % | — | combat 494, cold 6 | 0 |
| Pustkowie — legowisko | P2 | 0 % | — | combat 487, cold 13 | 0 |
| Pustkowie — legowisko | P3 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P4 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P5 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P6 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P7 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P8 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P9 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P10 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P11 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P12 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P13 | 0 % | — | combat 491, cold 9 | 0 |
| Pustkowie — legowisko | P14 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P15 | 0 % | — | combat 494, cold 6 | 0 |
| Pustkowie — legowisko | P16 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P17 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P18 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P19 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P20 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P21 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P22 | 0.2 % | 287 | combat 499 | 0 |
| Pustkowie — legowisko | P23 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P24 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P25 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko | P26 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P27 | 0 % | — | combat 500 | 0 |
| Pustkowie — legowisko | P28 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P29 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P30 | 0 % | — | combat 487, cold 13 | 0 |
| Pustkowie — legowisko | P31 | 1.6 % | 240 | combat 455, hunger 21, cold 16 | 0 |
| Pustkowie — legowisko | P32 | 16.8 % | 240 | combat 412, hunger 3, cold 1 | 0 |
| Pustkowie — legowisko | P33 | 2.4 % | 240 | combat 488 | 0 |
| Pustkowie — legowisko | P34 | 22.4 % | 240 | combat 388 | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko | P36 | 21.2 % | 240 | combat 394 | 0 |
| Pustkowie — legowisko | P37 | 16.8 % | 240 | combat 415, hunger 1 | 0 |
| Pustkowie — legowisko | P38 | 21.2 % | 240 | combat 394 | 0 |
| Pustkowie — legowisko | P39 | 22.6 % | 240 | combat 387 | 0 |
| Pustkowie — legowisko | P40 | 15.2 % | 240 | combat 388, hunger 13, cold 23 | 0 |
| Pustkowie — legowisko | P41 | 21.2 % | 240 | combat 394 | 0 |
| Pustkowie — legowisko | P42 | 16.8 % | 240 | combat 415, hunger 1 | 0 |
| Pustkowie — legowisko II | P1 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P2 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko II | P3 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P4 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P5 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P8 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P9 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P10 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P11 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P12 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko II | P13 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P14 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko II | P15 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P16 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko II | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P19 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P21 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P22 | 0 % | — | combat 500 | 0 |
| Pustkowie — legowisko II | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Pustkowie — legowisko II | P24 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P25 | 0 % | — | combat 500 | 0 |
| Pustkowie — legowisko II | P26 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P27 | 0 % | — | combat 500 | 0 |
| Pustkowie — legowisko II | P28 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P29 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko II | P30 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko II | P31 | 0.2 % | 250 | combat 491, hunger 4, cold 4 | 0 |
| Pustkowie — legowisko II | P32 | 4.6 % | 250 | combat 476, cold 1 | 0 |
| Pustkowie — legowisko II | P33 | 0.6 % | 250 | combat 497 | 0 |
| Pustkowie — legowisko II | P34 | 5.8 % | 250 | combat 471 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie — legowisko II | P36 | 5.8 % | 250 | combat 471 | 0 |
| Pustkowie — legowisko II | P37 | 4.6 % | 250 | combat 477 | 0 |
| Pustkowie — legowisko II | P38 | 5.8 % | 250 | combat 471 | 0 |
| Pustkowie — legowisko II | P39 | 6.4 % | 250 | combat 468 | 0 |
| Pustkowie — legowisko II | P40 | 3.2 % | 250 | combat 465, hunger 8, cold 11 | 0 |
| Pustkowie — legowisko II | P41 | 5.8 % | 250 | combat 471 | 0 |
| Pustkowie — legowisko II | P42 | 4.6 % | 250 | combat 477 | 0 |
| Pustkowie II | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P22 | 91.8 % | 296 | cold 41 | 0 |
| Pustkowie II | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P27 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P30 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P31 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P32 | 1.4 % | 509 | cold 493 | 0 |
| Pustkowie II | P33 | 96.2 % | 259 | cold 14, hunger 5 | 0 |
| Pustkowie II | P34 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P35 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P36 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P37 | 29.2 % | 210 | cold 352, hunger 2 | 0 |
| Pustkowie II | P38 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P39 | 100 % | 210 | none | 0 |
| Pustkowie II | P40 | 1.8 % | 509 | cold 491 | 0 |
| Pustkowie II | P41 | 0 % | — | cold 500 | 0 |
| Pustkowie II | P42 | 29.2 % | 210 | cold 352, hunger 2 | 0 |
| Pustkowie III | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P22 | 91.8 % | 312 | cold 41 | 0 |
| Pustkowie III | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P27 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P30 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P31 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P32 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P33 | 65.4 % | 287 | cold 173 | 0 |
| Pustkowie III | P34 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P35 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P36 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P37 | 3 % | 225 | cold 485 | 0 |
| Pustkowie III | P38 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P39 | 100 % | 225 | none | 0 |
| Pustkowie III | P40 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P41 | 0 % | — | cold 500 | 0 |
| Pustkowie III | P42 | 3 % | 225 | cold 485 | 0 |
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
| Zbocze | P12 | 0 % | — | cold 419, hunger 53, combat 28 | 0 |
| Zbocze | P13 | 0 % | — | combat 175, cold 141, hunger 184 | 0 |
| Zbocze | P14 | 0 % | — | hunger 225, cold 254, combat 21 | 0 |
| Zbocze | P15 | 0 % | — | combat 148, cold 214, hunger 138 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P18 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P19 | 0 % | — | cold 474, combat 26 | 0 |
| Zbocze | P20 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P21 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P22 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze | P23 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P24 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P25 | 0.2 % | 2202 | hunger 156, cold 243, combat 87 | 13 |
| Zbocze | P26 | 0 % | — | combat 115, hunger 293, cold 92 | 0 |
| Zbocze | P27 | 0 % | — | combat 470, cold 30 | 0 |
| Zbocze | P28 | 0 % | — | combat 109, hunger 201, cold 190 | 0 |
| Zbocze | P29 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P30 | 0.2 % | 1554 | hunger 160, cold 247, combat 81 | 11 |
| Zbocze | P31 | 0 % | — | cold 409, hunger 55, combat 36 | 0 |
| Zbocze | P32 | 0 % | — | cold 136, hunger 11, combat 8 | 345 |
| Zbocze | P33 | 0 % | — | combat 500 | 0 |
| Zbocze | P34 | 0 % | — | hunger 1, cold 22, combat 6 | 471 |
| Zbocze | P35 | 0 % | — | cold 9 | 491 |
| Zbocze | P36 | 0 % | — | cold 1 | 499 |
| Zbocze | P37 | 97.4 % | 504 | cold 10, combat 3 | 0 |
| Zbocze | P38 | 0 % | — | cold 16, combat 5, hunger 5 | 474 |
| Zbocze | P39 | 0 % | — | cold 16, combat 6, hunger 3 | 475 |
| Zbocze | P40 | 0 % | — | hunger 2, cold 13, combat 2 | 483 |
| Zbocze | P41 | 0 % | — | cold 1 | 499 |
| Zbocze | P42 | 96.6 % | 547 | cold 17 | 0 |
| Zbocze — grań | P1 | 0 % | — | combat 185, cold 315 | 0 |
| Zbocze — grań | P2 | 0 % | — | cold 430, combat 70 | 0 |
| Zbocze — grań | P3 | 0 % | — | cold 315, combat 184, hunger 1 | 0 |
| Zbocze — grań | P4 | 0 % | — | combat 199, cold 301 | 0 |
| Zbocze — grań | P5 | 0 % | — | combat 119, cold 381 | 0 |
| Zbocze — grań | P6 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P7 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P8 | 0 % | — | cold 332, combat 167, hunger 1 | 0 |
| Zbocze — grań | P9 | 2 % | 825 | cold 410, combat 80 | 0 |
| Zbocze — grań | P10 | 7.6 % | 872 | cold 283, combat 176, hunger 3 | 0 |
| Zbocze — grań | P11 | 0 % | — | combat 101, cold 399 | 0 |
| Zbocze — grań | P12 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P13 | 0 % | — | cold 304, combat 196 | 0 |
| Zbocze — grań | P14 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P15 | 0 % | — | combat 164, cold 290, hunger 46 | 0 |
| Zbocze — grań | P16 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P17 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P18 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P19 | 0 % | — | combat 72, cold 428 | 0 |
| Zbocze — grań | P20 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P21 | 0 % | — | cold 344, combat 156 | 0 |
| Zbocze — grań | P22 | 5 % | 635 | combat 441, cold 34 | 0 |
| Zbocze — grań | P23 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P24 | 7.6 % | 872 | cold 283, combat 176, hunger 3 | 0 |
| Zbocze — grań | P25 | 0 % | — | cold 282, combat 182, hunger 36 | 0 |
| Zbocze — grań | P26 | 6.2 % | 817 | cold 284, combat 178, hunger 7 | 0 |
| Zbocze — grań | P27 | 0 % | — | combat 119, cold 381 | 0 |
| Zbocze — grań | P28 | 14.4 % | 1191 | cold 280, combat 143, hunger 5 | 0 |
| Zbocze — grań | P29 | 0 % | — | cold 344, combat 156 | 0 |
| Zbocze — grań | P30 | 0 % | — | combat 194, cold 259, hunger 47 | 0 |
| Zbocze — grań | P31 | 23.8 % | 1318 | cold 302, combat 78, hunger 1 | 0 |
| Zbocze — grań | P32 | 14.4 % | 795 | cold 340, combat 87 | 1 |
| Zbocze — grań | P33 | 0 % | — | combat 238, cold 262 | 0 |
| Zbocze — grań | P34 | 0 % | — | cold 428, combat 72 | 0 |
| Zbocze — grań | P35 | 0 % | — | cold 473, combat 27 | 0 |
| Zbocze — grań | P36 | 0 % | — | cold 425, combat 75 | 0 |
| Zbocze — grań | P37 | 0 % | — | cold 438, combat 62 | 0 |
| Zbocze — grań | P38 | 40.4 % | 752 | cold 202, combat 50, hunger 46 | 0 |
| Zbocze — grań | P39 | 99.2 % | 567 | cold 4 | 0 |
| Zbocze — grań | P40 | 0 % | — | cold 428, combat 72 | 0 |
| Zbocze — grań | P41 | 0 % | — | cold 425, combat 75 | 0 |
| Zbocze — grań | P42 | 0 % | — | cold 459, combat 41 | 0 |
| Zbocze — grań II | P1 | 0 % | — | combat 182, cold 318 | 0 |
| Zbocze — grań II | P2 | 0 % | — | cold 436, combat 64 | 0 |
| Zbocze — grań II | P3 | 0 % | — | cold 319, combat 180, hunger 1 | 0 |
| Zbocze — grań II | P4 | 0 % | — | combat 196, cold 304 | 0 |
| Zbocze — grań II | P5 | 0 % | — | combat 117, cold 383 | 0 |
| Zbocze — grań II | P6 | 0 % | — | combat 183, cold 317 | 0 |
| Zbocze — grań II | P7 | 0.4 % | 813 | combat 181, cold 317 | 0 |
| Zbocze — grań II | P8 | 0 % | — | cold 335, combat 164, hunger 1 | 0 |
| Zbocze — grań II | P9 | 1.4 % | 624 | cold 415, combat 78 | 0 |
| Zbocze — grań II | P10 | 13.2 % | 800 | cold 274, combat 159, hunger 1 | 0 |
| Zbocze — grań II | P11 | 0 % | — | combat 99, cold 401 | 0 |
| Zbocze — grań II | P12 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań II | P13 | 0 % | — | cold 327, combat 173 | 0 |
| Zbocze — grań II | P14 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań II | P15 | 0 % | — | combat 159, cold 295, hunger 46 | 0 |
| Zbocze — grań II | P16 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań II | P17 | 0 % | — | combat 183, cold 317 | 0 |
| Zbocze — grań II | P18 | 0 % | — | combat 183, cold 317 | 0 |
| Zbocze — grań II | P19 | 0 % | — | combat 71, cold 429 | 0 |
| Zbocze — grań II | P20 | 0 % | — | combat 183, cold 317 | 0 |
| Zbocze — grań II | P21 | 0 % | — | cold 346, combat 154 | 0 |
| Zbocze — grań II | P22 | 1.2 % | 712 | combat 460, cold 34 | 0 |
| Zbocze — grań II | P23 | 0 % | — | combat 183, cold 317 | 0 |
| Zbocze — grań II | P24 | 13.2 % | 800 | cold 274, combat 159, hunger 1 | 0 |
| Zbocze — grań II | P25 | 0 % | — | combat 195, cold 273, hunger 32 | 0 |
| Zbocze — grań II | P26 | 11.8 % | 756 | cold 277, combat 164 | 0 |
| Zbocze — grań II | P27 | 0 % | — | combat 112, cold 388 | 0 |
| Zbocze — grań II | P28 | 20.6 % | 883 | cold 265, combat 130, hunger 2 | 0 |
| Zbocze — grań II | P29 | 0 % | — | cold 346, combat 154 | 0 |
| Zbocze — grań II | P30 | 0 % | — | combat 194, cold 273, hunger 33 | 0 |
| Zbocze — grań II | P31 | 15.2 % | 1419 | cold 337, combat 86, hunger 1 | 0 |
| Zbocze — grań II | P32 | 8.4 % | 855 | cold 354, combat 104 | 0 |
| Zbocze — grań II | P33 | 0 % | — | combat 236, cold 264 | 0 |
| Zbocze — grań II | P34 | 0 % | — | cold 424, combat 76 | 0 |
| Zbocze — grań II | P35 | 0 % | — | cold 469, combat 31 | 0 |
| Zbocze — grań II | P36 | 0 % | — | cold 421, combat 79 | 0 |
| Zbocze — grań II | P37 | 0 % | — | cold 434, combat 66 | 0 |
| Zbocze — grań II | P38 | 26.4 % | 832 | cold 216, combat 75, hunger 76 | 1 |
| Zbocze — grań II | P39 | 95.6 % | 616 | hunger 5, combat 4, cold 13 | 0 |
| Zbocze — grań II | P40 | 0 % | — | cold 426, combat 74 | 0 |
| Zbocze — grań II | P41 | 0 % | — | cold 421, combat 79 | 0 |
| Zbocze — grań II | P42 | 0 % | — | cold 459, combat 41 | 0 |
| Zbocze — grań III | P1 | 0 % | — | combat 179, cold 321 | 0 |
| Zbocze — grań III | P2 | 0 % | — | cold 438, combat 62 | 0 |
| Zbocze — grań III | P3 | 0 % | — | cold 323, combat 176, hunger 1 | 0 |
| Zbocze — grań III | P4 | 0 % | — | combat 193, cold 307 | 0 |
| Zbocze — grań III | P5 | 0 % | — | combat 113, cold 387 | 0 |
| Zbocze — grań III | P6 | 0 % | — | combat 180, cold 320 | 0 |
| Zbocze — grań III | P7 | 0.4 % | 844 | combat 178, cold 320 | 0 |
| Zbocze — grań III | P8 | 0 % | — | cold 338, combat 161, hunger 1 | 0 |
| Zbocze — grań III | P9 | 0.8 % | 655 | cold 414, combat 82 | 0 |
| Zbocze — grań III | P10 | 8.2 % | 847 | cold 296, combat 162, hunger 1 | 0 |
| Zbocze — grań III | P11 | 0 % | — | combat 95, cold 405 | 0 |
| Zbocze — grań III | P12 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań III | P13 | 0 % | — | cold 341, combat 158, hunger 1 | 0 |
| Zbocze — grań III | P14 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań III | P15 | 0 % | — | combat 154, cold 299, hunger 47 | 0 |
| Zbocze — grań III | P16 | 0 % | — | cold 488, combat 12 | 0 |
| Zbocze — grań III | P17 | 0 % | — | combat 180, cold 320 | 0 |
| Zbocze — grań III | P18 | 0 % | — | combat 180, cold 320 | 0 |
| Zbocze — grań III | P19 | 0 % | — | combat 70, cold 430 | 0 |
| Zbocze — grań III | P20 | 0 % | — | combat 180, cold 320 | 0 |
| Zbocze — grań III | P21 | 0 % | — | cold 346, combat 154 | 0 |
| Zbocze — grań III | P22 | 1 % | 744 | combat 461, cold 34 | 0 |
| Zbocze — grań III | P23 | 0 % | — | combat 180, cold 320 | 0 |
| Zbocze — grań III | P24 | 8.2 % | 847 | cold 296, combat 162, hunger 1 | 0 |
| Zbocze — grań III | P25 | 0 % | — | combat 213, cold 246, hunger 41 | 0 |
| Zbocze — grań III | P26 | 6.8 % | 744 | cold 293, combat 172, hunger 1 | 0 |
| Zbocze — grań III | P27 | 0 % | — | combat 107, cold 393 | 0 |
| Zbocze — grań III | P28 | 13.4 % | 970 | cold 281, combat 149, hunger 3 | 0 |
| Zbocze — grań III | P29 | 0 % | — | cold 346, combat 154 | 0 |
| Zbocze — grań III | P30 | 0 % | — | combat 229, cold 231, hunger 40 | 0 |
| Zbocze — grań III | P31 | 0.8 % | 2275 | cold 381, combat 113, hunger 2 | 0 |
| Zbocze — grań III | P32 | 0.2 % | 1423 | cold 380, combat 119 | 0 |
| Zbocze — grań III | P33 | 0 % | — | combat 234, cold 266 | 0 |
| Zbocze — grań III | P34 | 0 % | — | cold 424, combat 76 | 0 |
| Zbocze — grań III | P35 | 0 % | — | cold 470, combat 30 | 0 |
| Zbocze — grań III | P36 | 0 % | — | cold 421, combat 79 | 0 |
| Zbocze — grań III | P37 | 0 % | — | cold 421, combat 79 | 0 |
| Zbocze — grań III | P38 | 11.4 % | 887 | cold 234, hunger 105, combat 103 | 1 |
| Zbocze — grań III | P39 | 90.8 % | 678 | hunger 22, cold 16, combat 8 | 0 |
| Zbocze — grań III | P40 | 0 % | — | cold 425, combat 75 | 0 |
| Zbocze — grań III | P41 | 0 % | — | cold 421, combat 79 | 0 |
| Zbocze — grań III | P42 | 0 % | — | cold 468, combat 32 | 0 |
| Zbocze II | P1 | 0 % | — | combat 445, cold 55 | 0 |
| Zbocze II | P2 | 0 % | — | combat 396, cold 54, hunger 50 | 0 |
| Zbocze II | P3 | 0 % | — | combat 437, cold 34, hunger 29 | 0 |
| Zbocze II | P4 | 0 % | — | combat 449, cold 51 | 0 |
| Zbocze II | P5 | 0 % | — | combat 440, cold 60 | 0 |
| Zbocze II | P6 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P7 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P8 | 0 % | — | cold 203, combat 240, hunger 57 | 0 |
| Zbocze II | P9 | 0 % | — | cold 319, combat 180, hunger 1 | 0 |
| Zbocze II | P10 | 0 % | — | cold 213, combat 285, hunger 2 | 0 |
| Zbocze II | P11 | 0 % | — | cold 378, combat 122 | 0 |
| Zbocze II | P12 | 0 % | — | cold 343, combat 128, hunger 29 | 0 |
| Zbocze II | P13 | 0 % | — | cold 230, combat 269, hunger 1 | 0 |
| Zbocze II | P14 | 0 % | — | combat 378, cold 70, hunger 52 | 0 |
| Zbocze II | P15 | 0 % | — | combat 451, cold 40, hunger 9 | 0 |
| Zbocze II | P16 | 0 % | — | combat 354, cold 146 | 0 |
| Zbocze II | P17 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P18 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P19 | 0 % | — | combat 386, cold 114 | 0 |
| Zbocze II | P20 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P21 | 0 % | — | cold 440, combat 60 | 0 |
| Zbocze II | P22 | 0 % | — | combat 499, cold 1 | 0 |
| Zbocze II | P23 | 0 % | — | combat 469, cold 31 | 0 |
| Zbocze II | P24 | 0 % | — | cold 213, combat 285, hunger 2 | 0 |
| Zbocze II | P25 | 0 % | — | hunger 87, cold 219, combat 194 | 0 |
| Zbocze II | P26 | 0 % | — | cold 202, combat 296, hunger 2 | 0 |
| Zbocze II | P27 | 0 % | — | combat 498, cold 2 | 0 |
| Zbocze II | P28 | 0 % | — | cold 156, combat 341, hunger 3 | 0 |
| Zbocze II | P29 | 0 % | — | cold 440, combat 60 | 0 |
| Zbocze II | P30 | 0 % | — | hunger 93, cold 232, combat 175 | 0 |
| Zbocze II | P31 | 0 % | — | cold 286, hunger 126, combat 88 | 0 |
| Zbocze II | P32 | 0 % | — | combat 126, cold 70, hunger 302 | 2 |
| Zbocze II | P33 | 0 % | — | combat 500 | 0 |
| Zbocze II | P34 | 0 % | — | hunger 313, combat 122, cold 52 | 13 |
| Zbocze II | P35 | 0 % | — | cold 12, combat 3 | 485 |
| Zbocze II | P36 | 0 % | — | combat 180, hunger 29 | 291 |
| Zbocze II | P37 | 97.4 % | 540 | combat 7, hunger 6 | 0 |
| Zbocze II | P38 | 0 % | — | hunger 267, combat 113, cold 1 | 119 |
| Zbocze II | P39 | 0 % | — | hunger 259, combat 117, cold 2 | 122 |
| Zbocze II | P40 | 0 % | — | combat 180, hunger 156 | 164 |
| Zbocze II | P41 | 0 % | — | combat 180, hunger 29 | 291 |
| Zbocze II | P42 | 98.6 % | 552 | hunger 4, combat 2, cold 1 | 0 |
| Zbocze III | P1 | 0 % | — | combat 489, cold 11 | 0 |
| Zbocze III | P2 | 0 % | — | combat 471, cold 18, hunger 11 | 0 |
| Zbocze III | P3 | 0 % | — | combat 481, cold 13, hunger 6 | 0 |
| Zbocze III | P4 | 0 % | — | combat 487, cold 13 | 0 |
| Zbocze III | P5 | 0 % | — | combat 487, cold 13 | 0 |
| Zbocze III | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P8 | 0 % | — | cold 244, combat 231, hunger 25 | 0 |
| Zbocze III | P9 | 0 % | — | cold 267, combat 233 | 0 |
| Zbocze III | P10 | 0 % | — | combat 381, cold 119 | 0 |
| Zbocze III | P11 | 0 % | — | cold 387, combat 113 | 0 |
| Zbocze III | P12 | 0 % | — | cold 411, combat 67, hunger 22 | 0 |
| Zbocze III | P13 | 0 % | — | combat 324, cold 175, hunger 1 | 0 |
| Zbocze III | P14 | 0 % | — | combat 461, cold 27, hunger 12 | 0 |
| Zbocze III | P15 | 0 % | — | combat 491, cold 9 | 0 |
| Zbocze III | P16 | 0 % | — | combat 454, cold 46 | 0 |
| Zbocze III | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Zbocze III | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P21 | 0 % | — | cold 410, combat 90 | 0 |
| Zbocze III | P22 | 0 % | — | combat 500 | 0 |
| Zbocze III | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze III | P24 | 0 % | — | combat 381, cold 119 | 0 |
| Zbocze III | P25 | 0 % | — | hunger 73, combat 258, cold 169 | 0 |
| Zbocze III | P26 | 0 % | — | combat 377, cold 123 | 0 |
| Zbocze III | P27 | 0 % | — | combat 499, hunger 1 | 0 |
| Zbocze III | P28 | 0 % | — | combat 408, cold 92 | 0 |
| Zbocze III | P29 | 0 % | — | cold 410, combat 90 | 0 |
| Zbocze III | P30 | 0 % | — | hunger 71, combat 248, cold 181 | 0 |
| Zbocze III | P31 | 0 % | — | hunger 166, cold 166, combat 168 | 0 |
| Zbocze III | P32 | 0 % | — | cold 89, combat 255, hunger 156 | 0 |
| Zbocze III | P33 | 0 % | — | combat 500 | 0 |
| Zbocze III | P34 | 0 % | — | combat 292, hunger 155, cold 53 | 0 |
| Zbocze III | P35 | 0 % | — | cold 242, combat 192, hunger 2 | 64 |
| Zbocze III | P36 | 0 % | — | combat 491, cold 8, hunger 1 | 0 |
| Zbocze III | P37 | 90.2 % | 570 | hunger 13, combat 32, cold 4 | 0 |
| Zbocze III | P38 | 0 % | — | combat 349, hunger 146, cold 5 | 0 |
| Zbocze III | P39 | 0 % | — | hunger 140, combat 357, cold 3 | 0 |
| Zbocze III | P40 | 0 % | — | hunger 94, combat 402, cold 4 | 0 |
| Zbocze III | P41 | 0 % | — | combat 491, cold 8, hunger 1 | 0 |
| Zbocze III | P42 | 93.2 % | 638 | combat 8, hunger 23, cold 3 | 0 |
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
| Las — matecznik | P12 | 0 % | — | combat 223, cold 261, hunger 16 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 223, cold 261, hunger 16 | 0 |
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
| Las — matecznik | P31 | 14.6 % | 600 | combat 378, hunger 9, cold 40 | 0 |
| Las — matecznik | P32 | 13.8 % | 600 | combat 404, cold 20, hunger 7 | 0 |
| Las — matecznik | P33 | 0 % | — | combat 500 | 0 |
| Las — matecznik | P34 | 29.6 % | 600 | combat 351, cold 1 | 0 |
| Las — matecznik | P35 | 0 % | — | combat 48, cold 1 | 451 |
| Las — matecznik | P36 | 21.4 % | 600 | combat 381, hunger 12 | 0 |
| Las — matecznik | P37 | 29.2 % | 600 | combat 352, hunger 2 | 0 |
| Las — matecznik | P38 | 24.4 % | 600 | combat 371, hunger 7 | 0 |
| Las — matecznik | P39 | 25.2 % | 600 | combat 368, hunger 6 | 0 |
| Las — matecznik | P40 | 81.2 % | 600 | combat 54, hunger 40 | 0 |
| Las — matecznik | P41 | 40.6 % | 600 | combat 227, hunger 69, cold 1 | 0 |
| Las — matecznik | P42 | 29.2 % | 600 | combat 352, hunger 2 | 0 |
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
| Las — jar | P12 | 0 % | — | cold 187, combat 269, hunger 44 | 0 |
| Las — jar | P13 | 1.6 % | 620 | combat 382, cold 110 | 0 |
| Las — jar | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — jar | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P21 | 0 % | — | cold 347, combat 153 | 0 |
| Las — jar | P22 | 0 % | — | combat 500 | 0 |
| Las — jar | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P24 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P25 | 0.2 % | 760 | combat 429, cold 57, hunger 13 | 0 |
| Las — jar | P26 | 3.8 % | 586 | combat 338, cold 143 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 8.8 % | 586 | combat 398, cold 58 | 0 |
| Las — jar | P29 | 0 % | — | cold 350, combat 150 | 0 |
| Las — jar | P30 | 0 % | — | combat 388, cold 68, hunger 44 | 0 |
| Las — jar | P31 | 97.2 % | 540 | combat 13, cold 1 | 0 |
| Las — jar | P32 | 96.6 % | 540 | combat 17 | 0 |
| Las — jar | P33 | 0 % | — | combat 500 | 0 |
| Las — jar | P34 | 99.6 % | 540 | combat 1, cold 1 | 0 |
| Las — jar | P35 | 0 % | — | combat 270, cold 5 | 225 |
| Las — jar | P36 | 99 % | 540 | combat 5 | 0 |
| Las — jar | P37 | 92.2 % | 540 | combat 39 | 0 |
| Las — jar | P38 | 99.8 % | 540 | combat 1 | 0 |
| Las — jar | P39 | 99.8 % | 540 | combat 1 | 0 |
| Las — jar | P40 | 76.6 % | 540 | cold 94, combat 23 | 0 |
| Las — jar | P41 | 97 % | 540 | cold 2, combat 13 | 0 |
| Las — jar | P42 | 99.6 % | 540 | combat 2 | 0 |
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
| Martwa strefa | P12 | 0 % | — | combat 321, hunger 179 | 0 |
| Martwa strefa | P13 | 2.4 % | 540 | combat 481, hunger 7 | 0 |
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
| Martwa strefa | P29 | 1.8 % | 540 | combat 471, hunger 20 | 0 |
| Martwa strefa | P30 | 2.6 % | 540 | combat 475, hunger 12 | 0 |
| Martwa strefa | P31 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P32 | 2.8 % | 540 | combat 485, hunger 1 | 0 |
| Martwa strefa | P33 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P34 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P35 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P36 | 2.4 % | 540 | combat 488 | 0 |
| Martwa strefa | P37 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P38 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P39 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P40 | 50.8 % | 540 | hunger 138, combat 108 | 0 |
| Martwa strefa | P41 | 20.2 % | 540 | combat 368, hunger 31 | 0 |
| Martwa strefa | P42 | 10 % | 540 | combat 448, hunger 2 | 0 |
| Martwa strefa II | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P8 | 0 % | — | combat 423, hunger 77 | 0 |
| Martwa strefa II | P9 | 0.2 % | 570 | combat 409, hunger 90 | 0 |
| Martwa strefa II | P10 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P11 | 0 % | — | combat 492, hunger 8 | 0 |
| Martwa strefa II | P12 | 0 % | — | combat 349, hunger 151 | 0 |
| Martwa strefa II | P13 | 0.6 % | 570 | combat 492, hunger 5 | 0 |
| Martwa strefa II | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P21 | 0 % | — | combat 469, hunger 31 | 0 |
| Martwa strefa II | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P24 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P25 | 0.6 % | 570 | combat 496, hunger 1 | 0 |
| Martwa strefa II | P26 | 0.4 % | 570 | combat 494, hunger 4 | 0 |
| Martwa strefa II | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P28 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P29 | 0.8 % | 570 | combat 464, hunger 32 | 0 |
| Martwa strefa II | P30 | 0.6 % | 570 | combat 481, hunger 16 | 0 |
| Martwa strefa II | P31 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P32 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P33 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P34 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P35 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P36 | 0.4 % | 570 | combat 498 | 0 |
| Martwa strefa II | P37 | 0 % | — | combat 500 | 0 |
| Martwa strefa II | P38 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P39 | 0.6 % | 570 | combat 497 | 0 |
| Martwa strefa II | P40 | 47.2 % | 570 | hunger 140, combat 124 | 0 |
| Martwa strefa II | P41 | 14.4 % | 570 | combat 391, hunger 37 | 0 |
| Martwa strefa II | P42 | 3 % | 570 | combat 484, hunger 1 | 0 |
| Martwa strefa III | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P8 | 0 % | — | combat 432, hunger 68 | 0 |
| Martwa strefa III | P9 | 0 % | — | combat 417, hunger 83 | 0 |
| Martwa strefa III | P10 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P11 | 0 % | — | combat 496, hunger 4 | 0 |
| Martwa strefa III | P12 | 0 % | — | combat 381, hunger 119 | 0 |
| Martwa strefa III | P13 | 0.2 % | 600 | combat 498, hunger 1 | 0 |
| Martwa strefa III | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P21 | 0 % | — | combat 466, hunger 34 | 0 |
| Martwa strefa III | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P24 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P25 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P26 | 0.2 % | 600 | combat 496, hunger 3 | 0 |
| Martwa strefa III | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P28 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P29 | 0 % | — | combat 465, hunger 35 | 0 |
| Martwa strefa III | P30 | 0.2 % | 600 | combat 487, hunger 12 | 0 |
| Martwa strefa III | P31 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P32 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P33 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P34 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P35 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P36 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P37 | 0 % | — | combat 500 | 0 |
| Martwa strefa III | P38 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P39 | 0.2 % | 600 | combat 499 | 0 |
| Martwa strefa III | P40 | 31.2 % | 600 | hunger 174, combat 170 | 0 |
| Martwa strefa III | P41 | 4.8 % | 600 | combat 446, hunger 30 | 0 |
| Martwa strefa III | P42 | 0.2 % | 600 | combat 499 | 0 |
| Las — jar II | P1 | 0 % | — | combat 496, cold 4 | 0 |
| Las — jar II | P2 | 0 % | — | combat 487, cold 5, hunger 8 | 0 |
| Las — jar II | P3 | 0 % | — | combat 491, cold 3, hunger 6 | 0 |
| Las — jar II | P4 | 0 % | — | combat 495, cold 5 | 0 |
| Las — jar II | P5 | 0 % | — | combat 497, cold 3 | 0 |
| Las — jar II | P6 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P7 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P8 | 0 % | — | cold 316, combat 177, hunger 7 | 0 |
| Las — jar II | P9 | 0 % | — | combat 324, cold 176 | 0 |
| Las — jar II | P10 | 0 % | — | combat 442, cold 58 | 0 |
| Las — jar II | P11 | 0 % | — | combat 242, cold 258 | 0 |
| Las — jar II | P12 | 0 % | — | combat 292, cold 169, hunger 39 | 0 |
| Las — jar II | P13 | 0 % | — | combat 403, cold 97 | 0 |
| Las — jar II | P14 | 0 % | — | combat 483, cold 9, hunger 8 | 0 |
| Las — jar II | P15 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar II | P16 | 0 % | — | combat 478, cold 22 | 0 |
| Las — jar II | P17 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P18 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P19 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar II | P20 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P21 | 0 % | — | combat 181, cold 319 | 0 |
| Las — jar II | P22 | 0 % | — | combat 500 | 0 |
| Las — jar II | P23 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar II | P24 | 0 % | — | combat 442, cold 58 | 0 |
| Las — jar II | P25 | 0 % | — | combat 416, cold 78, hunger 6 | 0 |
| Las — jar II | P26 | 0 % | — | combat 386, cold 114 | 0 |
| Las — jar II | P27 | 0 % | — | combat 500 | 0 |
| Las — jar II | P28 | 0 % | — | combat 453, cold 47 | 0 |
| Las — jar II | P29 | 0 % | — | combat 178, cold 322 | 0 |
| Las — jar II | P30 | 0 % | — | combat 443, cold 36, hunger 21 | 0 |
| Las — jar II | P31 | 71 % | 570 | combat 144, cold 1 | 0 |
| Las — jar II | P32 | 72 % | 570 | combat 140 | 0 |
| Las — jar II | P33 | 0 % | — | combat 500 | 0 |
| Las — jar II | P34 | 80 % | 570 | combat 100 | 0 |
| Las — jar II | P35 | 0 % | — | combat 458, cold 39 | 3 |
| Las — jar II | P36 | 78.6 % | 570 | combat 107 | 0 |
| Las — jar II | P37 | 68.8 % | 570 | combat 156 | 0 |
| Las — jar II | P38 | 78.8 % | 570 | combat 105, hunger 1 | 0 |
| Las — jar II | P39 | 80.4 % | 570 | combat 98 | 0 |
| Las — jar II | P40 | 70.6 % | 570 | cold 113, combat 34 | 0 |
| Las — jar II | P41 | 84.8 % | 570 | combat 53, cold 22, hunger 1 | 0 |
| Las — jar II | P42 | 93.8 % | 570 | combat 24, cold 7 | 0 |
| Las — jar III | P1 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar III | P2 | 0 % | — | combat 491, cold 2, hunger 7 | 0 |
| Las — jar III | P3 | 0 % | — | combat 494, cold 2, hunger 4 | 0 |
| Las — jar III | P4 | 0 % | — | combat 497, cold 3 | 0 |
| Las — jar III | P5 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P6 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P7 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P8 | 0 % | — | combat 204, cold 291, hunger 5 | 0 |
| Las — jar III | P9 | 0 % | — | combat 324, cold 176 | 0 |
| Las — jar III | P10 | 0 % | — | combat 449, cold 51 | 0 |
| Las — jar III | P11 | 0 % | — | combat 264, cold 236 | 0 |
| Las — jar III | P12 | 0 % | — | combat 307, cold 164, hunger 29 | 0 |
| Las — jar III | P13 | 0 % | — | combat 404, cold 96 | 0 |
| Las — jar III | P14 | 0 % | — | combat 487, cold 6, hunger 7 | 0 |
| Las — jar III | P15 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P16 | 0 % | — | combat 481, cold 19 | 0 |
| Las — jar III | P17 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P18 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P19 | 0 % | — | combat 494, cold 6 | 0 |
| Las — jar III | P20 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P21 | 0 % | — | combat 206, cold 294 | 0 |
| Las — jar III | P22 | 0 % | — | combat 500 | 0 |
| Las — jar III | P23 | 0 % | — | combat 499, cold 1 | 0 |
| Las — jar III | P24 | 0 % | — | combat 449, cold 51 | 0 |
| Las — jar III | P25 | 0 % | — | combat 409, cold 87, hunger 4 | 0 |
| Las — jar III | P26 | 0 % | — | combat 399, cold 101 | 0 |
| Las — jar III | P27 | 0 % | — | combat 500 | 0 |
| Las — jar III | P28 | 0 % | — | combat 455, cold 45 | 0 |
| Las — jar III | P29 | 0 % | — | combat 203, cold 297 | 0 |
| Las — jar III | P30 | 0 % | — | combat 455, cold 22, hunger 23 | 0 |
| Las — jar III | P31 | 52.8 % | 600 | combat 235, cold 1 | 0 |
| Las — jar III | P32 | 52.4 % | 600 | combat 237, cold 1 | 0 |
| Las — jar III | P33 | 0 % | — | combat 500 | 0 |
| Las — jar III | P34 | 70.6 % | 600 | combat 146, cold 1 | 0 |
| Las — jar III | P35 | 0 % | — | combat 437, cold 62 | 1 |
| Las — jar III | P36 | 69 % | 600 | combat 155 | 0 |
| Las — jar III | P37 | 54.8 % | 600 | combat 225, cold 1 | 0 |
| Las — jar III | P38 | 69.6 % | 600 | combat 151, cold 1 | 0 |
| Las — jar III | P39 | 71 % | 600 | combat 145 | 0 |
| Las — jar III | P40 | 67.4 % | 600 | cold 133, combat 30 | 0 |
| Las — jar III | P41 | 78.6 % | 600 | combat 80, cold 27 | 0 |
| Las — jar III | P42 | 82.4 % | 600 | cold 20, combat 68 | 0 |
| Las — wataha II | P1 | 0 % | — | combat 488, cold 12 | 0 |
| Las — wataha II | P2 | 0 % | — | combat 470, cold 12, hunger 18 | 0 |
| Las — wataha II | P3 | 0 % | — | combat 483, cold 9, hunger 8 | 0 |
| Las — wataha II | P4 | 0 % | — | combat 486, cold 14 | 0 |
| Las — wataha II | P5 | 0 % | — | combat 489, cold 11 | 0 |
| Las — wataha II | P6 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P7 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P8 | 0 % | — | combat 253, cold 198, hunger 49 | 0 |
| Las — wataha II | P9 | 5.6 % | 1244 | combat 289, cold 183 | 0 |
| Las — wataha II | P10 | 5.8 % | 1267 | combat 436, cold 35 | 0 |
| Las — wataha II | P11 | 0 % | — | cold 313, combat 187 | 0 |
| Las — wataha II | P12 | 0 % | — | combat 188, cold 271, hunger 41 | 0 |
| Las — wataha II | P13 | 0 % | — | combat 417, hunger 2, cold 81 | 0 |
| Las — wataha II | P14 | 0 % | — | combat 465, cold 17, hunger 18 | 0 |
| Las — wataha II | P15 | 0 % | — | combat 493, cold 5, hunger 2 | 0 |
| Las — wataha II | P16 | 0 % | — | combat 455, cold 45 | 0 |
| Las — wataha II | P17 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P18 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P19 | 0 % | — | combat 487, cold 13 | 0 |
| Las — wataha II | P20 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P21 | 0 % | — | cold 315, combat 185 | 0 |
| Las — wataha II | P22 | 0 % | — | combat 500 | 0 |
| Las — wataha II | P23 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha II | P24 | 5.8 % | 1267 | combat 436, cold 35 | 0 |
| Las — wataha II | P25 | 0 % | — | cold 110, combat 337, hunger 53 | 0 |
| Las — wataha II | P26 | 2.4 % | 1283 | combat 424, cold 64 | 0 |
| Las — wataha II | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha II | P28 | 7.2 % | 1244 | combat 441, cold 23 | 0 |
| Las — wataha II | P29 | 0 % | — | cold 318, combat 182 | 0 |
| Las — wataha II | P30 | 0 % | — | combat 299, cold 122, hunger 79 | 0 |
| Las — wataha II | P31 | 100 % | 993 | none | 0 |
| Las — wataha II | P32 | 87 % | 1153 | combat 32, hunger 24, cold 9 | 0 |
| Las — wataha II | P33 | 0 % | — | combat 500 | 0 |
| Las — wataha II | P34 | 95.8 % | 998 | hunger 13, combat 8 | 0 |
| Las — wataha II | P35 | 0 % | — | cold 55, combat 239 | 206 |
| Las — wataha II | P36 | 98.8 % | 1004 | combat 6 | 0 |
| Las — wataha II | P37 | 99.2 % | 1011 | combat 4 | 0 |
| Las — wataha II | P38 | 93.8 % | 1057 | hunger 14, combat 17 | 0 |
| Las — wataha II | P39 | 99 % | 991 | combat 3, hunger 2 | 0 |
| Las — wataha II | P40 | 75.8 % | 1038 | hunger 41, cold 61, combat 19 | 0 |
| Las — wataha II | P41 | 98.2 % | 1008 | cold 7, combat 2 | 0 |
| Las — wataha II | P42 | 100 % | 1012 | none | 0 |
| Las — wataha III | P1 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P2 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha III | P3 | 0 % | — | combat 499, cold 1 | 0 |
| Las — wataha III | P4 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P5 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P6 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P7 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P8 | 0 % | — | cold 259, combat 221, hunger 20 | 0 |
| Las — wataha III | P9 | 0 % | — | combat 347, cold 153 | 0 |
| Las — wataha III | P10 | 0 % | — | combat 444, cold 56 | 0 |
| Las — wataha III | P11 | 0 % | — | combat 200, cold 300 | 0 |
| Las — wataha III | P12 | 0 % | — | cold 233, combat 234, hunger 33 | 0 |
| Las — wataha III | P13 | 0 % | — | combat 356, cold 143, hunger 1 | 0 |
| Las — wataha III | P14 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha III | P15 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P16 | 0 % | — | combat 495, cold 5 | 0 |
| Las — wataha III | P17 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P18 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P19 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha III | P20 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P21 | 0 % | — | cold 310, combat 190 | 0 |
| Las — wataha III | P22 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P23 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P24 | 0 % | — | combat 444, cold 56 | 0 |
| Las — wataha III | P25 | 0 % | — | combat 375, cold 99, hunger 26 | 0 |
| Las — wataha III | P26 | 0 % | — | combat 373, cold 127 | 0 |
| Las — wataha III | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P28 | 0 % | — | combat 451, cold 49 | 0 |
| Las — wataha III | P29 | 0 % | — | cold 313, combat 187 | 0 |
| Las — wataha III | P30 | 0 % | — | combat 353, hunger 55, cold 92 | 0 |
| Las — wataha III | P31 | 47.2 % | 1053 | combat 222, hunger 22, cold 20 | 0 |
| Las — wataha III | P32 | 20.4 % | 1076 | combat 313, cold 56, hunger 29 | 0 |
| Las — wataha III | P33 | 0 % | — | combat 500 | 0 |
| Las — wataha III | P34 | 46 % | 1040 | combat 226, hunger 41, cold 3 | 0 |
| Las — wataha III | P35 | 0 % | — | combat 346, cold 154 | 0 |
| Las — wataha III | P36 | 54 % | 1040 | combat 230 | 0 |
| Las — wataha III | P37 | 53 % | 1046 | combat 235 | 0 |
| Las — wataha III | P38 | 44 % | 1041 | combat 262, hunger 18 | 0 |
| Las — wataha III | P39 | 61.8 % | 1040 | combat 182, hunger 9 | 0 |
| Las — wataha III | P40 | 42.2 % | 1026 | hunger 103, cold 111, combat 75 | 0 |
| Las — wataha III | P41 | 87 % | 1001 | cold 28, combat 32, hunger 5 | 0 |
| Las — wataha III | P42 | 92.2 % | 1001 | combat 39 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, the best of the programs written for that map or for a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 2 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Las — wyręb: 5 manual runs; Las — wyręb II: 5 manual runs; Pustkowie: 3 manual runs; Pustkowie — legowisko: 3 manual runs; Pustkowie — legowisko II: 3 manual runs; Pustkowie II: 3 manual runs; Pustkowie III: 3 manual runs; Zbocze: 4 manual runs; Zbocze — grań: 5 manual runs; Zbocze — grań II: 5 manual runs; Zbocze — grań III: 5 manual runs; Zbocze II: 24 manual runs; Zbocze III: 24 manual runs; Las — matecznik: 25 manual runs; Las — jar: 4 manual runs; Martwa strefa: 25 manual runs; Martwa strefa II: 25 manual runs; Martwa strefa III: 25 manual runs; Las — jar II: 24 manual runs; Las — jar III: 24 manual runs; Las — wataha II: 4 manual runs; Las — wataha III: 24 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 84 % | yes | Las — głębiej IV | 68.2 % | 53.2 % | yes |
| Las — wyręb II | 80.2 % | yes | Las — wyręb | 84 % | 80.2 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 97.4 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99.2 % | yes | Zbocze | 97.4 % | 63.8 % | yes |
| Zbocze — grań II | 95.6 % | yes | Zbocze — grań | 99.2 % | 95.6 % | yes |
| Zbocze — grań III | 90.8 % | yes | Zbocze — grań II | 95.6 % | 90.8 % | yes |
| Zbocze II | 98.6 % | yes | Zbocze | 97.4 % | 87.4 % | yes |
| Zbocze III | 93.2 % | yes | Zbocze II | 98.6 % | 93.2 % | yes |
| Las — matecznik | 81.2 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 34 % | yes |
| Martwa strefa | 50.8 % | yes | Las — jar | 99.8 % | 50.8 % | yes |
| Martwa strefa II | 47.2 % | yes | Martwa strefa | 50.8 % | 47.2 % | yes |
| Martwa strefa III | 31.2 % | yes | Martwa strefa II | 47.2 % | 31.2 % | yes |
| Las — jar II | 93.8 % | yes | Las — jar | 99.8 % | 93.8 % | yes |
| Las — jar III | 82.4 % | yes | Las — jar II | 93.8 % | 82.4 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 40.8 % | yes |
| Las — wataha III | 92.2 % | yes | Las — wataha II | 100 % | 92.2 % | yes |

Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.

## Sentences for the request for the merge (Polish)

- Pełny pomiar nie sprawdza liczb „Parowania”, „Podcięcia” i „Kontry”: postać, którą przyrząd buduje, nie dochodzi do ich rzędów, a programy wzorcowe nie odskakują i kopią tylko na końcu walki. Liczby „Kontry” i „Zwinnego odskoku” sprawdza zamiast pomiaru rachunek walki z punktu 14.
- Zmienione liczby: żadne. Pomiar przeszedł na danych zastanych.

## Observation for the request (not a failure)

- „Las — matecznik” passes with a best share of 81.2 % (`Can be solved` yes) but its best program solves 0 % with the opener's character (`Las — wataha`, 46.6 % best); `Harder than the opener` is `yes` only because 0 < 46.6. This is the „Ucisk” dependence the skill names (D-488), and it is at the edge: a fall of that practice shows only in a full run. Recorded here, not changed.

## Own-work check

- **Requirement (task passage 12 and the slice's Goal):** one full `progression` run in which every map passes every condition, and no number changed where a map failed.
- **Check:** the run above; the line under the second table read in the file (`Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.`); `grep -c "| no |"` over the file returns 0.
- **Second requirement (the rule for a failed map, row 7 / row 14):** the new paragraph in `.claude/skills/loop2-balance/SKILL.md` (copied byte-for-byte to `.agents/skills/loop2-balance/SKILL.md`); checked by `test_both_copies_are_byte_identical` (check 2). I read it back: it names no project, task or question and gives no example of task 5. The rule's text is written in the skill's own words, not copied from the task.
- **Third requirement (AGENTS.md and both skill copies name D-495, D-496, D-497, D-498 and the tiers):** `AGENTS.md:19` and `.claude/skills/loop2-balance/SKILL.md:428` (and the `.agents` copy) now read "the curves of practice, the tiers of the branches or the prices of the branches (D-379, D-495, D-496, D-497, D-498)".

## Other places that state what changed

- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U "curves\s+of\s+practice"` and `"full\s+measurement\s+before"`.
- Found and changed (in this slice's *Change*): `AGENTS.md:19`, `.claude/skills/loop2-balance/SKILL.md:428`, `.agents/skills/loop2-balance/SKILL.md:428`.
- Found and not changed (no statement of the old sentence): `foundations/decisions.md:8173` (D-495's title, a question, correct as it is); `tests/sim/tiers.test.mjs:2` (a comment naming "the curves of practice" with D-496, still true).
- Other entries that name D-379 in tests (`tests/sim/*.test.mjs`, `tests/view/*.test.mjs`) are decision citations for the branches' numbers; they state no rule for a full measurement and are not changed.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: named in the handoff's *Read*; not read, because this slice changed no product code and no test.
- `guidelines/coding-content-data.md`: read whole (64 lines); no data file changed, so its rules do not bind this slice.
- `foundations/invariants.md:1438-1467` (`instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`): read whole.
- `foundations/part_map.md:129-159`: read whole.
- `foundations/decisions.md` D-379, D-438, D-448, D-449, D-488, D-495 to D-498: read whole at the ranges the handoff gives.
- The task passages (`task.md:105`, `170-175`, `213-218`, `314`) are read as the handoff quotes them; I did not open `task.md` itself.

## Searches not found or unclear

- The method says the one-line check of `prettier` must pass on each changed file; it does not pass on the base commit either. Unclear whether the orchestrator wants the skill's table and AGENTS.md's generated block reformatted in this slice; I did not, since that is a separate formatting change of the-way's text.

## Working copies

- `.runs/executor-16/` (base copies of `AGENTS.md` and `loop2-balance/SKILL.md` from HEAD, check logs, the header and tail of this report): removed after this report was written, by its full path. The measurement file stays in the reports directory, as the handoff names it.

## Process note

- A `PreToolUse` hook (`rules-on-demand`) stopped the first `git commit` attempt and asked for the repository's commit rule to be read; the rule (`the author's private rule file about git`) was read in the hook's output, and the same commit was repeated with a single English `-m` message and explicit paths.
