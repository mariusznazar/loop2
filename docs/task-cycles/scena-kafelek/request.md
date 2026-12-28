**State: ready** — the change is made and reviewed; two items of "Fix or let through" wait for your answer.

## What you will see

The scene now shows the thing a resource is gathered from (stone, sticks, bush and so on) only while the character's revealed tile holds at least one piece of it. Gathered out, it fades away after the gathering ends, and it comes back when one piece renews. On a move to another tile and on a reveal only the differences change. A thing fades in or out over 300 ms at every pace; at the start, after "Restart", after a load, on the return to the screen or tab, under reduced motion and where time stops it stands at once. The campfire, the furnace and the landscape behave as before.

![The scene of Zbocze by the tile](https://github.com/mariusznazar/screenshots/blob/2d2e5924340ba0f9b64333506d2fe802b0b8c3a6/loop2/scena-kafelek/scene-by-tile.png?raw=true)

![The phone layout half way through a change](https://github.com/mariusznazar/screenshots/blob/2d2e5924340ba0f9b64333506d2fe802b0b8c3a6/loop2/scena-kafelek/phone-half-way.png?raw=true)

### Underneath

The scene asks the game for the stock of the character's tile, the same count the condition "Tu leży" reads, and keeps track of what is fading.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were not tried in a real browser: the renewal of a piece, a death, the solving of a map, a campfire or a furnace beside a changing thing, the "Przywołaj" action, maps other than Zbocze and a browser other than Chromium. That a thing starts to vanish only after the gathering ends was tried for "Zbierz" only; for the three other gathering actions it rests on reading the code. A player would see a wrong fade or a jump on the day one of these fails. Trying them in this request costs a browser session and a review round; undoing it, nothing. A task of its own costs a later session; undoing it, nothing. Letting it through accepts that tests, not eyes, cover most of them; undoing it, a later correction. I recommend letting it through and looking at the game after the merge, since the tests cover the cases of the fade. Its weak point: tests do not show how it looks. Try them in this request, make a task of it, or let it through? (Checks, 3)
   The steps of the check by hand:
   1. Open the game on the map Zbocze with a program that gathers stone, and watch the scene while the character walks over tiles.
   2. When the last stone of a tile is taken, the stone should fade only after the gathering movement ends.
   3. Light a campfire and move away and back: the fire should appear and go at once while sticks or stone fade.
   4. Wait on an emptied tile of a map whose stock renews: the thing should fade back in.
2. The reviewer of the whole change read 40 decisions of the product's decision log in full and saw 491 more by their title only; the end of that list was cut in its output and searched by word instead of being read in order. A decision that the change goes against could have been missed, and you would meet it later as a contradiction. Having a fresh reviewer read the rest costs one round; undoing it, nothing. A task of it costs a later session; undoing it, nothing. Letting it through keeps that small risk; undoing it, a later correction. I recommend letting it through, since the author searched the decisions about props separately and found the ones that touch them. Its weak point: a search by word misses a decision worded otherwise. Have the rest read in this request, make a task of it, or let it through? (Course of the cycle)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The shadow of a fading thing switches where the thing is half visible. Your wording was "half way through the change"; the two differ only when a change turns round in the middle, where the other reading could leave a shadow under a barely visible thing.
4. A change that turns round takes the full 300 ms from what is visible, so a reversal can last a little longer than it needs; the other way was the share of time left.
5. Things also stand at once while the pictures of the map are still loading, so that nobody meets a half-done change they did not see start.
6. After a hidden tab the first update that brings something new places it at once; an ordinary change in that one update is then not smooth.
7. A change that arrives together with your pause waits until you resume, so a thing gathered out at that moment stays whole through the pause.
8. A second decision was added to the decision log, because the first one grew past its size limit: a thing fades in and out over 300 ms, one lying on both tiles stays unchanged, the campfire and the furnace appear at once, and the listed starts and returns show things at once. (Foundation entries, 2)
9. Tests that held the old sentence "all resources of the map always stand in the scene" now hold the new sentences and give the tile a stock. (Foundation entries, 3)

## Cost

About 1 hour 10 minutes of agent work and 31.8 million tokens up to this description, most of them cached (Opus 26.4 million for the author and reviewers, Sonnet 5.3 million for the orchestrator). One review round with a fix, then one review of the return step. The table of stages is in the committed record.

One plain note: directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record keeps working. Two other sessions are changing the scene and may claim the same number for their new decision; whoever merges second renumbers it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana zrobiona i przejrzana; dwa punkty w „Napraw albo przepuść” czekają na Twoją odpowiedź.

## Co zobaczysz

Scena pokazuje teraz rzecz, przy której zbiera się zasób (kamień, patyki, krzak i inne), tylko wtedy, gdy na odkrytym kafelku postaci leży co najmniej jedna jego sztuka. Zebrana do końca gaśnie po zakończeniu zbierania, a wraca, gdy odnowi się sztuka. Po przejściu na inny kafelek i po odkryciu zmieniają się tylko różnice. Rzecz pojawia się i znika przez 300 ms w każdym tempie; na starcie, po „Restart”, po wczytaniu, po powrocie na ekran albo do karty, przy ograniczeniu ruchu i gdy czas staje, stoi od razu. Ognisko, piec i krajobraz działają jak dotąd. Zrzuty ekranu są wyżej.

### Pod spodem

Scena pyta grę o zapas kafelka postaci, ten sam, który czyta warunek „Tu leży”, i pamięta, co właśnie się pojawia albo znika.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Napraw albo przepuść

1. Części przypadków nikt nie sprawdził w prawdziwej przeglądarce: odnowienia sztuki, śmierci, rozwiązania mapy, ogniska albo pieca obok zmieniającej się rzeczy, „Przywołaj”, map innych niż Zbocze i przeglądarki innej niż Chromium. To, że rzecz zaczyna gasnąć dopiero po zbieraniu, sprawdzono tylko dla „Zbierz”; dla trzech pozostałych czynności zbierania wynika to z czytania kodu. Jeśli któryś przypadek zawodzi, gracz zobaczy złe przejście albo skok. Sprawdzenie teraz to sesja w przeglądarce i runda przeglądu; osobne zadanie to późniejsza sesja; przepuszczenie zostawia te przypadki głównie testom, a poprawka później kosztuje osobną rundę. Cofnięcie pierwszych dwóch nic nie kosztuje. Polecam przepuścić i obejrzeć grę po scaleniu; słaby punkt: testy nie pokazują, jak to wygląda. Sprawdzić teraz, zrobić zadanie czy przepuścić?
   Kroki, gdy chcesz sprawdzić sam:
   1. Otwórz grę na mapie Zbocze z programem, który zbiera kamień, i patrz na scenę, gdy postać chodzi po kafelkach.
   2. Po wzięciu ostatniego kamienia z kafelka kamień powinien zgasnąć dopiero po ruchu zbierania.
   3. Rozpal ognisko, odejdź i wróć: ogień powinien pojawiać się i znikać od razu, a patyki i kamień płynnie.
   4. Poczekaj na opróżnionym kafelku mapy z odnawianiem: rzecz powinna płynnie wrócić.
2. Recenzent całej zmiany przeczytał w pełni 40 decyzji z dziennika, a 491 widział tylko po tytule; koniec tej listy został obcięty i przeszukany po słowach zamiast przeczytany. Decyzja, której zmiana przeczy, mogła umknąć i wyszłaby później jako sprzeczność. Doczytanie to jedna runda; zadanie to późniejsza sesja; przepuszczenie zostawia małe ryzyko. Polecam przepuścić, bo autor osobno przeszukał decyzje o rekwizytach; słaby punkt: szukanie po słowie nie znajdzie decyzji napisanej innymi słowami. Doczytać teraz, zrobić zadanie czy przepuścić?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

3. Cień przełącza się tam, gdzie rzecz jest widoczna w połowie. Napisane było „w połowie przejścia”; różnica jest tylko przy zmianie, która zawraca w środku, gdzie drugie czytanie dałoby cień pod ledwo widoczną rzeczą.
4. Zmiana, która zawraca, trwa pełne 300 ms od tego, co widać; drugą drogą był pozostały czas.
5. Rzeczy stoją od razu także wtedy, gdy obrazki mapy jeszcze się wczytują.
6. Po powrocie do ukrytej karty pierwszy odczyt z czymś nowym stawia to od razu.
7. Zmiana, która przychodzi razem z pauzą, czeka do wznowienia.
8. Doszła druga decyzja w dzienniku, bo pierwsza przekroczyła limit długości: 300 ms, rzecz na obu kafelkach bez zmiany, ognisko i piec od razu, lista chwil, w których wszystko stoi od razu.
9. Testy pilnujące starego zdania „zasoby mapy stoją zawsze” pilnują teraz nowych zdań i dają kafelkowi zapas.

## Koszt

Około 1 godziny 10 minut pracy agentów i 31,8 mln tokenów do chwili tego opisu, w większości z pamięci podręcznej. Jedna runda przeglądu z poprawką i przegląd kroku porządkującego. Katalogi wcześniejszych zadań nadal stoją i można je usunąć ręcznie; nic tu na nie nie czeka.

## Jak scalić

Scal commitem scalającym, żeby link do zapisu cyklu działał. Dwie inne sesje też zmieniają scenę i mogą wziąć ten sam numer nowej decyzji; kto scala drugi, ten ją przenumerowuje.

</details>

## Technical changes

The scene draws a resource's prop from the stock of the character's tile and fades the differences; commits 7fd82ab5 (change), fe9ec1de (test for the review finding), 6fb865df (return step). Code: `src/browser/view/scene-props.ts` (new) holds what comes and goes; `scene-picture.ts`, `scene-memory.ts`, `scene-host.ts`, `scene-readings.ts`, `scene-thing.ts`, `scene-timeline.ts`, `stage-things.ts` feed and draw it; `stockHere` in `src/browser/sim/program.ts` is now exported.

## Checks

1. The final gate is the CI run on the last head of this request; its result is written here once it ends.
2. Focused runs: the scene and run-screen tests passed (1507 of 1507 before the fix, 903 of 903 after it), `tests/quality` 127 tests, ten invariant files, typecheck, ESLint, Prettier, the foundation check and the instructions check passed. StrykerJS on `stockHere`: 7 of 7 mutants killed. `npm test` was not run on this computer. One batch of 1307 tests ran in 2 processes outside the shared queue of this computer.
3. A walk on Zbocze in headless Chromium, both layouts, passed 13 cases; not walked: renewal, death, solving, campfire or furnace beside a changing prop, "Przywołaj", the shadow as a measured picture, other maps, other browsers. "Obchód", "Odłup" and "Rozłup" against the acceptance rest on the code. `flashes.mjs` not run: the largest prop is far under the flash area limit.
4. Directories of earlier tasks kept: kucharz (task/kucharz, commits not on origin, no merge seen); rzeczy-z-pieca (task/rzeczy-z-pieca, uncommitted changes, commits not on origin, no merge seen); testy-karty-i-python (task/testy-karty-i-python, uncommitted changes); base (detached, a base copy named for no task).
5. Form check of this description: exit 0. Private paths check of this description: exit 0.

## Foundation entries

1. D-316 (`row 1`): the scene shows a resource's prop only while the character's revealed tile holds at least one piece of it; the campfire keeps its sentence.
2. D-1012 (`the cycle's`, holds rows 2 and 3): a prop appears and vanishes over 300 ms at every pace, a prop on both tiles stands unchanged, its shadow turns where it is half visible, the campfire and the furnace appear at once, and at the listed starts, returns, stops of time and under reduced motion props stand at once.
3. Tests holding a sentence by a line `decision:`: the lines in `tests/view/scene-picture`, `scene-props`, `scene-timeline`, `scene-timeline-effects`, `scene-described-movement` that quoted the replaced sentence of D-316 now quote the new ones; new tests in `scene-prop-changes`, `scene-host`, `scene-marks` quote D-316, D-1012 and D-317. No invariant test changed.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** an independent task, the task document "the scene shows only what lies on the character's tile", ready for cycle, with three settlements for the foundation.
- **Process pin:** bc3ad67ededbeea53e6687c27bc387b96603abf7.
- **Spec:** none, the task left no open design choice.
- **Route:** one author without a plan, on the strongest class; one review of the whole change (one Important finding, fixed and passed), a return step and its review (passed).
- **Plan:** none.
- **Choices:** the choices are items 3 to 7 above; see the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the request opened.
