# Cycle record — Pierwsza mapa kucharza

- Task source: the author's private notes) Loop/_zadania/a note of the author's backlog, dated 2026-12-29 (frozen copy: task.md; icon grids: ikony_mapa_kucharza_rysunki.json)
- Task relation: plan item, plan_projektu_6_loop2.md, pierwsza-mapa-kucharza
- Product repository: mariusznazar/loop2
- Process pin: `9614d4fdd5249fff1970fb3b9b08330b78cdff22`
- Target branch and base: main, 98a2a30c38d7b41a444fdfddad954bd25a556c5b
- Task branch: task/pierwsza-mapa-kucharza
- Status: running

## Two questions at start

- Trust boundary: yes — the saved game (`src/browser/sim/saved-game.ts` and the carried-*.ts readers, a new save version) and the icon files of `assets/icons/**`; every code review checks crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task fixes behaviour, numbers, names, icons and placement (points 1–17 and Questions to settle 1–18); what is left is how to build it
- Reserved choice: none
- Execution route and reason: planned slices — a new mechanic across the simulation, the view, icons, the save and the balance instrument does not fit one agent
- Author: none (planned route)
- Strongest class: session of the orchestrator 73b01232: probe 1 asked for opus, worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: 26 slices after a merge of 42 (slices 24-26 after the merge of main), 37 foundation entries; every slice fits the size report, nine by ranges of one file; go-ahead provisional
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: pending
- Review rounds:
  - findings `reports/review-whole-findings.md`: the review of the whole change
  - review `reports/review-merge-report.md`, PASS: the merge of main b242e9e3f with 6215d0a32
  - findings `reports/review-5-findings.md`: slice 5, whose row of Slices holds the rest
  - findings `reports/review-7-findings.md`: slice 7, whose row of Slices holds the rest
  - findings `reports/review-9-findings.md`: slice 9, whose row of Slices holds the rest
  - findings `reports/review-16-findings.md`: slice 16, whose row of Slices holds the rest
- Weakest-point checks: pending

## Constraints from the human at the start

