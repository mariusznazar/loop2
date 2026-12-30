**State: ready** — no item waits for your answer; merging accepts the items listed below.

## What you will see

Nothing changes in the game. This request adds the code of the world of a journey, which the game does not call yet:

- Three lands, Las, Pustkowie and Martwa strefa, each with bounds for the temperature and for how often each resource lies on a tile, how many pieces and how fast one renews. A check holds every map of a land within its bounds.
- A world with no edges, made tile by tile from one number drawn for the journey: the same number gives the same tile at the same place, in any order of discovery. Lands lie in patches about 8 tiles wide, two neighbouring patches are never of one land, the camp is in Las, and the farther from the camp the harder the numbers, fully from the 40th tile.
- The way to the camp or to the nearest discovered tile holding a resource, and renewal of what was gathered.
- A saved form of the world, which keeps only the drawn number, the discovered places and what is missing from them.

The size of the saved form after a journey of 1800 minutes, the largest after any stop, against the limit of 16,384 bytes:

| Case | Bytes |
|---|---|
| Only discovering (worst case) | 11,643 |
| Discovering and gathering all that lies (worst case) | 10,244 |
| Typical journey | 495 |

### Underneath

The new code stands beside the map run and changes no file a map run loads, so maps play exactly as before. The version of the saved game is not raised.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The patches of lands are turned around the camp by an angle taken from the journey's number, so the lands lie elsewhere in every world. The day advisor decided this in your name, from your wish for a world surely new each time; you have not confirmed it. Without it there would be only two layouts of lands, and after a few journeys you would know where each land lies. The price: on a straight walk that turns back at the 26th tile, all three lands are seen by about 82 % of journeys instead of 84 % (the estimate before the work was about 85 %). Changing it costs little now; once journeys are in the game it would need a new version of the saved game.
2. The borders between patches are only slightly irregular: about one tile in ten belongs to another patch than it would with plain hexagons. A stronger irregularity would let two patches of one land touch.
3. The camp tile has its own temperature, drawn like that of any tile of Las near the camp, and nothing to gather.
4. New rules written into the foundation that you did not see in the task document: the patches are turned by an angle of the journey's number; the random numbers of the game may also come from a journey's number; the description of the game's simulation now names the world of a journey.
5. Three rules you did see in the project definition (what world a journey goes through, what a land is, what grows harder with distance) got an added pair of examples, one that complies and one that breaks them, for the parts no test checks. Later changes will be compared against these pairs, which stand word for word below.
6. The rule on where random numbers come from now also allows the number of a journey's world, and its test got one more case; no case was weakened. New tests also hold the sentences of the new rules.

## Cost

About 57 minutes of agent work so far, about 34 million tokens (31.5 million of them read from cache), on Claude Sonnet with Claude Opus for the two reviews of the whole change and the last review. One review of the whole change, one round of fixes to five small findings, one review of the closing step. The table of stages stands in the record.

Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic nie czeka na Twoją odpowiedź; scalenie przyjmuje punkty wymienione niżej.

## Co zobaczysz

W grze nic się nie zmienia. Ta prośba dodaje kod świata podróży, którego gra jeszcze nie woła:

- Trzy krainy, Las, Pustkowie i Martwa strefa, każda z granicami temperatury oraz tego, jak często zasób leży na kafelku, ile jest sztuk i jak szybko jedna się odnawia. Test pilnuje, żeby każda mapa krainy mieściła się w jej granicach.
- Świat bez krawędzi, powstający kafelek po kafelku z jednej liczby wylosowanej dla podróży: ta sama liczba daje w tym samym miejscu ten sam kafelek, w dowolnej kolejności odkrywania. Krainy leżą w płatach szerokich na około 8 kafelków, dwa sąsiednie płaty nigdy nie są tą samą krainą, obóz leży w Lesie, a im dalej od obozu, tym trudniejsze liczby, w pełni od 40. kafelka.
- Droga do obozu albo do najbliższego odkrytego kafelka z danym zasobem oraz odnawianie tego, co zebrano.
- Zapisywana postać świata, która trzyma tylko wylosowaną liczbę, odkryte miejsca i to, czego na nich brakuje.

