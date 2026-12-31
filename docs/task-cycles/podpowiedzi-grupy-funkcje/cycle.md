# Cycle record — loop2: samouczek podpowiada grupy i funkcje wtedy, gdy program gracza ich potrzebuje

- Task source: the task's note in the author's backlog, accepted 2026-12-30 by the day advisor for the author
- Task relation: independent
- Product repository: github.com/mariusznazar/loop2
- Process pin: `d1746f451396b8a38e49c22eb75156fcd703d8ed`
- Target branch and base: main, `089ac980dfa8f15078fb590a7928995da9896a1a`
- Task branch: task/podpowiedzi-grupy-funkcje
- Status: running

## Two questions at start

- Trust boundary: no — the task changes the tutorial's hints, the placing of a step's frame, scene landscape data and a header's height; none of these files is a trust boundary of the part map, and the saved game's shape does not change.
- Irreversible operation: no

## Spec and execution route

- Open design choice at start: none — the seven rows of *Settlements to record* and the answered questions settle every entry and way; where the hint names, the reading of the program and the frame's placing lie in code is a choice of how.
- Reserved choice: none
- Execution route and reason: planned slices — a phone layout fix of the frame's placing, two new hints with their reading, words and tracking, seven foundation rows and three side items are more than one agent holds; the task also asks for point 1 as a first, separate piece.
- Author: none on the planned route
- Strongest class: probe 1 asked for opus, the agent worked on claude-opus-5-6; fixed: opus (session 11ed4154)
- Plan: 8 slices; size report: every slice fits; returned once to the planner for WAY-406 (walks of slices 1 and 2); go-ahead provisional
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification
- Whole-change review: reports/review-whole-report.md, PASS 2c3e5b097 on 089ac980d..2c3e5b097, by a reviewer on claude-opus that made none of the change; every task item, settlement row and criterion met
- Review rounds:
  - findings `reports/review-whole-findings.md`: nine Minor findings of the review of the whole change, fixed alone with no blocking finding (7ac7f6c42 to eff25be47); the same reviewer on range 2c3e5b097..eff25be47: PASS, reports/review-fix-report.md
