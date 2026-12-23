**State: ready** — the change is made, reviewed and tested; four items under *Fix or let through* wait for your answer, and merging accepts the rest.

## What you will see

- The game bends item names correctly: „Włócznia pękła”, „Bierze włócznię z plecaka do ręki”, „Zakłada czapkę z włókna”.
- On the screen of knowledge the bar of tabs stays above the tiles while you scroll, on a computer and on a phone. The account menu stays above the bar.
- A person stopped by the limit of new accounts reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”
- In the first tutorial window the first two boxes have a quiet frame and the arrows are grey.
- The preview of four skill branches shows only the change, such as „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”. With „Druga skóra” bought, two tiles say „Nic nie dodaje przy „Drugiej skórze””.
- After a loop run, gear you took off goes into the chest before the loot. „Zdejmij” in a loop now refuses when the chest is full, also counting pieces already taken off.

The tutorial window on a computer, before and after:

![before, computer](https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/before-computer.png?raw=true)
![after, computer](https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/after-computer.png?raw=true)

On a phone, before and after:

![before, phone](https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/before-phone.png?raw=true)
![after, phone](https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/after-phone.png?raw=true)

### Underneath

Every item now carries a gender and two more forms of its name. Three tests that failed at random are written down, and the screen measurement for phones is a file of its own.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some of the changed behaviour was never looked at in the running game: the word „Zakłada”, „pękła” after a break, „Bierze włócznię”, the order of gear and loot after a loop run, the sentence of the login limit, and the account menu over screens other than knowledge. If one is wrong, you see it when it first happens in play. Running these in this request costs one more session with the game and a review; undoing it, nothing. A task costs the same later; undoing it, nothing. Letting it through costs nothing today; undoing it, a later fix. I recommend letting it through, since automated tests hold all of these but the menu over other screens. Its weak point: a test reads text and layers, not what you see. Run it now, make a task of it, or let it through? (Checks, 4)
   1. Open the game, put a spear in the backpack and add a rule that puts it on.
   2. Start a run and read the line „Teraz” and the chronicle: you should see „Zakłada włócznię”.
   3. Fight until the spear breaks: the chronicle should say „Włócznia pękła”.
   4. In a loop with a full chest, take a piece off: the game should refuse with „skrzynka pełna”.
   5. Open the account menu on the screens Siedziba and Mapy: every entry should be clickable.

2. The mutation check (a tool that breaks the code on purpose to see whether a test notices) does not start with the project's own settings: its first test run times out. The reviewer ran it with a chosen set of simulation tests instead, and found nothing this change must fix. The next change of the simulation will meet the same wall, and the new rule of this request asks for that run. Fixing it in this request costs an unknown time on the tool's settings and a review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through leaves each reviewer to improvise; undoing it, nothing. I recommend making a task, since the cause is not known yet. Its weak point: until then each run uses a list of tests chosen by hand. Fix it now, make a task of it, or let it through? (Checks, 3)

