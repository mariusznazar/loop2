**State: ready** — the camp picture is made and reviewed; items 1 and 2 under *Fix or let through* wait for your answer.

## What you will see

The band of characters at a fire that always burned is gone from the top of Siedziba. In its place stands one picture of the whole camp: a clearing in the forest with the campfire, a log and the chest.

- The campfire on the picture is your camp's campfire: a full flame, a small one during its last hour, and grey and still when it is out. In a new game it is out until somebody lights it.
- Every character who is at the camp stands there in what they wear. One who works shows the movement of that work, and walks to the chest first where the work takes something from it. One whose work has stopped sits with an exclamation mark; one with nothing to do sits without it.
- A click or a touch on a character opens a closer view beside the picture, or under it on a phone: name, archetype, the line of what the character does, arrows to the next character and a link to the character's screen. The keyboard and a screen reader reach every character too.
- The windows of the tutorial keep the old band.

The rules of the camp, its times, its numbers and the save do not change.

![Camp with a burning fire and several actions](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/camp-burning-fire.png?raw=true)

![Camp with the fire out and stopped work](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/camp-fire-out.png?raw=true)

![Twelve characters on a phone](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/twelve-phone.png?raw=true)

![Closer view on a computer](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/closeup-computer.png?raw=true)

![Closer view on a phone](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/closeup-phone.png?raw=true)

![One character at work, the rest on maps](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/one-at-camp.png?raw=true)

### Underneath

The picture is painted on a canvas from the figures and movements the expedition scene already has; with twelve characters at work on a phone layout it took 1.7 % of the browser's main thread on the machine that measured it, against 0.7 % on another screen.

## For you to decide

### Needed from you

none

### Fix or let through

1. **The tutorial's first step hides the top of the picture on a small computer window.** A new player with a window of 1280 × 720 sees the first step of the tutorial scroll the page down by about 150 pixels, so the upper part of the camp picture is out of sight until they scroll back; before this change the same step did not scroll.
   - Fix it in this request: the step no longer pushes the picture away, or shows it another way; about half an hour with its review; the risk is that the step's card covers something else; undoing costs one commit.
   - Make a task of it: nothing changes now; the first impression of a new game stays as described until the task is done.
   - Let it through: as above, with no task.
   - Recommendation: make a task of it, because the whole picture is one scroll away and the task asked nothing about the tutorial's position. Weak point: it is the first thing a new player sees.
2. **Some things were not tried in a running browser.** A character leaving the camp or arriving while Siedziba stands open (unit tests cover it), a really hidden browser tab (it was imitated), Firefox, Edge, a real phone, a real screen reader, and the two late corrections of how the keyboard focus moves without scrolling the page.
   - Check it in this request: a walk through the first and the last of these in the browser, about half an hour; the browsers and devices that are not on this machine stay untried.
   - Make a task of it, or let it through: the risk is a fault that only you or a player would meet; fixing it later costs an ordinary correction.
   - Recommendation: let it through and try it by hand on your phone, because the tests hold the behaviour. Weak point: tests do not see how it looks.
   - By hand, on the test server after the merge: open Siedziba on a phone with a few characters; touch a character; send one of them on an expedition and come back to Siedziba; the picture shows one character fewer and the others keep their places.

### You accept by merging

Merging accepts these items; say which one does not suit.

3. **The look, which the task leaves to the author:** a sitting character has its legs stretched out, and the mage in its starting robe sits barely lower than it stands; the exclamation mark is large and floats high over some heads; in a crowd the arrow of the chosen character is easy to lose, and characters stand close together left of the fire; a character walking to the chest crosses the fire; the clearing is under snow, as the game's forest is.
4. **Who gets no exclamation mark:** a character that only goes hungry and has no camp program sits without one, since its card does not say that work has stopped.
5. **The closer view shows the mark of the chosen character alone**, so that a neighbour's mark is not read as theirs.
6. **Answers given for you and not yet confirmed:** the picture at the very top of Siedziba, the closer view beside it and under it on a phone, the whole camp at once with small figures, a forest clearing, and an exclamation mark for stopped work.
7. **Records of the product you did not see before:** two new decisions, one saying what the camp picture shows and one how the closer view works; and ten older decisions, one word of the glossary and one rule the server must keep, each corrected so that they speak of the picture in place of the band (listed under *Foundation entries*).
8. **Four new rules of the screen's style with no decision behind them:** the order of the closer view from the top; the still forest and working controls while pictures load or cannot be drawn; the keyboard focus moving to the chosen character when its control disappears; and one mark in the closer view.
9. **A rule the server must keep now also names the files of the camp picture**; its test was changed only in its description. Several tests now hold sentences of the decisions, most of them new.
10. **One repair ordered by the day's advisor:** a sentence that an earlier correction had broken inside a recorded decision, about a rejected game engine, reads as before again.

