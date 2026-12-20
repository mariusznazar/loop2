PASS acf19245d2650663324b923718b6e080dd9b3afa

# Review of the fix of the whole-change review — range 1f546bc5..acf19245

Variant: the fix of earlier findings (`.the-way/task-cycle/review/fix.md`). `git rev-parse HEAD` = acf19245d2650663324b923718b6e080dd9b3afa, the head given. `.the-way` at fad4c659, the commit the gitlink records. Seven commits, 10 files, +80/-26; `task.md` untouched.

Blocking: 0. Minor: 1 (new, in the fix diff). Out of scope: 0 findings, 2 lines under Declined to judge.

## Each finding of the findings file

| # | Finding | Verdict | Evidence |
|---|---|---|---|
| B1 | dead path `guidelines/testing.md:416` | fixed | `:416` now `tests/invariants/test_simulation_isolation.py`; `check_instructions.py` on the head: `0 error, 0 warn, 134 info`, exit 0. |
| B2 | coding rule wider than Settlements row 2 | fixed | `guidelines/coding.md:357` body opens „Nowe polecenie, które operator uruchamia na serwerze i które zmienia albo kopiuje bazę kont”. Row 2 says „Nowe polecenie operatora na serwerze”, so the rule is no wider than the row: it is the same or narrower, since it covers only a command that changes or copies the database. *Good*/*Bad* already speak of a new command. `account-backup.ts` is no longer bound. |
| M1 | repeatability not across two processes | fixed | The first test now gets its second run from `spawnSync(process.execPath, ["--input-type=module", "-e", program])`. The program is made from `clone`/`drive` by `toString`, the steps go in on stdin, and no file is written. My probe used a copy of `dist/` under `.runs/review-whole-2/probe`, with `mixSeed` salted per process. With the `process.pid & 0xff` salt, the new first test failed 3/3 („the two simulations differ at step 3 (send)”) while the head-before-fix test passed 3/3. With a module-level `Date.now()` salt, the new first test failed 3/3. The old test missed the salt in 2/3 runs; its one failure was the control (test 3), which fails by chance. Unsalted, both pass 3/3. StrykerJS run on a copy of the config restricted to this file and to `src/browser/sim/random.ts`: exit 0, „Initial test run succeeded”, 12 killed, 0 survived, 3 no coverage, 0 errors, in 10 s. So the test runs in Stryker's sandbox, where `import.meta.url` resolves into the sandbox's built `dist/`. |
| M2 | D-206 line on helper | fixed | `tests/view/page-saved-game.test.mjs:117` lost the line. It now stands in both tests that use `markedSubmission` (`:985`, `:1100`; the helper is used at `:1025`, `:1151`). Foundation check 0 errors, so the quotation is valid. |
| M3 | stale „account-screen cases” | fixed | `tests/view/login-card-focus.test.mjs:101-103` names `forms` of `tests/view/page-setup.mjs`. |
| M4 | *Decision* / *Where in code* of the coding rule | fixed | *Decision* is `none`. The reason sentence („Powód: …”) is drawn from the task's problem statement, as `.the-way/product-guidelines/template.md:79-92` allows. D-430 and D-436 now stand at „te same zdania … tymi samymi kodami”. `src/server/operator-command.ts` is in *Where in code* (`coding.md:469`). |
| M5 | D-83 says more than its settlement | fixed | The sentence now ends „because the mutation tests of the simulation (D-94) see no Python test”, which is the reason Settlements row 1 gives. Row 1's content (Node for tests of the built game, Python for files, configuration, git, processes, containers and D-393) is kept unchanged. |
| M6 | double space | fixed | `styleguide-browser-view.md:1414` „nie przyjmuje (reguła …”. |
| M7 | decision's half under „Reguły, których nie mówi decyzja” | fixed | The pointer to D-536 is its own paragraph at `:1528`, before the lead-in at `:1530`. The bullet at `:1533` keeps only the zone rule. File size 174073 bytes, under the cap of 174079. |
| M8 | D-536 rationale omits the mockup | fixed | The rationale quotes `react-tutorial-step.tsx:55-56` and `:215-216` word for word (I checked against the code). Only the phone layout's sticking stays `unknown`. |
| M9 | `account-backup.ts:21-22` | fixed | „as the other commands of the operator do through operator-command.ts”: true, since `changeAccountDatabase` opens the existing database. |
| M10 | unused exports | fixed | `exitDatabaseFailure`, `exitUsage` and `exitNoDatabase` are module-private. Grep shows no importer of them; tsc exit 0; ESLint clean. |
| M11 | what-comment at `readArguments` | fixed | Comment removed. |
| M12 | `account-routes.ts:68-70` | fixed | „the password reset's sending produces it too and ignores it” agrees with `sendLinkMessage`'s return type (`:369`). |
| M13 | `account-routes.ts:107-109` | fixed | „so a request with a field gets 400 whatever its session”: the reason, not history. |

Nothing was contested.

## New findings in the fix diff

### Minor

1. `guidelines/coding.md:360` (and *Good* at `:354`), against `src/server/operator-command.ts:17-20` after d3a4748a. The rule says the module gives „zatrzymanie z kodem wyjścia (`stop()` i stałe kodów)”: the code constants, in the plural. *Good* has a new command end „stałymi kodów wyjścia z `src/server/operator-command.ts`”. Since d3a4748a (Minor 10), the module exports only `exitNoAccount`, and codes 1, 2 and 3 are private.
   - For a new command that changes one account, the rule still holds: it gets 2 and 3 through `readArguments`/`changeAccountDatabase` and takes `exitNoAccount` itself.
   - A new command that copies the database, which the body also covers, finds none of the constants it needs. It can reach them only through the rule's own clause „dopisz ją do modułu”.
   - No wrong code follows: an import fails at tsc, and the rule names the way out. That makes it Minor, not blocking (WAY-420 applies; graded by its consequence).
   - Possible wording: „`stop()` i stała `exitNoAccount`; kod, którego moduł nie eksportuje, dopisz do modułu”.

No new Critical or Important finding. Two checks found no code that passes a test without meeting its requirement:
- the second process runs the same `drive`, not a copy;
- the expected value is the first run's records, not a constant.

## Declined to judge

- `tests/view/login-card-focus.test.mjs:105-122` `forms` drifting from `tests/view/page-setup.mjs` `forms`: raised by the fixer and outside the findings file. Minor 3 asked only for the comment.
- `tests/balance/campaign.test.mjs` starts a process but is not in the lists at `guidelines/testing.md:404`/`:416`: a defect from before the fix, outside the findings file and the fix diff.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, `0 error, 0 warn, 134 info` |
| `npm test -- tests/sim/map-run-repeatability.test.mjs` | exit 0, 3 pass |
| `npm test -- tests/view/page-saved-game.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/view/login-card-focus.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/account-backup.test.mjs` | exit 0, 12 pass |
| `npm test -- tests/account-owner.test.mjs` | exit 0, 15 pass |
| `npm test -- tests/account-api.test.mjs` | exit 0, 41 pass |
| `node node_modules/typescript-compiler/bin/tsc -p tsconfig.server.json --noEmit` | exit 0 |
| `npx eslint` on the 6 changed code/test files | exit 0 |
| `npx prettier --check` on the same files | exit 0 |
| probe: per-process salts in `mixSeed` (pid; module-level `Date.now()`), new vs old test, 3 runs each, plus unsalted control | the new first test failed under both salts in 6/6 runs; the old test missed them in 5/6; the control passed |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/review-whole-2/stryker.config.json` (only this test file, mutate `src/browser/sim/random.ts`) | exit 0; initial run succeeded; 12 killed, 0 survived, 3 no coverage, 0 errors; 10 s |
| `wc -c guidelines/styleguide-browser-view.md` | 174073 (cap 174079) |
| Greps for the old wordings („account-block.ts does”, „has always answered”, „password reset's sending reads”, „account-screen cases”, D-83's old clause, „one after the other in one process”, „two separate processes”, the double space) | no hits outside `.runs`/`node_modules`/`dist`/`.the-way`; a positive control on the new wordings hit both files |

Not run, as the handoff and D-77 give: `npm test` without an argument and the whole of `tests/invariants`. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.runs/task-cycles/testy-karty-i-python/task.md`, *Settlements to record* (rows 1-3): to judge B2, M5 and the keeping of row 1.
- `foundations/invariants.md` `map-run-repeatability`: what the repeatability test stands for.
- `.the-way/product-guidelines/template.md:68-92`: the *Decision* `none` form, for M4.
- `stryker.config.json`: the sandbox's build and ignore patterns, for M1.
- `src/browser/view/controls/react-tutorial-step.tsx` comments at `:54-59`, `:214-219`: the quotation of M8.
- `tests/sim/purity.test.mjs`, `tests/quality/test_mutation_test_selection.py` (grep): whether any test forbids a process in `tests/sim`. None does.

## Working copies

All stood under `.runs/review-whole-2/` of the task's worktree:
- the probe copy `probe/` (dist, package.json, the test, the old test, two fixtures);
- `stryker.config.json` and its report and log;
- the logs of the test runs.

I removed the whole directory. Stryker cleaned its `.stryker-tmp` itself; it is gone. `npm test` rebuilt `dist/`, which is the product's own output. `git status` shows only the untracked `.runs-npm.log` that was there at the start.

## Unread material

- `reports/review-whole-report.md`: not read; the findings file carried every finding.
- `guidelines/coding.md`: read `:340-369` and `:460-475` only.
- `guidelines/testing.md`: read the changed lines `:404`, `:416` only.
- `guidelines/styleguide-browser-view.md`: read `:1411-1414` and `:1500-1537` only.
- D-83 and D-536: read the changed paragraphs in the diff, not the entries whole.
- `task.md`: read *Settlements to record* only.

## Searches not found or unclear

- A grep of `foundations/decisions.md` for the whole D-206 sentence found 0 hits, because the entry wraps across lines. A shorter fragment found it at `:3968`, and the foundation check (0 errors) validates the quotation.
