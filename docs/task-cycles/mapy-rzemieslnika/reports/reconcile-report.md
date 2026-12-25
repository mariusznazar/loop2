# Reconcile report: mapy-rzemieslnika against `c33cc25a`

Base: `c33cc25a`, which is also `origin/main` on this computer. Read statically: no tests, no measurement, no browser. Paths are relative to the worktree unless they are absolute.

Result: the task still holds. Two differences change scope or a merge condition (list A). The rest follows main (list B).

## A. Changes scope or numbers

### A1. Pomiar przed scaleniem: pełny czy szybki

**Zadanie (punkt 8):** „Przed scaleniem idzie jeden pełny pomiar `progression`, w którym każda mapa gry spełnia każdy warunek.” Pełne pomiary są też jednostką limitów: sześć w punkcie 2 i trzy w punkcie 5.

**Main:** przyrząd ma dziś dwa pomiary wszystkich map na ziarnach 1–500.

- Szybki jest domyślny. Przerywa program, który nie może już dogonić najlepszego. Dla każdej mapy podaje ten sam najlepszy program, ten sam udział i te same trzy warunki co pełny (D-980, `foundations/decisions.md:15202`).
- Pełny, z flagą `--full`, gra każdy program do końca. „The full one, `--full`, is made at night by the day's advisor, not before the merge” (`AGENTS.md:19`; to samo w `.claude/skills/loop2-balance/SKILL.md`, sekcje „Changes that need a measurement before the merge” i „Who makes the full measurement”).
- Gdy zadanie powstawało, istniał tylko pełny.

**Drogi:**

- a) Przed scaleniem idzie szybki pomiar wszystkich map na dokładnie tych danych i programach, które wchodzą. Limity „sześć” i „trzy” liczą szybkie pomiary wszystkich map. Pełny robi w nocy doradca dnia, a projektu nie zamyka się bez pełnego pomiaru stanu, który zamyka. Koszt: jeśli szybki i pełny się rozejdą, wyjdzie to po scaleniu, jako nowe zadanie. Przy 29 mapach szybki trwał około 12–13 minut.
- b) Zostaje pełny przed scaleniem. Koszt: przy 29 mapach trwał około 35 minut na 8 wątkach, a map będzie do 37. Warunków sprawdza tyle samo co szybki. Jest to wbrew dzisiejszej instrukcji.

**Rekomendacja: a.** Warunek z zadania zostaje ten sam: wszystkie mapy, 500 ziaren, wszystkie warunki. Zmienia się tylko sposób liczenia.

### A2. Każda z ośmiu map potrzebuje własnego krajobrazu, pory dnia i pogody

**Zadanie (punkt 2):** podaje „Reszta danych na start” — siatkę, wejście, krok, wilka i surowce. O szczeblu mówi, że „zmienia tylko liczby (D-464)”. O wyglądzie sceny nie mówi nic.

**Main:** po zadaniu o krajobrazach mapa bez tych danych nie przejdzie sprawdzenia typów ani testów.

- Mapa podstawowa podaje rodzaj miejsca, układ krajobrazu, porę dnia i pogodę (`src/browser/sim/data/map-defs.ts:96-102`).
- Szczebel podaje własny układ, porę i pogodę, a rodzaj miejsca bierze z mapy, z której wyrasta (`src/browser/sim/data/map-defs.ts:172-175`; D-464, `foundations/decisions.md:6883`).
- Układ należy do jednej mapy, więc nie da się użyć układu mapy, która już jest w grze (D-622, `foundations/decisions.md:14812`; test „every layout is used by exactly one map”, `tests/view/scene-landscape.test.mjs:215`).
- Rodzajów miejsc jest dokładnie dwanaście. Trzynasty zmienia decyzję D-314 (`foundations/decisions.md:14181`).

**Drogi:**

- a) Osiem nowych układów z obrazków, które gra już ma, w istniejących rodzajach miejsc: polana — las, rumowisko — zbocze, przełęcz — grań, wilczy trop — miejsce watahy. Koszt: osiem wpisów po kilkadziesiąt linii, dobór pór dnia i pogody oraz obejrzenie ośmiu scen. Polana będzie wyglądać jak inny fragment tego samego lasu, a rumowisko jak inny fragment Zbocza.
- b) Nowe rodzaje miejsc z własnymi rysunkami, na przykład prawdziwa polana i rumowisko. Koszt: do czterech zestawów nowych obrazków, cztery obrazki poglądowe, zmiana D-314 i wytycznych wyglądu. To osobna praca graficzna, która opóźnia moment, w którym Mariusz zagra w zamówienia.
- c) Same cztery mapy podstawowe, bez szczebli. Koszt: połowa układów, ale zadanie wprost chce szczebli, o ile się zmieszczą.

