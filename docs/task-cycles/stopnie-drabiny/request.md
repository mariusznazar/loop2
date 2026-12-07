**State: ready** — five items under "Fix or let through" wait for your answer; nothing blocks the merge.

## What you will see

The ladder of maps in the game grew from 15 to 29 maps. Behind eight maps — Las — wataha, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — jar and Martwa strefa — stand new stages that differ from the map before them in numbers alone: a longer streak to survive, more attackers to beat, wolves that come more often, a colder map. Six of these lines have two stages (for example "Zbocze II" and "Zbocze III"); the lines of Las — wyręb and of Pustkowie — legowisko have one, because a second stage made a map further on almost as easy as the map before it (the margin fell to 1 run of 500). Las — matecznik gets no stages, as the task said, and the line of Las — głębiej stays at its three stages. So the ladder holds 29 maps, one short of the "about thirty" the task named, and the two short lines are the reason.

Every one of the 29 maps can be solved by the best test program with what the earlier maps gave, and every one is harder than the map that opens it, by the instrument's own measure, with no exception. Pustkowie used to be the one map let through as not harder than Las; it is now colder (−5 °C instead of 5 °C) and measures harder than Las, while it still asks for the fire spell "Otul" and can still be passed without it with wood carried in.

A bandage in a pocket now heals the character in a fight on Las — matecznik. The maps before it give 11 points of practice of the healing skill, which is enough for the branch "Ucisk" at its new price of 1 point (it cost 3). Two test programs now make and use bandages on Las — wyręb II and on Zbocze II, and the program written for Las — matecznik carries bandages again; on that map it solves 81.2 % of 500 runs, against 54.8 % before.

Three small things left after the tutorial are done: the keyboard outline of the heading "Kto idzie" on the screen Mapy no longer touches the frame of the first hint (it clears it by 1.6 px on a 360 px phone and by 3.6 px on a computer screen); the description of the hint's close button in the style guide, and the matching sentence on the kitchen-sink page, now say what the game does (a close button covered whole by a window is out of reach and has no disabled look); and a test comment says what is true.

No screenshot is shown; see item 4.

### Underneath

Each new stage is a row of data that names the map that opens it and gives only the numbers in which it differs, so the game composes its name and everything else from the map before it. The four view tests that spell out the maps, the tests of the data and the two invariant tests that list the maps were extended with the new rows.

## For you to decide

### Needed from you

none

### Fix or let through

