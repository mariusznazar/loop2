# Cycle record — loop2: kilka stałych testów gry w prawdziwej przeglądarce

- Task source: the task's note in the author's backlog (accepted 2026-12-23; frozen copy `task.md` beside this record)
- Task relation: independent
- Product repository: mariusznazar/loop2
- Process pin: `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`
- Target branch and base: main at 80866e7c
- Task branch: task/testy-w-przegladarce
- Status: running

## Two questions at start

- Trust boundary: yes — build-tools (`/package-lock.json`, `scripts/local-start.mjs` if touched) and agent-workflow (`.github/workflows/tests.yml`); every code review is told and checks crafted input there.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the tool and version (P2), the place of the step (P1, D-405), the states measured (P7), the scenarios (P8, items 9-12), the game state (P3) and the part of the new files (item 19) are settled by the task; where the files lie, how the measurement is shared and how faults are injected are ways of making what is settled.
- Reserved choice: none
- Execution route and reason: one author without a plan; one coherent change (a test harness, its scenarios, the gate step, two skill copies, guideline and foundation text) that one agent of the strongest class can hold; the user asked for speed.
- Author: `the-way-author`, class strongest (the harness needs design: measurement rules, fault injection; change across many parts), asked for opus
- Strongest class: session 1 — asked opus, probe worked on claude-opus-5-6; fixed: opus
- Plan: none on the one-author route
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: reviewer other than the author; range 80866e7c..7405ddd2; `reports/review-whole-report.md`, first line FAIL 7405ddd2; 22 files; decisions of the change read whole later by `reports/review-fix-report.md`, `reports/review-merge-report.md` and `reports/decision-read-report.md`
- Review rounds:
  - findings `reports/review-whole-findings.md`, contradiction no: review of the whole change FAIL on 7405ddd2 (`reports/review-whole-report.md`), I1 and I2 blocking, M1 Minor within the task; fix 7405ddd2..905abf80, review of the fix `reports/review-fix-report.md`, PASS
  - review `reports/review-merge-report.md`, PASS: the return step 5c158a3c..92ea2717 and the merge of main a1b81330
  - review `reports/decision-read-report.md`, PASS: D-276 read whole against the change
  - findings `reports/ci-red-findings.md`, contradiction no: the red run 51371275311 of the browser step on 905abf80; fix 905abf80..5c158a3c, review of the fix `reports/review-ci-report.md`
