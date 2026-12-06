# Report — foundation entries (task cycle `sciany-drabiny`)

**Status:** done with concerns

Rows 1 to 23, 27 and 28 of *Foundation entries* are written and committed on `task/sciany-drabiny`; rows 24 to 26 are left to their slices. No code, no test, no push.

## Concerns for the orchestrator

1. **D-188 and D-439 will state a falsehood after Slices 6 and 21, and no plan row changes them** (`foundations/decisions.md`, headings `### D-188` and `### D-439`). Both bound a trip plan by "the character's carrying capacity"; Slice 6 (judging) and Slice 21 (the warning of a cut plan) make the code read the backpack's height. The plan's list of decisions "checked word by word" names neither. I wrote neither: the handoff bounds me to the plan's rows. The task carries the meaning (To do 1: "Wysokość plecaka podniesiona przez przedmiot na „Plecy” działa wszędzie, gdzie dziś działa pojemność postaci"), so no question for the human arises. Recommended edit (send me back, or add two rows):
   - D-188, both binding sentences: "…and the character's carrying capacity." to "…and the height of the character's backpack (D-64)."; "when carrying capacity itself clips the plan" to "when the backpack's height itself clips the plan"; the same in *Verification* and *Rationale*; *Relations* gain `derives from D-64`.
   - D-439: "by the character's carrying capacity and by the map's entry cap" to "by the height of the character's backpack (D-64) and by the map's entry cap", the same in *Verification*.
   - Quotations that then change: D-188 — `tests/sim/trip.test.mjs:281`, `:282`, `tests/view/maps-screen.test.mjs:976`, `tests/view/trip.test.mjs:157`, `:158`, `tests/view/end-window.test.mjs:634`, `tests/view/run-header.test.mjs:383`; D-439 — `tests/sim/judging.test.mjs:269`, `tests/sim/pieces-transfer.test.mjs:466`. The `tests/view/` files of D-188 and `pieces-transfer.test.mjs` have to be placed in a slice's *Change* where they are not.
   - Way rejected: an added sentence ("where the item raises the height, that height stands for the capacity") keeps the nine quotations, but leaves the sentences above it literally untrue.
2. **D-466, second binding sentence, lists the maps of the region Las without „Las — wyręb”.** The plan says the binding sentences stay unchanged, so I left them and changed *Verification* alone. Recommended edit: insert "Las — wyręb, " between "Las — głębiej IV, " and "Las — matecznik" in "so the maps of Las stand as …". No test quotes that sentence.
3. **D-380 stands at 599 of the 600 words its binding sentences may hold.** The sentence on „Wyrzuć” fitted only after four phrases that no test quotation holds were shortened (see *Choices*). The next change of D-380 has to split it or shorten it again.

## Files and commits

- `foundations/decisions.md` +162 −99
- `foundations/environment_facts.md` +12 −0
- `foundations/invariants.md` +2 −2

Commits (base `4b5997b2`):

- `8902cd47` — D-438, D-448, D-468, D-477, *Verification* of D-466
- `06f8bda6` — D-484 (new), D-64, D-187, D-456, D-455, D-481, D-479, D-474, D-121, D-380, D-290, D-363, D-318, *Verification* of D-144, D-478, D-459
- `0a891e18` — facts `game-icons-trash-can-title`, `game-icons-knapsack-title`; invariants icon-credits, trip-transfer

The new decision is **D-484**, at the end of the section "Gathering, campfire and backpack".

## Entries: meaning and mark

