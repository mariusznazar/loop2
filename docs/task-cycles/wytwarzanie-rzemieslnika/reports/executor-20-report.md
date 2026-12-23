# Report — executor-20 (slice 20)

- **Status:** questions
- **Commits:** dba8ff75 (on the task branch, on top of 2116c91c), then **02418b8e82dd706e35fba4bdcccff4e58cd53c8d** on a detached HEAD in `.runs/worktrees/wytwarzanie-matecznik`, for the orchestrator to bring to the branch.
- **Files changed:** `tests/sim/reference-programs.mjs` alone.

## Result

After three control runs, the five maps looked at pass every condition of the measurement: each can be solved, each is harder than the map that opens it, and no map fails the rule check (D-488). One thing of the stock control is still short: **Las — matecznik gets the club and 2 bandages of 3.**

## Changes

1. `ravineClub` takes no stick from the chest (dba8ff75).
2. `slopeStoneCarrier` takes 3 bandages and dresses below 90 health, so it now has the rules and lists of `slopeBandages`.
3. `forestClearcut2Bandages` takes no stick from the chest, so the sticks it gathers stay there.

Change 1 was made under the first instruction; 2 and 3 under the deputy's answer (rules of reference programs may change). No threshold, price or game file changed.

## The action Las — matecznik lacked (confirmed by control run 1)

The character built for it lacked **„Ucisk”**, the only action of `forestLairClub` that a branch opens. It needs 10 practice of „Opatrywanie małych ran”; the character had 5. The best program of Zbocze II, `slopeStoneCarrier`, did not dress. After the change the character has 12 and buys „Ucisk”; on Martwa strefa it has 18.

## Stock of the programs, control run 3

| Program | Map | Ingredients asked | Stock brought out | Supplier | Result |
| --- | --- | --- | --- | --- | --- |
| `slopeBandages` | Zbocze II | 2 hides, 3 fibres, 3 bandages | 27 hides, 12 sticks, 18 fibres, 3 bandages, no berries | Las — wyręb II alone, 100 runs, list not complete | carrier made, bandages there |
| `slopeRidgeTunic` | Zbocze — grań | 2 hides | 4 hides, 38 sticks, 8 berries, 3 fibres | Las — wyręb fed by Skraj lasu, 8 runs | tunic made |
| `forestLairClub` | Las — matecznik | 2 stones, 1 stick, 3 fibres, 3 bandages | 10 stones, 10 sticks, 12 fibres, 26 hides, **2 bandages** | Zbocze II fed by Las — wyręb II, 112 runs | club made; **2 pockets of 3 filled** |
| `ravineClub` | Las — jar | 2 stones, 2 sticks, 6 fibres | 10 stones, 10 sticks, 12 fibres, 26 hides, 2 bandages, no berries | Zbocze II fed by Las — wyręb II, 112 runs | ingredients there; list not complete (berries) |
| `deadZoneClubAndBandages` | Martwa strefa | 2 stones, 2 sticks, 6 fibres | 10 stones, 8 sticks, 12 fibres, 18 hides | Zbocze II fed by Las — wyręb II, 12 runs | list complete |

## Shares of the ladder, before and after

Best share of each map, seeds 1-500. „Before” is the programs as of dba8ff75 (control run 1; run 2 for Las — jar and Martwa strefa). „After” is control run 3 (02418b8e).

| Map | Before | After |
| --- | --- | --- |
| Zbocze | 82.4 % | 81 % |
| Zbocze II | 98.4 % | 95.6 % |
| Zbocze III | 94.8 % | 81.4 % |
| Las — wyręb II | 86.8 % | 86.4 % |
| Las — matecznik | 49.6 % | 56 % |
| Las — jar | 99.8 % | 99.8 % |
| Martwa strefa | 45.4 % | 50.2 % (best is now `forestLairClub`) |

Unchanged: Skraj lasu 97 %, Las 94 %, Las — głębiej 92.8 %, II 90 %, III 81.8 %, IV 68.2 %, Las — wataha 46.6 %, Las — wyręb 83.6 %, Pustkowie 100 %, II 96.2 %, III 91.8 %, Pustkowie — legowisko 98 %, II 94.8 %, Zbocze — grań 99 %, II 94.2 %, III 85.4 %.

