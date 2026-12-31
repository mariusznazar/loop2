# Cycle record — loop2: przebieg podróży — postać wyrusza z obozu w nowy świat i wraca albo ginie

- Task source: the task's note in the author's backlog, ready for cycle, read 2026-12-31
- Task relation: plan item: plan_projektu_7_loop2.md — przebieg-podrozy
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main at `9f21e54c98ba34fa6dba20786558af57baad4d57`
- Task branch: task/przebieg-podrozy
- Status: request open

## Two questions at start

- Trust boundary: yes — the boundary of the part `simulation` (files from outside: the saved game); the raised version of the saved game touches `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; every code review checks crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task settles behaviour; rows 1–9 of its settlements settle their entries; how the code represents a journey run and where the game state holds it while the saved game does not (the task's carried question) are choices of how to make it, bounded by "the journey is not saved yet" and left to the author
- Reserved choice: none
- Execution route and reason: one author without a plan — one mechanic in one part with few view files; an agent of the strongest class can hold it; a plan of slices remains if the author returns it as too large
- Author: the-way-author, class strongest (the run pipeline is built around a finite list of tiles, so a journey needs design), model asked for opus
- Strongest class: session f86559f6: asked opus, probe worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: none on the one-author route
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on claude-opus-5-6, not the author; `9f21e54c9..e953709be`, PASS, `reports/review-whole-report.md`, 86 files; no blocking finding
- Review rounds:
  - findings `reports/review-whole-findings.md`: the four Minor findings of the whole change, fix `e953709be..c839ff90a`, review of the fix `reports/review-fix-report.md`, PASS
  - review `reports/review-return-report.md`, PASS: the return step, `c839ff90a..7930d9bb3`
  - review `reports/review-merge-report.md`, PASS: the merge of main, `c918c152e`
- Weakest-point checks: the author mapped each requirement to a test; no test asserts by name that a journey rule gets no "will never run" sign (`reports/author-report.md`)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-31 | start | orchestrator, claude-sonnet-5-6 | task.md, base 9f21e54c9 | `remove_merged_worktrees.py --apply --target main`, exit 0 | worktree and branch made; `npm ci` through the shared queue, exit 0 |
| 2026-12-31 | model probe 1 | the-way-stage, asked for opus, worked on claude-opus-5-6 | none | answered ready | strongest class fixed |
| 2026-12-31 | author | the-way-author, asked for opus | `reports/author-handoff.md` | `reports/author-report.md` | dispatched |
| 2026-12-31 | message of the day advisor | orchestrator | main now holds PR 330 (dressing, map-loot, map-recipe, combat, rule-faults, run-readouts, game) | — | merge main before the request opens; saved-game version 49 is this task's, the map-with-meat task takes 50 |

| 2026-12-31 | author returned | the-way-author | — | `reports/author-report.md`, commits `b75fae9be`..`e953709be` | done with concerns. unread material, reports/author-report.md: parts of the styleguide, of coding-browser-module, of the scene-art skill and the older carried readers; carried to reports/review-whole-handoff.md |
| 2026-12-31 | tests ordered | orchestrator | head `e953709be` | https://github.com/mariusznazar/loop2/actions/runs/53046387842 | waiting |
| 2026-12-31 | review of the whole change | the-way-stage, asked for claude-opus-5-6 | `reports/review-whole-handoff.md`, range `9f21e54c9..e953709be` | `reports/review-whole-report.md` | dispatched |

| 2026-12-31 | review returned | the-way-stage | — | `reports/review-whole-report.md` | PASS `e953709be`, 4 Minor in scope, 1 out of scope. unread material, reports/review-whole-report.md: the styleguide, coding-browser-module and the scene-art skill read in part; bears on nothing, since the change in browser-view is one added name or string in three files and no screen changes |
| 2026-12-31 | fix of the Minor findings | the-way-author, resumed | `reports/author-fix-handoff.md`, findings `reports/review-whole-findings.md` | `reports/author-fix-report.md` | dispatched |

| 2026-12-31 | fix returned | the-way-author | — | `reports/author-fix-report.md`, commits `aaf0bc2fb`, `c839ff90a` | done; three faults of form in *Rejected* left uncorrected, for the request's list |
| 2026-12-31 | review of the fix | the-way-stage, the reviewer resumed | `reports/review-fix-handoff.md`, findings `reports/review-whole-findings.md`, range `e953709be..c839ff90a` | `reports/review-fix-report.md` | dispatched |

| 2026-12-31 | review of the fix returned | the-way-stage | — | `reports/review-fix-report.md` | PASS `c839ff90a`, M1–M4 fixed |
| 2026-12-31 | return step | the-way-author, resumed | `reports/author-return-handoff.md` | `reports/author-return-report.md` | dispatched |

| 2026-12-31 | return step returned | the-way-author | — | `reports/author-return-report.md`, commit `7930d9bb3` | done |
| 2026-12-31 | review of the return step | the-way-stage, asked for claude-opus-5-6 | `reports/review-return-handoff.md`, range `c839ff90a..7930d9bb3` | `reports/review-return-report.md` | dispatched |
| 2026-12-31 | merge of main (PR 330) | the-way-author, resumed | `reports/author-merge-handoff.md` | `reports/author-merge-report.md` | one conflict in `game.ts`; no new decision numbers, nothing renumbered; dispatched |

| 2026-12-31 | review of the return step returned | the-way-stage | — | `reports/review-return-report.md` | PASS `7930d9bb3`, 1 Minor, left for the request's list |
| 2026-12-31 | merge returned | the-way-author | — | `reports/author-merge-report.md`, commit `c918c152e` | done |
| 2026-12-31 | review of the merge | the-way-stage, asked for claude-opus-5-6 | `reports/review-merge-handoff.md` | `reports/review-merge-report.md` | dispatched |

| 2027-01-01 | full comparison of map runs on the merged head | orchestrator | base `396d8ab68`, head `c918c152e`, seeds 1–500, 4 workers, the author's `compare-runs.mjs` | `reports/compare-result-merged.json` | started, since after the move of code and the merge only seeds 1–20 were compared |

| 2027-01-01 | review of the merge returned | the-way-stage | — | `reports/review-merge-report.md` | PASS `c918c152e`, no finding |

| 2027-01-01 | unread material | orchestrator | the reports named | — | unread material, reports/author-fix-report.md: the reviewer's report and probes and most of the mutation log; bears on nothing, since the findings file held every finding in the reviewer's words |
| 2027-01-01 | unread material | orchestrator | the reports named | — | unread material, reports/author-return-report.md: decisions outside the search read by sentences; carried to reports/review-return-handoff.md |
| 2027-01-01 | unread material | orchestrator | the reports named | — | unread material, reports/review-return-report.md: coding-browser-module, testing and coding guidelines and six entries read in part; bears on nothing, since the range changes no code of src and the passages judged were read |
| 2027-01-01 | unread material | orchestrator | the reports named | — | unread material, reports/review-merge-report.md: coding and testing guidelines and part of the task branch's diff; bears on nothing, since the merge was the range and the rest had its own review |
| 2027-01-01 | unread material | orchestrator | the reports named | — | unread material, reports/author-merge-report.md: PR 330's changes to two test files, run but not read; carried to reports/review-merge-handoff.md |
| 2027-01-01 | request opened | orchestrator | `request.md`, head `c918c152e` | https://github.com/mariusznazar/loop2/pull/331 | draft, at the day advisor's request, while the full comparison runs; the advisor answered the item on the slow comparison: let it through |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | The requester's test request names "znaki reguł"; the task's question 7 gives a rule of a journey no "will never run" sign. What do the tests cover? | What the game already computes at the rules; no new sign for a journey. Confirmed by the day advisor, who adds the test of the signs to pierwsza-podroz | task.md, question 7; the day advisor's message, 2026-12-31 | adding the signs now | the signs stay untested until pierwsza-podroz | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | human | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| https://github.com/mariusznazar/loop2/actions/runs/53046387842 | ordered by hand on GitHub, head `e953709be` | success: part (1) 8 min, part (2) 7 min, part (3) 10 min, part (4) 10 min, tests-manual | not the final gate |
| `node compare-runs.mjs --seeds 1-500 --workers 5` | author, build of `712072ec8`, this computer | 0; 109 500 runs, 0 differ; about 59 minutes | repeated on seeds 1–20 after the last code move, 4 380 runs, 0 differ |
| `node compare-runs.mjs --base .runs/base --change . --seeds 1-500 --workers 4` | orchestrator, merged head `c918c152e` against `396d8ab68`, this computer | 0; 109 500 runs, 0 differ; 39 minutes | — |
| final gate | CI on the request | the CI run on the request's last head; the cycle has no local time of it; its result stands in *Checks* of the request's description | — |
| `review_reminder.py origin/main` | orchestrator | 0; 214 merges since foundation-review/2026-11-13, reminder: yes; the backlog holds an open line of the review, so the description says nothing | — |

## Return step

- Foundation compared with code: the entries the change writes or changes, those the task names and those a search found, as `reports/author-return-report.md` lists them; corrected D-1166 and the part map
- Decisions written or changed: D-71, D-128, D-170, D-200, D-290, D-368, D-387, D-389, D-443, D-453, D-720, D-1010, D-1160, D-1166; no new number
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: at the camp
- Part-map changes: simulation
- Projected entries written whole or in part: D-1160, the term at the camp
- Rows of *Settlements to record* written: 1 D-170; 2 and 9 D-1166; 3 D-453; 4 D-200; 5 D-71; 6 D-1010; 7 D-290; 8 D-368

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/331, ready once the comparison gave 0 differences
- Description:
- Writes to the task's line in the backlog: the request link
- Working copies left: none
- Directories of earlier tasks kept:
  - porzadek-po-tuszach-zasady | task/porzadek-po-tuszach-zasady | the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: none
- Process remarks on the-way:
  - orchestrator: on the route without a plan, unread_material_check.py ends with exit 2 until cycle.md holds an empty table under ## Slices
  - orchestrator: a reviewer removed its working copy with git submodule deinit, which also dropped the submodule's entry from the config every worktree shares; the rules of working copies do not warn of it
  - reports/review-return-report.md: an entry that says „Restart” of a journey keeps the copy with its unsaved changes: not found (M1).
