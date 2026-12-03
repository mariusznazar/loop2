# Report — executor of slice 11, task mapy-maga

## Status

done with concerns

The slice is made and its checks pass. Two things for the orchestrator:

1. `tests/invariants/test_cross_part_imports.py` fails on the head and on the base of my slice
   (`cd08d0af`) in the same way: `tests/sim/dead-zone-program.test.mjs:3 imports
   '../../balance/engine.mjs' (balance/engine.mjs): the part simulation does not list the part
   balance-tools in Depends on`. The file came with commit `40bf2bd7` (slice 10). The test is not in
   my slice's *Checks* and the file is not in my *Change*, so I did not touch it. The full gate will
   fail on it unless another step repairs it.
2. The new tests hold sentences of D-477 by `decision:` lines, while the *Verification* of D-477 reads
   "an agent compares a change with the decision" and names no `tests:` clause. The foundation check
   passes. I did not change the entry; I recommend the return step words the clause.

## Files changed and commits

| File | Added | Removed |
|---|---|---|
| `balance/progression.mjs` | 181 | 37 |
| `tests/balance/progression-feed.test.mjs` (new) | 526 | 0 |

Commits on `task/mapy-maga`, base `cd08d0af`:

- `3cd52cc7` test: the failing tests first
- `f2e4590d` feat: the fed attempt, the feed of a candidate, the stock fields of a summary, the sentence
- `7e21337f` test: a second run of a candidate with no fill between; a supplier whose ranks and seeds a
  wrong run would change
- `91726531` docs: the comment at the head of `balance/progression.mjs` (comment only)

## Checks

### Failing runs of the tests written first

- `npm test -- tests/balance/progression-feed.test.mjs`, first form of the file, code of the base:
  exit 1, 11 of 13 failing on assertions.
- The same command, final form of the file, with `balance/progression.mjs` of `cd08d0af` put back for
  the run and restored after it: exit 1, 11 of 13 failing on assertions
  (`reports/executor-11-red-run.txt`).