## Cost

About 3 hours 15 minutes of working time, 160 million tokens (152 million of them read from cache): Sonnet 5.6 141 million, Opus 5.6 18 million. Reviews: one of the drawing of the signs; one of the whole change with one fix and its review; one of the correction of the product's records with one fix and its review. One red run of all the tests was fixed on the way. The table of stages stands in the record linked at the end.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — obraz obozu jest zrobiony i przejrzany; punkty 1 i 2 w *Naprawić czy przepuścić* czekają na Twoją odpowiedź.

## Co zobaczysz

Z góry Siedziby znika pas postaci przy ognisku, które paliło się zawsze. Na jego miejscu stoi jeden obraz całego obozu: polana w lesie z ogniskiem, pniem i skrzynką.

- Ognisko na obrazie to ognisko Twojego obozu: pełny płomień, mały przez ostatnią godzinę, a zgaszone jest szare i nieruchome. W nowej grze jest zgaszone, aż ktoś je rozpali.
- Każda postać, która jest w obozie, stoi tam w tym, co ma na sobie. Pracująca pokazuje ruch swojej czynności, a gdy czynność bierze coś ze skrzynki, najpierw do niej podchodzi. Ta, której praca stoi, siedzi z wykrzyknikiem; bezczynna siedzi bez niego.
- Kliknięcie albo dotknięcie postaci otwiera zbliżenie obok obrazu, a na telefonie pod nim: imię, archetyp, linię o tym, co postać robi, strzałki do następnej i odnośnik do ekranu postaci. Do każdej postaci dochodzi też klawiatura i czytnik ekranu.
- Okna samouczka zachowują stary pas.

Zasady obozu, czasy, liczby i zapis gry się nie zmieniają. Zrzuty są wyżej, w części angielskiej.

Pod spodem: obraz jest malowany na płótnie z figur i ruchów, które ma już scena wyprawy; przy dwunastu pracujących postaciach w układzie telefonu zajmował 1,7 % głównego wątku przeglądarki na maszynie, która to mierzyła, wobec 0,7 % na innym ekranie.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. **Pierwszy krok samouczka chowa górę obrazu w małym oknie na komputerze.** Nowy gracz z oknem 1280 × 720 widzi, że pierwszy krok samouczka przewija stronę o około 150 pikseli, więc góra obrazu znika, aż gracz przewinie z powrotem; przed zmianą ten krok nie przewijał strony.
   - Naprawić w tej prośbie: krok przestaje wypychać obraz; około pół godziny z przeglądem; ryzyko, że karta kroku zasłoni co innego; cofnięcie to jeden commit.
   - Zrobić z tego zadanie: teraz nic się nie zmienia; pierwsze wrażenie nowej gry zostaje takie, aż zadanie powstanie.
   - Przepuścić: jak wyżej, bez zadania.
   - Rekomendacja: zadanie, bo cały obraz jest o jedno przewinięcie dalej, a zadanie nic o tym nie mówiło. Słaby punkt: to pierwsza rzecz, którą widzi nowy gracz.
2. **Części rzeczy nie sprawdzono w działającej przeglądarce.** Odejścia albo przyjścia postaci przy otwartej Siedzibie (pilnują tego testy), naprawdę ukrytej karty (była udawana), Firefoksa, Edge, prawdziwego telefonu, prawdziwego czytnika i dwóch późnych poprawek, po których fokus klawiatury przenosi się bez przewijania strony.
   - Sprawdzić w tej prośbie: przejście pierwszego i ostatniego z tych punktów w przeglądarce, około pół godziny; przeglądarek i urządzeń spoza tej maszyny nie obejmie.
   - Zadanie albo przepuścić: ryzyko to błąd, na który trafisz Ty albo gracz; późniejsza naprawa to zwykła poprawka.
   - Rekomendacja: przepuścić i sprawdzić ręcznie na swoim telefonie, bo zachowania pilnują testy. Słaby punkt: testy nie widzą, jak to wygląda.
   - Ręcznie, na serwerze testowym po scaleniu: otwórz Siedzibę na telefonie z kilkoma postaciami; dotknij postaci; wyślij jedną na wyprawę i wróć do Siedziby; na obrazie jest o jedną postać mniej, a reszta trzyma swoje miejsca.

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; powiedz, który nie pasuje.

