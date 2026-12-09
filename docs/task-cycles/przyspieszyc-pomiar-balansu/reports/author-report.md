Status: questions

# Report of the one author — task `przyspieszyc-pomiar-balansu` (second return: after the full runs a–d)

Worktree `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`, base `8e70d4b7`. Variant: the whole change as the one author. Commits `53b19e1d`, `5aeaddc9`, `42d75721` (the "Timing" section). Every point of the task is made; what stays open is the full gate.

## Question (with the answer I recommend)

1. **Start signal for run e: `npm test`** in the worktree, on `42d75721`, the tree I finish with; expected 10–20 min (CI: 8 min 7 s); it is the final gate before the request, which nothing else runs on this computer. I hold that the gate is needed now, before the request: the change touches the game's simulation (`src/browser/sim/skills.ts`), the balance part, a decision, `AGENTS.md` and both skill copies, and the gate runs checks I have not run on their own (the quality tests of every file: prettier, eslint, ruff over the whole tree, the node test selection, the gate's own tests, the full suites of the view and the server). Recommended answer: run it now; otherwise the request carries it as a check that did not run.

## The full runs (signal received; a, b, c1, c2, d, one after another)

Script `.runs/author/fullruns.sh` (kept in `reports/author-evidence/`), log `reports/author-evidence/fullruns.log`, times from `date` at each run's own start and end. Nothing else heavy ran beside them; a browser (up to about one core at times) and a notes app were open; about 13 GB of 32 GB free; each `progression` counted on 19 threads (its standard-error line).

| # | Command | Checkout | Start | Time | Exit | Result |
|---|---|---|---|---|---|---|
| a | `npm run --silent balance -- progression --out …/reports/before-progression.md` | `.runs/author/base` (`8e70d4b7`) | 14:54:39 | **stopped unfinished after 33 min 2 s** (1982 s) | 1 (killed) | WAY-255: not ended 30 min after its start, so I stopped it. Its only output was `balance: counting on 19 threads`; no `--out` file. Seen before stopping: its process counted on one core (one core in a 5 s sample at about 32 min), so it was in a long chunk that nothing else ran beside — the stock of one program, which the base counts in one chunk with up to 100 runs of every candidate and a fed attempt per candidate. The task's figures for the same instrument stay the only "before": 26 min 1 s (29 maps, beside other tests) and 22 min 27 s (27 maps). |
| b | `npm run --silent balance -- progression --out …/reports/after-progression.md` | worktree at `5aeaddc9` (code as at `53b19e1d`) | 15:27:41 | **6 min 36 s** (396 s) | 0 | `diff` against the reference of `ec943c0f` (`git show ec943c0f…:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`): the only difference is two added lines at the end, an empty line and `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.` — the tables and the sentence are the same to the character, so the `skillBonus` change stays. The third condition fires on no map of the game today. |
| c1 | `npm run --silent balance -- progression --maps forestLair --out …/reports/before-forestLair.md` | base | 15:34:17 | **13 min 10 s** (790 s) | 0 | — |
| c2 | `npm run --silent balance -- progression --maps forestLair --out …/reports/after-forestLair.md` | worktree | 15:47:27 | **3 min 48 s** (228 s) | 0 | `diff` with c1: only the empty line and the line `1 map checked, none failed.` |
| d | `node dump-chain.mjs deadZone 1-500 1-100 …/reports/tuning-deadZone deadZone` (from `.runs/author/`) | worktree | 15:51:15 | **4 min 3 s** (243 s) | 0 | Martwa strefa on 1–100 with the full character: best P40 51 % (full run: P40 50.8 %), with the opener's character 51 % (50.8 %); its opener Las — jar 100 % (99.8 %). Both within the spread the skill now gives (about 9 points near 50 %). |

So point 1 holds: the full run of 29 maps takes 6 min 36 s against the 15 min target, with the same tables and sentence as the reference. Each way's time is in "Point 1" below.

