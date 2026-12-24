# Report — executor of slice 15

**Status:** done. The condition of *Acceptance criteria* holds with the numbers as they are; no tracked file changed, no commit.

## Result

- „Żar” is best: bear S1 (36 lost health; without „Żar” 48) and fox S0 (32; without „Żar” 40).
- „Szron” is best: bear S1 (36; without „Szron” 48) and fox S0 (32 for 80 nature energy; without „Szron” 32 for 85).
- Share of each new tree the points buy: 5 of 8 points = 63 % (both trees: costs 1+1, 1+2, 3 = 8).
- Three points in „Żar” and „Szron” and three ranks of „Mocniejsza iskra” (state S1): the bear takes **36** health from the mage, against **60** without the new spells (70 nature energy, 7 turns). The sentence of To do, point 6, for the request keeps „36 zamiast 60”.
- Number of fights: the thresholds and the spell numbers are unchanged, so „około 15–30” was not recomputed by the rule of point 6. An observation: the best S1 program against the bear casts „Żar” once and „Szron” once a fight, and at that rate three points (30 practice) take 30 fights in each tree, the upper end of the range; 15 fights need two casts a fight, which this slice did not measure.

## Sentence under the second table (for the request; the human judges it)

Wyraźnie łatwiejsza po kupieniu gałęzi robi się walka z lisem patykiem bez czarów: 48 straconego zdrowia przed, 28 po (samo „Parowanie”).

Other large changes, not part of the sentence: bear with the spear without spells 60 → 44; bear with the stick without spells is lost before and won only with all three branches (99 lost).

## Comparison with the numbers the task gives

