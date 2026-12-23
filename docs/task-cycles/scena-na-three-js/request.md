**State: ready** — the change is complete; two items below wait for your answer, and merging deploys the game to the server at once.

## What you will see

The screen of a map run has a new scene, drawn in three dimensions by the library three.js, in the style of the trial you played on your phone. The forest stands in perspective: trees farther away are smaller, with haze that thickens with distance, shadows, a warm light from the campfire, a glow of bright places and a soft blur at the top. The characters, animals, campfire and props keep the same pictures, sizes, places and timing. The old scene is gone from the code.

Where a browser cannot draw the scene, or stops being able to, the map run goes on: a still picture of the same forest stands in its place with the sentence „Nie da się teraz pokazać animacji, ale gra działa dalej.”, and the scene comes back by itself once the browser can draw again. An error in the scene's own code ends the same way and leaves the rest of the screen working.

Two small differences from today: an extinguished campfire now casts a small shadow like the props beside it, and the edge of the frost is darker, so that it stays visible on the new light.

![The scene in the computer layout](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-computer.png?raw=true)

![The scene on a phone, at a page 360 px wide](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-360.png?raw=true)

![The new scene beside the screenshot of the trial](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-beside-trial.png?raw=true)

![The effects: dust, the glow of Otulina, specks of light](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-effects.png?raw=true)

