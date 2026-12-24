**State: ready** — the change is made and reviewed; two questions under "Fix or let through" wait for your answer, and neither blocks the merge.

## What you will see

The measurement of how hard the maps are is quick by default. On each map a reference program now stops playing as soon as it can no longer match the best one, so the best program of every map, its score and every verdict about a map are the same as before, to the character. The first table shows one row per map, the best program's.

- **Time.** On all 29 maps the quick measurement took 12 minutes of clock and 5835 seconds of processor time, against 24 minutes and 11488 seconds before: 51 %, where you asked for at most 60 %. This comes from one run of each on a shared computer whose load was not measured. Two runs of the same work there differed by about a third, so read the ratio as uncertain by that much.
- **Saved results.** With a directory of saved results, a second measurement of an unchanged game takes 15 seconds. A result is taken only when everything it was counted from is unchanged; a changed map or program makes only what used it be counted again.
- **Full measurement.** A separate flag plays every program to the end. Its tables are the same as before the change, with two lines of fingerprints under them, so that a later session can tell whether a kept full result still speaks of the same game. It took 35 minutes.
- **Rules of work.** Before a merge the quick measurement is enough. The full one is made at night by the day's advisor, and a project is not closed without one.

### Underneath

The measurement is now made of small saved units, each with a digest of the game's code, the instrument's code, the data, the program, the seeds and the starting character. The game itself is not changed.

## For you to decide

### Needed from you

none

### Fix or let through

1. **The full measurement runs longer than an agent may wait.** It took 35 minutes; an agent of this process stops a command after 30, so an agent that is asked for a full measurement loses its result, and only the session that leads the work can make it.
   - a) Make a task of speeding it up (a possible name: "loop2: speed up the full map measurement"). It already runs on several threads, so whether more parallel work helps is not known and the task starts by finding out. Cost: a later session; undoing it, nothing.
   - b) Let it through: the full measurement is now made only at night, by a session that can wait. Cost today: nothing; it grows with every new map; undoing it, nothing.

   I recommend b, since the full measurement left the path of every merge. Its weak point: the time grows with the square of the number of maps, so the question returns. Make a task of it?
