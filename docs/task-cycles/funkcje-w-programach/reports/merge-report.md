# Report: the merge of `task/pierwsza-mapa-kucharza` into `task/funkcje-w-programach`

## Status

done with concerns. The concerns are the gaps of Slices 13 and 14 below and the two decision edits
made outside the `the-way-record-decision` procedure.

## Commits

- `53a70903f` the merge commit, parents `cf44c9c51` and `54460ee1c`
- `151967872` `docs: :memo: keep the sentence of D-310 that a test quotes`

Nothing fetched or pushed; the cook's branch unchanged; no saved-game shape changed by me.

The merge commit alone fails the foundation check (one error, the quotation of D-310 in
`tests/sim/program-functions-reading.test.mjs:111`); the second commit repairs it.

## Conflicts

- `foundations/decisions.md` (D-131, D-290, D-308): both sides' sentences, verification examples and
  rejected ways kept. No clash of numbers (D-1090 to D-1098 and D-1140 to D-1150).
- `src/browser/sim/programs.ts`: two doc comments, both meanings.
- `src/browser/view/rule-row.tsx`: our `RuleRow` over `rule` and `id`, with the cook's rule that the
  running row names no reason. It therefore holds for a rule inside an unfolded function.
- `tests/view/icons.test.mjs`: both icon meanings.

## Made beyond the conflicts

- `src/browser/view/function-rows.tsx`: the folded row of a use whose rule is under way still named
  the reason of that rule. It now names none. Test first in `tests/view/function-rows.test.mjs`
  ("a rule of a function under way names no reason, folded or unfolded"): after the build of the
  merge, exit 1, `expected null, got "brakuje 1 × jagoda"`; after the fix, exit 0.
- `tests/sim/function-fed.test.mjs` (new): the walk to those fed acts inside a map function under
  their satiety; a camp function refuses the walk, the feeding and the satiety; a change of a
  function in the map run zeroes `fedStreak`. All three passed at their first run, since the merged
  code already gives this; no probe broke the code.
- `foundations/decisions.md`: D-310 gains "While one of its rules is being carried out, the folded
  row names no reason (D-308)." D-308's verification no longer says that no test checks that the
  running rule names no reason (`tests/view/rule-running-reason.test.mjs` does). Both edited directly
  after reading the element's `SKILL.md`, without its full procedure.

## The list "Do sprawdzenia z kodem"

- New actions and condition in a map function, refused in a camp one: holds (test above; `feed` is
  covered by the camp refusal, not by a run inside a function).
- The counter of those fed zeroed by a change of a function in the map run: holds.
- Running row without a reason inside a function: holds for the unfolded rule through the merge,
  mended for the folded row.
- Pick groups, icons, plate colours: the merge adds no group and no plate colour; "Funkcje" and
  `#1f5f66` stay free; the icon test passes with both new meanings.
- Decision numbers and quoted wording: foundation check, 0 errors.
- Version 44, reader, carrying: left to Slices 13 and 14. "Kopnij w łapę" is not renamed by this
  merge. Fights belong to the task of the fight.

## What Slices 13 and 14 miss

1. Slice 13's text still asks to reconcile the actions, the counter and the running row: done here.
2. Slice 13 *Checks* and *Change* name none of the cook's saved-game tests that a rise to 44 may
   touch: `tests/sim/saved-game-fed.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`,
   `tests/sim/saved-game-spells.test.mjs`. I did not check which of them hold the number.
3. Neither slice names `guidelines/coding-saved-game.md` in *Change*, although its list of what the
   reader checks (where the merge added `fed` and the fed counters) would then miss functions and the
   composed rule numbers.
4. The line ranges of `foundations/decisions.md` in both slices' *Read* have moved with the merge;
   `foundations/invariants.md` ranges not checked.
5. The document of version 43 now holds `fed`, `fedStreak` and `longestFedStreak`; the reader of
   Slice 13 and `tests/sim/carried-document-43.mjs` take them from the merged fixture.

## Checks

All run after `git add`; builds and test batches through `heavy.py`.

- `npm run build`: exit 0. `npm run typecheck`: exit 0.
- `node --test --test-concurrency=2` on 81 files (every `.test.mjs` the cook's branch changed or
  added, `tests/sim/program-functions*`, `tests/sim/function-*`, `tests/view/function-*`,
  `tests/view/rule-signs`, `tests/view/icons`): exit 0, 1408 of 1408.
- The same on 73 further files of `tests/sim` and `tests/view` that import `programs.js`, the rule
  row, the rule list or the program panel: exit 0, 1160 of 1160.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 once on the merge commit (above),
  exit 0, 0 errors, on the head.
- `python -B -m unittest tests.quality.test_function_and_file_size`: exit 0, 2 tests.
- `npx prettier --check` on the files resolved or changed: exit 0.
- Not run: the full gate, the rest of `tests/`, ESLint and Ruff, `check_instructions.py`, a browser
  walk of the changed folded row. No CI result: nothing was pushed.

## Own-work check

Requirement most at risk: "the running row gives no reason ... for a rule inside a function too".
The test of the folded and the unfolded row showed the folded row failing; mended.

## Other places that state what changed

Searched `foundations/*.md` for the reason of a folded row or of a function's first rule: D-310 (its
sentence and verification) and D-1147 (bar and mark only, unchanged). D-310 changed as above; its
verification still says no test checks the reason of a folded function, which Slices 3 and 5 tests
may already hold: named only.

## Defects left uncorrected

none

## Reaches beyond the dispatch

`task.md` whole; D-308, D-310 and D-1147; the element's decisions `SKILL.md`; the cook's diffs of
`rule-row.tsx`, `programs.ts`, `saved-game.ts` and of the carrying tests.

## Working copies

`.runs/merge/` of this worktree held two edit scripts, a commit message and logs; removed.

## Unread material

The dispatched method `change/SKILL.md` read whole. `guidelines/coding.md`, `guidelines/testing.md`,
`guidelines/styleguide-browser-view.md` and the simulation module guideline: not read; the change of
code is one condition of a row and tests in the shape of the files beside them.

## Searches not found or unclear

none
