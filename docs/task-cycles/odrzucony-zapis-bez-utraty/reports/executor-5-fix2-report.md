Status: blocked

# Report — second fix of Slice 5 (make-change, variant "the fix of a review's findings"): N-1 and N-2

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, fix range from `8762a7c8`. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

## Why blocked

The human's decision for N-1 cannot be built inside `src/browser/sim/programs.ts` without that file going
over the threshold of 800 lines of code (D-425). The coordinator's constraint says: "if either would pass,
stop and report". A move of code out of `programs.ts` would make room, but the method allows a fix to move
code ahead of the threshold only where the plan wrote an estimate beside the move
(`.the-way/task-cycle/change/SKILL.md`, section 1), and the plan has none for `programs.ts`.

Measured, not guessed. I built the decision in the worktree as the smallest code I could write, then
reverted it:
- in `programs.ts`, one shared reading of a stored condition, `STORED_CONDITION` (a finite number as it
  stands, a place of `GEAR_PLACES`, each refused with `ProgramCheckError`), exported so that the load uses
  it in place of its own `SAVED_CONDITIONS`;
- `editorReading(allowed, previous)`: a number or a place the program before the edit already holds for
  the same kind is read by `STORED_CONDITION`, any other by `checkNumber`/`checkPlace` (D-376 unchanged);
- `checkProgram(value, run, previous = null)`, called by `editProgram` with the listed program and by
  `setProgram` in `game.ts` with the copy (`run.copy.program`) or with `teamProgram(state).program`.

That prototype made both new tests pass (`npm test -- tests/sim/saved-game-admitted.test.mjs`, exit 0,
13 pass) and compiled (`tsc --noEmit` exit 0). Measured with the size rules of D-425 (`max-lines`,
`skipBlankLines`, `skipComments`), it came to:
- `programs.ts`: **828** lines of code, against 796 before (+32), over 800;
- `game.ts`: **791** (+4), under 800.

Even the reading alone (about 13 lines) and the change to `editorReading` (about 15) exceed the 4 lines
left. All of the prototype's code is reverted (`git status` was clean apart from the files committed below).

## Question of decision

**What do we do about `programs.ts` having no room for the editor's reading of an untouched condition?**

What the player sees today, at `8762a7c8`: a save holding a program whose condition number lies beyond
today's range (for example „Przedmiot poniżej” of 80 where the data now take 0–50) loads, since Slice 5.
The first edit of any rule of that program, on the list or in the copy of a map run, then throws an error
that no code handles, and by D-323 the game closes to the waiting screen. Before Slice 5 the same save was
refused at the load and replaced by a new game, with the old one kept as the previous save.

The options:

a) **A move first, then the decision's code.** The plan gains, as a step before this fix, a move with no
   change of behaviour. One part of `programs.ts` that can change on its own goes into a file of its own,
   with its estimate beside it: about +32 lines for this fix and 828 without the move. A candidate part is
   the checking of a program's conditions and actions — `checkResource`, `checkItem`, `checkTarget`,
   `checkPlace`, `checkNumber`, `checkCondition`, the condition lists, `checkAction`, the readings and
   `checkProgramBy`, about 300 lines, with `ProgramCheckError` beside them. That file's importers and its
   tests (`tests/sim/action-targets`, `condition-tree`, `drop`, `spells-actions`, `combat`, `gear-wear`,
   `gear-condition`, `joined-program`, `saved-game.ts`, `previous-programs.ts`, `game.ts`) are pointed at the
   new file in the same step. After that, the decision's code goes in as prototyped.
   - Cost: a change of import paths across about 15 files, and the review of the move.
   - If not done: N-1 stays.
b) **An exception for `programs.ts` in D-425.** A human-approved change of the decision, as
   `guidelines/coding.md` ("Size of a function and a file") requires.
   - Cost: the file can grow on without limit, which the rule exists to stop.
c) **A higher threshold** in D-425. This touches every file of the product.

Recommended: **a)**. The checking of a program is a part that changes on its own: the load, the reader of
previous programs and the editor all call it. After the split, the shared reading of a stored condition
lives in that file as one rule in one place, as the decision asks.

## Commit

