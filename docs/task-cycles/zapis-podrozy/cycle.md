# Cycle record — loop2: zapis podróży — trwająca podróż przechodzi przez zapis i wczytanie gry

- Task source: the task's note in the author's backlog, ready for cycle, read 2027-01-01
- Task relation: plan item: plan_projektu_7_loop2.md — zapis-podrozy
- Product repository: mariusznazar/loop2
- Process pin: `05c7b2724b8d246d007518ad38d3e955c977fef8`
- Target branch and base: main at `cf8c8a40588a9005c7d638a3730ad39ce14ec28f`
- Task branch: task/zapis-podrozy
- Status: request open

## Two questions at start

- Trust boundary: yes — the boundary of the part `simulation` (files from outside: the saved game); the change reads a journey from a saved document in `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; every code review checks crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task settles the behaviour, and rows 1–8 of its settlements settle their entries; the form of the saved journey is bounded by the entries already in the log (D-1168, D-213, D-386) and by `guidelines/coding-saved-game.md`, so it is a choice of how to make it, left to the author
- Reserved choice: none
- Execution route and reason: one author without a plan — one kind of state (the journey) through the save, its load, the carrying and the reset, mostly in one part; an agent of the strongest class can hold it; a plan of slices remains if the author returns it as too large
- Author: the-way-author, class strongest (the saved form of the journey, its strict check and the reader of a damaged journey need design), model asked for opus, worked on claude-opus-5-6; resumed for the fix of the Minor findings and for the return step
- Strongest class: session af9f7770: asked opus, probe worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: none on the one-author route
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: the-way-stage on claude-opus-5-6, not the author; `cf8c8a405..46272d243`, PASS, `reports/review-whole-report.md`, 51 files, 5008 added and 479 removed lines; no blocking finding, 6 Minor in scope
- Review rounds:
  - findings `reports/review-whole-findings.md`: the six Minor findings of the whole change, fix `46272d243..afe01c778`, review of the fix `reports/review-fix-report.md`, PASS
  - review `reports/review-return-report.md`, PASS: the return step, `afe01c778..8a11e9372`
- Weakest-point checks: author: that an ended journey gives nothing twice, by the tests of load, carrying and reset and by code broken on purpose; it held and showed a weak test of the pause, corrected (`reports/author-report.md`)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2027-01-01 | start | orchestrator, claude-sonnet-5-6 | task.md, base cf8c8a405 | `remove_merged_worktrees.py --apply --target main`, exit 0 | worktree and branch made; `npm ci` through the shared queue (the first try failed to open its log file and installed nothing) |
| 2027-01-01 | model probe 1 | the-way-stage, asked for opus, worked on claude-opus-5-6 | none | answered ready | strongest class fixed |
| 2027-01-01 | author | the-way-author, asked for opus | `reports/author-handoff.md` | `reports/author-report.md` | dispatched |
| 2027-01-01 | author returned | the-way-author | — | `reports/author-report.md`, commits `ad61ba0f7`..`46272d243` | done. unread material, reports/author-report.md: parts of the styleguide; carried to reports/review-whole-handoff.md |
| 2027-01-01 | tests ordered by the author | the-way-author | head `46272d243` | https://github.com/mariusznazar/loop2/actions/runs/53068451553 | success |
| 2027-01-01 | review of the whole change | the-way-stage, asked for claude-opus-5-6 | `reports/review-whole-handoff.md`, range `cf8c8a405..46272d243` | `reports/review-whole-report.md` | dispatched |
| 2027-01-01 | review returned | the-way-stage | — | `reports/review-whole-report.md` | PASS `46272d243`, 6 Minor in scope, 2 out of scope. unread material, reports/review-whole-report.md: some decisions of its own selection and parts of the styleguide and of coding-browser-module; bears on nothing, since the views of the change are text lines and what passes the state to them, with no new control or layout, and the reviewer names the decisions it did not open as bearing on nothing it judged |
| 2027-01-01 | fix of the Minor findings | the-way-author, resumed | `reports/author-fix-handoff.md`, findings `reports/review-whole-findings.md` | `reports/author-fix-report.md` | dispatched |
| 2027-01-01 | fix returned | the-way-author | — | `reports/author-fix-report.md`, commit `afe01c778` | done |
| 2027-01-01 | review of the fix | the-way-stage, the reviewer resumed | `reports/review-fix-handoff.md`, findings `reports/review-whole-findings.md`, range `46272d243..afe01c778` | `reports/review-fix-report.md` | dispatched |
| 2027-01-01 | review of the fix returned | the-way-stage | — | `reports/review-fix-report.md` | PASS `afe01c778`, all six fixed |
| 2027-01-01 | return step | the-way-author, resumed | `reports/author-return-handoff.md` | `reports/author-return-report.md` | dispatched |
| 2027-01-01 | return step returned | the-way-author | — | `reports/author-return-report.md`, commit `8a11e9372` | done; the glossary term *copy* corrected |
| 2027-01-01 | review of the return step | the-way-stage, asked for claude-opus-5-6 | `reports/review-return-handoff.md`, range `afe01c778..8a11e9372` | `reports/review-return-report.md` | dispatched |
| 2027-01-01 | review of the return step returned | the-way-stage | — | `reports/review-return-report.md` | PASS `8a11e9372`, 1 Minor in scope (a clause older than the change, not fixed). unread material, reports/review-return-report.md: D-208, D-212, D-213 and the invariants not read whole; bears on nothing, since the range changes one glossary line that none of them states |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | In which form are revealed tiles saved (author) | as steps from the tile before | worst save 57 954 bytes with absolute places, over 57 344 | absolute places | a saved world is harder to read | `ad61ba0f7` |
| Q2 | Which outing keeps a character claimed by several in a damaged save (author) | the loop first, then the map run, then the journey | the order between loop and run before | the journey first | the journey is the one named as lost | `ad61ba0f7` |
| Q3 | A row of missing pieces that are all zero (author) | refused | the game never writes one | load it | a crafted save goes to the reader instead of loading | `ad61ba0f7` |
| Q4 | Seed, furnace and people to feed of a journey (author) | the seed equals its world's, the two are empty | no journey has them yet | not checked | a later task that gives one must lift the check | `ad61ba0f7` |
| Q5 | A sentence of rows 5 and 6 does not fit D-96 or D-402 (author) | new decisions D-1450 and D-1451 | both entries stand at the limit of words | rewording the old entries | two more entries to keep | `ad61ba0f7` |

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | — | ready for cycle |
| code, tests, foundation | `ad61ba0f7`, `5efdc8d90`, `46272d243` | the-way-author | PASS of the whole change |
| fix of the Minor findings | `afe01c778` | the-way-author | PASS |
| return step | `8a11e9372` | the-way-author | PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| tests ordered by the author | head `ad61ba0f7`, GitHub | https://github.com/mariusznazar/loop2/actions/runs/53065336314: failure, `createProgramsEntry` a line over the size limit | corrected in `5efdc8d90` |
| tests ordered by the author | head `5efdc8d90`, GitHub | https://github.com/mariusznazar/loop2/actions/runs/53068222308: cancelled by the author, a newer commit replaced it | not a result |
| tests ordered by the author | head `46272d243`, GitHub | https://github.com/mariusznazar/loop2/actions/runs/53068451553: success, about 11 minutes | — |
| `stryker.js run --concurrency 2` on the changed statements, five test files | reviewer of the whole change, `46272d243`, this computer | stopped unfinished after 14.5 minutes, no result table | mutation testing did not complete; 31 breaks by hand stand beside it |
| final gate | the CI run on the request's last head; the cycle has no local time of it and its result stands in *Checks* of the request's description | — | — |
| `review_reminder.py origin/main` | orchestrator | 0: 215 merges since `foundation-review/2026-11-13`, threshold 60, reminder yes; an open line of the review stands in the backlog, so the description says nothing | — |

- Foundation compared with code: D-169, D-208, D-212, D-213, D-546, D-1010, D-1450, D-1451, the invariants save-version, saved-game-reader, death-settled-once, trip-run-end and previous-save-slot, the glossary terms of the area and the part map of simulation and browser-view; the glossary term copy no longer matched and was corrected (`reports/author-return-report.md`)
- Decisions written or changed: D-169, D-208, D-212, D-213, D-546, D-1010 changed; D-1450, D-1451 new
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: copy
- Part-map changes: none
- Projected entries written whole or in part: none; both stay with plan task 9
- Rows of *Settlements to record* written: 1 D-212, 2 D-169, 3 D-546, 4 D-208, 5 D-1450, 6 D-1451, 7 D-1010, 8 D-546

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/332, draft until the CI run ends
- Description: `request.md`; `request_check.py` exit 0 and `private_paths_check.py` exit 0, one run each before the request opened
- Writes to the task's line in the backlog: the request link, added after the request opened
- Working copies left: none
- Directories of earlier tasks kept:
  - mapa-z-miesem, branch task/mapa-z-miesem: commits not on origin; its branch is not merged (another session works on it)
  - testy-karty-i-python, branch task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/review-return-report.md: the handoff gives the entry the step corrects by no name; I took it from the diff.
  - reports/review-whole-report.md: I searched `src`, `foundations`, `guidelines`, `tests` and `.claude` for places that still say a journey stays out of the save or that version 49 is the current one, and found none beyond the findings above.
