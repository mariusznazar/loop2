**State: ready** — two questions about making long checks faster wait for your answer; neither blocks the merge.

## What you will see

The player sees no change: no screen text, no behaviour and no saved game changes. The game now asks one point for the temperature that cools the body and for the silenced skills, and that point answers for the place where the character stands. On a game map the answer is the map's, as before. On a tile of the journey world it is the tile's temperature and the skills its land silences, never those a single map silences on top. Nobody walks that world yet.

The same map runs give the same result before and after the change: 109,500 runs on each side, compared value by value, none differed. The full measurement before the change was ordered at the start of the task: https://github.com/mariusznazar/loop2/actions/runs/53014416999. The one after it was ordered when this request opened: https://github.com/mariusznazar/loop2/actions/runs/53028985271. Neither holds back the merge.

### Underneath

A new small module holds the point, and the rules of a going run and the run screen ask it; screens and rules used before a character is on a map still ask the map.

## For you to decide

### Needed from you

none

### Fix or let through

1. The comparison of map runs before and after a change of the rules took 36 minutes, part of it waiting for a free place on this computer; whoever works with the process waits that long each time such a change is proved, and how many other test runs went beside it was not counted. Making a task of speeding it up costs a later session; it already runs in parallel, so the task would start by finding where the time goes; undoing it costs nothing. Letting it through keeps the wait; undoing it costs nothing. I recommend letting it through, since a proof of this kind is made rarely. Its weak point: the next tasks of this project change the same rules and may each pay it. Make a task of it?
2. All the game's own tests run together took 43 minutes on this computer while other work went on beside them; whoever works with the process waits that long when running them by hand, and how many other test runs went beside it was not counted. Making a task of speeding them up costs a later session; they already run two at a time, a limit set because the computer is shared, so the task would start by finding the slow files; undoing it costs nothing. Letting it through keeps the wait; undoing it costs nothing. I recommend letting it through, since the run before a merge happens on the server and not here. Its weak point: agents still run large batches of tests here while they work. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Some new tests, and two older ones, are now marked as holding sentences of decisions: the temperature and the silenced skills on a journey, that a journey does not take over what only a map silences, that a silenced craft stops the power of enchanted things, and that one weapon enchantment takes one turn of the creature. A later change that breaks one of these sentences now fails a test. The other way was to leave them to be checked by hand.

## Cost

About 1 hour 43 minutes of working time up to the opening of this request, 44 million tokens, most of them cached input (claude-opus-5-6 for the agents that made and reviewed the change, claude-sonnet-5-6 for the orchestrator), and two rounds of fixes with their reviews: three small findings, and one blocking finding about what the foundation says is unchecked, which was already fixed when it was raised. The table of stages is in the record.

## How to merge

Merge with a merge commit, so that the commit which holds the record of the work stays reachable.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czekają dwa pytania o przyspieszenie długich sprawdzeń; żadne nie blokuje scalenia.

## Co zobaczysz

Gracz nie widzi żadnej zmiany: nie zmienia się żaden napis, żadne zachowanie ani zapis gry. O temperaturę, która chłodzi ciało, i o wyciszone umiejętności gra pyta teraz w jednym punkcie, który odpowiada dla miejsca, w którym stoi postać. Na mapie gry odpowiada mapa, jak dotąd. Na kafelku świata podróży to temperatura kafelka i umiejętności, które wycisza jego kraina, nigdy te, które dodatkowo wycisza pojedyncza mapa. Po tym świecie nikt jeszcze nie chodzi.

Te same przejścia map dają przed zmianą i po niej ten sam wynik: 109 500 przejść po każdej stronie, porównanych co do wartości, i żadne się nie różni. Pełny pomiar przed zmianą został zamówiony na początku zadania: https://github.com/mariusznazar/loop2/actions/runs/53014416999. Pomiar po zmianie został zamówiony przy otwarciu tej prośby: https://github.com/mariusznazar/loop2/actions/runs/53028985271. Scalenie na żaden z nich nie czeka.

### Pod spodem

