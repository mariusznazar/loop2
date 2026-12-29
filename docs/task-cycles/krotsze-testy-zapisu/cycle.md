# Cycle record — loop2: shorter tests of old saved games, and the small items of PR 299

- Task source: the task's note in the author's backlog, dated 2026-12-29; frozen copy `task.md` beside this record
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `9614d4fdd5249fff1970fb3b9b08330b78cdff22`
- Target branch and base: main at `76717179d62f998354947cd0efbed518bc73316f`
- Task branch: task/krotsze-testy-zapisu
- Status: request open

## Two questions at start

- Trust boundary: yes — the saved-game reader (`src/browser/sim/carried-team.ts`, part simulation) reads a document from outside; `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` are trust-boundary files of build-tools; code reviews check crafted input there
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — items 2 to 7 are settled by the task's questions and Settlements; item 1 settles the outcome (same verdicts, fewer readings) and leaves only how to make it, with an example route in the task's Context
- Reserved choice: none
- Execution route and reason: one author without a plan; the seven items are small but for items 1 and 2, which one agent holds
- Author: the-way-author, class strongest (item 1 needs the design of a test that reads less and detects the same), asked for opus, worked on claude-opus-5-6; resumed for the fix and the return step
- Strongest class: session f0f2c59b: asked opus, worked on claude-opus-5-6; fixed opus. The user named opus as the strongest model allowed
- Plan: none
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: a fresh reviewer on claude-opus-5-6; range 76717179d..751a24f61, FAIL, [reports/review-whole-report.md](reports/review-whole-report.md); coverage of the seven task items and five settlement rows as that report gives
- Review rounds:
  - findings `[reports/review-whole-findings.md](reports/review-whole-findings.md)`: the whole change, FAIL (I1, I2; Minor M1, M2, M3); fix 751a24f61..69ffc6e80, review of the fix PASS, [reports/review-fix-report.md](reports/review-fix-report.md); no blocking finding remained
  - review `[reports/review-return-report.md](reports/review-return-report.md)`, PASS: the return step and the merge of main, 69ffc6e80..2bae3c417
