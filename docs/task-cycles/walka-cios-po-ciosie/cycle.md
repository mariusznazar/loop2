# Cycle record — walka cios po ciosie

- Task source: the task's note in the author's backlog, accepted whole by the day's advisor for the human on 2026-12-24 (plan journal); frozen copy `task.md`, sha256 109802b85998
- Task relation: plan item: plan_projektu_5_loop2.md — walka-cios-po-ciosie
- Product repository: https://github.com/mariusznazar/loop2.git
- Process pin: `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`
- Target branch and base: main; base `14a5fb05850975f148e9a3b49aac048280d85224` = local `task/krajobrazy-map` b512061f merged with `origin/main` 6f6a61a5 (4303960a) and then 9f486ffc, both before any change of the cycle (the request must not merge before the landscapes task)
- Task branch: task/walka-cios-po-ciosie
- Status: running

## Two questions at start

- Trust boundary: yes — a saved game is a file from outside (`src/browser/sim/saved-game.ts`): the change bounds the computation of fight turns for a hand-edited save; new or changed files under `assets/sprites/**` or `assets/sprite-variants/**`, if any, are a boundary too. Every code review checks crafted input there.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: the task's *Questions carried to cycle*: how animal movements stand in the data; how a turn divides its time between the sides and from what length it is too short to show; how fast the camera comes closer and goes back; whether the camera really comes closer or the scene enlarges a crop; the distance between character and creature outside a blow; how the flying icon and the badge follow a moving camera; where the computation of turns is bounded and cached; how the files are split
- Reserved choice: none
- Execution route and reason: planned slices, judged again after the reviewed spec: seven new units (spec section on files), movements of two characters and every animal, drawings, tests, drawings page and texts exceed what one author holds
- Author: none yet
- Strongest class: session fb2c0ae6-7cf5-4528-aeb0-f9595a379a06: asked opus (named by the human), probe worked on claude-opus-5-6; fixed: opus
- Plan: 29 slices (`plan.md`); size script exit 0, every slice fits (`plan-size.md`); accepted by the orchestrator as provisional go-ahead
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: `reports/review-whole-report.md`, PASS; its fix `reports/review-fix-whole-report.md`, PASS
- Review rounds:
  - findings `reports/review-return-findings.md`, contradiction yes: return step, 91661558..100a6e51, one blocking finding (the character turns its back to a creature that lies); one fix by the return step's agent and a review of the fix
  - findings `reports/review-whole-findings.md`, contradiction no: whole change, 7f8cd661..fb37e297, PASS with 13 Minor; one fix of them by the orchestrator's class and a review of the fix
  - findings `reports/review-slice-8-findings.md`, contradiction yes: slice 8, range ed19567d..0c5e7040, two blocking findings (the face at „Załóż”; D-720 untrue); fix by the executor's class and review of the fix
  - spec `reports/spec-findings.md`: the spec review failed with five findings (`reports/review-spec-report.md`); the designer revised once and the same reviewer passed the revision (`reports/review-spec-revision-report.md`)
  - review `reports/review-correction-1-report.md`, PASS: correction 1 and the merge of `main` before it, range 5c397562..1b0a66fc, 2 Minor
  - findings `reports/ci-red-findings.md`, contradiction no: red CI on 604c4a68, one blocking finding (the token-values invariant); fix f3d4ed93 and its review together with the merge of PR 256, range 604c4a68..47b4fa70, `reports/review-merge-5-report.md`, PASS
