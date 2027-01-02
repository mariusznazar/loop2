**State: ready** — the change is reviewed and measured; four points under *Fix or let through* wait for your answer, and none of them blocks the merge.

## What you will see

Wolves attack more often on four forest maps, so each of them is again harder than the map that opens it: "Las — wyręb" (1.8 % to 3 % a minute), "Las — wyręb II" (1.8 % to 2.7 %), "Las — wilczy trop" and "Las — wilczy trop II" (5 % to 17.2 %). The animals and the rules of combat are as before, and so are the quiet minutes after an attack. "Las — wataha" and "Las — wataha II" stay easier than the maps that open them, and the decision log now says so.

Nothing else changes in what you play. The balance instrument can now count the full measurement in groups of maps side by side.

The measurement of every map also covers project 7, on commit 0b3b7d76a of the main branch.

### Underneath

A stronger test program for the hut on the slope made the wreck map harder than the hut without changing either map. The full measurement agrees with the quick one on all 53 maps.

## For you to decide

### Needed from you

none

### Fix or let through

1. The new attack chances on the map cards were read as text in a desktop browser only; no one looked at them on a phone layout or at a screenshot. If the line wraps badly, a phone player sees it on the first visit to those cards. Checking in this request costs a browser session and a round of review; undoing it, nothing. Making a task of it leaves it unchecked until then; undoing it, nothing. Letting it through accepts the risk; undoing it, a small correction. I recommend letting it through, since only the digits of one line changed. Its weak point: nobody saw it. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand:
   1. Open the game on a phone and go to the list of maps.
   2. Open the card of "Las — wilczy trop".
   3. The line about attacks should read 17,2 % a minute with 40 minutes of quiet, on the screen without overflow.
