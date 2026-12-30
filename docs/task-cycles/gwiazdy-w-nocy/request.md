**State: ready** — nothing blocks the merge; one question below about cases nobody saw in the running game waits for your answer.

## What you will see

On every map with a clear night the sky of the scene now shows stars: today on the forest map with the third wolf pack and on the pasture on the slope. They are single sharp light points scattered over the visible sky, also at the top where the picture is blurred, and the colour of the sky stays. They stand still, do not twinkle, and stand in the same places at every entry, after a reload and after a restart; both maps have the same layout. Hills, trees, rocks, frost and everything else in front of the sky covers them. They take the warmth of a long streak, the gold of a completion and the blue of a death of cold together with the sky. Maps with a night of dust or of a blizzard have none. In the close view of a fight only a few stars show at the top, and they are a little uneven in size there.

![Pasture on the slope, with stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-slope.png?raw=true)
![Forest, third wolf pack, with stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-forest.png?raw=true)
![Full warmth, gold, the cold layer and frost](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-tints.png?raw=true)
![Both maps at the size of the phone](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-phone.png?raw=true)
![The close view of a fight](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/stars-fight.png?raw=true)
![A night of dust and a night of a blizzard, with no stars](https://github.com/mariusznazar/screenshots/blob/cf53739d85a08e8804b950529e77e6de328759b9/loop2/gwiazdy-w-nocy/no-stars-dust-blizzard.png?raw=true)

### Underneath

A star is one pixel of the scene drawn behind the landscape, and the last step of drawing gives it its colour after the blur. The version of the saved game does not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were not seen in the running game: the blue of a death of cold at full strength (seen only on a test page), the restart button on the phone, a flying icon or a badge passing over a star, and a real phone or another graphics card. If one is wrong, a player sees a star where it should not be, or misses the stars. Checking it in this request costs a session in the running game, and a round of correction with review if something is wrong; undoing it, nothing. Making a task of it leaves the cases unseen until that task; undoing it, nothing. Letting it through costs nothing today, and a later fault costs a small correction. I recommend letting it through, since badges and icons are drawn above the whole picture by construction and the tints were seen on the test page. Its weak point: nobody has seen the stars on a real phone. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Open the game on your phone and enter the pasture map on the slope; you should see sharp single stars in the sky.
   2. Restart the map; the stars should stand in the same places.
   3. Stay until the character dies of cold; the stars should turn bluish together with the sky.
   4. Watch the icons fly after a gathering; no star should show through an icon or a badge.

   (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The cycle chose a pale blue-white for the stars, taken from the mockup, and one layout of stars for both maps; a layout for each map would have needed the scene to know the map.
3. The record of where the scene's pictures come from now says that the game may draw the sky with its stars in code, with no picture file.
4. A test now holds the sentence that stars show on every clear night and on no other map.

## Cost

About 1 hour of work, 48 minutes of it waiting for builds, tests and the browser. 17.9 million tokens, 16.5 million of them read from the cache: the maker and the reviewer ran on Claude Opus 5.6, the orchestration on Claude Sonnet 5.6. One review of the whole change, one round of fixes for two small findings and its review. The table of stages is in the record.

## How to merge

With a merge commit, since the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic nie blokuje scalenia; na Twoją odpowiedź czeka jedno pytanie o przypadki, których nikt nie widział w działającej grze.

## Co zobaczysz

Na każdej mapie z bezchmurną nocą niebo sceny pokazuje teraz gwiazdy: dziś na mapie leśnej z trzecią watahą i na hali na zboczu. To pojedyncze, ostre, jasne punkty rozrzucone po całym widocznym niebie, ostre także u góry, gdzie obraz jest rozmyty, a kolor nieba zostaje. Stoją nieruchomo, nie mrugają i są w tych samych miejscach przy każdym wejściu, po wczytaniu i po restarcie; obie mapy mają to samo ułożenie. Zasłaniają je wzgórza, drzewa, skały, szron i wszystko inne, co stoi przed niebem. Ciepło długiej passy, złoto ukończenia i niebieską barwę śmierci z zimna przyjmują razem z niebem. Mapy z nocą z pyłem albo z zawieją gwiazd nie mają. W zbliżeniu podczas walki widać u góry tylko kilka gwiazd i są tam trochę nierównej wielkości. Obrazy stoją wyżej, w części angielskiej.

### Pod spodem

Gwiazda to jeden piksel sceny rysowany za krajobrazem, a ostatni krok rysowania wstawia jej kolor po rozmyciu. Wersja zapisu gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Części przypadków nikt nie widział w działającej grze: niebieskiej barwy śmierci z zimna w pełnej sile (tylko na stronie próbnej), restartu na telefonie, ikony albo plakietki przelatującej nad gwiazdą oraz prawdziwego telefonu i innej karty graficznej. Jeśli któryś jest zły, gracz zobaczy gwiazdę tam, gdzie nie powinno jej być, albo nie zobaczy gwiazd. Sprawdzenie w tym PR kosztuje sesję w działającej grze, a przy błędzie rundę poprawki z przeglądem; cofnięcie nic nie kosztuje. Osobne zadanie zostawia przypadki niesprawdzone do czasu jego zrobienia; cofnięcie nic nie kosztuje. Przepuszczenie dziś nie kosztuje nic, a późniejszy błąd to mała poprawka. Rekomenduję przepuścić, bo plakietki i ikony z samej budowy leżą nad całym obrazem, a barwy widać było na stronie próbnej. Słaby punkt: nikt nie widział gwiazd na prawdziwym telefonie. Sprawdzić w tym PR, założyć zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik wpisujesz jako uwagę:
   1. Otwórz grę na telefonie i wejdź na halę na zboczu; na niebie powinny być ostre pojedyncze gwiazdy.
   2. Zrestartuj mapę; gwiazdy powinny stać w tych samych miejscach.
   3. Poczekaj, aż postać umrze z zimna; gwiazdy powinny zniebieszczeć razem z niebem.
   4. Obserwuj lot ikon po zbieraniu; żadna gwiazda nie powinna prześwitywać przez ikonę ani plakietkę.

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, napisz która.

2. Cykl wybrał dla gwiazd blady niebieskawobiały kolor z makiety i jedno ułożenie dla obu map; osobne ułożenie wymagałoby, żeby scena znała mapę.
3. Wpis o tym, skąd biorą się obrazy sceny, mówi teraz, że gra może rysować kodem niebo z gwiazdami, bez pliku obrazka.
4. Test pilnuje teraz zdania, że gwiazdy są na każdej mapie z bezchmurną nocą i na żadnej innej.

## Koszt

Około godziny pracy, z tego 48 minut czekania na budowanie, testy i przeglądarkę. 17,9 mln tokenów, z tego 16,5 mln z pamięci podręcznej: wykonawca i recenzent na Claude Opus 5.6, prowadzenie cyklu na Claude Sonnet 5.6. Jeden przegląd całości, jedna runda poprawek dwóch drobnych uwag i jej przegląd. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Zwykłym merge commitem, bo tylko wtedy przetrwa odnośnik do zapisu cyklu.

</details>

## Technical changes

The stars themselves, `0cbe5d399`: the look holds a star colour only for `night` with `clear`; `stage-stars.ts` draws 70 one-pixel places before the landscape, marking each by the opacity of its pixel; `stage-finish.ts` puts the star colour in after the blur and before warmth, gold and the cold layer; one token in `tokens.css`; D-1300, D-271 and the styleguide point on the layers of the scene.

The fix for the two Minor findings, `527905df7`: the wording of the *Verification* of D-1300, and the two helpers shared with the weather moved to `stage-boxes.ts`.

## Checks

1. Final gate: the CI run on the last head of the request; its result is added here when it ends. The cycle ran no full `npm test` on its own machine.
2. By the author and the reviewers, on the final code or the head before the fix: build, typecheck, ESLint, the scene tests, the invariant and quality files of the change, the foundation check and the instruction check, all exit 0.
3. Screen states and screenshots: the author walked the built game in headless Chromium; the screenshots stand above.
4. Not seen in the running game: the cold layer at full strength (seen on a test page), the restart button on the phone, a badge or flying icon passing over a star, another graphics card or browser, a real phone, the return of a lost drawing context.
5. No test holds that a star is sharp under the blur, tints with the sky or is covered by the landscape; these happen on the graphics card and were checked in the browser.
6. Directories of earlier tasks left standing by the cleanup script: `idz-z-kilkoma-rzeczami` (branch `task/idz-z-kilkoma-rzeczami`: uncommitted changes, commits not pushed, not merged), `testy-karty-i-python` (branch `task/testy-karty-i-python`: uncommitted changes), its `base` copy (detached: goes with that directory), `walka-z-zapowiedzia` (branch `task/walka-z-zapowiedzia`: commits not pushed, not merged). Nothing in this request waits for them.

## Foundation entries

- **D-1300** (`row 1`, `row 2`) — The sky of the scene shows stars on every map with a clear night and on no other, its colour stays, and the stars stand still and do not twinkle.
- **D-271** (`the cycle's`) — The view may draw the sky in one flat colour with its stars without a picture file.
- A test now holds a sentence of D-1300 by its `decision:` line, in `tests/view/scene-look.test.mjs`. No invariant test, surface or *Violated* mark changes.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** stars in the sky of a clear night; an independent task, accepted 2026-12-30.
- **Process pin:** `d1746f451396b8a38e49c22eb75156fcd703d8ed`, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, one review of the whole change, one fix and its review, a return step with no change.
- **Plan:** none.
- **Choices:** the maker's choices of colour, count, layout and way of drawing, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** written after this request opens.
