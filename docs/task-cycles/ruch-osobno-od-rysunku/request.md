**State: ready** — nothing below waits for your answer before a merge; the two items under "Fix or let through" you may answer or let through.

## What you will see

The game looks as before: no pixel of the scene differs from the main branch. What is new is underneath and on the drawings page. A character's movement is now described in the game's data apart from its drawing, so one description moves your new mage and your new craftsman, and the walk, gathering and combat movements of the next tasks can be added by data alone. The drawings page has a new row, "trial movement", for each of the two characters: it walks, raises an arm, hops and lies down with a stick in its hand, in both directions.

![Trial movement of the mage: every picture, facing both ways](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-every-image.png?raw=true)
![Trial movement of the craftsman: every picture, facing both ways](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-every-image.png?raw=true)
![The mage's row in motion, both sizes](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-in-motion.png?raw=true)
![The craftsman's row in motion, both sizes](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-in-motion.png?raw=true)
![The mage's row with reduced motion](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-reduced-motion.png?raw=true)
![The craftsman's row with reduced motion](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-reduced-motion.png?raw=true)

### Underneath

Each character is now also kept as drawings of its parts (head, body, two arms, two legs), and the scene puts them together only while a movement described this way plays; no movement of the game does so yet.

## For you to decide

### Needed from you

none

### Fix or let through

1. The main instructions that every agent reads say to open the scene-art instructions before adding a picture or an effect, but not before adding a movement. An agent of a later task may add a movement without reading how. Changing the sentence costs one line and nothing to undo; an agent may not edit that file on another agent's word, so it was left. Leaving it costs nothing now, and the risk is a movement task that misses a rule and needs a round of corrections. I recommend doing it in this request; its weak point is one more run of the checks. The sentence would read "Before adding or changing a picture or an effect of the scene, or a movement of a figure, read …". Do it in this request, make a task of it, or let it through?
2. Small findings nobody playing the game will feel, but the next person to work on movements may: a leftover way of choosing a body drawing by the legs that no character uses now; a test that does not forbid a movement shifting a figure by half a pixel; the note on how to remove the trial movement later also names a piece that has to stay; and a picture whose file name holds a hash or a question mark passes the check of the drawings page though the page could not load it. Fixing them costs one round with a review, about half an hour; undoing it, nothing. Making a task or letting through costs nothing now; the leftover code stays. I recommend letting them through, since none changes what anyone sees; the weak point is that the half-pixel gap is one the next movement tasks could fall into. (Minor findings, 1–8.) Fix them in this request, make a task of them, or let them through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Standing, walking, bending and dying stay on the drawn sheets of each character; only new movements are put together from parts. So today's game cannot change by a single pixel.
4. In the trial the held stick hides the face in two pictures and covers the hat when raised, because the near hand is drawn over the head. A real weapon movement decides its own order; this one is only a test and is not in the game.
5. A version of a character proposed on the drawings page without drawings of its parts shows a labelled gap in the trial row, and the page cannot yet be given those parts for a version. That was left for the task that needs it.
6. New rules recorded for later tasks: a movement is described once for all characters; the scene puts a moving figure together by whole pixels and quarter turns and treats it as one figure; a new movement comes by data alone; each movement names the picture it stands on with reduced motion.
7. Tests that guard rules changed with them: the two rules about what the game's build may contain and what a picture file may hold now cover the drawings page's own pictures, and several tests are now named as the guards of the rules above. The list of sensitive file places gained the drawings page's own pictures.

## Cost

About 7 hours from the start to this description, 34 agent runs on two models (Sonnet 5.6 and Opus 5.6), 160 million tokens of which 150 million were read from cache; 10 review rounds, two of which failed once (the design of the movement description, and a real hole in a build check; both fixed). The table of stages is in the committed record.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record. The foundation of this repository has waited for a review through 129 merges since the tag of the last one; the review is the skill `the-way-review-foundation`, started in a session in this repository, and its line "Przegląd fundamentu loop2" already stands in your backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie czeka na Twoją odpowiedź przed scaleniem; dwie pozycje z „Naprawić czy przepuścić” możesz rozstrzygnąć albo przepuścić.

## Co zobaczysz

Gra wygląda jak dotąd: żaden piksel sceny nie różni się od głównej gałęzi. Nowe rzeczy są pod spodem i na stronie przeglądu rysunków. Ruch postaci jest teraz opisany w danych gry osobno od rysunku, więc jeden opis porusza Twoim nowym magiem i nowym rzemieślnikiem, a ruchy chodzenia, zbierania i walki z następnych zadań można dodawać samymi danymi. Strona przeglądu ma nowy rząd „ruch próbny” przy obu postaciach: postać idzie, unosi rękę, podskakuje i kładzie się z patykiem w ręce, w obu kierunkach.

![Ruch próbny maga: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-every-image.png?raw=true)
![Ruch próbny rzemieślnika: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-every-image.png?raw=true)
![Rząd maga w ruchu, obie wielkości](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-in-motion.png?raw=true)
![Rząd rzemieślnika w ruchu, obie wielkości](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-in-motion.png?raw=true)
![Rząd maga przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-mage-row-reduced-motion.png?raw=true)
![Rząd rzemieślnika przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/c1a9065d884ec20199f24dc743452e838dad6d4e/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-reduced-motion.png?raw=true)

### Pod spodem

Każda postać jest teraz trzymana także jako rysunki części (głowa, tułów, dwie ręce, dwie nogi), a scena składa je tylko wtedy, gdy gra ruch opisany w ten sposób; żaden ruch gry jeszcze tego nie robi.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Główna instrukcja, którą czyta każdy agent, każe otworzyć instrukcję o grafice sceny przed dodaniem obrazka albo efektu, ale nie przed dodaniem ruchu. Agent późniejszego zadania może dodać ruch, nie czytając, jak. Zmiana zdania to jedna linia i nic nie kosztuje przy cofaniu; agent nie może edytować tego pliku na słowo innego agenta, więc został. Zostawienie nic dziś nie kosztuje, a ryzykiem jest zadanie o ruchu, które ominie regułę i będzie wymagało poprawek. Rekomenduję zrobić to w tym PR; słaby punkt to jeszcze jeden przebieg sprawdzeń. Zdanie brzmiałoby: „Before adding or changing a picture or an effect of the scene, or a movement of a figure, read …”. Zrobić w tym PR, założyć zadanie czy przepuścić?
2. Drobne znaleziska, których grający nie odczuje, ale następna osoba pracująca nad ruchami może: pozostałość po wyborze rysunku tułowia według nóg, której żadna postać już nie używa; test, który nie zabrania ruchu przesuwającego figurę o pół piksela; notatka o usuwaniu ruchu próbnego wymienia też element, który ma zostać; plik obrazka z „#” albo „?” w nazwie przechodzi sprawdzenie strony przeglądu, choć strona go nie wczyta. Naprawa to jedna runda z recenzją, około pół godziny; cofnięcie nic nie kosztuje. Zadanie albo przepuszczenie nic dziś nie kosztuje; martwy kod zostaje. Rekomenduję przepuścić, bo nic z tego nie zmienia tego, co ktokolwiek widzi; słaby punkt: w lukę z połową piksela mogą wpaść następne zadania o ruchach. (Minor findings, 1–8.) Naprawić w tym PR, założyć zadanie czy przepuścić?

### Scalając, akceptujesz

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, powiedz która.

3. Stanie, chodzenie, schylanie i upadek zostają na narysowanych arkuszach postaci; z części składane są tylko nowe ruchy. Dzięki temu dzisiejsza gra nie może się zmienić nawet o piksel.
4. W ruchu próbnym patyk zasłania twarz na dwóch obrazach i przykrywa kapelusz, gdy jest uniesiony, bo bliższa ręka rysowana jest nad głową. Prawdziwy ruch z bronią sam ustali kolejność; ten jest tylko próbą i nie ma go w grze.
5. Wersja postaci zaproponowana na stronie przeglądu bez rysunków części pokazuje w rzędzie próbnym podpisaną lukę, a strona nie przyjmuje jeszcze części dla wersji. Zostawione zadaniu, które będzie tego potrzebować.
6. Nowe reguły zapisane dla następnych zadań: ruch opisuje się raz dla wszystkich postaci; scena składa ruszającą się figurę przesunięciami o całe piksele i ćwierćobrotami i traktuje ją jak jedną figurę; nowy ruch dochodzi samymi danymi; każdy ruch wskazuje obraz, na którym stoi przy ograniczonym ruchu.
7. Testy pilnujące reguł zmieniły się razem z nimi: dwie reguły o tym, co może zawierać build gry i plik obrazka, obejmują teraz też własne obrazki strony przeglądu, a kilka testów jest wskazanych jako strażnicy powyższych reguł. Lista wrażliwych miejsc plików zyskała własne obrazki strony.

## Koszt

Około 7 godzin od startu do tego opisu, 34 uruchomienia agentów na dwóch modelach (Sonnet 5.6 i Opus 5.6), 160 milionów tokenów, z czego 150 milionów odczytanych z cache; 10 rund recenzji, dwie raz nie przeszły (projekt opisu ruchu i prawdziwa dziura w sprawdzeniu buildu; obie naprawione). Tabela etapów jest w zapisanym przebiegu.

## Jak scalić

Scal commitem scalającym, który zachowuje commity i link do zapisu. Fundament tego repozytorium czeka na przegląd przez 129 scaleń od ostatniego znacznika; przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium, a jego linia „Przegląd fundamentu loop2” już stoi w Twoim backlogu. Nic w tym PR na to nie czeka.

</details>

## Technical changes

The description of movements and the data they need: the parts and their drawing names (`src/browser/sim/data/figure-parts.ts`), the figures of the mage, the craftsman and the wolf (`figures.ts`), the movements and plays (`movements.ts`). The scene chooses a movement in one place (`view/scene-movement.ts`) and composes a figure of layers (`scene-figure.ts`); standing, running and bending pass through it too. The sprite scripts of the mage and the craftsman also write one picture of each one's parts. The drawings page shows described movements, a trial movement with its own picture, and the build keeps that directory out of the game. Fixes after review: a sprite file whose name holds `#` is now copied as the one that was checked; five small findings of the review of the whole change (commit a78a7668). Three merges of the main branch moved the work onto your new mage and craftsman and the new resource props.

## Checks

The final gate is the CI run on the last head of this request. The full gate was not run locally, by your instruction; nothing was run on the base. Pixel comparison of the game with the main branch: 0 differing pixels (752 comparisons on the last merge; a few differed by up to 7 pixels at the first draw and matched when drawn again, as did the main branch against itself). The trial was looked at on the drawings page for both characters, both sizes and directions, normal and reduced motion; not in other browsers, on a phone or at a fractional screen density. Own-work checks: each author named its likeliest miss and checked it; see the reports. Simulation mutation testing and Linux were not run locally.

## Foundation entries

- D-710 (the cycle's): a movement is described in the data apart from the drawing; section Scene. Its pair of examples — complies: "a blow of a new action written once in the data of movements, for every archetype"; violates: "a movement written once for the mage and once for the craftsman".
- D-711 (the cycle's): the scene composes a described movement from part drawings by whole pixels and quarter turns, as one figure, loading them only when played; section Scene. Its pair of examples — complies: "a new weapon drawn as a picture of its own, the drawings of the arms unchanged"; violates: "a weapon painted into the drawing of an arm".
- D-18 (row 2): a new movement comes by data alone. Violating example added: "a condition in the code of the scene that picks a movement for one action by its name".
- D-317 (row 3): each movement names the image it stands on under reduced motion.
- D-539 (the cycle's): each sprite script also writes one picture of all parts of its figure. Violating example as it now stands: "a layer of the mage or of the craftsman, its body without clothes or its kaftan, in `assets/sprites/`, from which the build copies every picture".
- D-550 (the cycle's): a described movement may be composed in code; "figure" in its sentences now says "standing figure". Example added — complies: "the figure of a described movement, which Siedziba and Postać never show, put together in code from its part drawings (D-711)". The violating example now reads: "a standing figure of the scene put together in code while Siedziba shows it from a file".
- Invariants `application-build-drawings` and `sprite-file-content` widened (rows 7, 8), with their tests `tests/invariants/test_application_build_drawings.py` and `test_sprite_file_content.py`; tests carry `decision:` lines for D-18, D-319, D-539, D-550, D-552, D-600, D-710, D-711.
- Part map, `browser-view`, trust boundary: `src/browser/drawings/*.png` added.

## Minor findings

1. No character draws its body by the posture of its legs any more; only tests use that path. "a leftover": `src/browser/view/scene-figure.ts:83-116`, `sim/data/figures.ts` (`LegsPosture`), `drawings/movement-rows.ts`.
2. The `tests:` clause of D-711 claims whole pixels, but no test catches a movement whose data shift the figure by half a pixel: `foundations/decisions.md`, D-711.
3. The note on removing the trial says the copying of its picture goes too; that copying is general and a test rests on it: the scene-art skill (both copies) and `drawings-page.tsx`.
4. A picture whose name holds `#`, `?` or `%` passes the check of the list: `scripts/drawings.mjs`, `checkPicturesOfData`.
5. White specks and a barely seen far arm in the old mage's arms, and the `neck` of its `stooped` drawing behind the far shoulder (review of slice 3): the old pictures are gone; the reviewer of the whole change marks the first two without object.
6. The general sentence above the mage's arm points was untrue (review of slice 13): gone with the data written anew.
7. A directory whose name ends in `.png` under the page's directory stopped the command without its name (review of slice 10): settled by a later merge.
8. `AGENTS.md:21` does not send the author of a movement to the skill; it waits for you (item 1).

## Findings outside the task's scope

The copies of stylesheets, fonts and icons still cut a file name at `#` (older than this task): `scripts/static-files.mjs`, `scripts/kitchen-sink.mjs`; `assets/icons/` and `assets/fonts/` are trust boundaries, so it is worth a task of its own.

## Course of the cycle

- **Task and sources:** task "Ruch osobno od rysunku" (plan item of project 5), ready for cycle 2026-12-23; base: the drawings-page branch, since merged into main.
- **Process pin:** 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad
- **Spec:** written, since how a movement is described was open; one failed review and its revision.
- **Route:** planned slices, more than one agent holds.
- **Plan:** 17 slices; the last two added when your own mage and craftsman reached main.
- **Choices:** 6, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** RECORD_LINK