### Point 3 — the cause of the Martwa strefa difference (verified by run d against `chain-100.json`)

On seeds 1–100 P40 (`forestLairClub`, the club program, which names the club among its gear) plays Martwa strefa without the club, so it reads 4 % against 50.8 %. The chain:

- Run with `--seeds 1-100`, every map before Martwa strefa is measured on those seeds too, so its best program is chosen on 100 seeds. Zbocze II and Zbocze III then take P37 (`slopeStoneCarrier`) where on 1–500 they take P42 (`slopeBandages`); Las, Las — głębiej and Las — jar change too (P7 → P6, P28 → P10, P38 → P34), and the practice of Martwa strefa differs a little (e.g. „Opatrywanie” practice 11 against 15).
- On 1–500 the stock of P40 for Martwa strefa comes from a fed attempt on Zbocze II, whose best program P42 makes the club, fed by Las — wyręb II: complete in 25 runs, with the club and 10 stones (`tuning-deadZone.json`). On 1–100 Zbocze II's best program P37 makes no club, so no attempt brings one: the stock ends not complete after 100 runs of Las — wyręb II, with no club and no stone (`chain-100.json`).

In one sentence for the request: the 100-seed run chose the best programs of the maps before Martwa strefa on 100 seeds, Zbocze II's best program became one that makes no club, so the stock of P40 held no club and P40 played Martwa strefa without it. The new `--tuning-seeds` measures those maps on 1–500 and only Martwa strefa and its opener on 1–100, which gave 51 % (run d).

## What changed and why (choices of how)

Commits:

- `53b19e1d` perf: the code and its tests.
- `5aeaddc9` docs: D-488, the skill in both copies, `AGENTS.md`.
- `42d75721` docs: the "Timing" section in both skill copies, from runs b, c1, c2, d.

Files (from `git diff --stat 8e70d4b7..HEAD`): `.agents/skills/loop2-balance/SKILL.md` +/− 82 (same file as the other copy), `.claude/skills/loop2-balance/SKILL.md` 82, `AGENTS.md` +2, `balance/cli.mjs` 20, `balance/progression.mjs` 440 (+ −; most of it moved out), `balance/stock.mjs` +366 (new), `balance/threads.mjs` 91, `foundations/decisions.md` +17, `guidelines/coding-balance-instrument.md` +1, `src/browser/sim/skills.ts` 18, `tests/balance/cli.test.mjs` 50, `tests/balance/progression-feed.test.mjs` +39, `tests/balance/progression.test.mjs` 117, `tests/balance/threads.test.mjs` 8. Total over the three commits (`git diff --stat 8e70d4b7..HEAD`): 14 files, 1042 insertions, 397 deletions; the skill copies' counts above are those of the second commit, the third rewrites their "Timing" section.

### Point 1 — the speed, each way measured

Profiling first (one thread, `.runs/author/prof.mjs`, base code, `--maps forestDeep2`, seeds 1–20): stock 157.4 s, map runs 19.4 s of 176.9 s. The stocks were counted once per program per map, each with up to 100 manual runs of every candidate and a fed attempt per list and candidate. Then on threads:

| Way | Measured | Result vs base |
|---|---|---|
| base, `--maps forestDeep2 --seeds 1-20`, 19 threads | 60 s | — |
| stocks shared: one line of manual runs per candidate serves every program's list (`stockAttempts`), the same 19 threads | 33 s | same, to the character (`cmp`) |
| base, `--maps forestDeep2` on 1–500 | 243 s | — |
| stocks shared (before the fed grouping) | 229 s | same but for the new line |
| stocks shared + fed attempts grouped by candidate and own items (`fedAttempts`) + the opener's measurement only with the programs that count on the map + chunks by rank (stocks, then the chain, then the opener comparisons) + `skillBonus` without `Object.entries` | **115 s** | same but for the new line |
| more threads | not a gain: 19 worker threads give about 3× one thread (`scale.mjs`: 1 thread 4 chunks/s, 4 threads 11.4, 8 threads 13.9, 12 threads 12.3, 19 threads 12.7); 19 separate processes give about 3.8–4.5×; the V8 switches `--v8-pool-size=20`, `--single-threaded-gc`, `--max-semi-space-size` changed nothing | the default of D-483 is unchanged, so D-483 is not changed |
| memory of maps measured before (a cache between runs) | not made: a full run is cold, so it gains nothing for point 1, and a stale cache would change results silently | — |

