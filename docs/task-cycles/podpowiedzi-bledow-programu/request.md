**State: blocked** — a review finding remained after its one fix

## What you will see

In the program editor, on the map run screen and on Programy, a rule that surely will never start gets a small "!" mark. A press on it unfolds an explanation under the row with the numbers of your program: a threshold of gathering stops below what the rule needs, two counts contradict each other, or a rule above always wins. "Pokaż obie reguły" sets the two rules apart. A folded group shows the mark in its header. After you close an editing, the tutorial advises once to write a condition shared by three or more neighbouring rules in the group.

![The mark of a rule and its explanation](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-explanation-computer.png?raw=true)

![Both rules set apart, on a phone](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-both-rules-phone.png?raw=true)

![The advice of a common condition](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/common-condition-advice-computer.png?raw=true)

The request is not ready to merge: three faults found by the last review are still in it.

### Underneath

The game reads the program without running it differently, and the save gets one new field, so its version rises.

## For you to decide

### Needed from you

1. The advice about a shared condition can show the text of one group next to a rule of another group. A player meets it after closing the advice, folding that group and asking for the hints again, or after moving to another program while the advice stands. The player reads a sentence about a rule that is not true of it. Fixing it means taking back the last change to the advice: one short round with its review; a smaller flaw returns, where the advice moves to another group, with that group's own true text, without any editing closed; undoing it, nothing. Keeping the code leaves the false sentence; undoing that, the same fix later. I recommend the fix, since a false lesson to a beginner is worse than a jumping one; its weak point is that the smaller flaw stays. Fix it as the finding says, or keep the code despite it? (Course of the cycle, Blocking findings left)
2. One test file of the screen layout fails the style check of the code, so the automatic check of this request is red and the request cannot pass it. Nobody playing feels it. Fixing it is two lines and a short review; undoing it, nothing. Keeping it means merging past a red required check; undoing that, a later fix on the main branch. I recommend the fix; its weak point is only the time of one more round. Fix it as the finding says, or keep the code despite it? (Course of the cycle, Blocking findings left)
3. A sentence this change added to the log of decisions says that every rule covered by another gets the mark, while the game marks only the certain cases. Whoever works on the game later could take a missing mark for a fault. Rewording it costs a minute and a short review; undoing it, nothing. Keeping it leaves a wrong record that later work builds on. I recommend rewording; it has no weak point worth naming. Fix it as the finding says, or keep the code despite it? (Course of the cycle, Blocking findings left)
4. Three stages did not run, because the cycle stops on a finding it could not clear: the last comparison of the change with the project's records, the bringing in of the newer main branch, which has moved and where two other tasks are at work, and the full measurement of the game's balance before and after. Running them after the fixes costs about an hour of computing and one or two reviews; undoing it, nothing. Merging without them risks a clash with the newer main branch and an unnoticed change of balance, though a short measurement showed none; undoing that costs a fix after the fact. I recommend running them after the fixes; the weak point is that the request waits longer. Run them after the fixes, or merge without them?

### Fix or let through

5. Some cases were not tried in the running game: the mark going away after a branch of skills is bought or another character takes the program; the advice for "the first three" and "the last three" rules (only "all rules" was seen); the advice after only dragging a rule; the advice on Programy on a phone. Tests of the code cover them in part. If one is wrong, a player meets it first. Trying them now costs one browser session; undoing it, nothing. A task for them leaves them untried until then; undoing it, nothing. Letting it through accepts that; undoing it, a later fix. I recommend a try in this request after the fixes, since a session runs anyway; its weak point is the extra time. Run it in this request, make a task of it, or let it through?
   The steps of the check by hand:
   1. Write a program with three rules of one condition at the start of a group, then another with three at the end; close the editing each time and read the advice.
   2. Drag a rule so that three neighbours share a condition and see that no advice appears.
   3. With a mark standing, buy a branch that lifts the limit it names, and see the mark go after the map run ends.
   4. Repeat the first step on Programy on a phone.
