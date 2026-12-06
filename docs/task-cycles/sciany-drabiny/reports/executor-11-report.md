# Report — executor of Slice 11 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** the mode `progression` takes the practice and the stock of a map from every map before it in the order of the maps, the comparison of a wall is the two rows of the wall's own check, and the instrument packs a trip up to `backpackCap`; no run of the whole ladder was made, so its time and its figures on the game's data are not measured.

## Commits and files

On `task/sciany-drabiny`, base `03b971fc`, head `72d2db11`, nothing pushed, worktree clean.

- `708b8233` test: the tests of the new reading, the refusals of an order, the instrument's packing
- `a8be07f7` feat: the mode `progression` and `startOf`
- `66401e96` docs: both copies of the skill `loop2-balance`
- `72d2db11` test: the practice assertion of the made-up wall of the feed file

| File | Added | Removed |
|---|---|---|
| `balance/progression.mjs` | 151 | 149 |
| `balance/engine.mjs` | 11 | 7 |
| `balance/cli.mjs` | 1 | 1 |
| `tests/balance/progression.test.mjs` | 231 | 43 |
| `tests/balance/progression-feed.test.mjs` | 20 | 3 |
| `tests/balance/threads.test.mjs` | 2 | 2 |
| `.claude/skills/loop2-balance/SKILL.md` | 38 | 41 |
| `.agents/skills/loop2-balance/SKILL.md` | 38 | 41 |

## Concerns

1. **No full measurement.** The slice's *Checks* name none. A map now waits for every map before it, and its stock tries every solved one of them, so a full run and a run narrowed to a late map probably take longer than the old figures (a guess, not timed). I removed from the skill the two timings of `progression` over many maps (230 s for a full run, 191 s for the comparison of Las — jar), which were taken with the old candidates, and put in a sentence that these runs have no measured time. The first slice that makes a full run can write the figure back.
2. **The skill lost one unmeasured claim:** "in the game's own maps none is expected to [change by a fed attempt], and the full measurement shows it". With Zbocze now among the candidates of later maps I could not hold it without a measurement.
3. **Foundation and a reference program's comment now say less or other than what holds** (outside my *Change*; see "Other places").

## Checks

Each `npm test -- <file>` builds first. No check ran longer than 15 minutes. The full gate was not run, by the handoff.