3. **Wygląd, który zadanie zostawia autorowi:** siedząca postać ma wyciągnięte nogi, a mag w stroju startowym siedzi niewiele niżej, niż stoi; wykrzyknik jest duży i nad częścią głów wisi wysoko; w tłoku łatwo zgubić strzałkę wybranej postaci, a postacie stoją ciasno po lewej od ogniska; idąca do skrzynki przechodzi przez ognisko; polana leży w śniegu, jak las w grze.
4. **Kto nie dostaje wykrzyknika:** postać, która tylko głoduje i nie ma programu obozowego, siedzi bez niego, bo jej karta nie mówi, że praca stoi.
5. **W zbliżeniu stoi tylko znak wybranej postaci**, żeby znak sąsiada nie czytał się jako jej.
6. **Odpowiedzi dane za Ciebie i niepotwierdzone:** obraz na samej górze Siedziby, zbliżenie obok niego, a na telefonie pod nim, cały obóz naraz z małymi postaciami, polana w lesie i wykrzyknik przy stojącej pracy.
7. **Zapisy o produkcie, których nie widziałeś:** dwie nowe decyzje, o tym, co pokazuje obraz obozu, i o tym, jak działa zbliżenie; oraz dziesięć starszych decyzji, jedno hasło słownika i jedna reguła, której musi trzymać się serwer, poprawione tak, by mówiły o obrazie zamiast o pasie (lista w części *Foundation entries*).
8. **Cztery nowe reguły wyglądu ekranu bez decyzji:** kolejność zbliżenia od góry; nieruchomy las i działające przyciski, gdy obrazki się ładują albo nie da się ich narysować; fokus klawiatury przechodzący na wybraną postać, gdy jej przycisk znika; jeden znak w zbliżeniu.
9. **Reguła serwera obejmuje teraz też pliki obrazu obozu**; w jej teście zmienił się tylko opis. Więcej testów pilnuje teraz zdań z decyzji, większość z nich jest nowa.
10. **Jedna naprawa zlecona przez doradcę dnia:** zdanie o odrzuconym silniku gry, przerwane w zapisanej decyzji przez wcześniejszą poprawkę, czyta się znów jak przedtem.

## Koszt

Około 3 godzin 15 minut pracy, 160 milionów tokenów (152 miliony z cache): Sonnet 5.6 141 milionów, Opus 5.6 18 milionów. Przeglądy: rysunku znaków; całej zmiany z jedną poprawką i jej przeglądem; uzgodnienia zapisów o produkcie z jedną poprawką i jej przeglądem. Po drodze naprawiono jeden czerwony przebieg wszystkich testów. Tabela etapów jest w zapisie cyklu, z linkiem na końcu.

## Jak scalić

Commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- **The picture's drawing and data:** `d4e417c52` the two signs (`assets/sprites/camp-signs.png`); `98815f93c` the numbers of the picture and the sitting pose (`src/browser/sim/data/camp-scene.ts`).
- **Who stands where and how it is painted:** `3f6d0b3d7`, `9e597a84b`, `3c0f917ab`, `f7b332ed3` (`camp-figures.ts`, `figure-canvas.ts`, `camp-scene.ts`, `camp-canvas.ts` of `src/browser/view/`).
- **The closer view and the screen:** `eff0a9fc5`, `67a7e758d`, `627fd1001`, `d06345726`, `4fe45dcc8` (`camp-view.tsx`, `camp-choice.ts`, `page-watch.ts`, `headquarters.tsx`); `0fa6ad233`, `277c047e7` keep the old band for the tutorial's windows alone.
- **The layout measure of the play skill** lists the figures of the picture apart: `f5eb4766c`.
- **A red run of all the tests** (a test of the simulation imported the view) fixed by `e7caac021`.
- **The fix of the review of the whole change:** `0a36f7eb5` (sitting pose), `13b472917` (marks in the closer view), `ed372dd58` (focus without scrolling), `0a72bd54a` (the decisions on what the view may read).
- **Ordered by the day's advisor:** `62c4c6c8a` moves a sentence of D-04 *Rejected* that had broken another one.
- **The records of the product against the tests:** `2c91afabb`, and its fix `23db32305` with tests for six sentences that no test held.

## Checks

- The final gate is the CI run on the last head pushed to this request; its result is added here when it ends.
- A run of all the tests before the whole-change review, on `277c047e7`: https://github.com/mariusznazar/loop2/actions/runs/53288885783 — part 1 failed by one test (`cross-part-imports`), parts 2-4 passed; fixed by `e7caac021`.
- Own-work checks: the walk of the running game on a computer and a 360 px phone layout passed every requirement of the task, before the fix of the review; after it the six screenshots were taken again.
- User-interface states: screenshots above; the cases not walked are item 2.
- Not run: mutation testing, which the change does not call for, since it adds only data to the simulation.
- Directories of earlier tasks left standing: `nieaktualne-opisy-fundamentu` (`task/nieaktualne-opisy-fundamentu`, not merged), `pomiary-po-projektach` (`task/pomiary-po-projektach`, changes not committed and not merged at the start of this cycle), `testy-karty-i-python` (`task/testy-karty-i-python`, changes not committed), `base` (detached, named for no task).
- Checks of this description and of the record: added with the link to the record.

