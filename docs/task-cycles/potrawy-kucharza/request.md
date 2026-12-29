**State: ready** — reviews passed; items 1 to 4 under *Fix or let through* wait for your answer.

## What you will see

The cook now cooks. On a map and at the camp, a program rule cooks berry soup or moss brew at a burning campfire, one portion at a time or, with a bought branch, three in a big pot.

- **Eating a dish.** The soup slows the fall of satiety and the brew slows cooling, for a few hours of game time. Only the dish eaten last works.
- **A new condition** reads how many minutes the working dish has left.
- **A new tree, „Gotowanie",** with its own branches, one of which lets the cook start one more cooking on the embers after the fire went out.
- **Screens.** The line under satiety or temperature, the explanation of those values, the character's card at the camp, the camp report, the knowledge screen and the chronicle name the dish.
- **Scene.** The cook stands at the fire and stirs a dark iron pot with a wooden ladle.
- **Waiting for a whole set.** A cook at the camp now counts as making an awaited dish, and the hint that the camp also uses a thing covers cooking ingredients.
- **The sentences that the cook does not cook yet** are gone. The window of the meeting with the cook says „Tylko on gotuje."

![The cook stirring a pot at the campfire](https://github.com/mariusznazar/screenshots/blob/faaf81ca6331efd680118176d622b0998ac4392c/loop2/potrawy-kucharza/cooking-at-the-fire.png?raw=true)

![The cook eating a berry soup](https://github.com/mariusznazar/screenshots/blob/faaf81ca6331efd680118176d622b0998ac4392c/loop2/potrawy-kucharza/eating-the-soup.png?raw=true)

### Underneath

Dishes, cooking, embers and the working dish are new parts of the simulation; the saved game moves to a new version, and older saves are carried over.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three things were never tried in the running game: a fight breaking off a cooking, the card shown when sending a mage or a craftsman with a cooking rule, and the camp hint about cooking ingredients on a waiting character. One long test run was also stopped at its 30-minute limit and finished only in parts. Tests or reading cover all three, so a fault would be in how it looks, and you would meet it while playing. Trying them in this request costs a session and one review round; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through accepts the risk; undoing it, a later correction. I recommend letting it through, since the rules behind each are tested and CI runs the whole suite. The weak point: a broken layout is exactly what tests miss. An agent that reruns the stopped command stops it after 30 minutes again unless it ends sooner; a task could be "speed up the full simulation and view test run", and whether it can run in parallel is known only as yes, up to the memory of the computer. Try them in this request, make a task of it, or let it through?

   Steps by hand:
   1. Send a cook to a map with wolves with a rule that cooks, and wait for an attack during a cooking. The cooking should stop, the berries stay, and no soup appears.
   2. Open the send card of a mage whose program cooks. The cooking rule should be listed as one the mage will not carry out.
   3. Let a character wait for a whole set containing berries while the camp cooks soup. The hint should say the camp also uses berries.

2. If the fire goes out during a cooking, the rule shows both "now, in progress" and "no fire burns here". The dish still comes out right, but a player may think the cooking stopped. Hiding the second line costs a session and a review round and changes how every running rule looks; undoing it, one change. Making a task of it keeps today's look until then; undoing it, nothing. Letting it through keeps the two lines; undoing it, nothing. I recommend a task, since the change reaches beyond cooking. The weak point: it is a small confusion that may never be asked about. Make a task of it? (Findings outside the task's scope, 1)

3. The review of the whole change did not open some older decisions that touch the edges of this change. A rule among them could be broken without anyone noticing, and you would meet it as odd behaviour. A fresh reviewer reading them costs about one session; undoing it, nothing. A task for it costs the same later. Letting it through costs nothing now; undoing it, a later correction. I recommend letting it through, since the later reviews and the tests found no conflict. The weak point: nobody read those decisions against the change. Have them read in this request, make a task of it, or let it through? (Course of the cycle)

4. The tests of the saved game took about 18 minutes, which slows every change to the save. A task would be "speed up the saved game tests"; whether they can run in parallel is not known, so it would start by finding out. Doing nothing costs the same wait each time; undoing it, nothing. I recommend making the task. The weak point: the time was measured once, on a busy computer. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The window of the meeting with the cook says „Tylko on gotuje." instead of announcing dishes for later.
6. A condition asking for at least some stock of a dish suggests the food group, as for any food; only the other conditions about dishes were settled otherwise in the task.
7. A later change of the save format drops a dish working at the camp and the camp's embers, so a player could lose up to four hours of one dish at such an update. Carrying them over was not worth the code.
8. The measurement files of the balance tool now list two extra counters, for the soup and the brew, both at zero. All other numbers of the 63 reference programs are unchanged.
9. These entries of the project's decision record were written or changed by the cycle, not seen by you at the task: only the last dish works, with these numbers; a cooking needs a burning fire save one try on embers; dishes are counted and hold no numbers of their own; the new condition is for every character, 0 to 240, first 1; meeting the cook brings cooking, both dishes, the condition and the tree; hunger and a dead fire do not stop cooking as work; a finished cooking grows the cooking skill; that skill's levels, branches, effects and prices; the brew slows cooling under the common cap; the body's usual numbers are those with no dish; the greyed pot action says its branch is not bought; where the two actions and the condition stand in the rule picker; what a condition about a dish suggests; camp programs hold both cookings and the condition; the pot may be picked at the camp once anyone bought its branch; a second line under satiety or temperature and their explanations name the dish; the chronicle names a replaced dish; the character's card and the camp report name dishes; a dish comes from cooking; cooking leads the character to the fire; a cook at the camp counts as making an awaited dish; the three new icon titles.
10. Five kinds of checks that guard the product's standing rules were changed to match the new things: saved game versions, the saved game reader, the closed lists of camp programs, the old names register and the icon credits.

## Cost

About 13 hours of agent work across 128 stages: one planner, 26 pieces of work, three merges of the main branch and 13 review turns. About 598 million tokens, mostly read from cache: 390 million on the cheapest model, 181 million on the middle one, 27 million on the strongest. The table of stages is in the cycle's record.

## How to merge

Merge with a merge commit, not squash or rebase, so that the link to the cycle's record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — przeglądy przeszły; na Twoją odpowiedź czekają pozycje 1–4 z grupy „Napraw albo przepuść".

## Co zobaczysz

Kucharz gotuje. Na mapie i w obozie reguła programu gotuje przy płonącym ognisku zupę jagodową albo wywar z mchu: po jednej porcji, a po wykupieniu gałęzi po trzy w dużym garnku.

- **Jedzenie potrawy.** Zupa spowalnia spadek sytości, wywar spowalnia stygnięcie, przez kilka godzin gry. Działa tylko zjedzona ostatnio.
- **Nowy warunek** czyta, ile minut zostało działającej potrawie.
- **Nowe drzewo „Gotowanie"** z gałęziami; jedna pozwala zacząć jeszcze jedno gotowanie na żarze po zgaśnięciu ogniska.
- **Ekrany.** Potrawę nazywają: linia pod sytością albo temperaturą, objaśnienia tych wartości, karta postaci w obozie, raport obozu, „Wiedza" i kronika.
- **Scena.** Kucharz stoi przy ognisku i miesza w ciemnym żeliwnym kociołku drewnianą chochlą.
- **Czekanie na komplet.** Kucharz w obozie liczy się jako ten, kto robi wyczekiwaną potrawę, a podpowiedź „obóz też tego używa" obejmuje składniki gotowania.
- **Zdania, że kucharz jeszcze nie gotuje, znikły.** Okno spotkania kucharza mówi „Tylko on gotuje.".

Zrzuty ekranu są wyżej.

### Pod spodem

Potrawy, gotowanie, żar i działająca potrawa to nowe części symulacji; zapis gry ma nową wersję, a starsze zapisy są przenoszone.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Napraw albo przepuść

1. Trzech rzeczy nikt nie widział w działającej grze: walki przerywającej gotowanie, karty wysyłania maga albo rzemieślnika z regułą gotowania i podpowiedzi obozu o składnikach u czekającej postaci. Jeden długi przebieg testów zatrzymano na limicie 30 minut i dokończono częściami. Testy albo lektura kodu obejmują wszystkie trzy, więc ewentualny błąd byłby w wyglądzie i zobaczyłbyś go, grając. Sprawdzenie w tym PR to sesja i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na potem zostawia je nieobejrzane; cofnięcie nic. Przepuszczenie przyjmuje ryzyko; cofnięcie to późniejsza poprawka. Rekomenduję przepuścić, bo reguły za każdym są przetestowane, a CI puszcza cały zestaw. Słaby punkt: rozsypanego układu testy właśnie nie łapią. Ponowny przebieg zatrzymanej komendy znów stanie po 30 minutach, jeśli nie skończy wcześniej; możliwe zadanie to „przyspieszyć pełny przebieg testów symulacji i widoków". Sprawdzić teraz, zrobić zadanie, czy przepuścić?

   Kroki ręczne:
   1. Wyślij kucharza na mapę z wilkami z regułą gotowania i poczekaj na atak w trakcie. Gotowanie ma się przerwać, jagody zostać, zupa nie powstać.
   2. Otwórz kartę wysyłania maga, którego program gotuje. Reguła gotowania ma być wymieniona jako ta, której mag nie wykona.
   3. Niech postać czeka na komplet z jagodami, gdy obóz gotuje zupę. Podpowiedź ma powiedzieć, że obóz też używa jagód.

2. Gdy ognisko zgaśnie w trakcie gotowania, reguła pokazuje naraz „teraz — ta czynność trwa" i „tu nie płonie ognisko". Potrawa wychodzi poprawnie, ale gracz może uznać, że gotowanie stanęło. Ukrycie drugiego napisu to sesja i runda przeglądu i zmienia wygląd każdej trwającej reguły; cofnięcie to jedna zmiana. Zadanie na potem zostawia dzisiejszy wygląd; cofnięcie nic. Przepuszczenie zostawia oba napisy; cofnięcie nic. Rekomenduję zadanie, bo zmiana sięga poza gotowanie. Słaby punkt: to drobne zamieszanie, o które nikt może nie zapytać. Zrobić z tego zadanie?

3. Przegląd całości nie otworzył kilku starszych decyzji dotykających obrzeży tej zmiany. Któraś mogłaby być złamana bez śladu i zobaczyłbyś to jako dziwne zachowanie. Świeży recenzent, który je przeczyta, to mniej więcej sesja; cofnięcie nic. Zadanie kosztuje to samo później. Przepuszczenie nic dziś nie kosztuje; cofnięcie to późniejsza poprawka. Rekomenduję przepuścić, bo późniejsze przeglądy i testy nie znalazły konfliktu. Słaby punkt: nikt tych decyzji nie zestawił ze zmianą. Przeczytać w tym PR, zrobić zadanie, czy przepuścić?

4. Testy zapisu gry trwały około 18 minut, co spowalnia każdą zmianę zapisu. Zadanie „przyspieszyć testy zapisu gry" zaczęłoby od sprawdzenia, czy da się je puścić równolegle, bo tego nie wiadomo. Bez niego czekanie zostaje; cofnięcie nic. Rekomenduję zadanie. Słaby punkt: czas zmierzony raz, na obciążonym komputerze. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, napisz która.

5. Okno spotkania kucharza mówi „Tylko on gotuje." zamiast zapowiadać potrawy na później.
6. Warunek „zapas potrawy co najmniej N" podpowiada grupę jedzenia, jak przy każdym jedzeniu; zadanie rozstrzygało inaczej tylko inne warunki o potrawach.
7. Następna zmiana formatu zapisu pominie potrawę działającą w obozie i żar ogniska obozowego, więc gracz może przy takiej aktualizacji stracić do czterech godzin jednej potrawy. Przenoszenie nie było warte kodu.
8. Pliki pomiarów narzędzia do balansu mają dwa dodatkowe liczniki, zupy i wywaru, oba równe zeru. Pozostałe liczby 63 programów wzorcowych są bez zmian.
9. Te wpisy dziennika decyzji projektu cykl napisał albo zmienił, a nie widziałeś ich przy zadaniu: działa tylko ostatnia potrawa, z tymi liczbami; gotowanie wymaga płonącego ognia poza jedną próbą na żarze; potrawy liczy się w sztukach i nie mają własnych liczb; nowy warunek ma każda postać, 0 do 240, na początku 1; spotkanie kucharza odsłania gotowanie, obie potrawy, warunek i drzewo; głód i zgaszony ogień nie zatrzymują gotowania jako pracy; skończone gotowanie rozwija „Gotowanie"; poziomy, gałęzie, skutki i ceny tej umiejętności; wywar spowalnia stygnięcie pod wspólną granicą; zwykłe liczby ciała to te bez potrawy; wyszarzony „garnek" mówi, że gałąź niewykupiona; miejsca obu czynności i warunku w panelu reguły; co podpowiada warunek o potrawie; programy obozowe mają oba gotowania i warunek; „garnek" da się wybrać w obozie, gdy gałąź kupił ktokolwiek; druga linia pod sytością albo temperaturą i ich objaśnienia nazywają potrawę; kronika nazywa zastąpioną potrawę; karta postaci i raport obozu nazywają potrawy; potrawa pochodzi z gotowania; gotowanie prowadzi postać do ognia; kucharz w obozie liczy się jako robiący wyczekiwaną potrawę; trzy tytuły nowych ikon.
10. Zmieniono pięć rodzajów testów pilnujących stałych reguł gry, pod nowe rzeczy: wersje zapisu, wczytywanie zapisu, zamknięte listy programu obozowego, rejestr starych nazw i autorów ikon.

## Koszt

Około 13 godzin pracy agentów w 128 etapach: planista, 26 kawałków, trzy scalenia z `main` i 13 tur przeglądu. Około 598 mln tokenów, głównie z pamięci podręcznej: 390 mln na najtańszym modelu, 181 mln na średnim, 27 mln na najmocniejszym. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Scal commitem scalającym, nie przez squash ani rebase, żeby link do zapisu cyklu działał.

</details>

## Technical changes

The change sits in `src/browser/sim` (dishes in the data, the actions `cookDish` and `cookPot` of the skill `cooking`, the condition `dishBelow`, embers of a campfire, the working dish and its stream of random numbers, camp cooking), `src/browser/view` (rule pick, body row, card, camp report, knowledge, chronicle, scene) and `assets/sprites` (pot and ladle). The walk targets moved out of `program.ts` and `startActivity` out of `run.ts`. The save version is 41. Main was merged three times; the task's decisions were renumbered twice and stand as D-1023 to D-1028. The review of the whole change found one Important fault, the explanation of temperature dropping both the warm meal and the brew at clothing of 45 to 69 %, fixed in `e10c8c8a4` with nine of its Minor findings; the tenth was the return step (`54e9afc19`, `da8a36452`).

## Checks

- Final gate: the CI run on the request's last head. Result: waiting.
- `npm test` was not run on the author's computer; a single full run of `tests/sim` and `tests/view` during the second merge was stopped unfinished at 30 minutes (453 passed, none failed) and the remaining files ran separately.
- Foundation check: 0 errors. Instruction files check: 0 errors.
- Mutation testing: once in the review of the whole change, 1 min 22 s, 307 mutants, 234 detected, 56 survived, 17 not covered; not covered by the run: data files, the saved game reader, most of `body.ts`, `waited-things.ts`, `src/browser/view`.
- Balance sweeps of 63 reference programs, seeds 1-500, against main at 459233816: no difference except the two zero tallies.
- Long runs: `node --test --test-concurrency=2` over `tests/sim` and `tests/view`, 20 min 26 s at the first merge, stopped at 30 min at the second; the saved game set, about 18 min.
- Walks: in a headless browser, computer and phone layouts, for the pick, eating, cooking on a map and at the camp, body row, card, camp report, knowledge, chronicle, cook's window and tiles, scene. Not walked: see item 1.
- Form check, private paths check, record checks: see the record.
- Kept directories of earlier tasks, because the script could not tell they are no longer needed: `nowa-postac-sie-przedstawia` (commits not on origin), `rzeczy-z-pieca` (uncommitted changes), `testy-karty-i-python` (uncommitted changes), `base` (a base copy named for no task).

## Foundation entries

- D-1023 — only the dish eaten last works; the two dishes and their numbers (the cycle's). Pair: complies "a new dish that slows hunger for longer than the soup and gives less satiety, so that each of the two is the better one somewhere"; violates "a new dish with more satiety than the soup, a stronger and longer slowing of hunger and the same ingredients".
- D-1024 — a cooking needs a burning campfire at its start, save one try on embers for each lighting (the cycle's).
- D-1025 — dishes are counted and hold no numbers of their own (row 3).
- D-1026 — the branches of „Gotowanie", their effects and prices, and what the two cookings take and give (the cycle's).
- D-1027 — a second line under satiety or temperature names the working dish (the cycle's).
- D-1028 — what „W obozie" says of a working dish (the cycle's, split off D-447 for the limit of words). Pair: complies "the card on Siedziba and the header card of the screen Postać showing the working soup at the end of the line of D-447"; violates "a screen that writes what a character with a working soup does at the camp and leaves the soup out".
- D-992 — a camp program holds both cookings and the condition (the cycle's). Pair: complies "a saved game state with a camp rule „Ugotuj — zupa jagodowa” loading"; violates "the load refusing that document".
- Changed, all the cycle's: D-58, D-196, D-244, D-289, D-290, D-318, D-344, D-376, D-387, D-450, D-479, D-487, D-495, D-496, D-988, D-1004, D-1005, D-1009, D-1017; the invariant `icon-credits`; three environment facts with the icon titles.
- Invariant tests changed: `save-version`, `saved-game-reader`, `program-closed-lists`, `simulation-inputs`, `former-identifiers`, `content-identifiers`, `icon-credits`. Surfaces and *Violated* marks: none.

## Minor findings

1. The thin handle of the pot nearly disappears on the darker grounds of two maps; the pot itself reads well. `assets/sprites/held-pot.png`, rows 0-3. The human chose this drawing.

## Findings outside the task's scope

1. A running cooking shows „tu nie płonie ognisko" beside „teraz — ta czynność trwa" after the fire goes out: the row answers whether the rule could start now, as it does for every action. `src/browser/sim/program.ts`.

## Course of the cycle

- **Task and sources:** the dishes of the cook, cooking on a map and at the camp, after the archetype of the cook; the frozen task stands in the record.
- **Process pin:** the-way at bc3ad67ededbeea53e6687c27bc387b96603abf7, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** planned slices, since the change did not fit one agent.
- **Plan:** `plan.md` of the record, 26 slices.
- **Choices:** 26 rows of the questions table of the record.
- **Blocking findings left:** none.
- **Record:** to be linked.

The review of the whole change read 110 decisions of its index whole and listed 438 by heading, without reading D-71, D-179, D-195, D-246, D-310, D-446, D-503, D-775, D-791, D-991, D-995, D-1018 and D-1021, which bear on the edges.