6. On a phone, during a map run, the sentence the advice lights up can lie under the bar of tabs, so the player sees the advice card but not the rule it speaks of. This comes from how every tutorial step scrolls, not from this change. A task for it costs a later session; undoing it, nothing. Make a task of it? (Findings outside the task's scope, 1)
7. The review of the whole change read 6 of 77 selected decisions whole; some that bear on this change it saw only in short form or through the changed lines. A decision broken in a way only its full text shows could pass. Having a fresh reviewer read them costs one review; undoing it, nothing. Making a task of it leaves the gap; letting it through accepts it; undoing either, a later review. I recommend the read after the fixes, together with their review; its weak point is that it may find nothing. Run it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

8. The mark is a small square button with "!" in the warning colour, and "both rules" are outlined in that colour, with no change of background, since backgrounds already mean winning and running rules.
9. The mark can appear up to one real second late at the slowest pace, and the game stays silent about conditions too tangled to judge for certain: a missing mark, never a false one.
10. During a map run the character's skills as they started judge the rules, so a branch bought during the run takes a mark off only when the run ends.
11. The game words what the task did not give: the reasons for mending actions and others that need pieces, the label a screen reader says on the mark, and round brackets around a condition joined with "lub" when quoted. The condition in the advice keeps its unit, "36,5 °C", as the rule's row writes it.
12. On a touch screen the mark's full-size touch field is the one exception to the rule that a row's buttons do not reach over its middle.
13. A fault in the loading of saves, found in tests only, got a third round of fix and review against the limit of two, by the decision of the day advisor, an AI session, and not yours.
14. The full set of tests was not run on this computer, as you asked; the automatic check of the request stands for it.
15. New decision: the game advises once to write a shared condition in the group, only where that changes nothing in how the program acts. It takes precedence over the older rule that later tutorial steps light up only while a map run goes on. (Foundation entries)
16. A folded group shows the mark, and pressing it unfolds the group; this takes precedence over the older rule that only the collapser unfolds a group. (Foundation entries)
17. New decision: the two rules are set apart by an outline in the warning colour, which takes precedence over the older rule that this colour is for text. (Foundation entries)
18. Examples in three older decisions were updated to allow the mark and the advice on Programy, and one sentence of a reason was added, the one item 3 asks you to have reworded. (Foundation entries)
19. A test of the rule that saves carry a version was changed, and new tests hold sentences of five decisions word for word. (Foundation entries)

## Cost

About 6 hours 20 minutes of agents' work, about 205 million tokens, most of them read from cache (haiku about 97 million, sonnet 87, opus 21), and four review rounds. The table of stages is in the record.

## How to merge

Do not merge yet: answer items 1 to 4. When it is ready, merge with a merge commit, not a squash, since the link to the record survives only then.

The review of the project's foundation has waited through 137 merges since the last one. It is the skill `the-way-review-foundation`, started in a session in this repository, and your task list already holds it ("Przegląd fundamentu loop2"). Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: zablokowany** — po jedynej rundzie poprawek przegląd zostawił błędy

## Co zobaczysz

W edytorze programu, na ekranie wyprawy i na ekranie Programy, reguła, która na pewno nigdy nie ruszy, dostaje mały znak „!”. Naciśnięcie rozwija pod wierszem wyjaśnienie z liczbami z twojego programu: zbieranie kończy się poniżej progu, którego reguła potrzebuje; dwa warunki sobie przeczą; albo wyższa reguła zawsze wygrywa. „Pokaż obie reguły” wyróżnia obie. Zwinięta grupa pokazuje znak w nagłówku. Po zamknięciu edycji samouczek raz radzi zapisać w grupie warunek wspólny dla trzech lub więcej sąsiednich reguł. Zrzuty ekranu są wyżej.

PR nie nadaje się jeszcze do scalenia: zostały w nim trzy błędy z ostatniego przeglądu.

### Pod spodem

Gra tylko czyta program i nie zmienia sposobu jego działania; zapis gry dostaje jedno nowe pole, więc rośnie jego wersja.

## Do twojej decyzji

### Potrzebne od ciebie

1. Rada o wspólnym warunku potrafi pokazać tekst jednej grupy przy regule z innej. Gracz trafia na to, gdy zamknie radę, zwinie tę grupę i włączy podpowiedzi od nowa, albo przejdzie do innego programu, gdy rada stoi. Czyta wtedy nieprawdę o regule. Poprawka to cofnięcie ostatniej zmiany w radzie: jedna krótka runda z przeglądem; wraca mniejsza wada (rada przeskakuje na inną grupę, z jej prawdziwym tekstem, bez zamykania edycji); cofnięcie nic nie kosztuje. Zostawienie zostawia fałszywe zdanie. Rekomenduję poprawkę; słaby punkt: mniejsza wada zostaje. Poprawić, jak mówi uwaga, czy zostawić?
2. Jeden plik testów układu ekranu nie przechodzi sprawdzenia stylu kodu, więc automatyczne sprawdzenie PR jest czerwone. Gracz tego nie odczuje. Poprawka to dwie linie i krótki przegląd. Zostawienie oznacza scalenie mimo czerwonego, wymaganego sprawdzenia. Rekomenduję poprawkę. Poprawić czy zostawić?
3. Zdanie dopisane do dziennika decyzji mówi, że każda reguła przykryta inną dostaje znak, a gra oznacza tylko przypadki pewne. Ktoś mógłby potem uznać brak znaku za błąd. Przeformułowanie to minuta i krótki przegląd. Rekomenduję je. Poprawić czy zostawić?
4. Nie odbyły się trzy etapy, bo proces zatrzymuje się na niezamkniętej uwadze: końcowe porównanie zmiany z zapisami projektu, włączenie nowszej gałęzi głównej (ruszyła do przodu, pracują na niej dwa inne zadania) i pełny pomiar balansu gry przed i po. Po poprawkach to około godziny obliczeń i jeden–dwa przeglądy. Scalenie bez nich grozi kolizją i niezauważoną zmianą balansu, choć krótki pomiar żadnej nie pokazał. Rekomenduję je puścić po poprawkach; słaby punkt: PR czeka dłużej. Puścić po poprawkach czy scalić bez nich?

### Poprawić albo przepuścić

5. Części przypadków nie sprawdzono w działającej grze: zniknięcie znaku po kupnie gałęzi umiejętności albo zmianie postaci, rada dla „trzech pierwszych” i „trzech ostatnich” reguł, rada po samym przeciągnięciu reguły, rada na ekranie Programy na telefonie. Testy kodu pokrywają je częściowo. Sprawdzenie to jedna sesja przeglądarki. Rekomenduję je w tym PR po poprawkach; słaby punkt: dodatkowy czas. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić?
   Kroki do sprawdzenia ręcznie:
   1. Napisz program z trzema regułami o jednym warunku na początku grupy, potem na końcu; po zamknięciu edycji przeczytaj radę.
   2. Przeciągnij regułę tak, by trzy sąsiednie miały ten sam warunek, i zobacz, że rada się nie pojawia.
   3. Przy stojącym znaku kup gałąź, która znosi wskazane ograniczenie, i zobacz, że znak znika po końcu wyprawy.
   4. Powtórz pierwszy krok na ekranie Programy na telefonie.
6. Na telefonie w czasie wyprawy zdanie, które rada podświetla, może schować się pod paskiem zakładek. To sposób przewijania wszystkich kroków samouczka, nie ta zmiana. Zrobić z tego zadanie?
7. Przegląd całości przeczytał w całości 6 z 77 wybranych decyzji; część dotyczących tej zmiany widział tylko w skrócie. Doczytanie to jeden przegląd. Rekomenduję je razem z przeglądem poprawek; słaby punkt: może nic nie znaleźć. Doczytać teraz, zrobić zadanie czy przepuścić?

### Akceptujesz przez scalenie

Scalenie przyjmuje poniższe punkty; jeśli któryś nie pasuje, powiedz który.

8. Znak to mały kwadratowy przycisk z „!” w kolorze ostrzeżenia, a obie reguły dostają obrys w tym kolorze, bez zmiany tła, bo tła znaczą już regułę wygrywającą i trwającą.
9. Znak może przyjść do jednej prawdziwej sekundy później przy najwolniejszym tempie, a o warunkach zbyt zawiłych, by je pewnie ocenić, gra milczy: brak znaku, nigdy fałszywy.
10. W czasie wyprawy reguły ocenia się według umiejętności, z jakimi postać wyruszyła, więc gałąź kupiona w trakcie zdejmuje znak dopiero po wyprawie.
11. Gra sama dobrała słowa, których zadanie nie dało: powody dla naprawy i innych czynności wymagających sztuk, opis znaku dla czytnika ekranu i nawiasy wokół warunku z „lub” w cytacie. Warunek w radzie ma jednostkę, „36,5 °C”, jak w wierszu reguły.
12. Na ekranie dotykowym pełne pole dotyku znaku to jedyny wyjątek od zasady, że przyciski wiersza nie sięgają nad jego środek.
13. Błąd we wczytywaniu zapisów, widoczny tylko w testach, dostał trzecią rundę poprawki wbrew limitowi dwóch, decyzją doradcy dnia (sesji AI), nie twoją.
14. Pełnego zestawu testów nie puszczono na tym komputerze, zgodnie z twoją prośbą; zastępuje go sprawdzenie PR.
15. Nowa decyzja: gra raz radzi zapisać w grupie wspólny warunek, tylko tam, gdzie nic to nie zmienia w działaniu programu. Ma pierwszeństwo przed starszą zasadą, że późniejsze kroki samouczka świecą się tylko w trakcie wyprawy.
16. Zwinięta grupa pokazuje znak, a naciśnięcie rozwija grupę; to ma pierwszeństwo przed zasadą, że grupę rozwija tylko zwijak.
17. Nowa decyzja: obie reguły wyróżnia obrys w kolorze ostrzeżenia; ma pierwszeństwo przed zasadą, że ten kolor jest dla tekstu.
18. W trzech starszych decyzjach zaktualizowano przykłady pod znak i radę, a do jednego uzasadnienia dopisano zdanie z punktu 3.
19. Zmieniono test zasady, że zapis gry ma wersję, a nowe testy trzymają słowo w słowo zdania z pięciu decyzji.

## Koszt

Około 6 godzin 20 minut pracy agentów, około 205 milionów tokenów, w większości z pamięci podręcznej, cztery rundy przeglądu.

## Jak scalić

Jeszcze nie scalaj: odpowiedz na punkty 1–4. Gdy będzie gotowy, scal commitem scalającym, nie „squash”, bo tylko wtedy przetrwa odnośnik do zapisu cyklu.

Przegląd fundamentów projektu czeka od 137 scaleń; masz go już na liście zadań („Przegląd fundamentu loop2”). Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- **Foundation** (`6bde5350`, `e9cdfe31`): the decisions listed below.
- **Simulation:** the field of actions that says whether they add to the backpack (`c4b40d41`), the judgment of contradictory and covered conditions (`f09ad0bb`), the faults of a program (`b75b7703`, `3167a475`), the state field `ruleFaults` with save version 30 and its strict load (`59e81cea`, `4135f18f`, `508473b3`), the carried save of version 29 in tests (`f346280b`), the standing marks and their 15 seconds (`d3f87836`, `f9ca5330`), the finder of a shared condition (`dc4014f7`).
- **View:** the words (`3afb4261`, `4db9c265`), the mark, explanation, folded group and "both rules" (`dd496fb9`, `3c2e14f0`), the advice step (`50cb1833`), fixes from the walk (`0fee91cc`, `aff2e958`).
- **Guidelines:** the styleguide section of the program editor (`65ee63e6`, `b1296fd6`).
- **Fix of the review of the whole change** (`b36fc1ec` to `2b028da7`): the scroll of "both rules" under the bar of tabs, and the 14 Minor findings.

## Checks

- **Final gate:** the CI run on this request's head. It is not waited for; its result stands on the request's page. It is expected red: ESLint fails on the layout test (item 2). No gate ran on this computer, at the request of the person who asked for the cycle.
- **Failing on the base:** none; taken from the CI check of request #248 (head `4b7ae3e8`), whose merge is the base `6f6a61a5`.
- **Not run:** the return step, the reconciliation with main, the `progression` measurement after the change, `npm test`. The measurement before is that of the spells cycle on identical simulation code. The `sweep` mode was identical before and after, but it does not call the changed code; a campaign and a probe over the reference programs, which do, were identical too.
- **Failed:** `npx eslint` on the changed code, run by the reviewer of the fix: exit 1, two errors in `tests/browser/screen-layout.test.mjs`.
- **Focused checks:** build and foundation check exit 0; the fix ran the whole `screen-layout.test.mjs` (27 of 27) and the focused test files (all pass). Own-work checks stand in each executor's report.
- **User-interface states:** walks in headless Chromium at 1280 × 720 and on a 360 px phone layout by the executors of two slices and by the reviewers; screenshots above; the cases not checked are item 5.
- **Record checks:** the remarks check and the check of the form of the rounds exit 0 on the original. Their runs on the copy, the check of private paths and the image check are added with the record's link.

## Foundation entries

- D-305, changed: the editor marks a rule that surely will not start, names one of three reasons, stays silent when unsure (rows 1, 2, 3).
- D-288, changed: the mark is the only button of a rule's row; it opens no editing (row 4).
- D-306, changed: a click on a row opens the editing, except on the mark (row 4).
- D-396, verification changed: a row without the mark holds no button (row 4).
- D-295, changed: a folded group shows the mark; a click unfolds it (the cycle's). It narrows D-500; from the task: „Zwinięta grupa pokazuje ten sam znak w nagłówku; kliknięcie rozwija grupę i wyjaśnienie pierwszej od góry reguły ze znakiem.”
- D-810, new, section "Tutorial": the game advises once to write a common condition in the group, only where that changes nothing (the cycle's). It narrows D-482; from the task: „Rada jest podpowiedzią samouczka przy pierwszej z tych reguł, na ekranie wyprawy i na ekranie Programy”.
- D-811, new, section "Program editor": both rules are set apart by an outline in `warning` (the cycle's). It narrows D-39; from the task: „Wyróżnienie trwa do zwinięcia wyjaśnienia i nie jest tłem reguły, która wygrywa albo trwa (D-308).”
- D-482, verification changed: an example of the advice's step on Programy (the cycle's).
- D-296, one example changed: the header of a folded group on a phone (the cycle's).
- D-93, rationale: one sentence on the mark (the cycle's; wrong as written, item 3).
- Changed invariant tests: `tests/sim/saved-game.test.mjs` (`save-version`). Tests that hold decision sentences by a `decision:` line were added for D-305, D-396, D-530, D-810 and D-811.
- The styleguide section "Program editor and the editing of a rule" was extended; every rule there cites a decision.

## Minor findings

Left by the fix of the review of the whole change, in the reviewer's words:

- m9: the line `// invariant: save-version` "was cut from the test \"a document of another version is refused as version, whatever its game holds\"; that test (`tests/sim/saved-game.test.mjs:694`) still has none."
- m10: "`tests/sim/saved-game.test.mjs:696-699` still says \"28 is the current version\" and its list ends at 27; `DOCUMENT_OF_VERSION` ends at 28."
- f1: "`tests/browser/screen-layout.test.mjs`, the new test and the comment over `far`: they cite D-811 for the cause staying in sight, while D-811 speaks only of the outline."

## Findings outside the task's scope

1. On a phone in a map run the sentence lit by the advice can lie under the sticky bar of tabs (walk of the last slice; `src/browser/view/controls/react-tutorial-step.tsx`): "`laterScroll` does not scroll while at least half of the element is inside the window, and it counts no stuck zone against the element."

## Course of the cycle

- **Task and sources:** hints why a program rule will never fire, and advice on grouping rules; an independent task, frozen as updated 2026-12-23.
- **Process pin:** `49639a42`, not moved.
- **Spec:** none, since the task settles what the game does.
- **Route:** planned slices, since the change spans more than one agent holds.
- **Plan:** 13 slices and the foundation entries, and a 14th added for the walk; in the record.
- **Choices:** 26 rows in the questions table of the record.
- **Blocking findings left:**
  - F1, `src/browser/view/tutorial-shared.ts` (`nextShared`) with `src/browser/view/program-panel.tsx:408,423-434`: the held advice and the marked rule no longer share a source (from the fix of the Minor m2, `cc175d1a`; contradicts D-810). Proposed: take back the change of `nextShared` and add a case comparing the condition in the text with that of the marked rule.
  - F2, `tests/browser/screen-layout.test.mjs:27` (unused `programOf`) and `:295` (`document` undefined). Proposed: drop the import, read the page through `row.ownerDocument`.
  - F3, `foundations/decisions.md`, rationale of D-93 (`9b08537d`): says more than D-305. Proposed: "…stays silent for a whole map run, and only where D-305 is certain of the cause does a mark say why".
- **Record:** added after the request opened.
