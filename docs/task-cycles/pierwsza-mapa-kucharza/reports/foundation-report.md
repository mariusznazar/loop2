# Report — foundation entries

**Status:** done with concerns

- **Commit:** `449ea741db6e06071ab8e990c68cabc5b68a2732`
- **Files changed:** `foundations/decisions.md`, +380 −188. No code, test, invariant, glossary term or part of the map changed.
- **New decisions:** nine, D-1090 to D-1098. The plan named three; six more (D-1093 to D-1098) hold sentences that did not fit their decision within 600 words.

## Concerns for the orchestrator

The plan was reworked from 42 slices to 26 while I wrote the entries; the copy of its table in my handoff is of the first version. The rows of *Foundation entries* kept their order and content. I read the *Goal* of the reworked slices and *Choices* against the entries and found nothing the entries have to change for. The slice numbers below are those of the reworked plan.

1. **Six rows of the plan stand in new decisions, so the slices that read them by row need the new number.** D-121 had 600 words of 600, D-327 599, D-376 590, D-450 595, D-316 595 and D-477 596. By WAY-05 the part went into a new decision marked `the cycle's`: row 8 → D-1093, row 18 → D-1094, row 22 → D-1095, row 29 → D-1096, row 34 → D-1097, row 37 → D-1098. D-121 and D-376 point to theirs; D-327, D-316, D-450 and D-477 are unchanged and do not. A line `decision:` of a test quotes the new number.
2. **Slice 17 says two things about the scene.** Its *Goal* reads „from the entry on, as the furnace is drawn”, but the furnace is drawn only while the character stands on its tile (D-316, and `furnace === null` in `src/browser/view/scene-timeline.ts`). D-1097 follows the furnace, which the task names as the model: those fed are in the scene on their tile alone, and the drawing of the map shows them from the entry. If they are to be in the scene from every tile, D-1097 has to change before slice 17.
3. **Row 19 of the plan gives D-368 „the text of the new requirement in the row of a map”, but D-368 is the end-of-run window.** That text stands in D-133 (row 16). D-368 got what the task changes in it: „Idź — wędrowcy” in „W drodze”. The plan gives row 19 to slices 12 and 22; both need D-133.
4. **The foundation check fails with 2 errors until their slices.** Both are quotations of the list of the maps of Las in D-466: `tests/sim/data.test.mjs:186` (slice 21) and `tests/view/map-lines.test.mjs:83` (slice 22). I left the tests as they are, as the handoff says. Every slice before 22 that runs the foundation check sees them. Slice 21 names that check among its own, and it still fails there on the second quotation, which only slice 22 repairs. No slice names the two lines; the plan says in general that the slice that holds a test corrects its quote.
5. **Line ranges in the plan moved.** The entries it names by range now stand at the ranges in *Moved ranges* below.
6. **The bar „Najedzeni wędrowcy”:** slice 11 asks for „min” in the bar „in the form of the streak's bar”, and the streak's bar has no „min” („Passa 0/480”). D-133 says only that the numbers take the form of the streak's.
7. **D-302, not changed:** the rule panel of the copy reads „Zmiana zeruje passę tego przejścia.” On the new map a change resets the count of those fed too, and the text does not say so, while it does on maps with an order. The task and the plan are silent on it.

## Entries

