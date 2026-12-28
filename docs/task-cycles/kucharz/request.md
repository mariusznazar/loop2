**State: ready** — reviewed, and the findings the reviewers required are fixed; CI gives the final result below, and the four items of "Fix or let through" wait for an answer.

## What you will see

A third character type, the Cook, meets the team on the map "Las — głębiej", on its entrance tile. A player who has already solved that map sees the existing "someone is here" sign. The cook can then be created, has own drawings in every layer and movement, and eight survival skills; the creation tile and the cook's skills screen say that the cook does not cook yet and that dishes come in a later change.

The mage can make a lantern (6 sticks, 2 fibres, 40 nature energy, 10 minutes, on the map and at the camp). It burns 360 minutes, one for each minute of a map run that carries it, and then the chronicle says it went out. A new action lets every character without nature energy, the craftsman too, light a campfire with it, on the map and in a camp program; at the camp each lighting takes 60 of its minutes. When the camp lacks nature energy for a making, the card and the report now say so instead of spending the materials.

The map "Las — głębiej" with the cook's meeting is harder than the first map of the game; the short check says it can still be solved. Saved games from before the change load with nothing lost.

![the cook lighting with the lantern, enlarged](https://github.com/mariusznazar/screenshots/blob/0077e0f0857b4a9d0837f23b091c68d96db79fdf/loop2/kucharz/cook-lantern.png?raw=true)
![the craftsman with the lantern, enlarged](https://github.com/mariusznazar/screenshots/blob/0077e0f0857b4a9d0837f23b091c68d96db79fdf/loop2/kucharz/craftsman-lantern.png?raw=true)
![creating a cook](https://github.com/mariusznazar/screenshots/blob/0077e0f0857b4a9d0837f23b091c68d96db79fdf/loop2/kucharz/creation-cook.png?raw=true)
![meeting the cook](https://github.com/mariusznazar/screenshots/blob/0077e0f0857b4a9d0837f23b091c68d96db79fdf/loop2/kucharz/meeting.png?raw=true)
![meeting the cook on a phone](https://github.com/mariusznazar/screenshots/blob/0077e0f0857b4a9d0837f23b091c68d96db79fdf/loop2/kucharz/meeting-phone.png?raw=true)

### Underneath

The saved game gets a new version number, and the balance instrument gives the same results as before.

## For you to decide

### Needed from you

none

### Fix or let through

1. A few cases were never opened in a running game: picking the lantern lighting in a camp program, the craftsman lighting with it at the camp, taking, carrying out and throwing away a lantern, and the lighting scene at night on a phone. Whoever uses one of these first would meet a fault if there is one. Checking them now costs another agent session and a review of any fix; a task for later costs a later session; letting it through costs nothing now, and the risk stays until someone plays them. I recommend letting it through, since each shares its code with a case that was opened. Its weak point: the phone scene at night is judged by eye only, and nobody has looked. Check it in this request, make a task of it, or let it through? The steps of the check by hand:
   1. Create a mage and a craftsman, make a lantern with the mage, and send the craftsman to a map with a lantern and sticks; the fire should light.
   2. Put "light with the lantern" into a camp program of the craftsman, leave the camp for a while and come back; the lantern should have lost 60 minutes.
   3. On a phone, watch the lighting at night; the figure should stay readable.

   (Checks, 4)
2. Two small looks of the drawings. When the lantern is tipped to light the fire, the craftsman's lantern touches the ground. In a few frames of dying or running, the outer pixels of a figure are cut off at the edge of the scene. A player may notice neither. Changing them means new positions or a new drawing and another round of review; a task costs a later session; letting it through costs nothing and both stay as they are. I recommend letting it through, since both show for a moment at most. Its weak point: you have not seen the tipped lantern. Change it in this request, make a task of it, or let it through? (Minor findings, 1)
3. The review of the whole change read 12 of the 142 decisions it had selected from the foundation in full, and only the deciding sentences of the rest, about fifteen of which concern this change. A contradiction hidden in an explanation would pass unseen. Reading them now costs one more review session; letting it through costs nothing, and such a fault would show at a later review of the foundation. I recommend letting it through, since the check of every test line against its sentence passed. Its weak point: that check does not read the explanations. Read them in this request, make a task of it, or let it through? (Checks, 5)
4. One group of tests of the game's rules ran for 15 and a half minutes on this computer while other sessions worked beside it, which holds up every change that runs them. The open task about gaps in tests and the rules of running them may already cover this; I could not tell. The proposed task is "speed up the run of the simulation tests"; whether they can be split further is not known, so it would start by finding that out. Make a task of it? (Checks, 3)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. A lantern loses its minute in every minute of a run, fights and the minute of death included, before the action ending in that minute takes effect. The order was not settled by the task; this keeps the lantern's cost equal in every minute.
6. In the details of a chest tile the title is "Latarenka" and the minutes stand on their own line, as for every other thing; the full words with the minutes are the tile's name. A separate title only for the lantern was not made.
7. When a lantern goes out, the chronicle names the very lantern that went out, and at the camp a lighting wears the piece the camp checked for. Today there is only one kind, so nothing visible changes.
8. The cook is drawn wider than the two others with a shield or a back carrier, and the lantern in the hand sits two pixels further back than the drawing planned, so that the hand holds its handle.
9. The fibre clump on the scene moved two pixels, so that a kneeling figure has room; a mage or craftsman gathering there stands two pixels differently.
10. Decision entries the cycle wrote or changed beyond your three: what meeting the cook brings (a new entry); the lantern lighting and the stop for lack of nature energy at the camp; the action on the closed list of camp actions, after "Skrzesaj"; its place in the fire group of the rule panel; it needs a lantern in the backpack; the chest tile shows minutes and the backpack a count; the lantern is a single piece, never mended, with minutes that are never random; an action may be kept for characters without nature energy; the lack of a lantern is named where the lack of a flint is; "Latarenka zgasła" is a world entry of the chronicle; a third script joins the cook's drawings; two new records of the titles of the two new icons; the order of a minute of a run above.
11. Some decisions now read that tests check them, where new tests do; each test that holds a sentence is marked in the test itself, so changing one later shows up as a changed test.

## Cost

About 8 and a half hours of agents' and the coordinator's work and 326 million tokens (172 million on claude-sonnet-5-6, 108 million on claude-haiku-5-5, 46 million on claude-opus-5-6, almost all cached). One fix and review after the review of the whole change, one after the review of the last step. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand. The table of stages is in the record (link under "Course of the cycle").

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only that way. Another session adds more drawings and a saved-game version; if it merges first, ask for this request to be refreshed, and the version and decision numbers are changed then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — przejrzane, a to, czego przegląd wymagał, poprawione; ostateczny wynik daje CI niżej, a cztery pozycje „Naprawić czy przepuścić” czekają na odpowiedź.

## Co zobaczysz

Na mapie „Las — głębiej”, na kafelku wejścia, drużyna spotyka trzeci archetyp, Kucharza. Kto już ma tę mapę rozwiązaną, widzi znak „Ktoś tu jest”. Potem można założyć kucharza: ma własne rysunki w każdej warstwie i ruchu i osiem umiejętności przetrwania. Pod wyborem archetypu i na ekranie jego umiejętności stoi, że jeszcze nie gotuje, a potrawy dojdą później.

Mag może zrobić latarenkę (6 patyków, 2 włókna, 40 energii natury, 10 minut, na mapie i w obozie). Pali się 360 minut, po jednej na każdą minutę przejścia, w którym jest niesiona, i wtedy kronika mówi „Latarenka zgasła”. Nową czynnością „Rozpal latarenką — ognisko” ognisko rozpali każda postać bez energii natury, też rzemieślnik, na mapie i w programie obozowym; w obozie każde rozpalenie zabiera 60 minut. Gdy w obozie brakuje energii natury do wytworzenia, karta i raport mówią o tym, zamiast zużyć składniki.

Mapa „Las — głębiej” ze spotkaniem kucharza jest trudniejsza od pierwszej mapy gry; krótkie sprawdzenie mówi, że da się ją przejść. Starsze zapisy gry wczytują się bez strat. Zrzuty są wyżej.

### Pod spodem

Zapis gry dostaje nowy numer wersji, a przyrząd do pomiaru balansu daje te same wyniki co przed zmianą.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Naprawić czy przepuścić

1. Kilku przypadków nikt nie otworzył w działającej grze: wyboru rozpalania latarenką w programie obozowym, rozpalania nią przez rzemieślnika w obozie, zabierania, wynoszenia i wyrzucania latarenki oraz sceny rozpalania nocą na telefonie. Błąd, jeśli tam jest, zobaczy pierwszy gracz. Sprawdzenie teraz to kolejna sesja agenta i przegląd ewentualnej poprawki; zadanie na później to późniejsza sesja; przepuszczenie nic dziś nie kosztuje, a ryzyko zostaje. Polecam przepuścić, bo każdy z tych przypadków korzysta z tego samego kodu co przypadek sprawdzony; słaby punkt: sceny na telefonie nocą nikt nie widział. Sprawdzić teraz, zrobić zadanie czy przepuścić? Kroki sprawdzenia ręcznie: 1) zrób magiem latarenkę i wyślij rzemieślnika na mapę z latarenką i patykami: ognisko powinno się rozpalić; 2) dodaj rozpalanie latarenką do programu obozowego rzemieślnika, wróć po chwili: latarenka powinna stracić 60 minut; 3) na telefonie obejrzyj rozpalanie nocą: postać powinna być czytelna.
2. Dwie drobne rzeczy w wyglądzie: przechylona latarenka rzemieślnika dotyka ziemi, a w kilku klatkach umierania i biegu skrajne piksele postaci są ucięte na brzegu sceny. Poprawka to nowe pozycje lub rysunek i kolejny przegląd; zadanie to późniejsza sesja; przepuszczenie zostawia obie rzeczy. Polecam przepuścić, bo widać je najwyżej przez chwilę; słaby punkt: przechylonej latarenki nie widziałeś. Zmienić, zrobić zadanie czy przepuścić?
3. Recenzent całości przeczytał w całości 12 ze 142 wybranych decyzji, a z pozostałych same zdania rozstrzygające (około piętnaście z nich dotyczy tej zmiany). Sprzeczność ukryta w uzasadnieniu przeszłaby niezauważona. Doczytanie to jeszcze jedna sesja przeglądu; przepuszczenie nic dziś nie kosztuje, a taki błąd wyszedłby przy przeglądzie fundamentu. Polecam przepuścić, bo sprawdzenie każdej linii testu z jej zdaniem przeszło; słaby punkt: ono nie czyta uzasadnień. Doczytać teraz, zrobić zadanie czy przepuścić?
4. Jedna grupa testów reguł gry trwała 15 i pół minuty na tym komputerze, obok innych sesji. Otwarte zadanie o lukach w testach i zasadach ich uruchamiania może to obejmować, ale nie umiałem tego rozstrzygnąć. Proponowane zadanie: „przyspieszyć testy symulacji”; nie wiadomo, czy da się je bardziej podzielić, więc zaczęłoby się od sprawdzenia. Zrobić zadanie?

### Przyjmujesz scaleniem

Scalając przyjmujesz te pozycje; jeśli któraś nie pasuje, napisz która.

5. Latarenka traci minutę w każdej minucie przejścia, także w walce i w minucie śmierci, zanim zadziała kończąca się w niej czynność. Zadanie tego nie rozstrzygało.
6. W szczegółach kafla w skrzynce tytuł to „Latarenka”, a minuty stoją w osobnym wierszu, jak przy każdej rzeczy; pełne „Latarenka — {n}/360 min” to nazwa kafla.
7. Kronika nazywa tę latarenkę, która zgasła, a w obozie rozpalanie zużywa tę sztukę, której brak sprawdzono. Dziś niczego to widocznie nie zmienia.
8. Kucharz z tarczą albo nosidłem jest szerszy od dwóch pozostałych, a latarenka w ręce leży o dwa piksele dalej, niż planował rysunek, żeby ręka trzymała uchwyt.
9. Kępa włókien na scenie przesunęła się o dwa piksele, więc zbierający mag i rzemieślnik stoją o tyle inaczej.
10. Wpisy decyzji dopisane albo zmienione ponad Twoje trzy: co przynosi spotkanie kucharza (nowy wpis); rozpalanie latarenką i przerwa z braku energii natury w obozie; czynność na zamkniętej liście obozu po „Skrzesaj”; jej miejsce w grupie „Ogień”; wymaga latarenki w plecaku; kafel w skrzynce pokazuje minuty, plecak liczbę; latarenka to osobna sztuka, nienaprawialna, o stałych minutach; czynność może być zastrzeżona dla postaci bez energii natury; brak latarenki nazywany tam, gdzie brak krzesiwa; „Latarenka zgasła” w rodzaju „Świat” kroniki; trzeci skrypt składa rysunki kucharza; dwa wpisy o tytułach nowych ikon; kolejność minuty z punktu 5.
11. Część decyzji mówi teraz, że sprawdzają je testy, tam gdzie doszły nowe; każdy test trzymający zdanie ma to zapisane przy sobie.

## Koszt

Około 8,5 godziny pracy agentów i koordynatora i 326 milionów tokenów (172 mln claude-sonnet-5-6, 108 mln claude-haiku-5-5, 46 mln claude-opus-5-6, prawie wszystko z pamięci podręcznej). Po przeglądzie całości jedna poprawka z przeglądem, po ostatnim kroku druga. Katalogi wcześniejszych zadań stoją, bo skrypt nie umiał orzec, że są zbędne; można je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; inaczej przepadnie link do zapisu przebiegu. Inna sesja dodaje rysunki i nową wersję zapisu: jeśli scali się pierwsza, poproś o odświeżenie tego PR, wtedy zmienię numer wersji i numery decyzji.

</details>

## Technical changes

The change is on `task/kucharz` from e3bcef95, with `origin/main` 7c87b2e14 (PR 285 and 286) merged in; the task's decisions were renumbered to D-1016 and D-1017.

- Drawing: the cook's sprites and script (`scripts/cook-sprites.mjs`, `assets/sprite-sources/cook/`, `assets/sprites/cook-*.png`), the held lantern, the two icons with their credits.
- Game data and simulation: the cook archetype and its meeting on `forestDeep`, the lantern item and recipe, the action `lanternCampfire` on the map and at the camp, the burning of lantern minutes (`src/browser/sim/burning-pieces.ts`), the camp stop `energy`, saved game version 38.
- Screens: the cook's sentence, the lantern's words, the lighting scene.
- Fix of the whole-change review (85b407596): formatting of three test files, the minor findings, the event that names its lantern. Return step (84b4dcb39, 4edc6d72d): foundation entries matched with the tests. After the merge (8e2ba6ed4): a test of main that had to know the cook.

## Checks

1. The gate is the CI run on the last head, filled in below after it runs. No full gate ran on this computer.
2. The review of the whole change ran StrykerJS in two batches over the changed statements of the simulation, the sim tests (3413) and view tests (4428), the build and type check, the foundation and instruction checks; all passed but the Prettier check, which the fix repaired. The review of the fix ran `test_quality_invariants` whole (exit 0). The review of the return step ran the foundation check (0 errors).
3. Long run: `node --test --test-concurrency=2 tests/sim/*.test.mjs` took 15 minutes 28 seconds on 8e2ba6ed4 in the review of the whole change; other gate runs beside it were not counted.
4. Not walked in a browser: the camp pick of the lantern lighting, the craftsman lighting at the camp, taking, carrying out and throwing away a lantern, the lighting at night on a phone, camp lighting by live ticking, reduced motion, Firefox and Edge. The walk after the merge used the computer layout only.
5. The review of the whole change read 12 decisions of the 142 of its index whole and the binding sentences of the rest; of those bearing on the change it named D-121, D-290, D-318, D-331, D-344, D-380, D-445, D-446, D-451, D-455, D-467, D-469, D-471, D-479 and D-541 as unread as wholes.
6. The balance instrument: `progression` for `forestDeep,slope` gave the same figures; `sweep` differs from the base only by added `lantern: 0` keys.
7. Short check of `forestDeep`: can be solved yes, harder than the opener yes.
8. A slice executor started a full progression measurement that no step called for and stopped it after 30 minutes; no check stands on it.
9. Screenshots: looked at by the agents and by the author of this request; the sheet of the cook was accepted by the human during the cycle.
10. Form and private-path checks of this description, the checks of the record and of its copy: filled in when the record is committed.

## Foundation entries

Written or changed: D-1016 (new: what the mage's lantern gives and uses up; rows 1 to 3 and the projected entry), D-1017 (new, the cycle's: what meeting the cook brings), D-560, D-479, D-121 (rows 1 to 3), D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 (the cycle's, from the plan's rows 5 to 15), D-71 (the cycle's: a lantern loses its minute before the ending action takes effect), D-318 and D-640 (the cycle's, from the search), environment facts `game-icons-chef-toque-title` and `game-icons-lantern-flame-title` (the cycle's), an invariant's *Rests on* naming the two facts, the part map naming the cook's test. *Verification* alone changed on D-64, D-142, D-482, D-541 and D-542. No invariant test under `tests/invariants` changed.

## Minor findings

1. Fixed in the comments only: the fibre's far place cuts a few pixels of figures in rare frames (`src/browser/sim/data/scene.ts`); the slanted lantern touches the ground in the craftsman's hand (the reviewer withdrew it).
2. The comment over the shared rule at `src/browser/headquarters.css:492` says "With them" with no referent (review of the fix).
3. Review of the return step: D-71's lantern sentence is not a paragraph of its own; D-469's *Verification* calls unchecked what two tests assert; the `decision:` line of D-541 at `tests/sim/archetypes.test.mjs:17` stands at a test that does not check it.
4. From a slice review, not fixed: the camp stop for lack of energy is held in the full saved-game document only in the report, not as a character's own stop (slice 15).

## Findings outside the task's scope

1. `balance/craftwork.mjs`: `givenTo` would give a cook a flint stone and `existsOnMap` throws for a lantern in a program's list; the task leaves this to a later task.
2. Two console lines `saved-game-rescue version=38 kind=shape` in an earlier walk, cause not known; a state composed by hand is a likely one.

## Course of the cycle

- **Task and sources:** the cook, its meeting, drawings and the lantern of the mage; plan item of project 6.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7, not moved.
- **Spec:** none; the refinement settled behaviour, numbers, names and drawings.
- **Route:** planned slices, 27 of them, since the parts did not fit one agent.
- **Plan:** in the record (slices 1, 1b, 2 to 26).
- **Choices:** 6 recorded in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added by an edit after the request opens.
