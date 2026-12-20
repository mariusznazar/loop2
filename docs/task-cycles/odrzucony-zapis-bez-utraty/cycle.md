# Cycle record — loop2: zapis gry, którego gra nie przyjęła, nie przepada bez kopii

- Task source: the task note in the author's backlog (frozen copy `task.md`, updated 2026-12-20)
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`
- Target branch and base: main, `04a71844881938e9d3d9ec9225d0668b1b4f8c17`
- Task branch: task/odrzucony-zapis-bez-utraty
- Status: running

## Two questions at start

- Trust boundary: yes — the load of a saved game (`src/browser/sim/saved-game.ts`, `previous-programs.ts`, `account-api.ts`) and the server's save route (`src/server/database.ts`) take in data from the network; every code review is told so and checks crafted input.
- Irreversible operation: no — the change adds no operation that cannot be undone; the deploy of the change is a separate human step.

## Spec and execution route

- Open design choice at start: none — the wire form of the marker (name and value in the body of `PUT /api/saved-game`) is a choice of how to make what the task settles (row 5), entered in the questions table; every other item is settled by the task's questions 1-6.
- Reserved choice: none
- Execution route and reason: planned slices — the change spans the server, the browser client, the simulation (about 15 places), the load, shared checking functions, 5 test files, the testing and saved-game guidelines and 8 foundation entries; one agent cannot hold it.
- Author: none (planned route)
- Strongest class: session 51962370: probe 1 asked for opus, the row gave claude-opus-5-5 (same family); model fixed: claude-opus-5-5
- Plan: 19 slices + 12 rows of Foundation entries (rows 11-12 owned by slices 9 and 2); size report exit 0, every slice fits (slices 3,4,6,15,16,17 by ranges); plan reviewed by the orchestrator for coverage of To do 1-10 and settlement rows 1-9, go-ahead provisional; Choices 1-13 copied to the questions table
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: fresh reviewer (opus-5-5) by `review-change`, range `04a71844..77afec05` (68 files, +5700/-4222), `reports/review-whole-report.md`: FAIL (3 Important: I-1 slice none, view of a rank above prices; I-2 Slice 2, instruction-file warnings; I-3 plan row 7, D-206 broader than the server; 17 Minor); fix `c064d74a` (the resumed agent of Slice 5, opus); review of the fix `reports/review-whole-fix-report.md` PASS `c064d74a` (M-1 partly, M-4, M-16 answered not changed, accepted); every task item To do 1-10 and settlement rows 1-9 covered
- Review rounds:
  - findings `reports/slice-2-fix-findings.md`, contradiction yes: Slice 2, review `reports/review-slice-2-report.md` FAIL 776c0599 (I1-I3; I2 and I3 contradict the new coding rule); fix aaa847dd; review of the fix `reports/review-slice-2-fix-report.md` FAIL aaa847dd (N1: a table row names a test file); N1 closed by the human's decision (advisor of the day on behalf of the author, 2026-12-20) in commit 3c4237df
  - findings `reports/slice-5-fix-findings.md`, contradiction yes: Slice 5, review `reports/review-slice-5-report.md` FAIL 80da033a (I-1..I-4 all contradictions); fix 8762a7c8; review of the fix `reports/review-slice-5-fix-report.md` FAIL 8762a7c8 (N-1: a loaded program with a condition off today's range throws at an edit); N-1 closed by the human's decision (advisor of the day on behalf of the author, 2026-12-20, "1a, 2a"): Slice 5a 757aaa0f, fix bfd0667b and 26da8612
  - findings `reports/review-slice-5-fix3-report.md`, contradiction yes: Slice 5, review of the range of N-1 FAIL 26da8612 (F-1: D-376 does not carry the human's decision); closed by the orchestrator within the scope of the human's decision in 3c1e57ef, without a further review (the review of the whole change covers it)
  - findings `reports/slice-17-fix-findings.md`, contradiction yes: Slice 17, review `reports/review-slice-17-report.md` FAIL a1d1e44e (I-1: the mark lost after a save answered no session; contradicts D-206 and row 5); fix 4fef4e57; review of the fix `reports/review-slice-17-fix-report.md` PASS
  - findings `reports/whole-fix-findings.md`, contradiction yes: the whole change, review `reports/review-whole-report.md` FAIL 77afec05 (I-1 contradicts D-386 and row 2; I-3 contradicts D-399 and D-210); fix c064d74a; review of the fix `reports/review-whole-fix-report.md` PASS
  - review `reports/review-slice-14-report.md`, PASS: Slice 14, 3cc99126
  - review `reports/review-slice-15-report.md`, PASS: Slice 15, 48fe1e45
  - review `reports/review-slice-16-report.md`, PASS: Slice 16, e1fba4b3
  - review `reports/review-slice-18-report.md`, PASS: Slice 18, a6f5a050
  - review `reports/review-slice-19-report.md`, PASS: Slice 19, 77afec05
  - review `reports/review-return-report.md`, PASS: the return step, 22c5089b
- Weakest-point checks: each executor's own-work check stands in its report (`reports/executor-<n>-report.md`); the weakest points the reviews found: the rule of size of `programs.ts` (Slice 5 fix, resolved by Slice 5a), the loss of the mark at a no-session save (Slice 17), a rank above prices throwing on the screen Postać (whole review)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 04a71844 | the-way-stage, opus (opus-5-5) | n/a | 872fcaaf | report `reports/foundation-report.md` | judged by the whole-change review |
| 1 | 872fcaaf | same: sonnet (sonnet-5-5) | none | 9428641d | ok | judged by the whole-change review |
| 2 | 9428641d | same: sonnet (sonnet-5-5) | trust boundary | aaa847dd | ok | review FAIL, fix, review of fix FAIL N1, decided by the human |
| 3 | 3c4237df | same: sonnet (sonnet-5-5) | none | 695f0bda | ok; report moved from the main checkout into the record | judged by the whole-change review |
| 4 | 695f0bda | cheaper: haiku (haiku-5-5) | none | fc048385 | ok | judged by the whole-change review |
| 5 | fc048385 | strongest: opus (opus-5-5) | trust boundary | 3c1e57ef | ok | review FAIL, fixes, N-1 decided by the human, F-1 closed by the orchestrator |
| 5a | bfd0667b | same: sonnet (sonnet-5-5) | trust boundary | 757aaa0f | ok | reviewed with the range of N-1 |
| 6 | 3c1e57ef | same: sonnet (sonnet-5-5) | none | 6abb6523 | ok | judged by the whole-change review |
| 7 | 6abb6523 | cheaper: haiku (haiku-5-5) | none | dc209dc6 | ok; a mis-edit in the main checkout restored by the executor | judged by the whole-change review |
| 8 | dc209dc6 | cheaper: haiku (haiku-5-5) | none | b76dcd0b | ok | judged by the whole-change review |
| 9 | b76dcd0b | orchestrator measure only | none | none | 1434 lines of code, D-425 unchanged | n/a |
| 10 | b76dcd0b | strongest: opus (opus-5-5) | none | 34090e7c | ok | judged by the whole-change review |
| 11 | 34090e7c | same: sonnet (sonnet-5-5) | none | 5a8f68aa | ok | judged by the whole-change review |
| 12 | 5a8f68aa | cheaper: haiku (haiku-5-5) | none | 5629b0d9 | ok | judged by the whole-change review |
| 13 | 5629b0d9 | cheaper: haiku (haiku-5-5) | none | ece89648 | ok | judged by the whole-change review |
| 14 | ece89648 | cheaper: haiku (haiku-5-5) | trust boundary | 3cc99126 | ok | review PASS |
| 15 | 3cc99126 | cheaper: haiku (haiku-5-5) | trust boundary | 48fe1e45 | ok | review PASS |
| 16 | 48fe1e45 | cheaper: haiku (haiku-5-5) | trust boundary | e1fba4b3 | ok | review PASS |
| 17 | e1fba4b3 | cheaper: haiku (haiku-5-5) | trust boundary | 4fef4e57 | ok | review FAIL I-1, fix, review of the fix PASS |
| 18 | 4fef4e57 | cheaper: haiku (haiku-5-5) | trust boundary | a6f5a050 | ok | review PASS |
| 19 | a6f5a050 | cheaper: haiku (haiku-5-5) | trust boundary | 77afec05 | ok | review PASS |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-20 | start | orchestrator (sonnet 5.5) | /the-way-implement-task, task document | `task.md` | worktree `.runs/worktrees/odrzucony-zapis-bez-utraty` made from main 04a71844; `remove_merged_worktrees.py --apply --target main` exit 0 (removed `wiedza`, none kept for a human); user's constraint: strongest model allowed is opus; before the full gate write it and wait for the start signal of the advisor of the day |
| 2026-12-20 | probe | the-way-stage (asked opus; worked on claude-opus-5-5) | `model probe 1` | n/a | model fixed: claude-opus-5-5 |
| 2026-12-20 | plan | the-way-stage (asked opus) | `reports/planner-handoff.md`, plan-task | `reports/planner-report.md`, `plan.md`, `plan-size.md` | done with concerns; plan accepted; planner report names 6 concerns, all handled in the plan (see Choices 7, 9, 11, 13) |
| 2026-12-20 | foundation entries | the-way-stage, asked opus | `reports/foundation-handoff.md`, make-change + foundation_step | `reports/foundation-report.md` | dispatched |
| 2026-12-20 | foundation entries done | the-way-stage (asked opus) | foundation-handoff | commit 872fcaaf, `reports/foundation-report.md` | done with concerns; 6 expected quote errors owned by slices 7, 14, 15 |
| 2026-12-20 | slice 1 | the-way-stage (asked sonnet) | executor-1-handoff | commit 9428641d | done; no own review (risk none) |
| 2026-12-20 | slice 2 | the-way-stage (asked sonnet) | executor-2-handoff | commit 776c0599, fix aaa847dd | review FAIL (I1-I3, 2 contradictions) -> fix -> review of fix FAIL (N1: row of testing.md names a test file; fix is one row) -> blocking finding remains: blocked_finding.md applies; waiting for the start signal before the gate run |
| 2026-12-20 | slice 2 decision of the human | orchestrator | message of the advisor of the day, on behalf of the author, 2026-12-20: the finding N1 after the second review is decided by the human: the row of `guidelines/testing.md` stays a pair boundary -> invariant with no test file name (task point 9); fix it, record that a human decided it, go on with slice 3; the instruction of the cycle does not forbid a human decision at this point | commit after aaa847dd, the row shortened as the reviewer proposed | the blocking finding is closed by the human's decision, not ruled by the orchestrator; no gate run, no blocked request; go on with slice 3 |
| 2026-12-20 | slices 3-4 | the-way-stage (sonnet, haiku) | executor-3/4-handoff | commits 695f0bda, fc048385 | done; mechanical check passed |
| 2026-12-20 | slice 5 | the-way-stage (opus) | executor-5-handoff | commits 80da033a, fix 8762a7c8 | review FAIL (I-1..I-4, all contradictions) -> fix (rulings of the orchestrator: restore 8 refusals; load-side reading of program conditions; correct D-369 and `nature-energy-range`) -> review of fix FAIL: N-1 (a loaded program with a condition number off today's range/step throws at the first edit of any rule of it: `editProgram` programs.ts:784, `setProgram` game.ts:462-469) -> blocking finding remains; blocked_finding.md applies; waiting for the human's decision or the start signal for the gate. Carried to later slices/return step: `tests/sim/pressure.test.mjs:672` (given to Slice 7 in plan.md), body.ts:45-48 energy regain (Slice 11), N-2 Minor of the guideline list |
| 2026-12-20 | slice 5 decision of the human | orchestrator | cross-session message of the advisor of the day (sent through the session channel, in autonomous mode, on behalf of the author, 2026-12-20): N-1 decided 1a (the editor reads an untouched condition by the same function as the load, no range or step; the number the player enters is still refused by range, D-376 unchanged; the same for `setProgram`; tests as the message gives) and 2a (no gate, no blocked draft; record it; fix; go on with slice 6); N-2 fixed in the same slice | resumed executor 5 | `reports/executor-5-fix2-report.md` | blocking finding closed by the human's decision, not ruled by the orchestrator |
| 2026-12-20 | slice 5 fix 2 blocked on size | the-way-stage (opus) | resumed executor 5 | commit bfd0667b (two tests of N-1 committed failing, N-2 fixed), `reports/executor-5-fix2-report.md` | the decision of the human for N-1 needs about 32 lines in `programs.ts`, 796 now, limit 800: stopped as ordered. Autonomous choice of the orchestrator (not a reserved choice; a part can be split off, so no WAY-365 stop): option a) of the executor — new Slice 5a moves the check of programs out of `programs.ts` first (plan.md), then executor 5 is resumed to make the two tests pass; rejected b) exception in D-425 (file grows without limit), c) higher threshold (every file). Cost if wrong: one more file move to revert |
| 2026-12-20 | slice 5a | the-way-stage (sonnet) | executor-5a-handoff | commit 757aaa0f | done; move of the program check to `program-check.ts` |
| 2026-12-20 | slice 5 close | opus / sonnet | fix3 `26da8612` (N-1 code), review-slice-5-fix3: FAIL F-1 (D-376 does not carry the human's decision) | fix4 `3c1e57ef` (D-376 third paragraph, D-459, tests quote it) | F-1 closed by the orchestrator within the scope of the human's decision on N-1 (no third review round: the whole-change review covers this range); Minor M-1 (match by kind and value, not position), M-2 (`program-check.ts` not named as a trust boundary in the part map) go to the whole-change review |
| 2026-12-20 | slices 6-8 | the-way-stage (sonnet, haiku, haiku) | executor-6/7/8-handoff | commits 6abb6523, dc209dc6, b76dcd0b | done; mechanical check passed; open for the whole-change review: refill-mark cases (6), three chest cases removed (6), three Zawierucha cases classed as the dropped lost-turn agreement (7), `team` lowered-count test does not assert zero remaining uses (7), the kick-with-broken-weapon refusal kept per handoff list (8) |
| 2026-12-20 | slice 9 | orchestrator | measure only | Slice 5's executor measured `saved-game.ts` with the rule of size at 1434 lines of code after its last fix, 800 or more | Foundation entries row 11 is not written and D-425 stays unchanged, as Slice 9's *Goal* gives for 800 or more; no agent dispatched (nothing to change); cost if wrong: none, the number stands in `reports/executor-5-fix3-report.md` |
| 2026-12-20 | slices 10-19 | the-way-stage | executor-10..19-handoff, review-slice-14..19 | commits 34090e7c .. 77afec05 | slices 14-19 each reviewed PASS (17 after one fix: I-1 mark lost after a no-session save); 18 and 19 amended in plan.md for that |
| 2026-12-20 | whole-change review | the-way-stage (opus) | review-whole-handoff | FAIL 77afec05 (I-1 view throws on a rank above prices, I-2 instruction-file warnings, I-3 D-206 broader than the server; 17 Minor) -> fix c064d74a by the resumed agent of Slice 5 (opus) -> review of the fix PASS | M-4 (match of an untouched condition by kind and value) goes to the request for the human |
| 2026-12-20 | return step | the-way-stage (opus) | return-handoff | commit 22c5089b; review PASS (no findings); row 8 / D-425 not written: `saved-game.ts` holds about 1434 lines of code, the task says the exception stays, the reviewer agrees | next: the gate on own system, started 2026-12-20 on the start signal of the advisor of the day, on head 22c5089b |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C1 | plan Choice 1 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C2 | plan Choice 2 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C3 | plan Choice 3 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C4 | plan Choice 4 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C5 | plan Choice 5 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C6 | plan Choice 6 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C7 | plan Choice 7 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C8 | plan Choice 8 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C9 | plan Choice 9 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C10 | plan Choice 10 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C11 | plan Choice 11 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C12 | plan Choice 12 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |
| C13 | plan Choice 13 | see `plan.md` Choices | planner report | see `plan.md` | see `plan.md` | slices |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` | orchestrator | n/a |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| failing list of the base | orchestrator, base 04a71844 is a merge commit whose tree equals that of its merged branch head (`cf29a506`); list taken from `docs/task-cycles/wiedza/cycle.md` (commit 5f4f57d7), *Verification*: gate green on head 48ed059e, exit 0 | none failing | gate on the base not run |