Failing runs of the tests written first (tests changed, code as on the base):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression.test.mjs` | 1 | 23 pass, 6 fail, each an `AssertionError`: the new case of the instrument's packing (invariant instrument-game-agreement, at the assertion "the instrument"), the refusals of an order, the practice and stock of every map before, the comparison with the opener, the candidates of a wall, both rows of the comparison |
| `npm test -- tests/balance/progression-feed.test.mjs` | 1 | 12 pass, 1 fail: the wall that no map opens |

On the way after the code:

- `npm test -- tests/balance/progression.test.mjs` exit 1 (28/1): the holder case's precondition. In the order of the other cases the thing program's stock came from the made-up map Beyond, whose best program is no holder. I gave the holder cases their own order without Beyond (`HELD_LADDER`); next run exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 1, 8 errors: two were my new quotations of D-468, which did not begin a sentence; fixed.

Final state:

| Command | Exit |
|---|---|
| `npm test -- tests/balance/progression.test.mjs` | 0 (29/29) |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 (13/13), run again after `72d2db11`'s assertion |
| `npm test -- tests/balance/threads.test.mjs` | 0 (10/10) |
| `npm test -- tests/balance/cli.test.mjs` | 0 (31/31) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (21/21) |
| `npm test -- tests/balance/engine.test.mjs` | 0 (10/10) |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 6 errors, none in a file I touched: `tests/sim/data.test.mjs:460` (D-438, Slice 13) and `tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157` and `:158` (D-188), all left to other slices by the handoff. Not run on a copy of the base |

Beyond the *Checks*, because `startOf` changed: `npm test -- tests/balance/trace.test.mjs`, `.../gear.test.mjs`, `.../pieces.test.mjs`, each exit 0. ESLint and Prettier `--check` on the six changed `.mjs` files, exit 0. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.

`balance/progression.mjs` is about 668 lines that are neither blank nor comment (a grep count); the size test passes.

## Own-work check

- **Requirement judged most likely unmet:** on the game's own data, with no `ladder` given as the command line gives none, a map is measured with the practice of every map before it in data order (also those outside its chain of openers), a map measured alone gives what it gives in a run of all of them, and the comparison of a wall takes the solved maps among them. The tests show this on made-up maps and, for the game's maps, only where data order and chain agree.
- **Check:** `reports/executor-11-probe-game.mjs` (`node .runs/task-cycles/sciany-drabiny/reports/executor-11-probe-game.mjs` after `npm run build`): Las — jar, five reference programs, seeds 1-6. It sums `practicePaid` of the ten maps before Las — jar and compares with its `practiceIn`; compares Las — jar measured alone with the same map in the run of all; compares the comparison's candidates with the solved maps before it; requires a solved, practice-paying candidate outside the chain.
- **Showed:** exit 0, run twice (from my working directory, 92 s, and from the kept copy, 90 s). Candidates Skraj lasu, Las, Las — głębiej, Las — wataha and Las — głębiej II, III, IV; the last three are outside the chain and pay practice. Pustkowie, Zbocze and Las — matecznik were not solved by these five programs and are no candidates there, so this probe says nothing of the stone of Zbocze reaching a stock.

## Walk through the running product

The slice alters what the instrument's command line prints. Windows 11, Git Bash, `npm run --silent balance -- …` in the worktree. No requirement of my slice is left to a later slice.

| Case | By what | Verdict |
|---|---|---|
| The help of `--thing-program` says the stock is of the maps before the wall | `help` | pass |
| A wall's comparison takes the maps before it, those outside its chain too, and says so | `progression --maps forestRavine --thing-program forestBandages --seeds 1-4 --programs forestBest,forestLoopWithStock,forestDeepSettledPatrol,forestBandages --jobs 4`, 22 s | pass: "brought out by manual runs of the maps before it, … (Las — jar, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV: …)"; the unsolved maps are left out |
| A map run of the instrument with „nosidło ze skóry” worn packs up to 20, bare up to 15 | `trace --map forestEdge --program <forestBest with the take list berry 25> --chest berry=30 --cap 1`, with `--gear back=hideCarrier` and without | pass: `pack=[jagoda 20]` and `pack=[jagoda 15]` |
| A map the data lacks is still refused | `progression --maps noSuchMap` | pass: sentence on standard error, exit 1 |
| side observation | | none |

**What I did not check:** the full ladder and its time; a fed attempt on the game's own maps; `campaign`, `loop` and `check-map` from the command line (they do not read what changed but `startOf` through `check-map`, which `tests/balance/threads.test.mjs` runs). **Errors outside the task's scope:** none found.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The candidates are the maps before that a reference program solves (D-477, D-468), in the check, in the comparison with the opener and in the comparison of a wall; the practice sums all maps before (an unsolved one pays none) | every map before as a candidate, as the words "all those maps" of the *Goal* could read | an unsolved map would have to return as a candidate; it costs up to 100 runs a program and could add stock only in odd cases |
| The comparison of a wall takes its two rows from the wall's own check and makes no map run of its own: candidates, character and seeds are now the same | measuring both rows again from the same candidates | a later change that makes the comparison differ from the check has to bring a measurement back |
| The comparison with the opener is made for the requested maps alone and runs beside the maps measured after the opener; maps measured only as "before" get none (their result was never printed) | as before, for every measured map, the next map waiting for it | scheduling only; the figures are the same |
| `measureProgression` refuses an order that names a map the data lacks, omits a requested map, or does not place a requested map's opener before it (`checkLadder`) | no refusal: a wrong slice of the order, silently | a test that wants such an order would be refused |
| The command line passes no `ladder`; the default is the game's order | passing `Object.keys(MAPS)` from `cli.mjs` | none seen |
| The case of the instrument's packing stands in `tests/balance/progression.test.mjs`, marked `invariant: instrument-game-agreement` | `tests/balance/agreement.test.mjs`, where it fits better but which is outside my *Change* | the case may be moved |
| The made-up wall of the feed file lost its `opensAfter`, so that it shows candidates from the order alone | keeping it behind Quarry, where chain and order agree | none seen |

## Tests changed

Cause in each: the requirement (D-438, D-468 as reworded; rows 1 and 3).

- `progression.test.mjs`: the made-up maps gain Later and an order `TRIAL_LADDER`. "the comparison of a wall takes its chain's maps and the maps a map of its chain opens …" is replaced by the case of the candidates of the check, and "both rows … take their stock from the widened candidates …" by the case that both rows are the check's. With the second go its assertions that the wall's own rows have an empty stock from another map than Side: the requirement now gives them that stock. The quotation of the widening (a sentence D-468 no longer holds) is gone. New cases: practice and stock of every map before; comparison with the opener on made-up maps (D-448); refusals of an order; the instrument's packing. The title of the practice sum drops "the farthest first". The holder cases are measured in `HELD_LADDER`.
- `progression-feed.test.mjs`: the order given, the wall opened by none, assertions of practice, candidates and the equality of the comparison's row with the check's.
- `threads.test.mjs`, an invariant test file (balance-instrument-threads): two comments only, no assertion.
- The existing D-438, D-448 and D-477 quotations still hold.

## Adaptations

- *Goal* "the candidates of its stock are all those maps": read with D-477 as the solved ones (see Choices).
- *Goal* "`tests/balance/threads.test.mjs` measures its small progression without the widening": its input needed no change; its comments did.

## Other places that state what changed

Searched `tests`, `src`, `guidelines`, `balance`, `scripts`, `.claude`, `docs` and `foundations` for "chain of openers", "chain of", "its chain", "widen", "maps that open", "maps they open", `prerequisitesOf`, `carryingCapacity`, the exception of Las — matecznik, and the sentences of the foundation's verifications on candidates.

Changed, in my *Change*: the header and doc comments of `balance/progression.mjs`; the sentence under the table of comparisons; the help of `--thing-program` in `balance/cli.mjs`; the doc of `startOf`; in both copies of the skill the building of the character and its stock, the packing up to the backpack's height, the two shares, the exception of Las — matecznik (removed), narrowed runs, the comparison of walls, the rung's narrowed run, the threads, the timings; comments of the three test files.

Named only, outside my *Change*:

- `tests/sim/reference-programs.mjs:784-786`, comment of `ravineClub`: "no map of the chain that opens Las — jar gives stone, so in the check of the map it goes in without it and fights with sticks". Zbocze stands before Las — jar in the data, so the check may now bring stone (not measured).
- `foundations/decisions.md`, *Verification*: D-468 (about line 13387, "For the candidates of the comparison, which no test holds yet") and D-477 (about line 13419, "for the candidate maps and the gear of the list, which no test holds yet") — the candidate maps are now held by tests, the gear of the list is not; D-438 (line 6290) names no test of the order of the data, which `progression.test.mjs` and `progression-feed.test.mjs` now hold; D-448 (line 6307) can name the new case with a map before the opener that does not open it.
- `tests/sim/data.test.mjs:460`: the quotation of D-438 on the exception (Slice 13).

Still true and left: `balance/engine.mjs` doc of `runOnce` ("The maps that open `mapId` count as solved") and the comment of `stockState` ("the maps of its chain and its own map solved"), which speak of what the game needs to send a character.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-425 (search): whether the file limit covers the long test file; it does not cover `tests/`.
- `tests/quality/eslint-size-rules.mjs`, `tests/agent_workflow/test_loop2_balance_skill.py`: what two checks hold.
- `balance/threads.mjs` (first 80 lines): how a measurement is cut into chunks.
- `tests/balance/agreement.test.mjs`, `cli.test.mjs` (parts), `src/browser/sim/game.ts` (`send`), `data/items.ts` (the row of `hideCarrier`): to write the case of packing.
- `tests/sim/reference-programs.mjs` (the comment above `ravineClub`): found by the search.
- `reports/executor-6-report.md`, which the handoff allows.
- `task-cycle/change/walkthrough.md`, as the method gives; the computer's rule files `scripts.md` and `git.md`, which a hook put before a script and a git command.

## Working copies

`.runs/executor-11/` (edit scripts, probes, a program file for the walk, logs, walk output); no worktree or clone. Removed whole, made again for the last assertion, and removed again. Kept beside this report: `executor-11-probe-game.mjs`. I put no file into the session's scratch directory or the system's temporary directory; the existing case of `threads.test.mjs` makes and removes its own temporary directory when it runs.

## Unread material

- `balance/cli.mjs`, a file I changed (one line of the help): read lines 1-200 and 540-732, not 201-539.
- Everything else my *Read* names, and the rows and passages the handoff carries: read; the guideline files whole.

## Searches not found or unclear

- The *Goal* says "the candidates of its stock are all those maps", while D-477 and D-468 say the maps before that a reference program solves; I followed the entries.
- "`tests/balance/progression.test.mjs` and `tests/balance/progression-feed.test.mjs` hold the new reading, each …" does not say whether each file needs both cases; the practice and stock case and the candidates case stand in the first, and the feed file shows both on its wall.
