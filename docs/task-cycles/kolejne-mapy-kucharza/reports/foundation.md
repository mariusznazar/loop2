# Report: the plan's Foundation entries

- **Status:** done with concerns
- **Files:** `foundations/decisions.md`, 105 lines added, 40 removed
- **Commit:** 3a262347da51ad575e3e64ce1a2731722ce94ff5

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before the change: exit 0, 0 errors.
- The same after the entries, and without the switch before and after the commit: exit 0, 0 errors. It names no quote of a test, so no test file has a quote to change.
- Own-work check: the requirement most at risk was the limit of 600 binding words of a decision. Counted by a script of my own: D-450 600, D-477 600, D-466 599; every other changed or new entry at most 498. Any later addition to these three needs a split.
- Not run: tests, as the handoff says.
- Long checks, long measurements: none.
- Walk: the change writes entries alone and alters no behaviour of the running product.

## Concerns for the orchestrator

1. **D-466, D-450 and D-477 had no room** (11, 5 and 1 words under the limit), so each got a short pointer and the content stands elsewhere:
   - D-466 says "D-1351 places Zbocze — chata and Pustkowie — rozbity wóz." The places stand in the second paragraph of D-1351. Slices 7, 9, 10 and 11: a test of the place quotes D-1351, not D-466, and their *Read* needs D-1351.
   - D-450 says "D-1027 gives the other dishes." What both explanations say of the two dishes stands in D-1027. Slice 8 quotes D-1027.
   - D-477 ends ", D-1352 how meat."; to make room "the instrument enchants a named thing" became "it enchants a thing". No test quotes that paragraph.
2. **The condition „Działanie potrawy” ends at 240 minutes** (D-376, `foundations/decisions.md:10322`; the data at `src/browser/sim/data/conditions*.ts`, `max: 240`; `tests/sim/dish-condition.test.mjs:30`), while „pemikan” works for 480. A player cannot write a threshold above 240. Neither the task nor the plan names this.
   - a. Leave it: no cost now; the rule "eat the next one once the last one stopped" works, only a threshold in the first half of the dish is out of reach.
   - b. Widen the range to 480: a change of D-376, the data and a test.
   - Recommended: a, named in the request. Weak point: a dish whose first half its own condition cannot tell apart looks like an oversight.
3. **Examples the return step removes.** The parts that tests of later slices are to hold are named as unchecked in *Verification*, with a pair of examples: D-136, D-387, D-1006, D-1023, D-1027, D-1090, D-1092, D-1097, D-1350, D-1351, D-1352.

## Entries

| Plan | Entry | Mark | Meaning | Znaczenie |
|---|---|---|---|---|
| Foundation entries, row 1 | D-1350, new, in the section „Maps: their content, time and solving” | row 1 | The hut asks for a streak of 120 minutes and three residents fed for 120 in a row, with so few berries that two dishes are needed. | Chata wymaga 120 minut passy i trojga mieszkańców najedzonych przez 120 minut z rzędu, a jagód jest tak mało, że trzeba dwóch potraw. |
| Foundation entries, row 2 | D-1092 | row 2 | „Pustkowie — rozbity wóz” is the one map with feeding that lets dishes in, and no other food. | „Pustkowie — rozbity wóz” to jedyna mapa z karmieniem, na którą wchodzą potrawy, a żadne inne jedzenie. |
| Foundation entries, row 3 | D-136 | row 2 | Where the map lets dishes in, those brought from home feed those on it too. | Gdzie mapa wpuszcza potrawy, karmi się też tymi z domu. |
| Foundation entries, row 4 | D-1351, new, in the section „Maps: their content, time and solving” | the cycle's (row 3, with the places in the data added) | The crossroads open the hut and the hut the wasteland; the hut gives „pemikan”, the wasteland „polewka ziołowa”; in the data they follow the crossroads one after another. | Rozstaje otwierają chatę, a chata pustkowie; chata daje pemikan, pustkowie polewkę; w danych stoją kolejno za rozstajami. |
| Foundation entries, row 5 | D-1006 | row 3 | Which of the two maps gives which recipe. | Która z dwóch map daje który przepis. |
| Foundation entries, row 6 | D-1023 | rows 4 and 5 | The ingredients, satiety and effect of „pemikan” and „polewka ziołowa”, and what each does at the camp. | Składniki, sytość i działanie obu potraw oraz to, co robią w obozie. |
| Foundation entries, row 7 | D-387 | the cycle's (row 5, with the part on „Szybkie gojenie” added from To do, 9) | The broth multiplies the base return of health by five; the branch adds its part unmultiplied. | Polewka mnoży podstawowy powrót zdrowia przez pięć, a gałąź dodaje swoje osobno. |
| Foundation entries, row 8 | D-1097 | the cycle's (row 6, with the first step of To do added) | Each group of those fed has background pictures of its own or none; the window of the hut is dark while any resident is hungry. | Każda grupa karmionych ma własne rysunki tła albo żadnych; okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. |
| Foundation entries, row 9 | D-1090 | row 7 | On the tile of those fed of the two maps no food and no herb grows, what the draw puts there is lost, and no other map does so. | Na polu karmionych dwóch map nie rośnie jedzenie ani zioło, a to, co los tam położy, przepada; inne mapy tego nie mają. |
| Foundation entries, row 10 | D-1027 | the cycle's | The lines „pemikan {n} min” and „polewka {n} min” and what the two explanations say. | Wiersze „pemikan {n} min” i „polewka {n} min” oraz to, co mówią oba objaśnienia. |
| Foundation entries, row 11 | D-466 | the cycle's | Points to D-1351 for the places of the two maps; its example of a new map names „Zbocze — chata” as the next row. | Odsyła po miejsca obu map do D-1351; przykład nowej mapy wymienia „Zbocze — chata” jako następny wiersz. |
| Foundation entries, row 12 | D-450 | the cycle's | Points to D-1027 for what the explanations say of the other dishes. | Odsyła do D-1027 po to, co objaśnienia mówią o pozostałych potrawach. |
| Foundation entries, row 13 | D-1352, new, in the section „Balance measurement”, and the last paragraph of D-477 | the cycle's | For a list that asks for meat the instrument counts carcasses, brings them out of maps measured with the cook and dresses them before cooking; other lists are untouched. | Przy liście z mięsem przyrząd liczy tusze, wynosi je z map mierzonych kucharzem i oprawia przed gotowaniem; inne listy się nie zmieniają. |

