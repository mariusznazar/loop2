# Handoff — executor of slice 11

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 21a1a0bc2e60ef81266c42beed9a5f7c4f832f81. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- Foundation entries row 12: D-500 — `foundations/decisions.md:5612-5628`
- Foundation entries row 14: action of a section — `foundations/glossary.md:362-367`
- D-296 — `foundations/decisions.md:10666-10704`
- D-294 — `foundations/decisions.md:10618-10645`
- D-288 — `foundations/decisions.md:10378-10568`
- D-425 — `foundations/decisions.md:865-883`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:799-911` Scrolling; touch; both layouts
- `guidelines/styleguide-browser-view.md:1732-1863` Program editor
- `tests/view/rule-editor.test.mjs:360-480` the header of a group
- `tests/view/rule-editor.test.mjs:760-800` folding
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-11-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-11/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

---

## Your section of the plan (`docs/task-cycles/wyglad-wspolny/plan.md`)

### Slice 11 — the program editor: rule groups and the levels of its buttons

- **Goal:** In the program editor (on Programy and on the screen of a map run) „+ reguła” and „+ dodaj
  grupę” are actions of a section and „Zapisz w programie” is the main button; the program's title and
  the copy's heading are 24 px; the editor's blocks take the cards of the place of a map run (16 px and
  16 px, 12 px and 10 px on the phone) and its controls the dense sizes of Slice 4 (small buttons,
  select list 36 px, side padding 14 px). A rule group folds by the collapser of Slice 5, which stands
  first in its header, before the handle, in both layouts; only it folds the group — a click elsewhere
  on the header opens what it opens today — its own field of 48 × 48 px holds its touch target on the
  phone, and the whole header keeps `highlight` under the pointer; no „▸” or „▾” stays. Written first:
  the cases in `tests/view/rule-editor.test.mjs`, whose quotations of D-44 and D-298 follow the
  changed entries. Walk Programy and a map run's program in both layouts, a group folded and open.
  Added by the orchestrator, from slice 5: the comment at `src/browser/program-panel.css:622` still
  says the switch „Opisy” is a shared button selected in its group while on; and a collapser on a
  screen is `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`
  that carries the click, the group header asking `ownTouchField` and no `collapser-row`.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/program-panel.tsx` ·
  `src/browser/program-panel.css` · `tests/view/rule-editor.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-50` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:58-58` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 5, 6, 12 and 14 · `foundations/decisions.md:10671-10709` D-296 ·
  `foundations/decisions.md:10623-10650` D-294 · `foundations/decisions.md:10383-10573` D-288 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1492-1617` Program editor ·
  `tests/view/rule-editor.test.mjs:360-480` the header of a group ·
  `tests/view/rule-editor.test.mjs:760-800` folding ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/group-arrows.test.mjs` · `npm test -- tests/view/hints-program-panel.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Foundation entries, rows 6 and 12

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:49-50`

   - na komputerze każda wspólna kontrolka ma wysokość i odstępy, które rysuje makieta miejsca, w którym stoi (pytanie 1): zwykły przycisk 40 px (`postac.html`, linia 14), także „Gotowe” edycji reguły, „Pauza” i „Restart”, z bocznym odstępem 16 px na ekranach Siedziba, Postać i Mapy (`postac.html`, linia 50; `mapy.html`, linia 46; `siedziba.html`, linia 82) i 14 px na ekranie wyprawy, w jego kolumnie programu i w Wiedzy (`przejscie.html` i `samouczek.html`, linia 42; `program.html`, linia 41; `wiedza.html`, linia 45); mały przycisk 32 px z tekstem 13 px i bocznym odstępem 10 px (`program.html`, linia 46) — tylko w kolumnie programu ekranu wyprawy i w edycji reguły, także przycisk główny i akcja sekcji tam (`program.html`, linie 229–283; `przejscie.html`, linie 229 i 239; `samouczek.html`, linie 269 i 271); przycisk z samym znakiem jako kwadrat 32 × 32 px (`program.html`, linia 47); zakładki 52 px na ekranach Mapy, Postać i Wiedza (`mapy.html`, linia 61; `postac.html`, linia 123; `wiedza.html`, linia 40) i 46 px na ekranie wyprawy (`przejscie.html` i `samouczek.html`, linia 122); przyciski tempa 36 px z tekstem 13 px (`przejscie.html` i `samouczek.html`, linia 62); przełącznik ustawienia 32 px z tekstem 13 px (`program.html`, linia 141); przełącznik „wszystkie / którykolwiek” jako zaokrąglona pigułka z tekstem 12 px i odstępem 3 px nad i pod tekstem i 10 px z boków (`program.html`, linie 103–104); filtry kroniki jako zaokrąglone pigułki z tekstem 12 px i odstępem 2 px nad i pod tekstem (`przejscie.html`, linie 130–132); wiersz warunku w edycji reguły z odstępem 6 px nad i pod tekstem i 8 px z boków (`program.html`, linia 107); komórka wyboru z odstępem 7 px nad i pod i 10 px z boków w edycji reguły (`program.html`, linia 120) i 8 px i 12 px w wyborze wyposażenia na Postaci (`postac.html`, linia 81); odnośnik „← Siedziba” 36 px (`postac.html`, linia 40); lista wyboru w kolumnie programu 36 px (`program.html`, linia 50; `przejscie.html` i `samouczek.html`, linia 99), a wyszukiwarka i lista „Program” strony mapy 40 px (`mapy.html`, linie 57 i 122); pole liczby z odstępem 6 px nad i pod tekstem i 10 px z boków, bez własnej wysokości (`program.html`, linia 125); wiersze programu rosną dziś z około 20 px do 32 px;
   - miejsce, którego makiety nie rysują, bierze rozmiary miejsca, do którego należy (pytanie 2): edytor programu na ekranie Programy, z sekcją „Plan wyprawy” — jak kolumna programu ekranu wyprawy (mały przycisk, lista wyboru 36 px); karta logowania, lista kont i ekrany oczekiwania („Sprawdzanie logowania…”, „Potwierdzanie adresu…”, ostrzeżenie ze „Spróbuj ponownie”, obecna D-262) — jak ekrany Siedziba, Postać, Mapy i Wiedza: pola 40 px, zakładki karty logowania 52 px, boczny odstęp przycisku 16 px; promień i cień okna końca wyprawy i menu „Konto” — pozycje 1 i 3;
#### `docs/task-cycles/wyglad-wspolny/task.md:58-58`

7. Przyciski, które stoją dziś, biorą poziom, który daje im D-274 (rzutowane): przyciskiem głównym są przycisk wysyłający każdy formularz (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów gry), „Pauza” albo „Wznów” w nagłówku ekranu wyprawy, „Zapisz w programie” i „Wybierz mapę →” na ekranie Postać (dziś odnośnik, `src/browser/view/character-screen.tsx`); „Wejdź” przy każdej postaci w sekcji „Kto idzie” karty mapy, którego rzutowana D-274 nie wymienia, a który zadanie 3 zastępuje jednym „Wejdź jako {imię} →”, jest do tego czasu przyciskiem głównym, wypełnionym `accent`, przy każdej postaci, jak mówi obecna D-274 (Q5); akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ dodaj grupę”, „Oceń na 12 ziarnach” i „Puść w pętlę”, także jako „Puść mimo to” (D-243); każdy inny przycisk zostaje zwykły albo w swoim rodzaju z D-44.
#### `docs/task-cycles/wyglad-wspolny/task.md:61-62`

10. Zwijak — rodzaj wspólnego przycisku (rzutowana decyzja „What folds and unfolds a part of a screen of the browser view?”): kwadrat 32 px na komputerze i 40 px na telefonie (ustalenia makiet: „kwadratowy przycisk 32 px (40 px na telefonie)”), z ramką w `control-border`, na początku wiersza, z grubym szewronem w prawo, gdy to, co zwija, jest zwinięte, i obróconym o ćwierć obrotu w dół, gdy stoi otwarte; cały wiersz zwijaka bierze `highlight` pod kursorem i zwija albo rozwija na kliknięcie albo dotknięcie, klawiatura zatrzymuje się tylko na zwijaku, który mówi `aria-expanded`, czy to, co zwija, stoi otwarte, a cel dotyku trzyma wiersz (D-396). W nagłówku grupy reguł zwijak stoi pierwszy, przed uchwytem, w obu układach, a jego cel dotyku to jego własne pole 48 × 48 px wokół kwadratu, bo kliknięcie w inne miejsce tego nagłówka nie zwija (pozycja 11); cały nagłówek grupy bierze `highlight` pod kursorem, jak dziś.
11. Zwijak stoi w miejscu każdego dzisiejszego zwijania: wiersze drzew na ekranie Postać i w Wiedzy, nagłówek grupy reguł (gdzie zwija tylko zwijak, a kliknięcie w inne miejsce nagłówka robi to, co dziś), sekcja „Plan wyprawy” na ekranie Programy (D-180), zwinięta lista rozwiązanych map w katalogu ekranu Mapy i sekcja „Autorzy grafiki” na karcie logowania i w Siedzibie (D-27, dziś `<details>`); „zmień ▾” i inne wybory, które otwierają swoje pozycje, zachowują swój znak. Wiersz „{n} rozwiązane” to lista, nie sekcja: ma zwijak i swój tekst, bez belki i bez nagłówka sekcji. Wiersz „Autorzy grafiki” to podpis wiersza zwijaka, a sekcją jest to, co zwijak rozwija: zwijak, za nim „Autorzy grafiki” w `text-secondary`, 13 px, bez belki i bez karty, jak odnośnik na dole Siedziby w makiecie (`siedziba.html`, linie 126–127 i 277) (Q8, pytanie 3, droga b).

## Choices of the plan

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „styleguide by ranges”: each slice reads the rules of the styleguide it needs by ranges of lines, found by their headings where an earlier slice moved them; the styleguide whole with `guidelines/testing.md` passes the limit of one agent before any code | the whole styleguide in each slice | a rule outside the ranges is missed until the review of the whole change |
| „quoted passages”: the writer of the foundation step keeps word for word each passage a test quotes whose meaning does not change, and adds new meaning as new sentences | rewording entries freely | many test files carry broken quotations that slices must move |
| The text sizes keep today's token names and take new values (label and detail 13, body 15, heading, map title and game title 17, map card title 24), with new `--font-size-section` 18 and `--font-size-title` 24 | five new tokens by the names of the mockups, renaming every stylesheet | two tokens of equal value stay; a later rename is mechanical |
| Sizes by place are variants and classes of the shared controls whose rules stand in `src/browser/styles.css` | custom properties set by each screen's stylesheet; sizes written per screen on the controls | a place missing its class keeps 40 px; adding it is one line |
| The main button under the pointer underlines its text, pressed it also draws a frame inside the fill in `on-accent` (To do 6, agent's choice, to be named in the request) | `text-strong` as a fill or a frame, a role outside its meaning | a change of one style rule |
| An unchosen tab's text stands in `text-secondary`, as the *Rationale* of the projected D-276 says | `text-label`, which D-40 no longer gives to names of sections | a change of one style rule |
| The chevron of the collapser is an SVG drawn by the shared control in the colour of its text | an icon file in `assets/icons/` (a trust boundary, with a credit) | redrawing in one component |
| The switch of a setting and the bar of tabs are new controls in files of their own | kinds of `ReactButton` | a move of code inside `controls/` |
| The list of credits stays in the document, hidden while folded | the list drawn only while open, which empties the static markup the invariant icon-credits reads | one condition in one component |
| The heading of a form on the login card and the name of a map on its card are titles at 24 px; the card heading has no belt | section headings with a belt, outside the closed list of To do 5 | a class on two headings |
| „Zabierz”, „Wynieś”, the headings of the tiers on Postać and of the sections of a pick are group headings; „sprawdzane od góry” stays a note | section headings with a belt, a new use of `accent` | a class per heading |
| The styleguide is written first (Slices 1 and 2), so each code slice reads the rules it follows | each code slice writing its own rules, many slices changing one large document | a rule that the code proves wrong is corrected by the slice that finds it, with a reviewer's note |
| Quotations of D-44 in test files no slice changes, and the walk of every screen, are a last slice | spreading them over unrelated slices | a slice more |