3. Seen while walking the game on a phone, outside this task: the fold buttons of the skill trees, „Zwiń grupę” during a run and „Autorzy grafiki” on the login card are 40 by 40 points, below the 48 the project asks for. A player can miss them with a finger. A task costs a later session; undoing it, nothing. Doing nothing costs the occasional miss; undoing it, nothing. I recommend a task, since the size rule is already set. Its weak point: nobody reported it as a nuisance. Make a task of it? (Findings outside the task's scope, 2)

4. The review of the whole change did not read all the written rules it listed. It read about 62 of 125 in full (mostly without their reasons), left about 55 unread and saw 398 others by title; the second review then read in full the seven that bear on the change. A rule broken by the change could go unnoticed, and whoever works on that area later would meet it. A fresh reviewer now costs one more review and a possible fix; undoing it, nothing. A task costs the same later; undoing it, nothing. Letting it through costs nothing today; undoing it, a later fix. I recommend letting it through, since both reviews found no break in the rules that concern these screens. Its weak point: the unread ones were judged irrelevant by title only. Read the rest now, make a task of it, or let it through? (Checks, 7)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The account menu was moved one layer up, which the task did not ask for: the new layer of the bar of tabs covered „Wyślij ponownie” in the menu. The other way was a rule for the knowledge screen only.
6. The written rule about previews says the same as the task, in shorter words, so that it fits its length limit. The rule about the mutation check reads a changed line outside any function as its whole statement.
7. Written rules you have not seen in this form: a new fact that the mutation tool needs a first and a last line and only breaks code lying wholly inside them; examples with „włócznia” and „obrażenia” added to the rules about chronicle words and previews; and the rule about refusals now says that it covers refusals by a limit or by the busy password check.
8. Two tests that guard permanent rules of the product changed: „Zdejmij” in a loop is now refused with a full chest, and the account limit answers with its own sentence. Tests that quote rules about item names, gear, previews and refusals were updated to the new wording.

## Cost

About 1 h 17 min of agent work, about 51 million tokens (mostly cached): Claude Sonnet 5.6 wrote the change, Claude Opus 5.6 reviewed it. Three review rounds: one found two stale texts and was fixed, the others passed. The table of stages is in the record (link below).

Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits: the link to the record survives only then. The foundation of the project has waited for a review through 118 merges since the last one; the task „Przegląd fundamentu loop2” in your list covers it, and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona, przejrzana i przetestowana; cztery punkty w „Poprawić czy przepuścić” czekają na Twoją odpowiedź, a resztę przyjmujesz scaleniem.

## Co zobaczysz

- Gra poprawnie odmienia nazwy rzeczy: „Włócznia pękła”, „Bierze włócznię z plecaka do ręki”, „Zakłada czapkę z włókna”.
- Na ekranie wiedzy pasek zakładek zostaje nad kaflami przy przewijaniu, na komputerze i telefonie. Menu konta zostaje nad paskiem.
- Osoba zatrzymana limitem nowych kont czyta „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”
- W pierwszym oknie samouczka dwa pierwsze pola mają cichą ramkę, a strzałki są szare.
- Podgląd czterech gałęzi umiejętności pokazuje samą zmianę, jak „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”. Przy kupionej „Drugiej skórze” dwa kafelki mówią „Nic nie dodaje przy „Drugiej skórze””.
- Po przejściu pętli rzeczy, które zdjąłeś, wchodzą do skrzynki przed łupem. „Zdejmij” w pętli odmawia przy pełnej skrzynce i liczy też rzeczy już zdjęte.

Zrzuty okna samouczka przed zmianą i po niej stoją wyżej.

### Pod spodem

Każda rzecz ma teraz rodzaj i dwie dodatkowe formy nazwy. Trzy losowo padające testy są zapisane, a pomiar układu na telefonie jest osobnym plikiem.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Części zmienionych zachowań nie obejrzano w działającej grze: słowa „Zakłada”, „pękła” po pęknięciu, „Bierze włócznię”, kolejności wyposażenia i łupu po pętli, zdania limitu logowania i menu konta nad ekranami innymi niż wiedza. Jeśli coś jest źle, zobaczysz to przy pierwszym wystąpieniu w grze. Sprawdzenie w tej prośbie to jeszcze jedna sesja z grą i przegląd; cofnięcie: nic. Zadanie kosztuje to samo później; cofnięcie: nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie: późniejsza poprawka. Polecam przepuścić, bo testy automatyczne trzymają wszystko poza menu nad innymi ekranami. Słaby punkt: test czyta tekst i warstwy, nie to, co widzisz. Sprawdzić teraz, zrobić zadanie czy przepuścić? (Checks, 4)
   1. Otwórz grę, włóż włócznię do plecaka i dodaj regułę, która ją zakłada.
   2. Rozpocznij przejście i przeczytaj wiersz „Teraz” oraz kronikę: powinno być „Zakłada włócznię”.
   3. Walcz, aż włócznia pęknie: kronika powinna napisać „Włócznia pękła”.
   4. W pętli przy pełnej skrzynce zdejmij rzecz: gra powinna odmówić słowami „skrzynka pełna”.
   5. Otwórz menu konta na ekranach Siedziba i Mapy: każda pozycja powinna dać się kliknąć.

2. Test celowo wprowadzonych błędów (narzędzie, które psuje kod i patrzy, czy test to zauważy) nie rusza z ustawieniami projektu: pierwszy przebieg testów przekracza czas. Recenzent uruchomił go z wybranym zestawem testów symulacji i nie znalazł nic do poprawienia w tej zmianie. Następna zmiana symulacji trafi na to samo, a nowa reguła z tej prośby każe to uruchamiać. Naprawa w tej prośbie to nieznany czas na ustawienia narzędzia i przegląd; cofnięcie: nic. Zadanie to późniejsza sesja; cofnięcie: nic. Przepuszczenie zostawia recenzentom improwizację; cofnięcie: nic. Polecam zadanie, bo przyczyna nie jest znana. Słaby punkt: do tego czasu testy do przebiegu wybiera się ręcznie. Naprawić teraz, zrobić zadanie czy przepuścić? (Checks, 3)

3. Zauważone przy przejściu po grze na telefonie, poza tym zadaniem: przyciski zwijania drzew umiejętności, „Zwiń grupę” w czasie przejścia i „Autorzy grafiki” na karcie logowania mają 40 na 40 punktów, mniej niż wymagane 48. Gracz może w nie nie trafić palcem. Zadanie to późniejsza sesja; cofnięcie: nic. Brak działania to okazjonalne nietrafienie; cofnięcie: nic. Polecam zadanie, bo reguła rozmiaru już jest. Słaby punkt: nikt nie zgłosił, że to przeszkadza. Zrobić z tego zadanie? (Findings outside the task's scope, 2)

4. Przegląd całej zmiany nie przeczytał wszystkich reguł, które sobie wypisał. Przeczytał w całości około 62 ze 125 (przeważnie bez uzasadnień), około 55 nie przeczytał, a 398 innych widział po tytułach; drugi przegląd przeczytał w całości siedem dotyczących zmiany. Złamana reguła mogłaby przejść niezauważona i natrafiłby na nią ktoś, kto później ruszy ten obszar. Świeży recenzent teraz to jeszcze jeden przegląd i ewentualna poprawka; cofnięcie: nic. Zadanie kosztuje to samo później; cofnięcie: nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie: późniejsza poprawka. Polecam przepuścić, bo oba przeglądy nie znalazły złamania reguł tych ekranów. Słaby punkt: nieprzeczytane uznano za nieistotne po samym tytule. Doczytać teraz, zrobić zadanie czy przepuścić? (Checks, 7)

### Przyjmujesz scaleniem

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

5. Menu konta przeniesiono o warstwę wyżej, o co zadanie nie prosiło: nowa warstwa paska zakładek zakrywała „Wyślij ponownie”. Inną drogą była reguła tylko dla ekranu wiedzy.
6. Zapisana reguła o podglądach mówi to samo co zadanie, krócej, żeby zmieścić się w limicie długości. Reguła o teście celowo wprowadzonych błędów traktuje zmienioną linię poza funkcją jako całą instrukcję.
7. Reguły, których nie widziałeś w tym brzmieniu: nowy fakt, że narzędzie potrzebuje pierwszej i ostatniej linii i psuje tylko kod mieszczący się w nich w całości; przykłady z „włócznią” i „obrażeniami” dodane do reguł o kronice i podglądach; a reguła o odmowach mówi teraz, że obejmuje odmowy z limitu i z zajętego sprawdzania haseł.
8. Zmieniły się dwa testy pilnujące stałych reguł produktu: „Zdejmij” w pętli odmawia przy pełnej skrzynce, a limit zakładania kont odpowiada własnym zdaniem. Testy cytujące reguły o nazwach rzeczy, wyposażeniu, podglądach i odmowach dostały nowe brzmienie.

## Koszt

Około 1 h 17 min pracy agentów, około 51 milionów tokenów (w większości z pamięci podręcznej): zmianę napisał Claude Sonnet 5.6, przeglądy zrobił Claude Opus 5.6. Trzy rundy przeglądu: jedna znalazła dwa nieaktualne teksty i została poprawiona, pozostałe przeszły. Tabela etapów jest w zapisie cyklu (link niżej).

Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity: tylko wtedy przetrwa link do zapisu cyklu. Fundament projektu czeka na przegląd od 118 scaleń; obejmuje go zadanie „Przegląd fundamentu loop2” na Twojej liście i nic w tej prośbie na to nie czeka.

</details>

## Technical changes

- `f35a0004` — the game fixes: item forms in `src/browser/sim/data/items.ts` and `resources.ts`, sentences in `view/combat-line.ts`, `chronicle-entries.ts`, `now-lines.ts`, the layer of the Wiedza bar, the account-limit sentence in `src/server/account-routes.ts` and `account-policy.ts`, the tutorial drawing, previews, the order of gear and loot in `sim/loop.ts` and the refusal in `sim/gear.ts`, with their decisions and tests.
- `cc6e035f` — the phone measure as `phone-measure.js` in both copies of the play skill.
- `312d97de` — three entries of `tests/flaky-tests.md`.
- `ff6bec97` — `.github/workflows/**` checked out with LF.
- `496422cf`, `4e59e2ff` — the account menu at layer 2 and the test that expects it.
- `8182c301` — the fix of the review's findings: two stale texts, the wording of D-102, one assertion, one stale comment.
- `aa93e981` — the return step: the environment fact `stryker-mutation-range`.

## Checks

1. **The final gate is CI on the last head**; the full `npm test` was not run on this computer. The list of tests failing before the change is empty, taken from request #233 (the tree of the base `c7bb6455` equals the tree of its merged head).
2. **Node tests:** `npm run build` and `node --test` of all four Node test folders on `4e59e2ff`, exit 0, 5893 pass. The fix `8182c301` changed one comment in product code and test files, which passed; the whole run was not repeated. `foundation_check.py` and `check_instructions.py` exit 0, the quality tests exit 0. Tests seen failing before their code: the two gear losses, the account-limit sentence, the layers, the previews; for the new tests of the name forms no failing run was recorded.
3. **Mutation run.** With the repository's configuration StrykerJS stopped on "Initial test run timed out!" after about 5 minutes and tested no mutant. With copies of the configuration and chosen simulation test files: code 132 mutants, 118 killed, 13 survived, 1 without coverage; data 4 of 4 killed. The reviewer judged no survivor a gap of this task.
4. **Walk of the running game** (local start, computer and phone). Seen: the tutorial window, the Wiedza bar, the account menu over Wiedza, the refusal of „Zdejmij” in a loop, the previews, „Druga skóra”, the sixth account. Not seen: „Zakłada”, the gender of „pękł”, the accusative at a refill, the order of gear and loot, the login-limit sentence, the menu over other screens. The browser console was not saved.
5. **Phone measure:** no sideways page scroll; it lists the fold buttons of 40×40 and the sideways scroll of the Wiedza tabs inside their row.
6. **Own-work check:** the author named the bar of tabs as the likeliest miss, found the menu under it and fixed it.
7. **Reading of the review of the whole change:** about 62 of 125 listed decisions read in full as the index prints them, about 55 unread, 398 by heading; D-199, D-276, D-379, D-416, D-463, D-482 and D-496 read whole in the review of the fix. `guidelines/styleguide-browser-view.md` not read whole.
8. **Form of the description, private paths:** `request_check.py` exit 0, `private_paths_check.py` exit 0.
9. **Working copies left:** none. **Directories of earlier tasks kept:** `scena-na-three-js` (branch `task/scena-na-three-js`, commits not on origin, not merged), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task), `zapis-po-zgubionej-odpowiedzi` (branch `task/zapis-po-zgubionej-odpowiedzi`, uncommitted changes, not merged).

## Foundation entries

- D-340 — the cycle's (rows 1, 3, with added pairs): an item's name in a sentence stands in the accusative and „pękł” takes its gender. Pair: „Bierze włócznię z plecaka do ręki”, „Włócznia pękła”.
- D-334 — the cycle's (rows 3, 4, with an added pair): „Teraz” reads „Zakłada {rzecz}”, and `running` also frames the action on the drawing. Pair: „Zakłada włócznię”.
- D-199 — the cycle's (rows 6, 9, reworded to fit, with an added pair): four branches preview the change alone, and under „Druga skóra” two tiles say they add nothing. Pair: „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”.
- D-444 — row 2: every item has a gender, an accusative and an instrumental.
- D-102 — row 5, its sentence narrowed by the review's finding: the account limit has its own sentence, every other refusal by a limit or the busy check keeps the old one.
- D-460 — rows 7, 8: gear enters the chest before loot, „Zdejmij” counts the waiting pieces, a later loss stays possible and silent.
- D-461 — projected: only putting on another piece needs no room.
- D-432 — row 10: the author of a change adds the register entry in the same request.
- D-94 — row 11: the reviewer of the whole change runs StrykerJS on whole changed functions.
- D-75, D-88 — row 12: permanent browser tests wait for the end of the craftsman's project.
- `stryker-mutation-range` — the cycle's: StrykerJS reads a range only with a start and an end line and mutates only code wholly inside it.
- Row 13 goes to the skill `loop2-play`.
- Invariant tests altered: `tests/sim/over-limit.test.mjs` (`over-limit-game-state`), `tests/http.test.mjs` (`account-attempt-limits`). Tests holding sentences of D-102, D-460, D-199, D-340, D-334 and D-444 by `decision:` lines were added or altered in `tests/http.test.mjs`, `tests/sim/` and `tests/view/`. No surface altered, no *Violated* mark set or cleared.

## Minor findings

1. A quotation in the new environment fact is a fragment with a stray closing bracket; the words stand in the source and support the sentence. Reviewer: "no reader is misled" (`foundations/environment_facts.md`, the fact `stryker-mutation-range`).

## Findings outside the task's scope

1. The account menu was raised a global layer instead of isolating the screens of Postać and Wiedza, so it shares a layer with the over-screen and depends on page order. Reviewer: "I found no visible harm" (`src/browser/styles.css`).
2. Fold buttons of 40×40 on a phone, below the 48 px of D-396: on Postać, „Zwiń grupę” on the map run, „Autorzy grafiki” on the login card. Found in the author's walk.

## Course of the cycle

- **Task and sources:** an independent task, the document of 2026-12-23 in the author's backlog; it matched `main` at `c7bb6455`.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none, no open design choice.
- **Route:** one author without a plan: fifteen small items, each with its words and place given.
- **Plan:** none.
- **Choices:** 3 in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** written and checked after this commit.
