# Return step

**Status:** done with concerns (one for the human, under "Concerns")
**Commit:** e498ea6f0 on task/zmienne-w-funkcjach, not pushed. Base of the step: 86f05b280.

| File | + | - |
| --- | --- | --- |
| foundations/decisions.md | 83 | 109 |
| foundations/glossary.md | 1 | 1 |
| 13 test files under tests/sim and tests/view | 26 | 9 |

No product code changed.

## What changed

- **Verification** of D-93, D-126, D-131, D-164, D-289, D-292 to D-293, D-310, D-440, D-442, D-547, D-990, D-992, D-1140 to D-1143, D-1147, D-1148, D-1200 to D-1209: names only what no test or invariant checks; the pairs for held parts are gone.
- **Sentences corrected to the code:**
  - D-292: "with the number of the first use in which the change shows".
  - D-293: the time where a variable stands in the place of the target.
  - D-547 and D-1201: a gone initial value in a new use, also a second one, is taken and not told from a doubled rule.
  - D-1148: the reason „nie działa w tej wersji” in the sentence „Nie zadziała”.
  - D-93, D-131, D-440, D-442: a changed value resets, erases or raises only where a rule of the function holds the variable (see Concerns).
  - D-164, D-1204: what a use gets where the initial value does not fit; which value stays at a change of a function (plan choice 4, not in the log before).
  - D-1201: in a map run the fallback thing passes by what the map lacks.
  - D-988: a variable picked in a condition suggests no action.
- **D-992** (finding 13(b)): the pair about the pick is gone; both its new sentences are held, *Verification* is `none`.
- **Glossary, "content revision":** it still said that any change of a function's rules raises it.
- **Tests:** four quotations follow reworded sentences, `decision:` lines added beside tests that held a sentence with no line, one test title follows D-292. No assertion changed.
- No new decision number used (D-1210 to D-1219 free). No invariant, part map or environment fact written.

## Settlements

Rows 1, 4, 5, 8, 9, 10, 12, 15, 16 stand in D-1200 to D-1208; rows 2, 6, 7, 11, 13, 14 in D-1141, D-310, D-289, D-131 (with D-93, D-440, D-442), D-547, D-1147; rows 3 and 22 (of the plan) in the invariants `program-functions-as-rules` and `design-token-contrast`; row 17 in the glossary ("variable"). All written by earlier steps; none missed. Choices written here went to the entries named above.

Choices left as rows of the questions table: C1, C3, C6, C8 to C12 and the executors' choices about code structure, wording and layout; that a save from a map run keeps names given to variables on the list meanwhile (held by a test in function-copy, stated by no decision).

## Parts and their checks

"test" means a line `decision:` in the file named (s = tests/sim, v = tests/view).

| Entry, part | Check |
| --- | --- |
| D-93 value and variable and the counts | s/function-acts; a value no rule holds: unchecked |
| D-126 misfit rule passed over | s/program-functions |
| D-131 changed value / change leaving filled rules the same | s/function-copy / s/function-variables-play; a value no rule holds: unchecked |
| D-164 variables and values belong to the copy / values given at the save | s/function-copy |
| D-289 greying among values | v/variable-values |
| D-292 number of the use in which the change shows | v/filled-rules-reading, v/function-make |
| D-293 page of a function / unfolded in a use / editing | v/function-variable-rows / same / unchecked |
| D-310 „tu nie pasuje” | v/function-variable-rows |
| D-440 change keeping filled rules, and a changed value | s/function-variables-play; a value no rule holds: unchecked |
| D-442 changed value / change keeping filled rules | s/function-acts / s/function-copy, s/function-variables-play; a value no rule holds: unchecked |
| D-547 value the game lost / only its rules passed over / exception for a new use | s/carried-functions / s/program-functions, s/carried-functions / s/function-variables-check |
| D-988 variable picked suggests nothing | unchecked |
| D-990 value the map lacks | s/function-variables-check |
| D-992 variables of a camp function | s/function-variables-check, s/program-functions |
| D-1140 rules may hold variables | s/function-variables-check |
| D-1141 values of a use | invariant program-functions-as-rules; s/function-variables-play, s/program-functions |
| D-1142 choice before the function is made | s/function-acts, v/function-make, v/variable-choice |
| D-1143 values written / button off | s/function-acts, v/variable-values |
| D-1147 values in the row, three and more, underlined | v/function-variable-rows |
| D-1148 list / „Nie zadziała” / at „Zapisz” / gone thing reason | v/variable-list / v/variable-list, s/function-uses / s/function-copy, v/function-save-lines / s/program-functions |
| D-1200 kinds / what is none / no variables / names | s/function-variables-check, s/function-variables-play / s/variable-edits / s/program-functions / s/function-variables-check, s/variable-edits |
| D-1201 initial value / fallback / map run / second use | s/function-acts, v/variable-values / s/function-uses / s/function-uses / s/function-variables-check |
| D-1202 rule passed over / change goes through | s/program-functions, v/filled-rules-reading / v/function-save-lines |
| D-1203 pick of variables / greyed / value beside name | v/variable-picks |
| D-1204 „+ zmienna” / button off / delete / only added in a map run / variables of a use / value that stays | v/variable-list / v/variable-list / v/variable-list, s/variable-edits / unchecked / s/function-acts, s/carried-functions / s/function-acts, v/function-save-lines |
| D-1205 kind of condition | s/function-variables-check, s/variable-edits, s/carried-functions |
| D-1206 part „Zmienne” / things shown / number / no suggested value | v/variable-values / same / same / unchecked |
| D-1207 choosing by clicking, labels, limit | v/variable-choice, s/variable-edits |
| D-1208 name on its field / underline / "stands for nothing else" | v/function-variable-rows / contrast by design-token-contrast, place unchecked / unchecked |
| D-1209 reader of older saves | s/carried-versions, s/carried-functions |
| D-40, D-42 pairs of the two roles | invariant design-token-contrast |
| Invariants the change took away | none |

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py`, after the first edit | 1: D-440 at 604 words of 600 |
| the same, after rewording D-440, and again after the commit | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx prettier --check` on the changed tests | 0 |
| through heavy.py: `node --test --test-concurrency=2` on the 13 changed test files, named one by one | 0, 173 of 173 pass |

