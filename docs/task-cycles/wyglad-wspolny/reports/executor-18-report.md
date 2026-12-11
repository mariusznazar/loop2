# Report — executor of slice 18

**Status:** done with concerns (the concerns are listed under "Searches not found or unclear" and in the
deviations below; none blocks the slice).

## Commits (branch `task/wyglad-wspolny`, base 634b6a1a)

1. `1ff57966` feat: :art: the buttons that send a form of a game screen as the main button (code, the three tests, the comment of `camp.tsx`)
2. `489f02de` docs: :memo: the styleguide: the forms among the main buttons and four rules brought to the code
3. `4ad112f3` docs: :memo: „Załóż” read as the main button in the rule of the section „Drużyna” of Siedziba

## Files changed (added / removed lines, commits 1 to 3 together)

- `src/browser/view/team-cards.tsx` +1 −1: „Załóż” takes `kind="main"`.
- `src/browser/view/program-list.tsx` +1 −1: „Zapisz” of the rename takes `kind="main"`.
- `src/browser/view/program-panel.tsx` +6 −1: „Zapisz” of the name field takes `kind="main"` beside `variant="small"`.
- `src/browser/view/camp.tsx` +2 −2: the comment says the band lies over the title and the cards.
- `tests/view/headquarters-screen.test.mjs` +26, `tests/view/program-list.test.mjs` +20, `tests/view/program-panel.test.mjs` +23.
- `guidelines/styleguide-browser-view.md` (rules by heading: "Main button, secondary action and tab", "A stylesheet of its own for each screen and each shared part", "The screen Postać", "The window of a rule and of a rule group", and the rule of the section „Drużyna” of Siedziba, one sentence).

## Checks

| Check | Command | Exit |
|---|---|---|
| failing cases first | `npm test -- tests/view/headquarters-screen.test.mjs` / `program-list.test.mjs` / `program-panel.test.mjs`, before the code | 1 / 1 / 1: `expected "button main", got "button"` (headquarters, program-list) and `expected "button main small", got "button small"` (program-panel) |
| after the code | same three commands | 0 / 0 / 0 (40, 27 and 63 cases passed, 0 failed) |
| format | `node node_modules/prettier/bin/prettier.cjs --check` on the 7 changed code and test files | 0 |
| lint | `node node_modules/eslint/bin/eslint.js` on the same files | 0 |
| size rule | `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold in 503 files |
| foundation | `python -B .the-way/elements/common/foundation_check.py` (run before and after the third commit) | 1: one error, `tests/view/end-question.test.mjs:259: the quotation stands in no binding sentence of D-44` — a file this slice does not change and a decision it does not change; it is a quotation of D-44 that a later slice moves (not measured on the base) |
| instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |

The full gate (`npm test` with no file) was not run, by the handoff.

## Own-work check

Requirement most likely not met: "Each takes the kind `main` … „Zapisz” of the question „Zapisać, odrzucić, wrócić?” stays plain". Checks: the three new cases assert the class `button main` (and `button main small` in the panel), that the form holds exactly one main button, that „Anuluj” stays `button secondary` and that „Zmień nazwę” that opens the field stays `button`; the walk read the computed style of the question's „Zapisz” in the running game: `button dense`, background transparent, so plain. Result: holds.

Break each test catches: removing `kind="main"` from any of the three places (a bug against the sentence of D-274 on the button that sends a form). The test of the panel catches a `main` dropped from either use of the field (`Zmień nazwę`, `Zapisz jako nowy program`).

## Deviations from the slice and the handoff

- **A case added in `tests/view/program-panel.test.mjs`**, a file outside the slice's *Change*: the plan names cases only in the two other files, but the panel's „Zapisz” is a third place of the *Goal* and `program-list.test.mjs` does not build the panel. One case, helpers of the file used. Cost if wrong: a file of the review's list more.
- **The decision line.** The three cases carry `decision: D-274 "…"`, the sentence of the entry "The main button stands at the one action … and the button that sends a form, one to a form.", word for word as the entry stands.
- **Line counts of the pick cells at 360 px** (`The screen Postać`): I removed the counts ("w dwóch wierszach dla broni i narzędzia i w trzech dla odzieży i tarczy") and kept what holds ("łamią się między słowami w jej ramce, a komórka nie jest przez to niższa niż ten cel"). I did not measure the real counts at 360 px: composing a state with every kind of piece was beyond the slice. If the counts are wanted, they need a measurement in a later step.
- **One styleguide sentence beyond the five notes**: the rule of the section „Drużyna” of Siedziba called „Załóż” a plain button (now: the main button, D-274); it stated what the code no longer does.
- **The rule "The screen Postać"**: the first paragraph says the left area is a column of two cards with no block of its own and the right area a card; I left the Good and Bad examples of that rule as they were, since they stay true (they speak of a "left block" and the card of „Wyposażenie” under it).
- **The rule "The window of a rule…"**: "+ warunek" and "+ nawias" are small buttons, "↑" and "↓" squares, "W nawias" a small plain button, "Usuń warunek" and "Usuń nawias" small destructive buttons, and the halves of „wszystkie / którykolwiek” pills of the variant `combiner-pill` (read from `condition-field.tsx`). The Good example of that rule ("↑", "↓", "W nawias" and "Usuń warunek" under an open row) is unchanged and true.

## Walk (`walkthrough.md`)

The change alters what the user sees: the fill and the kind of three buttons. Shared code touched: none beyond the three call sites; `ReactButton` is unchanged.

Checked in Chromium through Playwright CLI 0.1.22 against `npm run local` (`https://127.0.0.1:58662`, a made-up account at `example.test`), the computer layout at 1280 × 720 and the phone layout at 360 × 740 with touch (`.playwright/cli.phone.config.json`; taps by `page.tap`).

