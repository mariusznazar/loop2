# Report: executor of Slice 10

**Status:** done with concerns. The Goal is made and its Checks pass; one test outside them,
`tests/browser/screen-layout.test.mjs`, now fails and cannot be repaired properly before Slice 13.

## Concern

`tests/browser/screen-layout.test.mjs`, test „every kind of screen the game knows has a screen measured
here”, fails: `SCREENS` of `tests/browser/screens.mjs` lacks the new kind `function`. It passes on the
base by construction (the base has no such kind; not re-run on the base). The other browser tests
were not run.

Why not repaired here: the screen needs a function in the saved state of
`tests/browser/known-game.mjs`, which a saved game holds only from Slice 13. An entry added now would
resolve to `#/programy`: `goTo` of `tests/browser/local-game.mjs:265` asserts the address stays, so
`screen-acts.test.mjs` would fail, and `screen-layout` would measure Programy under the name of the
function. Excluding the kind would weaken the test.

Recommendation: Slice 13 (or the slice after it) puts a function into `known-game.mjs` and adds
`function: { kind: "function", functionId: … }` to `SCREENS`. The request must not merge before that.

## Commit and files

`da505253e` feat: :sparkles: list the functions on Programy and open one to edit, rename and delete it

| File | + | - |
|---|---|---|
| src/browser/program-functions.css | 28 | 0 |
| src/browser/view/function-editing.tsx | 39 | 16 |
| src/browser/view/function-list.tsx (new) | 338 | 0 |
| src/browser/view/program-head.tsx | 135 | 28 |
| src/browser/view/program-list.tsx | 38 | 48 |
| src/browser/view/program-panel.tsx | 38 | 3 |
| src/browser/view/programs-entry.ts | 45 | 15 |
| src/browser/view/rule-editing.tsx | 5 | 2 |
| src/browser/view/screen-address.ts | 24 | 3 |
| tests/view/function-list.test.mjs (new) | 334 | 0 |

Plan adaptation: `function-editing.tsx` and `rule-editing.tsx` are outside the slice's Change. The
adapter gained `ownFunctionView` (a function with no use; its rules numbered 1, 2) and exports
`FunctionList`; `editingCrumb` writes „Reguła 2” where there is no number of a use.

## Checks

- Failing run first: build (exit 0), then `node --test tests/view/function-list.test.mjs`: 7 of 7 failed.
- `npm run build` through heavy.py: exit 0.
- `node --test --test-concurrency=2` on function-list, program-list, page-programs, screen-address,
  page-screens-by-address, program-panel: exit 0, 183 of 183.
- After the last edits of the test file (an eighth case, three corrected `decision:` quotations):
  function-list.test.mjs alone, 8 of 8. The other five files were not re-run; no source file changed
  after their run.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: exit 0.
- `foundation_check.py`: first run 3 errors (quotations of the new test not starting a sentence),
  after the fix 0 errors.
- `npx prettier --check` and `npx eslint` on the view and the new test: clean.
- `node --test --test-name-pattern="every kind of screen…" tests/browser/screen-layout.test.mjs`:
  fails (see Concern).
- Not run: full gate, other tests/view and tests/browser files (machine limits).

No check command ran longer than 15 minutes.

## Own-work check

Requirement judged most likely unmet: D-1146, a camp function holds only what a camp program holds, as
the function page is a new place that edits it. Case added to function-list.test.mjs (the pick of an
action offers no „Ruch”; the added rule is not explore or wander): passed at once; not seen failing.

## Walk

`npm run local`, Windows 11, headless Chromium by playwright-cli, `https://127.0.0.1:54505`, a new
account and game for each layout, never reloaded after a function existed. Server stopped, browser
closed.

| Case | By what | Verdict |
|---|---|---|
| No list „Funkcje” with no function; „Zrób z tego funkcję” brings it under the programs | computer 1280×720 | pass (count 0 before) |
| Picking a function opens it at `#/programy/funkcja/1`, marked on its list, no program marked | computer, phone | pass |
| Two programs use it: „Usuń” off, „Nie usuniesz: używają jej 2 programy.”, „Używają jej: …” | computer | pass |
| One program: „…używa jej 1 program.” | phone | pass |
| The browser's back and forward buttons | computer | pass |
| Editing of a rule of the function, crumb „Funkcja „Grupa 1” › Reguła 2” | computer | pass |
| Drag of a rule of the function | phone, touch hold | pass: order of `data-rule` changed (-1,-2 to -2,-1) |
| The same drag with the mouse | computer | unchecked: both rules read the same and the order of ids was not read |
| A changed condition or action of a rule shows in the function | computer | unchecked in the game: a new game offers one action and no condition of „Ciało”; covered by the test only for delete and add |
| Rename: empty name refused, Enter saves, focus back on „Zmień nazwę”, list and program row show the name | computer | pass |
| Empty the function by „Usuń regułę” | computer | pass |
| Remove its uses, „Usuń” deletes it, Programy opens, list goes | computer | pass |
| Back after the deletion; `#/programy/funkcja/99` | computer | pass: back gives the program before; 99 gives `#/programy` |
| Long name with no space, page area 360 px | phone, phone-measure.js | pass: all lists empty, also on the function page before the rename |
| Side observation | | the bar of the editing of a rule of an opened function reads „← Program” (see below) |

