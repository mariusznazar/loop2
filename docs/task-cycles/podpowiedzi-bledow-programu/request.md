**State: ready** — corrected for the day advisor's answers, given in your name, to items of this request; the items under "Fix or let through" wait for your answer.

## What you will see

In the program editor, on the map run screen and on Programy, a rule that surely will never start gets a small "!" mark. A press on it unfolds an explanation under the row with the numbers of your program: a threshold of gathering stops below what the rule needs, two counts contradict each other, or a rule above always wins. "Pokaż obie reguły" sets the two rules apart. A folded group shows the mark in its header. After you close an editing, the tutorial advises once to write a condition shared by three or more neighbouring rules in the group.

![The mark of a rule and its explanation](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-explanation-computer.png?raw=true)

![Both rules set apart, on a phone](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-both-rules-phone.png?raw=true)

![The advice of a common condition](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/common-condition-advice-computer.png?raw=true)

The screenshots were taken before the line around "both rules" was redrawn just inside each rule; it looks nearly the same.

### Underneath

The game reads the program without running it differently, and the save gets one new field, so its version rises to 31.

## For you to decide

### Needed from you

none

### Fix or let through

1. An explanation puts round brackets around a condition joined with "lub" even where it stands alone, while the rule's row writes it without them. A player sees two spellings of the same condition. Make a task of it?
2. In the phone layout, dragging a rule with a finger was not tried for the advice; it was tried with a mouse. If it were wrong, a player on a phone would get the advice at a wrong moment or not at all. Make a task of it?
3. On a phone, during a map run, the sentence the advice lights up can lie under the bar of tabs, so the player sees the advice card but not the rule it speaks of. This comes from how every tutorial step scrolls, not from this change. Make a task of it? (Findings outside the task's scope, 1)
4. One group of checks, the tests of the rules that must never break, took 23 minutes in its longest run on this computer; how many other runs went beside it was not counted. The checks split across four machines came in from the main branch during this work and may already cover it. The proposed task: "Shorten the invariant tests", starting by measuring whether they can run in parallel, which is not known. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The decisions on the earlier, blocked state of this request were made by the day advisor, an AI session, and not by you: fix the three findings, run the stopped stages, check the untried cases in the game, leave the bar of tabs out, and have the decisions read whole.
6. The advice can jump to another group, with that group's own true text, without any editing closed. This is the price of never showing the text of the wrong group.
7. The tool that deliberately breaks code to find missing tests ran for the first time only at the review of a fix, not at the review of the whole change. It found missing tests in three places; the day advisor decided on one more fix with its review, and it passed.
8. The mark is a small square button with "!" in the warning colour, and "both rules" get a line in that colour inside their border, with no change of background, since backgrounds already mean winning and running rules.
9. The mark can appear up to one real second late at the slowest pace, and the game stays silent about conditions too tangled to judge for certain: a missing mark, never a false one.
10. During a map run the character's skills as they started judge the rules, so a branch bought during the run takes a mark off only when the run ends.
11. The game words what the task did not give: the reasons for mending actions and others that need pieces, and the label a screen reader says on the mark. The condition in the advice keeps its unit, as the rule's row writes it.
12. On a touch screen the mark's full-size touch field is the one exception to the rule that a row's buttons do not reach over its middle.
13. A fault in the loading of saves, found in tests only, got a third round of fix and review against the limit of two, by the decision of the day advisor.
14. The full set of tests was not run on this computer, as you asked; the automatic check of this request stands for it.
15. New decision: the game advises once to write a shared condition in the group, only where that changes nothing in how the program acts. It takes precedence over the older rule that later tutorial steps light up only while a map run goes on. (Foundation entries)
16. A folded group shows the mark, and pressing it unfolds the group; this takes precedence over the older rule that only the collapser unfolds a group. (Foundation entries)
17. New decision: the two rules are set apart by a line in the warning colour, which takes precedence over the older rule that this colour is for text. (Foundation entries)
18. One binding sentence of a decision was corrected to what the game does and the task asked: a too low threshold counts as visible only once no rule gathers the missing item any more. (Foundation entries)
19. Older decisions got updated examples for the mark and the advice, and one of them one sentence of a reason. A test of the rule that saves carry a version was changed, and new tests hold sentences of decisions word for word. (Foundation entries)
20. This correction answered the day advisor's answers to items of this request, and the cycle judged that the task and the project's records required what it changed; it also brought in the newer main branch.

## Cost

About 11 hours of agents' work, of which about 9 waiting for builds and tests; about 291 million tokens, most read from cache (sonnet 142 million, haiku 98, opus 51); eight review rounds. The table of stages is in the record.

## How to merge

Merge with a merge commit, not a squash, since the link to the record survives only then.

The full measurement of the game's balance took 29 minutes; an open task of yours already sets out to shorten the measurement of maps.

The review of the project's foundation has waited through 141 merges since the last one. It is the skill `the-way-review-foundation`, started in a session in this repository, and your task list already holds it ("Przegląd fundamentu loop2"). Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowy** — poprawiony według odpowiedzi doradcy dnia, udzielonych w twoim imieniu, na punkty tego PR; punkty „Poprawić albo przepuścić” czekają na twoją odpowiedź.

## Co zobaczysz

W edytorze programu, na ekranie wyprawy i na ekranie Programy, reguła, która na pewno nigdy nie ruszy, dostaje mały znak „!”. Naciśnięcie rozwija pod wierszem wyjaśnienie z liczbami z twojego programu: zbieranie kończy się poniżej progu, którego reguła potrzebuje; dwa warunki sobie przeczą; albo wyższa reguła zawsze wygrywa. „Pokaż obie reguły” wyróżnia obie. Zwinięta grupa pokazuje znak w nagłówku. Po zamknięciu edycji samouczek raz radzi zapisać w grupie warunek wspólny dla trzech lub więcej sąsiednich reguł. Zrzuty ekranu są wyżej; zrobiono je przed przerysowaniem linii wokół „obu reguł” do środka wiersza, wygląda to niemal tak samo.

### Pod spodem

Gra tylko czyta program i nie zmienia sposobu jego działania; zapis gry dostaje jedno nowe pole, więc jego wersja rośnie do 31.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić albo przepuścić

1. Wyjaśnienie bierze w nawiasy warunek z „lub” także wtedy, gdy stoi sam, a wiersz reguły pisze go bez nawiasów. Gracz widzi dwa zapisy tego samego. Zrobić z tego zadanie?
2. W układzie telefonu nie sprawdzono przeciągania reguły palcem (sprawdzono myszą). Gdyby było źle, rada przyszłaby w złym momencie albo wcale. Zrobić z tego zadanie?
3. Na telefonie w czasie wyprawy zdanie, które rada podświetla, może schować się pod paskiem zakładek. To sposób przewijania wszystkich kroków samouczka, nie ta zmiana. Zrobić z tego zadanie?
4. Testy zasad, których nie wolno złamać, trwały w najdłuższym przebiegu na tym komputerze 23 minuty; liczby innych przebiegów obok nie liczono. Podział sprawdzeń na cztery maszyny, który doszedł z gałęzi głównej w trakcie, może to już załatwiać. Proponowane zadanie: „Skrócić testy niezmienników”, zaczynając od sprawdzenia, czy da się je puścić równolegle (dziś tego nie wiadomo). Zrobić z tego zadanie?

### Akceptujesz przez scalenie

Scalenie przyjmuje poniższe punkty; jeśli któryś nie pasuje, powiedz który.

5. Decyzje o wcześniejszym, zablokowanym stanie tego PR podjął doradca dnia (sesja AI), nie ty: poprawić trzy błędy, puścić wstrzymane etapy, sprawdzić w grze niesprawdzone przypadki, pasek zakładek zostawić poza PR, doczytać decyzje w całości.
6. Rada może przeskoczyć na inną grupę, z jej własnym prawdziwym tekstem, bez zamykania edycji. To cena za to, że nigdy nie pokazuje tekstu nie tej grupy.
7. Narzędzie, które celowo psuje kod, żeby znaleźć brakujące testy, pobiegło pierwszy raz dopiero przy przeglądzie poprawki, a nie przy przeglądzie całości. Znalazło braki w trzech miejscach; doradca dnia zdecydował o jeszcze jednej poprawce z przeglądem i przeszła.
8. Znak to mały kwadratowy przycisk z „!” w kolorze ostrzeżenia, a obie reguły dostają linię w tym kolorze po wewnętrznej stronie obwódki, bez zmiany tła.
9. Znak może przyjść do jednej prawdziwej sekundy później przy najwolniejszym tempie, a o warunkach zbyt zawiłych, by je pewnie ocenić, gra milczy.
10. W czasie wyprawy reguły ocenia się według umiejętności, z jakimi postać wyruszyła.
11. Gra sama dobrała słowa, których zadanie nie dało: powody dla naprawy i innych czynności wymagających sztuk oraz opis znaku dla czytnika ekranu. Warunek w radzie ma jednostkę, jak w wierszu reguły.
12. Na ekranie dotykowym pełne pole dotyku znaku to jedyny wyjątek od zasady, że przyciski wiersza nie sięgają nad jego środek.
13. Błąd we wczytywaniu zapisów, widoczny tylko w testach, dostał trzecią rundę poprawki wbrew limitowi dwóch, decyzją doradcy dnia.
14. Pełnego zestawu testów nie puszczono na tym komputerze, zgodnie z twoją prośbą; zastępuje go sprawdzenie PR.
15. Nowa decyzja: gra raz radzi zapisać w grupie wspólny warunek, tylko tam, gdzie nic to nie zmienia w działaniu programu.
16. Zwinięta grupa pokazuje znak, a naciśnięcie rozwija grupę.
17. Nowa decyzja: obie reguły wyróżnia linia w kolorze ostrzeżenia, choć ten kolor był dotąd tylko dla tekstu.
18. Jedno wiążące zdanie decyzji poprawiono do tego, co gra robi i o co prosiło zadanie: za niski próg liczy się jako widoczny dopiero, gdy żadna reguła nie zbiera już brakującego przedmiotu.
19. W starszych decyzjach zaktualizowano przykłady pod znak i radę i dopisano jedno zdanie uzasadnienia. Zmieniono test zasady, że zapis gry ma wersję, a nowe testy trzymają zdania z decyzji słowo w słowo.
20. Ta poprawka odpowiada na odpowiedzi doradcy dnia na punkty tego PR, a proces ocenił, że to, co zmieniła, wynikało z zadania i zapisów projektu; dołączyła też nowszą gałąź główną.

## Koszt

Około 11 godzin pracy agentów, z czego około 9 to czekanie na budowanie i testy; około 291 milionów tokenów, w większości z pamięci podręcznej; osiem rund przeglądu.

## Jak scalić

Scal commitem scalającym, nie „squash”, bo tylko wtedy przetrwa odnośnik do zapisu cyklu.

Pełny pomiar balansu trwał 29 minut; masz już otwarte zadanie o skróceniu pomiaru map.

Przegląd fundamentów projektu czeka od 141 scaleń; masz go już na liście zadań („Przegląd fundamentu loop2”). Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- **Foundation** (`6bde5350`, `e9cdfe31`, return step `f145f8d3`): the decisions listed below.
- **Simulation:** whether an action adds to the backpack (`c4b40d41`), the judgment of contradictory and covered conditions (`f09ad0bb`), the faults of a program (`b75b7703`, `3167a475`), the state field `ruleFaults` and its strict load (`59e81cea`, `4135f18f`, `508473b3`), the standing marks and their 15 seconds (`d3f87836`, `f9ca5330`), the finder of a shared condition (`dc4014f7`).
- **View:** the words, the mark, explanation, folded group and "both rules", the advice step, fixes from the walk (`3afb4261` to `aff2e958`).
- **Fix of the review of the whole change** (`b36fc1ec` to `2b028da7`).
- **Correction** (`9bd3f2ad` to `581a45c1`): the holding of the advice taken back, the two ESLint errors, the rationale of D-93.
- **Fix of the correction's review** (`89759c40` to `de25cf8a`): the line of "both rules" as an inset shadow (the focus outline stays free, D-47), seven new test files added to StrykerJS, the advice's words moved to data (D-482). Then missing tests of `rule-faults.ts` (`9d5f56ba`).
- **Main merged twice** (`0f3a5934`; `ce1b8f26` with enchanting): save version 31, the frozen document of version 30, the four „Zaklnij” actions add nothing to the backpack; fixture of a view test (`5fc474a4`).

## Checks

- **Final gate:** the CI run on this request's head; its result is written here after it ends. No full gate ran on this computer, at the request of the person who asked for the cycle. The CI run on `5fc474a4` passed all four parts.
- **Failing on the base:** none; taken from the CI check of request #248 (head `4b7ae3e8`), whose merge is the base `6f6a61a5`.
- **On `ce1b8f26`:** build and typecheck exit 0; `tests/quality` 123 OK; `tests/invariants` 207 OK with 2 expected failures; `tests/sim` 2753 passed; `tests/view` 3779 passed; `screen-layout.test.mjs` 28 passed; `foundation_check.py` 0 errors. That browser run started without the check of free memory the cycle's limit asks for.
- **On `f145f8d3`:** the four changed test files 83 passed; `foundation_check.py` and `check_instructions.py` 0 errors.
- **Balance:** one full `progression` run on `ce1b8f26`, 8 threads: identical byte for byte to the run on `222efd55` (main with enchanting, without this change); 29 maps, none failed. `sweep` does not call the changed code.
- **StrykerJS** (D-94): run at `de25cf8a`, in groups, since the whole list does not finish its first run within the tool's time limit.
- **Not run:** `npm test` as one command.
- **User-interface states:** walks in headless Chromium at 1280 × 720 and on a 360 px phone layout, the last one for the four cases of the earlier request (all passed; the finger drag not tried, item 2).
- **Long checks:** `tests/invariants` about 23 minutes (1399 s, one process, an author's run); full `progression` 29 minutes on `ce1b8f26`.
- **Record checks:** filled in with the record's link.

## Foundation entries

- D-305, changed: the editor marks a rule that surely will not start, names one of three reasons, stays silent when unsure (rows 1, 2, 3); corrected by the return step on when a threshold is in sight (the cycle's).
- D-288, changed: the mark is the only button of a rule's row; it opens no editing (row 4).
- D-306, changed: a click on a row opens the editing, except on the mark (row 4).
- D-396, verification changed: a row without the mark holds no button (row 4).
- D-295, changed: a folded group shows the mark; a click unfolds it (the cycle's).
- D-810, new, section "Tutorial": the game advises once to write a common condition in the group, only where that changes nothing (the cycle's).
- D-811, new, section "Program editor": both rules are set apart by a line in `warning` (the cycle's).
- D-482, verification changed: the advice's step (the cycle's).
- D-296, one example changed (the cycle's).
- D-93, rationale: the mark explains only a certain cause (the cycle's).
- Changed invariant tests: `tests/sim/saved-game.test.mjs` and its carried documents (`save-version`). Tests hold sentences by a `decision:` line for D-288, D-295, D-305, D-306, D-396, D-530, D-810 and D-811.
- The styleguide section "Program editor and the editing of a rule" was extended.

## Minor findings

- "a condition joined with „lub” is put in round brackets also when it stands alone" (`src/browser/view/rule-fault-words.ts`, `joinedSentence`; item 1).
- "nothing shows that a recipe, loot or „Zabierz” of a different item leaves the mark standing" (`rule-faults.ts`).
- "the search for whether the rule would start is never tested with „Zapas poniżej” inside „wszystkie / dowolny”" (`rule-faults.ts`).
- Cases of the marks through a run and after it that no test holds (`fault-marks.ts:77, 81, 112, 215-217, 263`), and smaller ones in `rule-faults.ts:118, 156-183` and `rule-conditions.ts:132`.
- The list of browser tests in `.claude/skills/loop2-play/SKILL.md` and its copy lacks the two new layout scenarios.
- "The option `program` of `partsWith` is used by no call" (`tests/view/gone-part-lines.test.mjs`).
- Three decision entries hold very long unwrapped lines (D-295, D-305, D-306).
- The line `// invariant: save-version` was cut from the test "a document of another version is refused as version" (`tests/sim/saved-game.test.mjs`).

## Findings outside the task's scope

1. On a phone in a map run the sentence lit by the advice can lie under the sticky bar of tabs (`src/browser/view/controls/react-tutorial-step.tsx`).
2. Surviving mutants in lines this change did not write (`game.ts`, `reset-scope.ts`, `gathering.ts`, `saved-game.ts`), seen because StrykerJS takes whole functions.

## Course of the cycle

- **Task and sources:** hints why a program rule will never fire, and advice on grouping rules; an independent task, frozen as updated 2026-12-23.
- **Process pin:** `49639a42`, not moved.
- **Spec:** none, since the task settles what the game does.
- **Route:** planned slices, since the change spans more than one agent holds.
- **Plan:** 13 slices and the foundation entries, and a 14th added for the walk; in the record.
- **Choices:** in the questions table of the record.
- **Corrections:** one, for the day advisor's answers on this request; its remarks are `reports/correction-1-remarks.md` in the record. The request was first opened blocked, then corrected, with no reset of the branch.
- **Blocking findings left:** none.
- **Record:** RECORD_LINK
