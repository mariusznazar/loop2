**State: ready** — the change is made and reviewed; items 1 to 4 wait for your answer, and CI on this request is the final run of all tests.

## What you will see

In the rule panel, where an action or a condition takes a thing and there are more than eight things to pick from, the pick now has a field "szukaj rzeczy", the names of the kinds of things in a row under it, and the things of one kind under them. When the pick opens, you see the kind of the thing the rule holds. Typing part of a name finds things from all kinds, also without Polish letters ("wlocz" finds "Włócznia"). A shorter pick looks as before. The search on the screen Mapy now also takes Polish letters for plain ones.

![the pick by kinds on a phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-phone.png?raw=true)
![the search for "wlocz" on a phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/search-phone.png?raw=true)
![the pick by kinds on a computer](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-computer.png?raw=true)

### Underneath

Each thing in the game's data now has one kind, and the game cannot be built with a thing that has none. The two search fields share one way of comparing names.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were never tried in a running game: typing into the new field with the keyboard of a real phone, the Firefox and Safari browsers, a Polish word typed into the "Postęp" tab of the screen Mapy, and a search typed with Polish letters. If one of them is wrong, a player finds out: the keyboard may cover the things, or a search may find nothing. Checking them in this request costs some of your time and, if something is wrong, a round of correction with its review; undoing it, nothing. A task for it leaves them unchecked until then; undoing it, nothing. Letting it through costs nothing now and a later correction if a player meets a fault. I recommend letting it through, since the automated tests hold the matching and the screen was tried on a computer and an emulated phone. Weak point: an emulated phone does not show how a real keyboard covers the screen. Check in this request, make a task of it, or let it through? Steps to check by hand:
   1. Open the game on your phone, open a program, open a rule with the condition "Zapas" and its list of things.
   2. Tap the search field and type "kamie": the stone things should stay visible above the keyboard.
   3. Delete the text and type "włó": you should see "Włócznia" and the fibre things.
   4. Open the screen Mapy, tab "Postęp", and type "glebiej": the map "Las — głębiej" should stay.

   (Checks, 4)
2. The check that deliberately damages the game's code to see whether tests notice was not run for this change. In the computing part of the game the change adds only data, the kind of each thing, so a missed fault there is unlikely and would show as a thing listed under a wrong kind. Running it now costs a long run; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through costs nothing. I recommend letting it through, since there is no logic to damage. Weak point: that is a judgment from reading the change, not a measurement. Run it in this request, make a task of it, or let it through? (Checks, 5)
3. An error that was there before this change: in a rule just added with the condition "Zapas" of a thing that lies on no map, such as the spear, choosing the action "Idź" stops the game's screen with "Coś w grze się zepsuło". Anyone who writes such a rule meets it; the new search only makes it quicker to set. It was seen while trying the game and read in the code, not reproduced on the version before this change. It is outside this task. Making a task of it costs a short separate change; undoing it, nothing. Leaving it costs a player a broken screen until a reload; undoing it, nothing. I recommend making a task. Weak point: one more task in a full queue for a case few players may reach. Make a task of it? (Findings outside the task's scope, 1)
4. One test run of the screens and the game's computing took 18 minutes, over the 15 minutes after which you are told. It ran in two processes because of the limit set for this computer in this session, so more processes would likely shorten it. A task "speed up the run of the screen and game tests" would start by measuring how much of the time the two-process limit causes; undoing it, nothing. Letting it through costs nothing now and the same wait in later cycles. I recommend letting it through, since the limit was deliberate. Weak point: the time grows with every new test. Make a task of it? (Checks, 6)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The name of the magnifying glass icon on the screen with the authors of the icons now reads "szukanie mapy, zasobu albo rzeczy", because the same icon now stands at the search of things. Keeping the old name would have named only half of its use.
6. The rule that no pick of the rule panel holds a row of recently picked things got a new example of behaviour that keeps it, which later changes are compared with: the old example said the pick of actions has no search field, which a test now checks.

