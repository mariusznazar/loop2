# Handoff — executor of slice 3

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 900a6535cd99f30777f264827ad273b477934de5. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 1: D-499 — `foundations/decisions.md:5593-5611`
- Foundation entries row 2: D-39 — `foundations/decisions.md:5084-5112`
- Foundation entries row 3: D-40 — `foundations/decisions.md:5113-5135`
- Foundation entries row 4: D-42 — `foundations/decisions.md:5151-5169`
- Foundation entries row 9: D-279 — `foundations/decisions.md:5556-5571`
- Foundation entries row 23: design-token-contrast — `foundations/invariants.md:498-507`
- D-43 — `foundations/decisions.md:5170-5184`
- D-45 — `foundations/decisions.md:5210-5224`
- D-48 — `foundations/decisions.md:5255-5269`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- design-token-sources — `foundations/invariants.md:508-517`
- application-build-kitchen-sink — `foundations/invariants.md:518-527`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:12-100` Roles; Each role in its meaning; Every background with its text
- `guidelines/styleguide-browser-view.md:162-261` Visible focus; Contrast of every pair
- `guidelines/styleguide-browser-view.md:597-723` Every value with its source; The kitchen-sink page
- `tests/view/shared-controls.test.mjs:2320-2418` the cases of the hint
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-3-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-3/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 3 — the palette „ognisko”, the new text sizes and the blocks over the screen

- **Goal:** `src/browser/tokens.css` holds the palette of To do 1 and 2 with the new roles `accent`
  and `on-accent`, each value with the source the task gives it, and the radii and the shadows of the
  blocks over the screen as To do 1 gives them for this slice (the hint 8 px, the window of a rule and
  of a group 10 px, the menu „Konto” 8 px; the end-of-run window is Slice 10's). The roles `hint` and
  `window-frame` are gone: the frame of a hint, the window of a rule and of a group and the open menu
  „Konto” stand on `panel` with their frame in `accent` and cast no shadow (To do 3). The text sizes
  keep their token names and take new values: `--font-size-label` 13px, `--font-size-detail` 13px,
  `--font-size-body` 15px, `--font-size-heading` 17px, `--font-size-map-title` 17px,
  `--font-size-map-card-title` 24px, `--font-size-game-title` 17px; new tokens
  `--font-size-section` 18px and `--font-size-title` 24px, which later slices apply to section
  headings and screen titles. The kitchen-sink page shows every role, `accent` and `on-accent` among
  them, with no `hint` and `window-frame`. The end-of-run window keeps its frame in `divider` until
  Slice 10. Written first: the pairs of the invariant of contrast in
  `tests/invariants/test_design_token_contrast.py` as Foundation entries, row 23 gives them, the case
  of the hint in `tests/view/shared-controls.test.mjs` and the case of the window's frame in
  `tests/view/rule-window.test.mjs`, whose quotations of D-40 follow the changed entry. Walk in the
  running game, in both layouts (computer 1280 × 720, phone 360 px with touch): the colours and the
  text sizes of every screen, a hint, the window of a rule and the open menu „Konto”.
- **Change:** `src/browser/tokens.css` · `src/browser/styles.css` · `src/browser/program-panel.css` ·
  `src/browser/kitchen-sink/role-samples.tsx` · `tests/invariants/test_design_token_contrast.py` ·
  `tests/view/shared-controls.test.mjs` · `tests/view/rule-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:28-47` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:86-86` Questions to settle, Q1 ·
  `docs/task-cycles/wyglad-wspolny/task.md:177-180` Questions carried to cycle ·
  Foundation entries, rows 1-4, 9 and 23 · `foundations/decisions.md:5165-5179` D-43 ·
  `foundations/decisions.md:5205-5219` D-45 · `foundations/decisions.md:5250-5264` D-48 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-92` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:154-242` Visible focus; Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:504-617` Every value with its source; The kitchen-sink page ·
  `tests/view/shared-controls.test.mjs:2320-2418` the cases of the hint ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/invariants/test_design_token_contrast.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the changed files ·
  ruff check and ruff format check of the changed Python file with `.runs/quality-venv` where it exists ·
  `python -B .the-way/elements/common/foundation_check.py` (reports only quotations in files of later slices)
- **Depends on:** Foundation entries, rows 3, 4 and 23

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:28-47`

