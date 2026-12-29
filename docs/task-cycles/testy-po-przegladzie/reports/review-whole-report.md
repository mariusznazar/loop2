PASS 776a523277fca9a32605b4396e2c97c3a7f6142f

Review of the whole change, range `090605bd1..776a52327`. Blocking: 0. Minor: 6. Out of scope: 2.

## Findings

### Critical, Important

None.

### Minor, within the task

1. **An import with a first argument that names no file ends in ENOENT** (slice 4, 00335f67d; carried from review-4-5). `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/local-start.mjs`, `scripts/test-node-file.mjs`, the last `if`: the guard calls `realpathSync(process.argv[1])` with no provision for a path that does not exist. The invariant node-script-rules says an import does nothing and ends with 0. Consequence is small: no caller in the product imports these scripts that way. Evidence, run again on the head: `node --input-type=module -e "await import('./scripts/build.mjs')" nofile` gives `Error: ENOENT ... lstat`, the same for all four; with no extra argument each import ends well.
2. **The guideline does not say which guard a new command takes** (slice 4; carried). `guidelines/coding-node-script.md`, "Strażnik a dowiązanie symboliczne", explains why four scripts compare the real path, while the exemplar `scripts/measure-passwords.mjs` keeps the plain comparison. An author of a new command cannot tell from it which one to copy.
3. **A comment and a name tell history** (slice 4; carried). `tests/invariants/test_node_script_rules.py:60-61`: "The commands that did their work at any import before they got the guard of a direct run." and `GUARDED_LATER`. The rule *Comments* of `guidelines/coding.md` wants the present state; what the four have in common now is the guard by the real path.
4. **`do not copy` with no reason left** (slices 4 and 5; carried). `guidelines/coding-node-script.md:19-21,32` and `guidelines/coding-python-script.md:18` still mark the five mended scripts `do not copy`; the paragraphs that gave the reason are gone, so a reader cannot tell what is wrong with them.
5. **Two decision lines quote more than their tests check** (slice 10, 9f76c4738). `tests/sim/archetypes.test.mjs:10` quotes D-289 on a greyed cell „robi to mag” and `:17` quotes D-122 on the band „Poznano: rzemieślnik.”. The tests read only `ARCHETYPES.*.word`, `.name` and `.hasNatureEnergy`: the word is a part of each sentence, the greying and the band are not checked there. Point 17.7 asks for a sentence the test checks, or no line. Harm: a search by the decision finds a test that does not hold its behaviour.
6. **The new `check-map` process test is dear and has little room under its limit** (slice 13). `tests/balance/threads.test.mjs`, "check-map writes on standard error the warning…", with `commandRun`'s `timeout: 60_000`: 23.7 s of the file's 110 s on this busy computer, and the same command took 25 s on average over 17 runs. `check-map` has no `--seeds`, so 500 map runs and 100 earning loops are its least data. A neighbouring test of the file takes 64.5 s on GitHub against 72.0 s here, so expect about 20 s more in one part of CI, and a failure for time on a machine about 2.5 times slower than this run. A limit of 120 s, as `saved-progression.test.mjs` has, removes the second risk. The test also meets the known crash of the balance command on Windows (below); no crash of `check-map` in 17 runs, too few to give a rate.

### Out of scope

- **Reading gap of `wearOf`**, `src/browser/sim/carried-team.ts` (named in executor-2-report.md): it reads wear by today's identifiers only. It loses nothing today, since the former names of items are empty; it will at the first renamed item with wear. The task orders no test and no fix.
- **The balance command with 2 or more threads crashes on Windows in 1 to 3 of 100 runs**, also before this change (executor-13-report.md). Not measured again here beyond the 17 runs above.

## The two additions of slice 14

- **30fa26254, four source-reading simulation tests counted as integration tests: passes.** `import-cycles`, `content-identifiers`, `simulation-randomness` and `rules` each read sources from disk with `readFileSync` and assert on their text, which is the line the new unit recipe draws.
- **776a52327, sentence in `guidelines/coding-simulation-module.md`: passes.** The test of simulation-import-cycles compiles each file and reports groups that import each other; nothing in it looks at where a mechanic is added.

## Judgment by slice

- **1, 2 (reading old saves):** the new tests fail on the breaks below, each for its own reason. The two files changed outside *Change* hold tests that belong there.
- **3, 12 (ESLint scope):** the five directories stand alike in `eslint.config.mjs`, D-29, D-425, eslint-source-rules, the guideline and the tests.
- **4, 5 (scripts, trust boundary):** a hostile or unknown argument is refused with 2 before any work; `audit_dependencies.py` prints the count and not the value; the preview server is unchanged in address and directory. `--check`, `--build-only`, `--stop` and the memory-limit child are accepted as before.
- **6 to 10 (view, gate, names):** hold. The part `[tabindex="-1"]` of the `closeSentence` selector has no failing test because no page can tell it apart: I read that the screen registry alone appends to that element, and that each of its screens carries that attribute. Accepted.
- **13, 15 (balance):** hold. The cap is the smallest of three in code, help, D-483 and both equal copies of the skill.
- **16 (parts of CI, beyond the frozen task):** correct in structure: the four parts hold each of 647 Node files and 85 Python files exactly once. The gain in time is computed, not measured; only the run of the request shows it. D-77, D-405, D-406, D-950 and D-951 stay true.
- **14 (guidelines, README):** 65 files are named in the integration recipe, all exist, none twice. The only disk readers left as unit tests are those that load the game's styles and `simulation-inputs`, which only lists the built modules to import them.
- **Foundation entries:** say what the code does. The merges from main brought nothing they contradict.
- The walks of slices 3 (over 4 and 5) and 13 (over 15) have a case and a verdict for each requirement left to them. The other slices alter no behaviour a user sees, and their reports say so.

