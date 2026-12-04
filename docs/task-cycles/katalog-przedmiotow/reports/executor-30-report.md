# Report — executor of slice 30 of the task katalog-przedmiotow

## Status

done with concerns

Every map passes both requirements after the change, so no number was changed. The concern is Zbocze: its best share fell from 4.2 % (21 of 500) on the task's base to 0.2 % (1 of 500), because of the wolf's loot. One seed is all that keeps it solvable (D-438). The section "Observed problems" gives the evidence.

## Files and commits

- Commits: none. The head stays at `c9a49db001620212c2a3acdc95f1d5e220cf2744` and `git status --short` printed nothing.
- Tracked files changed: none. `src/browser/sim/data/items.ts` and `src/browser/sim/data/maps.ts`, the slice's *Change*, are as they were, since no map failed.
- Written, ignored by git: `.runs/task-cycles/katalog-przedmiotow/request-material.md` (new, 435 lines): the two tables of the measurement with the instrument's sentence between them, words above them that give the verdict and the note on Zbocze, the eighteen items, the entry of the loot quoted from D-340, and the result of the search for tutorial hints.
- Kept beside this report: `.runs/task-cycles/katalog-przedmiotow/reports/executor-30-zbocze-cause.mjs`, the probe of the cause on Zbocze.

## The measurement

| Map | Best program | Best share, seeds 1-500 | Can be solved | Harder than its opener (with the opener's character, against the opener's best) |
| --- | --- | --- | --- | --- |
| Skraj lasu | P27 | 100 % | yes | no opener |
| Las | P10 | 99.4 % | yes | yes (99.4 against 100) |
| Las — głębiej | P28 | 92.8 % | yes | yes (92.8 against 99.4) |
| Las — wataha | P28 | 46.6 % | yes | yes (46.6 against 92.8) |
| Las — głębiej II | P28 | 90 % | yes | yes (90 against 92.8) |
| Las — głębiej III | P28 | 81.8 % | yes | yes (81.8 against 90) |
| Las — głębiej IV | P28 | 68.2 % | yes | yes (68.2 against 81.8) |
| Pustkowie | P27 | 0.2 % | yes | yes (0.2 against 99.4) |
| Zbocze | P25 | 0.2 % | yes | yes (0.2 against 92.8) |
| Las — matecznik | none solves a seed | 0 % | passes as the exception of D-438 asks | yes (0 against 46.6) |
| Las — jar | P28 | 8.8 % | yes | yes (8.8 against 46.6) |
| Martwa strefa | P10 | 2.8 % | yes | yes (2.8 against 8.8) |

No program solves a seed of Las — matecznik, so there is nothing to bring to the human about its exception.

### How the measurement was split

One call over every map takes far longer than one call allows. It was made as these calls, each with the default seeds 1-500, no `--seeds` flag, and the data of the head. Each ran `npm run --silent balance -- progression ... --out .runs/executor-30/<file>.md`, and each ended with exit 0.

1. `--maps forestEdge,forest`, every program.
2. `--maps forestDeep,wasteland`, every program.
3. `--maps forestPack,forestDeep2`, every program.
4. and 5. `--maps forestDeep3,slope,forestLair,forestRavine`, once with `--programs` half A and once with half B.
6. and 7. `--maps forestDeep4,deadZone`, once with half A and once with half B.

- Half A: `forestOldAcceptance,forestNaive,forestDecent,forestBest,forestSettled,forestLoopWithStock,forestLoopWithStockV1,forestDeepNaive,forestDeepDecent,forestDeepBest,forestDeepBestNoStock,forestSettledPatrol,forestDeepSettledPatrol,measureFireOnly,forestSettledWrap,forestDeepSparkBest` (P1-P14, P27, P28).
- Half B: `forestDeepBest,measureFireOnlyWithSticks,emptyProgram,forestWorkingS6B3M3F3,forestWorkingS5B3M6F0,forestWorkingS5B3M6F0CampAtMoss,forestWorkingS4B2M4F4,deadZoneNoFire,wastelandCleanFlame,forestSettledVariantExample,forestBandages,slopeStoneKeeper,ravineClub,forestSettledWrap,forestDeepSparkBest,deadZoneClubAndBandages` (P10, P15-P29).

