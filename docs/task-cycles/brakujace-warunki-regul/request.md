**State: ready** — the change is complete and reviewed; two questions below wait for your answer and neither blocks the merge.

## What you will see

Rule conditions now name what they check, and a switch under the list of conditions, above the number and the target, chooses the direction: "below / at least", "less than / at least", "empty / occupied" or "is / is not". The second direction is new: "opponent's health at least 40", "a pocket is occupied", "there is a campfire here".

- "Stock below" and "I have at least" are one condition, "Stock", known from the first exploration, starting at 8 in both directions.
- A new condition, "Free places in the backpack", lets a rule react to a full backpack ("below 1"). You get it with your first full backpack, together with "Throw away".
- "Health" now comes with the first gathered moss or the first attack, whichever happens first.
- The "!" mark now catches every condition joined with its opposite when both cannot hold, also with different numbers, and says why.
- Saved programs are carried to the new conditions and decide as before. The reference programs used to measure the maps give byte-identical results.

One known gap, as the task states: when both directions of a condition show ✗ (for example the opponent's health outside a fight), the editor does not say why.

The switch on the phone and on the computer, and the "!" mark:

<img src="https://github.com/mariusznazar/screenshots/blob/5b943694ea07757edd3d61eab5183ed320e78e28/loop2/brakujace-warunki-regul/rule-phone.png?raw=true" width="260" alt="the rule panel with the direction switch, phone"> <img src="https://github.com/mariusznazar/screenshots/blob/becca1a78649130b9c27d006e93c38641dda54b6/loop2/brakujace-warunki-regul/slice-12-marks-phone.png?raw=true" width="260" alt="rules marked with !, phone">

![the rule panel with the direction switch, computer](https://github.com/mariusznazar/screenshots/blob/5b943694ea07757edd3d61eab5183ed320e78e28/loop2/brakujace-warunki-regul/rule-computer.png?raw=true)

### Underneath

The second direction is one optional flag on a stored condition; the saved game takes a new version, so a running manual map run and earning loops end at the first load, as at every change of the saved shape.

## For you to decide

### Needed from you

none

### Fix or let through

1. A few states were never looked at in the running game, only tests hold them: the discovery band at your first full backpack, a game saved before this change loaded in the browser, the paragraph about an encounter in the end-of-game window, and the reworded description of the free-places condition. If one is wrong, you or a player meet it in the first session after the merge. Checking them in this request costs one agent session with a browser and possibly a round of review; undoing it, nothing. Making a task of it leaves them unchecked until then; undoing it, nothing. Letting it through accepts the risk; undoing it, a later correction. I recommend letting it through, since you will pass these states in ordinary play and each is held by a test. Its weak point: a test reads the words and the logic, not whether the screen looks right. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Load a game you saved before this change and open the program editor: your rules should read with the new names and keep their numbers and targets.
   2. With a character that has never had a full backpack, gather until it is full: the discovery band should name "Free places in the backpack" together with "Throw away".
   3. In the editor, open the pick of conditions, group Backpack: the free-places description should be one sentence saying that below 1 means a full backpack.
   4. Let an encounter happen during an away run and read the end window: the conditions in its paragraph should use the new names with a direction.

2. One check of the review, which alters the game's code on purpose to see whether the tests notice, ran longer than 15 minutes (17 and 18 minutes, two runs; other runs beside it were not counted). It makes a review slower, nothing a player sees. A task that speeds it up could be named "Speed up the mutation check of the tests (StrykerJS)"; it already runs in 4 processes, and whether more help is not known, so the task would start by finding out. No open task covers this. Making the task costs a later session; undoing it, nothing. Not making it keeps reviews at today's speed; undoing it, nothing. I recommend not making a task now, since the check ran once in this whole change. Its weak point: the next large change pays the same again. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Where the task gave no pattern, the cycle wrote the sentences of the "!" mark itself (a resource on the tile, free places, gear places of different grammatical gender, one condition in the group and one in the rule). The resource sentence follows the day advisor's word, which you have not confirmed. It reads in Polish like this: "Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt." The alternative was to stay silent for those pairs, which the task rules out.
4. The description of "Free places in the backpack" stood in two sentences on the mock-up you saw; the game asks for one short sentence, so they are joined: "Porównuje liczbę wolnych miejsc w plecaku z liczbą, a poniżej 1 znaczy, że plecak jest pełny."
5. A condition "at least 0" holds always, but a rule standing under such a rule gets no "!" for being covered by it: the mark is shown only where the game is certain, and it compares conditions of the same kind and direction.
6. Decisions of the game written by the cycle, beyond the ones you accepted with the task (their wording is below in "Foundation entries"): the switch and the starting direction; every condition with a number has both directions, and both fail where there is nothing to ask about; what the first moss, the first full backpack and the first exploration bring; the opponent's health is false outside a fight in both directions; "Health" comes with an attack only where no moss brought it before; the groups of the list under the new names, with free places in Backpack; "occupied" means every slot of the place is taken; the discovery example names conditions without direction or number; a condition that once disappears may be carried to one direction of another; the open row of a condition holds the switch; the name of a condition that no longer works says its direction; where several events reveal one thing, one of them proves it when a game is carried; and renames only in the remaining ones.
7. Tests that quote these decisions were changed along with the names and the second direction, the tests that check the game's rules among them.

## Cost

About 5 h 20 min of agents' working time (about 3 h of it waiting for builds, tests and browsers), 251 million tokens of which 238 million read from the cache: the middle model did the work (216 million), the strongest reviewed (35 million). Reviews: seven of single slices, one of the whole change with one round of fixes, one of the final comparison of the records with the code. The table of stages is linked under "Course of the cycle".

## How to merge

Merge with a merge commit, which keeps the commits, so the link to the cycle's record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest kompletna i przejrzana; niżej dwa pytania czekają na Twoją odpowiedź i żadne nie blokuje scalenia.

## Co zobaczysz

Warunki reguł nazywają teraz to, co sprawdzają, a przełącznik pod listą warunków, nad liczbą i celem, wybiera kierunek: „poniżej / co najmniej”, „mniej niż / co najmniej”, „puste / zajęte” albo „jest / nie ma”. Drugi kierunek jest nowy: „Zdrowie przeciwnika co najmniej 40”, „kieszeń zajęta”, „ognisko tutaj jest”.

- „Zapas poniżej” i „Mam co najmniej” to jeden warunek „Zapas”, znany od pierwszej eksploracji, z liczbą początkową 8 w obu kierunkach.
- Nowy warunek „Wolne miejsca w plecaku” pozwala regule zareagować na pełny plecak („poniżej 1”). Dostajesz go przy pierwszym pełnym plecaku, razem z „Wyrzuć”.
- „Zdrowie” przychodzi teraz z pierwszym zebranym mchem albo z pierwszą napaścią, co nastąpi wcześniej.
- Znak „!” łapie każdy warunek połączony ze swoim przeciwieństwem, gdy obu nie da się spełnić naraz, także przy różnych liczbach, i mówi dlaczego.
- Zapisane programy przechodzą na nowe warunki i decydują jak przedtem. Programy wzorcowe do pomiaru map dają wyniki identyczne co do bajta.

Jeden znany brak, zapisany w zadaniu: gdy przy obu kierunkach warunku stoi ✗ (np. zdrowie przeciwnika poza walką), edytor nie mówi dlaczego.

Przełącznik na telefonie i na komputerze oraz znak „!”:

<img src="https://github.com/mariusznazar/screenshots/blob/5b943694ea07757edd3d61eab5183ed320e78e28/loop2/brakujace-warunki-regul/rule-phone.png?raw=true" width="260" alt="panel reguły z przełącznikiem kierunku, telefon"> <img src="https://github.com/mariusznazar/screenshots/blob/becca1a78649130b9c27d006e93c38641dda54b6/loop2/brakujace-warunki-regul/slice-12-marks-phone.png?raw=true" width="260" alt="reguły ze znakiem !, telefon">

![panel reguły z przełącznikiem kierunku, komputer](https://github.com/mariusznazar/screenshots/blob/5b943694ea07757edd3d61eab5183ed320e78e28/loop2/brakujace-warunki-regul/rule-computer.png?raw=true)

### Pod spodem

Drugi kierunek to jedna opcjonalna flaga w zapisanym warunku; zapis gry dostaje nową wersję, więc trwająca ręczna wyprawa i pętle zarobkowe kończą się przy pierwszym wczytaniu, jak przy każdej zmianie kształtu zapisu.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić albo przepuścić

1. Kilku stanów nikt nie oglądał w działającej grze, trzymają je tylko testy: paska odkrycia przy pierwszym pełnym plecaku, wczytania w przeglądarce gry zapisanej przed zmianą, akapitu o spotkaniu w oknie końcowym i przerobionego opisu warunku wolnych miejsc. Jeśli któryś jest zły, trafisz na to w pierwszej sesji po scaleniu. Sprawdzenie w tym PR: jedna sesja agenta z przeglądarką i ewentualnie runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na później: zostają niesprawdzone do tego czasu; cofnięcie nic nie kosztuje. Przepuszczenie: przyjmujesz ryzyko; cofnięcie to późniejsza poprawka. Polecam przepuścić, bo przejdziesz przez te stany w zwykłej grze, a każdy trzyma test. Słaby punkt: test czyta słowa i logikę, nie to, czy ekran dobrze wygląda. Sprawdzić teraz, zrobić zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, których wynik zapisujesz jako uwagę:
   1. Wczytaj grę zapisaną przed tą zmianą i otwórz edytor programu: reguły powinny mieć nowe nazwy i zachować liczby i cele.
   2. Postacią, która nie miała jeszcze pełnego plecaka, zbieraj aż się zapełni: pasek odkrycia powinien wymienić „Wolne miejsca w plecaku” razem z „Wyrzuć”.
   3. W edytorze otwórz wybór warunków, grupę Plecak: opis wolnych miejsc to jedno zdanie, które mówi, że poniżej 1 znaczy pełny plecak.
   4. Niech w wyprawie pod Twoją nieobecność dojdzie do spotkania i przeczytaj okno końcowe: warunki w akapicie mają nowe nazwy z kierunkiem.

2. Jedno sprawdzenie w przeglądzie, które celowo psuje kod gry i patrzy, czy testy to zauważą, trwało ponad 15 minut (17 i 18 minut, dwa przebiegi; równoległych przebiegów nie liczono). Spowalnia to przegląd, gracz tego nie widzi. Zadanie mogłoby się nazywać „Przyspieszyć sprawdzanie testów przez psucie kodu (StrykerJS)”; działa już w 4 procesach, a czy więcej pomoże, nie wiadomo, więc zadanie zaczęłoby od ustalenia tego. Żadne otwarte zadanie tego nie obejmuje. Założenie zadania to późniejsza sesja; brak zadania zostawia dzisiejsze tempo; cofnięcie obu nic nie kosztuje. Polecam nie zakładać, bo to sprawdzenie poszło raz na całą zmianę. Słaby punkt: następna duża zmiana zapłaci to samo. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

3. Tam, gdzie zadanie nie dało wzoru, cykl sam napisał zdania znaku „!” (zasób na kafelku, wolne miejsca, miejsca wyposażenia o różnym rodzaju gramatycznym, jeden warunek w grupie a drugi w regule). Zdanie o zasobie jest według doradcy dnia i nie masz go potwierdzonego: „Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.” Innym wyjściem było milczenie przy tych parach, czego zadanie nie dopuszcza.
4. Opis „Wolne miejsca w plecaku” na makiecie, którą widziałeś, miał dwa zdania; gra wymaga jednego krótkiego, więc są połączone: „Porównuje liczbę wolnych miejsc w plecaku z liczbą, a poniżej 1 znaczy, że plecak jest pełny.”
5. Warunek „co najmniej 0” jest spełniony zawsze, ale reguła stojąca pod taką regułą nie dostaje „!” za przykrycie: znak stoi tylko tam, gdzie gra jest pewna, a porównuje warunki tego samego rodzaju i kierunku.
6. Decyzje gry zapisane przez cykl, poza przyjętymi z zadaniem (brzmienie niżej w „Foundation entries”): przełącznik i kierunek początkowy; każdy warunek z liczbą ma oba kierunki, a oba są niespełnione, gdy nie ma o co pytać; co przynoszą pierwszy mech, pierwszy pełny plecak i pierwsza eksploracja; zdrowie przeciwnika poza walką jest niespełnione w obu kierunkach; „Zdrowie” przychodzi z napaścią tylko, gdy nie przyniósł go mech; grupy listy z nowymi nazwami, w Plecaku także wolne miejsca; „zajęte” znaczy, że pełne są wszystkie miejsca; przykład wpisu o odkryciu podaje same nazwy; warunek, który kiedyś zniknie, może przejść na jeden kierunek innego; rozwinięty wiersz warunku ma przełącznik; nazwa niedziałającego warunku mówi swój kierunek; gdy jedną rzecz odsłania kilka zdarzeń, przy przenoszeniu zapisu wystarczy jedno; w pozostałych same nowe nazwy.
7. Testy, które cytują te decyzje, zmieniły się razem z nazwami i drugim kierunkiem, w tym testy pilnujące zasad gry.

## Koszt

Około 5 h 20 min pracy agentów (z tego około 3 h czekania na budowanie, testy i przeglądarki), 251 milionów tokenów, z czego 238 milionów czytane z pamięci podręcznej: pracę robił model średni (216 milionów), przeglądał najmocniejszy (35 milionów). Przeglądy: siedem pojedynczych kawałków, jeden całej zmiany z jedną rundą poprawek i jeden końcowego porównania zapisów z kodem. Tabela etapów jest podlinkowana w „Course of the cycle”.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, żeby link do zapisu pracy dalej działał.

</details>

## Technical changes

- **The second direction.** A stored condition may carry `opposite: true`; absent means today's direction, and kind identifiers did not change. `src/browser/sim/` judges it, checks it at the load and carries it; the direction words and groups stand in `src/browser/sim/data/conditions.ts`.
- **One stock, free places, health.** `itemAtLeast` is gone and listed among the former names as `itemBelow` with `opposite`; `backpackRoomBelow` is new; `healthBelow` is revealed by the first gathered moss or an attack (`revealedBy` may be a list). Saved game version 34.
- **The panel, the sentences, the mark.** The switch in the rule panel, the new names in the discovery band, chronicle, creature rules, tutorial and balance instrument, and the "!" for any condition with its opposite.
- **Small moves.** The gear-place helpers moved to `src/browser/sim/gear-places.ts`, so that `program.ts` stays under the size threshold.
- **Tests, decisions, guidelines.** Tests renamed and extended for the second direction; decisions of `foundations/decisions.md` revised; two guidelines lines.
- **Fix of the review of the whole change.** Its 15 Minor findings, commits `3e1f1a83`, `72e9f295`, `14ab42f6`, `32bfe3cb`, `8ba5ba83`.

## Checks

- **The full test gate** did not run on the cycle's own system, by your limit; CI on this request is the final gate, and its result is written here once it has run.
- **Focused checks** by the authors and reviewers: typecheck, build, the affected test files (630 tests after the last fix), the file-size and guideline-table quality tests, the foundation check and the instruction check with 0 errors, Prettier and ESLint.
- **Mutation testing** (StrykerJS) over the changed simulation functions: 826 mutants, 88.5 % killed, on the 28 test files that bear on the change and without load-time data mutants; the one real gap it found is closed. Runs of 17 minutes (first, stopped by the reviewer) and 17 min 30 s, on `9c535060`.
- **Reference programs:** 59 of 59 result files byte-identical to the base on seeds 1-500.
- **Carried programs:** every kind of the earlier conditions, in brackets and in a group's condition, decides as before, in a manual run and in an earning loop.
- **Walks in the running game:** by the authors of the slices that change a screen, both layouts and the keyboard; what stayed unlooked at is item 1.
- **Reading by the review of the whole change:** 23 decisions read whole, others in part; D-64 and D-142 not read, neither altered in its sentences.

## Foundation entries

Written by the cycle unless marked with a row of the task.

- D-306: a condition's name holds no direction; its pick holds the switch, which keeps number and target; a fresh pick starts in today's direction.
- D-491 (row 2): a single condition is reversed, a list or a bracket is not.
- D-376: every condition with a number has both directions; both are false with nothing to ask about; free places read the backpack, and below 1 is full. Added pair: complies "the number field of „Wolne miejsca w plecaku” taking 0 to 50 places"; violates "a number field that takes 51 places".
- D-121: the first moss also brings „Zdrowie”, the first full backpack „Wolne miejsca w plecaku”, the first exploration „Zapas”.
- D-128 (row 6): more than one event may reveal one thing; the first that happens does. The same entry names as unchecked a thing other than a condition revealed by several events.
- D-305 (row 7): the mark covers every condition with its opposite that cannot both hold, with different numbers too.
- D-423: „Zapas” is one condition, known from the first exploration, starting with Patyk and 8 in both directions. Added pair: complies "an item added at the start of the data, a new „Zapas” still starting with Patyk"; violates "an item added at the start of the data, a new „Zapas” starting with that item".
- D-151: outside combat the opponent's health is false in both directions.
- D-143: „Zdrowie” comes with the first attack only where no moss brought it.
- D-290: the four groups of the pick hold the conditions under their new names, with free places in Plecak.
- D-459: „Miejsce wyposażenia” is „puste” or „zajęte”; „zajęte” only with every slot taken.
- D-345: the example of a discovery's entry gives names with no direction or number.
- D-549: a successor of a condition may carry a direction. Added pair: complies "an element removed from the data with its entry among the former names, the data keeping nothing of it"; violates "an item removed from the data but kept there with a flag that hides it; a former name written into the code of the reader".
- D-288: the open row of a condition holds the switch.
- D-289: new names; „Zapas” stands for „Mam co najmniej”.
- D-958: ore brings „Wytwórz”; „Zapas” is known from the first exploration.
- D-547: the name of a gone condition that still has two directions in the data holds the word of its direction.
- D-548: where more than one event reveals an entry, one that carrying takes as proof is enough.
- D-125, D-140, D-175, D-316, D-380, D-404, D-455, D-772: new names only.
- D-145: its rationale says „Zdrowie” is known from the first moss or attack.
- D-178: only the description of its tests was dropped.

No invariant, glossary term, environment fact or part of the map changed; no *Violated* mark set or cleared; the foundation check lists no invariant for a corrected sentence. Test files that hold a `decision:` line changed throughout `tests/sim/`, `tests/view/` and `tests/balance/`, with the renames and the second direction.

## Minor findings

The findings of the review of the return step, which the process does not fix; none changes what a player sees.

1. Several decision records still describe their tests in the old form although those tests changed, most clearly D-118; none of those descriptions was found untrue. "A departure from the form of the template" (`foundations/decisions.md`).
2. D-128 says more than the code does: in play a list of events is read only for conditions. The sentence is the one you accepted with the task, and the record names that part as unchecked (`src/browser/sim/understanding.ts:732`).
3. D-548's new sentence does not say how a crafting among several events proves it: a held action proves a crafting only where it is its one event (`src/browser/sim/completed-understanding.ts:54`). No action has two today.
4. D-547 names as unchecked less than is unchecked: no test puts a program with a gone element into a loop or copies it (`tests/sim/gone-part-check.test.mjs:254`).

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** "loop2: brakujące warunki reguł — zaprzeczenie warunku, pełny plecak, zdrowie dostępne razem z opatrunkiem", an independent task, frozen on 2026-12-27.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`.
- **Spec:** none; the task settles names, directions, ranges, discoveries and the mark.
- **Route:** planned slices; the change spans more than one agent holds.
- **Plan:** 25 slices, two of them added on the way; in the record.
- **Choices:** in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the first publication of this description.
