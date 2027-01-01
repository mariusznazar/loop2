**State: ready** — review and checks inside the cycle passed; two small display faults wait for your answer on whether to make tasks of them.

## What you will see

On a journey the small drawing on a computer is now called „Okolica”: the character stands in the middle, every tile up to 3 steps around shows, and an amber arrow points to the camp while it is farther than that. Under it stands the distance from the camp. „Powiększ” opens a wide window „Cały odkryty świat” that always holds the whole discovered world with the legend of the lands. On a phone the tab „Teren” holds the whole world in a frame that follows the character; a finger moves it, and „Pokaż postać” brings it back. The drawing of an ordinary map is unchanged.

The screenshots were taken before the landscapes of the lands were merged into this branch, so the picture of the scene above the drawings is older than what you will play.

Close to the camp:

![computer, close to the camp](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/near-computer.png?raw=true)
![window, close to the camp](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/near-window.png?raw=true)
![phone, close to the camp](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/near-phone.png?raw=true)

14 tiles from the camp:

![computer, 14 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/mid-computer.png?raw=true)
![window, 14 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/mid-window.png?raw=true)
![phone, 14 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/mid-phone.png?raw=true)

42 tiles from the camp:

![computer, 42 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/far-computer.png?raw=true)
![window, 42 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/far-window.png?raw=true)
![phone, 42 tiles](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/far-phone.png?raw=true)
![phone after moving the world](https://github.com/mariusznazar/screenshots/blob/64dad9b1dead0bf0d4b1dd9f64a5755ee2cccff3/loop2/caly-odkryty-swiat/far-phone-panned.png?raw=true)

### Underneath

The phone frame uses the browser's own scrolling, so momentum, the mouse wheel and the scrollbar work as anywhere else. Nothing is added to the saved game.

## For you to decide

### Needed from you

none

### Fix or let through

1. On a computer screen of 1280 × 720 the wide window of the whole world can lie over the button „Powiększ”, so a player who clicks there a second time to close it cannot reach it. The window still closes with „✕”, with Escape and with a click beside it. Making a task of it costs a short later change of where the window or the button stands; undoing it, nothing. Leaving it costs nothing now; undoing it, nothing. I recommend leaving it, since three other ways close the window; the weak point is that the task asked the window to open and close like the one of a map. Make a task of it?
2. On a computer, pointing at a row of the table of tiles whose line of numbers is long makes the small card taller, so the table below moves down and the cursor may end on another row. This looks older than this change, which is a guess from reading the code. Making a task of it costs a later small change of the card; undoing it, nothing. Leaving it costs nothing now; undoing it, nothing. I recommend a task, since it makes the table hard to point at; the weak point is that nobody compared it with the game before this change. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Within one long movement of the finger the world moves only as far as was possible when the movement began, so around a bend of the world you lift the finger and move again. Writing the movement by hand instead would lose the browser's momentum and scrollbar.
4. Where two parts of the world have nothing discovered between them, they are joined by a straight way, and on it several movements may show nothing new. Leaving the camp out of reach was the other way, which the task forbids.
5. "The tiles never all disappear" is read as: the middle of some tile always stays inside the frame. In the bottom right corner that tile can lie under „Pokaż postać”.
6. The frame on a phone is as high as the window less a fixed margin (436 px on the checked phone), and closing the window of the end of a journey leaves the world where you moved it.
7. New automatic tests quote the new rules of the drawings, and two older tests were changed: the legend is no longer under the small drawing, and the colours of the lands are now checked on the drawing of the whole world.

## Cost

About 1 h 30 min of agent work; Claude Opus wrote and reviewed (29.8 million tokens), Claude Sonnet led (8.3 million). One round of review found no serious fault; two minor ones, one fixed and one left, listed under Findings outside the task's scope. The table of stages is in the record of the cycle.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — przegląd i sprawdzenia w cyklu przeszły; dwie drobne usterki wyświetlania czekają na Twoją decyzję, czy zrobić z nich zadania.

## Co zobaczysz

W podróży mały rysunek na komputerze nazywa się „Okolica”: postać stoi w środku, widać wszystkie kafelki do 3 kroków od niej, a bursztynowa strzałka pokazuje obóz, gdy jest dalej. Pod rysunkiem stoi odległość od obozu. „Powiększ” otwiera szerokie okno „Cały odkryty świat”, które zawsze mieści cały świat z legendą krain. Na telefonie w zakładce „Teren” świat stoi w ramce, która idzie za postacią; palec go przesuwa, a „Pokaż postać” wraca. Rysunek zwykłej mapy bez zmian.

Zrzuty powstały przed dołączeniem krajobrazów krain, więc obraz sceny nad rysunkami jest starszy niż w grze.

### Pod spodem

Ramka na telefonie korzysta ze zwykłego przewijania przeglądarki. Zapis gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić albo przepuścić

1. Na ekranie 1280 × 720 szerokie okno całego świata może zasłonić przycisk „Powiększ”, więc nie da się nim zamknąć okna drugim kliknięciem. Zostają „✕”, Escape i kliknięcie obok. Zadanie: później mała zmiana położenia okna albo przycisku; cofnięcie nic nie kosztuje. Zostawienie: dziś nic nie kosztuje. Polecam zostawić, bo są trzy inne sposoby; słaby punkt: zadanie mówiło, że okno otwiera się i zamyka jak okno mapy. Zrobić z tego zadanie?
2. Na komputerze wskazanie w tabeli wiersza, którego linia liczb jest długa, powiększa małą kartę, więc tabela zjeżdża i kursor może trafić na inny wiersz. Wygląda na usterkę starszą niż ta zmiana (domysł z lektury kodu). Zadanie: później mała zmiana karty; cofnięcie nic nie kosztuje. Zostawienie: dziś nic nie kosztuje. Polecam zadanie, bo utrudnia wskazywanie w tabeli; słaby punkt: nikt nie porównał z grą sprzed zmiany. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

3. W jednym długim ruchu palca świat przesuwa się tylko tak daleko, jak było można na początku ruchu, więc za zakrętem świata trzeba puścić i pociągnąć znowu.
4. Dwie części świata, między którymi nic nie odkryto, łączy prosta droga; na niej kilka pociągnięć może nie pokazać nic nowego.
5. „Kafelki nigdy nie znikają wszystkie” czytam tak: środek jakiegoś kafelka zawsze zostaje w ramce. W prawym dolnym rogu może on leżeć pod „Pokaż postać”.
6. Ramka na telefonie ma wysokość okna pomniejszoną o stały margines (436 px na sprawdzonym telefonie), a zamknięcie okna końca podróży nie cofa przesunięcia.
7. Nowe testy cytują nowe reguły rysunków, a dwa starsze zmieniono: legendy nie ma już pod małym rysunkiem, a kolory krain sprawdzane są na rysunku całego świata.

## Koszt

Około 1 h 30 min pracy agentów; Claude Opus pisał i przeglądał (29,8 mln tokenów), Claude Sonnet prowadził (8,3 mln). Przegląd nie znalazł poważnych usterek; z dwóch drobnych jedną poprawiono, a druga (ciemna obwódka strzałki używa koloru opisanego dla czegoś innego) zostaje, opisana niżej po angielsku.

## Jak scalić

Commitem scalającym, żeby link do zapisu cyklu działał.

</details>

## Technical changes

- What the player sees on a journey is drawn by new view code: the surroundings with the arrow, the whole-world window and the movable phone frame. Commits 80402a2ed (feature, tests, decisions D-1476 and D-1595) — files `src/browser/view/camp-arrow.ts`, `journey-pan.ts`, `journey-world-frame.tsx`, `map-card.tsx`, `terrain-drawing.tsx`, `terrain-picture.ts`, `tile-list.ts`, `src/browser/journey-map.css`.
- The styleguide and both copies of the skill loop2-play describe the drawings (d18037513, fe925c09c, 5324e6190, a65ce9ac5, 889f6bc1c).
- The fix for the Minor findings rewraps comments only (5879b5b4d); the return step (70e42b454) corrects *Verification* of D-19 and D-1100, quotations of two tests and one comment.
- The merge of main with the landscapes of lands (0c2e13ad5) resolved two lines of the styleguide.

## Checks

- The final gate is the CI run on the last head of this request; its result is filled in below.
- CI run ordered by hand on 889f6bc1c, before the fix and the merge: success, https://github.com/mariusznazar/loop2/actions/runs/53126600220
- Focused runs of the agents, each exit 0, last on the merged tree: build, typecheck, foundation check, instruction check, 22 files of `tests/view` (242 tests), `tests/browser` journey and screen-layout (42), `tests/quality` (131). The whole suite was not run locally, on the requester's instruction.
- UI states and screenshots: walked in the real game at 1280 × 720 and 360 × 740 with touch (near, 14 and 42 tiles, after the end), and again after the merge; see the report of the author. Not tried: Firefox, Edge and a real phone.
- Directories of earlier tasks left standing: kolejne-mapy-kucharza (task/kolejne-mapy-kucharza, not merged); wt-19 (task/kolejne-mapy-kucharza-s19, uncommitted, not merged); krajobrazy-krain (task/krajobrazy-krain, uncommitted at the time, not merged then); testy-karty-i-python (task/testy-karty-i-python, uncommitted); base (detached, goes with its directory).
- Record checks: filled in with the record's link.

## Foundation entries

- D-1476 (projected and row 1): on a journey the small drawing shows the surroundings up to 3 steps with the arrow and the distance, „Powiększ” the whole discovered world, and the phone shows the whole in the tab „Teren”.
- D-1595 (row 2, with the sentences that follow from it in D-19, D-396 and D-1100): on a phone the player moves the world of a journey with a finger in its frame, sideways too, and „Pokaż postać” returns to the character.
- D-1100 (row 3): the window of a journey always fits the whole discovered world, and a tile in it has an upper size.

## Minor findings

none

## Findings outside the task's scope

- The dark outline of the arrow uses the colour role `tile-hidden`, whose written meaning is "a place not yet known"; nothing the player sees is wrong and the task prescribes the outline. Reviewer: "The use of `tile-hidden` still has no decision behind it, but that is the human's choice." `src/browser/journey-map.css` (`.camp-arrow`). A one-sentence decision would name the use.
- The window of the whole world can cover „Powiększ” at 1280 × 720 (item 1). Author: "its second press is not reachable with a mouse there. The window of a map, about 648 px wide in the middle, covers the same place by its measures; not checked in the browser."
- Hovering a table row can move the table (item 2). Author: "hovering a row of the table with a longer tile line makes the small card taller, so the table under it moves down"; guessed older than the change.

## Course of the cycle

- **Task and sources:** task 11 of loop2 project 7 (the whole discovered world on a journey), a plan item; accepted 2027-01-01.
- **Process pin:** 05c7b2724b8d246d007518ad38d3e955c977fef8.
- **Spec:** none; the task fixes the drawings and its rows settle the entries.
- **Route:** one author without a plan; on the requester's instruction the styleguide and the skill were written beside it by a second agent.
- **Plan:** none.
- **Choices:** 1 besides those above, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added with its commit.
