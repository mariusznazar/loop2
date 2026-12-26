**State: ready** — one item under "Fix or let through" waits for your answer, the rest you only accept by merging.

## What you will see

The game looks and works as before. It no longer downloads two pictures of a bending figure, one of the mage and one of the craftsman, which nothing showed. A player on a weak connection has two fewer files that could keep the animated scene from appearing.

The page on your computer that shows the drawings of the scene no longer has the row "schylanie". An agent that needs a picture of the whole standing mage now asks the script that makes the mage's drawings to write one into a working file.

### Underneath

The two pictures, everything that served only them in the game, the drawing scripts, their materials and the texts that mentioned them are gone. Every other picture of the game is byte for byte the same.

## For you to decide

### Needed from you

none

### Fix or let through

1. In the running game the change was tried on a map with the mage: the scene drew, and no picture failed. The craftsman, gathering, dying and the phone layout were not tried in the running game; only the tests hold them. If something there is broken, a player sees a missing figure or no scene. Trying them now costs one more session with the game started and a round of review; undoing it costs nothing. A separate task leaves them untried until it runs; undoing it costs nothing. Letting it through accepts that risk; a fault found later takes a correction. I recommend letting it through, since the tests of the screens cover these figures and none of their pictures changed. Its weak point: a test does not look at the screen. Try them in this request, make a task of it, or let it through? To check by hand:
   1. Start the game on your computer and enter a map with the craftsman.
   2. Watch the character walk, gather and stand; each time you should see the whole figure.
   3. Let a character die in a fight; you should see the movement of dying.
   4. Do the same on a narrow window, as on a phone.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The script writes the standing mage only when asked, then makes nothing else, and it refuses to write into the folder of the game's pictures, so that no unused picture can return there by mistake.
3. Two decisions changed as the task gives: the scripts of both characters no longer keep a finished sheet of bending; and the finished sheets hold standing, running and dying, with no bending.
4. Both decisions now say plainly what no test checks: that the building of the game never runs the drawing scripts, and that no movement is written separately for one character. An agent compares a change with their examples by hand.
5. Tests that guard rules changed: two lost the two deleted pictures from their lists or the movement of bending, four tests of the drawing scripts no longer check the sheet of bending, and two existing tests were marked as guarding how a character stands still in a movement. No rule got weaker.

## Cost

About an hour of work by four agents, about 34 million tokens, almost all of them read from cache: the middle model about 26 million, the strongest about 8 million. Two rounds of correction after reviews.

## How to merge

Merge with a merge commit, so that the link to the record of the work keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — jeden punkt w „Poprawić czy przepuścić” czeka na Twoją odpowiedź; resztę przyjmujesz samym scaleniem.

## Co zobaczysz

Gra wygląda i działa jak przedtem. Nie pobiera już dwóch obrazków schylającej się postaci, maga i rzemieślnika, których nic nie pokazywało. Gracz ze słabym łączem ma o dwa pliki mniej, przez które animowana scena mogłaby się nie pojawić.

Strona na Twoim komputerze, która pokazuje rysunki sceny, nie ma już wiersza „schylanie”. Agent, który potrzebuje obrazka całego stojącego maga, prosi o niego skrypt robiący rysunki maga, a ten zapisuje go do pliku roboczego.

### Pod spodem

Zniknęły oba obrazki, wszystko w grze, co służyło tylko im, ich obsługa w skryptach i materiałach oraz wzmianki w tekstach. Każdy inny obrazek gry jest co do bajtu taki sam.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić czy przepuścić

1. W działającej grze sprawdzono mapę z magiem: scena się narysowała i żaden obrazek nie zawiódł. Rzemieślnika, zbierania, umierania i układu na telefonie nie sprawdzono w działającej grze; pilnują ich tylko testy. Gdyby coś było tam zepsute, gracz zobaczy brak postaci albo brak sceny. (a) Sprawdzić teraz: jeszcze jedna sesja z uruchomioną grą i runda przeglądu. (b) Zadanie: do jego wykonania pozostaje niesprawdzone. (c) Przepuścić: przyjmujesz to ryzyko, a błąd znaleziony później wymaga poprawki. Polecam (c), bo testy ekranów obejmują te postacie, a żaden ich obrazek się nie zmienił. Słaby punkt: test nie patrzy na ekran. Co wybierasz? Sprawdzenie ręczne:
   1. Uruchom grę na swoim komputerze i wejdź rzemieślnikiem na mapę.
   2. Patrz, jak postać idzie, zbiera i stoi; za każdym razem powinna być widoczna cała.
   3. Pozwól postaci zginąć w walce; powinien być widoczny ruch umierania.
   4. Powtórz to w wąskim oknie, jak na telefonie.

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Skrypt zapisuje stojącego maga tylko na żądanie, nie robi wtedy nic innego i odmawia zapisu do folderu obrazków gry, żeby nieużywany obrazek nie wrócił tam przez pomyłkę.
3. Dwie decyzje zmieniły się tak, jak podaje zadanie: skrypty obu postaci nie utrzymują już gotowego arkusza schylania; gotowe arkusze mają stanie, bieg i umieranie, bez schylania.
4. Obie decyzje mówią teraz wprost, czego żaden test nie sprawdza: że budowanie gry nigdy nie uruchamia skryptów rysunków i że żadnego ruchu nie opisuje się osobno dla jednej postaci. Agent porównuje zmianę z ich przykładami sam.
5. Zmieniły się testy pilnujące reguł: z dwóch wypadły oba usunięte obrazki albo ruch schylania, cztery testy skryptów rysunków nie sprawdzają już arkusza schylania, a dwa istniejące testy oznaczono jako pilnujące, jak postać stoi w ruchu. Żadna reguła nie osłabła.

