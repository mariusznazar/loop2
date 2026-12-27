**State: ready** — one question under "Fix or let through" waits for your answer; the rest you accept by merging.

## What you will see

- At the bottom of a rule's editing there is „Kopiuj regułę”, and at the bottom of a group's editing „Kopiuj z regułami”, on the Programs screen and on the map run screen. The copy stands right under the original and counts from zero; a copied rule opens its editing, a copied group is named „Jagody (2)” and comes into view unfolded.
- The first group of a new program is „Grupa 1”, no longer „Program”. Saved programs keep their names.
- „Żywność i walka” is now two groups of actions: „Żywność” with „Zjedz”, and „Walka” with everything else, „Opatrz” between „Ucisk” and „Załóż”.
- In a rule just added with „+ reguła”, the condition suggests the action: it writes „Zbierz”, „Odłup” or „Idź” with the thing, or only opens the fitting group of actions. An action you then click starts from the thing of the condition.
- A fix that is **not in the task document**: in a map run, a program holding a rule with a resource that map lacks now saves its edits, and that rule stays unchanged. Before, every edit was lost. The day advisor session asked for it in your name; you have not confirmed it.

![The editing of a group with the copy button](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiuj-grupe.png?raw=true)
![The disabled copy button with its sentence](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiowanie-wylaczone.png?raw=true)
![The choice of action opened on crafting by the condition, among seven groups](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/podpowiedz-czynnosci.png?raw=true)
![The disabled copy button on a phone](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiowanie-wylaczone-telefon.png?raw=true)

### Underneath

What each condition suggests is data of the game. The check of a program edit now accepts a resource the map lacks where the program already held it; loading a saved game is unchanged.

## For you to decide

### Needed from you

none

### Fix or let through

1. One check did not run to the end: the tool that breaks the code on purpose, to see whether the tests notice, was stopped after 30 minutes on the file that checks program edits, with no result (how many other test runs went beside it was not counted). You would feel it only later: a future change could break one of the refusals of that check and no test would say so. Breaking the new code by hand found gaps in the tests, not errors in the code (Minor findings, 1 and 3). Running it in this request costs a long run that may not finish again, and a round of review; undoing it, nothing. Making a task of speeding the tool up ("Speed up the mutation check of the simulation") costs a later session; it can run in parallel only in part: the changed versions already run in four processes, while its first run of the tests went file by file for about 9 minutes, and whether that can be split is not known, so the task would start by finding out. Letting it through costs nothing today; the risk stays in the older lines of that file. I recommend the task, since the same tool was slow in another run of this cycle too (16 minutes) and will be slow again. Its weak point: this change stays unverified in that one way. Run it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The sentence that explains why a rule or group cannot be copied stands in its own line above the buttons, not beside the button as the task says: beside it the row of buttons would break on a phone.
3. „Opatrz” moved after „Ucisk” in the game's data too, so the icon credits and the text of a discovery now name „Ucisk” before „Opatrz”. The other way was a second order kept only for the choice of action.
4. „Tu leży co najmniej” of a thing that is not gathered from the ground, such as a rope, suggests nothing, since no action the task names takes it.
5. On a phone, the space kept under the tabs now also serves the row or header you come back to after closing any editing, not only a copied group: the cause was the same.
6. The fix of the lost edits cannot tell a copy from a rule written by hand, so an edit made outside the editor could write the same missing resource into a second place of the same kind. The editor does not offer it, and such a program can be written outside a map run anyway.
7. New or changed entries of the foundation that you did not see in the task:
   - A copy of a rule or group stands right under the original and counts from zero; a copied group takes the name with „(2)”, „(3)”, and changing one side leaves the other.
   - In a rule just added, the condition changed last writes the action or opens its group until you pick an action yourself; an action that may not be picked is not written; deleting a condition leaves what was there.
   - In a map run, an edit keeps a resource the map lacks only in the kind of condition or action that already named it (the added fix, asked in your name, not confirmed by you).
   - The choice of action has seven groups, and opens on the group of the rule's action unless the condition opened another.
   - A rule or group with an element the game no longer has cannot be copied: the button is disabled and a sentence says why.
   - A new program's first group is „Grupa 1”.
   - A group the game adds itself is „Grupa” with its number.
   - A rule added with „+ reguła” is „Zawsze → Eksploruj” until you pick otherwise or a condition suggests another action.
   - The editing of a group holds „Kopiuj z regułami” beside „Usuń z regułami”.
8. Tests that quote sentences of decisions were changed, because the sentences changed: the first group's name, the seven groups, the place of „Opatrz”, and new tests for the copy, the suggestions and the fix. No assertion was loosened.

