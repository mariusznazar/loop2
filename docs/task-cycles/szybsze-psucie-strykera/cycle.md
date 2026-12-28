# Cycle record — loop2: szybsze sprawdzanie testów przez celowe psucie kodu (Stryker)

- Task source: the task's note in the author's backlog, updated 2026-12-27, Status: ready for cycle
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, e93e1c49d1d2ca86687d5684843b6314ec2add8c
- Task branch: task/szybsze-psucie-strykera
- Status: request open

## Two questions at start

- Trust boundary: no — the change touches the tests of the simulation, the configuration and a runner add-on of the mutation tool and guidelines; none of these files is a trust boundary of the part map
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task settles what the first run keeps (set of test files, coverage record, order of tests per mutant), the number of processes (`concurrency`), the split by version, the guard test and the limit of one mutant; the trial named in the task's Context shows the one way Stryker 10.0.0 offers (a subclass of its TAP runner), no new library is needed
- Reserved choice: none
- Execution route and reason: one author without a plan — a runner add-on with its test, a split of one test file, one guard test, guideline text and one decision sentence fit one agent
- Author: the-way-author, class `strongest` (claude-opus-5-6 asked for) — the add-on changes the internals of the runner of Stryker under an equivalence requirement, which needs design
- Strongest class: session 1877336a-0da5-40a5-be6b-f2f4c563d715: asked opus, the probe's agent worked on claude-opus-5-6; fixed claude-opus-5-6
- Plan: none on the one-author route
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on claude-opus-5-6; range e93e1c49..902fb55f; `PASS 902fb55f`, `reports/review-whole-report.md`; 19 files, author report lists added and removed lines; covers every item of To do, the acceptance criteria and the three settlement rows
- Review rounds:
  - findings `reports/review-whole-findings.md`: one Minor within the task, fixed alone by the one author in 902fb55f..8e5230b5; review of the fix `reports/review-fix-report.md`, PASS with one new Minor, left unfixed
  - review `reports/review-return-report.md`, PASS: the return step, 8e5230b5..6bb1ac9c
