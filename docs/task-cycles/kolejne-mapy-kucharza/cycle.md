# Cycle record — „Zbocze — chata” i „Pustkowie — rozbity wóz”, pemikan i polewka ziołowa

- Task source: the task's note in the author's backlog, accepted 2026-12-31 (Status: ready for cycle)
- Task relation: plan item: plan_projektu_6_loop2.md — kolejne-mapy-kucharza
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main 822823192
- Task branch: task/kolejne-mapy-kucharza
- Status: ready for review

## Two questions at start

- Trust boundary: yes — simulation's boundary `src/browser/sim/saved-game.ts` and the `carried-*.ts` files (a dish's new effect may need a saved field); browser-view's boundary `assets/**` only if a file there changes. Every code review checks crafted input at the saved game.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task fixes behaviour, numbers, texts, drawings (mockups), and the settlements; how to hold them in data and code is a choice of how to make them.
- Reserved choice: none
- Execution route and reason: planned slices — drawings of fed groups as data, two maps, two dishes, a new body effect, many drawings and icons, measurements: more than one agent holds.
- Author: none (planned route)
- Strongest class: probe 1: asked opus, worked on claude-opus-5-6; fixed: opus
- Plan: 20 slices; every slice fits (plan-size.md)
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification

Directories of earlier tasks kept: pierwsza-podroz | task/pierwsza-podroz | commits not on origin; slice-33 | task/pierwsza-podroz-s33 | uncommitted changes; testy-karty-i-python | task/testy-karty-i-python | uncommitted changes; base | detached | a base copy named for no task.

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| start | cleanup | orchestrator | `remove_merged_worktrees.py --apply --target main` | exit 0 | nothing removed |
| start | model probe 1 | the-way-stage, asked opus | — | — | worked on claude-opus-5-6 |
| 1 | plan | the-way-stage, asked opus | reports/planner-handoff.md | plan.md, plan-size.md, reports/planner.md | done with concerns; 20 slices, 13 foundation entries; go-ahead provisional |
| 2 | Foundation entries | the-way-stage, asked opus | reports/foundation-handoff.md | reports/foundation.md | dispatched |
| 2 | slice 1 | the-way-stage, asked sonnet | reports/executor-1-handoff.md, base 822823192, worktree .runs/wt-1 | reports/executor-1.md | dispatched |
| 2 | slice 4 | the-way-stage, asked sonnet | reports/executor-4-handoff.md, base 822823192, worktree .runs/wt-4 | reports/executor-4.md | dispatched |
| 3 | slice 1 | worked; f7815ef74 | — | reports/executor-1.md | done; mechanical check passed; merged into the task branch |
| 3 | Foundation entries | worked; 3a262347d | — | reports/foundation.md | done with concerns; foundation_check 0; D-1351 and D-1027 added to the Read of slices 7-11 |
| 4 | slices 2, 5, 6 | the-way-stage, sonnet (2, 5 asked opus as `same`; 6 asked sonnet) | reports/executor-{2,5,6}-handoff.md, worktrees .runs/wt-{2,5,6} | reports/executor-{2,5,6}.md | dispatched |
| 5 | slice 4 | — | — | reports/executor-4.md, commit 7100adc6f | done with concerns; merged |
| 5 | review of slice 4 | the-way-stage, asked sonnet | reports/review-4-handoff.md, 822823192..7100adc6f | reports/review-4.md | PASS, no finding |
| 5 | slices 5, 6, 2, 3 | — | — | reports/executor-{5,6,2,3}.md; commits 72b931743, ea09005a4+379ba3b27, d687bba30, 3dc81a7f3 | done (3 with concerns); mechanical check passed; merged |
| 6 | slices 8, 7 | the-way-stage; 8 asked sonnet, 7 asked opus | reports/executor-{8,7}-handoff.md, worktrees .runs/wt-{8,7} | reports/executor-{8,7}.md | dispatched |
| 6 | slices 8, 7 | — | — | reports/executor-{8,7}.md; commits 005f1f7a3, 6d71a1554, c14c3c59a | done with concerns; slice 7 resumed for the broken word on the phone; merged; fed-map.test.mjs added to slice 9 |
| 7 | slices 9, 10, 11, 14, 12, 13, 20 | the-way-stage; 9, 10, 11, 14 asked opus, 12, 13, 20 asked sonnet | reports/executor-N-handoff.md, worktrees .runs/wt-N | reports/executor-N.md | merged as they returned (9, 11, 12, 13, 14, 20; 10 pending) |
| 8 | slice 15 | the-way-stage, asked opus | reports/executor-15-handoff.md | reports/executor-15.md | dispatched |
| 8 | ordered run | GitHub, tests.yml run 53112346388 on the task branch | — | — | ordered early, before slices 10, 15-19 |
| 9 | slices 10, 15, 16, 17 | — | — | reports/executor-{10,15,16,17}.md | merged; origin/main (PR 335) merged before slice 17, no conflict; ordered run 53113362235 red only in the saved-game files and scene-look |
| 9 | measurement of both maps | GitHub, measure-progression run 53116324520 (commit bb9e75cb) | --maps slopeHut,wastelandWreck --tuning-seeds 1-100 | — | both solvable; slopeHut 28 % (opener 84 %), wastelandWreck 45 % (opener 28 %: not harder) |
| 10 | slice 18 | the-way-stage, asked opus | reports/executor-18-handoff.md | reports/executor-18.md | dispatched |
| 10 | two tries for the wasteland | GitHub, runs 53117339707 (berry density 0.2) and 53117352919 (berry stock 4), throwaway branches probe/kucharz-a, probe/kucharz-b | the same flags | — | ordered |
| 11 | slices 18, 19, fix of slice 7 | — | — | reports/executor-{18,19,7}.md | merged; wasteland berry density 0.2 (runs 53117339707: 30 %, 53117352919 stock 4: 45 %) |
| 12 | review of the whole change | the-way-stage, asked opus | reports/review-whole-handoff.md | reports/review-whole.md | dispatched; ordered run 53122689208 beside it |
| 13 | review of the whole change | the-way-stage, opus | — | reports/review-whole.md | FAIL ae3c7ed1b: 1 blocking (D-1352 and the skill say less than the instrument does), 6 Minor, 2 out of scope |
| 13 | ordered run 53122689208 | GitHub | — | — | red: dishes.test.mjs:206 and land-bounds.test.mjs (the latter fixed by the revert ae3c7ed1b) |
| 14 | fix: crash of the measurement, dishes.test and the review findings | the-way-stage, the agent of slice 14 resumed, opus | reports/review-whole-findings.md, worktree .runs/wt-14 | reports/executor-14.md, reports/fix-1.md | dispatched |
| 15 | merge of the fix; review of the fix | the-way-stage, opus, the reviewer of the whole change resumed | fix range ae3c7ed1b..9f0751928 | reports/review-fix-1.md | FAIL: 1 new blocking (no test holds the supplier sentence of D-1352), 1 Minor, 1 out of scope |
| 15 | return step and its review | the-way-stage; step sonnet, review opus | reports/return-handoff.md, reports/review-return-handoff.md | reports/return.md, reports/review-return.md | step committed 03eba5b9b, merged e12b95b2c; review dispatched before the FAIL above arrived |
| 16 | question to the day advisor | orchestrator | — | — | a second fix round, or a blocked draft as the rule gives; asked, waiting |
| 17 | fix 2 (one extra round, C10) and its review | the-way-stage: agent of slice 14, then the reviewer of the whole change, opus | reports/review-fix-1-findings.md, e12b95b2c..c9e3e560c | reports/fix-2.md, reports/review-fix-2.md | two assertions; PASS c9e3e560c |
| 18 | reconciliation with main (PR 336, 337) | orchestrator | — | merge 971dc630a | no conflict; ordered run 53128598179 (the same main with the branch before fix 2) green |
| 19 | review of the reconciliation | the-way-stage, opus | reports/review-merge-handoff.md, c9e3e560c..971dc630a | reports/review-merge.md | PASS, no finding; 712 tests of 30 files |
| 20 | request | orchestrator | request_template.md | request.md | draft until CI answers |
| 21 | unread material | orchestrator | — | reports/executor-4.md | unread material, reports/executor-4.md: passages outside what it named as read; bears on nothing, since the guidelines were read in the passages its drawings need; the reviews judged the drawings |
| 21 | unread material | orchestrator | — | reports/executor-7.md | unread material, reports/executor-7.md: passages outside what it named as read; bears on nothing, since the guidelines were read in the passages its change needs; the review of the whole change judged the code |
| 21 | unread material | orchestrator | — | reports/executor-9.md | unread material, reports/executor-9.md: passages outside what it named as read; bears on nothing, since the two test files were read in the passages changed, and the full tests run them |
| 21 | unread material | orchestrator | — | reports/executor-14.md | unread material, reports/executor-14.md: passages outside what it named as read; bears on nothing, since only passages outside its change stayed unread, and its tests and the whole review cover it |
| 21 | unread material | orchestrator | — | reports/executor-15.md | unread material, reports/executor-15.md: passages outside what it named as read; bears on nothing, since only programs and rows outside its change stayed unread |
| 21 | unread material | orchestrator | — | reports/executor-16.md | unread material, reports/executor-16.md: passages outside what it named as read; bears on nothing, since only programs and rows outside its change stayed unread |
| 21 | unread material | orchestrator | — | reports/executor-17.md | unread material, reports/executor-17.md: passages outside what it named as read; bears on nothing, since the unread ranges lie outside the change of the saved game, which the whole review read |
| 21 | unread material | orchestrator | — | reports/executor-18.md | unread material, reports/executor-18.md: passages outside what it named as read; bears on nothing, since the test files were read around each change and the full tests run them |
| 21 | unread material | orchestrator | — | reports/executor-2.md | unread material, reports/executor-2.md: passages it named; bears on nothing, since the review of the whole change read the change |
| 21 | unread material | orchestrator | — | reports/executor-3.md | unread material, reports/executor-3.md: passages it named; bears on nothing, since the review of the whole change read the change |
| 21 | unread material | orchestrator | — | reports/executor-12.md | unread material, reports/executor-12.md: passages it named; bears on nothing, since the words and pictures it tests were walked and reviewed |
| 21 | unread material | orchestrator | — | reports/executor-19.md | unread material, reports/executor-19.md: passages it named; bears on nothing, since a walk judges the running product, not the sources |
| 21 | unread material | orchestrator | — | reports/planner.md | unread material, reports/planner.md: the testing guideline in part; bears on nothing, since the reviews judged the tests against the guideline |
| 21 | unread material | orchestrator | — | reports/fix-1.md | unread material, reports/fix-1.md: changed test files in passages and the-way examples; bears on nothing, since the review of the fix ran those tests |
| 21 | unread material | orchestrator | — | reports/return.md | unread material, reports/return.md: files of reports searched, not read whole; bears on nothing, since it changed Verification fields alone, which its review checked |
| 21 | unread material | orchestrator | — | reports/review-whole.md | unread material, reports/review-whole.md: one kept test document and passages of guidelines and the part map; bears on nothing, since the document equals the base one by executor 17 and no decision of its selection stayed unread |
| 21 | unread material | orchestrator | — | reports/review-merge.md | unread material, reports/review-merge.md: what its report names; bears on nothing, since its question was whether the two sides hold together and CI runs all tests |

