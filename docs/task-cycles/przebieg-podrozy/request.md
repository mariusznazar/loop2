**State: ready** — nothing below blocks the merge; the one question, about the slow comparison, was answered by the day advisor on your behalf.

## What you will see

Nothing on any screen yet: no player can set off and nothing shows the new walk to the camp. The rules of the game now know a whole journey. A character leaves the camp with a map program into a freshly drawn, endless world, crosses the three lands, and either walks back onto the camp tile with its loot into the chest, or dies as it would on a map. Temperature and suppressed skills follow the tile it stands on; a new program action „Idź — obóz” leads home; „Zakończ” and „Restart” work as in a map run. Game maps play as before. The saved game takes version 49 and does not hold a journey yet.

### Underneath

The minute of a map run now runs on two kinds of ground: a map's list of tiles, or the endless world of a journey. A journey under way is lost on load until the next task of the plan saves it.

## For you to decide

### Needed from you

none

### Fix or let through

1. The check that map runs end the same before and after the change took about an hour on this computer. Whoever next changes how the game is computed waits that long before asking for a merge. Speeding it up in this request costs a session of work and another review; undoing it costs a revert. A task of its own costs a later session; undoing it, nothing. Letting it through keeps the hour, and it shows again at the next such change. The proposed task: "speed up the comparison of map runs". The check can run in parallel: it already splits its runs between a chosen number of processes, so the open question is where to run them (for instance on GitHub). I recommend a task, since it is a change of its own; the weak point is that such comparisons are rare. Make a task of it? The day advisor, answering on your behalf, said: let it through. (Checks, 3)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. While one character is on a journey, only that character cannot buy branches outside a pause; a manual map run closes purchases for everybody, but a journey lasts long and the others stay free. A journey does not close them for the whole game for that reason.
3. „Restart” after a successful return does not hand the fullness and nature energy of the end to the camp; only „Zakończ” does, as on a map.
4. A campfire lit on the camp tile cannot be walked back to without ending the journey, since any entry onto the camp ends it.
5. Words no screen shows yet: the refusal to change gear reads „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.”, and a rule skipped for a skill the land suppresses says „wygaszone na tej mapie” on a journey too. The next task with the journey screen can change them.
6. Foundation: on a journey the body cools by the temperature of its tile.
7. Foundation: the picture band of the headquarters shows no character who is on a journey.
8. Foundation: an action that nothing reveals yet is marked so, and a new game does not know it.
9. Foundation: a journey of one character does not close the purchases of another.
10. Foundation: on a journey, equally near tiles for „Wyczuj” and „Przywołaj” are settled by row, then column.
11. Foundation: the scene shows „Idź — obóz” as it shows „Idź — ognisko”, and the action keeps a kind of its own, since the camp is no item of the data.
12. Foundation: the map of the product's parts now says that the simulation computes the journey, not only its world.
13. Tests that quote a decision changed with it: they now quote the new sentences about journeys, and new tests hold the new sentences.

## Cost

About 3 hours of agents' work, plus the hour of the comparison. Strongest model (claude-opus-5-6) 43.3 million tokens, claude-sonnet-5-6 13.4 million, mostly read from cache. One round of fixes after the review of the whole change; four reviews, all passed with nothing blocking. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record survives. No squash and no rebase.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie wstrzymuje scalenia; na jedyne pytanie, o wolne porównanie, odpowiedział w Twoim imieniu doradca dnia.

## Co zobaczysz

Na żadnym ekranie jeszcze nic: gracz nie może wyruszyć i nigdzie nie widać nowej czynności. Zasady gry znają za to całą podróż. Postać wyrusza z obozu z programem na mapę w nowo wylosowany świat bez granic, przechodzi przez trzy krainy i albo wraca na kafelek obozu z łupem do skrzynki, albo ginie jak na mapie. Temperatura i wyciszone umiejętności zależą od kafelka, na którym stoi; nowa czynność „Idź — obóz” prowadzi do domu; „Zakończ” i „Restart” działają jak w przejściu mapy. Mapy grają się jak dotąd. Zapis gry dostaje wersję 49 i podróży jeszcze nie przechowuje.

### Pod spodem