2. "Las — wataha" went from 46.6 % to 98.8 % of map runs solved after the new combat, while the map that opens it stands at 90.8 %, and "Las — wataha II" solves 100 % against 98.8 %. You meet it as two maps that are a step back. Making them harder (the third way of the task) changes up to 11 maps you know, takes at most four rounds of about 40 minutes of measuring plus a review, and may still not suffice, since the next maps already stand close below; undoing it later costs the same again. Keeping the exception costs nothing now and undoing it costs that same work. I recommend keeping it. Its weak point: "Las — wataha" is no longer a step forward. Keep it, make a task of it, or have it done in this request? (Foundation entries, 4)
3. On "Zbocze — chata" the residents can be fed with soup alone almost as well as with two dishes (249 against 259 of 500 runs, with seven soups stored), although the map was meant to need two. This was so before the change (137 against 148). Making a task of it (fewer berries there, or rewording the decision) costs one task with a new measurement; undoing it, a later change of the same numbers. Leaving it costs nothing now, and the map stays easier to read wrongly. I recommend a task. Its weak point: two dishes are still the better way, so a player loses little. Make a task of it? (Findings outside the task's scope, 1)
4. The full measurement on GitHub is a long check: its longest group ran 2 hours 59 minutes, half of the six hours a run may last, and the maps keep growing; how many other runs went beside it was not counted. A task "loop2: speed up the full measurement on GitHub" could take it. It can run in parallel further: four groups ran side by side here, and the longest can be divided into smaller ones. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which. Items 5 to 8 were decided by the day's advisor, not confirmed by you.

5. The slow-hunger dish pemmican makes "Las — młodnik" (80 % against 56.4 %) and "Zbocze — hala" (96.4 % against 76.8 %) easier than the maps that open them, and nothing changes: who brings three or four portions passes them more easily. The one number change that ends it makes the wreck map impossible. Weak point: the opening maps were not played with pemmican.
6. Work at the camp raises nearly every skill 2 to 44 times faster than the fastest loop on a map, measured with material given without end, and nothing changes. Weak point: how much material a player really brings was measured for food alone.
7. At the camp, one mage's loop with a sword, shield and breastplate brings meat for 3.37 characters in the first day (the limit was three) but 1.18 over three days, because the gear wears out; lasting loops feed at most 2.75 and fresh berries alone 0.97. Nothing changes. Weak point: a player with spare swords repeats the first day.
8. With a backpack of 17 to 19 places "Zbocze" is solved on 98.4 % of runs against 90.8 % on the map that opens it, and nothing changes; you chose the eight steps of the backpack skill, and the later slopes stay harder. Weak point: 17 places need only two steps, so many players may get there.
9. "Las — wilczy trop" has more than three times the attacks it had, and it is harder than the map that opens it by a single run of 500 (29.6 % against 29.8 %), in the quick and the full measurement alike (on other runs, 31.4 % against 31.8 %). It is the smallest step that passes. Nothing further is done; had it failed in the full measurement, that difference would have become a task.
10. The decision on how much harder a map must be now excepts the two wolf-pack maps, and its example of a good map is now the second deeper forest, because the old example was a wolf pack.
11. The decision on which map numbers are requirements now lets the end of a project raise how often an older map is attacked when a change of rules took its difficulty, except on the two excepted maps, and its example of a breach says the same.
12. The tests that check the narrowed full measurement are new or carry new citations of the decision on it; one of them also serves the rule that a result is the same on any number of threads.

## Cost

About 7 hours of working time, of which about 6 hours 10 minutes was waiting for tools, mostly measurements on GitHub; about 86 million tokens, of which 79 million cached (Opus 44 million, Sonnet 40 million, Haiku 2 million). One round of review with a fix (two minor findings). Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, so that the commits stay: the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest sprawdzona recenzją i zmierzona; cztery punkty w „Poprawić czy przepuścić” czekają na Twoją odpowiedź i żaden nie blokuje scalenia.

## Co zobaczysz

Wilki napadają częściej na czterech mapach leśnych, więc każda z nich znów jest trudniejsza od mapy, która ją otwiera: „Las — wyręb” (1,8% → 3% na minutę), „Las — wyręb II” (1,8% → 2,7%), „Las — wilczy trop” i „Las — wilczy trop II” (5% → 17,2%). Zwierzęta, zasady walki i minuty spokoju po napaści są bez zmian. „Las — wataha” i „Las — wataha II” zostają łatwiejsze od map, które je otwierają, i dziennik decyzji to teraz mówi.

Poza tym w grze nic się nie zmienia. Przyrząd balansu umie teraz liczyć pełny pomiar w grupach map, obok siebie.

Pomiar wszystkich map obejmuje też projekt 7, na commicie 0b3b7d76a głównej gałęzi.

### Pod spodem

Lepszy program testowy dla chaty na zboczu sprawił, że mapa z wozem jest trudniejsza od chaty bez zmiany żadnej z nich. Pełny pomiar zgadza się z szybkim na wszystkich 53 mapach.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Nowe szanse napaści na kartach map odczytano tylko jako tekst w przeglądarce na komputerze; nikt nie obejrzał ich w układzie telefonu ani na zrzucie. Jeśli linia źle się zawinie, gracz z telefonem zobaczy to przy pierwszym wejściu na kartę. Sprawdzenie tutaj kosztuje sesję przeglądarki i rundę recenzji, cofnięcie nic. Zadanie na później zostawia to niesprawdzone, cofnięcie nic. Przepuszczenie przyjmuje ryzyko, cofnięcie to drobna poprawka. Rekomenduję przepuścić, bo zmieniły się tylko cyfry jednej linii. Słaby punkt: nikt tego nie widział. Sprawdzić tutaj, zrobić zadanie czy przepuścić?
   Sprawdzenie ręczne:
   1. Otwórz grę na telefonie i przejdź do listy map.
   2. Otwórz kartę „Las — wilczy trop”.
   3. Linia o napaściach powinna mówić 17,2% na minutę i 40 minut spokoju, bez wychodzenia poza ekran.
2. „Las — wataha” po nowej walce skoczyła z 46,6% do 98,8% przejść, a mapa, która ją otwiera, ma 90,8%; „Las — wataha II” 100% wobec 98,8%. Widzisz dwie mapy, które są krokiem wstecz. Utrudnienie ich (trzeci wariant z zadania) zmienia do 11 znanych Ci map, to najwyżej cztery rundy pomiaru po ok. 40 minut i recenzja, i może nie wystarczyć, bo kolejne mapy stoją tuż niżej; cofnięcie później kosztuje tyle samo. Zostawienie wyjątku dziś nic nie kosztuje, a odwrócenie kosztuje tę samą pracę. Rekomenduję zostawić. Słaby punkt: „Las — wataha” przestaje być krokiem naprzód. Zostawić, zrobić z tego zadanie czy zrobić tutaj?
3. Na „Zbocze — chata” samą zupą karmi się mieszkańców prawie tak dobrze jak dwiema potrawami (249 wobec 259 z 500, przy siedmiu zupach w zapasie), choć mapa miała wymagać dwóch. Było tak już przed zmianą (137 wobec 148). Zadanie (mniej jagód tam albo przepisanie decyzji) kosztuje jedno zadanie z nowym pomiarem, cofnięcie to ta sama zmiana liczb. Zostawienie dziś nic nie kosztuje, a mapa dalej uczy czegoś, co nie jest konieczne. Rekomenduję zadanie. Słaby punkt: dwie potrawy i tak są lepsze, więc gracz traci mało. Zrobić z tego zadanie?
4. Pełny pomiar na GitHubie to długie sprawdzenie: jego najdłuższa grupa trwała 2 godziny 59 minut, połowę z sześciu, jakie może trwać przebieg, a map przybywa; ile innych przebiegów szło obok, nie liczono. Mogłoby to wziąć zadanie „loop2: przyspieszyć pełny pomiar na GitHubie”. Dalej da się to zrównoleglić: tu cztery grupy szły obok siebie, a najdłuższą można podzielić na mniejsze. Zrobić z tego zadanie?

### Przyjmujesz scalając

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, powiedz który. Punkty 5–8 rozstrzygnął doradca dnia, niepotwierdzone przez Mariusza.

5. Pemikan (potrawa spowalniająca głód) sprawia, że „Las — młodnik” (80% wobec 56,4%) i „Zbocze — hala” (96,4% wobec 76,8%) są łatwiejsze od map, które je otwierają, i nic się nie zmienia: kto przyniesie trzy–cztery porcje, przejdzie je łatwiej. Jedyna zmiana jednej liczby, która to kończy, czyni mapę z wozem nie do przejścia. Słaby punkt: map otwierających nie grano z pemikanem.
6. Praca w obozie podnosi prawie każdą wprawę 2–44 razy szybciej niż najszybsza pętla na mapie, mierzone przy materiale dawanym bez końca, i nic się nie zmienia. Słaby punkt: ile materiału gracz naprawdę przynosi, zmierzono tylko dla jedzenia.
7. W obozie pętla jednego maga z mieczem, tarczą i napierśnikiem przynosi w pierwszą dobę mięso dla 3,37 postaci (próg to trzy), a w trzy doby 1,18, bo sprzęt się zużywa; trwałe pętle karmią najwyżej 2,75, a same świeże jagody 0,97. Nic się nie zmienia. Słaby punkt: gracz z zapasowymi mieczami powtórzy pierwszą dobę.
8. Z plecakiem na 17–19 miejsc „Zbocze” przechodzi się w 98,4% wobec 90,8% mapy, która je otwiera, i nic się nie zmienia; osiem stopni wprawy plecaka to Twój wybór, a dalsze zbocza zostają trudniejsze. Słaby punkt: 17 miejsc to tylko dwa stopnie, więc wielu graczy może tam dojść.
9. Na „Las — wilczy trop” napaści są ponad trzy razy częstsze niż były, a mapa jest trudniejsza od otwierającej o jedno przejście z 500 (29,6% wobec 29,8%), w szybkim i pełnym pomiarze tak samo (na innych przejściach 31,4% wobec 31,8%). To najmniejszy krok, który wystarcza. Nic dalej nie robimy; gdyby pełny pomiar wyszedł inaczej, rozjazd byłby nowym zadaniem.
10. Decyzja o tym, o ile mapa ma być trudniejsza, wyłącza teraz dwie mapy watah, a przykładem poprawnej mapy jest teraz drugi głębszy las, bo dawny przykład był watahą.
11. Decyzja o tym, które liczby mapy są wymaganiem, pozwala teraz na końcu projektu zwiększyć częstość napaści na starszej mapie, której zmiana zasad odebrała trudność, poza dwiema wyłączonymi, i tak samo mówi jej przykład naruszenia.
12. Testy zawężonego pełnego pomiaru są nowe albo mają nowe cytaty decyzji; jeden z nich pilnuje też reguły, że wynik jest ten sam przy każdej liczbie wątków.

## Koszt

Około 7 godzin pracy, z czego około 6 h 10 min czekania na narzędzia, głównie pomiary na GitHubie; około 86 mln tokenów, w tym 79 mln z pamięci podręcznej (Opus 44 mln, Sonnet 40 mln, Haiku 2 mln). Jedna runda recenzji z poprawką (dwie drobne uwagi). Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał stwierdzić, że są niepotrzebne; nic tu na nie nie czeka.

## Jak scalić

Commitem scalającym, żeby commity zostały: tylko wtedy przetrwa link do rejestru cyklu.

</details>

## Technical changes

- **Balance instrument.** A stock's candidates moved to `balance/stock-candidates.mjs` (0c71a964d). The cook's exception by name became the mark `ownMapsFeedNoOther` of the archetype, and `--full --maps` counts the named maps alone in full (b1f23b1d5).
- **Numbers of maps.** `chancePerMinute` of four forest maps (b2799b715); a better `slopeHutTwoDishes` program (0fd7dc1c5), with the expectation of `tests/balance/craftwork.test.mjs` following its gear.
- **Foundation and skill.** D-980, D-1030, D-449 (97df8773c), D-448 and the grouped measurement in both copies of `loop2-balance` (1b31c9e6f, bc6e438cc).
- **Fix of the review's minor findings.** Comments in the instrument and the forge map, and a test name (7be0d092c).
- **Return step.** D-980's verification, two comments of the maps' data and one line of the skill (782e0336c).
- Merges of main: 4836552c6 (project 7, save version 57) and 5ae5e411b (tests, build, local start).

## Checks

- **Final gate:** the CI run on the request's last head; its result is added below once it ends. Runs of all tests on earlier heads: https://github.com/mariusznazar/loop2/actions/runs/53225586284 (4836552c6), /53235843736 (5ae5e411b), /53254880730 (bc6e438cc), all success, longest part 12 min 20 s.
- **Measurements on GitHub** (all success): proof of the grouped full measurement, before /53167175755 and after /53171346767, equal above the fingerprint lines; quick /53171349958 and /53193668392; on the merged state quick /53225583388, full in four groups /53235819258, /53235821911, /53235824672, /53235827014, close pairs on other seeds /53235829611. Group 3 took 10671 s.
- **Long runs** (workflow `measure-progression.yml`, on the commit given; other runs beside them not counted): 53167175755 (3b3b8d345) 84 min; 53171346767 (b1f23b1d5) 25 min; 53171349958 (11d305b84) 99 min; 53193668392 (9a91efa79) 94 min; 53225583388 (4836552c6) 94 min; on 4836552c6 also 53235819258 16 min, 53235821911 45 min, 53235824672 179 min, 53235827014 71 min, 53235829611 90 min.
- **Close pairs** (margin under 20 map runs of 500, seeds 1-500 / 501-1000): Las — głębiej 14/7, wyręb 19/30, wyręb II 3/4, Pustkowie 17/18, legowisko 3/0, II 2/2, III 1/0, Zbocze — grań II 1/0, grań III 16/16, Zbocze III 18/15, wilczy trop 1/2, II 9/9, długi stok 11/24, jar 17/21, jar II 2/1, wataha III 6/5, trzy niedźwiedzie 15/19. Where the second figure is 0, the map is not harder on those seeds; seeds 1-500 decide. The limit of 20 fits: no pair's figures lie 20 or more apart.
- **Margins fallen by half or more** since the full measurement of 03cca193: Las — wataha 231 to −40 and wataha II 23 to −6 (excepted), wyręb 86 to 19, wyręb II 11 to 3, Pustkowie 38 to 17, legowisko 10 to 3, Pustkowie II 19 to 2, III 22 to 1, Zbocze — grań II 24 to 1, grań III 44 to 16, przełęcz II 71 to 32, wilczy trop 50 to 1, II 45 to 9, matecznik 233 to 98, jar 45 to 17, jar II 29 to 2, wataha III 35 to 6, Martwa strefa III 170 to 58. Falls from under 20 may be chance.
- **Other point 8 figures:** backpack heights 20-23 are information only; Zbocze and Zbocze III are then not harder, Zbocze II is.
- **Own-work checks:** each slice's report holds one; none found a gap that stayed. A probe of practice at the camp ran about 28 minutes, once.
- **Screens:** the walk read the four map cards as text on Windows in a desktop browser; no screenshot, no phone layout.
- **Directories of earlier tasks kept:** rekordy-i-wprawa (task/rekordy-i-wprawa, branch with no merge git can see), testy-karty-i-python (task/testy-karty-i-python, uncommitted changes), base (detached, a base copy named for no task).

## Foundation entries

- D-980 (row 1): a full measurement that names maps counts those alone in full and the rest as the quick one does.
- D-1030 (row 2): a full measurement may be counted in groups of maps on several machines, each giving its file.
- D-449 (row 3, the cycle's): the end of a project may correct how often an older map is attacked when a rules change took its difficulty, save on the maps D-448 excepts. The pair, word for word:
  - complies: the resources of a new map set by the change as its check needs them, with no decision or invariant naming them and no test expecting them; a test of the simulation that expects the numbers D-388 names for Las and Las — głębiej; a rung that makes the check of D-448 fail for an older map standing after it in the data, retuned at the end of its project, the numbers of that map left as they are
  - violates: a test or a decision that expects the share of a map's runs solved, or what its earning loop takes from the chest and puts into it, where no decision or invariant names that number; a new map whose number a decision or an invariant names changed with no change of that decision or invariant; a map that neither the project being closed nor a change outside a project since the previous full measurement added or changed, made harder or easier in its numbers only so that the check of D-438, D-448 or D-488 passes for it, save how often an older map is attacked where a change of the game's rules has taken its difficulty; a map removed from the game, or a line of rungs in it shortened, with no answer of the human
- D-448 (row 5, the cycle's for its example): Las — wataha and Las — wataha II are excepted from being harder than their openers.
  - complies: Las — głębiej II added as a row of the game maps' data, opened by Las — głębiej and differing from it by its numbers alone, measured with the character the mode `progression` builds for Las — głębiej, its best reference program solving a smaller share of its map runs than the best program of Las — głębiej does of theirs; a map whose solving condition brings in combat, with the next map after it opened by it
  - violates: a new map whose best reference program, measured with one character on both maps as the second paragraph gives, solves a share of its map runs not smaller than that of the map that opens it; a wall whose entry or whose solving is refused until the player holds the thing it asks for; a project closed with a map, other than the two excepted, that measures not harder than the map that opens it, with no change of this decision
- Row 4 went into the skill, not into an entry.
- Invariant tests: a new test in `tests/balance/quick-progression.test.mjs` cites `balance-instrument-threads`; it and `tests/balance/saved-progression.test.mjs` carry new `decision:` lines of D-980.

## Minor findings

none

## Findings outside the task's scope

1. Zbocze — chata: the soup alone is nearly enough, against D-1350 (soup alone 249 of 500 with seven stored against 259 with both dishes; 137 against 148 before the change). From the review of the whole change; `src/browser/sim/data/map-rows-cook.ts`.
2. The balance skill's paragraph on the cook gives 29 % against 68 % for Las — rozstaje; this measurement gives 38.4 % against 68.2 %. The verdict holds.
3. D-449's *Rejected* still turns down, as the general way, leaving a map with an exception in D-448, which D-448 now does for two maps; D-449's binding sentence excepts them.

## Course of the cycle

- **Task and sources:** loop2: balance at the end of project 6, a plan item of its plan; written 2027-01-01.
- **Process pin:** 05c7b272.
- **Spec:** none; no design choice was left open.
- **Route:** planned slices, since the work was an instrument change, a tuning loop and separate checks.
- **Plan:** five slices, in the record (plan.md).
- **Choices:** fifteen, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** link added once committed.
