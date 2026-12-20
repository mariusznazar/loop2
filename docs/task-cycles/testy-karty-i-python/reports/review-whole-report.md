FAIL 1f546bc5bd491fd8e9e4e19dcea068ec3836c608

# Review of the whole change — testy-karty-i-python

- Range: `b6e03ef6..1f546bc5` (35 commits, 118 files); `git rev-parse HEAD` = `1f546bc5bd491fd8e9e4e19dcea068ec3836c608`, the head given. `.the-way` at `fad4c659`, equal to the gitlink.
- Method: `.the-way/task-cycle/review/SKILL.md` and `whole_change.md`, variant the whole change.
- Read: the frozen task whole, the plan whole, the handoff, the executor reports of slices 1, 3, 6, 7, 12, 17, 18, 19, 30 in the parts named below, the Minor findings of the reviews of slices 25 and 26 (from the handoff's table).

## Blocking findings

### 1. Important — `guidelines/testing.md:416` draws a warning of the check of instruction files

`python -B .the-way/instruction-files/check_instructions.py` on the head ends `0 error, 1 warn`:
`WARN dead-path guidelines/testing.md:416 `test_simulation_isolation.py` does not exist`.
The line is the *Files* of the recipe `integration test`, which Slice 29 extended with „a w `tests/invariants/` także test izolacji symulacji `test_simulation_isolation.py` (D-393)”. The bare file name is read as a path from the root and names no file. The same rule two paragraphs higher (`guidelines/testing.md:388`) writes the full path `tests/invariants/test_simulation_isolation.py`, which draws no warning. `whole_change.md` makes any warning of this check a finding of this review, Important and within the task, since the product keeps the check at no warning. The fix is the full path on line 416.

- Slice: 29, commit `683e0404`.
- Contradiction: no

### 2. Important — the coding rule of Settlements row 2 binds more than the settlement, and the backup command breaks it on merge

`guidelines/coding.md:357-363` (rule „A command of the operator on the server”, commit `ae9c97d9`) says: „Polecenie, które operator uruchamia na serwerze i które zmienia albo kopiuje bazę kont, bierze ze wspólnego modułu `src/server/operator-command.ts` to, co ten moduł daje: czytanie argumentów (`readArguments`), zatrzymanie z kodem wyjścia (`stop()` i stałe kodów), sprawdzenie pliku bazy (`existingFile`) … Nie kopiuj tego kodu do pliku polecenia”.

The settlement it records (task, *Settlements to record*, row 2) is narrower: „**Nowe** polecenie operatora na serwerze korzysta ze wspólnego modułu poleceń zamiast kopiować czytanie argumentów, kody wyjścia i sprawdzenie pliku bazy.” The rule's own *Good* and *Bad* also speak of a new command, but its body covers every command that changes or copies the database, so it covers `account-backup` too.

What the change leaves: `src/server/account-backup.ts` takes only `existingFile` from the module (`:12`). It keeps its own exit-code constants `exitDatabaseFailure = 1`, `exitUsage = 2` and `exitNoDatabase = 3` (`:43-45`), the same values as `src/server/operator-command.ts:17-19`. It also reads its own arguments (`:55-59`). So the rule is broken on the day it is written, by a file this same change edited.

Why it matters: the next change to `account-backup.ts` is bound by this rule to take `stop()` and the constants from the module. But `stop()` calls `process.exit` at once (`operator-command.ts:27-30`), while the backup returns its code from `run()` only after its `finally` has removed the temporary directory that holds every address and password hash (`account-backup.ts:100-108`, D-231, D-354). An author who follows the rule literally inside `run()` leaves that copy on the disk. An author who does not follow it is in breach of a guideline that a reviewer must then flag. Either way the rule does not say what the settlement settled.

Fix: limit the body to a new command, as the settlement and *Good*/*Bad* do. Or name what the backup takes (`existingFile` alone) and why it takes no more.

- Slice: none. It comes from the plan's *Foundation entries*, row 2, written after Slice 25 (commit `ae9c97d9`).
- Contradiction: yes — *Settlements to record*, row 2 (the rule states the settlement more broadly than the row, which names a new command).

## Minor findings within the task

1. `tests/sim/map-run-repeatability.test.mjs:22-23,33` (Slice 11, `af29f858`). The Python test ran the two simulations in two separate Node processes. The Node test runs them one after the other in one process, and its header now says „Does NOT cover: … two separate processes”. I tested this with a probe on a copy of `dist/` under my working directory. A seed mixed with a module-level `Date.now()` passed both tests of the sentence in every one of six runs; only the control failed, and only in three of the six, by chance of the seed. So the test alone no longer sees state that is the same within one process but differs between processes. I grade this Minor, not blocking: the two ways the Python docstring names, process-wide randomness and the clock, are held by other tests. `tests/invariants/test_simulation_isolation.py:20-22,221-223` flags `Date.now`, `new Date()` and `performance.now` statically and replaces `Date` in its cut-off run. `tests/sim/simulation-randomness.test.mjs` refuses `Math.random` and `crypto`. A second process without a program file (a `Worker` with `eval: true`, or `spawnSync(process.execPath, ["--input-type=module", "-e", …])`) would bring the lost case back within the plan's „no program written to a file”.
2. `tests/view/page-saved-game.test.mjs:117` (Slice 7, `9ae0a593`; open item of executor 7). The line `// decision: D-206 "The browser marks the first save after every refused load …"` stands at the helper `markedSubmission`, not at a test. Point 6 asks for a `decision:` line only at a test that holds the sentence. The two tests that use the helper hold it (executor 7's report), so the line belongs on them.
3. `tests/view/login-card-focus.test.mjs:101` (Slice 10, `8b396fc7`). The comment still says „as the account-screen cases read them”. That file no longer exists, and Slice 10's job was to name the files that replaced it in this file's comments.
4. `guidelines/coding.md:352` and `:456-474` (`ae9c97d9`). *Decision* names D-112 · D-430 · D-436. None of the three carries the choice of a shared module (D-430 and D-436 bind the sentences and exit codes, D-112 the connection). `.the-way/product-guidelines/template.md:79-82` has *Decision* name the decision that carries the rule's choice, else `none`, with the reason in one sentence. A reader looking in those decisions for why the module is shared finds nothing. *Where in code* also lacks `src/server/operator-command.ts`, the file the rule points to.
5. `foundations/decisions.md` D-83 (`5e34af60`). The binding sentence says a test of the built game is a Node test „so that the mutation tests of the simulation (D-94) see it”. Of the 23 moved tests, the two of `tests/view/` (`terrain-drawing-numbers`, `icon-credits`) are not seen: D-94 lists `tests/sim/*.test.mjs` alone. Settlements row 1 gives the reason as „bo testy mutacyjne nie widzą testów w Pythonie”, which `guidelines/testing.md:384-386` renders exactly („widzą tylko pliki Node”). D-83 says more than that.
6. `guidelines/styleguide-browser-view.md:1414` (Slice 28, `3b86445f`). A double space is left where the reason was cut: „nie przyjmuje  (reguła Focus does not fall to the page).”
7. `guidelines/styleguide-browser-view.md:1531` (Slice 28). The new bullet „Miejsce ramki kroku … określa D-536 …” stands under the lead-in „Reguły, których nie mówi decyzja ani reguła ogólna:” (`:1528`), but its first half is exactly what a decision says.
8. D-536 rationale and `src/browser/view/controls/react-tutorial-step.tsx:54-59,214-216` (`bb27379c`, Slice 28; open item of executor 28). D-536 says „Why the frame stands 12 px from its element and 8 px from an edge of the window … is unknown”. The code comment it was recovered from gives a source: the mockup `samouczek.html`, `showPop`, and the spacing steps `--space-m` and `--space-s`. The product's comments still name the mockup as the source of the values, and D-536's rationale omits it. Point 17 binds the tests only, which no longer name it.
9. `src/server/account-backup.ts:21-22` (Slice 25, from `reports/review-25-report.md`). „as account-block.ts does”: the opening now lives in `operator-command.ts`.
10. `src/server/operator-command.ts:17-19` (Slice 25, same source). `exitDatabaseFailure`, `exitUsage` and `exitNoDatabase` are exported but imported by no other file.
11. `src/server/operator-command.ts:42` (Slice 25, same source). The comment says what the function does, not why (`guidelines/coding.md`, `### Comments`).
12. `src/server/account-routes.ts:68-70` (Slice 26, from `reports/review-26b-report.md`). The comment says the password reset's sending reads the outcome, but it ignores it.
13. `src/server/account-routes.ts:107-109` (Slice 26, same source). „as each such route has always answered” tells history (`### Comments`).

## Findings outside the task's scope

- `tests/transport.test.mjs:954,1071` „Each of the eight other routes”: a count in a test comment that the task does not touch (from the review of Slice 26). Outside the task, Minor.

## Declined to judge

- The measurements of points 5 and 19, the change of D-268 (Settlements row 3) and the return step: made after this review by the orchestrator (handoff), so not judged.
- `test_loop2_container_icons.py` 16 s → 116 s in the orchestrator's measurement (executor 30, unverified): this is a question of measurement for the orchestrator's final run, not a defect I can tie to the range. Nothing in the range changes that test or the container code.
- The redundant pair of examples of D-536: the handoff gives it to the return step.

## Coverage against the task

- **1.** Met. Ten page tests gone. The base had 135 tests, there were 127 after Slice 1: 10 removed and 2 new page tests that keep the checks only the page shows, as the plan gives it (executor 1, per-pair table).
- **2.** Met: both tests stand in `tests/view/page-emailed-links.test.mjs`.
- **3.** Met. The nine split files hold the same 127 names as the file after Slice 1, compared by test name. Every non-comment line of that file stands in the nine files plus `tests/view/page-setup.mjs`, compared as a multiset of trimmed lines. The lines missing from the new files are declarations turned into `export` in `page-setup.mjs`, two `// D-259` comments and 26 `decision:` lines. No helper is defined twice across the ten files. Each file imports `page-document.mjs` first and takes `assert` from it.
- **4.** Met. 23 Python files deleted; 23 Node files with the same number of tests and the same `invariant:` lines per file. The 21 `tests/sim/` files are listed in `stryker.config.json`. `program_fixture.py` keeps only what the isolation test imports. No tracked file names a deleted file.
- **5.** Slice 30 named the cause (a PowerShell start in `kill_tree` after every command on Windows) and shortened it inside D-405 and D-406. The measurements belong to the orchestrator.
- **6.** Met in sample. `foundation_check` passes: no decision is held by nothing and every quote is exact. I checked the dropped lines named in executor reports 6, 17 and 18, and read about 30 kept lines in `page-around-card.test.mjs` and `page-headquarters-report.test.mjs`. One departure, Minor 2.
- **7, 8.** Met (review of Slice 25), with Minor 9-11.
- **9, 10.** Met (reviews of Slice 26), with Minor 12-13.
- **11, 12, 14, 15.** Met (read in `src/browser/sim/run-end.ts`, `run.ts`, `skills.ts`, `game.ts`, `balance/engine.mjs`). `minuteBeforePick` (`run.ts:579`) and `finishMinute` (`run.ts:807`) return early for an ended run. `run-end.ts` imports types alone.
- **13.** Met. Of 80 calls of `newMapRun`, 34 have five arguments. Each fifth argument is an object literal whose fields are among `traits`, `skills`, `backpack`, `gear`, `wear`, `backpackPieces` and `gearPieces`. No call has more than five.
- **16.** Met. Adding `;` to the readings of a key or field skips only a label or a field after `;`, never a use of the global. The control case was seen failing first (executor 27). D-393 is kept.
- **17.** Met, with Minor 7-8. D-536 agrees with `stepPlace`, `besidePlace`, `standingScroll`, `laterScroll` and the effect at `react-tutorial-step.tsx:531-541`, sentence by sentence. Its quoted commit messages agree with `git log` of `e61fe235`, `4f273830` and `a63c18e7`. The two tests no longer name the mockup. The styleguide is 174 073 bytes, within the plan's base size.
- **18.** Met in substance. The part map and the three places of `guidelines/testing.md` are changed. Blocking 1 is a defect of that edit.
- **19.** The orchestrator's.
- **Settlements row 1.** Met (D-83), with Minor 5.
- **Settlements row 2.** Written, but broader than the row: Blocking 2.
- **Settlements row 3.** After the measurement (handoff).
- **Questions.** Q1 a), Q2 b), Q3 a), Q4 a) and Q5 b) are kept by the range. Q6 belongs to the orchestrator.
- **Source fidelity.** No invented values found. The 23 ports keep the numbers of their Python sources: a scripted comparison of literals left only decision numbers and loop bounds written as `<= n` for `range(n+1)`. The D-536 quotes are exact.

## Handoff points (a)-(i)

- (a) Minor 1.
- (b) Slice 17. I broke `createCharacter` in a copy of `dist/` so that it kept `nextCharacterId` (duplicate ids). `node --test tests/sim/character-team.test.mjs` then failed 5 of 6 tests (the control passes by design). So the team test catches a broken team. Slice 12's breaks failed its tests (executor 12).
- (c) `foundation_check` 0 errors. Lines judged as above; Minor 2.
- (d) The dropped control „a document stood while the section rendered” guarded the Python driver's `renderToStaticMarkup`, not the sentence of `icon-credits`. Through the harness a window always stands, so the control cannot be stated there. The `viewBox` case follows from the XML parser keeping case. Not findings.
- (e) Minor 4.
- (f) D-536 matches the code (point 17 above); Minor 8.
- (g) Changed files compared with `guidelines/coding.md` and `guidelines/testing.md`, both read whole. Comments: Minor 3, 11, 13. Changing an existing test: Minor 1.
- (h) No size limit of the styleguide found in the task's sources or in the-way's styleguide and instruction-file material; the plan's base size is kept.
- (i) `kill_tree`: with a dead intermediate process both the old and the new path find nothing, since `_windows_descendants` walks down from living processes; so the shortcut loses nothing. A recycled pid only sends it back to the old path. The two new tests pass and are not skipped on this Windows machine.

## Structure of the code

- `python -B .the-way/task-cycle/change_file_sizes.py b6e03ef6 1f546bc5`, exit 0: 118 files, lines 58 918 → 59 209. Product code shrank or grew little: `run.ts` 898 → 906, `game.ts` 1022 → 1015, `account-routes.ts` 927 → 924, three operator commands about −53 each, `operator-command.ts` +89.
- `node tests/quality/eslint-size-rules.mjs`, exit 0 on both runs: on the head (reviewed worktree, read-only) „0 functions and files over a threshold in 652 files”; on a worktree of the base under `.runs/review-whole/base` „0 … in 617 files”. The invariant is not violated, so no mark had to come off. Nothing pushed over a threshold. WAY-365 does not apply: no move was made for the threshold.
- No code left without a user found beyond Minor 10. No duplicated helper across the split.

## Checks run

| Check | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, `0 error, 1 warn` (Blocking 1) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors` |
| `python -B .the-way/task-cycle/change_file_sizes.py b6e03ef6 1f546bc5` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` (head; base worktree) | exit 0; exit 0 |
| `npm test -- tests/sim/character-team.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/quality/test_invariant_support.py` | exit 0, 15 tests OK, none skipped |
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | exit 0 |
| `npm test -- tests/view/memory-limit.test.mjs` | exit 0, 37/37 |
| `npm test -- tests/view/tutorial-step.test.mjs` | exit 0, 30/30 |
| `npm test -- tests/view/tutorial-step-place.test.mjs` | exit 0, 5/5 |
| `npm test -- tests/sim/map-run-repeatability.test.mjs` | exit 0, 3/3 |
| `npm test -- tests/view/icon-credits.test.mjs` | exit 0, 3/3 |
| `npm test -- tests/view/terrain-drawing-numbers.test.mjs` | exit 0, 3/3 |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 5/5 |
| `npm test -- tests/sim/simulation-randomness.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | exit 0, 2/2 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | exit 0, 6 tests OK |
| `npm test -- tests/view/login-card.test.mjs` | exit 0, 27/27 |
| `npm test -- tests/view/page-emailed-links.test.mjs` | exit 0, 11/11 |
| Probe: team test on a copy of `dist/` with duplicate character ids | exit 1, 5 of 6 fail (as wanted) |
| Probe: repeatability test on a copy of `dist/` with `Date.now()` at module load mixed into the seed, six runs | 3 runs exit 0, 3 exit 1 (control only); the clean copy exit 0 (Minor 1) |
| Script: test names after Slice 1 against the nine files | 127 = 127, same set |
| Script: multiset of lines after Slice 1 against the ten files | only exports, two comments and 26 `decision:` lines differ |
| Script: tests, `invariant:` and `decision:` lines per Python/Node pair | equal tests and `invariant:` lines in all 23 |
| Script: literals of each Python source missing from its port | decision numbers and loop bounds only |
| Script: fifth arguments of the `newMapRun` calls | all object literals of option fields |

Not run: the full gate and the whole of `tests/invariants` (the orchestrator owns them); StrykerJS (the executors ran it slice by slice on working copies; the handoff did not ask me to). No command ran longer than 15 minutes: the longest, the batch of nine focused files, took 53 s.

## Reaches beyond the handoff

- `foundations/decisions.md` D-22, D-393, D-94, D-430 and D-436, read whole: D-22 for the repeatability probe, D-393 for Slice 27, D-94 for Minor 5, D-430/D-436 for Blocking 2.
- `foundations/invariants.md`: `map-run-repeatability` and `icon-credits` entries, for (a) and (d).
- `.the-way/product-guidelines/template.md` lines 1-135 and `.the-way/product-guidelines/reading.md`, for (e) and the selection.
- `src/server/account-backup.ts` whole, for Blocking 2.
- `guidelines/coding-simulation-module.md`, `coding-http-application.md` and `coding-balance-instrument.md`, whole, as the kinds of the changed product code.
- `git log -1` of `e61fe235`, `4f273830` and `a63c18e7`, for the quotes of D-536.

## Working copies

- `.runs\review-whole\` held: the scripts (test names, line multisets, literals, `newMapRun` calls), the logs of the focused runs, the decision index, the probe copy `probe\` (a copy of `dist\browser` and `tests\sim`) and a git worktree of `b6e03ef6` at `.runs\review-whole\base`. The base worktree was removed with `git worktree remove --force` and pruned. The whole directory was then deleted. Nothing remains.
- The focused `npm test` runs rebuilt `dist/` of the reviewed worktree; that is a product tool's own output. The tree, its index and its branch are unchanged (`git status`: only the earlier untracked `.runs-npm.log`).

## Unread material

- **Decisions read whole: 7 of the 85 the index lists in full** (D-83, D-536, D-22, D-393, D-94, D-430, D-436). The index (`--section` "Testing discipline", "The gate, test tools and the local start", "Code rules, exemplars and static checks", "Tutorial"; `--part` simulation, browser-view, account-server, test-helpers, balance-tools, product-foundation; `--decision` for the *Decisions in play*, D-22 and D-536) was read, and so was its list by heading. Decisions that bear on the change and stayed unread whole: D-268 (changed after this review), D-112 (its sentence is quoted in the task), D-264, D-82, D-77, D-405, D-406, D-437, D-501 (their binding sentences, read in the index and the task, settle what the change needed), D-206 and D-381 (judged by their quoted sentences at the tests), D-253/D-354 (left unchanged by Slice 25, per its review).
- `guidelines/styleguide-browser-view.md`: read lines 1-400, 1395-1415 and 1505-1534 and the whole diff, not the whole file. The change alters no file that draws the user interface; only tests of `browser-view` and the styleguide's own text. This is a departure from WAY-213, stated here.
- Executor reports: read in the parts named (decisions, breaks, concerns, own-work checks) for slices 1, 3, 6, 7, 12, 17, 18, 19, 30. Reports of slices 2, 4, 5, 8-11, 13-16, 20-24, 27-29 and 31 were not read; their slices were judged by the diff and the checks above.
- Of the about 400 `decision:` lines kept in the split files and ports, about 30 were read against their tests. The rest rest on `foundation_check` and the executors' judgments.
- Part map entries: only the diff. Glossary: none read; the change uses no new term.

## Searches not found or unclear

- The size limit of the styleguide that point 17 names („mieścił się w granicy rozmiaru”): not found in the task, the plan, `.the-way/product-guidelines/styleguide/` or `.the-way/instruction-files/`. The `project_doc_max_bytes` of `.the-way/instruction-files/tool_loading.md:89` covers instruction files, not this guideline.
- Whether the venv's `python.exe` on Windows is a redirector, under which `test_child_left_running_by_an_exited_process_is_killed` would meet a dead intermediate process: unclear. The test passes on this machine (15 OK, none skipped), so the gate's interpreter does not hit that case here.
