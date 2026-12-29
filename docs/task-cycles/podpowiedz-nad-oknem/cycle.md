# Cycle record — loop2: the tutorial hint closes by itself, without the window under it, and three small fixes

- Task source: the task's note in the author's backlog (dated 2026-12-30)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `9614d4fdd5249fff1970fb3b9b08330b78cdff22`
- Target branch and base: main at 438d77006b45b9772dfb68032dd9ed23ab12b7b2
- Task branch: task/podpowiedz-nad-oknem
- Status: request open

## Two questions at start

- Trust boundary: no
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task sets the behaviour and asks for one fix in a common place; how to share it is a choice of making it; the order of Escape is settled by D-529.
- Reserved choice: none
- Execution route and reason: one author without a plan — a small change that fits one agent.
- Author: the-way-author, class `same` (sonnet): the change spans two parts (browser-view, simulation) and three shared listeners of the screen.
- Strongest class: probe 1 asked for opus, worked on claude-opus-5-6; fixed: opus (claude-opus-5-6).
- Plan: none on the one-author route
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on the strongest class, not the author; range 438d77006..4b11f1d86; `PASS 4b11f1d86699b9cf28361c5b3ce934159674c566`; reports/review-whole-report.md; changed files with line counts in reports/author-report.md.
- Review rounds:
  - findings `reports/review-whole-findings.md`: the Minor finding of the whole-change review, fixed alone in a61a851f5; review of the fix PASS 3adc5546b, one new Minor to the request's list.
- Weakest-point checks: author — in a real browser „Rozumiem” leaves the large map window; held (reports/author-report.md, Own-work check).

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 00:14 | start | orchestrator | task.md | — | removal of merged worktrees: `python -B .the-way/task-cycle/remove_merged_worktrees.py --apply --target main`, exit 0; branch and worktree made |
| 00:15 | model probe 1 | the-way-stage, claude-opus-5-6 | — | answer: ready | opus fixed as the strongest class |
| 00:15 | author | the-way-author, claude-sonnet-5-6 | reports/author-handoff.md, task-cycle/change/SKILL.md | reports/author-report.md | commits 33b3cd5fd, d2b720ebe, 7bcf18166, 4b11f1d86; returned `questions` on cooksAt, resumed, then done |
| 00:45 | review of the whole change | the-way-stage, claude-opus-5-6 | reports/review-whole-handoff.md, task-cycle/review/SKILL.md | reports/review-whole-report.md | dispatched |
| 00:52 | fix of the Minor finding and return step | the-way-author, claude-sonnet-5-6 (resumed) | reports/review-whole-findings.md, reports/return-handoff.md | reports/author-report.md | dispatched |
| 00:56 | review of the fix and of the return step | the-way-stage (resumed reviewer) | reports/review-whole-findings.md, reports/author-report.md | reports/review-fix-report.md | fix a61a851f5, return step 3adc5546b; dispatched |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C1 | what of a hint counts (author) | a press anywhere on a step or window | reports/author-report.md, Choices | buttons only | a press on the text closes the window; one line | author, reviewer |
| C2 | how to share the rule (author) | one predicate by the hint's two classes | reports/author-report.md, Choices | the hint stopping the click | other listeners lose it | author, reviewer |
| Q1 | author: no test can fail at the use of cooksAt in waited-things.ts (it refuses nothing) | a direct test of the function; waited-things.ts unchanged; asked the delegate Pętla /doradca-dnia, answer a | the task's criterion "Test `cooksAt` pada, gdy funkcja zawsze zwraca prawdę"; reports/author-report.md | removing the redundant condition — a parallel cycle changes that function | the dead condition and its comment stay until a later tidy | author, reviewer |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | orchestrator | — |
| code, tests, D-1130 | 438d77006..3adc5546b | author | PASS |
| author report | reports/author-report.md | author | — |
| review reports | reports/review-whole-report.md, reports/review-fix-report.md | reviewer | PASS, PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| named tests, build, foundation and instruction checks, browser walk (reports/author-report.md, Checks) | author, 33b3cd5fd to 3adc5546b, local | 0 | full gate and whole directories not run |
| reports/review-whole-report.md, Checks run | reviewer, 4b11f1d86 | 0; broken guards failed their tests | npm test, ESLint, Prettier, other quality tests |
| reports/review-fix-report.md, Checks run | reviewer, 3adc5546b | 0 | npm test |
| final gate | CI on the request's last head; the cycle has no local time of it; its result stands in Checks of the request's description and not in the copy | — | — |
| `remarks_check.py --apply` on the original; `private_paths_check.py`, `image_files_check.py`, `remarks_check.py` on the copy | orchestrator | 0, 0, 0, 0 (private paths run twice: 25 listed, then cleaned) | — |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | 188 merges, reminder: yes; the backlog holds an open line of the review, so no reminder | — |

## Return step

- Foundation compared with code: D-1130 and the entries it narrows; matches. Header of tutorial-step-reach.test.mjs corrected (3adc5546b).
- Decisions written or changed: D-1130
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: none

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/305, draft until CI
- Description: `request.md`; form check exit 0 (1 run); private paths check exit 0 (1 run)
- Writes to the task's line in the backlog: request link
- Working copies left: `none`
- Directories of earlier tasks kept:
  - pierwsza-mapa-kucharza | task/pierwsza-mapa-kucharza | commits not on origin; the branch has no merge git can see on origin/main: not merged, merged by squash or rebase, or its request open or closed
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way: `none`