## Cost

About 2 h 50 min of work (2 h 17 min of it waiting for tools), 45 million tokens, 41 million of them cached: Opus 38.8 million, Sonnet 6.4 million. Review rounds: the whole change with one fix and its review, and the review of the return step. The table of stages is in the record, linked under "Course of the cycle".

## How to merge

Use a merge commit: the link to the record of the cycle stays readable only if the commits are kept.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — na Twoją odpowiedź czeka jedno pytanie w „Popraw albo przepuść”; resztę przyjmujesz scaleniem.

## Co zobaczysz

- Na dole edycji reguły stoi „Kopiuj regułę”, a na dole edycji grupy „Kopiuj z regułami”, na ekranie Programy i na ekranie przejścia mapy. Kopia staje zaraz pod oryginałem i liczy od zera; po skopiowaniu reguły otwiera się jej edycja, a skopiowana grupa nazywa się „Jagody (2)” i pokazuje się rozwinięta.
- Pierwsza grupa nowego programu nazywa się „Grupa 1”, a nie „Program”. Zapisane programy zachowują swoje nazwy.
- „Żywność i walka” to teraz dwie grupy czynności: „Żywność” z samym „Zjedz” i „Walka” z resztą, z „Opatrz” między „Ucisk” a „Załóż”.
- W regule dopiero co dodanej przez „+ reguła” warunek podpowiada czynność: wpisuje „Zbierz”, „Odłup” albo „Idź” z rzeczą albo tylko otwiera pasującą grupę czynności. Czynność, którą potem klikniesz, zaczyna od rzeczy z warunku.
- Poprawka, której **nie ma w dokumencie zadania**: w przebiegu mapy program z regułą o surowcu, którego ta mapa nie ma, zapisuje teraz zmiany, a ta reguła zostaje bez zmian. Wcześniej każda zmiana przepadała. Poprosiła o to w Twoim imieniu sesja doradcy dnia; nie potwierdzałeś tego.

Zrzuty ekranu są wyżej, w części angielskiej.

### Pod spodem

To, co podpowiada każdy warunek, stoi w danych gry. Kontrola zmiany programu przyjmuje teraz surowiec spoza mapy tam, gdzie program już go miał; wczytywanie zapisu gry się nie zmieniło.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

1. Jedno sprawdzenie nie dobiegło do końca: narzędzie, które celowo psuje kod i patrzy, czy testy to zauważą, przerwano po 30 minutach na pliku sprawdzającym zmiany programu, bez wyniku (ile innych przebiegów testów szło obok, nie liczono). Odczułbyś to dopiero później: przyszła zmiana mogłaby zepsuć którąś z odmów tej kontroli i żaden test by tego nie powiedział. Ręczne psucie nowego kodu znalazło luki w testach, nie błędy w kodzie. Uruchomienie w tym PR to długi przebieg, który może znów nie dobiec, i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie „przyspieszyć testy mutacyjne symulacji” to osobna sesja później; równolegle to narzędzie działa tylko częściowo: zepsute wersje biegną już w czterech procesach, a pierwszy przebieg testów szedł plik po pliku przez około 9 minut i nie wiadomo, czy da się go podzielić, więc zadanie zaczęłoby od sprawdzenia tego. Przepuszczenie nie kosztuje dziś nic, a ryzyko zostaje w starszych liniach tego pliku. Polecam zadanie, bo to samo narzędzie było wolne także w innym przebiegu tego cyklu (16 minut). Słaby punkt: ta zmiana zostaje w ten jeden sposób niesprawdzona. Uruchomić w tym PR, zrobić z tego zadanie czy przepuścić?

