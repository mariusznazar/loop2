**State: ready** — corrected for your answers; nothing waits for your answer, and what the correction left undone goes into the task you asked for.

## What you will see

The ladder of maps in the game grew from 15 to 29 maps. Behind eight maps — Las — wataha, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — jar and Martwa strefa — stand new stages that differ from the map before them in numbers alone: a longer streak to survive, more attackers to beat, wolves that come more often, a colder map. Six of these lines have two stages (for example "Zbocze II" and "Zbocze III"); the lines of Las — wyręb and of Pustkowie — legowisko have one, because a second stage made a map further on almost as easy as the map before it (the margin fell to 1 run of 500). Las — matecznik gets no stages, as the task said, and the line of Las — głębiej stays at its three stages. So the ladder holds 29 maps, one short of the "about thirty" the task named, and the two short lines are the reason.

Every one of the 29 maps can be solved by the best test program with what the earlier maps gave, and every one is harder than the map that opens it, by the instrument's own measure, with no exception. Pustkowie used to be the one map let through as not harder than Las; it is now colder (−5 °C instead of 5 °C) and measures harder than Las, while it still asks for the fire spell "Otul" and can still be passed without it with wood carried in.

A bandage in a pocket now heals the character in a fight on Las — matecznik. The maps before it give 11 points of practice of the healing skill, which is enough for the branch "Ucisk" at its new price of 1 point (it cost 3). Two test programs now make and use bandages on Las — wyręb II and on Zbocze II, and the program written for Las — matecznik carries bandages again; on that map it solves 81.2 % of 500 runs, against 54.8 % before.

Three small things left after the tutorial are done: the keyboard outline of the heading "Kto idzie" on the screen Mapy no longer touches the frame of the first hint (it clears it by 1.6 px on a 360 px phone and by 3.6 px on a computer screen); the description of the hint's close button in the style guide, and the matching sentence on the kitchen-sink page, now say what the game does (a close button covered whole by a window is out of reach and has no disabled look); and a test comment says what is true.

After your answers the correction also fixed three things: a sentence in the instrument's skill about the time of a narrowed run, a comment in the data of Las — wyręb II that gave the wrong margin, and the style guide's description of the view "Postęp", which now says that the game lists the maps the player has opened, solved and unsolved together, in the order of the data (no decision of the foundation requires open maps first).

No screenshot is shown; you let that through.

### Underneath

Each new stage is a row of data that names the map that opens it and gives only the numbers in which it differs, so the game composes its name and everything else from the map before it. The four view tests that spell out the maps, the tests of the data and the two invariant tests that list the maps were extended with the new rows.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The cycle chose, where the task left it open: the line of Las — wyręb and the line of Pustkowie — legowisko stop at one stage each (a second one cut the margin of Zbocze — grań to 1 run of 500, and a fourth stage of the two lines did the same), so the ladder has 29 maps and not 30; Pustkowie's frost is −5 °C (−4 °C gave 96.4 % against Las's 94 %, and −8 °C gave 1.4 %, so the cold is a cliff); the price of "Ucisk" is 1, the only price the 11 points of practice reach; the wolves of Zbocze II and III come more often so that a bandage program wins those maps and pays its practice; the stones of the Zbocze stages stay at 10; Pustkowie — legowisko was not retuned, since its check held after the change to Pustkowie. Another way for each would have changed the numbers a player meets.
2. Two foundation entries are new to you. A line of stages that grows behind a wall, or behind a map with a new rule, has from one to three stages. A map already in the game keeps its numbers when a new map overturns its check: the new map is retuned, or its line is shortened. (Foundation entries, 1 and 2.)
3. Two invariant tests that list the maps and their tiles were extended with the new maps and nothing else; the invariants' own sentences were left as they were, and the foundation check, run without the flag that skips unconfirmed tests, listed none. (Foundation entries, 6.)
4. You asked for the one-point margin of practice for "Ucisk" (11 against the threshold 10) to be held so that it fails loudly, or, if no form costs less than a design of its own, for the reason to be said here and the point put into the task "Speed up the full balance measurement". The cycle changed nothing for it, for these reasons: the narrowest real measurement that reads that practice takes 13 minutes 31 seconds on 19 threads, longer than the whole test run of the repository on the pull request (8 minutes 7 seconds); a run on 100 seeds reads the same practice as exactly 10, so it does not hold it; the rule that the margin must hold stands only in the reasoning of one decision, and the decision on which numbers of a map are requirements treats such numbers as data of the moment, so a test would first need a decision; and a check inside the instrument that fails a map whose best program has a rule its character cannot use is a new failure condition, which needs a decision and a 26-minute full run to see false alarms. The bandage in a pocket healing on Las — matecznik is already held by two existing tests. The point is written for the task's list of things to do and waits for your yes to the draft of that task in the session.
5. This correction answered your answer to the item on unfixed findings; the cycle judged that the task or the foundation required two of its changes (the two wordings the cycle's own last step wrote wrongly) and did not require the other two (the style guide's passage on "Postęp", and the guard of the practice margin, which was not made).

