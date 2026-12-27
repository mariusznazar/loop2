# Cycle record — loop2: wygodniejsze pisanie programu

- Task source: the task's note in the author's backlog, updated 2026-12-27
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, 7f5d665880ca9d8818600aa72b07c5dc7f5e9719
- Task branch: task/wygodniejsze-pisanie-programu
- Status: request open

## Two questions at start

- Trust boundary: yes after the added point Q1 — `src/browser/sim/program-check.ts`; the review of the fix is told to check crafted input there. At the start: no — the change is to add edits of the program, data of the game and the view's editor; no file the part map names as a trust boundary has to change. Judged again from the changed files.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the nine rows of *Settlements to record* and the table of point 4 of *To do* settle where the copy stands, how it is named, what each condition suggests and in which rules, the action groups and the group names; what is left is how to write them in code.
- Reserved choice: none
- Execution route and reason: one author without a plan — four small features on the same editor and its data; one agent can hold them.
- Author: class `strongest` (the state of the suggestion through the editing of a rule has to be designed, and the foundation entries span many decisions), agent type `the-way-author`, model claude-opus-5-6 (asked for opus)
- Strongest class: session ad63e7a8: asked for opus, worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: none
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: fresh reviewer, claude-opus-5-6 (asked for opus); 7f5d6658..b99fa2c3, 64 files; FAIL b99fa2c3, `reports/review-whole-report.md`; no defect found in the running code, two sentences no test holds; checks each task item through them
- Review rounds:
  - review `reports/review-return-report.md`, PASS: the return step 0a71ef73..ed7ad687
  - findings `reports/review-whole-findings.md`: the whole change 7f5d6658..b99fa2c3, `reports/review-whole-report.md`, FAIL with 2 blocking (Important) and 1 Minor; fix b99fa2c3..0a71ef73 (87c5a165 findings, and 0a71ef73 the added point Q1), the Minor fixed with the blocking; review of the fix `reports/review-fix-report.md`, PASS, no blocking finding left
