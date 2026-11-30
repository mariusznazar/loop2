# Executor 27 report — Slice 27: the instrument compares a wall with and without its thing

**Status:** done with concerns

Base `0588c760d1be8943ad5dd0e3423c3132bf2d47fd`, branch `task/kamien-i-tluk`, nothing pushed.

## Commits

- `50a97414` feat: the mode `progression` compares each wall of `--maps` with and without its thing (`--thing-program`), widened candidates, third table, refusals — `balance/progression.mjs`, `balance/cli.mjs`, `tests/balance/progression.test.mjs`, `tests/balance/cli.test.mjs`
- `672b0678` docs: the loop2-balance skill, both byte-identical copies — `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`
- `bfda011f` test: the agreement case for the counts of blows at `startOf` — `tests/balance/agreement.test.mjs`

## Files changed (added / removed lines, `git diff --numstat 0588c760 HEAD`)

| File | + | − |
|---|---|---|
| `balance/progression.mjs` | 150 | 13 |
| `balance/cli.mjs` | 37 | 3 |
| `tests/balance/progression.test.mjs` | 246 | 0 |
| `tests/balance/cli.test.mjs` | 81 | 0 |
| `tests/balance/agreement.test.mjs` | 70 | 3 |
| `.claude/skills/loop2-balance/SKILL.md` | 33 | 3 |
| `.agents/skills/loop2-balance/SKILL.md` | 33 | 3 |

All seven are in the slice's *Change*; nothing outside it is committed.

## What the slice made

- `measureProgression` takes `thingProgramId`. With it, for each map of `mapIds` (the walls) it adds a comparison (`comparisonOf`): the widened candidates are the maps of the chain (`prerequisitesOf`) plus `widenedMapsOf(mapId)` — the maps, in the data's order, whose `opensAfter` is a map of the chain, other than the map itself and the maps of the chain. Each widened map is measured first with its own chain through the same `measure` closure, and a map whose summary is not `solvable` is left out. Two rows are measured with the wall's `practiceIn` (ranks from `skillsFor` per program), the check's seeds and gear, both from `stockFor` over the widened candidates: the best (`measureFrom`/`bestOf`) of the programs other than the named one, then the named program (`measureProgram`). The result gets `comparisons: [{ mapId, mapName, candidates, candidateNames, rows }]`, `[]` without a thing program. The wall's main check and its opener comparison are unchanged (they keep `candidatesOf(chain)`).
- Refusals before any measurement in `measureProgression`: a thing program that is no reference program, that is not among `programIds`, or that is the only one of them.
- `renderProgression` adds, where comparisons exist, a third table with the first table's six columns (map, label, solved share, median minutes, deaths by cause, runs at the cap), two rows per wall — best other first, then the named — and one sentence under it that names the map, the candidate maps the stock came from, and the manual runs of each row's stock by label. No identifier, item, skill or rule is named (D-428).
- `balance/cli.mjs`: the flag `--thing-program <id>` for `progression` only, in the usage text; refused, each with a sentence, without `--maps`, where it is no reference program, where `--programs` leaves it out, and where `--programs` holds no other program.
- The skill names `slope` (Zbocze) and `forestRavine` (Las — jar) among the game's maps, the flag, the third table in the commands table, and a section "Comparing a wall with and without its thing". The `.agents/` copy is a byte copy (`cmp` equal).
- `tests/balance/agreement.test.mjs`: a character whose counts are `{ stick: limit − 2, club: 4 }` (the limit read from `ITEMS.stick.weapon.blows`), with a stick in the main hand, on Las — głębiej with `forestDeepBest` and its chest. The game runs 40 sends through `send` and `advanceMinutes`. The instrument's run of each seed starts through `startOf` from a `makeState` state whose character holds the counts, and is stepped with the game's `stepMinute` as `runOnce` steps it. The case holds equal end minute and equal counts per seed, plus two preconditions: some run broke the worn stick, and the end minutes differ.

## Checks (command — exit code)

Tests written first, with their failing runs:

