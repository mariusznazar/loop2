# Handoff — review of the whole change, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and range

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it, with `.the-way/task-cycle/review/whole_change.md`, which it names for the review of the whole change. You made none of the change.
- Range: `81bfa931451473bd471c0f53380ba04976f41a5a..8cce3534ac6b11223b59f8855f813df598dd4ced`.
- The frozen task, read whole: `.runs/task-cycles/katalog-przedmiotow/task.md`. No spec. The plan, read whole: `.runs/task-cycles/katalog-przedmiotow/plan.md` (its slice 11 was not made, and slices 31–33 were added while the cycle ran, 31 made last).
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` is not yours to read: what of it binds you stands below.
- You are read-only: change no tracked file.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` (the load of a saved game and the reader of previous programs) and `assets/icons/**` (files taken from outside). Check crafted input there: a saved piece with a missing, negative, non-integer, oversized or extra number, an insulation above 100, a piece in a place it does not fit, a document of an older version, a previous program with a malformed or unknown former action, an SVG file with a script, an outside reference or an event handler.
- Irreversible operation: no.

## The slices, their ranges and reviews (copied from the cycle record)

A slice whose last column does not say that it had a review of its own is judged by you alone. The columns hold the mismatches the orchestrator's mechanical check passed on, and the Minor, out-of-scope and declined findings of the slice reviews, which you grade as findings of your review.

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 81bfa931451473bd471c0f53380ba04976f41a5a (shared with slice 1) | same, the-way-stage, asked for sonnet | none | c8bbbed1 | passed (see Events) | judged by the whole-change review |
| 1 | 81bfa931 | same, the-way-stage, asked for sonnet | none | f8912f0b | passed; five tests outside the Goal's list fail through the reference programs, carried to slice 4 (Q-9) | judged by the whole-change review |
| 2 | f8912f0b | cheaper, the-way-stage, asked for haiku | trust boundary | a499b4e5 | passed; two test files outside *Change* passed to its review | `FAIL 63d6ee60` (1 Important: test documents of earlier versions rewritten), fix a499b4e5, `PASS a499b4e5`; kept for the whole-change review: Minor (testing.md cell of the reader names 15 as current; *Verification* of D-401 and D-443 says no test holds the translations; no load case of a verb with a target of another property; no walk of the pull), Minor of the fix (a long comment line); declined as outside: untargeted verbs in tests of later slices, one equivalent mutant |
| 3 | a499b4e5 | cheaper, the-way-stage, asked for haiku | none | 7c0d9e39 | passed; `acceptance` fails through the reference programs, carried to slice 4 (Q-11) | judged by the whole-change review |
| 4 | 7c0d9e39 | cheaper, the-way-stage, asked for haiku | none | f17e4fec | passed | judged by the whole-change review |
| 5 | f17e4fec | cheaper, the-way-stage, asked for haiku | none | e0661881 | passed | judged by the whole-change review |
| 6 | e0661881 | cheaper, the-way-stage, asked for haiku | none | 71b9766a | passed; the styleguide read in part (Q-14) | judged by the whole-change review |
| 7 | 71b9766a | cheaper, the-way-stage, asked for haiku | none | 9ab426a8 | passed; the styleguide read in part (Q-14) | judged by the whole-change review |
| 8 | 9ab426a8 | cheaper, the-way-stage, asked for haiku | none | 3dfd89d9 | passed; the styleguide read in part (Q-14) | judged by the whole-change review |
| 9 | 3dfd89d9 | cheaper, the-way-stage, asked for haiku | none | acaa322c | passed; the styleguide read in part (Q-14) | judged by the whole-change review |
| 10 | acaa322c | cheaper, the-way-stage, asked for haiku | none | c73c36f1 | passed; the styleguide read in part (Q-14); its report names no chronicle case for „Zasil” and „Zapal” | judged by the whole-change review |
| 11 | — | not dispatched | none | — | not made (Q-17) | — |
| 12 | c73c36f1 | cheaper, the-way-stage, asked for haiku | none | e576db65 | passed | judged by the whole-change review |
| 13 | e576db65 | cheaper, the-way-stage, asked for haiku | trust boundary | a5de8861 | passed; the credits test fails as announced until slice 14 | `PASS a5de8861`; kept for the whole-change review: Minor (the message of 6043804a says the icons are credited, which the next commit does) |
| 14 | a5de8861 | cheaper, the-way-stage, asked for haiku | none | 215ba013 | passed; ten test files outside *Change*; no walk (Q-21) | judged by the whole-change review |
| 15 | 215ba013 | cheaper, the-way-stage, asked for haiku | none | d8c823cd | passed; two test files outside *Change*; the walk showed the maps' resources | judged by the whole-change review |
| 16 | d8c823cd | cheaper, the-way-stage, asked for haiku | trust boundary | 983b2c11 | passed; the credits test fails as announced until slice 17 | `PASS 983b2c11`; kept for the whole-change review: Important outside the range (`tests/view/icons.test.mjs:346` not in Prettier's format, from slice 14) |
| 17 | 983b2c11 | cheaper, the-way-stage, asked for haiku | none | 9f6c0609 | passed after the answered question (Q-23); outside *Change* (Q-24) | judged by the whole-change review |
| 18 | 9f6c0609 | cheaper, the-way-stage, asked for haiku | none | d03e8cff | passed; four expectations outside *Change*; no walk (Q-21) | judged by the whole-change review |
| 19 | d03e8cff | same, the-way-stage, asked for sonnet | trust boundary | 16f5961f | passed; findings carried to slices 21, 24, 28, 29 | `FAIL 6c2f645a` (1 Important, contradiction), fix 64710bb5, 16f5961f, `PASS 16f5961f`; kept for the whole-change review: five Minor of the review (the version stays 16 while the piece type widens; the type names all five numbers; a row without its draws fails unnamed; a case with no decision line; hostile sweep over the club alone), one Minor of the fix (`bindingBlowsOf` and its test and a clause of D-379's *Verification* answer by the mark alone); declined to judge: five behaviours of later slices; defect left uncorrected by the fix: `bindingBlowsOf` answers by the mark alone |
| 20 | 16f5961f | cheaper, the-way-stage, asked for haiku | trust boundary | 4b55db60 | passed; the credits test fails as announced until slice 21 | `PASS 4b55db60`; declined to judge: the credits failure slice 21 repairs, the truth of the six title facts, the fit of each icon |
| 21 | 4b55db60 | same (raised from cheaper, Q-29), the-way-stage, asked for sonnet | none | 6c101f07 | passed; changes outside *Change* (Q-30) | judged by the whole-change review |
| 22 | 6c101f07 | same, the-way-stage, asked for sonnet | none | f38a7d24 | passed; walked in the running game | judged by the whole-change review |
| 23 | f38a7d24 | cheaper, the-way-stage, asked for haiku | none | d06ffcff | passed; no walk (Q-34) | judged by the whole-change review |
| 24 | d06ffcff | same (raised from cheaper, Q-35), the-way-stage, asked for sonnet | none | efaf7dcb | passed; walked in the running game, the carried cases of Q-21 and Q-34 passing | judged by the whole-change review |
| 25 | efaf7dcb | cheaper, the-way-stage, asked for haiku | none | 73eb9229 | passed; no walk (Q-38); the styleguide read in part (Q-14) | judged by the whole-change review |
| 26 | 73eb9229 | same (raised from cheaper, Q-39), the-way-stage, asked for sonnet | none | d48391f7 | passed; walked in the running game | judged by the whole-change review |
| 27 | d48391f7 | cheaper, the-way-stage, asked for haiku | none | 758fde21 | passed; no walk of the branches' words (Q-41) | judged by the whole-change review |
| 28 | 758fde21 | cheaper, the-way-stage, asked for haiku | none | 588701a0 | passed; the styleguide read in part (Q-14) | judged by the whole-change review |
| 29 | 588701a0 | same, the-way-stage, asked for sonnet | none | c9a49db0 | passed | judged by the whole-change review |
| 30 | c9a49db0 | same, the-way-stage, asked for sonnet | none | c9a49db0 (no commit) | passed: the measurement made, no map failed, no number changed | judged by the whole-change review |
| 32 | c9a49db0 | cheaper, the-way-stage, asked for haiku | none | 28547726 | passed | judged by the whole-change review |
| 33 | 28547726 | cheaper, the-way-stage, asked for haiku | none | bf3eee46 | passed; guidelines read in part (Q-14) | judged by the whole-change review |
| 31 | bf3eee46 | cheaper, the-way-stage, asked for haiku | none | 8cce3534 | passed | judged by the whole-change review |

The reports of the slice reviews: `.runs/task-cycles/katalog-przedmiotow/reports/review-2-report.md`, `review-2-fix-report.md`, `review-13-report.md`, `review-16-report.md`, `review-19-report.md`, `review-19-fix-report.md`, `review-20-report.md`; the reports of their fixes `fix-2-report.md` and `fix-19-report.md`, each with its **Defects left uncorrected**.

## Reports you read

The foundation entries (slice 1 had no review of its own): `.runs/task-cycles/katalog-przedmiotow/reports/foundation-report.md`, `foundation-report-2.md`. The executors of the slices with no review of their own (slices 24 and 26 also took walks over from earlier slices):

- slice 1: `.runs/task-cycles/katalog-przedmiotow/reports/executor-1-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-1-report-2.md`
- slice 3: `.runs/task-cycles/katalog-przedmiotow/reports/executor-3-report.md`
- slice 4: `.runs/task-cycles/katalog-przedmiotow/reports/executor-4-report.md`
- slice 5: `.runs/task-cycles/katalog-przedmiotow/reports/executor-5-report.md`
- slice 6: `.runs/task-cycles/katalog-przedmiotow/reports/executor-6-report.md`
- slice 7: `.runs/task-cycles/katalog-przedmiotow/reports/executor-7-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-7-report-2.md`
- slice 8: `.runs/task-cycles/katalog-przedmiotow/reports/executor-8-report.md`
- slice 9: `.runs/task-cycles/katalog-przedmiotow/reports/executor-9-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-9-report-2.md`
- slice 10: `.runs/task-cycles/katalog-przedmiotow/reports/executor-10-report.md`
- slice 12: `.runs/task-cycles/katalog-przedmiotow/reports/executor-12-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-12-report-2.md`
- slice 14: `.runs/task-cycles/katalog-przedmiotow/reports/executor-14-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-14-report-2.md`
- slice 15: `.runs/task-cycles/katalog-przedmiotow/reports/executor-15-report.md`
- slice 17: `.runs/task-cycles/katalog-przedmiotow/reports/executor-17-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-17-report-2.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-17-report-3.md`
- slice 18: `.runs/task-cycles/katalog-przedmiotow/reports/executor-18-report.md`
- slice 21: `.runs/task-cycles/katalog-przedmiotow/reports/executor-21-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-21-report-2.md`
- slice 22: `.runs/task-cycles/katalog-przedmiotow/reports/executor-22-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-22-report-2.md`
- slice 23: `.runs/task-cycles/katalog-przedmiotow/reports/executor-23-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-23-report-2.md`
- slice 24: `.runs/task-cycles/katalog-przedmiotow/reports/executor-24-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-24-report-2.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-24-report-3.md`
- slice 25: `.runs/task-cycles/katalog-przedmiotow/reports/executor-25-report.md`, `.runs/task-cycles/katalog-przedmiotow/reports/executor-25-report-2.md`
- slice 26: `.runs/task-cycles/katalog-przedmiotow/reports/executor-26-report.md`
- slice 27: `.runs/task-cycles/katalog-przedmiotow/reports/executor-27-report.md`
- slice 28: `.runs/task-cycles/katalog-przedmiotow/reports/executor-28-report.md`
- slice 29: `.runs/task-cycles/katalog-przedmiotow/reports/executor-29-report.md`
- slice 30: `.runs/task-cycles/katalog-przedmiotow/reports/executor-30-report.md`
- slice 31: `.runs/task-cycles/katalog-przedmiotow/reports/executor-31-report.md`
- slice 32: `.runs/task-cycles/katalog-przedmiotow/reports/executor-32-report.md`
- slice 33: `.runs/task-cycles/katalog-przedmiotow/reports/executor-33-report.md`

## Choices and carried matters (copied from the cycle record)

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q-1 | Must the checks run on the base 81bfa931 (step 4)? | yes: the base is a merge whose tree equals the head of the merged branch (6e2daf28), but that branch (`chore/pin-the-way-a1037baf`) holds no cycle record, so the gate runs locally on the base in `.runs/base/`; it waits for the start signal of the day advisor that the human's arguments require before a full gate | `git rev-parse base^{tree} base^2^{tree}`; `git log --diff-filter=A base^1..base^2 -- docs/task-cycles` empty | taking the green CI run of PR 193 on the identical tree as the base list: not what step 4 gives | one more full local run | base checks |
| Q-2 | Which guideline files does the orchestrator read itself (step 2)? | the headers and the kind index; the files go whole to the planner and, through the plan's *Read*, to every agent of their parts, and the planner names what it finds missing or uncertain | `guidelines/coding.md`, kind index | reading all of them, some 400 kB, into the orchestrator's context: a departure from `product-guidelines/reading.md` | a finding of the guidelines that only the orchestrator's reading would show reaches the cycle late | planner handoff |
| Q-3 | Is the decision of the gains of task point 2, beyond the rows of *Settlements to record*, written in this cycle (planner, concern 1)? | yes: task point 2 and Q3 (a) settle its content item by item; it follows from the task with no way left open | task.md, *To do* 2, Q3 | returning it for a spec | an entry the human did not row; the request shows it as the cycle's | plan |
| Q-4 | May slices that change only view tests leave out `coding-browser-module.md` and `src/browser/AGENTS.md` (planner, concern 2)? | yes, by each file's own condition of reading | `guidelines/coding.md`, kind index row browser-module; `src/browser/AGENTS.md` | splitting nine slices again | a view test written off a module rule; the whole-change review reads both | plan |
| Q-5 | Does the first plan follow the method (review of the plan)? | no: its slices write the foundation entries, some on the class `cheaper`; returned for a repair, with reading additions and a check of what the change stores in a saved game; the planner's partial reading of the changed decisions goes with it, and its partial reading of the styleguide is carried to the view slices' agents and the whole-change review, which read it whole | `SKILL.md` step 9; planner report *Unread material* | editing a plan of 100 kB by the orchestrator | one more planner turn | planner repair |
| Q-6 | The planner's second report leaves the styleguide read in part and some decisions of the slices' *Read* read as the index gives them: what covers it? | carried: every view slice's executor and the whole-change reviewer read the styleguide whole; the executors read the decisions of their *Read* by range | planner-report-2, *Unread material* | a third planner turn | a slice cut wrong against an unread rule shows at its review or the whole-change review | slices |
| Q-7 | The foundation writer rejects two icons of Choice C5: `delapouite/wool` shows yarn, and the credit test refuses the author name of `lucasms/shirt` | `lorc/paw` for the bear fur; `delapouite/poncho` for the fibre tunic; the plan's file names changed | foundation-report, foundation-report-2 | changing the invariant test of the credits to accept an author folder that differs from the name; `delapouite/fox-tail`, the fur of an animal that leaves no loot | an icon and one fact to swap; the request lists the icons | slices 13, 16, 20, 14, 17, 21 |
| Q-8 | After the foundation entries the size script, run again on the renamed plan, reports slice 21 too large (about 252k tokens counted whole; before the entries it fitted by ranges, at 148668): split it now? | no: the overrun by ranges is a few thousand characters of an estimate; its handoff takes the current ranges, and a slice too large for its executor returns | plan-size.md; `slice_size.py` exit 1 | another planner turn | slice 21 returns as too large and is split then | slice 21 |
| Q-9 | Slice 1 leaves failing five test files its Goal does not name (dead-zone-program, first-map-balance, new-account-first-pass, weapon-wear-runs, view maps-record), which pass on the base: is that a failing check that earns a retry one class higher? | no: each fails only through `tests/sim/reference-programs.mjs`, which the Goal announces failing until Slice 4 (the report's probe passes all five with that file patched); the Goal's list was incomplete; the five now stand in the Goal and *Checks* of Slice 4 | executor-1-report, *Failing tests outside the Goal's list* | a reset and a retry on the strongest class, which could not change the file either | a failure of Slice 1 hidden until Slice 4 shows it | slice 4 |
| Q-10 | Slice 2's executor left D-206, D-213, D-386 and the part map unread and walked no running product: what covers it? | the unread entries go whole to the slice's review (its selection holds them); the walk of the pull of previous programs is carried to the whole-change review, and the request names it unchecked unless a later walk covers it | executor-2-report, *Unread material*, *Walk* | resuming a `cheaper` executor to read what its reviewer reads | a decision of the load misread is caught at review or the whole-change review | review-2 |
| Q-11 | `tests/sim/acceptance.test.mjs`, announced failing until slice 3 and in its *Checks*, still fails after it: a failing check that earns a retry? | no: it fails only through `tests/sim/reference-programs.mjs`, a file of slice 4; the plan named the wrong slice as its repair; it now stands in the Goal and *Checks* of slice 4 | executor-3-report | a retry one class higher that could not change the file | none: slice 4 shows the result | slice 4 |
| Q-12 | Slice 3 asks whether settlement row 2 (clothing slows cooling) is its to record | no: the slice's section names row 2 of the plan's *Foundation entries*, written already; the settlement row's words came from the row check's reading (process remark); the clothing slices carry the code of D-58 | executor-3-report, question 1 | — | none | — |
| Q-13 | After the local base gate was stopped for low memory: where does the list of the checks failing on the base come from? | from the green CI run of PR 193 on a tree identical to the base's; the local run is not repeated. The day advisor, whom the human's arguments name as the giver of the gate's start signal, asked for this; the orchestrator had put the same way to the human in the session as its recommendation, with no answer from the human. This departs from step 4 of the task cycle, which gives a local run for such a base; the request says so | `git rev-parse 3126346b^{tree} 81bfa931^{tree}` both 6e2daf28; `gh run view 47191995168 --log` | repeating the local gate on a computer short of memory | a test that fails only on this computer is not in the base list, and would be read as the change's fault until run on the base alone | verification; final gate |
| Q-14 | The executors of view-test slices read the styleguide only in part (slice 6: lines 1-517 of 2261), though their *Read* names it whole: what covers it? | their slices change test fixtures and expected texts the product gives; the gap goes to the whole-change review, which reads the styleguide whole | executor-6-report, *Unread material* | resuming each to read a file its change does not turn on | a view test that writes a text against a rule of the styleguide, caught at the whole-change review | the view-test slices; whole-change review |
| Q-15 | Slice 7 observes that `actionPriceText` prices any target it is given („Zjedz” with a bandage gives „1 opatrunek”), which the panel never passes | a matter of product code outside the slice, left; it goes to the whole-change review with the slices' findings | executor-7-report, *Problems observed* | widening slice 7 into product code | nothing a player can reach today | whole-change review |
| Q-16 | Slice 8: the bar of time of the end window names „Zjedz” with no item, since it counts minutes by kind of action: name the item? | no: the task asks for the verbs with a target in the program and the rows, not for time counted by item; the label comes from the verb of the data | executor-8-report, choice 1 | counting the run's minutes by target, a product change and a new shape of the run's record | the player reads no split of eating time by food; a later task can add it | slices; request |
| Q-17 | Slice 11 (four view tests of the picks and of Otulina) has nothing to change: the foundation entries already carry their `decision:` lines, slice 1's report and a run at c73c36f1 show all four pass: dispatch it? | no: a slice with no commit fails its own mechanical check; the orchestrator ran its four *Checks* itself as the evidence | runs of c73c36f1, exit 0 each; executor-1-report | a dispatch that could only return no commit | an expectation of those tests that should read otherwise and passes today, for the whole-change review | whole-change review |
| Q-18 | Slice 12's eating takes its minutes from the food row of the target with a non-null assertion: what of a target with no food row? | left as made; the program check admits only a food as the target of „Zjedz” (slice 1); the whole-change review judges it | executor-12-report, choice 1 | a fallback of 5 minutes | a throw reachable only past the program check | whole-change review |
| Q-19 | Slice 13's executor left `styleguide-browser-view.md`, `coding.md`, `testing.md` and most of `coding-browser-module.md` unread: what covers it? | carried to the slice's review, whose selection holds them and which is told to read them whole | executor-13-report, *Unread material* | resuming a `cheaper` executor to read some 330 thousand characters | a rule of the guidelines broken in three small edits, caught at the review | review-13 |
| Q-20 | Slice 14 leaves the mushroom and the herb resources that no map holds (D-444): act now? | no: slice 15, the next one, places them on three maps; the state between is inside the branch only | executor-14-report, own-work check; plan, slice 15 | making them items only until slice 15 | none once slice 15 is made | slice 15 |
| Q-21 | Slice 14 walked no running product, though its change shows in the picks and the credits, and left some foundation entries its *Read* names unread (D-18, D-27, D-443, D-479, two invariants, two glossary terms, the part map): what covers it? | the walk of the new items is carried to the executor of the screen slices (24 on) and, failing that, named unchecked in the request; the unread entries go to the whole-change review | executor-14-report, *Walk*, *Unread material* | a walk now, before the maps hold two of the items | a fault of the picks seen late | slices 24–26; whole-change review |
| Q-22 | The review of slice 16 finds a file of slice 14 outside Prettier's format; a run of Prettier on the files changed since the base names nine: when are they fixed? | a slice added at the end of the plan, slice 31, model `cheaper`, for the formatters and linters over every file of the range | review-16-report; `npx prettier --check` on the changed files at 983b2c11 | leaving them to the final gate, whose red run would cost a fix round | none beyond one cheap slice | slice 31 |
| Q-23 | Slice 17's executor returned, taking the clause „whether or not the backpack has room for its loot” as asking for loot the code does not hold: where does the loot come from? | from slice 18; slice 17 builds the revealing event alone, which does not depend on loot (choice C7) | plan, slices 17 and 18; choice C7 | treating the return as a slice too large, and splitting it | none | slice 17 |
| Q-24 | Slice 17 changes `src/browser/sim/game.ts` outside its *Change*, so that the reveal is read in the minute the turns resolve, wrote no failing run of its new test first, and tests a beaten bear only through the discovery function, since no encounter of the data beats a bear in five minutes: accept? | accepted into the range, for the whole-change review to judge; the walk of the reveals is carried with Q-21 | executor-17-report-2 | a retry | a fault in the minute's discovery, which the whole-change review reads | whole-change review |
| Q-25 | The *Verification* of D-456 lists the places of the items „the data hold now” without the weapons and the loot of slice 17: correct now? | with the follow-up of slice 21, which adds the last items that fit a place, so that the list is written whole once | executor-17-report-3, *Searches* | another turn of slice 17 for a list slice 21 changes again | an incomplete list for four slices inside the branch | slice 21 |
| Q-26 | Slice 18 finds two tests of `combat.test.mjs` and one of `pressure.test.mjs` failing on its base too, from the items earlier slices added, and no *Goal* names them: who owns them? | slice 28, which already follows the lists of items in tests; both files added to its *Goal*, *Change* and *Checks* | executor-18-report | a slice of their own | the tests stay red until slice 28 | slice 28 |
| Q-27 | Slice 19: the load bounds the insulation of a piece of clothing at 100, which the draw of D-472 does not: who keeps them in step? | slice 21, which adds the rows: every interval within 0 to 100, held by a data case; added to its *Goal* | executor-19-report, own-work check 2 and its probe | a clamp in the draw, which would change the interval D-472 gives | a row drawing above 100 makes saves the load refuses | slice 21 |
| Q-28 | The review of slice 19 offers two fixes of the shield's binding: weapons only, or a decision extending the blows to a shield | weapons only, as D-379 says | review-19-report, finding 1 | recording an extension, a choice the task does not make | none: no row marks a shield for binding | fix of slice 19 |
| Q-29 | Slice 21 (clothing and the shield in the data) is marked `cheaper`, but its reading now stands over the size estimate (Q-8) and two requirements joined its *Goal* (D-454 and D-459 clauses, the bound of insulation): keep the class? | `same`: more is asked of it than the plan measured | plan-size.md; Q-27 | `cheaper`, whose misreadings in slices 17 and 14 cost further turns | the price of one slice on a larger model | slice 21 |
| Q-30 | Slice 21 reports tests failing on its base and head alike that no *Goal* names (gear-state, gear-wear, gear-combat-wear, view gear-editor, program-editor, repair-pick, beside those slice 28 holds) and four files outside Prettier's format: who owns them? | two slices added to the plan: 32 for the tests of the simulation (those of combat, pressure and actions moved to it from slice 28, which they made too large), 33 for the three view test files; the four files added to the *Goal* of slice 31; slice 24 given the comment of `character-gear.tsx` | executor-21-report; plan-size.md | adding them to slice 28, which the size script then reported too large | two more `cheaper` slices | slices 24, 28, 31, 32, 33 |
| Q-31 | The size script reports slice 31, the formatting of nine large test files, too large: split it? | no: the formatter rewrites the files without its agent reading them, which the script's estimate of reading assumes | plan-size.md, slice 31 | splitting a mechanical step into several dispatches | an executor that does read them and returns too large, split then | slice 31 |
| Q-32 | Slice 21's follow-up finds the *Verification* of D-128 and D-480 stale since slice 18: send slice 18 back? | no: left to the return step, which compares every entry the change writes with the code and corrects it; later slices of the loot (25) still change what they say | executor-21-report-2; slice 18's report found nothing | another turn of slice 18 | two *Verification* fields stay behind until the return step | return step |
| Q-33 | Slice 22 sets the cap on the sum of the insulation, which no source gives as a number: accept 70 percent? | accepted as the cycle's free number of point 2; the request lists it | executor-22-report, *Choices* | 75, which today's rows never reach; 60, which a good maker's pieces would pass | one number of the data | request |
| Q-34 | Slice 23 walked no running product, though a shield changes what a fight shows: what covers it? | carried to the screens' slice 24, which walks the screens of the gear; else named unchecked in the request, with Q-21 | executor-23-report, *Walk* | a walk now, before the screens word the shield | a fault of the view of a fight seen late | slice 24; request |
| Q-35 | Slice 24 writes the styleguide's rules of the screen Postać (settlements row 8), the words of new pieces, and now the walk carried from Q-21 and Q-34: keep `cheaper`? | `same`: it writes rules of a discipline, which the executors of `cheaper` slices have read only in part (Q-14) | executor reports of slices 6–10, 13, 16 on the styleguide | `cheaper` | the price of one slice on a larger model | slice 24 |
| Q-36 | Slice 24 words a piece „z {limit}” as its *Goal* writes, where Polish speaks „ze” before some numbers: change? | no: the words are the plan's choice C13 and the weapon's line already reads so; named for the whole-change review | executor-24-report, *Walk* | changing the preposition by number | an awkward preposition before some numbers | whole-change review; request |
| Q-37 | No test holds the lines of wear under the tiles where the main hand is empty and another slot holds a piece (probed by the executor): add one now? | yes: a case of slice 24's own test file, seen failing against the probed break | executor-24-report-2 and its probe | leaving it to the whole-change review | none | slice 24 |
| Q-38 | Slice 25 walked no running product, though „Kronika” gains an entry: what covers it? | carried to the executor of slice 26, the next screens' slice | executor-25-report, *Walk* | a walk by a turn of its own | a fault of the chronicle seen late | slice 26 |
| Q-39 | Slice 26 takes the walk of slice 25 too: keep `cheaper`? | `same`: its executor walks both slices in the running game, which `cheaper` executors skipped (slices 14, 17, 18, 23, 25) | executor reports | `cheaper` | the price of one slice on a larger model | slice 26 |
| Q-40 | From slice 26 on: may a slice's agent correct a *Verification* its own change leaves stale in the same turn, instead of being sent back after its report (WAY-420)? | yes: the message of the dispatch allows it and asks that the file be named as changed outside *Change*; the place and the writer are the ones WAY-420 gives, and one turn of an agent is saved per slice | the send-backs of slices 7, 9, 12, 14, 17, 19, 21-25 | a second turn for each | a *Verification* written with less care than in a turn of its own, read by the whole-change review and the return step | slices 26 on |
| Q-41 | Slice 27 changes the words of two branches and walked no running product: what covers it? | named unchecked in the request unless the return step or the correction walks it; the view test renders the rows | executor-27-report, *Walk* | a walk by a turn of its own for two sentences | a sentence reading badly on the screen | request |
| Q-42 | The measurement finds Zbocze solved on 1 seed of 500, against 21 on the task's base, because the wolf's loot fills the backpack (verified by a probe); it still passes D-438 and D-448, and Pustkowie too stands on 1 seed: change a number? | no: task points 8 and 11 and Q8 change numbers only where a map stops being solvable or ordered; the drop goes to the human in the request, with the probe | executor-30-report, *Observed problems*; request-material.md; executor-30-zbocze-cause.mjs | raising a free number of Zbocze to restore its share, which no source asks | Zbocze nearly unsolvable until a later task or the human's word changes it | request |
| Q-43 | The day advisor writes on the human's behalf: leave Zbocze as it is; the human decided on 2026-11-30 that Zbocze's numbers are tuned in the refinement of task 14 of the plan, after tasks 11 and 26, and the advisor adds these figures to that question in the project plan | followed, since it matches what the cycle does (Q-42); the request gives the figures in its section for the human's decisions: 21 to 1 of 500, 23 of 500 without the loot, the cause (the loot) verified, the mechanism (room for stones) a guess. The orchestrator has not read the plan's record of that decision | cross-session message of the day advisor (`the-brain-f6`) | — | none beyond Q-42 | request |

Besides them:

- No product test failed on the task's base: the list of the base checks is empty, read from the green CI run of a tree identical to the base's.
- Walks left unchecked, to be judged by you: the pull of previous programs in the running product (slice 2, Q-10), the words of the two branches of slice 27 (Q-41).
- The measurement of every map and the material of the request: `.runs/task-cycles/katalog-przedmiotow/request-material.md`; the human has been told of the drop on Zbocze (Q-42, Q-43).
- Slice 31's report names the commit `8cce3534` as a formatting-only commit not yet in `.git-blame-ignore-revs`.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run focused checks, one at a time and in the foreground; this computer is short of memory.
- Do not push, open a request or deploy.

## Working copies

Your directory for working copies is `.runs/review-whole/` of the worktree, a worktree of the base and one of the head for the structure checks among them. The rule, word for word:

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/review-whole-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return its first line, the number of findings by grade, a one-line check result and the path of the report.
