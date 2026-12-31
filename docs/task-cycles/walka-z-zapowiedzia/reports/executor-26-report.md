# Report: executor-26 (Slice 26)

**Status:** done with concerns

Concerns: one file outside *Change* was changed (`src/browser/sim/data/conditions.ts`, one line); three places that state what an icon is drawn for are only named below; the foundation check ends with 7 errors in files this slice does not touch.

## Commits and files

- `c2ff7a0c4` feat: pick the announced move in the editor of a rule
- `9ddce85ec` refactor: write one key of a condition row in one place

| File | + / - (both commits, approximate from `git diff --stat`) |
|---|---|
| `src/browser/sim/data/conditions.ts` | 1 / 1 |
| `src/browser/view/condition-edits.ts` | 61 lines touched |
| `src/browser/view/rule-panel-edits.ts` | 10 / 0 |
| `src/browser/view/rule-pick.tsx` | 23 lines touched |
| `src/browser/view/rule-picks.ts` | 19 lines touched |
| `src/browser/view/rule-sentence.ts` | 9 lines touched |
| `tests/view/opponent-prepares-pick.test.mjs` | 240 / 0 (new) |

Total: 7 files, 328 insertions, 36 deletions. `rule-panel.tsx`, in *Change*, needed no edit.

## What was made

- „Cel warunku” of „Przeciwnik szykuje” offers the three moves of `MOVE_KINDS` with their signs, no plate, the held one marked. `withConditionMove` changes the open row alone.
- The sentence reads „Przeciwnik szykuje: obronę”. The move goes into the slot of the direction word with the joint „:” of `conditionName`, so `element-words.ts` did not change.
- The description of the condition now reads: „Sprawdza w walce, jaki cios stworzenie zapowiedziało w tej turze albo czy może się bronić; „obronę” obejmuje unik i kontratak.”
- „Wytrzymałość” and „a new condition starts with zwykły cios” already held in the data and in `new-condition.ts`; tests and the walk confirm them.

## Checks

| Command | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/opponent-prepares-pick.test.mjs` before the code | 5 of 7 failed: 3 found no „Cel warunku” pick (TypeError on its null element, which is the missing behaviour), 2 assertions (sentence, description). The 2 tests of „Wytrzymałość” passed on the base, since the data already had it. |
| first run after the code, the 5 files of *Checks* plus `tests/sim/data.test.mjs` and `tests/sim/opponent-prepares.test.mjs` | exit 1, 151/152. The one failure was my own wrong expectation of the panel sentence (it reads „Gdy przeciwnik szykuje: obronę, postać robi: eksploruj.”); expectation corrected. |
| `heavy.py -- npm run build` (last, on `9ddce85ec` content) | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on the 5 files of *Checks* (last) | exit 0, 52/52 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK, 2 tests |
| `npx eslint` on the 7 files | exit 0 (one `no-unnecessary-type-assertion` in my refactor, fixed before its commit) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, all quotes in test files this slice does not touch: `tests/sim/saved-game-spells.test.mjs:932` (D-140); `tests/view/chronicle-game.test.mjs:287`, `tests/view/gear-words.test.mjs:97`, `tests/view/tabs-area.test.mjs:562` and `:617` (D-147); `tests/view/program-editor.test.mjs:1271` (D-290); `tests/view/spell-trees.test.mjs:125` (D-379). Not run on a copy of the base: this slice changed no foundation file and none of these tests. |

Not run: the full suite and the gate (the cycle's). `data.test.mjs` and `opponent-prepares.test.mjs` passed in the first run and were not repeated; the refactor touches no sim file.

## Own-work check

Requirement most likely missed: „in the editing of a rule inside a function too, a pick changes the open condition alone”, since the jsdom tests edit a plain rule. Checked in the walk: in function „Grupa 1”, rule 1.1.2, in a list with a bracket, the pick changed the bracket row alone („zwykły cios i (Przeciwnik szykuje: obronę)”).

## Walk

Windows 11, Chromium of Playwright CLI 0.1.22 (headless), `npm run local` at `https://127.0.0.1:59744`; state composed by a copy of `compose-state.mjs` (wolf attack, plus `natureEnergyBelow` added by hand). The walk ran on the code of `c2ff7a0c4`; the later refactor of `condition-edits.ts` is covered by the tests only.

