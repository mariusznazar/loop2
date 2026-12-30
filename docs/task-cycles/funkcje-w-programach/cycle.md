# Cycle record — loop2: funkcje w programach — grupa reguł zapisana raz i używana w wielu programach

- Task source: a note of the author's outside the repository (`Status: ready for cycle`, document updated 2026-12-30)
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `9614d4fdd5249fff1970fb3b9b08330b78cdff22`
- Target branch and base: main, c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Task branch: task/funkcje-w-programach
- Status: ready

## Terms of this cycle, from the human's start arguments

- Strongest model allowed in the session: opus.
- New decisions are numbered D-1140 to D-1159.
- A parallel cycle (the cook's first map) merges first and raises the saved game's version to 43, so this task's version is 44. The part that changes the saved game and the merge of main are made at the end, after the human's sign.
- The planner makes as few slices as the limit allows.
- Locally no whole `tests/sim` or `tests/view` directory, only named files; the full tests are ordered on GitHub with `gh workflow run tests.yml --ref <branch>`; no local full gate, CI on the request is the final gate.
- Before tests and builds at least 5 GB of memory free; tests in 2 processes; waiting for a result is a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger test batches, also of agents, run in the background through `python .runs/heavy/heavy.py -- <command>`.
- A probe that breaks code runs only with the test that is to detect it.
- One browser at a time with at least 6 GB free, headless.
- Questions go to the day's advisor (session "Pętla /doradca-dnia"); other work does not wait for the answer.

## Two questions at start

- Trust boundary: yes — files from outside and the network: `src/browser/sim/saved-game.ts`, the `carried-*.ts` files and `src/browser/sim/program-check.ts` take in the saved game and programs, which this change extends with functions. Every code review checks crafted input there.
- Irreversible operation: no — the change raises the saved game's version and reads older saves; the cycle deploys nothing.

## Spec and execution route

- Open design choice at start: none — the task's 24 rows of *Settlements to record*, its 24 *To do* items and ten answered questions settle the behaviour; the shapes of the data in code (how a use of a function is written, how counters are kept per use, how the copy of a map run holds functions) are choices of how to make it.
- Reserved choice: none
- Execution route and reason: planned slices — the change reaches the simulation, the saved game, two screens with a phone layout and an icon; one agent cannot hold it.
- Author: none
- Strongest class: session a5bff202: probe 1 asked for opus, worked on claude-opus-5-6; fixed: opus
- Plan: 14 slices, all fit (two by ranges); 13 and 14 wait for the human's sign and the merge of main
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification; no limit set by the live contract.
- Whole-change review:
- Review rounds:
  - findings `reports/review-slice-14-findings.md`: slice 14, its row of Slices holds the rest
  - findings `reports/review-whole-findings.md`: the whole change
  - findings `reports/review-return-findings.md`: the return step
- Weakest-point checks:

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | c5b4d6638 | same, asked for sonnet | none | 4bb560e8f | clean tree, 3 foundation files, foundation check exit 0 with --skip-test-citations; named places outside: styleguide and plate samples (slice 6), comment „only button” (slice 7) | judged by the whole-change review |
| 1 | c5b4d6638 | = Foundation entries | none | 4bb560e8f | as the row above | judged by the whole-change review |
| 2 | 4bb560e8f | same, asked for sonnet | none | 2e799e9fc | clean tree, checks with exit codes; one file outside Change, `rule-picks.ts`, needed to compile once the type widens | judged by the whole-change review |
| 3 | 2e799e9fc | strongest, asked for opus | trust boundary | 8458ed089 | clean tree, checks with exit codes; outside Change: gone-parts.ts, first-rule.ts, tutorial.ts (a use would be judged as an action or lose counts), passed to the review; scratch files outside its directory, removed | review PASS 8458ed089 (reports/review-slice-3-report.md), no fix; kept for the whole-change review: Minor — rule numbers too large to compose taken by checkFunctionContent; Verification fields of eight decisions; a 176-character comment line in game.ts. Out of scope — a stored loop's condition 101 deep (slice 13 covers), counts of inner rules lost by an edit (slice 5), two functions with one number (slice 13) |
| 4 | 8458ed089 | same, asked for sonnet | none | b97ce3007 | clean tree, checks with exit codes, sweep of 63 reference programs identical; a test file of slice 3 outside Change, as the handoff sent it | judged by the whole-change review |
| 5 | b97ce3007 | strongest, asked for opus | none | fbc3037db | clean tree, checks with exit codes; a test fixture beyond Change | judged by the whole-change review |
| 6 | fbc3037db | same, asked for sonnet | trust boundary | 51b2f6025 | clean tree, checks with exit codes; places named outside changed by the same executor, sent back (51b2f6025) | review PASS 51b2f6025 (reports/review-slice-6-report.md), no fix; three Minor findings kept for the whole-change review (D-27 cited for a claim it does not make, among them) |
| 7 | 51b2f6025 | same, asked for sonnet | none | d7fbb3bc6 | clean tree, checks with exit codes; program-panel.css outside Change (two comments) | judged by the whole-change review |
| 8 | d7fbb3bc6 | same, asked for sonnet | none | 08668e5bb | clean tree, checks with exit codes; seven files outside Change (reasons in the report); wrote into the session scratch directory against the rule, removed | judged by the whole-change review |
| 9 | 08668e5bb | same, asked for sonnet | none | cb916eb46 | clean tree, checks with exit codes, walk done; outside Change: program-panel.tsx, action-suggestion.ts, chronicle-entries.ts, end-window-lines.ts (slice 12's files, two defects the walk found), program-copy.test.mjs; passed to the whole review: „teraz” plaque with no line after deleting the running rule, 365 px side scroll of the run screen at 360 px not measured on the base (given to slice 12) | judged by the whole-change review |
| 10 | cb916eb46 | same, asked for sonnet | trust boundary | da505253e | clean tree, checks with exit codes, walk done; outside Change: function-editing.tsx, rule-editing.tsx; tests/browser screen-layout fails until a saved game holds a function (given to slice 13); passed to the whole review: the bar of the editing on a function reads „← Program” | review PASS da505253e (reports/review-slice-10-report.md), no fix; four Minor findings kept for the whole-change review |
| 11 | da505253e | same, asked for sonnet | none | d555acc89 | clean tree, checks with exit codes, walk done; `rule-drag.ts` left, the drag line already mended by slice 8 | judged by the whole-change review |
| 12 | d555acc89 | same, asked for sonnet | none | cf44c9c51 | clean tree, checks with exit codes, walk done; the 365 px side scroll not reproduced on head or base | judged by the whole-change review |
| 13 | 151967872 | strongest, asked for opus | trust boundary | d412e4412 | clean tree, checks with exit codes, reload walk; six test files fail until slice 14, as the slice says; one departure from its Goal (composed numbers of the action under way, the fight turn and the rule starts checked by form only) | review PASS d412e4412 (reports/review-slice-13-report.md), no fix; the departure accepted; two Minor findings kept for the whole-change review |
| 14 | d412e4412 | strongest, asked for opus | trust boundary | e9c4acade | clean tree, checks with exit codes, walk on a version 42 game; `tests/sim/saved-game-documents.mjs` outside Change | review FAIL e9c4acade (reports/review-slice-14-report.md): one Important, the notice does not name a lost function; fix dispatched; two Minor findings kept for the whole-change review |
| 15 | a06456996 | same, asked for sonnet | none | 851c75e48 | clean tree, final browser files 47/47, foundation check 0 errors, walk passed; nine entries corrected beyond the list; D-165 unchanged | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-30 | step 4, finished directories | orchestrator | `remove_merged_worktrees.py --apply --target main`, exit 0 | — | removed `podpowiedz-nad-oknem`; kept directories listed below |
| 2026-12-30 | probe of the strongest class | the-way-stage, asked for opus | model probe 1 | — | claude-opus-5-6 |
| 2026-12-30 | plan | the-way-stage, asked for opus | reports/planner-handoff.md | reports/planner-report.md, plan.md, plan-size.md | done with concerns; go-ahead provisional |
| 2026-12-30 | Foundation entries (= slice 1 of the plan) | the-way-stage, asked for sonnet | reports/foundation-handoff.md | reports/foundation-report.md | done with concerns: 4bb560e8f |
| 2026-12-30 | slice 2 | the-way-stage, asked for sonnet | reports/executor-2-handoff.md | reports/executor-2-report.md | done with concerns: 2e799e9fc |
| 2026-12-30 | slice 3 | the-way-stage, asked for opus | reports/executor-3-handoff.md | reports/executor-3-report.md | done with concerns: 8458ed089 |
| 2026-12-30 | review of slice 3 | the-way-stage, asked for opus | reports/review-slice-3-handoff.md | reports/review-slice-3-report.md | PASS 8458ed089 |
| 2026-12-30 | slice 4 | the-way-stage, asked for sonnet | reports/executor-4-handoff.md | reports/executor-4-report.md | done with concerns: 69a352137, b97ce3007; view readers of composed numbers given to slices 7 and 12 by editing the plan |
| 2026-12-30 | slice 5 | the-way-stage, asked for opus | reports/executor-5-handoff.md | reports/executor-5-report.md | done: fbc3037db; places named outside given to slices 9, 13, 14 by editing the plan |
| 2026-12-30 | slice 6 | the-way-stage, asked for sonnet | reports/executor-6-handoff.md | reports/executor-6-report.md | done: 34f520446; sent back for the places named outside, 51b2f6025 |
| 2026-12-30 | review of slice 6 | the-way-stage, asked for sonnet | reports/review-slice-6-handoff.md | reports/review-slice-6-report.md | PASS 51b2f6025 |
| 2026-12-30 | slice 7 | the-way-stage, asked for sonnet | reports/executor-7-handoff.md | reports/executor-7-report.md | done with concerns: d7fbb3bc6; drag line and styleguide rule given to slice 11 by editing the plan |
| 2026-12-30 | slice 8 | the-way-stage, asked for sonnet | reports/executor-8-handoff.md | reports/executor-8-report.md | done with concerns: 10fec54e1, 08668e5bb |
| 2026-12-30 | slice 9, with the walk of slices 7-9 | the-way-stage, asked for sonnet | reports/executor-9-handoff.md | reports/executor-9-report.md | done with concerns: 28f753565..cb916eb46 |
| 2026-12-30 | slice 10 | the-way-stage, asked for sonnet | reports/executor-10-handoff.md | reports/executor-10-report.md | done with concerns: da505253e |
| 2026-12-30 | review of slice 10 | the-way-stage, asked for sonnet | reports/review-slice-10-handoff.md | reports/review-slice-10-report.md | PASS da505253e |
| 2026-12-30 | slice 11 | the-way-stage, asked for sonnet | reports/executor-11-handoff.md | reports/executor-11-report.md | done: bf04c0f87, d555acc89 |
| 2026-12-30 | slice 12 | the-way-stage, asked for sonnet | reports/executor-12-handoff.md | reports/executor-12-report.md | done with concerns: cf44c9c51 |
| 2026-12-30 | merge of task/pierwsza-mapa-kucharza (54460ee1c) | the-way-stage, asked for sonnet | reports/merge-handoff.md | reports/merge-report.md | done with concerns: 53a70903f, 151967872; numbers D-1090..1098 and D-1140..1150 do not clash, nothing renumbered |
| 2026-12-30 | review of the merge | the-way-stage, asked for sonnet | reports/review-merge-handoff.md | reports/review-merge-report.md | PASS 151967872; one Minor (Verification text of D-131, D-310, D-308) kept for the whole-change review |
| 2026-12-30 | replan of slices 13 and 14 after the merge (size report: slice 13 too large) | the planner, resumed | the message to it | plan.md, plan-size.md, reports/planner-report.md | done with concerns: slices 13 and 14 are now 13, 14, 15; all fit |
| 2026-12-30 | slice 13 | the-way-stage, asked for opus | reports/executor-13-handoff.md | reports/executor-13-report.md | done with concerns: bea736b8c, d412e4412 |
| 2026-12-30 | review of slice 13 | the-way-stage, asked for opus | reports/review-slice-13-handoff.md | reports/review-slice-13-report.md | PASS d412e4412 |
| 2026-12-30 | slice 14 | the-way-stage, asked for opus | reports/executor-14-handoff.md | reports/executor-14-report.md | done with concerns: e9c4acade; the carry notice reads „Przepadło: część Funkcje…” for one lost function |
| 2026-12-30 | advisor's sign | — | — | — | the cook's map is in main (b86c3c01, PR 306); merge main after slice 14, order the tests on GitHub, open the request after the whole-change review |
| 2026-12-30 | review of slice 14 | the-way-stage, asked for opus | reports/review-slice-14-handoff.md | reports/review-slice-14-report.md | FAIL e9c4acade |
| 2026-12-30 | fix of slice 14 | the slice's executor, resumed | reports/fix-14-handoff.md, reports/review-slice-14-findings.md | reports/fix-14-report.md | done: 4330f7ef0; D-96 gained „a function” |
| 2026-12-30 | review of the fix of slice 14 | the slice's reviewer, resumed | reports/fix-14-report.md, reports/review-slice-14-findings.md | reports/review-fix-14-report.md | PASS 4330f7ef0 |
| 2026-12-30 | merge of origin/main (b86c3c01) | the-way-stage, asked for sonnet | the dispatch message | the agent's return | a06456996: one conflict in foundations/decisions.md, three Verification blocks; no reviewed code changed, so no review of the merge; the whole-change review reads it |
| 2026-12-30 | slice 15 | the-way-stage, asked for sonnet | reports/executor-15-handoff.md | reports/executor-15-report.md | done with concerns: fb96320a7, 851c75e48 |
| 2026-12-30 | push of 851c75e48, tests.yml ordered on GitHub | — | — | — | run 52686362438: failure — tests/view/screen-registry, headquarters-screen and tutorial-paths build screen tables with no entry for the kind `function` of slice 10 (parts 2 and 4; `tests-manual` only sums the parts up); no slice named these files; goes to the fix after the whole-change review |
| 2026-12-30 | review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | FAIL 851c75e48: one Important (slice 10, the three test files), 12 Minor |
| 2026-12-30 | fix of the whole-change review | a fresh the-way-stage (findings of several slices), asked for sonnet, the class of slice 10 | reports/fix-whole-handoff.md, reports/review-whole-findings.md | reports/fix-whole-report.md | done: 376632ad6, a283e651c; all 13 fixed; new wording „← Funkcja” (D-1148 sentence) |
| 2026-12-30 | review of the fix of the whole change | the whole-change reviewer, resumed | reports/review-whole-findings.md, reports/fix-whole-report.md | reports/review-fix-whole-report.md | PASS a283e651c; Minor 8 remains in part and one new Minor (comments naming only „← Program”), neither blocking |
| 2026-12-30 | run 52691828910 of tests.yml on a283e651c | — | — | — | success, all parts |
| 2026-12-30 | return step | the-way-stage, asked for sonnet | reports/return-handoff.md | reports/return-report.md | done: ebd17e4a7, 973915da7; D-1147 gained sentences |
| 2026-12-30 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md | reports/review-return-report.md | FAIL 973915da7: one Important (D-500 and D-1147 contradict), 2 Minor |
| 2026-12-30 | fix of the return step | the return step's agent, resumed | reports/review-return-findings.md | reports/fix-return-report.md | done: 836e76cd2 |
| 2026-12-30 | review of the fix of the return step | the return step's reviewer, resumed | reports/review-return-findings.md, reports/fix-return-report.md | reports/review-fix-return-report.md | FAIL 836e76cd2: one new Important (the D-1147 sentence forgets the click on the mark „!”, which unfolds the row); a blocking finding after its fix: blocked_stop.md |
| 2026-12-30 | the human's decision on the finding (Q5), before the request opened: the correction runs at once, so no blocked request is opened and no record committed for it | — | — | — | status open again |
| 2026-12-30 | correction of the D-1147 sentence and merge of origin/main (98dace9c4) | the return step's agent, resumed | the message to it | reports/fix-return-report.md | 8c89c0d4d, 0e6bf2ec6; no conflicts, no reviewed code changed, so no review of the merge; review of the sentence and its test dispatched |
| 2026-12-30 | review of the correction of the sentence | the return step's reviewer, resumed | the message to it | reports/review-fix-return-report.md | FAIL 8c89c0d4d: the sentence now matches the code; two of its parts have no assertion and are quoted as held; the human's delegate asked |
| 2026-12-30 | two assertions added to the mark test (the delegate: „a”, the last fix before the merge; further remarks that are no player-visible fault or data loss go to „Fix or let through”) and their review | the return step's agent and reviewer, resumed | the messages to them | reports/fix-return-report.md, review-fix-return-report.md | e018eef60, PASS |
| 2026-12-30 | stop in a blocked request | — | — | — | status blocked; the local gate of blocked_stop step 2 is replaced by all tests on GitHub, as the invocation forbids the full gate here; 836e76cd2 pushed, tests.yml ordered |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C1 | Does the orchestrator read the whole decision index (156 kB)? | Read by headings, with the task's quoted sentences of *Decisions in play*; the planner reads the index whole and proposes each slice's *Read* | the task quotes the binding sentences of 37 decisions | reading the whole index in the orchestrator, which spends its context for the rest of a long cycle | a slice lacks a decision; the whole-change reviewer selects its own | planner handoff |
| C2 | Model of slices 2, 6, 11, 12: the plan set `cheaper` | `same` | the class below sonnet cannot hold a slice reading about 140 000 tokens and then changing the code | `cheaper` | a slice costs more than it had to | plan.md |
| Q1 | „Rozwiń na reguły” gives a condition deeper than the program check takes (planner, question 2) | the button stands off with a sentence | day's advisor for the human, unconfirmed: „1 a” | the game takes deeper conditions | a sentence a player hardly ever meets | slices 1, 3, 5, 9 |
| Q2 | Chronicle number for a function used several times (planner, question 4) | one entry, the first use | advisor, unconfirmed: „2 a” | an entry per use | a player reads another number | slices 1, 12 |
| Q3 | Sentence where only an ended map run uses a function (planner, question 5) | „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — corrects To do 10, which names „Restart” too | advisor, unconfirmed: „3 a”, asked to check „Restart”; `src/browser/sim/game.ts` `restart` passes `run.copy` to the new run | naming „Restart” | a player presses „Restart” and still cannot delete | slices 1, 10 |
| Q4 | Address of a function on Programy (planner, question 3) | `#/programy/funkcja/{n}` | advisor, unconfirmed | no address | the back button loses the function | slices 1, 10 |
| C4 | What the task does not say (foundation report): collapsed row with no holding rule, place of the plaques, sentences why off, „Nie usuniesz” for one, the unfold control | answers 5-9 of `.runs/orchestrator/answers.md`; sent to the advisor, not waited for | the task's sources say nothing | an amber bar with a sentence; no plaques when folded | wording and look, cheap to change | slices 5, 7, 9, 10 |
| C5 | Lines under a collapsed row number the rule within the function („potem: 4.”), as the mockup does (executor 7) | kept | settlement 17 names „Teraz”, „Potem” and the chronicle, not these lines | the composed „1.1.4” | one template string | slice 7 |
| C6 | Sentence „Używają jej” for one user and for more than two; shown also beside a map run where a saved program is on screen (executor 8) | „Używa jej: A (reguła 1.1). Zmiana działa w tym programie.”, „… we wszystkich.” | the task words only two users | — | wording | slice 8 |
| C7 | Words the task does not give: the sentences at the save and at „od nowa” about functions (executor 11), the name messages of a function (executor 10), the description of a function (executor 6) | as the reports give; put before the human at the request | no source gives the words | — | wording | slices 6, 10, 11 |
| C8 | When main and the cook's branch are joined (advisor, for the human, 2026-12-30) | do not wait for the merge into main: after slice 12 merge the local branch `task/pierwsza-mapa-kucharza` (head 54460ee1c, saved game 43), make slices 13 and 14 on 44, merge main after the advisor's sign, open the request only then; do not push until the cook's work is in main; walk „Do sprawdzenia z kodem” after the first merge; leave the other branch unchanged | advisor's message | waiting for the merge into main | the cook's branch still gets fixes, merged a second time with main | slices 13, 14, final gate |
| C9 | An amber rule inside an unfolded function, whose use can start, starts no hint step (executor 12) | left as is | D-527 speaks of an amber bar; the folded state is not in the game state | count inner rules of unfolded functions | a hint step a player sometimes does not get | slice 12 |
| C10 | Must a composed rule number of the action under way, the fight turn and the rule starts name a rule the copy still holds (slice 13's Goal)? | no: its form is checked | D-386: the load admits what the game saves; the walk and a probe saved such a number after the acting rule was deleted | the plan's strict check | a crafted save holds a number of no rule there | slice 13 |
| Q5 | The blocking finding left after the fix of the return step: the D-1147 sentence forgets the click on the mark „!” | correct the sentence as the finding says, with the exception written as for a rule group; the review covers only the sentence and the test that holds it; merge main before the last test run | day's advisor for the human, unconfirmed: „a” | keep the sentence | the log contradicts the game | correction before the request opens |
| C3 | Two last slices for the saved game, not one (planner, question 1) | accepted | the size limit: more than 409 000 characters and 11 files | one slice | carrying tests fail between the two; no merge in between | slices 13, 14 |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `task.md` | human's note | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| checks and walks of each slice | its executor | in its report under reports/ | walks: not a use under way while another rule wins, not a fight, not a camp function, not Firefox or Edge |
| tests.yml on GitHub, run 52686362438 | 851c75e48 | failure: three view test files without the screen of a function | fixed by the fix of the whole-change review |
| tests.yml on GitHub, run 52691828910 | a283e651c | success | none |
| tests.yml on GitHub, run 52695908176 | 836e76cd2 | ordered; result under the request's Checks | — |
| the product's final gate | CI on the request's last head | its result stands in the request and in the original record | the full gate was not run on the agents' computer, as the invocation says |
| review_reminder.py origin/main | orchestrator | tag foundation-review/2026-11-13, merges 191, reminder: yes; the backlog holds an open line of the review, so the request says nothing | none |
| request_check.py, private_paths_check.py on request.md | orchestrator | exit 0 both | none |

## Return step

- Foundation compared with code: by the return step (reports/return-report.md, fix-return-report.md), with its review
- Decisions written or changed: D-1140 to D-1150 new; the older ones listed in the request's Foundation entries
- Invariants written or changed: program-functions-as-rules (new)
- Environment facts: none
- Glossary terms: function (new); program rule, content revision, editing of a rule (changed)
- Part-map changes: none
- Projected entries written whole or in part: none (independent task)
- Rows of *Settlements to record* written: by slice 1 (reports/foundation-report.md)

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/308, draft
- Description: request.md, checks exit 0
- Writes to the task's line in the backlog: the link to the request
- Working copies left: none
- Directories of earlier tasks kept:
  - pierwsza-mapa-kucharza, task/pierwsza-mapa-kucharza: commits not on origin; no merge seen on origin/main
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task, inside testy-karty-i-python
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/executor-11-report.md: The meaning of "named with its own number" (above).
  - reports/executor-12-report.md: The plan's Read gives ranges of D-334, D-335 and D-342 that differ from the handoff's; I read the handoff's.
  - reports/executor-15-report.md: No `decision:` line holds D-165's sentence on the number of a function, though the Goal names D-165.
  - reports/executor-3-report.md: No slice names `first-rule.ts` or `tutorial.ts`, though both read or write a program that may use a function.
  - reports/executor-6-report.md: The plan names no words for the description of a function.
  - reports/executor-7-report.md: Whether a later slice holds D-1148's „Używają jej” (concern 4): the handoff does not let me read the whole plan.
  - reports/executor-9-report.md: Which slice implements binding answer 2 (the chronicle entry of a changed function) is not said in my section; no code made such an entry, so I added it.
  - reports/foundation-report.md: The plan's "one missing file" for the plain check: the check names the uncited invariant, not a file.
  - reports/planner-report.md: No existing entry says how a carried program „(z wyprawy)” treats something shared by several programs; the plan follows question 2 of the task.
  - reports/planner-report.md: Unclear until the merge: the cook's feeding counter, the running row without a reason, the new name of „Kopnij w łapę” and the order of the carrying steps. Slices 13 and 14 name them.
  - reports/planner-report.md: Whether the other browser tests stay green with a function in `tests/browser/known-game.mjs` is not known; Slice 15 runs them.
  - reports/review-return-report.md: `heavy.py` stands in the main checkout's `.runs/heavy/`, as the handoff gives, not in the worktree. Otherwise none.
  - reports/review-whole-report.md: The logs give no reason but the missing kind for the red parts; no other test table without `function` was found (`tests/`, by the failures and by a search for the two kinds).
