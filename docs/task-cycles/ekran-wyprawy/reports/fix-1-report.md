done with concerns

# Fix of the blocking findings of the review of the whole change — task `ekran-wyprawy`

- **Status:** `done with concerns` — the five findings are fixed; the concerns are the defects named under **Defects left uncorrected** (one of them, the plaques „teraz”/„potem” at the left of a wrapped row, is a difference from the mock-up whose passage is unclear) and the entry D-178 marked `the cycle's`, which the human accepts at the merge.
- Worktree `the task's worktree`, branch `task/ekran-wyprawy`, from `4dd6f99c` to `55f03a4d`. `.the-way` at `389d57f1` (gitlink and `git -C .the-way rev-parse HEAD` equal). No push of the task branch.

## Commits

| Commit | Finding | Files (+/−) |
|---|---|---|
| `c7b9e404` fix: the menu „⋯” gives the focus back to „⋯” after the pick of an action marked as taking the focus whose result takes none | 2 | `src/browser/view/controls/react-more-menu.tsx` (+13/−2), `src/browser/view/run-header.tsx` (+2/−2), `tests/view/run-screen-phone-acts.test.mjs` (+36/−0), `tests/view/shared-controls.test.mjs` (+22/−0) |
| `47143100` docs: D-178 gives the number of nature energy the role `text-strong` | 1 | `foundations/decisions.md` (+7/−4), `tests/view/body-row-cells.test.mjs` (+1/−1), `tests/view/body-row.test.mjs` (+1/−1) |
| `7cb55f63` fix: the world of the screen of a map run is no card round its parts | 3, 4 | `guidelines/styleguide-browser-view.md` (+1/−1), `src/browser/run-screen.css` (+47/−58), `src/browser/styles.css` (+3/−3), `src/browser/view/run-screen.tsx` (+4/−3), `src/browser/view/world-area.tsx` (+6/−6), `tests/view/run-screen-phone-look.test.mjs` (+14/−17), `tests/view/run-screen.test.mjs` (+23/−10), `tests/view/world-area.test.mjs` (+2/−2), `tests/view/world-goods-look.test.mjs` (+11/−9), `tests/view/world-goods.test.mjs` (+1/−1) |
| `55f03a4d` fix: the bar of the tabs of the phone layout is the shared bar with no frame of its own; loop2-play no longer names the overflow of the world area | 5 (a difference the comparison found) | `.agents/skills/loop2-play/SKILL.md` (+1/−5), `.claude/skills/loop2-play/SKILL.md` (+1/−5), `src/browser/run-screen.css` (+2/−3), `tests/view/run-screen-phone-look.test.mjs` (+13/−1) |

The tree is clean at `55f03a4d`.

## Each finding

### 1. D-178 against the number in `text-strong` — fixed by the change of D-178, as the orchestrator decided

D-178's binding sentence now reads „… from game minute zero, in the role `text-strong` at every value of the energy, zero included.”; its *Verification* „the number of the energy in `text-strong` at 0, 90 and 100, never in `danger`”; its *Rationale* says why: empty energy threatens no loss of the character, so it never stands in `danger` (D-39), and its number stands in `text-strong`, the value looked at first (D-40), as the number of every other value of the body row does out of its alarm, since the cards of the body row give each of their numbers that role. *Relations* (`derives from D-125 · derives from D-337`) and *Rejected* stay: once D-178 says `text-strong`, it no longer collides with any decision (D-40 gives `text-strong` the meaning „a name, heading or value looked at first”; D-509 keeps `danger` for a number below its threshold, which energy never has), so no `narrows` is needed; the precedence — the accepted task over the old wording of D-178 — is recorded in the *Rationale* above. The search of the foundation for D-178 found no other entry that names it (`git grep -n "D-178" -- foundations`: the entry alone).

