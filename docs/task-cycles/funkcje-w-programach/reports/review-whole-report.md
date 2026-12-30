FAIL 851c75e48926904c529233bae8aa429176a98052

Range `b86c3c01..851c75e48`. Blocking: 1 (Important). Minor: 12. Out of scope: 0.
The code of the product holds against the task as far as I read it. The one blocking finding is in three test files that the change broke, so the required run of all tests is red.

## Findings

### Critical

none

### Important

**1. Three existing test files fail at the head, 31 tests, because their tables of screens do not hold the new kind `function`.** Slice 10, commit `da505253e`.

- **Place:** `tests/view/screen-registry.test.mjs:88`, `tests/view/headquarters-screen.test.mjs:1372`, `tests/view/tutorial-paths.test.mjs:114`. The cause is the kind `function` that Slice 10 adds to the screens (`src/browser/view/screen-address.ts`, `src/browser/view/programs-entry.ts:61`).
- **What is wrong:** `src/browser/view/screen-registry.ts:169` refuses a table that leaves out a kind of screen. The product's own entry has `["programs", "program", "function"]`. The three files build tables of their own with `"programs", "program"` alone, so the registry throws "no screen entry holds the kind function" before the case begins.
- **Why it matters:** the full run is the check required before the merge. While it is red these files guard nothing: the registry of screens, the tabs and windows of Siedziba, the steps of the tutorial at each entry. On GitHub the failure also stopped parts 2 and 4 before their later steps.
- **Evidence:** run 52686362438 on this very commit: part 2 has 25 failures (14 in `screen-registry`, 11 in `tutorial-paths`), part 4 has 6 (`headquarters-screen`); parts 1 and 3 pass. The same at my own run of `screen-registry.test.mjs`: 14 of 15 fail. 10 of the 11 failures of `tutorial-paths` read "MockTimers is already enabled!", which follows from the first one of that file.
- **Way to fix:** add `"function"` beside `"program"` in the three tables. I tried it in a copy: 15 of 15, 70 of 70 and 11 of 11 pass, with nothing else changed. The try is in `reports/review-whole-probe-tables.diff` (its layout is not that of Prettier). The product needs no change. This is a cause on the side of the data, so no assertion is weakened.
- **How it got through:** the report of the executor of Slice 10 and its review both say that the other files of `tests/view` were not run.

### Minor

Each is within the task, save where its words say otherwise.

1. **Five rules of the functions have no test that would notice their break.** Found by the mutation run and confirmed by hand with all 13 files of tests of functions, view included (`reports/review-whole-mutants.mjs`); each broken version passed them all. The code is right today.
   - `src/browser/sim/program-functions.ts:156` (`markHolds`, used in `useJudgement`): whether the condition of a stuck rule holds can be read as always true, or „wszystkie” as „którykolwiek”. It matters where a rule of the function lies outside the repertoire (it is `blocked` whatever its condition says) and its condition does not hold: the folded row would name its reason, against D-310. Case to add: rule 1 outside the repertoire under a condition that does not hold, rule 2 stuck under one that holds; and the first alone, which has to read as unmet.
   - `src/browser/sim/function-acts.ts:95` (`makeRefusal`): `some` can become `every`. No case has a group with a use beside a plain rule, against D-1142 „where it holds a use of a function”.
   - `src/browser/sim/function-copy.ts:170` (`savedIntoProgram`): `Math.max` of the two counters can become `Math.min`. Then a saved function could give a number to a second rule.
   - `src/browser/sim/function-copy.ts:126` (`copyWithFunctionMade`): the base can lose the functions it had. No case makes a function in a map run whose copy already uses one; „Porzuć zmiany” would lose them.
