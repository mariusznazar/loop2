# Report — the fix of the findings of the review of the whole change

**Status:** done

Worktree `the worktree root`, branch `task/testy-karty-i-python`, reviewed head 1f546bc5, head after the fix acf19245.

## Commits and files

| Commit | Findings | Files (+/-) |
|---|---|---|
| 1ea6fbe0 | blocking 1 | `guidelines/testing.md` (+1/-1) |
| 25b8d6aa | Minor 1 | `tests/sim/map-run-repeatability.test.mjs` (+52/-4), `guidelines/testing.md` (+2/-2, two lines) |
| 633c8b0d | blocking 2, Minor 4 | `guidelines/coding.md` (+6/-4) |
| d3a4748a | Minors 9, 10, 11, 12, 13 | `src/server/account-backup.ts` (+2/-1), `src/server/operator-command.ts` (+3/-4), `src/server/account-routes.ts` (+4/-4) |
| 7166899a | Minors 2, 3 | `tests/view/page-saved-game.test.mjs` (+2/-1), `tests/view/login-card-focus.test.mjs` (+3/-2) |
| 915f14a0 | Minors 5, 8 | `foundations/decisions.md` (+2/-2, D-83 and D-536) |
| acf19245 | Minors 6, 7 | `guidelines/styleguide-browser-view.md` (+3/-3), now 174073 bytes (the cap is 174079) |

Whole fix: 10 files, +80/-26.

## Each finding

1. **Blocking 1 (dead path on `guidelines/testing.md:416`)**: fixed in 1ea6fbe0. The *Files* of the recipe `integration test` now give the full path `tests/invariants/test_simulation_isolation.py`. Check: `python -B .the-way/instruction-files/check_instructions.py` printed `0 error, 1 warn` before the fix and `0 error, 0 warn, 134 info` after it. It still prints that on the last head.
2. **Blocking 2 (the coding rule binds more than its settlement)**: fixed in 633c8b0d. The body of „A command of the operator on the server” now starts „Nowe polecenie, które operator uruchamia na serwerze i które zmienia albo kopiuje bazę kont, bierze …”. That is the reach of Settlements row 2 and of the rule's own *Good*/*Bad*, so the rule does not bind `account-backup.ts`. I did not widen the settlement: the rule still covers only a new command that changes or copies the account database. Check: foundation check 0 errors.
3. **Minor 1 (repeatability across two processes)**: fixed in 25b8d6aa.
   - What changed: the first test now runs the second simulation in a second Node process, `spawnSync(process.execPath, ["--input-type=module", "-e", program])`. The program is built from the test's own `clone` and `drive` (`Function.prototype.toString`), so the code is not repeated. The steps go in on standard input, and the records come back as JSON on standard output. The child imports `dist/browser/sim/game.js` and `tests/sim/understanding-fixture.mjs` by URLs taken from `import.meta.url`. No program is written to a file. The call has a time limit of 120 s and a failure message for each way it can fail. The header's *Covers* names the two processes again, and „two separate processes” left *Does NOT cover*.
   - Other places changed: the test now starts a process, so `guidelines/testing.md` lists it among the files that `unit test` leaves out (`:404`) and among the files of `integration test` (`:416`).
   - Checks:
     - `npm test -- tests/sim/map-run-repeatability.test.mjs`: exit 0, 3 pass. Run twice: once before Prettier and once after it and after the edit of testing.md.
     - Probe in a copy under `.runs/fix-whole/probe` (copies of `dist/`, `package.json`, the test and its two fixtures). In the copy, `mixSeed` in `dist/browser/sim/random.js` was given the per-process value `process.pid & 0xff`. The new test failed with „the two simulations differ at step 3 (send)”, while the other two tests passed. The test of the reviewed head passed all 3 on the same copy, which repeats the reviewer's probe.
     - StrykerJS, with a working copy of the configuration at `.runs/fix-whole/stryker.config.json`: `tap.testFiles` held only this file and `mutate` held `src/browser/sim/random.ts`. Command: `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/fix-whole/stryker.config.json`, exit 0. The initial test run in the sandbox succeeded, then 12 killed, 0 survived, 3 no coverage, 0 errors, in 8 s.
     - Prettier and ESLint on the file: clean.
   - What I saw in the Stryker sources: the tap runner loads its hook through the command line, not `NODE_OPTIONS`, so the child process writes no coverage file. The child inherits `__STRYKER_ACTIVE_MUTANT__`, which the instrumented code reads.
