**State: ready** — reviewed; some checks that nobody could make in the running game wait for your answer.

## What you will see

On a phone, the frame of a hint that does not block the screen now stands at the bottom of the window instead of under the lit element. The page gets blank room at its end while the hint lasts, so every rule can be scrolled above the frame. Where the element would be covered, the page scrolls once. The frame keeps off an open bottom panel; with no room above it, the hint waits until you close the panel.

The tutorial has two new hints. "Długa grupa" comes when one group holds eight rules or more. "Te same reguły" comes when the three or more rules that fill a group also stand in another program or group, and advises making a function of them. Both are checked when an editing of a rule or group closes, and one closing brings at most one of the three hints about a program's layout.

Three smaller things: the header of a group on a phone keeps one height (three lines), a window of the tutorial no longer closes an open panel by scrolling, and some trees of one forest map were moved out of the fog.

![the header of a group on a phone](https://raw.githubusercontent.com/mariusznazar/screenshots/a949b3c4e2afbccd3ee5aa12b91beb33915d9db9/loop2/podpowiedzi-grupy-funkcje/group-header-phone.png)
![the hint about the same rules](https://raw.githubusercontent.com/mariusznazar/screenshots/a949b3c4e2afbccd3ee5aa12b91beb33915d9db9/loop2/podpowiedzi-grupy-funkcje/same-rules-phone.png)
![the hint about a long group](https://raw.githubusercontent.com/mariusznazar/screenshots/a949b3c4e2afbccd3ee5aa12b91beb33915d9db9/loop2/podpowiedzi-grupy-funkcje/long-group-phone.png)

### Underneath

A new reading of the program finds long groups and repeated rules; the frame's placing on a phone was rebuilt in the control of a tutorial step. The shape of the saved game does not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. Nobody has seen a hint beside a real open bottom panel, because no screen of the game shows the two together today. A player would meet a fault there only once such a screen exists: a frame lying on the panel, or a panel closing by itself. It is held by automated tests in a simulated page and by one trial with a stand-in panel. Making such a screen just to check it costs a task of its own and undoing it costs that screen's removal; making a task of the check costs one line now; letting it through costs nothing now, and a fault would be a later correction. I recommend letting it through, since nothing a player can do today reaches it. Its weak point: the next screen with both may ship without anyone remembering to look. Check it in this request, make a task of it, or let it through?
2. Nobody has tried the change on a real phone, with a finger, or in Firefox or Edge; it was walked in one headless browser with a phone-sized window and a mouse. A player on a phone would feel a frame that covers a rule or a page that jumps. Checking by hand costs you a few minutes and undoes nothing; a task costs one line; letting it through costs nothing now and a correction later if it fails. I recommend the check by hand after the merge, on your own phone, since the main fix is exactly about the phone. Its weak point: a fault found then is already with players. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game from this branch and open it on your phone.
   2. Start a map run with a program of one group with eight rules and pause it, with the hint about the orange bar not yet closed.
   3. The frame should stand at the bottom; scroll until the last rule and the button for adding a rule are above it, and touch them.
   4. Close an editing of one rule: the hint about a long group should come at the group's header after the earlier hint is closed.
3. Under a standing hint the screen is shaded, so the amber frame of a rule you have just changed looks dim, and the shade also lies over an open bottom panel. Both were so before this change; the second was seen only with a stand-in panel. Changing it costs one round of correction with its review; a task costs one line; letting it through costs nothing. I recommend a task, since it is about how every hint looks, not about this change. Its weak point: the new hints make the dim frame show more often. Fix it in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which. The answers marked as the day adviser's were given in your name and you have not confirmed them.

4. The header of a group on a phone is always three lines, about 22 px taller than a two-line one before, so that rows below no longer jump (day adviser). Two lines with a cut name was the other way. (See the first picture.)
5. In a map run the words "zapisz program" appear only when you edit a copy that has to be saved; over a saved program the game shows the words of the programs screen, since there the change applies at once (day adviser).
6. The last sentence of the hint about the same rules, "Odtąd poprawisz je w jednym miejscu", stays, although a number you make a variable is then set at each use (day adviser).
7. A hint waits at an open panel only where closing the panel would give it a place; where a fixed bar alone leaves no room, it takes another place as before.
8. A hint about a program's layout that already stands is not swapped for another one at the next closing while it still fits; the other one waits.
9. The three smaller things named above were written in the task as things to do with it, and are part of this request.
10. A new decision of the foundation, split off a full one with the same meaning: what the bar of tabs on a phone lies over counts as out of the window.
11. A changed decision: the hint about a common condition is no longer the only one that stands on the programs screen with no map run going on.
12. The two new hints may stand on the programs screen with no map run going on, which is an exception to the rule that later hints stand while a map run goes on. The task you accepted says: "Obie podpowiedzi sprawdza się w tej samej chwili co „Wspólny warunek”: gdy zamyka się edycja reguły albo grupy, na ekranie Programy i w przejściu".
13. Tests that quote decisions were added or altered, so that each new sentence has a test.

## Cost

About four hours, from the evening of 2026-12-30 into the night. About 182 million tokens, mostly read from cache: 88.6 million on Haiku, 78.1 million on Sonnet, 15.8 million on Opus. Two review rounds with one fix each: of the whole change (passed, nine small remarks fixed) and of the step that compares the decisions with the code (failed once, fixed, passed).

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the cycle's record stays valid.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — po przeglądach; na Twoją odpowiedź czeka kilka sprawdzeń, których nie dało się zrobić w działającej grze.

## Co zobaczysz

Na telefonie ramka podpowiedzi, która nie blokuje ekranu, stoi teraz przy dole okna, a nie pod podświetlonym elementem. Dopóki trwa podpowiedź, strona ma na końcu puste miejsce, więc każdą regułę da się wysunąć nad ramkę. Gdy ramka zasłoniłaby element, strona przewija się raz. Ramka nie wchodzi na otwarty panel na dole ekranu; gdy nie ma nad nim miejsca, podpowiedź czeka, aż panel zamkniesz.

Samouczek ma dwie nowe podpowiedzi. „Długa grupa” pada, gdy w jednej grupie jest co najmniej osiem reguł. „Te same reguły” pada, gdy trzy lub więcej reguł wypełniających grupę stoi też w innym programie albo grupie, i radzi zrobić z nich funkcję. Obie są sprawdzane po zamknięciu edycji reguły albo grupy, a jedno zamknięcie daje najwyżej jedną z trzech podpowiedzi o układzie programu.

Trzy drobiazgi: nagłówek grupy na telefonie ma stałą wysokość (trzy linie), okno samouczka przy przewijaniu nie zamyka już otwartego panelu, a część drzew na jednej mapie leśnej wyszła z mgły. Zrzuty są wyżej.

### Pod spodem

Nowy odczyt programu znajduje długie grupy i powtórzone reguły; ustawianie ramki na telefonie przebudowano. Kształt zapisu gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Nikt nie widział podpowiedzi obok prawdziwego otwartego panelu na dole ekranu, bo żaden ekran gry nie pokazuje dziś obu naraz. Gracz trafiłby na usterkę dopiero, gdy taki ekran powstanie. Trzymają to testy w symulowanej stronie i jedna próba z atrapą panelu. Zrobienie ekranu tylko do sprawdzenia to osobne zadanie; zadanie na sprawdzenie to jedna linia; przepuszczenie nic dziś nie kosztuje. Polecam przepuścić, bo gracz dziś tam nie dojdzie. Słaby punkt: następny ekran z obiema rzeczami może wyjść bez sprawdzenia. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?
2. Nikt nie próbował zmiany na prawdziwym telefonie, palcem, ani w Firefoksie czy Edge. Gracz odczułby ramkę na regule albo skaczącą stronę. Sprawdzenie ręczne to kilka minut Twojego czasu. Polecam zrobić je po scaleniu na swoim telefonie. Słaby punkt: usterka znaleziona wtedy jest już u graczy. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?
   Kroki (wynik zapisz jako uwagę):
   1. Uruchom grę z tej gałęzi i otwórz ją na telefonie.
   2. Zacznij przejście z programem z jedną grupą i ośmioma regułami i zatrzymaj je, zanim zamkniesz podpowiedź o pomarańczowym pasku.
   3. Ramka powinna stać przy dole; przewiń, aż ostatnia reguła i przycisk dodania reguły będą nad nią, i dotknij ich.
   4. Zamknij edycję jednej reguły: po zamknięciu wcześniejszej podpowiedzi powinna przyjść podpowiedź o długiej grupie przy nagłówku grupy.
3. Pod stojącą podpowiedzią ekran jest przyciemniony, więc bursztynowa ramka właśnie zmienionej reguły wygląda blado, a cień leży też na otwartym panelu. Tak było przed tą zmianą. Poprawka to jedna runda z przeglądem; zadanie to jedna linia. Polecam zadanie, bo dotyczy wyglądu każdej podpowiedzi. Słaby punkt: nowe podpowiedzi pokażą to częściej. Poprawić w tym PR, zrobić zadanie czy przepuścić?

### Akceptujesz scalając

Scalając przyjmujesz te punkty; powiedz, który Ci nie pasuje. Odpowiedzi doradcy dnia padły w Twoim imieniu i nie są przez Ciebie potwierdzone.

4. Nagłówek grupy na telefonie ma zawsze trzy linie, około 22 px więcej niż dawny dwuliniowy, żeby wiersze niżej nie skakały (doradca dnia).
5. W przejściu słowa „zapisz program” pojawiają się tylko przy kopii do zapisania; przy zapisanym programie stoi brzmienie z ekranu Programy (doradca dnia).
6. Zdanie „Odtąd poprawisz je w jednym miejscu” zostaje, choć liczbę wybraną jako zmienna ustawia się w każdym użyciu (doradca dnia).
7. Podpowiedź czeka na panel tylko wtedy, gdy jego zamknięcie dałoby jej miejsce.
8. Stojąca podpowiedź o układzie programu nie jest podmieniana przy następnym zamknięciu edycji, dopóki pasuje.
9. Trzy drobiazgi wymienione wyżej były w zadaniu jako rzeczy do zrobienia przy okazji.
10. Nowa decyzja w fundamencie, wydzielona z pełnej bez zmiany sensu: to, co przykrywa pasek zakładek na telefonie, liczy się jako poza oknem.
11. Zmieniona decyzja: podpowiedź o wspólnym warunku nie jest już jedyną, która stoi na Programach bez trwającego przejścia.
12. Nowe podpowiedzi mogą stać na Programach bez przejścia, co jest wyjątkiem od reguły o późniejszych podpowiedziach; wynika z przyjętego zadania (punkt 4).
13. Dodano albo zmieniono testy cytujące decyzje.

## Koszt

Około czterech godzin. Około 182 mln tokenów, głównie z pamięci podręcznej: Haiku 88,6 mln, Sonnet 78,1 mln, Opus 15,8 mln. Dwie rundy przeglądu po jednej poprawce.

## Jak scalić

Zwykłym commitem scalającym, żeby link do zapisu przebiegu nie przestał działać.

</details>

## Technical changes

- What a later hint does on a phone: bottom place first, blank room, one scroll, waiting at a sheet (8d0a2164e, b1b6caf62, 6d8143e9e; `react-tutorial-step.tsx`, `styles.css`).
- The header height, the window's scroll and the trees (b27ea41c5, 801f7692e).
- The two hints: a move of existing code first (6a4c2a337), the reading of a program (`src/browser/sim/program-advice.ts`, 801f7692e), drawing and words (46554b638), raising at a closed editing (c669047e9).
- Fixes of the small review findings (2c3e5b097, 7ac7f6c42 to eff25be47) and of the decisions' checks (b417cdf28, d230a9a1f).

## Checks

- All tests in CI after the last slice, on 2c3e5b097, before the fixes: success, https://github.com/mariusznazar/loop2/actions/runs/52868568110 . The final gate is the CI run on this request's last head.
- Foundation check on d230a9a1f: 0 errors.
- Mutation run of the new simulation file: 75 mutants, 75 killed.
- Walked in a headless browser: both hints on a phone and a computer, their texts, the split and the function done as the texts say, and a course of 400 game minutes before and after with the same result.
- Not walked, held by tests only: a moment ending under an open panel, the window's scroll, bringing the hints back, a group with a function or a dead element, the priority of the common condition.

## Foundation entries

- D-1190 (row 1): the advice to split a group of eight or more rules; its narrowing of D-482 is the cycle's.
- D-1191 (row 2): the advice to make a function of rules that stand in two places; its narrowing of D-482 is the cycle's.
- D-1192 (row 3): one closing brings at most one hint on the layout of a program.
- D-482 (row 5): blank room at the end of a phone's page under a later hint.
- D-536 (rows 4, 6, 7): the bottom place first on a phone, clear of an open sheet, one scroll.
- D-810 (the cycle's): its step is not the only one on Programy without a map run.
- D-1193 (the cycle's): what the bar of tabs lies over counts as out of the window, moved from D-536 with its pair: complies, "a step of a first visit on a phone taking, of two scrolls that hold its frame, the one that leaves less of its element under the bar of tabs"; violates, "a step in the computer layout scrolling its element out from under a bar of tabs".
- Tests holding a decision by a line `decision:`, added or altered: `tests/browser/screen-layout.test.mjs`, `tests/browser/tutorial-phone.test.mjs`, `tests/sim/hints.test.mjs`, `tests/sim/program-advice.test.mjs`, and in `tests/view/` the files of the step, its place, the window, the layer and the program advice. No invariant test, surface or *Violated* mark changed.

## Minor findings

- One test lacks the line that names the decision it holds: "the first long group from the top", `tests/sim/program-advice.test.mjs`. Reviewer: "The part is held (the probe turns two tests red), so only the line is missing."
- D-1192 does not say that a standing hint stays at a closing. Reviewer: "`nextLayoutAdvice` keeps a standing hint while it fits, so a closing at which „Wspólny warunek” fits as well brings nothing"; the task gives no words for it, so no clause was added.

## Findings outside the task's scope

- A standing hint's shade lies over an open bottom sheet and dims the changed rule's frame; behaviour from before this change (item 3).
- The file `src/browser/view/tutorial-shared.ts` still says "shared" though it holds three advices, and two older tests (`tests/sim/repertoire.test.mjs`, `tests/sim/tree-entry.test.mjs`) refer to points of past tasks.

## Course of the cycle

- **Task and sources:** hints about groups and functions when a player's program needs them; independent task, frozen copy in the record; code read on main at 089ac980d.
- **Process pin:** d1746f451396b8a38e49c22eb75156fcd703d8ed
- **Spec:** none; the task's seven settlement rows left no open design choice.
- **Route:** planned, since the phone frame, two hints and the decisions are more than one agent holds.
- **Plan:** eight slices, in the record.
- **Choices:** other choices of the cycle are in the record's questions table (P-1 to P-6, P-8 to P-12, C-4, C-5, C-8).
- **Blocking findings left:** none
- **Record:** added after the request opens.
