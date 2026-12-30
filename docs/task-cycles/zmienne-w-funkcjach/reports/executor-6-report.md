# Slice 6 — acts on variables, and what a change resets

**Status:** `done with concerns` — the work of the slice is done and its checks pass; the concerns are the places later slices must take up (section "Left for later slices") and four files touched outside *Change*.

**Commit:** `9e3a9c0a1` on `task/zmienne-w-funkcjach`, not pushed.

## Files (added / removed)

| file | + | − | in *Change* |
| --- | --- | --- | --- |
| `src/browser/sim/variable-edits.ts` (new) | 378 | 0 | yes |
| `src/browser/sim/function-uses.ts` (new) | 248 | 0 | **no** |
| `src/browser/sim/function-acts.ts` | 114 | 40 | yes |
| `src/browser/sim/function-copy.ts` | 135 | 27 | yes |
| `src/browser/sim/programs.ts` | 105 | 67 | yes |
| `src/browser/sim/gone-parts.ts` | 13 | 2 | **no** |
| `src/browser/view/rule-editing.tsx` | 2 | 0 | **no** |
| `guidelines/coding-simulation-module.md` | 2 | 0 | yes |
| `tests/sim/variable-edits.test.mjs` (new) | 356 | 0 | yes |
| `tests/sim/function-uses.test.mjs` (new) | 105 | 0 | no, the test of the new file |
| `tests/sim/function-variables-play.test.mjs` (new) | 432 | 0 | yes |
| `tests/sim/function-acts.test.mjs` | 277 | 1 | yes |
| `tests/sim/function-copy.test.mjs` | 295 | 1 | yes |
| `tests/sim/function-fixture.mjs` | 45 | 1 | no, shared builders |
| `tests/sim/program-course.mjs` (new) | 60 | 0 | no, moved out of the next one |
| `tests/sim/program-functions.test.mjs` | 1 | 54 | **no**, only the move |

Why outside *Change*:

- `function-uses.ts`: `variable-edits.ts` needs `freeName` and `programName` of `programs.ts`, and `programs.ts` needs the initial values and the "use brought to its function". Both in `variable-edits.ts` would be an import cycle.
- `gone-parts.ts`: `groupHoldsGone` did not see a gone value of a use (named in *Goal* as left by slice 2).
- `rule-editing.tsx`: the two new reasons of `UnfoldRefusal` must have a sentence, or the build fails (exhaustive record). The sentences: „Rzecz w zmiennej nie działa w tej wersji gry.” and „Rzecz w zmiennej nie pasuje do reguły funkcji.”
- `program-course.mjs`: `course`, `twinNumbers` and `assertSameCourse` of `program-functions.test.mjs`, moved so that the play tests use them and do not repeat them.

## What the later slices call

- `variable-edits.ts`: `groupContent`, `placesToChoose`, `choiceRefusal` (`tooMany`, `nothing`), `withVariableChosen`, `withChoiceTakenBack`, `variableName`, `withVariableRenamed`, `variableDeleteRefusal`, `withoutVariable`, `variablesAt`, `withVariableAt`, `withPlainAt`.
- `function-uses.ts`: `newUse`, `unfitUses`.
- `function-acts.ts`: `makeFunction(state, programId, groupId, chosen?)`, `makeFunctionInCopy(state, groupId, chosen?)`; `UnfoldRefusal` has `goneValue` and `unfitValue`.
- `function-copy.ts`: `saveOutcome(copy, programs, listed, discovered?)` also gives `unfit`.

## Checks

| command | exit |
| --- | --- |
| first failing run, on the code before the change: `npm run build`, then `node --test tests/sim/function-variables-play.test.mjs` — failed on the assertion that the use holds `values: {1: "berry"}`. The assertions of the streak and the counts, which stand before it, passed on the old code already | 1 |
| `npm run build` | 0 |
| the eleven test files of the slice's *Checks*, with `tests/sim/function-uses.test.mjs`: `node --test --test-concurrency=2 …` — 147 of 147 | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` — 0 errors | 0 |
| the 14 test files that import `function-fixture.mjs`, by name (8 of `tests/sim`, 6 of `tests/view`) — 170 of 170 | 0 |
| by name, before the last changes of the test files: `copy-actions`, `simulation-inputs`, `kept-copy`, `carried-functions`, `saved-game-functions`, `program-functions-reading`, `function-save-lines`, `function-make` and `function-uses` — 128 of 128 | 0 |
| `npm run typecheck`; ESLint and Prettier on the changed files; `node tests/quality/eslint-size-rules.mjs` (0 over a threshold) | 0 |

An earlier run of the foundation check gave exit 1: three quotations on lines `decision:` were not word for word. They were corrected and the check run again.

