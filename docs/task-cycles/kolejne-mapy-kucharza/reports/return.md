# Report: the return step

- **Status:** done with concerns
- **Commit:** 03eba5b9b5a449432689db7c92aba43a5802ce9e on `task/kolejne-mapy-kucharza-return`, not pushed
- **Files:** `foundations/decisions.md`, 26 lines added, 26 removed (*Verification* fields alone; no binding sentence changed)

## Concerns

Three things are exercised by a test of the change, which carries no line `decision:` for them, so by the
template they stay named as unchecked. Adding the line is an edit of a test, outside this step's boundary.

1. D-136, a dish brought from home keeps those on a map fed (field unchanged):
   `tests/balance/craftwork.test.mjs`, the solved run of „Pustkowie — rozbity wóz”, which carries only a
   line of D-1352.
2. D-1351, which recipe each map gives: held under D-1006 in `tests/sim/hut-and-wreck-maps.test.mjs`.
3. D-1097, the hut and its window: `tests/view/fed-pictures.test.mjs` asserts the residents' picture and
   that its two frames differ, not which is lit.

Also: the line at `craftwork.test.mjs` for D-1350 quotes „one dish does not keep the three of them fed”,
but the test only asserts that the reference program feeds both dishes. *Verification* names that part
as unchecked all the same.

## Checks

| Command | Exit code |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |

No test file was run: every verdict rests on reading the tests and their lines `decision:`. The full
suite is CI's. No long check, no long measurement.

- **Walk:** entries alone; no behaviour of the running product changes.

## Settlements and places

Rows 1 to 7 of *Settlements to record* were written by the foundation step, as `foundation.md` gives.
This step found no missed row, no projected entry, no source outside the product, no glossary term and
no further choice that binds after the merge. The part map needs no change.

## Entries

| Entry | Mark | Meaning | Znaczenie |
|---|---|---|---|
| D-136 (unchanged here) | row 2 | Where a map lets dishes in, those brought from home feed those on it too. | Gdzie mapa wpuszcza potrawy, karmi się też tymi z domu. |
| D-387 | the cycle's | The broth multiplies the base return of health by five, and „Szybkie gojenie” adds beside it. | Polewka mnoży podstawowy powrót zdrowia przez pięć, a „Szybkie gojenie” dodaje swoje osobno. |
| D-1006 | row 3 | Which of the two maps gives which recipe. | Która z dwóch map daje który przepis. |
| D-1023 | rows 4 and 5 | The ingredients, satiety and effect of „pemikan” and „polewka ziołowa”, at the camp too. | Składniki, sytość i działanie obu potraw, także w obozie. |
| D-1027 | the cycle's | The lines of „pemikan” and „polewka” and what the two explanations say. | Wiersze „pemikan” i „polewka” oraz to, co mówią oba objaśnienia. |
| D-1090 | row 7 | On the tile of those fed of the two maps no food and no herb grows, and no other map does so. | Na polu karmionych dwóch map nie rośnie jedzenie ani zioło, a inne mapy tego nie mają. |
| D-1092 | row 2 | „Pustkowie — rozbity wóz” is the one map with feeding that lets dishes in. | „Pustkowie — rozbity wóz” to jedyna mapa z karmieniem, która wpuszcza potrawy. |
| D-1097 | the cycle's | Each group of those fed has its own background pictures or none; the window of the hut is dark while a resident is hungry. | Każda grupa karmionych ma własne rysunki tła albo żadnych; okno chaty gaśnie, gdy ktoś z mieszkańców jest głodny. |
| D-1350 | the cycle's (row 1, with a pair that now stays) | The hut asks for 120 minutes of streak and of three residents fed, and needs two dishes. | Chata wymaga 120 minut passy i trojga najedzonych oraz dwóch potraw. |
| D-1351 | the cycle's | Rozstaje open the hut and the hut the wasteland, which give „pemikan” and „polewka ziołowa”. | Rozstaje otwierają chatę, a chata pustkowie, które dają pemikan i polewkę. |
| D-1352 (unchanged here) | the cycle's | Meat of a stock is brought out as carcasses and dressed, also by the supplier of a fed attempt. | Mięso do zapasu wynosi się w tuszach i oprawia, także na mapie zaopatrującej przy karmieniu. |
| D-466 (unchanged here) | the cycle's | Points to D-1351 for the places of the two maps. | Odsyła po miejsca obu map do D-1351. |
| D-450 (unchanged here) | the cycle's | Points to D-1027 for the other dishes. | Odsyła do D-1027 po pozostałe potrawy. |
| D-477 (unchanged here) | the cycle's | Points to D-1352 for meat. | Odsyła do D-1352 w sprawie mięsa. |