| Plan row | Entry | Mark | Meaning | Znaczenie |
|---|---|---|---|---|
| Foundation entries, row 1 | D-1090 | the cycle's (row 3 whole, with the satiety of To do 2) | Those fed stand on one fixed tile seen from the entry, are fed there, and each has a satiety of its own that starts at 100 and falls as a character's. | Karmieni stoją na jednym stałym polu widocznym od wejścia, tam się ich karmi, a każdy ma własną sytość, która zaczyna od 100 i spada jak u postaci. |
| Foundation entries, row 2 | D-1091 | the cycle's (row 4 whole, with the minutes, the tie and the branches of To do 4) | „Nakarm” gives one portion to the one of lowest satiety, and a dish works on them as on a character. | „Nakarm” podaje jedną porcję najbardziej głodnemu, a potrawa działa na niego jak na postać. |
| Foundation entries, row 3 | D-1092 | the cycle's (row 5 whole, with the list of To do 9) | No food and no dish goes from the chest into a map that asks for feeding. | Na mapę, która prosi o karmienie, nie wchodzi ze skrzynki żadne jedzenie ani potrawa. |
| Foundation entries, row 4 | D-136 | projected, row 1 | A map may ask that the people fed on it stay fed for a number of minutes in a row; a hunger only sets that count to zero. | Mapa może prosić, żeby karmieni na niej ludzie byli najedzeni przez podaną liczbę minut z rzędu; głód zeruje tylko ten licznik. |
| Foundation entries, row 5 | D-1006 | projected, row 6 | The first completion of a map of the cook brings the recipe its data name, and its page names the recipe before that. | Pierwsze rozwiązanie mapy kucharza daje przepis zapisany w jej danych, a strona mapy pokazuje go wcześniej. |
| Foundation entries, row 6 | D-1023 | the cycle's (row 7 whole, with the numbers of To do 11) | The third dish and its numbers; it hastens nature energy at the camp as on a map. | Trzecia potrawa z liczbami; przyspiesza powrót energii natury w obozie tak samo jak na mapie. |
| Foundation entries, row 7 | D-479 | row 2 | Every character may feed, and each portion given grows „Jedzenie” by 1. | Karmić może każda postać, a każda podana porcja rozwija „Jedzenie” o 1. |
| Foundation entries, row 8 | D-121, D-1093 | the cycle's (row 8 whole, in the new decision D-1093: D-121 stood at 600 words of 600) | The first minute on a map with those fed reveals the walk, the feeding and the condition, whatever the character. | Pierwsza minuta na mapie z karmionymi odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, niezależnie od postaci. |
| Foundation entries, row 9 | D-982 | row 9 | A map measured with the cook alone gives no stock to a map measured with another archetype. | Mapa mierzona tylko kucharzem nie daje zapasu mapom mierzonym innym archetypem. |
| Foundation entries, row 10 | D-308 | the cycle's (row 10 whole, with the return of the reason of To do 16) | A running rule names no reason why it could not start; the reason comes back once the action has ended. | Trwająca reguła nie pokazuje powodu, dla którego nie mogłaby ruszyć; powód wraca po zakończeniu czynności. |
| Foundation entries, row 11 | D-527 | the cycle's | Only its *Rationale* changes: the half sentence that a running rule may carry an amber reason is gone. | Zmienia się tylko uzasadnienie: wypada zdanie, że przy trwającej regule może stać powód. |
| Foundation entries, row 12 | D-24 | the cycle's | A map's data may hold those fed with their tile and the dish whose recipe it gives. | Dane mapy mogą zawierać karmionych z ich polem i potrawę, której przepis mapa daje. |
| Foundation entries, row 13 | D-71 | the cycle's | The satiety and the dish of those fed pass in the step of the character's satiety. | Sytość i potrawa karmionych schodzą w kroku sytości postaci. |
| Foundation entries, row 14 | D-118 | the cycle's | The entry onto a map with somebody to feed and a completion that gives a recipe are among what reveals. | Odsłania też wejście na mapę z karmionymi i rozwiązanie, które daje przepis. |
| Foundation entries, row 15 | D-131 | the cycle's | The count of those fed falls to zero with every change of the program that resets the streak, and grows in combat too; the two counts do not touch each other. | Licznik karmionych zeruje każda zmiana programu, która zeruje passę; rośnie także w walce, a oba liczniki są niezależne. |
| Foundation entries, row 16 | D-133 | the cycle's | The bar „Najedzeni wędrowcy” stands right after the streak, and the row of the map names the requirement. | Pasek „Najedzeni wędrowcy” stoi zaraz po passie, a wiersz mapy w katalogu nazywa ten wymóg. |
| Foundation entries, row 17 | D-135 | the cycle's | The end window shows the longest stretch of those fed as a second bar and says the recipe in a sentence of its own. | Okno końca pokazuje drugi pasek z najdłuższym ciągiem najedzenia i osobne zdanie o przepisie. |
| Foundation entries, row 18 | D-1094 (D-327 unchanged) | the cycle's | The page of a map says how many there are to feed, where they stand, the reward and „poznany”. | Strona mapy mówi, ilu jest do nakarmienia, gdzie stoją, jaka jest nagroda i czy przepis jest już „poznany”. |
| Foundation entries, row 19 | D-368 | the cycle's | „Idź — wędrowcy” joins „W drodze”, and D-135 gives the rest of the window. | „Idź — wędrowcy” liczy się do „W drodze”, a resztę okna podaje D-135. |
| Foundation entries, row 20 | D-369 | the cycle's | The record of a manual map run holds the longest stretch of those fed too. | Zapis ręcznego przejścia trzyma też najdłuższy ciąg najedzenia karmionych. |
| Foundation entries, row 21 | D-290 | the cycle's | The places of the two actions and of the condition in the groups of the pick. | Miejsca obu czynności i warunku w grupach wyboru. |
| Foundation entries, row 22 | D-376, D-1095 | the cycle's | „Sytość wędrowców” reads the lowest satiety, 0 to 100, 50 at first, and holds in neither direction with nobody to feed; D-376 only points to it. | „Sytość wędrowców” czyta najniższą sytość, od 0 do 100, na początku 50, a bez karmionych nie zachodzi w żadnym kierunku. |
| Foundation entries, row 23 | D-988 | the cycle's | „poniżej” opens „Żywność”, „co najmniej” suggests nothing. | „Poniżej” otwiera „Żywność”, „co najmniej” nic nie podpowiada. |
| Foundation entries, row 24 | D-363 | the cycle's | The price of „Nakarm” is one piece of its target; three other phrases are shortened with the same meaning. | Ceną „Nakarm” jest jedna sztuka jedzenia. |
| Foundation entries, row 25 | D-380 | the cycle's | At „Nakarm” the missing wanderers stand before the missing portion. | Przy „Nakarm” brak wędrowców stoi przed brakiem porcji. |
| Foundation entries, row 26 | D-377 | the cycle's | With the dish working nature energy comes back by 1 in place of 0.5, under the same conditions. | Z działającą potrawą energia natury wraca o 1 zamiast 0,5, na tych samych warunkach. |
| Foundation entries, row 27 | D-1007 | the cycle's | The same doubling holds at the camp. | To samo podwojenie działa w obozie. |
| Foundation entries, row 28 | D-1027 | the cycle's | „grzyby {n} min” stands under nature energy, whose explanation names the dish. | Pod energią natury stoi „grzyby {n} min”, a objaśnienie energii wymienia potrawę. |
| Foundation entries, row 29 | D-1096 (D-450 unchanged) | the cycle's | The explanation of temperature writes at most two significant digits of a fraction. | Objaśnienie temperatury pokazuje najwyżej dwie cyfry znaczące ułamka. |
| Foundation entries, row 30 | D-466 | the cycle's | „Las — rozstaje” stands after Zbocze III and before „Las — polana”. | „Las — rozstaje” stoi po Zboczu III, a przed „Las — polana”. |
| Foundation entries, row 31 | D-344 | the cycle's | A portion given is told in „Świat”, a hunger once at each fall below 30, in `danger` among the losses. | Kronika zapisuje podanie porcji w „Świat”, a głód raz przy każdym spadku poniżej 30, wśród strat. |
| Foundation entries, row 32 | D-311 | the cycle's | The satiety and the dish of each of those fed stand under the body row in both layouts, from the first minute. | Sytość i potrawa każdego z karmionych stoją pod wierszem ciała w obu układach, od pierwszej minuty. |
| Foundation entries, row 33 | D-19 | the cycle's | The drawing of the map shows those fed on their tile, also unrevealed. | Rysunek mapy pokazuje karmionych na ich polu, także nieodsłoniętym. |
| Foundation entries, row 34 | D-1097 (D-316 unchanged) | the cycle's | The scene shows those fed on their tile alone, each fed or hungry by its own satiety. | Scena pokazuje karmionych tylko na ich polu, każdego najedzonego albo głodnego według jego własnej sytości. |
| Foundation entries, row 35 | D-622 | the cycle's | The layout of a map with those fed keeps their place and that of the character beside them clear. | Układ mapy z karmionymi zostawia wolne ich miejsce i miejsce postaci obok. |
| Foundation entries, row 36 | D-720 | the cycle's | „Nakarm” is shown at those fed, in a movement it may share; the walk is shown as the other walks. | „Nakarm” widać przy karmionych, ruchem, który może być wspólny; droga do nich wygląda jak inne drogi. |
| Foundation entries, row 37 | D-1098 (D-477 unchanged) | the cycle's | The measured cook lights with a lantern made from what earlier maps gave and gets no stone. | Mierzony kucharz rozpala latarenką zrobioną z tego, co dały wcześniejsze mapy, i nie dostaje kamienia. |

