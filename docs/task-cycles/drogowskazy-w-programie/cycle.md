# Cycle record — loop2: drogowskazy w programie

- Task source: the task's note in the author's backlog, accepted 2027-01-01
- Task relation: plan item — plan_projektu_7_loop2.md, task drogowskazy-w-programie
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main at 4cd1e2ac5
- Task branch: task/drogowskazy-w-programie
- Status: request open

## Two questions at start

- Trust boundary: yes — the part map names the load of a saved game and the check of a program as boundaries (`src/browser/sim/saved-game.ts`, `src/browser/sim/program-check.ts`, `src/browser/sim/carried-*.ts`); the task raises the saved-game version and adds program words those files read. Every code review checks crafted input at that boundary.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — how „Wędruj” carries a direction, the two conditions, their ranges, their places in the editor, the marks of a contradiction and the discovery are each settled by the task's items 1–8 and the eight rows of its *Settlements to record*; how the direction lies in the program data is a way of making what is settled.
- Reserved choice: none
- Execution route and reason: one author without a plan — one behaviour through the simulation and the view, whose parts share the same files (types, program, program check, saved game, rule picks); one agent holds it.
- Author: agent type the-way-author, class `same` (a change across many parts), worked on claude-sonnet-5-6. The parts named by the requester as ones to write side by side share no separate files here, so one author writes.
- Strongest class: session 1: asked opus, the probe's agent worked on claude-opus-5-6; fixed claude-opus-5-6
- Plan: none
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: a claude-opus-5-6 reviewer, range 4cd1e2ac5..ef2ada77f, `FAIL ef2ada77f`, reports/review-whole-report.md; one author, so no slices
- Review rounds:
  - findings `reports/review-whole-findings.md`: the review of the whole change, range 4cd1e2ac5..ef2ada77f, reports/review-whole-report.md, 4 Important blocking; with them the 9 Minor findings within the task. Fix ef2ada77f..bb25ff4f4, reports/fix-report.md; its review PASS, reports/review-fix-report.md; no blocking finding remained
  - review `reports/review-merge-report.md`, PASS: the two merges of main with the move to version 56, range bb25ff4f4..76ab191fe
  - review `reports/review-return-report.md`, PASS: the return step, range 76ab191fe..ab3fbf219
