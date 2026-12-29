# Cycle record — Czekaj na komplet

- Task source: a note in the author's private notes) Loop/_zadania/czekaj_na_komplet_loop2.md, accepted 2026-12-28
- Task relation: plan item: plan_projektu_6_loop2.md — czekaj-na-komplet
- Product repository: mariusznazar/loop2
- Process pin: `bc3ad67ededbeea53e6687c27bc387b96603abf7`
- Target branch and base: main, `b36ae9aa2`
- Task branch: task/czekaj-na-komplet
- Status: running

## Two questions at start

- Trust boundary: yes — the saved game read from outside (`src/browser/sim/saved-game.ts` and the carried-save files, a new save version); every code review checks crafted input there.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the task document settles behaviour, texts and placement; the open points of the reconciliation are settled in the questions table; how the state holds a waiting loop is a choice of how to make what D-241 (new sentence) settles
- Reserved choice: none
- Execution route and reason: planned slices; fifteen points across the saved game, the loop and camp passing, the judging, the send card, Siedziba, the report and five foundation entries are more than one agent holds
- Author: pending
- Strongest class: session 471315cd: probe 1 asked for opus, worked on claude-opus-5-6; fixed claude-opus-5-6 (the user named opus at the start)
- Plan: 19 slices, all fit (13, 14, 15 by ranges of one stylesheet); no new decision entry, no invariant
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: pending
- Review rounds:
  - findings `reports/review-slice1-findings.md`: slice 1 (row 1 of Slices).
  - review `reports/review-slice3-report.md`, PASS: slice 3, range 3678c6639..b49f332a4.
  - review `reports/review-slice8-report.md`, PASS: slice 8, range c8e45ed57..e1c120f68.
  - review `reports/review-slice9-report.md`, PASS: slice 9, range e1c120f68..a75f4a3b5.