1. The full set of tests took 17 minutes 34 seconds on my computer when I ran it on the base (no other test run beside it; most of the time was the Docker tests on a cold cache, 13 minutes, and the invariant tests, 16 minutes, running side by side). If that is slow for you, whoever runs the tests before each merge waits that long every time, and a slow suite is run less often. Making a task to speed it up costs a task later; undoing it, nothing. Letting it through costs nothing today. I recommend making the task, since the same wait returns in every cycle and the times by directory are already measured. Its weak point: nothing here shows that the Docker part can run in parallel with the rest, so the task starts by finding that out. The proposed task is "Speed up the full set of tests on a cold start" (whether it can run in parallel: not known). Make a task of it?
2. The full balance measurement of all 29 maps took 26 minutes 1 second (the final run; the earlier one over 27 maps took 22 minutes 27 seconds), and a person or an agent that runs it for the next map waits that long once for every full check; an agent that stops a run after 30 minutes loses the result, so the next stage added to the ladder may reach that limit. The run already counts on 19 threads, and it is not known whether more threads, a cache of the maps measured earlier or a cut of the programs measured on each map would shorten it. Making a task costs a task later; undoing it, nothing. Letting it through leaves the measurement near the limit. I recommend making the task, since a longer ladder will cross the limit. Its weak point: the speed-up may change what the measurement shows, so the task has to prove equal results first. The proposed task is "Speed up the full balance measurement" (whether it can run in parallel: it already does, on 19 threads; more is not known). Make a task of it?
3. Five findings were left unfixed, and the player or whoever works on the ladder next will feel them (Minor findings, 1 and 2; Findings outside the task's scope, 1, 2 and 3): (a) the branch "Ucisk" is bought with 10 points of healing practice and the maps before Las — matecznik give 11, so a later change to the bandage programs or to the wolves of Zbocze II and III can drop the practice under 10, and the bandage in a pocket stops healing on Las — matecznik without any test failing; (b) one sentence in the instrument's skill about the time of a narrowed run does not parse and says "a ladder of 29" where that run used 31 entries; (c) a comment in the data of Las — wyręb II says the margin of Zbocze — grań fell "from 219", while with this one stage it was 168; (d) the style guide says the view "Postęp" lists open maps first, while the game lists the maps in their order in the data (older than this change); (e) runs of 100 seeds misread Martwa strefa (the best program of its opener reads 15 % on 100 seeds and 50.8 % on 500), cause not found. Fixing (a) to (c) in this request costs a round of correction with its review; (a) needs a test that holds the practice, (b) and (c) are two wording fixes; undoing it, nothing. Making a task of them costs a task later; undoing it, nothing. Letting them through leaves (a) as a quiet risk and (b) and (c) as small untruths in a skill and a comment. I recommend fixing (b) and (c) now and making a task of (a), (d) and (e), since (a) needs its own design (a test or a margin) and (b) and (c) are one-line corrections. Its weak point: a correction round for two sentences is slower than a task. Fix them in this request, make a task of them, or let them through?
4. One check was not done: I did not publish a screenshot of the heading "Kto idzie" with its outline, so you see none. The executor measured the gap in pixels in the running game, on a 360 px phone page made by resizing the browser (not by a touch session) and on a 1280 px screen, and kept one screenshot only on the computer where it ran. If the outline still touches the frame on a real phone, a player who uses the keyboard sees a heading outline across the first hint on the first day. Doing the check in this request costs a session with the game running and a round of review; undoing it, nothing. Making a task leaves the heading unchecked on a phone until someone looks; undoing it, nothing. Letting it through accepts that risk. I recommend letting it through, since the measured gap is positive in both layouts. Its weak point: the measurement was on a resized browser, not on a phone. The steps of the check by hand, whose result you write down as a remark: 1. Start the game on your computer and sign in. 2. Open the screen Mapy and, with the first hint showing, press the Tab key until the heading "Kto idzie" has its outline. 3. The outline should stand wholly above the frame of the first hint, in a browser window 360 px wide and in a full-size window. Do it in this request, make a task of it, or let it through? (Checks, 4)
5. The review of the whole change read 7 of the 51 decisions in its index whole, plus the changed parts of two more, and read the style guide and the testing guidelines only in part; the other decisions it read as index lines. A gap in what it did not open could hide a decision the change goes against. A fresh reviewer reading the rest costs a session and a round of review; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since the later review of the fix and the review of the return step read the touched decisions whole and the foundation check found nothing. Its weak point: neither of those two reviews read the testing guidelines either. Have a fresh reviewer read what stayed unread in this request, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The cycle chose, where the task left it open: the line of Las — wyręb and the line of Pustkowie — legowisko stop at one stage each (a second one cut the margin of Zbocze — grań to 1 run of 500, and a fourth stage of the two lines did the same), so the ladder has 29 maps and not 30; Pustkowie's frost is −5 °C (−4 °C gave 96.4 % against Las's 94 %, and −8 °C gave 1.4 %, so the cold is a cliff); the price of "Ucisk" is 1, the only price the 11 points of practice reach; the wolves of Zbocze II and III come more often so that a bandage program wins those maps and pays its practice; the stones of the Zbocze stages stay at 10; Pustkowie — legowisko was not retuned, since its check held after the change to Pustkowie. Another way for each would have changed the numbers a player meets.
7. Two foundation entries are new to you. A line of stages that grows behind a wall, or behind a map with a new rule, has from one to three stages. A map already in the game keeps its numbers when a new map overturns its check: the new map is retuned, or its line is shortened. (Foundation entries, 1 and 2.)
8. Two invariant tests that list the maps and their tiles were extended with the new maps and nothing else; the invariants' own sentences were left as they were, and the foundation check, run without the flag that skips unconfirmed tests, listed none. (Foundation entries, 6.)

## Cost

About 16 hours from the first to the last stage on 6 and 7 December, with a pause for a computer restart. Models: Sonnet 334 million tokens (nearly all cached input), Opus 69 million, Haiku 36 million; 26 agents were started. Three reviews (the whole change, its fix and the return step) and one round of correction. The table of stages is in the committed record, `stages.md`, at the link in *Course of the cycle*. Directories of earlier tasks were all removed by the script; nothing waits for any. Some agents left their check logs and one-off scripts in the ignored working directory of the task (`.runs/executor-*` and `.runs/review-*`); nothing waits for them, and they go when the task's directory goes.

## How to merge

Merge with a merge commit, not a squash: the link to the record survives only then. The foundation has waited for a review through 85 merges since the tag `foundation-review/2026-11-13`; the review is the skill `the-way-review-foundation`, started in a session in this repository; the open task "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)" stands in your backlog; nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowa** — pięć pozycji w „Napraw albo przepuść” czeka na Twoją odpowiedź; nic nie blokuje scalenia.

## Co zobaczysz