- Weakest-point checks: the author, the same detected breakages: 25 deliberate breakages before and after, [reports/author-report.md](reports/author-report.md) and [reports/author-fix-report.md](reports/author-fix-report.md)

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-29 19:07 | model probe 1 | the-way-stage, claude-opus-5-6 | — | — | ready; opus fixed |
| 2026-12-29 19:10 | author | the-way-author, asked opus | [reports/author-handoff.md](reports/author-handoff.md), task-cycle/change/SKILL.md, base 76717179d | [reports/author-report.md](reports/author-report.md) | dispatched |
| 2026-12-29 19:25 | author | the-way-author, claude-opus-5-6 | [reports/author-handoff.md](reports/author-handoff.md), head 76717179d..d5f3bdc2e | [reports/author-report.md](reports/author-report.md) | done with concerns; declined the AGENTS.md edit asked in a message |
| 2026-12-29 | orchestrator edit | orchestrator, claude-sonnet-5-6 | the advisor's relayed consent | commit 751a24f61 | one sentence in AGENTS.md, made by the orchestrator after the author declined twice; reverted by the fix |
| 2026-12-29 | review of the whole change | the-way-stage, claude-opus-5-6 | [reports/review-whole-handoff.md](reports/review-whole-handoff.md) | [reports/review-whole-report.md](reports/review-whole-report.md) | FAIL 751a24f61: I1, I2, 3 Minor; one fix |
| 2026-12-29 | fix | the-way-author resumed, claude-opus-5-6 | [reports/fix-handoff.md](reports/fix-handoff.md), [reports/review-whole-findings.md](reports/review-whole-findings.md) | [reports/author-fix-report.md](reports/author-fix-report.md) | 57a7c176b, 69ffc6e80 |
| 2026-12-29 | review of the fix | the-way-stage resumed, claude-opus-5-6 | [reports/review-whole-findings.md](reports/review-whole-findings.md), [reports/author-fix-report.md](reports/author-fix-report.md) | [reports/review-fix-report.md](reports/review-fix-report.md) | PASS 69ffc6e80, 1 new Minor |
| 2026-12-29 | return step | the-way-author resumed, claude-opus-5-6 | [reports/return-handoff.md](reports/return-handoff.md) | [reports/author-return-report.md](reports/author-return-report.md) | effda7469 |
| 2026-12-29 | merge of main | orchestrator | origin/main at 98a2a30c3 (request 300), no conflict; no decision renumbered, the task added none | 2bae3c417 | dispatch the review of the return step and the merge |
| 2026-12-29 | review of the return step and the merge | the-way-stage, claude-opus-5-6 | [reports/review-return-handoff.md](reports/review-return-handoff.md), 69ffc6e80..2bae3c417 | [reports/review-return-report.md](reports/review-return-report.md) | PASS 2bae3c417; D-546 and D-386 read whole |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q2 | Where does the rule that the run on GitHub is the full run belong: AGENTS.md of the product, or the-way's block? (asked of the human in the orchestrator's session after the review's I2) | The human chose b: nothing in loop2's AGENTS.md; the-way's block is to be corrected by a task of its own. Replaces Q1 and the consent relayed for it; the revert 57a7c176b stands and the request reports the gap | the human's message in the orchestrator's session, 2026-12-29, "b - daj znać doradcy" | a: the sentence in the product's AGENTS.md beside the block's own sentence | until the-way's block is corrected, an agent outside a cycle may run the full gate locally | the request |
| Q1 | May AGENTS.md gain the sentence of question 6, variant a? (the task waits for the human's yes) | Yes: one English sentence outside the-way's block; nothing else in AGENTS.md; the request reports no gap | message of the day's advisor session (Pętla /doradca-dnia), 2026-12-29, saying the human answered "a"; the user's launching prompt names that channel. The orchestrator did not see the human's answer itself | variant b: leave AGENTS.md and report the gap | one sentence to revert at the request | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| Frozen task | task.md | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| python -B task-cycle/remove_merged_worktrees.py --apply --target main | orchestrator, main checkout | 0; removed the directories spojne-ikony, temperatury-a-snieg, testy-po-przegladzie | none |
| final gate | CI on the request's last head | the final gate is the CI run on the request's last head; the cycle has no local time of it, and its result stands in *Checks* of the request's description, not in the committed copy | the full gate not run locally, by the user's rule |
| python -B .the-way/elements/common/foundation_check.py | orchestrator, merge head 2bae3c417 | 0; 0 errors | none |
| focused checks after the merge | reviewer, 2bae3c417 | build, 569 Node tests, 8 Python test files, foundation and instruction checks passed, [reports/review-return-report.md](reports/review-return-report.md) | the rest of the gate |

## Return step

- Foundation compared with code: as [reports/author-return-report.md](reports/author-return-report.md) gives; D-549 *Verification* and a passage of guidelines/testing.md corrected
- Decisions written or changed: D-77, D-549
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: build-tools gains tests/open-in-browser.test.mjs
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-77; 2 D-549; 3 scripts/open-in-browser.mjs; 4 guidelines/testing.md and guidelines/coding-saved-game.md; 5 guidelines/coding-node-script.md

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/301, draft
- Description: `request.md` beside this record; form check exit 0, one run
- Writes to the task's line in the backlog: none
- Working copies left: `none`
- Directories of earlier tasks kept:
  - czynnosc-nie-do-polowy, task/czynnosc-nie-do-polowy: commits not on origin; branch not merged into origin/main
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task, which goes only with the directory that holds it
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - [reports/author-report.md](reports/author-report.md): The task counts 1 395 s for `carried-*`; the sum of single test times in the log gives 1 372 s. Not reconciled.
  - [reports/review-whole-report.md](reports/review-whole-report.md): The human's "yes" for `AGENTS.md`: not found in the material I may read (I2).
  - [reports/review-whole-report.md](reports/review-whole-report.md): Other places that state the old rule of the full run before a request: none found outside the changed ones, apart from the section on the merge in `AGENTS.md`.