Rozmiar tej postaci po podróży 1800 minut, największy po którymkolwiek postoju, wobec progu 16 384 bajtów:

| Przypadek | Bajty |
|---|---|
| Samo odkrywanie (najgorszy) | 11 643 |
| Odkrywanie ze zbieraniem wszystkiego, co leży (najgorszy) | 10 244 |
| Typowa podróż | 495 |

### Pod spodem

Nowy kod stoi obok przejścia mapy i nie zmienia żadnego pliku, który ono ładuje, więc mapy działają jak dotąd. Wersja zapisu gry nie została podniesiona.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

none

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

1. Płaty krain są obrócone wokół obozu o kąt wzięty z liczby podróży, więc w każdym świecie krainy leżą gdzie indziej. Rozstrzygnął to w Twoim imieniu doradca dnia, z Twojego życzenia świata na pewno nowego za każdym razem; tego nie potwierdziłeś. Bez tego byłyby tylko dwa układy krain i po kilku podróżach wiedziałbyś, gdzie co leży. Cena: przy marszu prosto z zawróceniem na 26. kafelku wszystkie trzy krainy widzi około 82% podróży zamiast 84% (szacunek przed pracą mówił o około 85%). Dziś zmiana kosztuje mało; gdy podróże wejdą do gry, będzie wymagała nowej wersji zapisu gry.
2. Granice płatów są tylko lekko nieregularne: mniej więcej co dziesiąty kafelek należy do innego płatu niż przy równych sześciokątach. Mocniejsze postrzępienie pozwoliłoby zetknąć się dwóm płatom tej samej krainy.
3. Kafelek obozu ma własną temperaturę, losowaną jak na innych kafelkach Lasu przy obozie, i nic do zebrania.
4. Nowe reguły zapisane w fundamencie, których nie widziałeś w dokumencie zadania: płaty są obracane o kąt z liczby podróży; liczby losowe gry mogą pochodzić także z liczby podróży; opis symulacji wymienia teraz świat podróży.
5. Trzy reguły, które widziałeś w definicji projektu (jaki świat przemierza podróż, czym jest kraina, co rośnie z odległością), dostały parę przykładów, jeden zgodny i jeden łamiący, dla części, których żaden test nie sprawdza. Późniejsze zmiany będą z nimi porównywane; przykłady stoją słowo w słowo niżej, po angielsku.
6. Reguła o źródłach liczb losowych dopuszcza teraz także liczbę świata podróży, a jej test dostał jeden przypadek więcej; żadnego nie osłabiono. Nowe testy trzymają też zdania nowych reguł.

## Koszt

Około 57 minut pracy agentów do tej pory, około 34 milionów tokenów (31,5 miliona z pamięci podręcznej), na Claude Sonnet, z Claude Opus do przeglądów. Jeden przegląd całej zmiany, jedna runda poprawek pięciu drobnych uwag, jeden przegląd kroku domykającego. Tabela etapów jest w zapisie przebiegu.

Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że nie są potrzebne; nic tutaj na nie nie czeka.

## Jak scalić

Zwykłym scaleniem z commitem scalającym, który zachowuje commity i link do zapisu przebiegu.

</details>

## Technical changes

The code is new and the game does not call it. By commit:

- `565999711`: the foundation entries D-1160 to D-1168, the invariant `journey-tiles`, the glossary terms `journey` and `land`, and the new sentence of `simulation-randomness`.
- `cc33c26f7`: the lands in `src/browser/sim/data/lands.ts`, the tile of a seed and place in `src/browser/sim/journey-tiles.ts`, the test of the maps of each land.
- `c94aa46cb`: the world's state, renewal and saved form in `journey-world.ts`, the way in `journey-paths.ts`, the size test.
- `e689b4e8f`: the lattice of the patches turned by an angle of the seed, drawn without sine or cosine so that every browser gives the same world.
- `5a16299ec`: the fix of the five Minor findings of the review of the whole change (tests of irregular borders, of ties and first steps of the way, of taking pieces, a longer worst-case walk in the size test, one constant for the camp's place).
- `a281621ef`: the return step: D-1169, the *Verification* of D-1160 to D-1168, the part map's sentence of `simulation`, `decision:` lines in the tests.

## Checks

The final gate is the CI run on the last head of this request. No full gate and no whole `tests/sim`, `tests/view` or `tests/quality` ran on this computer; the named test files of the change, the type check, the linters, the size rules, `foundation_check.py` and `check_instructions.py` passed locally. Mutation testing of the three new modules ran once at the review: the real gaps it found were fixed in `5a16299ec`.

- Own-work checks of the slices: touching patches are of different lands and Las lies within 3 steps (argued by construction and run on 400 seeds); the size bound of the saved form holds at its worst case.
- Working copies left: none.
- Directories of earlier tasks kept: `funkcje-w-programach` (branch `task/funkcje-w-programach`: uncommitted changes, commits not pushed, not merged); `testy-karty-i-python` (branch `task/testy-karty-i-python`: uncommitted changes); `base` (detached: a base copy named for no task, which goes only with the directory that holds it).
- CI run: not yet reported.
- Checks of the record: not yet run.

## Foundation entries

A new section of the decision log, `Journeys`: "The world of a journey, its lands and what its tiles hold."

- D-1160, the cycle's (a pair of examples was added): a journey's world is hexagonal, unbounded, made as the character goes, by foreseeable rules and changing chances.
  - complies: a journey's world of hexagonal tiles whose lands keep the same rules in every world
  - violates: a journey's world of square tiles, or a tile that takes a rule of its own, drawn at random
- D-1161, the cycle's (a pair of examples was added): a land bounds the numbers that journey tiles draw and its maps keep within; the lands are Las, Pustkowie and Martwa strefa.
  - complies: a resource's stock raised on a map of Las together with the bounds of Las in the lands' data
  - violates: a journey with numbers of Martwa strefa of its own beside the land's
- D-1162, the cycle's (a pair of examples was added): farther from the camp the numbers are drawn nearer the hard end, the land's rules unchanged.
  - complies: a tile of a land far from the camp and one near it suppressing the same skills
  - violates: a land that suppresses one more skill far from the camp than near it
- D-1163, row 1: touching patches are of different lands and the camp is in the middle of a patch of Las.
- D-1164, row 4: a map keeps within the bounds only in what it gives, and on a journey every resource renews.
- D-1165, row 5: a tile draws from a half of the bounds that moves with the distance, full hardness from the 40th tile, never outside the bounds.
- D-1166, row 6: distance is the fewest steps and a way also leads over unrevealed tiles.
- D-1167, row 7: nothing to gather lies on the camp tile.
- D-1168, row 8: the saved world holds the seed, the revealed tiles and the state of those alone that miss something.
- D-1169, the cycle's: the patches are turned around the camp by an angle of the seed, so the lands lie elsewhere from world to world.
- `journey-tiles`, row 9: one seed gives one tile at one place in any order of discovery.
- `simulation-randomness`, the cycle's: the seed of a journey's world joins the allowed sources of random numbers; its test `tests/sim/simulation-randomness.test.mjs` got the new sentence and one case more, none weakened.
- Glossary `land`, row 10, and `journey`, projected.
- Part map, `simulation`, the cycle's: its sentence names the world of a journey.
- Rows 2 and 3 of the task's settlements stand in the lands' data.
- Tests that now hold sentences of decisions by a `decision:` line: `tests/sim/journey-tiles.test.mjs`, `journey-world.test.mjs`, `journey-paths.test.mjs`, `land-bounds.test.mjs` (all new).

## Minor findings

1. The test of the turned patches would still pass with only 12 possible angles, so "many more than the six" is held loosely; the code draws from a continuous range. From the review of the return step, `foundations/decisions.md` D-1169 with `tests/sim/journey-tiles.test.mjs`: "one of many more than the six" is held loosely.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the world of a journey for project 7, made ahead; a task based on the settlements of the approved project definition (2026-12-30), task document of 2026-12-30.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, not moved.
- **Spec:** none: the task left no open design choice.
- **Route:** planned slices: data, generation, way, saved form, tests and the foundation entries are more than one agent holds.
- **Plan:** two slices (lands and tiles; world state, way and size), both fit; the plan is in the record.
- **Choices:** five of the plan and the turned lattice, in the questions table of the record; the smaller choices of the agents stand in their reports.
- **Blocking findings left:** none.
- **Record:** not yet linked.