## Cost

About 1 hour 28 minutes of agents' work, of which 1 hour 5 minutes was waiting for builds and tests. The author worked on Claude Sonnet 5.6, the reviewers on Claude Opus 5.6. About 44 million tokens, of which 42 million were read from cache. One round of correction after review. The table of stages is in the record of the cycle, linked at the bottom. A few directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle survives. Two other pieces of work were adding things to the game at the same time (an iron pickaxe and a breastplate; a small lantern), and none of them was merged when this request opened. If one of them is merged first, its new things need a kind before this request can be built, and the number of the new decision may need changing; if this request is merged first, they need the same on their side.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; punkty od 1 do 4 czekają na Twoją odpowiedź, a CI tego PR jest ostatecznym przebiegiem wszystkich testów.

## Co zobaczysz

W panelu reguły, gdy czynność albo warunek bierze rzecz i do wyboru jest więcej niż osiem rzeczy, wybór ma teraz pole „szukaj rzeczy”, pod nim nazwy rodzajów w rzędzie, a pod nimi rzeczy jednego rodzaju. Po otwarciu widać rodzaj rzeczy, którą reguła ma. Wpisanie fragmentu nazwy znajduje rzeczy ze wszystkich rodzajów, także bez polskich liter („wlocz” znajduje „Włócznia”). Krótszy wybór wygląda jak dotąd. Szukanie na ekranie Mapy też nie odróżnia już polskich liter od zwykłych. Zrzuty ekranu są wyżej, w części angielskiej.

### Pod spodem

Każda rzecz w danych gry ma teraz jeden rodzaj i gry nie da się zbudować z rzeczą bez rodzaju. Oba pola szukania porównują nazwy w ten sam sposób.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Kilku przypadków nikt nie sprawdził w działającej grze: pisania w nowym polu klawiaturą prawdziwego telefonu, przeglądarek Firefox i Safari, polskiego słowa w zakładce „Postęp” na ekranie Mapy i szukania wpisanego z polskimi literami. Jeśli któryś zawodzi, odkryje to gracz: klawiatura może zasłonić rzeczy albo szukanie nic nie znajdzie. Sprawdzenie teraz kosztuje trochę Twojego czasu i ewentualnie rundę poprawki z przeglądem; cofnięcie nic nie kosztuje. Zadanie zostawia to niesprawdzone do czasu jego zrobienia. Przepuszczenie nie kosztuje nic teraz, a później poprawkę, jeśli gracz trafi na błąd. Rekomenduję przepuścić, bo dopasowywanie nazw trzymają testy, a ekran sprawdzono na komputerze i na udawanym telefonie. Słaby punkt: udawany telefon nie pokazuje, jak prawdziwa klawiatura zasłania ekran. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić? Kroki do sprawdzenia ręcznie:
   1. Otwórz grę na telefonie, otwórz program i regułę z warunkiem „Zapas” oraz listę rzeczy.
   2. Dotknij pola szukania i wpisz „kamie”: kamienne rzeczy powinny być widoczne nad klawiaturą.
   3. Skasuj tekst i wpisz „włó”: powinna być „Włócznia” i rzeczy z włókna.
   4. Na ekranie Mapy, w zakładce „Postęp”, wpisz „glebiej”: mapa „Las — głębiej” powinna zostać.
