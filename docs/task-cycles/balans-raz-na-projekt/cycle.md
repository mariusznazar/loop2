# Cycle record — loop2: mierzyć balans map raz, na końcu projektu, zamiast przy każdej zmianie

- Task source: the task's document in the author's backlog, accepted 2026-12-26 (frozen copy `task.md`)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, 03cca193d85759c23aee4541970af6eb86e33ea5
- Task branch: task/balans-raz-na-projekt
- Status: request open

## Two questions at start

- Trust boundary: no
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — rows 1-8 of *Settlements to record* and *Decisions in play* settle each entry and way; what is left is wording
- Reserved choice: none
- Execution route and reason: one author without a plan — instruction texts and four decisions that state one rule, held best by one agent
- Author: the-way-author, class `same` (claude-sonnet) because the change states one rule consistently across instructions, a guideline and four decisions; asked for sonnet (worked on claude-sonnet-5-6)
- Strongest class: session 38668dbb: asked opus, probe agent worked on claude-opus-5-6; fixed: opus (claude-opus-5-6)
- Plan: none on the one-author route
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: completion notification
- Whole-change review: the-way-stage on claude-opus-5-6; 03cca193..eff7702e, `FAIL eff7702e` (reports/review-whole-report.md), fix eff7702e..e18f5e01, `PASS e18f5e01` (reports/review-whole-fix-report.md); files: two skill copies 144/81 each, AGENTS.md 1/1, foundations/decisions.md 10/8, guidelines/coding-simulation-module.md 6/5
- Review rounds:
  - findings `reports/review-whole-findings.md`: whole change 03cca193..eff7702e, 2 Important and 3 Minor; fix eff7702e..e18f5e01 (reports/author-fix-report.md); review of the fix PASS (reports/review-whole-fix-report.md), 2 new Minor to the request's list
  - review `reports/review-return-report.md`, PASS: the return step, e18f5e01..580e5e33
- Weakest-point checks: author: "no place still asks to measure every map before merging a change of play"; search of tracked files; only the changed places (reports/author-report.md)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-27 09:30 | start | orchestrator | task read; step 4 script `remove_merged_worktrees.py --apply` not run: the requester forbids it until the day's advisor reports that the full measurement computing in an earlier task's directory has ended | | dispatch author |
| 2026-12-27 09:31 | author | the-way-author, claude-sonnet-5-6 | reports/author-handoff.md | reports/author-report.md | done, eff7702e; next: whole-change review |
| 2026-12-27 | model probe 1 | the-way-stage, claude-opus-5-6 | | | ready; strongest class fixed |
| 2026-12-27 | review-whole | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | FAIL eff7702e: 2 Important, 3 Minor; one fix |
| 2026-12-27 | fix | the-way-author resumed, claude-sonnet-5-6 | reports/author-fix-handoff.md, reports/review-whole-findings.md | reports/author-fix-report.md | done, ae8da2a8 e18f5e01 |
| 2026-12-27 | review-whole, fix | the-way-stage resumed, claude-opus-5-6 | reports/review-whole-findings.md, reports/author-fix-report.md | reports/review-whole-fix-report.md | PASS e18f5e01; 2 new Minor to the request's list |
| 2026-12-27 | return step | the-way-author resumed, claude-sonnet-5-6 | reports/author-return-handoff.md | reports/author-return-report.md | done, 580e5e33 |
| 2026-12-27 | review-return | the-way-stage, claude-opus-5-6 | reports/review-return-handoff.md | reports/review-return-report.md | PASS 580e5e33 |
| 2026-12-27 | request | orchestrator, claude-sonnet-5-6 | request.md | pull request 276 (draft) | record, CI wait, ready |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | | |
| change | 03cca193..580e5e33 | author | PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator and agents, 580e5e33, Windows | 0, 0 errors | |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewer, 580e5e33 | 0, 0 errors, 0 warnings | |
| `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill` | reviewer, e18f5e01 | 0, 3 tests | |
| `npm.cmd run --silent balance -- progression --full --maps forest --jobs 2 --out .runs/small-full.md` | orchestrator, 580e5e33 | 0, 257 s | |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | merges 159, threshold 60, reminder yes; an open line of the review stands in the backlog, so the request says nothing | |
| final gate: the CI run on the request's last head | CI | no local time; the result stands in *Checks* of the request's description | |

## Return step

- Foundation compared with code: D-427, D-429, D-438, D-448, D-449, D-488, D-980, D-981 and the part map of balance-tools, agent-workflow, simulation; one correction in D-449's Verification (580e5e33)
- Decisions written or changed: D-438, D-448, D-449, D-980
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 and 2 AGENTS.md and the balance skill; 3 guidelines/coding-simulation-module.md and the skill; 4, 6, 7 D-449; 5 and 8 the skill

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/276, draft until CI answers
- Description: `request.md` beside this record; `request_check.py` exit 0, `private_paths_check.py` exit 0, 1 run each
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept: not listed — the script that lists and removes them was not run, on the requester's instruction
- Corrections after the request opened: none
- Process remarks on the-way: none
