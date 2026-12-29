**State: ready** — corrected for your answer to an item and refreshed from the target branch at your request; item 1 waits for your answer, and CI on this request is the final run of all tests.

## What you will see

In the rule panel, where an action or a condition takes a thing and there are more than eight things to pick from, the pick now has a field "szukaj rzeczy", the names of the kinds of things in a row under it, and the things of one kind under them. When the pick opens, you see the kind of the thing the rule holds. Typing part of a name finds things from all kinds, also without Polish letters ("wlocz" finds "Włócznia"). A shorter pick looks as before. The search on the screen Mapy now also takes Polish letters for plain ones.

The mage's lantern, added meanwhile, stands among the tools. An older error is also fixed: choosing "Idź" or "Wyczuj" in a new rule about a thing that lies on no map, such as the spear, no longer stops the screen; the action starts from the first thing it can take.

![the pick by kinds on a phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-phone.png?raw=true)
![the search for "wlocz" on a phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/search-phone.png?raw=true)
![the pick by kinds on a computer](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-computer.png?raw=true)

### Underneath

Each thing in the game's data now has one kind, and the game cannot be built with a thing that has none. The two search fields share one way of comparing names.

## For you to decide

### Needed from you

none

### Fix or let through

1. After the newest changes of the game were taken in, two things were not tried in a running game: the list of things of the action "Zapal", and "Wyczuj" on the phone layout. If the list of "Zapal" were wrong, a player would see a thing under a wrong kind or miss it. Checking now costs a few minutes of yours, and a round of correction only if something is wrong; undoing it, nothing. A task for it leaves them unchecked until then; undoing it, nothing. Letting it through costs nothing now and a later correction if a player meets a fault. I recommend letting it through, since "Zapal" uses the same list as the actions that were tried. Weak point: that rests on reading the code, not on seeing the screen. Check in this request, make a task of it, or let it through? Steps to check by hand:
   1. Open a program of a craftsman who knows fire, and add a rule.
   2. Choose the action "Skrzesaj — rzecz" or "Zapal" and look at the things offered.
   3. You should see things that can be lit, each with a readable name; a long list should have kinds and the search field.

   (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The name of the magnifying glass icon on the screen with the authors of the icons now reads "szukanie mapy, zasobu albo rzeczy", because the same icon now stands at the search of things. Keeping the old name would have named only half of its use.
3. The rule that no pick of the rule panel holds a row of recently picked things got a new example of behaviour that keeps it, which later changes are compared with: the old example said the pick of actions has no search field, which a test now checks.
4. This correction answered the question about the older error, as given by the session you named to answer for you (you did not confirm it yourself), and the cycle judged that the game's rules already required what it changed; it also refreshed the branch from the target branch, which the cycle judged nothing about. The same session let the other items through: the cases never tried in a running game, the check that damages the code, and the long test run.

## Cost

About 2 hours 24 minutes of agents' work, of which 1 hour 52 minutes was waiting for builds and tests. The author worked on Claude Sonnet 5.6, the reviewers on Claude Opus 5.6. About 71 million tokens, of which 69 million were read from cache. One round of correction after review and one correction after the request opened. The table of stages is in the record of the cycle, linked at the bottom. A few directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle survives. The work on the cook and the lantern is already taken in. The other work adding things from the furnace (an iron pickaxe and a breastplate) is not merged yet: merge this request first, and that work then gives its new things a kind on its side.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — poprawione po odpowiedzi na punkt i odświeżone z gałęzi głównej na Twoją prośbę; punkt 1 czeka na Twoją odpowiedź, a CI tego PR jest ostatecznym przebiegiem wszystkich testów.

## Co zobaczysz

W panelu reguły, gdy czynność albo warunek bierze rzecz i do wyboru jest więcej niż osiem rzeczy, wybór ma teraz pole „szukaj rzeczy”, pod nim nazwy rodzajów w rzędzie, a pod nimi rzeczy jednego rodzaju. Po otwarciu widać rodzaj rzeczy, którą reguła ma. Wpisanie fragmentu nazwy znajduje rzeczy ze wszystkich rodzajów, także bez polskich liter („wlocz” znajduje „Włócznia”). Krótszy wybór wygląda jak dotąd. Szukanie na ekranie Mapy też nie odróżnia już polskich liter od zwykłych. Zrzuty ekranu są wyżej, w części angielskiej.

Latarenka maga, dodana w międzyczasie, stoi w narzędziach. Naprawiony jest też starszy błąd: wybranie „Idź” albo „Wyczuj” w nowej regule o rzeczy, która nie leży na żadnej mapie (np. włóczni), nie psuje już ekranu; czynność zaczyna od pierwszej rzeczy, którą może wziąć.

### Pod spodem

Każda rzecz w danych gry ma teraz jeden rodzaj i gry nie da się zbudować z rzeczą bez rodzaju. Oba pola szukania porównują nazwy w ten sam sposób.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Po wzięciu najnowszych zmian gry nikt nie sprawdził w działającej grze dwóch rzeczy: listy rzeczy przy czynności „Zapal” i „Wyczuj” w układzie telefonu. Gdyby lista „Zapal” była błędna, gracz zobaczyłby rzecz w złym rodzaju albo jej nie znalazł. Sprawdzenie teraz kosztuje kilka Twoich minut, a rundę poprawki tylko gdy coś jest źle; cofnięcie nic. Zadanie zostawia to niesprawdzone do czasu jego zrobienia. Przepuszczenie nie kosztuje nic teraz, a później poprawkę, jeśli gracz trafi na błąd. Rekomenduję przepuścić, bo „Zapal” korzysta z tej samej listy co czynności sprawdzone. Słaby punkt: to wynika z lektury kodu, nie z obejrzenia ekranu. Sprawdzić teraz, zrobić zadanie czy przepuścić? Kroki do sprawdzenia ręcznie:
   1. Otwórz program rzemieślnika, który zna ogień, i dodaj regułę.
   2. Wybierz czynność „Skrzesaj — rzecz” albo „Zapal” i obejrzyj proponowane rzeczy.
   3. Powinny być rzeczy, które da się podpalić, z czytelnymi nazwami; długa lista powinna mieć rodzaje i pole szukania.

### Przyjmujesz przez scalenie

Scalenie przyjmuje poniższe; jeśli któreś nie pasuje, napisz które.

2. Nazwa ikony lupy na ekranie z autorami ikon brzmi teraz „szukanie mapy, zasobu albo rzeczy”, bo ta sama ikona stoi przy szukaniu rzeczy. Stara nazwa mówiłaby tylko o połowie użyć.
3. Reguła, że żaden wybór w panelu reguły nie ma rzędu ostatnio wybranych, dostała nowy przykład zachowania zgodnego z nią, z którym będą porównywane późniejsze zmiany: stary mówił, że wybór czynności nie ma pola szukania, a to sprawdza już test.
4. Ta poprawka odpowiada na pytanie o starszy błąd, a odpowiedź dała sesja, którą wskazałeś do odpowiadania za Ciebie (sam jej nie potwierdziłeś); cykl uznał, że reguły gry już wymagały tego, co zmieniono. Gałąź odświeżono też z głównej, czego cykl nie oceniał. Ta sama sesja przepuściła pozostałe punkty: przypadki nigdy nie sprawdzone w grze, sprawdzenie psujące kod i długi przebieg testów.

## Koszt

Około 2 godz. 24 min pracy agentów, z tego 1 godz. 52 min czekania na budowanie i testy. Autor pracował na Claude Sonnet 5.6, recenzenci na Claude Opus 5.6. Około 71 mln tokenów, z tego 69 mln z pamięci podręcznej. Jedna runda poprawek po przeglądzie i jedna poprawka po otwarciu PR. Tabela etapów jest w zapisie cyklu, podlinkowanym na dole. Kilka katalogów wcześniejszych zadań nadal stoi, bo skrypt nie mógł ustalić, czy są już niepotrzebne; nic tu na nie nie czeka.

## Jak scalić

Scal z commitem scalającym, żeby link do zapisu cyklu przetrwał. Praca o kucharzu i latarence jest już wzięta. Druga praca, dodająca rzeczy z pieca (żelazny kilof i napierśnik), nie jest jeszcze scalona: scal najpierw ten PR, a tamta praca nada rodzaj swoim rzeczom u siebie.

</details>

## Technical changes

- A player-facing refactor first, with no behaviour change: the grid of a pick and its group pills moved to `src/browser/view/pick-grid.tsx` (39415b879).
- The feature (842b19590): each item has a `group` and `ITEM_GROUPS` lists the kinds (`src/browser/sim/data/`); `thing-pick.tsx` draws the field and the kinds; `name-search.ts` compares names for both searches; `search-field.tsx` is shared with the screen Mapy.
- The fix of the review (9106bd50f, b1ae16e08): the pick of a condition starts anew when another condition comes under it, by a count of replaced conditions used as its key; the icon mask of the search field is drawn by `IconMask`; the icon's credit names both searches.
- The return step (def2fa2ff): the example pair of D-299 and one test comment.
- Correction 1 (06a77e818): `actionOn` starts no action on the map from a thing that lies on no map, „Idź” and „Wyczuj” alike, with a test that failed before.
- The renumbering (957e30ec4: D-1016 to D-1018), the merge of main with pull request 287 (a7b1ec2e1; one conflict in a test, no change a user sees), the move of six rows to `item-rows-clothing.ts` because `items.ts` passed 800 lines (2953d96ce) and the lantern in the tools' tests (fc5e83248).

## Checks

1. The final gate is the CI run on the last head of this request, running `npm test`. No full gate ran on the cycle's own system.
2. The CI run on the head before the correction (8d9950b69) passed in all four parts. Focused runs on the change all passed at b1ae16e08: 383 screen tests, 127 quality tests, 7 invariant files, type check, build, lint, size rules, foundation check and instruction check. `tests/browser/` and the other invariant files were not run locally.
3. Own-work check of the author: "wlocz" finds "Włócznia" — it fails without the replacement of "ł" and passes with it. Of the fix: the pick starts anew on every way another condition can come under it, a move of a neighbour row included.
4. The walk (author, computer 1280×720 and emulated phone 360×740) passed all its cases. Not checked: a real phone and its keyboard, Firefox, Safari, the "Postęp" list with a Polish query, a Polish letter typed. The fix of the review was not walked in a browser. Walk of correction 1: „Idź” and „Wyczuj” on computer, „Idź” on the phone layout, all pass. Walk after the merge (cook's rules): all pass; „Zapal” and „Tu leży” not walked.
5. Mutation testing of the change of the part simulation: not run (listed by the reviewer of the whole change; the change there is data without logic).
6. Long run: `node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"`, 1093 s, on the uncommitted tree of the authoring stage before 842b19590, through the shared queue; 14 failures from the intended behaviour change, whose tests were then adapted. Other gate runs beside it: not counted.
7. Directories of earlier tasks left standing: `kucharz` (task/kucharz — commits not on origin, not merged); `rzeczy-z-pieca` (task/rzeczy-z-pieca — uncommitted changes, commits not on origin, not merged); `testy-karty-i-python` (task/testy-karty-i-python — uncommitted changes); `base` (detached — a base copy named for no task).
8. Form check of the description: `request_check.py`, exit 0. Private paths: `private_paths_check.py`, exit 0 on the description and on the record's copy. Images in the copy: `image_files_check.py`, exit 0. Process remarks: `remarks_check.py --apply` on the original and without it on the copy, exit 0.

9. After the merge: the view and sim run on 2953d96ce had one failure of 7858, a test that did not list the lantern, fixed in fc5e83248 and rerun alone; the full run was not repeated (1306 s, over 15 minutes, in 2 processes). `tests/quality` 127 pass.

## Foundation entries

- D-1018 (new), `projected` and `row 1`: a pick of a thing with more than eight things sets them in named groups by kind, showing first the kind of the thing the rule holds.
- D-299 (changed), `projected`, rows 3, 4 and 6, and `the cycle's` for its pair: a pick of a thing with more than eight things has a search by name; no pick holds a row of recent picks. Pair — complies: "the pick of actions of a game with every action discovered holding the names of its groups and their cells, with no row „ostatnio” above them"; violates: "a row „ostatnio” above the grid of targets".
- D-325 (changed), `row 3`: the search of the screen Mapy takes each Polish letter for the plain one, "ł" for "l".
- Row 2 is in the data of items, row 5 in the styleguide. No invariant test is changed.

## Minor findings

1. `foundations/decisions.md`, D-299, *Verification* (review of the return step): „No invariant and no test checks that the pick of actions and the pick of a thing hold no row of recent picks” does not draw the boundary of the unchecked part exactly: it leaves out the pick of a place of the gear, and a test already holds part of the pick of a thing.
2. The report of correction 1 says the walk had no console errors, while the console file it kept holds one 401 at `/api/account`, the answer to a visitor not signed in (review of the correction).
3. `src/browser/sim/data/item-rows-clothing.ts:4`: the comment says the type check refuses an unknown field in its rows, which it no longer does after the split; the rows are correct today (review of the merge).

## Findings outside the task's scope

1. `src/browser/view/map-catalog.tsx` (about line 70) and `src/browser/view/region-strips.tsx` (about line 222) each hold their own `IconMask` beside the one of `controls/react-button.tsx`.

## Course of the cycle

- **Task and sources:** the plan item `wybor-rzeczy-w-regule` of the project 6 plan: choose a thing of a rule by its kind or by its name. The project definition at fingerprint 4e34c308; base 7c87b2e14.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7, unchanged.
- **Spec:** none, no open design choice.
- **Route:** one author without a plan; one agent can hold the change.
- **Plan:** none.
- **Correction 1:** the older error of „Idź” (item 8 of the earlier description), answered through the session named for the questions; the record holds the words.
- **Choices:** 3, in the table of questions of the record.
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/tree/e1c1b6077d287468cda01ce89072b95c16423ac6/docs/task-cycles/wybor-rzeczy-w-regule).