Not checked: a camp function and its mark „obóz” (no camp knowledge in a new game; test only); the
sentence for an ended map run (test only); the note of a waiting map run above a map function; a reload
on the address of a function (no saved game holds one before Slice 13); phone-measure on the open
editing of a function's rule and on the open name field.

Screenshots for the request (made-up accounts only), pushed to the screenshots repository as
loop2-play says:

- ![A function on Programy, computer layout](https://github.com/mariusznazar/screenshots/blob/c09edf25ce6d6036e49f91bf10b4f568fe4c5bce/loop2/funkcje-w-programach/funkcje-s10-desktop.png?raw=true)
- ![A function on Programy, phone layout](https://github.com/mariusznazar/screenshots/blob/c09edf25ce6d6036e49f91bf10b4f568fe4c5bce/loop2/funkcje-w-programach/funkcje-s10-phone.png?raw=true)

## Choices (way rejected; cost if wrong)

- Name messages „Wpisz nazwę funkcji.” and „Funkcja o tej nazwie już istnieje.”, label „Nazwa funkcji”
  (rejected: the sentences of programs, which say „program”). New player-facing wording; cost: two strings.
- A function no program uses has no „Używają jej” sentence (rejected: a sentence „no program uses
  it”, which nothing gives). Cost: one string.
- The note „Zmiany tutaj nie dotykają przejścia…” stands above a map function while a map run waits,
  as above a map program (rejected: none). Cost if D-166 means programs alone: one condition.
- The list „Funkcje” stands in the card of the list of programs, below its buttons and „Zacznij od
  nowa” (rejected: between the programs and their buttons, which act on programs; a third card, which
  breaks the two columns). Cost: CSS and one line.
- A separate `FunctionPanelView` chosen by the panel's `showFunction` (rejected: a third kind of
  `ShownProgram`, which every program path would have to tell apart). Cost: internal.
- The bar of the editing keeps „← Program” on a function opened on its own (rejected: a new label,
  which no decision gives). The author may want another word there.

## Other places that state what changed

- Searched: `programy/{n}`, `kind: "program"`, `SCREEN_KINDS`, `screen-address`, „list of programs” over
  src, tests, scripts, balance, guidelines and skills. Changed: the doc comments of
  `screen-address.ts`, `programs-entry.ts`, `program-list.tsx`, `program-head.tsx`,
  `function-editing.tsx`. Only named: `tests/browser/screens.mjs:8` (outside Change, see Concern);
  `guidelines/styleguide-browser-view.md:880` and `:927` describe the list of programs and say nothing of
  the list of functions, which follows the same look (outside Change).
- Repeats merged: the name field with „Zapisz” and Enter stood in `program-list.tsx` and
  `program-head.tsx` and was to stand a third time; now `NameField` in `program-head.tsx`, used by all
  three (only difference kept: „Zapisz” is small in the head of the panel). The link of a list stood in
  `program-list.tsx`; now `NamedLinks` in `function-list.tsx`, used by both lists. The act after a
  deletion (leave a gone screen) is `leaveGone` in `programs-entry.ts` for programs and functions.

## Reach beyond the dispatch

`rule-list.tsx`, `rule-row.tsx`, `rule-panel.tsx`, `open-rule.ts` read (the function page reuses their
contracts); `tests/browser/screens.mjs`, `screen-layout.test.mjs`, `screen-acts.test.mjs`,
`local-game.mjs` in part (which tests know the kinds of screen); `tests/view/function-make.test.mjs`,
`tests/sim/function-fixture.mjs` (test fixtures).

## Working copies

`.runs/executor-10/` under the worktree (walk scripts, screenshots, the clone of the screenshots
repository): removed. `.playwright-cli/` holds the tool's own files, ignored by git.

## Unread material

The Foundation entries and task items named: read whole. `guidelines/testing.md` and
`guidelines/styleguide-browser-view.md`: not read whole (too large for one read; only the opening of
testing.md, the opening of the styleguide with „Design tokens” in `src/browser/AGENTS.md`, and its rule
on the list of programs). `guidelines/coding-browser-module.md` and `coding.md`: read whole.

## Searches not found or unclear

none