**Rekomendacja: a.** Zadanie chce szybkiej oceny, czy granie rzemieślnikiem wciąga, a wygląd map nie jest jej częścią. Opis prośby mówi, że krajobrazy złożono z istniejących obrazków. Własne rodzaje miejsc można dodać później bez zmiany liczb map. Układ szczebla najlepiej robić dopiero wtedy, gdy szczebel przejdzie pomiar.

## B. Follow main

### Map data and tests

- The game has 29 maps. „Zbocze III” is followed by „Las — matecznik”, so the insertion place in the task is right.
- Numbers of Zbocze, wyręb II (0.014 / 38 / 840 / 7), wataha II (0.017 / 80 / 570 / 7) and wataha III (0.025 / 55 / 630 / 10) are as the task states.
- The types of the maps' data moved from `maps.ts` to `src/browser/sim/data/map-defs.ts`; `solving.madeHere`, `kit` and `keepsOut` exist there as the task describes.
- D-464 now says a rung also gives its layout, time and weather; „zmienia tylko liczby” reads as „numbers and look”.
- The comment above `wasteland` says stone „lies on Zbocze alone” (`maps.ts:394`). „Zbocze — rumowisko” makes that untrue, so the cycle corrects it.
- Point 1, thrown knife: main already tests that a thrown made piece leaves the count, with a club (`tests/sim/made-here.test.mjs:235` and `:250`). The cycle adds only the knife case, or says it is covered.

### Craftsman, items, branches

- The ingredients and times of sznur, toporek, czapka, kaftan, nogawice, nóż z kła and krzesiwo are as the task states.
- The craftsman's list of skills did not change. Enchanting belongs to the mage alone.
- „Rzuć” takes the piece out of the hand, or the first one of the backpack where the hand is empty, and the piece is lost (D-774). D-474 still does not name „Rzuć”; the count falls anyway.
- The craftsman can buy „Rozbiórka”, „Ciepły posiłek”, „Czujność”, „Rzut bronią” and also „Kop w łapę”, which the task does not list.
- The instrument buys „Rozbiórka” and „Rzut bronią” where a rule uses their action, and „Ciepły posiłek” only where `REFERENCE_PROGRAM_NEEDS` names it. „Czujność” opens a condition: `neededBranches` in `balance/character.mjs` reads actions alone, so a program that uses that condition must name the branch, and the D-488 check does not see it.
- The quoted screen texts exist in the code; the note at a rule is in `src/browser/view/rule-editing.tsx:51`.

### Enchanted things

- „Bez zaklętych rzeczy” needs no new flag: a program is measured with an enchanted thing only where `REFERENCE_PROGRAM_NEEDS` names `enchanted`. The order programs name none.
- In the full measurement of `0af24ea2`, Zbocze — grań has a plain best program (P39), and on Las — matecznik the plain and the enchanted club program draw at 77.2 %, where the earlier in the list, the plain one, wins. So the runs that gather stock on those two maps wear nothing enchanted.
- The programs of wyręb and wyręb II now keep one wolf's fang and bring it out. If point 5 ever tunes wyręb II, the hides, the bandages and this fang must still reach the stock.

### Instrument

- All functions the task names exist: `buildSkills` and `makeState` in `balance/engine.mjs`; `measureMap`, `countsOn` and `bestOf` in `balance/progression.mjs`; `isWorkOfAnother` and `existsOnMap` in `balance/craftwork.mjs`.
- The instrument still builds only the mage. `CREATED_ARCHETYPE` stands in `balance/character.mjs` and `balance/engine.mjs`.
- The gap the task describes in `isWorkOfAnother` is real: the craftsman's own things would not be made from the stock.
- `--tuning-seeds 501-1000` with `--maps` works as point 8 needs: it measures the map and its opener on those seeds with the character built from seeds 1–500.
- The two copies of the balance skill are identical today; both get the same edit.
- Point 5 does not conflict with the skill's rule that a change never touches the numbers of other maps: the skill first follows the rule the task's document accepted.
- The first table of the quick measurement shows one best program a map (D-980). The craftsman's share on Zbocze can be read in the column „Opener's best share” of an order map, so no second row and no change of D-980 is needed.

### Reference programs