Drabina map w grze urosła z 15 do 29 map. Za ośmioma mapami — Las — wataha, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — jar i Martwa strefa — stoją nowe stopnie, które różnią się od mapy przed nimi samymi liczbami: dłuższą passą do przetrwania, większą liczbą napastników do pokonania, wilkami, które przychodzą częściej, zimniejszą mapą. Sześć z tych linii ma po dwa stopnie (na przykład „Zbocze II” i „Zbocze III”); linie Lasu — wyręb i Pustkowia — legowisko mają po jednym, bo drugi stopień robił dalszą mapę prawie tak łatwą jak ta przed nim (zapas spadał do 1 przebiegu na 500). Las — matecznik nie dostaje stopni, jak chciało zadanie, a linia Lasu — głębiej zostaje przy trzech stopniach. Drabina ma więc 29 map, jedną mniej niż „około trzydzieści” z zadania, a powodem są dwie krótsze linie.

Każdą z 29 map da się rozwiązać najlepszym programem testowym tym, co dały wcześniejsze mapy, i każda jest trudniejsza od mapy, która ją otwiera, miarą samego przyrządu, bez wyjątku. Pustkowie było jedyną mapą przepuszczoną jako nie trudniejsza od Lasu; jest teraz zimniejsze (−5 °C zamiast 5 °C) i mierzy się trudniej niż Las, a nadal pyta o czar „Otul” i da się je przejść bez niego z wniesionym drewnem.

Opatrunek w kieszeni leczy teraz postać w walce na Lesie — matecznik. Mapy przed nim dają 11 punktów wprawy w leczeniu, a tyle wystarcza na gałąź „Ucisk” w jej nowej cenie 1 punktu (kosztowała 3). Dwa programy testowe wytwarzają i zużywają teraz opatrunki na Lesie — wyręb II i na Zboczu II, a program napisany dla Lasu — matecznik znów nosi opatrunki; na tej mapie rozwiązuje 81,2 % z 500 przebiegów, wcześniej 54,8 %.

Załatwione są trzy drobiazgi po samouczku: obrys fokusu klawiatury nagłówka „Kto idzie” na ekranie Mapy nie dotyka już ramki pierwszej podpowiedzi (omija ją o 1,6 px na telefonie 360 px i o 3,6 px na ekranie komputera); opis przycisku zamykającego podpowiedź w przewodniku po wyglądzie i zdanie na stronie kitchen-sink mówią teraz to, co robi gra (przycisk zakryty w całości przez okno jest poza zasięgiem i nie ma wyglądu wyłączenia); komentarz w teście mówi to, co prawda.

Nie pokazuję zrzutu ekranu; zob. pozycję 4.

### Pod spodem

