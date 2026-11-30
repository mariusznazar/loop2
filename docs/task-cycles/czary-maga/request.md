**State: draft** — the final run of the product's tests (CI) has not finished on this request yet; two of the items below wait for your answer, the rest you accept by merging.

## What you will see

The mage now has five new spell trees besides the fire spell, and each spell is something the player writes into the program like any other action.

- **Otul** wraps the mage in warmth for an hour of game time: the body gains a little heat every minute wherever the mage stands, the note under the temperature reads „otulina {n} min", the temperature frame turns amber, and the scene shows a warm glow round the mage while it lasts. With the branch „Druga skóra" the wrap does not run out with time; it breaks after three blows of a creature.
- **Iskra**, **Podmuch** and **Zawierucha** are spells of combat. Iskra hits for 6 (12 when fully trained). Podmuch ends the fight by flight, and the next attack may come after half the usual waiting time. Zawierucha makes the creature lose its next two turns. With the branch „Rozbłysk" the mage acts first in every turn. The record under the scene tells each of these in the new words („Mag rzuca iskrę…", „Wilk zbiera się z ziemi", „Wilk odleciał — starcie przerwane.").
- **Wyczuj — {thing}** reveals the nearest hidden field (within two steps, the mage's own field included) on which that thing lies. **Odnów — {thing}** takes four blows of wear off the club the mage holds in its main hand, and refuses with „nic do naprawy" when there is nothing worn to mend.
- A spell costs nature energy, taken when the spell is done; with too little energy the program passes the rule over, with the reason „brak energii natury: {have} z {need}".
- The rule picker has a sixth group „Czary" (Otul, Wyczuj, Odnów); the combat spells stand in „Żywność i walka" after „Odskocz"; every spell has an icon and its price in brackets. The screens „Postać" and „Wiedza" show the five new trees with their branches.
- Each spell shows up in the Understanding when its trigger first happens: Otul at the first chill, Wyczuj at the first finished exploration, Iskra and Podmuch at the first wolf attack, Odnów at the first club made, Zawierucha with its tree.
- The shape of the saved game changed, so a game saved before this change is discarded when loaded (see the items below).

![The rule picker with the new group of spells](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-rule-pick-spells.png?raw=true)

![The body row while Otulina lasts](https://github.com/mariusznazar/screenshots/blob/8ee772067fa7e18da020c13f45746fe0a2a9c888/loop2/czary-maga/czary-maga-slice8-otulina-note.png?raw=true)

![The warm glow round the mage, drawn in whole scene pixels, enlarged four times](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-stick-672-zoom4.png?raw=true)

![The glow in the scene at its usual size](https://github.com/mariusznazar/screenshots/blob/5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7/loop2/czary-maga/otulina-glow-stair-stick-672.png?raw=true)

![The record of a fight in which the mage acted first and the creature lost a turn](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-record-creature-first-lost-turn.png?raw=true)

![The screen Wiedza with the new spell trees](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-wiedza-spell-trees.png?raw=true)

![The club that wore out, ready to be mended by the rope or by the spell](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-club-run-worn6.png?raw=true)

![The same screens at the width of a phone: the rule picker](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-rule-pick-spells.png?raw=true)

### Underneath

The spells are new rules of the simulation (a lasting wrap on the body, a flight from a fight, lost turns, revealing a field, mending a worn piece) that read their numbers from the game's data, and the saved game now stores what they leave in the state; the screens, the icons and two new reference programs follow.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some parts of the running game were checked only on states put together for the check, not played, and in one browser. The 12 and 6 lost blows of the club, the attack at minute 181 and the second club in the backpack were composed; the chest with two clubs, the end window of a finished map and Firefox, Edge and Safari were not checked at all. If something is wrong there, a player sees a wrong number of blows or a misdrawn screen, not a crash. Checking them in this request costs a session of play and a round of review; undoing it, nothing. Making a task of it leaves them unchecked until someone plays; undoing it, nothing. Letting it through accepts the risk; undoing it, a correction after a player meets it. I recommend letting it through, since the whole road of the club from making to mending was walked on the built game at the width of a computer and of a phone and the rules are held by tests. Its weak point: composed states can differ from what play produces. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game and play the first map until the character has a club; strike with it in a fight until it is worn.
   2. Open the program editor and write the rules „Napraw — Tłuk" and „Odnów — Tłuk" (the second needs nature energy); run the map.
   3. Watch the club in the equipment row and on the screen „Postać": the numbers of the wear should agree on both screens, and the spell should take back 4 blows and refuse with „nic do naprawy" when the club is whole.
   4. Repeat on a phone-width window and in Firefox.

   (Checks, 6)
2. A few small things were found and left as they are. (a) At the first rank of „Głębsza odnowa" the screen reads „teraz 4 ciosów"; Polish wants „4 ciosy". The task fixed the unit, and a proper fix changes the display of every branch. (b) Two numbers of the glow (its opacity) name no place they were taken from, because the styleguide's rule about sources has no kind for a value chosen by looking at the built game; only you can settle whether the rule gets such a kind or you give the values. (c) The best program now solves the first map on every seed with the new wrap, so the next map is measured with a stronger character; it still is harder than the first (99.4 % against 100 %, three seeds of 500), but the margin is thin and a later change to a spell number could flip it. (d) The browser check saw two oddities outside the task: after „Zakończ" on an unfinished run the chest stayed empty although the backpack held a club and a rope, and in combat „Załóż — Tłuk" reads „już założone" while the other rows read „trwa walka". If left, a player may meet the plural, an unexplained source of two values and the two oddities. Fixing them in this request costs a round of correction with its review (the wording alone is small); undoing it, a revert. Making tasks of them costs nothing now. Letting them through costs nothing today. I recommend making a task of (a) and (d) and letting (b) and (c) through, since (a) and (d) touch other screens and (b), (c) are for you to judge. Its weak point: (c) is a number that can flip without any change of the code that shows it. One answer may cover the list. Fix them in this request, make a task of them, or let them through? (Minor findings; Findings outside the task's scope)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. A game saved before this change is discarded when loaded, and the player starts a new game: the shape of the saved game changed (the wrap, the flight, lost turns and the order of a turn are stored), as with every change of the shape. It happens once, on the test server; a saved game from this branch loads as before.
4. While Otulina lasts away from a fire, the frame of the temperature cell is amber, as at a fire, also when the temperature stands at its starting value. The frame says what is true — something warms the mage — and the note under it tells it is Otulina. Another way was a bluish or a plain frame, which said the body cools while it warms.
5. A cast of Otul warms from the next minute (as a campfire does), and one minute of the wrap passes in the same step in which the body warms; the {n} in the note is the minutes left after the minute just ended. Another reading would warm in the minute of the cast; I took the one that follows the campfire.
6. The energy of the combat spells leaves when the turns of a fight are resolved, each turn reading what the turns before it left; so a mage with 15 energy casts one Iskra in a resolution, and its next Iskra rule is passed over. Paying at the start of each turn was the other way; the first follows the way the fire spell is paid.
7. The record of a fight now stores which side acted first (a flag on the result) and the creature's part of the last turn may be absent when the mage ended the fight with its own action first. This was the smallest change that lets „Rozbłysk" show its order in the record, and it stands inside the new version of the saved game, with no second change of the version.
8. The warm glow is drawn in whole scene pixels with stepped edges, as the frost is; a smooth shape of CSS would have broken the single pixel style that a decision protects. The look is a choice for you to judge from the screenshots: a gentle glow, about 52 by 56 scene pixels round the standing mage, with low contrast against the snow; under the core of the glow the outline of the sticks loses contrast.
9. The cells of „Wyczuj" and „Odnów" carry their price in brackets like the other spells; the plan had left them without.
10. Foundation entries the cycle wrote that your task did not give whole: the frame, the note, the minute order and the energy of combat spells (above); the counts of trees and branches in two decisions that say how the skills screens look (fifteen trees, thirty branches); a sentence saying that of equally near fields „Wyczuj" reveals the one earlier on the map's list; the form of the prices of the new branches, written `1, 1, 2` because the decision that holds them was at its word limit; six facts recording the titles of the six new icons and the extension of the rule that every icon's title is credited; and one more early end of a combat turn (a flight by „Podmuch"). Their wording is in *Foundation entries* below.
11. Changed tests that hold a decision: the list of icons of the credits test and of the invariant on the closed lists of program actions grew by the six new spells (the sentences of the invariants stand as they were); 58 comment lines of 23 test files that quote a rewritten decision were quoted anew, and no assertion changed.

## Cost

About 7 hours 58 minutes of working time over 119 stages, of which about 2 hours 36 minutes waiting for tools; 801 million tokens in all, almost all of it cached input: 403 million on the strongest model, 308 million on the middle one and 89 million on the cheapest. Review rounds: one on the spec (one revision), four fix rounds on code after reviews (slices 5 and 24, the whole change, the return step), one fix of the red first CI run, and the single review of each fix. The table of stages is in the committed record.

## How to merge

Merge with a merge commit that keeps the commits (the link to the record survives only then). The foundation has waited for a review through 75 merges since the tag of the last review (threshold 60); the review is the skill `the-way-review-foundation`, started in a session in this repository, and a line for it already stands in the backlog under the name „Przegląd fundamentu loop2"; nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: wersja robocza** — końcowy przebieg testów produktu (CI) nie skończył się jeszcze na tej prośbie; dwie z pozycji niżej czekają na Twoją odpowiedź, resztę akceptujesz przez scalenie.

## Co zobaczysz

Mag ma teraz pięć nowych drzew czarów oprócz czaru ognia, a każdy czar gracz wpisuje do programu jak każdą inną czynność.

- **Otul** otula maga ciepłem na godzinę gry: ciało zyskuje trochę ciepła co minutę, gdziekolwiek mag stoi, dopisek pod temperaturą brzmi „otulina {n} min", ramka temperatury robi się bursztynowa, a scena pokazuje ciepły blask wokół maga, póki otulina trwa. Z gałęzią „Druga skóra" otulina nie mija z czasem, tylko pęka po trzech ciosach stworzenia.
- **Iskra**, **Podmuch** i **Zawierucha** to czary walki. Iskra bije za 6 (za 12 w pełni wyćwiczona). Podmuch kończy walkę ucieczką, a następna napaść może przyjść już po połowie zwykłej karencji. Zawierucha sprawia, że stworzenie traci dwie najbliższe tury. Z gałęzią „Rozbłysk" mag działa pierwszy w każdej turze. Zapis starcia pod sceną opowiada każdy z tych czarów w nowych słowach („Mag rzuca iskrę…", „Wilk zbiera się z ziemi", „Wilk odleciał — starcie przerwane.").
- **Wyczuj — {rzecz}** odsłania najbliższe ukryte pole (w promieniu dwóch kroków, razem z polem, na którym mag stoi), na którym ta rzecz leży. **Odnów — {rzecz}** zdejmuje cztery ciosy zużycia z tłuka trzymanego w ręce głównej, a gdy nie ma nic zużytego do naprawy, odmawia z powodem „nic do naprawy".
- Czar kosztuje energię natury, pobieraną, gdy czar się dokona; przy zbyt małej energii program pomija regułę z powodem „brak energii natury: {ma} z {trzeba}".
- Wybór czynności w panelu reguły ma szóstą grupę „Czary" (Otul, Wyczuj, Odnów); czary walki stoją w „Żywność i walka" po „Odskocz"; każdy czar ma ikonę i cenę w nawiasie. Ekrany „Postać" i „Wiedza" pokazują pięć nowych drzew z gałęziami.
- Każdy czar pojawia się w Zrozumieniu, gdy po raz pierwszy zdarza się jego wyzwalacz: Otul przy pierwszym wychłodzeniu, Wyczuj przy pierwszej ukończonej eksploracji, Iskra i Podmuch przy pierwszej napaści wilka, Odnów przy pierwszym wytworzonym tłuku, Zawierucha razem ze swoim drzewem.
- Zmienił się kształt zapisanej gry, więc gra zapisana przed tą zmianą jest odrzucana przy wczytaniu (zob. pozycje niżej).

Zrzuty ekranu stoją wyżej, w angielskiej części.

### W skrócie

Czary to nowe reguły symulacji (trwająca otulina na ciele, ucieczka ze starcia, stracone tury, odsłanianie pola, naprawa zużytego przedmiotu), które biorą liczby z danych gry; zapis gry przechowuje teraz to, co czary zostawiają w stanie; do tego dochodzą ekrany, ikony i dwa nowe programy wzorcowe.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Napraw albo przepuść

1. Część działającej gry sprawdzono tylko na stanach złożonych na potrzeby sprawdzenia, nie zagranych, i w jednej przeglądarce. Złożone były 12 i 6 straconych ciosów tłuka, napaść w minucie 181 i drugi tłuk w plecaku; skrzyni z dwoma tłukami, okna końca ukończonej mapy oraz Firefoksa, Edge'a i Safari nie sprawdzono wcale. Jeśli coś tam jest źle, gracz zobaczy zły licznik ciosów albo źle narysowany ekran, nie awarię. Sprawdzenie w tej prośbie kosztuje sesję gry i rundę przeglądu; cofnięcie — nic. Zadanie na to zostawia to niesprawdzone do czasu, aż ktoś zagra; cofnięcie — nic. Przepuszczenie przyjmuje ryzyko; cofnięcie — poprawka, gdy gracz na to trafi. Polecam przepuścić, bo całą drogę tłuka od wytworzenia do naprawy przeszedłem na zbudowanej grze przy szerokości komputera i telefonu, a reguły trzymają testy. Słaby punkt: stany złożone mogą różnić się od tego, co daje gra. Sprawdzić w tej prośbie, zrobić z tego zadanie, czy przepuścić?
   Kroki sprawdzenia ręką, których wynik zapisz jako uwagę:
   1. Uruchom grę i zagraj pierwszą mapę, aż postać zrobi tłuk; bij nim w walce, aż się zużyje.
   2. Otwórz edytor programu i wpisz reguły „Napraw — Tłuk" i „Odnów — Tłuk" (druga potrzebuje energii natury); uruchom mapę.
   3. Obserwuj tłuk w wierszu wyposażenia i na ekranie „Postać": liczby zużycia powinny się zgadzać na obu, a czar powinien cofnąć 4 ciosy i odmówić z „nic do naprawy", gdy tłuk jest cały.
   4. Powtórz w oknie o szerokości telefonu i w Firefoksie.

   (Kontrole, 6)
2. Kilka drobiazgów znaleziono i zostawiono. (a) Przy pierwszym stopniu „Głębszej odnowy" ekran pisze „teraz 4 ciosów"; po polsku powinno być „4 ciosy". Zadanie ustaliło jednostkę, a porządna poprawka zmienia wyświetlanie każdej gałęzi. (b) Dwie liczby blasku (jego przezroczystość) nie podają miejsca, z którego je wzięto, bo reguła przewodnika stylu o źródłach nie ma rodzaju dla wartości dobranej na oko na zbudowanej grze; tylko Ty rozstrzygniesz, czy reguła dostanie taki rodzaj, czy podasz wartości. (c) Najlepszy program rozwiązuje teraz pierwszą mapę na każdym ziarnie z nową otuliną, więc następna mapa jest mierzona silniejszą postacią; nadal jest trudniejsza od pierwszej (99,4 % wobec 100 %, trzy ziarna z 500), ale margines jest cienki i późniejsza zmiana liczby czaru mogłaby go odwrócić. (d) Sprawdzenie w przeglądarce zauważyło dwie dziwności poza zadaniem: po „Zakończ" na nieukończonym przejściu skrzynia została pusta, choć plecak miał tłuk i sznur, a w walce „Załóż — Tłuk" pisze „już założone", gdy inne wiersze piszą „trwa walka". Jeśli zostaną, gracz może trafić na liczbę mnogą, niewyjaśnione źródło dwóch wartości i te dwie dziwności. Poprawka w tej prośbie kosztuje rundę poprawki z przeglądem (samo brzmienie jest małe); cofnięcie — revert. Zadania nic dziś nie kosztują. Przepuszczenie nic dziś nie kosztuje. Polecam zrobić zadania z (a) i (d), a (b) i (c) przepuścić, bo (a) i (d) dotykają innych ekranów, a (b), (c) są do Twojej oceny. Słaby punkt: (c) to liczba, która może się odwrócić bez żadnej zmiany kodu, który ją pokazuje. Jedna odpowiedź może objąć całą listę. Poprawić w tej prośbie, zrobić z tego zadania, czy przepuścić? (Drobne uwagi; Uwagi poza zakresem zadania)

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

3. Gra zapisana przed tą zmianą jest odrzucana przy wczytaniu i gracz zaczyna nową grę: zmienił się kształt zapisu (przechowuje otulinę, ucieczkę, stracone tury i kolejność tury), jak przy każdej zmianie kształtu. Zdarza się raz, na serwerze testowym; zapis z tej gałęzi wczytuje się jak dotąd.
4. Póki otulina trwa z dala od ognia, ramka komórki temperatury jest bursztynowa, jak przy ogniu, także gdy temperatura stoi na wartości początkowej. Ramka mówi prawdę — coś grzeje maga — a dopisek pod nią mówi, że to otulina. Inną drogą była ramka niebieskawa albo zwykła, która mówiła, że ciało stygnie, gdy się grzeje.
5. Rzucony Otul grzeje od następnej minuty (jak ognisko), a minuta otuliny mija w tym samym kroku, w którym ciało się grzeje; {n} w dopisku to minuty, które zostały po minucie, która właśnie się skończyła. Inne odczytanie grzałoby w minucie rzucenia; wziąłem to, które idzie za ogniskiem.
6. Energia czarów walki odchodzi, gdy rozstrzygają się tury starcia, każda tura czyta to, co zostawiły wcześniejsze; więc mag z 15 energii rzuca w jednym rozstrzygnięciu jedną Iskrę, a jego następna reguła z Iskrą jest pomijana. Drugą drogą było płacenie na początku każdej tury; pierwsza idzie za sposobem płacenia za czar ognia.
7. Zapis starcia przechowuje teraz, która strona działała pierwsza (flaga na wyniku), a część stworzenia w ostatniej turze może być pusta, gdy mag zakończył walkę własną czynnością, działając pierwszy. To była najmniejsza zmiana, która pozwala „Rozbłyskowi" pokazać swoją kolejność w zapisie, i stoi w nowej wersji zapisu gry, bez drugiej zmiany wersji.
8. Ciepły blask jest rysowany w całych pikselach sceny ze schodkowymi brzegami, jak szron; gładki kształt z CSS złamałby jeden styl pikseli, który chroni decyzja. Wygląd to wybór do Twojej oceny ze zrzutów: łagodny blask, około 52 na 56 pikseli sceny wokół stojącego maga, o niskim kontraście wobec śniegu; pod rdzeniem blasku obrys patyków traci kontrast.
9. Komórki „Wyczuj" i „Odnów" niosą cenę w nawiasie jak pozostałe czary; plan zostawił je bez ceny.
10. Wpisy fundamentu, które cykl napisał, a których zadanie nie dało w całości: ramka, dopisek, kolejność minut i energia czarów walki (wyżej); liczby drzew i gałęzi w dwóch decyzjach o wyglądzie ekranów umiejętności (piętnaście drzew, trzydzieści gałęzi); zdanie, że z równie bliskich pól „Wyczuj" odsłania to, które stoi wcześniej na liście mapy; postać cen nowych gałęzi zapisana `1, 1, 2`, bo decyzja, która je trzyma, stała na granicy liczby słów; sześć faktów o tytułach sześciu nowych ikon i rozszerzenie reguły, że tytuł każdej ikony jest w podziękowaniach; oraz jeszcze jedno wcześniejsze zakończenie tury walki (ucieczka „Podmuchem"). Ich brzmienie stoi niżej w *Foundation entries*.
11. Zmienione testy, które trzymają decyzję: lista ikon testu podziękowań i niezmiennika o zamkniętych listach czynności programu urosła o sześć nowych czarów (zdania niezmienników stoją jak były); 58 linii komentarza w 23 plikach testów, które cytują przepisaną decyzję, zacytowano na nowo i żadna asercja się nie zmieniła.

