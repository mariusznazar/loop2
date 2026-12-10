# Cycle record — Wprawa za mapę dla każdej postaci osobno

- Task source: the task's note in the author's backlog, ready for cycle, plan handed over 2026-12-10, definition approved 2026-12-10 (fingerprint 46c8f5ca); frozen copy `task.md`, sha256 1e040ac10480
- Task relation: plan item: plan_projektu_3_loop2.md — wprawa-za-mape-dla-postaci
- Product repository: github.com/mariusznazar/loop2
- Process pin: `c81d2fa3`
- Target branch and base: main, 432adf8d
- Task branch: task/wprawa-za-mape-dla-postaci
- Status: request open

## Two questions at start

- Trust boundary: yes — files from outside and data from the network: `src/browser/sim/saved-game.ts` (loads the saved game state of the server or of the page), and `src/browser/sim/previous-programs.ts` if touched (reads the previous save). Every code review checks crafted saved game states there.
- Irreversible operation: yes — the change raises the version of the saved game state's shape, so after the merge, which deploys to the test server by `.github/workflows/deploy.yml`, the game discards the saved game states of another version (D-206), as the definition accepts under "Out of scope". The cycle only prepares the code; every code review checks that it only prepares it; the human performs it by merging, after deciding at the request.

## Spec and execution route

- Open design choice at start: none — the player-visible behaviour, sentences, places and roles are settled by *To do* 1–9, the two rows of *Settlements to record* and the four projected entries; the third question of the task (the record of maps survives death) is settled by its answer. How the character and the run carry the maps is a way of making what is settled, not a choice left open.
- Reserved choice: none
- Execution route and reason: one author without a plan — one cohesive rule (who is paid and who may loop) carried through the simulation, one card and one run screen, the balance instrument, two skills and the foundation entries; the files share the same few facts, so a division would hand the same reading to each slice.
- Author: the-way-author, class `same` as the orchestrator (a change across many parts: simulation, browser-view, balance-tools, agent-workflow, product-foundation), asked for sonnet, worked on claude-sonnet-5-5; resumed once after the weekly usage limit
- Strongest class: probe 1 asked for opus, worked on claude-opus-5-5; fixed: opus (this session)
- Plan: none on the one-author route
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: a fresh `the-way-stage` on claude-opus-5-5, by `review-change`; range 432adf8d..a95bc638 (65 files, +1212 −392); first line `FAIL a95bc638`, `reports/review-whole-report.md`
- Review rounds:
  - findings `reports/review-whole-findings.md`, contradiction no: review of the whole change, range 432adf8d..a95bc638, `reports/review-whole-report.md`; blocking I-1; fix a95bc638..b824c7d1 with the three Minor findings within the task M-1, M-2, M-3 in the same fix; review of the fix `reports/review-fix-report.md`, PASS, no blocking finding left