Każdy nowy stopień to wiersz danych, który nazywa mapę, która go otwiera, i podaje tylko liczby, którymi się różni, więc grę składa jego nazwę i resztę z mapy przed nim. Cztery testy widoku, które wypisują mapy, testy danych i dwa testy niezmienników, które wymieniają mapy, rozszerzono o nowe wiersze.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Pełny zestaw testów zajął na moim komputerze 17 minut 34 sekundy, gdy uruchomiłem go na bazie (bez innego uruchomienia obok; większość czasu to testy Dockera na zimnej pamięci podręcznej, 13 minut, i testy niezmienników, 16 minut, biegnące równolegle). Kto uruchamia testy przed każdym scaleniem, czeka tyle za każdym razem, a wolny zestaw uruchamia się rzadziej. Zadanie na przyspieszenie kosztuje zadanie później; cofnięcie — nic. Przepuszczenie nic dziś nie kosztuje. Rekomenduję zrobić zadanie, bo to samo czekanie wraca w każdym cyklu, a czasy według katalogów są już zmierzone. Słaby punkt: nic tu nie pokazuje, że część Dockera da się uruchomić równolegle z resztą, więc zadanie zaczyna się od sprawdzenia tego. Proponowane zadanie: „Przyspieszyć pełny zestaw testów przy zimnym starcie” (czy da się równolegle: nie wiadomo). Zrobić z tego zadanie?
2. Pełny pomiar balansu 29 map zajął 26 minut 1 sekundę (pomiar końcowy; wcześniejszy, dla 27 map, 22 minuty 27 sekund), a osoba albo agent, który uruchamia go przy następnej mapie, czeka tyle raz przy każdym pełnym sprawdzeniu; agent, który zatrzymuje przebieg po 30 minutach, traci wynik, więc kolejny stopień dodany do drabiny może dojść do tego limitu. Pomiar już liczy na 19 wątkach i nie wiadomo, czy więcej wątków, pamięć podręczna map zmierzonych wcześniej albo cięcie programów mierzonych na każdej mapie by go skróciły. Zadanie kosztuje zadanie później; cofnięcie — nic. Przepuszczenie zostawia pomiar blisko limitu. Rekomenduję zrobić zadanie, bo dłuższa drabina przekroczy limit. Słaby punkt: przyspieszenie może zmienić to, co pomiar pokazuje, więc zadanie musi najpierw wykazać równe wyniki. Proponowane zadanie: „Przyspieszyć pełny pomiar balansu” (czy da się równolegle: już liczy równolegle na 19 wątkach; więcej nie wiadomo). Zrobić z tego zadanie?
3. Zostało niepoprawionych pięć uwag, które odczuje gracz albo ten, kto następny pracuje przy drabinie (Drobne uwagi, 1 i 2; Uwagi poza zakresem zadania, 1, 2 i 3): (a) gałąź „Ucisk” kupuje się za 10 punktów wprawy w leczeniu, a mapy przed Lasem — matecznik dają 11, więc późniejsza zmiana programów opatrunków albo wilków Zbocza II i III może zejść poniżej 10, a opatrunek w kieszeni przestanie leczyć na Lesie — matecznik, choć żaden test się nie wywróci; (b) jedno zdanie w skillu przyrządu o czasie zawężonego przebiegu nie składa się i mówi „drabina 29” tam, gdzie ten przebieg miał 31 pozycji; (c) komentarz w danych Lasu — wyręb II mówi, że zapas Zbocza — grań spadł „z 219”, a z tym jednym stopniem wynosił 168; (d) przewodnik po wyglądzie mówi, że widok „Postęp” wymienia najpierw mapy otwarte, a gra wymienia mapy w ich kolejności w danych (starsze niż ta zmiana); (e) przebiegi na 100 ziarnach źle odczytują Martwą strefę (najlepszy program jej otwierającej mapy czyta 15 % na 100 ziarnach i 50,8 % na 500), przyczyny nie znaleziono. Poprawa (a)–(c) w tej prośbie kosztuje rundę poprawki z jej przeglądem; (a) wymaga testu, który trzyma wprawę, (b) i (c) to dwie poprawki brzmienia; cofnięcie — nic. Zadanie na nie kosztuje zadanie później; cofnięcie — nic. Przepuszczenie zostawia (a) jako cichy rachunek ryzyka, a (b) i (c) jako drobne nieprawdy w skillu i komentarzu. Rekomenduję poprawić (b) i (c) teraz, a z (a), (d) i (e) zrobić zadanie, bo (a) wymaga własnego pomysłu (test albo zapas), a (b) i (c) to poprawki jednego zdania. Słaby punkt: runda poprawki dla dwóch zdań jest wolniejsza niż zadanie. Poprawić w tej prośbie, zrobić zadanie, czy przepuścić?
4. Jednej kontroli nie zrobiono: nie opublikowałem zrzutu ekranu nagłówka „Kto idzie” z obrysem, więc żadnego nie widzisz. Wykonawca zmierzył odstęp w pikselach w działającej grze, na stronie telefonu 360 px zrobionej przez zmianę rozmiaru przeglądarki (nie przez sesję dotykową) i na ekranie 1280 px, a jeden zrzut zostawił tylko na komputerze, na którym działał. Gdyby obrys nadal dotykał ramki na prawdziwym telefonie, gracz używający klawiatury zobaczy w pierwszym dniu obrys nagłówka przecinający pierwszą podpowiedź. Zrobienie kontroli w tej prośbie kosztuje sesję z działającą grą i rundę przeglądu; cofnięcie — nic. Zadanie zostawia nagłówek niesprawdzony na telefonie, aż ktoś spojrzy; cofnięcie — nic. Przepuszczenie przyjmuje to ryzyko. Rekomenduję przepuścić, bo zmierzony odstęp jest dodatni w obu układach. Słaby punkt: pomiar był na zmniejszonej przeglądarce, nie na telefonie. Kroki kontroli ręcznej, której wynik zapisujesz jako uwagę: 1. Uruchom grę na swoim komputerze i zaloguj się. 2. Otwórz ekran Mapy i, gdy widać pierwszą podpowiedź, naciskaj klawisz Tab, aż nagłówek „Kto idzie” ma obrys. 3. Obrys powinien stać w całości nad ramką pierwszej podpowiedzi, w oknie przeglądarki szerokim na 360 px i w oknie pełnego rozmiaru. Zrobić to w tej prośbie, zrobić zadanie, czy przepuścić? (Sprawdzenia, 4)
5. Przegląd całej zmiany przeczytał w całości 7 z 51 decyzji ze swojego indeksu, plus zmienione części dwóch dalszych, a przewodnik po wyglądzie i wytyczne testów przeczytał tylko częściowo; pozostałe decyzje czytał jako wiersze indeksu. Luka w tym, czego nie otworzył, mogłaby ukryć decyzję, której zmiana się sprzeciwia. Świeży recenzent czytający resztę kosztuje sesję i rundę przeglądu; cofnięcie — nic. Przepuszczenie nic dziś nie kosztuje. Rekomenduję przepuścić, bo późniejszy przegląd poprawki i przegląd kroku zwrotnego czytały ruszane decyzje w całości, a sprawdzenie fundamentu nic nie znalazło. Słaby punkt: żaden z tych dwóch przeglądów też nie przeczytał wytycznych testów. Niech świeży recenzent przeczyta w tej prośbie to, co zostało nieprzeczytane, czy przepuścić?

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

