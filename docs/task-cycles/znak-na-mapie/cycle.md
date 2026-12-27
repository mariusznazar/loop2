# Cycle record — loop2: znak na mapie, na której czeka niespotkana postać

- Task source: the task's note in the author's backlog, vault commit 4538cda1 (2026-12-27)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, 0e9d3ced
- Task branch: task/znak-na-mapie
- Status: request open

## Two questions at start

- Trust boundary: yes — files from outside: the part map names `assets/icons/**`, `assets/sprites/**` and `assets/sprite-variants/**` of browser-view, and the change adds and removes files there; every code review is told so.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task's answers 1–7 and its *To do* settle look, place, behaviour and icons; the pose at the hit frame (item 6) changes only if the chosen drawing leaves the tip hard to see, which is a judgment of execution, not a design choice; the four rows of *Settlements to record* settle the foundation entries.
- Reserved choice: none
- Execution route and reason: one author without a plan — one screen part with its map page, four icon files, one drawing swap and four settled entries; one agent can hold it.
- Author: the-way-author, class `same` (asked for sonnet, worked on claude-sonnet-5-6), resumed for the fix, the fix past the limit, the return step and its fix; the class is `same` since the change spans browser-view, the drawings, the icons and the foundation, with visual work to judge.
- Strongest class: asked for opus (the model the human named), the probe's agent worked on claude-opus-5-6; fixed: claude-opus-5-6
- Plan: none
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: a fresh the-way-stage on claude-opus-5-6, range 0e9d3ced..0040daa6 (53 files), `FAIL 0040daa62adaff429679e84c5208f99d011f70af`, reports/review-whole-report.md; 2 Important, 5 Minor, 1 out of scope
- Review rounds:
  - findings `reports/review-whole-findings.md`: the findings of the review of the whole change (I1, I2 blocking, M1-M5 Minor within the task), fixed by 83e3fc5a with the attempt of Q4 in 87b85348; its review reports/review-fix-report.md found F1 (blocking); one more fix bc1af3da past the limit by the exception of Q6, passed; F2 Minor corrected in the return step
  - findings `reports/review-return-findings.md`: the review of the return step (bc1af3da..3de1610f) FAIL with F1, F2 blocking, F3 Minor, fixed by 4fb6f380; its review PASS with F3, F4 Minor, in the request
