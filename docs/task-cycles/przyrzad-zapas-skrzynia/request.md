**State: ready** — the change is reviewed; three questions about slow checks wait for your answer, and none of them blocks the merge.

## What you will see

The tool that measures whether maps are well balanced now gathers for its programs only what their chest still lacks. Before, the chest filled up with hides and fangs that nobody asked for, the sticks never got in, and programs with a club played without it. All four such programs now get a full stock on the two maps where they could not, so several maps turn out to be easier than the tool said:

| Map | Before | After |
|---|---|---|
| Martwa strefa | 25.8 % | 80.4 % |
| Martwa strefa II | 16.2 % | 71 % |
| Martwa strefa III | 4.4 % | 38 % |
| Zbocze III | 84.4 % | 95.8 % |
| Las — jar II | 89.6 % | 94 % |
| Zbocze II | 96.6 % | 99.4 % |
| Las — wataha III | 91 % | 93 % |
| Las — matecznik | 77.2 % | 79 % |
| Las — jar III | 82.2 % | 83.6 % |
| Zbocze | 81 % | 80.6 % |

The other 27 maps show the same result. Every map meets every condition. The measurement took 8629 seconds of processor time against 9153 before, measured side by side with six threads each (wall time 1444 against 1528 seconds). The game itself and the programs do not change. Whether these maps are now too easy and need other numbers is your decision after the merge.

### Underneath

A run that gathers stock now leaves on the map what the chest already has enough of, and a map whose chest came to be full gets a second try under that rule.

## For you to decide

### Needed from you

none

### Fix or let through

1. The measurement of all maps lasted up to 29 minutes here (two copies side by side; other runs beside it were not counted). Whoever changes the game's numbers waits that long for the result. Make a task of speeding it up: it costs a cycle of its own, and it can be dropped at any time at no cost; whether it can be made more parallel than it is now, on several threads, is not known, so the task starts by finding out. Let it through: nothing now, the wait stays. I recommend making the task, since this measurement comes back with every balance change; the weak point is that there may be little left to gain. Make a task of it? (Checks, 7)
2. The thorough measurement narrowed to two maps lasted about 17 minutes on eight threads. It is run rarely, by an agent checking one change. Make a task of speeding it up: a cycle of its own, undone at no cost, and the maps being measured one after another suggests, without proof, that they could run side by side. Let it through: the wait stays when someone runs it again. I recommend letting it through, since it is rare; the weak point is that the same speed-up could also help the measurement of item 1. Make a task of it? (Checks, 7)
3. A one-off script that checked the stocks of the four club programs lasted about 18 minutes. It was written for this change and is not part of the product. A task for it costs a cycle and would speed up a script nobody runs again; letting it through costs nothing. I recommend letting it through; the weak point is that a similar check written later will be as slow. Make a task of it? (Checks, 7)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. A new written rule of the project, in place of an addition to the existing one, which had no room left: a run that gathers stock for a second try or with help from a second map brings out only what the chest lacks of all the needs added together; a map whose chest filled up gets a second try before help is asked from another map; and the last top-up also restores what the second map can give. The rule also names, with examples, the parts no test checks: that only a full chest gives a second try, that each such map gets one, that a list of things to take counts as written, and that the last top-up asks nothing of a map that lays a thing at zero density.
5. The older rule about how stock is gathered now only points to the new one.
6. New tests hold the parts of the new rule, and two older tests changed their expected numbers, because runs now leave behind what is not needed.

## Cost

About 1 hour 40 minutes of agents' and orchestrator's working time up to this description, plus two measurements of about 30 minutes each, run while agents worked or waited. About 36 million tokens (34 million of them read from a cache), on Claude Sonnet 5.6 and Claude Opus 5.6. Two review rounds with a fix each. Table of stages: LINK_STAGES. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła przegląd; trzy pytania o wolne sprawdzenia czekają na Twoją odpowiedź i żadne nie wstrzymuje scalenia.

## Co zobaczysz

Narzędzie, które sprawdza, czy mapy są dobrze wyważone, zbiera teraz dla swoich programów tylko to, czego w skrzyni jeszcze brakuje. Wcześniej skrzynia zapełniała się skórami i kłami, o które nikt nie prosił, patyki się nie mieściły i programy z tłukiem grały bez niego. Wszystkie cztery takie programy mają teraz pełny zapas na obu mapach, na których go nie miały, więc kilka map okazuje się łatwiejszych, niż pokazywało narzędzie:

| Mapa | Przed | Po |
|---|---|---|
| Martwa strefa | 25,8 % | 80,4 % |
| Martwa strefa II | 16,2 % | 71 % |
| Martwa strefa III | 4,4 % | 38 % |
| Zbocze III | 84,4 % | 95,8 % |
| Las — jar II | 89,6 % | 94 % |
| Zbocze II | 96,6 % | 99,4 % |
| Las — wataha III | 91 % | 93 % |
| Las — matecznik | 77,2 % | 79 % |
| Las — jar III | 82,2 % | 83,6 % |
| Zbocze | 81 % | 80,6 % |

Pozostałe 27 map ma ten sam wynik. Każda mapa spełnia każdy warunek. Pomiar zajął 8629 sekund czasu procesora wobec 9153 przed zmianą, mierzone obok siebie po sześć wątków (czas zegarowy 1444 wobec 1528 sekund). Sama gra i programy się nie zmieniają. Czy te mapy są teraz za łatwe i wymagają innych liczb, rozstrzygasz po scaleniu.

### Pod spodem

Wyprawa po zapas zostawia teraz na mapie to, czego skrzynia ma już dość, a mapa, której skrzynia się zapełniła, dostaje drugą próbę z tą regułą.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Pomiar wszystkich map trwał tu do 29 minut (dwie kopie obok siebie; innych przebiegów obok nie liczono). Tyle czeka na wynik każdy, kto zmienia liczby gry. Zadanie o przyspieszeniu: kosztuje osobny cykl, można je w każdej chwili porzucić bez kosztu; czy da się go zrównoleglić bardziej niż teraz (na wątki), nie wiadomo, więc zadanie zaczyna się od sprawdzenia tego. Przepuścić: dziś nic, czekanie zostaje. Zalecam zadanie, bo ten pomiar wraca przy każdej zmianie balansu; słaby punkt: może niewiele być do zyskania. Zrobić z tego zadanie? (Checks, 7)
2. Dokładny pomiar zawężony do dwóch map trwał ok. 17 minut na ośmiu wątkach. Uruchamia się go rzadko, gdy agent sprawdza jedną zmianę. Zadanie o przyspieszeniu: osobny cykl, porzucenie bez kosztu, a to, że mapy liczą się jedna po drugiej, sugeruje bez dowodu, że mogłyby iść obok siebie. Przepuścić: czekanie zostaje, gdy ktoś puści go znowu. Zalecam przepuścić, bo jest rzadki; słaby punkt: to samo przyspieszenie mogłoby pomóc też pomiarowi z punktu 1. Zrobić z tego zadanie? (Checks, 7)
3. Jednorazowy skrypt, który sprawdzał zapasy czterech programów z tłukiem, trwał ok. 18 minut. Powstał na potrzeby tej zmiany i nie jest częścią produktu. Zadanie kosztuje cykl i przyspieszałoby skrypt, którego nikt już nie puści; przepuszczenie nie kosztuje nic. Zalecam przepuścić; słaby punkt: podobne sprawdzenie napisane później będzie tak samo wolne. Zrobić z tego zadanie? (Checks, 7)

### Przyjmujesz, scalając

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Nowa zapisana reguła projektu zamiast dopisku do istniejącej, w której zabrakło miejsca: wyprawa po zapas w drugiej próbie albo z pomocą drugiej mapy wynosi tylko to, czego skrzyni brakuje do zsumowanych potrzeb; mapa z zapełnioną skrzynią dostaje drugą próbę, zanim poprosi o pomoc inną mapę; końcowe uzupełnienie przywraca też to, co może dać druga mapa. Reguła wymienia też z przykładami części, których nie sprawdza żaden test: że drugą próbę daje tylko pełna skrzynia, że dostaje ją każda taka mapa, że lista „Zabierz” liczy się dosłownie i że końcowe uzupełnienie nie prosi o nic mapy, która kładzie rzecz z zerową gęstością.
5. Starsza reguła o zbieraniu zapasu tylko odsyła do nowej.
6. Nowe testy trzymają części nowej reguły, a dwa starsze mają zmienione oczekiwane liczby, bo wyprawy zostawiają teraz to, co niepotrzebne.