## The unexplained trial of the walk: exact steps

Source: reports/executor-19.md, "Problems as observed", and reports/executor-19-probes/.

- Build B, phone layout, local game in a browser driven by Playwright CLI.
- Saved game sent: executor-19-probes/wreck-now2.json (version 53, no run under way, solved up to „Zbocze — chata”), made by prep-wreck.mjs from the state after cooking pemikan at the camp. Chest: latarenka 2, patyk 18, jagody 2, pemikan 2. Worn: fiber cap, leather tunic, fiber leggings; nothing on the back. The shared campfire of the camp has 436 minutes; the camp program „Obóz — pemikan” (light a campfire with the lantern when none burns, then cook pemikan) is set for the character.
- Map program „Wóz — pemikan”: takes latarenka 1, pemikan 2, patyk 12. The map's default program in the save is the other one, „Chata — dwie potrawy”.
- Order: (1) send.sh: PUT the document to /api/saved-game and reload, with the browser's clock not controlled; (2) the play script: install the browser clock at T minus 20 s, reload, open #/mapy/wastelandWreck, select „Wóz — pemikan”, read the lines under the preview, pause the clock at T, press „Wejdź jako”, set 16×, then advance the clock by 250 ms at a time, up to 900 times. T is the entry moment prep-wreck.mjs chose by trying 60 seconds in the rules alone. The phone twin of play.sh was not kept.
- Seen: „Wejdzie: latarenka 1, pemikan 2”, no „patyk 12”. Both traders were fed; the streak without loss of health stopped at 118 of 360.
- Not reproduced: 2 of 2 passes of the same sequence, 1 more with the clock set before the save was sent, 3 shorter repeats that stopped before the entry kept all 18 sticks. Two tests of the guess that the camp burned the sticks over the clock jump did not confirm it.

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C1 | Order of slices: the cycle makes them one after another; the request for this cycle asks for independent parts in parallel | Slices that change no common file run side by side, each in its own working copy, then merged | the request's arguments | one after another | merge conflicts, slower review | planner |
| C2 | Strongest class candidate | opus, as the request names | arguments | — | — | reviews |
| C6 | „Działanie potrawy” asks at most 240 minutes (D-376), pemikan works 480 (foundation writer) | the range stays; the request names it | D-376; the task names no change of it | widen to 480 | small | request |
| C7 | Slice 3: no permanent test holds that the clear place of a layout is counted per group | left to the review of the whole change | executor-3 report | — | small | review |
| C8 | The stock of a list with pemmican holds no fiber, so no frame (executor of slice 14); the carried question 2 asks for meat and the frame | slice 15 settles it by trying: a list without the frame first, else the smallest widening of the stock rule for the frame rope, as the task carried question allows | reports/executor-14.md | name a frame that the instrument cannot give | the wasteland cannot be measured | slice 15 |
| C9 | The two tries for the wasteland: a berry number outside 0.3 / 6 / 60 breaks D-1161 (a map keeps within the bounds of its land; `tests/sim/land-bounds.test.mjs`) | the try of 0.2 is reverted; the map stays at 45 % (seeds 1-100), not harder than the hut (28 %); the request says it | D-1161; lands.ts, wasteland: berry chance [0.3, 0.3], stock [6, 6], renewal [60, 60] | change the bounds of the land (changes journeys, outside the task) | the wasteland stays easier than its opener | request |
| C10 | A blocking finding remained after the one fix (review-fix-1): a second round, or a blocked draft? | a second and last round: two assertions, the same reviewer; anything new means a blocked draft | day advisor, session „Pętla /doradca-dnia”, on the human's behalf, not confirmed by him: „1 a, jednorazowo” | blocked draft as the rule gives | a process deviation the human did not confirm | fix 2, request |
| C3 | May the cook's results on maps after the two new ones move (planner, question 1) | yes; the description gives the result of „Las — wykrot” before and after | day advisor, session „Pętla /doradca-dnia”, on the human's behalf, not confirmed by him: „1 a” | a rule that keeps new maps out of his practice | old numbers not comparable | slices 14, 15, request |
| C4 | Names of the two traders (planner, question 2) | „Handlarz stojący”, „Handlarz siedzący”; check at 360×740 that they fit under the bars, else „Stojący” and „Siedzący” on screen | same, „2 a” | other names | cheap | slices 7, 19 |
| C5 | Which model is „cheaper” for a slice, with opus the strongest allowed | cheaper = sonnet, same and strongest = opus | request names opus; orchestrator runs on sonnet | haiku for cheaper slices | higher cost of tokens | executors |