- Weakest-point checks: the unread D-425, D-516 and D-931 read whole after the reviews by the whole-change reviewer, PASS d230a9a1f, reports/review-whole-gap-report.md

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 089ac980d | strongest, the-way-stage, asked for opus | — | c32fb13eb | done with concerns: 7 rows as D-1190 to D-1192, D-536, D-482; D-1193 split off D-536; 7 test quotations left to slices 1 and 4; plan's Goals of slices 1 and 4 given them | judged with slice 1's range by the whole-change review |
| 1 | c32fb13eb | same, the-way-stage, asked for sonnet | none | 8d0a2164e | clean tree, non-empty range, files within *Change*; report returned once for missing exit codes; side observation for the review: a later step's dimming lies over an open sheet | judged by the whole-change review |
| 2 | 8d0a2164e | cheaper, the-way-stage, asked for haiku | none | b1b6caf62 | clean tree, non-empty range, files within *Change*; returned once to read the guidelines and walk; moment-end case of the walk not reached, held by a test in jsdom | judged by the whole-change review |
| 3 | b1b6caf62 | same, the-way-stage, asked for sonnet | none | 6d8143e9e | clean tree, non-empty range; beyond *Change*: tutorial-reach.ts and tutorial-step.test.mjs (named in its report); found a defect of slice 2's scroll before fonts load and mended it; acceptance criterion 2 held in jsdom only; styleguide from line 1119 unread | judged by the whole-change review |
| 4 | 6d8143e9e | cheaper, the-way-stage, asked for haiku | none | b27ea41c5 | clean tree, non-empty range, files within *Change*; a phone header of a group is now three lines always; amber frame not looked at (moved to slice 8's walk); window's scroll held in jsdom only | judged by the whole-change review |
| 5 | b27ea41c5 | cheaper, the-way-stage, asked for haiku | none | 6a4c2a337 | clean tree, non-empty range, files as *Change*; wrote logs into the session's scratch directory, outside its directory under .runs | judged by the whole-change review |
| 6 | 6a4c2a337 | cheaper, the-way-stage, asked for haiku | none | 801f7692e | clean tree, files within *Change*; returned once for the look at the map; its Edit calls on hints.ts had written into the main checkout; look at the map done: far trees seen, not moved | judged by the whole-change review |
| 7 | 801f7692e | cheaper, the-way-stage, asked for haiku | none | 46554b638 | clean tree, non-empty range; beyond *Change*: tutorial-tracker.ts (two type lines); a defect with `{imię}` in a typed name given to slice 8 | judged by the whole-change review |
| 8 | 46554b638 | same, the-way-stage, asked for sonnet | none | c669047e9 | clean tree, non-empty range; beyond *Change*: tutorial-moments.ts (a comment and a list); report returned once for a missing exit code | judged by the whole-change review |

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-30 | start | orchestrator | task.md | — | worktree from main at 089ac980d; remove_merged_worktrees.py --apply --target main, exit 0, removed two directories of merged tasks |
| 2026-12-30 | model probe 1 | the-way-stage, asked for opus | answer `ready` | — | worked on claude-opus-5-6 |
| 2026-12-30 | plan | the-way-stage, asked for opus | reports/planner-handoff.md, plan-task, task.md | reports/planner-report.md | done with concerns; corrected once (slices 1 and 2 walk their own change); plan reviewed |
| 2026-12-30 | foundation entries | the-way-stage, asked for opus | reports/foundation-handoff.md, make-change, foundation_step | reports/foundation-report.md | done with concerns, c32fb13eb; D-1193 named outside its files settled by the Goals of slices 1 and 4 |
| 2026-12-30 | slice 1 | the-way-stage, asked for sonnet | reports/slice-1-handoff.md, make-change | reports/slice-1-report.md | done with concerns, 8d0a2164e; unchecked: a real open sheet beside a later step, the map page with the pinned bar |
| 2026-12-30 | slice 2 | the-way-stage, asked for haiku | reports/slice-2-handoff.md, make-change | reports/slice-2-report.md | done with concerns, b1b6caf62; walk not done, guidelines unread; resumed to read, walk and lint |
| 2026-12-30 | slice 3 | the-way-stage, asked for sonnet | reports/slice-3-handoff.md, make-change | reports/slice-3-report.md | done with concerns, 6d8143e9e (the handoff file was written a moment after the dispatch, a hook having blocked the first command) |
| 2026-12-30 | slice 4 | the-way-stage, asked for haiku | reports/slice-4-handoff.md, make-change | reports/slice-4-report.md | done with concerns, b27ea41c5; amber frame unchecked, given to slice 8 |
| 2026-12-30 | slice 5 | the-way-stage, asked for haiku | reports/slice-5-handoff.md, make-change | reports/slice-5-report.md | done, 6a4c2a337 |
| 2026-12-31 | slice 6 | the-way-stage, asked for haiku | reports/slice-6-handoff.md, make-change | reports/slice-6-report.md | done with concerns, 801f7692e; look at the map not done; resumed. The orchestrator restored src/browser/sim/data/hints.ts in the main checkout, where the slice's Edit calls had written the same change that 801f7692e holds |
| 2026-12-31 | slice 7 | the-way-stage, asked for haiku | reports/slice-7-handoff.md, make-change | reports/slice-7-report.md | done, 46554b638 |
| 2026-12-31 | slice 8 | the-way-stage, asked for sonnet | reports/slice-8-handoff.md, make-change | reports/slice-8-report.md | done, c669047e9; foundation check: 13 errors in slice 6's test, given back to slice 6; two findings of the walk (the last sentence of point 9 with variables; the changed rule's frame dim under a step) |
| 2026-12-31 | slice 6, repair | the-way-stage, asked for haiku, resumed | message | reports/slice-6-report.md | done, 2c3e5b097; foundation check 0 errors |
| 2026-12-31 | all tests in CI after the last slice | orchestrator | workflow tests.yml on task/podpowiedzi-grupy-funkcje-run-1 at 2c3e5b097 | https://github.com/mariusznazar/loop2/actions/runs/52868568110 | success, all four parts; the branch of the run deleted |
| 2026-12-31 | whole-change review | the-way-stage, asked for opus | reports/review-whole-handoff.md, review-change | reports/review-whole-report.md | PASS 2c3e5b097, 9 Minor within the task; 75/75 mutants of program-advice.ts killed; styleguide and part of the foundation read by sections |
| 2026-12-31 | fix of the Minor findings | the-way-stage, asked for sonnet | reports/fix-handoff.md, reports/review-whole-findings.md, make-change | reports/fix-report.md | done, 7ac7f6c42 5bc3cced1 29ab938b1 eff25be47; all nine fixed |
| 2026-12-31 | review of the fix | the reviewer of the whole change, resumed | message naming reports/review-whole-findings.md, review-change, range 2c3e5b097..eff25be47 | reports/review-fix-report.md | PASS eff25be47, no new finding |
| 2026-12-31 | return step | the-way-stage, asked for sonnet | reports/return-handoff.md, return_step.md, foundation_step.md | reports/return-report.md | done with concerns, b417cdf28; P-7 has no words in D-1192 |
| 2026-12-31 | review of the return step | the-way-stage, asked for opus | reports/review-return-handoff.md, review-change, range eff25be47..b417cdf28 | reports/review-return-report.md | FAIL b417cdf28: one blocking, two Minor |
| 2026-12-31 | fix of the return step's finding | the agent of the return step, resumed, sonnet | message naming reports/review-return-findings.md, make-change | reports/return-fix-report.md | done, d230a9a1f; four tests added |
| 2026-12-31 | review of that fix | the reviewer of the return step, resumed | message naming reports/review-return-findings.md, range b417cdf28..d230a9a1f | reports/review-return-fix-report.md | PASS d230a9a1f, no new finding; the two Minor of the first review of the return step stay, listed in the request |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| C-1 | Do the *Context* items from PR 309, 312 and 315 belong to the work? (task, *Context*) | Yes: the task words each as work to do with this change. | „do poprawienia w pierwszym kawałku”, „osobny drobny kawałek przy okazji”, „przy okazji pierwszego kawałka na telefonie” | leave them for another task | three small changes the human did not expect in the request | planner |
| C-2 | Point 9: do the words with „zapisz program” stand on the whole run screen, or only where the run screen edits the copy? (planner, P-9) | Only over the copy to be saved; over a saved program shown in a run, the words of the screen Programy. The task note's point 9 was corrected to say so. | day advisor session, answering for the author, unconfirmed by the author, 2026-12-30: „a”; src/browser/view/program-panel.tsx edits a saved program directly on the run screen | the words for a run on the whole run screen | one sentence too many or too few in one case | slices 7 and 8 |
| P-1 | plan's choice | The blank room is padding at the end of the page, as high as the frame, its 8 px to the edge, its 12 px to an element above it and the zones pinned under it, given by the step's control through one custom property on the page's root and read in `src/browser/styles.css`; it is there before the first scroll is measured and goes only when the hint goes. | plan.md, Choices | blank room as an element of its own in the page; or room only while the frame is at the bottom, which the task excludes | the page's end is a little too long or short; one rule of style to mend | slices (provisional go-ahead) |
| P-2 | plan's choice | The step's control finds an open bottom sheet in the page's body by its class `.over-screen-sheet` and treats it as a zone kept clear; no other part has to report it. | plan.md, Choices | the sheet itself carries `data-tutorial-clear`; the layer looks for marks inside the game's element and the sheet stands in the body, so its search would have to widen for every mark | a new kind of bottom panel with another class would be covered until it is named | slices (provisional go-ahead) |
| P-3 | plan's choice | While no room is left above an open sheet the step draws neither its frame nor its lit element, keeps its moment, and does not count as shown; the layer tells the tracker that a hint has stood only when the step's control says that its frame stands. | plan.md, Choices | the tracker learns of sheets and lets no hint stand; it would then need the measured height of the frame | a hint counts as shown though it was not seen, or waits for ever; the walk and the layer's test show it | slices (provisional go-ahead) |
| P-4 | plan's choice | Before the blank room goes, the step's control scrolls the page back itself through `scrollPageForHint` by what the page loses, so that the browser's own correction does not close an open sheet. | plan.md, Choices | `over-screen.tsx` told to ignore any scroll at the end of the page; a scroll of the player there would then not close the sheet | an open sheet closes once at „Rozumiem” at the end of the page | slices (provisional go-ahead) |
| P-5 | plan's choice | The effects by which the program panel reports its advice move into a hook in a new file `src/browser/view/program-advice-report.ts`, and the progress of a path of steps inside `createTutorialTracker` moves into a function of its own in `src/browser/view/tutorial-tracker.ts`. | plan.md, Choices | adding first and splitting after; `ProgramPanelView` has 195 code lines of the 200 allowed and the addition is estimated at 15 to 25, `createTutorialTracker` 196 and 4 to 8 | one more move of code, with no effect on the player | slices (provisional go-ahead) |
| P-6 | plan's choice | The readings of the program stand in one new pure file `src/browser/sim/program-advice.ts`; the new hints are `sameRules` and `longGroup`, of a new kind of hint `programAdvice`, with moments of the same names and the elements `sameRulesHeader` and `longGroupHeader`. | plan.md, Choices | one file for each reading, or both in `shared-condition.ts`, whose subject is the common condition | a rename; the names of the hints enter the saved game, so after release a rename of them is a change of the game's data | slices (provisional go-ahead) |
| P-7 | plan's choice | The tracker holds one advice at a time. A closing leaves the advice that stands on the screen as long as it fits; otherwise it takes the first of „Wspólny warunek”, „Te same reguły”, „Długa grupa” that fits and is not among the hints shown. Where none of them does, the advice held stays as it is. The advice that lost waits for the next closing, in no queue. | plan.md, Choices | taking the order anew at each closing though a hint stands; the hint read would be swapped under the player's eyes. Or the queue of D-526, which the task excludes | the second advice comes one closing later or earlier than the player might expect | slices (provisional go-ahead) |
| P-8 | plan's choice | The mark `data-tutorial` may hold several names with a space between two, as `data-tutorial-window` does, since one header may carry both new hints. | plan.md, Choices | only the advice held is marked; the panel would have to learn what the tracker holds, against today's direction of the reports | one reading of the mark to change back | slices (provisional go-ahead) |
| P-9 | plan's choice | The words for a map run (with „zapisz program”) stand where the panel shows the copy of the map run; where the run screen shows a saved program it edits that program itself, so the words of the screen Programy stand there. | plan.md, Choices | the words for a map run on the whole run screen, which point 9 of *To do* now excludes; they would tell the player to save a program that is saved as it is edited | one sentence too many or too few in one case; a condition to change | slices (provisional go-ahead) |
| P-10 | plan's choice | The other programs compared are the saved programs of the same kind in the order of their list, without the program shown and, where the copy is shown, without the program the copy came from. | plan.md, Choices | the saved program of the copy left out also where another saved program is shown; it is then truly another program | a hint more or less in one rare case | slices (provisional go-ahead) |
| P-11 | plan's choice | Before the data gain the new kind of hint, the view passes over a kind it does not know: a moment the game state does not hold and the tracker has no case for never lasts, and the layer draws nothing for a kind it has no case for. | plan.md, Choices | the data and the view in one slice, which reads more than one agent can hold | a kind of hint left out of the layer would go unseen between slices 5 and 7; slice 7 takes the pass away | slices (provisional go-ahead) |
| P-12 | plan's choice | The phone frame comes first, in three slices; the trees of „Las — rozstaje” go with the data of the hints, in the one slice of the simulation. | plan.md, Choices | the trees in a slice of their own, which adds a slice though the two fit together | the review meets the trees among the data of the hints | slices (provisional go-ahead) |
| C-3 | May the step also wait when a pinned bar leaves room above it and only the sheet takes it away? (slice 2) | Yes: it waits only where closing the sheets would give the frame a place; with the bar alone leaving no room it takes the other places. | task.md, To do, point 1, third item; D-536 | wait whenever a sheet covers the places | a hint waits where it could have stood | slice 2 |
| C-4 | The executor of slice 3 left the end of the styleguide (from line 1119) unread. | No rereading: the unread part holds sections the slice's change does not touch, and slice 4, which edits that file, reads it whole. | slice-3-report.md, Unread material | resume the executor to read it | a rule of the styleguide on the phone step missed, which the whole-change review reads | slice 3 |
| C-5 | tests/view/tutorial-layer.test.mjs:720 quotes D-536 from mid-sentence (slice 2). | Given to slice 4's Goal and Change. | foundation_check.py | resume slice 2's executor | none | slice 4 |
| C-6 | Does the phone header of a group stay three lines high always, about 22 px higher than before? (slice 4) | Yes. The request names it as a change the player sees and shows the screenshot, published by the product's route for screenshots (D-418). | day advisor session, answering for the author, unconfirmed by the author, 2026-12-30: „a — zawsze trzy linie na telefonie” | two lines with the name cut short; no change | taller headers, one CSS block to revert | request |
| C-7 | Does the last sentence of point 9, „Odtąd poprawisz je w jednym miejscu”, stay, given that the value of a variable is then set at each use? (slice 8) | It stays. Small wordings that are true and agree with the description are the orchestrator's to settle and are listed for the human under what is accepted by merging. | day advisor session, answering for the author, unconfirmed by the author, 2026-12-31: „a — zdanie zostaje bez zmian” | rewording, or a clause on the values of variables | a player who picked a variable looks for one place for the number too | request |
| C-8 | The whole-change reviewer read the styleguide and some foundation files by sections. | Accepted: the sections read are those of the change's screens. | review-whole-report.md, Unread material | resume the reviewer | a rule of another section broken | whole-change review |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | task.md | — | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| https://github.com/mariusznazar/loop2/actions/runs/52868568110 (all tests, ordered after the last slice) | GitHub Actions, 2c3e5b097 | success; parts 1-4 and tests-manual success, 00:13:44Z to 00:25:17Z, the longest part 11 min 28 s | not the final gate |
| python -B .the-way/task-cycle/review_reminder.py origin/main | orchestrator, d230a9a1f | 0; tag foundation-review/2026-11-13, 201 merges, reminder: yes; the backlog holds an open line of the review, so none written | — |
| record: remarks_check.py --apply on the original; on the copy private_paths_check.py, image_files_check.py, remarks_check.py | orchestrator | 0; 15 items added; on the copy each exit 0 (private paths run twice, the others once after the cleaning) | — |
| Final gate | GitHub Actions on the request's last head | stated in the request's Checks; its result stands there | — |

