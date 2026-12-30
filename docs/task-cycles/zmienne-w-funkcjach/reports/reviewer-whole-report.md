FAIL 6c7a572bca4a0026a8a3ad736afb1365897fdcd6

Counts: 1 blocking (Important), 17 Minor, 3 out of scope.

The behaviour of the change holds: every requirement of the task was compared with the code and its tests, and none is missed. The one blocking finding is a path in a guideline.

## Critical

None.

## Important (blocking)

**1. The instruction check warns on the head: a dead path in `guidelines/testing.md:225`.** Slice 2, commit 80a9341aa.
The new row for `src/browser/sim/variable-check.ts` in the table of trust boundaries names `` `program-check.ts` `` by its bare file name. `python -B .the-way/instruction-files/check_instructions.py` prints `WARN dead-path guidelines/testing.md:225 `program-check.ts` does not exist`. It is the only warning on the head.
Why it matters: `whole_change.md` grades a warning of this run on the head Important and within the task, since the product keeps the check at no warning; the tests do not stop on a warning, so CI does not show it.
Fix: write `src/browser/sim/program-check.ts` there, as the other rows do.

## Minor

Found in this review:

**2. The chronicle is silent about a change of a function that shows only in its second use.** `src/browser/view/chronicle-entries.ts:340-364` (`functionChangeTexts`), slice 15.
The rules of the function are compared with the values of the first use alone. A program uses „Zbieraj” with the berry and then with the stick; the player puts the plain berry in place of the variable. The second use now gathers another thing, and the chronicle gets no entry, though D-292 says that a change of a rule of a function used several times stands as one entry. With the stick in the first use the entry comes. Evidence: `reports/reviewer-whole-probe.mjs` (prints an empty list, then the entry). Possible fix: read the change with the first use in which the filled rules differ.

**3. The sentence beside „Zapisz w programie” may foretell another value than the save writes.** `src/browser/view/function-save-lines.tsx:64` gives `saveOutcome` the discovered things with the map run, while the save (`src/browser/sim/programs.ts:705` and in `saveCopyAsNewProgram`) takes them without it. Slices 13 and 6.
It shows only where the initial value of an added variable no longer fits: with the map run a thing the map lacks is skipped, without it the thing is taken. Read in the code, not reproduced on a screen. No test holds the values handed to `saveOutcome` (a surviving mutant, `function-copy.ts:365`).

**4. The words „Nazwa dla: …” are drawn in a false bold.** `src/browser/view/variable-choice.tsx:228`, slice 11.
`<strong>` takes the browser's weight 700, and the game has Geist in 400 and 500 only, so the browser smears the letters. It is plain on both screenshots of slice 12 („Jagoda”, „Zapas · Jagoda, 3 szt.”). It is the only `<strong>` in `src/browser/view/`; the rest of the interface uses `--font-weight-emphasis`.

**5. Five Verification texts are wrong beyond the list of the return step: D-289, D-990, D-1142, D-1147, D-1148.** Each says that no invariant and no test checks a part that now has a test with its `decision:` line (`variable-values.test.mjs`, `function-variables-check.test.mjs`, `function-make.test.mjs`, `variable-choice.test.mjs`, `function-variable-rows.test.mjs`, `filled-rules-reading.test.mjs`, `function-uses.test.mjs`, `variable-list.test.mjs`, `function-copy.test.mjs`). A later reader would take the parts for unchecked. Please add the five to the return step. Within the listed ones, D-992 also needs the clarity of finding 13.

**6. Four gaps the mutation run shows.** Each is one more assertion; none is a fault in the code.
- `src/browser/sim/variable-check.ts:206, 246, 264` (slice 2): the check of an added gone value may confuse uses, functions and variables and no test sees it. No case moves a gone value from one variable or use to another.
- `src/browser/sim/variable-edits.ts:275` (slice 6): taking back one chosen thing may take away the mark of another variable for a thing; the tests take back a thing beside a number only.
- `src/browser/sim/variable-edits.ts:204` (slice 6): two conditions with the same variable for a thing but another thing under the mark; the test has the same thing under all.
- `src/browser/sim/function-copy.ts:240` (slice 6): the list of rewritten functions may hold a function that did not change, so a sentence „Nie zadziała” could name it.