D-1350 was marked `row 1` by the foundation step. Its pair was to go once tests stood; one part stays
unchecked, so the pair stays and the request quotes it.

Pairs that stand now in entries marked `the cycle's`, where this step wrote or kept them, word for word:

- D-1027 (new words) — complies: the data making the broth return health three times as fast and the sentence of the explanation then adding 0,1 a minute. Violates: „0,2” written as text in the view, so that it stays when the numbers of the broth in the data change.
- D-1097 (new words) — complies: the window of the hut dark in the picture for any of them hungry. Violates: the two pictures of the hut swapped, so that its window shines while a resident is hungry.
- D-1350 — complies: the berries of the map made a little denser because no program solves it, a program that cooks the soup alone still solving far fewer map runs than one that cooks both dishes. Violates: berries so many that the soup alone feeds the residents.
- D-1351 (complies is new) — complies: the first completion of „Zbocze — chata” by hand bringing „pemikan”. Violates: „Zbocze — chata” giving the recipe of „polewka ziołowa”.

The pair D-387 gained from the foundation step is gone; the request quotes none for it.

## Parts and their checks

Test files are under `tests/`. „unchecked” means named in *Verification*.

- D-136: dishes from home feed those fed — unchecked (concern 1).
- D-387: base times five, ranks beside it — `sim/dish-effect.test.mjs`.
- D-1006: the two recipes, each at the first completion by hand — `sim/hut-and-wreck-maps.test.mjs`.
- D-1023: „pemikan” numbers and work at the camp; „polewka” numbers, only where health comes back, satiety alone at the camp — `sim/dish-effect.test.mjs`, `sim/dishes-data.test.mjs`, `view/broth-and-pemmican.test.mjs`.
- D-1027: the two lines and both explanations — `view/broth-and-pemmican.test.mjs`; the number follows the data — unchecked (the test writes 0,2 against the real data, so a literal in the view would pass; `view/body-row.ts` computes it).
- D-1090: nothing to eat and no herb on the tile, sticks may, what the draw puts there is lost — `sim/hut-and-wreck-maps.test.mjs`; no other map keeps a resource off it — unchecked.
- D-1092: every dish in, other food, carcass and meat out on the wagon — `sim/hut-and-wreck-maps.test.mjs`, `sim/kept-out-items.test.mjs`.
- D-1097: a group's own backgrounds and their two states — `view/fed-pictures.test.mjs`, `view/scene-fed.test.mjs`; the window of the hut — unchecked (concern 3).
- D-1350: 120 and 120 with three residents — `sim/hut-and-wreck-maps.test.mjs`; two dishes cooked — `balance/craftwork.test.mjs`; one dish does not suffice — unchecked.
- D-1351: openers and places in the data — `sim/hut-and-wreck-maps.test.mjs`, `sim/data.test.mjs`; the recipes — unchecked under this number (concern 2).
- D-1352: all sentences — `balance/meat-stock.test.mjs`, `balance/craftwork.test.mjs`; *Verification* `none`, as the fix left it.
- D-466, D-450, D-477: a pointer to another decision — none.

## Other places that state what changed

Searched: the lines `decision:` of the entries; in the foundation, the guidelines, skills, `src` and
README, the words on those fed, the chest, the herb and mushroom, the four dishes, the second map of the
cook, the wanderers' log, the health regain, D-24, D-376, D-416, D-60, D-1060, D-1093, D-1094;
„Znane powtórzenia” in the repository (none). Changed: nothing beyond the entries above. Named only:

- D-1090, D-1330 and a comment of `src/browser/sim/data/maps.ts:882` call „Las — wykrot” the cook's second
  map. True by the order the maps came into the game, not by the order of the data; two tests quote both
  sentences, so they stand, as the foundation step left them.
- D-376: „Działanie potrawy” asks at most 240 minutes while „pemikan” works 480. The sentence stays true of
  the code; the review names it for the request.

No code was taken over.

- **Reaches beyond the dispatch:** `task.md`, and single passages of `plan.md` and the executors' reports, found by search.
- **Working copies:** none made. The handoff's `.runs/return/` was not used.
- **Unread material:** the element's `read.md` and `decide_entry.md` (no new entry was made); the files of `reports/` other than `foundation.md`, `review-whole.md` and `fix-1.md` were searched, not read whole.
- **Searches not found or unclear:** none.