Not run: `npm test` whole and `tests/quality` whole (the cycle's run); no browser.

Breaks made on purpose in `dist/`, each with one test file, and rebuilt after: a variable judged by its number alone, values counted as a change, a number chosen about every thing, a changed variable name told as a change, values dropped from the counts' comparison — each caught. The sixth, the base compared without the list's change in `programHasChangesCopyLacks`, was **not** caught at first; the test "a value the program lost with a variable deleted on the list…" was added and catches it.

Existing tests changed: the expected values of `saveOutcome` in `function-copy.test.mjs` got `unfit: []`. The cause is the requirement of the sentence of the uses that do not work. No invariant's test changed.

## Own-work check

The requirement most at risk: "each use has exactly the variables of its function after every act", since the load refuses a save where it does not hold. Check: `assertLoadsBack` in the fixture saves the state, loads it and compares it, after the making in a program and in a copy, the edits of a function, the unfolding, a changed value, „Zapisz w programie”, „Zapisz jako nowy program” and the case in which the list and the map run gave the same variable number to different things. All load back equal. „Porzuć zmiany” is compared with the copy before, not loaded.

The 20 functions „Ubierz” of nine variables each, in 20 programs with two uses each, stay within 65,536 bytes.

## Walk

None. No screen makes a variable or fills a value yet, so a player sees nothing different; for functions without variables the existing tests stay green. The walk of requirements 3, 4 and 6-14 is left to the slices that bring the screens.

## Left for later slices

- `withFunctionUse` in `src/browser/view/function-picks.ts:91` makes `{use: id}` without values; it has to use `newUse`, or the check refuses a function with variables.
- `src/browser/view/function-save-lines.tsx:45` neither shows `unfit` nor passes `discovered` to `saveOutcome`. Without it a program may be told as changed or unfit where the save finds a fitting discovered thing for a new variable.
- `ruleHoldsGone` in `src/browser/view/program-editor.ts:76` does not see a gone value of a use, so the copy of a single rule (D-987) stays on where the check would refuse it.
- `contentOf` in `src/browser/view/function-editing.tsx` drops the variables. An edit then keeps the function's own, so nothing is lost, but a screen that changes variables has to pass them.
- A plain thing or number put in place of a variable in the view must go through `withPlainAt`, which also takes the mark away.

## Choices, each with the way rejected

- `function-uses.ts` as a third file. Rejected: `freeName` handed in as a parameter; every caller would carry it. Cost if wrong: a move of functions.
- A save from the map run keeps the names given to variables on the list meanwhile, as a function keeps its own; a variable added in the map run takes the next free „(n)”. Rejected: the names of the map run win. Cost: one function, `withHeldContent`.
- Content without `variables` passed to an edit keeps those of the function; an empty list deletes them. Rejected: an error, which would break the present view.
- `goneValue` refuses the unfolding also where no rule holds that variable, as the sentence of D-1143 reads. Rejected: only held variables.
- In a map run the first fitting thing skips a resource the map lacks where a rule asks the map for it; otherwise the check would refuse the new use (D-990).
- A changed value of a variable that no rule holds resets nothing, since the filled rules stay.
- A copy kept for later (`kept-copy.ts`) passes no discovered things, so an initial value that does not fit stays there.
- Taking back the last choice gives the content the choosing began on, whole. A screen that lets the rules be edited during the choosing would lose those edits.

## Reaches beyond the dispatch

- Decisions D-425, D-1203, D-1206, D-1207, D-1208, D-1148 and D-990: the names, the choice, the sentence of the uses and the resources of a map.
- `variable-check.ts`, `gone-parts.ts`, `camp-programs.ts`, `kept-copy.ts`, `carried-programs.ts`, `first-rule.ts` and the view files named above: the callers of what changed.

## Working copies

`.runs/executor-6/` of the task's worktree (edit scripts, a probe, the script of the breaks) — removed. A scan file in `tests/sim/` for the starts of the play tests was removed before the commit.

## Other places that state what changed

Searched: "rules alone", "whose rules differ", "rules changed", "rule changed" in `src/browser`; the names of the changed functions; the verification lines of the decisions quoted.

- Changed: the comments of `function-acts.ts`, `function-copy.ts`, `programs.ts` and `gone-parts.ts`.
- Named only: `src/browser/sim/game.ts`, comment of `setProgram` — says a copy differs "each rule with its identity, condition and action"; since the values are now judged as written into the rules, a value no rule holds is no such change.
- Named only: the verification lines in `foundations/decisions.md` of D-93, D-131, D-164, D-440, D-442, D-1141, D-1143, D-1200, D-1201, D-1204, D-1205 and D-1207, which say that no test checks the variables or the values; partly outdated now.
- Repeats named only: `withUsesOf` and `usesGoneValue` in `src/browser/sim/carried-programs.ts` do for the reader of older saves nearly what `programBroughtTo` and the helper of `gone-parts.ts` do.

## Searches not found or unclear

- `guidelines/styleguide-browser-view.md` was read only in part (lines 1-62 and 1004-1035) before two sentences were added to `rule-editing.tsx`; `guidelines/testing.md` lines about 236-350 only in part.

## Problems

- The start hook warned that `.the-way` is not at the pinned commit. Checked: in this worktree it is (`d1746f45…`, both commands agree), so the method and the checks ran on the right version. In the main checkout `the main checkout of the repository` it stands on `9614d4fd…` while the index there records `d1746f45…`. Not touched.
- `git add` was given the directories `src/browser/sim` and `tests/sim`, not single files; the staged list was read before the commit and held only the files above.