## Cost

About 17 hours from the first to the last stage on 6 and 7 December, with a pause for a computer restart. Models: Sonnet 358 million tokens (nearly all cached input), Opus 88 million, Haiku 36 million; 28 agents were started. Four reviews (the whole change, its fix, the return step and the correction) and two rounds of correction (the first for the review's findings, the second for your answers). The table of stages is in the committed record, `stages.md`, at the link in *Course of the cycle*. Directories of earlier tasks were all removed by the script; nothing waits for any. Some agents left their check logs and one-off scripts in the ignored working directory of the task (`.runs/executor-*`, `.runs/review-*` and others); nothing waits for them, and they go when the task's directory goes.

## How to merge

Merge with a merge commit, not a squash: the link to the record survives only then. The foundation has waited for a review through 85 merges since the tag `foundation-review/2026-11-13`; the review is the skill `the-way-review-foundation`, started in a session in this repository; the open task "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)" stands in your backlog; nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowa** — poprawiona po Twoich odpowiedziach; nic nie czeka na Twoją odpowiedź, a to, czego poprawka nie zrobiła, trafia do zadania, o które prosiłeś.

## Co zobaczysz

Drabina map w grze urosła z 15 do 29 map. Za ośmioma mapami — Las — wataha, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — jar i Martwa strefa — stoją nowe stopnie, które różnią się od mapy przed nimi samymi liczbami: dłuższą passą do przetrwania, większą liczbą napastników do pokonania, wilkami, które przychodzą częściej, zimniejszą mapą. Sześć z tych linii ma po dwa stopnie (na przykład „Zbocze II” i „Zbocze III”); linie Lasu — wyręb i Pustkowia — legowisko mają po jednym, bo drugi stopień robił dalszą mapę prawie tak łatwą jak ta przed nim (zapas spadał do 1 przebiegu na 500). Las — matecznik nie dostaje stopni, jak chciało zadanie, a linia Lasu — głębiej zostaje przy trzech stopniach. Drabina ma więc 29 map, jedną mniej niż „około trzydzieści” z zadania, a powodem są dwie krótsze linie.

Każdą z 29 map da się rozwiązać najlepszym programem testowym tym, co dały wcześniejsze mapy, i każda jest trudniejsza od mapy, która ją otwiera, miarą samego przyrządu, bez wyjątku. Pustkowie było jedyną mapą przepuszczoną jako nie trudniejsza od Lasu; jest teraz zimniejsze (−5 °C zamiast 5 °C) i mierzy się trudniej niż Las, a nadal pyta o czar „Otul” i da się je przejść bez niego z wniesionym drewnem.

Opatrunek w kieszeni leczy teraz postać w walce na Lesie — matecznik. Mapy przed nim dają 11 punktów wprawy w leczeniu, a tyle wystarcza na gałąź „Ucisk” w jej nowej cenie 1 punktu (kosztowała 3). Dwa programy testowe wytwarzają i zużywają teraz opatrunki na Lesie — wyręb II i na Zboczu II, a program napisany dla Lasu — matecznik znów nosi opatrunki; na tej mapie rozwiązuje 81,2 % z 500 przebiegów, wcześniej 54,8 %.

Załatwione są trzy drobiazgi po samouczku: obrys fokusu klawiatury nagłówka „Kto idzie” na ekranie Mapy nie dotyka już ramki pierwszej podpowiedzi (omija ją o 1,6 px na telefonie 360 px i o 3,6 px na ekranie komputera); opis przycisku zamykającego podpowiedź w przewodniku po wyglądzie i zdanie na stronie kitchen-sink mówią teraz to, co robi gra (przycisk zakryty w całości przez okno jest poza zasięgiem i nie ma wyglądu wyłączenia); komentarz w teście mówi to, co prawda.

Po Twoich odpowiedziach poprawka naprawiła jeszcze trzy rzeczy: zdanie w skillu przyrządu o czasie zawężonego przebiegu, komentarz w danych Lasu — wyręb II, który podawał zły zapas, i opis widoku „Postęp” w przewodniku po wyglądzie, który mówi teraz, że gra wymienia mapy otwarte przez gracza, rozwiązane i nierozwiązane razem, w kolejności danych (żadna decyzja fundamentu nie wymaga otwartych map najpierw).

Nie pokazuję zrzutu ekranu; przepuściłeś to.

### Pod spodem

Każdy nowy stopień to wiersz danych, który nazywa mapę, która go otwiera, i podaje tylko liczby, którymi się różni, więc grę składa jego nazwę i resztę z mapy przed nim. Cztery testy widoku, które wypisują mapy, testy danych i dwa testy niezmienników, które wymieniają mapy, rozszerzono o nowe wiersze.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

none

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

1. Cykl wybrał tam, gdzie zadanie zostawiało to otwarte: linie Lasu — wyręb i Pustkowia — legowisko kończą się na jednym stopniu (drugi zbijał zapas Zbocza — grań do 1 przebiegu na 500, a czwarty stopień tych dwóch linii robił to samo), więc drabina ma 29 map, nie 30; mróz Pustkowia to −5 °C (−4 °C dawało 96,4 % wobec 94 % Lasu, a −8 °C dawało 1,4 %, więc zimno to klif); cena „Ucisku” to 1, jedyna, do której sięga 11 punktów wprawy; wilki Zbocza II i III przychodzą częściej, żeby program z opatrunkami wygrywał te mapy i płacił wprawę; kamienie stopni Zbocza zostają na 10; Pustkowia — legowiska nie przestrajano, bo jego sprawdzenie wytrzymało zmianę Pustkowia. Inna droga w każdym przypadku zmieniłaby liczby, które gracz spotyka.
2. Dwa wpisy w fundamencie są dla Ciebie nowe. Linia stopni, która rośnie za ścianą albo za mapą z nową regułą, ma od jednego do trzech stopni. Mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie: przestraja się nową mapę albo skraca jej linię. (Wpisy fundamentu, 1 i 2.)
3. Dwa testy niezmienników, które wymieniają mapy i ich kafelki, rozszerzono o nowe mapy i niczym więcej; zdania samych niezmienników zostały, a sprawdzenie fundamentu, uruchomione bez flagi pomijającej niepotwierdzone testy, nic nie wypisało. (Wpisy fundamentu, 6.)
4. Prosiłeś, żeby jednopunktowy zapas wprawy na „Ucisk” (11 wobec progu 10) był utrzymany tak, żeby zawodził głośno, albo — gdy żadna forma nie kosztuje mniej niż własny projekt — żeby powód stanął tutaj, a punkt trafił do zadania „Speed up the full balance measurement”. Poprawka nic dla niego nie zmieniła, z tych powodów: najwęższy prawdziwy pomiar, który czyta tę wprawę, trwa 13 minut 31 sekund na 19 wątkach, dłużej niż cały przebieg testów repozytorium na prośbie (8 minut 7 sekund); przebieg na 100 ziarnach czyta tę wprawę jako dokładnie 10, więc jej nie utrzymuje; zasada, że zapas ma się utrzymać, stoi tylko w uzasadnieniu jednej decyzji, a decyzja o tym, które liczby mapy są wymaganiami, traktuje takie liczby jako dane chwili, więc test wymagałby najpierw decyzji; a sprawdzenie w przyrządzie, które oblewa mapę, której najlepszy program ma regułę niedostępną dla jego postaci, to nowy warunek porażki, który wymaga decyzji i 26-minutowego pełnego przebiegu na fałszywe alarmy. Opatrunek w kieszeni leczący na Lesie — matecznik jest już utrzymany przez dwa istniejące testy. Punkt jest napisany do listy „do zrobienia” tego zadania i czeka na Twoje tak dla szkicu tego zadania w sesji.
5. Ta poprawka odpowiedziała na Twoją odpowiedź do pozycji o niepoprawionych uwagach; cykl uznał, że zadanie albo fundament wymagały dwóch jej zmian (dwóch sformułowań, które ostatni krok samego cyklu napisał źle), a pozostałych dwóch nie wymagały (opisu „Postępu” w przewodniku po wyglądzie i zabezpieczenia zapasu wprawy, którego nie zrobiono).

## Koszt

Około 17 godzin od pierwszego do ostatniego etapu 6 i 7 grudnia, z przerwą na restart komputera. Modele: Sonnet 358 mln tokenów (prawie całość to wejście z pamięci podręcznej), Opus 88 mln, Haiku 36 mln; uruchomiono 28 agentów. Cztery przeglądy (całej zmiany, jej poprawki, kroku zwrotnego i poprawki po Twoich odpowiedziach) i dwie rundy poprawki (pierwsza po uwagach przeglądu, druga po Twoich odpowiedziach). Tabela etapów jest w zatwierdzonym rekordzie, `stages.md`, pod linkiem w *Przebiegu cyklu*. Katalogi wcześniejszych zadań skrypt usunął wszystkie; nic na nie nie czeka. Część agentów zostawiła logi sprawdzeń i jednorazowe skrypty w ignorowanym katalogu roboczym zadania (`.runs/executor-*`, `.runs/review-*` i inne); nic na nie nie czeka i znikną razem z katalogiem zadania.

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
- **Correction 1, for your answers** (`30dcc471`): the timing sentence of `loop2-balance/SKILL.md` (both copies) says the 19 min 25 s run measured four maps at the end of a ladder of 31 (the 28 maps of the data before Las — wataha III and three variants laid by an overlay); the comment above `forestClearcut2` in `src/browser/sim/data/maps.ts` says the margin of Zbocze — grań fell from 168, its margin with this one rung, to 1 run of 500, on the data of that moment; `guidelines/styleguide-browser-view.md`, the passage on the view "Postęp", says the rows are all the maps the player has opened, solved and unsolved together, in the order of the data, then one empty place for each map not yet opened, and D-466 stands in the *Decision* line of the rule of the screen Mapy. For item 3 (a) nothing changed (item 4 above).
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

- **Final gate:** the CI run on the request's last head; its result is added when it ends. Result: pending. Before the correction, the run on head `1386b7da` (https://github.com/mariusznazar/loop2/actions/runs/47729955284) gave `tests` success in 8 minutes 7 seconds; the cycle ran no full gate of its own except on the base (below).
- **Checks of correction 1:** `python -B .the-way/elements/common/foundation_check.py` exit 0, `python -B .the-way/instruction-files/check_instructions.py` exit 0, `npx prettier --check src/browser/sim/data/maps.ts` exit 0, `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` exit 0, `npm test -- tests/sim/data.test.mjs` exit 0, `npm test -- tests/view/catalog-lines.test.mjs` exit 0; the two copies of the skill compared byte for byte, equal; the reviewer of the correction ran them again and a script that checks the row order of the view "Postęp" against the game. The correction's report names its one-off run of the built catalog that confirmed the order.
- **Gate on the base** `e322afab` (a merge commit whose tree equals the tree of the head of the merged branch, a pin move with no cycle record, so the gate ran): `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/stopnie-drabiny/gate_times.md -- npm test`, exit 0, 4399 of 4399 node tests passed, 89 of the agent-workflow tests and 97 of the quality tests OK, the foundation check and the instruction check `0 error, 0 warn`; 1054 seconds (a long check, see below); no other gate run beside it; none failing on the base.
- **Final measurement** (To do 6): `npm run --silent balance -- progression --jobs 19` on the head of Slice 11, seeds 1–500, every reference program, no overlay, exit 0, 26 minutes 1 second: every one of the 29 maps reads `yes` in "Can be solved" and in "Harder than the opener". The reviewer recomputed 28 margins and they match the executors'.
- **Baseline measurement** (To do 1): the same command on the base, exit 0; the margins equal those the task quotes from the earlier request.
- **Long checks:** the gate on the base, 17 minutes 34 seconds (1054 s), other gate runs beside it: 0 (the column of the gate file); the full `progression` run, 26 minutes 1 second (Slice 11; also Slice 10, 22 minutes 27 seconds; Slice 8, 17 minutes 48 seconds; Slice 9, a run narrowed to one map, 13 minutes 31 seconds; Slice 7, 13 minutes 33 seconds), other gate runs beside it: not counted (a test run of the executor ran beside it for part of the time in Slice 11); no open task of the backlog speeds either up.
- **Own-work checks** (WAY-164): every slice's report carries its own-work check; the focused checks of each slice exit 0 with the command in the report; tests announced as failing by plan failed as announced and pass after Slices 12–15 and 18.
- **Walk through the running game:** Slices 1, 4–11 walked the changed screens (cards, "Dokąd", "Co daje", "Postęp", an entry into a new map, no console errors); the phone layout of the new rows, the end-of-run window and the heading outline on a real phone were not checked; Slice 11 did not open the walk's own method file. No screenshot is kept or shown (item 4); the product settles a place for screenshots and the executor did not publish there.
- **Foundation check** `python -B .the-way/elements/common/foundation_check.py` without the flag, on the head: exit 0, `0 errors`, no `listed:` line; `python -B .the-way/instruction-files/check_instructions.py`: exit 0, `0 error, 0 warn`.
- **Form check** `python -B .the-way/task-cycle/request_check.py`, **private paths** `python -B .the-way/task-cycle/private_paths_check.py` on this description, **remarks check** `python -B .the-way/task-cycle/remarks_check.py` and **form of the rounds** `python -B .the-way/task-cycle/record_form_check.py` on the original record: the remarks check exit 0 after 2 runs (70 items appended), the form of the rounds exit 0; the same two checks on the committed copy: exit 0 each (0 items not in the remarks, 2 sub-items of the rounds read, 0 reasons); `python -B .the-way/task-cycle/private_paths_check.py docs/task-cycles/stopnie-drabiny` on the copy: exit 0, `72 files, 0 listed` (3 runs: the first two listed absolute paths and note links, cleaned by one rewriting); `python -B .the-way/task-cycle/image_files_check.py docs/task-cycles/stopnie-drabiny`: exit 0, `72 files, 0 listed` (1 run).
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

none: the two Minor findings of the review of the return step were fixed by correction 1, and the review of the correction found none.

## Findings outside the task's scope

1. **The one-point margin of practice for "Ucisk"** (11 against the threshold 10; `tests/sim/reference-programs.mjs`, the rule of "Ucisk" of the program for Las — matecznik, and the practice of the healing skill): nothing holds it, so a later change can leave the rule dead again. The report of the correction gives the reasons for not holding it in this request (item 4 above) and a ready point for the task "Speed up the full balance measurement".
2. **Runs of 100 seeds misread Martwa strefa** (the executor of Slice 10): the opener's best reads 15 % on seeds 1–100 and 50.8 % on 1–500, with a different best program; cause not found. You asked for it to be a point of the task "Speed up the full balance measurement".
3. **Defects left uncorrected by correction 1** (its report): (a) `.claude/skills/loop2-balance/SKILL.md:454` and its copy say a run "took 13 min 31 s when the data held fewer maps"; true as written, but the run measures only the maps up to Las — matecznik, so 13 min 31 s is also today's cost; (b) `guidelines/styleguide-browser-view.md:1033`, the passage on the view "Dokąd", gives no order within the open maps or within the solved ones, while D-466 gives the data's order (not false, only silent); (c) the acceptance criterion of the task (a program for Las — matecznik with no rule that never acts for the measured character) is held by nothing after the correction, which is the substance of item 4 above.

## Course of the cycle

- **Task and sources:** the plan item `stopnie-drabiny` of the plan of project 2, accepted 2026-12-06 with four rows of *Settlements to record*; sources: the task document, the plan and the definition of the project, the pinned foundation at `06d828db`.
- **Process pin:** `06d828db`, the gitlink of the base; the task does not move it; the gate on the base is in *Checks*.
- **Spec:** none: no open design choice (the rows and the decisions on a rung's row, name and place settled the shape; the numbers are tuned by measurement).
- **Route:** planned slices (17 slices of the plan and one added by the orchestrator after the report of Slice 5), because about fifteen new maps tuned by measurement, a retuned map, a measured route of the bandages, four small items and edits of four foundation entries cannot be held by one agent.
- **Plan:** `plan.md` in the committed record, with its size report `plan-size.md`; Slices 1–3 the tutorial items, 4–11 the data, 12–15 and 18 the view tests, 16 the price in the view test, 17 the decisions and the skill; the foundation entries of rows 1, 2 and 4 were written before Slice 1.
- **Choices:** 6 rows in the questions table of the record (the wording of row 1 as the length of a line; the line of Las — głębiej not grown; the margin of 6 of Las — głębiej cannot be moved by any route; the legowisko retuned only if needed; the model classes of the slices; the two view tests that might fail), besides the executors' choices in their reports.
- **Corrections:** correction 1, for your answers to the first description (the comment of 2026-12-07, `reports/correction-1-remarks.md` in the record): items 1, 4 and 5 let through (no task); item 2 a task, "Speed up the full balance measurement" (a draft of it waits for your yes in the session); item 3 (b), (c) and (d) fixed, (a) not made for the reasons of item 4 above and put into that task, (e) into that task; items 6 to 8 accepted. Pairs of the correction: item 8 · defect, item 8 · not-required. Reset base: none (no attempt was discarded). Reviewed by a fresh reviewer: PASS, no finding.
- **Blocking findings left:** none: the one blocking finding of the review of the whole change (a decision contradicted by the data) was fixed and the fix passed its review.
- **Record:** to be linked by the commit of correction 1's copy (see the next edit); the earlier copy stood in commit ccb8317857eada36030646bf5d70dc7a21a84187, removed by the next commit; the table of stages is `stages.md` in the copy.