- Weakest-point checks: the author's own-work check, reports/author-report.md

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-27 16:10 | start | orchestrator (claude-sonnet-5-6) | the-way-implement-task; remove_merged_worktrees.py --apply --target main, exit 0 | — | removed directory of brakujace-warunki-regul; worktree and branch created from origin/main 0e9d3ced |
| 2026-12-27 16:20 | make-change | the-way-author (asked for sonnet, worked on claude-sonnet-5-6) | reports/author-handoff.md | reports/author-report.md | done with concerns, 4139884d and 0040daa6 |
| 2026-12-27 17:05 | make-change, resumed | the-way-author | message: read the content-data guideline it had not read, look at the movement poses it had not looked at | reports/author-report.md | done with concerns, no commit; 44 frames looked at, a question on dying frames 14 and 15 |
| 2026-12-27 17:55 | review of the whole change | the-way-stage (asked for opus, worked on claude-opus-5-6) | reports/review-whole-handoff.md | reports/review-whole-report.md | FAIL: I1, I2 and M1-M5 |
| 2026-12-27 18:25 | fix of the review's findings | the-way-author, resumed | reports/fix-handoff.md, reports/review-whole-findings.md; with the attempt of Q4 | reports/author-report.md | done: 83e3fc5a (7 findings), 87b85348 (attempt of Q4, taken); 7434 tests pass |
| 2026-12-27 18:40 | review of the fix | the reviewer of the whole change, resumed | message: range 0040daa6..87b85348 | reports/review-fix-report.md | FAIL 87b85348: 7 findings fixed; new F1 (Important, two copies of the scene-art skill differ), F2 (Minor) |
| 2026-12-27 19:00 | fix past the limit (Q6) | the-way-author, resumed | message: copy the .claude skill file to .agents | reports/author-report.md | bc1af3da |
| 2026-12-27 19:05 | review of that commit | the reviewer of the whole change, resumed | message: range 87b85348..bc1af3da | reports/review-fix-report.md | PASS bc1af3da |
| 2026-12-27 19:10 | return step | the-way-author, resumed | message: return_step.md, foundation_step.md | reports/author-report.md | done, 3de1610f |
| 2026-12-27 19:20 | review of the return step | the-way-stage (asked for opus, worked on claude-opus-5-6) | reports/review-return-handoff.md | reports/review-return-report.md | FAIL 3de1610f: F1, F2 Important, F3 Minor |
| 2026-12-27 19:35 | fix of the return step findings | the-way-author, resumed | reports/review-return-findings.md (F1, F2) | reports/author-report.md | done: 4fb6f380 |
| 2026-12-27 19:50 | review of that fix | the reviewer of the return step, resumed | message: range 3de1610f..4fb6f380 | reports/review-return-report.md | PASS 4fb6f380; F3, F4 Minor to the request |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Author: the chosen wide pickaxe reaches the face or the ground with the shared poses (task item 5; tests `ready-hands`, `weapon-hand`) | The pickaxe gets poses of its own; the drawing is not redrawn | D-415; author report, Concerns 1 | shifting the shared poses, moving the grip, redrawing | poses elsewhere than the two actions change; the request names it | author |
| Q2 | Author: row 3 names D-327, which stands at 599 of 600 words | A new decision D-986 holds the sentence | author report, Reaches | rewording D-327 to fit | one more decision | author |
| Q3 | Author: in the craftsman's dying frames 14 and 15 the pickaxe is held by the tip of its head; holding it by the handle covers 1 face pixel (D-832, test) | Keep as made (option a); sent to the day's advisor session, not waited for | author report; contact sheet in the screenshots repository | an exception in D-832 and the test | two frames of a death read as a dropped pickaxe | author, request |
| Q4 | Answer of the day's advisor session to Q3 (its own statement, not confirmed by the human) | Option a stays, no exception in D-832; the other poses accepted; one attempt to keep the pickaxe at the back in frames 14 and 15 (shift by 1-2 px or draw behind the head), take it only if it works at once; the request shows the sheet and says the poses changed also outside „Odłup” and „Rozłup”, and why | cross-session message | exception in D-832 | two frames jump | author (fix round), request |
| Q5 | A new blocking finding F1 after the review of the fix: the rule allows no third round | Asked the day's advisor whether to depart from the rule for one copied file; with no answer in 15 minutes the rule holds (blocked draft) | reports/review-fix-report.md; blocked_stop.md | a silent third round | a day's wait for a one-file change | orchestrator |
| Q6 | Answer of the day's advisor session to Q5 (in the requester's name, not confirmed by the requester) | A one-time exception: one commit with the copy of the skill alone, reviewed once by the same reviewer, the byte-identity test run before the push; anything else blocking returns to the rule | cross-session message | blocked draft | a round past the-way's limit | author, reviewer, request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | human | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| final gate: the CI run on the request's last head | CI | no local time of it; its result stands in *Checks* of the request's description | — |
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator, 4fb6f380 | 0, 0 errors | — |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | 0; tag foundation-review/2026-11-13, merges 161, threshold 60, reminder: yes; the backlog holds an open line of the review of loop2, so the description carries no reminder | — |
| `python -B .the-way/task-cycle/request_check.py ... --task ...` and `private_paths_check.py` on request.md | orchestrator | 0 and 0 | — |

## Return step

- Foundation compared with code: as the author's report, section "Return step", gives; what no longer matched: D-44 gained a sentence, D-134, D-149 and D-291 lost their `tests:` clauses, the comment over `readyFrame` corrected (3de1610f); the review's F1 and F2 fixed by tests (4fb6f380).
- Decisions written or changed: D-44 (the cycle's), D-134, D-149, D-291
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: rows 1-4 (D-331, D-331, D-986 with D-272 and D-328, D-27 with `icon-credits`)

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/278, draft until CI
- Description: `request.md` beside this record; form check exit 0, one run
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - testy-karty-i-python · task/testy-karty-i-python · uncommitted changes: a tracked file changed or a new file that git does not ignore
  - base · detached · a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/review-whole-report.md: `ikony/character.svg` does not exist in the material of the task; the file was compared with the source at the pinned commit of game-icons and has its shape.