**7. The walk of slice 12 leaves points with no reason.** `reports/executor-12-report.md`, "What I did not check".
To do 4 (the suggested „(n)” on the screen), To do 5 (a held value the map lacks, a thing the character cannot make) and To do 6 (the fall back to the first fitting thing) stand as unchecked with no reason (WAY-406). Tests hold the „(n)”, the held value and the fall back (`variable-edits.test.mjs`, `variable-values.test.mjs`, `function-uses.test.mjs`); a thing the character cannot make is held only by the reading that greys the map's lack alone. The walks of slices 5, 13, 14 and 15 are complete.

**8. Wrappers that add nothing.** `src/browser/view/rule-panel-edits.ts:183-202`, slice 9 (a22de4136). `pickedFunctionProgram` and `committedNumberProgram` only pass their arguments on to one function each. Call `withFunctionUse` and `withConditionValue` directly.

**9. Repeats and small slips.**
- `markOf` in `src/browser/view/variable-picks.ts:84` repeats `markIn` of `src/browser/sim/variable-edits.ts:90` (slice 14).
- `src/browser/sim/variable-check.ts:7-8` imports `./document-checks.js` twice (slice 2).
- `src/browser/view/function-editing.tsx:11` lost a "the": "to the copy of the map run or to player's list" (slice 13).
- Comment lines far over the width of their files: `withCopyReplaced` in `src/browser/sim/programs.ts`, `rule-editing.tsx`, `rule-panel-edits.ts`, `function-rows.tsx`.

Points the executors left to this review:

**10. Head comments name two of the three ways back.** `src/browser/view/rule-editing.tsx:3` and `src/browser/program-panel.css:887` say „← Program” or „← Funkcja”; since slice 12 there is „← Grupa” too, and `rule-editing.tsx:247` says so.

**11. In a map run at 360 px a use with long names that have no spaces wraps into a column of about 70 px** (executor 13). Nothing scrolls sideways, so the acceptance criterion holds; the text is hard to read. Only invented names reach it.

**12. The row of an action under a mark shows the time of the thing under the mark** (executor 14; `rule-panel.tsx` and the row on the page of a function in `rule-row.tsx`). The time may not hold for the value of a use. The price is left out there, and the time could be too.

The remaining points: „patyk tu nie pasuje” in lower case is the task's own wording; the colour values of the two roles lie with the agent, as the task gives no value, and pass the contrast test. No finding on either.

Findings of the slice reviews that still hold:

**13. Review of slice 2.** (a) An edit may double a rule with a gone initial value at the level of the check (`refuseAddedValues`); the copy button is off, so no player reaches it, and D-547 and D-1201 do not say which holds. (b) The *Verification* of D-992 speaks of the pick and reads as if the check refused a thing made only at a furnace.

**14. Review of slice 3.** `guidelines/coding-saved-game.md:314` does not say that a use of a function which lost its last variable loads both with `values: {}` and with no `values`.

**15. Review of slice 4.** (a) No single condition with a mark in the copy or its base (`tests/sim/saved-game-fixture.mjs:1599-1653`; the one at `:446` stands in the list). (b) The comment at `tests/sim/saved-game-spells.test.mjs:230` names versions 17 to 44, while the cases of the file end at 43.

**16. Review of slice 5.** (a) `carried-programs.ts` (`underMarks`, `markedPart`) tries every item for a damaged marked condition: 760 ms for 600 such rules in a damaged save. (b) `carriedThingValue` takes `{ "item": "stick" }`, a shape no version wrote. (c) The file is near the limit of 800 lines of code; the variables could stand in a file of their own before the next addition.

**17. Review of slice 16.** `src/browser/view/variable-values.tsx:165` writes out `valueInUse` again.

