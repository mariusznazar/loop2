# Report — executor of slice 17 (every screen and state in the new look, no broken quotation)

**Status:** done with concerns. The concerns are findings whose fix lies outside the *Change* files of this slice (section "Faults outside the files of Change"); no screen shows an element in the old look.

## Commits

- `027d4f5b` test: move the quotation of D-44 in the test of the end question to the entry's words — `tests/view/end-question.test.mjs`, 1 line added, 1 removed (the quotation of D-44 in the test "the question reads „Zapisać, odrzucić, wrócić?” …" still carried "the main look outside a form (D-274)" and „Restart” among the destructive buttons; it now holds the entry's words: "the main button and the action of a section (D-274)", no „Restart”).

No other file changed. `tests/view/program-list.test.mjs` and `src/browser/styles.css` needed no change: the foundation check reported one error only, the quotation above; the quotations of D-44 and D-274 in `program-list.test.mjs` already matched the entries.

## Checks (command → result)

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` before the fix | exit 1: `tests/view/end-question.test.mjs:259: the quotation stands in no binding sentence of D-44`, 1 error |
| the same after the fix | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | `0 error, 0 warn, 116 info` |
| `npm test -- tests/view/end-question.test.mjs` | exit 0 |
| `npm test -- tests/view/program-list.test.mjs` | exit 0 (27 pass) |
| `npm test -- tests/view/shared-controls.test.mjs` | exit 0 (129 pass) |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | exit 0 (3 tests) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0 (4 tests) |

Not run: the full gate (`npm test` with no file), by the handoff's limit; a mismatch with nothing to report — the slice's *Checks* name no full gate. `node_modules` was present, so `npm ci` was not needed. No check ran longer than 15 minutes (each file run took under a few minutes; all five in about 8 minutes together).

## Own-work check (section 3)

Requirement most likely unmet: "no screen or state shows an element in the old look" (acceptance criterion; To do 14) and "the kitchen-sink page shows every shared control in each state or the reason, and every role" (To do 15). Check: a probe run in the page on each screen and state (see "Probe" below) that lists, for every visible element, any „▸”-like glyph, any border or background of fuchsia hue, each button with its kind classes, fill, text colour, frame and height, and each heading with its size and colour; and a reading of the screenshot of each state. Result: no old chevron glyph, no fuchsia frame or fill anywhere; every main button (class `main`, and the unclassed submit button of a form) has the `accent` fill with `on-accent` text unless it is disabled (disabled: text `text-disabled`, frame `control-border`, no fill, as D-274 says); every section heading is 18 px `text-strong` with the belt, every group heading 15 px, every title 24 px; the only caption-size grey `h3` is „sprawdzane od góry” (13 px `text-label`), which the styleguide names a note, not a heading ("„sprawdzane od góry” nad listą reguł jest dopiskiem, nie nagłówkiem", the rule "Section headings, group headings and cards") — it is an `h3` in the markup (`src/browser/view/rule-list.tsx:694`), which I name for the review as a point of doubt, not a fault. Kitchen-sink page: listed in the walk, row 17.

### Probe

Run in the open page with `playwright-cli --raw run-code --filename <file>`; the file held `async (page) => page.evaluate(() => { … })` that walks `document.body.querySelectorAll("*")`, keeps the visible ones, and returns (a) elements whose own text matches `/[▸▾▹▿►▼]/`, (b) elements whose border colour (top, left) or background has hue 270°–340° and chroma over 30, (c) for each `button`, `a.button`, `[role=button]` the key `tag.classes | bg | fg | border width and colour | height | font size`, (d) each `h1`–`h6` and each element with a class `heading` or `title`, with its font size, weight and colour. The file stood in `.runs/executor-17/`, was removed with it and is not kept; it holds no finding that this report does not state.

## The walk (`walkthrough.md`)

The change of this slice alters nothing the user sees (a test's quotation moves); the walk is the slice's *Goal*: every screen and state of the game in both layouts, against To do 14 and 15 and the acceptance criterion.

**Where:** Chromium by Playwright CLI 0.1.22 on Windows 11, the game by `npm run local` at `https://127.0.0.1:<port>` (the start of this worktree). Computer layout: the ordinary session, page area 1280 × 720, no touch. Phone layout: `--config=.playwright/cli.phone.config.json`, page area 360 × 740, touch, taps by `page.tap`; measured with the measurement of the skill `loop2-play`, section "Measure" (same code, `controlsSmallerThan` named `smaller`). The kitchen-sink page by `npm run kitchen-sink` at `http://127.0.0.1:<port>`, computer layout only. Accounts were made through the login card or `POST /api/accounts` (made-up addresses at `example.test`); the owner role by `account-role` against the database of the start. The game state with a character in an earning loop, a second character in camp and practice to spend was composed with the functions of the built simulation (a copy of `compose-state.mjs` with extra practice, `solvedMaps`, `completedMaps`, a second character and `startLoop`) and sent by `PUT /api/saved-game`. A waiting state was made by routing `**/api/account` in the page: stalled (asking), aborted (refused), stalled again after a press of „Spróbuj ponownie” (retrying).