Every one of the 29 programs is in a half. Both halves hold, in the order of the full list, the best program of every map that opens a measured one (P27 for Skraj lasu, P10 for Las, P28 for the others, as calls 1-3 and the halves themselves show), so each chain, and with it each row, is built as in one full call. The rows of P10, P27 and P28 that both halves measured (18 rows) came out identical. The join takes for each map the larger of the two halves' shares and the stock sentence of the half that holds the best program.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `npm run --silent balance -- progression ...`, the seven calls above (the slice's first check, split) | 0 each | the tables above |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 | 5 of 5 pass |
| `npm test -- tests/sim/catalog-food-fire.test.mjs` | 0 | 11 of 11 pass |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 | 10 of 10 pass |
| `npm test -- tests/sim/catalog-wearables.test.mjs` | 0 | 10 of 10 pass |
| `npm test -- tests/sim/catalog-maps.test.mjs` | 0 | 3 of 3 pass |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 20 of 20 pass |
| `node .runs/executor-30/merge.mjs` (join of the split outputs) | 0 | 12 maps, 29 programs, 348 distinct rows, 18 rows measured twice and identical, 0 problems |
| `node .runs/executor-30/check-material.mjs` (own-work check) | 0 | 18 items, 98 values checked, 0 problems |
| in the base worktree: `npm run --silent balance -- progression --maps slope --out ../progression-base-slope.md` | 1 | did not start: `Cannot find module ...\executor-30\base\node_modules\typescript-compiler\bin\tsc` |
| in the base worktree: `node ../../../node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json && node balance/cli.mjs progression --maps slope --out ../progression-base-slope.md` | 0 | Zbocze on the base: P25 4.2 %, solvable, harder than Las — głębiej |
| `node .runs/executor-30/cause.mjs` (kept as `reports/executor-30-zbocze-cause.mjs`) | 0 | see "Observed problems" |

No test failed, so there is no result on the base to give for a failing test. No test was written or changed, since no code changed. Not run: the full `npm test` (the cycle's limit) and the foundation check (not among the slice's checks; no tracked file changed).

## Own-work check

- Requirement: the material in the request holds the tables with no content of a program, and for each of the eighteen items what it gives and what it costs as the data have it, with the three forms of its name.
- Check: a script read the built data and the material. For each of the eighteen items it required exactly one row opening with the three forms of the name, with the item's satiety, minutes, burning, warmth, healing, recipe minutes and counts, numbers of its kind and drawn intervals, and for the grzyb and the zioło each map that lays them with density, stock and renewal. It also required the joined tables word for word and no identifier of any of the 29 reference programs.
- Result: exit 0, 18 items, 98 values, 0 problems. Its limit: a value is looked for anywhere in the item's row, so a small count such as 1 or 2 could be met by another number of the row; the names, the intervals and the tables are matched exactly. The sentences about the rules (the loot, the wear, the cap of insulation of 70 %) were read from the data and modules, not checked by the script.
- Tutorial hints (task point 12): a case-ignoring search of `src/browser/sim/data/` for `podpowied|samouczek|tutorial|hint|marznie i traci zdrowie|Ognisko najpierw się wytwarza` found nothing; as a control, a search for `ognisk` there found four files.

## Walk

None: the slice changes no file of the product, so it alters no behaviour a user sees in the running product; it measures and writes the material of the request.

## Observed problems

**Zbocze stands on one seed.**

- On the head: P25 solves 1 of 500 (median 2202 game minutes; deaths: hunger 156, cold 243, combat 87; 13 runs at the cap).
- On the task's base `81bfa931`: P25 solves 4.2 %, 21 of 500 (median 2738; hunger 161, cold 190, combat 98; 30 at the cap).
- Cause, verified by the probe, which runs the instrument's `measureProgression` on Zbocze with the best programs of its chain and P25, the data changed in memory:

| Data of the head | Solved of 500 | Runs at the cap |
| --- | --- | --- |
| as it is | 1 | 13 |
| the wolf's loot taken away | 23 | 39 |
| the mushroom and the herb taken off Zbocze | 1 | 7 |
| both taken away | 21 | 30 |

  The last row gives the base's solved runs and runs at the cap, which controls the probe. So the wolf's loot makes the drop, and the new resources of the map do not.