### Przyjmujesz scaleniem

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Zdanie, dlaczego reguły albo grupy nie da się skopiować, stoi w osobnej linii nad przyciskami, a nie obok przycisku, jak mówi zadanie: obok przycisku wiersz łamałby się na telefonie.
3. „Opatrz” przesunęło się za „Ucisk” także w danych gry, więc autorzy ikon i tekst jednego odkrycia wymieniają teraz „Ucisk” przed „Opatrz”. Inaczej trzeba by trzymać drugą kolejność tylko dla wyboru czynności.
4. „Tu leży co najmniej” dla rzeczy, której nie zbiera się z ziemi, np. liny, niczego nie podpowiada, bo żadna czynność z zadania jej nie przyjmuje.
5. Na telefonie miejsce zostawione pod zakładkami obejmuje teraz także wiersz albo nagłówek, do którego wracasz po zamknięciu dowolnej edycji, nie tylko skopiowaną grupę: przyczyna była ta sama.
6. Poprawka przepadających zmian nie odróżnia kopii od reguły wpisanej ręcznie, więc zmiana zrobiona poza edytorem mogłaby wpisać ten sam brakujący surowiec w drugie miejsce tego samego rodzaju. Edytor tego nie proponuje, a taki program i tak można napisać poza przebiegiem mapy.
7. Nowe albo zmienione wpisy fundamentu, których nie widziałeś w zadaniu:
   - Kopia reguły albo grupy staje zaraz pod oryginałem i liczy od zera; kopia grupy dostaje nazwę z „(2)”, „(3)”, a zmiana jednej strony nie rusza drugiej.
   - W regule właśnie dodanej ostatnio zmieniony warunek wpisuje czynność albo otwiera jej grupę, dopóki sam nie wybierzesz czynności; czynności, której nie można wybrać, gra nie wpisuje; usunięcie warunku zostawia to, co było.
   - W przebiegu mapy zmiana programu zachowuje surowiec, którego mapa nie ma, tylko w takim rodzaju warunku albo czynności, w jakim już stał (dodana poprawka, poproszona w Twoim imieniu, przez Ciebie niepotwierdzona).
   - Wybór czynności ma siedem grup i otwiera się na grupie czynności z reguły, chyba że warunek otworzył inną.
   - Reguły albo grupy z elementem, którego gra już nie ma, nie da się skopiować: przycisk jest nieaktywny, a zdanie mówi dlaczego.
   - Pierwsza grupa nowego programu to „Grupa 1”.
   - Grupa, którą gra dodaje sama, to „Grupa” z numerem.
   - Reguła dodana przez „+ reguła” to „Zawsze → Eksploruj”, dopóki nie wybierzesz inaczej albo warunek nie podpowie innej czynności.
   - W edycji grupy obok „Usuń z regułami” stoi „Kopiuj z regułami”.
8. Zmieniły się testy cytujące zdania decyzji, bo zmieniły się te zdania: nazwa pierwszej grupy, siedem grup, miejsce „Opatrz”, oraz doszły testy kopiowania, podpowiedzi i poprawki. Żadnej asercji nie osłabiono.

## Koszt

Około 2 h 50 min pracy (w tym 2 h 17 min czekania na narzędzia), 45 mln tokenów, z tego 41 mln z pamięci podręcznej: Opus 38,8 mln, Sonnet 6,4 mln. Rundy przeglądu: cała zmiana i jedna poprawka z przeglądem, przegląd ostatniego kroku. Tabela etapów jest w zapisie cyklu (link na dole części angielskiej).

## Jak scalić

Scal commitem scalającym: link do zapisu cyklu działa tylko, gdy commity zostają.

</details>

## Technical changes

- The copy of a rule or group, the suggestion of the action and the split of the group of actions: `4f5a995d`, after a behaviour-free move in the rule panel (`6107d596`); main files `src/browser/view/action-suggestion.ts`, `program-editor.ts`, `rule-panel.tsx`, `src/browser/sim/data/actions.ts`, `conditions.ts`.
- A copied group and a closed editing no longer stand hidden under the tabs of the phone layout: `7704c80b`, `b99fa2c3`.
- Tests for the two blocking findings of the review, and the wrapped long lines of its Minor one: `87c5a165`.
- The added fix of the lost edits of a map run, in `src/browser/sim/program-check.ts`, a trust boundary: `0a71ef73`.
- Foundation entries, styleguide and play skill: `45f7062f`, `7fb1f200`; the return step: `c76f3254`, `ed7ad687`.

## Checks

- The final gate is the CI run on the last head of this request. Its result is written here once it ends.
- The full gate was not run on the cycle's own computer.
- StrykerJS on the changed functions of `program-check.ts`: did not run, stopped unfinished after 30 minutes (on `0a71ef73`).
- StrykerJS on the changed code of `numbered-group.ts`, `programs.ts` and `understanding.ts`: 31 of 31 mutants killed, 15 min 58 s, on `b99fa2c3`; other gate runs beside it were not counted. A one-off probe with deliberately broken builds ran about 16 minutes on `ed7ad687`.
- Own-work check of the author: the running game at 1280 × 720 px with a mouse and at 360 × 740 px with touch; every case right, after one fix (the copied group's header under the tabs on a phone). Not checked: a copy of a rule in a map run by touch in a real browser, „Wykonano” growing after a copy while the run goes on, a real phone, other browsers. Screenshots above.
- Unit and browser tests on `ed7ad687` and earlier heads passed as the reports give; the latest full run of sim, view and balance tests: 7721 passed.
- Form check and private-path check of this description: exit 0 before opening.
- Record checks: written after the record is committed.
- Working copies left: none.
- Directories of earlier tasks kept: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy that goes only with the directory that holds it).

