# Findings of the review of the whole change (head 6c7a572bc): one blocking, then the Minor ones within the task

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

