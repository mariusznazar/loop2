done

# Report of the executor of slice 9 — the balance instrument carries pieces, and the progression is measured

## Commits

- `5fb265ad` — `feat: :sparkles: the balance instrument carries the pieces of the kinds kept piece by piece …` (range `c2aadfba..5fb265ad`; the only commit of the slice).
- No change of `src/browser/sim/data/items.ts` or `maps.ts`: the measurement showed no map to tune (below).

## Files changed (added/removed lines, the commit)

`balance/engine.mjs`, `balance/progression.mjs`, `balance/campaign.mjs`, `tests/balance/agreement.test.mjs`, `tests/balance/engine.test.mjs`, `tests/balance/gear.test.mjs`, `tests/balance/progression.test.mjs`, `tests/balance/pieces.test.mjs` (new). `git show --stat 5fb265ad` gives the counts. `balance/cli.mjs` needed no change: `--chest` and `--gear` pass counts and slots to the engine, which now makes the pieces.

## What was made (names I chose)

- `balance/engine.mjs`: new export `piecesOfKinds(counts)` (the pieces a chest of counts stands for: for each kind kept piece by piece, as many `pieceOfKind` pieces as its count; none for a counted item or an item the data lack). `makeState({ …, chest, chestPieces })`: `chestPieces` given → copied and checked against the counts (a kind kept piece by piece whose count and number of pieces differ throws `chest: …`); not given → `piecesOfKinds(chest)`. The character's `gearPieces` for each slot of `gear` named by kind: `pieceOfKind(item)` or `null` for a counted item. `startOf` passes `state.team.chestPieces` to `takeTrip` and `equipment.backpackPieces` and `character.gearPieces` to `newMapRun`. `runOnce({ …, chestPieces })`; its result gains `takenPieces`, `backpackPieces`, `gear`, `gearPieces` (end-of-run pieces and gear, and the pieces the run started with in the backpack).
- `balance/progression.mjs`: the stock of `stockFor` / `stockOnMap` gains `chestPieces` (copies of `state.team.chestPieces` after the manual runs, i.e. as the game's own `send`/`advanceMinutes`/`end` made and brought them, numbers and wear as they stand; `[]` in the empty and refused stock); `measureProgram` passes `stock.chestPieces` to `sweep`; `measureProgram` is now exported (the test reads its per-seed results).
- `balance/campaign.mjs` `newAccount`: the chest of the gear items gets `chestPieces: piecesOfKinds(pieces)`, so a player whose `gear` names the club is put on by the game's own `putOnPiece`.

## Checks (command, exit code)

- `npm test -- tests/balance/pieces.test.mjs` written first: failing run (9 cases failing at their assertions — e.g. `[]` for the chest's pieces, `null` for the gear's piece, `combat: no piece of club to strike with`, `stock.chestPieces` undefined; the stock cases failed after `measureProgram` was exported, an empty change) — exit 1; passing after the change — exit 0 (10 cases).
- `npm test -- tests/balance/agreement.test.mjs` — 0 (15 cases; two new: Las — jar with the program that makes a club and strikes with it, 150 seeds, compared with the game on outcome, minute, cause, practice, backpack, backpack pieces, gear, gear pieces, loot; Las — jar with two chest pieces, one worn, taken by a program, 40 seeds. Preconditions in both: some map run ends with a worn piece in the hand).
- `npm test -- tests/balance/engine.test.mjs` — 0 · `gear.test.mjs` — 0 · `progression.test.mjs` — 0 · `cli.test.mjs` — 0.
- Also run: `campaign.test.mjs`, `check-map.test.mjs`, `loop.test.mjs`, `trace.test.mjs`, `overlay.test.mjs` — each 0.
- `npm test -- tests/invariants/test_balance_instrument_repeatability.py` — 0 · `tests/invariants/test_balance_instrument_file_writes.py` — 0.
- `npm test -- tests/quality/test_node_test_selection.py` — 0 · `tests/quality/test_mutation_test_selection.py` — 0 (no `tests/sim/` file added; `tests/balance` is outside the mutation list) · `tests/quality/test_function_and_file_size.py` — 0. `npx eslint balance tests/balance` — clean; `npx prettier --check balance/*.mjs tests/balance/*.mjs` — clean.
- Measurement (see below): `npm run --silent balance -- progression --out .runs/task-cycles/przedmioty-jako-egzemplarze/reports/progression-after.md` — exit 0; the same command in the base worktree with `--out` under `.runs/executor-9/` — exit 0.
- No full gate (`npm test` without a file) was run. No failing test of the slice's Checks failed on the base: nothing to measure there.

### Tests that failed after my change and what I did

- `tests/balance/progression.test.mjs`, the case „an empty take list needs no run …”, expected the stock `{ runs, complete, chest, mapId }` exactly; the stock now carries `chestPieces: []`. Changed the expected value (cause: the requirement, *To do* 11 and the slice's Goal — the stock holds pieces). Not a weakened assertion.
- `tests/balance/agreement.test.mjs`: `WORN` held a count of blows of the club (`club: 4`), which slice 8 removed from the state; removed it, and its comment.

## The measurement

Written to `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/progression.md` (both tables, base and after, program labels only) and `…/reports/progression-after.md` (the raw output of the check). Base worktree: commit `3c608252` (the parent of the foundation commit `a3512c15`, i.e. the game of the previous task `kamien-i-tluk` before this change; local `main` is older than that and was not used).

- **Result: the two outputs are byte-for-byte identical** (`diff` of the whole text, rows and both tables). Every map solvable (Las — matecznik: best share 0 %, "no", as D-438 excepts); every map harder than its opener: Las 71.8 % vs 97.4 %, głębiej 91.6 vs 99.4, wataha 45.4 vs 91.6, głębiej II 87.8 vs 91.6, III 78.2 vs 87.8, IV 65.4 vs 78.2, Zbocze 4.2 vs 91.6, matecznik 0 vs 45.4, jar 6.4 vs 45.4 (all "yes").
- Why identical: no reference program takes a club from the chest or brings one out, and in the chain of every map the one program that makes a club (`ravineClub`, Las — jar) has no stone (only Zbocze gives stone and no chain of a measured map passes it), so no map's measurement strikes with a club. Nothing is shifted, so nothing is "a fault of the change" and no tuning was made: width and bonus of slice 1 (club damage `4, 1`; blows `6, 2`), the numbers of `maps.ts` and `items.ts` are as they were. No seed of Las — matecznik is solved by the best program (0 %): nothing to report to the human under D-438, and I removed nothing.
- Timing: both runs went at once, so each took about 15 minutes of wall-clock time (the skill's 4.5 minutes is for a run alone).

## Own-work check (section 3)

- Requirement most likely unmet: "the stock the progression brings out goes into the measured state with its pieces, numbers and wear included". Checks: (1) `stockFor` over a made-up stocker (an overlay lets sticks alone make the club) returns exactly the pieces the game's own `send` / `advanceMinutes` / `end` leave in the chest (`deepEqual`, the draw's numbers 10/23 differ from the kind's 12/20, so a stock that passed counts alone would fail); (2) `measureProgram` of a program that takes a club starts each seed with those pieces (`results[].takenPieces`); (3) worn pieces (wear 5, numbers 14/23) given in `chestPieces` come into the backpack of the run with their wear (engine case and agreement case 2 against the game). Mutations tried and caught: dropping `chestPieces` from `campaign.mjs`'s account and from `measureProgram`'s `sweep` call each made exactly their case fail; restored.
- Not reachable today, so only checked through the engine and the agreement and not through a real progression stock: a **worn** piece in the stock (no program takes a piece off into the chest, and the gear's pieces return to the character, not the chest).
- Behaviour a user sees in the running product: none — the instrument is a command-line tool of the part `balance-tools`; the game, its screens and its data are unchanged. So no `ui_check.md` / `walkthrough.md` walk. The command-line behaviour was checked by the focused tests (`--gear mainHand=club` and `--chest club=2` through `parseArgs` / `runCommand("sweep")`) and by the measurement itself.

## Reach beyond the handoff

- `balance/campaign.mjs` and `tests/balance/progression.test.mjs`: not in the slice's *Change* list; needed (slice 7's note: a campaign gear naming the club throws; the stock's shape changed). Read `balance/loop.mjs:40-110`, `balance/trace.mjs:75-135`, `balance/check-map.mjs:20-80`, `balance/cli.mjs` (flags, `measurementOf`, `runSweep`) to see that `makeState` is the one place they take chest and gear from; read `src/browser/sim/game.ts:320-445` (`startRun`) and `run.ts:438-502` (`newMapRun`) to copy how the game starts a run with pieces; `tests/sim/reference-programs.mjs:700-860` for the programs; `src/browser/sim/data/items.ts` club row; `balance/overlay.mjs` and `tests/balance/campaign.test.mjs` / `campaign-fixture.mjs` for the test shapes.
- `foundations/decisions.md` D-469 to D-473 (D-472 was in the handoff's rows; D-469–D-471, D-473 read as context).

## Choices

- Pieces named by kind get the kind's numbers in `makeState` (one place), not in each command: rejected a per-command conversion, which would drift (guideline "one place of a common thing"). Cost if wrong: none for the flags.
- `makeState` refuses a `chestPieces` that parts from the counts (the load of a saved game refuses the same shape); rejected silently trusting the caller.
- Test of the progression stock uses a stick-only recipe by overlay and two programs laid temporarily into `REFERENCE_PROGRAMS` (removed in `finally`): the real recipe needs stone, which no reference program brings out, so there is no real stock with a club to test. Cost if wrong: the test stands on made-up programs, not on a measurement of the game.
- Added `takenPieces`, `backpackPieces`, `gear`, `gearPieces` to every `runOnce` result, so the `sweep --out` rows are longer.

## Working copies

- `.runs/executor-9/base` (worktree of `3c608252` with a copy of `.the-way` and `npm ci`): removed with `git worktree remove --force` and `git worktree prune`; `git worktree list` shows no worktree of mine.
- Left in `.runs/executor-9/` (ignored by git, no worktree): `progression-base.md`, `base-run.log`, `after-run.log` (raw outputs and timings of the two runs). `.runs/executor-9/probe.mjs` and the two `.bak` copies were removed.

## Unread material

none (all named files and ranges were read; `guidelines/testing.md` and `task.md` whole across the paginated reads; the plan section was in the handoff). The invariants and part-map ranges and D-427/D-428/D-429/D-438/D-448/D-449/D-468 read whole.

## Searches not found or unclear

- The handoff names "the task's base commit" without a hash; I took `3c608252`, the commit the branch forks from `origin/main` (local `main` is `71cb1f1c`, older, and lacks the club). If the cycle meant another, the base table would still equal the after table only if no game code differs on those maps; say so and I rerun.
- The skill's timing note (about 4.5 minutes) does not hold when two full runs go at once (15 minutes each).