| Case | By what | Verdict |
|---|---|---|
| Empty team: the open tile has „Załóż” as the main button, no „Anuluj” | computer, computed style: `button main`, `type=button`, background `rgb(232, 168, 56)` (`--accent` read `#e8a838`), text `rgb(26, 18, 8)` (`--on-accent` `#1a1208`), 40 px | passes |
| Enter in the field creates the character („Ala”) | computer, the list of names | passes |
| „+ postać” opens the tile with „Załóż” main and „Anuluj” secondary (transparent, `text-secondary` colour) | computer, computed style and a screenshot read by me | passes |
| „Załóż” creates „Ola” | computer | passes |
| Programy: „Zmień nazwę” opens the field, its „Zapisz” is `button main`, filled with accent, 40 px; typing and „Zapisz” renames the program and closes the field | computer | passes |
| Screen of a map run: „Zapisz jako nowy program” opens the field, its „Zapisz” is `button main small`, 32 px, 13 px text, accent fill; the copy's „Zapisz w programie” is also main (two main buttons in one column: D-274 accepts it) | computer, computed style and a screenshot | passes |
| The panel's „Zmień nazwę” of a saved program shown: its „Zapisz” is `button main small` | computer | passes |
| The question „Zapisać, odrzucić, wrócić?” (after „+ dodaj grupę” and „Zakończ”): „Zapisz” is `button dense`, background transparent — plain | computer | passes |
| Phone: „Załóż” of the open tile is 48 px high, accent fill, „Anuluj” 48 px; a tap creates „Ela”; no side scroll (`scrollWidth` 360 = `innerWidth`) | phone, `page.tap` | passes |
| Phone: Programy rename „Zapisz” `button main`, 48 px; the panel's „Zapisz” `button main small`, 48 px, beside „Zapisz w programie”, „Zapisz jako nowy program” and „Porzuć zmiany” at 48 px; no side scroll | phone | passes |
| Console | `console debug` saved to `.runs/checks/executor-18-console.txt`: no line `uncaught` | passes |
| Side observation | the screenshots at 1280 px show the hint frames of the tutorial lying over the program column near the open name field; they belong to the tutorial and the slice does not touch them | none for the task |