- `npm test -- tests/balance/progression.test.mjs` after only `comparisons: []` was added (first fixture) — **1**: 4 new cases failing. Three failed on assertions (`0 !== 1` comparisons, `3 !== 5` parts, missing exception). One failed on a `TypeError` from reading `comparisons[0]`, so I added `assert.equal(comparisons.length, 1)` before that read.
- the same after the code — **1**: 2 failing. The thing program's widened stock was not complete with the first fixture, and the render read `MAPS` after the overlay was restored. I fixed the code by carrying `candidateNames` in the result, and fixed the test fixture (see Choices).
- the same — **0**, then fixture changed to a cold wall with wolves where practice matters.
- the same with the comparison forced off for a moment (`thingProgramId === undefined || true`, restored from a copy) — **1**: the 3 comparison cases failing on assertions.
- the same, final — **0** (22 pass).
- `npm test -- tests/balance/cli.test.mjs` before the CLI code — **1**: 3 new cases failing. Two were refused in `parseArgs` as "--thing-program is no flag of progression", which is the expected reason (the flag does not exist yet) but a refusal, not an assertion. One failed on an assertion (missing expected exception).
- the same after the code — **0** (28 pass); after `prettier --write` of the test file — **0**.

Invariant's test seen failing once:

- `npm test -- tests/balance/agreement.test.mjs` — **0** (13 pass) with the new case.
- the same with `character.wear` replaced by `undefined` in `startOf` of `balance/engine.mjs` for a moment (restored from a copy, `git status` clean for the file) — **1**: the new case alone failing, seed 204219582, instrument `{ stick: 0, club: 0 }` against the game's `{ stick: 6, club: 4 }`.
- the same on the committed code — **0** (13 pass).

The slice's other *Checks*:

- `npm test -- tests/invariants/test_balance_instrument_file_writes.py` — **0** (3 tests).
- `npm test -- tests/invariants/test_balance_instrument_repeatability.py` — **0** (2 tests).
- `node tests/quality/eslint-size-rules.mjs` — **0** ("0 functions and files over a threshold in 394 files").
- `npx eslint` on the five code and test files — **0**.
- `npx prettier --check` on the same five — **1** at first (`tests/balance/cli.test.mjs`), then **0** after `npx prettier --write tests/balance/cli.test.mjs` (layout only).
- `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` — **0** (3 tests, the byte-identical copies among them).
- Beyond the *Checks*: `python -B .the-way/instruction-files/check_instructions.py` — **0** (0 error, 0 warn).