- Weakest-point checks: author: the order of the tests on a mutant stays; a test compares a whole run with the runner of the package, seen failing when results are put together in the order of ending (`reports/author-report.md`, Own-work check)

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-28 02:45 | step 4 | orchestrator | `remove_merged_worktrees.py --apply --target main`, exit 0 | — | removed the directory of programy-obozowe; three kept for a human |
| 2026-12-28 02:48 | model probe 1 | the-way-stage, claude-opus-5-6 | answer `ready` | — | opus fixed as strongest |
| 2026-12-28 02:50 | author | the-way-author, claude-opus-5-6 | `reports/author-handoff.md` | `reports/author-report.md` | dispatched |
| 2026-12-28 06:30 | author return | the-way-author, claude-opus-5-6 | — | `reports/author-report.md` | done, commits a2df1f73 2089d44e 902fb55f; unread: template tails, judged by the whole-change review; `src/browser/AGENTS.md` bears on nothing changed |
| 2026-12-28 06:30 | stopped runs | author | — | `reports/author-report.md` | old `program-check.ts:143-183` run stopped at 30 min, then repeated whole (24:04); new `carried-save.ts` run of 83 mutants stopped at 30 min, split, `carriedSave` left out: not run |
| 2026-12-28 06:35 | review of the whole change | the-way-stage, claude-opus-5-6 | `reports/review-whole-handoff.md` | `reports/review-whole-report.md` | dispatched |
| 2026-12-28 07:05 | review of the whole change | the-way-stage, claude-opus-5-6 | — | `reports/review-whole-report.md` | PASS 902fb55f; 1 Minor within the task, 1 out of scope; long check: its StrykerJS run 22 min 34 s |
| 2026-12-28 07:06 | fix of the Minor finding | the one author resumed, claude-opus-5-6 | `reports/fix-handoff.md`, `reports/review-whole-findings.md` | `reports/fix-report.md` | dispatched |
| 2026-12-28 07:14 | fix return | the one author, claude-opus-5-6 | — | `reports/fix-report.md` | 8e5230b5; its first four runs of the runner test ran outside the queue; unread review report bears on nothing, the findings file held the finding |
| 2026-12-28 07:18 | review of the fix | the same reviewer | `reports/review-fix-handoff.md` | `reports/review-fix-report.md` | PASS 8e5230b5; 1 new Minor, not fixed, goes to the request |
| 2026-12-28 07:19 | return step | the one author resumed | `reports/return-handoff.md` | `reports/return-report.md` | dispatched |
| 2026-12-28 07:25 | return step return | the one author, claude-opus-5-6 | — | `reports/return-report.md` | 6bb1ac9c: new fact stryker-mutant-first-failure, D-94 Based on; D-73, D-206, D-413, D-950 read with lines cut: carried to the reviewer of the step (the whole-change reviewer had read D-73, D-206, D-950 whole) |
| 2026-12-28 07:26 | review of the return step | the-way-stage, claude-opus-5-6 | `reports/review-return-handoff.md` | `reports/review-return-report.md` | dispatched |
| 2026-12-28 07:28 | review of the return step | the-way-stage, claude-opus-5-6 | — | `reports/review-return-report.md` | PASS 6bb1ac9c, no findings |
| 2026-12-28 07:35 | request | orchestrator, claude-sonnet-5-6 | — | `request.md` | draft request https://github.com/mariusznazar/loop2/pull/282; target branch not moved, no merge; no renumbering |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Which versions the field test is split into (task names 26–33, state of 2026-12-27) | every older version on `main` at the start: 26–34, since the saved version is 35 | task Context: "cykl bierze ją z `main` w chwili startu"; `saved-game.ts` on e93e1c49 | the list 26–33 of the task text | version 34 loses its check | author |
| Q2 | Is the comparison of 90 mutants enough, or must all 676 of `carried-save.ts` be compared (acceptance criterion 1; author report, point 1) | keep the 90 and state in the request that the criterion is met in part | advisor session of the day, for the owner, not confirmed by the owner: a cheaper way (new tests on the whole file, old on the survivors) only if both take at most about 2 hours; estimate from the measured rate and share of survivors: about 2 hours for each side on survivors alone | comparing the whole file, both sides or new first | a mutant of another function that the new setup no longer detects stays unseen until a later run of the tool | request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | — | — |
| code and tests | e93e1c49..8e5230b5 | the one author | PASS |
| foundation of the return step | 8e5230b5..6bb1ac9c | the one author | PASS |
| agent reports | reports/ | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| final gate: the CI run on the request's last head | CI | no local time of it; its result stands in *Checks* of the request's description | — |
| `node scripts/test-node-file.mjs tests/mutation-test-runner.test.mjs` | author, 8e5230b5, Windows | exit 0, 3 pass | — |
| `node --test --test-concurrency=2 tests/sim/carried-fields*.test.mjs` | author, 902fb55f, Windows | exit 0, 12 pass | — |
| `python -B -m unittest discover -s tests/quality` (two patterns) | author, 8e5230b5, Windows | exit 0 | — |
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator, 6bb1ac9c | exit 0, 0 errors, no listed line | — |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewer of the return step, 6bb1ac9c | exit 0, 0 errors | — |
| `stryker.js run --mutate <range>`, old and new setup, 90 mutants | author, e93e1c49 and 2089d44e | same status for all; runs of 22:43 to 24:13 | 618 mutants of carried-save.ts not compared |
| `stryker.js run --mutate` on `openedMaps`, `carriedSave` | reviewer of the whole change, 902fb55f | exit 0, 22 min 34 s, 47 killed, 2 survived | new setup only |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | exit 0, `tag: foundation-review/2026-11-13`, `merges: 165`, `threshold: 60`, `reminder: yes`; an open line of the review stands in the backlog, so no reminder is written | — |
| full gate on this computer | — | not run | CI is the final gate |

## Return step

- Foundation compared with code: D-94, D-73, D-206, D-413, D-950, invariants mutation-test-selection and saved-game-reader, the facts stryker-*, the part map of build-tools; D-94 *Based on* corrected
- Decisions written or changed: D-94
- Invariants written or changed: none
- Environment facts: stryker-mutant-first-failure
- Glossary terms: none
- Part-map changes: build-tools, one file
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1: D-94; 2: `stryker.config.json`; 3: `guidelines/coding-saved-game.md`


## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/282, draft until the record is committed
- Description: `request.md`; form check exit 0, private paths check exit 0, 1 run each
- Writes to the task's line in the backlog: none yet
- Directories of earlier tasks kept:
  - piec-rzemieslnika, task/piec-rzemieslnika: uncommitted changes; commits not on origin; branch not merged
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task, which goes only with the directory that holds it
- Working copies left: `none`
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/author-report.md: The handoff asks for "the whole functions of `carried-save.ts` the field test holds" without naming them, and the field test reaches nearly every function of the file; the choice is named under the first point of the evidence.
  - reports/fix-report.md: Search of tracked files for "już uruchomion" and "run to their end": no other place states the dropped wait.
  - reports/review-whole-report.md: The task asks for "whole functions of `carried-save.ts`" and does not say which.
  - reports/review-whole-report.md: The mutation report names the killing test by a number, which I did not match to its file.