## Return step

- Foundation compared with code: done, b417cdf28; its review failed once (D-1190 to D-1192 missed unchecked parts), fixed by d230a9a1f, review of the fix PASS; reports/return-report.md

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/318, draft
- Description: request.md; request_check.py exit 0, private_paths_check.py exit 0
- Writes to the task's line in the backlog: none
- Working copies left: none
- Directories of earlier tasks kept:
  - testy-karty-i-python, task/testy-karty-i-python: uncommitted changes
  - base, detached: a base copy named for no task, which goes only with the directory that holds it
  - walka-z-zapowiedzia, task/walka-z-zapowiedzia: commits not on origin, branch not merged
- Corrections after the request opened: none
- Process remarks on the-way:
  - reports/foundation-report.md: The plan and the handoff do not say that D-536 stood at 575 of the 600 words the decisions' template allows, so its three rows forced the split into D-1193 and three more changed quotations in slice 1.
  - reports/planner-report.md: How the pace button once came out 48 × 24 px: the phone layout's rule in `src/browser/styles.css` names `.button.pace` for the least height, so the code shows no cause.
  - reports/planner-report.md: The files where the pictures of the kinds of place would change if trees move: left to the section "The still pictures of the kinds of place" that slice 6 reads.
  - reports/review-return-report.md: The author's handoff, which the return report cites for the limit on P-7, is not among the files I was given, so I could not check that limit.
  - reports/slice-1-report.md: The plan's walk asks for an open bottom sheet beside a later step and for the pinned bar of the map page; neither combination exists on any screen (see "Walk").
  - reports/slice-1-report.md: The handoff's report path lies in the record directory; `task.md` and `plan.md` were read more widely than the *Read* lines (first 80 lines of the task, the plan's slices 1–5 through one search).
  - reports/slice-2-report.md: The moment-end case in the running product: no way found to end the amber moment in a paused composed run within a reasonable time.
  - reports/slice-2-report.md: The 16× switch leaving the run paused: not explained.
  - reports/slice-2-report.md: The 1.2 s stale read after reopening the sheet: not explained beyond the slide-in animation.
  - reports/slice-3-report.md: A real sheet beside a later step: not found (concern 1).
  - reports/slice-4-report.md: Other places that state the phone header's count layout: a search of `git ls-files` for the layout's phrases found only the styleguide's program-editor line, which I changed. Nothing else found.
  - reports/slice-4-report.md: The foundation check's rule for quotations is read from its own docstring (`foundation_check.py`, lines 78–84): a quote must be a substring of a binding sentence and begin a sentence. Only the D-482 and D-536 quotes needed changing; the check now reports 0 errors.
  - reports/slice-6-report.md: The tests named by the slice's Checks that exist in the repository were all found (`tests/view/tutorial-moments.test.mjs`, `tests/view/tutorial-tracker.test.mjs`, `tests/view/tutorial-layer.test.mjs`, `tests/sim/saved-game.test.mjs`).
  - reports/slice-6-report.md: Unclear: whether a group's „number” in „w grupie 2” is its position or something the view shows (see choice 1). The task names the group by a number without saying which number.
  - reports/slice-6-report.md: Unclear: whether the decision's word „ostatnie reguły” for the split means the rules at the end of a group only when the same rules also stand at the end (the reading does not require it; the advice of point 8 says only that the last rules move).
