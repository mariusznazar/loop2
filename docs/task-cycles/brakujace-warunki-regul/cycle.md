# Cycle record — brakujące warunki reguł

- Task source: the task's note in the author's backlog, read 2026-12-27 (Status: ready for cycle; frozen copy `task.md`)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, a4ce2d949de5629a41ea07c4f17fba260478d573
- Task branch: task/brakujace-warunki-regul
- Status: running

## Two questions at start

- Trust boundary: yes — the simulation's boundary of data from files and the network: the reader of a saved game and the carrying of an older save and its programs (`src/browser/sim/saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); every code review checks crafted input there
- Irreversible operation: no — the change carries saved programs when a game is loaded; deploying is not part of the cycle

## Spec and execution route

- Open design choice at start: none — the task settles names, directions, ranges, revelations, the pairs the mark catches and the carrying of saves; its nine settlement rows settle the foundation entries; the shape of the data is a choice of how to make them
- Reserved choice: none
- Execution route and reason: planned slices; the change spans the condition data, the simulation, the carrying of saves, discovery, rule faults, the editor on two layouts, game texts and about 90 files that name the condition identifiers, more than one agent holds
- Author: none
- Strongest class: session 650d03b0: asked `opus`, probe 1 worked on `claude-opus-5-6`; fixed `opus` (claude-opus-5-6), the model the person named as the strongest allowed
- Plan: 23 slices; `slice_size.py` exit 0, every slice fits, seven by ranges of one test file; go-ahead provisional
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: completion notification of the Agent tool
- Whole-change review: PASS 9c535060 (opus, fresh), 0 blocking, 15 Minor; one fix (8ba5ba83) and its review by the same reviewer: PASS, all 15 fixed, 0 new
- Review rounds: slice reviews of 1, 8, 10, 11, 19, 22, 25: one round each, all PASS; whole change: one review, one fix, one review of the fix; return step: one review, PASS
- Weakest-point checks: carried programs decide as before (Slice 22); 59 reference programs byte-identical on seeds 1-500 (Slice 23)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries (plan Slices 2 and 3) | a4ce2d94 | same, one agent, sonnet (asked) | none | 142c371a | done with concerns; only foundations/decisions.md; 121 expected quotation errors | judged with Slice 1 |
| 1 | a4ce2d94 | same, sonnet (asked) | trust boundary | b16fb645 | clean, range non-empty, files equal Change, report complete | review-slice-1-report.md: PASS b16fb645, 5 Minor, none blocking; Minor and declined lines go to the review of the whole change |
| 4 | b16fb645 | same, sonnet (asked) | none | 0d6604ca | clean, range non-empty, files equal Change; test files read by passages only, bears on nothing since only quotations and titles changed | judged by the whole-change review |
| 5 | 0d6604ca | same, sonnet (asked) | none | c3b8c8ac | clean, files equal Change, report complete | judged by the whole-change review |
| 6 | c3b8c8ac | same, sonnet (asked) | none | 1dffb61d | clean, files equal Change, report complete | judged by the whole-change review |
| 7 | 1dffb61d | same, sonnet (asked) | none | c0276c41 | clean, files equal Change, report complete; data.test fails as the Goal announces; stale Verification of D-151, D-376, D-459 given to the added Slice 24; program-check and carried readers are Slices 8, 11, 12 | judged by the whole-change review |
| 8 | c0276c41 | same, sonnet (asked) | trust boundary | a7240d9f | clean; carried-programs.ts changed outside Change (needed), passed to the review | review-slice-8-report.md: PASS a7240d9f, 2 Minor, none blocking; Minor and declined lines go to the review of the whole change |
| 9 | a7240d9f | same, sonnet (asked) | none | f7f3a73d | clean; item-at-least-editor.test.mjs repaired outside Change; stale comments settled into Goals of Slices 10, 12, 13 and added Slices 24, 25 | judged by the whole-change review |
| 10 | f7f3a73d | same, sonnet (asked) | trust boundary | 73e3caa5 | clean, files equal Change; fulfillable given to Slice 12 | review-slice-10-report.md: PASS 73e3caa5, 0 Minor, 7 declined lines go to the review of the whole change |
| 11 | 73e3caa5 | same, sonnet (asked) | trust boundary | 1159e688 | clean, files equal Change; repeat and guideline place given to Slice 25 | review-slice-11-report.md: PASS 1159e688, 4 Minor, none blocking; go to the review of the whole change |
| 12 | 1159e688 | same, sonnet (asked) | none | c47d8372 | clean, files equal Change; rule-conditions.test fails as the Goal announces; D-305 Verification given to Slice 24 | judged by the whole-change review |
| 13 | c47d8372 | same, sonnet (asked) | none | 38cd2c00 | clean, files equal Change; failing tests fail on the base too; labels of the switch given to Slices 16, 18; D-306 Verification to Slice 24 | judged by the whole-change review |
| 14 | 38cd2c00 | same, sonnet (asked) | none | 4de3fd23 | clean; cli.test.mjs and carried-fields.test.mjs changed outside Change, passed to the whole review; three tests fail on the base too | judged by the whole-change review |
| 15 | 4de3fd23 | same, sonnet (asked) | none | 39c280d9 | clean, files equal Change | judged by the whole-change review |
| 16 | 39c280d9 | same, sonnet (asked) | none | 60611e55 | clean, files equal Change | judged by the whole-change review |
| 17 | 60611e55 | same, sonnet (asked) | none | adb67bab | clean, files equal Change; one test left failing for Slice 19 | judged by the whole-change review |
| 18 | adb67bab | same, sonnet (asked) | none | bd601ace | clean, files equal Change; executor read part of another report, no edit rests on it | judged by the whole-change review |
| 19 | bd601ace | same, sonnet (asked) | trust boundary | c9bf98bb | clean; five test files changed outside Change, needed | review-slice-19-report.md: PASS c9bf98bb, 2 Minor, none blocking; go to the review of the whole change |
| 20 | c9bf98bb | same, sonnet (asked) | none | a5a60fb6 | clean; failing tests also fail on the base (carried-versions, extraction-discovery left to Slices 22 and 21) | judged by the whole-change review |
| 21 | a5a60fb6 | same, sonnet (asked) | none | 50d7ca37 | clean, files equal Change; foundation check 0 errors | judged by the whole-change review |
| 22 | 50d7ca37 | same, sonnet (asked) | trust boundary | fd851157 | clean; product file unchanged | review-slice-22-report.md: PASS fd851157, 1 Minor, 1 out of scope; go to the review of the whole change |
| 23 | fd851157 | same, sonnet (asked) | none | d5eedde0 | clean; 59 reference programs byte-identical on seeds 1-500; pressure.test needed no change | judged by the whole-change review |
| 24 | d5eedde0 | same, sonnet (asked) | none | a9af897f | clean; only foundations/decisions.md; foundation check 0 errors | judged by the whole-change review |
| 25 | a9af897f | same, sonnet (asked) | trust boundary | 9c535060 | clean, files equal Change | review-slice-25-report.md: PASS 9c535060, 1 Minor; goes to the review of the whole change |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-27 | start | orchestrator | `remove_merged_worktrees.py --apply --target main`, exit 0 | removed `balans-raz-na-projekt`, `trudniejsza-martwa-strefa` | worktree created at a4ce2d94 |
| 2026-12-27 | planner | the-way-stage, asked for opus | reports/planner-handoff.md, plan-task | reports/planner-report.md | done with concerns: 23 slices, two questions answered (Q1, Q2) |
| 2026-12-27 | foundation entries 1 | the-way-stage, sonnet (asked) | reports/foundation-1-handoff.md, base a4ce2d94 | reports/foundation-1-report.md | dispatched |
| 2026-12-27 | foundation entries 1, continued | the same agent | reports/foundation-1b-handoff.md (plan Slice 3 joined to Slice 2: same file, sizes together under the limit; the day advisor asked for joining small neighbours) | reports/foundation-1-report.md | sent to the running agent |
| 2026-12-27 | slice 1 executor | the-way-stage, sonnet (asked) | reports/executor-1-handoff.md, HEAD 142c371a | reports/executor-1-report.md | dispatched |
| 2026-12-27 | review of slice 1 | the-way-stage, opus (asked) | reports/review-slice-1-handoff.md, a4ce2d94..b16fb645 | reports/review-slice-1-report.md | dispatched |
| 2026-12-27 | slice 4 executor | the-way-stage, sonnet (asked) | reports/executor-4-handoff.md, HEAD b16fb645 | reports/executor-4-report.md | dispatched |
| 2026-12-27 | slice 5 executor | the-way-stage, sonnet (asked) | reports/executor-5-handoff.md, HEAD 0d6604ca | reports/executor-5-report.md | dispatched |
| 2026-12-27 | slice 6 executor | the-way-stage, sonnet (asked) | reports/executor-6-handoff.md, HEAD c3b8c8ac | reports/executor-6-report.md | dispatched |
| 2026-12-27 | slice 7 executor | the-way-stage, sonnet (asked) | reports/executor-7-handoff.md, HEAD 1dffb61d | reports/executor-7-report.md | dispatched |
| 2026-12-27 | slice 8 executor | the-way-stage, sonnet (asked) | reports/executor-8-handoff.md, HEAD c0276c41 | reports/executor-8-report.md | dispatched |
| 2026-12-27 | review of slice 8 | the-way-stage, opus (asked) | reports/review-slice-8-handoff.md, c0276c41..a7240d9f | reports/review-slice-8-report.md | dispatched |
| 2026-12-27 | slice 8 executor | the-way-stage, sonnet | reports/executor-8-handoff.md | reports/executor-8-report.md, a7240d9f | done with concerns, one file outside Change |
| 2026-12-27 | slice 9 executor | the-way-stage, sonnet (asked) | reports/executor-9-handoff.md, HEAD a7240d9f | reports/executor-9-report.md | dispatched |
| 2026-12-27 | slice 10 executor | the-way-stage, sonnet (asked) | reports/executor-10-handoff.md, HEAD f7f3a73d | reports/executor-10-report.md | dispatched |
| 2026-12-27 | review of slice 10 | the-way-stage, opus (asked) | reports/review-slice-10-handoff.md, f7f3a73d..73e3caa5 | reports/review-slice-10-report.md | dispatched |
| 2026-12-27 | slice 11 executor | the-way-stage, sonnet (asked) | reports/executor-11-handoff.md, HEAD 73e3caa5 | reports/executor-11-report.md | dispatched |
| 2026-12-27 | review of slice 11 | the-way-stage, opus (asked) | reports/review-slice-11-handoff.md, 73e3caa5..1159e688 | reports/review-slice-11-report.md | dispatched |
| 2026-12-27 | slice 12 executor | the-way-stage, sonnet (asked) | reports/executor-12-handoff.md, HEAD 1159e688 | reports/executor-12-report.md | dispatched |
| 2026-12-27 | slice 13 executor | the-way-stage, sonnet (asked) | reports/executor-13-handoff.md, HEAD c47d8372 | reports/executor-13-report.md | dispatched |
| 2026-12-27 | slice 14 executor | the-way-stage, sonnet (asked) | reports/executor-14-handoff.md, HEAD 38cd2c00 | reports/executor-14-report.md | dispatched |
| 2026-12-27 | slice 15 executor | the-way-stage, sonnet (asked) | reports/executor-15-handoff.md, HEAD 4de3fd23 | reports/executor-15-report.md | dispatched |
| 2026-12-27 | slice 16 executor | the-way-stage, sonnet (asked) | reports/executor-16-handoff.md, HEAD 39c280d9 | reports/executor-16-report.md | dispatched |
| 2026-12-27 | slice 17 executor | the-way-stage, sonnet (asked) | reports/executor-17-handoff.md, HEAD 60611e55 | reports/executor-17-report.md | dispatched |
| 2026-12-27 | slice 18 executor | the-way-stage, sonnet (asked) | reports/executor-18-handoff.md, HEAD adb67bab | reports/executor-18-report.md | dispatched |
| 2026-12-27 | slice 19 executor | the-way-stage, sonnet (asked) | reports/executor-19-handoff.md, HEAD bd601ace | reports/executor-19-report.md | dispatched |
| 2026-12-27 | review of slice 19 | the-way-stage, opus (asked) | reports/review-slice-19-handoff.md, bd601ace..c9bf98bb | reports/review-slice-19-report.md | dispatched |
| 2026-12-27 | slice 20 executor | the-way-stage, sonnet (asked) | reports/executor-20-handoff.md, HEAD c9bf98bb | reports/executor-20-report.md | dispatched |
| 2026-12-27 | slice 21 executor | the-way-stage, sonnet (asked) | reports/executor-21-handoff.md, HEAD a5a60fb6 | reports/executor-21-report.md | dispatched |
| 2026-12-27 | slice 22 executor | the-way-stage, sonnet (asked) | reports/executor-22-handoff.md, HEAD 50d7ca37 | reports/executor-22-report.md | dispatched |
| 2026-12-27 | review of slice 22 | the-way-stage, opus (asked) | reports/review-slice-22-handoff.md, 50d7ca37..fd851157 | reports/review-slice-22-report.md | dispatched |
| 2026-12-27 | slice 22 executor | the-way-stage, sonnet | reports/executor-22-handoff.md | reports/executor-22-report.md, fd851157 | done |
| 2026-12-27 | slice 23 executor | the-way-stage, sonnet (asked) | reports/executor-23-handoff.md, HEAD fd851157 | reports/executor-23-report.md | dispatched |
| 2026-12-27 | slice 24 executor | the-way-stage, sonnet (asked) | reports/executor-24-handoff.md, HEAD d5eedde0 | reports/executor-24-report.md | dispatched |
| 2026-12-27 | slice 25 executor | the-way-stage, sonnet (asked) | reports/executor-25-handoff.md, HEAD a9af897f | reports/executor-25-report.md | dispatched |
| 2026-12-27 | review of slice 25 | the-way-stage, opus (asked) | reports/review-slice-25-handoff.md, a9af897f..9c535060 | reports/review-slice-25-report.md | dispatched |
| 2026-12-27 | review of the whole change | the-way-stage, opus (asked) | reports/review-whole-handoff.md, a4ce2d94..9c535060 | reports/review-whole-report.md | dispatched |
| 2026-12-27 | review of the whole change | the-way-stage, opus (asked) | reports/review-whole-handoff.md | reports/review-whole-report.md | PASS 9c535060, 0 blocking, 15 Minor within the task |
| 2026-12-27 | fix of the whole-change review | the-way-stage, sonnet (asked) | reports/fix-whole-handoff.md, reports/review-whole-findings.md, HEAD 9c535060 | reports/fix-whole-report.md | dispatched |
| 2026-12-27 | fix of the whole-change review | the-way-stage, sonnet | reports/fix-whole-handoff.md | reports/fix-whole-report.md, 8ba5ba83 | done, 15 of 15 fixed |
| 2026-12-27 | review of the fix | the reviewer of the whole change, resumed (opus) | reports/review-whole-findings.md, reports/fix-whole-report.md, 9c535060..8ba5ba83 | reports/review-fix-whole-report.md | dispatched |
| 2026-12-27 | review of the fix | the reviewer of the whole change, resumed (opus) | reports/review-whole-findings.md, 9c535060..8ba5ba83 | reports/review-fix-whole-report.md | PASS 8ba5ba83, 15 fixed, 0 new |
| 2026-12-27 | return step | the-way-stage, sonnet (asked) | reports/return-handoff.md, HEAD 8ba5ba83 | reports/return-report.md | dispatched |
| 2026-12-27 | return step | the-way-stage, sonnet | reports/return-handoff.md | reports/return-report.md, 97645e49 | done with concerns; 2 commits |
| 2026-12-27 | review of the return step | the-way-stage, opus (asked) | reports/review-return-handoff.md, 8ba5ba83..97645e49 | reports/review-return-report.md | dispatched |
| 2026-12-27 | review of the return step | the-way-stage, opus (asked) | reports/review-return-handoff.md, 8ba5ba83..97645e49 | reports/review-return-report.md | PASS 97645e49, 4 Minor, not fixed |
| 2026-12-27 | reconciliation with the target branch | orchestrator | git fetch | origin/main still a4ce2d94 | nothing to merge |
| 2026-12-27 | screenshot of the direction switch | the-way-stage, sonnet (asked) | prompt: take and publish a screenshot of the switch (D-418) | reports/screenshot-report.md | dispatched |
| 2026-12-27 | request opened as a draft | orchestrator | request.md | https://github.com/mariusznazar/loop2/pull/277 | draft |
| 2026-12-27 | screenshot of the direction switch | the-way-stage, sonnet | prompt | reports/screenshot-report.md | done, two screenshots |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Planner: are the sentences of the mark for the cases point 7 gives no pattern for acceptable? | Yes, as the plan words them; sent to the day advisor as well, without waiting | plan.md, Slice 12; task point 7 | one pattern for all cases | words in one file and its test | Slice 12; the day advisor, unconfirmed by the person, took them with one change: the resource sentence reads „Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.” — plan.md changed so |
| Q2 | Planner: may the foundation check report named quotation errors until Slice 21? | Yes; CI and the final gate judge the finished change | plan.md, Slices 2-6 | more slices | a wrong quotation seen late | Slices 2-21 |
| C1 | Plan's Choices: second direction is the optional key `opposite: true`, kind identifiers stay | accepted | plan.md, Choices | neutral identifiers | later rename through former names | all |
| C2 | Plan's Choices: `itemAtLeast` leaves the data as `itemBelow` + `opposite`; `backpackRoomBelow` is new; direction words in the data | accepted | plan.md, Choices | two kinds under one name; table in the view | a left identifier is never reused | 7, 9, 10, 19 |
| C3 | Plan's Choices: moves in Slice 1; version raised once to 34; entries first, quotations put right by slices; proof by sweep in the last slice | accepted | plan.md, Choices | per plan | per plan | 1, 8, 2-6, 23 |
| C4 | Plan's Choices: descriptions of conditions word for word from the mock-up `telefon.png` the person saw | accepted at the plan; the review of the whole change (M14) asked for one sentence as D-487 does, and the fix joined the two (14ab42f6); shown in the request | telefon.png, task Context | new wording | data alone | 9, 10 |
| C5 | Where do the plan's foundation entries go (plan's Slices 2 and 3)? | They are the foundation step: agents of the foundation entries run first, from the task's base, before Slice 1 | implement-task step 9, Plan | run them as code slices after Slice 1 | none; order only | Foundation entries, Slice 1 |
| C6 | Class of the executors: the orchestrator is Sonnet, so `cheaper` would be Haiku | every `cheaper` slice raised to `same` (Sonnet), the reason written in each slice | plan.md Model lines; plan-size.md | Haiku executors | higher token cost | all executors |