- Parallel tasks merge to main before this one: loop2-krotsze-testy-zapisu (how old saves are tested), then latarenka na użycia (changes the saved game; the lamp lights 20 times instead of 360 minutes), and loop2-duza-mapa (expedition screen). Point 14 (save version and its tests) and the difficulty measurement of point 15 are made last, after merging main with them, when the human says they are in.
- New decisions are numbered from D-1090.
- The request carries screenshots of the map, the wanderers fed and hungry, and the header on a phone.
- At least 5 GB free before every test or build; tests in 2 processes; wait for results in a loop; tests/quality, npm ci and larger test batches in the background through `python <the shared queue's script> -- <command>`; break code on trial only with the test that is to catch it; no full gate locally (CI on the request); one headless browser at a time with at least 6 GB free.
- Questions go to the session "Pętla /doradca-dnia" (SendMessage); the rest of the work does not wait for the answer.

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 98a2a30c38d7b41a444fdfddad954bd25a556c5b | strongest, the-way-stage, asked for opus | — | | | judged with slice 1 |
| 1 | 98a2a30c38d7b41a444fdfddad954bd25a556c5b | cheaper, the-way-stage, asked for haiku | none | 13b882ead | clean tree; 5 files, all of Change; checks carry commands and exit codes; report complete; no retry. The executor first edited the main checkout by mistake and restored it, which the orchestrator checked (clean) | judged by the whole-change review |
| 2 | 13b882ead | cheaper, the-way-stage, asked for haiku | none | 1502895cb | clean tree; 7 files, within Change; checks carry commands and exit codes; report complete; foundation check's two errors are the D-466 quotations slices 21 and 22 repair; no retry. Walk partial: moved to slice 26 | judged by the whole-change review |
| 3 | 1502895cb | same, the-way-stage, asked for sonnet | none | 05f0eb536 | clean tree; 8 files of Change and cooking-start test; repeats with craft merged on a return (character.ts, landing.ts, program.ts, outside Change by that return); no retry. The sweep comparison covers the first commit only; the return ran 119 test files against the advisor's limit | judged by the whole-change review |
| 4 | 05f0eb536 | cheaper, the-way-stage, asked for haiku | none | b180899eb | clean tree; 8 files of Change; report complete; no retry. The new null branches have no test, since every dish slows a need today | judged by the whole-change review |
| 5 | b180899eb | same, the-way-stage, asked for sonnet | trust boundary: assets/icons | 45c986468 | clean tree; report complete; failing saved-game tests are the ones the plan announces, dishes-unmeasured added to the Goal (slice 25 repairs it); no retry | FAIL 45c986468: 1 Important (reports/review-5-report.md); fix c0e4905ce (reports/fix-5-report.md); review of the fix PASS (reports/review-5-fix-report.md). Minor kept for the whole-change review: two test titles wider than the tests; Verification texts of D-1023, D-377, D-1007 say no test checks what slice 5's tests check; saved-game-dish.test.mjs:51 'the two dishes' (given to slice 24) |
| 6 | c0e4905ce | cheaper, the-way-stage, asked for haiku | none | cc1bc32ee | clean tree; report complete; a return to count one portion in rule-fault-words; styleguide read only to line 835: left, since the change follows the lines and facts already there and the whole-change review judges it; the walk of the dish is slice 26's; no retry | judged by the whole-change review |
| 7 | cc1bc32ee | same, the-way-stage, asked for sonnet | trust boundary: the saved game | 8b95b4224 | clean tree; report complete; failing tests fail on the base too or are announced; a return for the comments of programs.ts; the guideline tables' rows come in slices 19 and 21, the saved-game guideline in slice 24; no retry | FAIL 8b95b4224: 1 Important, the load refused a satiety of the fed above the balance's starting one (reports/review-7-report.md); fix 773cc66c8 (reports/fix-7-report.md); review of the fix PASS (reports/review-7-fix-report.md) |
| 8 | 6215d0a32 | same, the-way-stage, asked for sonnet | trust boundary: the check of a program | 7fcd024a0 | clean tree; report complete; 19 new failing names, all in files the Goal leaves failing; fed.ts and walk-targets.ts changed outside Change, no later slice holds them; „W drodze” given to slice 12; no retry | PASS 7fcd024a0 (reports/review-8-report.md). Minor kept for the whole-change review: fed-condition.test.mjs:73 quotes the starting value and unit but no assertion reads them; Verification of D-1095 and D-1090 say no test checks what the new tests check. Declined: „W drodze” lacks walkToWanderers, owned by slice 12 |
| 9 | 7fcd024a0 | same, the-way-stage, asked for sonnet | trust boundary: the check of a program | 291b92313 | clean tree; report complete; rule-pick-data fails, held by slice 10; scene-picture fails, held by slice 18; run.ts, cooking.ts, body.ts changed outside Change; no retry | FAIL 291b92313: 1 Important, the loop case laid those fed on another map (reports/review-9-report.md); fix d234973d1 (reports/fix-9-report.md); review of the fix PASS (reports/review-9-fix-report.md). Minor kept for the whole-change review: Verification of D-1091, D-1093, D-380, D-363 says no test checks what the new tests check |
| 10 | d234973d1 | cheaper, the-way-stage, asked for haiku | none | d8ddfd0dc | clean tree; report written in the main checkout's ignored .runs by mistake, moved here by the orchestrator, the main checkout otherwise untouched; passages of the foundation not read whole: left, the change is small and the whole-change review judges it; walk left to slice 26 (no map holds those fed); untested: dishReplaced at a feeding over a working dish; no retry | judged by the whole-change review |
| 11 | d8ddfd0dc | same, the-way-stage, asked for sonnet | none | 4847643df | clean tree; report complete; status-row.ts changed for the bar of the requirement; the comment in map-lines.ts given to slice 12; Verification of D-133, D-136, D-118, D-1006 say no test checks what the new tests check; no retry | judged by the whole-change review |
| 12 | 4847643df | same, the-way-stage, asked for sonnet | none | 0fe686a27 | clean tree; report complete; wordings and a placement no decision gives (second bar of the end window, a known recipe, „Do nakarmienia” and „Nagroda” at the end of „Cel”), for the request; fed-people.ts and maps-screen.tsx changed outside Change; styleguide and run-screen.css given to slice 13; walk left to slice 26; no retry | judged by the whole-change review |
| 13 | 0fe686a27 | same, the-way-stage, asked for sonnet | none | 735e846be | clean tree; report complete; walkToWanderers missing from the scene's list of walks, given to slice 18; walk left to slice 26; no retry | judged by the whole-change review |
| 14 | 735e846be | cheaper, the-way-stage, asked for haiku | trust boundary: icon files | a80bc9c2a | clean tree; report complete; icons.test.mjs changed outside Change; walk left to slice 26; no retry | PASS a80bc9c2a (reports/review-14-report.md). Minor kept for the whole-change review: no test renders the list of tiles with those fed (tile-table.tsx:73); Verification of D-19, D-1090 stale; a comment in terrain-picture.ts and long comment lines in terrain-drawing.tsx, tile-table.tsx |
| 15 | a80bc9c2a | cheaper, the-way-stage, asked for haiku | none | 93fa6694f | clean tree; report complete; a stray write to two tests of the main checkout, reverted by the executor, the main checkout found clean; D-306 does not list „Nakarm” (return step); walk left to slice 26; no retry | judged by the whole-change review |
| 16 | 93fa6694f | same, the-way-stage, asked for sonnet | trust boundary: sprite files | 62685f781 | clean tree; report complete; D-1097's list of tests in guidelines/testing.md given to slice 23, the columns of those fed to slice 19; no retry | FAIL d8b0add03: 2 Important (reports/review-16-report.md); fix 62685f781 (reports/fix-16-report.md); review of the fix PASS (reports/review-16-fix-report.md). Minor kept for the whole-change review: fed-pictures.test.mjs expects the herb and mushroom overlap, and a comment says the data hold no such map |
| 17 | 62685f781 | same, the-way-stage, asked for sonnet | none | 2ae1a741d | clean tree; report complete; scene-actions.ts and scene-sprite.ts changed outside Change; styleguide list and stage-things header given to slice 18; the badge case of scene-picture red on the base too; walk left to slice 26; no retry | judged by the whole-change review |
| 18 | 2ae1a741d | same, the-way-stage, asked for sonnet | none | 5cb5896e3 | clean tree; report complete; the scene-art skill's list of walks given to slice 23; walk left to slice 26; no retry | judged by the whole-change review |
| 19 | 5cb5896e3 | same, the-way-stage, asked for sonnet | none | 7d4c31e8b | clean tree; report complete; 21 failures of a wider batch all in files the Goal leaves failing; three files of the plan needed no edit; it read earlier reports of the record directory against its handoff (no judging is its task); short check of the map in slice 25, screenshots in slice 26; no retry | judged by the whole-change review |
| 20 | 7d4c31e8b | same, the-way-stage, asked for sonnet | none | edb20cf11 | clean tree; report complete; balance/stock.mjs changed outside Change; D-1098 and the rationale of D-477 say otherwise than the cook's given lantern (return step); extraction-stock.mjs could take ore from a cook's map for the craftsman, no cook map lays ore: left; no retry | judged by the whole-change review |
| 21 | edb20cf11 | cheaper, the-way-stage, asked for haiku | none | 5036b7849 | clean tree; report complete; its first guideline edit landed in the main checkout, restored by the orchestrator (another session reported it) and made in the worktree; main checkout found clean; no retry | judged by the whole-change review |
| 22 | 5036b7849 | cheaper, the-way-stage, asked for haiku | none | 8a017ecb6 | clean tree, main checkout clean; report complete; the catalogue row writes „240 min najedzeni wędrowcy” and the header bar hours: kept, D-133 gives the minutes for the row, for the request; maps-screen.test.mjs given to slice 23; no retry | judged by the whole-change review |
| 23 | 8a017ecb6 | cheaper, the-way-stage, asked for haiku | none | 71c7e7616 | questions: the frost ground of the new map needs a browser measure it did not make; the choice of how to measure and a retry one class higher by a sonnet executor (reports/frost-handoff.md) | done with 7f806f1cf (reports/frost-report.md): the measure reproduced forestGlade's row exactly; judged by the whole-change review |
| 24 | 7f806f1cf | strongest, the-way-stage, asked for opus | trust boundary: the saved game | 88b3215cd | clean tree, main checkout clean; report complete; old map runs end at the new version (D-206, D-546), against the Goal's words; no refusal of the fed in another order, the save names nobody; four test files changed outside Change; a too-long function of slice 23 fixed by 9b996afb4; no retry | PASS 88b3215cd (reports/review-24-report.md). 2 Minor kept for the whole-change review |
| 25 | 9b996afb4 | strongest, the-way-stage, asked for opus | none | 0c2e4a280 | clean tree, main checkout clean; report complete; the crossroads program lets those fed fall below 30 first and takes two lanterns, for the request; unusable-rules.test.mjs and the .agents copy of the balance skill changed outside Change; the comparison of the quick progression before and after covered 28 of 42 maps, ordered on GitHub for main and the branch; no retry | judged by the whole-change review |
| 26 | 0c2e4a280 | strongest, the-way-stage, asked for opus | none | b8381afaf | clean tree, main checkout clean; report complete; walk in both layouts, no fault in the Change; some phone cases seen in part; on the phone the „Program” tab is wider than the screen with a long program name, outside the Change and seen on an old map too, for the request; four screenshots pushed; no retry | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-29 | start | orchestrator, claude-sonnet-5-6 | task read; `remove_merged_worktrees.py --apply --target main`, exit 0 (removed czynnosc-nie-do-polowy) | — | branch and worktree from origin/main |
| 2026-12-29 | model probe 1 | the-way-stage, claude-opus-5-6 | — | ready | strongest class fixed |
| 2026-12-29 | planner | the-way-stage, asked for opus | reports/planner-handoff.md, plan-task | reports/planner-report.md | done: plan.md, plan-size.md; 42 slices |
| 2026-12-29 | foundation entries | the-way-stage, asked for opus | reports/foundation-handoff.md, make-change foundation step | reports/foundation-report.md | done with concerns: 449ea741d; decisions D-1090 to D-1098; foundation check exit 1 on two quotations of D-466, repaired in slices 21 and 22; places outside settled by the plan |
| 2026-12-29 | planner resumed | the-way-stage | message: merge slices (advisor's request) | plan.md, reports/planner-report.md | done: 26 slices |
| 2026-12-29 | slice 1 | the-way-stage, asked for haiku | reports/executor-1-handoff.md, make-change | reports/executor-1-report.md | dispatched on 449ea741d |
| 2026-12-29 | slice 2 | the-way-stage, asked for haiku | reports/executor-2-handoff.md, make-change | reports/executor-2-report.md | dispatched on 13b882ead |
| 2026-12-29 | slice 3 | the-way-stage, asked for sonnet | reports/executor-3-handoff.md, make-change | reports/executor-3-report.md | dispatched on 1502895cb |
| 2026-12-29 | slice 4 | the-way-stage, asked for haiku | reports/executor-4-handoff.md, make-change | reports/executor-4-report.md | dispatched on 05f0eb536 |
| 2026-12-29 | slice 5 | the-way-stage, asked for sonnet | reports/executor-5-handoff.md, make-change | reports/executor-5-report.md | dispatched on b180899eb |
| 2026-12-29 | review of slice 5 | the-way-stage, asked for sonnet | reports/review-5-handoff.md, review-change | reports/review-5-report.md | dispatched on b180899eb..45c986468 |
| 2026-12-29 | slice 6 | the-way-stage, asked for haiku | reports/executor-6-handoff.md, make-change | reports/executor-6-report.md | dispatched on c0e4905ce |
| 2026-12-29 | slice 7 | the-way-stage, asked for sonnet | reports/executor-7-handoff.md, make-change | reports/executor-7-report.md | dispatched on cc1bc32ee |
| 2026-12-29 | review of slice 7 | the-way-stage, asked for sonnet | reports/review-7-handoff.md, review-change | reports/review-7-report.md | dispatched on cc1bc32ee..8b95b4224 |
| 2026-12-29 | merge of main | the-way-stage, asked for sonnet | reports/merge-handoff.md, make-change | reports/merge-report.md | done: merge b242e9e3f (decisions.md 6 places, run.ts) and test fix 6215d0a32; branch pushed; all tests ordered on GitHub, run 52631972119 (on 6215d0a32): failure, parts 2, 3, 4; log reports/ci-52631972119.log; the failing files are loads of the current document (slice 24), lists without the new dish (slices 10, 15, 21) and breastplate-words (slice 2's two significant digits, given to slice 23) |
| 2026-12-29 | review of the merge | the-way-stage, asked for sonnet | reports/review-merge-handoff.md, review-change | reports/review-merge-report.md | PASS 6215d0a32; declined: D-1098 does not tell of the lantern a met cook now leaves (slice 20 and the return step) |
| 2026-12-29 | slice 8 | the-way-stage, asked for sonnet | reports/executor-8-handoff.md, make-change | reports/executor-8-report.md | dispatched on 6215d0a32 |
| 2026-12-29 | review of slice 8 | the-way-stage, asked for sonnet | reports/review-8-handoff.md, review-change | reports/review-8-report.md | dispatched on 6215d0a32..7fcd024a0 |
| 2026-12-29 | slice 9 | the-way-stage, asked for sonnet | reports/executor-9-handoff.md, make-change | reports/executor-9-report.md | dispatched on 7fcd024a0 |
| 2026-12-29 | review of slice 9 | the-way-stage, asked for sonnet | reports/review-9-handoff.md, review-change | reports/review-9-report.md | dispatched on 7fcd024a0..291b92313 |
| 2026-12-29 | slice 10 | the-way-stage, asked for haiku | reports/executor-10-handoff.md, make-change | reports/executor-10-report.md | dispatched on d234973d1 |
| 2026-12-29 | slice 11 | the-way-stage, asked for sonnet | reports/executor-11-handoff.md, make-change | reports/executor-11-report.md | dispatched on d8ddfd0dc |
| 2026-12-29 | slice 12 | the-way-stage, asked for sonnet | reports/executor-12-handoff.md, make-change | reports/executor-12-report.md | dispatched on 4847643df |
| 2026-12-29 | slice 13 | the-way-stage, asked for sonnet | reports/executor-13-handoff.md, make-change | reports/executor-13-report.md | dispatched on 0fe686a27 |
| 2026-12-29 | slice 14 | the-way-stage, asked for haiku | reports/executor-14-handoff.md, make-change | reports/executor-14-report.md | dispatched on 735e846be |
| 2026-12-29 | review of slice 14 | the-way-stage, asked for sonnet | reports/review-14-handoff.md, review-change | reports/review-14-report.md | dispatched on 735e846be..a80bc9c2a |
| 2026-12-29 | slice 15 | the-way-stage, asked for haiku | reports/executor-15-handoff.md, make-change | reports/executor-15-report.md | dispatched on a80bc9c2a |
| 2026-12-29 | slice 16 | the-way-stage, asked for sonnet | reports/executor-16-handoff.md, make-change | reports/executor-16-report.md | dispatched on 93fa6694f |
| 2026-12-29 | review of slice 16 | the-way-stage, asked for sonnet | reports/review-16-handoff.md, review-change | reports/review-16-report.md | dispatched on 93fa6694f..d8b0add03 |
| 2026-12-29 | slice 17 | the-way-stage, asked for sonnet | reports/executor-17-handoff.md, make-change | reports/executor-17-report.md | dispatched on 62685f781 |
| 2026-12-29 | slice 18 | the-way-stage, asked for sonnet | reports/executor-18-handoff.md, make-change | reports/executor-18-report.md | dispatched on 2ae1a741d |
| 2026-12-29 | slice 19 | the-way-stage, asked for sonnet | reports/executor-19-handoff.md, make-change | reports/executor-19-report.md | dispatched on 5cb5896e3 |
| 2026-12-29 | slice 20 | the-way-stage, asked for sonnet | reports/executor-20-handoff.md, make-change | reports/executor-20-report.md | dispatched on 7d4c31e8b |
| 2026-12-29 | slice 21 | the-way-stage, asked for haiku | reports/executor-21-handoff.md, make-change | reports/executor-21-report.md | dispatched on edb20cf11 |
| 2026-12-29 | slice 22 | the-way-stage, asked for haiku | reports/executor-22-handoff.md, make-change | reports/executor-22-report.md | dispatched on 5036b7849 |
| 2026-12-29 | slice 23 | the-way-stage, asked for haiku | reports/executor-23-handoff.md, make-change | reports/executor-23-report.md | dispatched on 8a017ecb6 |
| 2026-12-29 | slice 23, the frost measure | the-way-stage, asked for sonnet | reports/frost-handoff.md, make-change | reports/frost-report.md | retry one class higher of the open part of slice 23; dispatched on 71c7e7616 |
| 2026-12-29 | slice 24 | the-way-stage, asked for opus | reports/executor-24-handoff.md, make-change | reports/executor-24-report.md | dispatched on 7f806f1cf |
| 2026-12-29 | review of slice 24 | the-way-stage, asked for opus | reports/review-24-handoff.md, review-change | reports/review-24-report.md | dispatched on 7f806f1cf..88b3215cd |
| 2026-12-29 | slice 25 | the-way-stage, asked for opus | reports/executor-25-handoff.md, make-change | reports/executor-25-report.md | dispatched on 9b996afb4 |
| 2026-12-29 | slice 26 | the-way-stage, asked for opus | reports/executor-26-handoff.md, make-change | reports/executor-26-report.md | dispatched on 0c2e4a280 |
| 2026-12-29 | review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md, review-change | reports/review-whole-report.md | dispatched on origin/main...54460ee1c |
| 2026-12-29 | fix of the whole-change findings | the-way-stage, asked for sonnet | reports/fix-whole-handoff.md, make-change | reports/fix-whole-report.md | FAIL 54460ee1c: 1 Important (slice 20), 13 Minor, 2 out of scope (reports/review-whole-report.md); fix dispatched |
| 2026-12-29 | review of the fix of the whole-change findings | the-way-stage, asked for opus | resumed | reports/review-whole-fix-report.md | PASS 66c7890bb; 1 new Minor, uneven comment lines in rewritten test headers, to the request's list |
| 2026-12-29 | return step | the-way-stage, asked for sonnet | reports/return-handoff.md, make-change | reports/return-report.md | dispatched on 66c7890bb |
| 2026-12-29 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md, review-change | reports/review-return-report.md | dispatched on 66c7890bb..0ffdf5bf5 |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| P1 | Planner's choice (plan, Choices) | The strict reader of the save takes the new fields in slice 9 under the present version, and slice 39 raises the version once, after the merge — provisional go-ahead | plan.md | the version raised in slice 9 and again after the merge | two versions, two frozen documents and a conflict with the rebuilt tests; the way taken leaves the listed tests failing for 30 slices, so a fault of the reader shows late | slices of the plan |
| P2 | Planner's choice (plan, Choices) | The recipe enters at every completion by hand at which the Understanding lacks it — provisional go-ahead | plan.md | only at the first completion of the map | after a reset of the discoveries with the solved maps kept the dish could never be learnt again | slices of the plan |
| P3 | Planner's choice (plan, Choices) | The reveal of the dish is a kind of event of its own that no minute yields, and the end window reads the discovery of the dish of the map from the present list of discoveries — provisional go-ahead | plan.md | a new field of the save with the recipe given | one more field to carry; the way taken needs the end window to know the map's `teaches` | slices of the plan |
| P4 | Planner's choice (plan, Choices) | The effect of the new dish is a second kind beside the slowing, a percent by which nature energy returns faster, and a dish holds one of the two — provisional go-ahead | plan.md | a list of effects for each dish | a later dish with two effects changes the shape once more | slices of the plan |
| P5 | Planner's choice (plan, Choices) | The word for one piece stands in the item's plural and defaults to its name — provisional go-ahead | plan.md | a field of counting words at every item | a rename of one field | slices of the plan |
| P6 | Planner's choice (plan, Choices) | The nouns of the actions and the reading of a dish leave the screens first, in slice 5 — provisional go-ahead | plan.md | each new action and effect changes a screen and the simulation in one slice | those slices would read about 410 000 characters, over the limit; the move costs one small slice | slices of the plan |
| P7 | Planner's choice (plan, Choices) | The words „Najedzeni wędrowcy” at the bar, „{n} min najedzeni wędrowcy” in the catalogue, „Do nakarmienia: 2 wędrowców”, „wędrowcy — widać od wejścia”, „Starzec zjadł zupę jagodową”, „Nakarmienie”, „Idzie do wędrowców” — provisional go-ahead | plan.md | none, the task gives the content and not every word | a changed sentence and its test | slices of the plan |
| P8 | Planner's choice (plan, Choices) | One who gets hungry gives one entry of the chronicle at each fall below 30 — provisional go-ahead | plan.md | an entry each minute of hunger | a chronicle full of one sentence | slices of the plan |
| P9 | Planner's choice (plan, Choices) | The values of the fed stand right under the row of the body in the area of the world, in files of their own — provisional go-ahead | plan.md | in the row of the body, or in the header | the row of the body has its fixed cells and the header its two bars on a narrow phone; a move is one line of the component | slices of the plan |
| P10 | Planner's choice (plan, Choices) | The map comes after the screens and the scene, and one walk shows them all — provisional go-ahead | plan.md | the map first and a walk in each slice of the screens | a fault of a look shows later; eleven walks with one browser at a time cost more. The parts that need no map, slices 2 and 3, are looked at at once | slices of the plan |
| P11 | Planner's choice (plan, Choices) | The tests that write out lists by hand have slices of their own: 15, 24, 25, 36, 37 and 38 — provisional go-ahead | plan.md | each list in the slice that adds the part | `tests/sim/data.test.mjs` alone has 143 000 characters; the lists fail in between and each slice names them | slices of the plan |
| P12 | Planner's choice (plan, Choices) | Moves by D-425: from `actions.ts` (781 of 800 code lines) the three rows of the furnace, 38 lines, then about 32 to add; from `maps.ts` (788) the two checks, about 20 lines, then about 5 to add — provisional go-ahead | plan.md | the exception of D-425 | one small slice | slices of the plan |
| P13 | Planner's choice (plan, Choices) | No move elsewhere: `movements-doings.ts` 775 + 1, `understanding.ts` 742 + 10, `run.ts` 722 + 30, `game.ts` 717 + 12, `drawings-list.ts` 722 + 25, `items.ts` 713 + 12, `skills.ts` 704 + 3, `minuteBeforePick` 143 + 12 of 200 — provisional go-ahead | plan.md | moves ahead of the limit | a slice that passes 800 or 200 stops, and the orchestrator adds a move before it | slices of the plan |
| P14 | Planner's choice (plan, Choices) | A stone for the flint goes only to an archetype that lights with a flint — provisional go-ahead | plan.md | an exception that names the cook | the craftsman's stock is compared, so a difference shows in slice 35 | slices of the plan |
| P15 | Planner's choice (plan, Choices) | The movement of the feeding is one the game has, chosen by eye in slice 29 — provisional go-ahead | plan.md | a new drawn movement | one more slice of drawings; the task allows an existing one | slices of the plan |
| P16 | Planner's choice (plan, Choices) | The picture of each wanderer is one file with the frames fed and hungry, the log a file of its own — provisional go-ahead | plan.md | one picture of the whole group in four states | four times the drawing for each later person | slices of the plan |
| Q1 | Day's advisor (session Pętla /doradca-dnia), 2026-12-29: 42 slices take too long; merge slices, drop needless dependencies, give an independent chain to a second author in parallel | Planner resumed to merge slices; no second author: `task-cycle/skill/SKILL.md` step 9, "make the slices one after another, in the plan's order" | SKILL.md step 9 | two authors in two worktrees | a longer cycle | the plan |
| F1 | Foundation report: slice 17 says both "from the entry on" and "as the furnace is drawn" | Those fed are in the scene on their tile alone; the drawing of the map shows them from the entry — plan edited | D-1097, D-316; task To do 2 | those fed drawn in the scene from every tile | a change of the scene and of D-1097 | slice 17 |
| F2 | Foundation report: the bar's "min" | The numbers take the form of the streak's bar, without "min" — plan edited | D-133 | "min" in the new bar | one word in one component and its test | slices 11, 12 |
| F3 | Foundation report: D-302's sentence "Zmiana zeruje passę tego przejścia." does not tell of the count of those fed | D-302 and the sentence stay; named for the human in the request | task and plan are silent | a new sentence in the rule panel | a player does not learn from the panel that the count resets | request |
| Q2 | Day's advisor, 2026-12-29: slice authors, the merge of main and reviewers run no whole tests/sim or tests/view locally; a manual start of the CI tests comes to tests.yml, to be ordered after the merge of main and after the last slice | Taken into every later handoff; the running slice not interrupted | message of the session Pętla /doradca-dnia; 1-2 hours of waiting measured in three earlier tasks | whole suites locally | a failure shows later, in CI | handoffs from slice 3 on |
| S2 | Slice 2 walked its two repairs only in part (cooking paused, no phone layout) | The walk of items 16 and 17 moves to slice 26, which walks the merged product in both layouts | reports/executor-2-report.md | sending the slice's executor back for the walk alone | a fault of the two repairs shows only at slice 26 | slice 26 |
| Q3 | Day's advisor, 2026-12-29: the large map (PR 302) is in main and changes map-card.tsx, world-area.tsx, run-screen.tsx, run-screen.css; the lantern is still awaited | main is merged once, after the lantern enters it, before slices 24-26 | message of the session Pętla /doradca-dnia | merging now as well | conflicts of slices 13 and 14 with PR 302 are resolved at that one merge | merge before slice 24 |
| Q4 | Day's advisor, 2026-12-29: the manual start of the CI tests (PR 303) is in main; it works on this branch only after the merge of main (`gh workflow run tests.yml --ref <branch>`); order all tests after that merge and do not wait with the next slice; in the balance skill a slice's agent waits for a map measurement only where it picks numbers from it, the rest the orchestrator orders once after the last slice that changes numbers | Taken: main is merged once after the lantern enters it, then the whole tests are ordered on GitHub and the next slice goes on | message of the session Pętla /doradca-dnia; guidelines/testing.md, „Test files in the gate” | — | — | the merge before slice 24 and the slices after it |
| Q5 | Day's advisor, 2026-12-29: the lantern (PR 304), the large map (302) and the manual CI start (303) are in main and nothing else comes before this task; merge main once after the running slice, order all tests on GitHub, do not wait; the saved game is at version 42, so this task's is 43; the lantern is a tool of 20 uses, burning-pieces.ts is gone, revealedBy of an item may be a list, a met cook leaves the lantern in the chest (sim/first-tools.ts) | main is merged after slice 7 and its review; slices 8-26 are made on the merged branch; the map's difficulty is measured on these rules | message of the session Pętla /doradca-dnia | merging before slice 24, as the plan has it | — | the merge, slices 8-26 |

| S3 | Merge review: D-1098 on the cook's lantern of the instrument does not tell of the first lantern a met cook leaves | Slice 20 told to give the cook its lantern as the game does; the return step corrects the entry | reports/review-merge-report.md | correcting the entry now | a stale entry until the return step | slice 20, return step |
| Q6 | Day's advisor, 2026-12-30: one small change may enter main before this task after all (a tutorial hint that does not close the window under it, two guideline sentences, a test of cooksAt); it changes no rule of the game and no save version; do not wait for it or change the plan | Taken: main is joined again only as usual before the request | message of the session Pętla /doradca-dnia | — | — | the usual merge at the end |
| S4 | Review of slice 16: those fed stand over the herb and mushroom props, against D-1097 as this cycle wrote it | The place stays; D-1097 is narrowed. The first reason given, that the sketch sets the place, was wrong: the sketch draws the figures on a crop of the forest picture at another column (reports/review-16-fix-report.md); the reason that holds is the cost of moving, the next column to the campfire and the props of the resources their map holds, with a test that no such map holds herb or mushroom | reports/review-16-report.md, reports/review-16-fix-report.md | moving them to columns 282–332: over the furnace's place, the character over much of the berry bush | a later map with those fed and herbs or mushrooms needs other places first | — | scene data, D-1097, request |
| Q7 | Day's advisor, 2026-12-30: the task of functions in programs runs beside this one; this task is merged first and keeps save version 43; PR 305 is in main, take it at the last join of main; write one sentence to the advisor once the request is open | Taken: no change of the plan | message of the session Pętla /doradca-dnia | — | — | the last join of main; the request |
| S5 | The quick progression on this computer was stopped at the 30-minute limit after slice 25, 28 of 42 maps compared | Ordered on GitHub: run 52669194668 (main c5b4d6638) and 52669198269 (branch 0c2e4a280), to be compared before the whole-change review | .claude/skills/loop2-balance/SKILL.md, „Where a measurement is counted” | leaving 14 maps uncompared | a change of another map unseen | — | verification, request |
| Q8 | Day's advisor, 2026-12-30: the tests after the last join of main are green (52671591255) and main's measurement is done (52669194668); start the review of the whole change now, beside the branch's measurement, telling the reviewer it has no result yet; if a number of the game changes, measure again only the maps concerned; put the result into the request's description before it leaves draft | Taken | message of the session Pętla /doradca-dnia | waiting for the measurement first | — | — | the review, the request |
| S6 | Result of S5: the quick progression of main (run 52669194668, c5b4d6638) and of the branch (52669198269, 0c2e4a280) | The rows of all 42 maps of main are the same on the branch; the branch adds „Las — rozstaje”: best share 85 %, cook; with the opener's character 38.4 %; no number to change | reports/progression-main-vs-branch.diff | — | — | — | request |
| S7 | Whole-change review, finding 1: the instrument gives the cook its first lantern free, against task item 15 and D-1098 | The code stays and D-1098 with D-477's Rationale are corrected: since the task was written the game itself leaves a met cook a lantern (D-541), and the instrument measures what the game does | reports/review-whole-report.md; src/browser/sim/first-tools.ts | building the first lantern from the stock: a measure harsher than the game | item 15 is met another way, said in the request | — | D-1098, D-477, request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md, ikony_mapa_kucharza_rysunki.json | orchestrator | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| review_reminder.py origin/main | orchestrator, 0ffdf5bf5 | 0: 189 merges, threshold 60, reminder: yes; an open line of the review stands in the backlog, so the description says nothing | — |
| cycle_stages.py, cycle_measures.py | orchestrator | 0, 0: stages.md, mechanism_measures.md | — |
| tests.yml on GitHub | run 52671591255, 54460ee1c | success | — |
| measure-progression.yml on GitHub | runs 52669194668 (main c5b4d6638) and 52669198269 (0c2e4a280) | success, 36 and 37 minutes; rows of the 42 maps of main the same | — |
| foundation_check.py, check_instructions.py | review of the return step, 0ffdf5bf5 | 0 errors | — |
| final gate | CI | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in Checks of the request's description and not in the copy | — |
| request_check.py, private_paths_check.py on request.md | orchestrator | 0, 0 (first version, 1 run each) | — |
| remarks_check.py --apply on the original | orchestrator, 1 run | 0: 38 items added from 52 reports | — |
| private_paths_check.py on the copy | orchestrator, 2 runs, last | 0: 131 files, 0 listed | — |
| image_files_check.py on the copy | orchestrator, 2 runs, last | 0: 131 files, 0 listed | — |
| remarks_check.py on the copy | orchestrator, 2 runs, last | 0: 0 items not in the remarks | — |

## Return step

done: 6f7fdcdd9 and 0ffdf5bf5 (reports/return-report.md); review PASS 0ffdf5bf5, 2 Minor to the request's list (reports/review-return-report.md). Places: D-1006 one sentence added; glossary entry „those fed”; D-302 and D-306 left; no environment fact, invariant or part-map change

## Request handoff

- Request: https://github.com/mariusznazar/loop2/pull/306 (draft opened on 0ffdf5bf5)
- CI logs read while the cycle ran were moved out of the record to `.runs/ci-logs/`; the runs are on GitHub (52631972119, 52660820213)

- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - krotsze-testy-zapisu, task/krotsze-testy-zapisu: commits not on origin; no merge on origin/main
  - powiekszenie-rysunku-mapy, task/powiekszenie-rysunku-mapy: uncommitted changes; no merge on origin/main
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base (detached): a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/executor-11-report.md: What „enters the discoveries of that minute as a thing of its own” asks beyond the dish standing in the discovery (see Choices).
  - reports/executor-13-report.md: `forestCrossroads` is not in `src/browser/sim` yet.
  - reports/executor-14-report.md: The map „Las — rozstaje” (`forestCrossroads`) is not in the data of this branch (no match for `rozstaj` or `crossroads` in `src`, `tests`, `assets`). The plan names it as the map that carries those fed; it has to come from a slice that is not in this branch.
  - reports/executor-14-report.md: No map in the data carries `fed` (grep over `src/browser/sim/data/`).
  - reports/executor-14-report.md: No match for a rule that tells which slice adds the map.
  - reports/executor-15-report.md: "Opraw" / "dress" in `src/browser/sim/data/actions.ts`: not found, so the plan's "after Opraw" clause has no place in the data.
  - reports/executor-15-report.md: The reason the branch and main give different results for the foundation check (see Checks): not found.
  - reports/executor-16-report.md: The Goal says the lists of the icons in `icons.test.mjs` hold the four new icon files as if to be added; they already did.
  - reports/executor-16-report.md: "The place on the ground line ... and the depth" does not say which line; see Choices.
  - reports/executor-17-report.md: no map of the data holds those fed (`forestCrossroads` is not in the data yet), so the tests lay them on `forest`.
  - reports/executor-18-report.md: „the bag shows as at „Zjedz”” in the Goal: found no bag of its own in the scene; I took it as `feed` counting among the actions that take from the backpack.
  - reports/executor-2-report.md: The explanation sentence "tu nie pali się ognisko" in the handoff: the running reason on this composed state is "tu nie płonie ognisko" (the words the game uses); the handoff's "nie pali się tu ognisko" was not found as a string in the code.
  - reports/executor-2-report.md: The plaque "teraz" on a running cooking in the product: not found on the cooking row after the composed state reached the screen (screen was paused, see walk).
  - reports/executor-2-report.md: `.claude/skills/loop2-play/SKILL.md` names no Playwright MCP with self-signed certificate; the MCP browser refused it (ERR_CERT_AUTHORITY_INVALID).
  - reports/executor-20-report.md: The handoff line on the lantern („as the game now does”) and D-1098 and the plan's *Goal* („the mage makes it”) pull apart; read as: the first one given, further ones made.
  - reports/executor-21-report.md: The handoff's phrase "fed and teaches where fields are listed" did not map to a single list in these files. I read it as: the new written-out test checks `fed` and `teaches`. If the orchestrator meant a different list, it is not in the eight files.
  - reports/executor-21-report.md: The handoff's note on the register of former names was read as "add the identifier to the maps register". The register covers identifiers held since version 24, and the map is new, so it belongs there.
  - reports/executor-22-report.md: The strips test name for the rung list (`„Postęp” shows the rungs of Las …`) still lists the older rungs in its title; the assertions are correct, the title is not updated. Left as is.
  - reports/executor-22-report.md: Hand derivation of 57 minutes rests on the body constants in `src/browser/sim/data/balance.ts` (start 37.0, chilled below 35.0, cooling 0.0004 and 0.00004); I did not read the decision that fixes those constants.
  - reports/executor-23-report.md: The frost colours for „Las — rozstaje”: searched `tests/view/scene-frost-contrast.test.mjs`, the skill and the play skill for an existing value or a saved measurement; none exists.
  - reports/executor-23-report.md: `Ugotuj w garnku` price: its data gives "three times that of the dish" (`src/browser/sim/data/actions.ts`) but no literal value; not derived.
  - reports/executor-23-report.md: „Opraw” (task item 6): I did not search for it; the Żywność check was written from the actions in the data (`cookDish`, `cookPot`, `feed`) and the names the test lists, and passes.
  - reports/executor-26-report.md: The handoff names save version 42; the branch has 43.
  - reports/executor-3-report.md: the plan's "the tests of cooking before and after, compared byte for byte" (see Checks).
  - reports/executor-5-report.md: The list of „tests of the current document” at the head of the plan, which the section refers to but does not give.
  - reports/executor-6-report.md: The base-commit foundation check was not run (see the foundation check line above); the attribution of its two errors to the base is by file, not by a run.
  - reports/executor-6-report.md: The handoff's `trust boundary yes` answer: none of the changed files is in the part's trust-boundary list, so no boundary test was run.
  - reports/executor-7-report.md: The list of "tests of the current document" at the head of the plan is not in the handoff; I judged by the names and by the base measure.
  - reports/foundation-report.md: A decision that gives the words of a requirement in the row of a map on the screen Mapy: not found (concern 3).
  - reports/frost-report.md: the header of the test does not say that the 16 pixels are pixels of the scene's grid, nor which frames or hint state the earlier measures used.
  - reports/planner-report.md: no test was found that compares the tables of files in the guidelines with the files themselves; `tests/quality/test_guideline_tables.py` checks only their spacing, so the rows the slices add are held by the review alone.
  - reports/review-16-fix-report.md: `task.md` gives no column of the frame for those fed.
  - reports/review-16-report.md: D-622's "in the way of the place of a furnace" does not say in words whether "lies over no prop and not over the campfire" carries over; finding 1 also stands on D-1097 alone.
  - reports/review-5-report.md: The list of "tests of the current document" at the head of the plan is not in the dispatch; I took a test as one of them by what it loads.
  - reports/review-7-report.md: None. No row of the handoff lacked its words.
  - reports/review-9-report.md: Which slice adds `feed` to the growth of „Jedzenie” and to the two view tables: not shown by what I was given.
  - reports/review-return-report.md: the base commit as the handoff writes it, `66c7890bbc`, does not exist (see the top).
  - reports/review-whole-report.md: `progression-main-vs-branch.diff` does not name the two measurements it compares; it equals `.runs/pomiar.diff`, beside the directories `pomiar-main` and `pomiar-branch`.