2. **Two older records of decisions say more is tested than is.** A later reviewer reading them would believe the tests catch a measurement that stops writing the number of its threads in one of its two modes, or writes a result to a wrong file, and they do not. The behaviour itself is correct today.
   - a) Fix it in this request: two sentences in the records, and one more review round of about 10 minutes.
   - b) Make a task of it, which could add the missing tests instead; costs a later session.
   - c) Let it through; the gap stays until someone changes those records.

   I recommend c, since both gaps are older than this change and nothing is wrong in the behaviour. Its weak point: nobody will come back to it on their own. Fix, task, or let through? (Minor findings, 1 and 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. **The ninth point of the task is not done.** It asked to cut short the runs that collect supplies. It was built, measured on all maps and saved not one run: each series has a list of supplies that no map completes, so it runs to its limit anyway. The day's advisor, who had brought that point into the task, withdrew it, and the code was taken back. No separate task is made.
4. **Choices the task did not settle.** The quick measurement is what you get without any flag. The comparison of a map with the one that opens it also stops programs early, in both kinds of measurement, and the full one still counts it as before. A change of comments alone in the game's code makes saved results be counted anew. Saved results are never deleted by the instrument; deleting the directory is always safe.
5. **Records you did not see at the task.** One fact about the build tool: the list of files it gives for a piece of code is what the fingerprint rests on. The two decision records about the quick measurement and the saved results name the tests that hold them, and two older records no longer describe their tests. (Foundation entries)
6. **One rule of the tests was loosened.** The check that the instrument uses no clock and no randomness now lets through one more thing: the standard function that computes a digest of a file. The other way was a digest written by hand. (Foundation entries)

## Cost

About 3 hours 30 minutes of working time, of which about 2 hours 10 minutes were waiting for commands and measurements. 84.7 million tokens, 78.6 million of them read from cache, 0.70 million written; 46.7 million on the strongest model, 37.8 million on the leading one, 0.2 million on the smallest. Review rounds: the design twice, the whole change once with one fix and its review, the last step once. The table of stages is in the committed record. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits: the link to the record survives only then.

The review of the foundation of this repository is past its count: 145 merges since the last one, against a threshold of 60. The backlog already holds the line of that review, so nothing is to be added.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; na odpowiedź czekają dwa pytania z „Poprawić czy przepuścić”, żadne nie blokuje scalenia.

## Co zobaczysz

Pomiar trudności map jest domyślnie szybki. Na każdej mapie program przestaje grać, gdy nie może już dorównać najlepszemu, więc najlepszy program każdej mapy, jego wynik i wszystkie oceny map są takie same jak dotąd, co do znaku. Pierwsza tabela pokazuje jeden wiersz na mapę.

- **Czas.** Na wszystkich 29 mapach szybki pomiar zajął 12 minut zegara i 5835 sekund procesora, wobec 24 minut i 11488 sekund wcześniej: 51 %, przy celu najwyżej 60 %. To po jednym przebiegu każdego na współdzielonym komputerze, którego obciążenia nie zmierzono. Dwa przebiegi tej samej pracy różniły się tam o około jedną trzecią, więc stosunek jest niepewny o tyle.
- **Zapisane wyniki.** Z katalogiem zapisów drugi pomiar niezmienionej gry trwa 15 sekund. Wynik jest brany tylko wtedy, gdy nie zmieniło się nic, z czego powstał; zmiana mapy albo programu każe policzyć na nowo tylko to, co z nich korzystało.
- **Pełny pomiar.** Osobna flaga rozgrywa każdy program do końca. Tabele są takie jak przed zmianą, a pod nimi stoją dwie linie odcisków, po których późniejsza sesja pozna, czy zachowany pełny wynik dotyczy tej samej gry. Trwał 35 minut.
- **Zasady pracy.** Przed scaleniem wystarcza szybki pomiar. Pełny robi w nocy doradca dnia, a projektu nie zamyka się bez niego.

### Pod spodem

Pomiar składa się teraz z małych zapisywanych kawałków, każdy ze skrótem kodu gry, kodu przyrządu, danych, programu, ziaren i postaci startowej. Sama gra się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. **Pełny pomiar trwa dłużej, niż agent może czekać.** Zajął 35 minut; agent w tym procesie przerywa polecenie po 30, więc agent poproszony o pełny pomiar traci wynik i może go zrobić tylko sesja prowadząca.
   - a) Zrobić z przyspieszenia osobne zadanie („loop2: przyspieszyć pełny pomiar map”). Liczy już na kilku wątkach, więc nie wiadomo, czy więcej równoległości pomoże — zadanie zaczyna od sprawdzenia. Koszt: późniejsza sesja; cofnięcie nic nie kosztuje.
   - b) Przepuścić: pełny pomiar idzie już tylko w nocy, w sesji, która może czekać. Dziś nic nie kosztuje; rośnie z każdą nową mapą.

   Rekomenduję b, bo pełny pomiar zszedł ze ścieżki każdego scalenia. Słaby punkt: czas rośnie z kwadratem liczby map, więc pytanie wróci. Robić z tego zadanie?
2. **Dwa starsze zapisy decyzji mówią, że testy pokrywają więcej, niż pokrywają.** Kto je przeczyta przy przeglądzie, uzna, że testy wyłapią pomiar, który w jednym z dwóch trybów przestał podawać liczbę wątków albo zapisuje wynik do złego pliku — a nie wyłapią. Samo działanie jest dziś poprawne.
   - a) Poprawić w tym PR: dwa zdania i jeszcze jedna runda przeglądu, około 10 minut.
   - b) Zrobić zadanie, które może zamiast tego dopisać brakujące testy; kosztuje późniejszą sesję.
   - c) Przepuścić; luka zostaje, dopóki ktoś nie ruszy tych zapisów.

   Rekomenduję c, bo obie luki są starsze niż ta zmiana i działanie jest poprawne. Słaby punkt: nikt sam z siebie do tego nie wróci. Poprawić, zadanie czy przepuścić?

### Akceptujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

3. **Dziewiąty punkt zadania nie jest zrobiony.** Prosił o przerywanie wypraw po zapasy. Został zbudowany, zmierzony na wszystkich mapach i nie oszczędził ani jednej wyprawy: w każdej serii jest lista zapasów, której nie kompletuje żadna mapa, więc seria i tak idzie do limitu. Doradca dnia, który ten punkt wprowadził do zadania, wycofał go i kod cofnięto. Osobnego zadania nie ma.
4. **Wybory, których zadanie nie rozstrzygało.** Szybki pomiar dostajesz bez żadnej flagi. Porównanie mapy z tą, która ją otwiera, też przerywa programy wcześniej w szybkim pomiarze; pełny liczy je jak dotąd. Zmiana samych komentarzy w kodzie gry każe liczyć zapisane wyniki na nowo. Przyrząd nigdy sam nie kasuje zapisów; skasowanie katalogu jest zawsze bezpieczne.
5. **Zapisy, których nie było w zadaniu.** Jeden fakt o narzędziu budującym: odcisk opiera się na liście plików, którą ono podaje dla kawałka kodu. Dwie nowe decyzje o szybkim pomiarze i zapisach wymieniają testy, które ich pilnują, a dwie starsze przestały opisywać swoje testy.
6. **Poluzowana jedna reguła testów.** Sprawdzenie, że przyrząd nie używa zegara ani losowości, przepuszcza teraz jedną rzecz więcej: standardową funkcję liczącą skrót pliku. Drugą drogą był skrót napisany ręcznie.

## Koszt

Około 3 godzin 30 minut pracy, z czego około 2 godzin 10 minut czekania na polecenia i pomiary. 84,7 mln tokenów, w tym 78,6 mln z pamięci podręcznej i 0,70 mln wygenerowanych; 46,7 mln na najmocniejszym modelu, 37,8 mln na prowadzącym, 0,2 mln na najmniejszym. Rundy przeglądu: projekt rozwiązania dwa razy, cała zmiana raz z jedną poprawką i jej przeglądem, ostatni krok raz. Tabela etapów jest w zapisie cyklu. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał stwierdzić, że są zbędne; nic w tym PR na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal zwykłym merge commitem, który zachowuje commity: tylko wtedy przetrwa link do zapisu cyklu.

Przegląd fundamentu tego repozytorium jest po terminie: 145 scaleń od ostatniego przy progu 60. Linia tego przeglądu jest już w backlogu, więc nic nie trzeba dopisywać.

</details>

## Technical changes

- **The measurement** (`balance/progression.mjs`, `best-share.mjs`, `lines.mjs`): the quick measurement by default, the contest that stops a program only when it can no longer match the best, saved lines. `balance/fingerprint.mjs` computes the key of a line and the two printed fingerprints; `balance/map-watch.mjs` marks a run that reads a field of a map outside its key, and such a result is never saved.
- **Command line** (`balance/cli.mjs`): `--full` and `--saved <dir>`; both together are refused before counting.
- **Refactor:** the text of the progression and the programs' needs moved to files of their own.
- **Instruction files:** both copies of the skill `loop2-balance`, `AGENTS.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-balance-instrument.md`.
- **Fix of review findings:** `a13cae81`, `5a8b0a93`, `d821bdc4`; a rename onto a saved result that is refused for a moment is tried again.
- **Withdrawn:** `a40d87bc` (stock runs cut short), reverted by `f5e85ffb`.

**Measured** on all 29 maps, seeds 1 to 500, 8 threads, shared computer:

| Run | Code | Clock | Processor time |
| --- | --- | --- | --- |
| Instrument before the change | `f25affc4` | 1445 s | 11488 s |
| Quick, no saved results | `0af24ea2` | 730 s | 5835 s |
| Quick, empty saved directory | `0af24ea2` | 800 s | 6212 s |
| Quick, complete saved results | `0af24ea2` | 15 s | 22 s |
| Full | `0af24ea2` | 2085 s | 14801 s |

