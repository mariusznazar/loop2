# Handoff — executor of slice 13

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is a291bbde3ccd0d69ff708a161066726c0ed761f7. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- D-425 — `foundations/decisions.md:865-883`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts
- `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab
- `guidelines/styleguide-browser-view.md:1864-1947` The window of a rule and of a rule group, its place and look
- `guidelines/styleguide-browser-view.md:2041-2050` Hints of the tutorial, the frame and its „✕”
- `src/browser/program-panel.css:499-572` the controls of the list
- `src/browser/program-panel.css:574-750` the window
- `src/browser/program-panel.css:908-1080` the phone layout
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-13-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-13/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 13 — the buttons of a sign, the „Usuń” of a rule row and the headings of the pick

- **Goal:** In the editor and in the window of a rule and of a rule group, every button of a sign alone
  — „↑”, „↓”, „✕” of the rule rows and group headers, of the window, and „↑”, „↓” of „Planu wyprawy” —
  is a square of 32 × 32 px (48 × 48 px on the phone), by the variant of Slice 4; the „✕” of a hint is
  the „✕” of a block over the screen (40 px, no frame, no side padding); „Usuń” of a rule row is a
  small button 32 px high, no longer stretched to the height of what stands beside it, and „Usuń” and
  „Usuń z regułami” at the bottom of the window are small; the headings of the sections of the pick
  stand as group headings. Slice 11 left „↑”, „↓”, „✕” of the rows and headers as they were and the
  „Usuń” of a row stretched to 40 px for this slice. The controls of the field „Warunek”, the „↑”
  and „↓” of an open condition among them, are Slice 23's. A pick cell with 7 px and 10 px and a
  radius of 6 px and a number field with 6 px and 10 px and no height of its own stand in the shared
  styles already; the walk checks them. No role and no behaviour changes. Where a test asserts the
  old classes or text, its case changes with it. Walk the rows and headers of a program, „Plan
  wyprawy”, the window of a rule and of a group and a hint in both layouts. The line ranges of *Read*
  are those of the files at 38e4d291 and are read as they stand, with no shift; the lines of a file
  Slice 12 or Slice 22 changed are found by their names.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/rule-window.tsx` ·
  `src/browser/view/trip-plan.tsx` · `src/browser/view/rule-pick.tsx` ·
  `src/browser/view/controls/react-hint.tsx` · `src/browser/program-panel.css`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:48-54` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:1864-1947` The window of a rule and of a rule group, its place and look ·
  `guidelines/styleguide-browser-view.md:2041-2050` Hints of the tutorial, the frame and its „✕” ·
  `src/browser/program-panel.css:492-565` the controls of the list ·
  `src/browser/program-panel.css:567-743` the window ·
  `src/browser/program-panel.css:901-1074` the phone layout ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/rule-panel-descriptions.test.mjs` · `npm test -- tests/view/hint-frame.test.mjs` ·
  `npm test -- tests/view/trip-plan.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Slice 12

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:48-54`

4. Tekst każdego ekranu stoi w nowych rozmiarach: treść 15 px, nagłówek sekcji 18 px, tytuł ekranu 24 px (definicja, „In scope” 1), napisy drobne 13 px i nazwy 17 px (makiety, `--fs-small` i `--fs-name`, `postac.html`, linia 14); w układzie telefonu te same rozmiary, także tytuł ekranu 24 px (Q2); makiety ekranu wyprawy i samouczka ustawiają tytułowi 22 px także na komputerze (`przejscie.html` i `samouczek.html`, linia 14, `--fs-title:22px`), ale żaden ich element tej wartości nie używa, więc tytuł ekranu ma 24 px wszędzie, jak mówi „In scope” 1 zatwierdzonej definicji („tytuł ekranu 24 px”, bez podziału na ekrany). Wysokości wspólnych kontrolek i boczny odstęp tekstu przycisku od jego ramki (Q7, pytania 1–4, drogi a; źródło każdej wartości w pliku tokenów — plik makiety i linia, jak w pozycji 1):
   - na komputerze każda wspólna kontrolka ma wysokość i odstępy, które rysuje makieta miejsca, w którym stoi (pytanie 1): zwykły przycisk 40 px (`postac.html`, linia 14), także „Gotowe” edycji reguły, „Pauza” i „Restart”, z bocznym odstępem 16 px na ekranach Siedziba, Postać i Mapy (`postac.html`, linia 50; `mapy.html`, linia 46; `siedziba.html`, linia 82) i 14 px na ekranie wyprawy, w jego kolumnie programu i w Wiedzy (`przejscie.html` i `samouczek.html`, linia 42; `program.html`, linia 41; `wiedza.html`, linia 45); mały przycisk 32 px z tekstem 13 px i bocznym odstępem 10 px (`program.html`, linia 46) — tylko w kolumnie programu ekranu wyprawy i w edycji reguły, także przycisk główny i akcja sekcji tam (`program.html`, linie 229–283; `przejscie.html`, linie 229 i 239; `samouczek.html`, linie 269 i 271); przycisk z samym znakiem jako kwadrat 32 × 32 px (`program.html`, linia 47); zakładki 52 px na ekranach Mapy, Postać i Wiedza (`mapy.html`, linia 61; `postac.html`, linia 123; `wiedza.html`, linia 40) i 46 px na ekranie wyprawy (`przejscie.html` i `samouczek.html`, linia 122); przyciski tempa 36 px z tekstem 13 px (`przejscie.html` i `samouczek.html`, linia 62); przełącznik ustawienia 32 px z tekstem 13 px (`program.html`, linia 141); przełącznik „wszystkie / którykolwiek” jako zaokrąglona pigułka z tekstem 12 px i odstępem 3 px nad i pod tekstem i 10 px z boków (`program.html`, linie 103–104); filtry kroniki jako zaokrąglone pigułki z tekstem 12 px i odstępem 2 px nad i pod tekstem (`przejscie.html`, linie 130–132); wiersz warunku w edycji reguły z odstępem 6 px nad i pod tekstem i 8 px z boków (`program.html`, linia 107); komórka wyboru z odstępem 7 px nad i pod i 10 px z boków w edycji reguły (`program.html`, linia 120) i 8 px i 12 px w wyborze wyposażenia na Postaci (`postac.html`, linia 81); odnośnik „← Siedziba” 36 px (`postac.html`, linia 40); lista wyboru w kolumnie programu 36 px (`program.html`, linia 50; `przejscie.html` i `samouczek.html`, linia 99), a wyszukiwarka i lista „Program” strony mapy 40 px (`mapy.html`, linie 57 i 122); pole liczby z odstępem 6 px nad i pod tekstem i 10 px z boków, bez własnej wysokości (`program.html`, linia 125); wiersze programu rosną dziś z około 20 px do 32 px;
   - miejsce, którego makiety nie rysują, bierze rozmiary miejsca, do którego należy (pytanie 2): edytor programu na ekranie Programy, z sekcją „Plan wyprawy” — jak kolumna programu ekranu wyprawy (mały przycisk, lista wyboru 36 px); karta logowania, lista kont i ekrany oczekiwania („Sprawdzanie logowania…”, „Potwierdzanie adresu…”, ostrzeżenie ze „Spróbuj ponownie”, obecna D-262) — jak ekrany Siedziba, Postać, Mapy i Wiedza: pola 40 px, zakładki karty logowania 52 px, boczny odstęp przycisku 16 px; promień i cień okna końca wyprawy i menu „Konto” — pozycje 1 i 3;
   - na telefonie każda kontrolka, którą makiety rysują niżej niż 48 px, ma 48 px wysokości, jak mówią ustalenia makiet („na telefonie te same rozmiary, kontrolki 48 px wysokości”) — mały przycisk, kwadrat ze znakiem (48 × 48 px), przełącznik ustawienia, przyciski tempa (makiety: 44 px; `program.html`, linie 48 i 146; `przejscie.html` i `samouczek.html`, linie 48 i 65), zakładki ekranu wyprawy (46 px), lista wyboru w kolumnie programu (36 px), przełącznik „wszystkie / którykolwiek” i filtry kroniki, które z małych pigułek stają się na telefonie przyciskami 48 px, wiersz warunku i komórka wyboru bez opisu (pytanie 3) — różnice od makiet uzgodnione z Mariuszem; mały przycisk ma na telefonie wysokość zwykłego i różni się od niego tekstem i odstępami;
   - przycisk ze znakiem, którego makiety nie rysują, bierze rozmiar narysowanego przycisku ze znakiem z tego samego rodzaju miejsca (pytanie 4): w kolumnie programu, w edytorze na ekranie Programy, także „↑” i „↓” pozycji „Planu wyprawy” (`src/browser/view/trip-plan.tsx`), i w oknie reguły i oknie grupy — „↑”, „↓” i „✕” wiersza reguły i nagłówka grupy do zadania 5 (`src/browser/view/rule-list.tsx`), „↑”, „↓” i „✕” „Zamknij okno” okna (`src/browser/view/rule-window.tsx`), „↑” i „↓” otwartego warunku (`src/browser/view/condition-field.tsx`) — kwadrat 32 × 32 px, jak „⋯” (`program.html`, linie 47 i 236); w blokach nad ekranem — „✕” okna końca wyprawy (`src/browser/view/end-window.tsx`) i „✕” ramki podpowiedzi (`src/browser/view/controls/react-hint.tsx`) — jak „✕” okienka szczegółów przedmiotu: wysokość zwykłego przycisku, 40 px, bez ramki i bez bocznego odstępu (`siedziba.html`, linie 83 i 315). Do zadania 5 nagłówek grupy niesie w rzędzie cztery kwadraty 32 px (zwijak, „↑”, „↓”, „✕”), a wiersz reguły dwa kwadraty i „Usuń” jako mały przycisk;
   - rozmiary wierszy, kafelków i miejsc ekranów (wiersz reguły i nagłówek grupy, wiersz drzewa, kafelek mapy, miejsce wyposażenia i skrzynki) zostają zadaniom 2–7, które przebudowują ich układ (pozycja 14); rosną tylko o kontrolki, które w nich stoją; kontrolki, których dziś w grze nie ma (zakładki wyboru warunku, kroki edycji reguły, „♥ Wskrzeszenia”, kółka map, strzałki pasa krainy, „⋯” nagłówka ekranu wyprawy na telefonie), przychodzą z zadaniami, które je stawiają.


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