**18. Two readings of the sentence „Nie zadziała” (To do 10).** `unfitRules` (`src/browser/sim/function-variables.ts:223`, slices 1 and 13) gives a rule with both a thing that does not fit and a gone thing the reason „nie działa w tej wersji: …”, while To do 10 says the sentence speaks only of things that do not fit. A test and D-310 hold this order on purpose, so it needs a word in D-1148 rather than a change of code.

Findings of the slice reviews that no longer hold: slice 2 no. 4, slice 4 no. 1 and no. 4 (slice 5 walked the opening of both versions), slice 5 no. 1 (goes to the return step).

## The merge with pull request 311

The merge is a clean automatic one (`git show --remerge-diff 6c7a572bc` is empty). In the files both sides changed, `backpackCap` with the character and the map and the reading of filled rules do not meet; the build and the tests of both sides pass together on the head.

## Changed tests of invariants

- `tests/invariants/test_design_token_contrast.py`: new pairs for the two new roles, with cases that must fail. Sound.
- `tests/invariants/test_new_mechanic_entries.py`: the anchors follow the new type `Markable<…>`. No check weakened; passes on the head.
- `tests/sim/saved-game.test.mjs` (`save-version`): 45 in place of 44, with the document of 44 refused and carried.
- `tests/sim/carried-fields-fixture.mjs`: the table of `values` and the skipped number of a copy's base, with a true reason. Files 26 to 44 pass.

## Moves of code (WAY-365)

Slice 9 moves the edits of the rule panel to `rule-panel-edits.ts`: a part that changes on its own, imported in one direction, with nothing re-exported. In agreement, but for the wrappers of finding 8.

## Declined to judge

- `src/browser/sim/reset-scope.ts:85` keeps the copy without checking its uses against the kind of the function on the list: only a crafted save reaches it, and it stood so before the task. Out of scope.
- The player is not told of a variable the reader left out: neither the task nor D-1209 asks for a notice. Out of scope.
- A value inside the range but off the step stays when a save is read: the load reads stored numbers so for every condition. Out of scope.

## Parts neither checked nor named

None.

## Checks the product gives this review

- Mutation run of `guidelines/testing.md` (StrykerJS): run, in two parts within the 15 minutes. Part 1: `function-uses.ts` whole, `function-variables.ts:120-233`, `variable-edits.ts:195-300`: 297 mutants, 258 killed, 38 survived, 1 not covered, 41 s. Part 2: `variable-check.ts` whole, `function-copy.ts:120-398`, `variable-edits.ts:300-408`: 500 mutants, 434 killed, 59 survived, 7 not covered, 2 min 1 s. A wider part between them (1000 mutants, slower tests) was stopped after about 3 minutes, as it would not have fitted.
  - Real gaps: finding 6 and `function-copy.ts:365` in finding 3.
  - Texts of internal errors (`variable-check.ts:68, 85, 132, 140, 160, 187, 277, 290`, `variable-edits.ts:230, 234, 269, 301, 326, 388`): not worth fixing in a test.
  - Equivalent, or another guard gives the same result: shortcuts that return the same data (`function-uses.ts:137, 142, 146, 148`, `function-copy.ts:132, 320`, `function-variables.ts:196`), optional readings of a value the types or the check already give, upper case in place of lower case in the comparison of names, `variable-check.ts:59, 92, 205, 228, 283`, `variable-edits.ts:401`.
  - Held by tests left out of the selection: `function-uses.ts:112-116, 157-162, 204` and `function-variables.ts:180, 182, 198-200` by `function-copy.test.mjs` or `program-functions.test.mjs`; `function-copy.ts:394` by `function-save-lines.test.mjs`. Judged by reading those tests, not by a run.
  - Not covered by the run: `function-acts.ts`, `carried-programs.ts`, `chronicle-entries.ts`, `programs.ts` and the changed lines of `saved-game.ts`.