## Koszt

Ok. godzina pracy, czterech agentów, ok. 34 mln tokenów, prawie wszystkie czytane z pamięci podręcznej: model średni ok. 26 mln, najmocniejszy ok. 8 mln. Dwie rundy poprawek po przeglądach.

## Jak scalić

Scal z commitem scalającym, żeby link do zapisu pracy dalej działał.

</details>

## Technical changes

The game, the scripts and the texts lose the sheets of bending; nothing else changes its behaviour.

- `79980c94`: deletes `assets/sprites/mage-bend.png` and `craftsman-bend.png`; removes the movement `bend`, the `bend` sheet of the character data, `sheetThing` and `columnsOf`; removes the row of the drawings page; the sprite scripts make no sheet of bending and each `frames.json` lost its `bend` list; adds `scripts/mage-sprites.mjs --standing <file>`; updates README, both copies of `loop2-scene-art`, the styleguide and the tests; changes D-539 and D-710.
- `30c7237c`: the fix of the five Minor findings of the review of the whole change (comments, one sentence of the skill, two `decision: D-710` lines, `CharacterMotions` renamed to `FigureMotions`).
- `55dd5d9e` and `3a3c978a`: the return step renamed one test whose name was no longer true and removed examples from the two decisions; its review held that removal wrong, and the fix put the examples back and named the unchecked parts.

## Checks

The final gate is the CI run on the last head of this request; the whole gate was not run on the author's computer.

- Focused checks on this computer: typecheck, the view and simulation tests, the scene-art skill tests, the quality tests, the foundation check (exit 0) and the instruction check (exit 0) passed. A view test and the format check each failed once on unfinished work and passed after the change was corrected.
- Own-work check: both scripts run leave every other picture unchanged; the standing mage written by the new option equals, pixel by pixel, the frame it replaces.
- Walk through the running game and the drawings page (headless browser): a map run with the mage drew the scene, asked for no sheet of bending and no picture failed; the drawings page has no bending row; the option refuses the folder of the game's pictures. Not walked: the craftsman, gathering, dying, the phone layout. Screenshots were inspected and not published, since the change adds nothing to look at.
- Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes) and `base` (detached, a base copy named for no task).

## Foundation entries

Two decisions changed; no entry is new.

- **D-539** (`the cycle's`): the two figures' scripts no longer keep a sheet of bending as a finished file; they still join with the picture code of the skill `loop2-scene-art`.
- **D-710** (`the cycle's`): the sheets of an archetype hold standing, running and dying, and no bending.

Tests that changed and hold a rule: `tests/view/action-coverage.test.mjs` (invariant `scene-picture-coverage`: only standing is left among the movements that show no action); `tests/view/icons.test.mjs` (invariant `sprite-credits`: the two files left the list); `tests/mage-sprites.test.mjs` and `tests/craftsman-sprites.test.mjs` (two tests each, lines `decision: D-539`); `tests/view/scene-movement.test.mjs` and `tests/view/scene-described-movement.test.mjs` (one new line `decision: D-710` each, no assertion changed). No invariant's sentence, surface or *Violated* mark changed.

## Minor findings

One comment stays too long; it does not affect the game or the tests.

- `src/browser/sim/data/scene.ts:107`, the review of the fix: "the comment at `src/browser/sim/data/scene.ts:107` still has a line of 155 characters. The overlong line only moved down one. Rewrapping lines 107–108 closes it."

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** remove the pictures of bending of the mage and the craftsman; an independent task, its document accepted 2026-12-26, base `e0543db6`.
- **Process pin:** `41f4444b9a8248a4437b48307309dd4c0c208073`, unchanged.
- **Spec:** none, since the task left no open design choice.
- **Route:** one author without a plan, since one agent holds the change.
- **Plan:** none.
- **Choices:** two beyond the task's words, the behaviour of the new option (item 2) and the unchecked parts named in the decisions (item 4).
- **Blocking findings left:** none.
- **Record:** written and linked after this commit