Why `skillBonus` (game code, part `simulation`): a CPU profile of the instrument's own run showed the time inside the simulation, `skillBonus` alone 19.4 % (forestEdge, 50 seeds) and 14.7 % (forestPack chain, 30 seeds); its `Object.entries(BRANCHES).reduce` made a list at nearly every game minute. Walking `BRANCHES` with `for … in` in the same order and adding the same products in the same order gives the same number; on one thread forestEdge 100 seeds went 19.7 s → 15.5 s, and 19 worker threads 9.3 s → 6.5 s for the same chunks (allocation was what the threads fought over). Rejected: further hot spots of the simulation (`minuteBeforePick`, `newlyRevealed`, `clothingOn`, `backpackCount`) — each a change of game code for a few per cent, left until a full run shows they are needed. Cost if wrong: the simulation's reviewer runs Stryker on `skills.ts`; the 1672 tests of `tests/sim` pass.

The full run with all the ways together: 6 min 36 s (run b); the base stopped unfinished after 33 min (run a). The ways were not timed apart on the full run, only on the narrowed runs of the table above.

`balance/progression.mjs` came to 901 lines by the rule of D-425 (threshold 800), so the stock code moved to the new `balance/stock.mjs` (a copy of the kind `balance-instrument`, added to the table of `guidelines/coding-balance-instrument.md`); `progression.mjs` re-exports `MAX_STOCK_RUNS`, `stockFor`, `stocksFor`. The move is in the same commit as the change, not a first commit of its own: the file stood under the threshold on the base, so WAY-365's order did not apply; named here as a choice.

### Point 3

Above, under "The full runs": the cause verified by run d.

### Point 4 — the tuning method

`--tuning-seeds <list>` (needs `--maps`): every map before a map of `--maps` is measured on `--seeds` (default 1–500), and the tuned map and its opener on the tuning seeds, each with the same character as in the full run. In the code: the chain is measured as always; the tuned map is measured once more on the tuning seeds from the chain's summaries; the comparison with the opener measures the map and the opener both with the opener's character on the tuning seeds. The first sentence under the table adds ", measured on seeds 1-500" after "the maps before it" only when the flag is given; without the flag every output is as before. The skill gives the command and the spread: on 100 of the 500 seeds about 9 points either way near 50 % (two standard deviations of a draw of 100 of 500), less near 0 % or 100 %. Run d: Martwa strefa 51 % on 1–100 with the full character against 50.8 % on 1–500, its opener 100 % against 99.8 %, within the spread. Rejected: a cache of the chain between runs (stale results, D-429's single path rule, no gain for a cold run); tuning always on 500 seeds (the task's question 5 rejects it).

### Point 5 — the third condition (D-488)

`usesEveryRule(programId, practiceIn)` in `balance/progression.mjs`: the character built for the map buys, by `skillsFor`, the ranks the program needs, and the map fails where any branch that opens an action of the program's rules stays at rank 0 (`branchRank` of the game). Each summary carries `usesEveryRule`; `renderProgression` prints, after the second table and an empty line, `Every rule of the best program usable by the character built for its map: N maps checked, none failed.` or `…, K failed: <names>.` The decision D-488 is written at the end of the section "Balance measurement".

Seen failing (acceptance 4), by `tests/balance/progression.test.mjs`, "a map fails where its best program has a rule whose action a branch opens that the character built for it did not buy…": `forestDeepSettledPatrol` is the best of Las — głębiej, the character built with no practice does not buy „Obchód”, and the map is named as failed; with 160 practice of gathering it buys it and the line says none failed. On the maps of the game today the condition fires on none: run b's line reads `29 maps checked, none failed.` (acceptance 3: none).