Changed beside the table, because the change made what they said untrue, each marked `the cycle's`:

| Entry | Meaning | Znaczenie | Why |
|---|---|---|---|
| D-318 | With „Nakarm” the character goes to those fed, with „Idź — wędrowcy” to the right edge. | Przy „Nakarm” postać idzie do karmionych, przy „Idź — wędrowcy” do prawej krawędzi. | it said that at every other action the character stays where it stands |
| D-443 | „Idź — wędrowcy” keeps a kind of its own; „Nakarm” takes its targets from the items' properties. | „Idź — wędrowcy” ma własny rodzaj, a „Nakarm” bierze cele z właściwości rzeczy. | it lists the actions with no item as target |
| D-306 | „Nakarm” counts as taking its target from the backpack. | „Nakarm” liczy się jako czynność biorąca cel z plecaka. | it said a target of any other action stands with no note |
| D-455 | „Nakarm” takes its portion from the backpack and none from the gear. | „Nakarm” bierze porcję z plecaka, nie z wyposażenia. | it lists the actions that take from the backpack |
| D-512 | The icon of those fed stands on `tile-hidden` too. | Ikona karmionych stoi też na polu nieodsłoniętym. | it named the furnace alone there |
| D-448 | Others kept fed on a map are among the new rules a solving condition may bring. | Karmienie innych należy do nowych zasad, które może wnieść cel mapy. | its list of such rules was closed |

