# Fix of the findings of the review of the whole change

**Status:** done
**Base:** 6c7a572bc. **Branch:** task/zmienne-w-funkcjach, not pushed.

| Commit | What |
| --- | --- |
| e154b7bf8 | findings 2, 3, 4, 11, 12, 17, with their tests |
| 950636de3 | finding 16 (a) and (b), with tests |
| 8a28d354e | findings 6 and 15 (b) |
| 972d561fa | findings 8, 9, 10 |
| 45625a448 | findings 1 and 14 |
| 86f05b280 | takes the fixture change of finding 15 (a), made in 8a28d354e, back |

| File | + | - |
| --- | --- | --- |
| guidelines/coding-saved-game.md | 3 | 1 |
| guidelines/styleguide-browser-view.md | 1 | 0 |
| guidelines/testing.md | 1 | 1 |
| src/browser/program-functions.css | 32 | 0 |
| src/browser/program-panel.css | 1 | 1 |
| src/browser/sim/carried-programs.ts | 35 | 8 |
| src/browser/sim/programs.ts | 6 | 5 |
| src/browser/sim/variable-check.ts | 6 | 2 |
| src/browser/sim/variable-edits.ts | 5 | 1 |
| src/browser/view/chronicle-entries.ts | 18 | 16 |
| src/browser/view/function-editing.tsx | 1 | 1 |
| src/browser/view/function-rows.tsx | 2 | 2 |
| src/browser/view/function-save-lines.tsx | 2 | 1 |
| src/browser/view/program-editor.ts | 21 | 1 |
| src/browser/view/rule-editing.tsx | 4 | 4 |
| src/browser/view/rule-panel-edits.ts | 17 | 38 |
| src/browser/view/rule-pick.tsx | 2 | 5 |
| src/browser/view/rule-row.tsx | 3 | 8 |
| src/browser/view/variable-picks.ts | 4 | 12 |
| src/browser/view/variable-values.tsx | 2 | 1 |
| tests/sim/carried-functions.test.mjs | 12 | 1 |
| tests/sim/function-copy.test.mjs | 20 | 0 |
| tests/sim/function-variables-check.test.mjs | 34 | 0 |
| tests/sim/saved-game-spells.test.mjs | 1 | 1 |
| tests/sim/variable-edits.test.mjs | 22 | 0 |
| tests/view/filled-rules-reading.test.mjs | 20 | 0 |
| tests/view/function-save-lines.test.mjs | 36 | 1 |
| tests/view/function-variable-rows.test.mjs | 7 | 0 |

## Findings

**1. Fixed.** The row names `src/browser/sim/program-check.ts`. `check_instructions.py`: 0 errors, 0 warnings.

**2. Fixed.** `functionChangeTexts` goes through the uses in order and gives the change as the first use in which it shows, under that use's number; still one entry. New test in `filled-rules-reading.test.mjs`: failed on the old build, passes now. Seen in the game: „Zbieractwo” used with the berry and then the stick, plain berry in place of the variable, gives „Zmieniono regułę 1.2.1: …”.

**3. Fixed.** `function-save-lines.tsx` hands `saveOutcome` the discovered things without the map run, as the save does. New test in `function-save-lines.test.mjs`: failed before, passes now. Seen in the game: the sentence says only „Zapis w programie zmieni też program Inny.”, and the save writes „Posiłek — Grzyb” there, a thing the forest lacks.

**4. Fixed.** The `<strong>` of the label takes `--font-weight-emphasis`. Measured in the browser: 500 in all four labels.

**5. Left for the return step,** as the handoff says.

**6. Fixed, tests only.** Each new assertion was seen to fail with the code in `dist/` broken at its place:

| Place | Break | Test that failed |
| --- | --- | --- |
| `variable-check.ts`, the function of a use | the first function always | a gone initial value begins a variable… |
| the same, key of an initial value | without the function; without the variable | the same |
| the same, key of a place | without the rule | the same |
| `variable-edits.ts`, taking back a choice | any marked thing | a choice taken back leaves the other choices… |
| `variable-edits.ts`, what a condition is about | variable ignored, the thing under the mark compared | two conditions with one variable are about one thing… |
| `function-copy.ts`, `rewritten` | unchanged functions kept in the list | a function the list already holds as the map run left it… |

**7. Walked in the game,** phone layout 360 x 740 with taps, map run in the forest as Ala, a mage:

- To do 4: on the choice screen two numbers and two things get the names „liczba”, „liczba (2)”, „rzecz”, „rzecz (2)”.
- To do 5, held value: „Posiłek — Zioło” in the forest, which has no herb, keeps the herb after the editing opens and closes; its cell stands pressed and greyed with „nie ma go na tej mapie”.
- To do 5, a thing the character cannot make: „Żelazny kilof”, which a craftsman makes, is open in the variable „wyrób” of a mage and can be picked.
- To do 6: „Zjedz znalezione” (initial value stick, gathered and eaten), picked in a rule, starts with „Jagoda”.

**8. Fixed.** Both functions are gone; the callers use `withFunctionUse` and `withConditionValue`.

**9. Fixed.** `markIn` is exported and `variable-picks.ts` uses it; one import of `document-checks.js`; the lost "the"; the over-wide comments wrapped.

**10. Fixed.** Both head comments name „← Program”, „← Funkcja” and „← Grupa”.

**11. Fixed.** In the phone layout a word of a use's row that is wider than the room beside the right column puts that column under the sentence. Measured at 360 x 740 in the map run, name „Przeróbkawszystkichsurowcówznalezionych”: words 75.6 px before and 160 px after, row 312 px and 218 px. The row „Posiłek — Zioło” and two plain rows kept their measures (158, 97 and 97 px high). No sideways scroll and no text over its frame on the folded row, on the screen Programy and on the page of the function. The styleguide has the rule in the section "Program editor and the editing of a rule", since it departs from the rule on the right column.

**12. Fixed, otherwise than the finding proposes.** D-293 asks for a time at each rule of a function, so the time is not left out everywhere. Under a mark the row shows the time of the bare verb, and none where the target gives it: gathering 10 min, making no time. In a use, the time of the use's value. One helper, `ruleActionTime` in `program-editor.ts`, serves the row and the editing. New assertions in `function-variable-rows.test.mjs`: failed before, pass now. Seen in the game on the page of a function, in a use and in the editing.

**13. (a) Contested, no code change.** The check reads documents only. A new second use of a function whose initial value is gone is allowed by D-1201 and looks the same as a doubled rule, so refusing one refuses the other; the copy button is off, so no player reaches it. The new test of finding 6 holds the allowed case. D-547 and D-1201 need a word on it. **(b)** left for the return step.

**14. Fixed.** `guidelines/coding-saved-game.md` says that such a use loads with `values: {}` and with no `values`.

**15. (a) Contested.** The case is held already, in `tests/sim/saved-game-documents.mjs`: the document "a run that completed its map and is settled" gives the base, and the copy made from it, a rule with a single marked condition (021c664d2, slice 5). `carried-fields.test.mjs` requires that the load takes the document and that every field of it is read. I first added such a rule to `saved-game-fixture.mjs`; it took the same rule number and broke that test and `carried-fields-44.test.mjs`, so I took it back. The case is not in the load test's own fixture, which is what the finding names. **(b) Fixed.** The comment says 17 to 43.

**16. (a) Fixed.** Under a mark only the element as it stands, the initial thing and one thing its kind takes are tried. `reviewer-5-probe.mjs`, 600 such rules: 479 ms before and 39 ms after on this computer. With the fitting thing left out, the test of a marked rule fails. **(b) Fixed.** Only a string or a gone part is read as a value; the new assertion failed before. **(c) Contested.** The file is under 800 lines of code (the size check passes) and no addition is planned, so WAY-365 gives no reason to split it now.

