**State: ready** — no item waits for your answer; merging accepts the items under *You accept by merging*.

## What you will see

The mage has two new spells of combat. „Żar” sets the creature on fire: it loses health at the start of each of its next turns. „Szron” slows it: it takes only every other turn while the frost holds, which without a bought branch means it loses one turn. Neither can be cast again while its effect lasts; „Zawierucha” can, and the new cast refreshes it. Each new spell has its own skill tree with three branches, its own icon and a credit. The bear's first attack reveals both spells.

The first attack of any creature now reveals the basic set of combat at once; each creature is still learned at its own first attack. The paragraph of a fight tells the burning and the slowing turn by turn and names the weapon of an ordinary blow. A weaker reduction of the next blow no longer replaces a stronger one that waits. The Dead Zone puts out both new trees.

A saved game of the earlier version is carried over; runs under way end, as at every change of version.

![A fight with burning and slowing](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-fight.png?raw=true)

![The pick of a rule's action with the two new spells](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-rule-pick.png?raw=true)

![The two new skill trees](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-trees.png?raw=true)

![The new trees on the phone](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-wiedza-phone.png?raw=true)

![The two new credits](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-credits.png?raw=true)

The scene shows nothing of burning or slowing, as the task decided.

### Underneath

A fight now keeps effects that last several turns, and the saved game records them and checks them on load.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. „Szron” is weak at first: without a bought branch it costs the mage a turn and takes one turn from the creature. It slows for 2 turns, not the 4 the task gave, because the balance measurement failed with 4: the map Las — wataha II was solved in 60.8 % of runs with the character from Las — wataha, more than Las — wataha itself (46.6 %). With 30 energy instead of 25 it was 57.4 %, with 2 turns 44 %; without the spell the program of the measurement that casts it solves 7.2 %. You accepted the direction (weaker than the alternative at first, able to give an edge once trained), as the day advisor passed it on. With equal points in every spell tree, the best casts against the bear lose less health with „Szron” than without it at every level from 1 to 5 points. Without bought branches it is now the best choice only against the bear.
2. The description of „Szron” in the game keeps the words of the task („przez kilka jego tur traci co drugą”). It fits the spell with a bought branch, not the unbought one.
3. On other seeds of the measurement (501–1500) Las — wataha II is not harder than its opener: 46.9 % against 46.5 %. The main branch without this change gives the same, so no number of this change moves it. The advisor noted it with the task of the craftsman's maps.
4. A new tree grows fast, and the measurement cannot see it, since it buys no branch of the new trees. After about 15–30 fights with the bear a mage can have three points in each of the two trees. Please play it and judge whether Pustkowie — legowisko becomes too easy.
5. Whoever goes from the forest to Pustkowie and on to the bear's den fights the bear first, harder than the wolf, and receives every action of combat at once. The measurement does not see this, since it plays with everything revealed. Please play that road and judge whether a player can find a way through it.
6. In the sentence about a condition of a creature's rule the thing is written with a capital, „Mam co najmniej 3 szt. Patyk”, as the task words it, while the neighbouring sentence writes it in lower case. No creature has such a rule today.
7. Two faults seen on screens while taking the screenshots are not fixed here: the close button of the credits window covers the end of a licence line, and at a pause for a discovery the text can still say the character is fighting. The advisor added them to the list of screen faults.
8. The cycle wrote or changed foundation entries beyond the rows you approved: two facts about the sources of the new icons, the counts of skills and branches (twenty and sixty-three), one reason that named the wolf where any creature now applies, the new number of „Szron”, and new pairs of examples in three decisions (Foundation entries).

## Cost

About eight and a half hours of work, 246 million tokens (234 million of them cached) up to the last review: the strongest model 44 million, the session's model 202 million. Review rounds: five slices on their own, the whole change, its fix, the return step with one fix, the merge of `main`, the merges of the crafting task, and the fix of the measurement with the merge of the orders mechanism. The table of stages is in the record of the cycle (RECORD_LINK).

## How to merge

Merge with a merge commit, so that the record of the cycle stays reachable by its commit. The day advisor merges it.

The foundation has waited for a review through 133 merges since the last one; the review is the skill `the-way-review-foundation`, started in a session in this repository, and the task „Przegląd fundamentu loop2” already stands in the backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowy** — nic nie czeka na twoją odpowiedź; scalając, przyjmujesz pozycje z części „Przyjmujesz scalając”.

## Co zobaczysz

Mag ma dwa nowe czary walki. „Żar” podpala stworzenie: traci ono zdrowie na początku każdej ze swoich najbliższych tur. „Szron” je spowalnia: póki szron trzyma, działa ono tylko co drugą turę, więc bez wykupionej gałęzi traci jedną turę. Żadnego z nich nie da się rzucić ponownie, póki trwa jego skutek; „Zawieruchę” można, a nowy rzut ją odświeża. Każdy nowy czar ma własne drzewo umiejętności z trzema gałęziami, własną ikonę i podpis autora. Oba czary odkrywa pierwsza napaść niedźwiedzia.

Pierwsza napaść dowolnego stworzenia odkrywa teraz od razu podstawowy zestaw walki; każde stworzenie dalej poznaje się przy jego pierwszej napaści. Akapit walki opowiada podpalenie i spowolnienie tura po turze i nazywa broń przy zwykłym ciosie. Słabsze osłabienie następnego ciosu nie zastępuje już silniejszego, które czeka. Martwa strefa gasi oba nowe drzewa.

Zapis gry z wcześniejszej wersji jest przenoszony; trwające wyprawy się kończą, jak przy każdej zmianie wersji.

![Walka z podpaleniem i spowolnieniem](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-fight.png?raw=true)

![Wybór czynności z dwoma nowymi czarami](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-rule-pick.png?raw=true)

![Dwa nowe drzewa umiejętności](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-trees.png?raw=true)

![Nowe drzewa na telefonie](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-wiedza-phone.png?raw=true)

![Dwa nowe podpisy autorów](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-credits.png?raw=true)

Scena nie pokazuje podpalenia ani spowolnienia, zgodnie z zadaniem.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić czy przepuścić

none

### Przyjmujesz scalając

Scalenie przyjmuje te pozycje; jeśli któraś ci nie pasuje, powiedz która.

1. „Szron” na początku jest słaby: bez wykupionej gałęzi kosztuje maga turę i zabiera przeciwnikowi jedną. Spowalnia na 2 tury, nie na 4 jak w zadaniu, bo przy 4 pomiar balansu nie przeszedł: mapę Las — wataha II postać z Lasu — watahy przechodziła w 60,8 % prób, częściej niż samą Las — watahę (46,6 %). Przy 30 energii zamiast 25 było 57,4 %, przy 2 turach 44 %; bez tego czaru program pomiaru, który go rzuca, ma 7,2 %. Ten kierunek przyjąłeś (na początku słabsze niż alternatywa, po podszkoleniu może dać przewagę), jak przekazał doradca dnia. Przy równych punktach w drzewach czarów najlepsze rzucanie przeciw niedźwiedziowi traci z „Szronem” mniej zdrowia niż bez niego na każdym poziomie od 1 do 5 punktów. Bez wykupionych gałęzi jest dziś najlepszym wyborem tylko przeciw niedźwiedziowi.
2. Opis „Szronu” w grze ma słowa z zadania („przez kilka jego tur traci co drugą”). Pasuje do czaru z wykupioną gałęzią, nie do niewykupionego.
3. Na innych ziarnach pomiaru (501–1500) Las — wataha II nie jest trudniejsza od mapy, która ją otwiera: 46,9 % wobec 46,5 %. Główna gałąź bez tej zmiany daje to samo, więc żadna liczba z tej zmiany tego nie ruszy. Doradca zapisał to przy zadaniu o mapach rzemieślnika.
4. Nowe drzewa rosną szybko, a pomiar tego nie widzi, bo nie kupuje ich gałęzi. Po około 15–30 walkach z niedźwiedziem mag może mieć po trzy punkty w obu drzewach. Zagraj i oceń, czy Pustkowie — legowisko nie robi się wtedy za łatwe.
5. Kto pójdzie z Lasu na Pustkowie i dalej na legowisko, pierwszą walkę stoczy z niedźwiedziem, trudniejszym od wilka, i dostanie wszystkie czynności walki naraz. Pomiar tego nie widzi, bo gra ze wszystkim odkrytym. Zagraj tę drogę i oceń, czy da się z tego wybrnąć.
6. W zdaniu o warunku reguły stworzenia nazwa rzeczy stoi wielką literą, „Mam co najmniej 3 szt. Patyk”, jak brzmi w zadaniu, a zdanie obok pisze ją małą. Dziś żadne stworzenie nie ma takiej reguły.
7. Dwie usterki ekranu zauważone przy zrzutach nie są tu poprawione: przycisk zamknięcia w oknie podziękowań zasłania koniec linii z licencją, a na pauzie po odkryciu napis potrafi dalej mówić, że postać walczy. Doradca dopisał je do listy usterek ekranów.
8. Cykl dopisał albo zmienił wpisy w dokumentach projektu poza wierszami, które zatwierdziłeś: dwa fakty o źródłach nowych ikon, liczby umiejętności i gałęzi (dwadzieścia i sześćdziesiąt trzy), jedno uzasadnienie, które nazywało wilka tam, gdzie dziś chodzi o dowolne stworzenie, nową liczbę „Szronu” i nowe pary przykładów w trzech decyzjach (Foundation entries).

## Koszt

Około ośmiu i pół godziny pracy, 246 milionów tokenów (234 miliony z pamięci podręcznej) do ostatniego przeglądu: mocniejszy model 44 miliony, model sesji 202 miliony. Przeglądy: pięć części osobno, cała zmiana, poprawka po niej, krok zamykający dokumenty z jedną poprawką, dołączenie głównej gałęzi, dołączenia wytwarzania oraz poprawka po pomiarze z dołączeniem mechanizmu zamówień. Tabela etapów jest w zapisie cyklu (RECORD_LINK).

## Jak scalić

Scalaj commitem scalającym, żeby zapis cyklu dało się otworzyć po jego commicie. Scala doradca dnia.

Dokumenty projektu czekają na przegląd od 133 scaleń; to skill `the-way-review-foundation` uruchamiany w sesji w tym repozytorium, a zadanie „Przegląd fundamentu loop2” stoi już w kolejce. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

The branch holds `main` up to 7abc3c23 (the crafting task and the orders mechanism).

- Effects over turns in combat (`combat.ts`, `combat-spells.ts`, `types.ts`), used first by „Zawierucha” with no change in play.
- The spells `ember` and `frost`, their trees, six branches, the refusal while an effect lasts, the Dead Zone.
- The discovery of the set of combat at the first attack of any creature, also for carried games.
- Saved game version 29 (`main` holds 28): the strict load reads the turns of effects; a game of version 27 or 28 is carried, with the ranks of the craftsman's trees.
- Three reference programs, two icons with their credits, the foundation entries.
- „Szron” slows for 2 turns (3f6e5392), the fix of the failed measurement.

## Checks

- Full `progression` at 4d842ba6 (8 threads): 29 of 29 maps meet every condition; the table of conditions is identical to the crafting task's, so no map became clearly easier or harder. The first run, at f693afa9, failed one map (item 1). Seeds 501–1500: item 3.
- Node tests at 3f6e5392: 6539 of 6539 pass; on the merge of `main` with version 29 (855f8ca8): 6658 of 6658.
- The merge of `main` had dropped two lines of `tests/sim/carried-fields.test.mjs`, so the check of the carried fields of older saved games compared nothing; CI found it through unused names, restored in 4b7ae3e8, and the file passes (5 of 5).
- Foundation check at 4d842ba6: 0 errors.
- Browser tests and mutation testing: not run locally. CI on the last head, 4b7ae3e8, is the final gate: `tests` passed in 11m30s (https://github.com/mariusznazar/loop2/actions/runs/51475831536/job/159076118919).
- Walks in the running game: the paragraph, the pick, the trees, the reveal and a reload after a fight with both effects, desktop and phone, by the executors, before the change of „Szron”.
- No identical `progression` runs were made for the two moves of code that must not change play; a probe of 13,500 fights and equal exported data stand in their place.

## Foundation entries

Marked `row <n>`, `projected` or `the cycle's`.

- D-580 — the offensive spells of the mage differ by what stays on the creature (`the cycle's`: projected entry, with a pair of examples the writer added).
- D-140 — effects over turns sit on the creature and count its turns (`row 1`).
- D-144 — the three spells of combat and the weaker reduction that no longer replaces a stronger one (`rows 1, 10`).
- D-582 — „Żar” burns 3 a turn for 4 turns and „Szron” slows for 2; neither is cast while its effect lasts, „Zawierucha” refreshes (`the cycle's`: split off D-144, which could not hold it).
- D-147 — what the paragraph of a fight says of the effects and of the weapon (`rows 4, 13`).
- D-440, D-444 — their reasons no longer say no one uses the instrumental of names (`the cycle's`).
- D-309 — a spell whose effect lasts shows „trwa walka” in a later turn (`row 3`).
- D-150 — „Żar” and „Szron” each grow their own tree among the mage's predispositions (`row 7`).
- D-495, D-496, D-497 — thresholds, tiers and the cheaper „Szron” (`row 8`).
- D-581 — what the other five new branches give and cost (`rows 8, 9`).
- D-143, D-128 — the first attack of any creature brings the set of combat (`rows 11, 12`).
- D-121 — the first attack of the bear brings the bear, „Żar” and „Szron” (`row 5`).
- D-548 — on carrying a game, any held creature proves an attack of any creature (`the cycle's`).
- D-290 — „Żar” and „Szron” stand after „Zawierucha” in the pick (`row 6`).
- D-379, D-479, D-495, D-199, D-416 — twenty character skills and sixty-three branches (`the cycle's`).
- D-145 — one reason now says „a creature” where it said the wolf (`the cycle's`).
- `game-icons-burning-embers-title`, `game-icons-frozen-orb-title` — the pages of the two new icons; `icon-credits` rests on them too (`the cycle's`).
- *Verification* of D-121, D-140, D-143, D-144, D-147, D-150, D-199, D-290, D-309, D-495, D-496, D-497, D-548, D-580, D-581, D-582 names the tests that now hold each part; the pairs kept cover what no test holds (`the cycle's` for the pairs written anew in D-548, D-580 and D-581; their words stand in the entries).
- Invariant tests changed: those of the saved game version and of its reader (versions 28 and 29), and the icon credits; no expectation was weakened without a source.

## Minor findings

- The test of two ranks of „Dłuższy szron” cannot tell 6 turns from 5; two other test files catch a wrong number.
- D-144, D-199 and D-581 hold two spaces where an example was cut out, and in D-199 a quotation is broken across two lines (`foundations/decisions.md`).
- D-199 names „each of the five spell trees” where seven stand.
- Some `decision:` lines of tests quote a neighbouring sentence rather than the one the case holds (`tests/sim/effect-branches.test.mjs`).
- `src/browser/sim/data/skills.ts` stands at 786 of the 800 lines allowed; the next tree starts with a split.
- Some long one-line paragraphs of D-140, D-143, D-147 and D-309 were left as they were.

## Findings outside the task's scope

- Saved games of versions 24 and 25 have no test case for each field of their own.

## Task sections

1. The calculation of the fights (health lost, nature energy spent, best program) stands as one table below; the second is missing (see under it).

Computed at 4b7ae3e8, with „Szron” slowing for 2 turns.

First table: creature × state × set of spells.

| Stworzenie | Stan | Zbiór | Strata zdrowia | Energia | Najlepszy program | Tury | Czynności |
|---|---|---|---|---|---|---|---|
| wilk | S0 | bez obu | 7 | 100 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 6 | gale 2, spark 4 |
| wilk | S0 | bez Żaru | 7 | 100 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 6 | gale 2, spark 4 |
| wilk | S0 | bez Szronu | 7 | 95 | Energia natury poniżej 26 → Iskra; Energia natury poniżej 71 → Żar; Zawsze → Zawierucha | 6 | gale 2, ember 1, spark 2 |
| wilk | S0 | cały zbiór | 7 | 95 | Energia natury poniżej 26 → Iskra; Energia natury poniżej 71 → Żar; Zawsze → Zawierucha | 6 | gale 2, ember 1, spark 2 |
| wilk | S1 | bez obu | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | bez Żaru | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | bez Szronu | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| wilk | S1 | cały zbiór | 7 | 50 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 3 | gale 1, spark 2 |
| lis | S0 | bez obu | 40 | 90 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 7 | gale 1, spark 6 |
| lis | S0 | bez Żaru | 40 | 90 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 7 | gale 1, spark 6 |
| lis | S0 | bez Szronu | 32 | 85 | Energia natury poniżej 56 → Iskra; Energia natury poniżej 86 → Zawierucha; Zawsze → Żar | 6 | ember 1, gale 1, spark 4 |
| lis | S0 | cały zbiór | 32 | 85 | Energia natury poniżej 56 → Iskra; Energia natury poniżej 86 → Zawierucha; Zawsze → Żar | 6 | ember 1, gale 1, spark 4 |
| lis | S1 | bez obu | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | bez Żaru | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | bez Szronu | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| lis | S1 | cały zbiór | 8 | 90 | Energia natury poniżej 31 → Iskra; Energia natury poniżej 61 → Zawierucha; Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 5 | gale 2, spark 3 |
| niedźwiedź | S0 | bez obu | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | bez Żaru | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | bez Szronu | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S0 | cały zbiór | — | — | żaden nie pokonuje | — | — |
| niedźwiedź | S1 | bez obu | 60 | 90 | Energia natury poniżej 71 → Iskra; Zawsze → Zawierucha | 7 | gale 1, spark 6 |
| niedźwiedź | S1 | bez Żaru | 48 | 90 | Zawsze → Szron; Zawsze → Iskra | 8 | frost 2, spark 6 |
| niedźwiedź | S1 | bez Szronu | 48 | 85 | Energia natury poniżej 56 → Iskra; Energia natury poniżej 86 → Zawierucha; Zawsze → Żar | 6 | ember 1, gale 1, spark 4 |
| niedźwiedź | S1 | cały zbiór | 36 | 100 | Energia natury poniżej 41 → Iskra; Energia natury poniżej 71 → Żar; Energia natury poniżej 61 → Szron; Zawsze → Zawierucha | 7 | gale 1, ember 1, frost 1, spark 4 |

Programów na parę: 5323740

The second table (creature × weapon × set of actions × branches) is not here: it had not finished computing on the new number when the request was merged, and the computation was stopped.

## Course of the cycle

- **Task and sources:** loop2 task „skutki w walce i czary”, task 7 of the project plan; frozen at the start of the cycle.
- **Process pin:** 49639a42, unchanged.
- **Spec:** none; the task settled the design.
- **Route:** planned slices, run in parallel where their files were disjoint.
- **Plan:** 16 slices, all made; the sixteenth is the full measurement, run twice.
- **Choices:** recorded in the cycle's record; after the first measurement, the day advisor's answers: „Szron” to 2 turns, at most two attempts, no third change.
- **Blocking findings left:** none.
- **Record:** RECORD_LINK