Minuta przejścia mapy biegnie teraz na dwóch rodzajach terenu: na liście kafelków mapy albo w świecie podróży bez granic. Trwająca podróż ginie przy wczytaniu, dopóki następne zadanie planu nie doda jej do zapisu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Sprawdzenie, że przejścia map kończą się tak samo przed zmianą i po niej, trwało na tym komputerze około godziny. Kto następny przebuduje liczenie gry, będzie tyle czekał przed prośbą o scalenie. Przyspieszenie go w tej prośbie to sesja pracy i kolejny przegląd; cofnięcie to odwrócenie commita. Osobne zadanie to późniejsza sesja; cofnięcie nic nie kosztuje. Przepuszczenie zostawia godzinę i wróci ona przy następnej takiej zmianie. Proponowane zadanie: „przyspieszyć porównanie przejść map”. Sprawdzenie da się prowadzić równolegle: już dziś dzieli przebiegi między wybraną liczbę procesów, więc pytanie brzmi, gdzie je uruchamiać (na przykład na GitHubie). Polecam zadanie, bo to osobna zmiana; słaby punkt: takie porównania są rzadkie. Zrobić z tego zadanie? Doradca dnia w Twoim imieniu odpowiedział: przepuszczamy.

### Przyjmujesz, scalając

Scalenie przyjmuje poniższe; jeśli coś nie pasuje, napisz co.

2. Gdy jedna postać jest w podróży, tylko ona nie może kupować gałęzi poza pauzą; ręczne przejście mapy zamyka zakupy wszystkim, ale podróż trwa długo, więc pozostałe postacie zostają wolne.
3. „Restart” po udanym powrocie nie oddaje obozowi sytości i energii natury z końca; robi to tylko „Zakończ”, jak na mapie.
4. Do ogniska rozpalonego na kafelku obozu nie da się wrócić bez zakończenia podróży, bo każde wejście do obozu ją kończy.
5. Napisy, których żaden ekran jeszcze nie pokazuje: odmowa zmiany wyposażenia brzmi „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.”, a reguła pominięta przez wyciszoną umiejętność mówi w podróży „wygaszone na tej mapie”. Może je zmienić zadanie z ekranem podróży.
6. Fundament: w podróży ciało stygnie według temperatury swojego kafelka.
7. Fundament: pasek z obrazkiem w Siedzibie nie pokazuje postaci będącej w podróży.
8. Fundament: czynność, której nic jeszcze nie odsłania, ma takie oznaczenie i nowa gra jej nie zna.
9. Fundament: podróż jednej postaci nie zamyka zakupów innej.
10. Fundament: w podróży remisy równie bliskich kafelków dla „Wyczuj” i „Przywołaj” rozstrzyga wiersz, potem kolumna.
11. Fundament: scena pokazuje „Idź — obóz” tak jak „Idź — ognisko”, a czynność ma własny rodzaj, bo obóz nie jest rzeczą z danych.
12. Fundament: mapa części produktu mówi teraz, że symulacja liczy podróż, nie tylko jej świat.
13. Testy cytujące decyzje zmieniły się razem z nimi: cytują nowe zdania o podróży, a nowe testy je pilnują.

## Koszt

Około 3 godzin pracy agentów i godzina porównania. Najmocniejszy model (claude-opus-5-6) 43,3 mln tokenów, claude-sonnet-5-6 13,4 mln, głównie odczyt z pamięci podręcznej. Jedna runda poprawek po przeglądzie całej zmiany; cztery przeglądy, wszystkie bez uwag blokujących. Zostały katalogi wcześniejszych zadań, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Commitem scalającym, żeby przetrwał link do zapisu cyklu. Bez squasha i rebase'u.

</details>

## Technical changes

- The journey itself: `journey.ts` sets off, restarts, ends, pauses and advances it; `GameState.journey` holds it and the writer of the saved game leaves it out.
- One ground for maps and journeys: `ground.ts`; walking, exploring, sensing, summoning and gathering go through it; `journey-paths.ts` passes the camp tile by.
- „Idź — obóz”: `camp-walk.ts`, the action data, its movement and its place in the lists.
- Being away from the camp: gear, purchases, camp work and loops treat a character on a journey as away.
- Saved game version 49 with the reader of version 48.
- Fix for the four Minor findings of the whole-change review: commits `aaf0bc2fb`, `c839ff90a`. Return step: `7930d9bb3`. Merge of main with one conflict in `game.ts`: `c918c152e`.