## Foundation entries

- D-1690 (new), the cycle's: the top of Siedziba shows the whole camp in one picture that follows what happens there. Pair: complies, "the camp picture in the same light at every hour of the game; a character eating at the campfire in the movement the scene shows for eating"; violates, "rain drawn over the camp picture; a fuller chest drawn as more is put into it; a flash of the whole picture as the campfire is lit". Unchecked: daylight and no weather; the chest the same whatever it holds; no sideways scroll; a new game's fire out; a character on a journey off the picture; movements other than crafting and cooking in a pot; choosing a character beyond 16; no flash.
- D-1691 (new), the cycle's: choosing a character shows it from close with its line. Pair: complies, "the close-up under the camp picture in the phone layout; „›” drawn as the shared square button"; violates, "the close-up over the camp picture in the phone layout; a frame drawn round a character under the pointer; „›” with a look of its own". Unchecked: where the closer view stands; the focus ring alone; that the arrows, the link and the cross are shared controls.
- D-389, row 5: the windows of the tutorial keep the old band with a fire that always burns. Unchecked: the clearing, the fire's place, cropping, motion.
- D-502, the cycle's: Siedziba starts with the camp picture and its closer view; the rest of the order stays. Unchecked: whether the closer view stands beside or under.
- D-04, the cycle's: the camp picture, like the scene, reads the system's setting for reduced motion.
- D-532, the cycle's: the camp picture also draws from whether its pictures have loaded and can be drawn, and from its own memories.
- D-272, the cycle's: the camp picture stands at the top of Siedziba; the window's picture stays.
- D-271, the cycle's: the old clearing stays in the tutorial's windows; the camp picture takes no new pack.
- D-540, the cycle's: the rules of the figure hold for the camp picture in place of the band.
- D-445, the cycle's: the figure on Postać stays and is compared with the one on the camp picture.
- D-396, the cycle's: a character on the camp picture may have a smaller touch target, with full-size arrows leading to each.
- D-54, unmarked: only its *Verification* changes.
- D-421, the cycle's: the example speaks of the frames of the picture band of the windows.
- Glossary "at the camp", the cycle's: no longer says that the band holds only the first that fit.
- Invariant `loop2-container-sprites`, the cycle's: the files the camp picture asks for are served too. Its test `tests/invariants/test_loop2_container_sprites.py` changed in its docstring alone.
- Tests with new or changed lines `decision:`: `tests/view/camp-canvas`, `camp-figures`, `camp-scene`, `camp-view`, `camp-choice`, `headquarters-screen`, `tutorial-picture`, `tutorial-step`, `waiting-character` and `tests/sim/camp-scene-data` (`.test.mjs`).
- Guidelines rules whose *Decision* reads `none`: the four of item 8.

## Minor findings

- The review of the fix of the whole change: "The added sentence stands in the middle of another one … The rejection of Godot can no longer be read as a sentence" (`foundations/decisions.md`, D-04 *Rejected*). Repaired by `62c4c6c8a` on the day advisor's order.
- The review of the return step: D-502 *Verification* "names an unchecked part with no «An agent compares a change with that part» and no pair, against the form of the entry."
- The review of the return step: "D-1691, example «a click on a character that opens its screen Postać» removed: a press that shows the close-up and also changes the address passes" (`foundations/decisions.md`, D-1691).

## Findings outside the task's scope

- The review of the fix of the whole change: "D-1690 and D-1691, *Verification*: still say that no test checks them, while tests carry lines `decision:` for both." Corrected later by `2c91afabb`.

## Course of the cycle

- **Task and sources:** the camp picture at the top of Siedziba, without buildings; an independent task, accepted 2027-01-02; started from `main` at `060e67a25`, with `main` at `7978253b1` merged before this request (no conflict, no number to change).
- **Process pin:** `bbcd3b94e15c41b1841ac10e03c6248a8471cdcc`, unchanged.
- **Spec:** none; the task and its five rows of settlements left no open design choice.
- **Route:** planned slices, since the change is more than one agent holds.
- **Plan:** in the record; nine slices.
- **Choices:** 12 other choices of the cycle, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the request opens.