| Plan row | Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| 1 | D-438 | the cycle's (rows 1 and 2, plus To do 6 and a wider *Scope*) | The maps before a map are those earlier in the order of the data; the measured character also holds the passive branches its reference program names and wears the gear it names from the stock of those maps; the exception of Las — matecznik is gone. | „Mapy przed mapą” to mapy wcześniejsze w kolejności danych; mierzona postać ma też gałęzie bierne, które nazywa program wzorcowy, i nosi nazwane przez niego wyposażenie z zapasu tych map; wyjątek Matecznika znika. |
| 2 | D-448 | row 1 | The maps before the opener are read in the order of the data. | „Mapy przed mapą otwierającą” liczy się w kolejności danych map. |
| 3 | D-468 | row 1 | The comparison of a wall takes its stock from the same candidates as the check, the solved maps before the wall in the order of the data. | Porównanie ściany bierze zapas z tych samych kandydatów co sprawdzenie: rozwiązanych map przed ścianą w kolejności danych. |
| 4 | D-477 | the cycle's (rows 1 and 2, plus Choice C15) | The candidates for stock are the solved maps before the measured one in the order of the data, and the list brought out also holds one piece of each item of the program's gear. | Kandydatami do zapasu są rozwiązane mapy przed mierzoną w kolejności danych, a wynoszona lista zawiera też po sztuce każdej rzeczy z wyposażenia programu. |
| 5 | D-466 (*Verification*) | the cycle's | The order the tests hold and the examples place the three walls. | Kolejność trzymana testami i przykłady uwzględniają trzy ściany. |
| 6 | D-64 | row 4 | The backpack's height is the carrying capacity raised by the item worn on „Plecy”; the capacity stays 15 and no branch raises it. | Wysokość plecaka to pojemność postaci podniesiona przez przedmiot na „Plecach”; pojemność zostaje 15 i żadna gałąź jej nie podnosi. |
| 7 | D-187 | the cycle's | Gathering during a map run is bounded by the backpack's height, which the map's caps leave unchanged. | Zbieranie w przejściu ogranicza wysokość plecaka, której pułapy mapy nie zmieniają. |
| 8 | D-456 | row 3 | The gear has nine slots, the ninth „Plecy”, which only the item raising the backpack's height fits. | Wyposażenie ma dziewięć miejsc; na „Plecy” pasuje tylko przedmiot podnoszący wysokość plecaka. |
| 9 | D-455 | the cycle's (row 6, plus one sentence carrying row 7 into the list of actions that take from the backpack) | The item of „Plecy” is named „nosidło ze skóry”, with no word „plecak”; „Wyrzuć” takes nothing from the gear. | Przedmiot na „Plecy” nazywa się „nosidło ze skóry”, bez słowa „plecak”; „Wyrzuć” nie bierze nic z wyposażenia. |
| 10 | D-481 | row 5 | The item of „Plecy” does not wear and its raise is fixed. | Przedmiot na „Plecy” się nie zużywa, a jego premia jest stała. |
| 11 | D-479 | the cycle's | Making the item of „Plecy” grows „Wytwarzanie prostych narzędzi”. | Wytworzenie przedmiotu na „Plecy” rozwija „Wytwarzanie prostych narzędzi”. |
| 12 | D-484 (new) | the cycle's (row 7, plus To do 3: outside combat, rule passed over) | „Wyrzuć — {rzecz}” takes one piece out of the backpack in 1 game minute outside combat, the piece is lost, and with no piece the rule is passed over. | „Wyrzuć — {rzecz}” wyrzuca jedną sztukę z plecaka w 1 minutę gry poza walką, sztuka przepada, a bez sztuki program pomija regułę. |
| 13 | D-474 | the cycle's | At „Wyrzuć” the game takes the piece that came first. | Przy „Wyrzuć” gra bierze sztukę, która weszła pierwsza. |
| 14 | D-121 | the cycle's (row 11, plus To do 2) | The first full backpack reveals „Wyrzuć”, and the first beaten wolf reveals the item of „Plecy” too. | Pierwszy pełny plecak odkrywa „Wyrzuć”, a pierwsza pobita napaść wilka także przedmiot na „Plecy”. |
| 15 | D-380 | the cycle's | „Wyrzuć” with nothing of the thing in the backpack reads „brakuje 1 × {rzecz}”. | „Wyrzuć” bez sztuki rzeczy w plecaku czyta „brakuje 1 × {rzecz}”. |
| 16 | D-290 | the cycle's | „Wyrzuć” stands in the group Zbieranie after „Obchód”. | „Wyrzuć” stoi w grupie Zbieranie po „Obchodzie”. |
| 17 | D-363 | the cycle's | The price of „Wyrzuć” is one piece of its target, shown at the target. | Cena „Wyrzuć” to jedna sztuka celu, pokazana przy celu. |
| 18 | D-144 (*Verification*) | the cycle's | The shield's example against the bear is gone, the wolf's stays. | Znika przykład tarczy przeciw niedźwiedziowi, zostaje przykład z wilkiem. |
| 19 | D-478 (*Verification*) | the cycle's | The bear's example of the shield of reduction 3 is gone. | Znika przykład niedźwiedzia przy tarczy o redukcji 3. |
| 20 | fact `game-icons-trash-can-title` | the cycle's | The page of Delapouite's icon `trash-can` names it "Trash can icon". | Strona ikony `trash-can` (Delapouite) nazywa ją „Trash can icon”. |
| 21 | fact `game-icons-knapsack-title` | the cycle's | The page of Lorc's icon `knapsack` names it "Knapsack icon". | Strona ikony `knapsack` (Lorc) nazywa ją „Knapsack icon”. |
| 22 | invariant icon-credits | the cycle's | The invariant also rests on the two new title facts. | Niezmiennik opiera się także na dwóch nowych faktach o tytułach. |
| 23 | invariant trip-transfer | the cycle's | What a trip takes in and brings out is bounded by the backpack's height in place of the carrying capacity. | To, co wyprawa wnosi i wynosi, ogranicza wysokość plecaka zamiast pojemności postaci. |
| 27 | D-459 (*Verification*) | the cycle's | With the game's data all seven places are targets of „Puste”, „Plecy” among them. | Przy danych gry wszystkie siedem miejsc, z „Plecami”, jest celami warunku „Puste”. |
| 28 | D-318 | the cycle's | „Wyrzuć” leads the mage nowhere. | „Wyrzuć” nigdzie nie prowadzi maga. |