Second table of run 3 (opener share → share with the opener's character): Zbocze II 81 → 66.2, Zbocze — grań 81 → 23.8, Las — matecznik 46.6 → 0, Las — jar 46.6 → 36.6, Martwa strefa 99.8 → 50.2; all five harder.

**For the merge request, in plain words:** a player can bring things from many maps; the instrument counts two (one map and its supplier, D-477). So Las — matecznik is measured with 2 bandages where the player can bring 3.

## Question

**Is Las — matecznik measured with the club and 2 bandages good enough?** It passes every condition the full measurement checks, on the maps looked at. The task's control asks for 3 bandages. The three runs are used up.

- a. Accept 2 bandages and say so in the merge request. Cost: the matecznik is read somewhat harder than a player with 3 bandages meets it; nothing else changes.
- b. Stock from more maps (change of D-477). Cost: new instrument code, shares of the ladder may move, a new measurement.
- c. Thresholds of the map. Cost: changes the game's numbers, which the task forbids without the human.

**I recommend a.**

## The control runs

All: `node .runs/executor-20/run.mjs <name> <maps> <jobs>`, the functions `balance/cli.mjs` calls, plus a record of practice, candidates and stocks (the CLI prints neither); priority Idle; in the background; no test or browser of mine beside them.

| Run | Programs | Maps | Jobs | Time | Outcome |
| --- | --- | --- | --- | --- | --- |
| 1 | dba8ff75 | `forestLair` | 8 | 486 s | „Ucisk” confirmed |
| 2 | dress + the maker of Las — wyręb II makes bandages up to 3 | five maps | 8 | 2795 s | failed: that maker fell to 75 % or lower and lost its place as best to `forestClearcutMaker`; 2 maps failed the rule check; discarded |
| 3 | 02418b8e | five maps | 4 | 3876 s | above |

The two earlier runs of the first round (737 s, 624 s) are in the history below. Run 3 and the end of run 2 ran beside other agents' work on a loaded computer.

The runs are slow now because several stock lists are not completed and take 100 manual runs per attempt; the full measurement will take much longer than the 6 minutes of the balance skill.

**Not checked:** maps after Martwa strefa in the order of the data, and the harder-than-opener condition of maps other than the five. Zbocze III fell by 13 points, so the full measurement must show it is still handled well. The full measurement was not run.

Besides the control runs I used a stock-only model (`model.mjs`, `try-lists.mjs`: manual runs of the stocks, no 500-seed measurement) to choose what to run. It assumes the best program of each map does not change, which is why it did not foresee the failure of run 2.

## First round (lists only), before the deputy's answer

Lists alone did not give Las — matecznik its stone: 17 variants in the stock model, none completed it. Runs 737 s and 624 s showed four programs of five served after change 1.

## Checks (in `wytwarzanie-matecznik`, at 02418b8e)

| Command | Exit | Note |
| --- | --- | --- |
| `npx prettier --check` / `--write`, `npx eslint` on the file | 0 | |
| `npm test -- tests/balance/progression-character.test.mjs` | 0 | 13/13 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 21/21 |
| `npm test -- tests/balance/pieces.test.mjs` | 1 | 8/10, the same two tests that fail on the base 2116c91c |

The two tests are „the stock the mode progression brings out holds the pieces its manual runs made…” and „a program measured after a stock starts each map run with the pieces of that stock in its backpack”; both stop on „the stocker brings a club out within 20 runs”. Guess: the made-up stocker is a mage crafting a club, which an earlier slice took away. CI will fail on them unless a later slice repairs them.

The foundation check at dba8ff75 showed 1 error (`craftsman-first-maps` has no citing test); not run on the base. Not run: the full gate, StrykerJS, a browser. No change under `src/browser/`.

## Walk

No behaviour a player sees changes: only reference programs of the tests.

## Other places that state what changed

Searched the program names in the first round; in this one the changed comments are those of `forestClearcut2Bandages`, `slopeStoneCarrier`, `stoneCarrier` and `slopeBandages`. The comment of `forestLairClub` (bandages from the runs of Las — wyręb II, the practice of dressing of Zbocze II) still holds. No search of the foundation for statements about which program of Zbocze dresses; D-562 and the task's sentence that `slopeBandages` takes 3 bandages stay true. No repeat of code taken over; `slopeStoneCarrier` and `slopeBandages` are two calls of one function, as `slopeRidgeFire` and `slopeRidgeTunic` are.

## Choices

- `forestClearcut2Bandages` loses its stick rather than a rule to gather more: smaller, and the sticks then stay in the chest.
- `slopeStoneCarrier` takes 3 bandages, not 1: with 1 the stock model completed Las — matecznik (3 bandages), but the character could reach at most 8 of the 10 practice „Ucisk” needs (one dressing a map run). With 2 the stock was as with 3.
- I kept both identifiers for two programs that are now equal; dropping one would change the labels P1... of the programs.

## Working copies

- `.runs/worktrees/wytwarzanie-matecznik` — **left in place** with `node_modules`, so that 02418b8e stays reachable until the orchestrator brings it over. Remove with `git worktree remove --force` after that.
- `.runs/executor-20/` in the task's worktree — **left in place**: the instruction forbids further writes there outside my report. It holds scripts and outputs, all copied to `reports/executor-20-measurement/`.
- The base copy of the first round is removed.

**Unread material:** none of the passages the dispatch names.

**Searches not found or unclear:** the handoff and the plan speak of „the stock columns”, but the instrument prints none. The method stops a run after 30 minutes; runs 2 and 3 ran longer on the deputy's word to let them finish.
