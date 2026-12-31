**State: ready** — one question below, whether to leave a gap in what the whole-change review read, waits for your answer; the rest is accepted by merging.

## What you will see

Nothing changes in the game. Two things change in how its tests run.

First, the test files are divided between GitHub's four machines by a number computed from each file's name, so a new test file no longer moves other files to another machine. The slowest machine took 15 minutes before; it takes about 11 minutes now. The machines still do not end together: the last measured run had them between 7 and 11 minutes, and GitHub's machines differ in speed from run to run.

Second, the large made-up saved games of today's version are now read once for each group of older versions that the game treats alike, instead of once for every older version.

Times of the four machines (part 1, part 2, part 3, part 4):

| When | Part 1 | Part 2 | Part 3 | Part 4 |
|---|---|---|---|---|
| Before (two runs) | 6:13 and 6:17 | 7:35 and 9:55 | 5:20 and 7:59 | 15:16 and 11:48 |
| After the new division alone | 8:35 | 6:33 | 10:44 | 9:02 |
| After both changes | 10:48 | 8:49 | 7:44 | 7:21 |

The tests of older saved games took together about 979 seconds before, 1045 seconds after the new division alone, and 612 seconds after both changes. These two runs show no shorter slowest machine from the second change alone (10:44 against 10:48): one run each cannot separate the change from the speed of the machines.

The game's reader of old saved games was broken on purpose in ten ways, and the tests run before and after the change. Every break the old tests caught is still caught, and the same field of the saved game is named: a field lost in all old versions, a field lost only below one version boundary, a field of the old versions alone lost, a field meant to be skipped that starts being read, a missing field that makes the reader crash, and each of the last two and a lost field in one version in the middle of a group. A new version boundary that no saved game shows was not caught before and is caught now. Two further forms of such a boundary, found by the review, are caught too.

No test was removed. The count went from 10684 to 10689: four new tests of the groups of versions and one of the division between machines.

### Underneath

One test guards the groups: it reads which version numbers the game's reader compares against and fails when a new one has no group.

## For you to decide

### Needed from you

none

### Fix or let through

1. The review of the whole change did not read everything it had picked out. It read 8 of the 96 product decisions it selected in full, and in part of the list it saw long texts cut short. If one of the unread decisions bears on this change, a contradiction with it would surface only when someone later relies on it; nobody who plays would notice. Having a fresh reviewer read the rest costs one more review, about a quarter of an hour, and undoing it costs nothing. Making a task of it costs a later session, and undoing it costs nothing. Letting it through costs nothing today; undoing a contradiction later costs a correction. I recommend letting it through, since the change touches only tests and two instructions for programmers, and no product code. Its weak point: the claim that the unread decisions do not matter rests on their headings. Read it in this request, make a task of it, or let it through? (Checks, 6)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The files are divided by a number computed from their names, not by a written list of the longest files. A list would have to be extended by hand with every new long file. The price: you cannot tell the division by looking at it, and a new long file can land on an already full machine.
3. The large saved games are read in the test file of the first version of each group, not in a separate file per group, so the author of a new version adds no second file. The price: the files of the two first versions take about 35 seconds each on GitHub, the others 2 to 7 seconds.
4. The reader of old saved games must now compare the version only with a number written out or a named number of its own; written another way, the test fails and says so. The other way, accepting any expression, would let a new version boundary pass unnoticed.
5. One existing test of the division between machines was rewritten: its three small files no longer spread over all four machines. It now uses thirty files and still checks that a failing test of either kind fails the run. The tests of old saved games now check through the changed shared code.

## Cost

About 1.5 hours of agent working time so far, most of it waiting for tests; 28.5 million tokens (Opus 17.9 million, Sonnet 10.7 million). One round of fixes after review. The table of stages is `stages.md` in the record.

## How to merge

Merge with a merge commit that keeps the commits, not by squash or rebase: the link to the record of this work survives only that way.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — czeka jedno pytanie poniżej (czy przepuścić lukę w tym, co przeczytał przegląd całej zmiany); resztę akceptujesz scaleniem.

## Co zobaczysz

W grze nic się nie zmienia. Zmieniają się dwie rzeczy w tym, jak chodzą jej testy.

Po pierwsze, pliki testów dzielą się na cztery maszyny GitHuba według liczby wyliczonej z nazwy pliku, więc nowy plik testów nie przesuwa już innych na inną maszynę. Najwolniejsza maszyna szła przedtem 15 minut, teraz około 11. Maszyny nadal nie kończą razem: w ostatnim zmierzonym przebiegu kończyły między 7. a 11. minutą, a szybkość maszyn GitHuba różni się między przebiegami.