Sections of the new decisions: D-1090 in „Maps: their content, time and solving”; D-1091 in „Gathering, campfire and backpack”; D-1092 in „Trip plan, chest and items”; D-1093 in „Discovery and the Understanding”; D-1094 in „Screen Mapy and Siedziba”; D-1095 in „How a program runs: rules, actions and conditions”; D-1096 in „Screen of a map run and the end-of-run window”; D-1097 in „Scene”; D-1098 in „Balance measurement”.

Precedence recorded (WAY-25): D-135 narrows D-122. D-122 has the end-of-run window name the discovery with the text of the band. The task, To do 10, gives the outcome: „okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza.”

## Moved ranges

| Entry | Range in the plan | Range now |
|---|---|---|
| D-425 | 898-915 | 898-915 |
| D-1025 | 7804-7815 | 7839-7850 |
| D-1026 | 9097-9112 | 9152-9167 |
| D-992 | 10123-10140 | 10203-10220 |
| D-120 | 9189-9221 | 9244-9276 |
| D-126 | 9933-9959 | 10005-10031 |
| D-249 | 11197-11223 | 11307-11333 |
| D-998 | 9649-9660 | 9706-9717 |
| D-1000 | 12756-12769 | 12866-12879 |
| D-187 | 10618-10638 | 10713-10733 |
| D-993 | 6903-6916 | 6919-6932 |
| D-1060 | 6199-6214 | 6199-6214 |
| D-601 | 6163-6180 | 6163-6180 |
| D-314 | 14189-14202 | 14339-14352 |
| D-621 | 14794-14805 | 14946-14957 |
| D-448 | 6799-6818 | 6813-6832 |
| D-438 | 6776-6797 | 6790-6811 |
| D-206 | 4120-4167 | 4120-4167 |
| D-449 | 6820-6835 | 6834-6849 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before the change: exit 0, 0 errors.
- The same after the change: exit 1, 2 errors, both of concern 4.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git diff --check`: nothing reported.
- Not run: any test, since no code changed.
- **Own-work check:** the requirement most likely to fail was that no sentence a test quotes changes unless the plan foresees it. The foundation check compares the quotations; it showed four breaks in D-306 and one more there in a second wording, which I replaced by wordings that break none. Only the two of D-466 stay.
- **Walk:** the change alters no behaviour of the running product, since it changes the decision log alone.

## Choices

- D-136 speaks of people alone, not „people or animals”: the task says that is what is true after it, and task 18 writes the whole. Cost if wrong: one word.
- That the count of those fed grows in combat and that the two counts leave each other alone stands in D-131, beside the same rule for beaten attacks, and not in D-136. Cost if wrong: a move of one sentence.
- D-1006 keeps the approved words „the first completion”. The plan gives the recipe at every completion by hand at which the Understanding lacks it, which differs only after a reset of the discoveries. Cost if wrong: one sentence.
- The explanation of nature energy with the new dish stands in D-1027, since D-450 has no room.
- Phrases of D-121, D-306 and D-363 were shortened with the same meaning to make room for the new words.
- The descriptions `tests:` of D-308, D-135, D-369 and D-377 are gone, as the template asks of a touched entry. I compared them with the tests that cite each decision by their titles, and opened those of the record of a map run and of the load; I found no described part without a test. D-527 keeps its description, since only its *Rationale* changed.
- What the day's advisor settled in the author's name is marked so in *Rationale*, in the words the log already uses.

## Other places that state what changed

Searched: the names of the two actions and of the furnace's walk, the dishes, the solving condition, the beaten attacks, the furnace, the longest streak and the lists of actions, in the binding sentences and *Verification* of the whole log; then a smaller set of words (`every other action`, `two dishes`, `SCENE_FURNACE`, `walkToFurnace`, „Idź — piec”) over the files git lists, without the tests.

- Changed: D-318, D-443, D-306, D-455, D-512, D-448, and an example in *Verification* of D-466.
- Named, outside my *Change*: `src/browser/sim/data/item-rows-dishes.ts:2` („the two dishes”); `.claude/skills/loop2-scene-art/SKILL.md:302` and `:593` with its copy under `.agents/skills/loop2-scene-art/`, on the walks and on what a layout keeps clear; `guidelines/styleguide-browser-view.md:1319` and `:1343`, on the movements and on the place of a furnace.
- Left, still true: D-993 („The furnace alone is seen so” sets the furnace apart from its tile), D-348, D-1000, D-1012, D-1017, D-992.
- Code taken over: none.

## Reaches beyond the dispatch

- The binding sentences of D-122, D-187, D-302, D-310, D-325, D-331, D-334, D-338, D-340, D-341, D-343, D-348, D-387, D-438, D-448, D-515, D-992, D-993, D-998, D-1000, D-1012, D-1017, D-1021, D-1026 and D-1028, and the six entries changed beside the table: the search for collisions and for other places.
- The *Goal* of every slice in both versions of the plan, *Change* and *Read* of slices 28, 30 and 33 of the first version, and the whole *Choices*: for the words and for concern 2.
- `reports/planner-report.md`, which the handoff does not name: to see what the rework of the plan changed, once its slice numbers no longer matched.
- `src/browser/view/status-row.ts`, `src/browser/view/scene-timeline.ts`, the order of the rows of `src/browser/sim/data/maps.ts`, and the tests that cite the changed decisions: to check facts the entries state.

## Unread material

- `plan.md`: *Coverage* and the other fields of the slices, which the handoff does not ask for.
- `definicja_projektu_6_loop2.md`: read by its headings, the list of touched decisions, *Technology*, D-136, D-1006 and the approval record. It holds no projected entry of D-1023; the task quotes it.
- `foundations/part_map.md` and `foundations/invariants.md`: the part names and the *Derives from* lines alone, since no invariant changes. I did not compare the sentences of the invariants that derive from the changed decisions with the new text.

## Searches not found or unclear

- A decision that gives the words of a requirement in the row of a map on the screen Mapy: not found (concern 3).

## Working copies

`.runs/foundation/` held my scripts and their output; removed.

## Pairs of examples added

Each stands for a part no test holds yet; the return step removes those a test of a slice then holds.

- **D-19** complies: the icon of „wędrowcy” on the middle tile of Las — rozstaje at the entry, with no berry shown there — violates: the icon of those fed appearing only once their tile is revealed
- **D-24** complies: the tile of those fed and the dish of the recipe written in the row of their map — violates: the dish a map gives written in the code of a completion
- **D-71** complies: a portion that lands in a game minute raising a satiety that has already fallen in that minute — violates: the satiety of those fed falling after the ending action, or in a game minute of combat
- **D-118** complies: a dish entering the Understanding with the completion of the map whose data name it — violates: a dish of a later map shown as known from the start of a new game
- **D-131** complies: „Porzuć zmiany” and a switch setting the count of those fed to 0; a game minute of loss to cold leaving that count as it grows — violates: a switch leaving the count of those fed as it stood; the hunger of one of them setting the streak to 0
- **D-133** complies: the bar „Najedzeni wędrowcy” between „Passa” and any other bar — violates: the two requirements joined in one bar; a row of the map that names the streak alone
- **D-135** complies: a second bar under „najdłuższa passa” after a death on a map that asks for feeding; „Poznano przepis: grzyby z jagodami.” at the first completion and not at the second — violates: the second bar standing on a map with nobody to feed; the dish of the recipe named in „Odkryto: …” too
- **D-136** complies: a game minute after which one of those fed is hungry setting their count to 0 while the map run goes on — violates: a map run that ends because one of those fed is hungry, or one of them leaving the map
- **D-290** complies: „Nakarm” standing after „Ugotuj w garnku” in Żywność — violates: „Sytość wędrowców” standing in Teren or in a group of its own
- **D-306** complies: „brak w plecaku — reguła poczeka” at the berry of „Nakarm” with no berry in the backpack — violates: a target of „Nakarm” with no note in a map run
- **D-308** complies: a cooking whose campfire goes out standing with „teraz” and no reason until it ends — violates: „teraz” and „nie pali się tu ognisko” in one row
- **D-311** complies: at a page area 360 px wide the satiety of „Starzec” and of „Dziewczynka” in sight under the tab „Kronika”, before the character reaches them — violates: the values of those fed behind a tab, or shown only once the character stands on their tile
- **D-318** complies: „Nakarm — Jagoda” taking the mage to those fed — violates: „Nakarm” leaving the character where it stands, away from them
- **D-344** complies: „Dziewczynka jest głodna” once, in the game minute her satiety falls below 30, and again only after she was fed and got hungry anew — violates: an entry of hunger in each game minute it lasts
- **D-363** complies: „Nakarm — Zupa jagodowa (1 zupa jagodowa)” as the action chosen in the panel — violates: a price at the cell of „Nakarm” in the pick of actions
- **D-368** complies: the minutes of „Idź — wędrowcy” counted with those of „Idź” in „W drodze” — violates: a piece „Idź — wędrowcy” of its own in the bar „Na co poszedł czas”
- **D-369** complies: the longest count of those fed kept through a hunger that sets the count going on to 0, and coming back after a load — violates: the map run of an earning loop holding that longest count; a load that takes one below the count going on
- **D-377** complies: a mage at 80 satiety with „Grzyby z jagodami” working getting back 1 in a game minute outside combat — violates: nature energy coming back below 60 satiety or in combat because the dish works
- **D-380** complies: „Nakarm — Jagoda” with no berry, off the tile of those fed, naming „nie ma tu wędrowców” — violates: „brakuje 1 × jagoda” named there
- **D-443** complies: an item laid with the property of a food becoming a target of „Nakarm” — violates: the foods named in the code as the targets of „Nakarm”
- **D-455** complies: „Nakarm” refused where no portion lies in the backpack — violates: a badge of the gear counted as a portion of „Nakarm”
- **D-479** complies: a mage giving a berry with „Nakarm” and gaining 1 of practice in „Jedzenie” — violates: „Nakarm” open to the cook alone; a portion given growing „Gotowanie”
- **D-512** complies: the icon of „wędrowcy” standing in its own colours on a tile not revealed — violates: that icon greyed on a tile not revealed
- **D-622** complies: a layout of a map with those fed whose trees stand beside their log — violates: a trunk of a layout covering one of those fed
- **D-720** complies: „Nakarm” in the movement of another action, the character turned to those fed — violates: „Nakarm” shown with the character turned away from them
- **D-982** complies: the stock of a map measured with the craftsman standing the same with and without a map of the cook before it — violates: the berries of a map measured with the cook alone counted in the stock of a craftsman
- **D-988** complies: a new rule with „Sytość wędrowców poniżej 50” opening „Żywność” and writing no action — violates: „Sytość wędrowców” writing „Nakarm — Jagoda” into the rule by itself
- **D-1006** complies: the first completion of a map whose data name a dish, in a manual map run, bringing that dish into the Understanding, and the page of that map naming the dish before it — violates: a recipe brought by a map run of an earning loop; a page that says nothing of the recipe until the map is solved
- **D-1007** complies: a mage at the camp at 80 satiety with the dish working getting back 1 in a game minute — violates: the dish doing nothing for nature energy at the camp
- **D-1023** complies: a mage at the camp with „Grzyby z jagodami” working getting back 1 of nature energy in a game minute in which it is fed enough — violates: „Grzyby z jagodami” giving its satiety alone at the camp
- **D-1027** complies: „grzyby 140 min” under the nature energy of a mage — violates: „grzyby {n} min” under the satiety of a craftsman
- **D-1090** complies: both of Las — rozstaje on its middle tile in every map run, seen at the entry, one of them at 40 satiety while the other is at 90; the tile explored as any other, bringing its berries into the list of revealed tiles — violates: a tile of those fed drawn by the map run, or shown only once it is revealed; one satiety shared by all of them; a cold map lowering their satiety faster
- **D-1091** complies: at 40 and 35 satiety the portion going to the one at 35, also where the other was the hungrier when the action started; a soup given to one of them slowing the hunger of that one alone — violates: a rule that names whom to feed; one portion raising the satiety of all of them; the ranks of a branch of the character added to the portion
- **D-1092** complies: a new food added to the data and to the list of Las — rozstaje in the same change; sticks, moss and the lantern going in from the chest — violates: a map that asks for feeding whose list leaves out one of the dishes; portions marked by where they come from
- **D-1093** complies: a mage that has just entered Las — rozstaje bringing all three into the Understanding in the first game minute — violates: „Nakarm” brought only once the character stands on the tile of those fed, or only by a cook
- **D-1094** complies: the page of Las — rozstaje naming the reward before the first completion, and with „poznany” after it — violates: the page promising the recipe with no „poznany” to a player who holds it; „Do nakarmienia” on the page of Las
- **D-1095** complies: at 40 and 90 satiety „Sytość wędrowców poniżej 50” holding and „co najmniej 50” not; neither holding on Las — violates: the condition reading the mean satiety of those fed; „co najmniej 0” holding on a map with nobody to feed
- **D-1096** complies: 0.01992 written as „0,02”; 0.5 written as „0,5” — violates: „0,02604 °C na minutę” in the explanation; the cooling of the body itself rounded in the rules of the game
- **D-1097** complies: „Dziewczynka” drawn hungry at 20 satiety beside „Starzec” drawn fed at 80, both gone from the scene once the character leaves their tile — violates: one picture of the whole group that turns hungry with the first of them; those fed drawn in the scene while the character stands on another tile
- **D-1098** complies: a cook entering Las — głębiej with a lantern made from the stock of the maps before it; a craftsman entering with its stone as before — violates: a cook given a stone it can light nothing with; a lantern put into the stock with its ingredients missing