| # | Case (the right result by the task) | Computer 1280 × 720 | Phone 360 px, touch |
|---|---|---|---|
| 1 | Login card, „Zaloguj się”: main button filled `accent`, tab bar with the amber line, credits folded as one row with the 40 px collapser | checked: audit clean | checked: measure clean (no scroll to the side, nothing wider than its box) |
| 2 | Login card, „Załóż konto” (three fields) | checked | checked |
| 3 | Login card, refusal sentence in `warning` under the form (wrong password) | checked | checked |
| 4 | „Nie pamiętam hasła” and the answer in `text` with a bar (new address field empty) | checked | form checked; the answer state not walked on the phone (same component and rule as the computer) |
| 5 | „Ustaw nowe hasło” by `#reset-password=…`, and its refusal (invalid token) returning to the sign-in card | checked | form checked, refusal not walked on the phone |
| 6 | Link of e-mail confirmation `#confirm-email=…` refused (sign-in card) | checked | not walked (same card as row 1) |
| 7 | Waiting screens: asking, refused with the focus ring on „Spróbuj ponownie”, retrying („Sprawdzanie…” disabled) | checked | refused and retrying checked, measure clean; asking not walked (the text alone) |
| 8 | Credits section open: chevron turned down, list of sentences in the document | not walked | checked (links inside the running sentences, exempt from the touch minimum by D-396) |
| 9 | Siedziba: empty team with the open „+ postać” tile and its main „Załóż”; a character card; a character in a loop (frame in `positive`, „Zatrzymaj” destructive); the report of a return „Bez ciebie …” | checked (empty team, card, loop) | checked (loop, report) |
| 10 | Menu „Konto” open (e-mail, refusal sentence, „Panel właściciela”, „Wyślij ponownie”, „Pokaż podpowiedzi od nowa”, „Wyloguj”) | checked | checked |
| 11 | Postać: card of the character, equipment tiles, skills as rows of the shared collapser, tier headings „od poziomu n”, „Kup” as the action of a section, „Cofnij” plain, „Wybierz mapę →” main and large; an open slot | checked, slot pick open not walked on the computer | checked, slot open (the pick holds no piece: the chest is empty, so the pick cells of a piece stay unchecked) |
| 12 | Mapy: catalog with region heading and belt, view buttons, the solved-maps collapser; card of a map with section headings, hint, „Wejdź” main, „Oceń na 12 ziarnach” and „Puść w pętlę” as actions, disabled states | checked | checked; bar „Wejdź — wybierz postać” is the plain shared button, as D-327 says |
| 13 | Programy: list of programs with the shared buttons, the editor with the plan of the trip folded, the rule list, a group header with its own touch field, „+ reguła” / „+ dodaj grupę” as actions | checked | checked; group window (phone) checked with its pick of conditions |
| 14 | Wiedza: title, card of Zrozumienie with group headings, card of the skills with collapsers | checked (one thing known), skills not expanded on the computer | checked (all trees, 12 collapsers; each row is 56 px, the target of D-396) |
| 15 | Map run: header with „Pauza”/„Wznów” main, paces, „Restart” plain, „Zakończ” destructive, hints stacked over the screen, body row, scene, chronicle tabs and pills, program panel with „Zapisz w programie” main small (disabled with no changes), the rule window with amber frame and the switch „Opisy”, the discovery band, the question „Zapisać, odrzucić, wrócić?” | checked | checked (rule window, question, hints); `span.now-text.warning` checked, see Faults |
| 16 | End-of-run window („Mag zamarzł”): amber frame, title 24 px, section headings with belts, footer buttons | checked | checked |
| 17 | Kitchen-sink page: every shared control in each state or the reason, the forms waiting and refused, roles | checked: main button, action of a section, destructive with `danger` frame, tab with counter, bar of tabs scrolled sideways, collapser folded and open, switch off, on and unusable, hint frame in `accent` on `panel`, every role from `page` to `warming-frame` with `accent` and `on-accent`, no `hint` or `window-frame`; no old glyph or fuchsia | not walked (the page is for a developer's computer) |
| 18 | List of accounts: title „Panel właściciela”, rows with the shared buttons, „Zablokuj” destructive, the confirmation under the row | checked | checked, measure clean |
| 19 | Slice 4 note, 360 px: `span.maps-catalog-state` „Otwarta” on Mapy | the box is the same in both layouts | measured: see Faults, finding C |
| 20 | Slice 4 note, 360 px: `span.now-text.warning` on a map run | not applicable (the phone rule) | measured: see Faults, finding A |
| 21 | Slice 20 note: light frame round the whole screen after a reload and a move to `#/postac/1` by address | reproduced | reproduced; see Faults, finding B |
| 22 | Side observation | see "Side observations" | see "Side observations" |

**What I did not check:** the pick cells of a piece and the dropped-stock lines (the chest held nothing); the report of „Odbierz” in `positive` outside the kitchen-sink page (no practice to collect in the state); the hints other than those of Mapy, a map run and the rule window; the desktop console (the phone session's console is saved at `.runs/checks/executor-17-phone-console.txt`, 0 lines of the game's own `uncaught` or `saved-game-load`); Firefox and Edge (D-396, by hand). Screenshots were read in the session only: none is shown to the human, so none was pushed to the screenshots repository.

**Verdicts:** rows 1–3, 7 (computer and phone), 9–10, 12–14, 16–18: the new look stands, no element in the old look. Row 4, 5, 6, 8, 11 (computer slot): as marked. Rows 15, 19, 20, 21: the new look stands, with the findings below.

### Faults outside the files of *Change* (to the orchestrator)

A. **`span.now-text.warning` at 360 px, the row „Potem” of a map run** — `src/browser/run-screen.css:668-698`. Measured on the open page at 360 px: `{"cls":"now-text warning","txt":"żadna reguła nie pasuje — postać stanie","box":[265,21],"sw":276,"cw":265,"ws":"nowrap"}` and the screen shows „… postać sta…”: the sentence is cut with an ellipsis, 11 px of it unread. Cause (read in the code, confirmed by `ws`): `.now-text` is `overflow: hidden; text-overflow: ellipsis`, and in `@media (width < 1280px)` only `.now-row .now-text` gets `white-space: normal` ("„Teraz” … wraps a longer text inside it instead of cutting it"); `.next-row .now-text` keeps `nowrap`. The text does not cross its frame; it is cut. The fix is one rule in the phone block of `run-screen.css` (give `.next-row .now-text` `white-space: normal`, the row already has `min-height` and not a fixed height); the file is not in this slice's *Change*.

B. **Light frame round the whole screen after a move by address (slice 20's note) — not from this change.** Reproduced on both layouts: after `location.hash = "#/postac/1"` the active element is `DIV.character-screen-host` with `tabindex=-1`, `outline: solid 2px`, `:focus-visible` true; the same on `#/mapy`, `#/`, `#/programy`, `#/wiedza` (their hosts). The page moves the focus to the screen on a navigation (`src/browser/view/screen-registry.ts:195-197`, `focusShown`) and the one rule `:focus-visible` of `src/browser/styles.css:45` draws the ring; with no pointer interaction before the move the browser counts the script's focus as visible. `git diff a2d43a64 HEAD` shows no change of `screen-registry.ts`, of the entry files that set `tabIndex = -1` or of that rule, and the base's `--focus` was `#f4f4f5`, as light as today's `#fbf4ea`: the frame stood before this change, and no sentence of this change moved it. A fix inside this slice's files is closed: the invariant `browser-view-focus-outline` and D-47 allow `outline` only in the one `:focus-visible` rule, so a `.screen-host:focus-visible { outline: none }` would break it; the choice (focus the screen with `preventScroll` and no ring, or leave the focus on the menu bar) is a decision of D-47 and the page's focus rule for the orchestrator.

C. **`span.maps-catalog-state` „Otwarta” at 360 px** — `src/browser/maps-screen.css:107-143`. Measured: `fs 15px`, box `[33, 45]` (12 px, the column `var(--space-m)` of the grid of `.maps-list-item`), glyph „○” advance 12.67 px, `scrollWidth` 13 > `clientWidth` 12. The ink of the glyph stays in the frame; only the advance of the glyph is 0.67 px over the column, so this is no text crossing its frame and no defect on the screen. The same box stands on the computer. A fix, if wanted, is a width of the column or the font size of the glyph in `maps-screen.css`; the file is not in *Change*.

D. **Kitchen-sink page, „Podpowiedź samouczka”, the sample „Dwie podpowiedzi w jednym stosie”** — `src/browser/kitchen-sink/kitchen-sink.css` (not in *Change*, and a developer's page): the stack of two hints is 140 px high in a sample box that ends 8 px higher, so its second hint reaches over the caption under it, which is drawn partly under the frame. Seen in the screenshot at 1280 px. The fix is a taller sample box or a caption placed under the stack.

### Collapser at 40 px and the `contentWiderThanItsBox` list

At 360 px the lists `contentWiderThanItsBox` and `smaller` hold only items that the styleguide exempts or the skill names as expected: `div.world-area` 330 > 318 (the skill's documented line), `div.camp` / `scene-sheet` / `camp-member` (pictures cropped by their frame), `button "Zwiń grupę"` 43 > 38 (the 48 × 48 touch field laid by `.button.collapser.own-touch-field::after`, `styles.css:1232-1238`), the 40 px collapsers (their row is 48–56 px: `credits-row` 344 × 48, tree rows 56 px), and the links inside the sentences of the credits. `scrollsToTheSide` was false and `outsideTheWindow` held only pictures on every screen and state measured.

### Side observations

- Menu „Konto” on the computer layout: the gap between „Wyślij ponownie” and „Pokaż podpowiedzi od nowa” is about 12 px, between „Pokaż podpowiedzi od nowa” and „Wyloguj” about 8 px. Unequal, not an old look; not corrected.
- List of accounts: rows of accounts stand in one card with no line between them (the `divider` colour is near the panel); the rows read apart by the heavier address line. Not an old look; not corrected.
- Wiedza on the computer with one known thing: its card is 308 px wide and the description wraps in a column about 100 px wide, as the rule "at least two columns" gives; not corrected.

## Reaches beyond the dispatch

None. I opened no file beyond those the handoff names, plus: `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (named by `SKILL.md` for this variant), `guidelines/styleguide-browser-view.md:1098-1110`, `162-183`, `1226-1236`, `1452-1533` and `2812-2863` (rules "Focus does not fall to the page", "Visible focus", "Section headings, group headings and cards", "The screen Wiedza", "The list of accounts"), a grep of D-327 in `foundations/decisions.md` and the stylesheets `run-screen.css`, `maps-screen.css`, `tokens.css` read to judge findings A, C and the tokens; `src/browser/view/screen-registry.ts` and the entry files for finding B; `.claude/skills/loop2-play/compose-state.mjs` (copied and extended, in a working directory). Reason: the walk needs the rule a screen follows to give a verdict, and the findings need their cause.

## Other places that state what changed

Searched for the old wording of the quotation ("the main look outside a form", and „Restart”, „Porzuć” in a list of destructive buttons) with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` and `\s+` between the words: no other place found. Changed: only `tests/view/end-question.test.mjs:259`.

## Unread material

`guidelines/styleguide-browser-view.md` was read by the ranges the handoff names (`683-724`, `800-912`) and the ranges above, not whole, as the handoff's choice "styleguide by ranges" says. Everything else the handoff names was read whole (the methods, D-40, D-42, D-44, D-274 with their entries, the five invariants, `coding.md`, `testing.md` including the later pages, `src/browser/AGENTS.md`, the skill `loop2-play`).

## Searches not found or unclear

- The handoff's *Read* says `guidelines/styleguide-browser-view.md:583-617` / `689-793` in the plan's section and `683-724` / `800-912` in the dispatch's list: the dispatch's ranges were right as the file stands; the plan's line numbers had moved (the handoff says so). Nothing missing.
- The task's To do 15 asks for „przełącznik … nieaktywny (nie da się go użyć)” as a state of its own on the kitchen-sink page: the page shows it as the `wyłączony` column of the rows of the switch, not as a separate row; I judged it present. Unclear whether the task wants a separate row.

## Choices, with the way rejected and the cost if wrong

- Left `tests/view/program-list.test.mjs` and `src/browser/styles.css` unchanged: the foundation check reports nothing about them, and a change without a failing check or a fault of this slice's would be a change for its own sake. Cost if wrong: a later quotation drift would be found by the next run of the check.
- Fixed no finding A–D: each lies in a file outside *Change*; the handoff says to report. Cost if wrong: the orchestrator sends the work back for four small edits.
- Judged „sprawdzane od góry” a note, as the styleguide says and the plan's choices keep, though its tag is `h3`. Cost if wrong: one class and a tag in `rule-list.tsx`.

## Working copies

All stood in `.runs/executor-17/` (probe, screenshots, composed state, scripts, logs): removed. `.playwright-cli/` of the worktree's root (files of the CLI): removed. The database of this start, `.runs/local-start/15964-59726-8a6d48709fa78045`: removed. `npm run local:stop` ended the game (`Local starts stopped: 1`); the kitchen-sink server (node processes 25964 and 29812) was stopped. The remainder: `.runs/checks/executor-17-phone-console.txt` stays by the rule of the skill (the console of the phone session).