- Weakest-point checks: author: *To do* 7, the instrument measuring differently with no error — `progression` and `loop` measurements on base and branch byte-identical; the test of `tests/balance/engine.test.mjs` holds that stock runs pay no practice (`reports/author-report.md`)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-10 04:45 | start | orchestrator | task, plan, definition; no dependency; worktree and branch from origin/main 432adf8d; `python -B .the-way/task-cycle/remove_merged_worktrees.py --apply --target main` exit 0, removed the directory of task przyspieszyc-pomiar-balansu | — | record created |
| 2026-12-10 04:50 | change | the-way-author, asked for sonnet | `reports/author-handoff.md`, `.the-way/task-cycle/change/SKILL.md` | `reports/author-report.md` | dispatched |
| 2026-12-10 09:01 | change | the-way-author, asked for sonnet | the same handoff; the first run stopped on the weekly usage limit with uncommitted changes of the simulation and its tests | `reports/author-report.md` | resumed after the reset |
| 2026-12-10 | change | the-way-author, claude-sonnet-5-5 | — | `reports/author-report.md` | done; commits 2b96252a..a95bc638; focused checks passed, whole gate not run; new decisions D-489, D-490 |
| 2026-12-10 | model probe 1 | the-way-stage, claude-opus-5-5 (asked for opus) | answer `ready` | — | class fixed |
| 2026-12-10 | review of the whole change | the-way-stage, asked for opus | `reports/review-whole-handoff.md`, `.the-way/task-cycle/review/SKILL.md`, range 432adf8d..a95bc638 | `reports/review-whole-report.md` | dispatched |
| 2026-12-10 | review of the whole change | the-way-stage, asked for opus | — | `reports/review-whole-report.md` | FAIL a95bc638: I-1 Important, M-1 and M-2 Minor within the task |
| 2026-12-10 | review of the whole change, resumed | the same agent | message: read `guidelines/testing.md` lines 170–268 against the saved-state cases | `reports/review-whole-report.md` | dispatched |
| 2026-12-10 | review of the whole change, resumed | the-way-stage, claude-opus-5-5 (asked for opus) | — | `reports/review-whole-report.md` | FAIL a95bc638: I-1 Important, M-1, M-2, M-3 Minor |
| 2026-12-10 | fix | the-way-author resumed, claude-sonnet-5-5 | `reports/author-fix-handoff.md`, `reports/review-whole-findings.md` | `reports/author-fix-report.md` | dispatched |
| 2026-12-10 | fix | the-way-author, claude-sonnet-5-5 | — | `reports/author-fix-report.md` | done; f5d5c1e2, b824c7d1; all four findings fixed |
| 2026-12-10 | review of the fix | the-way-stage resumed, claude-opus-5-5 | `reports/review-fix-handoff.md`, `reports/review-whole-findings.md`, range a95bc638..b824c7d1 | `reports/review-fix-report.md` | dispatched |
| 2026-12-10 | review of the fix | the-way-stage, claude-opus-5-5 | — | `reports/review-fix-report.md` | PASS b824c7d1; four findings fixed, one new Minor (missing comment over the version-20 test document) |
| 2026-12-10 | return step | the-way-author resumed, claude-sonnet-5-5 | `reports/author-return-handoff.md`, `.the-way/task-cycle/skill/return_step.md` | `reports/author-return-report.md` | dispatched |
| 2026-12-10 | return step | the-way-author, claude-sonnet-5-5 | — | `reports/author-return-report.md` | done; 1c1f63d0: skill text on the console corrected, D-347 *Based on* filled, new environment fact |
| 2026-12-10 | review of the return step | the-way-stage, asked for opus | `reports/review-return-handoff.md`, range b824c7d1..1c1f63d0 | `reports/review-return-report.md` | dispatched |
| 2026-12-10 | review of the return step | the-way-stage, claude-opus-5-5 | — | `reports/review-return-report.md`, `reports/review-return-probe.md` | PASS 1c1f63d0; four Minor, not fixed |
| 2026-12-10 | reconciliation | orchestrator | — | — | `git fetch`: main still at 432adf8d, no merge made |
| 2026-12-10 | request | orchestrator | the signal „start” of the adviser of the day (H1); main still at 432adf8d | `request.md` | push of 1c1f63d0 and the request opened as a draft |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| A1 | Which tests fail before the change (step 4)? | None; no run of the gate on the base. | Base 432adf8d is a merge commit whose tree equals the tree of the head 20995698 of the merged branch; the CI run of `tests` on that head, of the merged request 209, succeeded (https://github.com/mariusznazar/loop2/actions/runs/48355534862/job/148487586033). The merged branch holds no cycle record, and the description of request 209 points at the checks of the request. | A local run of the whole gate on the base | A test already failing on this computer alone would be read as the change's fault; found at the diagnosis of a failing test. | step 4 |
| H1 | Instruction of the human at the start | Strongest class candidate: opus. Before a full run of the test gate, say so and wait for the signal "start" from the adviser of the day. | arguments of the entry point | — | — | whole cycle |
| A2 | The author read some changed files only in part (its Unread material). | Not resumed to read them; the review of the whole change reads the whole diff of the range. | `reports/author-report.md` | resuming the author to read whole files | A place outside the changed ranges left saying the old thing; the reviewer's search for such places meets it. | review of the whole change |
| A3 | The reviewer of the whole change read `guidelines/styleguide-browser-view.md` only in its changed lines and `guidelines/testing.md` in part. | Resumed for the lines of `testing.md` on the trust boundary; the styleguide is not read again: the author read it whole, and the change adds one line of text in a role the styleguide holds and one rule of the screen Mapy, which the reviewer read in the diff. | `reports/review-whole-report.md` | resuming to read 2489 lines of the styleguide | A styleguide rule outside the changed lines broken unnoticed; it shows to the human on the screenshots. | fix round |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | refinement | — |
| code, tests, skill, foundation | 2b96252a, 98ef60c6, 2d9640b9, 03f05700, c06322ba, ffcb7d1b, f27ffafd, 32096b97, 83c76cf0, a95bc638 | author | FAIL, then PASS after the fix |
| fix of the review's findings | f5d5c1e2, b824c7d1 | author | PASS |
| return step | 1c1f63d0 | author | PASS |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| tests failing before the change | CI of request 209 on 20995698 (tree of base 432adf8d) | success, no failing test (A1) | none |
| `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` | author and reviewer of the fix, b824c7d1 | 0, 4123 of 4123 | none |
| `python -B .the-way/elements/common/foundation_check.py` | orchestrator, 1c1f63d0 | 0, 0 errors | none |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewer of the return step, 1c1f63d0 | 0, 0 errors | none |
| walk through the running game (screens of the change, phone layout included) | author, a95bc638 | pass; screenshots in the screenshots repository | not walked: a death keeping the character's maps, the return of a use once for each map (tests hold both); the Playwright MCP route of the changed skill section |
| StrykerJS on the changed simulation ranges | reviewer of the whole change, a95bc638 | 0, 92 mutants, 0 survived | none |
| the final gate is the CI run on the request's last head | — | its result stands in *Checks* of the request's description; the cycle has no local time of it | not run yet |

## Return step

- Foundation compared with code: the entries the change writes or changes, those the task names, those the search of the foundation and the step's own search found; two mismatches about the console part of D-347, both corrected (1c1f63d0)
- Decisions written or changed: D-347 (*Based on*)
- Invariants written or changed: none
- Environment facts: `playwright-console-log-files`
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none missed by the foundation step
- Rows of *Settlements to record* written: none missed; row 1 in D-329, row 2 in D-215

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/210, draft
- Description: `request.md` beside this record, written by `task-cycle/skill/request_template.md`; form check exit 0 (1 run), private paths exit 0 (1 run)
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept: none
- Corrections after the request opened: none
- Process remarks on the-way:
  - return step, docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-return-report.md: No documentation of the tools states what their console files hold or that the console command is
    limited; the code is the only source found.
  - review of the return step, docs/task-cycles/wprawa-za-mape-dla-postaci/reports/review-return-report.md: `gitHead` of the installed `playwright-core`: not in its `package.json` here, so I did not confirm
    that `e8149b82` is the commit of the installed version; the code of the bundle agrees with the
    cited source at each quoted place.
  - change, docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-report.md: Whether resolving a projected invariant's `TODO` in *Derives from* makes the entry `the cycle's`:
    the foundation step names only a link in *Relations*.