`bfd0667b` test: :white_check_mark: hold that an edit of a loaded program keeps an untouched condition
beyond today's range and refuses one edited beyond it, and point the guideline's list of data changes that
refuse a save at what the load reads

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game-admitted.test.mjs` | the two tests below, their helpers and imports | — |
| `guidelines/coding-saved-game.md` | N-2's sentence | — |

The two tests are committed failing: they hold the decision's requirement, and the code that makes them
pass waits for the answer above.

## N-1 — tests written first, code not made (blocked)

The two new tests in `tests/sim/saved-game-admitted.test.mjs` both load a document the game wrote, with one
program changed to hold „Przedmiot poniżej” of 80 and a second rule:
- "a loaded program with a condition beyond today's range takes an edit of another rule, and refuses that
  condition edited beyond the range": the second rule is changed by `editProgram` and by `setProgram` (the
  team's program with no map run). The test expects no exception and the program stored as edited, with
  the condition still 80. Changing that condition to 90 is still refused with `ProgramCheckError`, on both
  paths.
- "the copy of a loaded map run with a condition beyond today's range takes an edit of another rule, and
  refuses that condition edited beyond the range": the same through `setProgram` during a map run, on the
  run's copy.

Seen failing: `npm test -- tests/sim/saved-game-admitted.test.mjs` exit 1, 11 pass, 2 fail. Each new test
fails with `Error: program: 80 is not a number from 0 to 50` thrown by the editor's check on the untouched
condition, which is the defect N-1 names. With the prototype in place: exit 0, 13 pass. The tests stay
failing on the branch.

## N-2 — fixed

`guidelines/coding-saved-game.md`: the list in "chyba że dotyka tego, co dane wnoszą do budowy dokumentu:
… identyfikator …, cel …, przedmiot w miejscu …, albo planszę o innej liczbie pól" is replaced by a pointer
to the paragraph above: "chyba że zmienia to, co według akapitu wyżej wczytanie czyta z danych: dokument
bieżącej wersji, który po takiej zmianie przestaje się z tym zgadzać — na przykład nazywa identyfikator,
jakiego dane już nie mają — jest odrzucany jako uszkodzony (…)". It can no longer drift from the list it
summarised; piece kinds, their numbers and a branch's tree are covered through the paragraph above.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/sim/saved-game-admitted.test.mjs` (tests written, no code) | 1 | 11 pass, 2 fail, each with `program: 80 is not a number from 0 to 50` |
| same, with the prototype in place | 0 | 13 pass |
| `node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json --noEmit` (prototype) | 0 | compiles |
| size of the prototype (throwaway ESLint run with `max-lines`, `skipBlankLines`, `skipComments`) | — | `programs.ts` 828, `game.ts` 791 |
| `npx eslint tests/sim/saved-game-admitted.test.mjs`, `npx prettier --write` on it | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 1 | 7 errors, the same expected ones as before (D-399 ×4, D-386 ×2 in `team.test.mjs`, `over-limit-game-state` uncited) |

Not run, because no product code changed in the commit and the change is blocked: the 31 view and balance
tests that use the program check, `previous-programs`, `document-checks` and the mutation-selection test.
They passed at `8762a7c8`, and the commit touches only the admitted test and one guideline sentence.

## Own-work check

- Requirement most likely unmet: "edytor czyta tą samą funkcją co wczytanie … nie jej kopią". Check: in the
  prototype, the load used the exported `STORED_CONDITION` from `programs.ts` and the editor used the same
  object, and both tests passed. It is not committed, so the requirement is unmet on the branch — that is
  the blocking question.
- N-2: the guideline sentence now points at the paragraph above. The foundation check raises nothing about
  the guideline.

## Working copies

`.runs/executor-5/` held copies of
`programs.ts`, `game.ts` and `saved-game.ts` from before the prototype (used to revert it), the size script
and the test outputs. Removed; `git status` clean.

## Other places that state what changed

- N-2: no other place repeats the guideline's list; the paragraph above it is the list.
- N-1: no code changed, so no other place is touched. Once the code lands, `guidelines/coding-saved-game.md`
  ("warunek czyta `SAVED_CONDITIONS`", example "Ścisłe wczytanie") will name the shared reading in place of
  `SAVED_CONDITIONS`.

## Defects left uncorrected

- N-1 itself: an edit of a loaded program holding a condition beyond today's range throws
  (`src/browser/sim/programs.ts:784` `editProgram`, `src/browser/sim/game.ts:462-469` `setProgram`). Open
  until the question above is answered.
- `tests/sim/pressure.test.mjs:672`, the case „a turn of „Ucisk” dealing 3”, assigned to no slice (named
  in the earlier reports).

## Unread material

- `.the-way/elements/common/way_of_working.md`, section "How a skill asks", was not read: the question above
  follows the shape the method gives, as a question of decision with its options.
- `src/browser/view/program-panel-acts.ts` and `state-store.ts`, which the reviewer cites for how the throw
  reaches D-323: not read; I took that path from the review.

## Searches not found or unclear

- Not found: room in `programs.ts` for the decision's code without a move — 4 lines left against about 32
  needed.
- Unclear: whether a fix may make a move ahead of the threshold when its orchestrator, not the plan, gives
  the estimate. The method ties it to the plan, so I did not move anything.