- First table: every number of *Context* (the model's results) comes out the same on the game's code: bear S1 60 / 48 / 48 / 36; wolf S1 7 for 50; fox S1 8 for 90; fox S0 40 without both and 32 with both (80, without „Szron” 85); wolf S0 7 for 100, with „Żar” 7 for 95; no program beats the bear in S0.
- The task's named program „Zawsze → Szron; Zawsze → Żar; Zawsze → Iskra” in S1: bear beaten, 36 lost, 70 energy, 7 turns, „Iskra” of turn 3 leaves 53/70, as in the example of point 5. The best program the table names ties it in loss and energy and was found first.
- Second table: the sets of today's spells and without spells give the numbers of the trial table of *Context* in every row it holds; the change of point 10 moved none of them.

## Checks

- `npm run build` — exit 0.
- `node fights.mjs 1 t1-<creature>.json --creature=<creature>` for wolf, fox, bear — exit 0 each; 296 s (bear), 337 s (wolf), 366 s (fox), 4 worker threads; 5 323 740 programs a pair (140 + 140² + 140³ + 40⁴).
- `node fights.mjs 2 t2.json` — exit 0, 399 s; 14 424, 65 640 or 178 808 programs a row.
- Sample run a second time (bear: both states of the first table, all its rows of the second) — results identical (`cmp` same; JSON equal true).
- `node check.mjs` (the named program) — exit 0, output above.
- Full runs started only when no `node --test` runner was on the computer; free memory above 8.9 GB at the readings taken.
- `npm test -- tests/sim/effect-spells.test.mjs`, `npm test -- tests/sim/effect-branches.test.mjs` — not run: the plan asks them only where a number changed.

## Own-work check

Requirement most likely missed: the sets of programs exactly as point 7 gives them (a wrong set gives a table that looks right). Checked: the program counts above against the rule counts worked by hand (35 conditions × 4 actions = 140; 10 × 4 = 40; table 2: 24, 40, 56 rules), and the named program replayed through `newMapRun` and the tests' `programFromRules` fixture. Both agree.

## Walk

The slice alters no behaviour a user sees: no tracked file changed.

## Choices

- Table 1 run one creature at a time, so that each command stays under 30 minutes; rejected: one run for all. No effect on results.
- Ties (equal loss and energy) go to the program first in the enumeration (shorter first); rejected: any other order. Cost if wrong: another program of the same numbers is named.
- Script's character states: tree practice set to the tree's top threshold for S1 and to the branch's level for table 2; ranks as point 7 gives. Practice does not change the numbers of a fight.
- Table 2, set without spells: no spell tree at all.

## Reach beyond the dispatch

`src/browser/sim/types.ts`, `run.ts` (`newMapRun`), `program.ts` (`judgeProgram`, `conditionHolds`), `character.ts`, `data/items.ts` (stick, spear), `tests/sim/effect-spells.test.mjs`, `tests/sim/program-fixture.mjs` — to build the run and the programs for `resolveCombat`.

## Working copies

`.runs/executor-15/` in `.runs/worktrees/skutki-w-walce-i-czary-s13` (scripts, JSON results, logs): removed. Kept beside this report: `executor-15-fights.mjs`, `executor-15-tables.mjs`, `executor-15-check.mjs`. To repeat the calculation, copy them into a directory `.runs/<name>/` of a built worktree as `fights.mjs`, `tables.mjs`, `check.mjs` (their imports are relative to that depth), then `node fights.mjs 1 t1.json`, `node fights.mjs 2 t2.json`, `node tables.mjs out.md t1.json t2.json`.

## Other places that state what changed

none

## Unread material

`foundations/decisions.md` D-498 — only the lines a search showed; `task.md` — lines 1–339 (all the passages the section names). `guidelines/coding.md` and `guidelines/coding-content-data.md` — the output was truncated and they were not read (no tracked file was changed). `src/browser/sim/combat.ts` — from line 90 on and the first imports; `combat-spells.ts` and `data/creatures.ts` — whole. `src/browser/sim/data/actions.ts` and `skills.ts` — the combat actions, the spell and combat trees and branches, not whole. `.the-way/task-cycle/change/slice.md` — the parts "A failing test" and "When the plan and the code disagree" and the opening.

## Searches not found or unclear

none

## Tables

| Stworzenie | Stan | Zbiór | Strata zdrowia | Energia | Najlepszy program | Tury | Czynności |
|---|---|---|---|---|---|---|---|
| wilk | S0 | bez obu | 7 | 100 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 6 | gale 2, spark 4 |
| wilk | S0 | bez Żaru | 7 | 100 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 6 | gale 2, spark 4 |
| wilk | S0 | bez Szronu | 7 | 95 | Energia natury poniżej 26 → Iskra; Energia natury poniżej 71 → Żar; Zawsze → Zawierucha | 6 | gale 2, ember 1, spark 2 |
| wilk | S0 | cały zbiór | 7 | 95 | Energia natury poniżej 26 → Iskra; Energia natury poniżej 71 → Żar; Zawsze → Zawierucha | 6 | gale 2, ember 1, spark 2 |
| wilk | S1 | bez obu | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | bez Żaru | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | bez Szronu | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | cały zbiór | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| lis | S0 | bez obu | 40 | 90 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 7 | gale 1, spark 6 |
| lis | S0 | bez Żaru | 40 | 85 | Energia natury poniżej 76 → Iskra; Zawsze → Szron | 7 | frost 1, spark 6 |
| lis | S0 | bez Szronu | 32 | 85 | Energia natury poniżej 56 → Iskra; Energia natury poniżej 86 → Zawierucha; Zawsze → Żar | 6 | ember 1, gale 1, spark 4 |
| lis | S0 | cały zbiór | 32 | 80 | Energia natury poniżej 61 → Iskra; Zawsze → Żar; Zawsze → Szron | 6 | ember 1, frost 1, spark 4 |
| lis | S1 | bez obu | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | bez Żaru | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | bez Szronu | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | cały zbiór | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| niedźwiedź | S0 | bez obu | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | bez Żaru | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | bez Szronu | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | cały zbiór | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S1 | bez obu | 60 | 90 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 7 | gale 1, spark 6 |
| niedźwiedź | S1 | bez Żaru | 48 | 75 | Energia natury poniżej 86 → Iskra; Zawsze → Szron | 7 | frost 1, spark 6 |
| niedźwiedź | S1 | bez Szronu | 48 | 85 | Energia natury poniżej 56 → Iskra; Energia natury poniżej 86 → Zawierucha; Zawsze → Żar | 6 | ember 1, gale 1, spark 4 |
| niedźwiedź | S1 | cały zbiór | 36 | 70 | Energia natury poniżej 71 → Iskra; Energia natury poniżej 86 → Żar; Zawsze → Szron | 7 | frost 1, ember 1, spark 4 |

Programów na parę: 5323740

| Stworzenie | Broń | Zestaw | Gałęzie | Strata zdrowia | Energia | Najlepszy program |
|---|---|---|---|---|---|---|
| wilk | patyk | bez czarów | żadna | 21 | 0 | Zawsze → Uderz |
| wilk | patyk | bez czarów | Parowanie | 13 | 0 | Zawsze → Uderz |
| wilk | patyk | bez czarów | Podcięcie | 19 | 0 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Kopnij |
| wilk | patyk | bez czarów | Kontra | 13 | 0 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Odskocz |
| wilk | patyk | bez czarów | wszystkie trzy | 13 | 0 | Zawsze → Uderz |
| wilk | patyk | Iskra, Zawierucha | żadna | 7 | 100 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| wilk | patyk | Iskra, Zawierucha | Parowanie | 7 | 100 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| wilk | patyk | Iskra, Zawierucha | Podcięcie | 7 | 100 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| wilk | patyk | Iskra, Zawierucha | Kontra | 7 | 100 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| wilk | patyk | Iskra, Zawierucha | wszystkie trzy | 7 | 100 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| wilk | patyk | cztery czary | żadna | 7 | 90 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | patyk | cztery czary | Parowanie | 7 | 90 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | patyk | cztery czary | Podcięcie | 7 | 90 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | patyk | cztery czary | Kontra | 7 | 90 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | patyk | cztery czary | wszystkie trzy | 7 | 90 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | bez czarów | żadna | 14 | 0 | Zawsze → Uderz |
| wilk | włócznia | bez czarów | Parowanie | 10 | 0 | Zawsze → Uderz |
| wilk | włócznia | bez czarów | Podcięcie | 14 | 0 | Zawsze → Uderz |
| wilk | włócznia | bez czarów | Kontra | 13 | 0 | Przeciwnik ma poniżej 13 → Uderz; Zawsze → Odskocz |
| wilk | włócznia | bez czarów | wszystkie trzy | 10 | 0 | Zawsze → Uderz |
| wilk | włócznia | Iskra, Zawierucha | żadna | 7 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | Iskra, Zawierucha | Parowanie | 7 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | Iskra, Zawierucha | Podcięcie | 7 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | Iskra, Zawierucha | Kontra | 7 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | Iskra, Zawierucha | wszystkie trzy | 7 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | cztery czary | żadna | 7 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | cztery czary | Parowanie | 7 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | cztery czary | Podcięcie | 7 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | cztery czary | Kontra | 7 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| wilk | włócznia | cztery czary | wszystkie trzy | 7 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| lis | patyk | bez czarów | żadna | 48 | 0 | Zawsze → Uderz |
| lis | patyk | bez czarów | Parowanie | 28 | 0 | Zawsze → Uderz |
| lis | patyk | bez czarów | Podcięcie | 48 | 0 | Zawsze → Uderz |
| lis | patyk | bez czarów | Kontra | 32 | 0 | Zawsze → Odskocz |
| lis | patyk | bez czarów | wszystkie trzy | 28 | 0 | Zawsze → Uderz |
| lis | patyk | Iskra, Zawierucha | żadna | 24 | 30 | Zawsze → Iskra |
| lis | patyk | Iskra, Zawierucha | Parowanie | 20 | 100 | Przeciwnik ma poniżej 25 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| lis | patyk | Iskra, Zawierucha | Podcięcie | 24 | 30 | Zawsze → Iskra |
| lis | patyk | Iskra, Zawierucha | Kontra | 23 | 100 | Przeciwnik ma poniżej 25 → Odskocz; Zawsze → Zawierucha; Zawsze → Iskra |
| lis | patyk | Iskra, Zawierucha | wszystkie trzy | 20 | 100 | Przeciwnik ma poniżej 25 → Uderz; Zawsze → Zawierucha; Zawsze → Iskra |
| lis | patyk | cztery czary | żadna | 16 | 45 | Zawsze → Szron; Zawsze → Iskra |
| lis | patyk | cztery czary | Parowanie | 16 | 25 | Przeciwnik ma poniżej 13 → Iskra; Zawsze → Szron; Zawsze → Uderz |
| lis | patyk | cztery czary | Podcięcie | 16 | 45 | Zawsze → Szron; Zawsze → Iskra |
| lis | patyk | cztery czary | Kontra | 14 | 35 | Przeciwnik ma poniżej 25 → Iskra; Zawsze → Szron; Zawsze → Odskocz |
| lis | patyk | cztery czary | wszystkie trzy | 14 | 35 | Przeciwnik ma poniżej 25 → Iskra; Zawsze → Szron; Zawsze → Odskocz |
| lis | włócznia | bez czarów | żadna | 24 | 0 | Zawsze → Uderz |
| lis | włócznia | bez czarów | Parowanie | 16 | 0 | Zawsze → Uderz |
| lis | włócznia | bez czarów | Podcięcie | 24 | 0 | Zawsze → Uderz |
| lis | włócznia | bez czarów | Kontra | 22 | 0 | Zdrowie poniżej 87 → Uderz; Zawsze → Odskocz |
| lis | włócznia | bez czarów | wszystkie trzy | 16 | 0 | Zawsze → Uderz |
| lis | włócznia | Iskra, Zawierucha | żadna | 16 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | Iskra, Zawierucha | Parowanie | 12 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | Iskra, Zawierucha | Podcięcie | 16 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | Iskra, Zawierucha | Kontra | 14 | 90 | Zdrowie poniżej 87 → Zawierucha; Zdrowie poniżej 87 → Uderz; Zawsze → Odskocz |
| lis | włócznia | Iskra, Zawierucha | wszystkie trzy | 12 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | cztery czary | żadna | 8 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | cztery czary | Parowanie | 8 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | cztery czary | Podcięcie | 8 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | cztery czary | Kontra | 8 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| lis | włócznia | cztery czary | wszystkie trzy | 8 | 75 | Zawsze → Szron; Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | patyk | bez czarów | żadna | — | — | przegrana |
| niedźwiedź | patyk | bez czarów | Parowanie | — | — | przegrana |
| niedźwiedź | patyk | bez czarów | Podcięcie | — | — | przegrana |
| niedźwiedź | patyk | bez czarów | Kontra | — | — | przegrana |
| niedźwiedź | patyk | bez czarów | wszystkie trzy | 99 | 0 | Zdrowie poniżej 87 → Uderz; Zawsze → Odskocz |
| niedźwiedź | patyk | Iskra, Zawierucha | żadna | 72 | 60 | Zawsze → Iskra |
| niedźwiedź | patyk | Iskra, Zawierucha | Parowanie | 72 | 60 | Zawsze → Iskra |
| niedźwiedź | patyk | Iskra, Zawierucha | Podcięcie | 72 | 60 | Zawsze → Iskra |
| niedźwiedź | patyk | Iskra, Zawierucha | Kontra | 72 | 60 | Zawsze → Iskra |
| niedźwiedź | patyk | Iskra, Zawierucha | wszystkie trzy | 72 | 60 | Zawsze → Iskra |
| niedźwiedź | patyk | cztery czary | żadna | 36 | 70 | Zdrowie poniżej 87 → Iskra; Zawsze → Szron; Zawsze → Żar |
| niedźwiedź | patyk | cztery czary | Parowanie | 36 | 70 | Zdrowie poniżej 87 → Iskra; Zawsze → Szron; Zawsze → Żar |
| niedźwiedź | patyk | cztery czary | Podcięcie | 36 | 70 | Zdrowie poniżej 87 → Iskra; Zawsze → Szron; Zawsze → Żar |
| niedźwiedź | patyk | cztery czary | Kontra | 36 | 70 | Zdrowie poniżej 87 → Iskra; Zawsze → Szron; Zawsze → Żar |
| niedźwiedź | patyk | cztery czary | wszystkie trzy | 36 | 70 | Zdrowie poniżej 87 → Iskra; Zawsze → Szron; Zawsze → Żar |
| niedźwiedź | włócznia | bez czarów | żadna | 60 | 0 | Zawsze → Uderz |
| niedźwiedź | włócznia | bez czarów | Parowanie | 44 | 0 | Zawsze → Uderz |
| niedźwiedź | włócznia | bez czarów | Podcięcie | 60 | 0 | Zawsze → Uderz |
| niedźwiedź | włócznia | bez czarów | Kontra | 60 | 0 | Zawsze → Uderz |
| niedźwiedź | włócznia | bez czarów | wszystkie trzy | 44 | 0 | Zawsze → Uderz |
| niedźwiedź | włócznia | Iskra, Zawierucha | żadna | 48 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | włócznia | Iskra, Zawierucha | Parowanie | 36 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | włócznia | Iskra, Zawierucha | Podcięcie | 48 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | włócznia | Iskra, Zawierucha | Kontra | 48 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | włócznia | Iskra, Zawierucha | wszystkie trzy | 36 | 90 | Zawsze → Zawierucha; Zawsze → Uderz |
| niedźwiedź | włócznia | cztery czary | żadna | 36 | 15 | Zawsze → Szron; Zawsze → Uderz |
| niedźwiedź | włócznia | cztery czary | Parowanie | 28 | 15 | Zawsze → Szron; Zawsze → Uderz |
| niedźwiedź | włócznia | cztery czary | Podcięcie | 36 | 15 | Zawsze → Szron; Zawsze → Uderz |
| niedźwiedź | włócznia | cztery czary | Kontra | 36 | 15 | Zawsze → Szron; Zawsze → Uderz |
| niedźwiedź | włócznia | cztery czary | wszystkie trzy | 28 | 15 | Zawsze → Szron; Zawsze → Uderz |