| `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/odrzucony-zapis-bez-utraty/gate_times.md -- npm test` | orchestrator, head 22c5089b, local Windows, started 2026-12-20 09:26 UTC on the start signal of the advisor of the day | exit 0, 1521 s (25 min: a long check; tests/invariants 1320 s, tests/deploy 980 s, tests/quality 220 s, tests/agent_workflow 47 s); includes foundation_check.py and check_instructions.py (0 errors, 0 warnings) | none failed; CI runs on pull_request (`.github/workflows/tests.yml`) and its run on the pushed head is the final gate, its result stands in *Checks* of the request |
| `python -B .the-way/task-cycle/cycle_stages.py` and `cycle_measures.py` with the session of this cycle | orchestrator | exit 0 both; `stages.md` shows every agent worked on the model asked for (opus-5-5, sonnet-5-5, haiku-5-5) | none |

## Return step

- Foundation compared with code: see `reports/return-report.md` (commit 22c5089b, review PASS `reports/review-return-report.md`): D-213, D-386, D-399, D-204, D-206 name the tests that hold their sentences; the testing rule of trust boundaries qualifies the previous save by the accepted first save; no mismatch left
- Decisions written or changed: D-213, D-386, D-399, D-206, D-204, D-376, D-459, D-369, D-50, D-58, D-64, D-120, D-140, D-210, D-401, D-402, D-435 (see the reports of the foundation step, of Slice 5's fixes and of the return step)
- Invariants written or changed: new `over-limit-game-state` (row 3 of Settlements; the task's To do 4 sets it), `previous-save-slot` changed (row 4), `nature-energy-range` qualified (Slice 5 fix, D-386)
- Environment facts: none
- Glossary terms: "previous save" changed
- Part-map changes: `src/browser/sim/document-checks.ts` and `src/browser/sim/program-check.ts` in the trust boundary of the part simulation
- Projected entries written whole or in part: none (an independent task)
- Rows of *Settlements to record* written: rows 1, 7 and 9 in D-213; 2 in D-386; 3 in the new invariant `over-limit-game-state`; 4 in D-399; 5 in D-206; 6 in `guidelines/coding.md`; row 8 not written (the file stays above 800 lines of code; D-425 unchanged, as the task gives)

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/227 draft, to be marked ready after CI
- Description: `request.md` beside this record, written by `task-cycle/skill/request_template.md`; form check last command `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/odrzucony-zapis-bez-utraty/request.md --task .runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`, exit 0, 2 runs; private paths check on it exit 0, 2 runs; the runs of the four checks on the copy are written into *Checks* of the description after the copy is committed
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept: none
- Corrections after the request opened: none
- Process remarks on the-way:
  - executor-10-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-10-report.md: Unclear: the plan says the cases of the blows and of nature energy are left failing for Slice 11. With the steps of this test they pass today: a stick that lost 1000 blows breaks at its first strike (`struck`, `lost < blowLimit` false) and the count goes to 0; nature energy of 150 is cut to the cap of 100 at the first well-fed minute (`regainedNatureEnergy`'s `Math.min`) and no step reckons a negative number from it. The sim-level numbers that do go negative are only `resurrectionAt().usesLeft` and `skillProgress().points`. A negative "blows left" exists only in the view (`src/browser/view/gear-lines.ts:22`, `wearWords`: `limit - wear[item]`) and the uses left of a settlement only in the view (`src/browser/view/end-window-lines.ts:118`), outside this test's reach.
  - executor-10-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-10-report.md: Unclear: the Otulina above the data has no failing case and no slice named for it in the Goal; it passes today.
  - executor-12-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-12-report.md: `src/browser/sim/trip.ts`: the task's *To do* 3 names the line `BALANCE.chestCapacity - pieceCount(chest.pieces)` in `Math.min`; I did not confirm its current form, since it lies outside my *Change*.
  - executor-12-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-12-report.md: `nameAndLeft` / `pieceNumbers` in `gear-lines.ts`: a negative-number defect was read from the code; not confirmed by a run.
  - executor-13-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-13-report.md: None that changed the outcome. The `Math.max` in `sim/game.ts:139` was unclear as to whether the load admits a count above the data: the same question arises for nature energy below zero (see Choices). I did not check the load.
  - executor-14-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-14-report.md: Unclear: whether `writeSavedGame` should throw on a missing `afterRefusedLoad`, as the plan's "checks beside `version`, `basedOn` and `game`" could read. I chose "missing is false, non-boolean is refused" (see concern 1). The orchestrator may prefer a required field.
  - executor-14-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-14-report.md: Not found: any other statement of the move rule outside the foundation (see Other places).
  - executor-15-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-15-report.md: The method's "Every file you change, whole, before you change it" conflicts with a 5991-line test file; I read the named ranges (above). Flagged so the orchestrator sees the gap.
  - executor-15-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-15-report.md: `foundation_check.py` shows 0 errors now; the handoff expected the D-386 and `over-limit-game-state` errors to remain until later slices. Not investigated; the output is as shown.
  - executor-15-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-15-report.md: No other unclear items.
  - executor-17-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-17-fix-report.md: None new. The wording of the fix's accessor name (`marked`) was my choice; the orchestrator said "e.g.", so `marked()` was judged to fit the saver's `revision()` accessor.
  - executor-17-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-17-report.md: "Foundation entries, row 7": the slice says D-206 is what row 7 writes, but the foundation report labels D-206 as row 5, and D-213 as rows 1, 7 and 9. I could not settle which row-7 entry the slice means; the mark itself is stated in D-204 (body) and D-206 (the server's keeping of the previous save), so I quoted D-204, whose binding sentence the foundation check accepts. The orchestrator should confirm the row mapping.
  - executor-17-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-17-report.md: The `decision:` lines of the four cases quote D-204; I did not find a sentence of D-209 or D-208 that states "until one is answered saved" in binding form, so no case cites them for the clearing rule. The clearing rule rests on the slice's Goal, which says it word for word.
  - executor-18-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-18-report.md: The handoff expected the foundation check to report D-399, D-386 and `over-limit-game-state` errors on this base; the run reported `0 errors`. I did not find out why. If the later slices' owners expect those errors to stay until their slices, the orchestrator should check the run against the handoff.
  - executor-18-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-18-report.md: Searched for another tracked file that lists the fields of the kept state: none found (see the search above).
  - executor-19-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-19-report.md: The handoff's "Foundation entries, row 7" text quoted in `tests/view/game-saver.test.mjs` is the same D-206 wording I used for `decision:` lines; I did not confirm verbatim equality by a foundation search beyond the foundation check passing (exit 0).
  - executor-19-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-19-report.md: Whether `whenNotBusy` defers the conflict reload while a save is pending: I did not read `page-game-acts.ts` whole; the conflict case passes, so it does not defer in that case.
  - executor-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-2-report.md: The text of row 12 is not in the handoff; found in `plan.md` line 29.
  - executor-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-2-report.md: The task's To do 6 says "says again": the two phrases were absent in the current comments; I wrote them back in the wording of the pre-`2807feea` text, not copied word for word.
  - executor-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-2-report.md: Choice 4 names `tripList` among the thin forms "built on" the shared functions; no shared `tripList` exists and none was made (choice 2).
  - executor-4-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-4-report.md: The slice's Read names NOT_COUNTS at 5470-5540; the table actually sits at line 4844 (NOT_COUNTS const) per grep, not in the range given. I did not change it; the handoff's range is stale (Slice 3 moved lines).
  - executor-4-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-4-report.md: The version table near line 2811 has bad-number cases ("a version as text" etc.) that are not in CRAFTED; I left them, since the slice names CRAFTED only.
  - executor-4-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-4-report.md: Nothing else not found.
  - executor-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix-report.md: Not found: a gear place that no item of today's data fits, for a case of the place reading of a saved program — every place of `GEAR_PLACES` is fitted.
  - executor-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix-report.md: Unclear: whether "no game minute leaves it higher than both the cap … and the energy it held when the minute began" in `nature-energy-range` is wider than the reviewer's example ("the simulation never raises the energy above the cap, and a state above it from a load reads as full"); the reading "reads as full" is D-386's and Slice 11's, so the invariant states only what the simulation does to the number.
  - executor-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix-report.md: Unclear: `tests/sim/saved-game-spells.test.mjs:873` stops at its „Rozbłysk” case, so whether its later cases of a turn with no action of the creature pass could not be seen without editing a file outside this fix.
  - executor-5-fix2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix2-report.md: Not found: room in `programs.ts` for the decision's code without a move — 4 lines left against about 32 needed.
  - executor-5-fix2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix2-report.md: Unclear: whether a fix may make a move ahead of the threshold when its orchestrator, not the plan, gives the estimate. The method ties it to the plan, so I did not move anything.
  - executor-5-fix3-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix3-report.md: Unclear: whether "warunek, którego edycja nie ruszyła" asks for a match by the rule's place. I matched by the kind and the number or place (see the own-work check).
  - executor-5-fix3-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix3-report.md: Not found: a gear place that no item fits today, so the place half of the edit reading has no case.
  - executor-5-fix4-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix4-report.md: Unclear: whether D-459's place half belongs to this fix. The dispatch names D-376 or D-213, but the WAY-33 search found that D-459 states the place refusal, so I changed it in the same commit.
  - executor-5-fix4-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix4-report.md: Unclear: whether the human, for the pair of examples added to D-459, should be asked now. The decisions' skill lets the cycle propose a pair that the human accepts at the merge, so I added it.
  - executor-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md: Unclear: whether D-213's "agreement of fields of the same document with each other that reads no game data" covers a field relation that encodes a rule of today without reading data — the damage of „Załóż”, the mark of a broken weapon only on a strike, a rank only in a tree the Understanding holds, an earning loop only on a completed map, a report line with a minute. The plan drops „Kontra” for „Odskocz”, which reads only the document's ranks, so I dropped these too; the opposite reading would keep them.
  - executor-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md: Unclear: whether the distance of a move's step (one tile, none at a completion as the move ended) is a rule of today or part of what `stepTo` means; dropped, which makes one case of `tests/sim/saved-game-suppression.test.mjs` fail.
  - executor-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md: Unclear: whether the program check's range and step of a condition's number count among the checks against the data D-213 removes; outside my *Change*, left as it is.
  - executor-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md: Not found: a case for the predispositions of the archetype — today's data cannot hold a skill that is outside the one archetype's predispositions and still an identifier of the data.
  - executor-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-report.md: `tests/sim/pressure.test.mjs` is announced by no slice as left failing, though one of its cases names a refusal this slice drops.
  - executor-7-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-7-report.md: Whether `guidelines/coding-saved-game.md` states a refusal that the change now contradicts: not searched; the file is the saved-game code guideline, outside my *Change*.
  - executor-7-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-7-report.md: Whether a restored refusal guard in another file still passes after the Slice 5 changes: not run by me (other slices' files).
  - executor-7-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-7-report.md: none else.
  - executor-8-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-8-report.md: Whether the broken mark on a kick is restored or gone (the handoff and Slice 5's base report disagree); see the concern above.
  - executor-8-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-8-report.md: Whether the broken mark on a spell turn (`broke: true` on spark or gust) is refused by the same restored rule: the probe shows it is refused today, and I kept the case, but I did not check the reason in the code.
  - executor-8-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-8-report.md: Whether the count-against-list refusal of holders (chest, backpack) is a field agreement under row 9 or a capacity check: I kept the count against the list refused, since its agreement reads no data.
  - executor-whole-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-whole-fix-report.md: Unclear: whether M-16 asks the rule "Odmowa zamiast wyjątku" to stop restating D-213, against task *To do* 2. I kept it and removed only the list.
  - executor-whole-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-whole-fix-report.md: Not found: any other view that reads a rank against the number of prices.
  - foundation-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md: Unclear: whether the refusals of D-456 (a piece in a slot it does not fit), D-369 (items out of the data's order) and D-490 / D-241 / D-214 / D-221 (agreements of fields with the rules of a decision behind them) are "badly formed" by row 1 or "impossible by today's rules"; row 9 keeps an agreement that reads no game data, but D-490's agreement is also a rule of the game. Left unchanged for Slice 5 to weigh.
  - foundation-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md: Unclear: whether row 3's "nie liczy `NaN` ani liczby ujemnej" means any number the simulation computes or those computed from the numbers above their limits; written as the latter, since D-386 admits moments below zero.
  - foundation-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md: Unclear: whether `over-limit-game-state` should read *Violated* `yes` until Slices 10 and 11 land; written `no`, as the method is held on the finished change.
  - foundation-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md: Plan row 10 names D-402 among the entries to look at; D-402 states no "only" and needed no change.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: The "Minor findings" of correction 1 in PR #218 were not opened. Slice 2 works from the task's own wording of *To do* 6.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: The task's line anchors come from `main` 4ab88401. At the base some have moved: `chest-lines.ts` has 68 lines and the share of the chest is computed at line 67, not 72.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: Whether the refusals tied to D-221 (a death not settled), D-241 (an earning loop whose map run has ended), D-214 (the marks of a map run) and D-490 (a loop on a map its character completed) are an agreement of fields of one document (kept) or a rule of today's game (dropped). My reading is kept, because each compares fields of the same document and reads no game data; Slice 5 weighs them against the new D-213.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: D-252's principle for when a business event needs a log line is not clear from its first paragraph, so Choice 8 records "no event" and the way rejected.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: Whether the phrase "the first save after a refused load" needs a glossary entry is left to the WAY-95 search of the foundation writer.
  - planner-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/planner-report.md: *To do* 7 names four test files. Three more also hold refusals that go away: `saved-game-spells-cast.test.mjs`, `weapon-wear.test.mjs` and `team.test.mjs` (it quotes the D-386 sentence on a lowered number of uses). The plan includes all three (Slices 7, 8).
  - return-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/return-report.md: Unclear: whether row 8 of *Settlements to record* is a standing rule for D-425 or an instruction to this cycle alone; followed the handoff (not written) and named it under Concerns.
  - return-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/return-report.md: Unclear: whether a choice already held by tests through another sentence's `decision:` line (the retries that carry the mark, D-206) needs a binding sentence of its own; left in *Verification* and *Rationale*.
  - review-return-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-return-report.md: Not found: any place outside the foundation that still states the old move ("only" at a higher version or a reset) or a refusal of the load for a number above a limit of the data (the patterns are listed above).
  - review-return-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-return-report.md: Unclear: the column of row 8 reads as a standing rule ("znika, gdy plik ma mniej niż 800 linii kodu"), while its source (question 5) and *Decisions in play* read as an instruction to this cycle. I resolved it by the explicit "inaczej bez zmiany" of *Decisions in play*, as given above.
  - review-slice-14-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-14-report.md: Unclear: the plan's "a higher-than-stored version" in the list of cases. I read it as the previous save holding a version higher than the stored one, as D-399's `complies:` example gives, and as the executor did. The case at `:1683` holds it.
  - review-slice-14-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-14-report.md: Not found: any test in the repository that sends `afterRefusedLoad` as anything but `true`, `false` or absent (`git grep afterRefusedLoad -- tests`: only the three new cases).
  - review-slice-15-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-15-report.md: The handoff expected the foundation check to report quotes of D-399, D-386 and the missing citation of `over-limit-game-state`; it reports `0 errors`. Earlier slices (14, 7, 10, on this branch) made them pass; not investigated further.
  - review-slice-15-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-15-report.md: none other
  - review-slice-17-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-17-report.md: A test anywhere that quotes D-206's sentence "The browser marks the first save after every refused load…": none found (`git grep 'decision: D-206' tests`). See m-2.
  - review-slice-17-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-17-report.md: The row numbering: the plan's row 7 is D-206 changed (`plan.md:24`). The executor reports that the foundation report labels D-206 as row 5. I did not open the foundation report to check this.
  - review-slice-18-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-18-report.md: None of the dispatch's material was missing.
  - review-slice-18-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-18-report.md: Unclear: both handoffs expect the foundation check to report quotes of D-399 and D-386 and the missing citation of `over-limit-game-state`, and it reports `0 errors`. I took that as the work of the earlier Slices 7, 10, 14 and 15 already in the branch, and did not confirm it slice by slice.
  - review-slice-2-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-2-fix-report.md: `guidelines/coding.md:343`, „ma tylko w części”: what it covers is unclear (M1).
  - review-slice-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-2-report.md: No slice of the plan adds a row for `src/browser/sim/document-checks.ts` to the testing table "Trust boundaries" (I1).
  - review-slice-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-2-report.md: The settlement row 6 list „zapis gry, poprzednie programy, odpowiedź serwera” is unclear: the whole list, or examples (M2).
  - review-slice-2-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-2-report.md: The executor's report lists the foundation check as 7 errors "plus the listed `previous-save-slot` line". The run shows the 7 errors with that line among them, the same set.
  - review-slice-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix-report.md: Not found: a `catch` between the program panel's acts and the store's act that would turn the editor's `ProgramCheckError` into something other than an error nothing handled; the page's behaviour after it was read from D-323 and the code, not seen.
  - review-slice-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix-report.md: Not found: a test that edits a program the load admitted beyond today's range.
  - review-slice-5-fix-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix-report.md: Unclear: whether D-376 ("The program check refuses a number that is no finite number, lies outside the range or off the step") is meant to bind the edit of a program whose untouched condition came from a load; N-1's fix needs that settled.
  - review-slice-5-fix3-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix3-report.md: Not found: a foundation entry that says the editor reads an untouched condition by the load's reading (F-1); searched D-376, D-213, D-401 and the guideline.
  - review-slice-5-fix3-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix3-report.md: Not found: a caller of `checkJoinedCondition` in `src`.
  - review-slice-5-fix3-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix3-report.md: Unclear: whether the human's "D-376 bez zmiany" forbids a sentence added to D-376 or only a change of its range; F-1 leaves the entry to the orchestrator.
  - review-slice-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-report.md: Not found: a decision that says the load checks a saved program by the whole program check of the editor; D-401 says it of the reader of previous programs, D-376 of the program check, and a decision near `foundations/decisions.md:9475` of a nested condition "refused by the program check, by the load". So whether D-213's "out of its range" covers D-376's range of a condition's number is unsettled (I-2).
  - review-slice-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-report.md: Not found: a load test for D-490's "also as a saved game state admits it" in the base suite (`git grep D-490 -- tests` finds only tests of starting a loop).
  - review-slice-5-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-report.md: Unclear: whether the „Załóż” part of the damage check counts as reading the data, since `equip` is a key of the actions' data; I read a comparison with a constant kind as reading no data file.
  - review-whole-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-whole-report.md: `python -B .the-way/elements/common/decision_index.py --sections` gave 34 sections; I chose "Saving the game state and the previous save" and "Testing discipline" with `--part` for simulation, browser-view, account-server, build-tools, balance-tools, product-foundation and agent-workflow.
  - review-whole-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-whole-report.md: A first junction for `node_modules` in the base worktree failed (`mklink` through Git Bash, "Invalid switch"); the base run of the size script still ran, resolving `node_modules` from the reviewed worktree above it. The first batch of focused runs failed for the missing junction in `head` and was run again after `New-Item -ItemType Junction`; the results above are of the second batch.
  - review-whole-report, .runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-whole-report.md: Unclear: whether the record of D-204's *Rejected* ("for the form of the mark … what was weighed is unknown") should carry the planner's weighed ways of Choice 1; the foundation report takes the template's `unknown` for ways the human did not weigh. Left as it is.