- One raise of the save version with the test pair of the version that ends (`carried-document-44.mjs`, `carried-fields-44.test.mjs`): checked, present.
- Each new boundary has a refusal test with its invariant: checked (`saved-game-functions.test.mjs`, `carried-functions.test.mjs`).
- The source of each expected value: checked while reading the tests; no value was taken from the run of the product without a source.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/carried-fields-26` to `-44`, `carried-fields.test.mjs`, `carried-fields-versions.test.mjs`, each named | exit 0, 23 of 23 pass, 4 min |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0: nothing over a threshold on the head, so no run on the base |
| `npm test -- tests/invariants/test_new_mechanic_entries.py` | exit 0 |
| `node --test --test-concurrency=2` on 25 named files: in `tests/sim/` program-functions, function-variables-play, function-acts, function-copy, function-uses, function-variables-check, variable-edits, carried-functions, carried-versions, saved-game, saved-game-functions, strong-back, item-at-least, trip, discovery; in `tests/view/` end-window, send-card, filled-rules-reading, function-make, function-save-lines, function-variable-rows, variable-choice, variable-list, variable-picks, variable-values | exit 0, 635 of 635 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 1 warning (finding 1). A later run showed two more about `.stryker-tmp/`, my own working copy, now removed |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main 6c7a572bc` | ran. Grew most: `carried-programs.ts` 692 to 960, `program-functions.css` 117 to 351, `program-check.ts` 889 to 989, `function-copy.ts` 290 to 398; new files up to 444 lines; `rule-panel.tsx` 791 to 703 |
| `node reports/reviewer-whole-probe.mjs` | finding 2 |
| The two pushed screenshots of slice 12, opened | finding 4; the rest agrees with To do 3. No screenshot file among the commits |

Not run:
- A browser walk of my own: the executors' walks cover the screens, and the findings here rest on code, tests and their screenshots. Finding 11 was not seen by me on a screen.
- The full suite, by the handoff: the CI run on the head is the gate. The CI run named in the handoff was on f5478deab, before the fix f15927763 and the merge.

## Checks longer than 15 minutes

None.

## Reaches beyond the dispatch

- The two screenshots of slice 12, read from the screenshots repository, since the review asks for the author's evidence.
- Stopping my own mutation run left its processes behind for a moment; I meant to end exactly those by their numbers, and they had already ended by themselves. No process of another session was touched.

## Working copies

`.runs/reviewer-whole/`, `.runs/stryker/` and `.stryker-tmp/` in the worktree: removed. No git worktree was made. `dist/` was built anew by the build and stays, ignored by git. `reports/reviewer-whole-probe.mjs` stays as evidence. The tree is clean and the head unchanged.

## Unread material

Decisions of the index of my selection read whole: 10 (D-1200 to D-1209). Of the 19 changed entries (D-40, D-42, D-93, D-126, D-131, D-164, D-289, D-310, D-440, D-442, D-547, D-990, D-992, D-1140, D-1141, D-1142, D-1143, D-1147, D-1148) I read the binding sentences whole and the rest only where the diff changes it. The other entries of the parts simulation and browser-view I read in the index: the full listing whole, the headings alone up to D-337. D-206, D-292, D-376, D-386 and D-549, which bear on the change, I read in their binding sentences only.

Guidelines not read whole: `guidelines/testing.md` (lines 1-60 in part, long table rows cut), `guidelines/styleguide-browser-view.md` (lines 1-88 through the diff, a stretch before "Sections of screens" not read), `guidelines/coding-browser-module.md` (long lines cut). Of the changed tests, the additions to `program-functions.test.mjs` were read but for a stretch of the fixtures at their start and their last cases, and `tests/sim/carried-document-44.mjs`, a copied document, was not read; the rest was read. `src/browser/kitchen-sink/role-samples.tsx` was read in part.

## Searches not found or unclear

- On the phone screenshot of slice 12 the chosen „liczba” stands on a lighter blue than `variable-field`. It looks like the selection of the text by the browser, since the letters are tinted too; I did not check it in a browser.

# Review of the fix, range 6c7a572bc..86f05b280

PASS 86f05b280b5966d6e7daa54446f91050f5477bd8

No blocking finding is left and the fix brings none. 1 new Minor finding. The first line of this file stays the verdict on 6c7a572bc.

## Each finding

