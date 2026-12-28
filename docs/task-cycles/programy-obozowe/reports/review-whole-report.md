FAIL 5f49d350e1d4d2f59ee2c01f80a274d2465729f6

# Review of the whole change „programy obozowe”, `db66b5da..5f49d350`

The code does what the task and the changed decisions ask: no defect of behaviour was found. The three blocking findings are parts of binding sentences this change writes that no invariant and no test holds and whose *Verification* does not say so (WAY-419). Each is shown by a change of the code that breaks the part and leaves the tests green.

## Findings

### Critical

None.

### Important

1. **D-384, „on the screen of a map run its first map program”, is held by no test.** `src/browser/view/program-panel.tsx:226` (`nextShown`, `programsOfKind(state.programs, "map")[0].id`); `foundations/decisions.md`, D-384. The change adds this clause to the binding sentence. Its *Verification* names only „Otwarte: {mapa} →” as unchecked. No test of D-384 (`tests/view/program-panel.test.mjs`, `tests/view/page-programs.test.mjs`) has a camp program before the first map program. Put back as `state.programs[0].id`, the line leaves all 381 tests of the files that touch these assignments and D-384 green. Why it matters: a player who deletes „Program” after making „Obóz” has a camp program first on the list; after „Usuń” or „Zakończ” the panel of a map run would open a camp program, which is not on that panel's list. Evidence: `reports/review-whole-mutants.diff`, last hunk. Remedy: one test of `nextShown` or of the panel with a camp program first on the list, or the clause's mention in *Verification* with a pair of examples. Within the task.

2. **D-170, assigning „also while the character is in (…) an earning loop, which goes on with its own copy”, is held by no test for the loop.** `src/browser/sim/programs.ts:465` (`pickProgram`) and `:485` (`pickCampProgram`); `foundations/decisions.md`, D-170, *Verification* `none`. Both tests that quote the sentence (`tests/sim/camp-programs.test.mjs`, „an assignment made during a map run leaves the run and its copy as they were”; `tests/view/camp-programs.test.mjs`, „both lists of Postać act while the character is in a map run (…)”) stand on a manual map run alone. With both functions made to throw for a character with a loop, all 381 tests stay green. Why it matters: a character in a loop takes no pick in the card „Wyślij na wyprawę” (D-243, D-329), so refusing it here too is a likely later mistake, and Postać is then the only place to assign. Evidence: `reports/review-whole-mutants.diff`, first two hunks. Remedy: the same assertion on a state with a loop going on, the loop unchanged after both picks. Within the task.

3. **D-446, the lists „side by side in the computer layout and one under the other in the phone layout”, is held by no test and not named as unchecked.** `src/browser/character-screen.css:322` and `:368` (`.character-programs`); `foundations/decisions.md`, D-446. *Verification* still names only the icon file and the button of the phone layout. `tests/view/camp-programs.test.mjs` quotes the whole sentence but checks only the order of the lists and the text under them: jsdom lays nothing out, and `tests/browser/screen-layout.test.mjs` measures overflow and touch targets, not the columns. No test reads `.character-programs` otherwise than as a class name. The layout itself is right (the author's screenshots at 1280 and 360 px show it), so only the entry is to be mended. Remedy: add the part to *Verification* of D-446 with a complies and a violates example, as for the button. Within the task.

### Minor

4. `guidelines/coding-browser-module.md:322`, section „Ekran w Reactcie: Postać”: the boundary is still given as `createCharacterScreen({ onBuy, onTakeBack, onStop, onPutOn, onTakeOff, props })`. The change adds the required `onPickProgram` and `onPickCampProgram` (`src/browser/view/character-programs.tsx:23`). An agent building on the guideline would leave them out; the type check would stop it. Within the task.

5. Weak spots of tests found by mutation testing, each surviving the tests that reach it. The code is right in each. Within the task:
   - `src/browser/sim/camp-programs.ts:83`, `some` changed to `every`: „Nowy program obozowy” is tested with no camp action known and with all known, never with one. An assertion that it stands once „Zjedz” alone is discovered holds D-167.
   - `src/browser/sim/camp-programs.ts:131`, `program.groups.every` changed to `some`: no test puts an action or a condition of a map in the second rule group of a camp program. An assertion that such an edit is refused holds D-992 for every group.
   - `src/browser/sim/programs.ts:491`, `{ ...state.campPrograms }` changed to `{}`: assigning a camp program to one character would take away the other's. The map side has that test („an assignment of one character leaves the other characters' programs”), the camp side has none.
   - `src/browser/sim/reset-scope.ts:144` and `:146`, the condition changed to `true`: a reset of „Skrzynka”, „Mapy” or „Odkrycia” alone that clears the assignments goes unseen. An assertion that both stay holds it.
   - `src/browser/sim/camp-programs.ts:53`, the condition changed to `false`: the descriptions of the actions at the camp („Zapala ognisko w obozie czarem Płomyk.” and the others) fall back to the words of a map, unseen.

6. `tests/sim/camp-programs.test.mjs`, „the strict load refuses a document whose kinds and assignments do not agree”, cites `invariant: saved-game-reader`, which speaks of the reader that carries a document. What it checks is the strict load, invariant `save-version`. Within the task.

## Declined to judge