## Request

- Request URL and status: ready for review, opened after this commit
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - orchestrator: the one fix round left a single missing assertion, which the rule turns into a blocked draft; a second round ran on the day adviser's word (C10)
  - reports/executor-1.md: The handoff says a directory nested below the task's worktree resolves the packages from there; `scripts/build.mjs` fails in `wt-1` without its own `node_modules`, so each slice worktree that builds needs `npm ci`.
  - reports/executor-13.md: The handoff's heading "Foundation entries of your Read, ranges as they stand now" has no entry under it; the slice's *Read* names none but the part map, so nothing was missing.
  - reports/executor-13.md: The Goal asks for a list "which stands in no slice", up to ten files, while the method lets an executor run only the test files it names or changes, so such a list can be found by reading alone.
  - reports/executor-17.md: the handoff's section "Foundation entries of your Read, ranges as they stand now" is empty; I used the plan's ranges, and they matched.
  - reports/executor-18.md: the handoff's section "Foundation entries of your Read, ranges as they stand now" is empty; the plan's ranges matched.
  - reports/executor-19.md: The plan names the size 24 in the circle of a map for the three icons; no screen shows any of them there (see above).
  - reports/executor-3.md: The slice says "by the key of the picture"; the data give a background picture no key, so its file name serves.
  - reports/executor-3.md: "The crop of the lynxes may be closer" does not fit the code's least crop of 160 x 104 (see the walk).
  - reports/executor-4.md: the slice's Goal asks for the size and first column of each picture and says nothing of the line each stands on, which differs for the hut, the wagon and the sitting trader.
  - reports/executor-7.md: the slice's *Change* does not name `drawings-list.ts`, which the new backgrounds need to compile. The plan gives no slice for `fed-map.test.mjs`.
  - reports/planner.md: Whether D-425's count of `drawings-list.ts`, `progression.mjs` and `actions.ts` by ESLint equals mine: the worktree has no installed packages, so the rule could not be run.
  - reports/planner.md: Where the feet of the people stand in the game against the sketch: the sketch draws its figures on line 128, the scene on `groundLine` 136; the plan keeps the columns and the distances of the sketch, and Slice 7 judges by eye.
  - reports/review-4.md: The line range the slice's *Read* gives for D-1097 holds another entry at the current HEAD (the foundation commit moved it); read by identifier instead.
  - reports/review-whole.md: No stale text was found for "four dishes", "51 maps", "76 programs" or "version 52".
