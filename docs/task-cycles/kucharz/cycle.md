# Cycle record — Kucharz

- Task source: a place in the author's private notes) Loop/_zadania/kucharz_loop2.md, ready for cycle 2026-12-28
- Task relation: plan item: plan_projektu_6_loop2.md — kucharz
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, e3bcef95774a12db03308b86aac9283b74fcfbce
- Task branch: task/kucharz
- Status: running

## Two questions at start

- Trust boundary: yes — the files by which a saved game state enters (`src/browser/sim/saved-game.ts`, `carried-*.ts`, `document-checks.ts`, `program-check.ts`) and new sprite files (`assets/sprites/**`, `assets/icons/**`); every code review is told so and checks crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the refinement settled the behaviour, numbers, names and drawings (answers 1-17, Settlements to record 1-3); what is left is how to make it
- Reserved choice: none
- Execution route and reason: planned slices; archetype, meeting, drawings, a new item with minutes, a new action on the map and at the camp, save version and texts do not fit one agent
- Author: none (planned route)
- Strongest class: opus asked, the probe's agent worked on claude-opus-5-6; fixed: opus
- Plan: 27 slices (1, 1b, 2-26), plan-size.md: every slice fits; 1, 13, 16 by ranges of one file
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: FAIL 8e2ba6ed4 (1 Important, 14 Minor), one fix 85b407596, its review PASS; reports/review-whole-report.md, reports/review-fix-report.md
- Review rounds: one fix and review after the whole change; one after the return step
- Weakest-point checks: in each author report and review

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | e3bcef95 | strongest, opus | none | 8d90dd40 | report complete; 31 quotations left to slices 1, 1b | judged by the whole-change review |
| 1 | 8d90dd40 | cheaper, haiku | none | 2665bc3e | pass: clean, in Change, checks with exit codes | judged by the whole-change review |
| 1b | 2665bc3e | cheaper, haiku | none | 0741a3b7 | pass: clean, in Change | judged by the whole-change review |
| 2 | 0741a3b7 | cheaper, haiku | none | 2175a309 | pass: clean, in Change; sweep proof only for one program (handed to a proof agent); the executor also started a full measurement and stopped it at 30 min | judged by the whole-change review |
| 3 | 2175a309 | cheaper, haiku | trust boundary | 198624f2 | pass | PASS 198624f2, 4 Minor (M1 README/skill test claim, M2 test decision lines, M3 cook shield and carrier outside columns 20-44, M4 part map wording), report reports/review-slice-3-report.md |
| 4 | 198624f2 | same, sonnet | trust boundary | f307f03d | pass | PASS f307f03d, 3 Minor, 1 out of scope; report reports/review-slice-4-report.md |
| 5 | af3e6515 | cheaper, haiku | none | c2725fd0 | pass: clean, in Change | judged by the whole-change review |
| 6 | c2725fd0 | cheaper, haiku | none | d9884fd0 | pass: clean; README outside Change (step 7 text) | judged by the whole-change review |
| 7 | d9884fd0 | cheaper, haiku | none | 57d9563c | pass: clean; 3 test files outside Change; short check of forestDeep: can be solved yes, harder than opener yes; walk gaps given to slice 23 | judged by the whole-change review |
| 8 | 57d9563c | strongest, opus | none | e6dfff2b | pass: clean, in Change | judged by the whole-change review |
| 9 | e6dfff2b | same, sonnet | trust boundary | c05445ac | pass | PASS c05445ac, 2 Minor (camp energy at end, added to slice 13; no test holds the 10 minutes) |
| 10 | c05445ac | same, sonnet | trust boundary | 84967d83 | pass | PASS 84967d83, 4 Minor (scene USES_BACKPACK to slice 23, rule-pick-view to 25, hint in slice 21, stale comment in revelations.ts) |
| 11 | 84967d83 | same, sonnet | none | 51917157 | pass: sweep base-head identical; vs e3bcef95 only added lantern: 0 keys; D-71 order for the return step | judged by the whole-change review |
| 12 | 51917157 | same, sonnet | none | b6532f1b | pass | judged by the whole-change review |
| 13 | b6532f1b | same, sonnet | none | 0745779b | pass; saved-game.ts entry refusing the energy stop outside Change (replaced by slice 15); saved-game-camp 5 failures also on the base | judged by the whole-change review |
| 14 | 0745779b | cheaper, haiku | none | 02ef4142 | pass after the answer: module renamed to burning-pieces.ts, files outside Change by that answer | judged by the whole-change review |
| 15 | 02ef4142 | same, sonnet | trust boundary | e8d34c52 | pass | PASS e8d34c52, 1 Minor (energy stop held only in the camp report of the full document) |
| 16 | e8d34c52 | same, sonnet | none | aa20af45 | pass | judged by the whole-change review |
| 17 | aa20af45 | cheaper, haiku | none | 57a46950 | pass; saved-game-made-here outside Change (same cause); report written into the main checkout, moved; guidelines unread, the change being two literals this bears on nothing | judged by the whole-change review |
| 18 | 57a46950 | cheaper, haiku | none | b675d1e3 | pass; discovery and order tests unchanged, the behaviour held by lantern-fire.test.mjs | judged by the whole-change review |
| 19 | b675d1e3 | cheaper, haiku | none | 3b941f30 | pass; all 251 sim test files pass (3413 tests) | judged by the whole-change review |
| 20 | 3b941f30 | cheaper, haiku | none | 5eaa364c6 | pass after two repairs (quotations 77f1cc6f2, content identifier 5eaa364c6) | judged by the whole-change review |
| 21 | 31f003a8 | cheaper, haiku | none | 452a54b6 | pass; rule-picks.ts needed no change; foundation check found 4 bad quotations of slice 20, sent back to its executor; guidelines unread, the change being one hint and a test | judged by the whole-change review |
| 22 | 77f1cc6f2 | cheaper, haiku | none | cab169aea | pass; content-identifiers fails on chronicle-entries.ts of slice 20, sent back; walk before the last move not repeated, slice 23 walks it | judged by the whole-change review |
| 23 | 5eaa364c6 | same, sonnet | none | 42aa3e203 | pass; drawings-list test outside Change; slanted grip (2,4) since (0,5) is transparent; icons.test 14 failures left to slice 24; walk complete | judged by the whole-change review |
| 24 | 42aa3e203 | cheaper, haiku | none | b9765fdb6 | pass; icons.test repaired | judged by the whole-change review |
| 25 | b9765fdb6 | cheaper, haiku | none | ee349270a | pass; memory not checked before queued runs by the executor | judged by the whole-change review |
| 26 | ee349270a | same, sonnet | none | 23dd6075e | pass; sweep differs from e3bcef95 only by the added lantern: 0 keys; progression identical | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 15:49 | start | orchestrator, claude-sonnet-5-6 | frozen task.md | - | branch task/kucharz at e3bcef95; remove_merged_worktrees --apply --target main exit 0 |
| 15:50 | model probe 1 | the-way-stage, claude-opus-5-6 | - | ready | strongest = opus |
| 15:53 | drawings (ahead of the plan) | the-way-stage, opus asked | reports/drawing-handoff.md | reports/drawing-report.md | pending |
| 15:55 | planner | the-way-stage, opus asked | reports/planner-handoff.md | reports/planner-report.md | done with concerns; plan.md reviewed by the orchestrator, go-ahead provisional |
| 16:14 | resource rule | orchestrator | the advisor session: tests in 2 processes, default 5 GB, no --free 10 | - | passed to the running agents and into common-handoff.md |
| 16:15 | foundation entries | the-way-stage, opus asked | reports/foundation-handoff.md | reports/foundation-report.md | pending |
| 16:30 | slice 1 | the-way-stage, haiku asked | reports/slice-1-handoff.md | reports/slice-1-report.md | pending |
| 16:30 | foundation entries, done | the-way-stage, opus | - | reports/foundation-report.md | 8d90dd40; concerns: D-121, D-467 full; D-71 open (return step) |
| 16:40 | slice 1b | the-way-stage, haiku asked | reports/slice-1b-handoff.md | reports/slice-1b-report.md | pending |
| 16:45 | slice 1b done | the-way-stage, haiku | - | reports/slice-1b-report.md | 0741a3b7; the agent refused to write the report file, saved by the orchestrator from its answer |
| 16:46 | slice 2 | the-way-stage, haiku asked | reports/slice-2-handoff.md | reports/slice-2-report.md | pending |
| 16:55 | drawings done | the-way-stage, opus | - | reports/drawing-report.md | 182811e7, b7d4bad4 on task/kucharz-drawings; sheet .runs/show/arkusz-kucharza.png sent to the advisor; agent ran tests of a temp copy outside the queue (rule broken) |
| 18:05 | slice 2 done | the-way-stage, haiku | - | reports/slice-2-report.md | 2175a309, done with concerns |
| 18:06 | sweep proof | the-way-stage, sonnet asked | reports/proof-handoff.md | reports/proof-report.md | pending |
| 18:07 | slice 3 | the-way-stage, haiku asked | reports/slice-3-handoff.md | reports/slice-3-report.md | pending |
| 18:12 | review slice 3 | the-way-stage, sonnet asked | reports/review-slice-3-handoff.md | reports/review-slice-3-report.md | pending |
| 18:25 | slice 4 | the-way-stage, sonnet asked | reports/slice-4-handoff.md | reports/slice-4-report.md | pending |
| 18:30 | sweep proof done | the-way-stage, sonnet | - | reports/proof-report.md | 60 reference programs, seeds 1-500, identical on e3bcef95 and 2175a309; script reports/sweep-all.mjs for later slices; completes the proof of slice 2 |
| 18:35 | the human on the sheet | relayed by the advisor session | - | - | cook stays, hand over face accepted; lantern smaller with a handle (both figures); scarf mended on tilted heads; screenshots of the cook may be public in the request |
| 18:36 | drawings, changes | the-way-stage, opus (resumed) | reports/drawing-2-handoff.md | reports/drawing-2-report.md | pending |
| 19:05 | review slice 4 | the-way-stage, sonnet asked | reports/review-slice-4-handoff.md | reports/review-slice-4-report.md | pending |
| 19:15 | drawings changes done | the-way-stage, opus | - | reports/drawing-2-report.md | 3933ce43 on task/kucharz-drawings-2; before-after sheet sent to the advisor; lantern cell 14x13; cherry-pick at the next slice boundary |
| 19:20 | drawing changes into the branch | orchestrator | - | - | cherry-pick of 3933ce43 as af3e6515, after the review of slice 4; its sprite files are judged by the whole-change review |
| 19:21 | slice 5 | the-way-stage, haiku asked | reports/slice-5-handoff.md | reports/slice-5-report.md | pending |
| 19:30 | slice 5 done | the-way-stage, haiku | - | reports/slice-5-report.md | c2725fd0; held-lantern excluded by name, removal added to the Goal of slice 25 |
| 19:31 | slice 6 | the-way-stage, haiku asked | reports/slice-6-handoff.md | reports/slice-6-report.md | pending |
| 19:40 | slice 6 done | the-way-stage, haiku | - | reports/slice-6-report.md | d9884fd0 |
| 19:41 | slice 7 | the-way-stage, haiku asked | reports/slice-7-handoff.md | reports/slice-7-report.md | pending |
| 20:05 | slice 7 done | the-way-stage, haiku | - | reports/slice-7-report.md | 57d9563c |
| 20:06 | slice 8 | the-way-stage, opus asked | reports/slice-8-handoff.md | reports/slice-8-report.md | pending |
| 20:15 | slice 8 done; slice 9 | the-way-stage, sonnet asked | reports/slice-9-handoff.md | reports/slice-9-report.md | e6dfff2b; slice 9 pending |
| 20:45 | review slice 9 | the-way-stage, sonnet asked | reports/review-slice-9-handoff.md | reports/review-slice-9-report.md | pending |
| 20:55 | slice 10 | the-way-stage, sonnet asked | reports/slice-10-handoff.md | reports/slice-10-report.md | pending |
| 21:20 | review slice 10 | the-way-stage, sonnet asked | reports/review-slice-10-handoff.md | reports/review-slice-10-report.md | pending |
| 21:30 | slice 11 | the-way-stage, sonnet asked | reports/slice-11-handoff.md | reports/slice-11-report.md | pending |
| 21:50 | slice 11 done; slice 12 | the-way-stage, sonnet asked | reports/slice-12-handoff.md | reports/slice-12-report.md | 51917157; slice 12 pending |
| 22:00 | slice 12 done; slice 13 | the-way-stage, sonnet asked | reports/slice-13-handoff.md | reports/slice-13-report.md | b6532f1b; slice 13 pending |
| 22:20 | slice 13 done; slice 14 | the-way-stage, haiku asked | reports/slice-14-handoff.md | reports/slice-14-report.md | 0745779b; slice 14 pending |
| 22:30 | slice 14 question | the-way-stage, haiku | - | reports/slice-14-report.md | content-identifiers fails on the import './lantern.js'; answered: rename the module to burning-pieces.ts (the invariant holds as written); option rejected: exempt import paths |
| 22:40 | slice 14 done; slice 15 | the-way-stage, sonnet asked | reports/slice-15-handoff.md | reports/slice-15-report.md | 02ef4142; slice 15 pending; main still e3bcef95, so the save version becomes 38 |
| 22:50 | review slice 15 | the-way-stage, sonnet asked | reports/review-slice-15-handoff.md | reports/review-slice-15-report.md | pending |
| 23:00 | slice 16 | the-way-stage, sonnet asked | reports/slice-16-handoff.md | reports/slice-16-report.md | pending |
| 23:12 | slice 16 done; slice 17 | the-way-stage, haiku asked | reports/slice-17-handoff.md | reports/slice-17-report.md | aa20af45; slice 17 pending |
| 23:22 | slice 17 done; slice 18 | the-way-stage, haiku asked | reports/slice-18-handoff.md | reports/slice-18-report.md | 57a46950; slice 18 pending |
| 23:30 | slice 19 | the-way-stage, haiku asked | reports/slice-19-handoff.md | reports/slice-19-report.md | pending |
| 23:35 | advisor note | orchestrator | - | - | PR 285 being merged (scene shows only what lies on the character's tile; changes D-316, takes D-1012); main is taken in once: after task/rzeczy-z-pieca merges, else before the whole-change review; decision and save numbers set then |
| 23:45 | slice 19 done; slice 20 | the-way-stage, haiku asked | reports/slice-20-handoff.md | reports/slice-20-report.md | 3b941f30; slice 20 pending |
| 23:55 | slice 20 done; slice 21 | the-way-stage, haiku asked | reports/slice-21-handoff.md | reports/slice-21-report.md | 31f003a8; slice 21 pending |
| 00:05 | slice 21 done; repair of slice 20 | the-way-stage, haiku (resumed) | - | reports/slice-20-report.md | foundation check: 4 quotation errors in lantern-words.test.mjs |
| 00:10 | slice 22 | the-way-stage, haiku asked | reports/slice-22-handoff.md | reports/slice-22-report.md | pending |
| 00:25 | slice 22 done; second repair of slice 20 | the-way-stage, haiku (resumed) | - | reports/slice-20-report.md | content-identifiers |
| 00:40 | slice 23 | the-way-stage, sonnet asked | reports/slice-23-handoff.md | reports/slice-23-report.md | pending |
| 01:10 | slice 23 done; slice 24 | the-way-stage, haiku asked | reports/slice-24-handoff.md | reports/slice-24-report.md | 42aa3e203; slice 24 pending |
| 01:20 | slice 24 done; slice 25 | the-way-stage, haiku asked | reports/slice-25-handoff.md | reports/slice-25-report.md | b9765fdb6; slice 25 pending |
| 01:35 | slice 25 done; slice 26 | the-way-stage, sonnet asked | reports/slice-26-handoff.md | reports/slice-26-report.md | ee349270a; slice 26 pending |
| 01:40 | advisor note | orchestrator | - | - | PR 286 merged (map screen with a character switch), took D-1013 to D-1015; first free D-1016 today. After taking main in: check the cook has a picture in the map screen's character switch and that maps the cook cannot solve carry no 'da wprawe' label |
| 01:55 | reconciliation with main | orchestrator | - | - | decisions renumbered D-1012 to D-1016, D-1013 to D-1017 (0e3703d85, 221 references, counts equal before and after); origin/main 7c87b2e14 (PR 285, 286) merged clean in d03911724; save version stays 38 (main 37); rzeczy-z-pieca not merged yet; merge judged by the whole-change review |
| 01:56 | after-merge check | the-way-stage, sonnet asked | reports/after-merge-handoff.md | reports/after-merge-report.md | pending |
| 02:20 | review of the whole change | the-way-stage, opus | reports/review-whole-handoff.md | reports/review-whole-report.md | pending |
| 02:55 | review of the whole change: FAIL 8e2ba6ed4 | the-way-stage, opus | reports/review-whole-handoff.md | reports/review-whole-report.md | 1 Important (Prettier, slices 20-22), 14 Minor in task, 2 outside |
| 02:57 | fix of the whole review | the-way-stage, sonnet | reports/fix-handoff.md | reports/fix-report.md | pending; choice: sonnet, not the slices' haiku, since the Minor findings ask new simulation tests and a script change, and the haiku slices left guidelines unread and caused the finding |
| 03:15 | fix done; its review | the-way-stage, opus | reports/review-fix-handoff.md | reports/review-fix-report.md | fix 85b407596 (I1, Minor 1-6, 8-10, 7 in comments, 11 in part, 14 contested); review pending |
| 03:25 | review of the fix: PASS 85b407596 | the-way-stage, opus | reports/review-fix-handoff.md | reports/review-fix-report.md | 0 blocking, 1 Minor (unclear comment headquarters.css:492) to the request's list; Minor 14 and the script part of 11 withdrawn |
| 03:27 | return step | the-way-stage, sonnet | reports/return-handoff.md | reports/return-report.md | pending |
| 03:40 | return step done; its review | the-way-stage, opus | reports/review-return-handoff.md | reports/review-return-report.md | 84b4dcb39; review pending |
| 03:55 | review of the return step: FAIL 84b4dcb39 | the-way-stage, opus | reports/review-return-handoff.md | reports/review-return-report.md | 1 Important (D-542 Verification), 3 Minor to the request's list; fix sent to the return step's agent |
| 04:00 | fix of the return step's finding; its review | the-way-stage, opus (resumed) | reports/review-return-report.md | reports/review-return-fix-report.md | 4edc6d72d; review pending |
| 04:10 | review of the return step's fix: PASS 4edc6d72d | the-way-stage, opus | - | reports/review-return-fix-report.md | 0 findings; 3 Minor of the first return review to the request's list |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | When are the cook's drawings made? Arguments of the cycle | early, by one agent ahead of the plan, on its own local branch task/kucharz-drawings in a sub-worktree; the plan takes its commits in | the human asked for the sheet early | first slice of the plan — the sheet waits for the planner and its review | a commit range is taken in by a cherry-pick | drawing, planner |
| Q2 | Rows 12-18 of the plan's Foundation entries are not in the accepted task (planner's question 1) | write them: they follow from what the task settles and leave no way open | planner-report.md | leave the decisions untrue | an entry to correct at the request | foundation entries |
| Q3 | task/rzeczy-z-pieca may merge first (planner's question 2) | do not wait; merge main at the first slice boundary after it merges, before Slice 9 if possible | arguments of the cycle | wait for it | a second reconciliation | slices |
| Q4 | The plan's Choices (plan.md, section Choices) | accepted as proposed, provisional | plan.md | the ways each row names | as each row gives | slices |
| Q5 | Differences between the task's words and main after PR 284 | reconciled: the camp is in the game; save version 37; the making at the camp gets a stop of its own kind for „brak energii natury”; a lack of the lantern stops as a lack of the flint; the lantern lighting keeps the archetype condition in campProgramFor; the required outcome can be established | planner-report.md, camp-pick.ts | stop the cycle | a stop worded otherwise | plan, slices 8, 12, 13 |
| Q6 | Slice 20: the details of a lantern's tile show the heading „Latarenka” and the line „{n}/360 min”, the task says „Latarenka — {n}/360 min” stands in the name and the details | accepted as is: the tile's name holds the whole words and the details follow D-467's one layout for every piece | slice-20-report.md | a separate title for the lantern's details, against the layout of every piece | one view line to change | slices |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | - | - |
| foundation entries | 8d90dd40 | the-way-stage, opus | with the whole change |
| the change | e3bcef95..4edc6d72d | the slice executors, the fix and the return step | PASS 85b407596, PASS 4edc6d72d |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| python -B .the-way/task-cycle/remove_merged_worktrees.py --apply --target main | orchestrator, main checkout | 0; removed praca-w-obozie | - |
| the final gate | CI on the last head of the request | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in Checks of the request's description, not in this copy | full gate not run on this computer |
| node --test --test-concurrency=2 tests/sim/*.test.mjs | review of the whole change, 8e2ba6ed4 | 0; 3413 pass; 15 min 28 s (long) | - |
| python -B .the-way/task-cycle/review_reminder.py origin/main | orchestrator, 4edc6d72d | reminder: yes (170 merges, threshold 60, tag foundation-review/2026-11-13); the backlog holds an open line of the review, so the request carries no reminder | - |
| python -B .the-way/task-cycle/request_check.py, private_paths_check.py on request.md | orchestrator | 0 and 0 | - |

## Return step

Taken by a fresh agent (sonnet): 84b4dcb39, fix of its review 4edc6d72d; reports/return-report.md, reports/review-return-report.md (FAIL, 1 Important, 3 Minor), reports/review-return-fix-report.md (PASS). Settlement rows 1-3 and the projected entries written by the foundation step; D-71 took the order of a lantern minute.

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/287, draft until CI
- Description: request.md; form and private-path checks exit 0
- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - rzeczy-z-pieca | task/rzeczy-z-pieca | uncommitted changes; commits not on origin; no merge on origin/main
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/fix-report.md: `src/browser/view/scene.ts` (Minor 6) does not exist; the reviewer's cut widths of Minor 7 I could not reproduce.
  - reports/planner-report.md: The kind „Narzędzia” or a choice of things in a rule: not found in `src/browser`.
  - reports/planner-report.md: A test of the cook's sprites on the drawings branch: not found yet.
  - reports/planner-report.md: Whether a balance test fails when a third archetype enters the data: not run, so Slice 26 holds the three likely files.
  - reports/return-report.md: whether an expected value changed by a new fixture item counts as a change of "what the test checks" (second row of *Choices*).
  - reports/review-fix-report.md: the cut widths the first reviewer gave for Minor 7 (craftsman 10 px in a fall) do not come out of the author's probe, which gives 2; I ran that probe and got the author's numbers. The comments give no number for the fibre, so nothing rests on it.
  - reports/review-return-report.md: No test that a figure's map stands before a wall that asks for its archetype's work, other than the pair Zbocze and Zbocze — grań: searched by the lines of D-542.
  - reports/review-return-report.md: The handoff names no guideline file and no list of foundation entries; I took the entries from the diff.
  - reports/review-slice-10-report.md: `tests/sim/program-check*.test.mjs` does not exist; the boundary is held by `program-closed-lists` and `saved-game-reader` tests.
  - reports/review-slice-10-report.md: The handoff names no styleguide for the one-line change of `src/browser/view/rule-fault-words.ts` (part `browser-view`); I did not read it.
  - reports/review-slice-3-report.md: A decision or invariant that states the envelope of columns 20-44: none found. It stands in `scene.ts` comments and in tests.
  - reports/review-slice-4-report.md: No decision or invariant states the envelope of columns 20 to 44; it stands in code and test comments only.
  - reports/review-whole-report.md: why `saved-game-rescue version=38 kind=shape` was printed in the after-merge walk (Minor 16). Otherwise none.
  - reports/slice-10-report.md: The *Goal*'s list of tests left failing omits `action-coverage`, `rule-pick-view` and `former-names`.
  - reports/slice-11-report.md: The handoff expects the sweep against e3bcef95 to notice nothing; byte for byte it does, because of the added `lantern: 0` keys (above).
  - reports/slice-13-report.md: the plan's *Change* for Slice 13 lacks `src/browser/sim/saved-game.ts`, which its own `npm run typecheck` needs once the stop kind exists.
  - reports/slice-17-report.md: None of the searched items was missing. The handoff's Read item "foundation entries, row 6" resolves to D-992, present at line 9976 of `foundations/decisions.md`.
  - reports/slice-17-report.md: Unclear: whether the seven passing files of the Change were meant to be touched for the version (the Goal says a passing file stays unchanged; I followed that).
  - reports/slice-18-report.md: The plan's rule "a passing file stays unchanged" against the Goal's wording about discovery and order: resolved as described in the concern, with the recommendation to keep them unchanged.
  - reports/slice-18-report.md: Whether `content-identifiers`, `former-names` and `program-closed-lists` need the lantern: not checked.
  - reports/slice-19-report.md: Foundation entries, row 12 (D-120): the plan's words for it are "an action whose data keep it for archetypes without nature energy", while the D-120 entry as read by excerpt is about archetypes opening character skills. I did not verify the entry's text against the row beyond the excerpt; the slice's change did not depend on it.
  - reports/slice-2-report.md: Looked for another list of the simulation's files besides the table in `guidelines/coding-simulation-module.md` (which must gain the new row): none found.
  - reports/slice-20-report.md: The backpack's count of lanterns: where it is drawn in the view was not located in this slice's files; left unchecked.
  - reports/slice-20-report.md: The Goal's „in the details” against D-467's rule for details (Question 1).
  - reports/slice-22-report.md: Whether the sentence needs a recorded decision (the handoff's Settlements rows 1 to 3 concern other items, and the test carries no `decision:` line). I did not find a decision for this sentence, so the test has none. The orchestrator should confirm.
  - reports/slice-22-report.md: Whether a cook with no known tree sees the sentence anywhere (see the gear-tab caveat above).
  - reports/slice-24-report.md: None unresolved. Note: the handoff says `Foundation entries, row 7 — row 7 — D-290`; I took D-290 as its decision, as stated.
  - reports/slice-26-report.md: The Goal's „the lantern is no thing a program of the craftsman asks the stock for” could mean a fact of the reference programs or that the instrument should leave a named lantern out. It was read as the first, since the second needs a code change that no comparison calls for (concern 2). The Goal's „identical files” does not allow for the zero count a new item adds to every record (concern 1).
  - reports/slice-4-report.md: no decision or invariant states the envelope of columns 20 to 44 (concern 2).
  - reports/slice-6-report.md: The whole-repository sweep of section 1 was not run (see Other places above).
  - reports/slice-6-report.md: Whether any other test catches a pixel of the cook outside its place: `grep` shows that `tests/view/icons.test.mjs`, `tests/view/scene-pictures.test.mjs` and `tests/view/own-save-server.test.mjs` mention the cook, but I did not read them for a pixel check. The step 7 text claims only what `tests/cook-sprites.test.mjs` does, so it holds whatever those files do.
  - reports/slice-7-report.md: The sentence „Kucharz jeszcze nie gotuje” is not in the code (searched `src` and `tests`): expected, Slice 22.
  - reports/slice-7-report.md: Unclear: which wall D-542 means for `forestDeep`. The comment in `maps.ts` says only "the walls that ask for his work (D-542)"; the data gives no name for the wall. Recommend the orchestrator confirm the comment wording with the decision.
