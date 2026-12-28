**State: ready** — ready for your review; three items under *Fix or let through* wait for your answer.

## What you will see

There is a new map, „Zbocze — stary piec”. It has an old furnace that the craftsman lights with a flint, keeps burning and can blow back into flame from its embers. At a burning furnace either character can make a new weapon, the sword, from six pieces of ore and a rope, and the craftsman can turn a worn sword back into ore. Work at the furnace teaches the craftsman a new skill, „Praca przy piecu”, with five branches. The sword is held in the hand by its hilt. The program editor, the knowledge screen, the chronicle and the map drawing all know the furnace.

A save from the version now on the server opens with team, chest and programs kept, but a map run in progress in it ends.

**The furnace**

| | computer | phone |
|---|---|---|
| cold | ![cold, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-cold-computer.png?raw=true) | ![cold, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-cold-phone.png?raw=true) |
| burning | ![burning, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-burning-computer.png?raw=true) | ![burning, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-burning-phone.png?raw=true) |

**The sword in the hand**

| | computer | phone |
|---|---|---|
| craftsman, standing | ![craftsman, standing, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-standing-computer.png?raw=true) | ![craftsman, standing, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-standing-phone.png?raw=true) |
| craftsman, walking | ![craftsman, walking, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-walking-computer.png?raw=true) | ![craftsman, walking, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-walking-phone.png?raw=true) |
| craftsman, striking | ![craftsman, striking, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-striking-computer.png?raw=true) | ![craftsman, striking, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-striking-phone.png?raw=true) |
| mage, standing | ![mage, standing, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-standing-computer.png?raw=true) | ![mage, standing, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-standing-phone.png?raw=true) |
| mage, walking | ![mage, walking, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-walking-computer.png?raw=true) | ![mage, walking, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-walking-phone.png?raw=true) |
| mage, striking | ![mage, striking, computer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-striking-computer.png?raw=true) | ![mage, striking, phone](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-striking-phone.png?raw=true) |

### Underneath

The furnace is part of the saved game, whose version goes up once. Alongside, the balance measurement now supplies the mage with ore and makes the sword only for maps that come after the first one with a furnace.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some things were never looked at in a running game: what a character in the camp is offered to make (the camp has no furnace, so the sword must be missing there), losing the sword or the ore at a map's entrance with full hands, the two new author lines on a phone, and a real phone or another browser. Most motions of the sword (running, gathering, dying, kicks, dodges, spells, the throw) were judged on enlarged frames, not in motion. Tests cover the camp; if it is wrong anyway, you would see the sword offered in the camp. Checking now costs a session and a round of review; a task of it costs a later session; letting it through costs nothing now, and a fault would be fixed by a correction later. I recommend letting it through, since tests hold the camp rule and the walk covered the furnace and the sword standing, walking and striking. The weak point: a look fault in a rare motion would show only to you in play. Do it in this request, make a task of it, or let it through?
   Steps by hand: 1. Start the game and open a character's camp program. 2. Add an action that makes a thing and open its targets: the sword should not be among them. 3. Put a sword in a hand and watch a fight and a death: the sword should stay in the hand by its hilt.