## Artifacts

- [Frozen task](task.md), [plan](plan.md), [slice sizes](plan-size.md), [reports](reports/)
- [Review of the whole change](reports/review-whole-report.md), [fix](reports/fix-whole-report.md), [review of the fix](reports/review-fix-whole-report.md)
- [Return step](reports/return-report.md), [its review](reports/review-return-report.md)

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | refinement | accepted 2026-12-27 |
| plan and size report | plan.md, plan-size.md | planner | reviewed by the orchestrator, provisional go-ahead |

## Verification

- Checks of the record before its commit: `remarks_check.py --apply` on the original exit 0 (17 items added, 1 run); on the copy `private_paths_check.py` exit 0 (after one cleaning, 2 runs), `image_files_check.py` exit 0 (1 run), `remarks_check.py` exit 0 (1 run).

- 2026-12-27: `review_reminder.py origin/main` exit 0: tag foundation-review/2026-11-13, merges 160, threshold 60, reminder yes; an open line of the review stands in the backlog, so the request says nothing.
- Long check: StrykerJS in the review of the whole change, 17 min (stopped by the reviewer, unfinished) and 17 min 30 s; no open task speeds it up (item 2 of the request).
- `stages.md` rows name the models asked for: sonnet worked as claude-sonnet-5-6, opus as claude-opus-5-6, as the table gives.

