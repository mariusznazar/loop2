# Cycle record — loop2: narzędzie psujące kod sprawdza tylko zmienione reguły gry, raz na PR i do 15 minut

- Task source: the task's note in the author's backlog, approved 2026-12-29 (with point 5 added the same day)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, `aa9dd939f637ae0971ecff8e305572c20b257370`
- Task branch: task/zasada-psucia-kodu
- Status: request open

## Two questions at start

- Trust boundary: no
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task gives the rule in four points, the departure to record, the command to give and the four tests; how to make the command is a choice of making, not of design.
- Reserved choice: none
- Execution route and reason: one author without a plan — one decision, one guideline section, one README paragraph and four tests fit one agent.
- Author: class `same` (not `cheaper`): the change rewrites a binding rule across the foundation, guidelines and README and adds tests that must hold exact places of the code. Model asked for: sonnet, worked on claude-sonnet-5-6.
- Strongest class: one session; probe asked for opus, the probe's agent worked on claude-opus-5-6; fixed: opus
- Plan: none
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on claude-opus-5-6, not the author; range aa9dd939f..3aea79d59, PASS 3aea79d59, reports/review-whole-report.md; 7 files, 126 added, 29 removed; every task item covered; a later reading of all decision headings, PASS 8a700b9c5, reports/review-whole-index-report.md
- Review rounds:
  - findings `reports/review-whole-findings.md`: one Minor finding of the whole-change review within the task, fixed alone in 8538673b7; review of the fix PASS 8538673b7, reports/review-fix-report.md
  - review `reports/review-return-report.md`, PASS: the return step, range 8538673b7..8a700b9c5
- Weakest-point checks: author: task point 5.4, the judging test; line broken and the test run; the first version passed on broken code and was rewritten (reports/author-report.md)

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 1 | setup | orchestrator | remove_merged_worktrees.py --apply --target main, exit 0 | — | removed two directories of merged tasks |
| 2 | author dispatch | the-way-author, claude-sonnet-5-6 | reports/author-handoff.md, make-change, task.md | [reports/author-report.md](reports/author-report.md) | done with concerns, 3aea79d59 |
| 3 | model probe 1 | the-way-stage, claude-opus-5-6 | ready | — | opus fixed |
| 4 | whole-change review | the-way-stage, claude-opus-5-6 | [reports/review-whole-handoff.md](reports/review-whole-handoff.md) | [reports/review-whole-report.md](reports/review-whole-report.md) | PASS, one Minor |
| 5 | fix of the Minor | the author resumed, claude-sonnet-5-6 | [reports/review-whole-findings.md](reports/review-whole-findings.md) | [reports/fix-author-report.md](reports/fix-author-report.md) | done, 8538673b7 |
| 6 | review of the fix | the reviewer resumed, claude-opus-5-6 | reports/review-whole-findings.md, reports/fix-author-report.md | [reports/review-fix-report.md](reports/review-fix-report.md) | PASS |
| 7 | return step | the author resumed, claude-sonnet-5-6 | task-cycle/skill/return_step.md | [reports/return-author-report.md](reports/return-author-report.md) | done, 8a700b9c5 |
| 8 | review of the return step | the-way-stage, claude-opus-5-6 | [reports/review-return-handoff.md](reports/review-return-handoff.md) | [reports/review-return-report.md](reports/review-return-report.md) | PASS |
| 9 | decision headings | the reviewer resumed, claude-opus-5-6 | message | [reports/review-whole-index-report.md](reports/review-whole-index-report.md) | PASS, gap closed |
| 10 | request | orchestrator | request.md | https://github.com/mariusznazar/loop2/pull/292 | draft opened; record next |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Does "moved or weakened tests widen the ranges" stay (old D-94, not in the four points)? | Removed; the request names the effect | the day's advisor, to whom the human directed the cycle's questions (the advisor's decision, not the human's) | keeping it: more runs | a weakened test passes unless review catches it | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | human, advisor | — |
| tests | eddbcab6d, 8538673b7 | author | PASS |
| docs and foundation | 3aea79d59, 8a700b9c5 | author | PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| focused tests, checks and the mutation tool on the four gaps | author and reviewers, 3aea79d59..8a700b9c5, the author's computer | exit 0, commands in reports/ | one wrongly called run of three quality tests (import error), passed by discovery |
| final gate | CI run on the request's last head | no local time; result in Checks of the request's description | full gate not run locally |
| review_reminder.py origin/main | orchestrator | exit 0; reminder: yes; an open line of the review stands in the backlog, so the request says nothing | none |

## Return step

- Foundation compared with code: D-94, stryker-test-file-limit and the part map; D-94's unchecked part and three `decision:` lines corrected
- Decisions written or changed: D-94
- Invariants written or changed: none
- Environment facts: stryker-test-file-limit
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: none

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/292, draft
- Description: request.md beside this record; form check exit 0, one run; private paths check exit 0, one run
- Writes to the task's line in the backlog: none yet
- Corrections after the request opened: none

## Directories of earlier tasks kept

- potrawy-kucharza | task/potrawy-kucharza | uncommitted changes, commits not on origin, not merged
- testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
- base | detached | a base copy named for no task, which goes only with the directory that holds it

## Working copies left

- none

- Process remarks on the-way:
  - reports/author-report.md: Unclear: task point 1.1 ("before moving such code") against 1.3 ("once a request, at the review of the whole change") — see the first choice.
  - reports/author-report.md: Unclear: D-73 "bez zmiany" against its "only the departures of" list — see concern 1.