## Koszt

Ok. 1 godz. 40 min pracy agentów i prowadzącego do chwili tego opisu oraz dwa pomiary po ok. 30 minut, puszczone w czasie pracy lub czekania. Ok. 36 milionów tokenów (34 miliony z pamięci podręcznej), na Claude Sonnet 5.6 i Claude Opus 5.6. Dwie rundy przeglądu, każda z poprawką. Tabela etapów: LINK_STAGES. Katalogi wcześniejszych zadań dalej stoją, bo skrypt nie mógł stwierdzić, że nie są potrzebne; nic w tej prośbie na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal z commitem scalającym, żeby odsyłacz do zapisu cyklu dalej działał.

</details>

## Technical changes

The stock of a list „Zabierz” in the balance instrument could not be filled where a candidate's chest came to be full of things no list asks. `balance/stock.mjs`: a run of a second or fed attempt cuts its bring list to what the chest lacks of the summed needs; a candidate whose chest came to be full gets a second one-map attempt before any fed one; the closing fill also restores the candidate's own items the supplier's map lays; each list of such an attempt is its own chunk of the threads (`bfe88d43`, `91fcb4fe`, the latter the fix of two Minor findings). `balance/lines.mjs`, `progression.mjs`, `threads.mjs`: comments. Both copies of the `loop2-balance` skill, `foundations/decisions.md` and `tests/balance/progression-feed.test.mjs`.

The whole table of the quick measurement, best share and best program of every map:

| Map | Before | After |
|---|---|---|
| Skraj lasu | 97 % (P4) | 97 % (P4) |
| Las | 94 % (P7) | 94 % (P7) |
| Las — głębiej | 92.8 % (P28) | 92.8 % (P28) |
| Las — wataha | 46.6 % (P28) | 46.6 % (P28) |
| Las — głębiej II | 90 % (P28) | 90 % (P28) |
| Las — głębiej III | 81.8 % (P28) | 81.8 % (P28) |
| Las — głębiej IV | 68.2 % (P28) | 68.2 % (P28) |
| Las — wyręb | 83 % (P36) | 83 % (P36) |
| Las — wyręb II | 80.8 % (P43) | 80.8 % (P43) |
| Pustkowie | 100 % (P33) | 100 % (P33) |
| Pustkowie — legowisko | 98 % (P35) | 98 % (P35) |
| Pustkowie — legowisko II | 94.8 % (P35) | 94.8 % (P35) |
| Pustkowie II | 96.2 % (P33) | 96.2 % (P33) |
| Pustkowie III | 91.8 % (P22) | 91.8 % (P22) |
| Zbocze | 81 % (P37) | 80.6 % (P37) |
| Zbocze — grań | 99 % (P39) | 99 % (P39) |
| Zbocze — grań II | 94.2 % (P39) | 94.2 % (P39) |
| Zbocze — grań III | 85.4 % (P39) | 85.4 % (P39) |
| Zbocze II | 96.6 % (P37) | 99.4 % (P37) |
| Zbocze III | 84.4 % (P37) | 95.8 % (P37) |
| Las — polana | 43.2 % (P49) | 43.2 % (P49) |
| Las — polana II | 49.8 % (P53) | 49.8 % (P53) |
| Zbocze — rumowisko | 21.8 % (P50) | 21.8 % (P50) |
| Zbocze — rumowisko II | 13.8 % (P54) | 13.8 % (P54) |
| Zbocze — przełęcz | 25.4 % (P51) | 25.4 % (P51) |
| Zbocze — przełęcz II | 21.8 % (P51) | 21.8 % (P51) |
| Las — wilczy trop | 23 % (P52) | 23 % (P52) |
| Las — wilczy trop II | 17.8 % (P55) | 17.8 % (P55) |
| Las — matecznik | 77.2 % (P41) | 79 % (P42) |
| Las — jar | 99.8 % (P38) | 99.8 % (P37) |
| Martwa strefa | 25.8 % (P43) | 80.4 % (P24) |
| Martwa strefa II | 16.2 % (P43) | 71 % (P24) |
| Martwa strefa III | 4.4 % (P43) | 38 % (P24) |
| Las — jar II | 89.6 % (P37) | 94 % (P37) |
| Las — jar III | 82.2 % (P43) | 83.6 % (P37) |
| Las — wataha II | 100 % (P31) | 100 % (P31) |
| Las — wataha III | 91 % (P37) | 93 % (P37) |