1. Plik tokenów `src/browser/tokens.css` niesie paletę „ognisko”, z nowymi rolami `accent` (bursztyn) i `on-accent` (ciemny tekst na bursztynie), i rozmiary makiet. Źródło każdej wartości podanej niżej z makiety i linii to „wybór Mariusza z przeglądu makiet z 2026-12-11, plik makiety i linia” (Q1, część 2); cykl bierze wartość i jej adres z tej pozycji, nie z makiety. Wartości ról, z makiety i linii, z której się je odczytuje (makiety w folderze `makiety_interfejsu`, obok ustaleń makiet):
   - tła: `page` #12100e (`--page`), `panel` #1c1814 (`--panel`), `highlight` #29221c (`--panel2`, zaznaczony wiersz i wiersz pod kursorem) — `postac.html`, linia 11; `rule-winning` #16271f (`--rule-win`) i `rule-running` #14232c (`--rule-run`) — `program.html`, linia 13;
   - linie i ramki: `divider` #30281f (`--line`) — `postac.html`, linia 11; `control-border` — pozycja 2; `selected` #fbf4ea — `--strong` w miejscach, gdzie makiety rysują wybrane: wybrany przycisk tempa (`przejscie.html`, linia 64, `.seg button.on`), wybrany kafelek postaci (`mapy.html`, linia 115, `.whoc.sel`), wybrane miejsce wyposażenia (`postac.html`, linia 74, `.slot.sel`); `condition-unmet` #5e5348 — `--disabled` jako pasek reguły, której warunek nie jest spełniony (`program.html`, linia 65, `.rulex`);
   - tekst: `text-strong` #fbf4ea (`--strong`), `text` #e7dccd, `text-secondary` #b8a996 (`--text2`), `text-label` #a3917c (`--label`), `text-disabled` #5e5348 (`--disabled`) — `postac.html`, linia 12;
   - nowe role: `accent` #e8a838 i `on-accent` #1a1208 (`--btn-fg`) — `postac.html`, linia 13;
   - kolory sygnałowe `positive` #00bc7d, `warning` #fe9a00, `danger` #ff6467, `discovery` #ffd230 i `player-change` #c4b4ff (`--player`) — `przejscie.html`, linia 12 — oraz `satiety-fill` #ff8904 (`--satiety`) i `chill-zone` #00a6f4 (`--run`) — `przejscie.html`, linia 13 — i `safe-zone` #9f9fa9 (środek paska temperatury, `przejscie.html`, linia 206) zostają przy dzisiejszych wartościach, które makiety powtarzają; `warming-frame` zostaje przy #ffd230;
   - rysunek mapy (`przejscie.html`, linia 221, funkcja `hexes`): `tile-hidden` #1c1814 (kafelek nieznany), `tile-edge` #30281f (krawędź kafelka), `character` #ffd230 (obrys kafelka postaci); `tile-revealed` — pozycja 2;
   - `focus` #fbf4ea i `link-highlight` #fbf4ea (ciepła biel tytułów, `--strong`, `postac.html`, linia 12) oraz `scale-marker` #12100e (tło strony, `--page`, `postac.html`, linia 11) — trzy role, których żadna makieta nie rysuje; każda bierze nowy kolor tej roli, której kolor ma dziś (`text-strong` i `page`); źródło w pliku tokenów: „wybór Mariusza z datą przyjęcia i nazwą dokumentu zadania” (Q1, część 3);
   - rozmiary (`postac.html`, linie 14–15): tekst drobny 13 px (`--fs-small`), treść 15 px (`--fs-body`), nagłówek sekcji 18 px (`--fs-section`), tytuł ekranu 24 px (`--fs-title`), nazwa 17 px (`--fs-name`), przycisk 40 px wysokości na komputerze (`--btn-h`); promień karty 4 px (`postac.html`, linia 43, `.card`), promień przycisku 6 px (linia 50, `.btn`), belka nagłówka sekcji 4 px (linia 46, `.h-sec::before`);
   - karta sekcji (`postac.html`, linia 43, `.card`): tło `panel`, ramka 1 px w `divider` (`--line`), promień 4 px; odstęp treści od brzegu karty (`--pad`) i odstęp między kartami (`--gap`, użyty między kartami w `postac.html`, linie 115–116, `.grid13` i `.grid14`) zależą od miejsca, jak w makietach: na ekranach Siedziba, Postać, Mapy i Wiedza 20 px i 16 px na komputerze, 14 px i 12 px na telefonie (`postac.html`, linie 14–15; tak samo `mapy.html` i `wiedza.html`, linie 12–13, i `siedziba.html`, linie 22 i 24), a na ekranie wyprawy, w jego kolumnie programu i w samouczku 16 px i 16 px na komputerze, 12 px i 10 px na telefonie (`przejscie.html`, `program.html` i `samouczek.html`, linie 14–15; karta w liniach 36, 35 i 36); miejsce, którego makiety nie rysują, bierze odstępy miejsca, do którego należy (Q7, pytanie 2, droga a): edytor programu na ekranie Programy, z sekcją „Plan wyprawy”, i okno końca wyprawy — jak ekran wyprawy i jego kolumna programu, a karta logowania, lista kont i ekrany oczekiwania — jak ekrany Siedziba, Postać, Mapy i Wiedza; długość, która nie jest stopniem dzisiejszej skali odstępów, jest własnością nazwaną po tym, do czego służy (D-48), a nie nowym stopniem skali;
   - bloki, które leżą nad ekranem (pozycja 3): ramka podpowiedzi samouczka ma promień 8 px (`postac.html`, linia 142, `.pop`; tak samo `mapy.html`, linia 176, `siedziba.html`, linia 193, i `samouczek.html`, linia 169), a poza krokiem samouczka, który przyciemnia ekran — dziś każda ramka podpowiedzi — nie rzuca cienia. Makiety rysują jej cień `0 8px 24px rgba(0,0,0,.5)` tylko w kroku, który przyciemnia resztę ekranu (`postac.html`, linie 140–142, `.spot` i `.pop`; tak samo `mapy.html`, linie 174–176, `siedziba.html`, linie 191–193, i `samouczek.html`, linie 167–169), gdzie rzutowana D-42 progu nie trzyma („What lies dimmed under a step or a window of the tutorial (D-482) keeps no threshold of this decision while the step or the window stands”, definicja, linia 261); poza krokiem ten cień przyciemniłby tekst wokół ramki, który zostaje pod ręką, poniżej 4,5:1 — do około 20 px pod jej dolną krawędzią (przeliczone wzorem WCAG 2.2 z przybliżenia rozmycia, nie zmierzone); uzasadnienie rzutowanej D-40 mówi o podpowiedzi to samo: „outside a step that dims the screen it stands out by its frame alone” (definicja, linia 252). Cień ramki w kroku samouczka przychodzi z krokami w zadaniu 6 (Q10, część rozstrzygnięta bez pytania). Okno reguły i okno grupy mają promień 10 px (`program.html`, linia 83, `.ed`) i nie rzucają cienia (Q10, pytanie 2, droga a; pozycja 3). Okno końca wyprawy, którego makiety nie rysują, bierze promień 12 px i cień `0 12px 40px rgba(0,0,0,.6)` okna samouczka (`postac.html`, linia 151; tak samo `samouczek.html`, linia 178; Q7, pytanie 2, droga a). Rozwinięte menu „Konto”, którego makiety nie rysują, bierze promień 8 px okienka szczegółów przedmiotu (`siedziba.html`, linia 130; Q7, pytanie 2, droga a) i nie rzuca cienia (Q10, pytanie 1, droga a; pozycja 3). Źródło tych promieni i cienia w pliku tokenów to, jak każdej wartości tej pozycji, plik makiety i linia, z której się je odczytuje; miejsce, które je bierze, daje odpowiedź na Q7;
   - promień 6 px pola i komórki wyboru (`program.html`, linia 50, `.select`; linia 120, `.cellx`; linia 125, `.num .f`);
   - zwijak (`postac.html`, linie 104–106 i 312): szewron 16 × 16 px, rysowany kreską grubości 2,2 (`stroke-width="2.2"`, linia 312) z zaokrąglonymi końcami; obrót o ćwierć trwa 0,15 s (linia 105);
   - pasek zakładek przewijany w bok (`wiedza.html`, linie 47–52): zanik przy krawędzi szeroki na 44 px (linia 52).