## Facts of rows 20 and 21 (input for Slices 1 and 2)

| Row | Page | Title quoted, read 2026-12-05 | Archived copy holding the heading |
|---|---|---|---|
| 20 („Wyrzuć”) | https://game-icons.net/1x1/delapouite/trash-can.html | "Trash can icon" | 2026-09-24 |
| 21 (item of „Plecy”) | https://game-icons.net/1x1/lorc/knapsack.html | "Knapsack icon" | 2026-04-17 |

Files: `assets/icons/trash-can.svg`, `assets/icons/knapsack.svg`. Each page says CC BY 3.0, and each author's folder name equals the author's name (Delapouite, Lorc), both among the contributors of `game-icons-licence`.

## Added and reworded examples, word for word

Each pair on a sentence a later slice tests is kept for now: D-438, D-448, D-468, D-477 (Slices 11, 12); D-484, D-474, D-380 (Slice 3); D-64, D-187, D-456, D-479, D-481 (Slice 5); D-121, D-455 (Slices 3, 5); D-290, D-363 (Slice 22); D-318 (Slice 24). The examples of D-466 speak of maps a later change adds, which no test holds.

#### D-438
- complies (added): Las — jar measured with the practice and the stock of every map that stands before it in the data, Zbocze among them, though Zbocze opens none of the maps that open Las — jar one after another
- complies (added): a reference program that names „Czysty płomień” and a club measured with a character that holds the ranks its practice reaches and wears a club of the stock
- complies (removed): Las — matecznik standing open to entry and to a judging, with the paragraph of its exception in this decision, while no reference program solves a seed of it
- violates (reworded): a map that no reference program solves
- violates (added): a map measured with the practice or the stock of the maps that open it one after another alone
- violates (added): a rank of a passive branch the program names given though the practice does not reach it
- violates (added): a club put on the measured character though the stock brought out of the maps before it holds none
- violates (removed): a change after which Las — matecznik can be so solved that leaves the paragraph of its exception in place
- violates (replaced): a map other than Las — matecznik that no reference program solves

#### D-448
- complies (added): Martwa strefa compared with Las — jar with the character built for Las — jar from the maps that stand before it in the data, Zbocze and Las — matecznik among them
- violates (reworded): a map measured for the comparison with the practice of the maps before it, which holds what the first solving of the map that opens it paid, in place of the practice that map was measured with
- violates (added): a comparison with the character built for the map that opens it from the maps that open that one one after another alone, while another map stands before it in the data

#### D-468
- complies (added): the comparison of Las — jar taking the stock of both rows from the solved maps that stand before it in the data, Zbocze among them, as its check does
- violates (added): a row of the comparison taking its stock from a map that stands after the wall in the data
- violates (added): the check of a wall taking its stock from fewer maps than its comparison

#### D-477
- complies (added): the stock of a map brought out from the solved maps that stand before it in the data, one that opens none of the maps that open it among them
- complies (added): the stock of a program that takes sticks and names a club brought out for those sticks and one club
- violates (added): a candidate map that stands after the measured map in the data
- violates (added): the stock of a program that names a club brought out with no club in its list

