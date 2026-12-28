# Cycle record — Praca w obozie

- Task source: a note in the author's private notes, Status: ready for cycle, copied 2026-12-28 (task.md)
- Task relation: plan item: plan_projektu_6_loop2.md — praca-w-obozie
- Product repository: github.com/mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, 0fb06f6e
- Task branch: task/praca-w-obozie
- Status: running

## Two questions at start

- Trust boundary: yes — src/browser/sim/saved-game.ts (part map, simulation): the save document read from the server; every code review checks crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task settles the behaviour, the settlement rows settle their entries, and the form of the computation (minute by minute, a standing character picking again only after a change) was fixed by the measurement of To do 1; what is left is how to make it
- Reserved choice: none
- Execution route and reason: planned slices — the change spans the simulation, the saved game, the browser view and their tests, more than one agent holds
- Author:
- Strongest class: probe 1 — asked for opus, worked on claude-opus-5-6; fixed: opus (session 4036cc29-4690-4af4-8a8c-b32a77e1a16e)
- Plan: 15 slices after one agent of the Foundation entries; size report plan-size.md exit 0 (slices 2 and 3 by ranges of a test file)
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: FAIL cc456451 (reports/review-whole-report.md), 1 Important, 10 Minor; fix PASS c0d4f3ed (reports/review-whole-fix-report.md)
- Review rounds: none
- Weakest-point checks:

## Human's instructions at start