- There are 47. New since the task: `slopeRidgeWarmTunic` and `forestLairFlameClub`. Changed: `forestClearcutMaker` and `forestClearcut2Bandages`, which keep a fang.
- The shares of `forestClearcut2Bandages` in point 5 (88.8, 83.2, 76.4 and 44 %) are of an older state and are not to be quoted. The comment that calls wyręb and wyręb II about equally hard still stands.

### Foundation

- Highest decision number: 981, on base and on `origin/main`. No local or remote-tracking branch listed holds a higher one. The next free number is 982 unless the start order gives a band.
- Unchanged since `6f6a61a5`: D-136, D-438, D-448, D-466, D-468, D-474, D-485, D-488, D-449.
- Changed: D-477 (one sentence that points to D-794), D-120 (conditions of branches, suppressed enchanting), D-376 (a new condition and a changed title), D-464 (look of a rung).
- The project's definition still carries the fingerprint 7bb02a96, and its paragraphs four and five of D-438 agree with the task.

| Decision | Words now | Words added by the task | After |
|---|---|---|---|
| D-438 | 311 | 109 | 420 |
| D-448 | 248 | 90 | 338 |
| D-477 | 597 | about 84 | about 681, over the limit of 600 |

- Task 8 did not split D-477 by where the stock comes from; it moved only enchanting to D-794. The new decision the task describes is still needed.
- D-477, *Verification*, now has a second sentence to narrow to the mage: „and none on the meeting map, is held too” (`foundations/decisions.md:15143`). The test sentence of D-794 about the meeting map needs the same reading.
- D-477, *Rejected*, turns down „a craftsman built by the instrument and played by its reference programs on the maps before the measured one”. It speaks of how the things of the craftsman are made for the mage's maps. The author should say so there, or it reads as contradicting this task.
- The other replacement phrases of *Decisions in play* for D-438, D-477, D-468 and D-466 are found in the base text.
- D-485 does not forbid dropping rungs: it accepts a map with no line of rungs yet.

### Points 12 and 13

- Both comments with „That margin still read „yes”; it was taken as the check overturned” stand, above `forestClearcut2` and above `wastelandDen2`. The „168” stands only at the first.
- The test „a map whose opener stands after other maps is compared…” stands at `tests/balance/progression.test.mjs:361`. As the task says, it does not tell the opener's practice from the map's own greater one.
- The comment „Skraj lasu opens no map” stands at line 337 of the same file.

### Margins of the maps

The full measurement of `c33cc25a` was not there at my last check, just before I wrote this report. The table is from the full one of `0af24ea2`, in which every map passed. Between the two commits only code of figures, scene, combat records and file writing changed in the simulation and the instrument; whether results are the same is for the new measurement to say.

| Map and its opener | Task (4d842ba6), of 500 | `0af24ea2`, of 500 |
|---|---|---|
| Las — głębiej, Las | 6 | 6 |
| Pustkowie — legowisko, Pustkowie | 10 | 10 |
| Las — wyręb II, Las — wyręb | 2 | 11 |
| Las — głębiej II, Las — głębiej | 14 | 14 |
| Pustkowie — legowisko II, Pustkowie — legowisko | 16 | 16 |
| Pustkowie II, Pustkowie | 19 | 19 |
| Las — wataha II, Las — wataha | 13 | 23 |

- Six existing pairs are under 20 and go to the second measurement of point 8; wataha II no longer does.
- Next above the limit: Pustkowie III 22, Zbocze — grań II 24.
- The „before” of point 8 is the full measurement of `c33cc25a` once it exists; the cycle need not measure main itself.

## Facts the planner needs

**A new map row**

- Required beside the task's data: `kind`, `layout`, `time`, `weather`. A rung: `layout`, `time`, `weather`, and never `kind`.
- Snow falls only at 7 °C or less, so „Las — polana” at 12 °C takes no snow. This also binds tuning of the temperature.
- Two maps of one kind never share time and weather together (D-621). Taken: forest — noon/clear; slope — morning/lightSnow, afternoon/overcast, noon/heavySnow; ridge — dawn/clear, noon/blizzard, night/blizzard; packGround — dusk/clear, sunset/fog, night/clear.
- A layout is a key in `src/browser/sim/data/landscape-words.ts` and an entry in the kind's file: `landscape-slope.ts`, `landscape-ridge.ts`, `landscape-pack.ts`; the forest's stands in `scene-landscape.ts`. Its rules are in `tests/view/layout-rules.mjs` and in the skill `loop2-scene-art`, section „Landscapes, light and weather”.

**Tests a new map meets**