`0af24ea2` and the head differ in the instrument only by the retry of the rename and by comments and texts. The tables of the three kinds agree to the character, and the full text is the old one plus the two fingerprint lines. A later set of runs on the withdrawn code gave 7793 s quick and 10695 s full.

## Checks

- **CI on the last head:** pending when this description was written; the final gate. The full gate was not run locally, as the cycle's instructions give.
- **Focused tests** of `tests/balance`, the invariant tests of the instrument and of cross-part imports, the skill's test, the size rules, ESLint, Prettier, the foundation check and the instruction check: exit 0 in the runs of the reviewers and authors.
- **Long runs:** `npm run balance -- progression --full` 34 min 45 s on `0af24ea2`; the quick measurement 16 min 25 s on `a40d87bc`; a run with seeds 1 to 20 by the author of the first slice about 23 minutes on `e7cceff4`. None on CI.
- **Not run:** a probe of all 29 maps by the author of the fourth slice was stopped unfinished after about 20 minutes; the later measurements above cover what it was for.
- **Directories of earlier tasks kept:** `nastepcy-dzisiejszych-rzeczy` (branch `task/nastepcy-dzisiejszych-rzeczy`, no merge git can see), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached).
- **Checks of the description and of the record:** filled in with the record's link.

## Foundation entries

- D-980 (row 1, with two things beyond it, the cycle's: quick is the default, and the comparison with the opener stops early in both kinds): what the quick and the full measurement count.
- D-981 (row 2): when a saved result may be taken.
- `esbuild-metafile-inputs` (the cycle's): the list of inputs esbuild gives for a bundle.
- D-429, D-483 (the cycle's): *Verification* no longer describes their tests.
- Changed invariant test: `balance-instrument-repeatability` lets through exactly `import { createHash } from "node:crypto"`.
- Tests that hold a sentence of a decision by a line `decision:`, added or changed: D-980 in `tests/balance/quick-progression.test.mjs`, `saved-progression.test.mjs`, `best-share.test.mjs`; D-981 in `fingerprint.test.mjs`, `lines.test.mjs`, `quick-progression.test.mjs`, `saved-progression.test.mjs`; D-429 in `saved-progression.test.mjs`.
- Row 4 of the settlements fell with the withdrawn ninth point; D-477 is unchanged.

## Minor findings

1. The record of the decision about threads (D-483) names no unchecked part, though two parts have no test. Reviewer: "No test checks that `check-map` writes the line of the threads, or the warning, on standard error … No test checks that the default is taken from the parallelism and the free memory of the computer" (`foundations/decisions.md:15223`).
2. The record of the decision about result files (D-429) leaves out that no test checks the write itself. Reviewer: "no test runs any command with `--out` and looks at the disk" (`foundations/decisions.md:15141`).

## Findings outside the task's scope

1. Whoever makes the nightly full measurement needs a longer limit than an agent's. Reviewer: "A full measurement took 2085 s (34 min 45 s), over the 30 minutes after which this cycle's agents stop a run." No place in the code.
2. A guideline sentence on the instrument's imports does not name one file. Fix report: "„tylko pliki przyrządu i pliki symulacji” does not name `tests/sim/reference-programs.mjs`" (`guidelines/coding-balance-instrument.md`); the reviewer of the fix holds that the sentence covers it, since that file belongs to the simulation.
3. A leftover temporary file where a rename fails for good. Fix report: "the `<name>.<pid>.tmp` file stays in the directory of saved results" (`balance/cli.mjs`, `writeSaved`). Harmless: only files ending in `.record` are results.

## Course of the cycle

- **Task and sources:** make the measurement of the maps' difficulty shorter without changing its result; independent task.
- **Process pin:** `41f4444b9a8248a4437b48307309dd4c0c208073`, unchanged.
- **Spec:** written, because how saved results are keyed was open; it failed its first review on five findings and passed the second.
- **Route:** planned slices.
- **Plan:** eight slices; the seventh was withdrawn and the eighth, whose only subject it was, not made.
- **Choices:** nine rows in the record's table of questions; those you would meet are in items 3 to 6.
- **Blocking findings left:** none
- **Record:** added with the next commit.
