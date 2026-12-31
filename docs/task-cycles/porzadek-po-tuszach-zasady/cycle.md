# Cycle record — loop2: porządek po tuszach — zasady tuszy, tury obrony i przepisu w jednym miejscu

- Task source: the task's note in the author's backlog, accepted 2026-12-31
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main, 9f21e54c9
- Task branch: task/porzadek-po-tuszach-zasady
- Status: request open

## Two questions at start

- Trust boundary: no
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task names each of the four rules and where it is to stand or by what; names of functions and files are choices of how to make it.
- Reserved choice: none
- Execution route and reason: one author without a plan — four moves of one behaviour-preserving rebuild that one agent can hold.
- Author: the-way-author, class `same`, claude-sonnet-5-6: the change crosses simulation and browser-view and about ten files with behaviour to keep identical. Resumed for the fix and the return step.
- Strongest class: session 1 — asked for opus, the probe's agent worked on claude-opus-5-6; model fixed: opus.
- Plan: none
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: the-way-stage, claude-opus-5-6; range 9f21e54c9..7235ea965; `PASS 7235ea965ba9de749d1612d6f955c4c81f43ece8`, reports/review-whole-report.md; 14 files over the whole branch, 237 lines added and 141 removed (with the fix); every task item covered (the report, "The task, item by item"); no settlement row and no projected entry.
- Review rounds:
  - findings `reports/review-whole-findings.md`: one Minor finding of the whole-change review within the task, no blocking one; fix 7235ea965..aab43fa5c (a test only), reviewed by the same reviewer in reports/review-fix-report.md, PASS.
- Weakest-point checks: the author — "the game plays the same": `sweep` of the 74 reference programs, seeds 1-500, before and after, identical (reports/author-report.md). The fix — the new test fails for the break the finding names (reports/author-fix-report.md).

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-31 20:10 | start | orchestrator, claude-sonnet-5-6 | — | — | `python -B task-cycle/remove_merged_worktrees.py --apply --target main`, exit 0 |
| 2026-12-31 20:14 | model probe 1 | the-way-stage, claude-opus-5-6 | — | — | ready |
| 2026-12-31 20:15 | author | the-way-author, claude-sonnet-5-6 | reports/author-handoff.md, make-change, task.md, base 9f21e54c9 | reports/author-report.md | done: dd9c51109, 7235ea965; clean worktree |
| 2026-12-31 | author report read | orchestrator | — | reports/author-report.md | unread material, reports/author-report.md: glossary entries; bears on nothing, since the change introduces no term. testing.md and two browser-view guideline files were read whole after the commits |
| 2026-12-31 21:23 | review of the whole change | the-way-stage, claude-opus-5-6 | reports/review-whole-handoff.md, review-change, 9f21e54c9..7235ea965 | reports/review-whole-report.md | PASS 7235ea965, one Minor within the task; the handoff file was written just after the dispatch and the reviewer was told so |
| 2026-12-31 | unread material of the review | orchestrator | — | reports/review-whole-report.md | unread material, reports/review-whole-report.md: styleguide-browser-view.md and decisions read by index; bears on nothing, since no user interface changes and the entries bearing on the change were read in the index |
| 2026-12-31 21:44 | fix of the Minor finding | the-way-author resumed, claude-sonnet-5-6 | reports/author-fix-handoff.md, reports/review-whole-findings.md, from 7235ea965 | reports/author-fix-report.md | done: aab43fa5c |
| 2026-12-31 21:47 | review of the fix | the-way-stage resumed, claude-opus-5-6 | 7235ea965..aab43fa5c | reports/review-fix-report.md | PASS aab43fa5c |
| 2026-12-31 21:49 | return step | the-way-author resumed, claude-sonnet-5-6 | reports/author-return-handoff.md | reports/author-return-report.md | done, nothing to write; the report was sent back once for two missing sections |
| 2026-12-31 | unread material of the return step | orchestrator | — | reports/author-return-report.md | unread material, reports/author-return-report.md: binding sentences of the named decisions, the part map, element skills, comments file by file; bears on nothing, since the step changes nothing, the author and the reviewer read what binds the change and no entry was written |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| 1 | Where does the fact "a creature of the map leaves this thing" live? (author) | a small file `map-loot.ts` | reports/author-report.md, Choices | export from `dressing.ts`; keep in `rule-faults.ts` | one small file to merge back | author |
| 2 | How is the defence turn made one function? (author) | `firstDefenceTurn` takes the repertoire and cuts the program itself | reports/author-report.md, Choices | a second wrapper beside it | a rename | author |
| 3 | Where does the list of faults in sight at once stand? (author) | `inSightAtOnce` in `rule-faults.ts` | reports/author-report.md, Choices | in `fault-marks.ts` | a move | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | the task's author | — |
| tests added before the move | dd9c51109 | author | PASS |
| the rebuild | 7235ea965 | author | PASS |
| fix of the Minor finding | aab43fa5c | author | PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| focused tests of the change (reports/author-report.md, Checks) | author, 7235ea965, this computer | 0, 391 and 157 pass | whole `npm test` and gate: CI |
| `node balance/cli.mjs sweep …` for the 74 reference programs, seeds 1-500 (the author's script in the report), before and after | author, dd9c51109 and 7235ea965, this computer, one thread | 0, 74 identical; before side about 13 min, after side about 22 min | none |
| focused tests, typecheck, size test, foundation check, instruction-file check, mutation run | reviewer, 7235ea965 | 0; 271 tests pass; 109 of 119 mutants killed | the `sweep` was not repeated |
| `tests/sim/rule-signs.test.mjs`, foundation check, prettier, eslint | reviewer, aab43fa5c | 0 | none |
| final gate | CI run on the request's last head | the cycle has no local time of it; its result stands in *Checks* of the request's description | — |

## Return step

- Foundation compared with code: D-480, D-1315, D-1263, D-1006, D-135, D-1040, D-309, and the texts outside `src` and `tests` that name the moved functions: nothing to correct.
- Decisions written or changed: none
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: none

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/330, draft
- Description: `request.md` beside this record; `request_check.py` exit 0, one run
- Writes to the task's line in the backlog: request link
- Working copies left: `none`
- Directories of earlier tasks kept:
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/author-return-report.md: A search of `foundations/part_map.md` for a heading of the part `simulation` returned nothing; the heading's form was not looked up.