Punkt siedzi w nowym, małym module. Pytają go zasady trwającego przejścia i ekran przejścia; ekrany i zasady używane, zanim postać stanie na mapie, dalej pytają o mapę.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Porównanie przejść map przed zmianą zasad i po niej trwało 36 minut, w tym czekanie na wolne miejsce na tym komputerze; kto pracuje z procesem, czeka tyle przy każdym takim dowodzie, a liczby innych przebiegów testów obok nie liczono. Zadanie o przyspieszeniu kosztuje osobną sesję; porównanie już biegnie równolegle, więc zadanie zaczęłoby od sprawdzenia, gdzie ucieka czas; cofnięcie nic nie kosztuje. Przepuszczenie zostawia czekanie; cofnięcie nic nie kosztuje. Rekomenduję przepuścić, bo taki dowód robi się rzadko. Słaby punkt: następne zadania tego projektu ruszają te same zasady i każde może to zapłacić. Zrobić z tego zadanie?
2. Wszystkie testy samej gry puszczone razem trwały na tym komputerze 43 minuty, przy innej pracy obok; kto pracuje z procesem, czeka tyle, gdy puszcza je ręcznie, a liczby innych przebiegów testów obok nie liczono. Zadanie o przyspieszeniu kosztuje osobną sesję; testy już biegną po dwa naraz, bo komputer jest dzielony, więc zadanie zaczęłoby od znalezienia wolnych plików; cofnięcie nic nie kosztuje. Przepuszczenie zostawia czekanie; cofnięcie nic nie kosztuje. Rekomenduję przepuścić, bo przebieg przed scaleniem idzie na serwerze, nie tutaj. Słaby punkt: agenci w trakcie pracy dalej puszczają tu duże paczki testów. Zrobić z tego zadanie?

### Akceptujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

3. Kilka nowych testów i dwa starsze są teraz oznaczone jako trzymające zdania decyzji: temperaturę i wyciszone umiejętności w podróży, to, że podróż nie przejmuje tego, co wycisza tylko mapa, że wyciszone zaklinanie wyłącza moc zaklętych rzeczy, i że jedno zaklęcie broni zabiera stworzeniu jedną turę. Zmiana łamiąca któreś z tych zdań wywróci teraz test. Inną drogą było zostawić je do sprawdzania ręcznie.

## Koszt

Około 1 godziny 43 minut pracy do otwarcia tej prośby, 44 miliony tokenów, w większości z pamięci podręcznej (claude-opus-5-6 dla agentów, którzy zmianę zrobili i przejrzeli, claude-sonnet-5-6 dla prowadzącego), i dwie rundy poprawek z przeglądami: trzy drobne uwagi i jedna blokująca, o tym, co fundament nazywa niesprawdzonym, naprawiona już w chwili jej zgłoszenia. Tabela etapów jest w zapisie pracy.

## Jak scalić

Commitem scalającym, żeby commit z zapisem pracy pozostał osiągalny.

</details>

## Technical changes

The review of the whole change first passed with three Minor findings. After it read the rest of its decision index it failed the reviewed head `68c9f7d20` on one Important finding: the entries did not say that nothing checks the step onto another tile of a journey. The return step's commit `73dd123c6` had already said so, and the same reviewer passed it as the fix.

The point is `src/browser/sim/surroundings.ts`: `surroundingsHere` gives the temperature and the suppressed skills of the place where the character stands, `suppressedHere` and `skillsHere` stand on it, and `suppressedOn(mapId)` asks a map for a character not on it yet. Rules that need only the suppressed skills now take the list in place of a map's name. The list of rules a character can carry out is made anew in `passMinutes` after a change of what is suppressed, before the pick of the same minute, and the remembered search of fault marks is keyed by the suppressed skills too. No committed test holds these two recomputes: the test of a crossing between lands is left to plan task 2, and only throwaway probes of the author and the reviewer showed them working. Commits: `68a3c3088` the change, `68c9f7d20` two test callers, `74547aedb` the fix of three Minor findings, `73dd123c6` the return step, `092ce3bf2` the merge of `main` (pull request #328, no conflict).