2. Nie uruchomiono sprawdzenia, które celowo psuje kod gry i patrzy, czy testy to zauważą. W części liczącej grę zmiana dodaje same dane (rodzaj każdej rzeczy), więc przeoczony błąd jest mało prawdopodobny i wyglądałby jak rzecz w złym rodzaju. Uruchomienie kosztuje długi przebieg, zadanie — późniejszą sesję, przepuszczenie — nic. Rekomenduję przepuścić, bo nie ma tam logiki do zepsucia. Słaby punkt: to ocena z lektury zmiany, nie pomiar. Uruchomić, zrobić zadanie czy przepuścić?
3. Błąd starszy niż ta zmiana: w świeżo dodanej regule z warunkiem „Zapas” rzeczy, która nie leży na żadnej mapie, np. włóczni, wybranie czynności „Idź” psuje ekran gry („Coś w grze się zepsuło”). Spotka go każdy, kto napisze taką regułę; nowe szukanie tylko przyspiesza jej ustawienie. Widziano go w grze i w kodzie, nie odtworzono na wersji sprzed zmiany. Zadanie kosztuje krótką osobną zmianę; zostawienie — gracz ma zepsuty ekran do przeładowania. Rekomenduję zrobić zadanie. Słaby punkt: kolejne zadanie w pełnej kolejce dla przypadku, na który trafi niewielu. Zrobić zadanie?
4. Jeden przebieg testów ekranów i obliczeń gry trwał 18 minut, powyżej 15 minut, po których dostajesz sygnał. Szedł w dwóch procesach z powodu limitu dla tego komputera w tej sesji, więc więcej procesów pewnie by go skróciło. Zadanie „przyspieszyć przebieg testów ekranów i gry” zaczęłoby od zmierzenia, ile czasu bierze się z tego limitu. Przepuszczenie nie kosztuje nic teraz, a to samo czekanie w kolejnych cyklach. Rekomenduję przepuścić, bo limit był celowy. Słaby punkt: czas rośnie z każdym nowym testem. Zrobić zadanie?

### Przyjmujesz przez scalenie

Scalenie przyjmuje poniższe; jeśli któreś nie pasuje, napisz które.

5. Nazwa ikony lupy na ekranie z autorami ikon brzmi teraz „szukanie mapy, zasobu albo rzeczy”, bo ta sama ikona stoi przy szukaniu rzeczy. Stara nazwa mówiłaby tylko o połowie użyć.
6. Reguła, że żaden wybór w panelu reguły nie ma rzędu ostatnio wybranych, dostała nowy przykład zachowania zgodnego z nią, z którym będą porównywane późniejsze zmiany: stary mówił, że wybór czynności nie ma pola szukania, a to sprawdza już test.

## Koszt

Około 1 godz. 28 min pracy agentów, z tego 1 godz. 5 min czekania na budowanie i testy. Autor pracował na Claude Sonnet 5.6, recenzenci na Claude Opus 5.6. Około 44 mln tokenów, z tego 42 mln z pamięci podręcznej. Jedna runda poprawek po przeglądzie. Tabela etapów jest w zapisie cyklu, podlinkowanym na dole. Kilka katalogów wcześniejszych zadań nadal stoi, bo skrypt nie mógł ustalić, czy są już niepotrzebne; nic tu na nie nie czeka.

## Jak scalić

Scal z commitem scalającym, żeby link do zapisu cyklu przetrwał. Równolegle dwie inne prace dodawały rzeczy do gry (żelazny kilof i napierśnik; latarenkę) i żadna nie była scalona, gdy ten PR powstawał. Jeśli któraś wejdzie pierwsza, jej nowe rzeczy muszą dostać rodzaj, zanim ten PR da się zbudować, a numer nowej decyzji może wymagać zmiany; jeśli ten PR wejdzie pierwszy, to samo trzeba zrobić po ich stronie.

</details>

## Technical changes

- A player-facing refactor first, with no behaviour change: the grid of a pick and its group pills moved to `src/browser/view/pick-grid.tsx` (39415b879).
- The feature (842b19590): each item has a `group` and `ITEM_GROUPS` lists the kinds (`src/browser/sim/data/`); `thing-pick.tsx` draws the field and the kinds; `name-search.ts` compares names for both searches; `search-field.tsx` is shared with the screen Mapy.
- The fix of the review (9106bd50f, b1ae16e08): the pick of a condition starts anew when another condition comes under it, by a count of replaced conditions used as its key; the icon mask of the search field is drawn by `IconMask`; the icon's credit names both searches.
- The return step (def2fa2ff): the example pair of D-299 and one test comment.
- `src/browser/sim/data/items.ts` holds about 775 counted lines of the 800 allowed: the items the parallel work adds may push it over, and then its rows need a second file.

