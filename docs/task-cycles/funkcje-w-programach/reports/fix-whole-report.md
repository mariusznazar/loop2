# Report: the fix of the findings of the review of the whole change

**Status:** done

## Commits

Base 851c75e48. Not pushed, nothing fetched or merged.

- `376632ad6` test: the three tables of screens (finding 1).
- `a283e651c` fix: every Minor finding.

41 files; `git diff --numstat 851c75e48 a283e651c` gives the counts. Code: 22 files under `src/browser/`. Foundation: `decisions.md` (+29 -39), `glossary.md` (+1 -1). Guidelines: two files. Skill `loop2-scene-art`: both copies. Tests: 13 files.

## Findings

All are fixed, none contested.

- **Important 1.** `"function"` added beside `"program"` in the three tables. `screen-registry`, `headquarters-screen`, `tutorial-paths` pass. No assertion changed.
- **Minor 1.** Five breaks now fail a test, each confirmed by `reports/fix-whole-mutants.mjs` (run after `npm run build`; exit 1 for each):
  - `markHolds` always true, and „wszystkie” read as „którykolwiek”: `program-functions-reading`, „a use passes over a blocked rule whose condition does not hold…”.
  - `makeRefusal` `some` to `every`: a case in `function-acts`.
  - `Math.max` to `Math.min`, and the base losing its functions: two tests in `function-copy`.
- **Minor 2.** `decision:` lines added at the tests that check the parts, and the parts left *Verification* of D-23, D-90, D-92, D-291, D-308, D-334, D-335, D-439, D-1141, D-1143, D-1148, with their examples. For D-334 and D-335 the test now also asserts the action named, not only the number. Left unchecked, since I found no test of them: D-309 (signs of a function in the minutes of an attack) and D-990 (an edit that puts in a function naming a resource the map lacks). Parts the finding did not list (D-93, D-164, D-292, D-1140, D-1146, D-1147) are as they were.
- **Minor 3.** D-527 gained the sentence, `derives from D-1147` and one sentence of *Rationale*. Its `tests:` description is gone, as a change to an entry asks; *Verification* reads `none`. New test in `function-words`.
- **Minor 4.** D-27 dropped in the four places named and in `src/browser/tokens.css:172`, which cited it for the function the same way. The lists of D-27 are unchanged.
- **Minor 5, 6.** `coding-browser-module.md` names the function and `plate-function`; `styleguide-browser-view.md` names `function-list.tsx` and D-1148.
- **Minor 7.** The dead check of `edition` and its comment are removed.
- **Minor 8.** The listed comments rewrapped, `showFunction` added to the header of `program-panel.tsx`, the list of versions over `DOCUMENT` replaced by what the document holds.
- **Minor 9.** `UNNAMED_FUNCTION` in `function-copy.ts`; `judgedRow` in `run-readouts.ts` is read by the row and by the hint. The existing `function-rows` and `tutorial-*` tests hold it.
- **Minor 10.** After „Usuń” the focus goes to the function now at that place of the list, else the one before, else the program shown (`function-list.tsx`, `focusBesideDeleted`). Test in `function-list`.
- **Minor 11.** The bar reads „← Funkcja” over a function opened on its own; over a rule unfolded in a program it stays „← Program”. Tests in `function-list` and `function-editing`.
- **Minor 12.** A number of the copy that cannot stay is taken from the list's next number on (`carried-outings.ts`; `CarriedPrograms.nextFunctionId`). Test in `carried-functions`; it fails without the fix.

## Choices (for the orchestrator)

- **„← Funkcja” is new interface text.** It is written as a sentence of D-1148, with `narrows D-288 · narrows D-306` (the cycle's), and the glossary entry „editing of a rule” names it. Rejected: contesting the finding because D-288 fixes „← Program”. Cost if wrong: revert the label, the sentence and the two relations.
- **Focus target** as above, by the styleguide rule on a vanished element. Rejected: leaving it at the container as the deletion of a program does. Cost: nil.
- **D-527 wording** follows the handoff; the behaviour is unchanged.

## Checks

- `heavy.py -- node --test --test-concurrency=2` on 34 files (the three of finding 1, the function tests, `carried-functions`, `carried-save`, `carried-outings`, `carried-programs`, `carried-waiting-loop`, the four `carried-sweep`, `carried-notice`, `tutorial-moments`, `tutorial-copy-amber`, `tutorial-tracker`, `program-panel`, `program-copy`, `program-list`, `page-screens-by-address`, `icons`) after `npm run build`: exit 0, 567 of 567.
- After the last change (the focus helper moved), build and `function-list`, `function-editing`, `function-make`, `page-screens-by-address`, `program-list`, `screen-registry`: 88 of 88; `python -B -m unittest discover -s tests/quality`: 128 tests, OK.
- `foundation_check.py` on the committed head: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Failures met and fixed on the way:
  - The size test failed twice (`createProgramsEntry` 210, then 202 lines); the focus helper went to `function-list.tsx`, then the test passed.
  - One build failed (`TS2554`, `programs-entry.ts:205`) while that move was half applied; the next build passed.
  - My own new tests failed first: a wrong action word in `function-words` („Eksploruj”), and a wrong expectation in `carried-functions`.
- Not run: `tests/browser` (the bar's text and the focus changed; GitHub runs them), `tests/invariants`, the rest of `tests/sim` and `tests/view`, the full gate. No walk, as the method of a fix gives.

## Other places that state what changed

- „← Program”: changed in the glossary entry, the headers of `rule-panel.tsx` and `rule-editing.tsx` and the comment in `program-panel.css`. D-288 and D-306 are left, narrowed by D-1148. Other comments and tests that name „← Program” speak of the editing in a program.
- D-27 cited for a function: `tokens.css` changed with the four listed.
- Code taken over: none added. The two repeats of finding 9 are merged.

## Defects left uncorrected

None met beside the findings. Long comment lines the findings did not list remain, for example in `program-head.tsx` and `programs.ts`.

## Working copies

`.runs/fix-whole/` (edit scripts, test logs, the mutant script) stood in the worktree and is removed; the mutant script is kept as `reports/fix-whole-mutants.mjs`.

## Reach beyond the dispatch

`.the-way/elements/decisions/` (template, skill, `read.md`, `decide_entry.md`), `elements/common/way_of_working.md`, `elements/glossary/` (template, skill, `read.md`, `write.md`), `task-cycle/skill/foundation_step.md`; the concerns of `executor-15-report.md`, which finding 2 cites; the entries of the decisions named above.

## Unread material

- `plan.md`: not opened; the handoff names no passage of it.
- `guidelines/testing.md`, `coding-browser-module.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `styleguide-browser-view.md`: not read whole, only the passages changed or searched. `coding.md` was read whole.
- Several changed source files were read by the passages around each change, not whole.

## Searches not found or unclear

None.