6. Cykl wybrał tam, gdzie zadanie zostawiało to otwarte: linie Lasu — wyręb i Pustkowia — legowisko kończą się na jednym stopniu (drugi zbijał zapas Zbocza — grań do 1 przebiegu na 500, a czwarty stopień tych dwóch linii robił to samo), więc drabina ma 29 map, nie 30; mróz Pustkowia to −5 °C (−4 °C dawało 96,4 % wobec 94 % Lasu, a −8 °C dawało 1,4 %, więc zimno to klif); cena „Ucisku” to 1, jedyna, do której sięga 11 punktów wprawy; wilki Zbocza II i III przychodzą częściej, żeby program z opatrunkami wygrywał te mapy i płacił wprawę; kamienie stopni Zbocza zostają na 10; Pustkowia — legowiska nie przestrajano, bo jego sprawdzenie wytrzymało zmianę Pustkowia. Inna droga w każdym przypadku zmieniłaby liczby, które gracz spotyka.
7. Dwa wpisy w fundamencie są dla Ciebie nowe. Linia stopni, która rośnie za ścianą albo za mapą z nową regułą, ma od jednego do trzech stopni. Mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie: przestraja się nową mapę albo skraca jej linię. (Wpisy fundamentu, 1 i 2.)
8. Dwa testy niezmienników, które wymieniają mapy i ich kafelki, rozszerzono o nowe mapy i niczym więcej; zdania samych niezmienników zostały, a sprawdzenie fundamentu, uruchomione bez flagi pomijającej niepotwierdzone testy, nic nie wypisało. (Wpisy fundamentu, 6.)

## Koszt

Około 16 godzin od pierwszego do ostatniego etapu 6 i 7 grudnia, z przerwą na restart komputera. Modele: Sonnet 334 mln tokenów (prawie całość to wejście z pamięci podręcznej), Opus 69 mln, Haiku 36 mln; uruchomiono 26 agentów. Trzy przeglądy (całej zmiany, jej poprawki i kroku zwrotnego) i jedna runda poprawki. Tabela etapów jest w zatwierdzonym rekordzie, `stages.md`, pod linkiem w *Przebiegu cyklu*. Katalogi wcześniejszych zadań skrypt usunął wszystkie; nic na nie nie czeka. Część agentów zostawiła logi sprawdzeń i jednorazowe skrypty w ignorowanym katalogu roboczym zadania (`.runs/executor-*` i `.runs/review-*`); nic na nie nie czeka i znikną razem z katalogiem zadania.

## Jak scalić

Scal commitem scalającym, nie przez squash: link do rekordu przetrwa tylko tak. Fundament czeka na przegląd od 85 scaleń od tagu `foundation-review/2026-11-13`; przeglądem jest skill `the-way-review-foundation`, uruchomiony w sesji w tym repozytorium; otwarte zadanie „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” stoi w Twoim backlogu; nic w tej prośbie na nie nie czeka.

</details>

## Technical changes

The change is 25 commits on top of `e322afab`: 23 files, +854 −254 lines.