Po drugie, duże sztuczne zapisy gry w dzisiejszej wersji są teraz czytane raz na grupę starych wersji traktowanych przez grę tak samo, a nie raz przy każdej starej wersji.

Czasy czterech maszyn (część 1, 2, 3, 4):

| Kiedy | Część 1 | Część 2 | Część 3 | Część 4 |
|---|---|---|---|---|
| Przed (dwa przebiegi) | 6:13 i 6:17 | 7:35 i 9:55 | 5:20 i 7:59 | 15:16 i 11:48 |
| Po samym nowym podziale | 8:35 | 6:33 | 10:44 | 9:02 |
| Po obu zmianach | 10:48 | 8:49 | 7:44 | 7:21 |

Testy starych zapisów trwały razem ok. 979 sekund przedtem, 1045 po samym nowym podziale i 612 po obu zmianach. Te dwa przebiegi nie pokazują skrócenia najwolniejszej maszyny dzięki samej drugiej zmianie (10:44 wobec 10:48): po jednym przebiegu nie da się oddzielić zmiany od szybkości maszyn.

Czytnik starych zapisów zepsułem celowo na dziesięć sposobów i uruchomiłem testy sprzed zmiany i po niej. Każde zepsucie, które wykrywały stare testy, jest dalej wykrywane, z nazwą tego samego pola zapisu: pole zgubione we wszystkich starych wersjach, pole zgubione tylko poniżej jednego progu wersji, zgubione pole samych starych wersji, pole, które miało być pomijane, a zaczyna być czytane, brak pola, od którego czytnik się wywraca, oraz te dwa ostatnie i zgubione pole w jednej wersji ze środka grupy. Nowego progu wersji, którego nie pokazuje żaden zapis, stare testy nie wykrywały, a nowe wykrywają. Dwie kolejne postaci takiego progu, znalezione w przeglądzie, też są wykrywane.

Żaden test nie ubył. Liczba wzrosła z 10684 do 10689: cztery nowe testy grup wersji i jeden podziału na maszyny.

### Pod spodem

Grup pilnuje test: odczytuje, z jakimi numerami wersji porównuje czytnik, i pada, gdy nowy numer nie ma swojej grupy.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić albo przepuścić

1. Przegląd całej zmiany nie przeczytał wszystkiego, co sam wybrał. Z 96 wybranych decyzji produktu przeczytał w całości 8, a w części listy długie teksty widział ucięte. Jeśli któraś nieprzeczytana decyzja dotyczy tej zmiany, sprzeczność wyjdzie dopiero, gdy ktoś później się na niej oprze; gracz niczego nie zauważy. Doczytanie przez świeżego recenzenta to jeszcze jeden przegląd, około kwadransa, a cofnięcie nic nie kosztuje. Zadanie na później kosztuje osobną sesję, a cofnięcie nic. Przepuszczenie dziś nie kosztuje nic; naprawa sprzeczności później to osobna poprawka. Polecam przepuścić, bo zmiana dotyka tylko testów i dwóch instrukcji dla programistów, bez kodu produktu. Słaby punkt: twierdzenie, że nieprzeczytane decyzje nie mają znaczenia, opiera się na ich nagłówkach. Doczytać w tej prośbie, zrobić z tego zadanie czy przepuścić? (Checks, 6)

### Akceptujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś ci nie pasuje, powiedz który.

2. Pliki dzieli liczba wyliczona z ich nazw, a nie spisana lista najdłuższych. Listę trzeba by ręcznie uzupełniać przy każdym nowym długim pliku. Cena: podziału nie widać na oko, a nowy długi plik może trafić na już pełną maszynę.
3. Duże zapisy są czytane w pliku testów pierwszej wersji każdej grupy, a nie w osobnym pliku na grupę, więc autor nowej wersji nie dodaje drugiego pliku. Cena: pliki dwóch pierwszych wersji trwają na GitHubie po ok. 35 sekund, pozostałe od 2 do 7 sekund.
4. Czytnik starych zapisów musi teraz porównywać wersję tylko z liczbą wpisaną wprost albo z własną nazwaną liczbą; zapisane inaczej wywraca test, który to mówi. Przyjmowanie dowolnego wyrażenia przepuściłoby nowy próg niezauważony.
5. Jeden istniejący test podziału na maszyny napisany na nowo: jego trzy małe pliki nie rozkładały się już na wszystkie cztery maszyny. Teraz ma ich trzydzieści i dalej sprawdza, że nieudany test każdego rodzaju wywraca przebieg. Testy starych zapisów sprawdzają teraz przez zmieniony wspólny kod.