- Mark: **`the cycle's`** (no row of *Settlements to record* and no projected entry carries D-178; the human accepts it at the merge).
- Meaning (en): the number of the mage's nature energy in the body row stands in `text-strong` at every value, zero included, and never in `danger`.
- Meaning (pl): liczba energii natury maga w wierszu ciała stoi w `text-strong` przy każdej wartości, także przy zerze, i nigdy w `danger`.
- *Rejected* kept as it stood („the body row as it stood, with no nature energy.”): the template gives a decision marked `the cycle's` `unknown` unless ways move from another entry or the human named them; the existing *Rejected* belongs to the question of the entry as a whole, and the human named no way for the role of the number, so nothing was added.
- The passages of the accepted task that give the outcome (WAY-25), quoted from `.runs/task-cycles/ekran-wyprawy/frozen-task.md`:
  - To do 8: „Nazwa wartości stoi w `text-label`, a jej liczba w `text-strong`, w rozmiarze treści, jak w makiecie (linia 85: `.cell .top { … color:var(--label); }`, linia 86: `.cell .top b { color:var(--strong); … font-size:var(--fs-body); }`), bo liczba to wartość, na którą patrzy się najpierw (rzutowana D-40: „`text-strong` means a name, heading or value looked at first”); […] Dziś liczba stoi w `text` — tak mówiła reguła 44 sekcji ekranu wyprawy, którą zadanie 8 zdjęło z przewodnika (punkt 24).”
  - To do 24: „44 (komórki wiersza ciała: role nazwy i liczby — punkt 8, liczba w `text-strong` jak w makiecie; to, że komórki to przyciski rodzaju komórki wiersza ciała, mówią D-44 i D-509)”.
- Tests whose quotation the new wording removed (`git grep -n "decision: D-178"`): `tests/view/body-row-cells.test.mjs:170` and `tests/view/body-row.test.mjs:332` quoted „… in the role `text` at every value …”; both now quote „… in the role `text-strong` at every value of the energy, zero included”. The three other lines (`body-row-cells.test.mjs:260`, `:484`, `body-row.test.mjs:204`) quote sentences that did not change. `body-row-cells.test.mjs:170` holds the colour (`var(--text-strong)` at 0, 90 and 100); `body-row.test.mjs:332` holds only the „never in `danger`” part (no alarm at 0, 90, 100), as it did before.
- Check: `python -B .the-way/elements/common/foundation_check.py` → exit 0, 0 errors; `npm test -- tests/view/body-row-cells.test.mjs` → exit 0 (9 pass); `npm test -- tests/view/body-row.test.mjs` → exit 0 (25 pass).

### 2. A second „Zakończ” from „⋯” drops the focus — fixed in the menu

`pick` of `ReactMoreMenu` (`src/browser/view/controls/react-more-menu.tsx`): after `onPick`, where the focus stands on nothing — the body, null, or inside the menu (the action's button that goes with it) — „⋯” takes it. An action whose result takes the focus (the question of D-173) keeps it: the question focuses itself synchronously in `onPick`, so the focus is no longer in the menu when the check runs. The doc comment of `takesFocus` and the comment of `menuItems` in `src/browser/view/run-header.tsx` say „may take”.

- Written first, seen failing:
  - `tests/view/run-screen-phone-acts.test.mjs`, case „„Zakończ” from the menu „⋯” whose result takes no focus — a second one while the question stands, and one after halt — leaves the focus on „⋯””: the keyboard's way (focus on „⋯”, Enter/press, focus on „Zakończ”, press). First version without focusing the item passed (jsdom's click does not move the focus) — I made the case focus each button as the keyboard does. Then `npm test -- tests/view/run-screen-phone-acts.test.mjs` → exit 1, „a second „Zakończ”: the focus is on „⋯”: expected a true value, got false”; with the variant after halt put first (temporary reorder, restored from a copy) → exit 1, „„Zakończ” after halt: the focus is on „⋯”: expected a true value, got false”. After the fix → exit 0 (9 pass).
  - `tests/view/shared-controls.test.mjs`, case „a pick of an action whose result may take the focus, but takes none, gives the focus back to ⋯” (the lowest level): `npm test -- tests/view/shared-controls.test.mjs` → exit 1, „focus is back on ⋯: expected <button class="button">, got <body>”; after the fix → exit 0 (173 pass).
- Both carry `decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."`.
- In Chromium, phone layout (360 × 740 with touch, local start), with the question standing: focus on „⋯”, Enter, focus on „Zakończ”, Enter → `document.activeElement` is „⋯” (`aria-label` „Więcej”), the menu closed, the question still standing.

### 3. Card in a card, the layout against the mock-up — fixed

