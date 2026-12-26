**State: ready** — corrected for your remarks; one item under "Fix or let through" waits for your answer, the rest you only accept by merging.

## What you will see

The game looks and works as before. What changes is what an agent reads before it changes a screen.

- The general rules of the styleguide went from about 146 thousand characters to 83 thousand (the target was at most 110 thousand), and the whole styleguide from 196 thousand to 133 thousand. These figures leave out the spaces that aligned the tables.
- Those spaces are gone from all guideline files, and a test keeps them from coming back. The five files read before a screen change now hold about 106 thousand tokens, down from 197 thousand.
- The whole styleguide now has a length limit of 170 thousand characters, held by a test, and a rule that says when a sentence may be removed and what may be added.

### Underneath

A sentence was removed only where a decision, an invariant, another rule or a test already says it, or where it only described the code. In the game's code only six comments changed. After your remarks all 466 removed sentences were checked again and 18 of them, mostly lost reasons, came back.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two older mismatches stay. The styleguide calls the resource headers of the "Co daje" view group headings with no bar, while a screen test expects the look of a section heading with the bar, so an agent cannot tell which is right. Four comments in a screen test cite only the record of an older task. Neither is seen by a player today. If you make a task of them, a later session settles which look holds; if not, nothing happens today and the next agent touching those headers meets the contradiction. I recommend a task for the first. Make a task of it? (Findings outside the task's scope)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The list of every removed sentence with the place where it stands now is too long for this description, so it is linked in the record of the cycle instead of copied here.
3. No tool can prove that another text covers a removed sentence. All 466 were compared with the named places by four independent reviewers, part by part. 18 did not have everything and came back, at least shortened: numbers 13, 71, 84, 132, 208, 214, 238, 247, 290, 308, 323, 346, 364, 396, 440, 443, 454 and 457 of the list. The judgment is still a reading.
4. A new decision puts a limit on the length of the whole styleguide: at most 170 thousand characters, raised only by changing the decision, with a reason, once nothing repeated is left, and no rule is moved out of the repository. The shortened file left enough room, so the number stayed as you gave it. It comes with two examples written by the cycle (Foundation entries). (Foundation entries)
5. A second new decision says that tables in guideline files carry no aligning spaces and that the formatting tool leaves those files alone. The task meant this to live only in the code and a test, but the product's own rule says a test may not hold a requirement that no decision states, so the cycle wrote the decision rather than change that rule. The answer about the tables in the task was given for you by the day's advisor and you have not confirmed it. (Foundation entries)
6. Two new tests hold those two decisions: one fails when padding returns to a table, one when the styleguide passes the limit.
7. The new rule on what a general rule holds does not repeat that a sentence which stays may be written shorter; the process already says it.
8. This correction answered your remarks and your choice on the six small flaws: the lost sentences and part of the flaws are things the task or the product's rules required, the rest of the flaws were older and not required.

## Cost

