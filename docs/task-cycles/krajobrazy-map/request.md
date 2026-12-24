**State: ready** — the change is complete; the items under *Fix or let through* wait for your answer, and none of them blocks the merge.

## What you will see

Each of the 29 maps now shows its own place in the scene instead of one snowy forest: edge of the forest, forest, deeper forest, pack's ground, clearcut, lair in the forest, ravine, wasteland, den, dead zone, slope and ridge. Maps of one place show the same things set out differently. Each map has one time of day and one weather, and falling snow, blizzard, mist, dust and hot air move. A streak warms the light a little, and only a solved map turns gold. The frost of a freezing character starts two pixels thick, so it is seen from its first moment. The forest keeps today's trees, and three forests of our own wait for your choice. Orders, combat effects and movements that reached the main branch meanwhile are joined in.

The hours and weathers are kept as data that is easy to change. You said from memory that the table was fine, so here it is again:

| Mapa | Pora dnia | Pogoda |
|---|---|---|
| Skraj lasu | ranek | pogodnie |
| Las | południe | pogodnie |
| Las — głębiej | popołudnie | pogodnie |
| Las — głębiej II | ranek | mgła |
| Las — głębiej III | zachód | prószy śnieg |
| Las — głębiej IV | zmierzch | gęsty śnieg |
| Las — wataha | zmierzch | pogodnie |
| Las — wataha II | zachód | mgła |
| Las — wataha III | noc | pogodnie |
| Las — wyręb | południe | prószy śnieg |
| Las — wyręb II | ranek | zawieja |
| Las — matecznik | świt | mgła |
| Las — jar | południe | mgła |
| Las — jar II | popołudnie | prószy śnieg |
| Las — jar III | zmierzch | mgła |
| Pustkowie | południe | pochmurno |
| Pustkowie II | zachód | pogodnie |
| Pustkowie III | świt | pył na wietrze |
| Pustkowie — legowisko | popołudnie | pył na wietrze |
| Pustkowie — legowisko II | noc | pył na wietrze |
| Martwa strefa | południe | drżące gorące powietrze |
| Martwa strefa II | zachód | drżące gorące powietrze |
| Martwa strefa III | zmierzch | pył na wietrze |
| Zbocze | ranek | prószy śnieg |
| Zbocze II | popołudnie | pochmurno |
| Zbocze III | południe | gęsty śnieg |
| Zbocze — grań | świt | pogodnie |
| Zbocze — grań II | południe | zawieja |
| Zbocze — grań III | noc | zawieja |