- The two cases that pass on the base are those that say no fed attempt is taken ("a density of 0
  alone", "holds no more of the list"). Each was seen failing under a break of the new code ("density
  ignored", "fed attempts first", below).

### Runs that failed during the work and passed after a change of my new tests

All are `npm test -- tests/balance/progression-feed.test.mjs`.

- After the implementation: exit 1, 1 of 13, `5 !== 4` in the case of a second run with no fill. The
  case's input was wrong: it asked ten berries of one run of the larder program, which with eight
  sticks in a backpack of 15 never brought out more than seven (seen by a probe). The case now uses a
  candidate that takes sticks and brings them back, on a made-up map "Shallow".
- Next run: exit 1, 1 of 13, `TypeError` in the case of the whole measurement. "Shallow" was then
  opened by "Larder", so it widened the candidates of the made-up wall. Its opener is removed. Next
  run: exit 0, 13 of 13.
- While I made the case of the game's own runs sensitive to ranks and seeds: exit 1, 1 of 13, the
  precondition "the closing fill ends" (15 sticks a run filled the chest to its capacity). The
  supplier brings one stick. Next run: exit 0, 13 of 13.

No assertion of an existing test changed.

### Final runs, on `91726531`

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 | 13 of 13 |
| `npm test -- tests/balance/progression.test.mjs` | 0 | 22 of 22 |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 28 of 28 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | 3 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm test -- tests/balance/pieces.test.mjs` (calls `stockFor`) | 0 | 10 of 10 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 20 of 20 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests |
| `npm test -- tests/quality/test_source_tool_scope.py` | 0 | 4 tests |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | 1 test |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test |
| `npx prettier --check` and `npx eslint` on the two files | 0 | clean |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 1 | 1 of 10 failing; on the base `cd08d0af`: exit 1, 1 of 10, the same line (Status, point 1) |

Not run: the full gate (`npm test` with no file), by the rule of this session.

### Breaks of the new code against the new tests

`reports/executor-11-mutate.py`, run from the worktree's root, breaks `balance/progression.mjs` one way
at a time, runs the new test file and restores the file. With the final tests each of the nine breaks
fails at least one case: density ignored; no closing fill; fed attempts standing before the empty-chest
ones; ranks not switched between runs; runs seeded apart for each map; fill target not cut to what the
candidate's stock held; a fill short of its target not ending the candidate's runs; own items not
limited to what the nearest attempt lacks; a fill of one run. Two of them ("ranks not switched",
"seeded apart") passed the earlier forms of the case of the game's own runs, which is why `7e21337f`
changed it.

## Own-work check

- **Requirement:** "Every stock that one map completes from an empty chest today stays exactly as it
  is, so the check of the maps already in the game is not moved by this change" (spec, Goals;
  decision 1, "the expected effect on the check of the maps in the game is none").
- **Check:** `reports/executor-11-dump.mjs` ran `measureProgression()` with its defaults (every map,
  every reference program, seeds 1-500) on a worktree of `cd08d0af` and on the head (code of
  `7e21337f`; `91726531` differs by a comment), and compared the results with `cmp`, the two new
  fields of a map's summary (`stockMapId`, `stockChest`) left out.
- **Shown:** both exit 0; the JSON of the results and the printed text are byte-identical; 348 rows;
  no row of the head has a fed stock. Base 1623 s, head 1626 s.

## Walk through the running product

The change alters behaviour a user sees: the mode `progression` of the balance instrument, a command
in a terminal. Shared code: `stockFor` serves the check of every map, the comparison with the opener
and the comparison of a wall. Checked on Windows 11, Git Bash, Node v24.17.0, with the built game and
`balance/cli.mjs` called by `node`.

| Case | By what | Verdict |
|---|---|---|
| The row with the club on Las — jar carries what its list takes, the stone from Zbocze | `node balance/cli.mjs progression --maps forestRavine --thing-program ravineClub --out <file>`, every program, seeds 1-500: exit 0, 1303 s (`reports/executor-11-ravine-comparison.md`) | pass: the row with the thing, P26, reads "14 manual runs on Zbocze fed by manual runs of Skraj lasu", the stock gathered in full; it solves 7 %, the row without, P10, 6.4 % with 4 manual runs |
| The sentence under the comparison names both maps of a fed stock, stays one sentence and names no item and no program identifier | the same output | pass |
| The first two tables of Las — jar stay as the check gives them | the same output against the base's full measurement | pass: the 29 rows of Las — jar of the first table are equal, and so is its "4 manual runs"; P26 in the check, with the chain's stock, solves 4.4 % |
| The check of every map and program is not moved | the full measurement of the own-work check | pass |
| Side observation | the runs above | the full measurement took 1623 s on the base and 1626 s on the head, and the narrowed comparison of the jar 1303 s, each process on one core, three running side by side; the skill `loop2-balance`, "Timing", says about 4 minutes 27 seconds for a full run. Seen on the base too; cause not verified. Outside this slice |

What I did not check: the comparison of Martwa strefa and of any other wall than Las — jar, and the
tables of the task for the request (not this slice's); the `npm run --silent balance` wrapper (the
same `cli.mjs` after a build); no screen of the game changes, so no browser.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| A candidate is `{ mapId, program, feed }`, `feed` `{ mapId, program, target }`; a fed stock carries `feederMapId`; a map's summary carries `stockMapId` and `stockChest`, and `candidatesOf` builds the feed from the summaries of the maps before | the summary carrying a ready feed with the supplier's program object, which would put a program's rules into the measurement's data | renaming fields |
| `fedAttempt` stands beside `stockOnMap`, sharing the starting state and the shape of an attempt | one function with a switch between the two | a local rework |
| The bound of the candidate's runs is checked before a fill, so no fill follows the last run of the candidate the bound allows; the closing fill follows | a fill after that run, which no run of the candidate would use | the count of runs, and the chest where the supplier lays an own item |
| The sentence reads "<label> N manual runs on <map> fed by manual runs of <supplier>", then ", the stock not gathered in full" where it applies; the names come from the comparison's own candidates | a lookup in `MAPS` while rendering, which fails for maps of an overlay once restored | words of one sentence |
| The sentence under the first table is unchanged: a fed stock of a map's best program shows its count of runs and no maps, since the spec asks the names under the comparison alone | naming the maps there too | one sentence to widen |
| The made-up maps are warm, so only hunger kills, and expected counts are literals read from the bring lists; one case replays the runs with the game's own functions to hold seeds, programs and ranks | expectations taken from what the instrument gives | tests to rewrite |

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method names them.
- D-425 and `tests/quality/eslint-size-rules.mjs`: the limits before adding to `progression.mjs`.
- `src/browser/sim/game.ts` (`newGame`, `createCharacter`, `setProgram`, `send`, `restart`, `end`,
  `startRun`, `advanceMinutes`, part of `teamAfterDeath`): how one state switches programs and seeds.
- `src/browser/sim/data/campfire.ts`, the branch „Obchód” in `skills.ts`, `resources.ts`, `trip.ts`
  (`takeTrip`, `tripLoot`), parts of `traits.ts`, `balance.ts` and `maps.ts`: numbers for the made-up maps and the maps' identifiers.
- `balance/overlay.mjs`, parts of `balance/cli.mjs`, parts of `tests/sim/reference-programs.mjs`,
  `tests/balance/pieces.test.mjs:180-292` and the rest of `tests/balance/progression.test.mjs` beyond
  the given ranges: the notation of programs and the callers of `stockFor`.
- `.the-way/elements/decisions/template.md`, "Verification": the form of a `decision:` line.
- `.claude/skills/loop2-balance/SKILL.md`: the way to the running instrument for the walk.
- The author's rules on scripts and on commits, which a hook of the session handed over before the first
  such command.

## Working copies

- `.runs/executor-11/`: probe and edit scripts, check outputs, the two measurement results. Removed.
- `.runs/executor-11/base/`: a git worktree of `cd08d0af`, with `.the-way` populated at the pinned
  commit for the run of the imports test, and a copy of the head's `dist/` for the measurement (`src/`
  and `tests/sim/` do not differ between base and head). Removed with `git worktree remove --force` and
  `git worktree prune`.
- `balance/progression.mjs` was changed in place for the base run of the new tests and for the breaks,
  and restored each time.
- Kept beside this report: `executor-11-red-run.txt`, `executor-11-mutate.py`, `executor-11-dump.mjs`,
  `executor-11-ravine-comparison.md`.
- No background process of mine is left running.

## Unread material

none

## Searches not found or unclear

- The *Verification* of D-477 names no `tests:` clause (Status, point 2); the `tests:` clause of D-468
  does not speak of the sentence on the fed supply, which the case of the whole measurement now holds.
- The paragraphs of both copies of the skill `loop2-balance` on the stock and the comparison do not
  speak of a fed attempt yet; they are not in my slice's *Change*.
- The time of a full measurement in the skill `loop2-balance` does not match what I measured (walk, side
  observation).
