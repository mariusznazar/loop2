# Cycle record — Tusze i mięso — kucharz oprawia pokonane zwierzęta na mapie i w obozie

- Task source: the task's note in the author's backlog)
- Task relation: plan item: plan_projektu_6_loop2.md — tusze-i-mieso
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main, `41339c38bb9069d641334a831165bf981af6c45c`
- Task branch: task/tusze-i-mieso
- Status: running

## Two questions at start

- Trust boundary: yes — the saved game state (src/browser/sim/saved-game.ts and the carried-*.ts and *-check.ts files the part map names for `simulation`): the change adds things, a skill, a generator and a new save version. Every code review checks crafted input at that boundary. assets/icons/** (browser-view) too: new icon files.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the sixteen rows of *Settlements to record* and the twelve points of *To do* settle what the player sees; point 6 leaves only how to hold two lists (derived or checked), a choice of how to make.
- Reserved choice: none
- Execution route and reason: planned slices — judged from the task: a change across simulation, browser-view, balance-tools and the skill's icon list, with a new save version, more than one agent can hold.
- Author: none
- Strongest class: session 1: asked opus, probe worked on claude-opus-5-6; fixed: opus (the model the human named).
- Plan: 18 slices; size report: all fit, six by ranges of a file; reviewed by the orchestrator, provisional go-ahead
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: pending
- Review rounds: `none`
- Weakest-point checks: pending

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 41339c38b | strongest, opus | — | 14227a1ff | clean tree, one commit, only foundations/decisions.md; foundation check: 90 errors, all quotes in tests, as expected | judged by the whole-change review |
| 1 | 14227a1ff | same, asked sonnet | none |  46358e34e | clean; two commits; files within Change; checks with exit codes; unread: trip.ts in part, bears on nothing, since the slice changes no line of it; a repeat named in camp-pick.ts lightingRefusal goes to the whole-change review | judged by the whole-change review |
| 2 | 46358e34e | same, asked sonnet | none |  3b7b6b2ff | clean; files beyond Change: maps.ts, map-food.ts (new), coding-content-data.md, fed-goal.test.mjs, to the whole-change review; sent back once for D-1092 and D-1290 (3b7b6b2ff); unread: parts of guidelines and some entries, bears on nothing, since the slice computes a list the tests compare with the base | judged by the whole-change review |
| 3 | 3b7b6b2ff | same, asked sonnet | none |  0362fce80 | clean; files within Change; walk done; unread: styleguide after line 804, bears on nothing, since the slice changes no appearance | judged by the whole-change review |
| 4 | 0362fce80 | same, asked sonnet | none |  0d2f73cde | clean; files beyond Change: gathering, loot, cooking, branch-actions, extraction, furnace and others that the Goal names, to the whole-change review; sent back once for four comments (0d2f73cde); gear and first-tools count a piece as a place, held by D-64; unread: files read in the passages that ask for room, bears on nothing further | judged by the whole-change review |
| 5 | 0d2f73cde | same, asked sonnet | none |  ac2173278 | clean; two commits plus the styleguide line after a send-back (ac2173278); walk done, the chest-full sentence not walked; unread checked in the report | judged by the whole-change review |
| 6 | ac2173278 | strongest, asked opus | trust boundary assets/icons |  5f6cf1983 | clean; files within Change; checks with exit codes; two cases of icons.test.mjs fail as the Goal announces | review reports/review-6-report.md PASS 5f6cf1983, no finding |
| 7 | 74400c7b9 | same, asked sonnet | trust boundary saved-game.ts |  01d25ceb4 | clean; files within Change; checks with exit codes; version literals fail in saved-game-pieces and saved-game-spells until Slice 8, as announced | judged by the whole-change review |
| 8 | 76b5bf7b8 | same, asked sonnet | none |  c26f81600 | clean; files within Change; checks with exit codes | judged by the whole-change review |
| 9 | c26f81600 | same, asked sonnet | none |  38307e277 | clean; checks with exit codes; map-food.ts and eight test files outside Change (lists only grew), to the whole-change review; recipe mark despiteHunger; unread: saved-game guideline read after the code, bears on nothing further | judged by the whole-change review |
| 10 | 38307e277 | same, asked sonnet | none |  9c3e1366e | clean; checks with exit codes; two card tests outside Change (lists only grew); unread: catch-up-state, rule-state-from-pick, understanding-order, D-388, given to the whole-change review with the range; card Łup to the walk of Slice 18 | judged by the whole-change review |
| 11 | 9c3e1366e | same, asked sonnet | trust boundary saved-game.ts |  ecea58770 | clean; checks with exit codes; four test files outside Change; a comment in saved-game.test.mjs:113 only named, given to Slice 16 or the whole-change review; unread: fixture in part, bears on nothing | judged by the whole-change review |
| 12 | ecea58770 | same, asked sonnet | trust boundary program-check.ts |  44769eb78 | done with concerns; skills.ts, archetypes.ts and three tests outside Change (the Goal needs the cook's predisposition); counter.test.mjs fails until Slice 13, added to its Goal; putsIn added to Slice 16; unread none; 1412 tests beyond Checks run, a batch of 255 files stopped unfinished | judged by the whole-change review |
| 13 | 44769eb78 | same, asked sonnet | none |  e228e18d6 | clean; checks with exit codes; four doc places changed after a send-back (e228e18d6); the repeat of the draw in cooking.ts, dressing.ts and landing.ts is left to the return step; unread none | judged by the whole-change review |
| 14 | e228e18d6 | same, asked sonnet | none |  46ca65f58 | clean; files within Change; checks with exit codes; repeats in camp test helpers left to the return step; some material read after the code, changes nothing | judged by the whole-change review |
| 15 | 46ca65f58 | same, asked sonnet | none |  4d79a390f | clean; rule-fault-words.test.mjs outside Change; checks with exit codes; chronicle-entries.ts read in part, goes with the range to the whole-change review; the repeat of isCarcass (loot.ts, chronicle-entries.ts) left to the return step | judged by the whole-change review |
| 16 | 4d79a390f | same, asked sonnet | trust boundary saved-game.ts |  d7fe94448 | done with concerns (the reason notBrought has no words until Slice 17, as the plan says); checks with exit codes; plan.md and task.md not opened, the handoff copies the passages; causeOf comment added to Slice 17 | judged by the whole-change review |
| 17 | d7fe94448 | same, asked sonnet | none |  f4fd687bf | done with concerns, sent back once: camp-programs view test and the card words of dried meat fixed (f4fd687bf); D-1315 Verification edited by the template | judged by the whole-change review |
| 18 | f4fd687bf | same, asked sonnet | none |  2a8acf257 | clean; decisions.md (D-439 Verification) outside Change; checks with exit codes; walk in both layouts found no fault; unread: cycle.md and other reports, not its to read | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-31 | start | orchestrator | dependencies of the plan item done on main; definition fingerprint 32dc28f6 matches | — | remove_merged_worktrees.py --apply --target main: exit 0, one directory removed |
| 2026-12-31 | model probe 1 | the-way-stage, claude-opus-5-6 | answer `ready` | — | ready |
| 2026-12-31 | plan | the-way-stage, claude-opus-5-6 asked opus | reports/planner-handoff.md, task-cycle/plan/SKILL.md | reports/planner-report.md | done with concerns: 18 slices, no drift of behaviour against the base |
| 2026-12-31 | plan review | orchestrator | unread material, reports/planner-report.md: parts of the styleguide, the scene and play skills and the definition; bears on nothing, since each slice that needs them gets them in its own Read | — | go-ahead |
| 2026-12-31 | foundation entries | the-way-stage, asked opus | reports/foundation-handoff.md | reports/foundation-report.md | pending |
| 2026-12-31 | foundation entries | the-way-stage, asked opus | reports/foundation-handoff.md | reports/foundation-report.md | done: 30 rows, 7 corrections; places outside foundations settled by edits of the plan (Slices 1, 2, 13, 14, 15, 16, 18); D-244 to Slice 14, the note of D-306 to the walk of Slice 18, progression-feed.test.mjs to Slice 1 |
| 2026-12-31 | plan edit | orchestrator | ranges of the foundation entries refreshed; size script: all fit | plan.md, plan-size.md | go-ahead |
| 2026-12-31 | rebuild proof, preparation | the-way-stage, asked sonnet | reports/proof-handoff.md | reports/proof-report.md | done: 74 programs; base side running |
| 2026-12-31 | slice 1 | the-way-stage, asked sonnet | reports/executor-1-handoff.md | reports/executor-1-report.md | done, head 46358e34e |
| 2026-12-31 | slice 2 | the-way-stage, asked sonnet | reports/executor-2-handoff.md | reports/executor-2-report.md | done, head 3b7b6b2ff |
| 2026-12-31 | slice 3 | the-way-stage, asked sonnet | reports/executor-3-handoff.md | reports/executor-3-report.md | done, head 0362fce80 |
| 2026-12-31 | slice 4 | the-way-stage, asked sonnet | reports/executor-4-handoff.md | reports/executor-4-report.md | done, head 0d2f73cde |
| 2026-12-31 | note | Pętla /doradca-dnia | main holds PR 324 (tab „Teren” on a phone) and PR 325 (fourth land „Martwa strefa”: map-defs.ts, maps.ts, D-271) | — | to merge before the request; the review of the merge checks the new maps against the food kept out of the chest (Slice 2) |
| 2026-12-31 | slice 5 | the-way-stage, asked sonnet | reports/executor-5-handoff.md | reports/executor-5-report.md | done, head ac2173278 |
| 2026-12-31 | slice 6 | the-way-stage, asked opus | reports/executor-6-handoff.md | reports/executor-6-report.md | done, head 5f6cf1983 |
| 2026-12-31 | note | Pętla /doradca-dnia | main holds PR 326 too (fixed height of rule rows: program-panel.css, rule-row.tsx, function-rows.tsx, rule-panel.tsx, rule-reasons.ts, D-1370 to D-1373); no other loop2 work runs beside, so main will not move further | — | choice: merge main after Slice 6, so that Slices 7 to 18 are made and walked on the new row layout |
| 2026-12-31 | review of slice 6 | the-way-stage, asked opus | reports/review-6-handoff.md | reports/review-6-report.md | pending |
| 2026-12-31 | review of slice 6 | the-way-stage, claude-opus asked opus | reports/review-6-handoff.md | reports/review-6-report.md | PASS 5f6cf1983, no finding |
| 2026-12-31 | review of slice 6 | orchestrator | unread material, reports/review-6-report.md: styleguide and testing guidelines in part; bears on nothing, since the range holds drawings and one test | — | go on |
| 2026-12-31 | merge of main between slices | orchestrator | origin/main d12a995ba into the task branch: 74400c7b9; conflicts in decisions.md (D-515), run-screen.tsx and two view tests resolved; foundation check 0 errors; headquarters-screen, run-screen-phone, run-screen and item-badges tests pass, icons fails only as Slice 6 announces | — | all tests ordered in CI: run 1 |
| 2026-12-31 | slice 7 | the-way-stage, asked sonnet | reports/executor-7-handoff.md | reports/executor-7-report.md | done, head 01d25ceb4 |
| 2026-12-31 | all tests in CI, run 1 (74400c7b9) | orchestrator | https://github.com/mariusznazar/loop2/actions/runs/52975655788 | — | red: the two cases of icons.test.mjs that Slice 6 announces, and dishes-data.test.mjs, the room of the chest, left by Slice 4 (chestRefusal takes a record now); one fix after the review of Slice 7 |
| 2026-12-31 | review of slice 7 | the-way-stage, asked opus | reports/review-7-handoff.md | reports/review-7-report.md | PASS 01d25ceb4; 1 Minor (saved-game-fixture.mjs:84-85 cites D-206 for what only the guideline says), kept for the request; two comments of saved-game.test.mjs that call 47 current go to Slice 8 by its grep |
| 2026-12-31 | fix of the red test of run 1 | executor of Slice 4, resumed (asked sonnet) | — | reports/executor-4-report.md | done, 76b5bf7b8; dishes-data.test.mjs passes 11 of 11; no review of its own, to the whole-change review with range 01d25ceb4..76b5bf7b8 |
| 2026-12-31 | slice 8 | the-way-stage, asked sonnet | reports/executor-8-handoff.md | reports/executor-8-report.md | done, head c26f81600 |
| 2026-12-31 | slice 9 | the-way-stage, asked sonnet | reports/executor-9-handoff.md | reports/executor-9-report.md | done, head 38307e277 |
| 2026-12-31 | slice 10 | the-way-stage, asked sonnet | reports/executor-10-handoff.md | reports/executor-10-report.md | done, head 9c3e1366e |
| 2026-12-31 | slice 11 | the-way-stage, asked sonnet | reports/executor-11-handoff.md | reports/executor-11-report.md | done, head ecea58770 |
| 2026-12-31 | review of slice 11 | the-way-stage, asked opus | reports/review-11-handoff.md | reports/review-11-report.md | PASS ecea58770; 3 Minor kept for the whole-change review and the request (no test refuses a malformed dressingRandom; the fixture comment at :80 still names only the cooking generators though the report says changed; no test notices the value lost at the end of an action on the map) |
| 2026-12-31 | slice 12 | the-way-stage, asked sonnet | reports/executor-12-handoff.md | reports/executor-12-report.md | done, head 44769eb78 |
| 2026-12-31 | review of slice 12 | the-way-stage, asked opus | reports/review-12-handoff.md | reports/review-12-report.md | PASS 44769eb78; 1 Minor kept for the request (Verification of D-1312 still says no test) |
| 2026-12-31 | slice 13 | the-way-stage, asked sonnet | reports/executor-13-handoff.md | reports/executor-13-report.md | done, head e228e18d6 |
| 2026-12-31 | slice 14 | the-way-stage, asked sonnet | reports/executor-14-handoff.md | reports/executor-14-report.md | done, head 46ca65f58 |
| 2026-12-31 | slice 15 | the-way-stage, asked sonnet | reports/executor-15-handoff.md | reports/executor-15-report.md | done, head 4d79a390f |
| 2026-12-31 | slice 16 | the-way-stage, asked sonnet | reports/executor-16-handoff.md | reports/executor-16-report.md | done, head d7fe94448 |
| 2026-12-31 | review of slice 16 | the-way-stage, asked opus | reports/review-16-handoff.md | reports/review-16-report.md | PASS d7fe94448; 2 Minor kept for the whole-change review and the request (a new fault entry can carry the wrong reason while a carcass is off both lists; two unwrapped doc comments in rule-faults.ts) |
| 2026-12-31 | slice 17 | the-way-stage, asked sonnet | reports/executor-17-handoff.md | reports/executor-17-report.md | done, head f4fd687bf |
| 2026-12-31 | slice 18 | the-way-stage, asked sonnet | reports/executor-18-handoff.md | reports/executor-18-report.md | done, head 2a8acf257 |
| 2026-12-31 | question to the day's adviser | orchestrator | — | — | when the mark at „Opraw” goes during a manual run (the copy of the program keeps it until the switch); recommended to leave; the work goes on |
| 2026-12-31 | answer of the day's adviser | Pętla /doradca-dnia | — | — | a: the mark stays as made (given in the author's name, not confirmed by him); the trip plan cannot be changed on the screen of the map run (trip-plan.tsx is not used there); one sentence of it goes into the request |
| 2026-12-31 | fix of the red run 2 | the-way-stage, asked sonnet | reports/fix-ci-2-handoff.md | reports/fix-ci-2-report.md | done, ab27a0f58; tests and fixtures only; nine files pass; to the whole-change review |
| 2026-12-31 | review of the whole change | the-way-stage, asked opus | reports/review-whole-handoff.md | reports/review-whole-report.md | PASS ab27a0f58; 0 Critical, 0 Important, 12 Minor within the task, 1 outside (tabs of Wiedza at 360 px scroll) |
| 2026-12-31 | short balance check ordered | orchestrator | https://github.com/mariusznazar/loop2/actions/runs/53005016881 | — | forestCrossroads, forestSaplings, slopeAlp on ab27a0f58 |
| 2026-12-31 | fix of the Minor findings of the whole review | the-way-stage, asked sonnet | reports/fix-whole-handoff.md, reports/findings-whole.md | reports/fix-whole-report.md | done, fe71ad72c and fe072a83d; 2 to 11 fixed, 1 answered as settled, 12 walked with no fault; 1479 of 1480 in a batch of 80 files, the one failure repaired (35 of 35); the shared draw function needs the sweep again |
| 2026-12-31 | short balance check done | orchestrator | https://github.com/mariusznazar/loop2/actions/runs/53005016881 | .runs/measure/progression/progression-ab27a0f5.txt | ab27a0f58, seeds 1-100, 649 s: all three maps can be solved (83 %, 58 %, 98 %), each harder than its opener, rules check none failed |
| 2026-12-31 | review of the fix | the reviewer of the whole change, resumed (asked opus) | — | reports/review-fix-whole-report.md | PASS fe072a83d; 2 new Minor kept for the request (some edited comments past the width; a few comments and titles still count the room in pieces) |
| 2026-12-31 | return step | the-way-stage, asked sonnet | reports/return-handoff.md | reports/return-report.md | done, e50abc145; D-85 and D-992 one word each, the cycle's |
| 2026-12-31 | review of the return step | the-way-stage, asked opus | reports/review-return-handoff.md | reports/review-return-report.md | PASS e50abc145; 3 Minor kept for the request (a few places still say pieces; one line of the fixture at 123 characters; the renamed unit exemplar holds only one-place things) |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-1-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-2-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-3-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-4-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-5-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-8-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-9-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-10-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-13-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-14-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-15-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-17-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-18-report.md: files or passages read in part or by search, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-11-report.md: files or passages read in part, as the report lists them; carried to reports/review-11-handoff.md, whose reviewer judged the range and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/executor-16-report.md: files or passages read in part, as the report lists them; carried to reports/review-16-handoff.md, whose reviewer judged the range and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/fix-ci-2-report.md: passages read in part, as the report lists them; carried to reports/review-whole-handoff.md, whose reviewer judged the range of this report and returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/proof-report.md: passages read in part, as the report lists them; bears on nothing, since the sweep it prepared ran all 74 programs with none failed |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/fix-whole-report.md: decisions and two guideline files read in part; carried to reports/review-fix-whole-report.md, whose review returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/return-report.md: the decision log read by search and entry, template and rules not read; carried to reports/review-return-handoff.md, whose review of the two one-word edits returned PASS |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-7-report.md: guidelines or entries read in part, as the report lists them; bears on nothing, since the review of the whole change or the review that followed read the bearing rules and found no blocking finding |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-11-report.md: guidelines or entries read in part, as the report lists them; bears on nothing, since the review of the whole change or the review that followed read the bearing rules and found no blocking finding |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-12-report.md: guidelines or entries read in part, as the report lists them; bears on nothing, since the review of the whole change or the review that followed read the bearing rules and found no blocking finding |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-fix-whole-report.md: guidelines or entries read in part, as the report lists them; bears on nothing, since the review of the whole change or the review that followed read the bearing rules and found no blocking finding |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-return-report.md: guidelines or entries read in part, as the report lists them; bears on nothing, since the review of the whole change or the review that followed read the bearing rules and found no blocking finding |
| 2026-12-31 | unread material | orchestrator | — | — | unread material, reports/review-whole-report.md: 203 of 225 decisions of its index not read whole, and not every opening; carried to the request, item 3 of For you to decide, for the human to choose |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Which save version and decision numbers, task *To do* 12 | version 48; decisions D-1310 to D-1329 | src/browser/sim/saved-game.ts:142 reads 47 at the base; the log holds no number in D-1310..D-1329 (D-1300 and D-1340 stand) | — | a clash at the merge, renumbered then | planner |
| Q2 | The command-line limits of the session: how to run checks | at least 5 GB free before tests and builds, tests in 2 processes, waits by a loop; tests/quality, npm ci and larger test batches in the background through the shared queue; a mutation probe only with the test meant to catch it; no full gate locally, CI on the request is the final gate; one headless browser at a time with at least 6 GB free | the arguments of the entry point | — | the machine runs out of memory | every handoff |
| Q3 | Class of the executors: the plan set `cheaper`, which under an orchestrator on Sonnet is Haiku | `same` (Sonnet) for those slices; Slice 6 stays `strongest` | plan-size.md: slices read 85 000 to 149 000 tokens | Haiku, with the one retry a class higher | a higher price per slice | slices of the plan |
| C1-C15 | Choices of the planner, plan.md section Choices (15 rows) | taken as the planner gives them | plan.md, Choices | named there | named there | the slices |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | — | — |
| plan and size report | plan.md, plan-size.md | planner | reviewed by the orchestrator |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| https://github.com/mariusznazar/loop2/actions/runs/53002363678 (all the tests, run 2, after the last slice) | CI, 2a8acf257 | failure: 9 tests of 7848 | one fix before the whole-change review |
| the sweep of the 74 reference programs on the head after the last slice, compared with .runs/proof/compare_modulo_new.py | orchestrator, 2a8acf257 (base 41339c38b) | 0; 74 files; cmp differs on all, only by the zero counts of the four new things; 0 differ without them, 575 s | — |
| the sweep of the 74 reference programs after the fix of the whole-change review (the draw function merged), compared with cmp with the results on 2a8acf257 | orchestrator, fe072a83d | 0; 74 files, 0 differ, 287 s | — |
| https://github.com/mariusznazar/loop2/actions/runs/52975655788 (all the tests, run 1) | CI, 74400c7b9 | failure, 8 min 2 s: 3 tests of 5591, two of icons.test.mjs announced by Slice 6 and one of dishes-data.test.mjs | dishes-data.test.mjs, fixed after Slice 7 |
| python -B .the-way/task-cycle/remarks_check.py --apply on the original, one run | orchestrator | 0; 10 items added | — |
| python -B .the-way/task-cycle/unread_material_check.py on the original, two runs | orchestrator | 0; 32 reports, none without an entry on the last run | — |
| private_paths_check.py on the copy, two runs | orchestrator | 0 on the last run, 84 files, none listed | — |
| image_files_check.py on the copy, two runs | orchestrator | 0; two screenshots of the walk left out of the copy | — |
| remarks_check.py on the copy, two runs | orchestrator | 0 | — |
| the final gate | CI on the request's last head | its result stands in *Checks* of the request's description, not in this copy; the cycle has no local time of it | — |
| python -B .the-way/elements/common/foundation_check.py | orchestrator, 41339c38b | 0, 0 errors | — |
| python -u .runs/proof/sweep_all.py on a checkout of the base, the sweep of the 74 reference programs on seeds 1-500 | orchestrator, 41339c38b, this computer, through the shared queue | 0; 74 files, no program failed, 521 s | — |
| the same on a checkout of the head after Slice 5, compared with cmp | orchestrator, ac2173278 | 0; 74 files, 0 differ from the base, 308 s | — |

## Return step

- Foundation compared with code: done by a fresh agent, e50abc145 (reports/return-report.md); settlements rows 1-11 and 13-17 stand; no new entry; D-85 and D-992 one word each. Review PASS, 3 Minor (reports/review-return-report.md).

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/327, opened as a draft; ready once CI passes on its last head. Do not merge.
- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - reguly-bez-skakania | task/reguly-bez-skakania | commits not on origin; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
  - testy-zapisow-raz-na-grupe | task/testy-zapisow-raz-na-grupe | the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - zakladka-mapa-na-telefonie | task/zakladka-mapa-na-telefonie | uncommitted changes: a tracked file changed or a new file that git does not ignore; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/executor-1-report.md: "The note there on `takenBy`": no note apart from the list line was found.
  - reports/executor-12-report.md: The *Change* of this slice lists no file through which the cook alone could hold (concern 1).
  - reports/executor-13-report.md: `src/browser/sim/branch-effects.ts` does not exist at the path the plan gives (see above).
  - reports/executor-17-report.md: The *Read* range "program-editor.test.mjs:850-960 the plates of the actions" holds the list of action kinds, not plates; no view test of the pick asserts a plate.
  - reports/executor-4-report.md: The slice's *Change* omits the files of gathering, loot and cooking, which its *Goal* names.
  - reports/executor-9-report.md: The plan names no identifier for the recipe mark.
  - reports/executor-9-report.md: Invariant `icon-credits` and `tests/view/icons.test.mjs` for the four icon files: not checked by a run here.
  - reports/planner-report.md: The index of `decision_index.py` was made for the part `simulation` and the sections; the ranges in the plan come from my own index of the headings, checked against the log at the base.
  - reports/planner-report.md: The large test files (`data.test.mjs`, `saved-game.test.mjs`, `send-card.test.mjs`, `program-editor.test.mjs`) were searched, not read whole.
  - reports/review-11-report.md: The change of the comment that the executor's report names (finding 2) is not in the range.