Night is readable at phone width: in „Las — wataha III” the character stands out clearly, standing and running; „Pustkowie — legowisko II” is the darkest of the three and still readable, the hat and robe carrying the figure; „Zbocze — grań III” is readable through the blizzard too. Every landscape keeps room for all seven things to gather. The graphics card drew the screenshots (NVIDIA GeForce RTX 3070 Ti, as the game's canvas names it). Five maps have no animal in the game, so for the sheet of all maps a wolf was put there by hand. The sheet of all maps was taken before the last small mends of five landscapes. What a player downloads at the start grew by 190,431 bytes, 13.7 % (125,259 bytes compressed, 30.8 %), mostly the twelve still pictures, measured against the main branch of the evening of 23 December.

![The ravine, the edge of the forest and the deeper forest side by side](https://github.com/mariusznazar/screenshots/blob/0888298d675cf5fdc8211256ffc40f993c3285d9/loop2/krajobrazy-map/slice-16-three-landscapes.png?raw=true)

![Every map, computer layout and a page 360 px wide](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-maps.png?raw=true)

![The three nights at phone width](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-night-phone.png?raw=true)

![The twelve kinds with far things at the same scale as near ones](https://github.com/mariusznazar/screenshots/blob/10d35951b8b0f09adc27c45120e24f53ed4f62ed/loop2/krajobrazy-map/slice-26-equal-scale.png?raw=true)

![Three own forests to choose from: top left today's, top right a, bottom left b, bottom right c](https://github.com/mariusznazar/screenshots/blob/1a90c3036ea1e69cf96fd4673f0e36f124f51598/loop2/krajobrazy-map/forest-variants.png?raw=true)

![The new landscapes beside the map page, the expedition card and the header of a map run](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-pages.png?raw=true)

![First frost on a light map, before](https://github.com/mariusznazar/screenshots/blob/ea200bec3c9b13f4b7293f6274e9ae8f88094fdb/loop2/krajobrazy-map/slice-15-frost-before-light.png?raw=true)
![First frost on a light map, after](https://github.com/mariusznazar/screenshots/blob/228919164ff6b8c1de1708dba52435f14d019109/loop2/krajobrazy-map/slice-15-frost-after-light.png?raw=true)
![First frost on a dark map, before](https://github.com/mariusznazar/screenshots/blob/414de39bd2d58a8330d5828b5e62f7030acba77a/loop2/krajobrazy-map/slice-15-frost-before-dark.png?raw=true)
![First frost on a dark map, after](https://github.com/mariusznazar/screenshots/blob/51040b8e5ba1be3b49acfd49014e1bee54aac9bf/loop2/krajobrazy-map/slice-15-frost-after-dark.png?raw=true)

### Underneath

A place is a list of placed drawings in the game's data, one list for each map, and the drawings are the game's own. The colours and strengths of each hour and weather stand in one file of values.

## For you to decide

### Needed from you

none

### Fix or let through

1. A tool that breaks the code on purpose, to see whether the tests notice, did not finish on the one function of the game's rules that changed: it was stopped after 29 minutes. If a test is weak there, a later change could break what a harder variant of a map takes from the map that opens it, and nobody would be told. Running it in this request costs about half an hour and, if it finds something, a round of review; undoing it, nothing. Making a task of it leaves the check to later; undoing it, nothing. Letting it through keeps a small risk, since three faults put in by hand were all caught by the tests; undoing it, nothing. I recommend letting it through, for that reason. Its weak point: three hand-made faults are far fewer than the tool would try. Run it in this request, make a task of it, or let it through? (Checks)
2. That every action of the character still has its picture was checked by reading the code, not by watching each one in the game. If one is missing, a player sees an empty or wrong movement while doing it. Checking it here costs a session with a browser and a round of review; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through costs nothing today; a missing picture would then be found by playing. I recommend letting it through, since the change drew no character and no action. Its weak point: the main branch added new movements while this was made; they met the new landscapes in tests and a short look at four maps by day, none at night or at phone width, although a character has to be readable at night on a phone. Do it in this request, make a task of it, or let it through? (Checks)
   Steps of the check by hand:
   1. Start the game and enter a map.
   2. Do each action once: gathering each thing, fighting, lighting the fire, crafting, resting.
   3. Each should show its movement, on the new landscape, with nothing missing.
3. Two places look weaker than the rest. On the first and third map of the ravine the side walls melt into the mist, and a piece of the far cliff seems to float. On the second map of the ridge, in the blizzard, the drop below the edge is hard to tell from the rock. A player on these maps sees it all the time they are there. Fixing both here costs about an hour with a round of review; undoing it, one change of a layout each. A task costs a later session; undoing it, nothing. Letting it through keeps the two places as the screenshots show them. I recommend a task, since both are matters of taste best judged after you have played on these maps. Its weak point: they stay visible until then. Fix in this request, make a task of it, or let it through? (Minor findings, 1 and 2)
4. In the project's English files the word „wall” now means two things: a map that asks for something new, and the side of a ravine or a forest in a landscape. An agent reading a rule about walls can take one for the other. Renaming the landscape's one to „side wall” here costs a few lines and a round of review; undoing it, the same lines back. Renaming the map's one costs far more, since the balance tool uses it too. Keeping both costs nothing now and breaks the project's own rule of one meaning for a word. I recommend „side wall” for the landscape. Its weak point: names in the code would keep the short word. Rename the landscape's here, make a task of it, or let both stand? (Minor findings, 3)
5. The review of the whole change did not read in full every earlier decision that touches it: it read 26 whole, nine by their binding sentences only and six by their heading only. A contradiction with one of those last would show up later, when somebody relies on it. Having a further reviewer read them costs about twenty minutes; undoing it, nothing. A task for it costs the same later; undoing it, nothing. Letting it through keeps a small risk. I recommend letting it through, since the checks of the decisions pass and three other reviews read parts of them. Its weak point: a check of form does not judge meaning. Have them read in this request, make a task of it, or let it through? (Checks)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The warmth of a streak was made redder and a little stronger in the afternoon than the first values, because on two maps at night it looked like the gold of a solved map.
7. The cloud of dust at a failed gathering is now light beige in a dark rim instead of brown, because the brown vanished in front of the berry bush.
8. The fog of the dusty weather is thinner than first set, so that the ribs and rocks of the den can be seen.
9. Times of day and weather stand as your table gives them, and the still picture of a place shows the layout of the first map of that place, so on other maps of the same place things may move when the scene appears.
10. New rules written by the cycle, one sentence each. A map gives the scene its light, a streak warms it and a solved map turns gold, and neither changes how bright it is, so night stays dark. A landscape is a hand-made list of placed drawings with no sizes, one for each map, which covers nothing the scene puts there. The still picture shows the first map of its kind. The frost starts at two pixels. The forest keeps the predecessor game's trees until you choose your own. One canvas draws every map and fetches only its own place's pictures. Until they load, one of twelve still pictures stands. The word for a harder variant of a map now covers its look too. The old rule of a tint by streak is gone, and three rules that mentioned it say so.
11. One test of the built game was made stricter (all twelve still pictures, not one), and tests that hold these rules now say which rule they hold.

## Cost

About 20 hours of working time from the start to this request (4 hours 18 minutes of it outside waiting for tools), 52 agents; 388 million tokens, 364 million of them read from a cache (claude-opus-5-6 241 million, claude-sonnet-5-6 147 million). Five rounds of review and fix: the spec, two slices, the whole change and the return step. The table of stages is in the record of the cycle, linked below.

## How to merge

With a merge commit, since the link to the record of the cycle survives only then. Two long checks of the cycle, the full measurement of the difficulty of maps (31 minutes) and the tool that breaks code on purpose (stopped after 29 minutes), are the subject of an open task that speeds up checks before a merge. The foundation has waited for a review through 138 merges since its last tag; a line for that review already stands in your backlog (the review of this repository's foundation), and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest pełna; punkty „Poprawić czy przepuścić” czekają na Twoją odpowiedź i żaden nie blokuje scalenia.

## Co zobaczysz

Każda z 29 map pokazuje w scenie swoje miejsce zamiast jednego zaśnieżonego lasu: skraj lasu, las, głębszy las, watahę, wyręb, matecznik, jar, Pustkowie, legowisko, Martwą strefę, Zbocze i grań. Mapy tego samego miejsca pokazują te same rzeczy inaczej rozstawione. Każda mapa ma jedną porę dnia i jedną pogodę, a śnieg, zawieja, mgła, pył i drżące powietrze się ruszają. Passa lekko ociepla światło, a złota staje się tylko rozwiązana mapa. Szron marznącej postaci zaczyna się od dwóch pikseli, więc widać go od pierwszej chwili. Las zostaje przy dzisiejszych drzewach, a trzy własne lasy czekają na Twój wybór. Zamówienia, efekty walki i ruchy, które w tym czasie weszły na główną gałąź, są dołączone.

Pory dnia i pogody są danymi, które łatwo zmienić. Z pamięci mówiłeś, że tabela była w porządku, więc jest tu jeszcze raz:

| Mapa | Pora dnia | Pogoda |
|---|---|---|
| Skraj lasu | ranek | pogodnie |
| Las | południe | pogodnie |
| Las — głębiej | popołudnie | pogodnie |
| Las — głębiej II | ranek | mgła |
| Las — głębiej III | zachód | prószy śnieg |
| Las — głębiej IV | zmierzch | gęsty śnieg |
| Las — wataha | zmierzch | pogodnie |
| Las — wataha II | zachód | mgła |
| Las — wataha III | noc | pogodnie |
| Las — wyręb | południe | prószy śnieg |
| Las — wyręb II | ranek | zawieja |
| Las — matecznik | świt | mgła |
| Las — jar | południe | mgła |
| Las — jar II | popołudnie | prószy śnieg |
| Las — jar III | zmierzch | mgła |
| Pustkowie | południe | pochmurno |
| Pustkowie II | zachód | pogodnie |
| Pustkowie III | świt | pył na wietrze |
| Pustkowie — legowisko | popołudnie | pył na wietrze |
| Pustkowie — legowisko II | noc | pył na wietrze |
| Martwa strefa | południe | drżące gorące powietrze |
| Martwa strefa II | zachód | drżące gorące powietrze |
| Martwa strefa III | zmierzch | pył na wietrze |
| Zbocze | ranek | prószy śnieg |
| Zbocze II | popołudnie | pochmurno |
| Zbocze III | południe | gęsty śnieg |
| Zbocze — grań | świt | pogodnie |
| Zbocze — grań II | południe | zawieja |
| Zbocze — grań III | noc | zawieja |

Noc jest czytelna w szerokości telefonu: na „Las — wataha III” postać wyraźnie się odcina, stojąc i biegnąc; „Pustkowie — legowisko II” jest najciemniejsza z trzech i dalej czytelna, postać niosą kapelusz i szata; „Zbocze — grań III” czyta się także przez zawieję. Każdy krajobraz zostawia miejsce na wszystkie siedem rzeczy do zbierania. Zrzuty narysowała karta graficzna (NVIDIA GeForce RTX 3070 Ti, nazwa z płótna gry). Pięć map nie ma w grze zwierzęcia, więc na zestawieniu wszystkich map wilk jest wstawiony ręcznie. Zestawienie powstało przed ostatnimi drobnymi poprawkami pięciu krajobrazów. To, co gracz pobiera przy otwarciu gry, urosło o 190 431 bajtów, 13,7% (po kompresji o 125 259 bajtów, 30,8%), głównie przez dwanaście nieruchomych obrazów; porównane z główną gałęzią z wieczora 23 grudnia. Zrzuty są wyżej, w części angielskiej.

### Pod spodem

Miejsce to lista rozstawionych rysunków w danych gry, osobna dla każdej mapy, a rysunki są własne. Kolory i siłę każdej pory i pogody trzyma jeden plik wartości.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Narzędzie, które celowo psuje kod, żeby sprawdzić testy, nie skończyło pracy na jedynej zmienionej funkcji zasad gry: zatrzymane po 29 minutach. Jeśli test jest tam słaby, późniejsza zmiana mogłaby zepsuć to, co trudniejsza odmiana mapy bierze od mapy otwierającej, i nikt by się nie dowiedział. Uruchomienie tutaj: około pół godziny i ewentualnie runda przeglądu; cofnięcie nic nie kosztuje. Zadanie: sprawdzenie później. Przepuszczenie: małe ryzyko, bo trzy błędy wstawione ręcznie testy wyłapały. Rekomenduję przepuścić; słaby punkt: trzy błędy to dużo mniej, niż sprawdziłoby narzędzie. Uruchomić, zrobić zadanie czy przepuścić?
2. To, że każda czynność postaci dalej ma obraz, sprawdzono czytaniem kodu, nie oglądaniem w grze. Gdyby któregoś brakowało, gracz zobaczyłby pusty albo zły ruch. Sprawdzenie tutaj: sesja z przeglądarką i runda przeglądu. Zadanie: to samo później. Przepuszczenie: nic dziś, brak wyszedłby w grze. Rekomenduję przepuścić, bo zmiana nie rysowała postaci ani czynności; słaby punkt: nowe ruchy z głównej gałęzi spotkały nowe krajobrazy tylko w testach i krótkim obejrzeniu czterech map w dzień, żadnej nocą ani w szerokości telefonu, a postać nocą ma być czytelna na telefonie. Sprawdzić, zrobić zadanie czy przepuścić? Ręcznie: 1. Uruchom grę i wejdź na mapę. 2. Wykonaj każdą czynność raz: zebranie każdej rzeczy, walkę, rozpalenie ognia, wytwarzanie, odpoczynek. 3. Każda powinna pokazać swój ruch na nowym krajobrazie, bez braków.
3. Dwa miejsca wypadają słabiej. Na pierwszej i trzeciej mapie jaru ściany boczne giną we mgle i kawałek dalekiej skały jakby wisi w powietrzu. Na drugiej mapie grani w zawiei urwisko słabo odróżnia się od skały. Gracz widzi to przez cały pobyt na tych mapach. Poprawka tutaj: około godziny z przeglądem. Zadanie: później. Przepuszczenie: zostaje jak na zrzutach. Rekomenduję zadanie, bo to kwestie smaku najlepiej ocenić po graniu; słaby punkt: do tego czasu są widoczne. Poprawić, zrobić zadanie czy przepuścić?
4. W angielskich plikach projektu słowo „wall” znaczy teraz dwie rzeczy: mapę, która wymaga czegoś nowego, i bok jaru albo lasu w krajobrazie. Agent czytający regułę może wziąć jedno za drugie. Nazwanie boku „side wall”: kilka linii i runda przeglądu. Zmiana nazwy mapy kosztuje dużo więcej, bo używa jej przyrząd balansu. Zostawienie obu łamie zasadę projektu: jedno słowo, jedno znaczenie. Rekomenduję „side wall” dla krajobrazu; słaby punkt: nazwy w kodzie zostałyby przy krótkim słowie. Zmienić teraz, zrobić zadanie czy zostawić oba?
5. Przegląd całości nie przeczytał w całości każdej wcześniejszej decyzji, która dotyczy zmiany: 26 w całości, dziewięć tylko w zdaniach wiążących, sześć tylko po nagłówku. Sprzeczność z którąś wyszłaby później. Dodatkowy recenzent: około dwudziestu minut. Zadanie: to samo później. Przepuszczenie: małe ryzyko. Rekomenduję przepuścić, bo sprawdzenia dziennika decyzji przechodzą, a trzy inne przeglądy czytały jego części; słaby punkt: sprawdzenie formy nie ocenia treści. Doczytać, zrobić zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

6. Ocieplenie od passy jest czerwieńsze i po południu trochę mocniejsze niż pierwsze wartości, bo nocą na dwóch mapach wyglądało jak złoto rozwiązanej mapy.
7. Chmurka pyłu przy nieudanym zbieraniu jest teraz jasnobeżowa w ciemnej obwódce zamiast brązowej, bo brąz ginął na tle krzaka jagód.
8. Mgła pylistej pogody jest rzadsza niż na początku, żeby było widać żebra i skały legowiska.
9. Pory i pogody są z Twojej tabeli, a nieruchomy obraz miejsca pokazuje układ pierwszej mapy tego miejsca, więc na innych mapach rzeczy mogą zmienić miejsce, gdy pojawia się scena.
10. Nowe reguły zapisane przez cykl, po jednym zdaniu. Światło sceny daje mapa, passa je ociepla, rozwiązana mapa jest złota, a jasność się nie zmienia, więc noc zostaje ciemna. Krajobraz to ręcznie ułożona lista rysunków bez rozmiarów, osobna dla mapy, która niczego ze sceny nie zasłania. Nieruchomy obraz pokazuje pierwszą mapę swojego rodzaju. Szron zaczyna się od dwóch pikseli. Las zostaje przy drzewach poprzedniej gry, dopóki nie wybierzesz własnych. Jedno płótno rysuje każdą mapę i pobiera tylko obrazki jej miejsca. Do ich wczytania stoi jeden z dwunastu obrazów. Odmiana mapy różni się też wyglądem. Stara reguła odcienia za passą znika, a trzy reguły, które o nim mówiły, to mówią.
11. Jeden test zbudowanej gry jest ostrzejszy (wszystkie dwanaście obrazów, nie jeden), a testy trzymające te reguły mówią teraz, którą trzymają.

## Koszt

Około 20 godzin pracy do tej prośby (4 godziny 18 minut poza czekaniem na narzędzia), 52 agentów, 388 milionów tokenów, z czego 364 miliony z pamięci podręcznej (Opus 241, Sonnet 147). Pięć rund przeglądu i poprawek. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Zwykłym merge commitem, bo link do zapisu cyklu przetrwa tylko wtedy. Dwa długie sprawdzenia, pełny pomiar trudności map (31 minut) i narzędzie psujące kod (zatrzymane po 29 minutach), przyspiesza otwarte zadanie o szybszych sprawdzeniach przed scaleniem. Fundament czeka na przegląd od 138 scaleń; w backlogu stoi już linia „Przegląd fundamentu loop2”, a nic w tym PR-ze na nią nie czeka.

</details>

## Technical changes

- **Data:** every map row names a kind of place, a layout, a time of day and a weather; `landscape-words.ts`, `landscape-<kind>.ts` with pictures, kinds and layouts, tables in `scene-landscape.ts`; map types moved to `map-defs.ts` when a merge took `maps.ts` over the size limit.
- **View:** the stage draws layouts (ground, marks, things, walls, far strips) with sizes from `scene-depth.ts`; light of hour and weather, warmth and gold in the finish; moving weather; frost from two pixels; one still picture per kind drawn by `scripts/scene-stills.mjs` (replaces `forest-scene.mjs`).
- **Drawings page:** shows every landscape in its map's light and weather, and the three forest variants kept in `assets/sprite-variants/`, outside the build.
- **Fixes of review findings:** the band of bare sky under far strips (36c29613), dust wording (f0690079), the findings of the whole-change review (19109540, 004d2847, 10c9aca7), the return step's size test (f1529d99).
- **Merges of main:** six (the last, b1b765a2, reviewed: PASS), the props, the drawings page, new figures, orders, combat effects and movements of activities joined in.

## Checks

- Checks on the copy of the record, each exit 0, one run: private paths, image files, the remarks check (also on the original) and the form of the review rounds (also on the original).
- The check of the form of this description and the check of private paths on it: exit 0.
- The final gate is the CI run on the last head of this request; no full `npm test` ran on the cycle's computer, as the requester asked, and no run on the base.
- Focused checks of each slice passed; the walk of all 29 maps in both layouts passed on the graphics card.
- Mutation testing (StrykerJS) of `composeRung` gave no result, stopped after 29 minutes; three mutations by hand were caught.
- That every action keeps its picture: by the diff of `sim/data/scene.ts`, not in the browser.
- Balance: measured before and after the maps gained their words, byte-identical; after the merges the review compared the composed maps, equal but for the four new fields. No full progression measurement was needed by the rules (no curve, price or healing changed).
- Long runs: the full `progression` measurement, 31 min 20 s on 6 threads (slice 2, other gate runs beside it not counted); StrykerJS on `composeRung`, stopped after 29 minutes.
- Unread by the review of the whole change: decisions read by binding sentences alone D-318, D-319, D-321, D-367, D-540, D-640, D-710, D-711, D-720; by heading alone D-554, D-273, D-272, D-389, D-43, D-48; some guidelines in part.
- One browser at a time was broken twice for under a minute, and `npm ci` reported dependency vulnerabilities that nobody read or compared with main.

## Foundation entries

- D-620 (projected, one sentence the cycle's): a map gives the scene one time of day and one weather, the streak a slight warmth, a completion gold.
  - *complies*: „Las — wataha III” at night from its first game minute to its last, with the same rules as at noon; snow falling at the same steady rhythm at 1× and at 16×; a cloudy noon softer and dimmer than a clear one
  - *violates*: a night that brightens as game minutes pass; a night in which a wolf attacks more often than the data of the map say; a sunset, at the full streak too, that looks like a completion; a night made by greying the finished picture, or by a layer in the blue of a death of cold; a gold that lights a night map up to the brightness of the day
- D-621 (row 1): two maps of one kind never share the hour together with the weather.
- D-622 (the cycle's): a layout is a list of placed elements with no sizes, one for each map, covering nothing the scene puts there.
  - *complies*: a further ravine added to the data as a layout of walls, roots and a stream, with no change of the code of the scene; logs of the clearcut drawn much thicker than the sticks and with cut faces
  - *violates*: a layout drawn at random at each entry; a rock that a player would take for a stone to gather
- D-314 (projected): the background shows the landscape of the map's kind of place.
  - *complies*: a map added to the data as a ravine, drawn with the walls, the roots and the stream of the ravine
  - *violates*: Martwa strefa drawn on snow or among the trees of the forest; a map whose kind of place is named in the code of the browser view
- D-315 (projected): light and warmth fall on all the scene draws and stand in no file.
  - *complies*: the pictures of the trees and of the snow of the forest as light as the pack's and in their colours, and those of the other landscapes in the full light of the day, with no hour, no warmth, no shadow on the ground and no haze in them; the props, a burning and an extinguished campfire, the character, the creature, the cloud of the scuffle, the dust and the glow of Otulina in the light of the map and in its warmth; the badge, the plaques of a discovery and the flying icon on its plaque in the same colours at noon and at night, at streak 0 and at a completion, as are the specks and the frost; the cold layer over the light and the warmth, and under the frost
  - *violates*: a file of a landscape darkened, as the picture behind the login card is, or tinted; a night or a warmth drawn by putting another file in place of a picture; an extinguished campfire or the glow of Otulina left out of the light; a plaque of a discovery, or the plaque of the flying icon, that takes the hue of the light; a frost whose colour changes with the hour or the streak
- D-316 (the cycle's): the paragraph on the tint is gone.
- D-317 (projected, in part): weather brings no flash and stands still under reduced motion.
- D-320 and D-365 (the cycle's): examples no longer speak of the forest.
- D-322 (projected, in part): plaques come out of the landscape; the cold layer lies above the light.
- D-132 (the cycle's), D-349 (projected, in part): the word of the tint gone; weather pixels may be uneven.
- D-372 (the cycle's): frost starts at two pixels, outline with fill.
- D-271 (projected in part, one sentence the cycle's): landscapes but the forest are the game's own drawings; weather is drawn without a file.
- D-464 (projected): a harder variant gives its own layout, hour and weather.
- D-553 (row 2): the tokens hold colours and strengths; the data name hour and weather by a word.
  - *complies*: the direction of the sun, which is geometry, in the code of the scene; a map whose data say noon and falling snow, the brightness of that noon and the opacity of that snow standing in the file of tokens
  - *violates*: a colour of the light or of the weather among the scene's data or in the data of a map; the strength of the haze or the opacity of the snow written as a number in the code of the scene
- D-415 (projected, in part): the maker picks weather colours and draws the eleven landscapes without waiting.
- D-550 (the cycle's): one canvas, a common set of pictures and one for each kind.
- D-551 (projected, one paragraph the cycle's): the still picture is the kind's, showing its first map's layout.
  - *complies*: the sentence on the background of the card; on the first map of a kind, the still picture showing the same things in the same places as the scene; on a later map of the kind, the picture of the first
  - *violates*: the still picture of the forest on Zbocze; the still picture dimmed after a death; the sentence straight on the picture; the earlier scene of page elements kept as a spare
- D-552 (the cycle's): one of twelve stills stands until the pictures load.
  - *complies*: the first entry to the screen of a map run on a slow connection showing the still picture of the map's kind of place and then the scene, on „Las” no tree moving at the change; on „Las — jar II” the walls and the roots of the still picture changing place when the scene comes
  - *violates*: an empty place between the still picture and the first frame of the scene; a landscape that jumps to another place at the change on the first map of its kind, or to another size on any map
- Glossary, "rung" (the cycle's): a harder variant differs from its opener by numbers and the look of its scene alone.
- Changed invariant test: `tests/invariants/test_application_build_output.py` asks for all twelve still pictures.

## Minor findings

1. On „Las — jar" and „Las — jar III" the far walls take the sky's colour in the fog while the farther strip stays visible, so a pale piece of cliff floats (`landscape-ravine.ts`, `ravine1`, `ravine3`).
2. On „Zbocze — grań II" two of six stripes and the deeper rock still equal the sky in the blizzard (`landscape-ridge.ts`, `ridge2`).
3. "wall" has two meanings: the glossary's and a landscape's side wall (D-622, `scene-landscape.ts`, the layout tests, the skill `loop2-scene-art`).
4. Test titles still say the flames "light the snow" (`tests/view/scene-marks.test.mjs:217`, `tests/view/scene-stage-landscape.test.mjs:111`).
5. Weather standing at a stop is held by tests but named in no entry's `tests:` clause (D-322).
6. The movements and held things that main added (PR 257) were not looked at on a night map or at phone width (review of the merge).

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** every map shows the landscape of its kind of place, in its own layout, hour and weather; plan item `krajobrazy-map`, task document frozen at sha256 6b5dbb1eb7d9.
- **Process pin:** 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad, not moved.
- **Spec:** written for the shape of the layout data; reviewed, one revision.
- **Route:** planned slices; the requester asked to start on the drawings-page branch (62c32fa5) before it merged.
- **Plan:** 29 slices (26 at first, split when merges grew the files).
- **Choices:** see the questions table of the record.
- **Blocking findings left:** none.
- **Record:** [the record of the cycle](https://github.com/mariusznazar/loop2/tree/c13a4a160e002e4d31156a0297a4fe2b2cc86eea/docs/task-cycles/krajobrazy-map)