- Weakest-point checks: author: the suggestion only in a rule just added and ended by the player's pick, and the copy of a gone element refused; the built code broken six ways, each making its test file fail; `reports/author-report.md`

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-27 | step 4, directories | orchestrator | `python -B .the-way/task-cycle/remove_merged_worktrees.py --apply --target main` | exit 0 | removed `.runs/worktrees/znak-na-mapie` |
| 2026-12-27 | model probe 1 | `the-way-stage`, claude-opus-5-6 | none | answered `ready` | strongest class fixed |
| 2026-12-27 | author: whole change | `the-way-author`, asked for opus (marked: asked) | `reports/author-handoff.md` | `reports/author-report.md` | done with concerns, head b99fa2c3; clean tree, range non-empty |
| 2026-12-27 | review of the whole change | `the-way-stage`, asked for opus (marked: asked) | `reports/review-whole-handoff.md`, range 7f5d6658..b99fa2c3 | `reports/review-whole-report.md` | FAIL b99fa2c3: 2 Important, 1 Minor |
| 2026-12-27 | fix of the findings and the added point Q1 | the author resumed, claude-opus-5-6 | `reports/fix-handoff.md`, `reports/review-whole-findings.md` | `reports/fix-report.md` | done; 87c5a165 findings, 0a71ef73 added point; program-check.ts, a trust boundary, touched |
| 2026-12-27 | review of the fix | the whole-change reviewer resumed, claude-opus-5-6 | `reports/review-fix-handoff.md`, `reports/review-whole-findings.md`, b99fa2c3..0a71ef73 | `reports/review-fix-report.md` | PASS 0a71ef73, 0 blocking, 2 Minor (to the request's list); StrykerJS on program-check.ts stopped unfinished at 30 min, a check that did not run |
| 2026-12-27 | return step | the author resumed, claude-opus-5-6 | `reports/return-handoff.md` | `reports/return-report.md` | done; c76f3254 entries, ed7ad687 tests and comments |
| 2026-12-27 | review of the return step | `the-way-stage`, asked for opus (marked: asked) | `reports/review-return-handoff.md`, 0a71ef73..ed7ad687 | `reports/review-return-report.md` | PASS ed7ad687, 0 blocking, 4 Minor (to the request's list) |
| 2026-12-27 | reading of D-131, left unread by the whole-change review | the same reviewer, claude-opus-5-6 | message | `reports/review-d131-report.md` | PASS ed7ad687, no finding; the gap is closed |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Added after the start by the day advisor session („doradca dnia”) in the human's name, not confirmed by the human, 2026-12-27: fix in the same request, if the fix is small, the older error by which no edit of a map run's program copy is saved while a rule names a resource the map lacks | Accepted: a test that fails today first; the edit saves and the rule stays unchanged; its own commit, inside the one fix round and its review; no change of a game rule, of the saved game or outside the editor, else only described in the request; the request says the point came from outside the task document and who asked | the message; `reports/author-report.md`, "An error outside the task's scope" | leaving it for a later task | a wider change of the program check, a trust boundary, than the request needs | the fix after the whole-change review |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | — | — |
| code, foundation, tests | 7f5d6658..b99fa2c3 | author | |
| author report | `reports/author-report.md` | author | — |
| code, foundation, tests | b99fa2c3..ed7ad687 | author | PASS 0a71ef73 (fix), PASS ed7ad687 (return step) |
| reports of the fix, return step and reviews | `reports/fix-report.md`, `reports/return-report.md`, `reports/review-whole-report.md`, `reports/review-fix-report.md`, `reports/review-return-report.md`, `reports/review-d131-report.md` | author, reviewers | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `npm ci` through the shared queue | orchestrator, 7f5d6658, Windows | 0 | none |
| StrykerJS on the changed functions of `src/browser/sim/program-check.ts` (`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate ...`) | reviewer of the fix, 0a71ef73, Windows | stopped unfinished at the 30-minute limit, no result | did not run |
| StrykerJS on the changed code of `numbered-group.ts`, `programs.ts`, `understanding.ts` | whole-change reviewer, b99fa2c3, Windows | exit 0, 31 of 31 killed, 15 min 58 s | none |
| Final gate | orchestrator | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in *Checks* of the request's description, not in this copy | — |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator, ed7ad687 | `reminder: yes` (162 merges, threshold 60); the backlog holds an open line of the review, so no reminder in the request | none |
| `git fetch` before the request | orchestrator | origin/main still 7f5d6658; nothing to merge | none |

## Return step

- Foundation compared with code: every entry the change writes or alters, those the task names, those of the search by the added names, and the part map of browser-view and simulation; D-987 and D-988 corrected (`reports/return-report.md`)
- Decisions written or changed: D-987, D-988, D-989, D-990, D-288, D-290, D-306, D-91, D-547, D-167, D-123, D-124, D-296, D-169 (rationale)
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-288, 2 D-987, 3 D-988, 4 D-989, 5 `src/browser/sim/data/conditions.ts`, 6 D-306, 7 D-290, 8 D-91, 9 D-547

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/279, draft
- Description: `request.md`; form check `request_check.py` exit 0 and private-path check exit 0, one run each before opening
- Writes to the task's line in the backlog: none yet
- Working copies left: `none`
- Directories of earlier tasks kept:
  - testy-karty-i-python · task/testy-karty-i-python · uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base · detached · a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/author-report.md: `package.json` and the guidelines did not show how to run one Python test file on its own; `python -m unittest discover -s <directory> -p <file>` works.
  - reports/author-report.md: The play skill names „Pomiń samouczek” for the tutorial, while its first step on Siedziba has „Pomiń”; until it is closed, links of the menu take no click, which looks like a broken menu.
  - reports/return-report.md: no entry stated that an edit of the copy is refused for a resource the map lacks, before D-990.
  - reports/review-fix-report.md: I searched the foundation, the guidelines, the skills and the code for a place that still says an edit is refused for a resource the map lacks: none.
  - reports/review-return-report.md: the handoff names no guideline file, so I chose the two above.
  - reports/review-whole-report.md: The old values („Żywność i walka”, `foodAndCombat`, "six groups" of the pick, the group name „Program” as the name of a first group) were searched in every tracked file outside `.the-way`: no hits left.
