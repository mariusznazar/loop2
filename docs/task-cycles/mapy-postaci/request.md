**State: ready** — reviewed and fixed; two items under "Fix or let through" wait for your answer.

## What you will see

On the screen of the maps, from the second character in the team, a row stands under the tabs: the whole team, then each character with its picture and name. The whole team looks and works as before. With one character picked, all three tabs tell what that character completed from what only somebody else did: a map only somebody else solved has a dashed green circle with a grey tick (on the lists a hollow dot) and the amber words "da wprawę". The words are left out at a map the character can never solve. The counters and the bar of a region count that character and name it, and each region's strip opens at the first map the character can still do. The page of a map picks that character in the send card.

Worth a look in the game after the merge: at a map the picked character can never solve, the dashed circle carries no words; and after a return from an outing the screen starts at the whole team again.

![computer layout, a character picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/desk-kuba.png?raw=true)
![computer layout, the list of progress with the mage picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/desk-postep.png?raw=true)
![phone layout, a character picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/phone-kuba.png?raw=true)

### Underneath

The game already kept what each character completed, so the saved game is unchanged. Only the screen and the foundation's entries about it changed.

## For you to decide

### Needed from you

none

### Fix or let through

1. A few cases were never opened in a running game: a character in a manual map run picked in the row; a map solved by a character who has since left the team; a team of one; the send card on a phone; the new button on the page that shows the shared controls; the tab "Co daje" on a phone. If one is wrong, a player sees it on the first such visit. Running them now costs one more session with a browser and a review of any fix; undoing it costs nothing. Making a task of it leaves them unseen until then. Letting it through keeps the risk, which is small: the tests hold the team of one and the manual run for the card, and the card's layout did not change. I recommend letting it through; the weak point is that nobody has looked at "Co daje" on a phone, where long names are most likely to push the page sideways. Run them in this request, make a task of it, or let it through?
   The check by hand, whose result you write as a remark:
   1. Open the game on a phone, or a narrow browser window, with a team of two characters.
   2. Open the maps, pick one character, open the tab "Co daje". The page should not scroll sideways, and no text should run out of its frame.
   3. Start a manual map run with one character, go to the maps and pick it. The marks should be its own.
   (Checks, 4)
2. The counter of further maps at the right edge of a strip can lie over the words "da wprawę" of a circle that is partly faded out there, as it already lies over map names. A player sees half-covered words until scrolling a little. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The grey tick of the dashed circle is grey as in your mock-up, not green, and its contrast is now checked too; a picked character's picture in the row is smaller than on the send card (28 px); on the lists the words stand beside the map's name, not on a line of their own.
4. A character who leaves the team while picked drops the row back to the whole team, and a long name without spaces now breaks inside the counters instead of widening the page.
5. New entry of the decision log: from the second character the player picks the whole team or any one character over the tabs, and every tab then tells what it completed from what only somebody else did.
6. New entry: a map only somebody else solved has the dashed circle, grey tick and "da wprawę", unless the picked character can never solve it, and a strip opens at the first map the character can still do, anew at each change of the pick. It is separate from the entry about the strips because that one was full.
7. New entry: with a character picked over the maps, each opening of a map page picks it in the card, or the first that can be sent, and a change in the card lasts only on that page. It narrows three older entries instead of rewriting them.
8. Three older entries changed: with a character picked, the counters count and name that character and the screen starts at the whole team; a map solved by somebody else is marked as above; a character's picture may stand on its button in the row, and "da wprawę" is a short label on the strip.
9. A check was changed: the colour contrast rule now also covers the grey tick. New tests hold sentences of the entries above, so changing one of them later shows up as a changed test.

## Cost

About 1 h 15 min of work and 45.5 million tokens (35.3 million on claude-sonnet-5-6, 10.3 million on claude-opus-5-6, most of it cached). Two rounds of fix and review. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand. The table of stages is in the record (link under "Course of the cycle").

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only that way. The other sessions working at the same time may add decisions with the same numbers; if one of them merges first, ask for this request to be refreshed, and the numbers are changed then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — przejrzane i poprawione; dwie pozycje w „Naprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Na ekranie map, od drugiej postaci w drużynie, pod zakładkami stoi rząd: cała drużyna, a za nią każda postać z obrazkiem i imieniem. Cała drużyna wygląda i działa jak dotąd. Po wybraniu postaci wszystkie trzy zakładki pokazują, co przeszła ona, a co tylko ktoś inny: mapa rozwiązana tylko przez kogoś innego ma przerywane zielone kółko z szarym ✓ (na listach puste kółko) i bursztynowy napis „da wprawę”. Napisu nie ma przy mapie, której ta postać nigdy nie rozwiąże. Liczniki i pasek krainy liczą tę postać i podają jej imię, a pas każdej krainy otwiera się na pierwszej mapie, którą postać może jeszcze przejść. Strona mapy zaznacza tę postać w karcie wyprawy.