- Weakest-point checks: none yet

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 14a5fb05 | opus, agent of the entries | — | 55ea999b | judged by the review of slice 1 or the whole change |
| 1 | 14a5fb05 | claude-sonnet-5-6 | none | 8c810904 | range and files match *Change*; build and tests unchecked | judged by the whole-change review |
| 2 | 8c810904 | claude-sonnet-5-6 | trust boundary | a63fefae | range and files match *Change*; checks with exit codes; size failure on the base too, fixed by the later merge of the landscapes | PASS; Minor: the rule behind *not yet* is in no foundation entry |
| 3 | bdca4524 | claude-sonnet-5-6 | none | 072606f8 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 4 | 072606f8 | claude-opus-5-6 | trust boundary | a5e7c46a | range and files match *Change*; checks with exit codes | PASS; Minor: frame 9 of the loss of balance close to the held-off bite |
| 5 | d573cef0 | claude-opus-5-6 | trust boundary | 109ad7e9 | range and files match *Change*; checks with exit codes | PASS; Minor: fox hind leg apart in threat and hurt; slit in the bear's dodge |
| 6 | 109ad7e9 | claude-sonnet-5-6 | trust boundary | e0d26078 | range and files match *Change*; checks with exit codes | PASS; Minor: the skill's path of THINGS; the straight spear short, spear and club 1 px below the boots |
| 7 | e0d26078 | claude-sonnet-5-6 | none | ed19567d | range; two files outside *Change*, a call each, passed to the whole-change review | judged by the whole-change review |
| 8 | ed19567d | claude-opus-5-6 | none | 1e867923 | range; files outside *Change* for the taking of task 8's pictures | FAIL then PASS of the fix; Minor: face test counts skin only; the skill lags; one more from the first review, resolved by the fix |
| 9 | 1e867923 | claude-opus-5-6 | trust boundary | bb629667 | range and files match *Change*; checks with exit codes | PASS; Minor: the standing box in no data (slice 11); startsAtMs and a shortened turn (slice 13) |
| 11 | bb629667 | claude-sonnet-5-6 | none | 1b9810c5 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 12 | 065ebb42 | claude-sonnet-5-6 | none | f87a661c | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 13 | f87a661c | claude-opus-5-6 | none | 8bbb2bf3 | range; one comment outside *Change* | judged by the whole-change review |
| 14 | 8bbb2bf3 | claude-opus-5-6 | none | 99e2e923 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 15 | 99e2e923 | claude-sonnet-5-6 | none | d85279f6 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 16 | e77be373 | claude-sonnet-5-6 | none | 6a6b852f | range; one test outside *Change* (scene-round.test.mjs) | judged by the whole-change review |
| 17 | 6a6b852f | claude-sonnet-5-6 | none | 087c9abf | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 18 | 087c9abf | claude-sonnet-5-6 | none | 544423a5 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 19 | 544423a5 | claude-sonnet-5-6 | none | 58e36fbb | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 20 | 58e36fbb | claude-sonnet-5-6 | none | 62d7329c | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 21 | 62d7329c | claude-sonnet-5-6 | none | b1ba40d4 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 22 | b1ba40d4 | claude-sonnet-5-6 | none | ebf96c39 | range; two files outside *Change*, passed to the whole-change review | judged by the whole-change review |
| 23 | ebf96c39 | claude-sonnet-5-6 | none | a8cf3b02 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 24 | a8cf3b02 | claude-opus-5-6 | none | a0e03776 | range; checks with exit codes | judged by the whole-change review |
| 25 | 42efaf7b | claude-sonnet-5-6 | none | 805ae614 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 26 | 805ae614 | claude-sonnet-5-6 | none | f1f23da2 | range and files match *Change*; checks with exit codes | judged by the whole-change review |
| 27 | f1f23da2 | claude-sonnet-5-6 | none | b14d8253 | range; one test helper outside *Change* | judged by the whole-change review |
| 28 | b14d8253 | claude-opus-5-6 | none | 9acbd393 | range; checks with exit codes | judged by the whole-change review |
| 29 | 58b52c62 | claude-sonnet-5-6 | none | fb37e297 | range and files match *Change*; checks with exit codes | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-24 03:06 | start | orchestrator, claude-sonnet-5-6 | task, plan journal | — | worktree and branch created, record made |
| 2026-12-24 03:06 | model probe 1 | the-way-stage, claude-opus-5-6 | answer ready | — | strongest class fixed: opus |
| 2026-12-24 | designer of the spec | the-way-stage, claude-opus-5-6 | `reports/designer-handoff.md`, write-spec | `reports/designer-report.md`, `spec.md` | done; styleguide read in part, carried to the spec's reviewer |
| 2026-12-24 | review of the spec | the-way-stage, claude-opus-5-6 | `reports/review-spec-handoff.md`, write-spec | `reports/review-spec-report.md` | FAIL, five findings |
| 2026-12-24 | revision of the spec | designer resumed | `reports/spec-findings.md`, `spec-reviewed.md` | `spec.md`, `reports/designer-revision-report.md` | PASS |
| 2026-12-24 | planner | the-way-stage, claude-opus-5-6 | `reports/planner-handoff.md`, plan-task | `plan.md`, `plan-size.md`, `reports/planner-report.md` | done with concerns; plan reviewed and accepted |
| 2026-12-24 | merge of main | orchestrator | `origin/main` 9f486ffc (CI split over machines) | 14a5fb05 | no conflict |
| 2026-12-24 | foundation entries | the-way-stage, claude-opus-5-6 | `reports/foundation-handoff.md`, foundation step | `reports/foundation-report.md` | done, 55ea999b; 16 test quotations red until slice 1 |
| 2026-12-24 | executor of slice 1 | the-way-stage, claude-sonnet-5-6 | `reports/executor-1-handoff.md`, make-change | `reports/executor-1-report.md` | done with concerns, 8c810904; build and tests not run (queue), carried to slice 2 |
| 2026-12-24 04:20 | executor of slice 2 | the-way-stage, claude-sonnet-5-6 | `reports/executor-2-handoff.md`, make-change | `reports/executor-2-report.md` | done with concerns, a63fefae; size test red on maps.ts, on the base too, fixed on the landscapes branch (3848f76f) |
| 2026-12-24 | review of slice 2 | the-way-stage, claude-opus-5-6 | `reports/review-slice-2-handoff.md`, review-change | `reports/review-slice-2-report.md` | dispatched |
| 2026-12-24 04:30 | end of slice 2 | orchestrator | — | `reports/executor-2-report.md` | review PASS a63fefae, one Minor (reports/review-slice-2-report.md); then landscapes 7fbe0c65 merged cleanly (bdca4524), foundation check 0 errors, size script: every slice fits |
| 2026-12-24 04:30 | executor of slice 3 | the-way-stage, asked per the plan | `reports/executor-3-handoff.md`, make-change | `reports/executor-3-report.md` | dispatched |
| 2026-12-24 04:34 | end of slice 3 | orchestrator | — | `reports/executor-3-report.md` | done with concerns, 072606f8; the skill loop2-scene-art still speaks of CREATURE_FIGURES, which slice 29 changes (its Goal already says so) |
| 2026-12-24 04:34 | executor of slice 4 | the-way-stage, asked per the plan | `reports/executor-4-handoff.md`, make-change | `reports/executor-4-report.md` | dispatched |
| 2026-12-24 04:45 | end of slice 4 | orchestrator | — | `reports/executor-4-report.md` | done, a5e7c46a |
| 2026-12-24 | review of slice 4 | the-way-stage, claude-opus-5-6 | `reports/review-slice-4-handoff.md`, review-change | `reports/review-slice-4-report.md` | dispatched |
| 2026-12-24 04:48 | end of slice 4 | orchestrator | — | `reports/executor-4-report.md` | review PASS, one Minor (first half of the loss of balance looks close to the held-off bite, reports/review-slice-4-report.md) |
| 2026-12-24 | merge of main (b6d9a9f5) | the-way-stage, claude-opus-5-6 | `reports/merge-1-handoff.md`, make-change | `reports/merge-1-report.md` | conflicts in 7 files; done, a969e063; slice 10 falls out (the trial is gone); simulation-isolation red since slice 3; mismatches of later slices listed in the report and copied into their handoffs |
| 2026-12-24 | fix of a defect of slice 3 | the-way-stage, claude-sonnet-5-6 | `reports/fix-isolation-handoff.md`, make-change | `reports/fix-isolation-report.md` | dispatched |
| 2026-12-24 05:11 | end of slice 4 | orchestrator | — | `reports/executor-4-report.md` | review PASS; merge a969e063; isolation fix d573cef0 (reports/fix-isolation-report.md) |
| 2026-12-24 05:11 | executor of slice 5 | the-way-stage, asked per the plan | `reports/executor-5-handoff.md`, make-change | `reports/executor-5-report.md` | dispatched |
| 2026-12-24 05:31 | end of slice 5 | orchestrator | — | `reports/executor-5-report.md` | done, 109ad7e9; a last build and test started at 4.9 GB free, under the 5 GB limit |
| 2026-12-24 | review of slice 5 | the-way-stage, claude-opus-5-6 | `reports/review-slice-5-handoff.md`, review-change | `reports/review-slice-5-report.md` | dispatched |
| 2026-12-24 05:37 | end of slice 5 | orchestrator | — | `reports/executor-5-report.md` | review PASS, two Minor (fox hind leg apart in frames 0, 1, 6; slit in the bear's dodge frame 5) and one out of scope (the skill's CREATURE_FIGURES), reports/review-slice-5-report.md |
| 2026-12-24 05:37 | executor of slice 6 | the-way-stage, asked per the plan | `reports/executor-6-handoff.md`, make-change | `reports/executor-6-report.md` | dispatched |
| 2026-12-24 05:46 | end of slice 6 | orchestrator | — | `reports/executor-6-report.md` | done with concerns, e0d26078; the skill still says THINGS is in figures.ts (slice 29 changes it) |
| 2026-12-24 | review of slice 6 | the-way-stage, claude-opus-5-6 | `reports/review-slice-6-handoff.md`, review-change | `reports/review-slice-6-report.md` | dispatched |
| 2026-12-24 05:51 | end of slice 6 | orchestrator | — | `reports/executor-6-report.md` | review PASS, two Minor (skill says THINGS is in figures.ts; the spear held straight reads as a dart and hanging spear and club end 1 px below the boots), reports/review-slice-6-report.md |
| 2026-12-24 05:51 | executor of slice 7 | the-way-stage, asked per the plan | `reports/executor-7-handoff.md`, make-change | `reports/executor-7-report.md` | dispatched |
| 2026-12-24 05:55 | end of slice 7 | orchestrator | — | `reports/executor-7-report.md` | done with concerns, ed19567d; two files outside *Change* (scene-pictures.ts, movement-rows.ts) pass their table of held things; the skill lacks targetInHand and readiness, added to the Goal of slice 29 |
| 2026-12-24 05:55 | executor of slice 8 | the-way-stage, asked per the plan | `reports/executor-8-handoff.md`, make-change | `reports/executor-8-report.md` | dispatched |
| 2026-12-24 06:22 | end of slice 8 | orchestrator | — | `reports/executor-8-report.md` | done with concerns, ccb96c81 and 0c5e7040; „Załóż” and the pictures of dressing, compress and belt taken unchanged from the branch of task 8 (assets/sprites, a trust boundary), so D-720 and D-832 exceptions are untrue (added to slice 27); a browser opened once at 5.2 GB free against 6; a slice review added for the trust boundary |
| 2026-12-24 | review of slice 8 | the-way-stage, claude-opus-5-6 | `reports/review-slice-8-handoff.md`, review-change | `reports/review-slice-8-report.md` | dispatched |
| 2026-12-24 | review of slice 8 | the-way-stage, claude-opus-5-6 | `reports/review-slice-8-handoff.md` | `reports/review-slice-8-report.md` | FAIL, two blocking, three Minor |
| 2026-12-24 | fix of slice 8 | the executor of slice 8 resumed | `reports/review-slice-8-findings.md` | `reports/executor-8-fix-report.md` | dispatched |
| 2026-12-24 06:37 | end of slice 8 | orchestrator | — | `reports/executor-8-report.md` | fix 1e867923, review of the fix PASS (reports/review-slice-8-fix-report.md), one new Minor (the face test counts skin pixels alone) |
| 2026-12-24 06:37 | executor of slice 9 | the-way-stage, asked per the plan | `reports/executor-9-handoff.md`, make-change | `reports/executor-9-report.md` | dispatched |
| 2026-12-24 06:49 | end of slice 9 | orchestrator | — | `reports/executor-9-report.md` | done with concerns, bb629667; the standing box of a creature is in no data, added to the Goal of slice 11 |
| 2026-12-24 | review of slice 9 | the-way-stage, claude-opus-5-6 | `reports/review-slice-9-handoff.md`, review-change | `reports/review-slice-9-report.md` | dispatched |
| 2026-12-24 06:54 | end of slice 9 | orchestrator | — | `reports/executor-9-report.md` | review PASS, two Minor (no standing box of a creature in the data, carried to slice 11; startsAtMs says nothing of a shortened turn, carried to slice 13), reports/review-slice-9-report.md; slice 10 falls out (merge of main removed the trial) |
| 2026-12-24 06:54 | executor of slice 11 | the-way-stage, asked per the plan | `reports/executor-11-handoff.md`, make-change | `reports/executor-11-report.md` | dispatched |
| 2026-12-24 | „Załóż” of task 8 (ec174e92) | the-way-stage, claude-sonnet-5-6 | `reports/belt-handoff.md` | `reports/belt-report.md` | done, 065ebb42; a picture under assets/sprites changed, taken unchanged from task 8, for the whole-change review |
| 2026-12-24 07:04 | end of slice 11 | orchestrator | — | `reports/executor-11-report.md` | done with concerns, 1b9810c5; CREATURE_BOXES read by nothing yet, the scene loads the new pictures and draws none |
| 2026-12-24 07:08 | end of slice 11 | orchestrator | — | `reports/executor-11-report.md` | done with concerns, 1b9810c5 |
| 2026-12-24 07:08 | executor of slice 12 | the-way-stage, asked per the plan | `reports/executor-12-handoff.md`, make-change | `reports/executor-12-report.md` | dispatched |
| 2026-12-24 07:13 | end of slice 12 | orchestrator | — | `reports/executor-12-report.md` | done, 0074862e and f87a661c |
| 2026-12-24 07:13 | executor of slice 13 | the-way-stage, asked per the plan | `reports/executor-13-handoff.md`, make-change | `reports/executor-13-report.md` | dispatched |
| 2026-12-24 07:25 | end of slice 13 | orchestrator | — | `reports/executor-13-report.md` | done with concerns, 8bbb2bf3; with „Szron” and „Rozbłysk” the loss shows before the spell (scene-turn-looks.ts, slice 12), added to slice 14; a comment outside *Change* in fight-effects.ts, asked for by the *Goal* |
| 2026-12-24 07:25 | executor of slice 14 | the-way-stage, asked per the plan | `reports/executor-14-handoff.md`, make-change | `reports/executor-14-report.md` | dispatched |
| 2026-12-24 07:36 | end of slice 14 | orchestrator | — | `reports/executor-14-report.md` | done, 99e2e923; mends the fault of „Szron” with „Rozbłysk” |
| 2026-12-24 07:36 | executor of slice 15 | the-way-stage, asked per the plan | `reports/executor-15-handoff.md`, make-change | `reports/executor-15-report.md` | dispatched |
| 2026-12-24 07:44 | end of slice 15 | orchestrator | — | `reports/executor-15-report.md` | done with concerns, d85279f6; two gaps (length of a step, signs a turn begins with) added to slice 20 |
| 2026-12-24 | merge of origin/main b2e70fd8 (small screen fixes) | the orchestrator | - | - | e77be373; one conflict in D-147, both sides joined; foundation check, typecheck, build and 3888 view and sim tests pass |
| 2026-12-24 07:50 | end of slice 15 | orchestrator | — | `reports/executor-15-report.md` | done with concerns, d85279f6 |
| 2026-12-24 07:50 | executor of slice 16 | the-way-stage, asked per the plan | `reports/executor-16-handoff.md`, make-change | `reports/executor-16-report.md` | dispatched |
| 2026-12-24 08:13 | end of slice 16 | orchestrator | — | `reports/executor-16-report.md` | done with concerns, 94189e40 and 6a6b852f; walk passes in both layouts; a test run started outside the queue and was stopped; D-316 side rule added to slice 21; the fox and mushroom between two places left (Q-14) |
| 2026-12-24 08:13 | executor of slice 17 | the-way-stage, asked per the plan | `reports/executor-17-handoff.md`, make-change | `reports/executor-17-report.md` | dispatched |
| 2026-12-24 08:18 | end of slice 17 | orchestrator | — | `reports/executor-17-report.md` | done, 087c9abf; typecheck and build ran in the foreground |
| 2026-12-24 08:18 | executor of slice 18 | the-way-stage, asked per the plan | `reports/executor-18-handoff.md`, make-change | `reports/executor-18-report.md` | dispatched |
| 2026-12-24 08:26 | end of slice 18 | orchestrator | — | `reports/executor-18-report.md` | done, 544423a5; typecheck and build ran in the foreground |
| 2026-12-24 08:26 | executor of slice 19 | the-way-stage, asked per the plan | `reports/executor-19-handoff.md`, make-change | `reports/executor-19-report.md` | dispatched |
| 2026-12-24 08:31 | end of slice 19 | orchestrator | — | `reports/executor-19-report.md` | done with concerns, c4b61841 and 58e36fbb; scene-timeline.ts at 798 of 800 lines, moving a part out added to slices 21 to 23 |
| 2026-12-24 08:31 | executor of slice 20 | the-way-stage, asked per the plan | `reports/executor-20-handoff.md`, make-change | `reports/executor-20-report.md` | dispatched |
| 2026-12-24 08:42 | end of slice 20 | orchestrator | — | `reports/executor-20-report.md` | done with concerns, 62d7329c; the host's reading after an ended scene and turns at every reading carried to slice 24; scene-memory.ts at 742 of 800 lines carried to slice 22; one formula twice (scene-memory.ts, scene-picture.ts) left to the whole-change review |
| 2026-12-24 08:42 | executor of slice 21 | the-way-stage, asked per the plan | `reports/executor-21-handoff.md`, make-change | `reports/executor-21-report.md` | dispatched |
| 2026-12-24 08:58 | end of slice 21 | orchestrator | — | `reports/executor-21-report.md` | done with concerns, 39e69598, 6d77c5fc, b1ba40d4; part of scene-timeline.ts moved to scene-thing.ts; D-316 edited for the side the creature runs in from; the badge in a fight untested; two lines of the styleguide added to slice 29 |
| 2026-12-24 08:58 | executor of slice 22 | the-way-stage, asked per the plan | `reports/executor-22-handoff.md`, make-change | `reports/executor-22-report.md` | dispatched |
| 2026-12-24 09:07 | end of slice 22 | orchestrator | — | `reports/executor-22-report.md` | done with concerns, ebf96c39; two files outside *Change* (scene-fight-shown.ts, scene-fight-frame.ts); a line of the styleguide added to slice 29 |
| 2026-12-24 09:07 | executor of slice 23 | the-way-stage, asked per the plan | `reports/executor-23-handoff.md`, make-change | `reports/executor-23-report.md` | dispatched |
| 2026-12-24 09:14 | end of slice 23 | orchestrator | — | `reports/executor-23-report.md` | done, efe9bdcd and a8cf3b02; no test covers the rectangle scene-host.ts passes to the stage (added to slice 24) |
| 2026-12-24 09:14 | executor of slice 24 | the-way-stage, asked per the plan | `reports/executor-24-handoff.md`, make-change | `reports/executor-24-report.md` | dispatched |
| 2026-12-24 09:43 | end of slice 24 | orchestrator | — | `reports/executor-24-report.md` | done, bb5c54a9 and a0e03776; walk in both layouts on the maps with attacks, no fault; the last typecheck and build ran outside the queue |
| 2026-12-24 | merge of origin/main 5e6e31a2 (PR 257, movements of the other actions) | the-way-stage, claude-opus-5-6 | `reports/merge-2-handoff.md` | `reports/merge-2-report.md` | 42efaf7b; 6351 of 6352 view and sim tests, the red one (drawings-unit.test.mjs:319) from slice 23, added to slice 25 |
| 2026-12-24 10:10 | end of slice 24 | orchestrator | — | `reports/executor-24-report.md` | done, bb5c54a9 and a0e03776 |
| 2026-12-24 10:10 | executor of slice 25 | the-way-stage, asked per the plan | `reports/executor-25-handoff.md`, make-change | `reports/executor-25-report.md` | dispatched |
| 2026-12-24 10:37 | end of slice 25 | orchestrator | — | `reports/executor-25-report.md` | done, 805ae614; short walk passes; the credit still names the cloud of the fight, added to slice 26 |
| 2026-12-24 10:37 | executor of slice 26 | the-way-stage, asked per the plan | `reports/executor-26-handoff.md`, make-change | `reports/executor-26-report.md` | dispatched |
| 2026-12-24 10:49 | end of slice 26 | orchestrator | — | `reports/executor-26-report.md` | done, 8a8bb3da and f1f23da2 |
| 2026-12-24 10:49 | executor of slice 27 | the-way-stage, asked per the plan | `reports/executor-27-handoff.md`, make-change | `reports/executor-27-report.md` | dispatched |
| 2026-12-24 10:55 | end of slice 27 | orchestrator | — | `reports/executor-27-report.md` | done, b14d8253; one file outside *Change* (tests/view/fight-kinds.mjs) |
| 2026-12-24 10:55 | executor of slice 28 | the-way-stage, asked per the plan | `reports/executor-28-handoff.md`, make-change | `reports/executor-28-report.md` | dispatched |
| 2026-12-24 11:46 | end of slice 28 | orchestrator | — | `reports/executor-28-report.md` | done, 9acbd393; full walk on the graphics card, starting values stand; one fault fixed (the fire over a low creature), two files outside *Change*; four screenshots pushed to the public screenshots repository as the play skill directs; styleguide not read by the executor |
| 2026-12-24 | merge of origin/main 7f8cd661 (PR 258, landscapes) | the-way-stage, claude-opus-5-6 | `reports/merge-3-handoff.md` | `reports/merge-3-report.md` | 58b52c62; 11 conflicts, 6363 of 6363 view and sim tests, scene stills 12; walk on three maps readable; at 360 px stun stars faint on the pale bones, the stick a thin line |
| 2026-12-24 12:12 | end of slice 28 | orchestrator | — | `reports/executor-28-report.md` | done, 9acbd393 |
| 2026-12-24 12:12 | executor of slice 29 | the-way-stage, asked per the plan | `reports/executor-29-handoff.md`, make-change | `reports/executor-29-report.md` | dispatched |
| 2026-12-24 12:16 | end of slice 29 | orchestrator | — | `reports/executor-29-report.md` | done, fb37e297 |
| 2026-12-24 | review of the whole change, 7f8cd661..fb37e297 | the-way-stage, claude-opus-5-6 | `reports/review-whole-handoff.md` | `reports/review-whole-report.md` | PASS, 13 Minor, 2 out of scope |
| 2026-12-24 | fix of the Minor findings of the whole change | the-way-stage, claude-sonnet-5-6 | `reports/fix-whole-handoff.md` | `reports/fix-whole-report.md` | 91661558, done with concerns; a sentence added to D-830, the cycle's own |
| 2026-12-24 | review of the fix of the Minor findings, fb37e297..91661558 | the reviewer of the whole change resumed | `reports/fix-whole-report.md` | `reports/review-fix-whole-report.md` | PASS, two Minor left |
| 2026-12-24 | reading of the decisions the review of the whole change left unread | the-way-stage, claude-opus-5-6 | `reports/review-unread-handoff.md` | `reports/review-unread-report.md` | PASS, no finding; the seven decisions read whole, the gap of the whole review closed |
| 2026-12-24 | return step | the-way-stage, claude-sonnet-5-6 | `reports/return-handoff.md` | `reports/return-report.md` | done, 100a6e51; a new binding sentence in D-316, the cycle's |
| 2026-12-24 | review of the return step, 91661558..100a6e51 | the-way-stage, claude-opus-5-6 | `reports/review-return-handoff.md` | `reports/review-return-report.md` | FAIL, one blocking (D-316 says more than the code does), three Minor |
| 2026-12-24 | fix of the return step | the agent of the return step resumed | `reports/review-return-findings.md` | `reports/return-fix-report.md` | d59710be; the held „Zbierz” turns its back to the prop at the stop, put before the human |
| 2026-12-24 | review of the fix of the return step, 100a6e51..d59710be | the reviewer of the return step resumed | `reports/return-fix-report.md` | `reports/review-return-fix-report.md` | PASS, one Minor (the held „Zbierz”) |
| 2026-12-24 | merge of origin/main c15ceb31 (PR 254, shorter checks) | the orchestrator | - | - | c3d79591, no conflict; main brought the balance instrument, the test runner and its tests, documents; no product code; README.md and foundations/decisions.md joined by git alone; no review of the merge since the reviewed code did not change; typecheck, build, foundation and instruction checks and two view test files pass |
| 2026-12-24 | correction 1 started on a comment of the day's advisor (issuecomment-8032349358, „jeszcze niepotwierdzone przez Mariusza”) | the orchestrator | `reports/correction-1-remarks.md` | - | points 1 and 5 to correct, with main merged; points 2 to 4 let through |
| 2026-12-24 | correction 1: merge of origin/main d93b9cc1 (PR 259, enchanting) | the-way-stage, asked for opus | `reports/merge-4-handoff.md` | `reports/merge-4-report.md` | 4a807f95; three text conflicts; 6466 view and sim tests pass; no renumbering; the merge reviewed together with the correction |
| 2026-12-24 | correction 1 | the-way-stage, claude-opus-5-6 asked | `reports/correction-1-remarks.md` | `reports/correction-1-report.md` | 1b0a66fc, done with one concern (the fire sign stands for „płomyk”, which no sign of a spell means) |
| 2026-12-24 | review of correction 1 and of the merge, 5c397562..1b0a66fc | the-way-stage, claude-opus-5-6 asked | `reports/review-correction-1-handoff.md` | `reports/review-correction-1-report.md` | PASS 1b0a66fc, 2 Minor, not fixed (a correction's Minor goes to the request's list) |
| 2026-12-24 | CI red on 604c4a68 (part 1, the token-values invariant); fix of it | the-way-stage, claude-sonnet-5-6 asked | `reports/ci-red-findings.md` | `reports/ci-red-report.md` | f3d4ed93; a shader comment reworded; invariants 207, quality 123, view 3939 pass; reviewed with the merge after it |
| 2026-12-24 | merge of origin/main with PR 256 (hints of errors) | the-way-stage, claude-opus-5-6 asked | `reports/merge-5-handoff.md` | `reports/merge-5-report.md` | 47b4fa70; one conflict in imports; 6748 view and sim, 207 invariant, quality tests pass |
| 2026-12-24 | review of the fix of the red CI and of the merge of PR 256 | the-way-stage, claude-opus-5-6 asked | `reports/review-merge-5-handoff.md` | `reports/review-merge-5-report.md` | PASS 47b4fa70, no findings |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q-1 | Plan row 6 depends on task 3 (landscapes), which is not done (WAY-144) | start from the branch of task 3, merge only after it | plan journal 2026-12-24 "runda 3": the cycle of task 6 may start from the landscapes branch before its merge, and merges after it; the same in the human's start arguments and the task's *Context* | wait for task 3 | rework where task 3 changes the shared files | all |
| Q-2 | Run `remove_merged_worktrees.py --apply` (step 4)? | not run | start arguments: other worktrees are read-only for this session | run it | directories of finished tasks stay until a later cycle | step 4 |
| Q-3 | Run the gate on the base (step 4)? | not run; no full gate on this computer | start arguments: no full gate locally, CI on the request is enough; memory is nearly full | run `npm test` on the base | a test already failing on the base is learnt only from CI, then run alone on the base | step 4, step 10 |
| Q-4 | Target of the request | main, as a draft that says not to merge before the landscapes task | `.github/workflows/tests.yml` runs on requests into main only | into `task/krajobrazy-map`, which has no CI and is not on origin | the request's diff holds the landscapes commits until that task merges | step 12 |
| Q-5 | Spec (revision): with „Rozbłysk”, a creature can lose the turn in which the spell hits it; the task (Q9) says the loss shows through the whole turn | the lost turn begins with the spell; before it the creature stands still and does not threaten | `reports/review-spec-revision-report.md`; `src/browser/sim/combat-spells.ts` | show the loss from the turn start, before its cause | one line of the plays of a turn | the spec, plan, author |
| Q-6 | Class of the slices the planner left `cheaper` | `same` (Sonnet) | the orchestrator works on Sonnet; `cheaper` would be Haiku | keep cheaper | higher cost of tokens | plan |
| Q-7 | Take the unmerged branch of task 7 before slice 3, as the planner advises | no; merge `main` again if task 7 has merged by then | start arguments name only the landscapes branch and `main`; other work is read-only | merge `task/zbieranie-kazdego-zasobu` | conflicts in the movement files at the later merge | slices 3 to 10 |
| Q-8 | Class of the agent of the plan's *Foundation entries* | opus | the entries are binding text the human accepts by merging | Sonnet | higher cost of tokens | foundation entries |
| Q-9 | The shared queue of heavy commands made the build of slice 1 wait 30 minutes; does the wait count to the 30 minutes of a run (WAY-255)? | no: the run starts when the queue starts the command; asked the advisor; answer 2026-12-24: build and typecheck run outside the queue when 5 GB is free, the queue now runs three commands at once in order of arrival | `reports/executor-1-report.md`; `.runs/heavy/heavy.py` | stop a waiting command after 30 minutes | a slice takes longer | slices |
| Q-10 | Advisor's message 2026-12-24: at „Obchód” on the far side of the berry bush the attacker runs in from the right through the character (about 0.2 s; D-316 allows it today) | a creature that stands on the left runs in from the left (the advisor's words, for the human, not the human's); it departs to the edge it came from (the orchestrator's consequence) | cross-session message of „Pętla /doradca-dnia” | keep the run-in from the right | one sentence of D-316 and the run-in of one side | slices 21, 22; D-316; the request |
| Q-11 | The same message: take in the gathering task (request 252, being merged into main) before slice 3 | slice 3 was done; merge main after slice 4, before slice 5 | state of the slices | interrupt slice 4 | conflicts in the movement files are settled one slice later | slices 5 on; slice 10 |
| Q-12 | The new sentence of D-720 about „Załóż” changes the meaning of the entry; no human answered it | taken as the code with task 8's movement shows it; the request puts it before the human | `reports/review-slice-8-fix-report.md` | keep the untrue exception | the human rewords the entry at the request | the request |
| Q-13 | Message of the session of task 8: „Załóż” and the belt changed again (commit ec174e92) | taken after slice 11, by a small agent of its own, or by a merge of `main` if task 8 is there by then | cross-session message of loop2-ruchy-wdrozenie | change the worktree while slice 11 runs | two forms of one picture at the merge | after slice 11 |
| Q-14 | With 14 px between the sides the fox's muzzle still meets the mushroom when the attack catches the character between the two places of the herb, and a mage lying dead at the far place of the fibre is cut by 2 columns (the latter not caused by the gap) | left so: no gap meets it while the side rule holds and neither a figure nor a prop moves (D-318); shown to the human in the request | `reports/executor-16-report.md`, `reports/executor-16-probe.mjs` | move a fighter or the prop against D-318 | a decision of the human and one slice | the request |
| Q-15 | Message of the day's advisor: PR 257 (the movements of task 8) is being merged into main | after the slice under way, merge origin/main and keep main's version of the duplicated „Załóż”, dressing, compress and belt | cross-session message of Pętla /doradca-dnia (not Mariusz's words) | leave the merge to the end | a larger merge at the end | after slice 24 |
| Q-16 | The sign of fire, stun or frost shows on the creature 100 to 200 ms before the spell reaches it | left as the spec has it; put before the human in the request | `reports/executor-24-report.md` | start the sign on impact | one small change | the request |
| Q-17 | main's rule of the side would turn the character's back to a beaten creature lying at the right edge | the agent of the merge keeps the character facing it until „Wznów”, with a test; no decision says it in words | `reports/merge-2-report.md` | main's rule alone | one condition and its test | the request |
| Q-18 | The local branch of the landscapes moved (b1b765a2): new work on the scene, the landscapes and their tests | merge it after slice 28, before slice 29 and the review of the whole change | `git log HEAD..task/krajobrazy-map`; the request goes into `main` only after the landscapes | leave it to the landscapes merge | a later conflict in the scene's files, met by whoever merges | after slice 28 |
| Q-19 | Message of the day's advisor: the landscapes (PR 258) are in main at 7f8cd661; check blows and animals on a night map („Las — wataha III”) at phone width; the dust of a failed gathering is now light beige with a dark outline; a fight at 16× with no visible blows stays (the advisor says Mariusz confirmed it today) | merge origin/main after slice 28, before the review of the whole change, and walk the night map in that step; the last point changes nothing, the behaviour stands as made | cross-session message of Pętla /doradca-dnia (not Mariusz's words) | merge only at the end | a review of a tree that is not what will be merged | after slice 28 |
| Q-20 | No sign of a spell means what the power of „płomyk” does (a weaker next bite) | the fire sign from the hit to the end of that turn; no new picture, as the remark says | `reports/correction-1-report.md` | stars or ice, which both say a lost turn; a new drawing | one line of the data | the request |
| P-1 | Plan *Choices*: new parts stand beside the scuffle, slice 24 switches them on | taken | `plan.md`, *Choices* | replace at once | timeline holds two ways for five slices | plan |
| P-2 | Plan *Choices*: quotations repaired in slice 1; one sheet per animal for poses; weapons one sheet, spells and signs two; plan of a fight in two slices; drawings page before the switch; trial removed in a slice that falls out if main brings it; nothing moved ahead of the size limit; styleguide by sections until slice 29; names of the new files | taken | `plan.md`, *Choices* | the ways the table names | as the table names | plan |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| build and three test files of slice 1 | executor of slice 1, 8c810904 | not run: waited in the shared queue 30 minutes and was stopped | unchecked at slice 1; run at slice 2 |
| gate on the base | not run (Q-3) | — | unchecked: tests already failing on the base |
| remove_merged_worktrees.py | not run (Q-2) | — | not applicable |
| the final gate | CI on the last head of the request | the cycle has no local time of it; its result stands in *Checks* of the request's description and not in the copy of this record | — |
| checks of correction 1 (typecheck, build, view and sim tests 6474 of 6474, size, simulation isolation, foundation, instructions, prettier, eslint) | the agent of the correction | exit 0 | — |
| `cycle_stages.py` and `cycle_measures.py`, again after correction 1 | orchestrator | exit 0 | — |
| the final gate, run on 604c4a68 | CI | red: part 1, the token-values invariant; fixed by f3d4ed93 | — |
| checks of the merge of PR 256 | the agent of the merge | exit 0 | — |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | 0: tag foundation-review/2026-11-13, merges 140, threshold 60, reminder: yes | — |
| `python -B .the-way/task-cycle/remarks_check.py` on the original | orchestrator | exit 0 after 44 items appended, 3 runs | — |
| `python -B .the-way/task-cycle/record_form_check.py` on the original | orchestrator | exit 0 | — |