#### D-466
- complies (replaced "a new map that Las — głębiej opens standing after Zbocze and before Las — matecznik"): a new map that Las — głębiej opens standing right after Zbocze, before Zbocze — grań
- complies (replaced "a rung that Las — głębiej IV opens standing right after it", which the wall Las — wyręb makes false): a rung that Las — głębiej IV opens standing after Las — wyręb, which Las — głębiej IV opens too, and before Pustkowie

#### D-64
- complies (added): a character wearing the item of „Plecy” gathering until its backpack holds its carrying capacity and the pieces that item adds
- violates (added): the item of „Plecy” raising the carrying capacity of the character's traits
- violates (added): a backpack raised by that item while it lies in the backpack
- violates (added): a gathering stopped at the carrying capacity while the item is worn

#### D-187
- complies (added): a character wearing the item of „Plecy” on a map whose entry cap is 4 entering with four pieces of its trip plan and gathering up to the height the item raises
- violates (added): a gathering on a map stopped at the carrying capacity while the character wears the item of „Plecy”

#### D-456
- complies (added): the data holding nine slots, „Plecy” among them, which the hide carrier alone fits
- violates (added): a gear of eight slots, with the backpack raised by a property of the character
- violates (added): the hide carrier put into a pocket of the belt, or another item of the data put on „Plecy”

#### D-455
- complies (added): „Wyrzuć — opatrunek” leaving the bandage of a pocket where it is
- complies (added): the item of „Plecy” named „nosidło ze skóry”
- violates (added): „Wyrzuć — opatrunek” taking the bandage out of a pocket
- violates (added): the item of „Plecy” named „plecak” or „plecak ze skóry”

#### D-481
- complies (added): the item of „Plecy” raising the backpack by the same pieces after many map runs as when it was made
- violates (added): an item of „Plecy” that wears with the minutes it is worn, or whose raise is drawn at its making

#### D-479
- complies (added): the making of the hide carrier growing „Wytwarzanie prostych narzędzi”
- violates (added): the making of the hide carrier growing no character skill, or a tree of its own

#### D-484
- complies (added): „Wyrzuć — skóra wilka” at a character with three wolf's skins in the backpack taking one in 1 game minute, with no skin of it left on the tile or put into the chest
- complies (added): „Wyrzuć — opatrunek” with a bandage in a pocket and none in the backpack passed over for a later rule, the pocket keeping its bandage
- violates (added): a thrown-out piece lying on the tile to be gathered again, or put into the chest
- violates (added): every piece of the item thrown out at once
- violates (added): „Wyrzuć” taking a piece out of a pocket, or carried out in a turn of combat

#### D-474
- complies (added): „Wyrzuć — Tłuk” with two clubs in the backpack throwing away the one that came first, whatever its numbers
- violates (added): „Wyrzuć — Tłuk” throwing away the more worn club though the other came first

#### D-121
- complies (added): a character's backpack first holding as many pieces as its height in a game minute bringing „Wyrzuć” in that minute, and the first beaten wolf bringing the hide carrier with its other things
- violates (added): „Wyrzuć” in the Understanding of a new game, or brought by a gathering that leaves room in the backpack
- violates (added): the hide carrier brought only by a piece of it made

#### D-380
- complies (added): „Wyrzuć — Patyk” with the stick in the hand and none in the backpack reading „brakuje 1 × patyk”
- violates (added): „Wyrzuć — Patyk” with the stick in the hand alone throwing it away, or reading another reason

#### D-290
- complies (added): „Wyrzuć” as the cell of the group Zbieranie after „Obchód”
- violates (added): „Wyrzuć” in the group „Żywność i walka”, or in a group of its own

#### D-363
- complies (added): the cell „Wyrzuć” showing no price, the pick of its target showing „Patyk (1 patyk)” and the action chosen in the panel „Wyrzuć — Patyk (1 patyk)”
- violates (added): the cell „Wyrzuć” showing a price

#### D-318
- complies (added): „Wyrzuć — Patyk” leaving it where it stands
- violates (added): the mage walking to the right edge or to a prop for „Wyrzuć — Patyk”

## Changes to *tests:* clauses and *Rejected* the request should show