![The frost, old edge on the left and new on the right](https://github.com/mariusznazar/screenshots/blob/541b94cbb7fba6573b6664cf735357072bc9ac30/loop2/scena-na-three-js/slice-33-frost.png?raw=true)

![The still picture where the scene cannot be drawn](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-not-drawn.png?raw=true)

![The scene with farther things drawn at the same size as near ones, a setting that is not switched on](https://github.com/mariusznazar/screenshots/blob/8565de059f24340f80ea24a6fcdd72e0c4582143/loop2/scena-na-three-js/slice-36-equal.png?raw=true)

### Underneath

One canvas draws the scene; the words over the head and the flying icon stay page elements over it. The game's main code file grows from about 800 kB to 1354 kB (about 395 kB compressed), mostly the library.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some situations were never seen on a real screen: a walk cut half-way by a discovery or a pause, twelve rarer actions (among them lighting the campfire, tending a wound, repairing and striking), a real browser tab in the background, a real browser without 3D drawing, a real phone, and any browser but Chrome on one computer. If one of them is wrong, a player sees a character stuck or an empty scene there. Trying them in this request costs one more session in a browser and a round of review, and only part of them can be tried by an agent; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through costs nothing today, and a fault found later costs a small correction. I recommend letting it through and checking your phone after the merge, since all 29 maps were walked without a fault. The weak point: the merge deploys at once, so a player can meet a fault before you do. Try them in this request, make a task of it, or let it through?
   The steps of the check on your phone, whose result you write down as a remark:
   1. After the merge, open the game on your phone and start a map run.
   2. Watch the character walk and gather; the scene should move and nothing should cover the character.
   3. Press pause while the character walks, then resume; the character should go on to its place.
   4. Switch to another app for a minute and come back; the scene should show the current moment, not stand empty.
2. The last review of the whole change did not read all the earlier decisions that could concern these screens: it read 51 of 367 in full. A decision it did not read could be broken without anyone noticing, which you would feel as a screen behaving against what was once settled. Reading the rest costs one more review; undoing it, nothing. Making a task of it postpones it; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through: it read every decision about the scene and about the look of the game. The weak point: a rule about behaviour outside those two groups could be among the unread ones. Read them in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The forest looks like the trial, with the horizon in the frame, a tall wall of trees, fog and sky, the trees placed a little irregularly and the clearing somewhat smaller. The day's advisor chose this for you; you have not confirmed it.
4. The sky is one flat colour with no picture file, the nearest pines have pixels up to 1.4 times the characters' pixels, and the still picture travels inside the game's code, so it can never fail to load but every player downloads it (about 15 kB more). The advisor accepted these for you.
5. The icon that flies to the character after gathering keeps its own colours and takes no light, the fifth such exception. Otherwise it would have changed colour with the streak. The advisor chose this for you.
6. The glow of Otulina takes the light like everything else, so it looks a little weaker at a warm tint.
7. I picked and judged the colours of the light, the effects and the frost. You confirmed on 2026-12-23 that the maker judges the colours of the light and of the effects and that what you do not like is corrected afterwards; that the maker also picks the frost, you have not confirmed. Dust stays as it was: faint against the sticks (contrast 1.3:1, as today), clear against snow (3.1:1 and more). Specks of light stand out from snow at 4.2:1 and 3.3:1 (reckoned, not measured again). The glow of Otulina is seen by its warm hue rather than brightness (1.17:1 and 1.09:1). The frost keeps at least 3.19:1 with its darker edge. The brightness of the snow barely changes with the streak (0.592 at no streak, 0.592 at the required streak, 0.591 after the map is solved).
8. When a map is solved in the middle of an action, the flying icon can stand still over the scene until the end window covers it, and a walking character stands where it was caught. In a pause, a scene that replaces the still picture turns from colour to grey.
9. The rule that the frost and the specks of light are made of single scene pixels is no longer written down as a decision; the game still draws them so.
10. The project's foundation (its written decisions) gained or changed entries you have not read:
    - the library three.js draws the scene on one canvas, and no other graphics library stands in the game;
    - where the scene cannot be drawn, the map run goes on over the still picture with the sentence;
    - until the pictures load the still picture stands alone, and missing pictures are asked for once more;
    - the colours of the scene's light stand with the game's other colours, not in the maps' data;
    - automatic tests check what the scene is to show, and an agent checks how it looks in a real browser;
    - the scene draws no new frames while nothing changes or nobody sees it;
    - only light, sky, specks and frost may be drawn without a picture file;
    - the background is a forest in snow whose trees stand one by one;
    - light falls on everything the scene draws, save the words over the head, the discovery plaques, the flying icon, the specks and the frost;
    - the scene is drawn anew frame by frame while time goes on;
    - farther landscape is drawn smaller, while characters and props keep even pixels;
    - the maker picks and judges the colours, and the merge does not wait for you;
    - the scene may remember where things stand, whether pictures loaded and whether it can draw;
    - the end-of-run window opens at once where the scene cannot play the last effect;
    - two facts about three.js: what it needs of a browser, and what its licence asks for.
11. Two automatic checks of fixed rules changed: the check of the built game gained two cases about the library's licence, and the check of colours written in code now ignores the name of the drawing canvas, with two new cases that keep it strict otherwise.

## Cost

The work took 8 h 20 min, of which 4 h 44 min was waiting for tools, and 339 million tokens, nearly all re-read from the cache (322 million), with 2 million written; claude-sonnet-5-6 258 million, claude-opus-5-6 81 million, up to the last review. Reviews: the design twice (the first failed), five parts of the plan, the whole change once with one fix and one review of it, and the final update of the written decisions once. Table of stages: added with the record.

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the record keeps working. Merging deploys the game to the server at once.

The foundation has waited for a review through 121 merges since the last one (tag `foundation-review/2026-11-13`). The task for it already stands in your list, „Przegląd fundamentu loop2”; nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest skończona; na Twoją odpowiedź czekają dwie pozycje niżej, a scalenie od razu wdraża grę na serwer.

## Co zobaczysz

Ekran wyprawy ma nową scenę, rysowaną przestrzennie biblioteką three.js, w stylu próby, którą grałeś na telefonie. Las stoi w perspektywie: dalsze drzewa są mniejsze, jest mgła gęstniejąca z odległością, cienie, ciepłe światło ogniska, poświata jasnych miejsc i miękkie rozmycie u góry. Postacie, zwierzęta, ognisko i rekwizyty mają te same obrazki, rozmiary, miejsca i czasy. Stara scena zniknęła z kodu.

Gdy przeglądarka nie umie narysować sceny albo przestaje umieć, wyprawa idzie dalej: w miejscu sceny stoi nieruchomy obraz tego samego lasu ze zdaniem „Nie da się teraz pokazać animacji, ale gra działa dalej.”, a scena wraca sama, gdy przeglądarka znów może rysować. Błąd w kodzie samej sceny kończy się tak samo i nie psuje reszty ekranu.

Dwie drobne różnice wobec dzisiaj: wygaszone ognisko rzuca teraz mały cień jak rzeczy obok, a brzeg szronu jest ciemniejszy, żeby był widoczny w nowym świetle. Zrzuty stoją wyżej, w angielskiej części.

### Pod spodem

Scenę rysuje jedno płótno; plakietka nad głową i lecąca ikona zostają elementami strony nad nim. Główny plik kodu gry rośnie z około 800 kB do 1354 kB (około 395 kB po kompresji), głównie przez bibliotekę.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Części sytuacji nikt nie widział na prawdziwym ekranie: marsz urwany w połowie przez odkrycie albo pauzę, dwanaście rzadszych czynności (między innymi zapalanie ogniska, opatrywanie, naprawa i uderzenie), prawdziwa karta przeglądarki w tle, prawdziwa przeglądarka bez rysowania 3D, prawdziwy telefon i przeglądarka inna niż Chrome na jednym komputerze. Jeśli któraś z nich jest zepsuta, gracz zobaczy tam postać, która utknęła, albo pustą scenę. Sprawdzenie w tej prośbie kosztuje jeszcze jedną sesję w przeglądarce i rundę przeglądu, a tylko część z nich agent umie sprawdzić; cofnięcie nic nie kosztuje. Zadanie na później zostawia je do tego czasu niesprawdzone; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje, a błąd znaleziony później to mała poprawka. Polecam przepuścić i po scaleniu sprawdzić na telefonie, bo wszystkie 29 map przeszło bez błędu. Słaby punkt: scalenie wdraża od razu, więc gracz może trafić na błąd przed Tobą. Sprawdzić w tej prośbie, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia na telefonie; wynik wpisz jako uwagę:
   1. Po scaleniu otwórz grę na telefonie i zacznij wyprawę.
   2. Popatrz, jak postać chodzi i zbiera; scena powinna się ruszać i nic nie powinno zasłaniać postaci.
   3. Naciśnij pauzę, gdy postać idzie, potem wznów; postać powinna dojść na miejsce.
   4. Przejdź na minutę do innej aplikacji i wróć; scena powinna pokazywać bieżącą chwilę, nie być pusta.
2. Ostatni przegląd całej zmiany nie przeczytał wszystkich wcześniejszych decyzji, które mogą dotyczyć tych ekranów: w całości przeczytał 51 z 367. Nieprzeczytana decyzja mogłaby zostać złamana niezauważenie, co odczułbyś jako ekran działający wbrew temu, co kiedyś ustalono. Doczytanie reszty kosztuje jeszcze jeden przegląd; cofnięcie nic nie kosztuje. Zadanie na później odkłada to; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje. Polecam przepuścić: przegląd przeczytał wszystkie decyzje o scenie i o wyglądzie gry. Słaby punkt: wśród nieprzeczytanych może być reguła o zachowaniu spoza tych dwóch grup. Doczytać w tej prośbie, zrobić z tego zadanie czy przepuścić?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, napisz która.

3. Las wygląda jak w próbie: horyzont w kadrze, wysoka ściana drzew, mgła i niebo, drzewa ustawione trochę nieregularnie, a polana trochę mniejsza. Tak wybrał za Ciebie doradca dnia; nie potwierdziłeś tego.
4. Niebo to jeden gładki kolor bez pliku obrazka, najbliższe sosny mają piksele do 1,4 raza większe niż postacie, a nieruchomy obraz jest wbudowany w kod gry, więc zawsze się wczyta, ale każdy gracz go pobiera (około 15 kB więcej). Doradca przyjął to za Ciebie.
5. Ikona, która po zbieraniu leci do postaci, zachowuje własne kolory i nie bierze światła — to piąty taki wyjątek. Inaczej zmieniałaby kolor razem z passą. Tak wybrał za Ciebie doradca.
6. Poświata Otuliny bierze światło jak wszystko inne, więc przy ciepłym odcieniu wygląda trochę słabiej.
7. Kolory światła, efektów i szronu dobrałem i oceniłem sam. 2026-12-23 potwierdziłeś, że kolory światła i efektów ocenia wykonawca, a to, co Ci się nie spodoba, poprawia się potem; tego, że wykonawca wybiera także szron, nie potwierdziłeś. Pył zostaje jak był: słabo widoczny na tle patyków (kontrast 1,3:1, jak dziś), wyraźny na śniegu (3,1:1 i więcej). Drobinki światła odróżniają się od śniegu w stosunku 4,2:1 i 3,3:1 (wyliczone, nie zmierzone ponownie). Poświatę Otuliny widać po ciepłej barwie bardziej niż po jasności (1,17:1 i 1,09:1). Szron z ciemniejszym brzegiem ma co najmniej 3,19:1. Jasność śniegu prawie nie zmienia się z passą (0,592 bez passy, 0,592 przy passie wymaganej, 0,591 po rozwiązaniu mapy).
8. Gdy mapa rozwiąże się w środku czynności, lecąca ikona może stać nieruchomo nad sceną, aż zakryje ją okno końca, a idąca postać stoi tam, gdzie ją to zastało. W pauzie scena, która zastępuje nieruchomy obraz, zmienia się z kolorowej na szarą.
9. Reguła, że szron i drobinki światła składają się z pojedynczych pikseli sceny, nie jest już zapisana jako decyzja; gra dalej tak je rysuje.
10. Spis ustaleń projektu dostał albo zmienił wpisy, których nie czytałeś:
    - scenę rysuje biblioteka three.js na jednym płótnie i żadnej innej biblioteki graficznej w grze nie ma;
    - gdy sceny nie da się narysować, wyprawa idzie dalej przy nieruchomym obrazie ze zdaniem;
    - zanim obrazki się wczytają, stoi sam nieruchomy obraz, a brakujące gra pobiera jeszcze raz;
    - kolory światła sceny stoją razem z innymi kolorami gry, nie w danych map;
    - testy automatyczne sprawdzają, co scena ma pokazać, a jej wygląd ogląda agent w prawdziwej przeglądarce;
    - scena nie rysuje nowych klatek, gdy nic się nie zmienia albo nikt jej nie widzi;
    - bez pliku obrazka wolno rysować tylko światło, niebo, drobinki i szron;
    - tłem jest las w śniegu z osobno stojącymi drzewami;
    - światło pada na wszystko, co scena rysuje, poza plakietką nad głową, plakietkami odkrycia, lecącą ikoną, drobinkami i szronem;
    - scena rysuje się klatka po klatce, dopóki czas płynie;
    - dalszy krajobraz jest mniejszy, a postacie i rekwizyty mają równe piksele;
    - kolory dobiera i ocenia wykonawca, a scalenie na Ciebie nie czeka;
    - scena może pamiętać, gdzie co stoi, czy obrazki się wczytały i czy umie rysować;
    - okno końca wyprawy otwiera się od razu, gdy scena nie może odegrać ostatniego efektu;
    - dwa fakty o three.js: czego wymaga od przeglądarki i czego wymaga jego licencja.
11. Zmieniły się dwa automatyczne testy stałych reguł: test zbudowanej gry dostał dwa przypadki o licencji biblioteki, a test kolorów wpisanych w kod pomija teraz nazwę płótna, z dwoma nowymi przypadkami, które pilnują, że poza tym dalej łapie.

## Koszt

Praca trwała 8 h 20 min, z czego 4 h 44 min to czekanie na narzędzia, i zużyła 339 milionów tokenów, prawie w całości odczytanych z pamięci podręcznej (322 miliony), z czego 2 miliony napisanych; claude-sonnet-5-6 258 milionów, claude-opus-5-6 81 milionów, do ostatniego przeglądu. Przeglądy: projekt dwa razy (pierwszy nie przeszedł), pięć części planu, cała zmiana raz z jedną poprawką i jej przeglądem oraz końcowe uzupełnienie spisu ustaleń raz. Tabela etapów: link w angielskiej części.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, żeby link do zapisu przebiegu dalej działał. Scalenie od razu wdraża grę na serwer.

Od ostatniego przeglądu fundamentu (spisu ustaleń projektu) było 121 scaleń. Zadanie na ten przegląd stoi już na Twojej liście, „Przegląd fundamentu loop2”; nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

The work is 36 planned slices, then the fix of the last review and the return step. The descriptions of what to show (`scene-picture.ts` and its neighbours) are split from drawing; a host (`scene-host.ts`) guards the drawing code and keeps one canvas; the stage (`stage*.ts`) draws with three.js; the old scene, its CSS and its tests are removed; `scripts/forest-scene.mjs` makes the still picture. The fix of the review of the whole change (`ca785791..65548c12`, seven commits) keeps the run screen standing where the scene's description cannot be computed (the one blocking finding), and closes its ten minor findings: a frame at once when the end window goes, the loss of drawing heard with no stage standing, a shader warning gone, a shadow under the dead fire, a loud failure where an update of three.js changes a shader's text, and shared test stand-ins. The return step (`a6b2c9eb`) matched the written decisions to the code. `origin/main` is merged in up to `fd2272d1`.

## Checks

- **Final gate:** the CI run on the request's last head. Its result is written here once it ends.
- **Base:** no gate on the base; the list of failing tests is taken from merged request #232, whose CI `tests` passed (7m29s), so no test failed before the change.
- **Not run by the cycle:** the full gate on its own system and the `progression` measurement (the change touches no balance).
- **Checks run by the last review and return step:** foundation check, instruction check, build, type check, ESLint, Prettier and the focused scene tests, all exit 0; 414 focused tests passed.
- **Own-work checks:** each author checked the requirement it most likely missed; two found a gap and closed it (a mask that hid lit snow in the frost measurement, four tests without their decision line).
- **Screen:** all 29 maps walked at both sizes on an NVIDIA RTX 3070 Ti, 334 states, the name of the card read from the game's canvas; 41 acts compared side by side with the game before the change; no picture lost. The cases not reached are item 1.
- **Request form:** `request_check.py` exit 0 and `private_paths_check.py` exit 0 on this description.

## Foundation entries

- **D-550** (the cycle's): three.js draws the scene on one canvas, the screens around it stay in React, and the scene remembers only what D-04 and D-532 name.
  - complies: the badge over the character's head, with its words, standing as an element of the page over the canvas; a new archetype whose sheet of standing is one file for the scene, the picture band and the screen Postać
  - violates: a second graphics library, or a wrapper of three.js for React, among the runtime dependencies; the character's health or backpack kept by the scene from one frame to the next; a figure of the scene put together in code while Siedziba shows it from a file
- **D-551** (the cycle's): Where the browser cannot draw the scene the map run goes on over a bare still picture with a sentence, and the scene returns by itself; an error in its own code ends the same way and is tried again at the next entry.
  - complies: the sentence on the background of the card; the still picture showing the same trees in the same places as the scene
  - violates: the still picture dimmed after a death; the sentence straight on the picture; the earlier scene of page elements kept as a spare
- **D-552** (the cycle's): Until the pictures load the still picture stands with no sentence; missing pictures are asked for once more, then the sentence stands and the next entry tries again.
  - complies: the first entry to the screen of a map run on a slow connection showing the still forest and then the scene, no tree moving at the change
  - violates: an empty place between the still picture and the first frame of the scene; a forest that jumps to another place or size at the change
- **D-553** (the cycle's): The colours and strengths of the scene's light stand in the file of design tokens, never in the game's data.
  - complies: the direction of the sun, which is geometry, in the code of the scene
  - violates: a colour of the light among the scene's data or in the data of a map; the strength of the haze written as a number in the code of the scene
- **D-554** (the cycle's): Tests hold what the scene is to show and an agent looks at it drawn by the graphics card; the game has no switch for checking and no saved screenshots are compared.
  - complies: a test that gives a state of the game and a moment and reads where the character stands and which frame it shows; an agent that holds the browser's clock with the tool that drives the browser and shows, beside its screenshots, the name of the graphics card that the game's own canvas gives
  - violates: a parameter of the page's address or a hidden key that stops the scene for a screenshot; a test that compares a screenshot of the scene with a file kept in the repository; the look of the scene approved on the still picture that stands in its place, or on a scene drawn in software
- **D-555** (the cycle's): Where time stands and nothing changes, or the scene is out of sight, it draws no further frames, but one at each change of what is to be seen.
  
- **D-04** (projected): the scene no longer asks the browser where the walking character is.
- **D-271** (the cycle's): Only light, a flat sky, specks and the frost may be drawn without a picture file; the frost has 3:1 against the ground it lies on.
  - complies: a picture composed from the pack's trees, fire and mage kept in `assets/sprites/` as a
  - violates: a picture of a region made from the forest of the scene recoloured by a filter of the
- **D-314** (the cycle's): The background is a forest in snow, each tree standing by itself.
  - complies: pines, a tree and a sapling in their snow variants, cut by loop from Pixel Crawler,
  - violates: a green forest; a tree composed from pictures cut anew from the pack's sheets
- **D-315** (the cycle's): Light falls on everything the scene draws and stands in no file, save the named things that keep their own colours, the flying icon among them.
  - complies: the pictures of the trees and of the snow as light as the pack's and in their colours,
  - violates: a file of the forest darkened, as the picture behind the login card is, or tinted; a
- **D-316** (the cycle's): The scene is drawn anew frame by frame while time goes on, at a beat of its own.
  - complies: the place where the mage stands kept by the scene and not in the game state; the file
  - violates: the picture of a resource named in the code of the browser view; the picture or the file
- **D-349** (the cycle's): The landscape stands in perspective and its pixels may be uneven; characters, creatures, campfire and props keep equal pixels; the sizes are those of the frame.
  - complies: the scene drawn whole at 336 × 152 px in the phone layout at a page area 360 px wide,
  - violates: a style rule that draws the scene at another multiple of its frame, such as one and a
- **D-415** (the cycle's): The maker picks and judges the colours of light, effects and frost and the merge does not wait; the cold layer and the replacement of a pack's picture stay the human's.
  - complies: a change of an effect whose request shows the contrast of the effect's colours against samples of the ground and of the prop it stands at, and a picture of the scene with the effect laid over the elements that may cover it, says what its maker judged from them, and is merged with no wait for the human's look; a colour of the light changed later because the human asked for it
  - violates: a request that brings a new colour of an effect with no numbers and no picture; a test of the scene or a rule of style that sets a least contrast of an effect against a prop, or a rule that no element covers an effect, with no decision that gives it; the colour or the opacity of the cold layer changed by the maker alone; the picture of the wolf replaced by a drawing the human did not choose
- **D-532** (the cycle's): The scene also draws from where things stand and how far they moved, whether its pictures loaded and whether the browser can draw it.
  - complies: the game view keeping whether the end-of-run window is open as a memory of the page; the scene keeping in the page alone the moment a walk began, the place it began from and that one of its pictures is still missing
  - violates: the screen Wiedza keeping which things the player saw in the browser's lasting storage, with no member of this decision; the scene keeping the character's temperature or its backpack as a state of its own; the place a walking character has reached written into the game state or the save
- **D-311** (the cycle's, return step): the end-of-run window opens at once also where the scene cannot play the effect of the end.
- **D-421** (the cycle's, return step): the shared stylesheet keeps the animation of the picture band alone.
- **D-317, D-367** (the cycle's): their *Verification* speaks of an effect's time, not of the browser's animation. **D-319, D-322, D-364, D-365, D-372, D-373** (return step): *Verification* alone, naming the tests that hold the sentences.
- **three-js-webgl-requirement** (the cycle's): three.js 0.187.0 draws through WebGL 2 and throws where the browser gives none.
- **three-js-licence** (the cycle's): the MIT licence of three.js 0.187.0 asks for its notices in every copy.
- The part map names the still picture's build under `build-tools`. Invariant tests altered: `tests/invariants/test_application_build_output.py` (two cases added, none weakened) and `tests/invariants/test_browser_view_token_values.py` (an element name given to `createElement` is no longer read as a colour, with two controls). Surfaces altered: the served files gain `three-LICENSE.txt`. No *Violated* mark set or cleared; no invariant sentence changed. Tests quoting decisions by a `decision:` line changed with the move to the new scene, in `tests/view/` and `tests/forest-scene.test.mjs`.

## Minor findings

- `src/browser/tokens.css:218`: "the source of `--scene-sky` now says \"read from no place\"", while the value was taken from the designer's picture.
- `foundations/decisions.md`, D-322 *Verification*: "coming out of the forest" is dropped with no successor, though a test holds it.
- `foundations/decisions.md`, D-555 *Verification*: it omits two cases its sentence names, "after its pictures have loaded" and "after a load".
- `tests/invariants/test_application_build_output.py:41-42`: "the docstring line was not wrapped again after the insertion".
- `scripts/forest-scene.mjs:79-83`: "at equal scale a rounding error repeats some columns of a tree and drops their neighbours"; no build uses that scale.

## Findings outside the task's scope

- "Each release of the stage leaves 4 textures and 3 framebuffers of three.js itself until the context goes." It is the library's own; nothing of it is felt in play.
- `dist/kitchen-sink/` gets the licence file of three.js too, since both builds copy the static files.
- "The advisories that `npm install` lists for packages present before this slice" are not new against the fork point.

## Course of the cycle

- **Task and sources:** „Scena na three.js”, item `scena-na-three-js` of `plan_projektu_5_loop2.md`; task copy with sha256 85c2bf4f831f.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`.
- **Spec:** written, since the task carried open design questions; reviewed, failed once with 5 findings, revised.
- **Route:** planned slices, since one agent could not hold the change.
- **Plan:** 36 slices, in the record.
- **Choices:** the choices of the plan and the cycle, 21 rows of the record's table of questions; those a player or you will notice stand above.
- **Blocking findings left:** none.
- **Record:** added once the record is committed.
