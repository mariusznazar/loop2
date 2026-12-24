# Author's report — szybsze-sprawdzenia, To do 3, 4, 5, 6, the rest of 7 and settlement row 3

- **Status:** done with concerns

The concerns:

- The three measured acceptance criteria (GitHub at most 7 min, invariants at least 2 times shorter, full measurement identical and 20 % shorter) are not measured; each waits for a push or for the human's signal.
- The three invariant files that need Docker did not run with this change against a real daemon.
- The time of the full measurement in "Timing" is still the old one; the place to fill is below.

## Commits (base 9f486ffc, not pushed)

| Commit | Item | Files (+/-) |
|---|---|---|
| 85c1542c | To do 5 | `tests/view/character-skills.test.mjs` +90/-0 |
| d010d267 | To do 4 | `balance/best-share.mjs` +106 (new), `balance/progression.mjs` +38/-30, `balance/engine.mjs` +6/-4, `balance/cli.mjs` +1, `tests/balance/best-share.test.mjs` +160 (new), `guidelines/coding-balance-instrument.md` +1, both `loop2-balance/SKILL.md` +14/-11 each |
| 33dd17a3 | To do 6 | `stryker.config.json` +1 |
| c7e5ff54 | To do 3 | `scripts/test.py` +127/-18, `scripts/docker_gate.py` +1/-1, `tests/quality/gate_fixture.py` +20/-2, `tests/quality/test_gate_parts.py` +1/-10, `tests/quality/test_invariant_processes.py` +171 (new) |
| b4bca9eb | settlement row 3, D-562 | `foundations/decisions.md` +23/-9 |
| a4485859 | To do 7 | `README.md` +1/-1, `guidelines/testing.md` +20/-4, `guidelines/coding-python-script.md` +6/-4 |

## What was done

- **3.** `scripts/test.py` runs `tests/invariants` in 4 processes by default; `LOOP2_INVARIANT_PROCESSES` gives another number, 1 is one after another, anything else than a whole number of at least 1 stops with code 2. Each process takes the next file when it ends one. The files that call `require_daemon` go to one process together. The report gives the time of each file, each skipped test with its reason and the closing `Ran N tests`, so that the count of tests can be compared. The other directories still go through the pinned runner.
- **4.** The measurement of a map with its opener's character stops counting a program once its failures leave it no way past the best share found so far. The result reads only that best share.
- **6.** The cause is confirmed by a run: StrykerJS runs its own test files one after another before any mutant, and its default limit of 5 minutes for that ended the run ("Initial test run timed out!" at 5 min 1 s). `dryRunTimeoutMinutes` is now 60. The accepted run then went through with the project's settings.

## Checks

"heavy" stands for `python .runs/heavy/heavy.py --`.

