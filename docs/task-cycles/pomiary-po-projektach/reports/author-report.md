# Report of the author: pomiary-po-projektach

**Status:** `done with concerns`. Two questions go to the human in the request; nothing of the work waits for their answers.

## Commits and files

- `476b622a2` on `task/pomiary-po-projektach`, base `060e67a25`; not pushed.
- `dbb3fed6e`, the fix of the findings of the review of the whole change (`fix-report.md`); not pushed.
- `tests/sim/new-account-first-pass.test.mjs` +13 −7
- `foundations/decisions.md` +24 −47
- `foundations/invariants.md` +1 −1
- Nothing in `src/` changed. Scripts and raw outputs lie in `scripts/` of this record, not on the branch, with no absolute path.

## Results in short

1. First pass: the new account 289 of 300, the account with everything discovered 290. 289 is the accepted number, so it stays.
2. Save: the threshold of 6 loops and the seventh character in the largest journey is met on none of the four maps.
3. Catch-up, measured twice, since the computer was up to twice as slow in the first set: both sets exceed 5 s on „Las — głębiej” with all 12 characters in loops, those that never die and those that can. The first set alone exceeds it in three more.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | the built copy all measurements ran on; `src/` as at `060e67a25` |
| `node --test tests/sim/new-account-first-pass.test.mjs`, with the density of sticks on Skraj lasu broken on trial in the built file (1 to 0.5) | 1 | the failing run of the test of the invariant: "the new account solved 142 of 300 seeds, fewer than the 289 accepted"; the built file restored, then built anew |
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | 0 | 3 pass; prints "solved of 300 seeds: the new account 289, the account with everything discovered 290" |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npx prettier --check tests/sim/new-account-first-pass.test.mjs` | 0 | clean |
| `git diff --check 060e67a25 HEAD` | 0 | clean |

Scripts of the measurements, run from the root of the worktree; the paths are those of `scripts/` in this record:

| Command | Exit code | Result |
|---|---|---|
| `node best-programs.mjs . <4 files of the full measurement>` | 0 | `best-programs.json`; a second run gave the same bytes |
| `node characters.mjs . best-programs.json characters.json 8` | not recorded | ended with its closing line "37 programs, 53 maps, 0 differ, 2721 s" and wrote `characters.json`; not run again because of its length |
| `node save-size.mjs . characters.json` | 0 | `save-size.txt`; a second run gave the same bytes |
| `node first-pass-why.mjs .` | 0 | `first-pass-why.txt`; a second run gave the same bytes |
| `python -B run-away.py . <directory of the running heavy commands>`, through the queue | 0 | `away.txt` |
| `node measure-280.mjs <copy> <map> <program> endless`, 8 runs through the queue | not recorded | `control-280.txt`, each run with its line of results |
| `node --cpu-prof measure-away.mjs …` and `node profile-parts.mjs <profile>`, 5 pairs through the queue | not recorded | `profile.txt`, each pair with its results |

Not run here, by the rules of the computer: the whole suite, `tests/quality`, the product gate. CI has not run, since nothing is pushed.

Longer than 15 minutes: the quick measurement of every map narrowed to the best programs (`characters.mjs`), 2721 s. It ran on 8 threads and used about 8 cores (7 982 s of processor time in 17 minutes). It has a switch for the number of threads, the last argument. It was needed for the practice of the best program on each map, without which the largest loop could not be chosen.

Own-work check: the diff read whole; each number in the decisions compared with the raw output; no `D-404` left but its withdrawn row.

Walk through the product: none, as no behaviour a player sees changes.

## Entries written

- D-404 withdrawn — row 1 of the task's settlements. EN: the number of seeds the first pass of a new account must solve is held by the test and the invariant, with no successor decision. PL: liczbę przejść nowego konta na „Skraj lasu” trzymają test i niezmiennik, a decyzja D-404 jest wycofana bez następcy.
- Invariant `new-account-first-pass`, *Derives from* — named by the task. EN: it now rests on D-121 and D-397. PL: niezmiennik opiera się na D-121 i na D-397, według której porażka na pierwszej mapie ma znaczyć błąd programu.
- D-397, *Verification* — the cycle's. EN: it names the invariant `new-account-first-pass`, which now derives from it. PL: wymienia niezmiennik `new-account-first-pass`, bo ten teraz z niej wynika.
- D-207, *Rejected* — named by the task. EN: 16 saves of a manual run on Las weigh about 14.6 KB each, 234 KB together. PL: 16 zapisów ręcznego przejścia Lasu waży po ok. 14,6 KB, razem ok. 234 KB.
- D-208, *Rationale* — named by the task. EN: new sizes of the headquarters and of a loop, and new numbers of loops that fit, on four maps and two accounts. PL: nowe rozmiary siedziby i pętli oraz nowe liczby mieszczących się pętli na czterech mapach i dwóch kontach.
- D-239, *Rationale* — named by the task. EN: a never-dying loop catches up a week in 0.13–0.17 s on Las and 0.13–0.41 s on „Las — głębiej”. PL: nieginąca pętla nadrabia tydzień w 0,13–0,17 s na Lesie i 0,13–0,41 s na „Las — głębiej”.
- D-247, *Rationale* — named by the task. EN: new times of four layouts, each measured twice, with the limit of 5 s exceeded both times on „Las — głębiej” with all characters in loops. PL: nowe czasy czterech układów, każdy mierzony dwa razy; limit 5 s jest za każdym razem przekroczony na „Las — głębiej”, gdy wszystkie postacie są w pętlach.

The test of the invariant `new-account-first-pass` was changed: it prints both results; its assertion and its number are as before.

No binding sentence of D-207, D-208, D-239 or D-247 changed. No number of D-1665…D-1669 was used. No answer is recorded as the approval of a person.

## Choices made

- „One stack of every thing”: the game has no stacks, so the chest holds one piece of each of the 46 things (54 of its 60 places). Rejected: larger counts, which the chest cannot hold; each more digit of a count costs one byte.
- Of an even number of runs the median is the upper of the two in the middle. Rejected: the mean, which is no real loop that could be put in a save.
- A save with N loops holds N copies of the median loop, each of its own character. Rejected: N different seeds; the result would depend on which ones.
- „Zbocze — kuźnia pod granią” on the comparison account: no new character lives to minute 300, so the count uses the loop of the advanced account, and D-208 says so.
- The character at camp work is a craftsman with four rules and supplies that never end, as in the earlier measurement of the camp; the chest is made larger for that, since no real one feeds 30 days. Cost: it is a model, not a state a player can have.
- The timing of `forestDeep`, half and half, was repeated, since a heavy command started beside the first try (9.3 s); the repeat (6.8 s) counts.
- A control not asked for: the script of PR #280 on its own commit. Without it the slower times would all look like the code's.

## Reaches beyond the handoff

D-121, D-398; the skill `loop2-balance`; `balance/` and `src/browser/sim/` read only; the records of the cycles of PR #280, #284 and of `czekaj-na-komplet` in git history; the saved full measurement of `4836552c`, which holds for the base, since `git diff 4836552c 060e67a25 -- src balance` shows comments only and the quick measurement gave the same best program and share on all 53 maps.

## Working copies

`.runs/author/old`, a worktree at `8a481df6` for the control, and `.runs/author/`: both removed, `git worktree prune` run.

**Other places that state what changed:** none found beyond the entries above; searched for `D-404`, the old figures, "week of absence", "12 characters", "earning loops fit" and "300 seeds" across the tracked files.

**Unread material:** none. The end of `guidelines/coding.md` (lines 420–511) and the six longest lines of `guidelines/testing.md` (67, 250, 257, 307, 566 and 568), which may have been cut in the first display, were read only after the commit, at the repair of this report; nothing in them asks for a change of the committed work.

**Searches not found or unclear:**

- The task asks for a chest with „one stack of every thing”, but the game has no stacks: no limit or unit of a stack was found in the data or the code. One piece of each thing was taken.
- Why the computer ran the old code 1.4–1.7 times slower than at PR #280 during the first set, and not during the second, was looked for and not found: the power was from the mains, the power scheme was high performance and no heavy command ran beside.

## Concerns

- The main checkout has `.the-way` at `05c7b272`, not the pinned `bbcd3b94`. This worktree stands on the pinned commit. I changed nothing there.
- The rule of 5 GB of free memory was not checked before every single run. What was seen: 19.5 GB free before the work and about 14 GB during the profiles.
- The timings depend on the state of the computer: the second set took about half to two thirds of the time of the first. D-247 gives both.

## Questions to the human

1. Czy odchudzić zapis pętli i konta? (the threshold is not met on any map) Recommended: yes, as a task of its own.
2. Czy założyć zadanie na przyspieszenie nadrabiania nieobecności? (limit 5 s exceeded) Recommended: yes, as a task of its own.

## Ready text for the request's description (Polish)

### Co się zmienia

Test pierwszego przejścia „Skraju lasu” wypisuje teraz przy każdym uruchomieniu wynik obu kont: nowego i tego, które wszystko odkryło. Decyzja D-404, która trzymała tę liczbę, jest wycofana bez następcy; liczbę trzymają test i niezmiennik `new-account-first-pass`. Decyzje D-207, D-208, D-239 i D-247 dostają nowe pomiary. Kod gry, limit zapisu i limit czasu się nie zmieniają.

Wszystkie pomiary: kod z commita `060e67a25`, 2 stycznia 2027, komputer z procesorem Intel Core i7-12700H, Windows 11, Node v24.17.0, zasilanie z sieci. Skrypty i surowe wyniki leżą w zapisie cyklu zadania, nie na `main`. W poleceniach `.` to główny katalog zbudowanej kopii gry.

### 1. Pierwsze przejście „Skraju lasu”

Polecenie: `npm test -- tests/sim/new-account-first-pass.test.mjs`.

| Konto | Rozwiązane z 300 ziaren |
|---|---|
| nowe, nic nieodkryte | 289 |
| wszystko odkryte | 290 |

W teście zostaje 289. Program pyta o „Sytość”, a nowe konto odkrywa ten warunek dopiero z pierwszą zebraną jagodą. Przez to traci dwa ziarna; z tym warunkiem znanym od początku rozwiązuje oba. Jedno inne ziarno rozwiązuje tylko nowe konto (`node first-pass-why.mjs .`).

### 2. Rozmiar zapisu

Limit to 65 536 bajtów. Próg z zadania, czyli 6 pętli i siódma postać w największej podróży na zaawansowanym koncie, **nie jest spełniony na żadnej z czterech map**.

| Mapa | Siedziba z 7 postaciami | Jedna pętla (przejść, które dożyły 300. minuty) | Mieści się pętli bez podróży | Mieści się pętli z największą podróżą | 6 pętli i podróż |
|---|---|---|---|---|---|
| Las | 21 862 B | 6 072 B (96) | 7 | 4 | 72 760 B |
| Las — głębiej | 22 540 B | 10 292 B (98) | 4 | 2 | 98 758 B |
| Zbocze | 22 659 B | 7 520 B (100) | 5 | 3 | 82 245 B |
| Zbocze — kuźnia pod granią | 29 691 B | 15 436 B (78) | 2 | 1 | 136 773 B |

Czwarta mapa ma największy zapis jednej pętli z map, na których choć jedno przejście trwało w 300. minucie (51 z 53; na „Pustkowiu” i na mapie „Pustkowie — legowisko” najlepszy program kończy wcześniej).

Konto porównawcze, jak w poprzednim pomiarze: wszystko odkryte, tylu nowych postaci, ile trzeba, pusta skrzynia i pusty ekwipunek.

| Mapa | Siedziba z 1 postacią | Jedna pętla (przejść, które dożyły) | Pętli bez podróży | Pętli z największą podróżą |
|---|---|---|---|---|
| Las | 5 805 B | 6 029 B (94) | 8 | 6 |
| Las — głębiej | 6 509 B | 10 260 B (52) | 5 | 3 |
| Zbocze | 6 462 B | 7 492 B (99) | 6 | 5 |
| Zbocze — kuźnia pod granią | 11 225 B | brak: żadne przejście nie dożyło | 3 (z pętlą konta zaawansowanego) | 2 (z tą samą pętlą) |

Co zajmuje najwięcej miejsca:

- w jednej pętli: na „Las — głębiej” zapis ostatniej walki (2,6 KB), pola mapy (2,5 KB), kopia programu (2,4 KB) i postać (1,7 KB); na Lesie kopia programu, postać i pola mapy (po 1,6–1,8 KB); w kuźni kopia programu (7,2 KB);
- w całym koncie z 6 pętlami i podróżą na „Las — głębiej”: pętle 61,8 KB, drużyna 15,3 KB (prawie 2 KB na postać, z tego 0,8 KB to lista ukończonych map), podróż 14,4 KB, programy 2,5 KB, wiedza gracza o grze 2,0 KB, obóz 1,5 KB.

Ile postaci może mieć gracz: kod nie ogranicza ich liczby. Ogranicza ją tylko zapis: bez pętli i podróży mieści się 27 postaci zaawansowanego konta albo 51 nowych.

Zapis ręcznego przejścia Lasu z jedną nową postacią w 300. minucie: mediana 14 595 B (94 przejścia), 16 takich zapisów to 233 520 B.

Warunki: bajty UTF-8 całego zapisu wysyłanego przez grę; ziarna 1–100; mediana przejść, które dożyły 300. minuty; najlepszy program wzorcowy mapy, wspólny dla wszystkich pętli; brak ręcznego przejścia i pusty raport z nieobecności; w skrzyni po jednej sztuce każdej z 46 rzeczy, bo gra nie ma stosów; podróż 1800 minut, największa z testu `journey-size` (14 348 B). Każdą liczbę pętli policzono na całym złożonym zapisie, także z podróżą, i każdy taki zapis gra wczytuje.

Najlepsze programy pochodzą z pełnego pomiaru równowagi (`node balance/cli.mjs progression --full`, cztery części) na commicie `4836552c`, z plików `progression-4836552c-1.txt` do `progression-4836552c-4.txt`. Obowiązują też dla `060e67a25`: kod gry i przyrządu różni się między tymi commitami tylko komentarzami, a `characters.mjs` policzył te programy na `060e67a25` i dostał te same najlepsze programy i te same udziały na wszystkich 53 mapach.

Polecenia: `node best-programs.mjs . progression-4836552c-1.txt progression-4836552c-2.txt progression-4836552c-3.txt progression-4836552c-4.txt`, `node characters.mjs . best-programs.json characters.json 8`, `node save-size.mjs . characters.json`.

### 3. Nadrabianie nieobecności

12 postaci, 30 dni, mediana z 5 powtórzeń. Limit to 5 s. Zmierzyłem wszystko dwa razy tego samego dnia, bo za pierwszym razem komputer liczył ten sam kod nawet około dwa razy wolniej. W tabeli stoi „pierwszy pomiar / drugi pomiar”; pogrubione są czasy ponad limit.

| Układ | Las | Las — głębiej |
|---|---|---|
| wszystkie w pętlach, które na nic nie czekają i nie giną | **9,4 s** / 4,6 s | **12,9 s** / **6,8 s** |
| wszystkie przy pracy w obozie, której nic nie przerywa | 2,8 s / 1,7 s | 2,7 s / 1,6 s |
| sześć w takich pętlach, sześć przy takiej pracy | **5,2 s** / 2,9 s | **6,8 s** / 3,4 s |
| wszystkie w pętlach, które mogą zginąć (3 wskrzeszenia) | 2,8 s / 1,9 s (do końca działały 3 z 12) | **9,7 s** / **5,4 s** (do końca działało 8 z 12) |

Za każdym razem limit przekraczają więc dwa układy, oba na „Las — głębiej”, gdy wszystkie postacie są w pętlach. Na Lesie w pętlach, które nie giną, oraz w układzie pół na pół limit przekroczył tylko pierwszy pomiar.

Dwa zastrzeżenia do tabeli:

- Praca w obozie nie zależy od mapy, więc wyniki obu kolumn tego wiersza to pomiary tego samego.
- W układzie pół na pół zapasy w skrzyni nie kończą się także dla pętli. Na „Las — głębiej” program bierze ze skrzyni patyki i jagody, więc te pętle zawsze wyruszają z kompletem i kończą mniej wypraw: 74 na pętlę, a w układzie samych pętli, gdzie skrzynia na początku jest pusta, 158. Te dwa wiersze różnią się więc nie tylko liczbą pętli. Na Lesie program niczego nie bierze i tej różnicy nie ma.

Jedna postać w pętli, która nie ginie (pierwszy pomiar / drugi pomiar):

| Nieobecność | Las: razem | Las: jedna minuta | Las — głębiej: razem | Las — głębiej: jedna minuta |
|---|---|---|---|---|
| 8 godzin | 12 / 10 ms | 0,025 / 0,020 ms | 24 / 7 ms | 0,049 / 0,015 ms |
| 7 dni | 0,17 / 0,13 s | 0,017 / 0,013 ms | 0,41 / 0,13 s | 0,041 / 0,013 ms |
| 30 dni | 0,67 / 0,45 s | 0,016 / 0,010 ms | 1,15 / 0,52 s | 0,027 / 0,012 ms |

**Ile z tego to kod, a ile komputer.** Skrypt z PR #280 na swoim dawnym commicie `8a481df6` dał wtedy 3,5 s na Lesie i 4,8 s na „Las — głębiej”. Tego dnia ten sam kod dał:

| Kiedy | Las | Las — głębiej |
|---|---|---|
| zaraz po pierwszym pomiarze (dwie próby) | 4,9 i 5,6 s | 8,1 i 7,0 s |
| w trakcie drugiego pomiaru (trzy próby) | 3,5, 3,1 i 2,9 s | 6,0, 3,8 i 3,9 s |

Drugi pomiar powstał więc przy komputerze w podobnym stanie co w PR #280, a pierwszy przy wolniejszym. Dlaczego był wolniejszy, nie ustaliłem. Obecny kod uruchomiony tym samym skryptem obok dawnego liczył w obu pomiarach około 1,3–1,6 razy dłużej, więc sam kod też jest droższy niż w PR #280.

**Co trwa najdłużej w układach, które choć raz przekroczyły limit** (udziały z profilu procesora; zachodzą na siebie, bo jedna część woła drugą):

| Część liczenia | Las, same pętle | Las, pół na pół | Las — głębiej, same pętle | Las — głębiej, pętle, które mogą zginąć | Las — głębiej, pół na pół |
|---|---|---|---|---|---|
| wybór reguły programu: ocena warunków i tego, czy akcja jest możliwa | 35 % | 25 % | 50 % | 49 % | 30 % |
| ciało, ciepło i sytość na początku minuty | 47 % | 33 % | 28 % | 29 % | 29 % |
| szukanie najbliższego ogniska | 5 % | 6 % | 18 % | 17 % | 7 % |
| walka | nie ma jej wśród największych części | nie ma jej wśród największych części | 11 % | 11 % | 10 % |
| praca w obozie | nie ma jej w tym układzie | 26 % | nie ma jej w tym układzie | nie ma jej w tym układzie | 24 % |

Warunki: programy `forestBest` i `forestDeepBest`; pętla, która nie ginie, ma niewyczerpane wskrzeszenia; przy pracy w obozie zapasy i miejsce w skrzyni się nie kończą; mierzony jest sam czas `catchUp`. Przed każdym pomiarem układu skrypt czekał, aż na komputerze nie będzie innego ciężkiego zadania, a obciążenie spadnie poniżej 15 %; przed pomiarami z tabeli było 1–8 %. Obok działały zwykłe programy (Chrome, Snagit, Excel, Obsidian, Claude), razem do około jednego rdzenia. Pomiar, przy którego końcu działało inne ciężkie zadanie, skrypt powtarzał, a liczy się powtórzenie. Kontrola skryptem z PR #280 nie czekała na spokój na komputerze.

Polecenia: `python run-away.py . <katalog kolejki ciężkich zadań>` (uruchamia `node measure-away.mjs . <mapa> <program> <układ>`), kontrola `node measure-280.mjs <kopia> <mapa> <program> endless`, drugi pomiar razem z kontrolą `bash second-set.sh <dawna kopia> <katalog kolejki>`, profil `node --cpu-prof measure-away.mjs …` i `node profile-parts.mjs <profil>`.

### Pytania

1. **Czy odchudzić zapis?** Bez zmiany gracz z siedmioma postaciami, który wyśle sześć w pętle i jedną w długą podróż, zobaczy „Nie udało się zapisać postępu: stan gry jest za duży” i będzie musiał zatrzymać część pętli. a) Zakładamy zadanie na odchudzenie; najwięcej do zyskania jest w zapisie ostatniej walki, polach mapy i w kopii programu, a kosztem jest zmiana kształtu zapisu i jego wczytywania. b) Zostawiamy, a gracz dalej sam zatrzymuje pętle.
2. **Czy założyć zadanie na przyspieszenie nadrabiania?** Bez niego powrót po 30 dniach z 12 postaciami na „Las — głębiej” trwa na tym komputerze około 5–7 s, a gdy komputer jest wolniejszy, 10–13 s, zamiast najwyżej 5 s; na telefonie dłużej. a) Zakładamy zadanie; kosztem jest zmiana kodu symulacji, która musi udowodnić, że gra liczy to samo. b) Zostawiamy; po tygodniu z jedną postacią różnicy nie widać (poniżej pół sekundy).