## Koszt

Ok. 1,5 godziny pracy agentów do tej chwili, z czego większość to czekanie na testy; 28,5 miliona tokenów (Opus 17,9 miliona, Sonnet 10,7 miliona). Jedna runda poprawek po przeglądzie. Tabela etapów: zapis pracy, plik `stages.md`.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, nie przez squash ani rebase: tylko wtedy przetrwa link do zapisu tej pracy.

</details>

## Technical changes

- **The division** (commit 188f69fa9): `scripts/test.py` deals each Node test file to one of 40 shares by the CRC-32 of its name and `PARTS` deals the shares to the four parts by the measured time; `tests/quality/test_gate_parts.py` holds that a new file moves no other.
- **Full documents once a group** (commit 2ee776727): `checkFieldsOfVersion` in `tests/sim/carried-fields-fixture.mjs` carries the full documents in the file of the first checked version of a group (26 and 27); `GROUPS_FROM` holds the groups; the new `tests/sim/carried-version-groups.test.mjs` compares them with the versions `carried-save.ts` compares `version` with and shows each group read alike. `guidelines/testing.md` and `guidelines/coding-saved-game.md` say so.
- **The fix of the review's Minor findings** (commit b4b324df0): computed, imported and twice-read thresholds now fail the search; the comment on `PARTS` and one sentence of the testing guidelines are corrected.
- **Return step** (commit 4861e5fda): one phrase of `guidelines/coding-saved-game.md`.
- **Merge of main** (commit 1161572fc): pull request 321, no conflict.
- `src/` is unchanged by this change.

**Deliberate breaks of the reader**, on the tests before and after (`fields` files are `tests/sim/carried-fields-<version>.test.mjs`):

| Break | Before, fails naming | After, fails naming |
|---|---|---|
| `pace` lost in every older version | 26, 27, 38, 46: `game.pace` | 26, 27: `game.pace` |
| `pace` lost below version 27 | 26: `game.pace` | 26: `game.pace` |
| `pace` lost below 35, a new threshold | 26, 33: `game.pace` | 26, 27 and the groups: `game.pace` |
| `lastUsedPrograms` lost | 26, 33: `game.lastUsedPrograms` and `.*` | 26, 27: the same two names |
| skipped `lastSeed` read in every older version | 26, 27, 38: `game.lastSeed` | the same |
| throws without `hints`, every older version | 26, 27, 38: `game.hints` | the same |
| `pace` lost in version 33 alone | 33: `game.pace` | the groups: `game.pace` |
| `lastSeed` read in version 33 alone | 33: `game.lastSeed` | 33 and the groups: `game.lastSeed` |
| throws without `hints` in version 33 alone | 33: `game.hints` | 33 and the groups: `game.hints` |
| new threshold 40 that no document shows | not caught | the groups: 40 missing |

## Checks

1. Final gate: the CI run on the last head of this request. Not run yet.
2. CI ordered by hand: run 52953872049 on 188f69fa9 (the division alone), success, 10685 tests; run 52953875675 on 2ee776727, success, 10689 tests. Before: runs 52907006280 and 52909186218.
3. Not run on this computer: the full gate, by the task's limits. The `carried-sweep` files are unchanged.
4. Own-work check: the requirement most likely unmet was "a new threshold without a new group fails a test" for a threshold no document shows; it is caught.
5. No walk through the running game: nothing a user sees changes. No user-interface state changes.
6. Unread material: the whole-change review read 8 of the 96 decisions of its index whole and saw long sentences cut in part of it.
7. The checks on the record and the description are filled in with the record's link.
8. Directories of earlier tasks that still stand: `nowe-mapy-maga` (`task/nowe-mapy-maga`: uncommitted changes; not merged), `porzadek-po-walce` (`task/porzadek-po-walce`: not merged at the start), `testy-karty-i-python` (`task/testy-karty-i-python`: uncommitted changes), `base` (detached: a base copy that goes with the directory that holds it).

## Foundation entries

none

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** shorten the tests of old saved games by an even division and by reading the full documents once a group; independent task, dated 2026-12-31.
- **Process pin:** 05c7b272.
- **Spec:** none: how to divide and how to find the boundaries are choices of how to make what the task settles.
- **Route:** one author on the strongest class, since the change needs a design that keeps every detection.
- **Plan:** none
- **Choices:** none beyond those above.
- **Blocking findings left:** none
- **Record:** written after this description