Do obejrzenia w grze po scaleniu: przy mapie, której wybrana postać nigdy nie rozwiąże, przerywane kółko nie ma napisu; po powrocie z wyprawy ekran map znów zaczyna od całej drużyny. Zrzuty są wyżej.

### Pod spodem

Gra już pamiętała, co przeszła każda postać, więc zapis gry się nie zmienia. Zmienił się tylko ekran i wpisy fundamentu o nim.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Kilku przypadków nikt nie otworzył w działającej grze: postaci w ręcznym przejściu wybranej w rzędzie; mapy rozwiązanej przez postać, której już nie ma w drużynie; drużyny z jedną postacią; karty wyprawy na telefonie; nowego przycisku na stronie ze wspólnymi kontrolkami; zakładki „Co daje” na telefonie. Jeśli któryś jest zepsuty, gracz zobaczy to przy pierwszej takiej wizycie. Sprawdzenie teraz kosztuje jeszcze jedną sesję z przeglądarką i przegląd ewentualnej poprawki; cofnięcie nic nie kosztuje. Zadanie na później zostawia je niesprawdzone do tego czasu. Przepuszczenie zostawia ryzyko, i to małe: drużynę z jedną postacią i ręczne przejście w karcie trzymają testy, a układ karty się nie zmienił. Polecam przepuścić; słaby punkt: nikt nie oglądał „Co daje” na telefonie, a tam długie imię najłatwiej rozepchnie stronę. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić?
   Sprawdzenie ręczne, którego wynik wpisujesz jako uwagę:
   1. Otwórz grę na telefonie albo w wąskim oknie, z drużyną z dwiema postaciami.
   2. Wejdź w mapy, wybierz postać i otwórz „Co daje”. Strona nie powinna przewijać się w bok, a tekst nie powinien wychodzić poza ramki.
   3. Rozpocznij ręczne przejście jedną postacią, wejdź w mapy i wybierz ją. Znaki powinny być jej własne.
2. Licznik kolejnych map przy prawej krawędzi pasa może przykryć napis „da wprawę” przy kółku częściowo wygaszonym w tym miejscu, tak jak dziś przykrywa nazwy map. Gracz widzi przysłonięty napis, dopóki lekko nie przewinie. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, napisz która.

3. ✓ w przerywanym kółku jest szary jak na makiecie, a nie zielony, i jego kontrast jest teraz też sprawdzany; obrazek postaci w rzędzie jest mniejszy niż w karcie wyprawy (28 px); na listach napis stoi przy nazwie mapy, nie w osobnym wierszu.
4. Postać, która znika z drużyny, będąc wybrana, przełącza rząd z powrotem na całą drużynę, a długie imię bez spacji łamie się teraz w licznikach, zamiast rozpychać stronę.
5. Nowa decyzja: od drugiej postaci gracz wybiera nad zakładkami całą drużynę albo dowolną postać, a każda zakładka pokazuje, co przeszła ona, a co tylko ktoś inny.
6. Nowa decyzja: mapa rozwiązana tylko przez kogoś innego ma przerywane kółko, szary ✓ i „da wprawę”, chyba że wybrana postać nigdy jej nie rozwiąże, a pas otwiera się na pierwszej mapie, którą postać może jeszcze przejść, od nowa przy każdej zmianie wyboru. Stoi osobno od decyzji o pasach, bo tamta była już pełna.
7. Nowa decyzja: przy postaci wybranej nad mapami każde otwarcie strony mapy zaznacza ją w karcie, albo pierwszą, którą można wysłać, a zmiana w karcie trwa tylko na tej stronie. Zawęża trzy starsze decyzje, zamiast je przepisywać.
8. Zmienione trzy starsze decyzje: po wybraniu postaci liczniki liczą ją i podają jej imię, a ekran zaczyna od całej drużyny; mapa rozwiązana przez kogoś innego ma znak opisany wyżej; obrazek postaci może stać na jej przycisku w rzędzie, a „da wprawę” to krótki napis na pasie.
9. Zmienione sprawdzenie: reguła kontrastu kolorów obejmuje teraz też szary ✓. Nowe testy trzymają zdania powyższych decyzji, więc późniejsza zmiana któregoś z nich pokaże się jako zmiana testu.

## Koszt