- Weakest-point checks: the author's acceptance check of a program that reaches 10 tiles and returns, and of runs unchanged for programs without the new words (38760 identical), reports/author-report.md; the walk repeated on the merged state, reports/fix-report.md

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2027-01-01 10:40 | start | orchestrator | task.md; plan dependencies: tasks 5 (PR 325) and 6 (PR 336) done, definition approved 2026-12-31 | — | `remove_merged_worktrees.py --apply --target main` exit 0; worktree and branch made at 4cd1e2ac5 |
| 2027-01-01 10:50 | make-change | the-way-author, claude-sonnet-5-6 | reports/author-handoff.md | reports/author-report.md | dispatched |
| 2027-01-01 11:05 | source change | orchestrator | the task document, amended during the cycle: item 10, one acceptance criterion, question 6, settlement row 9 | task.md (frozen anew; the first copy is task-before-amendment.md) | passed to the running author before any review |
| 2027-01-01 14:25 | make-change, end | the-way-author, claude-sonnet-5-6 | — | reports/author-report.md | `done with concerns`, head ef2ada77f; CI run 53143325297 passed. Its long local test batch was stopped unfinished after about 45 minutes (271 passes, no failure): a check that did not run, covered by the CI run |
| 2027-01-01 14:27 | model probe | the-way-stage, claude-opus-5-6 | — | — | `ready` |
| 2027-01-01 14:28 | unread material | orchestrator | reports/review-whole-handoff.md | — | unread material, reports/author-report.md: the styleguide beyond three sections, the invariants beyond their statements, the part map read late, the project definition; carried to reports/review-whole-handoff.md |
| 2027-01-01 14:28 | review of the whole change | the-way-stage, strongest: claude-opus-5-6 (asked for) | reports/review-whole-handoff.md | reports/review-whole-report.md | dispatched, range 4cd1e2ac5..ef2ada77f |
| 2027-01-01 14:50 | review of the whole change, end | the-way-stage, claude-opus-5-6 | — | reports/review-whole-report.md | FAIL: 4 Important, 7 Minor, 2 outside the scope. `guidelines/testing.md` and `coding.md` unread to the end: sent back to read them before the fix |
| 2027-01-01 15:05 | review of the whole change, completed reading | the-way-stage, claude-opus-5-6 | — | reports/review-whole-report.md | FAIL: 4 Important, 9 Minor, 2 outside the scope |
| 2027-01-01 15:06 | unread material | orchestrator | — | — | unread material, reports/review-whole-report.md: decisions of the index not opened whole, invariants the change does not reach, the glossary, the screens of the styleguide the change does not touch, the document of version 53 line by line; bears on nothing, since the reviewer selected these for its own review and its guidelines are now read |
| 2027-01-01 15:07 | fix | the-way-author resumed, claude-sonnet-5-6 | reports/fix-handoff.md, reports/review-whole-findings.md | reports/fix-report.md | dispatched |
| 2027-01-01 15:30 | merge order | orchestrator | message of the day's advisor: PR 341 and PR 342 merged, main 22ba8b964 holds version 55 | — | the fix agent told to commit the fix, then merge main and move to version 56 in one step, then walk |
| 2027-01-01 16:45 | fix, end | the-way-author, claude-sonnet-5-6 | — | reports/fix-report.md | all 13 findings of the file fixed, fix head bb25ff4f4; merges 0ce070aa9 and 76ab191fe, version 56; walk and new screenshots; CI 53151356682 on 76ab191fe: attempt 1 failed in one local-start test (port in use), attempt 2 passed. Unread material: none that bears |
| 2027-01-01 16:46 | unread material | orchestrator | — | — | unread material, reports/fix-report.md: `fix.md` read after the fix and the walk; bears on nothing, since the walk it speaks of was asked by the handoff after the merge of main |
| 2027-01-01 16:47 | review of the fix | the-way-stage resumed, claude-opus-5-6 | reports/review-fix-handoff.md, reports/review-whole-findings.md | reports/review-fix-report.md | dispatched, range ef2ada77f..bb25ff4f4 |
| 2027-01-01 16:47 | review of the merges | the-way-stage, strongest: claude-opus-5-6 (asked for) | reports/review-merge-handoff.md | reports/review-merge-report.md | dispatched, range bb25ff4f4..76ab191fe |
| 2027-01-01 16:52 | review of the fix, end | the-way-stage, claude-opus-5-6 | — | reports/review-fix-report.md | PASS bb25ff4f4, one Minor (a `decision:` line of D-1575 quotes a half its test does not show), goes to the request |
| 2027-01-01 17:10 | review of the merges, end | the-way-stage, claude-opus-5-6 | — | reports/review-merge-report.md | PASS 76ab191fe, one Minor (no permanent test of the three conditions in a fight), goes to the request |
| 2027-01-01 17:11 | unread material | orchestrator | — | — | unread material, reports/review-merge-report.md: the four guideline files beyond the changes of the range, five decisions beyond this change's differences; bears on nothing, since the merges make no product code of their own beyond the version number and the review of the whole change judged the change against them |
| 2027-01-01 17:12 | return step | the-way-author resumed, claude-sonnet-5-6 | reports/return-handoff.md | reports/return-report.md | dispatched |
| 2027-01-01 17:35 | return step, end | the-way-author, claude-sonnet-5-6 | — | reports/return-report.md | head ab3fbf219: *Verification* of D-375, D-443, D-1577 and `decision:` lines; CI 53158121749 passed |
| 2027-01-01 17:37 | review of the return step | the-way-stage, strongest: claude-opus-5-6 (asked for) | reports/review-return-handoff.md | reports/review-return-report.md | dispatched, range 76ab191fe..ab3fbf219 |
| 2027-01-01 17:42 | review of the return step, end | the-way-stage, claude-opus-5-6 | — | reports/review-return-report.md | PASS ab3fbf219, no finding; one outside its range: the merge review's remark on the fight |
| 2027-01-01 17:43 | report repair | the-way-author resumed, claude-sonnet-5-6 | — | reports/return-report.md | the return report lacked its two closing sections |
| 2027-01-01 17:45 | unread material | orchestrator | — | — | unread material, reports/return-report.md: the diff as a whole, *Rationale* and *Rejected* of the compared decisions, some files of the method, the environment facts; bears on nothing, since the review of the return step read the task and the six entries whole and passed |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Which saved-game version and which decision numbers? Requester's instruction and task Context | Version 54 (task 8 of the plan takes 55, task 9 takes 56); decisions from D-1575 to D-1594 | requester's start instruction; task, Context | next free number 53 | two branches give one number to two shapes | author |
| Q3 | The order of merges changed: the plan's task przeciwnicy-krain (PR 342, saved-game version 55) merges before this one. Message of the day's advisor | This change takes version 56 instead of 54, moved in one step with the merge of main after PR 342 merges; the review's fix is not held back for it | the requester's start instruction asked to be told of another order before the number rises; the advisor, who answers for the requester, gave the new number | keeping 54 below a merged 55 | a lower number than main's would read a newer save as older | Q1 superseded for the version |
| Q2 | The task gained a third condition, „Najdalej w tej podróży”, while the author worked. Message of the day's advisor, then the task document | Made in this change, in the same version 54 and the same pool of decision numbers; no open design choice in it | task item 10, question 6 (the product's human chose it), settlement row 9 | a separate task and a second version of the saved game | the change grows by one condition | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | orchestrator | — |
| code, tests, foundation | 6d44ee31f..ef2ada77f on the task branch | the-way-author | FAIL, then fixed |
| fix of the findings | bb25ff4f4 | the-way-author | PASS |
| merges of main, version 56 | 0ce070aa9, 76ab191fe | the-way-author | PASS |
| return step | ab3fbf219 | the-way-author | PASS |
| review reports | reports/review-whole-report.md, reports/review-fix-report.md, reports/review-merge-report.md, reports/review-return-report.md, reports/return-report.md | reviewers and author | — |
| author report | reports/author-report.md | the-way-author | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| CI run 53139272231 (`tests.yml` by hand) | author, 816db6d8f, GitHub | failure: three closed-list tests, two tests of `rule-pick-view`, three eslint and three prettier findings | fixed in 30ef0e038 |
| CI run 53141753121 | author, f15fd862d, GitHub | success | run 53141618220 before it was cancelled by the author |
| CI run 53143325297 | author, ef2ada77f, GitHub | success, parts 1 to 4 and `tests-manual` | — |
| browser walk, computer and phone 360 x 740 | author, before both merges of main | pass, see reports/author-report.md | not repeated after the merges |
| comparison of runs, base against change | author, 4cd1e2ac5 against the change before the merges | 38760 runs identical | — |
| CI run 53151356682, attempt 1 | author, 76ab191fe, GitHub | failure in part 1: `tests/invariants/test_local_start_access.py::test_the_certificate_holds_for_the_address_the_game_stands_at`, `EADDRINUSE` | the same check passed on attempt 2 of the same commit |
| CI run 53151356682, attempt 2 | author, 76ab191fe, GitHub | success, all parts and `tests-manual` | — |
| browser walk on the merged state, computer and phone 360 x 740 | author, 76ab191fe | pass, see reports/fix-report.md | no attack met in the walk; Firefox, Edge and a real phone unchecked |
| CI run 53158121749 | author, ab3fbf219, GitHub | success, all parts and `tests-manual` | — |
| final gate | CI on the request | the final gate is the CI run on the request's last head; the cycle has no local time of it and its result stands in *Checks* of the request's description | — |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator, ab3fbf219 | 0: 226 merges since foundation-review/2026-11-13, `reminder: yes`; the backlog holds an open line of the review, so no reminder in the request | — |

