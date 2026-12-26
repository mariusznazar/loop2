**State: ready** — one item under "Fix or let through" waits for your answer; the rest you only accept by merging.

## What you will see

The game looks and works as before. What changes is what an agent reads before it changes a screen.

- The general rules of the styleguide went from about 146 thousand characters to 81 thousand (the target was at most 110 thousand), and the whole styleguide from 196 thousand to 131 thousand. These figures leave out the spaces that aligned the tables.
- Those spaces are gone from all guideline files, and a test keeps them from coming back. The five files read before a screen change now hold about 105 thousand tokens, down from 197 thousand.
- The whole styleguide now has a length limit of 170 thousand characters, held by a test, and a rule that says when a sentence may be removed and what may be added.

### Underneath

A sentence was removed only where a decision, an invariant, another rule or a test already says it, or where it only described the code. In the game's code only five comments changed.

## For you to decide

### Needed from you

none

### Fix or let through

1. Six small flaws stayed unfixed. An agent that changes a screen may feel them; a player will not. One styleguide rule does not point to the decision that holds the arrows of a trip plan position. One new decision names no source for how the formatting tool behaves. A comment in a screen test cites only the record of an older task. Already there before this change: a code comment names a styleguide rule that does not exist, and a list in the styleguide ends with a dangling phrase. Also already there: the contrast test skips one pair, grey description text on the track of a switched-off switch, so a change that made it unreadable would pass the tests. Ways: fix all of them here (one more round of correction with its review, about ten minutes; undoing it costs nothing); make one task of them (a later session; undoing it costs nothing); let them through (nothing today; the contrast gap can show later as unreadable text). I recommend a task, since none of them loses a requirement and the contrast test deserves its own check. Its weak point: small fixes made as a separate task tend to wait long. Fix them here, make a task, or let them through? (Minor findings; Findings outside the task's scope)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The list of every removed sentence with the place where it stands now is too long for this description, so it is linked in the record of the cycle instead of copied here.
3. No tool can prove that another text covers a removed sentence. Each removal was judged by reading, and the independent review compared a sample with the named places; for the rest it confirmed only that the place exists.
4. A new decision puts a limit on the length of the whole styleguide: at most 170 thousand characters, raised only by changing the decision, with a reason, once nothing repeated is left, and no rule is moved out of the repository. The shortened file left enough room, so the number stayed as you gave it. It comes with two examples written by the cycle (Foundation entries). (Foundation entries)
5. A second new decision says that tables in guideline files carry no aligning spaces and that the formatting tool leaves those files alone. The task meant this to live only in the code and a test, but the product's own rule says a test may not hold a requirement that no decision states, so the cycle wrote the decision rather than change that rule. The answer about the tables in the task was given for you by the day's advisor and you have not confirmed it. (Foundation entries)
6. Two new tests hold those two decisions: one fails when padding returns to a table, one when the styleguide passes the limit.
7. The new rule on what a general rule holds does not repeat that a sentence which stays may be written shorter; the process already says it.

## Cost

About 1 hour 32 minutes of work by 18 agent runs, about 107 million tokens, almost all of them read from cache: the middle model about 94 million, the strongest about 11 million, the cheapest under 2 million. Two rounds of correction after reviews: one for three small remarks, one for a broken product rule about tests. The table of stages is in the record of the cycle.

## How to merge

Merge with a merge commit, so that the link to the record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — jeden punkt w „Poprawić czy przepuścić” czeka na Twoją odpowiedź; resztę przyjmujesz samym scaleniem.

## Co zobaczysz

Gra wygląda i działa jak przedtem. Zmienia się to, co agent czyta, zanim zmieni ekran.

- Reguły ogólne przewodnika wyglądu spadły z ok. 146 tys. znaków do 81 tys. (cel: najwyżej 110 tys.), a cały przewodnik ze 196 tys. do 131 tys. Liczby nie obejmują spacji, które wyrównywały tabele.
- Te spacje zniknęły ze wszystkich plików wytycznych i test pilnuje, żeby nie wróciły. Pięć plików czytanych przed zmianą ekranu ma teraz ok. 105 tys. tokenów zamiast 197 tys.
- Cały przewodnik ma limit 170 tys. znaków, którego pilnuje test, oraz regułę mówiącą, kiedy zdanie wolno usunąć i co wolno dopisać.

### Pod spodem

Zdanie znikało tylko wtedy, gdy mówi to już decyzja, niezmiennik (zasada, której pilnuje produkt), inna reguła albo test, lub gdy tylko opisywało stan kodu. W kodzie gry zmieniło się jedynie pięć komentarzy.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. Zostało sześć drobnych usterek. Może je odczuć agent zmieniający ekran, gracz ich nie zobaczy. Jedna reguła przewodnika nie wskazuje decyzji, która trzyma strzałki przy pozycji planu wyprawy. Jedna nowa decyzja nie podaje źródła tego, jak zachowuje się formatowanie. Komentarz w teście ekranu powołuje się tylko na zapis starego zadania. Były już przed tą zmianą: komentarz w kodzie wskazuje regułę przewodnika, której nie ma, a lista w przewodniku kończy się urwanym zwrotem. Także wcześniejsze: test kontrastu pomija jedną parę, szary tekst opisu na torze wyłączonego przełącznika, więc zmiana, po której byłby nieczytelny, przeszłaby testy. Drogi: (a) poprawić tutaj — jeszcze jedna runda poprawki z przeglądem, ok. 10 minut, cofnięcie nic nie kosztuje; (b) zrobić z tego jedno zadanie — późniejsza sesja, cofnięcie nic nie kosztuje; (c) przepuścić — dziś nic, luka w kontraście może kiedyś wyjść jako nieczytelny tekst. Polecam (b), bo żadna z usterek nie gubi wymagania, a test kontrastu zasługuje na osobne sprawdzenie. Słaby punkt: drobiazgi w osobnym zadaniu długo czekają. Poprawić tutaj, zrobić zadanie czy przepuścić?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Lista wszystkich usuniętych zdań z miejscem, w którym stoją teraz, jest za długa na opis zgłoszenia, więc jest podlinkowana w zapisie cyklu.
3. Żadne narzędzie nie udowodni, że inny tekst obejmuje usunięte zdanie. Każde usunięcie oceniono przez lekturę, a niezależny przegląd porównał próbkę ze wskazanymi miejscami; dla reszty sprawdził tylko, że miejsce istnieje.
4. Nowa decyzja ustala limit całego przewodnika: najwyżej 170 tys. znaków, podnoszony tylko zmianą decyzji, z powodem, gdy nie ma już powtórzeń, a reguł nie wynosi się poza repozytorium. Po skróceniu zapas był wystarczający, więc liczba została. Cykl dopisał do niej dwa przykłady.
5. Druga nowa decyzja mówi, że tabele w wytycznych nie mają spacji wyrównujących, a formatowanie tych plików nie rusza. Zadanie chciało to trzymać tylko w kodzie i teście, ale reguła produktu zabrania testu dla wymagania, którego nie ma w żadnej decyzji, więc cykl ją dopisał, zamiast zmieniać tę regułę. Odpowiedź o tabelach w zadaniu dał za Ciebie doradca dnia i jej nie potwierdziłeś.
6. Dwa nowe testy pilnują tych decyzji: jeden nie przechodzi, gdy w tabeli wróci wyrównanie, drugi, gdy przewodnik przekroczy limit.
7. Nowa reguła o tym, co trzymają reguły ogólne, nie powtarza, że zdanie zostające wolno zapisać krócej; mówi to już sam proces.

## Koszt

Ok. 1 godz. 32 min pracy, 18 uruchomień agentów, ok. 107 mln tokenów, prawie wszystkie czytane z pamięci podręcznej: model średni ok. 94 mln, najmocniejszy ok. 11 mln, najtańszy poniżej 2 mln. Dwie rundy poprawek po przeglądach: jedna na trzy drobne uwagi, jedna na złamaną regułę produktu o testach. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Scal z commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- Tables of nine guideline files without column padding, `.prettierignore` with `guidelines/`, its line in the part map, and `tests/quality/test_guideline_tables.py`.
- The general rules of `guidelines/styleguide-browser-view.md` shortened in eight commits, grouped by the rules they cover.
- New general rule "What a general rule holds", D-931 and `tests/quality/test_styleguide_length.py`.
- Five comments under `src/browser/kitchen-sink/` no longer say a reason stands "in the words of the styleguide's rule"; one stale pointer to the styleguide removed from a comment in `tests/view/shared-controls.test.mjs`.
- Fixes: a removed sentence restored and missing decision numbers added after the review (074025d7); D-932 and the test's `decision:` line (ab79e3a7).

Lengths, in Unicode characters, at the base 238c6ce5 and finished:

| What | Base, as in the file | Base, padding left out | Finished |
|---|---|---|---|
| General rules of the styleguide | 183710 | 146418 | 81227 |
| Whole styleguide | 234344 | 196043 | 130852 |
| The five guideline files together | 493198 | — | 262825 |

In tokens (characters divided by 2.5) the five files came to 197 thousand at the base, 131 thousand with the padding left out, and 105 thousand finished.

Every removed rule or sentence and the place it stands in now, or that it only described the code: `reports/removed-sentences.md` in the record (link under Course of the cycle).

## Checks

- The final gate is the CI run on the request's last head; its result is added here when it ends. The full gate was not run on the cycle's own computer.
- Focused runs on the cycle's computer passed: `tests/quality/test_guideline_tables.py`, `tests/quality/test_styleguide_length.py`, `tests/quality/test_quality_invariants.py`, `tests/view/shared-controls.test.mjs` (183 pass), the foundation check and the instruction files check.
- Both new tests were seen failing before they passed. Own-work checks: each agent's report states one; none left a requirement unmet.
- No screen changes, so no walk through the running game and no screenshot.
- One slice's agent first edited three files of the main checkout by mistake and restored them; the main checkout was checked clean.
- Form check of this description and the checks on the record: filled in after the record is committed.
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
- Part map (row 3): `build-tools` also holds `.prettierignore`.
- Settlements to record, row 2: the general rule "What a general rule holds" in the styleguide, with *Decision* D-931.

## Minor findings

- An agent reading the program editor rule is not led to the decision that holds the arrows of a trip plan position: "The removed words 'z liczbą, strzałkami i przyciskiem usunięcia' stand only in part in D-181 […] The arrows, with 'Usuń', stand in D-180, which this rule does not name. […] It blocks nothing." (*Decision* of "Program editor and the editing of a rule" in `guidelines/styleguide-browser-view.md`.)
- D-932 names no source for the behaviour of the formatting tool: *Based on* reads `none`, though the entry rests partly on Prettier aligning Markdown tables by default. (`foundations/decisions.md`, D-932.)
- A test comment cites only an earlier task's record for a card's look, which `guidelines/testing.md` forbids; the wording is older than this task. (`tests/view/shared-controls.test.mjs:918`.)

## Findings outside the task's scope

- A code comment names a styleguide rule that does not exist: "cites a styleguide rule 'The marked words' that the styleguide does not hold." (`src/browser/view/rule-row.tsx:151`.)
- The contrast test lacks a pair, so a break would pass: "its list of pairs lacks `text-secondary` on `text-disabled`, which the invariant `design-token-contrast` states with 3:1". (`tests/invariants/test_design_token_contrast.py`.)
- A list in the styleguide ends with a dangling phrase: the last item of the list of the drawings page ends with "bez rysunku;" and nothing follows it. (`guidelines/styleguide-browser-view.md`.)

## Course of the cycle

- **Task and sources:** shorten the general rules of the styleguide; an independent task, its document accepted 2026-12-26, base 238c6ce5.
- **Process pin:** 41f4444b9a8248a4437b48307309dd4c0c208073, unchanged.
- **Spec:** none; the task left no design choice open.
- **Route:** planned slices, since one agent could not hold the reading and the change.
- **Plan:** one foundation entry and eleven slices (in the record).
- **Choices:** eight of the plan and three of the cycle, in the record's table of questions.
- **Blocking findings left:** none.
- **Record:** linked after its commit.