Not run: the full `npm test` and the foundation check (the cycle's run, per the handoff); the measurement of the game's maps (Slice 28's, per the dispatch).

## Own-work check (section 3)

- **Requirement most likely unmet:** in a comparison that differs only by program, both rows must take the widened stock with the wall's own character, and the wall's check must stay with its chain (D-468; task, To do 13).
  - **Check:** a one-time probe (`.runs/executor-27/probe3.mjs`, removed) on the made-up maps of the tests with a cold wall, practice 160 and the patrol program as the thing. This became the second case of the tests.
  - **What it showed:** the wall's own row of the thing program solved 12.5 % with an empty chest from the chain. Its comparison row solved 75 % with sticks 8 and berries 7 from Side. The same row with no practice solved 0 %. The other program's comparison row took its stock from Side too. The candidates were `trialStart, trialMid, trialSide`.
- **Second requirement:** for Las — jar the widened candidates are Zbocze and Las — głębiej II, with Las — matecznik and the jar itself left out.
  - **Check:** only a reading of the data rows (`src/browser/sim/data/maps.ts:284-463`) against `widenedMapsOf`, not a measurement. The chain is forestEdge, forest, forestDeep, forestPack. The maps opened by it outside the chain are forestDeep2, slope, forestLair and forestRavine (itself, left out). forestLair is unsolvable today (D-438), so it drops at the solvable filter.
  - **Not done:** a run on real Las — jar. It would measure four chain maps and three widened maps with every program, which the dispatch leaves to Slice 28.

## Walk (walkthrough.md)

The change alters a terminal command (`npm run --silent balance -- progression`), so it has a walk. It ran in Git Bash on Windows 11, from the worktree's root, with the game built by the npm script. The outputs were kept in `.runs/executor-27/walk/` (removed).

| Case | By what | Verdict |
|---|---|---|
| With `--maps forest --programs forestBest,forestLoopWithStock --thing-program forestLoopWithStock --seeds 1-4`, the two tables stay as they were and a third table follows: two rows for Las, P4 (best other) then P6 (named), with one sentence naming "the stock from Skraj lasu" and the manual runs per label | command in the terminal, diffed against the same command without the flag | pass: exit 0; the first 10 lines are identical to the run without the flag, and lines 12-17 hold the third table and its sentence; no identifier in the text |
| Without `--maps` | command | pass: exit 1, "balance: --thing-program needs --maps: the walls whose thing it holds", nothing on stdout |
| Unknown program | command | pass: exit 1, "--thing-program: noSuchProgram is no reference program (the programs command lists them)" |
| Program outside `--programs` | command | pass: exit 1, "--thing-program: forestLoopWithStock is not among the programs --programs names" |
| The only program | command | pass: exit 1, "--programs: no program besides forestBest, which --thing-program names, to compare it with" |
| The flag on `sweep` | command | pass: exit 1, "--thing-program is no flag of sweep" |
| `help` lists the flag under progression and explains it | command | pass |
| A real wall (Las — jar) | not run | unchecked: the dispatch leaves the game's maps to Slice 28, and the real thing program of the jar does not stand among the reference programs yet |
| Side observation | — | The third table has no heading of its own, so only the sentence under it says what it is; it has the same columns as the first table. Where the best other program takes nothing (P4 above), its stock cell reads "no manual run". |

**What I did not check:** a real wall of the game, and `--thing-program` with `--gear`. Nothing fell wrong, so nothing was corrected.

## Reaches beyond the dispatch

- `balance/check-map.mjs` (whole): for `renderTable`, `share`, `plain` and `lineOf`, which the third table reuses.
- `balance/overlay.mjs` (whole): to lay the made-up maps of the tests.
- `src/browser/sim/data/maps.ts:280-464`: the map ids `slope` and `forestRavine`, the openers, and the fields of a map for the made-up fixture.
- `src/browser/sim/trip.ts:60-109`: `carryOut`, which the made-up chain uses to bring nothing out.
- `src/browser/sim/wear.ts`, `src/browser/sim/run.ts:422-452` (`newMapRun`), `src/browser/sim/game.ts:340-370` (`send`), the weapon rows of `src/browser/sim/data/items.ts`: the counts of blows for the agreement case.
- `tests/sim/reference-programs.mjs` (parts 340-470 and 680-731): the take lists and the order of the labels (P6, P13).
- `git show d532a9eb` (Slice 14's commit, the engine part): what `startOf` was given.
- `.the-way/task-cycle/change/walkthrough.md`: the change alters a terminal command.

## Working copies

- `.runs/executor-27/` held the probes (`probe.mjs`, `probe2.mjs`, `probe3.mjs`), the saved copies `progression.mjs.keep` and `engine.mjs.keep` used to restore the temporary breaks, the test outputs and `walk/`. The whole directory is removed before return; nothing was kept in `reports/` beyond this report.
- `dist/` was rebuilt by `node scripts/build.mjs` and by the npm test and balance scripts; those are the product's own files, outside the rule.

## Choices, with the way rejected

1. **Choice:** "The best program other than the one named" is the best of the other programs, measured under the comparison's own conditions (the wall's character with the widened stock).
   - **Rejected:** the main check's ranking of the other programs, re-measured with the widened stock.
   - **Why:** "best" in this mode is `bestOf` over the rows measured under one set of conditions, and D-468 makes the two rows differ by program alone.
   - **Cost if wrong:** one line in `comparisonOf` (rank by the main rows instead); the extra measurement per wall stays the same order of cost.
2. **Choice:** The widened maps are measured only for a comparison, that is only with `--thing-program`. A run without the flag is unchanged in result and in time.
   - **Rejected:** always measuring them.
   - **Why:** only the comparison reads them.
   - **Cost if wrong:** none for the result, only time.
3. **Choice:** The walls are the maps of `--maps` (the plan's words), and the flag requires `--maps`.
   - **Rejected:** a separate list of walls.
4. **Choice:** Refusals I added that no source names: a thing program outside `--programs` (CLI) or outside `programIds` (function), and a list with no other program. In both cases no "best other" or no named row could be measured.
   - **Rejected:** measuring the named program even where `--programs` leaves it out.
   - **Cost if wrong:** small; the refusals are a few lines in each file.
5. **Choice:** The name `--thing-program` (the option `thingProgram`, the parameter `thingProgramId`).
   - **Why:** the plan names no flag.
6. **Choice:** The third table reuses the first table's six columns with no column of its own for "with/without". The order of the rows and the sentence under the table say which row is which, by label.
   - **Rejected:** an extra column.
7. **Choice:** The comparison carries `candidateNames` beside `candidates`, so rendering needs no lookup of the data after an overlay is restored, as `mapName` already does for rows.
8. **Choice:** The test fixture is made-up maps with numbers written out in the test, not copied from the game's data. The wall's numbers are the same as those of Las — głębiej today, written as literals, so a change of that map does not change the case.
   - **Why the fixture changed:** with the first fixture (a warm wall with no attackers and forestDeepBest as the thing), every share was 100 %. The wall's character was then not tested: forestDeepBest and forestLoopWithStock need no branch, so practice had no effect.
   - **What replaced it:** the patrol program and a made-up practice of 160, as the D-448 case of the same file does. The new precondition shows that practice changes the thing row's share.
9. **Choice:** The agreement case drives `startOf` and `stepMinute` itself, because `runOnce` takes no counts and `balance/engine.mjs` is outside the slice's *Change*.
   - **Rejected:** a counts parameter in `runOnce`.

No adaptation of section 4 was needed. No invariant test was changed; one was added (the agreement case, marked `instrument-game-agreement`).

## Concerns

- **The without-row on the made-up wall solves 0 %, and so does the empty program.** The case still holds the stock's source and the character. But which of the two is "best other" is settled by the tie rule of `bestOf` (the earlier in the list). The case's comment says so; if `bestOf` changed its tie rule, the case would need another program.
- **One mutation that no test catches:** dropping `gear` from the comparison's rows. No case gives a comparison with gear. The code passes it as the check does.
- **The real thing program of Las — jar is not among `REFERENCE_PROGRAMS` yet** (`tests/sim/reference-programs.mjs:706-731` ends with `forestBandages`), and nor is the stone program of Zbocze. The command can compare the jar only once a later slice adds them. Slice 28's measurement depends on that.
- **The skill's timing section gives no figure for a comparison run.** I measured none on the game's maps and wrote none. A run naming `forestRavine` with the flag measures three more maps with every program, plus two rows' worth of programs once more.

## Unread material

- `guidelines/testing.md`: read whole in three reads (1-199, 200-359, 360-510).
- `tests/sim/reference-programs.mjs`: read in part (lines 340-470 and 680-731, plus a grep of take lists and exports). It is not named by the handoff.
- Otherwise none: every file and entry the handoff names was read whole, the decisions D-468, D-448, D-449, D-438, D-427, D-428, D-429 and D-437 at their current ranges, the invariant at 1438-1446, and the part map at 128-158.

## Searches not found or unclear

- I found no flag name for the comparison in the plan, the task or D-468, so I chose one (Choices 5).
- Unclear from the sources: whether "the best program other than the one named" is ranked under the comparison's stock or the check's. Settled as in Choices 1.
- I found no reference program that holds the stone or the club in `tests/sim/reference-programs.mjs` (grep of take lists and `REFERENCE_PROGRAMS`).