- Begin with the 5 s time probe. The kiln task (session loop2-piec) is further on and likely merges first: before the merge take main; the save version and decision numbers one above those on main.
- Also add the test of the remark in PR 282: src/browser/sim/carried-save.ts line 647 — an opened map that is no text must mark the list unreadable.
- Stryker runs on small fragments, at most 25 mutants at once. At least 5 GB free before every test or build; tests in 6 processes with at least 10 GB free (heavy.py --free 10), else 2; tests/quality, npm ci and larger test batches in the background through the heavy queue; no full local gate, CI on the request is enough; one browser at a time with at least 6 GB free, headless.
- Questions go to the session of the day's advisor ("Pętla /doradca-dnia"); the rest of the work does not wait for an answer.

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 0fb06f6e | strongest, the-way-stage, asked for opus | — | ee947987 | | judged by the whole-change review |
| 1 | ee947987 | cheaper, the-way-stage, asked for haiku | none | 67c7b423 | pass: clean, 3 files as Change, both checks exit 0, mutant of line 647 killed | judged by the whole-change review |
| 2 | 67c7b423 | same, the-way-stage, asked for sonnet | trust boundary | 49b0885f | pass: clean; Change covered, plus camp-programs.test.mjs (version 35 literal) and foundations/decisions.md (D-206, sent back to it) named in the report | PASS of the fix 49b0885f (reports/review-slice-2-fix-report.md), after FAIL 95b5d16d with 1 Important. Minor, for the whole-change review: no test holds the canonical character key check of carriedCamp; the decision: D-22 line quotes more than its test holds; camp-state.ts has no row in coding-simulation-module.md; byItem repeats the loop in chest |
| 3 | 49b0885f | same, the-way-stage, asked for sonnet | none | fc871607 | pass: clean, 8 files of Change, all checks exit 0 | judged by the whole-change review |
| 4 | fc871607 | cheaper, the-way-stage, asked for haiku | none | 81e76d5d | pass: clean, Change covered plus tests/sim/camp-programs.test.mjs (the new camp description of Zasil), named in the report | judged by the whole-change review |
| 5 | 81e76d5d | same, the-way-stage, asked for sonnet | none | 8e4bfdea | pass: clean, 2 files of Change, checks exit 0; three mutation ranges held 27, 28 and 31 mutants, over the limit of 25 the human set, at most 2 at once | judged by the whole-change review |
| 6 | 8e4bfdea | same, the-way-stage, asked for sonnet | none | e6db9e88 | pass: clean, 3 files of Change, checks exit 0 | judged by the whole-change review |
| 7 | e6db9e88 | strongest, the-way-stage, asked for opus | none | 3835a648 | pass: clean, 3 files of Change, checks exit 0; three mutation ranges held 35, 28 and 41 mutants, over the limit of 25 the human set, 2 processes | judged by the whole-change review |
| 8 | 3835a648 | strongest, the-way-stage, asked for opus | none | b40b1456 | pass: clean, Change covered (loop.test.mjs needed no change), checks exit 0 save two clock cases left to slice 10 as planned | judged by the whole-change review |
| 9 | b40b1456 | same, the-way-stage, asked for sonnet | none | a357f94b | pass: clean, Change covered, plus types.ts (comment of CampCharacter, sent back to it) named; checks and sweep 59 of 59 exit 0; 30 days of 12 characters: all layouts at most 5 s on quiet readings, 12 loops 4.3-4.6 s (8.3 s under load, the base no faster) | judged by the whole-change review; for it: carried-save closes a completed run waiting for Zakoncz without writing satiety and energy to the camp (no such save can exist yet) |
| 10 | a357f94b | same, the-way-stage, asked for sonnet | none | e43c3543 | pass: clean, Change covered, plus page-saved-game and page-screens-by-address tests (red for the new rule) and game-saver.ts (comment, sent back to it) named; checks exit 0; 2 failures of the whole tests/view run mended, the set not run again | judged by the whole-change review |
| 11 | e43c3543 | strongest, the-way-stage, asked for opus | none | 478b8812 | pass: clean, Change covered, plus catching-up.tsx and .css and the two coding guideline files (sent back to it) named; checks exit 0; walk done in a browser | judged by the whole-change review |
| 12 | 478b8812 | same, the-way-stage, asked for sonnet | none | b35cf337 | pass: clean, Change covered, plus coding-browser-module.md (row of camp-lines.ts) named; checks exit 0; walk in both layouts, one screenshot pushed to the screenshot repository | judged by the whole-change review |
| 13 | b35cf337 | cheaper, the-way-stage, asked for haiku | none | f94fd527 | pass: clean, Change covered, plus team-cards.tsx (comment, sent back to it) named; checks exit 0; walk in both layouts | judged by the whole-change review |
| 14 | f94fd527 | same, the-way-stage, asked for sonnet | none | 7627faf2 | pass: clean, Change covered, plus coding-browser-module.md (row) and helpers of away-report.test.mjs named; checks exit 0; walk in both layouts, two screenshots pushed to the screenshot repository | judged by the whole-change review |
| 15 | 7627faf2 | same, the-way-stage, asked for sonnet | none | cc456451 | pass: clean, Change covered, plus one selector of chest-discard.test.mjs and coding-browser-module.md named; checks exit 0; walk in both layouts, two screenshots pushed to the screenshot repository | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-28 06:00 | step 4: remove_merged_worktrees --apply --target main | orchestrator | — | exit 0 | removed szybsze-psucie-strykera |
| 2026-12-28 06:21 | model probe 1 | the-way-stage, claude-opus-5-6 | — | ready | strongest class fixed |
| 2026-12-28 | time probe of the camp minute | the-way-stage, asked for opus | reports/probe-limit-handoff.md | reports/probe-limit-report.md | done: fits in 5 s (0.9 s all working; 5.9 s all standing without the check, 0.13 s with it) |
| 2026-12-28 | plan | the-way-stage, asked for opus | reports/planner-handoff.md | plan.md, plan-size.md, reports/planner-report.md | done with concerns; 19 slices |
| 2026-12-28 | plan review by the orchestrator, planner resumed | the-way-stage, asked for opus | message: entries written before slice 1; classes judged with cheaper = Haiku | plan.md, reports/planner-report.md | revised to 15 slices; accepted, provisional |
| 2026-12-28 | Foundation entries | the-way-stage, asked for opus | reports/entries-handoff.md | reports/entries-report.md | done with concerns: D-1002 to D-1009 (D-1009 split from D-246); resumed once for D-469, D-119, D-193 in D-560's relations; 8cf57e75, ee947987; foundation check 0 errors |
| 2026-12-28 | slice 1 | the-way-stage, asked for haiku | reports/executor-1-handoff.md | reports/executor-1-report.md | dispatched |
| 2026-12-28 | slice 1 returned | the-way-stage, asked for haiku | — | reports/executor-1-report.md | done, 67c7b423 |
| 2026-12-28 | slice 2 | the-way-stage, asked for sonnet | reports/executor-2-handoff.md | reports/executor-2-report.md | dispatched |
| 2026-12-28 | slice 2 returned questions | the-way-stage, asked for sonnet | — | reports/executor-2-report.md | 1cfb5708; question on upper limits answered from D-386; resumed to set D-206 right |
| 2026-12-28 | slice 2 returned | the-way-stage, asked for sonnet | — | reports/executor-2-report.md | done, 1cfb5708, 95b5d16d |
| 2026-12-28 | review of slice 2 (trust boundary) | the-way-stage, asked for opus | reports/review-slice-2-handoff.md | reports/review-slice-2-report.md | dispatched |
| 2026-12-28 | review of slice 2 returned | the-way-stage, asked for opus | — | reports/review-slice-2-report.md | FAIL, 1 blocking, 4 Minor |
| 2026-12-28 | fix of slice 2 | the-way-stage, asked for sonnet (resumed executor) | reports/slice-2-findings.md | reports/executor-2-report.md | dispatched |
| 2026-12-28 | fix of slice 2 returned | the-way-stage, sonnet | reports/slice-2-findings.md | reports/executor-2-fix-report.md | done, 49b0885f |
| 2026-12-28 | review of the fix of slice 2 | the-way-stage, asked for opus (same reviewer) | reports/slice-2-findings.md | reports/review-slice-2-fix-report.md | dispatched |
| 2026-12-28 | review of the fix of slice 2 returned | the-way-stage, opus | — | reports/review-slice-2-fix-report.md | PASS 49b0885f |
| 2026-12-28 | slice 3 | the-way-stage, asked for sonnet | reports/executor-3-handoff.md | reports/executor-3-report.md | dispatched |
| 2026-12-28 | slice 3 returned | the-way-stage, asked for sonnet | — | reports/executor-3-report.md | done, 49da3e8c, fc871607 |
| 2026-12-28 | slice 4 | the-way-stage, asked for haiku | reports/executor-4-handoff.md | reports/executor-4-report.md | dispatched |
| 2026-12-28 | slice 4 returned questions | the-way-stage, asked for haiku | — | reports/executor-4-report.md | 6da5d8e1; D-1007 reads the lighting as 12 times 60 minutes, the task says 8 hours |
| 2026-12-28 | correction of D-1007 | the-way-stage, asked for opus (entries agent resumed) | message | reports/entries-report.md | dispatched |
| 2026-12-28 | D-1007 corrected | the-way-stage, opus | message | reports/entries-report.md | 739eab8b |
| 2026-12-28 | slice 4 returned | the-way-stage, haiku | message with the answer | reports/executor-4-report.md | done, 6da5d8e1, 81e76d5d |
| 2026-12-28 | slice 5 | the-way-stage, asked for sonnet | reports/executor-5-handoff.md | reports/executor-5-report.md | dispatched |
| 2026-12-28 | slice 5 returned | the-way-stage, asked for sonnet | — | reports/executor-5-report.md | done, 8e4bfdea |
| 2026-12-28 | slice 6 | the-way-stage, asked for sonnet | reports/executor-6-handoff.md | reports/executor-6-report.md | dispatched |
| 2026-12-28 | slice 6 returned | the-way-stage, asked for sonnet | — | reports/executor-6-report.md | done, 0006cb6e, e6db9e88 |
| 2026-12-28 | slice 7 | the-way-stage, asked for opus | reports/executor-7-handoff.md | reports/executor-7-report.md | dispatched |
| 2026-12-28 | slice 7 returned | the-way-stage, asked for opus | — | reports/executor-7-report.md | done with concerns, 3835a648 |
| 2026-12-28 | slice 8 | the-way-stage, asked for opus | reports/executor-8-handoff.md | reports/executor-8-report.md | dispatched |
| 2026-12-28 | slice 8 returned | the-way-stage, asked for opus | — | reports/executor-8-report.md | done, b40b1456; 5 s not yet proven on finished code |
| 2026-12-28 | slice 9 | the-way-stage, asked for sonnet | reports/executor-9-handoff.md | reports/executor-9-report.md | dispatched |
| 2026-12-28 | slice 9 returned | the-way-stage, asked for sonnet | — | reports/executor-9-report.md | done with concerns, b4dc3e54, a357f94b |
| 2026-12-28 | slice 10 | the-way-stage, asked for sonnet | reports/executor-10-handoff.md | reports/executor-10-report.md | dispatched |
| 2026-12-28 | slice 10 returned | the-way-stage, asked for sonnet | — | reports/executor-10-report.md | done, 2f107a3c, 672c4c2e, e43c3543 |
| 2026-12-28 | slice 11 | the-way-stage, asked for opus | reports/executor-11-handoff.md | reports/executor-11-report.md | dispatched |
| 2026-12-28 | slice 11 returned | the-way-stage, asked for opus | — | reports/executor-11-report.md | done, f86f231f, b084a178, 478b8812 |
| 2026-12-28 | slice 12 | the-way-stage, asked for sonnet | reports/executor-12-handoff.md | reports/executor-12-report.md | dispatched |
| 2026-12-28 | slice 12 returned | the-way-stage, asked for sonnet | — | reports/executor-12-report.md | done with concerns, b35cf337 |
| 2026-12-28 | slice 13 | the-way-stage, asked for haiku | reports/executor-13-handoff.md | reports/executor-13-report.md | dispatched |
| 2026-12-28 | slice 13 returned | the-way-stage, asked for haiku | — | reports/executor-13-report.md | done, 542fcdf7, f94fd527 |
| 2026-12-28 | slice 14 | the-way-stage, asked for sonnet | reports/executor-14-handoff.md | reports/executor-14-report.md | dispatched |
| 2026-12-28 | slice 14 returned | the-way-stage, asked for sonnet | — | reports/executor-14-report.md | done, e4b4d052, 7627faf2 |
| 2026-12-28 | slice 15 | the-way-stage, asked for sonnet | reports/executor-15-handoff.md | reports/executor-15-report.md | dispatched |
| 2026-12-28 | slice 15 returned | the-way-stage, asked for sonnet | — | reports/executor-15-report.md | done, cc456451; all 15 slices made |
| 2026-12-28 | review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | dispatched, range 0fb06f6e..cc456451 |
| 2026-12-28 | the reviewer mutation run of saved-game.ts 1901-2035 exhausted memory (advisor report); stopped by the orchestrator (PID 33276), the reviewer told to limit memory and run the range again |
| 2026-12-28 | review of the whole change returned | the-way-stage, asked for opus | — | reports/review-whole-report.md | FAIL cc456451: 1 Important (slice 5, camp-pick.ts names the item flint), 10 Minor; memory ran out twice in its mutation runs, those results discarded and repeated under a 3 GB cap |
| 2026-12-28 | fix of the whole-change findings | the-way-stage (slice 5 executor, sonnet), resumed | reports/whole-findings.md | reports/whole-fix-report.md | dispatched |
| 2026-12-28 | fix of the whole-change findings returned | the-way-stage, resumed | — | reports/whole-fix-report.md | done with concerns, e38892d5..c0d4f3ed; finding 10 contested for types.ts line 100; D-250 changed |
| 2026-12-28 | review of that fix | the reviewer of the whole change, resumed | message | reports/review-whole-fix-report.md | dispatched, range cc456451..c0d4f3ed |
| 2026-12-28 | review of the fix returned | the reviewer of the whole change | — | reports/review-whole-fix-report.md | PASS c0d4f3ed; 0 findings left |
| 2026-12-28 | return step | the-way-stage, asked for sonnet | reports/return-handoff.md | reports/return-report.md | dispatched |
| 2026-12-28 | advisor message, not from the human | main holds the furnace task (PR 283, 4a8e461b): save version 36, decisions to D-1001; to check at the merge: a character at the camp makes no thing that needs a furnace, also from an older program, and the work does not stop without a reason. For the request: both timing results (working camp and standing), the guard test against minute by minute, the test of a failed lighting that spends nothing, screenshots of the card and the report, one sentence on D-250 (was, is). Write to the advisor after green CI |
| 2026-12-28 | message of the session loop2-rzeczy-z-pieca, not from the human | when the request is open with its final head, send it the number, the head SHA, the save version and the last decision number; write again after any later change |
| 2026-12-28 | return step returned | the-way-stage, asked for sonnet | — | reports/return-report.md | done with concerns, 9bd688f5, f1cc15a8, 62283d20; new D-1010, D-1011; concern on D-209 beside D-248 |
| 2026-12-28 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md | reports/review-return-report.md | dispatched, range c0d4f3ed..62283d20 |
| 2026-12-28 | review of the return step returned | the-way-stage, asked for opus | — | reports/review-return-report.md | FAIL 62283d20: 1 Important (D-1010 without the case of a game from before the camp), 2 Minor (stray comments of the removed freeze helpers in 11 tests; two comments of game-saver.ts and the glossary entry save time do not say what a catch-up saves); the D-209 concern judged no defect |
| 2026-12-28 | fix of the return step | the return step agent, resumed | reports/return-findings.md | reports/return-report.md | bdb11f05 |
| 2026-12-28 | review of that fix | the reviewer of the return step, resumed | message | reports/review-return-fix-report.md | dispatched, range 62283d20..bdb11f05 |
| 2026-12-28 | review of the fix of the return step returned | the reviewer of the return step | — | reports/review-return-fix-report.md | PASS bdb11f05 |
| 2026-12-28 | renumbering and merge of origin/main | the-way-stage, asked for opus | reports/merge-handoff.md | reports/merge-report.md | dispatched at bdb11f05 |
| 2026-12-28 | reconciliation with origin/main 4a8e461b (PR 283): decisions renumbered D-993→D-1002, D-994→D-1003, D-995→D-1004, D-996→D-1005, D-997→D-1006, D-998→D-1007, D-999→D-1008, D-1000→D-1009, D-1001→D-1010, D-1002→D-1011 (commit d9eafbdf); merge 398d7a6f, save version 37 | the-way-stage, asked for opus | reports/merge-handoff.md | reports/merge-report.md | done, 7709 tests of sim and view pass |
| 2026-12-28 | review of the merge | the-way-stage, asked for opus | reports/review-merge-handoff.md | reports/review-merge-report.md | dispatched |
| 2026-12-28 | request opened as a draft | orchestrator | request.md | https://github.com/mariusznazar/loop2/pull/284 | head 398d7a6f |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Acceptance case "all in the camp": a real chest runs out, so it measures standing (probe report) | Measure both: supplies topped up, and a real chest; loops on Skraj lasu; a computer with no other work. The request gives both, and for the second the naive and the guarded time | day's advisor for the human, not confirmed by the human, 2026-12-28, "1 a" | only endless supplies | the limit is shown for a case the game does not have | planner |
| Q2 | Several characters light the dead fire in one minute | The losers' time is no stop and the report says nothing; no sticks, flint use or energy is spent, held by a test | the same, "2 a"; task To do 6 | a stop with its own reason | a report line missing | planner |
| Q3 | A lighting rule holds but the fire already burns | The next rule is checked; no stop | the same, "3 a" | a stop with a reason | a wrong reason on the card | planner |
| Q4 | Test of the guard against the naive form | A test compares both on several seeds and mixed teams (camp, loops, standing): chest, fire, characters, practice and report identical; a pick is made again after any change of what a condition or action reads | the same message | — | the guarded form drifts from the open game | planner |
| P1 | How to make it (plan) | The camp stands in one field `GameState.camp`, with an entry of a character made only when needed | plan.md, Choices; go-ahead provisional | fields on `Character` — each camp minute would replace the team and draw Siedziba anew | another version of the save | the slices |
| P2 | How to make it (plan) | The camp seed is derived from the game's making time and the character's number, then kept | plan.md, Choices; go-ahead provisional | a new source of randomness | none known | the slices |
| P3 | How to make it (plan) | The reader of older saves carries satiety, energy, fire and the setting, and starts the seed, the action and the report anew | plan.md, Choices; go-ahead provisional | carrying all | an action's minutes lost at a version change | the slices |
| P4 | How to make it (plan) | New camp files beside `program.ts` (792 of 800 lines) and `landing.ts` (`landUse` 195 of 200) | plan.md, Choices; go-ahead provisional | a move slice first | one more file to join | the slices |
| P5 | How to make it (plan) | „Zasil” starts only at a burning fire, as on a map (D-69) | plan.md, Choices; go-ahead provisional | starting it at an extinguished one, as one reading of "To do" 5 allows — a stick would light the fire for free | one condition in slice 5 | the slices |
| P6 | How to make it (plan) | A stop exists only where a rule held and was refused; a hungry character none of whose rules holds shows „W obozie” | plan.md, Choices; go-ahead provisional | hunger always a stop | one condition and its texts | the slices |
| P7 | How to make it (plan) | A making that ended in nothing counts its own length under its reason in the report; the card shows a reason only while the character stands | plan.md, Choices; go-ahead provisional | no time in the report — the task wants the reason there | the numbers of one line | the slices |
| P8 | How to make it (plan) | Words of the reasons and of an action other than making, which the task does not give | plan.md, Choices; go-ahead provisional | asking the human now — cheap to change at the request | texts in one file | the slices |
| P9 | How to make it (plan) | A long catch-up is cut into parts over one unchanged state, blocking the game under the notice | plan.md, Choices; go-ahead provisional | showing the game half caught up — acts would meet a past state | slice 11 anew | the slices |
| P10 | How to make it (plan) | „Przeliczam zdarzenia” only after a load, not after a computer's sleep | plan.md, Choices; go-ahead provisional | cutting every reading into parts | a page still for up to 5 s after a long sleep | the slices |
| P11 | How to make it (plan) | No seam for a test in the pass: one-minute passes are the plain form | plan.md, Choices; go-ahead provisional | a flag that switches the comparison off | none known | the slices |
| P12 | How to make it (plan) | All entries, the two invariants too, are written before slice 1, with the lines `decision:` of existing tests that quote them | plan.md, Choices; go-ahead provisional | an invariant with its test and code in one slice, which WAY-69 allows — tests that stand cite both already | a sentence the code cannot make true is corrected at the return step | the slices |
| Q5 | The plan has the load refuse a camp number above its cap; D-386 keeps balance limits out of the load (executor 2) | Kept as committed: only lower bounds refused, a value above a cap reads as full | D-386, "The simulation keeps the limits of the balance data at the move that would pass them, not the load" | refuse above the cap, as plan slice 2 says | a later lowered limit would refuse saves the game wrote | slice 2, later slices |
| Q6 | How to fix the blocking finding of slice 2: drop the check of the camp action under way, or record an exception in D-213 (review of slice 2) | (a) drop the check; later slices bear an action under way that is no camp action | D-213 allows no new refusal without its change | (b) narrow D-213 by D-992 | an action taken off the camp list runs to its end once | slice 2 fix, slices 6, 7 |
| Q7 | How long does a lighting burn at the camp: D-1007 gives 12 times the map, 720 minutes; the task gives 8 hours (executor 4) | 480 minutes; D-1007 corrected | task To do 4, "Rozpalenie daje 8 godzin" | 720 minutes | the fire burns 4 hours longer than the human set | slice 4, D-1007 |
| Q8 | An action that ends in nothing while another starts at once, or no rule holds: the card shows the next thing, the reason only in the report (executor 7, To do 6 names the card too) | Kept: the card shows one thing, the current action or the reason of a standing character (To do 9); named in the request | task To do 9; planner choice on the card | a reason held on the card beside an action | the player misses a lost making until the report | slice 7, the card slice |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| node --test tests/sim and tests/view, typecheck, build, ESLint, Prettier, foundation_check.py, check_instructions.py | merge agent, 398d7a6f, this computer | 0; 7709 tests pass | full gate, balance, browser, server tests |
| review_reminder.py origin/main | orchestrator, 398d7a6f | 0; reminder: yes (167 merges since foundation-review/2026-11-13); the backlog holds an open line of the review, so no reminder in the description | — |
| cycle_stages.py, cycle_measures.py | orchestrator, session 4036cc29-4690-4af4-8a8c-b32a77e1a16e | 0 | — |
| Final gate | CI on the request’s last head | its result stands in Checks of the request’s description and not in this copy; the cycle has no local time of it | — |