Około 1 h 15 min pracy i 45,5 mln tokenów (35,3 mln na claude-sonnet-5-6, 10,3 mln na claude-opus-5-6, w większości z pamięci podręcznej). Dwie rundy poprawka i przegląd. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są już niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy przetrwa odnośnik do zapisu cyklu. Sesje pracujące równolegle mogą dodać decyzje o tych samych numerach; jeśli któraś scali się pierwsza, poproś o odświeżenie tego PR, a numery zmienię wtedy.

</details>

## Technical changes

- `d22d69e56` — the switch of the picked character (`src/browser/view/maps-who.tsx`), what a viewer sees (`viewer-lines.ts`), strips, lists and counters for it (`strip-lines.ts`, `region-strips.tsx`, `catalog-lines.ts`, `map-catalog.tsx`), the card's pick in its own hook (`card-pick.ts`), a portrait size for the switch and its tokens, the invariant `design-token-contrast` and its test, decisions D-1013 to D-1015 and changes to D-134, D-272 and D-325.
- `328f7fc82` — fix of the whole-change review's four Important and two Minor findings: tests for the card's fallback, the strips opening anew and the counters; `overflow-wrap` on two counters for a long name; styleguide and comments.
- `db960cc21` — return step: decisions' *Verification* brought to what the tests hold, tests added.
- `39579169f` — fix of the return step review's finding: a test that a pick in the card leaves the team's pick alone.

## Checks

1. The final gate is the CI run on the request's last head; its result is written here once it ends. No full gate ran on the cycle's own system.
2. Focused checks by the agents at their heads: view tests, the two browser test files of screen layout and screen acts (34 of 34), selected invariant and quality tests, lint, format, type check, foundation and instruction checks — all exit 0. The new tests were written after the code.
3. Reviews: whole change FAIL then PASS on the fix; return step FAIL then PASS on the fix. Breakages by hand stood in for mutation analysis, which the change does not call for (no file of the simulation changed).
4. Not done: in the running game, a character in a manual map run picked in the switch, a map solved by a character no longer in the team, a team of one, the send card in the phone layout, "Co daje" in the phone layout, and the kitchen-sink sample of the button with a picture opened in a browser.
5. Directories of cycles kept by the removal script: kucharz | task/kucharz | commits not on origin, branch not merged; rzeczy-z-pieca | task/rzeczy-z-pieca | commits not on origin, branch not merged; testy-karty-i-python | task/testy-karty-i-python | uncommitted changes; base | detached | a base copy named for no task.
6. Screenshots: desktop and phone layouts, as above.
7. Record checks: filled in once the record is committed.

## Foundation entries

- D-1013 (row 1, the cycle's): from the second character the player picks over the tabs the whole team or any one character, and every tab then tells its completions from others'.
- D-1014 (rows 2, 4, 5, the cycle's): a map only somebody else solved has a dashed circle, grey tick and "da wprawę" save where the character can never solve it; a strip opens at the first map the character can still do.
- D-1015 (row 6, the cycle's): with a character picked, each opening of a map page picks it in the card, and a change in the card lasts only there. Narrows D-280, D-329, D-330.
- D-325 (rows 3 and 7, the cycle's): counters of a picked character are its own and name it; the screen opens with the whole team.
- D-134 (the cycle's): with a character picked, another's map is marked as D-1014 gives.
- D-272 (the cycle's): a character's picture may stand on its button in the switch; "da wprawę" is a short label in `accent`.
- design-token-contrast (the cycle's): `text-secondary` mixed with `panel` at the dimmed share keeps 4.5:1; its test `tests/invariants/test_design_token_contrast.py` changed with it.
- Tests holding decision sentences by a `decision:` line: added in `tests/view/maps-who.test.mjs` and `tests/view/shared-controls.test.mjs`.

## Minor findings

1. From the review of the return step: "every strip" of D-1014 is checked on the strip of Las alone (`tests/view/maps-who.test.mjs:343-368`).
2. From the review of its fix: a repeated `await close();` (`tests/view/maps-who.test.mjs:242`), harmless.

## Findings outside the task's scope

1. From the author's walk: the counter „jeszcze {n} →" lies over „da wprawę" (as over names today) of a circle at the right faded edge.

## Course of the cycle

- **Task and sources:** the screen of the maps shows which maps the picked character completed; independent task, accepted 2026-12-28.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`, unchanged.
- **Spec:** none; the task's answered questions and settlement rows left no open design choice.
- **Route:** one author without a plan; one screen and its card with their tests and entries.
- **Plan:** none.
- **Choices:** none beyond those listed above; see the record's questions table.
- **Blocking findings left:** none.
- **Record:** added by the record commit.