### Point 6 — the process rule

The skill, both copies, new section "Changes that need a full measurement before the merge", and one paragraph of `AGENTS.md` under the line of the balance skill: a change of the curves of practice or the prices of the branches (D-379), of healing — the items that heal, „Opatrz”, „Ucisk” and the health regained by itself — or of the reference programs needs before the merge one full `progression` in which every map passes every condition.

### Point 2 — the "Timing" section

Written from runs b, c1, c2 and d in both copies (`42d75721`), with the conditions: the full run 6 min 36 s; the run before the change stopped unfinished after 33 min, counting on one core at its end, and 26 min 1 s earlier beside other tests; `--maps forestLair` 3 min 48 s against 13 min 10 s; the tuning run of Martwa strefa about 4 min (measured outside `npm run`) and `--seeds 1-100` about 3 min 30 s; and the threads paragraph now gives my measurement (worker threads about three times one thread, no more at 19 than at 8) in place of "19 threads give about 5.7 times the work of one thread". The check-map figures stay as measured before the change and say so.

## Foundation entries (the foundation step)

- **D-488** — `row 1`. English: a map fails in `progression` where its best reference program holds a rule whose action a branch opens that the character built for the map did not buy, beside the two conditions of D-438 and D-448, and one line under the two tables always gives the maps checked and failed without naming a branch or a skill. Polski: mapa oblewa pomiar `progression`, gdy jej najlepszy program wzorcowy ma regułę z czynnością otwieraną przez gałąź, której zbudowana postać nie kupiła — obok dwóch warunków D-438 i D-448 — a pod dwiema tabelami zawsze stoi jedna linia z liczbą map sprawdzonych i oblanych, bez nazw gałęzi i umiejętności. Its pair of examples (`complies`/`violates`) is an addition of mine for the part no test holds ("whether or not that rule fires", "names no branch or skill", "always"), so the entry is marked `the cycle's` for that pair; word for word:
  - complies: Las — matecznik failing where the character built for it holds 9 practice of „Opatrywanie małych ran”, so that it cannot buy „Ucisk”, though no rule with „Ucisk” fires in any of its map runs
  - violates: a map failing only where a rule of a branch not bought fired in a map run; the line naming „Ucisk” or „Opatrywanie małych ran”; the line printed only where a map fails
  Its *Rejected* holds the ways the task's questions 2 and 4 keep under *Not chosen*. Relations: derives from D-438 · derives from D-448.
- **Row 2** — not an entry: the skill (both copies) and `AGENTS.md`, as the row's *Goes to* names.
- No part-map change: `balance/stock.mjs` falls under `balance/**` of `balance-tools`.

## Checks (command, exit code)

All from the worktree root.