- „Wytwórz” of a camp program must leave out the things that need a furnace (D-992) once the parallel task of the furnace merges. At this base no thing needs one and the data have no mark for it; the author's report names it. Whichever of the two merges second has to add it.
- `src/browser/sim/carried-save.ts:669`: the check `String(character) === key` is held by no test (its test gives the key `01` the same value as `1`). The check and its test stood before this change.
- The removed test lists of *Verification* (D-164, D-165, D-169, D-170, D-180, D-182, D-243, D-402 and others): the repository already took this way at `456a258d`. The pair of examples taken from D-182 (the program of a new game with an empty plan) is held by `tests/sim/copy.test.mjs`, „a new game holds program 1 …”.

## Parts neither checked nor named

- D-384: on the screen of a map run, its first map program (finding 1).
- D-170: assigning during an earning loop, the loop going on with its copy (finding 2).
- D-446: the lists side by side, and one under the other in the phone layout (finding 3).

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, „Mutation testing”): run on the changed functions of the simulation and on the new files, in two runs with chosen test files (510 mutants in 1 min 27 s; about 400 in 4 min 33 s), exit 0 both. Survivors that touch changed lines and bear on meaning were run again by hand against the tests that reach them, `saved-game`, `carried-save` and `carried-versions` among them; what still survived is finding 5. The rest are texts of thrown errors, type guards, equal changes, or lines the change did not touch, whose tests were outside the chosen files; not every one of these was run again. A first run with `saved-game`, `carried-save`, `carried-versions` in the test list was stopped by me after about 19 minutes, the dry run alone having taken 9.
- Each test against its rules (level, source of the expected value, an assertion that could be a wrong contract): run by reading; findings 1–3, 5 and 6.
- Phone measure of the changed screens: run through `tests/browser/screen-layout.test.mjs`, green.
- States of a screen other than the one the browser tests measure: not run in a browser of my own; judged from the author's six screenshots, no fault seen.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 150 infos.
- `python -B .the-way/task-cycle/change_file_sizes.py db66b5da 5f49d350`: exit 0.
- `node tests/quality/eslint-size-rules.mjs` on the head: exit 0, no function and no file over a threshold.
- `node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json --noEmit`: exit 0.
- ESLint and Prettier (`--check`) on the changed files: exit 0 both.
- `node --test --test-concurrency=2` on camp-programs (sim and view), program-list (sim and view), copy, copy-actions, `carried-*`, `saved-game*`, loop, reset-scope, character-screen, program-panel, send-card: exit 0, 760 of 760.
- `node --test --test-name-pattern="character|program|every kind" tests/browser/screen-layout.test.mjs` through the queue: exit 0, 7 of 7, both layouts.
- Crafted input at the save boundary, 27 documents through `loadSavedGame` and `carriedSave`: an unknown, missing, array, `__proto__` or `toString` kind; a trip plan, foreign action or condition in a camp program; a camp program as last entered, as the copy's program and as the counts' program; assignments of a missing program or character, `null`, an array, a `__proto__` key; conditions 3000 deep; holes and other values in the list; a former field. Nothing threw, every document of a wrong kind was refused by the strict load, every carried game was accepted by the load again. A document of version 34 came through with every program a map program and the pick before the last used one. A number above the range of its condition is taken by the load on purpose (D-213), as before the change.

## Checks not run

- `npm test` whole and `tests/quality` whole: the handoff leaves them to CI.
- A walk through the screens in a browser of my own: see above.

## Checks longer than 15 minutes

- The run of 760 tests took 16 minutes with 2 processes while Stryker ran beside it. Most of it is `carried-versions`, `carried-save` and `saved-game` (`saved-game` alone about 2 minutes). `--test-concurrency` runs files in parallel; these are single long files.
- The first Stryker run, stopped by me after about 19 minutes; `concurrency` was 6. Leaving the three files above out of its tests brought it to 1 min 27 s.

## Reaches beyond the dispatch

- `gh api` read of the author's six screenshots in the private repository of screenshots, at the commit the author's report names, to judge the layouts. Nothing was written there.

## Working copies

- `.runs/review-whole` with the worktree `head` in it, the scripts, logs and screenshots: removed (`git worktree remove --force`, `git worktree prune`, then the directory). Nothing remains.
- Kept: `reports/review-whole-mutants.diff`, the changes that show findings 1 and 2; apply with `git apply`, build with `tsc -p tsconfig.browser.json`, run the tests of `tests/sim` and `tests/view` that name the program assignments or D-384.

## Unread material

Decisions of my selection read whole, with rationale and rejected options: 17 (D-124, D-164, D-165, D-166, D-167, D-169, D-170, D-171, D-180, D-182, D-206, D-243, D-384, D-446, D-546, D-991, D-992). Of the rest: D-402 in part; the other full entries of my index by their binding sentences, about 25; about 470 by heading alone. Bearing on the change and not read whole: D-213, D-288, D-289, D-290, D-329, D-376, D-439, D-547, D-988.
- `guidelines/coding-browser-module.md`: the table of files near its start in part.
- `guidelines/styleguide-browser-view.md`: not read: the table of roles, „Main button, secondary action and tab”, „Hints of the tutorial”, the style of the mage and the sections of Siedziba, Mapy, Wiedza, the map run and the accounts.

## Searches not found or unclear

none