2. Dwie wartości różnią się od makiet — różnice uzgodnione z Mariuszem (Q6) — bo wartość makiety nie trzyma progu 3:1 rzutowanej D-42 (definicja, „Inputs and constraints”: „Gra trzyma … progi kontrastu D-42”); każda to wartość o tym samym odcieniu i nasyceniu co wartość makiety, rozjaśniona tylko do progu, przeliczona wzorem WCAG 2.2:
   - `control-border` #7a6b58 zamiast `--border` #6e604f (`postac.html`, linia 11): wobec `page` 3,68:1, `panel` 3,42:1, `highlight` 3,04:1, `rule-winning` 3,03:1, `rule-running` 3,12:1 — wartość makiety ma 3,12:1, 2,90:1, 2,57:1, 2,57:1 i 2,64:1;
   - `tile-revealed` #716255 zamiast #4a4038 (`przejscie.html`, linia 221): wobec `tile-hidden` 3,01:1, a `character` ma na nim 4,05:1 — wartość makiety ma wobec `tile-hidden` 1,75:1.

   Źródło każdej z nich w pliku tokenów: próg D-42, który ją wyznaczył, i wartość makiety (plik i linia), którą zastępuje. Reguła „Every value with its source” nie ma dziś tego rodzaju źródła — jej pozycja „dla wartości zmienionej wobec loop — próg kontrastu z D-42, który ją wyznaczył” mówi o wartości gry loop, nie makiety — więc dostaje go w pozycji 16.