4. **Minor 2 (D-206 line on a helper)**: fixed in 7166899a. The line `// decision: D-206 "The browser marks the first save after every refused load …"` left the helper `markedSubmission`. It now stands among the decision lines of the two tests that assert the marked save: „a refused save starts a new game with its one-time sentence above it …” and „a conflict drops the game, asks for the server's save …”. Checks: foundation check 0 errors; `npm test -- tests/view/page-saved-game.test.mjs` exit 0, 19 pass.
5. **Minor 3 (stale „account-screen cases”)**: fixed in 7166899a. The comment of `forms` in `tests/view/login-card-focus.test.mjs` now reads „as `forms` of tests/view/page-setup.mjs reads them for the cases of the page”. Check: `npm test -- tests/view/login-card-focus.test.mjs` exit 0, 6 pass.
6. **Minor 4 (*Decision* and *Where in code* of the coding rule)**: fixed in 633c8b0d.
   - *Decision* now reads `none`. Under `product-guidelines/template.md`, such a rule carries its reason in one sentence: „Powód: gdy ten sam kod stoi w kilku plikach poleceń, poprawka w jednej kopii musi trafiać do pozostałych osobno.” The source of the reason is the task's problem statement (`task.md:25`, „poprawka w jednej kopii musiała już trafić do pozostałych osobno”).
   - D-430 and D-436 now stand only beside „te same zdania … tymi samymi kodami”, the part they bind.
   - *Where in code* gained `src/server/operator-command.ts`.
   - Check: foundation check 0 errors.