- `npm ci` — 0; `npm run build` — 0 (after the change of `skills.ts`: 0).
- `node --test tests/balance/*.test.mjs` — 0 (202 tests, 202 pass) on the committed code; an earlier run before the fix of my own test's seeds — 1 (the precondition of the tuning-seeds test: seeds 1–3 gave the same character as 1–8; I changed the test's tuning seeds to 1–4, where they differ, checked by `.runs/author/pick.mjs`).
- `node --test tests/sim/*.test.mjs` — 0 (1672 pass), for the change of `src/browser/sim/skills.ts`.
- `npm run --silent typecheck` — 0; `npx eslint balance tests/balance src/browser/sim/skills.ts` — 0; `npx prettier --check balance tests/balance src/browser/sim/skills.ts` — 0; `node tests/quality/eslint-size-rules.mjs` — 0, "0 functions and files over a threshold in 480 files" (before the move: `balance/progression.mjs` 901 lines over 800).
- `npm test -- tests/invariants/test_balance_instrument_file_writes.py` — 0; `npm test -- tests/invariants/test_balance_instrument_repeatability.py` — 0; `npm test -- tests/quality/test_function_and_file_size.py` — 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — 0 (0 errors) after writing D-488; `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors) on the final tree before the commits.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 (0 error, 0 warn, 126 info).
- Failing runs first:
  - D-488's test, with `usesEveryRule` broken to always true: `node --test --test-name-pattern="a map fails where its best program" tests/balance/progression.test.mjs` — 1; restored — 0.
  - The invariant test `balance-instrument-threads` ("the progression gives the same result on one thread and on three…", now with the stocks counted by the pool), with the stocks of the pool handed back reversed: `node --test --test-name-pattern="the progression gives the same result on one thread and on three" tests/balance/threads.test.mjs` — 1; restored — 0.
  - The new tests of several lists: with each list's attempt taken at the last run of the line — `node --test --test-name-pattern="several lists" tests/balance/progression.test.mjs` — 1; with the fed runs before the closing fill made for the wrong own items — the same pattern on `tests/balance/progression-feed.test.mjs` — 1; restored — 0 (2 pass). A first mutation (running every list to the bound but keeping each attempt where it ended) passed (exit 0): it changes no result, so it was no break of behaviour.
- The same result as the base, by `reports/author-evidence/compare.sh` on `compare-list.txt` (each command in `.runs/author/base` and in the worktree, outputs `cmp`): `sweep`, `trace`, `loop`, `campaign`, `check-map` — same; four `progression` runs (`--maps forestDeep2 --seeds 1-20`; `--maps forest,forestDeep --programs …` seeds 1–30; `--maps forestPack --thing-program forestDeepSettledPatrol --holder-programs forestBest` seeds 1–10; `--maps forestDeep --gear mainHand=stick --jobs 3`) — differ only by the empty line and the line of the check (with `--thing-program` the line stands before the third table). Also `--maps forestDeep2` on 1–500: same but for the line.
- The full runs a–d: above. Not run: the full `npm test` (question 1).
- For each check command longer than 15 min (WAY-421): run a, the base full `progression`, stopped unfinished after 33 min 2 s; it counts on 19 worker threads (`--jobs` sets the number), and at its end on one core, in one chunk. Run b, the same measurement after the change, takes 6 min 36 s.
- The empty line before the check line: kept, as the coordinator's answer gives; the request's description says that the diff against the reference is that empty line and the line of the check.

## Own-work check (section 3)

The requirement most likely unmet: point 1's "the result is the same to the character" across the whole ladder, since the narrowed runs covered the early maps only and the fed attempts grouped by own items matter most on late maps (Zbocze, Las — matecznik). Check: `diff` of run b against the reference of `ec943c0f` — exit 1, the only difference the empty line and the line of the check at the end; and `diff` of c1 against c2 — the same.

Walkthrough: the change alters a command in a terminal (a new line under the tables, a new flag), not a screen of the game; the "walk" for a command is the runs above and the CLI tests; the full run is run b.

## Reach beyond the dispatch

- `src/browser/sim/skills.ts` and `guidelines/coding-simulation-module.md` (read whole) — the speed-up in `skillBonus`, found by the CPU profile.
- `guidelines/testing.md`: the trust-boundary lines 171–250 hold very long table rows (up to 14 000 characters each) about other parts; `balance-tools` has no trust boundary, so I read them only in part (see Unread material).
- The records of `ec943c0f`: `executor-10-report.md`, section "Tuning", for the reading of Martwa strefa on 1–100.
- `.the-way/elements/decisions/` (`SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `examples.md` with WAY-03), `.the-way/elements/common/way_of_working.md` and `rules.md`, as the foundation step gives; `decision_index.py` run to `.runs/author/index.txt` (section "Balance measurement", part `balance-tools`, decisions 438, 448, 449, 379, 483).

## Working copies