Changed invariant tests: `test_node_script_rules.py`, `test_python_script_rules.py` (expected failure removed, controls added), `test_loop2_host_sharing.py` (one citation). Quality tests that hold invariants: `test_source_tool_scope.py`, `test_function_and_file_size.py`, `test_quality_invariants.py` (one quotation).

**Structure:** `change_file_sizes.py`: 43 files modified, +670 lines, the largest growth in tests, which stand outside the limit on a file. The size test passes on the head, so nothing went over a threshold and no run on the base was due. `commandRun` repeats the spawning in `saved-progression.test.mjs` with other settings; seen and left.

## Declined to judge

- Whether CI ends in 8.1 to 8.6 minutes: only the run of the request can show it.
- A failing Node test in part 1 now hides the invariants of that part until it is mended: D-405 and D-406 accept this for a part.

**Parts neither checked nor named:** none.

**Checks the product gives this review:**
- Mutation testing (D-94): not run. The range changes no file under `src/`, so no rule of the game changed.
- Conditions of return of deliberate exclusions (D-89): checked, none reached.
- One-case departure for a call assertion (D-422): checked, the test is unchanged.

## Checks

| Command or method | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings, 152 info |
| `python -B .the-way/task-cycle/change_file_sizes.py 090605bd1 776a52327` | 0 |
| `npm ci`, `npm run build` in the copy | 0 |
| `npm test -- <file>`: test_function_and_file_size, test_source_tool_scope, test_node_script_rules, test_python_script_rules, test_docker_gate, test_gate_parts, test_audit_dependencies, test_loop2_host_sharing, test_quality_invariants | 0 each |
| `node --test <file>`: archetypes, end-window-game, character-screen, character-gear, send-card, condition-window, rule-editing-place, rule-panel-descriptions, rule-pick-view, carried-team, carried-programs, page-saved-game, page-carried-save, body-row-motion, tutorial-campfire-editing, threads | 0 each |
| `carried-save.test.mjs`, whole | 0, 55 pass, before any break |
| `review-whole-breaks.py` (beside this report): 21 breaks of the code, one at a time | 20 caught, 1 survived |
| `docker_gate.py` with the limit of the start command removed, `unittest -k hangs` | 1, "the start command was not cut"; 0 on the unbroken file |
| Script over `scripts/test.py`: files of the four parts complete and distinct | holds |
| `cmp` of both copies of loop2-balance, `diff -rq` of loop2-scene-art | equal |
| Unknown argument to each of the five scripts | 2 each |

The survivor, branch keys read without former names in `carried-team.ts`, is no gap: `carried-trees.ts` translates the same key again, and the one case that differs, two keys of one branch, has its own older test in `carried-team.test.mjs`, which I did not run on this break.

My first attempts that counted for nothing: a run of the breaks with the whole of `carried-save.test.mjs`, stopped by me because its old sweep takes minutes, and narrowed to the changed tests; one break that did not compile, rewritten; one Docker break whose test failed at import, run again as above.

Not run: `npm test` whole (forbidden on this computer; CI on the request is the gate), Linux, times of CI, a real browser, `npm run local` and the kitchen-sink page (the executor and review-4-5 report them), breaks of `holdFrames`, of the paused figure and of Escape after an error (read, and seen failing only in the executor's report).

Checks longer than 15 minutes: `review-whole-breaks.py`, about 17 minutes, sequential by design, most of it in the five runs of `threads.test.mjs`. It could run in parallel only on separate copies. No product check took longer.

**Reaches beyond the dispatch:** `scripts/docker_gate.py`, `carried-*.ts`, `page-places.ts`, `app.ts` (what the tests protect); `.runs/orch/ci/part3.log` (time of a neighbouring test on GitHub); `heavy.py` (its use); `executor-6-report.md` and the scripts of executors 13 and 16.

**Working copies:** `.runs/review-whole/`, holding the worktree `wt` of 776a52327, an index of decisions, scripts and logs. Removed, and `git worktree prune` run.

**Unread material:** 26 decisions of the index read whole. The headings of the 526 decisions outside the parts' index were read; D-323, D-445, D-306, D-27, D-509 and D-263 bear on tests of the change and were read only in their binding sentences or heading. `guidelines/styleguide-browser-view.md` not read: the change alters no file of the interface, only its tests. Guidelines of kinds the change does not touch (content data, saved game, browser module) not read.

**Searches not found or unclear:** the start of this session warned that `.the-way` stands on another commit than the pinned one. That is the main checkout, `the main checkout` (bc3ad67); in this worktree and in the copy it stands on the pinned 9614d4f.