**17. Fixed.** `variable-values.tsx` calls `valueInUse`.

**18. For the return step.** The sentence D-1148 needs: "Where such a rule also holds a thing the game no longer has, the sentence gives the reason „nie działa w tej wersji: {name}” in its place (D-310)."

**Also for the return step, from finding 2:** D-292 says "with the number of the first use". It should say "with the number of the first use in which the change shows".

## Checks

| Command | Exit |
| --- | --- |
| `npm run build` | 0 |
| `node --test` on seven changed test files, on the build before the fix | 4 tests failed: findings 2, 3, 12 and 16 (b); exit code not recorded (piped) |
| `node --test --test-concurrency=2` on 33 named files of `tests/view` and `tests/sim`, after the fix | 1: 662 of 664; two cases of my own tests, both corrected |
| the eight breaks of `dist/`, one test file each | 1 each, as meant; `dist/` restored |
| through heavy.py: all `carried-fields*` files and every view test that names a changed module, 1039 tests | 1: 1037 pass; `carried-fields` and `carried-fields-44` failed for the fixture change of 15 (a) |
| after 86f05b280: `carried-fields`, `carried-fields-44`, `saved-game-functions`, `saved-game`, `saved-game-spells`, `carried-functions`, `carried-save` | 0: 227 of 227 |
| through heavy.py: `test_guideline_tables`, `test_styleguide_length`, `test_function_and_file_size` | 0 (6 tests) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `eslint` and `prettier --check` on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `foundation_check.py` | 0 errors; its first run gave 1, a `decision:` line that did not begin a sentence, corrected |
| `check_instructions.py` | 0 errors, 0 warnings |
| `phone-measure.js` at 360 x 740 on each changed screen, with no hint open | nothing reported |
| console of the browser | no error, but the 401 of a page opened before logging in |

**Not run:** the full `npm test`, as the handoff says. `carried-fields-26` to `-43` were not run again after 86f05b280, which put their fixture back as it was at 6c7a572bc; they passed before it. At 1280 x 720 the map run was looked at too: the use's row stands as before, the right column beside it.

## Own-work check

Most at risk: finding 16 (a), that a marked element with a damaged thing no longer comes back marked. Only a program of the element's own kind decides which thing fits, so `thingTaken` asks `programMayHold`; the test covers eating, gathering and a condition on a tile, not every kind of action.

## Choices

- **Finding 12:** the bare verb's time. Rejected: no time at all, which D-293 forbids. If wrong: one line in `ruleActionTime`.
- **Finding 11:** the column goes under the sentence only for a too wide word. Rejected: always under it, which makes every use's row taller. If wrong: five short rules in one block.
- **Finding 2:** the number of the first use that shows the change. Rejected: number of the first use with the values of another, which contradicts itself. If wrong: the sentence of D-292 stays and the loop goes.

## Other

- **Reaches beyond the handoff:** one rule added to the styleguide (finding 11). Made-up states were put into the local game through its save address.
- **Other places that state what changed:** searched the names of the removed functions, `markOf`, "first use" in guidelines and foundations. Found D-292 (above) only.
- **Working copies:** `.runs/fix-whole/` and `.playwright-cli/` in this worktree, both removed; the local game is stopped and the browser closed.
- **Defects left uncorrected:** none in the code. Findings 5, 13 and 18 and the word of D-292 wait for the return step.
- **Unread material:** `guidelines/styleguide-browser-view.md` read in part: the roles, the general rules on layouts, sideways scroll, names of the player and what a general rule holds, and the section of the program editor. The rest was not read, though `AGENTS.md` asks for the whole. The rules of the skill `the-way-maintain-styleguide` were not read before the styleguide got its one rule; the rule follows the shape of its neighbours and the tests of tables and length pass.
- **Searches not found or unclear:** none.
