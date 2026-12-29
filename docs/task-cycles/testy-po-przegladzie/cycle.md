# Cycle record — loop2: luki w testach po przeglądzie, część niezależna od nowych map

- Task source: the task's note in the author's backlog, accepted 2026-12-29
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7` at start; `9614d4fdd5249fff1970fb3b9b08330b78cdff22` after the merge of main (cc8946c91, PR 295 of the repository)
- Target branch and base: main, e78eadf3c96b3b6e0291d17e451b7b346a3617e7
- Task branch: task/testy-po-przegladzie
- Status: request open

## Two questions at start

- Trust boundary: yes — build-tools scripts named by the part map (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs), changed by point 11; every code review is told to check crafted input there.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — each of the 17 points and 5 settlement rows says what to do and where; the ways left open are ways of making a test.
- Reserved choice: none
- Execution route and reason: planned slices; 17 points across tests, scripts, tooling configuration and the foundation exceed one agent.
- Author: none on the planned route
- Strongest class: session e6fceffa: asked opus, the probe's agent worked on claude-opus-5-6; fixed claude-opus-5-6
- Plan: 15 slices and slice 16 added by the orchestrator, (slice 11 folded into Foundation entries); every slice fits the size check, slices 7 and 8 by ranges
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on claude-opus-5-6; 090605bd1..776a52327; PASS 776a523277fca9a32605b4396e2c97c3a7f6142f (reports/review-whole-report.md): 0 blocking, 6 Minor, 2 out of scope; both additions of slice 14 pass
- Review rounds:
  - findings `reports/review-whole-findings.md`: the 6 Minor findings of the whole-change review, fixed alone
- Weakest-point checks:

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | e78eadf3c | same, the-way-stage | none | ecce0ee51 | passed; README.md changed outside the entries' files on the orchestrator's order | judged by the whole-change review |
| 1 | ecce0ee51 | same, the-way-stage | none | ff75ddf8a | passed: clean tree, two test files within Change | judged by the whole-change review |
| 2 | ff75ddf8a | same, the-way-stage | none | 3b68e917b | passed: clean tree, non-empty range; tests/view/page-saved-game.test.mjs and tests/sim/carried-team.test.mjs outside Change, passed to the whole-change review | judged by the whole-change review |
| 3 | 3b68e917b | same, the-way-stage | none | 5b2b60ff1 | passed | judged by the whole-change review |
| 4 | 5b2b60ff1 | same, the-way-stage | trust boundary | 00335f67d | passed: files within Change | PASS 7ba758240 (reports/review-4-5-report.md): 0 blocking, 4 Minor, 2 declined, kept for the whole-change review |
| 5 | 00335f67d | same, the-way-stage | trust boundary | 7ba758240 | passed: files within Change | PASS 7ba758240 (reports/review-4-5-report.md): 0 blocking, 4 Minor, 2 declined, kept for the whole-change review |
| 12 | 7ba758240 | same, the-way-stage | none | 3d9982952 | passed: the two test files of Change | judged by the whole-change review |
| 6 | 86c589d41 | same, the-way-stage | none | 80a1fe98c | passed: files within Change | judged by the whole-change review |
| 7 | 80a1fe98c | same, the-way-stage | none | b1f4e3216 | passed: files within Change | judged by the whole-change review |
| 8 | b1f4e3216 | same, the-way-stage | none | df78f0c50 | passed; no test fails on the [tabindex] part of the selector (unreachable in the game) | judged by the whole-change review |
| 9 | df78f0c50 | same, the-way-stage | none | 1e6bde0c2 | passed: files within Change | judged by the whole-change review |
| 10 | 1e6bde0c2 | same, the-way-stage | none | 9f76c4738 | passed: files within Change | judged by the whole-change review |
| 13 | cc8946c91 | same, the-way-stage | none | 0650a6921 | passed | judged by the whole-change review |
| 15 | 0650a6921 | same, the-way-stage | none | cbd2fa1e5 | passed: files within Change | judged by the whole-change review |
| 16 | cbd2fa1e5 | same, the-way-stage | none | 43baa054a | passed: two files within Change | judged by the whole-change review |
| 14 | 29f8cbe07 | same, the-way-stage | none | 776a52327 | passed: two guideline files within Change | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-29 | start | orchestrator, claude-sonnet-5-6 | remove_merged_worktrees.py --apply --target main, exit 0 | none | worktrees of earlier tasks kept, see Request handoff |
| 2026-12-29 | plan | the-way-stage, claude-sonnet (asked for the session class) | reports/planner-handoff.md | reports/planner-report.md | done with concerns: 15 slices, 14 entries |
| 2026-12-29 | plan review | orchestrator | plan.md, plan-size.md | plan.md | go-ahead (provisional): slice 11 folded into Foundation entries, rows 3, 6, 7 written by slices 15 and 13, models raised |
| 2026-12-29 | foundation entries | the-way-stage, asked for the session class | reports/foundation-handoff.md | reports/foundation-report.md | dispatched |
| 2026-12-29 | slice 1 | the-way-stage, asked for the session class | reports/executor-1-handoff.md | reports/executor-1-report.md | done, ff75ddf8a; no game defect |
| 2026-12-29 | slice 2 | the-way-stage, asked for the session class | reports/executor-2-handoff.md | reports/executor-2-report.md | done, 3b68e917b; no game defect; a reading gap of wearOf noted |
| 2026-12-29 | slices 3, 4, 5, 12 | the-way-stage, asked for the session class | reports/executor-3-handoff.md | reports/executor-3-report.md | done with concerns: real-path guard in the four Node scripts |
| 2026-12-29 | review slices 4-5 | the-way-stage, asked for the session class | reports/review-4-5-handoff.md | reports/review-4-5-report.md | PASS, 4 Minor |
| 2026-12-29 | merge of main | orchestrator | git merge origin/main (5758819d9) | 86c589d41 | no conflicts; main itself holds D-1023 twice, 22 errors of foundation_check.py also on a clean checkout of main |
| 2026-12-29 | slices 6, 7, 8, 9, 10 | the-way-stage, asked for the session class | reports/executor-6-handoff.md | reports/executor-6-report.md | done with concerns; some runs of 3-4 files outside the queue |
| 2026-12-29 | merge of main | orchestrator | git merge origin/main (5bf7a58e5) | cc8946c91 | no conflicts; foundation_check.py 0 errors; the process pin moved and the changed skill files were read |
| 2026-12-29 | slices 13, 15 | the-way-stage, asked for the session class | reports/executor-13-handoff.md | reports/executor-13-report.md | done with concerns: balance command crashes 1-3 of 100 runs on Windows, also with the code before the slice |
| 2026-12-29 | slices 16 | the-way-stage, asked for the session class | reports/executor-16-handoff.md | reports/executor-16-report.md | done with concerns: longest part about 8.6 min for today's files, about 10 after new test files |
| 2026-12-29 | merge of main | orchestrator | git merge origin/main (090605bd1, PR 296) | 29f8cbe07 | no conflicts; foundation_check.py 0 errors; pin unchanged |
| 2026-12-29 | slices 14 | the-way-stage, asked for the session class | reports/executor-14-handoff.md | reports/executor-14-report.md | done with concerns: four screen tests moved to integration beyond the plan's names |
| 2026-12-29 | model probe 1 | the-way-stage, asked opus, worked on claude-opus-5-6 | none | none | ready |
| 2026-12-29 | review of the whole change and of the merges | the-way-stage, asked for claude-opus-5-6 | reports/review-whole-handoff.md | reports/review-whole-report.md | PASS, 6 Minor |
| 2026-12-29 | merge of main | orchestrator | git merge origin/main (4fe09c524, PRs 297 and 298) | 2522ec93d | no conflicts; foundation_check.py 0 errors |
| 2026-12-29 | fix of Minor findings and split of CI again | the-way-stage, asked for the session class | reports/fix-handoff.md | reports/fix-report.md | done, f1fbf07df and 5b53584cd |
| 2026-12-29 | review of the fix | the reviewer of the whole change, resumed | findings reports/review-whole-findings.md, fix 2522ec93d..5b53584cd | reports/review-fix-report.md | PASS 5b53584cd, 1 Minor already mended in 933e406cf |
| 2026-12-29 | return step | the-way-stage, asked for the session class | reports/return-handoff.md | reports/return-report.md | one guideline line, 933e406cf; no foundation entry |
| 2026-12-29 | review of the return step | the-way-stage, claude-opus-5-6 | dispatch message | reports/review-return-report.md | PASS 933e406cf |
| 2026-12-29 | request | orchestrator | request.md | pull request 299 | opened as draft |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Task line waits on the GitHub measurement task | Start now; point 9 last, on main with that task, else on today's main | day advisor's instruction in the cycle's arguments | wait for that task | point 9 conflicts on merge | plan |
| Q2 | Who writes the entries that describe tests not yet written or a merged main (rows 3, 6, 7) | slice 13 writes rows 6-7, slice 15 writes row 3; slice 11 folded into the Foundation entries | plan-task puts entries before slice 1; the day advisor put point 9 last on main | writing all 14 before slice 1 | an entry that states a test or a main that does not exist yet | plan |
| Q3 | Class of the slices | raised from cheaper to same for 13 slices; reasons in plan.md | judgment needed by each | cheaper everywhere | retries | slices |
| Q4 | Slices run too slowly (the day advisor) | breaks by hand run only with the tests meant to catch them; after slice 1 one agent per package: 2; 3+4+5+12; 6-10; 13; 14; 15, each slice keeping its own commits and checks | message of the day advisor; slice 1 took about an hour, mostly break runs of 225-270 s each | one executor per slice as planned | a larger package fails its mechanical check and its retry costs more | slices 2-15 |
| Q5 | Slice 2 left the styleguide unread and read changed tests in part | no resume: the change adds tests only, no interface, screen or look; the whole-change review reads the tests | executor-2-report.md | resuming the executor to read | a test name or helper off the guide | slice 2 |
| Q6 | PR 293 (maps on GitHub) is in main at 857d3e9ce and PR 294 (cook dishes) comes soon | merge main once, after PR 294, on the day advisor's signal; slices 14 and 15 after that merge | message of the day advisor | merging now and again later | a second reconciliation | slices 14, 15 |
| Q7 | Two additions from the day advisor, on Mariusz's behalf, not confirmed by him: the Files lists of the two test recipes name the four simulation tests that read source files, and one sentence in guidelines/coding-simulation-module.md says which part of the rule the cycle test checks | accepted, made with slice 14 after PR 296 is in main; either one is left out and named in the request where it fails the first review | message of the day advisor | refusing as outside the task | a text to revert | slice 14 |
| Q8 | Balance the four CI parts (longest about 8-9 minutes) and measure where the time of the save tests comes from; on Mariusz's behalf, not confirmed | accepted as a last slice of its own; if more than the split is needed, tell the advisor instead | message of the day advisor; CI times 5.4, 8, 15.4, 4.2 min | refusing | a split to revert | extra slice |
| Q9 | The whole-change reviewer read some decisions only in their binding sentences and left the styleguide unread | no resume: the change alters no interface file, and a decision known from its binding sentences is no gap | reports/review-whole-report.md | resuming the reviewer | a rationale unread | whole review |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | orchestrator | — |
| plan, plan size | plan.md, plan-size.md | planner | go-ahead |
| slice commits | ff75ddf8a..5b53584cd and 933e406cf | executors | whole-change review PASS |
| reports | reports/ | agents of the cycle | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `npm test -- tests/invariants/test_local_start_access.py` | reviewer of slices 4-5, 7ba758240, Windows | 1 | one case failed once (no address printed, 26 of 27), passed alone (exit 0) |
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator, clean origin/main 5758819d9 | 1: 22 errors, D-1023 stands twice | fault of main |
| final gate | CI run on the request's last head; no local time of it; its result stands in Checks of the request's description and not in the committed copy | not yet | |
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator, 933e406cf, Windows | 0: 0 errors | |
| `python -B task-cycle/review_reminder.py origin/main` | orchestrator | 0: reminder yes; the backlog holds an open line of the review, so no reminder in the description | |
| `python -B task-cycle/request_check.py` and `private_paths_check.py` on request.md | orchestrator | 0 and 0 | |
| record checks: `remarks_check.py --apply` on the original; `private_paths_check.py`, `image_files_check.py`, `remarks_check.py` on the copy | orchestrator | 0, 0 listed, 0 listed, 0 missing; one run each | |

## Return step

- Foundation compared with code: no entry stopped matching; one line of guidelines/testing.md corrected (tests/view/game-icon.test.mjs as integration test), 933e406cf
- Decisions written or changed: none in the return step
- Invariants written or changed: none in the return step
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-29, 2 D-425, 3 D-483, 4 D-413, 5 D-422

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/299, draft until CI ends
- Description: request.md beside this record, form check exit 0, one run
- Writes to the task's line in the backlog: request link
- Directories of earlier tasks kept:
  - pomiar-map-na-githubie | task/pomiar-map-na-githubie | uncommitted changes; no merge on origin/main
  - potrawy-kucharza | task/potrawy-kucharza | uncommitted changes; commits not on origin; no merge on origin/main
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Working copies left: `none`
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/executor-1-report.md: no foundation entry names `judgingResets` or says what an unreadable one reads as.
  - reports/executor-16-report.md: The slice's *Change* names `tests/quality/test_test_gate.py`, but the tests of the split stand in `tests/quality/test_gate_parts.py`.
  - reports/executor-16-report.md: The CI log names no test file for a test's time, so times by file rest on matching test names.
  - reports/executor-2-report.md: "pozycje wypraw" in the task has no definition; see Choices.
  - reports/executor-6-report.md: No foundation sentence gives the word or name of the cook, or the capitalised name „Rzemieślnik” as the name of the archetype.
  - reports/executor-6-report.md: Item 7 says „linie `decision:` przy nazwach postaci”. I read it as the three tests of the names of the mage, the craftsman and the cook.
  - reports/fix-report.md: the handoff and finding 5 name "point 17.7", which no file I was given holds; I took the rule from the finding's own words.
  - reports/planner-report.md: Commits of `task/pomiar-map-na-githubie`: none found beyond `main`.
  - reports/planner-report.md: Which existing test already covers point 6 (a paused map run for D-445, Escape after an unhandled error for D-323): unclear from search hits; slice 8 settles it by reading.
  - reports/planner-report.md: The file where the carried game after a server conflict is read: not searched; slice 2 finds it.
  - reports/planner-report.md: A first run of a throwaway `python -c` was held back by the user's rules hook and was not repeated.
  - reports/review-fix-report.md: the branch moved to 933e406cf during this review. That commit changes one line of `guidelines/testing.md`, outside the range I was given, so the `PASS` above holds for 5b53584cd. I read its diff: it adds `tests/view/game-icon.test.mjs` to the integration list with the reason, which mends the new Minor finding. My tests ran in a copy of 5b53584cd.
  - reports/review-whole-report.md: the start of this session warned that `.the-way` stands on another commit than the pinned one. That is the main checkout, `the main checkout` (bc3ad67); in this worktree and in the copy it stands on the pinned 9614d4f.