## Checks

1. The final gate is the CI run on the last head of this request; its result is written below once it ends. A run ordered by hand on `e953709be` passed (all four parts, longest 10 minutes).
2. Focused tests, typecheck, build, ESLint, foundation and instruction checks passed for the author, the four reviewers and after the merge. No check failed and then passed again.
3. Comparison of map runs, the whole state at the end of each run: 109 500 runs on seeds 1-500 with 0 differences on `712072ec8` (about 59 minutes, 5 processes, the longest run of this check in the cycle); after the merge it was run again against `main` (`396d8ab68`) on seeds 1-500 with 4 processes: 109 500 runs, 0 differences, 39 minutes. Other gate runs beside them were not counted.
4. Browser walk: none, since no screen changes.
5. Own-work checks: the author mapped each requirement to a test; no test asserts by name that a journey rule gets no "will never run" sign.
6. Record checks: written below once the record is committed.
7. Directories of earlier tasks left standing: porzadek-po-tuszach-zasady (branch task/porzadek-po-tuszach-zasady: no merge git can see on origin/main); testy-karty-i-python (branch task/testy-karty-i-python: uncommitted changes); base (detached: a base copy named for no task).

## Foundation entries

- D-170 (row 1): the program a character sets off with becomes its map program.
- D-1166 (rows 2 and 9; the tie of „Wyczuj” and „Przywołaj” the cycle's): a way passes the camp by where one as short does; of equally near goals the one reachable without the camp wins, then row and column.
- D-453 (row 3): gear cannot be changed on a journey until „Zakończ”.
- D-200 (row 4; purchases of another character the cycle's): ranks are bought in a pause or after the end and act from the next start.
- D-71 (row 5): the return is checked in place of completion, so a death in that minute is a death.
- D-1010 (row 6): after a return and „Zakończ” the camp takes satiety and nature energy of the end.
- D-290 (row 7): „Idź — obóz” stands right after „Idź — wędrowcy”.
- D-368 (row 8): its minutes join „W drodze”.
- D-1160 (projected): every start draws a new world, „Restart” included.
- Glossary, "at the camp" (projected): a character on a journey is not at the camp.
- D-387 (the cycle's): on a journey the body cools by the temperature of its tile.
- D-389 (the cycle's): the picture band shows no character on a journey.
- D-128 (the cycle's): an action no event reveals yet is marked so and is not known in a new game.
- D-720 (the cycle's): the scene shows „Idź — obóz” as „Idź — ognisko”.
- D-443 (the cycle's): „Idź — obóz” keeps a kind of its own.
- Part map, simulation (the cycle's): the part computes the journey and its world.
- D-58, D-120: only *Verification*, a gap the new tests close is removed.
- Tests that hold a sentence of a decision by a `decision:` line were added or had the quoted sentence updated for D-58, D-71, D-120, D-128, D-170, D-200, D-387, D-389, D-443, D-453, D-720, D-1010, D-1160, D-1166 and D-1230 among others; no assertion of an invariant test was weakened. No *Violated* mark is set.

## Minor findings

- The glossary terms "copy", "trip plan" and "camp program" and the decision on the copy of a map run still speak only of map runs, although a journey uses the same things (return step review, M1; `foundations/glossary.md`, D-164).

## Findings outside the task's scope

- A function used only by the copy of a journey can be deleted while the journey goes on; no player can start a journey yet. `src/browser/sim/function-acts.ts`, `deleteRefusal` and `deleteFunction` (review of the whole change, O1).

## Course of the cycle

- **Task and sources:** plan item przebieg-podrozy of the plan of project 7; the task as read on 2026-12-31, ready for cycle.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none; the task and its settlements left no open design choice.
- **Route:** one author without a plan, on the strongest model, since a journey needed design.
- **Plan:** none.
- **Choices:** one other choice, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** written below once it is committed.