- Weakest-point checks: author — items 4-6, 9-12, 14: each measure and scenario seen failing on a broken game (`reports/author-report.md`)

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 13:53 | model probe 1 | `the-way-stage`, claude-opus-5-6 | none | answer `ready` | opus fixed as strongest |
| 13:55 | working directories | orchestrator | `remove_merged_worktrees.py --apply --target main` | exit 0 | directories kept, below |
| 14:00 | author | `the-way-author`, asked for opus | `reports/author-handoff.md` | `reports/author-report.md` | dispatched |
| 15:2x | author report | `the-way-author`, asked for opus | — | `reports/author-report.md`, commit 7405ddd2 | done with concerns: GitHub time and Linux run unmeasured |
| 15:2x | 10 repeats | orchestrator | side branch temp/browser-repeat, commit 7c2566b9 | https://github.com/mariusznazar/loop2/actions/runs/51365011606 | 10 of 10 success on 7c2566b9, 32 of 32 tests each; browser step with the download 38-49 s; side branch and checkout removed |
| 15:2x | review of the whole change | `the-way-stage`, asked for opus | `reports/review-whole-handoff.md` | `reports/review-whole-report.md` | dispatched |
| 15:4x | review of the whole change report | `the-way-stage`, asked for opus | — | `reports/review-whole-report.md` | FAIL 7405ddd2: I1, I2 blocking, M1 Minor; unread: whole text of the changed decisions, carried to the review of the fix |
| 15:4x | fix | `the-way-author` resumed | `reports/fix-handoff.md`, `reports/review-whole-findings.md` | `reports/fix-report.md` | dispatched |
| 16:0x | fix report | `the-way-author` resumed, asked for opus | — | `reports/fix-report.md`, commit 905abf80 | done: I1, I2, M1 fixed |
| 16:0x | 10 repeats on the fixed head | orchestrator | side branch temp/browser-repeat, commit 28da2625 (905abf80 plus the temporary workflow) | run 51371275311 | started |
| 16:0x | review of the fix | `the-way-stage` resumed, asked for opus | `reports/review-fix-handoff.md` | `reports/review-fix-report.md` | dispatched |
| 16:1x | review of the fix report | `the-way-stage` resumed, asked for opus | — | `reports/review-fix-report.md` | PASS 905abf80 |
| 16:1x | 10 repeats on the fixed head | orchestrator | — | https://github.com/mariusznazar/loop2/actions/runs/51371275311 | 10 of 10 failure, 31 of 32: the scroll scenario on Linux; findings `reports/ci-red-findings.md`; adviser of the day told, answered: no hold on the merge if the mended test gives 10 of 10 |
| 16:2x | fix of the red run | `the-way-author` resumed, asked for opus | `reports/ci-red-handoff.md`, `reports/ci-red-findings.md` | `reports/ci-red-report.md`, commit 5c158a3c | done |
| 16:3x | 10 repeats and review of the fix | orchestrator; `the-way-stage` resumed | `reports/review-ci-handoff.md` | `reports/review-ci-report.md` | started |
| 16:3x | 10 repeats on the mended head | orchestrator | — | https://github.com/mariusznazar/loop2/actions/runs/51374363359 (5c158a3c plus the temporary workflow, 6b4c4ee1) | 10 of 10 success, browser step 37-48 s; side branch removed |
| 16:3x | return step | `the-way-author` resumed, asked for opus | `reports/return-handoff.md` | `reports/return-report.md` | dispatched |
| 17:0x | return step report | `the-way-author` resumed, asked for opus | — | `reports/return-report.md`, commit 92ea2717 | done |
| 17:0x | merge of origin/main 5bf25c18 | orchestrator | — | merge commit, no conflict, no renumbering (main: D-660, D-661) | reviewed below |
| 17:0x | 10 repeats on the merged head; review of the return step and the merge | orchestrator; fresh `the-way-stage`, asked for opus, one dispatch for both ranges | `reports/review-return-merge-handoff.md` | `reports/review-merge-report.md` | dispatched |
| 17:1x | 10 repeats on the merged head | orchestrator | a1b81330 plus the temporary workflow (b16128a1) | https://github.com/mariusznazar/loop2/actions/runs/51376383633 | 10 of 10 success, browser step 39-48 s; side branch removed |
| 17:2x | review of the return step and the merge report | `the-way-stage`, asked for opus | — | `reports/review-merge-report.md` | PASS a1b81330, one Minor |
| 17:2x | read of D-276 | fresh `the-way-stage`, asked for opus | prompt in the dispatch: read D-276 whole against the change | `reports/decision-read-report.md` | PASS a1b81330, one Minor (test name), listed in the request |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q2 | Fields of the screen measure (make-change) | five lists in place of the old ones | `reports/author-report.md` | old lists kept beside | an agent reads the skill again | author |
| Q3 | Install of the browser | `--only-shell --no-remove` | `reports/author-report.md` | default install | old versions stay on disk | author |
| Q4 | Ending a session in the lost-answer scenario | ended on the server from a second client | `reports/author-report.md` | clearing cookies in the page (raced) | low | author |
| Q5 | What the scroll scenario holds | the place of the tab bar, a tab required where the bar lies in the window | `reports/fix-report.md`, `reports/ci-red-report.md` | a tab in sight only | a later bar meant lower needs a decision | author |
| Q6 | Preparation of CI | no `install-deps` in `tests.yml` | 10 green runs | a new set-up step | a red CI, seen at once | author |
| Q1 | How the 10 repeats on GitHub run without the temporary workflow entering the request (acceptance criteria) | The orchestrator pushes a side branch holding the task head plus one commit with a temporary workflow that runs only the browser step in 10 jobs; the branch is deleted after | task: Acceptance criteria | workflow commit on the task branch | low: the side branch differs from the head only by the workflow file | orchestrator |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md`, accepted 2026-12-23 | doradca dnia for Mariusz | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| base gate not run: base 80866e7c is a merge commit with the tree of its second parent (bc3de0f0); failing tests taken from the Checks of merged request #237 (CI `tests` success, 10m52s), the commit the record copy of 6c6b35e6 points to | orchestrator | not applicable — no test failing before the change | none |

| https://github.com/mariusznazar/loop2/actions/runs/51365011606 (browser step alone, 10 jobs, side branch: 7405ddd2 plus a temporary workflow) | orchestrator, 7c2566b9, ubuntu-24.04 | success 10 of 10; step with the browser download 38 to 49 s; jobs 1m29s to 2m11s with preparation | none |
| `review_reminder.py origin/main` | orchestrator, a1b81330 | exit 0: tag foundation-review/2026-11-13, merges 124, threshold 60, reminder: yes; the open task of the review stands in the backlog | none |
| the final gate is the CI run on the request's last head (`.github/workflows/tests.yml`); no local full gate and no local time of it | orchestrator | its result stands in *Checks* of the request's description | none before the push |

## Return step

- Foundation compared with code: by the agent of the return step, commit 92ea2717 (`reports/return-report.md`): Verification examples of D-405, D-690, D-396 matched; `decision:` lines added to the browser tests; review `reports/review-merge-report.md`, PASS
- Decisions written or changed: D-690, D-691 (new); D-75, D-81, D-83, D-85, D-88, D-89, D-264, D-396, D-405, D-417
- Invariants written or changed: none
- Environment facts: playwright-browser-version-match
- Glossary terms: none
- Part-map changes: build-tools files and the external context
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-405; 2 D-690; 3 D-691; 4 D-75; 5 D-81; 6 and 7 `guidelines/testing.md`

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/242, opened as a draft
- Description: `request.md`; `request_check.py` exit 0, `private_paths_check.py` exit 0
- Writes to the task's line in the backlog: the link to the request, added after it opens
- Working copies left: `none`
- Directories of earlier tasks kept:
  - krajobrazy-map | task/krajobrazy-map | commits not on origin; no merge git can see on origin/main
  - serwer-i-kopie | task/serwer-i-kopie | no merge git can see on origin/main
  - skutki-w-walce-i-czary | task/skutki-w-walce-i-czary | commits not on origin; no merge git can see on origin/main
  - strona-przegladu-rysunkow | task/strona-przegladu-rysunkow | commits not on origin; no merge git can see on origin/main
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
  - wlasny-mag-i-wilk | task/wlasny-mag-i-wilk | commits not on origin; no merge git can see on origin/main
  - wytwarzanie-rzemieslnika | task/wytwarzanie-rzemieslnika | uncommitted changes; commits not on origin; no merge git can see on origin/main
- Corrections after the request opened: `none`
- Process remarks on the-way: none