The pairs of examples added to the entries marked "the cycle's", word for word (in D-387 each stands after the pair the entry held):

- D-1351 — complies: „Pustkowie — rozbity wóz” closed until „Zbocze — chata” is solved, though every map of the region „Pustkowie” is solved. Violates: „Zbocze — chata” opened by a map of the region „Zbocze”; „Zbocze — chata” giving the recipe of „polewka ziołowa”.
- D-387 — complies: a body with one rank of „Szybkie gojenie” regaining 0.30 health a game minute while „polewka ziołowa” works. Violates: „polewka ziołowa” multiplying what a rank of „Szybkie gojenie” adds.
- D-1097 — complies: the window of the hut dark while the daughter alone is hungry. Violates: the log of the wanderers drawn behind the lynxes; the window of the hut shining while one of three residents is hungry.
- D-1027 — complies: „polewka 120 min” under health, the explanation giving the return of 0.05 and the sentence of the dish after it. Violates: the explanation giving 0.25 as the return of health and the sentence of the dish as well.
- D-1352 — complies: a list with „pemikan” filled with meat from the wolves of a map measured with the cook, and a list with the soup alone bringing out the stock it brings out without this rule. Violates: meat put into the stock that no map run won; a carcass brought out for a list that asks for no meat.
- D-466, its example altered — complies: a new map that Las — głębiej opens standing right after Las — rozstaje, the last map that Las — głębiej opens, and before Zbocze — chata.

## Choices

- D-1352 `narrows D-952`: D-952 says that the runs of a first attempt bring out all that their program names, and this rule adds a carcass beside it. What the human accepted gives the outcome (*Questions carried to cycle*): "Jeśli nie, cykl rozszerza zasadę zapasu tylko o to." Rejected: no precedence recorded. Cost if wrong: one relation.
- The places of the two maps stand in D-1351, not in a fourth new decision. Cost if wrong: a later split.
- D-1023, *Rejected*: „polewka ziołowa” as the third dish is gone, being the accepted one now; the poultice it was weighed against stands in *Rationale* as the comparison the task's Context gives.
- D-1090: the violating example "a tile of those fed that the map run lays with no resource" was narrowed to maps that keep none off it, since the tile of the wasteland never holds one.
- D-1352, *Rejected*: `unknown`, as the template gives for an entry the cycle writes on its own. The ways the planner weighed stay in the plan.
- The cook's practice from every earlier map stays as D-438 says; D-438 is unchanged.

## Reaches beyond the dispatch

The search of the foundation that the decisions' skill asks for, to find collisions, in whole or in their binding part: D-18, D-22, D-24, D-60, D-187, D-376, D-438, D-448, D-480, D-794, D-952, D-956, D-982, D-993, D-1007, D-1016, D-1017, D-1028, D-1091, D-1094, D-1098, D-1290, D-1291, D-1292, D-1311, D-1313, D-1330, D-1331; the invariants map-run-tiles, map-run-layout, map-run-repeatability and scene-picture-coverage; the glossary entry "those fed". No collision but the one with D-952.

## Other places that state what changed

Searched over the files git lists without `.the-way`, across line breaks for the phrases: the second map of the cook, the four dishes, no food from the chest, what grows on the map, no herb and no mushroom (in English, some in Polish too), and `SCENE_FED`, „gulasz”, „grzyby z jagodami”, 0.05, D-1092. Changed: the places in the entries above. Named only:

- `foundations/decisions.md`, D-1090 and D-1330: „Las — wykrot” as "the cook's second map". True by the order the maps came into the game, not by the order of the data or of the opening. `tests/sim/uprooted-map.test.mjs:46,48` quotes both sentences, so they stand.
- `foundations/decisions.md`, D-1091: names what the wanderers and the lynxes eat, not the residents and the traders, and the soup alone as the dish that slows the satiety of those fed. Still true; the task keeps the entry.
- `foundations/decisions.md`, D-24: lists what a map's data may hold, without the mark that keeps a resource off the tile of those fed.
- `src/browser/sim/data/map-defs.ts:181` and `src/browser/sim/data/map-checks.ts:48`, which food a map lets in: Slice 6.
- `tests/balance/dishes.test.mjs:45-46`, "its four dishes": Slice 14.
- `tests/sim/saved-game.test.mjs:115`, "the four dishes": Slice 18.
- `.claude/skills/loop2-scene-art/SKILL.md:613` and its copy `.agents/skills/loop2-scene-art/SKILL.md:613`, the place of those fed: Slice 16.

No code was taken over.

## Working copies

`.runs/foundation/` held two scripts of mine and the output of one check; removed.

- **Unread material:** none
- **Searches not found or unclear:** none
- **Problems:** none
