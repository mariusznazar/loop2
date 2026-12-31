# measure-1: fights per run, and variant c (a stronger fox)

Seeds 1-500. Character in every row: the mage that `progression` builds from the maps before the map
(practice and stock, no gear). "Now" = `f9b229ff1`, "before" = `2d8813888` (code, chances, quiet times
and programs of that commit). Fights = attacks started per map run; minutes = game minute the run ends.
Each as all 500 runs / solved runs only.

## 1. Before and now

| Map | When | Program | Solved | Fights per run | Game minutes |
|---|---|---|---|---|---|
| Las — głębiej | before | P28 forestDeepSparkBest | 97 % | 2.1 / 2.1 | 667 / 677 |
| Las — głębiej | now | P28 | 90.6 % | 10.6 / 10.8 | 646 / 660 |
| Las — głębiej IV | before | P28 | 96.8 % | 5.0 / 5.1 | 918 / 938 |
| Las — głębiej IV | now | P28 | 62.4 % | 14.2 / 14.5 | 786 / 834 |
| Las — jar I | before | P34 wastelandDenFight | 100 % | 4.7 / 4.7 | 541 / 541 |
| Las — jar I | now | P36 forestClearcutMaker | 100 % | 6.5 / 6.5 | 540 / 540 |

## 2. Variant c

Fox: health 30, blows 4 and 10, no defence. Wolf unchanged. Measured with `progression` on an edited
copy (not by overlay: `progression` takes none). Best program P28 on all four.

| Map | Chance / quiet (now) | Variant c | Mean gap (now) | Solved (now) | Margin to opener (now) | Fights per run |
|---|---|---|---|---|---|---|
| głębiej I | 0.048 / 33 | 0.028 / 54 | 90 (54) | 90.8 % (90.6) | 2.8 (3.0) | 6.2 / 6.3 |
| głębiej II | 0.049 / 32 | 0.030 / 50 | 83 (52) | 83.4 % (84.6) | 7.4 (6.0) | 7.2 / 7.3 |
| głębiej III | 0.05 / 30 | 0.032 / 47 | 78 (50) | 72 % (73.4) | 11.4 (11.2) | 8.1 / 8.3 |
| głębiej IV | 0.052 / 30 | 0.033 / 46 | 76 (49) | 57.4 % (62.4) | 14.6 (11.0) | 9.0 / 9.1 |

Minutes per run (all / solved): 616/635, 659/689, 702/748, 746/814. All four "Harder than the opener:
yes", "Can be solved: yes", D-488 none failed. Margin = percentage points. IV could be slightly rarer.

Health, not the blows, is what makes attacks rarer (fixed characters, bisection, `measure-1-tune.mjs`):

- health 24, blows 4/9: głębiej I needs the same gap as now (55 against 54); no gain. 4/10/24 on I the same.
- health 30, blows 3/8: gaps 83, 76, 71, 69. Health 30, blows 4/9: 88, 83, 76, 74.
- health 25, blows 4/10, the chances of variant c: solved 92, 86, 77.2, 68 % (fixed characters of the
  health-24 run, no `progression`), so easier than at 30.

So the fox of variant c has more health than the wolf (30 against 24), against the table of To do 5.

Acceptance fights (replica of `tests/sim/fight-losses.test.mjs`, 1000 fights, stick, „Uderz” alone,
100 health): 4/10/30: 0 deaths, loses 32 (today 14); the wolf 40.5 with 27 deaths. Holds. Health 36
loses 46 and fails. The other three acceptance tests do not use the fox.

„Zbocze — stary piec”: its attacker is the wolf, not the fox, so variant c does not change its fights.
Not re-measured.

Not checked: the test files that assert the fox's numbers (`fox.test.mjs` and others would need the new
ones), maps after the four rungs (their characters get practice from them), Las — wataha against
głębiej (not harder today, report of slice 9, question 1).

## Probes kept beside this report

`measure-1-fox-c.json` (the numbers), `measure-1-edit.py` (the edit of the copy), `measure-1-fights.mjs`,
`measure-1-tune.mjs`, `measure-1-foxtest.mjs`, `measure-1-h25.json`. The scripts import the copy by the
path `tuned/`; `fights.mjs` and `tune.mjs` read a JSON dump of `wanted` written by a few lines added to
`measureProgression` in the copy.

## Working copies

`.runs/measure-1/` in the worktree (two `git archive` copies of `2d8813888` and `f9b229ff1`, built
against the worktree's `node_modules`, saved results, logs): removed. No git worktree was made and
git's state was not touched. At most 4 threads; no test suite.