- **Foundation entries** (`aa7584bf`, `36fb460f`, `0f6d9dcd`, `e71f3142`, `bcd86cd5`): see the section *Foundation entries*.
- **Heading space** (`c2af248f`): `src/browser/maps-screen.css`, the rule `.maps-who-heading` takes `--space-l` in place of `--space-m`, with the reason in its comment; one rule for both layouts.
- **Style guide and kitchen-sink page** (`b57e8586`, `2692586f`): `guidelines/styleguide-browser-view.md` "States of shared controls" and `src/browser/kitchen-sink/hint-samples.tsx` say the covered "✕" is out of reach and has no disabled look; comment of `mountHints` in `tests/view/hint-frame.test.mjs` (`23f119e6`).
- **Rungs** in `src/browser/sim/data/maps.ts` (`139c4804`, `e49f995e`, `1ba14451`, `0672fc13`, `cd217a14`): `forestClearcut2`; `wastelandDen2`, `wasteland2`, `wasteland3`; `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`; `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`; `forestPack2`, `forestPack3`, in the order of the data D-466 gives; the tests that write out the maps follow (`tests/sim/data.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/invariants/test_map_run_tiles.py`, `tests/invariants/test_content_identifiers.py`).
- **Pustkowie** (`bd2925de`): `ambientTemperature` 5 → −5, its comment loses "the one map let through".
- **Bandages** (`5e6217f3`): two reference programs `forestClearcut2Bandages` (for Las — wyręb II) and `slopeBandages` (for Zbocze II), `forestLairClub` carries three bandages, the wolves of Zbocze II (chance 0.008 → 0.012, cooldown 180 → 120) and III (chance 0.014 → 0.02) come oftener. Price of "Ucisk" 3 → 1 (`bcd86cd5`, `src/browser/sim/data/skills.ts`), with its tests (`tests/sim/pressure.test.mjs`, `tests/sim/tending.test.mjs`, and `tests/sim/saved-game.test.mjs`, whose refused documents used the price 3: changed to price 1 with every document still refused) and the view test of the price (`ac7c1b8e`).
- **Tests of the view that write out the maps** (`6f6bda94`, `adae5009`, `79a5c04d`, `59242833`, `24adb893`): `map-lines`, `catalog-lines`, `map-catalog`, `end-window-lines`, `maps-screen`; no assertion was removed.
- **Decisions and skill** (`36fb460f`, `0f6d9dcd`, `2692586f`, `e71f3142`): the exception of Pustkowie is removed from D-448 and D-438; D-466 lists the 29 maps in the order of the data; both copies of `loop2-balance/SKILL.md` list the new maps, say 42 reference programs, say every `no` is a failure and give the timings measured.
- **Fix for the review's findings and the Minor findings of the whole-change review** (`0f6d9dcd`, `2692586f`; Minor findings within the task were fixed in the same round); **return step** (`e71f3142`).