## Koszt

Około 7 godzin 58 minut czasu pracy w 119 etapach, z czego około 2 godzin 36 minut czekania na narzędzia; łącznie 801 milionów tokenów, prawie wszystko to wejście z pamięci podręcznej: 403 miliony na najsilniejszym modelu, 308 milionów na średnim i 89 milionów na najtańszym. Rundy przeglądu: jedna na specyfikacji (jedna poprawka), cztery rundy poprawek kodu po przeglądach (wycinki 5 i 24, cała zmiana, krok powrotu), jedna poprawka czerwonego pierwszego przebiegu CI i po jednym przeglądzie każdej poprawki. Tabela etapów jest w zatwierdzonym zapisie przebiegu.

## Jak scalić

Scal commitem scalającym, który zachowuje commity (link do zapisu przebiegu przetrwa tylko tak). Fundament czekał na przegląd przez 75 scaleń od tagu ostatniego przeglądu (próg 60); przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a linia na niego już stoi w backlogu pod nazwą „Przegląd fundamentu loop2"; nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- **Foundation (3 commits before any code):** 25 decisions changed, six environment facts and one invariant extended, one glossary term; 58 comment lines of tests requoted (`58718f34`, `50511556`, `b00bdf42`).
- **Data and icons (slices 1 to 4):** six actions, five skill trees with their branches, predispositions, the numbers of the spells as data fields, six icon files and their credits, the tests of the lists that pin them.
- **State and saved game (slices 5, 6, 7, 24 and the fixes):** version 15; Otulina on the map run, the flight, the lost turn, the order of a turn; the load refuses crafted values (and, after the fix of the whole change, an Otulina a character could not have cast, a lost turn without a „Zawierucha", a damage in a spell turn); the reader of previous programs reads version 15.
- **Engine (slices 7 to 10, 24):** `src/browser/sim/spells.ts` (Otulina, Wyczuj, Odnów), `src/browser/sim/combat-spells.ts` (the three combat spells and „Rozbłysk"), a split of the turn of the creature and of the character in `resolveCombat`; the energy check of the combat pick.
- **Screens (slices 11 to 18, 24 and the fix):** the pick, the body row, the record of a fight, the scene's glow (a component `scene-otulina.tsx` and the stylesheet), the trees on „Postać" and „Wiedza".
- **Two reference programs (slice 19)** at the end of the list, one that keeps warm with Otul and one that fights with Iskra; the instrument's agreement tests follow.
- **Guidelines (slices 21, 22, the fix and the return step):** the styleguide's frame and scene rules, the testing and saved-game guidelines name the new refusals; the *Verification* fields of 24 decisions corrected.
- **Fix of the whole change (7 commits, `44c583bf` to `af247462`):** the glow redrawn in whole scene pixels (blocking), the tests the survivors of the mutation run asked for, the new refusals of the load, a formatting commit added to the ignored revisions.
- **Return step (`ef761730`, `4e53fb5e`, `de0c8734`).**
- **Fix of the red first CI run (`5031eac8`):** the expected discovery of the first chill in three view test files („Wędruj” and „Otul” together).

## Checks

1. **Final gate:** the CI run on the last head of this branch is the final gate; the cycle has no local time of it. The push waited for the signal `start` of the day's advisor, as you asked, and it came. **The first run, on the head `fe0d4a4f` (https://github.com/mariusznazar/loop2/actions/runs/46523864311), was red after 3 minutes 8 seconds:** the check `tests` failed in the node stage of the gate (`npm test`), with 7 cases in `tests/view/discovery-rule.test.mjs`, `tests/view/program-panel.test.mjs` and `tests/view/run-screen.test.mjs` (the first chill now reveals „Otul” as well as „Wędruj”, and these tests still expected „Wędruj” alone); the stages after the node tests did not run on that head. The fix is the commit `5031eac8` (test files only; reviewed `PASS`). To find any failure hiding behind these, the fix agent also ran every node test file one at a time, the Python test directories, the foundation check and the instruction-files check on the cycle's own system, all green (a Docker timing test failed once under the load of the machine and passed alone). The result of the run on the last head is written below when it ends: (to be filled).
2. **A run that must be named:** once, an unintended partial run of the product's full test command was started by the orchestrator's own shell (backticked words of a handoff text were run as commands) and stopped by hand after a few minutes; no result of it was seen, nothing in the repository changed, no process was left. It is not a gate run of this cycle and counts for nothing; it broke your instruction to hold the full gate until the signal. 
3. **Gate on the base (`6ee55e7e`):** not run; the base is a merge commit whose tree equals that of the branch it merged, so the list of failing tests came from the final gate of the earlier cycle: CI on the last head of the merged request (https://github.com/mariusznazar/loop2/pull/190) passed, so no test fails on the base.
4. **Focused checks of the cycle (no full gate):** the foundation check on the head exit 0, 0 errors; the instruction-files check exit 0, 0 errors, 0 warnings; each slice's focused tests with their commands and exit codes are in the reports of the record; the test of the rule of size passes at the base and the head (nothing pushed over a threshold). Reviews ran StrykerJS on the changed lines: 183 of 191 mutants killed on the two spell modules at the last head; the survivors are judged equivalent or harmless.
5. **Measurement of every map** (the balance instrument, mode `progression`, base and after): every map but „Las — matecznik" is solvable and each map with an opener is harder than it; Las against Skraj lasu 99.4 % against 100 % (base 71.8 % against 97.4 %); „Las — matecznik": the best program solves 0 of 500 seeds, so the exception stays. No number was changed; the tutorial hints of the task 22 stand nowhere in this game, so that item of the task dropped. The tables, without the content of programs, stand in the reports of the record.
6. **Walks and screenshots:** slices 8, 9, 10, 15, 17, 23, 24 and the fix of the whole change walked the built game; 16 screenshots of slice 23 and the glow's screenshots stand in the screenshots repository (commits `2d6de05af8c962d21c01ab7a0506ba7634a1150f`, `5b95b9b93b3d4c4a7cb00d0ccd64e7a8a91cf8b7`, `9711677891f81f0051a34b3d52f37e918fa3180f`, `8ee772067fa7e18da020c13f45746fe0a2a9c888`). Phone layout at 360 px with touch: nothing scrolls sideways and no control is smaller than 48 px; the lists of content wider than its box are the same cut pictures as on the base. Walks not made: slices 11 and 14 did not walk their screens (slice 23 covered them on composed states); Firefox, Edge, Safari and 1100 px were not checked.
7. **Own-work checks:** every report names the requirement its author judged weakest and the check made; a mutation was shown failing for the new tests of slices 4, 18 and 24.
8. **Process checks on the record** (commit `7f985d1eabe50d0849d972a321e3e4f6f7413d8f` adds the copy): on the copy `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/czary-maga` exit 0 (4 runs; the first listed 252 places, cleaned), `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/czary-maga` exit 0 (3 runs), `python -B .the-way/task-cycle/remarks_check.py docs/task-cycles/czary-maga` exit 0 (3 runs), `python -B .the-way/task-cycle/record_form_check.py docs/task-cycles/czary-maga` exit 0 (3 runs; 5 sub-items of the rounds read); on the original `.runs/task-cycles/czary-maga` the remarks check ran 2 times (the first exit 1 listed 86 items, all copied word for word, the last exit 0) and the check of the form of the rounds exit 0.
9. **Working copies left:** none that a report names beyond the ignored `.runs/` directories of the worktree; Stryker's temporary sandboxes were removed.
10. **Directories of earlier tasks kept:** none.
11. **This description:** `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/czary-maga/request.md --task .runs/task-cycles/czary-maga/task.md` exit 0 and `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/czary-maga/request.md` exit 0 (2 runs of each, the last after this edit).

## Foundation entries

Marked `row <n>` (a row of *Settlements to record*) or `the cycle's`:

- D-379 — five spell trees join the ten skills, fifteen in all (row 1; the prices written `1, 1, 2` are the cycle's).
- D-150 — „Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” and „Zawierucha” grow „Rzucanie czaru Podmuch” (rows 2, 3).
- D-177 — every spell is done while the energy reaches its price, the energy leaving when it is done (row 4).
- D-58 — Otulina warms 0.1 °C a minute wherever the mage stands, 60 minutes, gone with the map run; with „Druga skóra” it breaks after 3 blows (row 5).
- D-337 — the note and the frame under Otulina, the order and the {n} (row 6 and the cycle's).
- D-39 — the role of the amber frame also stands while Otulina lasts (the cycle's).
- D-71 — the body warms by Otulina in its step, an „Otul” warms from the next minute, Otulina stands still in combat, the turns take the energy of the combat spells (the cycle's).
- D-141 — in the fifth minute after an attack the turns take the energy of their spells and the creature's blows count against the wrap (the cycle's).
- D-144 — in combat the mage also uses „Iskra”, „Podmuch” and „Zawierucha” (row 7).
- D-140 — „Zawierucha” takes the creature's next two turns; with „Rozbłysk” the mage acts first (row 8).
- D-146 — „Podmuch” ends the encounter with no beaten creature and a result of its own in the record (row 9).
- D-142 — after a flight by „Podmuch” the next attack may come after half the map's waiting time (row 10).
- D-25 — „Wyczuj — {thing}” reveals the nearest unrevealed field within 2 steps, the mage's own included; of equally near ones the earlier on the list; one that finds nothing takes the energy and gives no practice (row 11 and the cycle's: the tie sentence comes from the task's item, not from the row).
- D-289 — the target of „Wyczuj” is a thing that lies on maps (row 12).
- D-145 — „Odnów — {thing}” takes back 4 blows of the worn club in the main hand outside combat (row 13).
- D-451 — „Odnów” renews the piece the main hand holds (row 13).
- D-380 — the reasons „otulina trwa”, „wokół wszystko odkryte”, „nic do naprawy”, and „brak energii natury: {have} z {need}” (rows 14, 4).
- D-121 and D-143 — what reveals each spell (row 15).
- D-290 — the sixth group „Czary” and the order of the combat spells (row 16).
- D-316, D-317, D-318 — the glow, its duration and where the mage stays at the three spells (rows 17, 18, 19).
- D-199 and D-416 — „Druga skóra”, „Rozbłysk” and „Zawierucha” give the price alone; the counts become fifteen trees and thirty branches (the cycle's).
- `icon-credits` (invariant) — its *Rests on* names six new facts (the cycle's); six environment facts `game-icons-heat-haze-title`, `game-icons-spark-spirit-title`, `game-icons-wind-slap-title`, `game-icons-whirlwind-title`, `game-icons-radar-sweep-title`, `game-icons-glowing-hands-title` (the cycle's).
- glossary „combat turn” — also ends early when the character flees by „Podmuch” before the other side's response (the cycle's).
- The *Verification* fields of 24 decisions were corrected by the return step so that each pair of examples stays only for a part no test holds.

Changed tests that hold a sentence of a decision: the lists of `tests/invariants/test_icon_credits.py` and `tests/invariants/test_program_closed_lists.py` grew; 58 lines `decision:` in 23 test files requoted, no assertion changed. No topical section of the decision log was opened; no part-map change; no invariant violated.

## Minor findings

1. Review of the return step, M-1: the part about the predispositions in D-150's *Verification* is named as held by `tests/sim/spells-data.test.mjs` (line 173), which carries no `decision: D-150` line.
2. Review of the return step, M-2: D-145's `tests:` clause claims landings of „Odnów — Tłuk” with an empty hand or another item in it that no test makes; the refusal tests hold the rest of the sentence.
3. Review of the whole change, M-c (left in part): the two opacities of the glow name no place they were read from; the styleguide rule has no kind of source for it (`src/browser/tokens.css:112-113`).
4. Review of the whole change, M-k (contested by the fix, contest accepted): the tie rule of „Wyczuj” cannot be told from its reverse by a test on this engine (`src/browser/sim/spells.ts:115`), because the engine's sort always passes the later tile first; a test already fails when the rule is reversed.
5. Review of slice 7, M4 (residue): a mutant that makes „Otul” refuse with „wokół wszystko odkryte” was not measured; nothing to fix unless a mutation run shows it (`src/browser/sim/program.ts`, `worldRefusal`).
6. Final mutation run on the two spell modules: seven survivors judged equivalent or not worth a test (the report of the review of the fix).

## Findings outside the task's scope

1. The browser check of slice 23: after „Zakończ” on an unfinished run the chest stayed empty although the backpack held a club and a rope (the screen of the end of a run).
2. The browser check of slice 23: in combat „Załóż — Tłuk” reads „już założone” while the other non-combat rows read „trwa walka”.
3. The unit „ciosów” after „4” at the first rank of „Głębsza odnowa” (`src/browser/sim/data/skills.ts`, the description of the unit): a known wording error of the task; its proper fix changes the display of every branch.
4. Review of slice 24, O1 and review of the whole change, M-g: the first (stale *Verification* of D-140) was corrected by the return step; the second (a residue of the review of slice 7) needs nothing.

## Course of the cycle

- **Task and sources:** task „loop2: czary maga" (plan item 12 of the second project plan; depends on tasks 1, 9, 10, 25, all merged: PRs 172, 188, 190); the task document accepted 2026-11-29, points 17 and 18 added by the day's advisor on 2026-11-30; base `6ee55e7e` of `main` after `git fetch` (the local `main` stood on an old commit and was not used).
- **Process pin:** `45802dc2`, not moved by this task; the gitlink and the checkout agree.
- **Spec:** written, after the planner returned two open choices (the frame of the temperature cell under Otulina; the energy of the combat spells in the minute of the turns); reviewed `FAIL` once, revised once, then `PASS`; it also settled a third gap (Otulina standing still in combat) and the order of the notes. Link: in the record.
- **Route:** planned slices: the change crosses the data, the engine, the saved game, the screens, the scene, the icons, the balance measurement and the foundation; a one-author route would not fit. No attempt was discarded.
- **Plan:** 24 slices (23 planned and one, „Rozbłysk", added after slice 10's question); the plan was amended in place several times to give failing tests an owner and to add the slice; link: in the record.
- **Choices:** 29 rows of the questions table (the plan's choices, the answers to the planner's and the executors' questions, the autonomous choices); link: in the record.
- **Blocking findings left:** none: the five blocking findings of four reviews (one each of slice 5, slice 24 and the whole change, two of the return step) were fixed and each fix passed its review.
- **Record:** https://github.com/mariusznazar/loop2/tree/7f985d1eabe50d0849d972a321e3e4f6f7413d8f/docs/task-cycles/czary-maga (the commit `7f985d1e` adds the copy, the next commit removes it from the branch).
