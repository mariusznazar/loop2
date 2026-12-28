# Cycle record — loop2: scena pokazuje tylko to, co leży na kafelku postaci

- Task source: the task's note in the author's backlog (created 2026-12-28, Status: ready for cycle); frozen copy `task.md`
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, e3bcef95774a12db03308b86aac9283b74fcfbce
- Task branch: task/scena-kafelek
- Status: request open

## Two questions at start

- Trust boundary: no — the change is in the scene's view modules and the scene's data; none of them is a file a part names as a boundary
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task's To do, Acceptance criteria and the three settlements state what the scene shows, when, how long, and every case that is immediate; how to draw the fade is a choice of how to make it
- Reserved choice: none
- Execution route and reason: one author without a plan — one behaviour in one part (browser-view) with its decision entry
- Author: asked for class strongest (model opus) — the change needs design: a fade that can be interrupted, frozen by the pause, skipped in listed cases, with a shadow switching halfway
- Strongest class: probe 1: asked opus, worked on claude-opus-5-6; fixed: opus
- Plan: none
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: the-way-stage (opus), e3bcef95..7fd82ab5, FAIL 7fd82ab5 `reports/review-whole-report.md`, then PASS fe9ec1de of the fix; 21 files +602 -74, the fix +36 in one test file
- Review rounds:
  - findings `reports/review-whole-findings.md`: review of the whole change, range e3bcef95..7fd82ab5, `reports/review-whole-report.md`, one Important finding (no test for the campfire and furnace of D-1012); fix 7fd82ab5..fe9ec1de; `reports/review-fix-report.md` PASS, nothing remaining
- Weakest-point checks:

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 20:05 | start | orchestrator | task read, worktree made; remove_merged_worktrees --apply --target main, exit 0 | — | four directories kept for a human |
| 20:10 | model probe 1 | the-way-stage, claude-opus-5-6 | — | — | opus fixed |
| 20:11 | author | the-way-author, asked for opus | reports/author-handoff.md, make-change | reports/author-report.md | dispatched |
| 20:54 | author returned | claude-opus-5-6 | — | reports/author-report.md, 7fd82ab5 | done; mechanical check passed |
| 20:54 | review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | dispatched |
| 21:10 | review returned | claude opus | — | reports/review-whole-report.md | FAIL: 1 Important, no Minor; one fix follows |
| 21:10 | fix | the-way-author resumed, opus | reports/author-fix-handoff.md, reports/review-whole-findings.md | reports/author-fix-report.md | dispatched |
| 21:12 | fix returned | claude opus | — | reports/author-fix-report.md, fe9ec1de | done |
| 21:12 | review of the fix | same reviewer resumed, opus | reports/review-whole-findings.md, reports/author-fix-report.md | reports/review-fix-report.md | dispatched |
| 21:16 | review of the fix returned | claude opus | — | reports/review-fix-report.md | PASS fe9ec1de |
| 21:16 | return step | the-way-author resumed, opus | reports/author-return-handoff.md | reports/author-return-report.md | dispatched |
| 21:18 | return step returned | claude opus | — | reports/author-return-report.md, 6fb865df | done; D-1012 corrected |
| 21:18 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md | reports/review-return-report.md | dispatched |
| 21:20 | review of the return step returned | claude opus | — | reports/review-return-report.md | PASS 6fb865df; origin/main unchanged since the base, no merge |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C1 | How are tests run beside two other sessions? (the start arguments) | tests in 2 processes, at least 5 GB free before tests and builds, big runs through the shared heavy queue in the background, no full gate locally, CI is the gate | arguments of the entry point | 6 processes at 10 GB, which the same arguments override | slower run | author, reviewer |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | orchestrator | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| final gate | CI on the request's last head; no local time of it; result stands in *Checks* of the request's description | — | — |

## Return step

- Foundation compared with code: D-316, D-1012 and the decisions the task names and a search found; D-1012 and two comments corrected (`reports/author-return-report.md`); review PASS
- Decisions written or changed: D-316, D-1012
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-316; 2 D-1012; 3 D-1012

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/285, draft
- Description: `request.md` beside this record; form check exit 0, private paths check exit 0, 1 run each
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - kucharz | task/kucharz | commits not on origin; the branch has no merge git can see on origin/main
  - rzeczy-z-pieca | task/rzeczy-z-pieca | uncommitted changes; commits not on origin; no merge git can see on origin/main
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Process remarks on the-way:
  - reports/review-whole-report.md: a search of `src`, `tests`, `.claude/skills` and `README.md` for a sentence that still says every resource of the map stands in the scene found none; it was by a few wordings, so another wording could have been missed. A search of the scene's tests for a campfire or a furnace that comes or goes between two readings found none.