- Guess, not verified run by run: the loot takes room in the backpack that the 10 stones of Zbocze's solving condition need.
- Effect: the map passes D-438 and D-448, so by the slice and task point 11 nothing was changed. Any later change that costs that one seed makes Zbocze unsolvable. The task says no number of the loot repairs a map that the loot breaks; a repair would be free numbers of Zbocze or a decision of the human. The material of the request states the drop.

Pustkowie also stands on one seed of 500 (P27, 0.2 %). It was not measured on the base, so I say nothing about whether this task moved it.

## Choices

- The split by maps and by two halves of the program list. Rejected: a split by maps alone, since the chains of Las — głębiej IV and Martwa strefa need 11 measurements, about 10 minutes or more, in one call. Cost if wrong: the joined table differs from one full call; the identical double rows speak against it.
- Beyond the slice's *Goal*, Zbocze was also measured on the base and its cause probed (about 11 minutes). Rejected: giving only the number after the change, which would leave the orchestrator with a 0.2 % and no way to tell whether this task made it. Cost if wrong: the time alone.
- The note on Zbocze stands in the material of the request, naming the program by its label alone. Rejected: leaving it to this report. Cost if wrong: the orchestrator cuts a paragraph.
- The material is written in English with the game's Polish names, as the request text of the earlier cycle of the task kamien-i-tluk is. Rejected: Polish. Cost if wrong: a rewording.

## Reaches beyond the dispatch

- `balance/progression.mjs` whole and the flags and `--programs` parsing of `balance/cli.mjs` (first 150 lines and a search): how to split the measurement without changing a row.
- `src/browser/sim/data/items.ts`, `maps.ts`, `resources.ts`, `creatures.ts`, `gear.ts`, `balance.ts`, `campfire.ts` whole, `actions.ts` (most of it): the numbers of the material. `items.ts` and `maps.ts` are the slice's *Change*.
- `src/browser/sim/loot.ts` and `worn.ts` whole, parts of `pieces.ts` (the draw), `body.ts` and `wear.ts` (their first 80 lines): the rules the material states.
- The commit `8f7f8458` of slice 25 for the file of the chronicle, and D-340 and D-472 whole, D-481 its first 40 lines: the words of the entry of the loot, the draw and the wear.
- The first 80 lines of `docs/task-cycles/kamien-i-tluk/request.md` at commit `22970f93`, the record of an earlier cycle of another task: the language of a request text and the earlier figures of the maps.
- `package.json`, `scripts/build.mjs` of the base, and the git history of the task's branch: to build the base and to find the task's base commit.
- `.the-way/task-cycle/remarks_check.py`, a search: the form of the last section of this report.

## Working copies

- `.runs/executor-30/` of the worktree: the outputs of the measurement calls and of the base, the scripts `merge.mjs`, `insert.mjs`, `check-material.mjs`, `cause.mjs` and the logs of the tests. Removed.
- `.runs/executor-30/base/`: a git worktree of `81bfa931` with its `.the-way` populated at `a1037baf` and its simulation built with the compiler installed in the task's worktree. Removed with `git worktree remove --force` and `git worktree prune`; `git worktree list` shows it no more.
- Kept: `reports/executor-30-zbocze-cause.mjs`, with its import paths set for that directory; run it from the worktree's root with `node .runs/task-cycles/katalog-przedmiotow/reports/executor-30-zbocze-cause.mjs` after `npm run build` (about 4.5 minutes).

## Other places that state what changed

none: the slice altered nothing a file states.

## Unread material

none

**Searches not found or unclear:**

- The handoff asks for the measurement and the checks in the foreground, but the harness moved each Bash call that ran longer than 180 seconds to the background although it was given a limit of 600000 ms. No such run was stopped; I waited for each, with a monitor and with bounded waits in PowerShell, before starting the next.
- The slice's *Goal* gives the measurement as "about 4.5 minutes or more". On this computer one call over two to four maps took from about 3 to about 9 minutes, and the seven calls together well over half an hour; the skill `loop2-balance` gives about 27 minutes for a full run.
- The handoff names the base of the slice but not the base of the task. The local branch `main` of this repository stands behind it (its merge base with the head is `71cb1f1c`, the task's is `81bfa931`, that of `origin/main`), so a comparison against `main` shows changes of other tasks as this task's.