| Finding | Verdict | Evidence |
|---|---|---|
| 1 (blocking) | fixed | the row names `src/browser/sim/program-check.ts`; `check_instructions.py`: exit 0, 0 errors, 0 warnings |
| 2 | fixed | `reviewer-whole-probe.mjs` now gives „Zmieniono regułę 1.2.1: …”; a change that shows in no use gives nothing |
| 3 | fixed | the sentence and the save take the same discovered things; the new test compares the sentence with what the save wrote |
| 4 | fixed | the label takes `--font-weight-emphasis`, read in the stylesheet; the measured 500 is the fixer's |
| 5 | waits for the return step | by its handoff |
| 6 | fixed | the four gaps have assertions; read against the mutants of the first review, each tells the broken code apart |
| 7 | fixed | the fixer walked each of the points, with a verdict |
| 8 | fixed | both functions gone, no place names them |
| 9, 10 | fixed | see the new Minor finding for the width of three comment lines |
| 11 | fixed | by the fixer's measurements on the phone layout; read in the stylesheet, not seen by me on a screen |
| 12 | fixed, otherwise than proposed | accepted: D-293 asks for a time at each rule of a function. Under a mark stands the time of the bare verb, and none where the target gives it; in a use, the time of its value |
| 13 (a) | contested, withdrawn | the check reads documents alone, and D-1201 allows a second new use that looks the same as a doubled rule. No code can refuse the one without the other |
| 13 (b) | waits for the return step | |
| 14 | fixed | the guideline names both forms, as `checkUseValues` admits them |
| 15 (a) | contested, withdrawn | `tests/sim/saved-game-documents.mjs`, "a run that completed its map and is settled", puts a rule with a single marked condition into the base and copies it to the copy; `carried-fields.test.mjs` reads every field of it. My finding missed that document |
| 15 (b) | fixed | |
| 16 (a) | fixed | 600 damaged marked rules: 73 ms, where the first measurement gave 760. No rule is lost for it: I carried a thing the game does not have under a mark for every kind of action and condition, in a map and in a camp function (140 cases, 39 of which can hold a marked thing); each comes back marked (`reports/reviewer-whole-fix-probe.mjs`) |
| 16 (b) | fixed | `{ "item": … }` gives way to the initial value; tested |
| 16 (c) | contested, withdrawn | the size test passes, and WAY-365 asks for no split before a threshold |
| 17 | fixed | |
| 18 | waits for the return step | the sentence the fixer offers for D-1148 is right |

## New Minor finding

**N1. Three comment lines are again over the width of their files.** `src/browser/program-panel.css:887` (132 bytes), `src/browser/view/rule-editing.tsx:3` (130) and `src/browser/view/function-editing.tsx:9` (106): the words added for findings 9 and 10 were not wrapped. Blocks nothing.

## For the return step, besides findings 5, 13 (b) and 18

- **D-292 must change before the merge.** It says that such a change stands "with the number of the first use"; the code now gives the number of the first use in which the change shows. The fixer's sentence is right. The tests that quote the present sentence (`filled-rules-reading.test.mjs:106`, `function-make.test.mjs:405`) have to follow, or `foundation_check.py` reports them.
- **D-293** says that each rule of a function shows the time of its action. On the page of a function a rule such as „Wytwórz — wyrób” now shows none, since the thing gives the time. One clause for a variable in the place of the target is due.
- D-547 or D-1201 needs a word on a second use that begins with a gone initial value (13 (a)).

## Checks

| Check | Result |
|---|---|
| `npm run build`, through the queue | exit 0 |
| `node --test --test-concurrency=2`, through the queue, files named one by one: `carried-fields-26` to `-44`, `carried-fields`, `carried-functions`, `carried-versions`, `function-copy`, `function-variables-check`, `variable-edits`, `saved-game-spells`, `saved-game-functions`; `filled-rules-reading`, `function-save-lines`, `function-variable-rows`, `variable-picks`, `variable-values`, `function-make` | exit 0, 293 of 293 pass. With it `carried-fields-26` to `-43` have run on the last commit |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `foundation_check.py`, `check_instructions.py` | exit 0 each, 0 errors, 0 warnings |
| the probes named above | as given |