About 1 hour 45 minutes of work by 24 agent runs, about 130 million tokens, almost all of them read from cache: the middle model about 109 million, the strongest about 19 million, the cheapest under 2 million. Two rounds of correction after reviews (one for three small remarks, one for a broken product rule about tests) and one correction for your remarks, with four checkers of the removed sentences and its review. [Table of stages](https://github.com/mariusznazar/loop2/blob/0c2606bf8f0a4fa2bf1fcf8337f670de5fe346a5/docs/task-cycles/skrocic-przewodnik-wygladu/stages.md).

## How to merge

Merge with a merge commit, so that the link to the record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — poprawione według Twoich uwag; jeden punkt w „Poprawić czy przepuścić” czeka na Twoją odpowiedź; resztę przyjmujesz samym scaleniem.

## Co zobaczysz

Gra wygląda i działa jak przedtem. Zmienia się to, co agent czyta, zanim zmieni ekran.

- Reguły ogólne przewodnika wyglądu spadły z ok. 146 tys. znaków do 83 tys. (cel: najwyżej 110 tys.), a cały przewodnik ze 196 tys. do 133 tys. Liczby nie obejmują spacji, które wyrównywały tabele.
- Te spacje zniknęły ze wszystkich plików wytycznych i test pilnuje, żeby nie wróciły. Pięć plików czytanych przed zmianą ekranu ma teraz ok. 106 tys. tokenów zamiast 197 tys.
- Cały przewodnik ma limit 170 tys. znaków, którego pilnuje test, oraz regułę mówiącą, kiedy zdanie wolno usunąć i co wolno dopisać.

### Pod spodem

Zdanie znikało tylko wtedy, gdy mówi to już decyzja, niezmiennik (zasada, której pilnuje produkt), inna reguła albo test, lub gdy tylko opisywało stan kodu. W kodzie gry zmieniło się jedynie sześć komentarzy. Po Twoich uwagach wszystkie 466 usuniętych zdań sprawdzono ponownie i 18 z nich, głównie zgubione powody, wróciło.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Zostają dwie starsze niezgodności. Przewodnik nazywa nagłówki surowców w widoku „Co daje” nagłówkami grup bez belki, a test ekranu oczekuje wyglądu nagłówka sekcji z belką, więc agent nie wie, co obowiązuje. Cztery komentarze w teście ekranu powołują się tylko na zapis starego zadania. Gracz dziś żadnej z nich nie zauważy. (a) Zadanie: późniejsza sesja rozstrzygnie, który wygląd obowiązuje. (b) Nic: dziś bez skutku, a następny agent ruszający te nagłówki trafi na sprzeczność. Polecam (a) dla pierwszej. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Lista wszystkich usuniętych zdań z miejscem, w którym stoją teraz, jest za długa na opis zgłoszenia, więc jest podlinkowana w zapisie cyklu.
3. Żadne narzędzie nie udowodni, że inny tekst obejmuje usunięte zdanie. Czterech niezależnych recenzentów porównało wszystkie 466 pozycji ze wskazanymi miejscami, każdy swoją część. 18 nie miało pełnego pokrycia i wróciło, choćby w skrócie: pozycje 13, 71, 84, 132, 208, 214, 238, 247, 290, 308, 323, 346, 364, 396, 440, 443, 454 i 457 listy. Ocena nadal jest lekturą.
4. Nowa decyzja ustala limit całego przewodnika: najwyżej 170 tys. znaków, podnoszony tylko zmianą decyzji, z powodem, gdy nie ma już powtórzeń, a reguł nie wynosi się poza repozytorium. Po skróceniu zapas był wystarczający, więc liczba została. Cykl dopisał do niej dwa przykłady.
5. Druga nowa decyzja mówi, że tabele w wytycznych nie mają spacji wyrównujących, a formatowanie tych plików nie rusza. Zadanie chciało to trzymać tylko w kodzie i teście, ale reguła produktu zabrania testu dla wymagania, którego nie ma w żadnej decyzji, więc cykl ją dopisał, zamiast zmieniać tę regułę. Odpowiedź o tabelach w zadaniu dał za Ciebie doradca dnia i jej nie potwierdziłeś.
6. Dwa nowe testy pilnują tych decyzji: jeden nie przechodzi, gdy w tabeli wróci wyrównanie, drugi, gdy przewodnik przekroczy limit.
7. Nowa reguła o tym, co trzymają reguły ogólne, nie powtarza, że zdanie zostające wolno zapisać krócej; mówi to już sam proces.
8. Ta poprawka odpowiadała na Twoje uwagi i na wybór w sprawie sześciu usterek: zgubionych zdań i części usterek wymagało zadanie albo reguły produktu, reszta usterek była starsza i niewymagana.

## Koszt

Ok. 1 godz. 45 min pracy, 24 uruchomienia agentów, ok. 130 mln tokenów, prawie wszystkie czytane z pamięci podręcznej: model średni ok. 109 mln, najmocniejszy ok. 19 mln, najtańszy poniżej 2 mln. Dwie rundy poprawek po przeglądach (na trzy drobne uwagi i na złamaną regułę produktu o testach) oraz jedna poprawka po Twoich uwagach, z czterema sprawdzającymi usunięte zdania i przeglądem. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Scal z commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- Tables of nine guideline files without column padding, `.prettierignore` with `guidelines/`, its line in the part map, and `tests/quality/test_guideline_tables.py`.
- The general rules of `guidelines/styleguide-browser-view.md` shortened in eight commits, grouped by the rules they cover.
- New general rule "What a general rule holds", D-931 and `tests/quality/test_styleguide_length.py`.
- Correction 1: the 18 sentences back, D-180 named, the fact `prettier-markdown-table-columns` under D-932, a contrast pair added to its test, two comments fixed (45efc6ed to dc869715).
- Five comments under `src/browser/kitchen-sink/` no longer say a reason stands "in the words of the styleguide's rule"; one stale pointer to the styleguide removed from a comment in `tests/view/shared-controls.test.mjs`.
- Fixes: a removed sentence restored and missing decision numbers added after the review (074025d7); D-932 and the test's `decision:` line (ab79e3a7).

Lengths, in Unicode characters, at the base 238c6ce5 and finished:

| What | Base, as in the file | Base, padding left out | Finished |
|---|---|---|---|
| General rules of the styleguide | 183710 | 146418 | 83326 |
| Whole styleguide | 234344 | 196043 | 132951 |
| The five guideline files together | 493198 | — | 264924 |

In tokens (characters divided by 2.5) the five files came to 197 thousand at the base, 131 thousand with the padding left out, and 106 thousand finished.

Every removed rule or sentence and the place it stands in now, or that it only described the code: [the list of removed sentences, with the 18 brought back marked](https://github.com/mariusznazar/loop2/blob/0c2606bf8f0a4fa2bf1fcf8337f670de5fe346a5/docs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md).

## Checks

- The final gate is the CI run on the request's last head; its result is added here when it ends. The full gate was not run on the cycle's own computer.
- Focused runs on the cycle's computer passed: `tests/quality/test_guideline_tables.py`, `tests/quality/test_styleguide_length.py`, `tests/quality/test_quality_invariants.py`, `tests/view/shared-controls.test.mjs` (183 pass), the foundation check and the instruction files check.
- Both new tests were seen failing before they passed. Own-work checks: each agent's report states one; none left a requirement unmet.
- No screen changes, so no walk through the running game and no screenshot.
- One slice's agent first edited three files of the main checkout by mistake and restored them; the main checkout was checked clean.
- Form check of this description: `request_check.py`, exit 0. Private paths check on the description: exit 0; on the copy of the record: exit 0 (1 run). Image files check on the copy: exit 0 (1 run). Process remarks check: exit 0 with `--apply` on the original (14 items added), exit 0 on the copy.
- Correction 1 was reviewed by a fresh agent: PASS, no finding in its range. Its focused tests, the foundation check, the instruction files check and Prettier passed. No walk: nothing a user sees changes.
- Directories of earlier tasks that the cleanup left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes) and `base` (detached, a base copy named for no task).

## Foundation entries

- D-931 (the cycle's): the whole styleguide holds at most 170 000 characters; only a change of the decision, with its reason, raises the limit, once nothing repeated is left, and no rule is moved out of the repository.
  - complies: a change that makes room for a new requirement by removing text the styleguide repeats
  - violates: the limit its test holds raised with this decision unchanged; rules of the styleguide moved into a note outside the repository to make room
  - `tests/quality/test_styleguide_length.py` holds the limit by a `decision:` line; the pair stands for the part no test holds.
- D-932 (the cycle's): tables of `guidelines/*.md` carry no aligning spaces, and Prettier does not format those files.
  - complies: a change that adds a file to `guidelines/`, with the folder still left out of Prettier's formatting
  - violates: the line that leaves `guidelines/` out of Prettier removed or narrowed, so that Prettier formats a file of guidelines
  - `tests/quality/test_guideline_tables.py` holds its first sentence by a `decision:` line.
- Environment fact `prettier-markdown-table-columns` (the cycle's): Prettier pads the cells of a Markdown table it formats unless `proseWrap` is `never`; D-932 rests on it.
- Part map (row 3): `build-tools` also holds `.prettierignore`.
- Settlements to record, row 2: the general rule "What a general rule holds" in the styleguide, with *Decision* D-931.

## Minor findings

none open; the three of the review of the whole change were fixed in correction 1.

## Findings outside the task's scope

- A styleguide rule and a screen test disagree: the rule calls the resource headers of "Co daje" group headings with no bar, while `tests/view/map-catalog.test.mjs:606` asserts the look of a section heading, with the bar. (`guidelines/styleguide-browser-view.md`, "Section headings, group headings and cards".)
- Comments cite an earlier task's record, which `guidelines/testing.md` forbids. (`tests/view/shared-controls.test.mjs` lines 858, 1642, 5039, 5188.)

## Course of the cycle

- **Task and sources:** shorten the general rules of the styleguide; an independent task, its document accepted 2026-12-26, base 238c6ce5.
- **Process pin:** 41f4444b9a8248a4437b48307309dd4c0c208073, unchanged.
- **Spec:** none; the task left no design choice open.
- **Route:** planned slices, since one agent could not hold the reading and the change.
- **Plan:** one foundation entry and eleven slices (in the record).
- **Choices:** eight of the plan and three of the cycle, in the record's table of questions.
- **Blocking findings left:** none.
- **Record:** [at 0c2606bf8f0a4fa2bf1fcf8337f670de5fe346a5](https://github.com/mariusznazar/loop2/tree/0c2606bf8f0a4fa2bf1fcf8337f670de5fe346a5/docs/task-cycles/skrocic-przewodnik-wygladu)
