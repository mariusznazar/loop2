# Handoff — executor of slices 1, 2, 3 and 4 (pictures and scene)

You are the executor of slices 1, 2, 3 and 4 (pictures and scene) of the plan of this cycle. Method: `.the-way/task-cycle/change/SKILL.md`, the
variant "a slice, or the retry of a slice" — read it whole and follow it for each of your slices.
The person who requested the cycle delegated intermediate choices to the orchestrator.

**Several slices, one executor** (decision of the advisor of the day, acting for the human): make your slices
one after another in the order given. Each slice gets its own commit or commits and, right after them, a
short section in your report (commits, checks with commands and exit codes, walk verdicts, concerns) —
write it to the report file before you start the next slice, so that a failed slice can be retried alone.

- Frozen task: `.runs/task-cycles/zbiorcze-poprawki/task.md` (the passages you need are below); plan `.runs/task-cycles/zbiorcze-poprawki/plan.md`. No spec.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/executor-1-report.md`.
- Your directory for working copies: `.runs/executor-1/`.
- Trust boundary: `assets/sprites/**`, `assets/sprite-variants/**`. No irreversible operation.
- The foundation entries are written (commit 86b80c0d). The foundation check reports 3 errors on the
  quotations of D-481 in `tests/sim/clothing.test.mjs` and `tests/sim/shield.test.mjs`: expected until
  slice 7 updates them.
- Screenshots: where the plan says `reports/screenshots/`, instead follow `.the-way/task-cycle/change/ui_check.md`
  and D-418 and D-419 (`foundations/decisions.md`): push them to `mariusznazar/screenshots`, directory
  `loop2/zbiorcze-poprawki/`, branch `loop2/zbiorcze-poprawki` (never `main`), and give in your report the
  link by commit for each. That push is the one exception to "never push". No screenshot shows an e-mail
  address or other private data. Never put a screenshot into this repository or the record.
- A walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- If your context grows past about 250 thousand tokens, finish and commit the current slice and return, saying which slices remain; a fresh executor takes them.

## Your plan sections, word for word
From `.runs/task-cycles/zbiorcze-poprawki/plan.md`.

### Slice 1 — Fiber and herb drawings, and the place at a prop (To do 1, 4)
- **Goal:** Two fixes, each with a failing test first where behaviour changes.
  1. Fiber: `assets/sprite-variants/things/fiber/2/picture.png` (18×24) replaces `assets/sprites/dry-grass.png`. Herb: `things/herb/3/picture.png` (18×21) replaces `assets/sprites/herb.png`. The sizes in `SCENE_PROPS` follow. All six fiber and herb variant files are removed, the chosen ones included, since they moved in (D-601).
  4. At „Obchód” for fiber the character stands wholly in the frame on both sides of the clump, in both sizes of the scene. Change the character's place (`mageAt`), not the clump's; part of the clump stays seen, as `tests/view/scene-props.test.mjs` requires. Check moss too. Reproduce first: the present test already asserts the body's figure inside the frame, so the planner's hypothesis, unverified, is that something it does not count (a held thing) or the cropped frame leaves it; make the failing test count what leaves. The comment above `SCENE_PROPS` that places the fiber follows.

  Walk each change through the running game in a headless browser, one browser at a time, at 1280×720 and 360×740, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `assets/sprites/dry-grass.png` · `assets/sprites/herb.png` · `assets/sprite-variants/things/fiber/1/picture.png` · `assets/sprite-variants/things/fiber/2/picture.png` · `assets/sprite-variants/things/fiber/3/picture.png` · `assets/sprite-variants/things/herb/1/picture.png` · `assets/sprite-variants/things/herb/2/picture.png` · `assets/sprite-variants/things/herb/3/picture.png` · `src/browser/sim/data/scene.ts` · `tests/view/scene-props.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:37-47` To do 1–4 · `.runs/task-cycles/zbiorcze-poprawki/task.md:124-124` cause of 4 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/styleguide-browser-view.md:1135-1167` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1646-1728` The style of the mage and of the wolf · `foundations/decisions.md:13374-13449` D-349 · `foundations/decisions.md:6147-6164` D-601 · `foundations/invariants.md:1247-1265` sprite-file-content, loop2-container-sprites · `foundations/invariants.md:1347-1365` sprite-credits, scene-picture-coverage · `foundations/part_map.md:3-53` browser-view, simulation · `foundations/part_map.md:79-130` build-tools
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` and `assets/sprite-variants/**`
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/scene-props.test.mjs tests/view/scene-movement.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-pictures.test.mjs tests/view/drawings-list.test.mjs tests/view/drawings-page.test.mjs` · `python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"` · `python -B -m unittest discover -s tests/invariants -p "test_application_build_drawings.py"` · `npm run typecheck` · `npx eslint src/browser/sim/data tests/view` · `npx prettier --check src/browser/sim/data tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 2 — Login picture and dust (To do 2, 8)
- **Goal:** Two fixes; a failing test first where behaviour changes.
  2. `assets/sprites/login-backdrop.png`: in place of the old campfire stands the one the scene draws as the big fire (`SCENE_FIRE`); the old stones and sparks are gone; the rest and the size 480×270 stay. The note on graphics in `README.md` says the picture is composed from Pixel Crawler; after the change it also names the fire, the game's own drawing, and the picture stays listed under Pixel Crawler. No script builds this picture.
  8. The cloud of dust of a failed gathering shows in front of the character.

  Walk each change through the running game in a headless browser, one browser at a time, at 1280×720 and 360×740, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `assets/sprites/login-backdrop.png` · `README.md` · `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline-effects.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:38-38` To do 2 · `.runs/task-cycles/zbiorcze-poprawki/task.md:47-47` To do 8 · `.runs/task-cycles/zbiorcze-poprawki/task.md:128-128` cause of 8 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-645` Compose a game state, motion, the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/styleguide-browser-view.md:970-1076` Two layouts and one threshold · `guidelines/styleguide-browser-view.md:1135-1167` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1646-1728` The style of the mage and of the wolf · `README.md:32-32` the note on graphics · `foundations/decisions.md:14586-14597` D-366 · `foundations/decisions.md:5605-5735` D-271 · `foundations/invariants.md:1247-1265` sprite-file-content, loop2-container-sprites · `foundations/invariants.md:1347-1365` sprite-credits, scene-picture-coverage · `foundations/part_map.md:3-53` browser-view, simulation · `foundations/part_map.md:79-130` build-tools · `src/browser/view/scene-gathering.ts:90-151` sceneEffect · `tests/view/icons.test.mjs:853-920` the origin of each sprite file
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-timeline-moments.test.mjs tests/view/icons.test.mjs` · `python -B -m unittest discover -s tests/invariants -p "test_sprite_file_content.py"` · `npm run typecheck` · `npx eslint src/browser/view tests/view` · `npx prettier --check src/browser tests/view README.md` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 3 — Badge gap and the sign at the fox's paw (To do 3, 5)
- **Goal:** Two fixes, each with a failing test first.
  3. The badge over the character's head stops 4 px (`--space-xs`) from the left and the right edge of the scene instead of touching it (`inwardShift` in `scene-view.tsx`). The clipping of the „Eksploruj” badge was not reproduced; say so in your return for the request's description.
  5. The sign after „Kopnij w łapę” stays at the fox's front paw also when the fox leaps to bite; on the wolf and the bear it stays as today. The paws of the fox rise inside the drawing of the bite, not by the frame's shift.

  Walk each change through the running game in a headless browser, one browser at a time, at 1280×720 and 360×740, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `src/browser/view/scene-view.tsx` · `src/browser/sim/data/creature-movements.ts` · `src/browser/view/scene-fight-shown.ts` · `tests/view/scene-badge-words.test.mjs` · `tests/view/scene-fight-frame.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:42-42` To do 3 · `.runs/task-cycles/zbiorcze-poprawki/task.md:44-44` To do 5 · `.runs/task-cycles/zbiorcze-poprawki/task.md:86-89` Q3 · `.runs/task-cycles/zbiorcze-poprawki/task.md:125-125` cause of 5 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-645` Compose a game state, motion, the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:105-195` No value in place of a design token · `guidelines/styleguide-browser-view.md:970-1076` Two layouts and one threshold · `guidelines/styleguide-browser-view.md:1135-1167` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1646-1728` The style of the mage and of the wolf · `foundations/decisions.md:14430-14469` D-320 · `foundations/decisions.md:14947-14968` D-833 · `foundations/part_map.md:3-53` browser-view, simulation · `src/browser/sim/data/fight-effects.ts:175-214` EFFECT_SIGNS
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/scene-badge-words.test.mjs tests/view/scene-view.test.mjs tests/view/scene-fight-frame.test.mjs tests/view/creature-movements.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view src/browser/sim/data tests/view` · `npx prettier --check src/browser tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 4 — Fog in the ravine and the flinch at the hit (To do 6, 7)
- **Goal:** Two fixes, each with a failing test first where behaviour changes. The decision change of the flinch is already written (Foundation entries, row 3).
  6. On „Las — jar” and „Las — jar III” in fog no detached scrap of the far wall is left in the sky: the wall connects with the ground and the fog at its foot is weaker. „Las — jar II” (light snow, whose haze also reaches the full foot haze) and every other landscape look as today.
  7. The flinch of an animal starts at the moment of the hit of a blow, a kick and a throw. The length of the turn does not change: the time for the flinch comes first from the threat of both sides at the start of the turn; where that is not enough the flinch is shorter; where that is not enough either, that movement stays as today, and you name it in your return for the request's description. For „Kopnij” the moment of the hit is the extended leg, 100 ms from the start of the movement (`blowLands` gives 0 ms today, since the movement's still picture is its first). A thrown weapon arrives at 350 ms. The fall of a defeated animal stays a separate step after the flinch, and a lost turn starts after the blow, as today. No movement goes slower than its own length.

  Walk each change through the running game in a headless browser, one browser at a time, at 1280×720 and 360×740, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `src/browser/sim/data/landscape-ravine.ts` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/view/scene-fight-frame.ts` · `src/browser/view/scene-fight-plan.ts` · `tests/view/scene-stage-landscape.test.mjs` · `tests/view/scene-fight-frame.test.mjs` · `tests/view/scene-fight-plan.test.mjs` · `tests/view/scene-fight-plan-changes.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:45-46` To do 6 and 7 · `.runs/task-cycles/zbiorcze-poprawki/task.md:82-85` Q2 · `.runs/task-cycles/zbiorcze-poprawki/task.md:105-108` Q7 · `.runs/task-cycles/zbiorcze-poprawki/task.md:126-127` causes of 6 and 7 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-645` Compose a game state, motion, the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:1135-1167` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1646-1728` The style of the mage and of the wolf · `foundations/decisions.md:14901-14922` D-831 · `foundations/decisions.md:14947-14968` D-833 · `foundations/decisions.md:14262-14349` D-317 · `foundations/part_map.md:3-53` browser-view, simulation · `src/browser/sim/data/movements-fight.ts:135-160` KICKS · `src/browser/view/scene-fight.ts`
- **Model:** same — the flinch timing spans the plan and the frame of a fight, and both fixes are judged by eye in the running game
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/scene-stage-landscape.test.mjs tests/view/scene-stage-weather.test.mjs tests/view/scene-fight-frame.test.mjs tests/view/scene-fight-plan.test.mjs tests/view/scene-fight-plan-changes.test.mjs tests/view/scene-fight-end.test.mjs tests/view/scene-fight-clothes.test.mjs tests/view/scene-turn-looks.test.mjs tests/view/scene-timeline-fight.test.mjs tests/view/scene-picture.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view src/browser/sim/data tests/view` · `npx prettier --check src/browser tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 3 · Slice 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Wzdrygnięcie rusza w chwili trafienia, bez wydłużania tury — D-831

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-831 (changed) — D-831

## Current ranges of the foundation entries (they hold over the plan)

- D-271: `foundations/decisions.md:5605-5736` (plan: 5605-5735)
- D-317: `foundations/decisions.md:14224-14312` (plan: 14262-14349)
- D-320: `foundations/decisions.md:14392-14432` (plan: 14430-14469)
- D-349: `foundations/decisions.md:13348-13424` (plan: 13374-13449)
- D-366: `foundations/decisions.md:14548-14560` (plan: 14586-14597)
- D-601: `foundations/decisions.md:6147-6165` (plan: 6147-6164)
- D-831: `foundations/decisions.md:14863-14895` (plan: 14901-14922)
- D-833: `foundations/decisions.md:14919-14941` (plan: 14947-14968)
- loop2-container-sprites: `foundations/invariants.md:1257-1266` (plan: 1247-1265)
- scene-picture-coverage: `foundations/invariants.md:1357-1366` (plan: 1347-1365)
- sprite-credits: `foundations/invariants.md:1347-1356` (plan: 1347-1365)
- sprite-file-content: `foundations/invariants.md:1247-1256` (plan: 1247-1265)

## Passages of the task, word for word, from `.runs/task-cycles/zbiorcze-poprawki/task.md`

### task.md:37-47

1. Włókno dostaje rysunek 2 (`assets/sprite-variants/things/fiber/2/picture.png`, 18 × 24 px), a zioło rysunek 3 (`assets/sprite-variants/things/herb/3/picture.png`, 18 × 21 px). Zastępują `dry-grass.png` i `herb.png` w `assets/sprites/`, a rozmiary w `SCENE_PROPS` (`src/browser/sim/data/scene.ts`) idą za nimi. Niewybrane warianty włókna i zioła znikają z repozytorium, jak każe D-601.
2. Na obrazie za kartą logowania (`assets/sprites/login-backdrop.png`) w miejscu starego ogniska stoi to, które scena gry rysuje jako duże (`SCENE_FIRE` w `scene.ts`). Kamienie i iskry starego ogniska znikają razem z nim. Reszta obrazu i jego rozmiar 480 × 270 px zostają. `README.md` mówi dziś, że obraz złożono z grafik paczki Pixel Crawler; po zmianie wymienia też ognisko, własny rysunek gry.

**Scena**

3. Plakietka nad głową postaci zatrzymuje się w małym odstępie od lewego i prawego brzegu sceny, zamiast go dotykać (`inwardShift` w `src/browser/view/scene-view.tsx`). Odstęp to 4 px (`--space-xs`).
4. Przy „Obchodzie” po włókno postać stoi cała w kadrze po obu stronach kępy, w obu rozmiarach sceny. Zmienia się miejsce postaci (`mageAt`), a nie kępy, i część kępy dalej widać, jak wymaga `tests/view/scene-props.test.mjs`. To samo sprawdzić przy mchu.
5. Znak po „Kopnij w łapę” stoi przy przedniej łapie lisa także wtedy, gdy lis skacze do ugryzienia. Na wilku i niedźwiedziu zostaje jak dziś.
6. Na „Las — jar” i „Las — jar III” we mgle po dalekiej ścianie nie zostaje oderwany skrawek na niebie: ściana łączy się z ziemią, a mgła u jej dołu jest słabsza (Q7). „Las — jar II” i inne krajobrazy wyglądają jak dziś.
7. Wzdrygnięcie zwierzęcia rusza w chwili trafienia przy ciosie, kopnięciu i rzucie. Długość tury się nie zmienia: czas na wzdrygnięcie bierze się najpierw z grożenia obu stron na początku tury. Gdy to nie wystarcza, wzdrygnięcie jest krótsze; gdy i to nie wystarcza, ten ruch zostaje jak dziś, a opis prośby go wymienia. Przy „Kopnij” chwilą trafienia jest wyciągnięta noga, czyli 100 ms od początku ruchu; `blowLands` daje dziś 0 ms, bo nieruchomym obrazem tego ruchu jest pierwszy. Upadek pokonanego zwierzęcia zostaje osobnym krokiem po wzdrygnięciu, a strata tury zaczyna się po ciosie, jak dziś.
8. Kurz po chybionym zbieraniu jest widoczny przed postacią.

### task.md:38-38

2. Na obrazie za kartą logowania (`assets/sprites/login-backdrop.png`) w miejscu starego ogniska stoi to, które scena gry rysuje jako duże (`SCENE_FIRE` w `scene.ts`). Kamienie i iskry starego ogniska znikają razem z nim. Reszta obrazu i jego rozmiar 480 × 270 px zostają. `README.md` mówi dziś, że obraz złożono z grafik paczki Pixel Crawler; po zmianie wymienia też ognisko, własny rysunek gry.

### task.md:42-42

3. Plakietka nad głową postaci zatrzymuje się w małym odstępie od lewego i prawego brzegu sceny, zamiast go dotykać (`inwardShift` w `src/browser/view/scene-view.tsx`). Odstęp to 4 px (`--space-xs`).

### task.md:44-44

5. Znak po „Kopnij w łapę” stoi przy przedniej łapie lisa także wtedy, gdy lis skacze do ugryzienia. Na wilku i niedźwiedziu zostaje jak dziś.

### task.md:45-46

6. Na „Las — jar” i „Las — jar III” we mgle po dalekiej ścianie nie zostaje oderwany skrawek na niebie: ściana łączy się z ziemią, a mgła u jej dołu jest słabsza (Q7). „Las — jar II” i inne krajobrazy wyglądają jak dziś.
7. Wzdrygnięcie zwierzęcia rusza w chwili trafienia przy ciosie, kopnięciu i rzucie. Długość tury się nie zmienia: czas na wzdrygnięcie bierze się najpierw z grożenia obu stron na początku tury. Gdy to nie wystarcza, wzdrygnięcie jest krótsze; gdy i to nie wystarcza, ten ruch zostaje jak dziś, a opis prośby go wymienia. Przy „Kopnij” chwilą trafienia jest wyciągnięta noga, czyli 100 ms od początku ruchu; `blowLands` daje dziś 0 ms, bo nieruchomym obrazem tego ruchu jest pierwszy. Upadek pokonanego zwierzęcia zostaje osobnym krokiem po wzdrygnięciu, a strata tury zaczyna się po ciosie, jak dziś.

### task.md:47-47

8. Kurz po chybionym zbieraniu jest widoczny przed postacią.

### task.md:82-85

- Q2. Kiedy zwierzę się wzdryga?
  - Answer: W chwili trafienia przy ciosie, kopnięciu i rzucie, bez zmiany długości tury.
  - Not chosen: tylko przy rzucie — przy ciosie zostaje wyprzedzenie; zostawić — skutek widać przed przyczyną
  - Source: „3 a”

### task.md:86-89

- Q3. Co z plakietką „Eksploruj”, której ucięcia nie odtworzono?
  - Answer: Mały odstęp od obu brzegów. Słaby punkt: prawdziwego ucięcia, jeśli gdzieś jest, odstęp nie naprawi.
  - Not chosen: wykreślić — zgłoszenie pewnie wróci
  - Source: „4 a”

### task.md:105-108

- Q7. Co robi daleka ściana jaru we mgle?
  - Answer: Łączy się z ziemią. Słaby punkt: mgła wygląda na rzadszą niż na innych mapach.
  - Not chosen: ginie cała — jar traci dalszy plan i wygląda jak pusta polana między ścianami
  - Source: „Q7 a”

### task.md:124-124

  - 4: `SCENE_PROPS.fiber.across.mageAt` równa się −17, a mchu −5.

### task.md:125-125

  - 5: znak idzie za przesunięciem klatki (`signThings` w `scene-fight-shown.ts`), ale według kodu przy skoku lisa łapy unoszą się w samym rysunku.

### task.md:126-127

  - 6: mgła przy dole dalekiego pasa dochodzi do pełnej (`FOOT` i `footHazeOf` w `stage-landscape.ts`).
  - 7: `stepFrame` w `scene-fight-frame.ts` zaczyna ruch „hurt” razem z krokiem; chwilę trafienia liczy tam już `blowLands`. Rzucona broń dolatuje po 350 ms.

### task.md:128-128

  - 8: `scene-timeline.ts` kładzie `dustThings` przed postacią na liście, a scena rysuje w kolejności listy.

## Working copies (word for word from the cycle skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Limits of this computer (from the human who started the cycle)

- Before every test run and every build check that at least 5 GB of RAM is free
  (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory` is in KB).
- At most 2 test processes at once (`node --test --test-concurrency=2`, no pytest parallelism above 2).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared
  queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the full gate (`npm test`) locally; CI on the pull request runs it.
- One browser at a time, headless, and only with at least 6 GB of RAM free.
- A full balance measurement (`--full`) is not needed for this task.

## Common to every agent of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator. Send questions
  to the orchestrator, never to the human.
- Work only in the worktree `.runs/worktrees/zbiorcze-poprawki`
  (branch `task/zbiorcze-poprawki`, base b4980988). Never change the main checkout.
- Do not read `cycle.md` or other files of `.runs/task-cycles/zbiorcze-poprawki/reports/` unless this
  handoff names them.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write
  it as a file even if a note says subagents should return findings as text.
- Commit by explicit paths only (`git add <file> ...`), messages in English in the repository's style; never push.