## Return step

Settlements written and their places: reports/return-report.md, table "Settlements written". New D-1010 (state a character returns to the camp with), D-1011 (a reset and the camp), a sentence in D-240, a paragraph in D-248. Commits 9bd688f5, f1cc15a8, 62283d20.

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/284, draft until CI
- Description: request.md; request_check exit 0 (1 run), private_paths_check exit 0 (1 run)
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - piec-rzemieslnika (task/piec-rzemieslnika): commits not on origin; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - testy-karty-i-python (task/testy-karty-i-python): uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base (detached): a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/entries-report.md: the colour of „Praca w obozie stała.” above the tabs: neither the task nor the plan gives it, and D-246 gives `positive` where no loop stopped. Recommended: slice 14 keeps `positive` for „Obóz pracował bez ciebie.” and asks for the other, or names its choice.
  - reports/executor-1-report.md: The frozen task document at the handoff path: not found in the main checkout; not read in the worktree (see Unread material).
  - reports/executor-10-report.md: The *Goal*'s "no longer the one of its last such save" against D-207's "nothing changed since the save last sent": resolved as in Choices.
  - reports/executor-13-report.md: None unresolved.
  - reports/executor-15-report.md: The plan says a number the field takes goes „at once”; the shared field takes it on Enter or leaving. Read as the first choice above.
  - reports/executor-2-report.md: The slice's limits of satiety, energy and `leaveAtLeast` against D-386 (question 1).
  - reports/executor-7-report.md: The plan asks for a frame changed by its functions, while the invariant `simulation-inputs` forbids an exported function to change a value passed to it; the handoff does not name that invariant.
  - reports/executor-9-report.md: The plan's "all at the camp with supplies topped up" does not say how a 60-piece chest is topped up inside one whole catch-up; no public function does it, so I refilled the frame of the camp directly.
  - reports/planner-report.md: Which existing tests build a whole character by hand and so meet hunger at the camp: not settled; slice 8 finds them by running.
  - reports/probe-limit-report.md: The script and layout behind the 26.5 s / 51 microseconds of the task: a similar script is `.runs/project-refinement/nieobecnosc-razem/time.mjs`, but I found no output that ties it to the number.
  - reports/review-slice-2-report.md: No decision found that lets the load refuse an action under way at the camp (finding 1).
  - reports/review-whole-report.md: No report names a browser walk of the plan's To do 8 on the team card.