Not run: a browser of my own (findings 4, 7, 11 and 12 rest on the fixer's walk and on the code), the breaks of the fixer again, a mutation run (once for each request, done above) and the full suite, which is CI's.

- **Declined to judge:** none.
- **Longer than 15 minutes:** none.
- **Reaches beyond the dispatch:** none.
- **Working copies:** `.runs/reviewer-whole/`, removed. `dist/` holds the build of 86f05b280. No tracked file changed.
- **Unread material:** none of the findings file, the fix report or the diff.
- **Searches not found or unclear:** none.

---

# The tests of the change against the whole of `guidelines/testing.md`

PASS 4002faf0bef7696277fe9ca992d3778e4b10fb16

`guidelines/testing.md` is now read whole, at this commit. Judged against it: the tests of `git diff origin/main...HEAD`, with the test changes of the return step (e498ea6f0) and of its fix (6df0623af), which I had not seen before.

## Findings

None: 0 blocking, 0 Minor, 0 out of scope.

What the rules I had not read asked of this change:

- **Levels.** Every new test file is a unit test: none reads a file of its own, starts a process or uses the network. The one test that reads the stylesheet, `tests/view/function-variable-rows.test.mjs:300`, goes through the helper `game-stylesheets.mjs`, as the tests of the view do.
- **Tests on the document imitation.** Each new view test that draws imports `page-document.mjs` first and takes `assert` from it. `filled-rules-reading.test.mjs` draws nothing and rightly uses `node:assert`.
- **Browser tests.** The recipe asks for an entry in `tests/browser/screens.mjs` for a new kind of screen. The change adds none: `screen-address.ts` is unchanged, and the page of a function has its entry. The choice of variables is a state of that page or of the panel, so under D-75 it is walked by hand and gets no permanent scenario.
- **Trust boundary.** `src/browser/sim/variable-check.ts` has its row in the table (`saved-game-reader`), and version 44, no longer the present one, has `carried-fields-44.test.mjs` without a copy of the full pass.
- **Data and expected values.** Things and maps are chosen by identifier, never by place in the data. The twin programs are written out by hand and not made by the product.
- **Changed tests.** The changed expectations and quotations of the return step each follow a changed sentence of a decision (D-93, D-131, D-164, D-292, D-440, D-442). No check became weaker.
- **Refusals.** Eleven `assert.throws` in `tests/sim/variable-edits.test.mjs` give no pattern. The guidelines forbid fixing the exact text of a refusal and ask for no pattern, so this is no finding.

Still open from the section above: N1, the three wide comment lines (Minor, not in a test).

## Checks

| Check | Result |
|---|---|
| `npm run build`, through the queue | exit 0 |
| `node --test --test-concurrency=2`, through the queue, the 23 `*.test.mjs` files of the change, named one by one | exit 0, 503 of 503 pass |

A first try of the same command failed: every file whose result I saw (I kept only the end of the output, eight files of `tests/view`) stopped within about 0.1 s of loading. The likely cause is a second build in this directory at the same moment: `.runs/local-start` was written at 15:50:30 and `dist/` at 15:50:29, while my run went on. I did not see that process, and the first output is lost, so this is a conclusion from the times. The full run after it passed, and a repeat of the same command passed 399 tests with no failure until I stopped it at 170 s. Two agents that build in this directory at one time disturb each other's tests.

Not run by me: the two changed Python tests (`test_design_token_contrast.py`, `test_new_mechanic_entries.py`), the full suite, a browser, and `foundation_check.py` and `check_instructions.py`, which the cycle's record gives as exit 0 on this commit. `gh run list` shows no CI run for the branch.

- **Unread material:** `guidelines/testing.md`: none. `tests/sim/carried-document-44.mjs`, a copied document of a save: not read.
- **Declined to judge:** none.
- **Reaches beyond the dispatch:** none.
- **Working copies:** none. `dist/` holds the build of this commit. No tracked file changed.