Places checked after the merge of the carcass task (pull request #327), and again after #328:

- „Opraw” (`dressing.ts`) reads neither value itself; it gets the skills and the room of the backpack from `landing.ts`, which asks the common point. Its branches are silenced through the same skills.
- The fault mark of „Opraw” (`rule-faults.ts`) reads the map's name only for the attackers of the map, which is outside this task.
- `backpackCap` and `backpackRoom` count places and take the list of suppressed skills; every caller changed, loot and „Wynieś” among them. `places.ts` reads neither value.
- The task's list of files held, with `src/browser/view/world-area.tsx` and `balance/engine.mjs` beside it.
- Reads by a map's name that stay are places before a run (point 4 of the task): the map page, the send card, things for the way, waiting, the start, the loop, the judging, the measurement instrument and the warnings at „Restart”.
- The save version stays 48.

The full measurement ordered when this request opened runs on a tree that also holds pull request #328, which the one before does not: a difference between them may come from either.

## Checks

The final gate is the CI run on the last head of this request; its result is added here.

- **Comparison of runs** (the proof the task asks before the merge), `node compare-runs.mjs --base <checkout of 152fb7732> --change <checkout of the change> --seeds 1-500 --workers 8`: exit 0, 77 programs, 33 maps, 109,500 runs a side, the whole end state and every event compared, 0 differ. A probe with a broken temperature, with no skill suppressed and with only the powers of enchanted things not suppressed each showed differing runs. The end states alone on the reference programs did not notice the last break, so the author added three small enchanted programs and the comparison of events. It was run on the change before the fix and the merge; the fix changed comments, a test and an entry only, and it was not run again after the merge of `main`. It took 36 minutes, 7.5 of them waiting for a place; other test runs beside it were not counted.
- **All node tests** before `68c9f7d20`: exit 1, 2 of 10,058 failed, both calling a changed function by its old arguments; fixed, and their files pass. The batch was not run again here. It took 43 minutes; other test runs beside it were not counted.
- **After the merge of `main`:** type check, build, ESLint, Prettier, the guideline-table test and 1,082 tests in 88 files pass. A first run in the shared worktree failed because another agent rebuilt `dist/` during it.
- **Own-work checks:** the new tests were seen failing on deliberate breaks of the build.
- **Mutation testing** of the changed statements of the simulation: 90 mutants, 66 killed, 23 survived, 1 not covered; the survivors are the deferred crossing and conditions that stood before.
- **Not run on this computer:** the full `npm test` and the rest of `tests/quality`.
- **User interface:** nothing on a screen changes, so there is no walk and no screenshot.
- **Directories of earlier tasks** left standing by the clean-up script: `testy-karty-i-python`, branch `task/testy-karty-i-python`, uncommitted changes; `base`, detached, a copy of a base named for no task.

## Foundation entries

- D-58 — `row 1`: on a journey the body is cooled by the temperature of the tile on which the character stands. Its *Verification* now names the step onto another tile as unchecked.
- D-120 — `row 2`: on a journey the skills of the land in which the character stands are suppressed, together with the power of enchanted things where that land suppresses enchanting. Its *Verification* names the step into another land as unchecked.
- D-791 and D-1340 — *Verification* alone: the parts named there as unchecked are now held by tests. No meaning changed.
- Tests holding sentences by a line `decision:`, added: D-58, D-1340 and D-120 in `tests/sim/surroundings.test.mjs`, D-120 in `tests/sim/suppression-effects.test.mjs`, D-791 in `tests/sim/weapon-powers.test.mjs`.
- No invariant test, surface or *Violated* mark changed.

## Minor findings

- The *Verification* of D-120 names a moment its binding sentences do not state. Reviewer of the return step: "The unchecked part of D-120 names a moment that its binding sentences do not state" — `foundations/decisions.md`, D-120, "changes with the step into another land, before the next program pick". It matters little: the moment follows from the task.

## Findings outside the task's scope

- One older decision still gives the cooling by the map's temperature alone; nothing is wrong today, since nobody walks a journey yet, and plan task 2 should take it together with D-71. Reviewer of the whole change: "D-387 still gives the cooling by the map's temperature alone" — `foundations/decisions.md`, D-387, "d is the degrees by which its map's ambient temperature lies below 20 °C (D-58)".

## Course of the cycle

- **Task and sources:** one point for the temperature and the suppressed skills of the place where the character stands; plan item `zasady-z-kafelka` of the plan of project 7; base `152fb7732`.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, not moved.
- **Spec:** none; the settlements of the task left no open design choice.
- **Route:** one author without a plan: one rerouting of reads through one point.
- **Plan:** none.
- **Choices:** 4 choices of the agents, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added by the commit linked here after the request opens.