- Weakest-point checks: pending

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | b36ae9aa2 | the-way-stage, asked for opus | none | 9e65fe75c | foundation_check 0 errors; no place outside to settle but comments of Slice 16's files | judged with slice 1 |
| 1 | b36ae9aa2 | cheaper, worked on haiku | trust boundary | 12b1d46cb (fix daedc4d6c) | passed; testing.md row added on send-back | FAIL (D-447 Verification), fix daedc4d6c, PASS; 6 Minor and 3 out of scope in reports/review-slice1-report.md |
| 2 | daedc4d6c | cheaper, asked for haiku | none | 3678c6639 | passed; report was written into the main checkout's .runs and moved | judged by the whole-change review |
| 3 | 3678c6639 | same, asked for sonnet | trust boundary | b49f332a4 | passed; 157/157 and 256/256 focused | PASS b49f332a4, no findings (reports/review-slice3-report.md) |
| 4 | b49f332a4 | same, asked for sonnet | none | 9030ca7dc | passed; src/browser/sim/tutorial.ts changed outside Change (a refused send left a broken run), for the whole-change review | judged by the whole-change review |
| 5 | 9030ca7dc | strongest, asked for opus | none | b7d5a3fec | passed; camp-minutes.ts changed outside Change (stale satiety at the camp); Verification fields of D-179, D-241, D-243, D-453, D-460, D-546, D-1010 left for the return step | judged by the whole-change review |
| 6 | b7d5a3fec | strongest, asked for opus | none | 17adaad3d | passed; 197/197; did part of Slice 7 (things taken at a setting off counted in the report's chest change) | judged by the whole-change review |
| 7 | 17adaad3d | strongest, asked for opus | none | c8e45ed57 | passed; 140/140; catch-up 2.9-4.0 s median (max 4.6 s) in the task's two arrangements, limit 5 s | judged by the whole-change review |
| 8 | c8e45ed57 | same, asked for sonnet | trust boundary | e1c120f68 | passed; 157/157; D-546 Verification sentence left for the return step | PASS e1c120f68; 3 Minor, 1 out of scope (reports/review-slice8-report.md) |
| 9 | e1c120f68 | same, asked for sonnet | trust boundary | a75f4a3b5 | passed; 352/352 and 312/312 | PASS a75f4a3b5; 2 Minor (reports/review-slice9-report.md) |
| 10 | a75f4a3b5 | same, asked for sonnet | none | afdfc7abe | passed; 173/173; sweep of two programs with a take list identical to the base | judged by the whole-change review |
| 11 | afdfc7abe | same, asked for sonnet | none | a44bf54b8 | passed; 53/53 | judged by the whole-change review |
| 12 | a44bf54b8 | same (raised from cheaper), asked for sonnet | none | 958b90398 | passed; 91/91, walk in both layouts | judged by the whole-change review |
| 13 | 958b90398 | same, asked for sonnet | none | 13442fb01 | passed; 280/280, walk in both layouts; D-1022 Verification left for the return step | judged by the whole-change review |
| 14 | 13442fb01 | same, asked for sonnet | none | a5486c9c5 | passed; 99/99, walk passed except point 15: button bottom at 934 px (817 without the rule list), 820 px with the smallest tiles; look unchanged | judged by the whole-change review |
| 15 | a5486c9c5 | same, asked for sonnet | none | c630a00ce | passed; 308/308 and walk; styles.css, pick-samples.tsx, shared-controls.test.mjs, run-entry.ts (comment) changed outside Change; repeat with game.ts got slice 20; end window not re-measured when the sentence appears | judged by the whole-change review |
| 16 | c630a00ce | same, asked for sonnet | none | 50a6cf632 | passed; 158/158 and walk; headquarters.tsx comment given to slice 17, repeat in waited-things.ts to slice 20 | judged by the whole-change review |
| 17 | 50a6cf632 | same, asked for sonnet | none | c35754c7f | passed; 118/118 and walk 6/6; team-lines.ts untouched (slice 18 moves the screen Postać); waiting-character.test.mjs changed outside Change | judged by the whole-change review |
| 18 | c35754c7f | same (raised from cheaper), asked for sonnet | none | 107176e4f | passed; 91/91 and walk; repeat of the card's lines and unreachable loopLine branch got slice 21; on a phone „Zatrzymaj” stands below the waiting lines, for the review | judged by the whole-change review |
| 19 | 107176e4f | same, asked for sonnet | none | 0e7bf2f63 | passed; 67/67 and 106/106, walk; game-saver.ts and state-store.test.mjs changed outside Change; two concerns for the review (a loop stopped by death says nothing of waiting; setting off in the last minute counts as waited whole) | judged by the whole-change review |
| 20 | 0e7bf2f63 | cheaper, asked for haiku | none | 63a64d162 | passed; 75/75 | judged by the whole-change review |
| 21 | 63a64d162 | same, asked for sonnet | none | e9ed291ed | passed; 148/148 and walk identical before and after; waiting-block.css and index.html added outside Change | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 02:02 | cleanup of finished cycles | orchestrator | `remove_merged_worktrees.py --apply --target main`, exit 0 | removed nowa-postac-sie-przedstawia | ok |
| 02:03 | model probe 1 | the-way-stage, claude-opus-5-6 | answer `ready` | ready | opus fixed as strongest |
| 02:05 | reconciliation of the task with main (asked for by the user) | the-way-stage, asked for sonnet | reports/reconcile-handoff.md | reports/reconcile-report.md | corrections and six open points; task.md Context rewritten |
| 02:20 | questions to the day advisor (the user's route) | orchestrator | two questions on the camp-use hint | answered | 1a with a sentence for an empty chest, 2a; written into task.md as 14 and 15 |
| 02:30 | planner | the-way-stage, asked for opus | reports/planner-handoff.md | plan.md, reports/planner-report.md | pending |
| 02:55 | plan review | orchestrator | plan.md against task, reconcile report and settlements; D-1011 and D-1015 added to Read of slices 5, 14, 16; size script again, all fit | plan.md, plan-size.md | go-ahead, provisional |
| 02:57 | Foundation entries | the-way-stage, asked for opus | reports/foundation-handoff.md | reports/foundation-report.md | pending |
| 03:10 | Foundation entries returned | the-way-stage, opus | | reports/foundation-report.md, commit 9e65fe75c | done with concerns (Q7, Q8); slice 1 next |
| 03:11 | slice 1 | the-way-stage, asked for haiku | reports/executor-1-handoff.md | reports/executor-1-report.md | pending |
| 03:30 | slice 1 returned | haiku | resumed once for the guidelines/testing.md row | reports/executor-1-report.md, 4ba9f6974, 12b1d46cb | mechanical check passed; guidelines/testing.md changed outside Change on the orchestrator's send-back |
| 03:31 | review of slice 1 (trust boundary) | the-way-stage, asked for sonnet | reports/review-slice1-handoff.md | reports/review-slice1-report.md | pending |
| 03:42 | review of slice 1 returned | sonnet | | reports/review-slice1-report.md | FAIL 12b1d46cb: 1 Important (D-447 Verification), 6 Minor, 3 out of scope; fix next |
| 03:43 | fix of slice 1 findings | the-way-stage (foundation writer resumed), opus | reports/foundation-fix-handoff.md, reports/review-slice1-findings.md | reports/foundation-fix-report.md | pending |
| 03:55 | slice 2 | the-way-stage | reports/executor-2-handoff.md | reports/executor-2-report.md | pending, base daedc4d6c |
| 04:05 | slice 3 | the-way-stage | reports/executor-3-handoff.md | reports/executor-3-report.md | pending, base 3678c6639 |
| 04:20 | review of slice 3 | the-way-stage, asked for sonnet | reports/review-slice3-handoff.md | reports/review-slice3-report.md | pending, 3678c6639..b49f332a4 |
| 04:30 | slice 4 | the-way-stage | reports/executor-4-handoff.md | reports/executor-4-report.md | pending, base b49f332a4 |
| 04:40 | slice 5 | the-way-stage | reports/executor-5-handoff.md | reports/executor-5-report.md | pending, base 9030ca7dc |
| 04:55 | slice 6 | the-way-stage | reports/executor-6-handoff.md | reports/executor-6-report.md | pending, base b7d5a3fec |
| 05:05 | slice 7 | the-way-stage | reports/executor-7-handoff.md | reports/executor-7-report.md | pending, base 17adaad3d |
| 05:30 | slice 8 | the-way-stage | reports/executor-8-handoff.md | reports/executor-8-report.md | pending, base c8e45ed57 |
| 05:50 | review of slice 8 | the-way-stage, asked for sonnet | reports/review-slice8-handoff.md | reports/review-slice8-report.md | pending, c8e45ed57..e1c120f68 |
| 06:00 | slice 9 | the-way-stage | reports/executor-9-handoff.md | reports/executor-9-report.md | pending, base e1c120f68 |
| 06:35 | review of slice 9 | the-way-stage, asked for sonnet | reports/review-slice9-handoff.md | reports/review-slice9-report.md | pending, e1c120f68..a75f4a3b5 |
| 06:50 | slice 10 | the-way-stage | reports/executor-10-handoff.md | reports/executor-10-report.md | pending, base a75f4a3b5 |
| 07:00 | slice 11 | the-way-stage | reports/executor-11-handoff.md | reports/executor-11-report.md | pending, base afdfc7abe |
| 07:10 | slice 12 | the-way-stage | reports/executor-12-handoff.md | reports/executor-12-report.md | pending, base a44bf54b8 |
| 07:10 | class of slice 12 and 18 | orchestrator | raised from cheaper to same: each reads about 138 000 tokens and walks the change in a real browser | — | retry would cost a second walk |
| 07:25 | slice 13 | the-way-stage | reports/executor-13-handoff.md | reports/executor-13-report.md | pending, base 958b90398 |
| 07:40 | slice 14 | the-way-stage | reports/executor-14-handoff.md | reports/executor-14-report.md | pending, base 13442fb01 |
| 07:55 | slice 15 | the-way-stage | reports/executor-15-handoff.md | reports/executor-15-report.md | pending, base a5486c9c5 |
| 08:25 | slice 15 returned, resumed for run-entry.ts comment; slice 20 added to the plan | orchestrator | reports/executor-15-report.md, plan.md | | pending |
| 08:35 | slice 16 | the-way-stage | reports/executor-16-handoff.md | reports/executor-16-report.md | pending, base c630a00ce |
| 08:50 | slice 17 | the-way-stage | reports/executor-17-handoff.md | reports/executor-17-report.md | pending, base 50a6cf632 |
| 09:00 | day advisor changed the order | orchestrator | this task merges before the cook's dishes; take main after the last slice, saved game 40, decisions from D-1022; point 15 accepted as not done, one sentence in the request | | noted |
| 09:15 | slice 18 | the-way-stage | reports/executor-18-handoff.md | reports/executor-18-report.md | pending, base c35754c7f |
| 09:30 | slice 19 | the-way-stage | reports/executor-19-handoff.md | reports/executor-19-report.md | pending, base 107176e4f |
| 09:45 | slice 20 | the-way-stage | reports/executor-20-handoff.md | reports/executor-20-report.md | pending, base 0e7bf2f63 |
| 09:55 | slice 21 | the-way-stage | reports/executor-21-handoff.md | reports/executor-21-report.md | pending, base 63a64d162 |
| 10:10 | slice 21 returned; review of the whole change | the-way-stage, asked for opus | reports/review-whole-handoff.md | reports/review-whole-report.md | pending, b36ae9aa2..e9ed291ed |
| 10:35 | whole-change review returned | opus | | reports/review-whole-report.md | PASS e9ed291ed, 17 Minor, 1 out of scope; StrykerJS not run, question sent to the day advisor |
| 10:36 | fix of the Minor findings | the-way-stage, asked for sonnet | reports/fix-whole-handoff.md, reports/review-whole-findings.md | reports/fix-whole-report.md | pending |
| 10:45 | day advisor on StrykerJS | orchestrator | run it on the functions that decide waiting, 2 processes, memory limit, 60 minutes at most, after the fix; name what was checked, what survived and what was not covered; the uncovered rest stands as not waived by a human | | run after the fix returns |
| 11:00 | fix of the Minor findings returned | sonnet | | reports/fix-whole-report.md, a1474ccda, 7559bba9c | done, all 17 |
| 11:01 | review of that fix | the reviewer of the whole change, resumed, opus | message with the range | reports/review-whole-fix-report.md | pending |
| 11:02 | StrykerJS on the waiting functions | orchestrator, through the queue | .runs/stryker/driver.py | .runs/stryker/*.log | running |
| 11:03 | return step | the-way-stage, asked for sonnet | reports/return-handoff.md | reports/return-report.md | pending |
| 11:12 | review of the fix returned | opus | | reports/review-whole-fix-report.md | PASS 7559bba9c, all 17 fixed; one Minor outside the diff: in the end window „Zakończ” stands lower than „Restart” while the sentence stands (not checked in a browser) |
| 11:20 | return step returned | sonnet | | reports/return-report.md, c2e9d3216 | done; review of its range next |
| 11:21 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md | reports/review-return-report.md | pending |
| 11:35 | review of the return step returned | opus | | reports/review-return-report.md | FAIL c2e9d3216, 1 Important (D-287 Verification), 1 Minor; sent back to the return agent |
| 11:45 | fix of the return step | the same agent | message | reports/return-fix-report.md | 68c1b7e22; review of its range pending |
| 11:55 | renumbering D-1021 and merge of origin/main 459233816, in a second worktree beside the mutation run | the-way-stage, asked for sonnet | reports/merge-handoff.md | reports/merge-report.md | pending |
| 12:00 | review of the return fix returned | opus | | reports/review-return-fix-report.md | PASS 68c1b7e22 |
| 12:40 | merge and renumbering returned; reconciliation: D-1021 -> D-1022 | sonnet | | reports/merge-report.md, 9dc2cb21f, 2bfeea32b | done; saved game 40; branch fast-forwarded |
| 12:41 | StrykerJS returned (before the merge) | orchestrator | | .runs/stryker/*.json | 47 of 60 minutes; 471 mutants and 22 of the wait of a kept save: survivors to classify |
| 12:42 | review of the merge | the-way-stage, fresh, asked for opus | reports/review-merge-handoff.md | reports/review-merge-report.md | pending |
| 12:43 | gaps of the mutation run | the-way-stage, asked for sonnet | reports/gaps-handoff.md | reports/gaps-report.md | pending |
| 13:00 | review of the merge returned | opus | | reports/review-merge-report.md | PASS 2bfeea32b, 1 Minor (the kept document of version 39 holds none of the furnace pieces), added to the gaps agent's work |
| 13:25 | gaps of the mutation run returned | sonnet | | reports/gaps-report.md, 6696cbca5, 6d22fcfca | done; one real gap, 28 survivors classified; review of the range pending |
| 14:10 | review of the gap commits returned | opus | | reports/review-gaps-report.md | PASS 6d22fcfca, 1 Minor (comments of two test files), left in the request |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Where the missing-things sentence stands on the card | directly under the main button; „Wejdzie: …” does not stand while the komplet is incomplete | task point 3 and question 9 | in place of „Wejdzie: …” above the warnings | a sentence moved | the send card slice |
| Q2 | Hint „zostaw co najmniej N” with none of the thing in the chest | stands with „gdy rzecz będzie w skrzynce, ustaw …” | day advisor, not confirmed by Mariusz; task question 14 | hint only with one piece held | a text | Siedziba slice |
| Q3 | Whether a lighting counts as the camp using a thing | yes, every rule that takes or wears it | day advisor, not confirmed by Mariusz; task question 15 | only eating, fuel, ingredients | a condition | Siedziba slice |
| Q4 | Which case point 15 is for | 1280 x 720, three characters; where only a rebuild of the card would do it, leave it and say so in the request | task point 15 | every list length and team size | a layout tweak | send card slice |
| Q5 | The minute in which a run ends and waiting begins | the komplet is checked at the end of the run; camp life starts by the code's existing order for that minute | task points 5 and 31; sim/loop.ts | an extra camp minute in the end's minute | a minute of camp work | loop slice |
| Q6 | Phone bar with both the missing things and the unusable-rules note | both stand, the missing things as its own line | task point 3; reconcile correction 20 | one replaces the other | a line | send card slice |
| P1 | Planner's choices (plan.md, „Choices”, 13 rows) | accepted as they stand | plan review | the ways each row rejects | as each row gives | all slices |
| Q7 | Row 11 did not fit D-329 (595 of 600 words) | a new decision D-1022 narrows D-329; renumber at the merge (task/rzeczy-z-pieca and task/potrawy-kucharza use the number) | foundation report | cutting D-329 | a renumbering | Slices 4, 13, 14 |
| Q8 | D-447 now also narrows D-280, D-330 and D-520; D-520's only source is Slice 16 | kept; named to the human in the request | foundation report | a narrower sentence | a tutorial step for a waiting character | Slice 16, request |
| Q9 | A variant outside the acceptance criterion (sets whole almost at once) takes 6.2 s, and 12 loops with no waiting take 6.3-7.4 s, over 5 s already on the base | slice accepted; the pre-existing time goes to the request as a finding outside the task (D-247) | reports/executor-7-report.md, executor-7-measure.txt | making map runs cheaper in this task | a slower catch-up stays unnoticed | request |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | the human, accepted 2026-12-28 | — |
| plan and size report | plan.md, plan-size.md | planner, opus | orchestrator's plan review |
| foundation entries | 9e65fe75c, daedc4d6c | foundation step, opus | with slice 1: PASS after one fix |
| the slices | 12b1d46cb..e9ed291ed | executors, per the Slices table | slices 1, 3, 8, 9 PASS; whole change PASS |
| fix of the whole-change review | a1474ccda, 7559bba9c | sonnet | PASS |
| return step | c2e9d3216, 68c1b7e22 | sonnet | FAIL, then PASS |
| renumbering and merge | 9dc2cb21f, 2bfeea32b | sonnet | PASS |
| gaps of the mutation run | 6696cbca5, 6d22fcfca | sonnet | PASS, 1 Minor |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| `heavy.py -- npm ci` | orchestrator, b36ae9aa2 | 0 | — |
| build and focused tests per slice, walks in the browser | executors and reviewers, per the reports | 0 | point 15 of the task not met (slice 14) |
| all tests/sim and tests/view, size and table tests, ESLint, Prettier, foundation_check.py, check_instructions.py | merge agent, 2bfeea32b | 0 (2 warnings of check_instructions.py) | tests/quality as a whole |
| StrykerJS over the functions that decide waiting | orchestrator, 68c1b7e22 | 0, 47 min, 28 survivors classified | the other changed functions of the simulation |
| `review_reminder.py origin/main` | orchestrator, 6d22fcfca | reminder: yes (174 merges, tag 2026-11-13); an open backlog line of the review exists, so the request says nothing | — |
| `request_check.py`, `private_paths_check.py` on request.md | orchestrator | 0, 0 | — |
| `npm test`, the full gate | — | not run on this computer | CI is the final gate |

## Return step

- Foundation compared with code: done, c2e9d3216 and 68c1b7e22 (reports/return-report.md, return-fix-report.md)

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/291, opened as a draft
- Description: request.md; request_check.py exit 0, private_paths_check.py exit 0, 2 runs each
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - potrawy-kucharza, task/potrawy-kucharza: uncommitted changes, commits not on origin, not merged
  - rzeczy-z-pieca, task/rzeczy-z-pieca: commits not on origin, not merged
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/executor-12-report.md: The styleguide gives no text role for „czeka na komplet” and no source gives the switch's accessible name; see Choices.
  - reports/executor-12-report.md: The task asks to walk "for the copy during a map run", while the section stands only on Programy, which shows the saved program (D-180: the plan of the copy is not changed during a map run). Walked as the change of the saved program beside a running copy.
  - reports/executor-15-report.md: The slice's *Change* does not list `styles.css`, the page of every state and the shared controls' test, which the new line of the menu needs.
  - reports/executor-15-report.md: `.claude/skills/loop2-play/SKILL.md` "Compose a game state" does not say that a piece-by-piece item in a composed chest needs its entry in `chestPieces`; without it the game refuses the document.
  - reports/executor-2-report.md: The convention for the status of a new simulation module in `coding-simulation-module.md` is not written down. I chose `copy`; the handoff does not settle it.
  - reports/executor-2-report.md: Which map a loop with no run goes to: not found in this slice's text. The plan places it in Slice 5 (`waiting.mapId`).
  - reports/executor-21-report.md: The slice's *Change* lists no new stylesheet and no `index.html`, while the styleguide requires a sheet of its own for a shared part.
  - reports/executor-8-report.md: The handoff's range `carried-save.ts:773-948` does not exist at HEAD (614 lines); the passage was found by name (`carriedGame`, `carriedSave`).
  - reports/executor-9-report.md: "a map the game has and has opened" in the slice's Goal does not say which of the game's lists "opened" means; see the choices above.
  - reports/fix-whole-report.md: The first walk inputs were refused by the load with `shape`: a chest holding `flint` as a count only. My guess, not verified, is that flint is kept piece by piece; the walk uses berries alone.
  - reports/fix-whole-report.md: Both screenshots show „Nie udało się zapisać postępu”. My guess, not verified, is the walk's moved page clock.
  - reports/foundation-report.md: What was weighed for the parts from "Decisions in play" is kept nowhere in the task; their *Rejected* says `unknown` for that part.
  - reports/gaps-report.md: The handoff's „condition -> true” survivor of `waiting-loop.ts:51` is not in the run's report as described (see above).
  - reports/merge-report.md: The handoff names the method by `.the-way/...`; in a fresh second worktree it does not exist until the submodule is initialized.
  - reports/planner-report.md: A script or test that measures the catch-up of D-247: none found under `tests/` or `scripts/`; the measurement is by hand.
  - reports/planner-report.md: `restart` in `src/browser/view/over-screen.tsx`: not found; „Restart” stands in the header, the menu „⋯” and the window of the end only.
  - reports/planner-report.md: The 878, 719 and 857–868 px of point 15: no source but the task.
  - reports/reconcile-report.md: 878 px, 719 px, 857-868 px: not found in the body of PR 289 (`gh pr view 289`).
  - reports/review-return-fix-report.md: No separate findings file was named; I took the two findings of `review-return-report.md`.
  - reports/review-return-report.md: The dispatch names no foundation entries by identifier and no guideline file; I took the four entries the diff changes and those the changed comments name.
  - reports/review-slice1-report.md: `.the-way/elements/decision/template.md` is not at that path; the form of *Verification* was judged by the review method's own rules.
  - reports/review-slice8-report.md: `carried-save.ts:773-948` does not exist at the head (614 lines); found by name.
  - reports/review-whole-report.md: The handoff allows only focused checks, while `guidelines/testing.md` has the reviewer of the whole change run StrykerJS and allows no skipping without the human's consent; which one holds is not said.