## Foundation entries

- D-288, row 1: the bottom of a rule's editing holds „Kopiuj regułę” beside „Usuń regułę”.
- D-987, the cycle's: a duplicate of a rule or group stands under its original, counts from zero, takes „(n)”, and a change of one leaves the other.
- D-988, the cycle's: in a rule just added, the condition changed last writes the action or opens its group until the player picks an action.
- D-989, row 4: the game itself writes only „Zbierz”, „Odłup” and „Idź”.
- D-990, the cycle's: an edit of the copy of a map run keeps a resource the map lacks only in a kind of condition or action that named it already.
- D-306, row 6: a clicked action starts from the thing of the condition changed last.
- D-290, the cycle's: seven groups of actions, „Żywność” and „Walka” apart, and the group shown unless a condition opens another.
- D-91, row 8: a new game's first group is „Grupa 1”.
- D-547, the cycle's: a rule or group with a gone element is not copied; the button is disabled with its sentence.
- D-167, the cycle's: a new program's first group is „Grupa 1”.
- D-123, the cycle's: a group the game adds is „Grupa” with its number.
- D-124, the cycle's: „+ reguła” holds „Zawsze → Eksploruj” until the player picks or a condition suggests.
- D-296, the cycle's: „Kopiuj z regułami” beside „Usuń z regułami”.
- D-169: rationale only, no binding sentence changed.
- Row 5: what each condition suggests, in `src/browser/sim/data/conditions.ts`.
- No invariant, surface or *Violated* mark changed, and no invariant test.
- Tests holding a decision by a `decision:` line that changed: under `tests/sim/` `absent-resource-edit`, `actions`, `carried-programs`, `copy`, `craft-and-tend`, `data`, `discovery`, `flow`, `free-places`, `gear-wear`, `gone-part-check`, `item-at-least`, `judging-record`, `pressure`, `program-list`, `program`, `rule-pick-data`, `spells-data`, `tutorial`; under `tests/view/` `action-suggestion`, `archetype-picks`, `branch-picks`, `chronicle`, `discovery-band`, `end-question`, `end-window-game`, `gear-editor`, `gear-rule-panel`, `gone-part-editing`, `icons`, `item-verb-panel`, `pressure-pick`, `program-copy`, `program-editor`, `program-list`, `program-panel`, `repair-pick`, `rule-drag`, `rule-editing`, `rule-editor`, `rule-pick-view`, `rule-picks`, `spells-pick`; and `tests/browser/screen-acts`.

## Minor findings

1. Three shapes of the fixed error had no test: the absent resource in a rule group's condition, in a list of conditions, and two resources under one kind. "K3, K4 and K6 of `review-fix-mutations.py` each leave 361 of 361 program tests passing." Place: `heldResources` in `src/browser/sim/program-check.ts`.
2. "The rule of what an edit may keep stands only in a comment." The return step then recorded it as D-990. Place: `src/browser/sim/program-check.ts`.
3. "D-990: no test holds an absent resource named by a rule group's own condition, or one held inside a list of conditions." Place: `tests/sim/absent-resource-edit.test.mjs:40` and `:107`; the code is right.
4. The rationale of D-990 "says a little too much": an edit that deletes the rule passed also before. Place: `foundations/decisions.md`, D-990.
5. The rationale of D-990 "tells how the decision was reached"; the template keeps that out of the prose. Place: `foundations/decisions.md`, D-990.
6. "A comment was not carried along": the `Breaks:` lines in `tests/view/action-suggestion.test.mjs` name no moved rule.

## Findings outside the task's scope

- No reviewer marked a finding outside the scope. The older error of lost edits, which the author reported, is fixed here at the request given above.
- Seen on the walk, existing behaviour: at the first edit of a map run's program the hint „Niezapisane zmiany” lies over the list, so a player who copies a group as that first edit sees the hint first.

## Course of the cycle

- **Task and sources:** "loop2: wygodniejsze pisanie programu", independent, task document of 2026-12-27; code from `7f5d6658`.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`, unchanged.
- **Spec:** none; the task settles every choice it opens.
- **Route:** one author without a plan; one added point after the start, asked by the day advisor session in the owner's name.
- **Plan:** none.
- **Choices:** the added point in the questions table of the record; the choices of the author in its report.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
