**State: ready** — the change is complete and reviewed; no item waits for your answer, and what you only accept by merging waits for nothing.

## What you will see

The game does not change. The rule for the tool that breaks the game's computing code on purpose, to see whether the tests notice, now says when to run it, on what and for how long:

- It runs when a change alters a rule of the game (a condition, a threshold, a calculation), and before such code is moved. Changes of data, texts or screens alone bring no run.
- It breaks only the altered statements and runs only the tests that concern them. There is one ready command for that.
- It runs once for a request, at the review of the whole change, for at most 15 minutes. What does not fit is named in the review's report.
- What it finds is advice for the reviewer. A part left out no longer waits for your consent.

The four places the tool found untested after the last change to waiting loops now have tests.

### Underneath

A change of the testing rules and their recorded decision, and four new tests. No code of the game changed.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; say which one does not suit you.

1. A weakened or moved test no longer brings a run of the tool by itself. The review has to catch it, and the reviewer may break the guarded code by hand. This was decided by the day advisor's session, not by you: your rule names only rules of the game and moving their code.
2. Your rule did not say who runs the tool before code is moved. The cycle wrote that whoever moves the code runs it first, within the same 15 minutes, since the review comes only after the move. So a request that both moves and changes rules has two runs.
3. The rewritten decision about the tool, in one sentence: it runs only on the altered statements of changed game rules, with their tests, once for a request and before such code is moved, for at most 15 minutes, as advice and not a condition of merging. It also departs from the shared process, which tells every partial review and every fix to run the tool; the process's own texts still say so, and only this product's rules say otherwise.
4. The rewritten decision now takes priority over the older decision that lists, as a closed list, where this product departs from the shared testing rules; that older text is not edited. The task gives this outcome in Polish: "D-73, bez zmiany: loop2 przyjmuje szablon the way z odstępstwami zapisanymi w decyzjach; to jest takie odstępstwo." and "Zapisać w D-94, że loop2 odchodzi tym od WAY-253".
5. A new recorded fact about the tool: when told which test files to use, it runs only those. If none of the names matches a file, it silently falls back to all of them, so the rule says to read how many it found.
6. The four new tests are tied to sentences of three earlier recorded decisions about restarting, waiting and judging a program, which they now check.

## Cost

About 25 minutes of wall time; 24 million tokens, 23 million of them read from cache (Claude Sonnet 19 million, Opus 5 million). Reviews: the whole change, its one small fix, and the record step, all passed. The table of stages is in the record linked below.

## How to merge

Merge with a merge commit, so that the commits stay and the record of the cycle stays reachable by its commit.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest kompletna i przejrzana; żaden punkt nie czeka na Twoją odpowiedź, a to, co przyjmujesz samym scaleniem, nie czeka na nic.

## Co zobaczysz

Gra się nie zmienia. Zasada dla narzędzia, które celowo psuje kod liczący grę i patrzy, czy testy to zauważą, mówi teraz, kiedy je uruchamiać, na czym i jak długo:

- Uruchamia się, gdy zmiana dotyka reguły gry (warunku, progu, liczenia), oraz przed przeniesieniem takiego kodu. Same dane, teksty i ekrany przebiegu nie wymagają.
- Psuje tylko zmienione instrukcje i puszcza tylko testy, które ich dotyczą. Jest na to jedno gotowe polecenie.
- Uruchamia się raz na prośbę o scalenie, w przeglądzie całości, najwyżej przez 15 minut. To, co się nie zmieści, stoi w raporcie przeglądu.
- Wynik jest wskazówką dla recenzenta. Pominięta część nie czeka już na Twoją zgodę.

Cztery miejsca, które narzędzie znalazło bez testu po ostatniej zmianie czekających pętli, mają teraz testy.

### Pod spodem

Zmiana zasad testowania i zapisanej decyzji oraz cztery nowe testy. Kod gry bez zmian.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Popraw albo przepuść

none

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; powiedz, który Ci nie pasuje.

