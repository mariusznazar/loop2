# Handoff — executor of slice 4

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 2a2a62da6b78ffbdaadbd7cf915e96e7fbf85563. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 3: D-40 — `foundations/decisions.md:5113-5135`
- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- Foundation entries row 7: D-276 — `foundations/decisions.md:5515-5536`
- Foundation entries row 8: D-277 — `foundations/decisions.md:5537-5555`
- Foundation entries row 9: D-279 — `foundations/decisions.md:5556-5571`
- Foundation entries row 14: action of a section — `foundations/glossary.md:362-367`
- D-395 — `foundations/decisions.md:4796-4810`
- D-265 — `foundations/decisions.md:4388-4435`
- D-47 — `foundations/decisions.md:5240-5254`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- design-token-sources — `foundations/invariants.md:508-517`
- application-build-kitchen-sink — `foundations/invariants.md:518-527`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:262-542` States of shared controls
- `guidelines/styleguide-browser-view.md:825-883` Everything is done by touch
- `guidelines/styleguide-browser-view.md:912-1068` Main button, secondary action and tab; A line at a text
- `tests/view/shared-controls.test.mjs:1-343` the kinds of the button
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-4-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-4/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 4 — the shared button: three levels, the tab, the line of the place and the variants of size

- **Goal:** The shared button and the shared fields look as To do 4 (their base size), 6, 7 (the
  looks only), 8 (the look of one tab), 9 and 13 give. In the computer layout a button and a field
  are 40 px high with a side padding of 16 px and a radius of 6 px (tokens with the sources of To do
  1 and 4); the phone layout keeps 48 px. The main button (a submit button and the kind `main`) is
  filled with `accent`, its text in `on-accent`; under the pointer its text is underlined and its fill
  stays, pressed it draws besides a frame inside the fill in the colour of its text, and the rule that
  clears the background under the pointer on a device that cannot hover leaves its fill. A new kind of
  the button, the action of a section (`action`), has its text and frame in `accent` with no fill. A
  disabled main button or action looks as every disabled button does. A destructive button has its
  text and its frame in `danger`. The chosen tab has its text in `text-strong` and its line in
  `accent`, an unchosen one its text in `text-secondary`; the item of the menu bar of the place the
  player is at has its line in `accent`; the bar of the picked program on Programy stands in `accent`.
  What a value chosen in a setting takes stays `selected`. The shared controls carry the variants of
  size that later slices set per place, with no screen changed yet: a small button (32 px, 13 px text,
  10 px sides), a side padding of 14 px and a select list 36 px for the dense places, a button of a
  sign alone as a 32 × 32 px square and as the „✕” of a block over the screen (40 px, no frame, no
  side padding), a pill (the shape and paddings of To do 4 for a combiner and for a filter), and the
  larger main button of 52 px with 17 px text, which a link may carry too with the classes of the
  button. The places are classes and props of the shared controls whose rules stand in
  `src/browser/styles.css` (the control knows no screen, D-395). The kitchen-sink page shows the new
  kinds and variants in their states (To do 15). Written first: the cases in
  `tests/view/shared-controls.test.mjs` of the levels, of the destructive frame, of the tab, of the
  disabled looks and of the variants, whose quotations of D-274 and D-44 in that file follow the
  changed entries. Walk in both layouts: the login card, the menu bar, Programy's
  list, a destructive button, a disabled main button.
  Added by the orchestrator, from slice 1: an item of the menu bar that does not mark the place
  stands in `text-secondary`, as an unchosen tab; the underline of the main button under the
  pointer goes, as the background `highlight` does, on a device that cannot hover.
- **Change:** `src/browser/view/controls/react-button.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/programs-screen.css` ·
  `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:48-53` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:55-60` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:64-64` To do ·
  Foundation entries, rows 3, 5-9 and 14 · `foundations/decisions.md:4796-4810` D-395 ·
  `foundations/decisions.md:4388-4435` D-265 · `foundations/decisions.md:5235-5249` D-47 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:712-765` Everything is done by touch ·
  `guidelines/styleguide-browser-view.md:794-887` Main button, secondary action and tab; A line at a text ·
  `tests/view/shared-controls.test.mjs:1-343` the kinds of the button · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the variants and levels it makes are what every later slice builds on
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/menu-bar.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 5-9

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:48-53`

4. Tekst każdego ekranu stoi w nowych rozmiarach: treść 15 px, nagłówek sekcji 18 px, tytuł ekranu 24 px (definicja, „In scope” 1), napisy drobne 13 px i nazwy 17 px (makiety, `--fs-small` i `--fs-name`, `postac.html`, linia 14); w układzie telefonu te same rozmiary, także tytuł ekranu 24 px (Q2); makiety ekranu wyprawy i samouczka ustawiają tytułowi 22 px także na komputerze (`przejscie.html` i `samouczek.html`, linia 14, `--fs-title:22px`), ale żaden ich element tej wartości nie używa, więc tytuł ekranu ma 24 px wszędzie, jak mówi „In scope” 1 zatwierdzonej definicji („tytuł ekranu 24 px”, bez podziału na ekrany). Wysokości wspólnych kontrolek i boczny odstęp tekstu przycisku od jego ramki (Q7, pytania 1–4, drogi a; źródło każdej wartości w pliku tokenów — plik makiety i linia, jak w pozycji 1):
   - na komputerze każda wspólna kontrolka ma wysokość i odstępy, które rysuje makieta miejsca, w którym stoi (pytanie 1): zwykły przycisk 40 px (`postac.html`, linia 14), także „Gotowe” edycji reguły, „Pauza” i „Restart”, z bocznym odstępem 16 px na ekranach Siedziba, Postać i Mapy (`postac.html`, linia 50; `mapy.html`, linia 46; `siedziba.html`, linia 82) i 14 px na ekranie wyprawy, w jego kolumnie programu i w Wiedzy (`przejscie.html` i `samouczek.html`, linia 42; `program.html`, linia 41; `wiedza.html`, linia 45); mały przycisk 32 px z tekstem 13 px i bocznym odstępem 10 px (`program.html`, linia 46) — tylko w kolumnie programu ekranu wyprawy i w edycji reguły, także przycisk główny i akcja sekcji tam (`program.html`, linie 229–283; `przejscie.html`, linie 229 i 239; `samouczek.html`, linie 269 i 271); przycisk z samym znakiem jako kwadrat 32 × 32 px (`program.html`, linia 47); zakładki 52 px na ekranach Mapy, Postać i Wiedza (`mapy.html`, linia 61; `postac.html`, linia 123; `wiedza.html`, linia 40) i 46 px na ekranie wyprawy (`przejscie.html` i `samouczek.html`, linia 122); przyciski tempa 36 px z tekstem 13 px (`przejscie.html` i `samouczek.html`, linia 62); przełącznik ustawienia 32 px z tekstem 13 px (`program.html`, linia 141); przełącznik „wszystkie / którykolwiek” jako zaokrąglona pigułka z tekstem 12 px i odstępem 3 px nad i pod tekstem i 10 px z boków (`program.html`, linie 103–104); filtry kroniki jako zaokrąglone pigułki z tekstem 12 px i odstępem 2 px nad i pod tekstem (`przejscie.html`, linie 130–132); wiersz warunku w edycji reguły z odstępem 6 px nad i pod tekstem i 8 px z boków (`program.html`, linia 107); komórka wyboru z odstępem 7 px nad i pod i 10 px z boków w edycji reguły (`program.html`, linia 120) i 8 px i 12 px w wyborze wyposażenia na Postaci (`postac.html`, linia 81); odnośnik „← Siedziba” 36 px (`postac.html`, linia 40); lista wyboru w kolumnie programu 36 px (`program.html`, linia 50; `przejscie.html` i `samouczek.html`, linia 99), a wyszukiwarka i lista „Program” strony mapy 40 px (`mapy.html`, linie 57 i 122); pole liczby z odstępem 6 px nad i pod tekstem i 10 px z boków, bez własnej wysokości (`program.html`, linia 125); wiersze programu rosną dziś z około 20 px do 32 px;
   - miejsce, którego makiety nie rysują, bierze rozmiary miejsca, do którego należy (pytanie 2): edytor programu na ekranie Programy, z sekcją „Plan wyprawy” — jak kolumna programu ekranu wyprawy (mały przycisk, lista wyboru 36 px); karta logowania, lista kont i ekrany oczekiwania („Sprawdzanie logowania…”, „Potwierdzanie adresu…”, ostrzeżenie ze „Spróbuj ponownie”, obecna D-262) — jak ekrany Siedziba, Postać, Mapy i Wiedza: pola 40 px, zakładki karty logowania 52 px, boczny odstęp przycisku 16 px; promień i cień okna końca wyprawy i menu „Konto” — pozycje 1 i 3;
   - na telefonie każda kontrolka, którą makiety rysują niżej niż 48 px, ma 48 px wysokości, jak mówią ustalenia makiet („na telefonie te same rozmiary, kontrolki 48 px wysokości”) — mały przycisk, kwadrat ze znakiem (48 × 48 px), przełącznik ustawienia, przyciski tempa (makiety: 44 px; `program.html`, linie 48 i 146; `przejscie.html` i `samouczek.html`, linie 48 i 65), zakładki ekranu wyprawy (46 px), lista wyboru w kolumnie programu (36 px), przełącznik „wszystkie / którykolwiek” i filtry kroniki, które z małych pigułek stają się na telefonie przyciskami 48 px, wiersz warunku i komórka wyboru bez opisu (pytanie 3) — różnice od makiet uzgodnione z Mariuszem; mały przycisk ma na telefonie wysokość zwykłego i różni się od niego tekstem i odstępami;
   - przycisk ze znakiem, którego makiety nie rysują, bierze rozmiar narysowanego przycisku ze znakiem z tego samego rodzaju miejsca (pytanie 4): w kolumnie programu, w edytorze na ekranie Programy, także „↑” i „↓” pozycji „Planu wyprawy” (`src/browser/view/trip-plan.tsx`), i w oknie reguły i oknie grupy — „↑”, „↓” i „✕” wiersza reguły i nagłówka grupy do zadania 5 (`src/browser/view/rule-list.tsx`), „↑”, „↓” i „✕” „Zamknij okno” okna (`src/browser/view/rule-window.tsx`), „↑” i „↓” otwartego warunku (`src/browser/view/condition-field.tsx`) — kwadrat 32 × 32 px, jak „⋯” (`program.html`, linie 47 i 236); w blokach nad ekranem — „✕” okna końca wyprawy (`src/browser/view/end-window.tsx`) i „✕” ramki podpowiedzi (`src/browser/view/controls/react-hint.tsx`) — jak „✕” okienka szczegółów przedmiotu: wysokość zwykłego przycisku, 40 px, bez ramki i bez bocznego odstępu (`siedziba.html`, linie 83 i 315). Do zadania 5 nagłówek grupy niesie w rzędzie cztery kwadraty 32 px (zwijak, „↑”, „↓”, „✕”), a wiersz reguły dwa kwadraty i „Usuń” jako mały przycisk;
   - rozmiary wierszy, kafelków i miejsc ekranów (wiersz reguły i nagłówek grupy, wiersz drzewa, kafelek mapy, miejsce wyposażenia i skrzynki) zostają zadaniom 2–7, które przebudowują ich układ (pozycja 14); rosną tylko o kontrolki, które w nich stoją; kontrolki, których dziś w grze nie ma (zakładki wyboru warunku, kroki edycji reguły, „♥ Wskrzeszenia”, kółka map, strzałki pasa krainy, „⋯” nagłówka ekranu wyprawy na telefonie), przychodzą z zadaniami, które je stawiają.
#### `docs/task-cycles/wyglad-wspolny/task.md:55-60`

   Zwijak ma 32 px na komputerze i 40 px na telefonie (pozycja 10), bo tak mówią same ustalenia makiet („kwadratowy przycisk 32 px (40 px na telefonie)”), a jego cel dotyku 48 × 48 px trzyma wiersz albo jego własne pole (pozycja 10; D-396). Przycisk główny, który stoi sam w karcie służącej temu, by wysłać gracza dalej — „Wybierz mapę →” w karcie nagłówka ekranu Postać i „Wejdź jako {imię} →” w karcie „Wyślij na wyprawę” strony mapy, jedyne dwa, które makiety rysują większe — ma jeden rozmiar: 52 px wysokości i tekst 17 px (Q4) — także dzisiejszy „Wybierz mapę →” ekranu Postać, który pozycja 7 robi przyciskiem głównym, zanim przyjdzie karta nagłówka tego ekranu — a każdy inny przycisk główny D-274 (rzutowanej), czyli wszystkie poza tymi dwoma — „Wybierz mapę →” na kaflu postaci w Siedzibie, „Wejdź →” w pasku przypiętym do dołu ekranu telefonu, „Pauza” albo „Wznów” w nagłówku ekranu wyprawy, „Gotowe” edycji reguły, „Zapisz w programie”, przycisk, który prowadzi dalej w kroku albo oknie samouczka, i przycisk wysyłający formularz — nie dostaje większego rozmiaru; trzy pierwsze makiety rysują w wysokości zwykłego przycisku, 40 px na komputerze i 48 px na telefonie (`siedziba.html`, linia 255; `mapy.html`, linia 332; `przejscie.html`, linia 194).
5. Nagłówek każdej sekcji każdego ekranu stoi w rozmiarze nagłówka sekcji, w `text-strong`, z belką w `accent` po lewej (rzutowana decyzja o akcencie: „at the left of a section heading”), a sekcje stoją jako karty z nagłówkami na `panel` (definicja, „In scope” 1: „karty sekcji z nagłówkami”), jak karta `.card` makiet (pozycja 1). Nagłówkami sekcji są: dziewięć nagłówków, które wytyczne stylu nazywają nazwami sekcji (pozycja 16), nazwy sekcji okna końca wyprawy i „Plan wyprawy” (D-180 nazywa go sekcją), a gdy przyjdą z zadaniami 3 i 5 — „Wyślij na wyprawę” i „Program”, które makiety rysują jako nagłówek sekcji (`mapy.html`, linia 322; `program.html`, linia 280; `przejscie.html`, linia 229; `samouczek.html`, linia 269). Licznik obok nagłówka sekcji („{n} poznanych rzeczy” przy „Zrozumienie”) zostaje w `text-secondary`. Nagłówki „Cel”, „Teren”, „Co tu jest” i „Odbiera” strony mapy, którą stawia zadanie 3, też są nagłówkami sekcji, każdy w swojej karcie, choć `mapy.html` rysuje je małym szarym nagłówkiem 13 px wielkimi literami (linia 42) — różnica od makiety uzgodniona z Mariuszem (Q8, pytanie 2, droga a). Nagłówki grup wewnątrz sekcji — w Wiedzy „Czynności · 18”, „Przedmioty · {n}”, „Stworzenia · {n}” i „od poziomu {n}” — i napis „Koniec przejścia” nad tytułem okna końca wyprawy stoją w `text-strong` w rozmiarze treści 15 px, bez belki i bez karty, a ich licznik („· 18”) w `text-secondary` (Q8, pytanie 1, droga a). Wiersz „Autorzy grafiki” nie jest nagłówkiem sekcji — pozycja 11 (Q8, pytanie 3, droga b). Kartą jest każda sekcja dzisiejszych ekranów, także na ekranach, których makiety nie rysują (karta logowania, lista kont, okno końca wyprawy, Programy); sekcja, która leży już w bloku na `panel` — części karty mapy, „Kto idzie” pod kartą mapy, sekcje okna końca wyprawy — dostaje tylko nagłówek, bez karty w karcie; karty obramowują części ekranu, a nie przestawiają ich, więc pozycja 14 zostaje (Q8, pytanie 4, droga a). Sekcja „Plan wyprawy” (D-180) ma na początku swojego wiersza zwijak (pozycja 10), a za nim belkę i nagłówek sekcji.
6. Wspólny przycisk ma trzy poziomy (D-274, D-44): główny — wypełniony `accent`, tekst w `on-accent`; akcja sekcji — tekst i ramka w `accent`, bez wypełnienia; zwykły i pozostałe rodzaje D-44; wyłączony przycisk główny i wyłączona akcja sekcji tracą akcent i wyglądają jak każdy wyłączony przycisk. Przycisk główny nie bierze pod kursorem tła `highlight`, które bierze każdy inny przycisk (reguła „States of shared controls”), bo jego tekst `on-accent` ma na `highlight` około 1,2:1; jego wygląd pod kursorem i wciśnięty wybiera agent w cyklu z ról tabeli Roles, bez nowej wartości koloru, z tekstem, który na swoim tle trzyma 4,5:1 (D-42), i nazywa go w prośbie o scalenie. Obwódka fokusu stoi 2 px od kontrolki (`--focus-offset`), więc bursztynu nie dotyka. Przycisk niszczący ma w spoczynku tekst i ramkę w `danger` (D-44, rzutowane), a „Restart” jest zwykłym przyciskiem (D-44, D-311, rzutowane).
7. Przyciski, które stoją dziś, biorą poziom, który daje im D-274 (rzutowane): przyciskiem głównym są przycisk wysyłający każdy formularz (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów gry), „Pauza” albo „Wznów” w nagłówku ekranu wyprawy, „Zapisz w programie” i „Wybierz mapę →” na ekranie Postać (dziś odnośnik, `src/browser/view/character-screen.tsx`); „Wejdź” przy każdej postaci w sekcji „Kto idzie” karty mapy, którego rzutowana D-274 nie wymienia, a który zadanie 3 zastępuje jednym „Wejdź jako {imię} →”, jest do tego czasu przyciskiem głównym, wypełnionym `accent`, przy każdej postaci, jak mówi obecna D-274 (Q5); akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ dodaj grupę”, „Oceń na 12 ziarnach” i „Puść w pętlę”, także jako „Puść mimo to” (D-243); każdy inny przycisk zostaje zwykły albo w swoim rodzaju z D-44.
8. Zakładka (D-276, rzutowane): wybrana ma tekst w `text-strong` i linię w `accent` u dołu, pod nazwą może nieść licznik w `text-label`, a w `accent`, gdy zaprasza do działania; pasek zakładek zostaje u góry okna, gdy treść pod nim się przewija; pasek, którego zakładki się nie mieszczą, przewija się w bok w swojej ramce, z przyciąganiem do całych zakładek, bez paska przewijania, z zanikiem i szewronem przy krawędzi, za którą stoją zakładki, a wybrana zakładka sama przewija się do widoku. Pasek trzyma się górnej krawędzi strony (`postac.html`, linia 122: `position:sticky; top:0`) na tle powierzchni, na której stoi (`page`, a na karcie logowania `panel`). Zanik i szewron przy krawędzi paska to rysunek, nie kontrolka: nie łapią kliknięcia ani klawiatury (`wiedza.html`, linia 52, `pointer-events:none`), bo klawiatura paska to tylko jego zakładki (D-276). Przejścia — obrót zwijaka, przewinięcie paska — przy systemowym ustawieniu ograniczonego ruchu stoją od razu, jak każde przejście gry (`src/browser/run-screen.css`, `@media (prefers-reduced-motion: no-preference)`). Dziś zakładkami są przełącznik karty logowania i „Kronika” / „Teren” ekranu wyprawy (`src/browser/view/account-card.tsx`, `src/browser/view/tabs-area.tsx`).
9. Pasek menu znaczy pozycję miejsca, w którym jest gracz, tekstem w `text-strong` i linią w `accent` u dołu (D-277, rzutowane).
#### `docs/task-cycles/wyglad-wspolny/task.md:64-64`

13. `selected` zostaje przy wartości wybranej w ustawieniu — przycisk tempa w mocy, wybrana komórka wyboru, wybrany kafelek miejsca wyposażenia, wybrany filtr kroniki (`src/browser/view/tabs-area.tsx`), wybrany łącznik „wszystkie / którykolwiek” warunku — i wewnątrz okna reguły i okna grupy przy otwartym warunku, jego wyborze i wybranej komórce, także przy linii pod otwartym wierszem warunku (rzutowana decyzja o akcencie: „inside the editing of a rule the open condition, its choice and the chosen cell take `selected` (D-40)”). Zakładka, bieżąca pozycja paska menu i to, co stoi otwarte, biorą `accent` (D-40, D-279, rzutowane) — także belka wybranego programu na liście programów ekranu Programy, który stoi otwarty obok tej listy (decyzja o akcencie: „around the thing whose details stand open beside its list or over it — a tile of Wiedza or of the chest, a row of a list —”; D-279: „in `accent` at the place the player is at and at what stands open”); belka zostaje belką po lewej, zmienia się tylko jej kolor.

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