- D-438 *tests:* loses „Las — matecznik standing in the game's data with its entry cap of 0, opened by Las — wataha”; its *Scope* gains `balance-tools`.
- D-468 *tests:* loses the claims on the widened candidates and on the wall's own rows taking stock from its chain; *Relations* gain `derives from D-438`. *Rejected* loses the way "the mode `progression` counting as the maps before a map also maps opened earlier outside its chain and taking the stock from several maps at once", now chosen in its first half.
- D-456 *tests:* "the data's eight slots" reads "the data's slots".
- D-477 *Rejected* `unknown` is replaced by the ways rows 1 and 2 keep; its *Rationale* loses the clause expecting the check of the maps in the game to stay as it was.
- D-455 *Rejected* read "no cost to the product known" with no way named; it now names „plecak”.
- D-438 keeps its older rejected ways on Las — matecznik.
- Invariant trip-transfer, at fork point: "…up to stock, carrying capacity and entry cap, … up to backpack stock, carrying capacity, exit cap and free chest room." Now: "…up to stock, the backpack's height (D-64) and entry cap, … up to backpack stock, the backpack's height, exit cap and free chest room." Its citing tests (`tests/sim/trip.test.mjs`, `catch-up.test.mjs`, `loop.test.mjs`) wear no item of „Plecy”, so each still holds under the new wording; none changed here.
- icon-credits: *Rests on* gains the two facts; sentence unchanged. Its test changes in Slice 1.

## Checks