## Return step

- Foundation compared with code: done, `reports/return-report.md`, commit 100a6e51

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/260, opened as a draft, marked ready, then back to draft: main had moved (PR 259, enchanting), the request conflicted and CI did not start; the record of the request is in commit 088c2db2
- Description: `request.md`; form check `python -B .the-way/task-cycle/request_check.py … --task task.md` exit 0 and private paths check exit 0, 2 runs each
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept: none
- Corrections after the request opened:
  - correction 1, remarks `reports/correction-1-remarks.md`: item 8 · not-required, remark · defect
- Process remarks on the-way:
  - designer of the spec, docs/task-cycles/walka-cios-po-ciosie/reports/designer-report.md: The reason for the gap of 2 px between the character and the creature: commit `2f144fdb`, which brought it, gives none in its description.
  - designer of the spec, docs/task-cycles/walka-cios-po-ciosie/reports/designer-report.md: The reason for `CREATURE_FIGURES` with the wolf alone: commit `18390592`, which brought it, has no description.
  - planner, docs/task-cycles/walka-cios-po-ciosie/reports/planner-report.md: The movement „Załóż” and the pictures of the dressing and the compress: no branch of task 8 stands among the worktrees, and the file list of the branch of task 7 names none. Slices 8 and 28 look again.
  - planner, docs/task-cycles/walka-cios-po-ciosie/reports/planner-report.md: Whether another test than those named counts the pictures the scene loads: not established without a run; slice 11 names the tests likely to.
  - review of slice 2, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-2-report.md: A foundation entry for the bound of the count or the answer *not yet*: not found (Minor 1).
  - review of slice 2, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-2-report.md: The handoff's section "The executor's selection" is empty; I took the plan's *Read* list as the selection.
  - executor of slice 11, docs/task-cycles/walka-cios-po-ciosie/reports/executor-11-report.md: The plan adds the boxes of the creatures but does not say whether the page is to place a spell and a sign on a creature with them; I took the reading above.
  - executor of slice 11, docs/task-cycles/walka-cios-po-ciosie/reports/executor-11-report.md: The data give no Polish name for a lasting effect or for a creature's doing.
  - executor of slice 12, docs/task-cycles/walka-cios-po-ciosie/reports/executor-12-report.md: The slice's words and the handoff differ on how `npm run build` and `npm run typecheck` run (shared queue against background outside it); the handoff's words were followed.
  - executor of slice 12, docs/task-cycles/walka-cios-po-ciosie/reports/executor-12-report.md: The plan's *Read* cites the spec's table, which gives the character's answer "stands ready" at a dodge or lost turn of the creature, while the list below it says a character with no action does not play readiness. Read together as the choice above; no word says which answer it has then.
  - executor of slice 12, docs/task-cycles/walka-cios-po-ciosie/reports/executor-12-report.md: The spec does not say whether the signs stand during the fall itself; D-833 says they go with the end of the fight. Decided as in "Interface".
  - executor of slice 15, docs/task-cycles/walka-cios-po-ciosie/reports/executor-15-report.md: What gives a step of the plan its length: not found (concern 1).
  - executor of slice 16, docs/task-cycles/walka-cios-po-ciosie/reports/executor-16-report.md: The plan's "both frames lie inside the scene" does not say which frames; the character's frame at -17 cannot lie inside, so I read it as the creature's.
  - executor of slice 16, docs/task-cycles/walka-cios-po-ciosie/reports/executor-16-report.md: The plan's fox-and-mushroom check does not say whether it covers the second place of the herb or the places between (concerns 1 and 2).
  - executor of slice 17, docs/task-cycles/walka-cios-po-ciosie/reports/executor-17-report.md: The plan's *Checks* send typecheck and build through the shared queue and the handoff sends them to the background outside it; the handoff was taken to hold.
  - executor of slice 18, docs/task-cycles/walka-cios-po-ciosie/reports/executor-18-report.md: "the line and edges by which heat bends": the edges were read as the two sides of the scene at which a corner is not moved.
  - executor of slice 18, docs/task-cycles/walka-cios-po-ciosie/reports/executor-18-report.md: "In pixels of the scene" for the blur's radius under a closer view is not settled by the section or the spec (see Choices).
  - executor of slice 19, docs/task-cycles/walka-cios-po-ciosie/reports/executor-19-report.md: The handoff gives the ranges `spec.md:112-117` and `spec.md:119-129` and D-315 and D-711 at current ranges; all matched.
  - executor of slice 19, docs/task-cycles/walka-cios-po-ciosie/reports/executor-19-report.md: One `Edit` call of mine on `.the-way/task-cycle/change/walkthrough.md` was a stray one with a text that is not there; it failed and changed nothing (`git -C .the-way status` is clean).
  - executor of slice 20, docs/task-cycles/walka-cios-po-ciosie/reports/executor-20-report.md: "After a load or a return to the screen there is no plan and no place kept" does not say whether the first reading after it keeps a place (choice 1).
  - executor of slice 20, docs/task-cycles/walka-cios-po-ciosie/reports/executor-20-report.md: "The middle between the two sides" does not say which point of the sides (choice 5).
  - executor of slice 20, docs/task-cycles/walka-cios-po-ciosie/reports/executor-20-report.md: How a reading reaches the memory after a return to the screen at a stop: not settled by any slice section I saw (concern 1).
  - executor of slice 21, docs/task-cycles/walka-cios-po-ciosie/reports/executor-21-report.md: A search that named `src/browser/view/stage-figure.ts`, a guessed path, found no such file; nothing depended on it.
  - executor of slice 22, docs/task-cycles/walka-cios-po-ciosie/reports/executor-22-report.md: Record Q-10, which the section cites for the edge a creature leaves by, is not among the files the handoff lets me read, so the ways weighed for it are not known to me.
  - executor of slice 22, docs/task-cycles/walka-cios-po-ciosie/reports/executor-22-report.md: The plan's *Change* does not list `scene-fight-shown.ts` and `scene-fight-frame.ts`, where the placing and the image of the creature that the end of a fight needs already stand.
  - executor of slice 23, docs/task-cycles/walka-cios-po-ciosie/reports/executor-23-report.md: The plan's *Change* leaves out `scene-closer-view.ts`, though the length of the return is known only there.
  - executor of slice 24, docs/task-cycles/walka-cios-po-ciosie/reports/executor-24-report.md: The plan's *Change* leaves out `scene-memory.ts`, though the time left of a fight is counted there.
  - executor of slice 24, docs/task-cycles/walka-cios-po-ciosie/reports/executor-24-report.md: No decision or skill gives a way to make a creature attack from the left in the running game.
  - executor of slice 25, docs/task-cycles/walka-cios-po-ciosie/reports/executor-25-report.md: The walk's first search for a failed gathering and for a fight found none until the states were built with a character that has the skills and a tile with sticks; no search of the code was left open.
  - executor of slice 26, docs/task-cycles/walka-cios-po-ciosie/reports/executor-26-report.md: None. The phrase search over tracked files (szamot, obłok, szarpan, scuffl, cloudUp, loop of bites, cloud of, kłąb, chmur) found only the places above and texts on the dust of a failed gathering.
  - executor of slice 27, docs/task-cycles/walka-cios-po-ciosie/reports/executor-27-report.md: The slice says both that the temporary list "would be empty: the test can go without a list" and that each new test is seen failing "with an entry of the temporary list whose picture exists"; the second was read as void.
  - executor of slice 27, docs/task-cycles/walka-cios-po-ciosie/reports/executor-27-report.md: The invariant template asks one sentence per entry, while `scene-picture-coverage` already held two; the new words were added as a third.
  - executor of slice 29, docs/task-cycles/walka-cios-po-ciosie/reports/executor-29-report.md: No reason for "the picture does not shake" in the task or spec (see Choices).
  - executor of slice 6, docs/task-cycles/walka-cios-po-ciosie/reports/executor-6-report.md: The plan's *Checks* and its "Limits" say typecheck and build go through the shared queue; the handoff says the opposite and holds. Followed the handoff.
  - executor of slice 7, docs/task-cycles/walka-cios-po-ciosie/reports/executor-7-report.md: The plan's *Change* leaves out two callers of `playedMovements` that the slice's Goal needs (see "Adaptations of the plan").
  - executor of slice 7, docs/task-cycles/walka-cios-po-ciosie/reports/executor-7-report.md: The handoff and the plan's section differ on whether build and typecheck go through the queue; the handoff says it holds.
  - executor of slice 8, fix, docs/task-cycles/walka-cios-po-ciosie/reports/executor-8-fix-report.md: `spec.md` choice 5 ("with empty hands") and `task.md` ("zapina pas") still differ on the hands at „Załóż”, as the first report says; the fix follows the movement.
  - executor of slice 8, docs/task-cycles/walka-cios-po-ciosie/reports/executor-8-report.md: The handoff and the plan do not say that the branch of task 8 already holds „Załóż” and the pictures, while D-720 is written as if it did not; the *Goal* and the decision point to different results.
  - executor of slice 8, docs/task-cycles/walka-cios-po-ciosie/reports/executor-8-report.md: `spec.md` choice 5 ("with empty hands") and `task.md` ("zapina pas") differ on what the hands hold at „Załóż”.
  - executor of slice 8, docs/task-cycles/walka-cios-po-ciosie/reports/executor-8-report.md: The handoff says typecheck and build run outside the queue and the section sends them through it; I followed the handoff, as it says to.
  - executor of slice 9, docs/task-cycles/walka-cios-po-ciosie/reports/executor-9-report.md: The size of a creature's standing figure: no data hold it (see Problems).
  - review of the return step, docs/task-cycles/walka-cios-po-ciosie/reports/review-return-report.md: An accepted passage that says which way the character faces beside a creature that lies: not found in the task (finding 3).
  - review of the return step, docs/task-cycles/walka-cios-po-ciosie/reports/review-return-report.md: The handoff names no foundation entries by identifier; I took the thirteen entries the diff changes.
  - review of slice 6, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-6-report.md: The plan's *Checks* put typecheck and build in the shared queue, the handoff outside it; the handoff was followed.
  - review of slice 6, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-6-report.md: Whether a later slice of the plan corrects the skill (finding 1) is not visible from the dispatch.
  - review of slice 8, fix, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-8-fix-report.md: `review-slice-8-face-probe.mjs` gives the belt to the near hand alone, so on the new movement it leaves out the belt of the first image. I ran it with both hands filled; no skin is covered either way.
  - review of slice 8, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-8-report.md: `spec.md` choice 5 ("with empty hands") and `task.md` ("postać zapina pas") differ on what the hands hold at „Załóż”. The belt agrees with the task and D-832, which forbids a weapon only.
  - review of slice 9, docs/task-cycles/walka-cios-po-ciosie/reports/review-slice-9-report.md: Data with the box of a creature's standing figure: not found (Minor 1).
  - review of the whole change, docs/task-cycles/walka-cios-po-ciosie/reports/review-whole-report.md: The task does not say whether "przy zbieraniu zioła" covers the walk between the two places of „Obchód” (finding 1).
  - review of the whole change, docs/task-cycles/walka-cios-po-ciosie/reports/review-whole-report.md: No decision gives a place for signs before their spell lands (finding 11).
  - correction-1, docs/task-cycles/walka-cios-po-ciosie/reports/correction-1-report.md: A state where the discovery stop catches a gathering of herbs was prepared at first, but the map `forestDeep` holds no herb, so it was dropped. The first states of the stop had unrevealed tiles, where nothing can be gathered; they were made again and the first pictures are not counted.