2. Small things you may notice: while walking, the character holds the staff and the sword at once, and in some frames the staff covers the sword (every weapon walks so today); two pictures of the strike show the arm the same; on this computer one quality test fails with the project's own Python, on the main branch too. Fixing them costs a round of correction; a task costs a later session; letting them through leaves them as they are. I recommend letting them through, since none changes how the game plays. The weak point: the covered sword is the first thing you asked to look right. Fix in this request, make a task, or let through?
3. One test of the saved game ran longer than 15 minutes (16 minutes, how many other runs went beside it was not counted). The main branch has since split it into one file per older save version, and this branch took that over. A task to speed it up further would, for now, have nothing measured to start from. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. Three choices were accepted by the day's adviser and have **not** been confirmed by you: everything done at a furnace teaches only the new skill (not weapon making); the runs for the mage's ore start with the stock of the ore map's own measurement; a map with a furnace also asks you to survive for a time.
5. Words you have not seen: the status lines, questions and descriptions of the five furnace actions and two conditions, „piec — widać od wejścia”, „piec o 0,5 °C na minutę”, „Piec wygasł”, and the sword's description „Ciężka i ostra broń do walki wręcz.”
6. So that the hand shows, the arm moved in one picture each of the strike, the taken hit and the frost spell, for every weapon, not only the sword.
7. A character in the camp makes nothing that needs the furnace (the adviser's ruling).
8. The new map was tuned: best program solves 35 % of runs against 40 % on the map that opens it, and sharpening the pickaxe pays in every compared case (closest: 49.8 % against 44.9 %). Only the new map's numbers changed. It depends heavily on skill gathered on earlier maps: in a trial of 200 runs a craftsman with the sharpening branch alone solved 4, with the earlier maps' practice 57.
9. A map's furnace stands on one fixed tile and is seen from the start on the map drawing, the map page and the scene, where it shows whether it burns.
10. The craftsman lights the furnace with a flint and feeds it; while it burns it warms him, it can leave embers, and the player sees when it goes out and can write rules about how long it will still burn.
11. All work at a furnace teaches one new skill of the craftsman, „Praca przy piecu”, with five branches of its own.
12. The sword is made of 6 ore and a rope for both characters, is held by its hilt, can be thrown and enchanted, and cannot be repaired or improved by the branches of weapon making.
13. The new actions have their places in the program editor, show their price or why they cannot run, and take what they need from the backpack, not from what the character wears or holds.
14. The character walks to the furnace and works facing it, and the walk to it counts as time on the way. That the character goes to the furnace to work comes from the plan of this task, not from a text you accepted.
15. The furnace and what is done at it become known on the first entry onto its map and at the first lighting, and the knowledge screen describes the furnace.
16. The first map with a furnace, „Zbocze — stary piec”, asks for a sword and a time of survival, and the balance measurement gives a sword only on later maps and counts the supply runs for the mage's ore. That measurement rule overrides the older one that makes a named thing on any measured map, on the words of the task you accepted: „Przyrząd robi miecz z zapasu dla postaci, której program go wymienia, i tylko na mapach, które stoją w danych za pierwszą mapą z piecem.”
17. Three choices rest on answers of the adviser that you have not confirmed: all work at a furnace teaches only the new skill, a map with a furnace also asks you to survive, and the mage's supply runs are counted in the report.
18. Many of these entries carry pairs of examples, one that complies and one that breaks the rule, for the parts no test checks; agents will compare later changes with them.
19. Two facts were recorded about the names that the source site gives the new furnace and sword icons, which the game credits.
20. Tests that guard permanent rules were changed to follow the new data (saving and loading with the furnace and the new save version, the lists of actions and items, the picture authors, the scene's pictures). The reviewers found none weaker.
21. Many tests that hold a sentence of a decision were added or changed with the furnace.
22. No boundary between parts of the game changed, and no permanent rule was marked broken or mended.

## Cost

About 18 hours of wall time. About 405 million tokens, of them about 95 % read from cache: 325 million on the mid model, 80 million on the strongest; 1.9 million written. The change was made in 36 slices; seven were reviewed on their own, then the whole change once with one fix, the final comparison of the decision log once with one fix, and the merge of the main branch once.

## How to merge

Use a merge commit, not squash or rebase, so that the link to the record keeps working. Another session's work on the camp merges after this one.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — czeka na Twój przegląd; trzy pozycje w *Naprawić czy przepuścić* czekają na odpowiedź.

## Co zobaczysz

Jest nowa mapa „Zbocze — stary piec”. Stoi na niej stary piec, który rzemieślnik rozpala krzesiwem, podtrzymuje i potrafi rozdmuchać z żaru. Przy płonącym piecu obie postacie mogą zrobić nową broń, miecz, z sześciu rud i sznura, a rzemieślnik potrafi przekuć zużyty miecz z powrotem na rudę. Praca przy piecu uczy rzemieślnika nowej umiejętności „Praca przy piecu” z pięcioma gałęziami. Miecz jest trzymany w dłoni za rękojeść. Edytor programu, „Wiedza”, kronika i rysunek mapy znają piec.

Zapis z wersji, która jest teraz na serwerze, otwiera się z drużyną, skrzynią i programami, ale trwające przejście mapy się kończy.

**Piec**

| | komputer | telefon |
|---|---|---|
| zimny | ![zimny, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-cold-computer.png?raw=true) | ![zimny, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-cold-phone.png?raw=true) |
| palący się | ![palący się, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-burning-computer.png?raw=true) | ![palący się, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/furnace-burning-phone.png?raw=true) |

**Miecz w dłoni**

| | komputer | telefon |
|---|---|---|
| rzemieślnik, stoi | ![rzemieślnik, stoi, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-standing-computer.png?raw=true) | ![rzemieślnik, stoi, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-standing-phone.png?raw=true) |
| rzemieślnik, idzie | ![rzemieślnik, idzie, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-walking-computer.png?raw=true) | ![rzemieślnik, idzie, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-walking-phone.png?raw=true) |
| rzemieślnik, uderza | ![rzemieślnik, uderza, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-striking-computer.png?raw=true) | ![rzemieślnik, uderza, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/craftsman-sword-striking-phone.png?raw=true) |
| mag, stoi | ![mag, stoi, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-standing-computer.png?raw=true) | ![mag, stoi, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-standing-phone.png?raw=true) |
| mag, idzie | ![mag, idzie, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-walking-computer.png?raw=true) | ![mag, idzie, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-walking-phone.png?raw=true) |
| mag, uderza | ![mag, uderza, komputer](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-striking-computer.png?raw=true) | ![mag, uderza, telefon](https://github.com/mariusznazar/screenshots/blob/fddfcc7fb9992c2645a9df9a59f526719d0cc918/loop2/piec-rzemieslnika/mage-sword-striking-phone.png?raw=true) |

### Pod spodem

Piec jest częścią zapisu gry, którego wersja rośnie o jeden. Przy okazji pomiar balansu zaopatruje maga w rudę i daje miecz tylko na mapach za pierwszą mapą z piecem.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Kilku rzeczy nikt nie obejrzał w działającej grze: tego, co postać w obozie może wytwarzać (w obozie nie ma pieca, więc miecza nie powinno tam być), utraty miecza albo rudy przy wejściu na mapę z pełnymi rękami, dwóch nowych linii autorów ikon na telefonie oraz prawdziwego telefonu i innej przeglądarki. Większość ruchów z mieczem (bieg, zbieranie, umieranie, kopnięcia, uniki, czary, rzut) oceniono na powiększonych klatkach, nie w ruchu. Obóz pilnują testy; gdyby mimo to był błąd, zobaczysz miecz do wyboru w obozie. Sprawdzenie teraz kosztuje sesję i rundę przeglądu; zadanie — późniejszą sesję; przepuszczenie dziś nic, a ewentualny błąd naprawi poprawka. Rekomenduję przepuścić, bo regułę obozu trzymają testy, a przejście w grze objęło piec i miecz w staniu, chodzie i uderzeniu. Słaby punkt: błąd wyglądu w rzadkim ruchu wyjdzie dopiero Tobie w grze. Zrobić w tym PR, założyć zadanie czy przepuścić?
   Kroki ręcznie: 1. Uruchom grę i otwórz program obozowy postaci. 2. Dodaj akcję wytwarzania i otwórz jej cele: miecza nie powinno być na liście. 3. Włóż miecz do ręki i obejrzyj walkę i śmierć: miecz powinien zostać w dłoni za rękojeść.
2. Drobiazgi, które możesz zauważyć: idąc, postać trzyma naraz kij i miecz i w niektórych klatkach kij zasłania miecz (tak dziś chodzi każda broń); dwa obrazki uderzenia mają tak samo ułożoną rękę; na tym komputerze jeden test jakości oblewa przy Pythonie z własnego środowiska projektu, także na głównej gałęzi. Naprawa kosztuje rundę poprawki; zadanie — późniejszą sesję; przepuszczenie zostawia je, jak są. Rekomenduję przepuścić, bo żaden nie zmienia gry. Słaby punkt: zasłonięty miecz dotyka właśnie tego, o co prosiłeś. Poprawić w tym PR, założyć zadanie czy przepuścić?
3. Jeden test zapisu gry trwał ponad 15 minut (16 minut; ile innych przebiegów szło obok, nie liczono). Główna gałąź podzieliła go od tego czasu na osobne pliki dla starszych wersji zapisu i ta gałąź to przejęła. Zadanie o dalszym przyspieszeniu nie miałoby dziś od czego zacząć pomiaru. Założyć z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

4. Trzy wybory przyjął doradca dnia i **nie** są przez Ciebie potwierdzone: wszystko przy piecu uczy tylko nowej umiejętności (nie „Wytwarzania broni”); przejścia po rudę dla maga zaczynają się z zapasem z pomiaru mapy z rudą; mapa z piecem wymaga też przetrwania przez określony czas.
5. Słowa, których nie widziałeś: stany, pytania i opisy pięciu akcji i dwóch warunków pieca, „piec — widać od wejścia”, „piec o 0,5 °C na minutę”, „Piec wygasł” i opis miecza „Ciężka i ostra broń do walki wręcz.”
6. Żeby było widać dłoń, w jednym obrazku uderzenia, otrzymania ciosu i czaru „Szron” przesunięta została ręka, przy każdej broni, nie tylko przy mieczu.
7. Postać w obozie nie wytwarza niczego, co wymaga pieca (rozstrzygnięcie doradcy).
8. Nową mapę dostrojono: najlepszy program przechodzi ją w 35% przebiegów wobec 40% na mapie, która ją otwiera, a ostrzenie kilofa opłaca się w każdym porównaniu (najciaśniej 49,8% wobec 44,9%). Zmieniły się tylko liczby nowej mapy. Mocno zależy ona od wprawy z wcześniejszych map: w próbie 200 przebiegów rzemieślnik z samą gałęzią ostrzenia przeszedł ją 4 razy, a z wprawą z wcześniejszych map 57 razy.
9. Piec na mapie stoi na jednym stałym kafelku i widać go od początku na rysunku mapy, na stronie mapy i na scenie, gdzie widać też, czy się pali.
10. Rzemieślnik rozpala piec krzesiwem i dokłada do niego; paląc się, piec go grzeje i może zostawić żar, a gracz widzi, kiedy piec wygasł, i może pisać reguły o tym, jak długo jeszcze będzie się palił.
11. Każda praca przy piecu uczy jednej nowej umiejętności rzemieślnika, „Pracy przy piecu”, z pięcioma własnymi gałęziami.
12. Miecz powstaje z 6 rud i sznura dla obu postaci, jest trzymany za rękojeść, można nim rzucać i można go zakląć, a nie da się go naprawić ani ulepszyć gałęziami wytwarzania broni.
13. Nowe czynności mają swoje miejsca w edytorze programu, pokazują cenę albo powód, dla którego nie ruszą, i biorą to, czego potrzebują, z plecaka, a nie z tego, co postać ma na sobie lub w ręce.
14. Postać idzie do pieca i pracuje zwrócona w jego stronę, a droga do pieca liczy się jako czas w drodze. To, że do pracy przy piecu postać podchodzi do niego, wynika z planu tego zadania, a nie z tekstu, który został przez Ciebie przyjęty.
15. Piec i to, co się przy nim robi, stają się znane przy pierwszym wejściu na mapę z piecem i przy pierwszym rozpaleniu, a ekran wiedzy opisuje piec.
16. Pierwsza mapa z piecem, „Zbocze — stary piec”, prosi o miecz i o czas przetrwania, a pomiar balansu daje miecz dopiero na dalszych mapach i dolicza przejścia po zapasy potrzebne na rudę dla maga. Ta reguła pomiaru ma pierwszeństwo przed starszą, według której nazwaną rzecz robi się na każdej mierzonej mapie, na podstawie słów przyjętego przez Ciebie zadania: „Przyrząd robi miecz z zapasu dla postaci, której program go wymienia, i tylko na mapach, które stoją w danych za pierwszą mapą z piecem.”
17. Trzy wybory opierają się na odpowiedziach doradcy, których nie masz jeszcze potwierdzonych: praca przy piecu uczy tylko nowej umiejętności, mapa z piecem wymaga też przetrwania, a przejścia po zapasy dla maga są doliczane w raporcie.
18. Wiele z tych wpisów ma pary przykładów, zgodny i łamiący regułę, dla części, których nie sprawdza żaden test; agenci będą z nimi porównywać późniejsze zmiany.
19. Zapisano dwa fakty o nazwach, jakie strona źródłowa nadaje nowym ikonom pieca i miecza, które gra wymienia wśród autorów grafiki.
20. Testy pilnujące stałych reguł gry zmieniono, żeby nadążały za nowymi danymi (zapis i wczytanie z piecem i nową wersją, listy czynności i przedmiotów, autorstwo grafik, obrazy sceny). Recenzenci nie znaleźli wśród nich słabszego niż przedtem.
21. Razem z piecem dodano albo zmieniono wiele testów trzymających zdanie zapisanej decyzji.
22. Nie zmieniła się żadna granica między częściami gry i żadnej stałej reguły nie oznaczono jako łamanej ani naprawionej.

## Koszt

Około 18 godzin. Około 405 milionów tokenów, z czego około 95% odczytów z pamięci podręcznej: 325 milionów na średnim modelu, 80 milionów na najmocniejszym; 1,9 miliona napisanych. Zmiana powstała w 36 plastrach (kawałkach planu); siedem miało własny przegląd, potem całość raz z jedną poprawką, porównanie dziennika decyzji raz z jedną poprawką i scalenie głównej gałęzi raz.

## Jak scalić

Scal przez merge commit, nie squash ani rebase, żeby link do zapisu cyklu działał. Praca innej sesji nad obozem scala się po tym PR.

</details>

## Technical changes

1. The decision log now describes the furnace, the sword, the tree of work at a furnace and the first map with a furnace before any code relied on them. Commits f83fed70, 1434d3ff, 8dd2fa8e: nine new decisions and the existing ones that list things of the same kind.
2. The balance instrument was changed first, to show that the mage can get the ore for a sword. 3e1849b5: the mage's runs for ore start with the supplies of the ore map (`balance/`).
3. Two files that had no room to grow were divided, with no change of behaviour. f34f99de: combat pieces moved to `src/browser/sim/combat-pieces.ts`, campfire test cases moved.
4. A map can now hold a furnace that is lit, fed, burns, warms and leaves embers, and the save keeps it. 3a57d662 to 7d0775c2 (`sim/furnace.ts`, `data/furnace.ts`, `run.ts`, `world.ts`, `saved-game.ts`, `carried-save.ts`), with db450362, which loads a save whose embers last longer than today's data give.
5. The furnace reaches the player's knowledge at the right moments. 673b5c9e, 86cd859f: the first entry onto its map and the first lighting bring things into the Understanding.
6. The game has a sword, five new actions, two conditions, their icons and the craftsman's skill „Praca przy piecu” with five branches. e7ab5ba6 to 5731a271: items and recipes with a place of work, walking to the furnace, lighting and feeding, the three branches with a number, making the sword, the embers, turning a worn sword back into ore; two new icons with their credits.
7. The furnace and the sword are drawn, on the running scene too. fcc3d1fd to 479e759e: the sword held by its hilt in every movement (cf415d2c mends the mage's dying), the furnace's picture, its place in the slope landscape, its light, and the figure walking to it and working there; 7061557e names it in the styleguide.
8. The screens tell of the furnace. 8fbfa56c to 1998051e: the drawing of the map, the list of tiles and the map's page, the chronicle, the explanation of temperature, Wiedza, the end window, the program editor, the tree on Postać.
9. The first map with a furnace, „Zbocze — stary piec”, was added and tuned. 45b14ce6 to 91016522: the map's row, its reference program, a shared fight in two reference programs, the instrument making a sword only on maps after the first map with a furnace, the tuning so that sharpening pays and the map is harder than the one that opens it, and the tests that write out every map.
10. The written guidance for agents names the furnace. 9295c83b to a15fa972: the skills of the balance instrument and of the scene's art, the rows of new files in the coding guidelines; caf00d7b moves the test of a refused furnace to the tests of the strict load.
11. The review of the whole change found one decision that forbade a note the game shows, and several weak or untrue tests and comments, and one fix mended them. ff063972: D-306 now lists „Dołóż do pieca” (note with the backpack count) and „Przekuj” (no note), and D-622 allows a far strip behind the furnace. Minor findings fixed there: tests that „Przekuj” leaves other worn things alone and excuses a threshold on ore alone; comments that said no map holds a furnace; a saved document with a lit and an ember furnace; the head comment of `furnace.ts`; the balance instrument now counts a burning furnace as the first fire and shows its minutes in the trace (`balance/engine.mjs`, `trace.mjs`); a bound on how far a character may cover the furnace; a test no longer pins the words of a refusal.
12. The foundation was then brought into line with the finished code, and two points its review found were mended. d1740e34, 98437be2: decisions, two environment facts on the new icons, `decision:` lines in tests, the still picture of a landscape in the styleguide and the scene skill. cc739032: a test now lights and feeds a campfire on the furnace's tile, and two comments that contradicted D-998 are corrected.
13. `main` was merged into the branch, which needed new decision numbers, a new save version and one rule for camp programs. f9433fbb renumbers D-991..D-999 of the change to D-993..D-1001 (nothing else). 1d40d302 merges `origin/main` 0fb06f6e: the saved game is version 36 and version 35 of `main` is carried; a camp program neither offers, takes nor loads a craft that needs a furnace (`programMayHold` in `src/browser/sim/camp-programs.ts`), with four new tests; the test files `main` had split were followed.

## Checks

- The final gate is the CI run on the request's last head; the cycle ran no full gate of its own. Its result is written here once it ends.
- Runs during the cycle, after the merge of `main`: all of `tests/sim`, `tests/view`, `tests/balance` and the root `tests/*.test.mjs` passed, as did the build, ESLint, `foundation_check.py` and `check_instructions.py`. `tests/quality` had one failure, listed under *Findings outside the task's scope*. `tests/browser`, `tests/invariants` and the other Python directories were not run locally after the merge; CI runs them.
- Own-work checks: each author's report holds one; none left a failure open.
- Screens: the screenshots above come from the executor's walk of the new map on a computer (1280×720) and a phone layout (360×740), headless Chromium with the graphics card. Not walked: the cases named in item 1.
- Long check: `npm test -- tests/sim/carried-fields.test.mjs`, 15 min 52 s, on 6f82141d (review of slice 4); other runs beside it not counted.
- Working copies: every agent reports its copies removed; an empty directory `.runs/executor-6/` stays.
- Form check, private paths, image and remarks checks: filled in with the record.

## Foundation entries

Every new decision and every binding sentence the change writes or alters is marked `the cycle's`; none stays marked `row <n>` alone or `projected`. The five settlements the task left to record are all held, each inside an entry that also adds parts the settlement does not give. Numbers D-993 to D-1001 are the ones written as D-991 to D-999 before `main` was merged. The pairs of examples below are those of the head that the merge base does not hold.

- **D-993** (`the cycle's`). Holds settlement 1 (plan row 1): a furnace stands on one fixed tile and is seen from the entry, „Idź — piec” works from the first minute, and the tile is revealed as any other.
  - complies: the tile of the furnace explored as any other, bringing its ore into the list of revealed tiles
  - violates: a furnace on a tile drawn by the map run
- **D-994** (`the cycle's`). Holds settlement 2 (plan row 2): the craftsman lights and feeds the furnace, and a thing of the furnace is made straight from ore, only at one that burns long enough.
  - complies: the sword's recipe naming ore and no iron; the description of „Dołóż do pieca” saying that „Oszczędne dorzucanie” does nothing at a furnace
  - violates: ore turned into iron before the sword
- **D-995** (`the cycle's`). The five branches of „Praca przy piecu”, their effects and prices, the embers and the turning of a worn sword into 3 ore.
- **D-996** (`the cycle's`). The sword: 6 ore and a rope, 40 minutes, damage 18, 40 blows, for both characters, and what acts on it and what does not.
- **D-997** (`the cycle's`). Holds settlement 5: a map with a furnace also asks for a time of survival.
  - complies: a new map with a furnace whose solving condition asks for a streak beside the thing made at it
  - violates: such a map solved in the minute its thing is made, whatever the streak
- **D-998** (`the cycle's`). What the first entry onto a map with a furnace and the first lighting bring into the Understanding.
- **D-999** (`the cycle's`). The prices the actions at a furnace and the making of the sword show.
- **D-1000** (`the cycle's`). The „Teren” section of a map's page names the furnace, and a furnace gives no „Ktoś tu jest”.
  - complies: the page of Zbocze — stary piec and its circle in the catalog with no „Ktoś tu jest”
  - violates: „Ktoś tu jest” on the page of a map that has a furnace and no figure
- **D-1001** (`the cycle's`). The balance instrument makes a sword from the stock only on maps after the first map with a furnace.
  - complies: a second thing with a furnace in its recipe made under the same rule with no change of the instrument's code
  - violates: the word for the sword in the code of the instrument
- **D-479** (`the cycle's`). Holds settlement 3: everything done at a furnace, the making of the sword included, grows „Praca przy piecu” alone.
  - complies: a strike of the sword adding practice to „Walka bronią jednoręczną”
  - violates: a strike of the sword adding practice to „Praca przy piecu”
- **D-956** (`the cycle's`). Holds settlement 4: each run for the mage's ore starts with the stock of the ore map's own measurement, only ore enters the mage's stock and the report counts the runs for the supplies.
- **D-19** (`the cycle's`). The drawing of a map shows the furnace from the entry, on a tile not revealed too, with no number.
  - complies: in a browser, hovering a tile marks its row in the list of revealed tiles, and hovering that row marks the tile, while the tab „Teren” of the area under the world on the screen of a map run is picked (D-311); in a browser with touch at a page area 360 px wide, a tap with a finger on a revealed tile marking its row in that list and the line under the drawing giving its numbers, and a tap elsewhere taking the mark off
  - violates: a double click or a drag on a tile that sends the character there or changes the program; a tap on a tile in a browser with touch that leaves its row unmarked, or a mark that stays after a tap elsewhere
- **D-24** (`the cycle's`). A map's data may hold one furnace and its tile.
  - complies: a new game map added as a row of the game maps' data, with the wolf and its chance per game minute among its attackers; the tile of a furnace written in the row of its map
  - violates: the wolf's chance per game minute of attacking written as a number in the code of attacks; the tile of a furnace drawn by the map run or written in the code of the map run
- **D-58** (`the cycle's`). A burning furnace warms by 0.5 degrees C a minute, together with a campfire, and „Ciepły posiłek” works at a campfire alone.
  - complies: a fight on the tile of a burning furnace cooling the body as a fight away from it does
  - violates: a furnace warming the character in a game minute of combat
- **D-71** (`the cycle's`). The burning of the furnace and its embers keep the campfire's place in a game minute, in combat too.
  - complies: a body in a tunic with „ciepło” cooled by the map and warmed by the tunic before the ending action takes effect; a tunic slowing the cooling of a minute and wearing by that minute in the same step; a furnace lit in minute 5 warming from minute 6 and losing a minute in each minute of a fight
  - violates: the warmth of enchanted clothing added after the ending action; a tunic that does not wear in the minute in which the step of the body ends the run in death; embers that stand still through a fight or lose a minute while the furnace burns
- **D-118** (`the cycle's`). The first entry onto a map with a furnace is among what reveals new things.
  - complies: a save of the current version loaded with the Understanding it holds
- **D-121** (`the cycle's`). The sword is among the weapons that can be enchanted and the first crafted one brings „Zaklnij płomykiem”; what the furnace brings is left to D-998.
  - complies: a revealed tile that holds a mushroom and an herb bringing both in its game minute; a bear beaten in a map run bringing its fur and the fur tunic in the game minute its turns resolve; a wolf's loot that takes the last free place of the backpack bringing „Wyrzuć” in the game minute the turns resolve; the first wolf beaten in a manual map run bringing the hide carrier with its other things in the game minute its turns resolve; the first flint crafted bringing „Skrzesaj — ognisko”, „Skrzesaj” and the tree „Krzesanie ognia” in the game minute the craft ends; a first berry brought by „Przywołaj” bringing „Sytość” and the dried berry; a first sword crafted before any other weapon bringing „Zaklnij płomykiem” and its tree
  - violates: a mushroom that comes only with the first piece of it gathered and not with a revealed tile that holds it; „Wyrzuć” brought by a full backpack only where a gathering filled it; the first wolf beaten in a manual map run bringing its other things and not the hide carrier; a summoned berry that brings neither because it was not gathered; a first sword crafted that brings no „Zaklnij płomykiem”
- **D-144** (`the cycle's`). „Uderz” names the sword too.
  - complies: a dodge of the character answered by a dodge of the wolf, the reduction then taking 5 off the wolf's next bite; a reduction set in the last turn of an encounter gone at the first bite of the next; „Uderz — Włócznia” dealing the damage of the spear piece in the main hand
  - violates: a wolf dodge consuming the character’s reduction; a reduction left from one encounter lowering the first bite of the next; „Iskra” asking for a target; „Ucisk” carried out by a character that has not bought its branch
- **D-290** (`the cycle's`). The group and the place of each new action and condition in the pick.
- **D-305** (`the cycle's`). „Przekuj — miecz” is one of the other ways a missing piece may come, so no mark of a threshold that cannot be met is shown.
- **D-306** (`the cycle's`). The targets of „Dołóż do pieca” show what the backpack holds, and the targets of „Przekuj” show no note.
- **D-316** (`the cycle's`). The scene shows the furnace on its tile, burning or cold, beside a campfire that may stand there.
  - complies: the place where the mage stands kept by the scene and not in the game state; the file and the place of the props and of the wolf read from the files of the game's data; an extinguished campfire greyed with `grayscale(1) brightness(0.55)`; the frames of the mage's sprite changing at the same beat at 1× and at 16×; the craftsman of a meeting at its place beside the mage that has not begun to walk to its next action
  - violates: the picture of a resource named in the code of the browser view; the picture or the file of the wolf named in the code of the browser view; a movement of the scene that jumps from one reading of the game to the next; the beat of the frames following the pace outside a fight; the place where the mage stands kept in the game state; the craftsman of a meeting left in the scene after „Wznów”, or standing at the place the next action leads the mage to while the mage still stands elsewhere
- **D-318** (`the cycle's`). For the actions of a furnace the character goes to the furnace, and with „Idź — piec” to the right edge. The place at the furnace comes from the plan, not from a text the human accepted.
- **D-344** (`the cycle's`). The chronicle writes „Piec wygasł” in the kind „Świat”.
- **D-348** (`the cycle's`). The going out of the furnace is an event of the simulation and is not held in the game state.
  - complies: the game state and the save holding no loss of the streak, no campfire gone out and no furnace gone out; the hint of a move handed to the chronicle alone
  - violates: a field of the game state, and with it of the save, holding the losses of the streak; the hint of a move passed to a function of the simulation
- **D-368** (`the cycle's`). „Idź — piec” counts in „W drodze” of the end-of-run window.
- **D-376** (`the cycle's`). „Czas palenia pieca” takes the numbers of „Czas palenia ogniska” and reads 0 where no furnace burns.
  - violates: a number field that takes 51 places; „Czas palenia pieca” taking 121 minutes
- **D-379** (`the cycle's`). The question of the decision names D-995 among the decisions that give branch effects and prices elsewhere; the heading alone changed.
- **D-380** (`the cycle's`). The reasons of the furnace stand before a lack in the backpack, in a given order.
- **D-416** (`the cycle's`). The furnace stands among the items of Wiedza, with base values alone.
  - complies: Enter and Space on the collapser of the row of a tree opening it in the browser, as the browser's own click of a native button; in the phone layout the card of a thing in a sheet from the bottom on `panel` framed in `accent`, and the row of a tree across the width of its area with the steps of each open branch under its description, as in the computer layout; the description of a thing and its lines of where it comes from and of its base values breaking between their words in the card, in both layouts; the furnace known since the first entry onto its map standing as a tile of „Przedmioty”
  - violates: a key handler on the collapser of a tree that stops Enter or Space, or a collapser that is no native button; the row of a tree as wide as its text alone; the description of a thing standing under its tile in the grid; the steps hidden in the phone layout; the plaque „nowe” in `accent`; the description of a thing crossing its card; the furnace known and standing in no tab
- **D-443** (`the cycle's`). „Idź — piec”, „Rozpal — piec” and „Rozdmuchaj — piec” are action kinds of their own, while „Dołóż do pieca” and „Przekuj” take targets.
  - complies: a former kind of action of a version before 24 translated nowhere, no saved game state that holds one being read (D-206); an item laid with the property of a fuel becoming a target of „Dołóż do pieca”
  - violates: a table that translates „Uderz — patyk” kept for the reader of saved game states; the sword named in the code as the target of „Przekuj”
- **D-451** (`the cycle's`). „Rozpal — piec” takes the flint from the backpack and „Przekuj — miecz” the sword.
  - complies: „Odnów — Tłuk” renewing only the club in the main hand while the chest holds a worn club; „Przekuj — miecz” taking the worn sword of the backpack while a more worn one stands in the main hand
  - violates: „Odnów — Tłuk” renewing a club of the chest; „Wielka odnowa” mending a club of the chest; „Przekuj — miecz” taking the sword of the main hand
- **D-455** (`the cycle's`). The actions of a furnace take nothing from the gear.
  - complies: „Wyrzuć — opatrunek” leaving the bandage of a pocket where it is; „Skrzesaj — Patyk” refused with a stick in the main hand alone; „Przekuj — miecz” refused with a worn sword in the main hand alone
  - violates: „Wyrzuć — opatrunek” taking the bandage out of a pocket; „Skrzesaj — Patyk” lighting the stick of the main hand; „Dołóż do pieca — Patyk” burning the stick of the main hand
- **D-466** (`the cycle's`). Zbocze — stary piec stands right after Zbocze — żleb II and before Las — matecznik.
- **D-469** (`the cycle's`). The sword is kept piece by piece and marked for no repair, binding, sharpening or patching.
- **D-487** (`the cycle's`). The furnace has a description in its data row, and the game computes its numbers from the data.
  - violates: a description of the dried berry saying that it is made of three berries or how much satiety it gives; a description of the furnace saying how many minutes it burns
- **D-495** (`the cycle's`). The curve of practice of „Praca przy piecu”; the making of the sword grows none of the three skills of making.
  - complies: the thresholds read by the simulation from the data of the character skills; 4 practice of „Praca przy piecu” giving a point
  - violates: a threshold written into the code of the simulation rather than into the data; the making of a sword counted to „Wytwarzanie broni”
- **D-496** (`the cycle's`). The levels of the five new branches are 1, 1, 3, 4 and 5.
- **D-512** (`the cycle's`). The furnace's icon has the colour `text-strong` on a tile not revealed too.
- **D-540** (`the cycle's`). The sword is held by its hilt in every movement and never seems to hang before the figure.
  - complies: a craftsman that goes to the bush for „Zbierz — Jagoda” at the walk of the mage, plucks there in a described movement put together from its own parts and has the badge of its action over its head; a craftsman in the picture band of Siedziba standing in its own frames of standing; the sheets of a new archetype named in the data, with no change of the code of the scene; a mage walking with the blade of the sword off its face and off the ground
  - violates: a craftsman drawn in a sheet of the mage at its death; a craftsman with no badge over its head because the decision on the badge speaks of the mage; the file of the craftsman's sheet named in the code of the browser view; starting clothes that give warmth; a sword drawn across the face of the figure while its hand stays on the hilt
- **D-560** (`the cycle's`). The flint lights the furnace too, without the branches of „Krzesanie ognia”.
  - complies: a mage lighting its campfire with nature energy while a flint lies in its backpack
  - violates: a craftsman refused „Zasil” because its archetype has no nature energy
- **D-562** (`the cycle's`). No branch of „Wytwarzanie broni” does anything to the sword, „Ostra krawędź” included.
- **D-622** (`the cycle's`). The layout of a map with a furnace keeps the furnace's place clear, and a far strip of the backdrop may reach into it.
- **D-720** (`the cycle's`). At the actions of a furnace the character goes to it, faces it and works there.
- **D-774** (`the cycle's`). The sword is thrown by the rules of the other weapons kept piece by piece.
  - violates: the three written into the code of the simulation; „Rzuć” refused to a sword in the main hand

Environment facts (both `the cycle's`):

- `game-icons-furnace-title` (`the cycle's`). The page of Delapouite's icon `furnace` names it "Furnace icon".
- `game-icons-broadsword-title` (`the cycle's`). The page of Lorc's icon `broadsword` names it "Broadsword icon".

Changed in their *Verification* field alone, so they take no mark (tests now hold, or no longer describe, a part; no meaning changed): D-41, D-53, D-63, D-132, D-150, D-195, D-282, D-293, D-320, D-387, D-388, D-397, D-444, D-499, D-563, D-600, and D-992 of `main` (the words saying its furnace part was unchecked, removed at the merge).

Precedence recorded: D-1001 narrows D-477. The passage of the accepted task that gives the outcome (To do 9): „Przyrząd robi miecz z zapasu dla postaci, której program go wymienia, i tylko na mapach, które stoją w danych za pierwszą mapą z piecem.”

Plan rows answered by an entry already stated, left unchanged: row 15 by D-456, row 17 by D-472, row 19 by D-792, row 25 by D-988.

Glossary: no entry written or changed. Part map: unchanged, no surface altered. *Violated* marks: none set or cleared. Invariants: no sentence corrected and none listed by the foundation check; `icon-credits` gains the two links to the environment facts in *Rests on*. No topical section opened. No guidelines rule with *Decision* `none`.

Changed invariant tests (the reviewers of the whole change and of the merge found none weakened):

- Saved game and its reader (`save-version`, `saved-game-reader`): `tests/sim/camp-programs.test.mjs`, `carried-versions.test.mjs`, `carried-fields-35.test.mjs` (new), `saved-game.test.mjs` (also `solved-map-manual-run`), `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, `furnace-map.test.mjs`, `furnace-walk.test.mjs`, `furnace-discovery.test.mjs` (the last three new); the furnace rows of the fields test stand in the shared `carried-fields-fixture.mjs`.
- Closed lists, names, items and tiles: `program-closed-lists.test.mjs` (`program-closed-lists`), `content-identifiers.test.mjs` (`content-identifiers`), `former-names.test.mjs` (`former-identifiers`), `combat.test.mjs` (`program-rule-pick`), `kept-out-items.test.mjs` (`trip-transfer`), `map-run-tiles.test.mjs` (`map-run-tiles`), `skills.test.mjs` (`action-duration-minimum`), and the fixture `tests/invariants/program_fixture.py`, whose new game now knows the furnace.
- Screens and pictures (under `tests/view`): `doing-movements.test.mjs` and `scene-props.test.mjs` (`scene-picture-coverage`), `icon-credits.test.mjs` (`icon-credits`), `icons.test.mjs` (`sprite-credits`), `judging-cache.test.mjs` (`judging-cache-reading`), `scene-picture.test.mjs` (`loop2-container-sprites`).

Tests with a `decision:` line added (file: decisions):

- balance: craftwork (D-1001), extraction-stock (D-956)
- sim: camp-programs (D-992), carried-versions (D-206), data (D-290, D-466, D-998), forge (D-136, D-380, D-562, D-994, D-996), furnace-conditions (D-376, D-994), furnace-discovery (D-118, D-998), furnace-embers (D-380, D-995, D-999), furnace-fire (D-58, D-380, D-560, D-994), furnace-map (D-466, D-997), furnace-tree (D-479, D-560, D-998), furnace-walk (D-379, D-993), furnace (D-58, D-71, D-995), reforge (D-305, D-380, D-995), sword (D-144, D-469, D-774, D-995, D-996), tiers (D-496)
- view: camp-programs (D-992), catalog-lines (D-325, D-466), doing-movements (D-720), drawings-list (D-600), furnace-knowledge (D-368, D-416, D-487), furnace-pick (D-306, D-999), furnace-status (D-344, D-348), furnace-terrain (D-19, D-993, D-1000), furnace-tree (D-199, D-995), furnace-work (D-318, D-720), held-things (D-540), map-lines (D-327, D-997, D-1000), program-editor (D-290), rule-pick-view (D-290), rule-picks (D-290), scene-furnace (D-316), scene-props (D-622), weapon-hand (D-540), world-area (D-512)

`decision:` lines altered (the quotation follows a changed sentence): `tests/sim/rule-conditions.test.mjs` and `rule-faults.test.mjs` (D-305), `tests/view/rule-picks.test.mjs`, `rule-pick-view.test.mjs` and `spells-pick.test.mjs` (D-306), `tests/view/world-area.test.mjs` (D-512). No `decision:` line was dropped without a replacement.

Tests changed under a `decision:` line that itself stands as before (found by matching the diff's hunks to the enclosing test, so approximate at the edges of shared tables):

- `tests/balance/craftwork.test.mjs`: D-1001
- `tests/balance/extraction-stock.test.mjs`: D-956
- `tests/sim/action-targets.test.mjs`: D-443, D-774
- `tests/sim/actions.test.mjs`: D-145, D-290
- `tests/sim/archetypes.test.mjs`: D-175, D-479
- `tests/sim/camp-programs.test.mjs`: D-165, D-992
- `tests/sim/carried-versions.test.mjs`: D-206
- `tests/sim/combat.test.mjs`: D-144, D-443
- `tests/sim/data.test.mjs`: D-24, D-63, D-120, D-121, D-128, D-136, D-143, D-150, D-195, D-290, D-306, D-387, D-443, D-444, D-456, D-464, D-466, D-479, D-560, D-998
- `tests/sim/gear-state.test.mjs`: D-456
- `tests/sim/gear-wear.test.mjs`: D-443, D-456
- `tests/sim/order-data.test.mjs`: D-136
- `tests/sim/pieces.test.mjs`: D-469
- `tests/sim/rule-conditions.test.mjs`: D-305
- `tests/sim/rule-faults.test.mjs`: D-305
- `tests/sim/rule-pick-data.test.mjs`: D-290
- `tests/sim/saved-game-pieces.test.mjs`: D-206, D-213, D-469, D-471
- `tests/sim/saved-game-spells.test.mjs`: D-206, D-213
- `tests/sim/saved-game.test.mjs`: D-206, D-213
- `tests/sim/spells-data.test.mjs`: D-199, D-495
- `tests/view/camp-programs.test.mjs`: D-992
- `tests/view/catalog-lines.test.mjs`: D-149, D-325, D-466
- `tests/view/doing-movements.test.mjs`: D-720
- `tests/view/drawings-list.test.mjs`: D-600
- `tests/view/end-window-lines.test.mjs`: D-53, D-132, D-368, D-466
- `tests/view/gear-editor.test.mjs`: D-443
- `tests/view/gear-rule-panel.test.mjs`: D-363
- `tests/view/held-things.test.mjs`: D-540
- `tests/view/map-catalog.test.mjs`: D-149, D-325, D-466, D-499
- `tests/view/map-lines.test.mjs`: D-149, D-327, D-388, D-397, D-466, D-997, D-1000
- `tests/view/maps-screen.test.mjs`: D-325, D-331, D-388, D-397
- `tests/view/program-editor.test.mjs`: D-282, D-289, D-290, D-363, D-443
- `tests/view/region-strips.test.mjs`: D-149, D-325, D-331
- `tests/view/repair-pick.test.mjs`: D-290, D-363
- `tests/view/rule-pick-view.test.mjs`: D-290, D-293, D-306, D-363
- `tests/view/rule-picks.test.mjs`: D-290, D-306
- `tests/view/scene-picture.test.mjs`: D-320
- `tests/view/scene-props.test.mjs`: D-622
- `tests/view/spells-pick.test.mjs`: D-306
- `tests/view/standing-figure.test.mjs`: D-445
- `tests/view/strip-lines.test.mjs`: D-149
- `tests/view/weapon-hand.test.mjs`: D-540
- `tests/view/world-area.test.mjs`: D-41, D-43, D-512

## Minor findings

The findings of reviews that no fix made. Minor 3 of the review of the whole change (stale *Verification* fields) is not listed: the return step mended it (the fields of the decisions it named now call only the untested parts unchecked). Minor findings of slice reviews that a later fix or step mended are not listed.

1. Two pictures of the sword or weapon blow show the arm the same, so the wind-up differs by the leap and knee alone. „Two images of „Uderz” now have the same arms”; „nothing to fix for the merge”. `src/browser/sim/data/movements-fight.ts:107-114` (whole review, Minor 11; slice 17, Minor 2).
2. Nobody judged the two new credit lines by eye on a phone. „The credits were not seen in the phone layout”, `src/browser/view/credit-lines.ts` (whole review, Minor 12; slice 8, Minor 1). Since then a browser test opened that window in the computer and phone layouts and passed, and the fix's reviewer counted the point as no longer open.
3. A save is refused if the furnace stands on another tile than today's map data give. „The load also compares the furnace's tile with today's map data”, `src/browser/sim/saved-game.ts` (slice 4, M-1). The reviewer of the whole change held that it agrees with the saved-game guideline.
4. A comment in one test still says that no map holds a furnace. „"No map of the game holds a furnace yet, so each case composes its own." Zbocze — stary piec holds one.” `tests/sim/furnace-walk.test.mjs:1-2` (return-step review, 3).
5. No test enchants a sword, and one test's name counts four marked weapons while the sword is a fifth. „the test name says "the four marked weapons … and nothing else"; the sword is a fifth marked weapon and the test does not try it”, `tests/sim/enchanting.test.mjs:262` (return-step review, 4).
6. The numbers of „Czas palenia pieca” are pinned by a test that carries no `decision:` line, so the decision still calls them unchecked. „pins `min: 0, max: 120, step: 1, defaultValue: 20` but has no line `decision:`”, `tests/sim/data.test.mjs:920`; D-376 and D-994 (return-step review, 5).
7. One example in a decision is already held by a test. „the pair is for the place of the multiplier alone, but still has the violating example "„Rzuć” refused to a sword in the main hand"”, D-774, *Verification* (return-step review, 6).
8. A line in one test sets a value on the wrong object and does nothing. „`natureEnergy: 10` on the character, but the field belongs to the map run”, `tests/sim/furnace-fire.test.mjs:240-243` (review of the return step's fix).
9. Two code comments point to the wrong decision for the camp's rule. „give D-996 for "a camp program makes nothing whose recipe asks for a place of work". D-996 says what the sword is. The rule is the first sentence of D-992”, `src/browser/sim/camp-programs.ts:42`, `src/browser/view/program-editor.ts:363` (merge review, 1).
10. No test would notice if the rule panel stopped telling a camp program apart when the player switches a rule's action. „No test holds the kind passed from the rule panel to `switchItems`”; the program check would still refuse the sword. `src/browser/view/rule-panel.tsx:220` (merge review, 2).

## Findings outside the task's scope

1. The drawings page's list of reserved names lacks the furnace's, which breaks nothing today. „`RESERVED` lacks the key `furnace` that the drawings page now uses”, `scripts/drawing-variants.mjs:18` (whole review; slice 18, 4).
2. One test file of the saved game is very slow and grows with each save version. „`tests/sim/carried-fields.test.mjs` takes about 13 minutes alone and grows with each version of the saved game. It was so before” (whole review). The time was measured before `main`, which split that test into files, was merged.
3. A comment counts 11 conditions where the document holds 10; it was so before this change. `tests/sim/saved-game-fixture.mjs:58`, the comment at `SEEN` (return step; return fix, defects left uncorrected).
4. The decision log fails the formatter's check, as it did before. „`foundations/decisions.md` fails `prettier --check`; it did before this fix too” (fix of the whole review, defects left uncorrected).
5. One quality test fails on this computer when run with the project's own Python environment, on `main` too. `tests/quality`, `test_invariant_support.WindowsExitedProcessCleanup.test_child_left_running_by_an_exited_process_is_killed`: „With the Python of `.runs/quality-venv` it fails on `origin/main` 0fb06f6e (2 of 2 runs) and on the head (2 of 2). With this computer's own Python … it passes on `origin/main`” (merge review).
6. One unnamed simulation test failed once in a reviewer's run that was cut off before its end. „It had shown one failure, which I did not identify” (return-step review, `tests/sim`). A complete run of `tests/sim` afterwards had 3200 of 3200 passing; a test that fails now and then is not ruled out.

## Course of the cycle

- **Task and sources:** task 13 of project 3, „piec rzemieślnika”, frozen as the cycle's `task.md`.
- **Process pin:** `bc3ad67e`, unchanged.
- **Spec:** none; the task left no open design choice.
- **Route:** planned, the change too large for one author.
- **Plan:** 35 slices, a 36th added for a repeated test; the orchestrator amended later slices to take what earlier ones left.
- **Choices:** 14 rows in the record's questions table. Two departures from the retry rule: slices 3 and 7 left failing tests their plan had not announced; the plan was mended and no retry one class higher was made.
- **Blocking findings left:** none.
- **Record:** added with the next commit.
