# Executor report, slice 11

**Status:** done

## Files and commits

One commit, not pushed: `a1531dbdf` "feat: :sparkles: let the player choose the variables of a function in its rules", on `366a942de`.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/variable-choice.tsx` (new) | 438 | 0 |
| `tests/view/variable-choice.test.mjs` (new) | 324 | 0 |
| `src/browser/program-functions.css` | 116 | 0 |
| `src/browser/view/program-panel.tsx` | 13 | 6 |
| `src/browser/view/program-panel-acts.ts` | 6 | 4 |
| `src/browser/view/program-panel-parts.ts` | 2 | 2 |
| `src/browser/view/rule-editing.tsx` (outside *Change*, see below) | 3 | 2 |

## What the next slices call

`VariableChoice({ before, back, title, make, onMake, onGiveUp })`:

- `before` is a finished function's content or `groupContent(group)`. It is read once, when the choice opens.
- `back` is `"Grupa"` or `"Funkcja"`, `title` the words of the bar, `make` the words of the main button.
- `onMake(content)` gets the content with trimmed names; with nothing chosen it gets the content of `before`.
- `onGiveUp()` answers the button of the bar, „Anuluj” and Escape.

It reads the kind of the program from `ProgramKindContext`. It takes the focus to the button of the bar as it opens; giving the focus somewhere when it closes is the caller's. `PanelActions.makeFunction(groupId, chosen?)` and the two controls take the content. D-1142 lets a group with no thing and no number make its function at once: `choiceRefusal(content) === "nothing"` tells it, and the component does not do that itself.

## Checks

| Command | Exit |
|---|---|
| `npm run build` with a component that drew only its title | 0 |
| `node --test --test-concurrency=2 tests/view/variable-choice.test.mjs`, the failing run written first: "expected ["Zapas poniżej 3 szt. · rzecz → Zbierz — rzecz","Zawsze → Zbierz — rzecz"], got []" | 1 |
| `npm run build`, final code | 0 |
| `node --test --test-concurrency=2 tests/view/variable-choice.test.mjs tests/view/function-make.test.mjs tests/view/program-panel.test.mjs` (85 passed, 0 failed) | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, first run: 4 errors, my quotations did not begin a sentence of their decision; corrected | 1 |
| the same, after the correction (0 errors) | 0 |
| `npx eslint` on the changed `.ts`, `.tsx` and `.mjs` files | 0 |
| `npx prettier --check` on every changed file | passed |
| `python -B tests/invariants/test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_browser_view_framework.py`, `test_design_token_contrast.py` | 0 each |

Only the first case was seen to fail before the code. The other nine cases of the file were written after the component, and I did not break the code to see each fail. In their first run one of them failed, "its three ways out give up": the test sent Escape through `fire`, which sets no `key`. I corrected the test, not the code.

Not run: `npm test` and `tests/quality`, which the handoff leaves to CI. No check ran longer than 15 minutes, and no measurement is left to the orchestrator.

## Own-work check

Requirement: at 360×740 each underlined place, name field and „Cofnij wybór” takes a touch of 48×48 px, also two places side by side, with no overlap; a long name breaks; the focus never falls to the page.

Check: the built component with the game's real stylesheets in headless Chromium, on a page of my own, not in the game. I ran it at 360×740 with touch and at 1280×720, with a group of three rules with joined conditions and with one of eleven rules brought to ten variables.

- 360×740: of 14, 18, 32 and 52 buttons and fields none was under 48×48 px, no two overlapped, and the page did not scroll sideways, also with a name of 61 letters without a space, which broke in its row.
- 1280×720: no overlap and no sideways scroll. The places there are as high as their text, 21 px.
- Focus: opening gave it to „← Grupa”; a click left it on the place, now the name; „Cofnij wybór” moved it to the place in the rules; Enter chose the place again and Tab went on to the next one.
- I compared the pictures of both layouts with the mockups. They agree in order, lines, underlines, fields and the bottom. The game's font was not loaded on that page, so the emphasis weight of the names was not seen.

## Walk

None: the change alters no behaviour a user sees, because no screen shows the component yet. Left to Slice 12: the walk of To do 3 and 4 and of the touch criterion in the game.

## Reaches beyond the dispatch

- Changed outside *Change*: `src/browser/view/rule-editing.tsx`. The type of `back` of `RuleEditingBar` took only "Program" and "Funkcja"; I added "Grupa" and named it in the comment, so that the bar is not drawn a second time.
- Read to find how things are drawn and tested: `src/browser/sim/function-variables.ts`, `src/browser/sim/function-acts.ts`, `src/browser/sim/element-words.ts`, `src/browser/view/rule-sentence.ts`, `rule-row.tsx`, `rule-panel.tsx`, `rule-panel-edits.ts`, `open-rule.ts`, `program-naming.ts`, the shared button and text field, `src/browser/styles.css`, `src/browser/program-panel.css`, the test helpers, and the skill `loop2-play` for the phone layout.

## Working copies

`.runs/executor-11/` held the page for the browser, its pictures and an edit script. Removed. One edit script stood for a moment at `.runs/edit11.py`, outside that directory. Removed too.

## Other places that state what changed

- Searched „← Funkcja” in the comments of the bar. `src/browser/view/rule-editing.tsx:3` (the head of the file) and `src/browser/program-panel.css:887` (outside my *Change*) name only „← Program” and „← Funkcja”. Named only.
- The *Verification* of D-1207 and of D-1142 in `foundations/decisions.md` says that no test checks any part of the decision. `tests/view/variable-choice.test.mjs` now checks parts of both. The foundation check reports nothing about it. Outside my *Change*; named only.
- Repeats: the words of a thing or of a number with its unit stand in `valueWords` of `src/browser/view/variable-words.ts` (private, reads a use) and in `plainWords` of the new file (reads a rule, and gives the unit apart). The look of a chosen place repeats `.rule-variable-name` of `program-functions.css`, since here it is a button. Neither merged.
- `partAt` of the new file repeats a private helper of `src/browser/sim/variable-edits.ts`, which is outside my *Change*.

## Unread material

none

## Searches not found or unclear

none

## Choices

- Each place is the shared button in a wrapper that the stylesheet gives the look of text, as `.variable-value > .button` does. Rejected: a plain `<button>`, which no view file outside `controls/` has. Cost if wrong: one component and its rules.
- To know which words of a rule are a place, the component marks each choosable place with a temporary number below zero before it asks `rule-sentence.ts` for the words. Rejected: a change of `rule-sentence.ts`, outside *Change*. Cost if wrong: one function.
- While a name is blank, the place shows its value („Jagoda”) on the field, so that it can still be clicked. The handoff does not settle this. Cost if wrong: one line.
- At ten variables the places left keep their size and read as plain text without the underline, not in `text-disabled`, which D-42 does not count as readable, since the player still reads the rules. Cost if wrong: one rule of the stylesheet.
- „Wybrane zmienne: n z 10” counts every variable of the function, also those that were there before the choice, since the limit counts them. In a finished function the number can then be higher than the count of fields under it. Slice 13 may want other words. Cost if wrong: one line.
- The reason a name is refused stands under its field: „Wpisz nazwę zmiennej.” or „Zmienna o tej nazwie już istnieje.”. The main button has no sentence beside it, so with many variables on a phone the reason can lie above what is in sight. Two new variables with one name both show it.
- My own words, in no mockup: „Funkcja ma już dziesięć zmiennych, więc nie da się wybrać kolejnej.” and the two refusals.

## Problems

none