2. **`foundations/decisions.md`, *Verification*, calls parts unchecked that tests check** (merge review Minor 1, slice 3 Minor 2, the concern of Slice 15). Seen by me: D-1141 (the card that sends a character: `tests/view/function-save-lines.test.mjs:189`), D-1143 (the plain rules of an unfolding: `tests/sim/function-acts.test.mjs`, „„Rozwiń na reguły” puts plain rules…”), D-1148 (the sentence „Używają jej: …”: `tests/view/function-editing.test.mjs`), D-439 (functions in a judging: `tests/sim/program-functions-reading.test.mjs`). The report of Slice 15 names D-23, D-90, D-92, D-291, D-308, D-309, D-334, D-335 and D-990 too, which I did not open one by one. An agent comparing a later change by hand takes these parts as having no test. No sentence on behaviour is wrong.
3. **D-527 does not say what an amber rule inside an unfolded function does** (concern of Slice 12). `src/browser/view/tutorial-moments.ts`, `amberRules`: a use counts as one rule, so an amber rule inside an unfolded function whose use can start begins no step of the hint. D-527 reads „the moment lasts while any bar is amber”. The plan asked for this reading and the loss is a hint shown a little later, so Minor. Way: one sentence in D-527 that a use counts as one rule, or count the rules inside.
4. **D-27 is cited for a function it does not name** (slice 6 Minor 1). `.claude/skills/loop2-scene-art/SKILL.md` and its copy, `src/browser/styles.css:1675`, `src/browser/view/controls/react-game-icon.tsx:2`. The lists of D-27 and D-1060 name things, creatures, archetypes, buildings and actions. Add the function there, or drop the citation.
5. **`guidelines/coding-browser-module.md`, „Kontrolki i ich aktualizacja”,** says `GameIcon` draws a thing or an action on the plate of its kind, with no word of a function and `plate-function` (slice 6 Minor 2).
6. **`guidelines/styleguide-browser-view.md:1259`,** the line „Plik:” of „The screen Programy”, does not name `src/browser/view/function-list.tsx`, and the *Decision* line of that rule does not name D-1148 (slice 10 Minor 4).
7. **`src/browser/sim/function-acts.ts:297`, `edition`:** the check of the bound of a rule number can never act, since `checkFunctionContent` refuses first; the mutation run shows it (taking the check out breaks nothing). Its comment „is refused here” names the wrong place (slice 13 Minor 1).
8. **Comments.** `src/browser/sim/game.ts:145` is one line of 176 characters (slice 3 Minor 3). Alike, left unwrapped by this change: `src/browser/sim/judging.ts:84`, `src/browser/view/program-head.tsx:4` (242), `src/browser/view/program-list.tsx:7`, `src/browser/view/program-panel.tsx:17`, `src/browser/view/programs-entry.ts:4`, `src/browser/view/rule-editing.tsx:5`, `src/browser/view/function-editing.tsx:6`, and the broken wrap at `src/browser/sim/programs.ts:560`. The header of `src/browser/view/program-panel.tsx:1` lists the boundary without `showFunction` (slice 10 Minor 3). The comment over `DOCUMENT` in `tests/sim/saved-game-fixture.mjs` goes on listing what each version added, against „### Comments” (slice 13 Minor 2).
9. **The same thing written twice.** `FUNCTION_NAME = "Funkcja"` in `src/browser/sim/carried-programs.ts:322` and `src/browser/sim/function-acts.ts:55` (slice 14 Minor 3). How a use reads as amber in `judgedUse` (`src/browser/view/function-rows.tsx`) and `standsAmber` (`src/browser/view/tutorial-moments.ts`): a change of one can leave the hint at a row that is not amber.
10. **Focus after „Usuń” of a function goes to the container of the screen,** `src/browser/view/programs-entry.ts:107` (`leaveGone`) (slice 10 Minor 1). A keyboard player starts again from the top of the screen. The same function serves the deletion of a program, so it follows the pattern that stands.
11. **The bar over the editing of a rule of an opened function reads „← Program”,** `src/browser/view/rule-editing.tsx`, `RuleEditingBar`, though it goes back to the function (slice 10 Minor 2).
12. **`src/browser/sim/carried-outings.ts`, `functionsOf`:** a function of the copy with a number above 2^52 gets a new one without a look at the player's list, so the kept program may use another function (slice 14 Minor 2). Only a crafted document gets there and it costs its own player one kept program.

## Declined to judge

- The limit of 64 KiB for a saved game (D-104) with many functions: outside the task.
- After „Zrób z tego funkcję” the chronicle names each moved rule as removed, and the end window names the use of an empty function as a rule that never fired: no source says otherwise, and both are true.
- `sharedConditions` advises from the program as written, not from the rules of its functions: the hint about functions is another task (`task.md`, Out of scope).
- A rename of a function on the list during a map run leaves the old name in the copy: D-386 of this change names it.

**Parts neither checked nor named:** none. I compared the new sentences of the 11 new decisions and of each changed one with the `decision:` lines of the tests and with *Verification*. The sentence of D-386 on the numbers of deleted rules and equal names has no `decision:` line of its own, but `tests/sim/saved-game-functions.test.mjs` holds it (seen by me for the action that goes on; for the equal names I rely on the review of Slice 14). The sentence of D-281 on the nearest screen, whose list of tests left *Verification*, is held by `tests/view/page-screens-by-address.test.mjs:552`.

**Checks the product gives this review:**

- **Mutation testing** (`guidelines/testing.md`, „Mutation testing”): run, in two passes, 4 min 21 s and 5 min 12 s, 2 processes.
  - Pass 1: `program-functions.ts`, `function-copy.ts`, `function-acts.ts` whole, 607 mutants, against `program-functions`, `program-functions-reading`, `function-acts`, `function-copy`, `function-fed`. Found: 89.6%, 91.6% and 88.0% of covered ones.
  - Pass 2: the changed ranges of `program-check.ts`, `programs.ts`, `kept-copy.ts`, `reset-scope.ts`, `judging-record.ts`, against the first four of those files with `saved-game-functions` and `carried-functions`.
  - Sorting of the survivors: real gaps are Minor 1. The others: words of thrown errors (no one requires them); `ownMark`, held by `tests/view/function-editing.test.mjs`, which the tool does not see; the memory of `expandedProgram` (speed alone); the double check of Minor 7; empty lists of events and `?? []` where the list is always there. In `programs.ts`, `reset-scope.ts` and `judging-record.ts` most survivors stand in rules older than this change, whose tests I did not give the tool; two of them I broke by hand against 16 further files and both were caught.
  - Not covered: `saved-game.ts`, `carried-*.ts`, `camp-pick.ts`, `loop.ts`, `game.ts`, `judging.ts`, `run-readouts.ts`, `understanding.ts`, for the time limit. The reader has the 18 125 damaged documents of the review of Slice 14.