3. Role `hint` i `window-frame` znikają z pliku tokenów: ramka podpowiedzi samouczka (`src/browser/view/controls/react-hint.tsx`), okno reguły i okno grupy reguł (D-288) i rozwinięte menu „Konto”, które leży nad ekranem (`src/browser/styles.css`, `.account-menu-block`, `position: absolute`), stoją na `panel` z ramką w `accent` (D-40, rzutowane); tak samo okno końca wyprawy, które leży nad ekranem wyprawy (Q3). Rzutowana D-40 pozwala takiemu blokowi rzucać cień („Such a block may cast a shadow”), a rzutowana D-42 trzyma kryterium 1.4.3 WCAG 2.2 na każdym ekranie i robi wyjątek tylko dla tego, co leży przyciemnione pod krokiem albo oknem samouczka (definicja, linia 261), więc tekst, który zostaje pod ręką, trzyma 4,5:1 także pod cieniem bloku. Ramka podpowiedzi poza krokiem samouczka cienia nie rzuca (pozycja 1). Okno reguły i okno grupy nie rzucają cienia, choć makieta rysuje edycję reguły z cieniem (`program.html`, linia 83: „box-shadow:0 10px 30px rgba(0,0,0,.55)”) — różnica od makiety uzgodniona z Mariuszem (Q10, pytanie 2, droga a): do scalenia zadania 5, które stawia edycję w miejscu listy programu, okno leży nad wierszami programu, które zostają pod ręką (D-288 przy a2d43a64), więc cień makiety przyciemniłby ich tekst poniżej progu D-42 (`src/browser/program-panel.css`, komentarz nad regułami okna reguły: „it casts no shadow, since a shadow would darken the rows under its lower edge, which stay in reach, below the contrast their text keeps (D-42)”), a uzasadnienie rzutowanej D-40 odmawia cienia edycji reguły także potem („The shadow belongs to a block over the screen, since it covers what lies under it while it stands, and not to the editing of a rule, which lies over nothing”, definicja, linia 252). Okno końca wyprawy rzuca cień okna samouczka (pozycja 1; Q7, pytanie 2, droga a): stoi w miejscu ekranu wyprawy (rzutowana D-311), więc pod jego dolną krawędzią i po bokach nic nie zostaje pod ręką, a tekst paska menu nad nim, na `page`, trzyma 4,5:1 także przy brzegu cienia (najsłabszy `text-label` 4,60:1; przeliczone wzorem WCAG 2.2 z przybliżenia rozmycia, nie zmierzone — cykl sprawdza to w przeglądarce). Rozwinięte menu „Konto” nie rzuca cienia (Q10, pytanie 1, droga a): kliknięcie poza menu zamyka je i działa tam, gdzie padło (`src/browser/view/menu-bar.tsx`, obsługa kliknięcia poza menu), więc tekst pod jego cieniem zostałby pod ręką, a od ekranu odróżnia je bursztynowa ramka.
#### `docs/task-cycles/wyglad-wspolny/task.md:86-86`

  - Answer: Część 1 (cytat dokumentów): wartości, które podają makiety, także sześciu ról narysowanych jako stan (`selected`, `condition-unmet`, `character`, `tile-hidden`, `tile-revealed`, `tile-edge`), są wartościami nowego wyglądu. Część 2 (Mariusz, droga a): wartości z makiet wchodzą do pliku tokenów przez pozycję 1, która podaje każdą wartość z jej źródłem „wybór Mariusza z przeglądu makiet z 2026-12-11, plik makiety i linia”; zdanie „nigdy z pamięci ani z makiety” zostaje, bo wykonawca czyta wartość z dokumentu zadania, nie z makiety; lista rodzajów źródła reguły „Every value with its source” dostaje jedną pozycję. Część 3 (Mariusz, droga a): dokument podaje trzy wartości — `focus` i `link-highlight` #fbf4ea, `scale-marker` #12100e — każda to nowy kolor tej roli, której kolor ma dziś; źródło „wybór Mariusza z datą przyjęcia i nazwą dokumentu zadania”, jedna nowa pozycja listy rodzajów źródła; Mariusz przyjmuje je jako liczby i ogląda narysowane na zrzutach przy prośbie o scalenie.
#### `docs/task-cycles/wyglad-wspolny/task.md:177-180`

## Questions carried to cycle

- Czy „Wybierz mapę →” na ekranie Postać zostaje odnośnikiem do `#/mapy` w wyglądzie przycisku głównego, czy staje się wspólnym przyciskiem, który przenosi na Mapy (D-44: ekrany budują każdy przycisk ze wspólnych kontrolek; D-274: „Wybierz mapę →” jest przyciskiem głównym).
- Który dzisiejszy token rozmiaru tekstu (`--font-size-label` 11 px, `--font-size-detail` 12 px, `--font-size-body` 13 px, `--font-size-heading` 14 px, `--font-size-map-title` 15 px, `--font-size-map-card-title` 22 px, `--font-size-game-title` 16 px) przechodzi w który rozmiar makiet, a który znika.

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