| Case | By what | Verdict |
|---|---|---|
| New condition asks „zwykły cios”; picks of „mocny cios” and „obronę” | computer layout, mouse and keyboard; phone 360 x 740, touch | passed |
| Keyboard: group, cell, target picked by focus, arrows and Enter | computer layout | passed; not repeated in the phone layout |
| Three cells with signs, 16 x 16, no plate, picked one marked | page state and screenshots, both layouts | passed |
| Sentence in the panel, the list of the program and the chronicle | page text | passed |
| Description names dodge and counterattack | cell of the pick | passed |
| „Ciało”: Energia natury, then Wytrzymałość (proved known after the first wolf attack of the composed state) | pick | passed |
| „Wytrzymałość co najmniej 50” | both layouts; by keyboard in the computer one | passed |
| Inside a function and inside a bracket | computer layout | passed |
| Camp program offers neither | phone, „Nowy program obozowy” | passed: Ciało holds „Sytość”, „Energia natury” |
| Phone measure (`phone-measure.js`) with the pick open | script | passed, every list empty (a run while the tutorial step lay over the page listed covered buttons, not from this slice) |
| Side observation | | the bracket tutorial window opened at the first „+ nawias”, as designed; only the ordinary 401 in the console |

What I did not check: the words of a fault of a rule with this condition (they go through `conditionSentence`, held by a test); the archetype of the craftsman (the data give „Wytrzymałość” no archetype limit; only the mage was walked); the sign beside the words, which is Slice 27's.

Screenshot (computer layout, the pick open on „obronę”), looked at before the push, made-up account only:
`![The editor of a rule with the pick of the announced move](https://github.com/mariusznazar/screenshots/blob/d57d7789a12b79a3c02509968cff91bde0b9bee9/loop2/walka-z-zapowiedzia/rule-editor-announced-move.png?raw=true)`
Branch `loop2/walka-z-zapowiedzia` of the public screenshots repository, pushed by D-418 and D-419.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: to run the walk.
- `src/browser/sim/data/conditions.ts`, `data/creatures.ts`, `camp-programs.ts`, `data/camp-programs.ts`, `element-words.ts`: to find where the words, moves and camp lists stand.
- `view/variable-picks.ts`, `view/action-suggestion.ts`: to confirm a move passes through the function variables and the suggestions unchanged.
- D-1242, D-1243, D-290 whole (rows 8, 9, 23 of the plan); guideline sections „An icon keeps its own colours” and „Program editor and the editing of a rule”, „Size of a function and a file”.
- `merge-5-report.md`, the lines the section names.

## Working copies

`.runs/executor-26/` (walk scripts, composed state, build log, screenshots) and `.runs/screenshots/` (clone): removed. `.playwright-cli/`: removed. The browser is closed and the local start stopped. `.runs/checks/executor-26-console.txt` stays, as the play skill gives; `.runs/local-start/` is the product's own.

## Other places that state what changed

Searched: „rodzaj ruchu”, „Cel warunku”, `MOVE_KINDS`, `opponentPrepares`, the headers that say which targets a pick has or what `GameIcon` draws.

- Changed: the docstrings of `conditionTargetPick` (`rule-picks.ts`), `cellDescriptions` (`rule-pick.tsx`) and `closedConditionPieces` (`rule-sentence.ts`); the description in `conditions.ts` (outside *Change*).
- Named only, outside *Change*, since each lists what an icon is drawn for and leaves out a move of a creature: `src/browser/view/controls/react-game-icon.tsx:2-3`; `src/browser/view/icon-look.ts:17-18` („Left out for the icon of a thing”); `guidelines/styleguide-browser-view.md`, „An icon keeps its own colours” („Ikonę rzeczy, stworzenia, archetypu, budowli, czynności i funkcji rysuje jedno miejsce”).
- Code taken over: `withConditionMove` would have been a fifth copy of the body of `withConditionResource`, `-Place`, `-Item` and `-Value` (`condition-edits.ts`); all five now go through `withRowKey` in the same file. No difference of behaviour between them had drifted.

## Unread material

`guidelines/coding.md`, `coding-browser-module.md`, `testing.md` and `styleguide-browser-view.md` (260 KB together): read only the sections found by search, named above, not whole. `task.md:69-71` and the rows were read as the handoff gives them.

## Searches not found or unclear

- `coding-browser-module.md` holds no part „The rest of the exemplar” that a search by those words or „powtórzon” finds.
- „its description says” in the *Goal* could mean the condition or the cell „obronę”; the cells of a target of a move have no description in the data, and task item 13 says the condition's, so the condition's was changed. `conditions.ts` is not in *Change* though the *Goal* needs it.

## Choices

- Description on the condition, rejected: a description per move in `creatures.ts` shown under the cells (two files outside *Change* and a new field). Cost if wrong: one line moves.
- Words of the move through the direction slot with „:”, rejected: a third joint for `ConditionPieces.target` in `element-words.ts`. Cost if wrong: small; the slot's name says direction.
- The move's sign built in `rule-pick.tsx` (`moveLook`), rejected: in `icon-look.ts`, outside *Change*. Cost if wrong: Slice 27 may want it beside the words and then moves it.
- `rule-picks.ts` and `rule-pick.tsx` stay under the size rule (test passes), so nothing was moved out.