| Command | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/character-skills.test.mjs tests/balance/best-share.test.mjs` | 0, 26 pass (before the later changes of `best-share`) |
| `node --test --test-concurrency=2 tests/balance/*.test.mjs` through heavy, final code | 233 pass, 0 fail |
| `python -B scripts/test.py tests/quality/test_invariant_processes.py` | 8 pass, final code |
| the same command for `test_gate_parts`, `test_test_gate`, `test_node_test_selection`, `test_docker_gate`, `test_source_tool_scope`, `test_function_and_file_size`, `test_mutation_test_selection`, `test_ci_workflow` | 7, 16, 1, 20, 4, 2, 1, 14 pass |
| the same for `test_quality_invariants` (ESLint, Prettier, Ruff) | 8 pass, once more after the last change of `balance/`; the last guideline edits came later |
| the same for `tests/invariants/test_node_script_rules.py` and `test_python_script_rules.py` | OK (expected failures=1) each |
| nine invariant files that need no Docker through the new `split_directory`, `LOOP2_INVARIANT_PROCESSES=2` | 26 pass, 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 0 |
| `node .../stryker.js run --concurrency 2 --mutate "src/browser/sim/hex.ts:1-12"`, old settings | 1, timed out as above |
| `node .../stryker.js run --concurrency 2 --mutate "src/browser/sim/map-card.ts:29-31"` (the whole function `meanAttackGap`), new settings | 0, 3 of 3 mutants killed, 13 min 6 s, of it 13 min 0 s the first test run of 170 tests |
| `author-compare.sh`, base against head, `--maps forest,forestDeep,forestPack,forestDeep2 --seeds 1-100` | files identical at `--jobs 2`, at `--jobs 1` and between the two; 111 s to 96 s and 237 s to 168 s, single runs beside other sessions |
| `author-probe-best.mjs`, 4000 random tables against counting everything, 1 to 9 calls at once | 0 wrong |

Failing runs seen:

- `progression-character.test.mjs`, "a map measured with the character of an opener that is the meeting map…", failed on my first version: a program was never tried when another had solved every seed. Every program now gets its first step; the existing test is unchanged.
- The new test of many calls at once failed twice on my own code before the last version (below), and fails again when the waiting is removed. With the cut removed three tests of `best-share.test.mjs` fail.
- `test_invariant_processes.py` with 1 process as the default fails the test of the default; with the Docker files not grouped it fails the test of Docker files.
- The preview tests of To do 5 were never seen failing: the game already behaved so, and `src/` is out of scope.

Not run: the full gate, all of `tests/invariants`, any full `progression` (forbidden by the handoff); GitHub (no push); `test_loop2_container_icons.py`, `test_loop2_container_sprites.py`, `test_loop2_one_serving_process_container.py`; `npm run typecheck` (no TypeScript changed).

Longer than 15 minutes: one `progression --seeds 1-60 --jobs 2` over all maps. That was my mistake, since it is every map though on few seeds. I stopped it after about 15 minutes and used the narrow comparison instead. It runs in parallel with `--jobs`.

## Measurements the orchestrator runs

- **Invariants:** `npm test -- --part 1`, in a tree at 9f486ffc and then in this one, with `LOOP2_INVARIANT_PROCESSES` unset. That part holds `tests/invariants` alone.
- **Full measurement:** `npm run balance -- progression --jobs <N> --out <absolute path>`, the same N, in a tree at 9f486ffc and then in this one, then `cmp` of the two files. `src/` and `tests/sim/` do not differ between the two.
- **Place to fill:** both copies of `loop2-balance/SKILL.md`, section "Timing", the bullet at line 532 "A run of `progression` over every map…" (6 min 36 s, 33 min and 26 min 1 s are times from before this change), and the opening paragraph of the section, which gives the conditions and says "the change" of an earlier change. The bullets of `forestLair`, `deadZone` and `forest` are older times too.

## Own-work check

The requirement most likely unmet was the saving of To do 4 at the default number of threads. A replay of real programs on 200 seeds showed that my first version counted 99 %, 47 %, 100 % and 100 % of the map runs of the comparison for `forest`, `forestDeep`, `forestPack` and `forestDeep2` at 19 calls at once: every program was handed out to its end before its failures were known. The scheduler now waits for answers already on their way. The same replay on the final code gives 54 %, 21 %, 57 % and 24 % at 19 calls, the same as with one call at once within one point (`author-probe-saving.mjs forest,forestDeep,forestPack,forestDeep2 200`).

Whether that gives 20 % of a full run is open: the comparison took 39 % of the time in the measurement the task names, so about half of it would have to go.

## Walk

No behaviour a player sees changes: no file of `src/` is touched, and the output of `progression` is the same to the character.

## Reach beyond the dispatch

- D-83, D-406 and the rationale of D-390 in `foundations/decisions.md`, since they said every directory goes through the pinned runner.
- `guidelines/coding-python-script.md`, the sentence of the refusals of `scripts/test.py`.
- `guidelines/coding-balance-instrument.md`, the table of the files of `balance/`.
- `loop2-balance` skill, section "Threads", beside "Timing".

## Foundation entries

- **D-951** (row 3; the sentence about Docker comes from To do 3).
  - English: the gate runs the tests of the invariants in 4 processes unless a setting gives another number, and those that need Docker stay in one.
  - Polish: bramka puszcza testy niezmienników w 4 procesach, chyba że ustawienie poda inną liczbę, a te, które potrzebują Dockera, zostają w jednym.
- **D-83** (the cycle's): the gate, not only the pinned runner, runs each directory of Python tests. / Każdy katalog testów Pythona puszcza bramka, a nie tylko przypięty runner.
- **D-406** (the cycle's): the directories run at once with no limit, whoever starts them. / Katalogi idą naraz bez limitu, niezależnie od tego, co je uruchamia. Changed example pair:
  - complies: "the full gate starting every directory of Python tests at once, however many there are"
  - violates: "the full gate starting at most 2 directories, or any fixed number of them, at once, so that a gate with more directories than that runs some of them after others"
- **D-390** (the cycle's), rationale only: a directory may have more than one process. / Katalog może mieć więcej niż jeden proces.
- **D-562** (the cycle's), *Verification* only: the previews of the listed branches are now held by tests. / Zapowiedzi wymienionych gałęzi trzymają teraz testy.

## Other places that state what changed

- Searched: `run_tests.py`, `tests/invariants`, `opener`, "one after another", "at the same time", `StrykerJS`, `dryRun`, `campaign.mjs`, over the tracked files outside `.the-way`.
- Changed: the places under the commits and under "Reach".
- Read and left as true: `README.md` line 99 (GitHub) and the paragraph of the mutation tests; `foundations/environment_facts.md` 626 and 632; `foundations/invariants.md` 649; the comment in `.github/workflows/tests.yml`.
- Only named: the old times in "Timing" (above).
- Repeats: none taken over; `solvedShareOf` in `balance/engine.mjs` holds the rounding that `summarize` and the new code share.

## Choices

- An environment variable, not a flag: one setting serves the full gate, a part and GitHub, and D-77 admits no other argument. Cost if wrong: less visible than a flag.
- 4 by default, not 3: 3 risks missing "2 times shorter". Cost: more memory; a session short of it sets a lower number.
- A queue of files, not a fixed split: no list of times to keep. Cost: a long file taken last lengthens the run.
- Docker files are recognised by the text `require_daemon`. Cost: a file that reached Docker another way would run beside the others.
- A process pool of our own in `scripts/test.py`, since the pinned runner takes only whole directories and is not ours to change. Cost: about 100 lines to keep.
- Steps of 10 seeds. Cost: at most a step counted needlessly for each program.
- 60 minutes for the first run of StrykerJS, against 13 measured at `--concurrency 2` on a busy computer. Cost: a run that hangs is found late.

## Problems observed

- The first run of StrykerJS repeats all its test files for any range, 13 minutes here for 3 mutants. Speeding it up is out of scope.
- `test_node_script_rules.py` and `test_python_script_rules.py` report an expected failure each; the marks `expectedFailure` stand in both files on the base too.

## Working copies

- `.runs/author/base`, a worktree at 9f486ffc, and `.runs/author` with its logs: removed, and `git worktree prune` run.
- `.stryker-tmp`: removed.
- Left, ignored by git: `node_modules`, `dist`, `.runs/quality-venv`, `.runs/stryker/mutation.json`, made by the commands above.
- Kept beside this report: `author-compare.sh` (arguments: output directory, base tree, head tree), `author-probe-best.mjs`, `author-probe-saving.mjs` (arguments: maps, number of seeds).

- **Unread material:** none
- **Searches not found or unclear:** none
