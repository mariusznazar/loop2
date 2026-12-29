# Cycle record — loop2: nowa postać się przedstawia, a karta wysyłania mówi, których reguł programu nie wykona

- Task source: the task's document in the author's private notes, accepted 2026-12-28; frozen copy `task.md`
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main at a763c37425c2256070c8657d685d91ee9dce588f
- Task branch: task/nowa-postac-sie-przedstawia
- Status: request open

## Two questions at start

- Trust boundary: yes (as a precaution) — the saved game's list of shown hints (`hints.shown`, checked in `src/browser/sim/saved-game.ts` against the hints data) gains accepted values; every code review checks crafted input there and in any other boundary file the change touches.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task gives the window's moments, order, texts and layout, the card's reasons, order, wording and substitutes; the five settlement rows are settled; how the data holds a window and how the reasons are derived are ways of making them.
- Reserved choice: none
- Execution route and reason: one author without a plan — two connected features of the browser view and the simulation that one agent can hold.
- Author: the-way-author, claude-opus-5-6 (asked and worked on), resumed for the fix, the return step and a repair of its reports, class `strongest`: the change spans simulation and browser view, and the derivation of the card's reasons and the moments of the window need design.
- Strongest class: session 5c7222a9: asked opus, worked on claude-opus-5-6 (probe 1); fixed opus.
- Plan: none on the one-author route
- Discarded attempt: `none`
- Slices returned too large: `none`
- Agent waiting: native completion notification
- Whole-change review: the-way-stage, claude-opus-5-6; range a763c3742..18dff0c49 (43 files); `reports/review-whole-report.md`, FAIL 18dff0c49: 1 Important, 6 Minor; the unread decisions it named were read afterwards, `reports/review-unread-report.md`, PASS.
- Review rounds:
  - findings `reports/review-whole-findings.md`: review of the whole change, range a763c3742..18dff0c49, `reports/review-whole-report.md`; blocking finding 1 (a window brought back stands at the old band after a reload) with the Minor findings 2-7; fix 18dff0c49..8e3ac742e, review `reports/review-fix-report.md`, PASS with one new Minor.
  - review `reports/review-return-report.md`, PASS: the return step, 8e3ac742e..4ea2c9ea3.
  - review `reports/review-merge-report.md`, PASS: the renumbering and the merge of the target branch, 4ea2c9ea3..8a8097126.
