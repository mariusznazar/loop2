**State: ready** — three items under „Fix or let through” wait for your answer; the rest you accept by merging.

## What you will see

The maps screen is new. Each region is a strip you scroll sideways, its maps as circles on a zigzag path over a picture of the region: green with a tick when solved, amber while waiting, a padlock with its condition while not yet open. A circle opens the map's own page with its goal, its terrain, what is there, and the card „Wyślij na wyprawę”: a tile for each character, the program of the picked one, and one main button, „Wejdź jako {imię} →”. The other two tabs list the maps by what they give and by progress, and the search dims the circles it does not find.

**The weak point you asked me to name.** On a 1280 × 720 window with a larger team, „Wejdź jako {imię} →” is cut off until you scroll. With three characters it still fits, by one pixel; from the fourth it does not. You chose to keep the layout of the mockup for now. Putting the card beside the picture from the top would show the button at once; it departs from the mockup, and you can decide on it after seeing the screen.

The game beside the mockup (taken before three small later fixes: a thicker frame of the picked tile, a smaller line of practice, a larger counter of a region):

![Regions, computer](https://github.com/mariusznazar/screenshots/blob/2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b/loop2/mapy/s25-beside-krainy-desk.png?raw=true)
![Page of a map, computer](https://github.com/mariusznazar/screenshots/blob/2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b/loop2/mapy/s25-beside-page-desk.png?raw=true)
![Regions, phone](https://github.com/mariusznazar/screenshots/blob/2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b/loop2/mapy/s25-beside-krainy-ph.png?raw=true)
![Page of a map, phone](https://github.com/mariusznazar/screenshots/blob/2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b/loop2/mapy/s25-beside-page-ph.png?raw=true)

The weak point, three characters at 1280 × 720, at the opening:

![Card at the opening with three characters](https://github.com/mariusznazar/screenshots/blob/4aeb0a089b7eccbf35d5bd37ee398225d8210e19/loop2/mapy/fix-whole-card-1280-three-characters-top.png?raw=true)

### Underneath

The screen is built from new parts, with three new pictures of the regions and a padlock icon; about sixty entries of the written record of decisions were brought in line with it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some states were never seen in a running game: the badge for a program that solves all twelve trials, the lines of solved and undecided trials, the message when the search finds nothing, and the line naming a skill a map switches off. Nothing was tried on Firefox, Edge or a real phone either. If one of them looks wrong, a player is the first to see it. Walking them in this request costs one more session and perhaps a correction with its review; undoing it costs nothing. A task of its own costs a later session. Letting it through accepts a look defect in a rare state; tests hold the behaviour. I recommend letting it through, since tests hold each state; its weak point: a defect of the look alone passes every test. Do it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Open the maps screen and type a word that matches no map in the search.
   2. Open a map, pick a character and press „Oceń na 12 ziarnach”; read the badge and the twelve lines.
   3. Open a map whose page has the section „Odbiera” and read the line naming the skill it switches off.

2. Three small things you may feel. The condition under a padlock is hard to read on a lit strip. On a phone the hint over the card clears the main button by only three pixels, so a longer hint text would cover it. In a narrow computer window a control reached by the keyboard could hide behind the bar at the bottom (not checked). Fixing them here costs one correction with its review; undoing it costs nothing. A task of its own costs a later session. Merging as is costs nothing today. I recommend a task for the first two and letting the third through; its weak point: the padlock text stays faint until that task is done. Fix them in this request, make a task of it, or let them through?

3. The reviewer of the whole change read 12 decisions whole, out of 76 it had listed in full, saw another 361 by title only, read one rule of the style guide and did not open most of the new tests. A contradiction nobody read would reach you as a surprise later. A fresh reader of the unread part in this request costs one more agent run and, if it finds something, a correction with its review; undoing it costs nothing. A task of its own costs a later session. Letting it through accepts that risk. I recommend the fresh reader, since in the previous task such a reading found two contradictions; its weak point: it costs a round and may find nothing. Do it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The card stays where the mockup puts it, and it holds to the window only from the moment you scroll it to the top (your choice „a”).
5. **You can no longer judge a program for a character that is busy.** Before, every character had its own button; now the card judges only for the picked one, and a character in an earning loop or in a run cannot be picked. To judge for it you stop the loop first, which loses what it carries. The accepted task says the lines of such a character do not stand, and the cycle wrote that down. The other way, a button on the dimmed tile, is in no mockup; make it a task if you miss it.
6. Differences from the mockup: the arrows of a strip are the game's usual small square buttons; the „solved” mark on a map's page is a short label, not a rounded chip; the page of Zbocze shows its stones twice, as a bar and as a line with an icon.
7. Small choices of look and wording: the padlock is an icon from the game's usual icon source; the tabs carry the counters the mockup draws; how dark a strip of padlocks and the picture of a busy character are was chosen by eye; after starting a loop the focus moves to the next character; the search does not dim padlocks; the record says „region” where the approved words said „land”.
8. Entries of the record you have not seen: how the card stands in the window (and your choice about it), how a tile of a busy character looks, that the page judges only for the picked character, how dim a circle the search does not find may be, one fact about the padlock icon's source, and small corrections of wording in other entries.
9. Changed checks of rules: the colour-contrast check now also covers the dimmed circle; the icon-credit check names the padlock; the check of the game's memory of judgings now goes through the new card and checks what it checked; many tests that quote decisions were re-pointed or rewritten with the new screen.

## Cost

About 8 h 30 min of working time, 2 h 35 min of it waiting for tools; 927 M tokens (middle class 644 M, strongest 213 M, cheapest 70 M), almost all read from the cache. One planner, five writers of the record, 26 slices and their reviews. Four rounds of review with a fix: the review of the whole change failed once and, after its fix, left the one finding you decided; the change for your decision failed once and passed after a fix; one slice review failed once and passed after a fix. Table of stages: the committed record holds it; its link follows in *Course of the cycle*.

## How to merge

Merge with a merge commit, so that the commits stay and the link to the record of the work keeps working. The written record of decisions has waited for a review through 99 merges since the last one; the task „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” already stands in your backlog, and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — trzy pozycje w „Napraw albo przepuść” czekają na odpowiedź; resztę przyjmujesz scalając.

## Co zobaczysz

Ekran Map jest nowy. Każda kraina to pas przewijany w bok, a na nim mapy jako kółka na zygzakowatej ścieżce nad obrazem krainy: zielone z ptaszkiem, gdy rozwiązana, bursztynowe, gdy czeka, kłódka z warunkiem, gdy jeszcze zamknięta. Kółko otwiera stronę mapy z celem, terenem, tym, co tu jest, i kartą „Wyślij na wyprawę”: kafelek każdej postaci, program wybranej i jeden główny przycisk „Wejdź jako {imię} →”. Dwie pozostałe zakładki to listy map według tego, co dają, i według postępu, a wyszukiwarka przygasza kółka, których nie znajduje.

**Słaby punkt, który miałem nazwać.** W oknie 1280 × 720 przy większej drużynie „Wejdź jako {imię} →” jest ucięty, dopóki nie przewiniesz. Przy trzech postaciach jeszcze się mieści, o jeden piksel; od czwartej nie. Wybrałeś na razie układ z makiety. Karta od góry obok obrazu pokazałaby przycisk od razu; to odejście od makiety i możesz o nim zdecydować po zobaczeniu ekranu.

Zrzuty gry obok makiety i słabego punktu są wyżej, w części po angielsku.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Kilku stanów nikt nie widział w działającej grze: odznaki „wszystkie dwanaście ziaren”, linii ziaren rozwiązanych i nierozstrzygniętych, komunikatu, gdy wyszukiwarka nic nie znajduje, i linii o umiejętności, którą mapa wyłącza. Nic nie sprawdzono też w Firefoksie, Edge ani na prawdziwym telefonie. Jeśli coś wygląda źle, pierwszy zobaczy to gracz. Przejście ich w tym zgłoszeniu to jeszcze jedna sesja i może poprawka z przeglądem; cofnięcie nic nie kosztuje. Osobne zadanie to późniejsza sesja. Przepuszczenie akceptuje wadę wyglądu w rzadkim stanie; zachowanie trzymają testy. Rekomenduję przepuścić; słaby punkt: wady samego wyglądu testy nie wyłapią. Robimy w tym zgłoszeniu, osobne zadanie czy przepuszczasz?
   Sprawdzenie ręczne (wynik wpisz jako uwagę):
   1. Otwórz Mapy i wpisz w wyszukiwarkę słowo, którego nie ma żadna mapa.
   2. Otwórz mapę, wybierz postać, naciśnij „Oceń na 12 ziarnach” i przeczytaj odznakę oraz dwanaście linii.
   3. Otwórz mapę z sekcją „Odbiera” i przeczytaj linię o wyłączanej umiejętności.

2. Trzy drobiazgi, które możesz odczuć. Warunek pod kłódką słabo się czyta na jasnym pasie. Na telefonie podpowiedź nad kartą mija główny przycisk o trzy piksele, więc dłuższy tekst by go przykrył. W wąskim oknie na komputerze kontrolka z fokusem klawiatury może schować się za paskiem u dołu (niesprawdzone). Poprawka tutaj to jedna runda z przeglądem; osobne zadanie to późniejsza sesja; scalenie bez zmian dziś nic nie kosztuje. Rekomenduję zadanie na dwa pierwsze i przepuszczenie trzeciego; słaby punkt: tekst pod kłódką zostaje blady do czasu zadania. Naprawiamy tu, osobne zadanie czy przepuszczasz?

3. Recenzent całej zmiany przeczytał w całości 12 decyzji z 76, które miał wypisane w pełni, kolejne 361 widział tylko po tytule, przeczytał jedną regułę przewodnika stylu i nie otworzył większości nowych testów. Sprzeczność, której nikt nie przeczytał, wyjdzie później jako niespodzianka. Świeży czytelnik w tym zgłoszeniu to jeden agent i, jeśli coś znajdzie, poprawka z przeglądem; osobne zadanie to późniejsza sesja; przepuszczenie akceptuje ryzyko. Rekomenduję świeżego czytelnika, bo w poprzednim zadaniu takie czytanie znalazło dwie sprzeczności; słaby punkt: kosztuje rundę i może nic nie znaleźć. W tym zgłoszeniu, osobne zadanie czy przepuszczasz?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, napisz która.

4. Karta stoi tam, gdzie na makiecie, i trzyma się okna dopiero po przewinięciu do niej (Twój wybór „a”).
5. **Nie da się już ocenić programu dla zajętej postaci.** Wcześniej każda postać miała własny przycisk; teraz karta ocenia tylko dla wybranej, a postaci w pętli zarobkowej albo w przejściu wybrać nie można. Żeby ją ocenić, najpierw zatrzymujesz pętlę, co traci to, co niesie. Przyjęte zadanie mówi, że linie takiej postaci nie stoją, i cykl to zapisał. Druga droga, przycisk na przygaszonym kafelku, nie ma makiety; zrób z niej zadanie, jeśli będzie Ci brakować.
6. Różnice od makiety: strzałki pasa to zwykłe małe kwadratowe przyciski gry; znacznik „rozwiązana” na stronie mapy to krótki napis, nie zaokrąglona etykietka; strona Zbocza pokazuje kamienie dwa razy, jako pasek i jako linię z ikoną.
7. Drobne wybory wyglądu i słów: kłódka to ikona ze zwykłego źródła ikon gry; zakładki mają liczniki z makiety; przyciemnienie pasa kłódek i obrazu zajętej postaci dobrano okiem; po puszczeniu pętli fokus idzie na następną postać; wyszukiwarka nie przygasza kłódek; zapis mówi „region” tam, gdzie zatwierdzone słowa mówiły „land”.
8. Wpisy w zapisie decyzji, których nie widziałeś: jak karta stoi w oknie (z Twoim wyborem), jak wygląda kafelek zajętej postaci, że strona ocenia tylko dla wybranej, jak mocno może gasnąć kółko, którego wyszukiwarka nie znajduje, jeden fakt o źródle ikony kłódki i drobne poprawki słów w innych wpisach.
9. Zmienione sprawdzenia reguł: test kontrastu obejmuje też przygaszone kółko; test autorów ikon zna kłódkę; test pamięci ocen przechodzi przez nową kartę i sprawdza to samo; wiele testów cytujących decyzje przepisano pod nowy ekran.

## Koszt

Ok. 8 h 30 min czasu pracy, z tego 2 h 35 min czekania na narzędzia; 927 mln tokenów (średnia klasa 644, najmocniejsza 213, najtańsza 70), prawie wszystko z pamięci podręcznej. Planista, pięciu piszących zapis, 26 slajsów i ich przeglądy. Cztery rundy przeglądu z poprawką: przegląd całości nie przeszedł raz i po poprawce zostawił jedną sprawę, którą rozstrzygnąłeś; zmiana z Twoją decyzją nie przeszła raz i przeszła po poprawce; przegląd jednego slajsu tak samo.

## Jak scalić

Scal z commitem scalającym, żeby commity zostały i link do zapisu pracy działał. Zapis decyzji czeka na przegląd przez 99 scaleń od ostatniego; zadanie „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” stoi już w Twoim backlogu i nic tu na nie nie czeka.

</details>

## Technical changes

The screen Mapy (`#/mapy`, `#/mapy/{map}`) of the part `browser-view`: a new strips part over pure strip lines, a new page of a map, a new card „Wyślij na wyprawę” over pure send lines, a new phone bar; the old catalog card, the section „Kto idzie” and the choose bar are gone. Three region pictures from Pixel Crawler and `padlock.svg`. New tokens with sources; the styleguide rule of the screen rewritten and the sentences of other rules with it; the play skill and `README.md` reach a first run by the circle and the card. The foundation: the projected entries of the task written whole or in part, D-504, D-505 and D-506 added. History: `git log d88545cf..HEAD`. Commits by group: foundation entries `232466a0`…`d5615f71`, `ec610866`; the 26 slices `fa81c729`…`aa9188df`; the fix of the whole-change review `32c24851`…`104363e1`; the human's decision `1aedc104`, `d91c1b1e`; the return step `d6005c51`, `48f7fffe`. No Minor fix was reverted.

## Checks

- Final gate: the CI run on the request's last head. The result of the run is added here once it ends.
- Tests failing before the change: none (the CI check of the merged earlier request, https://github.com/mariusznazar/loop2/pull/214, last head `2c4a66cf`); no gate run on the base.
- No local run of the full gate: held by the start argument of the cycle until the day advisor's signal, which chose CI as the gate.
- Foundation check at the head: `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors, no listed line. Instruction check: exit 0, 0 errors, 0 warnings.
- Focused checks of every slice, fix and the return step: the view test files, the token, contrast, icon and container invariants, typecheck, the size test, prettier and eslint, all exit 0 (the reports hold each command).
- Own-work checks: each executor's and foundation writer's report holds one; the review of slice 19 saw three mutations of the judging memory fail the check of that boundary.
- Walks: every slice with a visible change walked the game in a real browser at 1280 × 720 and 360 × 740 with touch; slice 25 compared every state with the mockup. Not seen: the badge for all twelve trials, solved and undecided trial lines, the no-match message, the „gasi:” line, Firefox, Edge, a real phone, a screen reader.
- Screenshots: repository `github.com/mariusznazar/screenshots`, branch `loop2/mapy`; none is in this repository.
- Form check, private-path check, image check and remarks checks: added with the record link.
- Working copies left: the console logs of the walks of slices 12–20 stayed in the ignored `.runs/checks/` of the worktree. Directories of earlier tasks kept: none.

## Foundation entries

- D-325 (`projected`, `row 8`, `row 9`, `row 17`): Under `#/mapy` the screen Mapy shows a title, a search and the tabs „Krainy” (each region with its counter, bar and strip of circles), „Co daje” and „Postęp” (lists of the open maps, a row of „Co daje” holding both the line of the map's facts with its short demand and the numbers of its resource); a circle the search does not find keeps working and its colours, darkened only so far that frame and icon keep 4.5:1; under `#/mapy/{map}` the page of the map stands in place of the catalog, opening at the top of the window, and „← Mapy” brings „Krainy” back where the player left it.
- D-327 (`projected`, `row 10`): The page of a map opens with the picture of its region bearing the map's name, state tag and region name; „Cel”, then „Teren” and „Co tu jest” side by side, sit in the left column beside the card „Wyślij na wyprawę”; „Odbiera” stands only on a map with a cap or a suppressed skill, under the pair of sections across the whole left column.
- D-329 (`projected`, `row 4`, `row 5`, `row 18`): The card „Wyślij na wyprawę” holds a tile per character, the picked character's program, lines and the one main button „Wejdź jako {imię} →”; when the picked character stops taking a pick the pick passes to the first that takes one, with no character to pick the card holds no pick and an inactive „Wejdź →” with no name, as the phone bar does, and no dot stands before the line of a tile.
- D-331 (`projected`, `row 2`): Each region's strip shows its maps as circles on a dashed zigzag path in the order of the data, solved in `positive` with „✓”, waiting in `accent` with the attacker's icon or „●”, padlocks for maps not yet open; a long strip scrolls sideways, opens at the first waiting map when the player enters the screen from another, stays where the player left it while the screen stands, and a strip with no waiting map opens at its last solved map, or at its start.
- D-149 (`projected`, `row 12`): A map whose opener is unsolved stands on its strip as a nameless padlock with „? · po: {mapa}” or „?”, opens no page and refuses a send; a strip of padlocks alone is dimmed by a darker layer on its picture alone, padlocks and conditions in full colour, with no opacity.
- D-133 (`projected`): The header bar of a map run shows the requirements of the solving condition, and the page of each open map shows the sentence of its solving condition in „Cel”, under the bars of its requirements.
- D-134 (`projected`): A solved map shows as solved by „✓” and a green frame on its circle, „✓ rozwiązana” on its page and a filled state circle in the lists.
- D-328 (`projected`): The page of a map shows all its data holds, undiscovered things included, and changes nothing in the Understanding.
- D-333 (`projected`): The numbers of the page of a map that follow a game rule are computed by simulation functions and only written out by the view.
- D-464 (`projected`): A rung is a row of the maps' data that overrides the numbers of its opener; the page of a map, „Co daje” and the search show every resource of its data, density 0 included, until a change of the view leaves it out.
- D-466 (`projected`): A new map stands in the data right after the last map its opener already opens and that map's line of rungs, and the catalog and the end-of-run window show maps in that order.
- glossary term „page of a map” (`projected`): The page of a map is the screen Mapy under the address of one map, in place of the catalog, with the region's picture, the map's name and state, „Cel”, „Teren”, „Co tu jest” and the card „Wyślij na wyprawę”.
- D-504 (`the cycle's`): In the computer layout the card „Wyślij na wyprawę” stays held in the window whatever the height of the left column and is never taller than the window: its upper part stands whole, the result of a judging scrolls in its own area, and where the upper part alone does not fit, the whole card scrolls in itself.
- D-505 (`the cycle's`): The tile of a character that takes no pick is dimmed by roles, its texts and frame in `text-disabled` and its picture darkened, with no opacity, and its line reads „Przejście: {mapa}”, „Przejście: {mapa} · postać zginęła”, „Przejście: {mapa} · mapa rozwiązana” or „Pętla: {mapa}” before „ · wskrzeszenia {u} z {c}”.
- D-53 (`projected`): The player sends a character from the card „Wyślij na wyprawę” of the page of a map, „Zakończ” returns to the screen Postać of that character, and „Otwarte: {mapa} →” leads to the page of the map it opened.
- D-330 (`projected`): The first of the three clicks is „Wybierz mapę →” on the card of a character at the camp or the item „Mapy”, followed by the circle of the map and „Wejdź jako {imię} →”; „Wybierz mapę →” picks no map and no character, and the page of the map picks the first character that can be picked.
- D-280 (`projected`): A player reaches a first map run from Siedziba in at most three clicks — „Wybierz mapę →” or „Mapy”, the circle of the map, „Wejdź jako {imię} →” — and the page of the map the player opens picks the first character that can be picked, whichever card the player came from.
- D-217 (`projected`, `row 15`): The plaque „♥ Wskrzeszenia {u} z {c}” stands on Siedziba and in the header card of the screen Postać with its explanation, and the tile of each character in the card „Wyślij na wyprawę” shows „wskrzeszenia {u} z {c}” after its state, in `text-secondary`, or `danger` at zero uses, on a tile that takes a pick and in `text-disabled`, at zero too, on a tile that takes no pick.
- D-39 (`projected`): The signal colours keep their meanings; `positive` now also frames the circle of a solved map on the strip of a region and fills the bar of the solved maps of a region, and no longer marks a picked row of the catalog.
- D-279 (`projected`): A frame or a bar at a text takes the colour of that text, and a line or frame that marks the one chosen stands in `selected` or `accent`, with no exception for a picked row of the catalog of maps.
- D-287 (`projected`, `row 6`): While a manual map run waits or has ended, „Wejdź jako {imię} →” and „Wejdź →” stand inactive, the map run's character takes no pick, and the sentence with its link stands under „Wejdź jako {imię} →”, whose {imię} is the picked character's, or under the inactive „Wejdź →” of the card where no character is picked.
- D-243 (`projected`): „Puść w pętlę” stands in the card „Wyślij na wyprawę” beside „Oceń na 12 ziarnach” while the picked character may run an earning loop, judges its program anew, and its result stands in the card; a character in an earning loop takes no pick there.
- D-244 (`projected`): An earning loop shows as one line with „Zatrzymaj” on the card and the screen of its character, while its tile in the card „Wyślij na wyprawę” stands dimmed, takes no pick and says the character is in an earning loop on that map.
- D-245 (`projected`): „Zatrzymaj” stops an earning loop at once, losing the carried items and paying the practice, on the card and the screen Postać of its character.
- D-282 (`projected`): The examples of D-282 name the page of a map, with what the map is and the card „Wyślij na wyprawę” each an area of its own, in place of the list of maps and the card of a map.
- D-170 (`projected`): The player picks a character's program on the list „Program” in the card „Wyślij na wyprawę” of the page of a map, for the character picked there; which program the list shows first is unchanged.
- D-179 (`projected`): The trip plan is a field of the program, which reality only cuts down; the player learns of a cut beforehand, on the page of the map and beside „Restart”.
- D-180 (`projected`): The trip plan is arranged on Programy, and the page of a map shows, for the picked character, what of the plan enters.
- D-188 (`projected`): The warning of a clipped plan stands on the page of a map, in the card „Wyślij na wyprawę”, for the picked character, and beside „Restart” on the screen of a map run.
- D-487 (`projected`): The line of where a thing comes from names what the data give, discovered or not, as the page of a map does, and leaves the Understanding unchanged.
- D-489 (`projected`): The page of a map says, for the character picked in its card „Wyślij na wyprawę”, whether that character's completion would still pay practice.
- D-490 (`projected`): „Puść w pętlę” stands in the card „Wyślij na wyprawę” only while the picked character has completed the map itself.
- D-04 (`projected`): The game is TypeScript in the browser with a pure simulation, and the view draws only from the game state, the data, the clock and the listed memories of the browser and the page, the judgings and the record beside the list „Program” among them, and changes the game state only through the simulation.
- D-169, D-173, D-215, D-384 (`projected`): A program's name is unique regardless of letter case and trimmed, with „(n)” for a taken name, and Enter saves it as „Zapisz” does.
- D-441 (`projected`): The browser keeps the last judging of each character, program and map, and each map's record, in its lasting storage outside the game state; a judging stands beside the list „Program” only while the character, the program and its content are the same.
- D-499 (`projected`): The accent also stands as text on a picture where D-272 lets text lie, as the tag „● czeka”, and, on the screen Mapy, around the circle of a map that waits and as its icon or „●”, around the card „Wyślij na wyprawę”, as the dot in the round mark of the pick on the picked character's tile, and as the line at the top of the phone's bar.
- D-40 (`projected`): The tile of the character picked in the card „Wyślij na wyprawę” is among the cells chosen in a picker that stand framed in `selected`; the sentence of task 2 on the tile on a standing `highlight` framed in `control-border` is kept and not written again (row 14).
- D-42 (`projected`): The short labels laid on a darkened picture are judged by eye in the game, since no check measures the picture under them.
- D-274 (`projected`): On the page of a map the main button stands at „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and, in the phone layout, at „Wejdź →” of the bar pinned to the bottom, and „Oceń na 12 ziarnach” and „Puść w pętlę” of that card are actions of a section.
- D-276 (`projected`): Krainy, Co daje and Postęp of Mapy stand in tabs, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another.
- D-272 (`projected`): A picture also stands on the tile of a character in the card „Wyślij na wyprawę”, on the strip of each region and at the top of the page of a map, and text stands on a picture only as the short labels of the strip and of the top of the page, with a dark shadow on a part the dark layer darkens.
- D-396 (`projected`): Besides a bar of tabs, the strip of a region on Mapy is the one other thing of the phone layout that scrolls sideways, inside its own frame; every control of Mapy keeps the touch target the decision already gives.
- D-132 (`projected`): „Otwarte: {mapa} →” leads to the page of the map it opened; the binding sentences are the log's and the projected wording alike, so only *Verification* and one way of *Rejected* change from the card to the page.
- D-64 (`projected`): The height of the backpack is the one the warning of a clipped plan reads on the page of a map; only the clause `tests:` changes, the card of a map becoming the page.
- D-440 (`projected`): The judging remembered stands beside the list „Program” in the card „Wyślij na wyprawę” for the picked character and the map of the page, and the record of a creature stands in the row of the map in the lists of the catalog and on its page.
- D-271 (`row 1`): Each region has on its strip and at the top of the page of each of its maps a picture of its own composed of sprites of Pixel Crawler, every pixel unchanged, so that the regions differ by their pictures, Pustkowie on dry ground.
- invariant `loop2-container-sprites` (): The container serves every sprite a picture of D-272 asks for, the pictures of the regions and of the tile included, now that D-272 names those places.
- invariant `design-token-contrast` (`the cycle's`): `accent` and `positive`, each mixed with `panel` at the share the token file gives the frame and the icon of a circle the search does not find, channel by channel in sRGB with no rounding, have at least 4.5:1 against `panel`.
- D-506 (`the cycle's`): the page of a map judges a program only for the character picked in its card, so not for a character in an earning loop or in the manual map run, and here it prevails over D-439 and D-287. Passages of the accepted task that give this outcome: „kafelek postaci w pętli zarobkowej albo w przejściu ręcznym stoi przygaszony i nie daje się wybrać”; „Gdy żadnej postaci nie da się wybrać … lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją”.
- D-504, changed again by your decision (`the cycle's`): the card is held in the window only once the page has scrolled it to its top; at the opening it stands under the picture, and this prevails over D-329's unbounded hold.
- environment fact `game-icons-padlock-title` (`the cycle's`): the page of the padlock icon gives the title „Padlock icon” and its author; the invariant `icon-credits` rests on it.
- D-463, D-500, D-58 and the test clauses of D-274, D-499, D-43, D-439, D-325, D-327, D-329, D-331, D-149, D-505 (`the cycle's`): wording and test lists brought in line with the new screen; meanings unchanged.

No new topical section. Invariant tests changed: `tests/invariants/test_design_token_contrast.py` (a pair for the dimmed circle), `tests/invariants/test_icon_credits.py` (the padlock); `tests/view/judging-cache-gear.test.mjs` (the check of `judging-cache-reading`, two selectors). No surface altered, no *Violated* mark set or cleared. Tests holding a sentence of a decision by a `decision:` line were added, re-pointed or rewritten across the view tests (`git diff d88545cf..HEAD -- tests`).

## Minor findings

- The review of the return step: `tests/view/hint-frame.test.mjs:162` says hint 1 is laid upward over the tiles (it opens downward from the list); D-327's test clause says a test holds the two-column layout, which the named test checks only by grouping; `tests/view/send-card.test.mjs:2899` still states the hold without its bound.
- The review of the fix of the whole change: D-439 does not name D-506 (the decision template records the relation in the dependent entry alone).
- The review of the fix for your decision: D-504's *Relations* name D-329 twice (`derives from` and `narrows`).
- The review of the whole change, kept after argument: hint 1 clears the main button by 3.2 px on the phone; the padlock's condition is faint on a lit strip; D-39 says „region” where the projected words said „land”; the arrows (32 px `square`, the mockup 36 px chevron) and the state tag (a label, D-272) stay.
- The review of slice 7: the executor's report misreads the padlock's source commit; `credits.ts` was edited before the styleguide was read.

## Findings outside the task's scope

- D-149 gives the padlock circle a frame in `divider`, which D-40's meaning of that role does not cover, and D-40 is at its 600-word limit (the task that writes D-40 whole will meet it).
- Parts shared with other screens differ from the mockup (section headings, page side padding, the account menu on the phone) — they belong to the shared look.
- D-330's *Rationale* says the tutorial leads to „Wybierz mapę →”; not checked (the tutorial is a later task).
- Old class names stay: `maps-who-mark`, `maps-who-mark-note`, `maps-card-warning`; the file name `tests/sim/map-card.test.mjs`; some comment lines were over the width before this change.
- The phone measure lists three containers because the bar reaches the window's edges, with no sideways scroll.

## Course of the cycle

- **Task and sources:** the plan item „mapy” of `plan_projektu_4_loop2.md`: the screen Mapy as strips of the regions, the page of a map and the card „Wyślij na wyprawę” with „Wejdź jako {imię} →”; the task document accepted 2026-12-11, point 19 added 2026-12-12; the definition of fingerprint 1893ae08.
- **Process pin:** c81d2fa3fe762e2ae70ba583d6997a361b1c0e72, unchanged.
- **Spec:** none; the task left no design choice open.
- **Route:** planned slices, since one agent cannot hold the change.
- **Plan:** 26 slices and 51 rows of foundation entries (in the committed record).
- **Choices:** 18 recorded in the questions table (in the committed record).
- **Blocking findings left:** none; the one that remained after its fix (the card at the opening) was decided by you before the request opened.
- **Record:** added once the record is committed