- `tests/sim/data.test.mjs`: region list, order, what each map opens, names and completion texts, list of rungs, and „begins with the minutes of the map's own streak”.
- The same file, the last test, „each map's solving condition holds a requirement…”, treats every kind but `backpackItem` as a number. It fails on `madeHere` and has to learn it.
- Lists of map identifiers: `tests/sim/former-names.test.mjs`, `content-identifiers.test.mjs`, `map-run-tiles.test.mjs`, `tests/view/map-lines.test.mjs`, `map-catalog.test.mjs`, `catalog-lines.test.mjs`, `end-window-lines.test.mjs`.
- `tests/sim/catalog-maps.test.mjs` forbids mushrooms and herbs on other maps; the task's maps have none. `tests/sim/order-data.test.mjs` checks the shape of orders. `tests/sim/map-landscapes.test.mjs` and `tests/view/scene-landscape.test.mjs` check the look.
- After Zbocze the end-of-run window will offer six opened maps instead of two. No test covers how that looks, so it belongs to the check in the browser.

**The instrument's change**

- Files: `balance/engine.mjs`, `character.mjs`, `craftwork.mjs`, `progression.mjs`, `stock.mjs`, `program-needs.mjs`; for the other modes `cli.mjs`, `trace.mjs`, `loop.mjs`, `check-map.mjs`, `campaign.mjs`; perhaps `progression-text.mjs`; the archetype's field in `map-defs.ts`.
- `measureMap` keeps one best program, one practice and one stock a map. Zbocze needs one set for each archetype.
- The archetype must be among the arguments of the counted chunks (`seedRunsOf` and the stock steps). The key of a saved result is made from them, and without it a mage's saved result could be taken for a craftsman's (D-981).
- `buildSkills` throws on practice of a skill the character lacks, so the craftsman must not be given the mage's practice.
- Open choice: which programs play for which character. Every reference program counts on its map and on all later ones, so a craftsman's program for Zbocze would also play for the mage on every later mage map, and the mage's 47 programs for the craftsman. D-488 catches only rules whose action a branch opens, so a mage's program with „Otul” or „Iskra” would pass it in a craftsman's hands. I recommend naming the archetype beside each program in `tests/sim/reference-programs.mjs` and counting a program only for that archetype.
- With that choice, the results of the mage's maps should not move at all, since the orders are left out of the mage's practice and stock. A moved share of an old map then points to a fault in the instrument. It also means point 5 fires only if main itself fails.
- Tests: `tests/balance/progression.test.mjs`, `progression-character.test.mjs`, `craftwork.test.mjs`, `quick-progression.test.mjs`, `saved-progression.test.mjs`, `craftsman-start.test.mjs`, `cli.test.mjs`.

**Commands**

```sh
# quick measurement of every map, with the shared saved results
npm run --silent balance -- progression --saved .runs/pomiary/saved --out .runs/<name>.md
# one map while tuning
npm run --silent balance -- progression --maps <id> --tuning-seeds 1-100 --out .runs/<name>.md
# second measurement of a close pair
npm run --silent balance -- progression --maps <id> --tuning-seeds 501-1000 --out .runs/<name>.md
```

- A run of one map still measures every map before it. Any change of the instrument's code, or of game code a map run loads, makes the next run count everything anew.
- The skill says „29 maps” and „47 programs” in several places; the cycle updates them with the list of maps.

## Unread material

- `.runs/pomiary/full/progression-c33cc25a.txt`: did not exist at the last check, so the margins of the base are not read.
- Read in part, by search or by section: `tests/sim/reference-programs.mjs` (the first 1100 lines only through the diff since `6f6a61a5`), `balance/stock.mjs`, `cli.mjs` and `fingerprint.mjs`, `tests/sim/data.test.mjs`, the project's definition, and the documents of tasks 8 and 11, which were only searched.
- Not opened: `balance/trace.mjs`, `loop.mjs`, `check-map.mjs`, `campaign.mjs`, `threads.mjs`. Their place in the list of files to change follows from the task's point 6, not from reading them.

## Searches not found or unclear

- Full measurement of `c33cc25a`: not found, as above.
- The numbers of the task's own trial (100 and 200 seeds, trial maps) and its shares of `forestClearcut2Bandages` on one character: not checkable without a measurement.
- Decision numbers reserved by a parallel task but not yet written on any branch: unclear.

## Working copies

One directory, `.runs/reconcile`, held two scripts and their outputs that compared decision texts and computed margins. It was removed. No worktree or clone was made. `git status --short` was empty after the removal.