Not run: `npm run build` (no source changed since the build of 86f05b280 in `dist/`), the full gate (handoff), a browser walk (no behaviour changed).

## Own-work check

Most at risk: a `decision:` line beside a test that does not hold the sentence. The new lines were placed by the test titles and the bodies read for D-93, D-292, D-293, D-440, D-442, D-547, D-990, D-1148, D-1201 and D-1204; for D-1140, D-1200 (no variables), D-1202, D-1203, D-1206 I relied on the title and on the reports, without reading the whole body. No test was broken on purpose.

## Concerns

1. **For the human at the merge.** To do 11 and settlement row 11 say that a changed value of a use does what a changed rule does. The code resets, erases and raises nothing where no rule of the function holds that variable (every such judgement reads the rules with the values written in). I narrowed D-93, D-131, D-440 and D-442 to the code, since the character then does the same. If the accepted sentence is to hold as written, the code changes instead. No test covers this case; I read it in `sameUse` and `contentDiffers`, and did not run it.
2. D-988, D-1201 (map run), D-1204 (value that stays) record choices executors and the planner made; the human accepts them at the merge.

## Other places that state what changed

Searched tracked files without `.the-way`, assets and JSON for "first use", "content revision", "initial value of each", "value of a use resets/raises/erases", "changed value". Changed: the glossary entry "content revision", the title and lines of the tests above. Left: the comment of `SavedProgram` in `src/browser/sim/types.ts:283` ("its rules, rule groups ... differ"), which words it as D-442's first paragraph does.

## Left as found

- The three over-wide comment lines of the review's N1: they block nothing and go to the request's list.
- `src/browser/sim/reset-scope.ts:85` (executor 16): out of the task's scope.

## Reaches beyond the handoff

Executors' reports' sections on choices and concerns, the parts of `src/browser/` named above (read only), the glossary and decision templates.

## Working copies

None in the worktree; helper scripts stand in the session's scratchpad.

## Unread material

Executors' reports: the sections on choices, concerns and other places only. The reviews of slices 2, 3, 4, 5, 16: not read, their open points taken from the whole-change review. `plan.md`, `task.md`, `cycle.md`, the whole-change review and `fix-whole-report.md`: read whole; `fix-run-1-report.md`: its "Choice" section, which records no choice for the log. Test files: the passages at the lines cited.

## Searches not found or unclear

none

## Return

**Status:** done. **Commit:** 6df0623af, not pushed (one test file, `tests/view/function-variable-rows.test.mjs`).

**Finding 1 (D-1208 and D-1147, the look of a variable had no check): fixed**, by a stylesheet check in place of naming the parts unchecked again. One new case reads the game's stylesheets and asserts `variable-field` and `text-strong` on a name in the rules and at a chosen place, and the solid underline of a value, under the `decision:` lines of D-1208 and D-1147. With it the *Verification* of both entries is true as it stands, so `foundations/decisions.md` is unchanged.

Seen failing, each with `src/browser/program-functions.css` broken and then restored with `git checkout`:

| Break | Exit of the new case |
| --- | --- |
| every `var(--variable-field)` background to `var(--plate-function)` | 1 |
| the underline of `.rule-variable-value` to `text-decoration: none` | 1 |
| the background of the chosen place alone to `var(--plate-function)` | 1 |
| restored | 0 |

A first try broke the copy in `dist/public/` and the case passed: it reads `src/browser/`. That copy was restored from `src/`.

Limit: the case reads the named rules; a later rule that overrides them is not seen.

| Command | Exit |
| --- | --- |
| `node --test tests/view/function-variable-rows.test.mjs` | 0, 10 of 10 |
| `npx prettier --check` and `npx eslint` on that file | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

**Defects left uncorrected:** the three Minor findings of the review report, which the findings file does not hold: the pairs of D-440 and D-442 say "nothing reset" where they mean erased and raised; D-131's *Rationale* is wider than its sentence and no entry says the exception awaits the human; the list in `tests/view/variable-list.test.mjs` shows no number variable.

**Other places that state what changed:** none. **Unread material:** none of the findings file or the review report.