## Checks

1. The final gate is the CI run on the last head of this request. CI_RESULT
2. The full gate was not run on the computer of the cycle, by the human's instruction.
3. Focused checks by agents on the reviewed code: 153 tests of ten files of `tests/balance/` pass; the invariant tests of file writes and repeatability, the foundation check, the instruction check, ESLint, Prettier and the size rule pass.
4. Which measurement the table and the times come from, and what happened: during the review, the reviewer's `npm ci` ran by mistake in the worktree while the first measurement pair was running and deleted part of `node_modules`, which the reviewer copied back. That pair also ran beside the reviewer's mutation tests. It was therefore not used: dependencies were reinstalled with `npm ci` and a second pair was run, base `56dd272b` and head side by side, `progression --jobs 6`, both exit 0, with no tests of the cycle beside it (commands of other work on the same computer were not controlled). The table and times above are that second pair. When it started, the tree held an uncommitted edit of a foundation entry and of a comment in a test file; the measured code is that of `42c24119`, unchanged since. Its tables equal those of the first pair to the character.
5. The stocks of the four club programs on Las — matecznik and Martwa strefa, seeds 1 to 500, were checked once more on the final code (`52c9e185`): all eight full, shares and piece counts equal to the author's probe on the first head; that run also lasted about 18 minutes.
6. Own-work checks: the author named the CPU time as the requirement most likely unmet; the measurement shows it met. The walk of the author showed the stocks and conditions on the two maps; all maps were checked by the orchestrator's measurement.
7. Checks over 15 minutes: the measurement of all maps, 29 minutes at the longest (first pair, at `56dd272b` and `6f960394`; the second pair 25 minutes); `npm run --silent balance -- progression --maps forestLair,deadZone --full --jobs 8`, about 16 to 17 minutes (author, `bfe88d43`); the stock probe, about 18 minutes (author). Other gate runs beside them: not counted.
8. Checks of the description and the record: RECORD_CHECKS
9. Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy named for no task, which goes only with the directory that holds it).

## Foundation entries

- **D-952** (new, the cycle's, with rows 1 to 4 of the task's settlements): a run of a second or fed stock attempt brings out only what the chest lacks of the summed needs; a candidate whose chest came to be full gets a second one-map attempt before any fed one; the closing fill also restores the candidate's own items that the supplier's map lays. Pairs added by the cycle, word for word:
  - complies: no second attempt on a candidate whose first one ended with room in the chest; a second attempt for each of two candidates whose first attempts ended with a full chest
  - violates: a second attempt on every candidate where no list is held whole; a second attempt for one of those two candidates alone; a list „Zabierz” of a supplier that names a thing counted as the ingredients of that thing
  - the fix of the return step's review added one more pair on each side, about an own item the supplier's map holds at a density of 0 alone; it stands in *Verification* of the entry.
- **D-477** (the cycle's correction): derives from D-952, one sentence of rationale points there. Its binding sentences are unchanged.
- Tests with a line `decision:`: new tests in `tests/balance/progression-feed.test.mjs` quote sentences of D-952; two older tests of the file changed their expected numbers.

## Minor findings

1. From the review of the return step: no test carries a line `decision: D-952` for "The list and what a fill brings the chest to count as their raw ingredients", although `tests/balance/progression-feed.test.mjs` (the test of a fed candidate's thing made of raw ingredients) and `tests/balance/progression-character.test.mjs` hold it.
2. From the review of the return step: the comment above the test of the first attempts in `tests/balance/progression-feed.test.mjs` names a symptom the test does not show ("which would leave no chest full"; it fails on the number of runs).
3. From the review of the fix of the return step: *Verification* of D-952 says the map "holds" an item at a density of 0 where the sentence says "lays".

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** an independent task: the measurement brings into the chest only what it lacks. Its questions were answered by the day's advisor on 2026-12-25 and not confirmed by you.
- **Process pin:** `41f4444b9a8248a4437b48307309dd4c0c208073`, unchanged.
- **Spec:** none; the task settled its choices.
- **Route:** one author without a plan; the change is one file of the instrument with its tests and entries.
- **Plan:** none.
- **Choices:** 3 other choices of the cycle, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** LINK_RECORD