## Checks

1. The final gate is the CI run on the last head of this request, running `npm test`. No full gate ran on the cycle's own system.
2. Focused runs on the change all passed at b1ae16e08: 383 screen tests, 127 quality tests, 7 invariant files, type check, build, lint, size rules, foundation check and instruction check. `tests/browser/` and the other invariant files were not run locally.
3. Own-work check of the author: "wlocz" finds "Włócznia" — it fails without the replacement of "ł" and passes with it. Of the fix: the pick starts anew on every way another condition can come under it, a move of a neighbour row included.
4. The walk (author, computer 1280×720 and emulated phone 360×740) passed all its cases. Not checked: a real phone and its keyboard, Firefox, Safari, the "Postęp" list with a Polish query, a Polish letter typed. The fix of the review was not walked in a browser.
5. Mutation testing of the change of the part simulation: not run (listed by the reviewer of the whole change; the change there is data without logic).
6. Long run: `node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"`, 1093 s, on the uncommitted tree of the authoring stage before 842b19590, through the shared queue; 14 failures from the intended behaviour change, whose tests were then adapted. Other gate runs beside it: not counted.
7. Directories of earlier tasks left standing: `kucharz` (task/kucharz — commits not on origin, not merged); `rzeczy-z-pieca` (task/rzeczy-z-pieca — uncommitted changes, commits not on origin, not merged); `testy-karty-i-python` (task/testy-karty-i-python — uncommitted changes); `base` (detached — a base copy named for no task).
8. Checks of the description and of the record's copy: filled in when the record is committed.

## Foundation entries

- D-1016 (new), `projected` and `row 1`: a pick of a thing with more than eight things sets them in named groups by kind, showing first the kind of the thing the rule holds.
- D-299 (changed), `projected`, rows 3, 4 and 6, and `the cycle's` for its pair: a pick of a thing with more than eight things has a search by name; no pick holds a row of recent picks. Pair — complies: "the pick of actions of a game with every action discovered holding the names of its groups and their cells, with no row „ostatnio” above them"; violates: "a row „ostatnio” above the grid of targets".
- D-325 (changed), `row 3`: the search of the screen Mapy takes each Polish letter for the plain one, "ł" for "l".
- Row 2 is in the data of items, row 5 in the styleguide. No invariant test is changed.

## Minor findings

1. `foundations/decisions.md`, D-299, *Verification* (review of the return step): „No invariant and no test checks that the pick of actions and the pick of a thing hold no row of recent picks” does not draw the boundary of the unchecked part exactly: it leaves out the pick of a place of the gear, and a test already holds part of the pick of a thing.

## Findings outside the task's scope

1. „Idź” on a thing that lies on no map throws `program: resource spear is not a resource of the map` (`actionOn` in `src/browser/view/action-suggestion.ts:53-60`, `targetableResources` in `program-editor.ts:242-250`). Older than the change; seen in the walk, not reproduced on the base.
2. `src/browser/view/map-catalog.tsx` (about line 70) and `src/browser/view/region-strips.tsx` (about line 222) each hold their own `IconMask` beside the one of `controls/react-button.tsx`.

## Course of the cycle

- **Task and sources:** the plan item `wybor-rzeczy-w-regule` of the project 6 plan: choose a thing of a rule by its kind or by its name. The project definition at fingerprint 4e34c308; base 7c87b2e14.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7, unchanged.
- **Spec:** none, no open design choice.
- **Route:** one author without a plan; one agent can hold the change.
- **Plan:** none.
- **Choices:** 2, in the table of questions of the record.
- **Blocking findings left:** none.
- **Record:** added when the record is committed.