## Return step

- Foundation compared with code: the entries the change writes or changes, those the task names, those a search by the new names and words found, the invariants near them, the glossary terms journey and land, the part map; nothing states as current what the change altered. *Verification* of D-375, D-443 and D-1577 now names unchecked parts (reports/return-report.md)
- Decisions written or changed: D-1575 to D-1579 new; D-118, D-290, D-375, D-443, D-548, D-988 changed
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: "By what does a program steer a journey?" — D-1575, with the third condition
- Rows of *Settlements to record* written: 1 D-443; 2 D-1576; 3 D-1577; 4 D-118; 5 D-375; 6 D-118 and D-548; 7 D-988; 8 D-1578; 9 D-1579

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/343, draft
- Description: `request.md` beside this record; form check `request_check.py` exit 0 and private paths check exit 0, one run each
- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - kolejne-mapy-kucharza, task/kolejne-mapy-kucharza: the branch has no merge git can see on origin/main
  - wt-19, task/kolejne-mapy-kucharza-s19: uncommitted changes; no merge git can see on origin/main
  - krajobrazy-krain, task/krajobrazy-krain: uncommitted changes; no merge git can see on origin/main
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/author-report.md: The handoff names D-306 and D-376 as places for rows that their word limit cannot take.
  - reports/author-report.md: Acceptance 3 says „in minutes without stopping”; I watched 49 minutes of the forest run, not a whole run of the map.
  - reports/fix-report.md: `fix.md` says a handoff asking for a walk does not make the fix walk it (WAY-406); the handoff and the coordinator asked for the walk and screenshots, which I did.
  - reports/review-merge-report.md: No other place naming version 54 or 55 as the current one was found in `src`, `guidelines` and `.claude/skills`.
  - reports/review-whole-report.md: `decision:` lines for D-1575, for D-548's new sentence and for D-118's new sentences: none in `tests/`.
  - reports/review-whole-report.md: Tests that name the new conditions or direction: only the files the findings name, and saved-game documents.
  - reports/review-whole-report.md: Glossary headings with the words of a journey, a land or the camp: no hit by heading; not searched further.