- 2026-12-27: final gate is the CI run on the last head of the request (the person's limit: no full local gate); its result stands in the request's *Checks* and, in this original record, in the row written after it.
- Own-work checks and focused test runs: in the reports of the slices, the fix and the return step.

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|

## Return step

- Foundation compared with code: 26 altered decisions, search by the added words, invariants, glossary and part map; D-547, D-548, D-128 corrected (dbf989cb, 97645e49)
- Decisions written or changed: D-547 and D-548 (the cycle's), D-128 Verification only; quotation lines of D-547, D-548, D-376, D-958
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: all nine by the foundation step (rows 1-8 sentences of decisions, row 9 the data file), confirmed present; review-return-report.md: PASS 97645e49, 4 Minor (not fixed, listed in the request)

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/277, draft until CI passes
- Description: `request.md`; `request_check.py` exit 0 and `private_paths_check.py` exit 0 (1 run each before opening).
- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/executor-12-report.md: „the resource's name first, as written in the data, also after „W warunku jej grupy ”” — the data writes „patyk” and the example „Patyk:”; I read it as capitalised at the start of a sentence and as in the data after „W warunku jej grupy ”.
  - reports/executor-13-report.md: `tests/view/rule-panel.test.mjs`, named in the plan's *Checks*, does not exist.
  - reports/executor-15-report.md: whether a later slice removes `itemAtLeast` from the data and holds `program-closed-lists.test.mjs` in its *Change* — the section does not say (concern 1).
  - reports/executor-16-report.md: The slice does not say what `rule-picks.test.mjs` should expect for the backpack group while the data still hold `itemAtLeast` (see *Choices*).
  - reports/executor-18-report.md: A search of `foundations/decisions.md` for an example sentence of D-122 with the old condition names found none; only the opening of D-122 was read.
  - reports/executor-19-report.md: the plan says the comment at about line 48 of `types.ts` takes the new name, but that comment belongs to the variant that leaves; read as above.
  - reports/executor-25-report.md: The *Goal* says the comment of `rule-sentence.ts` at about line 104 names a condition by an old name. I found none: the comment there reads „Zapas poniżej 8 szt. · Patyk”, which is the sentence of today (label „Zapas”, direction „poniżej”). The comments of that file at the merge base held no other condition name either. Left unchanged.
  - reports/executor-25-report.md: The *Goal*'s sentence on `REVERSIBLE` can be read as saying the list already holds `backpackRoomBelow`; it did not, so I added the row.
  - reports/executor-9-report.md: The plan's list of tests left failing lacks `tests/view/item-at-least-editor.test.mjs`.
  - reports/foundation-1-report.md: The plan says „Zapas” stands in D-958 where „Mam co najmniej” stood, but the ore cannot bring a condition that the first exploration already brought.
  - reports/foundation-1-report.md: D-144, D-291, D-295, D-300 and D-309 are listed for new names but name conditions only in game sentences with a direction, which need no change.
  - reports/planner-report.md: No old name of a condition in `foundations/invariants.md`, `foundations/glossary.md` or the skills under `.claude/`.
  - reports/planner-report.md: No test that a description holds no number of another field.
  - reports/planner-report.md: Unclear: whether other tests than the named ones state the whole set of known conditions after a full backpack; the search for `backpackFull` found only `completed-understanding.test.mjs` and `data.test.mjs`.
  - reports/review-return-report.md: A test that puts a program with a gone element into a loop or copies it: not found (M4).
  - reports/review-slice-19-report.md: the plan lists `carried-fields.test.mjs` as left failing for Slice 22; it passes at this head.
  - reports/review-slice-25-report.md: The *Goal* names an old condition name in the comment of `rule-sentence.ts` at about line 104; there is none (above).