- Weakest-point checks: author, none named in advance; the requirements and checks stand in `reports/author-report.md` under the own-work check.

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| start | setup | orchestrator, claude-sonnet-5-6 | — | `task.md` | worktree from origin/main; `remove_merged_worktrees.py --apply --target main` exit 0 |
| start | model probe 1 | the-way-stage, claude-opus-5-6 | — | ready | strongest class fixed |
| dispatch | author | the-way-author, claude-opus | `reports/author-handoff.md`, make-change, base a763c3742 | `reports/author-report.md`, commit 18dff0c49 | done; review of the whole change next |
| dispatch | review of the whole change | the-way-stage, claude-opus | `reports/review-whole-handoff.md`, range a763c3742..18dff0c49 | `reports/review-whole-report.md` | FAIL: 1 Important, 6 Minor |
| dispatch | fix (author resumed), with Q2 in its own commit | the-way-author, claude-opus | `reports/author-fix-handoff.md`, `reports/review-whole-findings.md`, from 18dff0c49 | `reports/author-fix-report.md`, commit 8e3ac742e | 1-6 fixed, 7 no change; Q2 measured, not made |
| dispatch | review of the fix | the-way-stage (reviewer resumed), claude-opus | `reports/review-fix-handoff.md`, `reports/review-whole-findings.md`, 18dff0c49..8e3ac742e | `reports/review-fix-report.md` | PASS, one new Minor to the request list |
| dispatch | return step (author resumed) | the-way-author, claude-opus | `reports/author-return-handoff.md`, head 8e3ac742e | `reports/author-return-report.md`, commit 4ea2c9ea3 | done |
| dispatch | review of the return step | the-way-stage, claude-opus | `reports/review-return-handoff.md`, 8e3ac742e..4ea2c9ea3 | `reports/review-return-report.md` | PASS |
| reconcile | renumbering and merge of origin/main (PR 288) | orchestrator | D-1018 -> D-1019, D-1019 -> D-1020 | commit and merge on the task branch | no conflicts; review next |
| dispatch | review of the merge | the-way-stage, claude-opus-5-6 | `reports/review-merge-handoff.md` | `reports/review-merge-report.md` | PASS 8a8097126 |
| resume | reading of the decisions the whole-change review left unread | the-way-stage (reviewer resumed), claude-opus-5-6 | message only | `reports/review-unread-report.md` | PASS |
| request | pull request opened as a draft | orchestrator | `request.md` | https://github.com/mariusznazar/loop2/pull/289 | record next |
| repair | author reports lacking required sections (author resumed) | the-way-author, claude-opus | message only | `reports/author-report.md`, `author-fix-report.md`, `author-return-report.md` | done |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Which sentence does point 1 of the cook's window take (task, To do 5)? | „dojdą w jednej z następnych zmian gry” — the cook's dishes are not in the game at the cycle's start | `src/browser/sim/data/archetypes.ts`, the cook's `note`, at the base | the sentence for dishes in the game | a false sentence, fixed by the dishes task | author |
| Q2 | Day advisor (the session answering questions for the person who requested the cycle): at 1280 × 720 the button „Wejdź jako …” falls below the window; where a small change does it, show at most two rows and „jeszcze N” to open, so the button stays visible with three characters; otherwise leave it and say so in the request | taken up after the review of the whole change: the author measures first; made only if small, within the task document, and the button becomes visible | author report, walkthrough | adding it before any measure | a card change that hides rows and still leaves the button below the window | author, request |
| Q3 | Which branch merges first and which numbers the new decisions take | the session of the branch of the things of the furnace will not be on main in time; the task takes D-1019 and D-1020 | its message; origin/main holds numbers up to D-1018 | waiting for it | the other branch renumbers | reconciliation |
| Q4 | The author and the reviewer of the whole change read parts of the styleguide not at all (author report, **Unread material:**) | no resume: the sections left unread (main button, style of mage and wolf, screens Programy, Wiedza and map run, list of accounts) govern nothing the change alters; the sections it alters were read | `reports/author-report.md`, `reports/review-whole-report.md` | a fresh reading of the whole file | a styleguide rule of another screen missed | request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | agents, 8a8097126 | 0, 0 errors | none |
| `npm run build`; 3434 tests of `tests/view` and `tests/sim` | merge reviewer, 8a8097126 | 0, all pass | full gate, server, deploy, Docker, account, browser, invariant and quality tests not run locally |
| `node --test "tests/view/*.test.mjs"` | author, before 18dff0c49 | 1: 4 tests of `tutorial-layer.test.mjs` failed, fixture lacked `archetypes`; file passes after the fix (1 failed, 1 passed run) | fixed |
| `npm test -- tests/quality/test_function_and_file_size.py` | author, before 18dff0c49 | 1, then 0 after a move (1 failed, 1 passed run) | fixed |
| sweep of 60 reference programs, seeds 1-500, base against head | whole-change reviewer, 18dff0c49 | 60 of 60 identical | none |
| StrykerJS on changed simulation functions (second run, 26 min 7 s) | whole-change reviewer, 18dff0c49 | finished; survivors judged in `reports/review-whole-report.md` | three real gaps, closed by the fix |
| walkthrough in Chromium without a window, computer and phone | author, 18dff0c49 before its last edit | as asked; screenshots at https://github.com/mariusznazar/screenshots | cook's meeting, grouped line, map that lets nothing in, earning loop from the card, reload fix not walked |
| button position at 1280 x 720 | author, 8e3ac742e | bottom 719 without the list, 752 with the sentence, 857-868 with two lines, 878 with all | the button stays below the window; not changed |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | 0, reminder yes; an open line of the review stands in the backlog, so none in the request | none |
| final gate | CI | the final gate is the CI run on the request's last head; the cycle has no local time of it; its result stands in *Checks* of the request's description | done |

## Return step

- Foundation compared with code: `reports/author-return-report.md`; D-329 Verification corrected, one missing test added.
- Decisions written or changed: D-272, D-329, D-482, D-489, D-528, D-1019, D-1020
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Rows of *Settlements to record* written: 1 D-1019, 2 D-272, 3 D-1020, 4 D-1020, 5 D-329

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/289, draft until the CI run ends
- Description: `request.md`; form check exit 0 (1 run), private paths check exit 0 (1 run)
- Writes to the task's line in the backlog: none before the request
- Directories of earlier tasks kept:
  - rzeczy-z-pieca | task/rzeczy-z-pieca | commits not on origin; the branch has no merge git can see on origin/main
  - testy-karty-i-python | task/testy-karty-i-python | uncommitted changes
  - base | detached | a base copy named for no task, which goes only with the directory that holds it
  - wybor-rzeczy-w-regule | task/wybor-rzeczy-w-regule | commits not on origin; the branch has no merge git can see on origin/main
- Working copies left: `none`
- Corrections after the request opened: `none`
- Process remarks on the-way:
  - reports/author-fix-report.md: The position of „Wejdź jako Ala →” at 1280 x 720 was 805-857 px in the first walkthrough and 826-878 px in the fix's measure; the cause was not looked for.
  - reports/author-report.md: While writing the reason of D-1019 I looked in `src/browser/sim/data/hints.ts` for a step of the first visit of Siedziba that names the button „+ nowa postać”; there is none, so the reason in the draft was wrong and was corrected before the commit.
  - reports/review-whole-report.md: D-1020 leaves open whether two equal lines of rule groups are "a line that repeats another" (finding 2).
  - reports/review-whole-report.md: I looked for other places that still state what changed (removed functions of `understanding.ts`, the number of hints, the old sentences of D-329 and D-482): none found.