| Command (from the worktree's root) | When | Exit | Result |
|---|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | base `4b5997b2`, before writing | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | after the entries of the first commit | 1 | 3 quotations (D-468 ×2, D-438) |
| the same | after the entries of the second commit, and after the facts and invariants | 1 | the 9 quotations below |
| the same | head `0a891e18` | 1 | the 9 quotations below |
| `python -B .the-way/elements/common/foundation_check.py` | head `0a891e18` | 1 | output identical to the run with the switch |
| `npm test` | not run | — | the handoff rules it out |

Test quotations left to later slices, exactly those the plan expects:

| Report | Slice |
|---|---|
| `tests/sim/gear-state.test.mjs:47` (D-456) | 5 |
| `tests/sim/loot.test.mjs:80`, `:103`, `:149` (D-64) | 5 |
| `tests/sim/trip.test.mjs:431` (D-187) | 5 |
| `tests/sim/saved-game.test.mjs:5002` (D-456) | 7 |
| `tests/balance/progression.test.mjs:577`, `:604` (D-468) | 11 |
| `tests/sim/data.test.mjs:459` (D-438) | 13 |

Listed line, no error: `foundations/invariants.md:978` — "`trip-transfer` reads `test` and its sentence is changed by this change, while no file citing it changed": the request names it, with the sentence above.

**Own-work check.** Requirement most likely unmet: no statement of the foundation is left false by what these entries alter. Check: a search of the binding sentences and verifications of the log, and of the invariants, glossary and part map, for "eight slots", "chain of openers", "its chain", "widened", "matecznik is excepted", "exception asks", "carrying capacity", "takes pieces from the backpack" and counts of places (a script, exit 0, 22 hits). It showed D-188 and D-439 (concern 1); the hits in D-64, D-187, D-192, D-455 and D-456 are true as they stand. Reading D-466 against the walls showed concern 2 and the false example replaced above.

**Walk:** these commits alter no behaviour a user sees; they write the foundation alone.

## Other places that state what changed

Searched with `git grep` over tracked files outside `.the-way`, `foundations/` and `tests/` for "eight", "chain of openers", "widened", "maps that open the map", "carrying capacity", the bear's shield example and the exception of Las — matecznik; and in `tests/` by count per file. Changed outside the files of my entries: none. Named only:

| Place | What it still states | Slice that lists the file |
|---|---|---|
| `guidelines/styleguide-browser-view.md:1279` | eight tiles of the gear | 18 |
| `src/browser/view/character-gear.tsx:4` | the eight slots | 20 |
| `src/browser/sim/character.ts:30`, `judging.ts:46`, `saved-game.ts:1175`, `trip.ts:40` | the carrying capacity as the backpack's height | 6 |
| `src/browser/sim/loot.ts:23` | "carrying capacity (D-64)" | **none found** |
| `src/browser/sim/types.ts:530` | a judging's take list cut by the carrying capacity | listed by Slice 4, not by Slice 6, which changes the fact |
| `balance/progression.mjs:7-26`, `:548-603` | chain of openers, widened candidates | 11 |
| `.claude/skills/loop2-balance/SKILL.md:214-218`, `:267-277`, and the copy under `.agents/skills/` | the same | 11 |
| `.claude/skills/loop2-balance/SKILL.md:222-224`, and the copy | the exception of Las — matecznik | Slice 11 lists the file; its goal names chains and widening only, so tell it of this sentence |
| `.claude/skills/loop2-balance/SKILL.md:44-48`, and the copy | the list of the game's maps for `--map`, without the three walls | **none found** for the walls (Slice 13 adds them and does not list the file) |
| `tests/` files counting eight slots, carrying capacity or chains | old wording in cases and comments | 5, 8 to 11, 19, 19b, 29 as the plan names; I did not check file by file |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Icon of „Wyrzuć”: Delapouite's `trash-can` | Skoll's `drop-weapon` (a hand dropping a hilt): speaks of weapons, suggests the thing falls to the ground while the piece is lost, and is hard to read at 24 px. `box-unpacking`: unpacking, not throwing away. Weak point of the way taken: a metal bin is a modern object in this game | One file, one fact, one credit |
| Icon of the item of „Plecy”: Lorc's `knapsack` | Delapouite's `backpack` and `light-backpack` (modern packs, titled with the word the item avoids), `shoulder-bag` (not worn on the back) | The same |
| D-380 shortened four unquoted phrases ("where no known place holds the thing", "and at one", "where the tile lacks the thing", "a lack of the weapon being as the third paragraph gives it") | Leaving „Wyrzuć” out of D-380 and stating its refusal in D-484: D-380 answers "each refusal". Inserting it into the list of „Zjedz”, „Zasil”, „Zapal”: breaks four quotations the plan does not expect | Wording of D-380 |
| D-290, D-318, D-363, D-455, D-456 (its item), D-479, D-121 take added sentences (C23) | Rewording quoted lists | Quotations broken outside the plan's list |
| trip-transfer names D-64 in its sentence; *Derives from* unchanged | Adding D-64 to *Derives from* and the invariant to D-64's *Verification*: the plan's row changes the words alone | One link |
| D-484 states no targets (C6) and D-121 no rule on the minute of a death (C7); D-477 no rule on the gear worn in stock runs (C16) | Writing choices of how the plan's rows do not give | A later sentence in the entry |

## Reaches beyond the handoff

- Plan, Slices 1 to 9, 11 to 13 and 21: to know which tests will hold which sentence and which slice owns a place that states the old thing.
- `foundations/decisions.md`: D-188, D-439, D-445, D-446, D-340, D-367, D-23, D-128, D-190, D-482, D-376, D-85 (matched lines), the sections "Gear of a character" and "Items kept piece by piece" — the search of the foundation.
- `src/browser/sim/data/maps.ts` (openers, the row of Zbocze) and `balance/progression.mjs` (the comparison with the opener): to word D-448 and D-466 truly.
- `.the-way/elements/`: templates, `rules.md`, `way_of_working.md`, the three elements' step files; `foundation_check.py` (its docstring).
- Outside requests, with a generic client name and nothing of this repository or its owner: pages and SVG shapes of candidate icons on game-icons.net with pauses; the list of file names of the public repository game-icons/icons through GitHub's API, to find candidates; the Internet Archive's CDX index and the two archived copies. I read the pages with `curl`.

**Unread material:** none of what the handoff names. Of what the method files ask: the `examples.md` of the decisions and invariants elements and the entries they name, and the-way's environment facts as examples, were not read; the product's part map and glossary were searched, not read whole. I selected from `.runs/orchestrator/index.md` and did not run `decision_index.py` myself.

**Searches not found or unclear:**

- The search of the foundation read whole the entries bearing on these changes; other hits (such as D-58, D-60, D-125, D-133, D-136) were judged by the matched passage or their binding sentences in the index.
- No slice found that lists `src/browser/sim/loot.ts`, whose comment states the old height.

## Working copies

All stood in `.runs/foundation/`: edit and search scripts, their outputs, fetched pages and SVG files, a contact sheet and its screenshot (taken with the Playwright server and saved straight into that directory; the browser is closed). The directory is removed; nothing of it is kept beside this report.