**Margins of the check "harder than the map that opens it", in runs of 500** (opener's best share less the map's best share with the opener's character, times 500; baseline on the base `e322afab`, final on the head of Slice 11, the same data and programs as the head):

| Map | Baseline | Final |
|---|---|---|
| Las | 126 | 126 |
| Las — głębiej | 6 | 6 |
| Las — wataha | 231 | 231 |
| Las — głębiej II | 14 | 14 |
| Las — głębiej III | 41 | 41 |
| Las — głębiej IV | 68 | 68 |
| Las — wyręb | 75 | 75 |
| Las — wyręb II (new) | — | 19 |
| Pustkowie | −30 | 38 |
| Pustkowie — legowisko | 10 | 10 |
| Pustkowie — legowisko II (new) | — | 16 |
| Pustkowie II (new) | — | 19 |
| Pustkowie III (new) | — | 22 |
| Zbocze | 55 | 55 |
| Zbocze — grań | 219 | 168 |
| Zbocze — grań II (new) | — | 18 |
| Zbocze — grań III (new) | — | 24 |
| Zbocze II (new) | — | 50 |
| Zbocze III (new) | — | 27 |
| Las — matecznik | 233 | 233 |
| Las — jar | 118 | 63 |
| Martwa strefa | 272 | 245 |
| Martwa strefa II (new) | — | 18 |
| Martwa strefa III (new) | — | 80 |
| Las — jar II (new) | — | 30 |
| Las — jar III (new) | — | 57 |
| Las — wataha II (new) | — | 29 |
| Las — wataha III (new) | — | 39 |

The two tables of the full final run, with their labels `P1`, `P2` … and no program named, are in the committed record (`reports/executor-11-progression.md`), and those of the baseline in `reports/baseline-progression.md`; the margins of the base are in `reports/baseline-margins.md`. Old maps whose numbers changed: Pustkowie (the task's first exception, one number before and after: `ambientTemperature` 5 → −5); no other old map's number changed. Zbocze — grań fell from 219 to 168, Las — jar from 118 to 63 and Martwa strefa from 272 to 245 because the character measured on them is built from the maps before them, which now include new stages and two new programs; their own numbers were not touched, and both still read `yes`.

**Where a line is shorter than two stages and why:** Las — wyręb (one stage: a second one cut the margin of Zbocze — grań from 168 to 1 run of 500, measured on the data of Slice 4; four variants of the second stage did not restore it) and Pustkowie — legowisko (one stage: with its fourth stage the margin of Zbocze — grań fell from 168 to 1, because the practice of the spell Otul that the character built for Zbocze holds went over its threshold of 35; measured on the data of Slice 6). Both margins formally still read `yes` at 1 run of 500; the cycle took 1 run as noise and the check as overturned (D-449's new sentence).

## Checks

- **Final gate:** the CI run on the request's last head; its result is added to this section when it ends, and the cycle ran no full gate of its own except on the base (below). Result: pending.
- **Gate on the base** `e322afab` (a merge commit whose tree equals the tree of the head of the merged branch, a pin move with no cycle record, so the gate ran): `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/stopnie-drabiny/gate_times.md -- npm test`, exit 0, 4399 of 4399 node tests passed, 89 of the agent-workflow tests and 97 of the quality tests OK, the foundation check and the instruction check `0 error, 0 warn`; 1054 seconds (a long check, see below); no other gate run beside it; none failing on the base.
- **Final measurement** (To do 6): `npm run --silent balance -- progression --jobs 19` on the head of Slice 11, seeds 1–500, every reference program, no overlay, exit 0, 26 minutes 1 second: every one of the 29 maps reads `yes` in "Can be solved" and in "Harder than the opener". The reviewer recomputed 28 margins and they match the executors'.
- **Baseline measurement** (To do 1): the same command on the base, exit 0; the margins equal those the task quotes from the earlier request.
- **Long checks:** the gate on the base, 17 minutes 34 seconds (1054 s), other gate runs beside it: 0 (the column of the gate file); the full `progression` run, 26 minutes 1 second (Slice 11; also Slice 10, 22 minutes 27 seconds; Slice 8, 17 minutes 48 seconds; Slice 9, a run narrowed to one map, 13 minutes 31 seconds; Slice 7, 13 minutes 33 seconds), other gate runs beside it: not counted (a test run of the executor ran beside it for part of the time in Slice 11); no open task of the backlog speeds either up.
- **Own-work checks** (WAY-164): every slice's report carries its own-work check; the focused checks of each slice exit 0 with the command in the report; tests announced as failing by plan failed as announced and pass after Slices 12–15 and 18.
- **Walk through the running game:** Slices 1, 4–11 walked the changed screens (cards, "Dokąd", "Co daje", "Postęp", an entry into a new map, no console errors); the phone layout of the new rows, the end-of-run window and the heading outline on a real phone were not checked; Slice 11 did not open the walk's own method file. No screenshot is kept or shown (item 4); the product settles a place for screenshots and the executor did not publish there.
- **Foundation check** `python -B .the-way/elements/common/foundation_check.py` without the flag, on the head: exit 0, `0 errors`, no `listed:` line; `python -B .the-way/instruction-files/check_instructions.py`: exit 0, `0 error, 0 warn`.
- **Form check** `python -B .the-way/task-cycle/request_check.py`, **private paths** `python -B .the-way/task-cycle/private_paths_check.py` on this description, **remarks check** `python -B .the-way/task-cycle/remarks_check.py` and **form of the rounds** `python -B .the-way/task-cycle/record_form_check.py` on the original record: the remarks check exit 0 after 2 runs (70 items appended), the form of the rounds exit 0; their last runs on the committed copy and the check of private paths and of image files on it are added with the record's link.
- **Working copies left:** `.runs/executor-2/`, `.runs/executor-3/`, `.runs/executor-8/`, `.runs/executor-10/` and others of the executors, `.runs/executor-11/` (the first executor of Slice 11, stopped for a computer restart before it committed), `.runs/executor-12/`, `.runs/executor-18/`, `.runs/review-whole/`, `.runs/review-return/`: logs, overlays and one-off scripts kept as evidence, in the ignored `.runs/` of the worktree.
- **Directories of earlier tasks kept:** none (the script removed the directory of the merged task `sciany-drabiny`).

## Foundation entries

1. **A new decision** (marked `the cycle's`, row 1 of *Settlements to record*; its pair of examples is the writer's): a line of stages that grows from a wall, or from a map that brings a new rule into its solving condition, has from one to three rungs. The foundation step wrote it as the length of a line and not as a demand for a line behind every wall, so that Las — matecznik without stages does not stand against it. Added pair, word for word — *complies:* "Las — głębiej, which brought combat into its solving condition, with its line of the three rungs II, III and IV; a line of one rung growing from a wall; a wall with no line of rungs yet, which this decision leaves as it is". *violates:* "a line of four rungs or more growing from a wall or from a map that brings a new rule into its solving condition, as a rung Las — głębiej V added behind the three rungs of Las — głębiej while this decision stands as it is". Its number may change at the merge if the target branch gains a decision.
2. **A sentence added to the decision on which numbers of a map are requirements of the game** (marked `the cycle's`, row 2; the added parts of its pair are the writer's): a map already in the game keeps its numbers when a new map overturns the check of D-438 or D-448 for it: the new map is retuned or, where it stands in a line of rungs, that line is shortened. Added pair parts, word for word — *complies:* "; a rung that makes the check of D-448 fail for a map standing after it in the data, retuned or dropped from its line of rungs, the numbers of that map left as they are". *violates:* "; a map already in the game made harder or easier in its numbers only so that the check of D-438 or D-448 passes for it after a new map has been added before it".
3. **D-482, its *Rejected*** (row 4): the way with a covered "✕" hidden under a window is rejected because a button that is seen has to work, and hiding it hides from the player the closing of a hint that is still seen.
4. **D-379** (row 3, data and code; a sentence changed): the price of "Ucisk" is 1.
5. **D-448 and D-438**: the exception of Pustkowie is removed with everything that spoke of it; **D-466**: the example order and the *Verification* list name the 29 maps in the order of the data, its second sentence and its second *complies* example agree with the first sentence and with D-485.
6. **Invariant tests altered:** `tests/invariants/test_map_run_tiles.py` and `tests/invariants/test_content_identifiers.py` list the new maps; no invariant sentence changed; no surface and no *Violated* mark changed. Each kept row tied to an entry already stated: none. No new section of the decision log was opened.

Rows of *Settlements to record*: row 1 → D-485, row 2 → the sentence of D-449, row 3 → data and code (`tests/sim/reference-programs.mjs`, `src/browser/sim/data/maps.ts`, `src/browser/sim/data/skills.ts`) with a sentence of D-379, row 4 → D-482.

## Minor findings

1. **Return step's review, M-1** (`.claude/skills/loop2-balance/SKILL.md:454-456` and the copy in `.agents/skills`): "The reworded timing sentence of the skill does not parse, and its "ladder of 29" is not the ladder of the run it describes." The words "a run naming" of the old text were kept in front of the new subject, and the run used 31 entries (28 maps of the data and three made-up variants), not 29. Polish: delete "a run naming" and say "a ladder of 31, the 28 maps of the data before Las — wataha III and three variants of it laid by an overlay".
2. **Return step's review, M-2** (`src/browser/sim/data/maps.ts:439-443`): "The new comment of `forestClearcut2` gives as "from 219" the margin of a ladder that had no rung of Las — wyręb at all." With the one stage that stands the margin was 168; the second stage brought it to 1. Polish: "fell from 168, its margin with this one rung, to 1 run of 500", with "on the data of that moment".

## Findings outside the task's scope

1. **Defect left uncorrected by the return step** (`tests/sim/reference-programs.mjs`, the rule of "Ucisk" of the program for Las — matecznik, and the practice of the healing skill): nothing holds the one-point margin of practice for "Ucisk" (11 against the threshold of 10), so a later change can leave the rule dead again.
2. **Style guide against the game** (`guidelines/styleguide-browser-view.md:1047-1050`): it says the view "Postęp" lists open maps first and then one empty place per unopened map, and the game lists the maps in the order of the data; older than this change; named by the executor of Slice 14, declined to judge by the reviewer.
3. **100-seed runs misread Martwa strefa** (the executor of Slice 10): the opener's best reads 15 % on seeds 1–100 and 50.8 % on 1–500, with a different best program; cause not found. It matters for anyone who tunes the Martwa strefa line on a narrow run.

## Course of the cycle

- **Task and sources:** the plan item `stopnie-drabiny` of the plan of project 2, accepted 2026-12-06 with four rows of *Settlements to record*; sources: the task document, the plan and the definition of the project, the pinned foundation at `06d828db`.
- **Process pin:** `06d828db`, the gitlink of the base; the task does not move it; the gate on the base is in *Checks*.
- **Spec:** none: no open design choice (the rows and the decisions on a rung's row, name and place settled the shape; the numbers are tuned by measurement).
- **Route:** planned slices (17 slices of the plan and one added by the orchestrator after the report of Slice 5), because about fifteen new maps tuned by measurement, a retuned map, a measured route of the bandages, four small items and edits of four foundation entries cannot be held by one agent.
- **Plan:** `plan.md` in the committed record, with its size report `plan-size.md`; Slices 1–3 the tutorial items, 4–11 the data, 12–15 and 18 the view tests, 16 the price in the view test, 17 the decisions and the skill; the foundation entries of rows 1, 2 and 4 were written before Slice 1.
- **Choices:** 6 rows in the questions table of the record (the wording of row 1 as the length of a line; the line of Las — głębiej not grown; the margin of 6 of Las — głębiej cannot be moved by any route; the legowisko retuned only if needed; the model classes of the slices; the two view tests that might fail), besides the executors' choices in their reports.
- **Blocking findings left:** none: the one blocking finding of the review of the whole change (a decision contradicted by the data) was fixed and the fix passed its review.
- **Record:** the committed record, at the link added with the commit that adds it.