7. **Minor 5 (D-83 says more than its settlement)**: fixed in 915f14a0. The sentence now reads „… is a Node test named `*.test.mjs`, because the mutation tests of the simulation (D-94) see no Python test; …”. That is Settlements row 1's reason, and `guidelines/testing.md:384-386` gives the same one. No line `decision: D-83` exists, so no test quotation broke. The invariant `node-test-selection`, which derives from D-83, is unaffected. Check: foundation check 0 errors.
8. **Minor 6 (double space)**: fixed in acf19245 („nie przyjmuje (reguła …”).
9. **Minor 7 (a decision's half under „Reguły, których nie mówi decyzja”)**: fixed in acf19245. The pointer „Miejsce ramki kroku … określa D-536, a resztę D-501, D-482, D-525 i D-529.” is now its own paragraph, after the paragraph of the exemplar and before the lead-in. The bullet under the lead-in keeps only „Strefę do zostawienia wolną, taką jak pas przypięty do dołu okna, ekran przekazuje kroku, nie przesuwa go. Powód: miejsce jest jedno dla wszystkich ekranów.” Check: `wc -c` 174073; instruction check 0/0; foundation check 0 errors.
10. **Minor 8 (D-536 rationale omits the mockup)**: fixed in 915f14a0. The rationale now quotes the two code comments of `react-tutorial-step.tsx`, word for word as the code holds them, joined across lines:
    - the comment at `GAP`/`EDGE`: „… as the mockup places its step (`samouczek.html`, `showPop`): the steps `--space-m` and `--space-s` of the spacing scale”;
    - the comment at the scroll: „… as the mockup scrolls the element to the middle of the window (`samouczek.html`, `scrollIntoView({ block: 'center' })`)”.

    What stays `unknown` is only why the phone layout sticks the frame to the bottom of the window before it stands above its element. Check: foundation check 0 errors.
11. **Minor 9 (`account-backup.ts:21-22`)**: fixed in d3a4748a. The comment now reads „as the other commands of the operator do through operator-command.ts (D-112, D-436)”.
12. **Minor 10 (unused exports)**: fixed in d3a4748a. `exitDatabaseFailure`, `exitUsage` and `exitNoDatabase` are no longer exported; `exitNoAccount` stays exported, since three commands import it. Check: `node node_modules/typescript-compiler/bin/tsc -p tsconfig.server.json --noEmit` exit 0.
13. **Minor 11 (`operator-command.ts:42`)**: fixed in d3a4748a. I removed the comment: the name, the return type and the `never` of `stop` give the contract, and the reason at the address (D-99) stays at its line.
14. **Minor 12 (`account-routes.ts:68-70`)**: fixed in d3a4748a, in the reviewer's words: „as the confirmation routes report it; the password reset's sending produces it too and ignores it.”
15. **Minor 13 (`account-routes.ts:107-109`)**: fixed in d3a4748a: „It stands before the session check, so a request with a field gets 400 whatever its session.”

Checks of the server group, after d3a4748a, each `npm test -- <file>` exit 0:

| File | Passed |
|---|---|
| `tests/account-backup.test.mjs` | 12 |
| `tests/account-owner.test.mjs` | 15 |
| `tests/account-storage.test.mjs` | 98 |
| `tests/account-api.test.mjs` | 41 |
| `tests/transport.test.mjs` | 13 |

ESLint and Prettier on the three files: clean.

## Checks run on the last head

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | `0 error, 0 warn, 134 info` |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK, 41 s |

The foundation check was also run after each foundation or test-line group: after 633c8b0d's edit, after 7166899a's edit, after 915f14a0's edit and after acf19245's edit, each time 0 errors.

Not run, as the handoff and D-77 give: `npm test` without an argument and the whole of `tests/invariants`. The orchestrator owns every full run. No check ran longer than 15 minutes.

## Own-work check

- Requirement most likely unmet: that the repeatability test sees state that differs between processes again, and still runs in the sandbox of StrykerJS.
- Check: the probe of a per-process salt in `mixSeed`, and the Stryker run restricted to this file.
- Result: the new test fails on the salt for the expected reason („differ at step 3 (send)”), the old test passes on it, and Stryker's initial run succeeds in the sandbox.
- A second unmet requirement I checked: that finding 2's rule no longer binds `account-backup.ts`. Its body now opens with „Nowe polecenie”, as do its *Good* and *Bad*.

## Foundation entries written or changed

| Entry | Mark | Meaning (English) | Meaning (task language) |
|---|---|---|---|
| D-83, binding sentence | row 1 | A test of the built game is a Node test because the mutation tests of the simulation see no Python test. | Test zbudowanej gry jest testem Node, bo testy mutacyjne symulacji nie widzą testów w Pythonie. |
| D-536, *Rationale* | the cycle's (the entry was already the cycle's; only its rationale changed, quoting a source) | The distances and the scroll of a step follow the mockup, as the code comments say. | Odległości i przewinięcie kroku idą za makietą, jak mówią komentarze w kodzie. |
| Coding rule „A command of the operator on the server” | row 2 | A new operator's command takes from the shared module what it gives instead of copying it. | Nowe polecenie operatora bierze ze wspólnego modułu to, co ten moduł daje, zamiast to kopiować. |

D-83's sentence keeps its *Rejected*: only the reason clause changed, and the ways weighed stay as they were.

## Reach beyond the dispatch

- `task.md`, lines 25, 36 and 125-133: the source of the reason of the coding rule, and the rows the rules record.
- D-430 and D-436, headings and first sentences: to check what each binds before pointing to them.
- `foundations/invariants.md`, entries `node-test-selection` and `map-run-repeatability`: what D-83 and the repeatability test reach.
- Stryker's tap-runner (`node_modules/@stryker-mutator/tap-runner/dist/src/tap-test-runner.js`, `setup/hook.cjs`) and instrumenter (`util/syntax-helpers.js`): to see whether a child process breaks the coverage file or misses the active mutant.
- `reports/executor-7-report.md`, `reports/executor-10-report.md`, `reports/executor-28-report.md` and `reports/review-26-report.md`: for the tests of Minor 2, the files that replaced account-screen, the mockup comments and the words of Minors 12-13.

## Working copies

All stood under `.runs/fix-whole/` of the task's worktree:
- the probe copy `.runs/fix-whole/probe`;
- the Stryker configuration copy `.runs/fix-whole/stryker.config.json`;
- its report `.runs/fix-whole/stryker/`;
- the logs of the runs.

I removed the whole directory before returning. Stryker's own sandbox, `.stryker-tmp`, was cleaned by Stryker itself and is gone. The untracked `.runs-npm.log` at the worktree root was there at the start and is not mine.

## Other places that state what changed

- The repeatability test now starts a process. I searched for the lists of tests that start processes (`memory-limit\.test\.mjs`, `threads\.test\.mjs`, `child_process|spawnSync`) over the files git lists. Only `guidelines/testing.md:404` and `:416` state such a list, and I changed both.
- D-83's reason: I searched for `decision: D-83` and for the old clause „mutation tests of the simulation (D-94) see”. The only hit was D-83 itself. `guidelines/testing.md:384-386` already gives the new reason.
- The coding rule now binds a new command: I searched for `operator-command`. The only hits are the code imports and the rule itself, so no other place states the rule.
- Stale comments: I searched for `account-block\.ts does`, `has always answered`, `password reset's sending reads` and `account-screen cases`. No hits are left.
- The D-206 line moved: no file states where it stands.
- The quotation in the D-536 rationale: the code comments it quotes are unchanged.
- Code taken over: none. The second process reuses `clone` and `drive` through `toString` and does not copy them.

## Defects left uncorrected

- `tests/view/login-card-focus.test.mjs:105-122`: `forms` is a near copy of `forms` in `tests/view/page-setup.mjs:258`. The copy has drifted: it lacks `labels` and reads `section.children` where page-setup uses `childrenOf`. I kept the change to the comment, as Minor 3 asks.
- `tests/balance/campaign.test.mjs:2` and `:362` import `spawnSync` and start a process. `guidelines/testing.md:404` does not leave it out of `unit test`, and `:416` does not list it among the integration tests.

## Unread material

- `.runs/task-cycles/testy-karty-i-python/reports/review-whole-report.md`: not read, since the findings file was enough for every finding.
- `guidelines/testing.md`: I read lines 280-330 and 370-429, not the whole file.
- `guidelines/styleguide-browser-view.md`: I read lines 1405-1420 and 1520-1540, not the whole file.
- `.the-way/product-guidelines/template.md`: I read lines 60-140.
- `product-guidelines/coding/template.md` and the step files beside the `maintain-coding-guidelines` skill (`settle.md`, `task_document.md` and the others): not read. Those files serve a task's refinement, not the edit of one rule's fields.
- The decision skill's way of working:
  - its step 1 asks for the examples of decisions; WAY-03 of the-way's log was not read;
  - the index script of "Reading the foundation" (`decision_index.py`) was not run;
  - the search of the foundation was made by `grep` for D-83 and D-536 references only.

## Searches not found or unclear

- The handoff names `reports/review-26b-report.md` as the source of Minors 12-13. That report holds „Minor: none”; the two findings stand in `reports/review-26-report.md`, items 2 and 3.

## Choices

- Minor 1: I chose `spawnSync` with `-e` and passed the steps on standard input. I rejected a `Worker` with `eval: true`, which shares the process and so would not see process-wide state such as the pid or the start time. I also rejected passing the steps in an environment variable or an argument, since Windows limits both to 32767 characters. Cost if wrong: about 0.2 s more per run, and a 120 s limit on the child.
- Finding 2: I limited the rule to a new command and wrote no sentence naming what `account-backup` takes. A sentence naming one file would list state, which `product-guidelines/template.md` keeps out of a rule. Cost if wrong: a reader of `account-backup.ts` learns why it keeps its own `stop` only from its code.
- Minor 10: I removed `export` rather than make `account-backup.ts` import the constants, since the backup returns codes from `run()` after its `finally` and keeps its own sentences.