1. Osłabiony albo przeniesiony test sam nie uruchamia już narzędzia. Ma to wyłapać przegląd, a recenzent może ręcznie zepsuć pilnowany kod. To decyzja doradcy dnia, nie Twoja: Twoja zasada wymienia tylko reguły gry i przenoszenie ich kodu.
2. Twoja zasada nie mówiła, kto uruchamia narzędzie przed przeniesieniem kodu. Cykl zapisał, że robi to przenoszący, przed przeniesieniem i w tych samych 15 minutach, bo przegląd przychodzi dopiero po nim. Prośba, która i przenosi, i zmienia reguły, ma więc dwa przebiegi.
3. Przepisana decyzja o narzędziu w jednym zdaniu: działa tylko na zmienionych instrukcjach reguł gry z ich testami, raz na prośbę o scalenie i przed przeniesieniem takiego kodu, najwyżej 15 minut, jako wskazówka, nie warunek scalenia. Odchodzi tym od wspólnego procesu, który każe uruchamiać narzędzie także przy przeglądzie części i każdej poprawce; teksty samego procesu nadal tak mówią, inaczej mówią tylko zasady tego produktu.
4. Przepisana decyzja ma teraz pierwszeństwo przed starszą, która wylicza zamkniętą listą, gdzie ten produkt odchodzi od wspólnych zasad testowania; starszego tekstu nie ruszono. Zadanie daje ten wynik słowami: „D-73, bez zmiany: loop2 przyjmuje szablon the way z odstępstwami zapisanymi w decyzjach; to jest takie odstępstwo.” oraz „Zapisać w D-94, że loop2 odchodzi tym od WAY-253”.
5. Nowy zapisany fakt o narzędziu: gdy dostanie pliki testów, puszcza tylko je. Gdy żadna nazwa nie trafia w plik, po cichu bierze wszystkie, więc zasada każe przeczytać, ile ich znalazło.
6. Cztery nowe testy są przypięte do zdań trzech wcześniejszych decyzji (o ponownym wejściu, czekaniu i ocenie programu), które teraz sprawdzają.

## Koszt

Około 25 minut zegarowych; 24 mln tokenów, z czego 23 mln z pamięci podręcznej (Sonnet 19 mln, Opus 5 mln). Przeglądy: całość, jedna drobna poprawka i krok zapisów, wszystkie zaliczone.

## Jak scalić

Commitem scalającym, żeby historia i zapis cyklu zostały osiągalne.

</details>

## Technical changes

- The testing rules and README: when the mutation tool runs, its range and test files, the 15-minute limit, the status of its result and the one command with `--mutate` and `--testFiles` (`guidelines/testing.md`, `README.md`, commit 3aea79d59). The default configuration and the invariant `mutation-test-selection` are unchanged.
- The decision D-94 and the fact `stryker-test-file-limit` (`foundations/`, commits 3aea79d59 and 8a700b9c5).
- Four tests for the four gaps (`tests/sim/whole-take.test.mjs`, `waited-things.test.mjs`, `judging-whole-take.test.mjs`, commit eddbcab6d); the fix of the one Minor finding, a precondition of the judging test (8538673b7); the `decision:` lines (8a700b9c5).

## Checks

1. No full gate and no `npm test` ran on the computer of this cycle; CI on this request is the final gate. Its result is added here when the run ends.
2. Run on the computer, in at most 2 test processes: the changed test files, `foundation_check.py` (0 errors), `check_instructions.py` (0 errors, 0 warnings), Prettier, ESLint and the size and selection tests, all exit 0. One run of three quality tests was called the wrong way and failed to import; called by discovery they pass.
3. StrykerJS with the new command on the four places of the gaps: 15 mutants, 15 killed, 9 seconds. Each new test was seen to fail when its place was broken by hand.
4. Own-work check: the judging test was the likeliest miss; its first version passed on broken code and was rewritten, and the review then added that it must prove its runs notice a flint.

## Foundation entries

- D-94 (changed, the cycle's): the mutation tool runs only on the altered statements of changed game rules, with the test files that concern them, and on rule code before it is moved, once a request at the review of the whole change, for at most 15 minutes, as guidance and not a merge condition; loop2 departs here from WAY-253. It now narrows D-73.
  - complies: the reviewer of the whole change runs StrykerJS once on the altered statements of a changed rule of the simulation, each whole and each range written from its first line to its last, with the test files that concern them and without a type-checking plugin, and the report names what the 15 minutes left out; a change of data alone gets no run; other parts retain the author's mental mutation check
  - violates: installing a type-checking plugin; counting an author's mental check as the tool run for a changed rule of the simulation; the limit of the initial test run left at the default of the tool; a single line given with no end of its range; a request held for a human's agreement to leave a part of the run out; extending the tool to browser-view without changing the decision
- `stryker-test-file-limit` (new fact, the cycle's): StrykerJS 10.0.0 given `--testFiles` patterns that match runs only those files, in its initial run and on a mutant.
- Tests holding sentences by a `decision:` line, new: two cases of D-244, one of D-179, one of D-439.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the loop2 task on the rule of the mutation tool, independent, approved 2026-12-29 with its fifth point added that day.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7.
- **Spec:** none, the task left no open design choice.
- **Route:** one author without a plan; a review of the whole change, a fix of its one Minor finding with its review, a return step with its review, and a second reading of the decision index by the reviewer.
- **Plan:** none.
- **Choices:** 1 other recorded choice (the command of the guideline carries no process count, which is a rule of this computer), in the record.
- **Blocking findings left:** none.
- **Record:** linked here after the record is committed.
