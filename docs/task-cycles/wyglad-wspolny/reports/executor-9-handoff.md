# Handoff — executor of slice 9

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is e55fbca41878a0a251ec808eb82a71525ec0538d. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- Foundation entries row 12: D-500 — `foundations/decisions.md:5612-5628`
- Foundation entries row 14: action of a section — `foundations/glossary.md:362-367`
- content-identifiers — `foundations/invariants.md:236-247`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:799-911` Scrolling; touch; both layouts
- `guidelines/styleguide-browser-view.md:1244-1443` The screen Mapy
- `tests/view/maps-screen.test.mjs:200-290` the catalog's fold
- `tests/view/maps-screen.test.mjs:1260-1360` the buttons at a character
- `tests/view/maps-screen.test.mjs:1560-1590` „Wejdź” of the kind main
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-9-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-9/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 9 — the screen Mapy

- **Goal:** Mapy stands in the new look: the name of the map on its card 24 px; the region headers,
  the names of the parts of the map card („Żąda”, „Teren”, „Czyha”, „Leży tu”, „Odbiera”) and „Kto
  idzie” as section headings (18 px, `text-strong`, a belt in `accent`) by the shared class Slice 7
  made, with no card inside the card (a part on `panel` gets the heading alone), and the sections that
  stand outside a block as cards; „{n} rozwiązane” folds by the collapser of Slice 5 with its text and
  no belt and no section heading, the whole row on `highlight` and folding on a click; „Wejdź” at each
  character stays the main button; „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to”,
  are actions of a section; „Wejdź — wybierz postać” stays plain; the search field and the list
  „Program” are 40 px; the side padding of buttons 16 px. Written first: the cases in
  `tests/view/maps-screen.test.mjs` and `tests/view/map-catalog.test.mjs`, whose quotations of D-44
  and D-274 follow the changed entries. Walk Mapy in both layouts, a map picked, with a map solved.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/map-card.tsx` ·
  `src/browser/view/map-catalog.tsx` · `src/browser/maps-screen.css` ·
  `tests/view/maps-screen.test.mjs` · `tests/view/map-catalog.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:56-58` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 5, 6, 12 and 14 ·
  `foundations/invariants.md:236-247` content-identifiers ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1013-1207` The screen Mapy ·
  `tests/view/maps-screen.test.mjs:200-290` the catalog's fold ·
  `tests/view/maps-screen.test.mjs:1260-1360` the buttons at a character ·
  `tests/view/maps-screen.test.mjs:1560-1590` „Wejdź” of the kind main ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/view/hints-maps-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:56-58`

5. Nagłówek każdej sekcji każdego ekranu stoi w rozmiarze nagłówka sekcji, w `text-strong`, z belką w `accent` po lewej (rzutowana decyzja o akcencie: „at the left of a section heading”), a sekcje stoją jako karty z nagłówkami na `panel` (definicja, „In scope” 1: „karty sekcji z nagłówkami”), jak karta `.card` makiet (pozycja 1). Nagłówkami sekcji są: dziewięć nagłówków, które wytyczne stylu nazywają nazwami sekcji (pozycja 16), nazwy sekcji okna końca wyprawy i „Plan wyprawy” (D-180 nazywa go sekcją), a gdy przyjdą z zadaniami 3 i 5 — „Wyślij na wyprawę” i „Program”, które makiety rysują jako nagłówek sekcji (`mapy.html`, linia 322; `program.html`, linia 280; `przejscie.html`, linia 229; `samouczek.html`, linia 269). Licznik obok nagłówka sekcji („{n} poznanych rzeczy” przy „Zrozumienie”) zostaje w `text-secondary`. Nagłówki „Cel”, „Teren”, „Co tu jest” i „Odbiera” strony mapy, którą stawia zadanie 3, też są nagłówkami sekcji, każdy w swojej karcie, choć `mapy.html` rysuje je małym szarym nagłówkiem 13 px wielkimi literami (linia 42) — różnica od makiety uzgodniona z Mariuszem (Q8, pytanie 2, droga a). Nagłówki grup wewnątrz sekcji — w Wiedzy „Czynności · 18”, „Przedmioty · {n}”, „Stworzenia · {n}” i „od poziomu {n}” — i napis „Koniec przejścia” nad tytułem okna końca wyprawy stoją w `text-strong` w rozmiarze treści 15 px, bez belki i bez karty, a ich licznik („· 18”) w `text-secondary` (Q8, pytanie 1, droga a). Wiersz „Autorzy grafiki” nie jest nagłówkiem sekcji — pozycja 11 (Q8, pytanie 3, droga b). Kartą jest każda sekcja dzisiejszych ekranów, także na ekranach, których makiety nie rysują (karta logowania, lista kont, okno końca wyprawy, Programy); sekcja, która leży już w bloku na `panel` — części karty mapy, „Kto idzie” pod kartą mapy, sekcje okna końca wyprawy — dostaje tylko nagłówek, bez karty w karcie; karty obramowują części ekranu, a nie przestawiają ich, więc pozycja 14 zostaje (Q8, pytanie 4, droga a). Sekcja „Plan wyprawy” (D-180) ma na początku swojego wiersza zwijak (pozycja 10), a za nim belkę i nagłówek sekcji.
6. Wspólny przycisk ma trzy poziomy (D-274, D-44): główny — wypełniony `accent`, tekst w `on-accent`; akcja sekcji — tekst i ramka w `accent`, bez wypełnienia; zwykły i pozostałe rodzaje D-44; wyłączony przycisk główny i wyłączona akcja sekcji tracą akcent i wyglądają jak każdy wyłączony przycisk. Przycisk główny nie bierze pod kursorem tła `highlight`, które bierze każdy inny przycisk (reguła „States of shared controls”), bo jego tekst `on-accent` ma na `highlight` około 1,2:1; jego wygląd pod kursorem i wciśnięty wybiera agent w cyklu z ról tabeli Roles, bez nowej wartości koloru, z tekstem, który na swoim tle trzyma 4,5:1 (D-42), i nazywa go w prośbie o scalenie. Obwódka fokusu stoi 2 px od kontrolki (`--focus-offset`), więc bursztynu nie dotyka. Przycisk niszczący ma w spoczynku tekst i ramkę w `danger` (D-44, rzutowane), a „Restart” jest zwykłym przyciskiem (D-44, D-311, rzutowane).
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
