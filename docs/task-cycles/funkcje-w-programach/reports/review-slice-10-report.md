PASS da505253e9ea1990ea3b073138d7fc098732dcbc

# Review of Slice 10 (range cb916eb46..da505253e)

No Critical or Important finding. The list „Funkcje”, the function on the right, its rename, delete and refusal sentences, and the address `#/programy/funkcja/{n}` agree with the slice's Goal, task items 8, 10, 14 and 21, and D-1144, D-1146, D-1148, D-165, D-166, D-169 and D-281. No foundation entry is changed in the range, and no test is changed (one test file is added). I found no reserved choice and no code written to pass a test.

Trust boundary (`src/browser/view/screen-address.ts`): crafted addresses are refused. A trailing newline, a non-ASCII digit, `-1`, `1.5`, `1e3`, `%31`, a query, an upper-case path, a doubled slash, `__proto__` and a number above the safe integers all read as no address and resolve to Siedziba. A well-formed number of no function, or a state with no `functions`, resolves to `#/programy`.

## Minor

1. **Focus after „Usuń” of a function goes to the screen container, not to a nearby element.** `src/browser/view/programs-entry.ts` (`leaveGone`) with `src/browser/view/function-list.tsx` (`createFunctionActs.remove`). The focused „Usuń” leaves with the function's head, and nothing else places the focus, so `focusIfLost` of `src/browser/view/screen-registry.ts` calls `focusContainer(shown)`. A keyboard player starts Programy from its top again. The styleguide rule "Focus does not fall to the page" asks for the element in its place or nearest, for example the next link of „Funkcje” or the title area of the program then shown. Evidence: reading of the code; the slice's test stubs `focusIfLost`, and the walk does not record the focus here.
2. **The bar of the editing of a rule of an opened function reads „← Program”.** `src/browser/view/rule-editing.tsx`, `RuleEditingBar`, reached from `FunctionPanelView`. It returns to the function, not to a program. The crumb „Funkcja „Zdobądź” › Reguła 1” says where the player is. The author's report names this as a choice. Evidence: a jsdom probe of mine printed `bar: ← Program`.
3. **The module header of the program panel leaves out the new method.** `src/browser/view/program-panel.tsx`, lines 1-6, lists the boundary as `update`, `showProgram` and `dispose()`, without `showFunction`.
4. **The styleguide's section of the screen Programy does not name the new file.** `guidelines/styleguide-browser-view.md`, "The screen Programy", the line „Plik:”, lists `program-list.tsx`, the panel and the editor, not `src/browser/view/function-list.tsx`, which now holds the list „Funkcje” and the function's panel. The rule on the list of programs ("Menu bar, the menu „Konto” and the list of programs") says nothing of the second list that shares its look. The file is outside the slice's Change.

## Declined to judge

- `tests/browser/screen-layout.test.mjs` lacks the kind of screen `function` (and `tests/browser/screens.mjs` has no entry): outside this slice, given to Slice 13 by the handoff. The request must not merge before it.
- The *Verification* fields of D-1144, D-169, D-165 and D-281 say no test checks these parts, while `tests/view/function-list.test.mjs` now cites them: foundation text, left to the return step.

## Walk and screenshots

The author's judgment that the slice changes what a user sees agrees with the diff. The cases follow from the task, and each unchecked case gives a reason. I viewed both screenshots of the request (computer and phone layout): the list, the mark of the chosen function, the disabled „Usuń” with its sentence and the sentence of users stand as required, and nothing crosses its frame. No screenshot file is among the commits.

## Checks

- `python .runs/heavy/heavy.py -- npm run build` — exit 0.
- `python .../heavy.py -- node --test --test-concurrency=2 tests/view/{function-list,program-list,page-programs,screen-address,page-screens-by-address,program-panel,function-make}.test.mjs` — exit 0, 197 of 197.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `npx eslint` on the changed TypeScript files and the new test — exit 0; `npx prettier --check` on the changed files — exit 0.
- Probe of crafted addresses (`readScreenAddress` and `resolveScreen` on the built module) — results above.
- jsdom probe of the function page: focus after „Usuń regułę” lands on the remaining rule's row, then on „+ reguła” after the last one; „+ reguła” opens the editing on its condition pick.
- Not run: the full gate and the other tests (machine limits); the browser tests, `screen-layout` among them (known failure, Slice 13).
- Not done: a browser walk of my own. I relied on the author's walk, the screenshots and the jsdom probes.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/view/{program-panel,function-editing,open-rule,program-panel-acts,rule-panel,program-list,function-picks,program-kind,screen-registry}` and `src/browser/sim/function-acts.ts`, in whole or in part: the contracts the new function page reuses.
- `foundations/invariants.md`, the entry `page-address-fragment`: the invariant of the trust boundary.
- The request's two screenshots, read from the screenshots repository at commit c09edf25.

## Working copies

`.runs/review-slice-10/` under the worktree (the address probe, the focus probe, the check logs, the two downloaded screenshots): removed. The build wrote `dist/`, ignored by git; `git status` is clean.

## Unread material

none

## Searches not found or unclear

none
