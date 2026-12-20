# Findings of the review of the whole change (range b6e03ef6..1f546bc5), in the reviewer's words: 2 blocking, then the 13 Minor findings within the task (all to be fixed, WAY-161)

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