- Computer layout: the world section is `screen-area run-world` with no `card` (`src/browser/view/run-screen.tsx`); `.screen-area.run-world` takes off the shared area's frame, background, padding and minimum height (`src/browser/run-screen.css`, new rule after `.run-world`); its parts are: `card now-frame` (the scene with „Teraz” and „Potem”, no title; its padding 16 px and frame 1 px keep the left column at 672 + 34 = 706 px), the body row on the page with no frame (`margin-top: var(--dense-card-gap)`), and `world-goods` whose two sections are `card world-pack` and `card world-map` — the shared `.card` of `src/browser/styles.css`, the copied look under `.world-pack, .world-map` removed (only `min-width: 0` stays, for the grid) — side by side, the drawing in its column of 220 px, `margin-top: var(--dense-card-gap)`; then the card of the tabs as before.
- Phone layout: the same blocks in the one column: the card of the scene first (its padding `--space-m`, the scene's place reaching its frame by the same step, so at 360 px the place is 342 px and the scene 336 px whole — measured in Chromium: card 8..352, place 9..351, scene 12..348), the body row in two lines of two with no frame (`margin-top: 0`, the gap of the column apart), the two cards of „Plecak” one under the other. The two half-cards of the phone block (`.now-frame` open at the bottom, `.body-row` open at the top) are gone.
- The sentences that turned false were changed: the comments of `run-screen.css` (the grid, the phone block, the frame „Teraz / Potem”, the body row, the place of the scene, the threshold of 707 px, the goods, the phone cards), `styles.css` (the rationale of the side padding of the phone shell: „The card of the scene then holds …”), `world-area.tsx` and `run-screen.tsx` (the module comments), and the styleguide's rule of the section „The screen of a map run” (`guidelines/styleguide-browser-view.md:1674`: „boczny odstęp karty sceny, więc scena sięga jej ramki … z odstępu strony, ramki karty …”; the five guideline files now measure 313 705 characters, 125 482.0 tokens, under 127 000).
- Tests changed in their structure only (no expectation of what they hold changed):
  - `tests/view/world-area.test.mjs:251` and `:555` — the class of the first part is „card now-frame”.
  - `tests/view/world-goods.test.mjs:252` — the same.
  - `tests/view/world-goods-look.test.mjs` — the classes „card world-pack”, „card world-map”; the case of the cards asserts the shared `card` class and reads the frame, background, radius and padding from `.card` (`var(--dense-card-padding, var(--card-padding))`, the shared rule's own value; the drawing's column of 186 px holds, since the dense place gives 16 px); the phone half of the left column's case dropped (finding 4).
  - `tests/view/run-screen.test.mjs`, case renamed „the areas program and tabs and the parts of the world stand as cards of a dense place, set apart by the gap of the cards, with no card inside another”: the world area is no card, its cards are `now-frame`, `world-pack` and `world-map`, each card in a dense place with the dense padding; „no card inside another” kept.
  - `tests/view/run-screen-phone-look.test.mjs`, last case renamed „the frame is the card of the scene, the body row stands under it on the page with no frame, apart by the gap of the column, the bar of the tabs is no card, and the program, the chronicle, the table and the band are cards of their own”: the frame carries `card` and its frame; the row stands in no card and declares no border, background or padding, with `margin-top: 0` in the phone layout.
  - `tests/view/now-frame.test.mjs`, `world-look.test.mjs` and `run-screen-phone.test.mjs` needed no change.
- Checks: every `tests/view/*.test.mjs` with `node --test "tests/view/*.test.mjs"` after `npm run build`, 04:09:46–04:11:18 → exit 0, 2742 pass (run before the change of commit `55f03a4d`); the focused files again with `npm test -- <file>` at the end (table below).

### 4. The inert declaration — fixed

`grid-template-columns: minmax(0, 1fr);` and the last sentence of the comment of the phone block of `.run-screen-areas` are deleted (`src/browser/run-screen.css`). The phone half of the case „the left column of the screen stays 706 px wide on a computer and the program takes the rest” (`tests/view/world-goods-look.test.mjs`) is dropped, with a comment that the one column of the phone is a case of `tests/view/run-screen-phone-look.test.mjs` (its first case asserts `display: flex`, `flex-direction: column`, `align-items: stretch`). Seen: with the declaration deleted and the old case, `node --test tests/view/world-goods-look.test.mjs` → exit 1, „expected "minmax(0, 1fr)", got "706px minmax(0, 1fr)"”; with the case changed → exit 0 (6 pass).

### 5. The whole screen beside the mock-up — done

Where: the game by `npm run local` (address `https://127.0.0.1:59728`, Windows 11, Playwright CLI 0.1.22, Chromium), the computer layout in a session with the ordinary setting (page area 1280 × 720 px, no touch), the phone layout in a session with `.playwright/cli.phone.config.json` (360 × 740, touch, `isMobile`); the mock-up `przejscie.html` layout `a` through `python -m http.server` from its folder at `127.0.0.1:8763`, read-only, in a third session, „komputer” at 1280 × 720 and „telefon (360 px)”, with the pane „Plecak” of the phone. Sessions named `fix1desk`, `fix1phone`, `fix1mock`, no browser shared with another cycle; all closed.

The states: an account made through the login card; the states that playing reaches only after long were composed with the functions of the built simulation (`.runs/fix-1/compose.mjs`, removed) and sent by the page's own save request, then the page reloaded: a map run of Las under a program of three groups at minute 60 (paused after the load, then going on after „Wznów”), the same with the copy changed (the question „Zapisać, odrzucić, wrócić?” after „Zakończ”), the same after a death of hunger (minute 66, end-of-run window closed with „✕”), a run of Las completed under `forestBest` of `tests/sim/reference-programs.mjs` (minute 743, window closed), and a new game at the first discovery (minute 84, the band). Every state was composed and reached; none failed. The tutorial's hints were closed with „✕” before the screenshots (one stands on the phone's question state).

Measure of the phone layout (`loop2-play`, „Measure”) in each state: `scrollsToTheSide: false`; `contentWiderThanItsBox` lists `main.app-main`, `div.game-view`, `section.screen`, `div.run-screen-areas` and `div.tab-bar` 348 > 344 (the room the bar of tabs keeps for the focus ring, which the skill names as no fault), and parts of the scene's sprites; `controlsSmallerThan48` lists only the folders „Zwiń grupę” 40 × 40, which hold the target by their row (styleguide rule „Everything is done by touch”). The console held no line of the game's own (`playwright-cli console error`: 0 in both sessions; no `uncaught` or `saved-game-load` in the console files).

The screenshots of the game (the mock-up's stayed in the working copies and are not published), in `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `8fd9b4da51171b12551009f9268e87bca425fee8`:

- ![computer, going on](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-going.png?raw=true)
- ![computer, paused, whole page](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-paused.png?raw=true)
- ![computer, band of a discovery](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-band.png?raw=true)
- ![computer, the question of Zakończ](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-question.png?raw=true)
- ![computer, after a death, window closed](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-dead.png?raw=true)
- ![computer, after a completion, window closed](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-desk-completed.png?raw=true)
- ![phone, paused, whole page](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-paused.png?raw=true)
- ![phone, band of a discovery, whole page](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-band.png?raw=true)
- ![phone, menu ⋯ open](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-menu.png?raw=true)
- ![phone, the question of Zakończ](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-question.png?raw=true)
- ![phone, after a death, window closed, whole page](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-dead.png?raw=true)
- ![phone, after a completion, window closed, whole page](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-completed.png?raw=true)
- ![phone, tab Plecak](https://github.com/mariusznazar/screenshots/blob/8fd9b4da51171b12551009f9268e87bca425fee8/loop2/ekran-wyprawy/fix1-phone-pack.png?raw=true)

The second acceptance criterion holds in every state above: one switch of joined buttons for the pace, the backpack and the gear as badges, „Teraz” with its bar while an action runs (none, by D-334, at a death and a completion), the filters as pills.

Each difference between the screen and the mock-up, with its passage (task = `.runs/task-cycles/ekran-wyprawy/frozen-task.md`):

| # | Difference (game vs mock-up, layout `a`) | Layout | Passage |
|---|---|---|---|
| 1 | The scene stands at 672 × 304 px in a left column of 706 px; the mock-up scales it to a column of half the screen | computer | To do 10 (first indent: „Lewa kolumna ma szerokość sceny 672 px … Różnica od makiety: makieta dzieli ekran na dwie równe kolumny (linia 136) i skaluje scenę do szerokości karty (linia 69)”) |
| 2 | The card of the scene has the padding of a card of the screen (16 px; 12 px on the phone, the scene reaching the card's frame); the mock-up 10 px | both | To do 4, second indent („Różnica od makiety: makieta daje karcie sceny odstęp 10 px …”), To do 10 (706 = 672 + 34) |
| 3 | Gaps between stacked blocks are the gap of the cards of a dense place, 16 px (computer) and 10 px (phone); the mock-up's stack 12 px; on the phone the bar of tabs and its content stand apart by that gap, the mock-up joins them | both | To do preamble: „Wspólny wygląd — paleta, rozmiary, …, karta sekcji — przychodzi z zadaniem 1 …; to zadanie go używa i nie ustala na nowo” |
| 4 | The cells of the body row: no background, frame in `control-border`; the mock-up `--panel2` and `--line` | both | To do 8, second indent („Różnica od makiety: makieta rysuje kartę na tle `--panel2` w ramce `--line` …”) |
| 5 | The note under health and energy left empty with the cells as tall as those with a note; the mock-up an `&nbsp;` line — same look | both | To do 8, second indent („Karty zdrowia i energii natury mają wysokość kart z dopiskiem obok, jak dziś”) — no difference in sight |
| 6 | The badge of the main hand reads „{rzecz} w ręku ({Przedmiot} — {n}/{limit} ciosów, {d} obrażeń)”; the mock-up „tłuk w ręku · 16/22 ciosów”; „nic” where nothing is held | both | To do 9, fourth indent („Różnica od makiety: makieta rysuje skrót …”) and To do 9 („a „nic”, gdy postać nic nie trzyma”) |
| 7 | Lines under the gear (practice, solved map, „Wyniesie: …”); the mock-up has none | both | To do 9 („Wiersze pod plecakiem (D-186) stoją pod plakietkami wyposażenia.”) |
| 8 | „Plecak 2/15” with no spaces; the mock-up „Plecak 7 / 15”; counter of „Plecak” „2/15” | both | To do 9 and 15 („Plecak {pieces}/{cap}”), To do 13 („{pieces}/{cap}”) |
| 9 | The tab „Kronika” has „+{n} nowe” only when new entries came, nothing at zero; „Teren” has „tabela odkrytych kafelków” in `text-secondary` | computer | To do 14 („a gdy nowych wpisów nie ma, nie stoi nic”; „Różnica od makiety: makieta rysuje oba napisy szarością liczników”) |
| 10 | Filter pills: unpicked framed in `control-border` with text in `text`; picked framed and written in `selected` | both | To do 11 („Różnica od makiety: makieta rysuje je w ramce `--line` …”) |
| 11 | The bar of the solving condition 3 px; the bar over the mage's head 6 px; the mock-up 6 and 4 | both | To do 1, second indent; To do 4, fourth indent |
| 12 | The clock reads „Minuta 60 (pauza)”, the requirements of the map („Passa 60/480”, one bar); the mock-up „min 212” and two bars; map „Las” | both | To do preamble („liczby i nazwy w makiecie są przykładowe i bierze się je z danych gry”); the review judged the clock text the game's data |
| 13 | The unpicked buttons of the pace in `text` with lines in `control-border`; the picked one's text in `on-accent`, the mock-up `--page` | both | To do 2 and its indent („Różnica od makiety …”, twice) |
| 14 | „Pauza” on the phone 48 px wide, the buttons of the pace 48 × 48, gaps of 4 px; the mock-up „❚❚” 96 px, pace 44 px high, gaps 8 px | phone | To do 3, first indent („48 + 5 × 48 + 48 + 2 × 4 = 344 px … Różnica od makiety …”) |
| 15 | „Teraz” and „Potem” break their text into two lines on the phone | phone | To do 4, third indent („na telefonie łamie się w tej wysokości”) |
| 16 | The badge over the mage has one size at both sizes of the scene; the mock-up 10 px on the phone | phone | To do 7, second indent |
| 17 | The text of the action in „Teraz” and „Potem” stands in `text`; the mock-up `--strong` | both | the projected D-40 the task quotes in To do 2 („its text is `text` where no decision gives it another role”), the row „Teraz” being a control (D-336); D-334 names no role for it |
| 18 | The band of a discovery above the program (computer) and above the tabs (phone); the mock-up draws none | both | To do 10, second indent; To do 12 |
| 19 | „Plecak” holds two cards, the backpack with the gear and the drawing, and the table of revealed tiles in a third; the mock-up's pane one card with the backpack and the drawing, and no table | phone | To do 15 („Plecak z wyposażeniem stoją w jednej karcie, a rysunek mapy w drugiej”), To do 12 („rysunek mapy z linią kafelka i pod nim tabelę odkrytych kafelków”), the orchestrator's decision 3 („the same blocks in the phone column”) |
| 20 | The program: its heading, list, select „Program:”, buttons, rows; the mock-up's sketch with „+ grupa” and „sprawdzany od góry …” | both | *Context*, second bullet („Kolumna programu w makiecie … jest szkicem: wygląd programu … przychodzą z zadaniem 5”) |
| 21 | The plaques „teraz” and „potem” stand in the meta part of the row, at the right of the action where the row holds it (rule 1.1 of the band state) and under the action at the left where the meta part wraps (rule 2.2 of the going state, computer and phone); the mock-up at the right edge of the row over the minutes | both | To do 6, first indent, gives „po prawej stronie wiersza reguły … w dzisiejszej części wiersza z jego danymi (`rule-list-meta`)” — the second half holds, the first not where the part wraps; **no passage for the wrapped case** — named under Defects left uncorrected |
| 22 | Hints of the tutorial over the screen | both | D-482 (current), *Out of scope* („kroki samouczka … — zadanie 6”) |
| 23 | The menu bar of the page wraps „Konto” onto its own line on the phone; the mock-up keeps it on the first | phone | outside the screen of a map run (the menu bar of the page, D-280, task 1); no passage of this task — named under Defects left uncorrected as outside the task's scope |
| 24 | ~~The bar of the tabs of the phone framed as a card with rounded corners; the mock-up a strip on `panel` with a line under the tabs~~ — **fixed** in `55f03a4d` (no passage; small and in the phone block of `run-screen.css` I touched): the bar is now the shared bar on `panel` with its line, and `tests/view/run-screen-phone-look.test.mjs` asserts no frame round it (seen failing against the old stylesheet: „no frame round the bar: expected null, got "var(--frame-width) solid var(--divider)"”, then passing) | phone | — |

Not differences: in the mock-up's computer view the panes „Kronika” and „Plecak” of the phone also stand under the program (`data-ph` is hidden on the phone only); the mock-up's own note says the computer shows the chronicle under the world, so I read them as an artifact of the mock-up and compared nothing with them. The end-of-run window (out of scope, To do 20 only) was not compared.

## Checks

| Command | Exit / result |
|---|---|
| `npm test -- tests/view/run-screen-phone-acts.test.mjs` (new case, before the fix; both variants) | 1, 1 — then 0 (9 pass) |
| `npm test -- tests/view/shared-controls.test.mjs` (new case, before the fix) | 1 — then 0 (173 pass) |
| `node --test "tests/view/*.test.mjs"` after `npm run build` (after commit `7cb55f63`'s code, 04:09:46–04:11:18) | 0; 2742 pass |
| `node --test tests/view/run-screen-phone-look.test.mjs` with the stylesheet of `7cb55f63` and the new assertion of the bar | 1 („no frame round the bar …”) — with the new stylesheet 0 (8 pass) |
| `npm test -- tests/view/<file>.test.mjs` at the head, 04:28:06–04:29:50, for run-screen-phone-acts, shared-controls, body-row-cells, body-row, world-area, world-goods, world-goods-look, run-screen, run-screen-phone-look, now-frame, world-look, run-screen-phone, end-window-game, hints-run-screen | each 0 (9, 173, 9, 25, 20, 7, 6, 25, 8, 5, 10, 11, 27, 8 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests OK) |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 (8 tests OK) |
| `python -B .the-way/elements/common/foundation_check.py` | 0; 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0; 0 error, 0 warn, 116 info |
| `npx eslint` on every touched `.tsx`/`.mjs` | 0 |
| `npx prettier --check` on every touched `.tsx`/`.mjs`/`.css` | 0 (one test file reformatted with `--write` before the commit) |
| the five guideline files, characters ÷ 2.5 (`python -B -c …`) | 313 705 characters, 125 482.0 tokens (≤ 127 000) |

Not run: the full gate `npm test` (WAY-160; the cycle's run or CI). No command ran longer than 15 minutes.

## The own-work check

- The requirement most likely not met: To do 4 at 360 px — the scene whole in its card once the card is the now-frame and not the world. Check: in Chromium at 360 × 740 the card spans 8..352, the scene's place 9..351 (342 px) and the scene 12..348 (336 px); `contentWiderThanItsBox` names no part of the card. Met.
- Second: no card in a card on the computer (finding 3). Check: the case of `tests/view/run-screen.test.mjs` counts the cards inside another card (0) and the screenshot `fix1-desk-paused.png` shows the four blocks of the mock-up's stack. Met.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The world area keeps `screen-area` and drops only its box in `run-screen.css` | dropping the class — the hints of the tutorial find their area by `.screen-area` (`react-hint.tsx`, `areaOf`) and three tests count three areas | one rule more in the screen's sheet |
| The spacing between the world's blocks is `--dense-card-gap` (16 px / 10 px), the gap the grid already keeps between the world and the tabs | `--space-m`, the mock-up's 12 px — the gap of cards of a dense place is task 1's shared look (To do preamble) | a 4 px difference from the mock-up (row 3 of the table) |
| The fix of finding 2 in the menu, read after `onPick` | the screen telling the menu whether the question took the focus — a second channel between the screen and a shared control for one case | none known |
| The cards of „Plecak” stay two on the phone | one card as in the mock-up's pane — To do 15 and the orchestrator's decision give two | row 19 of the table |
| The phone's bar of tabs loses its frame (row 24) | keeping it — no passage gives the frame | none known |

## Other places that state what changed

- D-178's role of the number: `git grep -n "decision: D-178"` (5 lines, 2 changed); `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -i -U "energ[^\n]{0,120}\`text\`"` and `"\`text\`[^\n]{0,40}(energ|Energia)"` → no hit; `git grep -n "D-178" -- foundations` → the entry alone; the styleguide's rule of the cell already says „jej liczba w `text-strong`” (`guidelines/styleguide-browser-view.md:580`).
- `takesFocus`: `rg "takesFocus|takes the focus itself|takes it itself"` → `run-header.tsx:82` (changed), the D-501 quotations (unchanged sentence), `guidelines/coding-browser-module.md:362` („chyba że akcja z `takesFocus` bierze go sama” — still true, unchanged), `over-screen.tsx` and `credits-section.tsx` (another prop of the same name, unrelated).
- The world as a card: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -i -U "world\s+card|card\s+of\s+the\s+world|world\s+is\s+a\s+card|world\s+area,\s+a\s+card|frame\s+of\s+the\s+world\s+area|world\s+area's\s+frame|area's\s+frame|one\s+card\s+in\s+two|two\s+pieces|karta\s+świata|kart\w*\s+świata"` and `rg "karty świata|ramki obszaru|obszaru świata"` → changed: `guidelines/styleguide-browser-view.md:1674`, the comments of `src/browser/run-screen.css` and `src/browser/styles.css:282-284`, `world-area.tsx`, `run-screen.tsx`; the other hits are about pieces of items (unrelated).
- The measure line of `loop2-play`: `rg "content\s+330|330\s*>\s*box|box\s+318"` → `.claude/skills/loop2-play/SKILL.md` and its copy `.agents/skills/loop2-play/SKILL.md` (identical before; both changed, identical after).
- No code was taken over; no repeat added.

## Defects left uncorrected

1. `src/browser/view/rule-list.tsx` / the rules of `rule-list-meta` in the program's stylesheet — the plaques „teraz” and „potem” stand under the action at the left of the row where the meta part wraps (rule 2.2 in the going state at 1280 px and at 360 px), not „po prawej stronie wiersza reguły” as To do 6 says; outside the code of these findings (the look of the program is task 5's, *Context*). Row 21 of the table.
2. `src/browser/run-screen.css`, the phone block at the end (`.discovery-band, .run-program-place, .chronicle, .run-tabs-table` with `background`, `border`, `border-radius`, `padding`) — the cards of the band, the program, the chronicle and the table in the phone layout are drawn by a copy of the look of `.card` under their own classes, the kind of copy finding 3 names for the world; outside the world, so not changed.
3. The menu bar of the page in the phone layout puts „Konto” on a line of its own (row 23); outside the screen and the task (D-280, task 1).
4. For the agent of the Minor findings: Minor 5 („the bar of the tabs spills 3 px … its right frame stands 3 px right of the cards”) — after `55f03a4d` the bar has no frame; the measure shows `div.tab-bar` 348 > 344, the room the shared bar keeps for the focus ring, which `loop2-play` names as no fault.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `.the-way/elements/common/way_of_working.md`, `rules.md`, `.the-way/task-cycle/skill/foundation_step.md`, `.claude/skills/the-way-record-decision/SKILL.md` — the method of the change of D-178 the handoff names.
- `.claude/skills/the-way-maintain-styleguide/SKILL.md` and `.the-way/product-guidelines/styleguide/SKILL.md` — to see whether the one-phrase correction of the styleguide needed that skill: it leads a refinement; the cycle's author writes the file, so I edited the phrase directly.
- `foundations/decisions.md` D-178 whole (changed), D-509, D-337 (opening paragraphs), D-501, D-515, D-40, D-334 (searched for the role of the text of „Teraz”).
- `src/browser/view/controls/react-hint.tsx:55-114` (why the world keeps `screen-area`), `src/browser/view/state-store.ts`, `run-screen-state.ts` (halt and `ask`), `src/browser/styles.css:255-354` and `:590-620` (the card, the area, the bar of tabs), `src/browser/sim/data/maps.ts` (Las), `tests/sim/understanding-fixture.mjs`, `tests/sim/reference-programs.mjs` (to compose the states), `.the-way/elements/decisions/examples.md`.
- `.claude/skills/loop2-play/SKILL.md` whole (the handoff names its sections at the walk).

## Working copies

- `.runs/fix-1/` — the composition script, the saved documents, the scripts of the saves, the measure script, the outputs of the checks, the screenshots of the mock-up and of the game, a copy of a test file and of the stylesheet for the failing runs, the log of `npm run local`, and the clone of `github.com/mariusznazar/screenshots` (`.runs/fix-1/screenshots`) — removed with `rm -rf` after this report.
- `.playwright-cli/` — the files of the Playwright CLI sessions — removed.
- The local start's database under `.runs/local-start/` stays until the next start, as `loop2-play` gives („no leftover to clean up”). `.runs/checks/`, `.runs/slice-1/`, `.runs/probe1.txt` — not mine, left as found.
- The HTTP server of the mock-up and `npm run local` stopped (`npm run local:stop`: „Local starts stopped: 1”); the three browser sessions closed. The folder of the mock-up was read only.

## Unread material

- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- The frozen task: read whole. The plan: *Foundation entries*, Slices 3, 7, 8a, 8b, 13, 18, 20, 21, 22, 23, *Coverage* and *Choices* read; Slice 8a read with 7/8b by their position in the file.
- D-311, D-173, D-285, D-349, D-335: not opened whole in the log; read through their passages quoted in the task's *Decisions in play* only. D-324: its binding paragraph, *Verification*, *Rationale* and *Rejected* read (a second „Zakończ” acts and leaves the question standing — what the fix of finding 2 keeps). D-40, D-509, D-501, D-515, D-178 read whole; D-334 searched for the role of the text of „Teraz”; D-337 its binding sentences.
- The rule "Section headings, group headings and cards" and "Focus does not fall to the page": read (inside the styleguide, whole).
- `ustalenia_makiet_interfejsu_loop2.md`: not read; `przejscie.html` read whole.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: read whole.

## Searches not found or unclear

- Unclear: To do 6 gives the plaques „po prawej stronie wiersza reguły” and „w dzisiejszej części wiersza z jego danymi (`rule-list-meta`)”, which today's program puts under the action where the row is narrow; the two halves part there (row 21, defect 1).
- Unclear: the mock-up's computer view draws the panes of the phone („Kronika”, „Plecak”) under the program — read as an artifact of the mock-up, not a part to compare.
- Not found: a decision or a passage giving the frame of the phone's bar of tabs (Slice 22 drew one) — none; removed (row 24).