- **The size of functions and files** („### Size of a function and a file”): run, passes.
- **Comments, source of each expected value, assertions on behaviour, changed expectations:** by reading. The changed expectations of old tests follow the raise of the version to 44, the new icon, and D-96. No changed invariant test.
- **The return conditions of „Not tested on purpose”:** no condition met.

## Checks

| Check | Result |
|---|---|
| GitHub run 52686362438 (`tests.yml`, this commit) | failure: parts 2 and 4 as in finding 1; part 1 (344 Node tests, 215 of `tests/invariants`) and part 3 (3246 tests) pass |
| `python -B -m unittest discover -s tests/quality` in the reviewed worktree (part 2 of the run did not reach it) | exit 0, 128 tests, 251 s |
| `python -B -m unittest discover -s tests/agent_workflow` (part 4 did not reach it) | OK, 102 tests |
| the five files of `tests/browser`, headless, one at a time (part 4 did not reach them) | 47 of 47, `function` in both layouts among them |
| `tests/sim`: `program-functions` 18, `program-functions-reading` 10, `function-acts` 14, `function-copy` 19, `function-fed` 3, `saved-game-functions` 17, `carried-functions` 14 | all pass |
| `tests/view`: `function-rows` 13, `function-editing` 13, `function-make` 13, `function-list` 8, `function-save-lines` 9, `function-words` 5, `carried-notice` 10 | all pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py b86c3c01 851c75e48` | 108 files, +11305 lines, of them 2059 one document of version 43 |
| `test_function_and_file_size.py` | 2 tests, OK; no function and no file over the threshold |
| `.the-way` | stands on the pinned commit 9614d4fdd |

Not run: `tests/deploy` (part 4 did not reach it; the change touches nothing it reads), the whole of `tests/sim` and `tests/view` (forbidden here; GitHub ran them), a walk of my own in the browser. No check took longer than 15 minutes.

**The structure of the code.** The rules of functions stand in files of their own (`program-functions.ts`, `function-acts.ts`, `function-copy.ts`; `function-*.tsx` in the view) and the shared files call them. The greatest growth: `rule-row.tsx` +190, `carried-programs.ts` +171, `program-check.ts` +141, `saved-game.ts` +136, `program-head.tsx` +113, `rule-list.tsx` +106; `game.ts` and `program-list.tsx` fell. No code without a user found but Minor 7. No code was moved because of the threshold.

**Slices with no review of their own** (1, 2, 4, 5, 7, 8, 9, 11, 12, the merge of main, 15): judged from their diffs and reports. No blocking finding in them. The merge `a06456996`: the three *Verification* blocks (D-131, D-290, D-308) keep both sides, main dropping what its tests now check.

**Walks taken over:** Slice 9 took over those of Slices 7 and 8; each requirement in its report has a case with a verdict or a reason.

**Mismatches passed on:** `rule-picks.ts` (slice 2), `gone-parts.ts`, `first-rule.ts`, `tutorial.ts` (slice 3), `saved-game-documents.mjs` (slice 14) and the nine extra entries (slice 15) follow from what the slices had to do. The scratch directory of slice 8 is gone.

**Reaches beyond the dispatch:** I read logs of the named GitHub run with `gh` (read only), and ran `tests/quality`, `tests/agent_workflow` and `tests/browser`, which the stopped parts left unrun.

**Working copies:** `.runs/review-whole/head`, a worktree of the head with its own packages and build; every broken or patched version stood there alone. It and the whole directory `.runs/review-whole/` are removed. The reviewed worktree is clean, on the same commit.

## Unread material

Decisions read whole: 12 (D-1140 to D-1150, D-281). The other changed decisions I read as their diff with the whole of the changed paragraphs, not the rest of the entry; decisions the change does not touch only where a check led there (D-27, D-527, D-1060 in part).

- `guidelines/coding.md` and `guidelines/coding-browser-module.md` read whole. `guidelines/testing.md`: whole but for a stretch of „Trust boundaries” and the ends of its longest lines. `guidelines/coding-simulation-module.md`: without part of its table of files. `guidelines/coding-saved-game.md` whole. `guidelines/coding-content-data.md`: without the start of its table. `guidelines/styleguide-browser-view.md`: only the changed lines, the roles and „The screen Programy”; its general rules of look are not checked by me.
- `guidelines/prose.md` is not in this product. `foundations/part_map.md` not read whole; that each file has a part is held by `foundation_check.py`. Of the invariants, `program-functions-as-rules` and `page-address-fragment` read whole, the others not.

## Searches not found or unclear

- The logs give no reason but the missing kind for the red parts; no other test table without `function` was found (`tests/`, by the failures and by a search for the two kinds).