What I did not check: the phone layout with a real keyboard; the pick cells at 360 px (see above); the Enter key of the panel's name field in the browser (the case of the panel's test and jsdom hold it; the walk pressed „Zapisz” with a click and a tap, and Enter on the tile's field); `Zmień nazwę` of the panel in the phone layout (only the field opened by „Zapisz jako nowy program” was measured there). Requirements left to a later slice: none named in this slice's *Goal*. Errors outside the task's scope: none seen.

Screenshots: looked at, none shown to the human (no push made); the files were in `.playwright-cli/`, which I removed.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for „Załóż”, „Zapisz” with „zwykł” or „plain”, „Zmień nazwę” with the same, and for the line counts of the pick cells.

- Changed (in the *Change* file `guidelines/styleguide-browser-view.md`): the rule of the section „Drużyna” of Siedziba ("zwykły przycisk „Załóż”" → "przycisk główny „Załóż” (D-274)"); the sentence in the rule "Main button, secondary action and tab" that said only `submit` buttons and „Wejdź”-like ones take the main look.
- Named, not changed, outside my *Change*: `foundations/decisions.md` D-44 (Verification and the text on the kinds of the button) and D-275 describe „Anuluj” and the secondary action; D-274 says "the button that sends a form" and is satisfied by the change; no entry calls these three buttons plain. The comment of `src/browser/view/program-list.tsx` line 4 and `team-cards.tsx` line 150 say „Załóż”/„Zapisz” without a kind; they stay true.
- `.claude/skills/loop2-play/SKILL.md:92` and `.agents/skills/loop2-play/SKILL.md:92` say "click „Załóż”": true, no kind.
- The line counts: no other place in the repository states them.

## Reaches beyond the dispatch

- `tests/quality/eslint-size-rules.mjs` (run, not read for change): to check that `program-panel.tsx` (+5 lines) stays under the threshold of D-425 in code lines; 0 files over.
- The loop2-play skill was read as the handoff names it; the git rules file (`a note in the author's private notes`) was read when a hook asked for it; no foundation entry beyond D-274 was read.

## Working copies

`.runs/executor-18/` (the log of `npm run local`) and `.playwright-cli/` (scripts and three screenshots): made, removed. The game's start was ended with `npm run local:stop` (1 start). `.runs/checks/executor-18-console.txt` stays by the skill's rule until the end of the cycle.

## Unread material

Passages of the handoff all read: D-274 (whole), part map browser-view, `coding.md`, `coding-browser-module.md`, `testing.md` (whole, in three reads), `src/browser/AGENTS.md`, the styleguide ranges "Main button, secondary action and tab" (912–1068 as the handoff gave; the plan's 794–887 had moved), the loop2-play skill. The four other rules of the styleguide I read whole before I changed them ("The screen Postać" to its end, "A stylesheet of its own…", "Section headings, group headings and cards" for its words on cards, and "The window of a rule…" as far as the field „Warunek”). None unread.

## Searches not found or unclear

- The plan's note for slice 21 says the line counts "do not hold" but gives no true counts; I removed the counts rather than measure (see deviations).
- The plan's *Read* gives `styleguide-browser-view.md:794-887` for "Main button, secondary action and tab"; the handoff gave 912–1068; both were read through the heading.
- The plan's Goal says „Zapisz” of „Zmień nazwę” and „Zapisz jako nowy program” of the program panel; I read it as the „Zapisz” of the name field each opens, since the two named buttons only open the field (stated here so that the reviewer can disagree).

## Choices

- `kind="main"` with `variant="small"` in the panel, `kind="main"` alone in the list and the tile: the column of the program stands in the small size by the styleguide ("mały przycisk … także jako przycisk główny"); the rejected way, `submit` on a button outside any `form`, changes behaviour (Enter, type) for no gain. Cost if wrong: one prop per place.
- The case of the panel in `program-panel.test.mjs` (see deviations); rejected: building the panel in `program-list.test.mjs`. Cost if wrong: moving one test.