- `.runs/author/base` — a worktree of `8e70d4b7` with `.the-way` initialized, `npm ci` and build done; used by runs a and c1; **left standing**, as the handoff gives for a return with `questions` (run a may be wanted again with a longer bound); to be removed with `git worktree remove --force` and `git worktree prune` at the last return.
- `.runs/author/` — scripts and outputs of the profiling (`prof*.mjs`, `scale*.mjs`, `dump-chain.mjs`, `compare.sh`, CPU profiles, logs); left for runs d and the next return. `dist/browser/sim/skills.js` was patched by hand twice for a timing and restored from `.runs/author/skills.js.orig` each time, then rebuilt (`npm run build` — 0).
- Evidence for this report, kept: `.runs/task-cycles/przyspieszyc-pomiar-balansu/reports/author-evidence/`.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!docs/task-cycles' | xargs -0 rg -n -U -i` for `seeds\s+1-100`, `--seeds\s+1-100`, `two\s+tables`, `Harder\s+than\s+the\s+opener`, `both\s+hold`, `programs\s+of\s+a\s+map`, `26\s+min`, `13\s+min\s+31`, `22\s+min\s+27`, `Can\s+be\s+solved`. Found and changed: the skill (both copies) — the commands table, the flags, the conditions, "Comparing a wall" ("Under its two tables" → "and the line under them"), the rung section (two conditions → three, `--seeds 1-100` → `--tuning-seeds 1-100`), the "Threads" section and the "Timing" section (the figures of 26 min 1 s, 22 min 27 s, 13 min 31 s, 19 min 25 s and the 5.7 times stood only there). Found and left: step 2 of "Checking a map" says check-map takes "about 1 minute 20 seconds for one map on 19 threads", a figure from before the change that the change can only lower; I did not measure check-map again. Found and left: `balance/check-map.mjs` and `tests/balance/check-map.test.mjs` ("seeds 1-100" of the earning loop, another thing); decisions' *Rationale*/*Rejected* figures (records of their time). The comments and JSDoc of `progression.mjs`, `threads.mjs` and `cli.mjs` (`USAGE`) describe the new behaviour.

## Unread material

- `guidelines/testing.md` lines 171–250 (section "Trust boundaries", the table of boundaries): read in part — the lines of the table holding more than 4 000 characters each were skimmed by search for `balance`, not read whole; `balance-tools` has no trust boundary.
- `balance/campaign.mjs`, `balance/loop.mjs`, `balance/describe.mjs`, `balance/overlay.mjs`, `balance/trace.mjs`: not named and not changed; not read.
- `tests/balance/progression*.test.mjs`, `cli.test.mjs`, `threads.test.mjs`, `check-map.test.mjs`: read in the parts that hold the changed behaviour and around the tests I changed, not every case whole; `check-map.test.mjs` not read.
- `tests/sim/reference-programs.mjs`: not read whole (not changed); its maps and needs read through the code.

## Searches not found or unclear

- The skill gave no spread for a number of seeds, though the task's point 4 measures against "the spread the skill gives"; I wrote one (two standard deviations of a draw of 100 of 500 seeds, about 9 points near 50 %).
- The handoff names "part-map line" among the entries to keep; the change needs none, since the new file falls under `balance/**`.

## Problems as observed

- Worker threads of one process scale to about 3× one thread on this computer and no better beyond 8 threads (measured above); the skill's "Timing" said 19 threads give about 5.7× by copies of `sweep` in separate processes — my own measurement of 19 separate processes gives about 3.8–4.5×; the section now gives my figure.
- Run a, the base, did not end within 33 min, though the task's data give 26 min 1 s for the same data; its process counted on one core near the end. Cause not verified (a guess: the stock of one program on a late map, one chunk in the base, runs long while nothing else is left to count). Cause not verified (a guess: memory bandwidth and allocation, since the `skillBonus` change that removed allocation improved the threaded case more than the single one).
- The machine's other load during the narrowed runs: Chrome (about 1.5–2 cores in a 3 s sample), Obsidian, and the other worktrees of this repository with no process of theirs seen running.
