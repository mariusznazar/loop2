# Diagnosis 1 — the refusal of the composed „gale + spark” fight (task `czary-maga`)

**Verdict:** the refusal reproduces at `7fa2ad55`, and it is a fault of the walk script, not of the game. The composed fight ends in the character's **death**, and the script saves without calling `settleDeath`. The load refuses a death that is not settled, as D-221 requires. The exchanges that have a creature strike and no character action are **not** what the load refuses: the same fight, with its death settled, loads whole.

Working copy: a detached git worktree of `7fa2ad55` in `.runs/diagnose-1/`, with `node_modules` as a junction to `the main checkout of the repository/node_modules`, built with `npm run build`. I removed it afterwards: `cmd /c rmdir` on the junction alone (LinkType `Junction`; afterwards the main `node_modules` still had 271 entries, `.bin` had 81 and `typescript` was present), then `git worktree remove --force .runs/diagnose-1` and `git worktree prune`. No tracked file of the worktree changed. I did not run `npm test`.

## (1) Does the refusal reproduce at `7fa2ad55`? Yes

`executor-15-walk-compose-fight.mjs` was copied with `gale: ["gale", "kick"]` changed to `gale: ["gale", "spark"]` (the copy is `diagnose-1-compose-gale-spark.mjs`). I ran it from the root of the working copy:

```
$ node .runs/diag/compose.mjs gale .runs/diag/gale-spark.json
Error: compose: the game refuses it: shape
    at file:///.../.runs/diag/compose.mjs:89:23
exit=1
```

Control run, the script as the executor left it (`["gale", "kick"]`): it loads, `outcome=creatureDefeated`.

## (2) Which check refuses, and on what value

I changed the built `dist/browser/sim/saved-game.js` (untracked, in the working copy only) so that `refuse()` prints its stack. Output:

```
REFUSE STACK Error: saved game: not admitted
    at refuse (dist/browser/sim/saved-game.js:62:15)
    at deathSettlement (dist/browser/sim/saved-game.js:1028:13)
    at mapRun (dist/browser/sim/saved-game.js:1252:26)
    at game (dist/browser/sim/saved-game.js:1433:44)
    at loadSavedGame (dist/browser/sim/saved-game.js:1564:35)
```

In the source, `src/browser/sim/saved-game.ts`:
- function `deathSettlement` (line 1237), line 1243: `if (died) refuse();`. This is the branch where `value === null`.
- it is called from `mapRun`, lines 1505–1509, with `died = run.death !== null`.

The values in the saved document (`diagnose-1-gale-spark-summary.txt`):
- `game.run.death = {"minute":186,"cause":"combat"}`
- `game.run.deathSettlement = null`
- `game.run.body.health = 0`, `game.run.natureEnergy = 0`, `lastCombat.result.outcome = "characterDied"`

The exchanges of the result:
- Turns 1–3: `gale`; the creature's turn is `lost`.
- Turn 4: `spark`, creature health 18.
- Turns 5–19: a creature `strike` of 7 each and `characterAction: null`. Nature energy is 0, so no rule is feasible and the character gives up its action. Its health falls from 93 to 0 in turn 19.

The executor's note that "the character lived at 100 health" holds only for turn 5. The fight ends in a death.

Every check of `plainMapRun` passed before the refusal: `lastCombat` with its result and its exchanges, the body, the energy. `record`, `copy` and `deposited` passed too. The executor's guess, that the load refuses a turn with a creature action and no character action, is wrong.

## (3) A state the game writes, or one only the script makes? Only the script

- **D-221** says the functions that pass game time leave a death unsettled. "Whoever passes game time gives the result to that function at once, with a moment of the browser's clock, so the game state the browser view holds, draws and saves holds a settled death. A load refuses a saved game state that holds a death unsettled." So the refusal is the behaviour that D-221 requires.
- The game's own path: `src/browser/view/clock.ts`, function `startClock`, `flush` (lines 88–108). It runs `passRealTime`, then `passLoops`, then `settleCompletion(settleDeath(loops.state, moment).state, moment)`, and only then `store.apply`. The comment at lines 73–74 says "so it never holds a death unsettled". The only other path in the view that passes time is `catchUp` (lines 123–130), which passes only the earning loops, not the manual map run. No view code calls `advanceMinutes` (grep over `src/browser` outside `sim/`: no hit).
- The script calls `advanceMinutes` until there is a result, then `savedGame(withSaveTime(state, …))`, with no `settleDeath`. That is a state that the store of the game never holds.
- Evidence that the fight itself loads: `diagnose-1-compose-gale-spark-settled.mjs` is the same script with `state = settleDeath(state, Date.now()).state;` before the save. Output:

```
deathSettlement {"kind":"resurrectionUsed","usesSpent":1}
scenario=gale outcome=characterDied characterFirst=true turns=[{"creature":"lost","character":"gale@24"}, ... ,{"creature":"lost","character":"spark@18"},{"creature":"strike","character":null}, ...
exit=0
```

`loadSavedGame` accepted the document, and the instrumented `refuse()` printed no stack.
- Tests already pin this behaviour: `tests/sim/saved-game.test.mjs:2893` ("a death unsettled", refused); `tests/view/clock.test.mjs:287` (D-221: the store never holds a death unsettled); `tests/sim/death.test.mjs:454` and `tests/sim/loop.test.mjs:643` (game time leaves the death unsettled).

The script also writes `attackRandom`, `natureEnergy` and `body` directly into the run. That is a shortcut of the script as well, but it is not what the load refuses here.

## (4) The smallest change

No change to the product. Neither the game nor the load has a defect, so no slice (5, 7, 10, 24) owns a fix, and no new product test is needed: the existing tests above already catch the case.

The fix belongs to the walk script, `executor-15-walk-compose-fight.mjs`, which is a working file of slice 15. Import `settleDeath` from `game.js` and call `state = settleDeath(state, Date.now()).state;` before `savedGame(...)`, as `startClock` does. `diagnose-1-compose-gale-spark-settled.mjs` is that change, and it ran with exit 0.

A side note, outside the question and not judged: with the program `gale, spark` and the energy set to 100, the energy runs out after turn 4 and the character stands idle while it dies. The combat rules make that outcome. Whether it is the balance intended for the walk is the orchestrator's call, not the load's.

## Files

- `.runs/task-cycles/czary-maga/reports/diagnose-1-compose-gale-spark.mjs`: the reproduction (refused, `shape`).
- `.runs/task-cycles/czary-maga/reports/diagnose-1-compose-gale-spark-settled.mjs`: the same, with the death settled (loads).
- `.runs/task-cycles/czary-maga/reports/diagnose-1-gale-spark-summary.txt`: the run's death, settlement, body, energy and the 19 exchanges of the refused document.

**Unread material:** `foundations/decisions.md` D-221 beyond its statement and the start of its Verification (lines 6720–6732); `src/browser/sim/saved-game.ts` outside `deathSettlement`, the end of `plainMapRun` and `mapRun` (lines 1237–1250, 1400–1515); `tests/sim/saved-game.test.mjs` outside lines 2885–2910; `tests/view/clock.test.mjs` beyond the one grep hit.

**Searches not found or unclear:** grep for `advanceMinutes|passRealTime|passLoops|catchUpLoops|catchUp(` in `src/browser` outside `sim/` found only `clock.ts`, `game-view.ts:307` (`store.catchUp()`) and `state-store.ts`. I take this to mean no other path of the view passes manual-run time. I checked no path that does not use these names.
