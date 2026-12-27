# Spec — Wydobycie rzemieślnika — ruda odłupywana kilofem, własne drzewo, pierwsza rzecz z rudy i mapy, które o rudę proszą

- Task: `.runs/task-cycles/wydobycie-rzemieslnika/task.md`
- Open choice: which part of a map with ore supplies the mage's stock in the balance instrument, and what may supply such a map; what the rule panel says on a map with ore; whether the count of extracted pieces extends the count of made pieces; when the player learns the pickaxe, „Odłup”, the tree „Wydobycie” and the whetstone; the shape of the data marks these need.

## Intent

The craftsman gets a trade the mage does not have: he chips ore from rock with a pickaxe that wears out, sharpens it, and makes a first thing of ore, the whetstone. Two maps ask for ore chipped on them. The task settles the rules, the numbers to start from and the texts. This spec settles what the task left open, so that the plan can cut the work without choosing.

## Goals and non-goals

Goals:

- One place in the game's data says that a material is taken by extraction alone and what taking it costs, so that a second material, or the harder rock of a later task, is a change of data.
- The solving condition of extracted pieces works by the same rules as the one of made pieces, with words of its own.
- The balance instrument can give a program of the mage a thing made of ore, from ore that runs of the craftsman really brought out, and gives none on a marked map by any route.
- Every present measurement of the mage's maps stays as it is on `main` at the start of the cycle.

Non-goals:

- Nothing of the task's *Out of scope*: no map „Zbocze — odkrywka” in the game, no furnace, no weapon of ore, no extraction for the mage.
- No stock of ore things for a candidate map of the mage inside another map's stock run (decision 3, known limit).
- No solving condition that asks for made and extracted pieces at once (decision 6).
- No new glossary term and no change of the term „order map”.

## Constraints

- The task's *To do*, *Acceptance criteria*, *Settlements to record* and answers bind; nothing here reopens them. Every number is a starting value.
- D-18: content is data. The simulation names no single material, tool or map in its code for this change; it reads marks.
- D-136, D-327: a solving condition names neither the action, the tool nor the archetype. The warning before a send follows from what the character can do.
- D-477, D-952, D-982 as they stand: a stock is one attempt, of one candidate map from an empty chest or of one candidate fed by its one supplier. The shape of who gives stock to whom came with commit `0212ecef`, whose message gives the reason: "the maps of the craftsman alone give the mage nothing (D-438, D-448, D-982)". D-438 now excepts ore, so the change opens that rule for ore and for nothing else.
- The count of made pieces came with commit `f200aad6` ("mark or count what a finished "Wytwórz" makes on an order, and let cords that go take the uncounted first") and `7669b61e`, which ends the count with the streak. Both rules hold for ore unchanged.
- The craftsman enters the gully with no pickaxe where nothing before gave him one, and the gully lays no stone, so runs of the gully from an empty chest bring out no ore.
- The saved game is a trust boundary: `src/browser/sim/saved-game.ts` and the `carried-*.ts` files follow `guidelines/coding-saved-game.md`.
- The common ending of an action in `src/browser/sim/run.ts` gives practice whenever the state changed. A missed chip changes the state, so that rule alone is wrong for it.
- D-425: 800 lines a file, 200 a function. The rows of the game's maps stay literal data, which the instrument's fingerprint relies on.

## Decisions

### 1. How the data mark a material as taken by extraction alone

The row of the material among the items carries one optional property that holds everything extraction asks of it: the game minutes, the chance to hit, the pickaxe uses one attempt takes, how many pieces „Rozłup” gives and the fewest uses the pickaxe must have left for it. The presence of the property is the mark „taken by extraction alone”; there is no second flag.

- „Odłup” and „Rozłup” take as targets the resources that carry the property. „Zbierz” and „Obchód” take those that do not. „Idź”, „Wyczuj” and the condition „Tu leży mniej niż” (the task's „Na tym kafelku poniżej”) take all, as today. „Przywołaj” needs no change, since it brings food alone (D-775).
- „Rozłup” lasts as long as „Odłup” with the same material; it has no time of its own.
- Rejected: the numbers at the row of the action — a harder rock would need its own action; the numbers at the map's resource — each map could quietly change the trade, and the balance instrument would have to read maps to know a material; a flag beside the numbers — two things that can disagree. Also rejected: a mark on the resource's row and not on the item's, since the instrument's trial data can replace items and not resources.
- Cost if wrong: a move of one property inside the data and its readers; no saved game holds it.

### 2. The unit of extraction in the simulation

One unit does the end of both actions; it takes the map run, the material and the bought branches and gives back the new state together with whether the action succeeded.

- It draws a hit from a generator of its own, seeded by the seed of the map run: D-22 asks for one generator for each kind of draw, and D-561 reads a chance as such a kind. „Rozłup” draws nothing. The generator's state is a new field of the saved map run; an old saved map run needs none, since carrying closes the map runs of an older version (D-546).
- It wears the pickaxe of the main hand at the finish of the action, hit or miss, through the wear unit that exists; a pickaxe at its limit breaks. An action an attack interrupts takes no use, no ore and gives no draw, as other actions do.
- Practice follows the success the unit gives back and not the change of the state: a miss gives none, a hit and a split give 1 each.
- Pieces that enter the backpack are counted for the solving condition by the unit of decision 5.
- The refusals stand in one place for both actions. „Odłup” names the hand first, then the ore, then the full backpack. „Rozłup” follows the order the task gives. Neither takes a pickaxe out of the backpack, and neither does „Naostrz”.
- Rejected: a branch inside gathering — it carries the hatchet, „Pełna garść” and the round, none of which acts on ore; the generator of gathering shared with the chips — no new field in the saved game, but a chip would move the later draws of gathering, against the reason D-561 gives, and programs compared on one seed would part sooner.
- Cost if wrong: one save version.

### 3. Which part of an ore map gives the mage's stock: the ore alone

In a measurement with the mage, the instrument splits the raw list of a program into the *extracted part* — the marked materials the list needs, itself or as the ingredients of the things named — and *the rest*, and brings out each apart.

- **The rest** goes through today's stock with today's sources. A list with no marked material asks for exactly the same runs as today, so its result and its shared counts do not change.
- **The extracted part** goes through the same stock function a second time, with only the marked materials as the list and only the *extraction sources* as candidates. An extraction source is a map that stands before the measured one in the order of the data, is measured with an archetype other than the mage, lays a marked material of the list at a density above 0 and can be solved by that archetype. Its runs are those of that archetype, with its best program and its practice.
- **An extraction source may be supplied by another map measured only with the craftsman.** Its supplier is the one its own measurement had, by D-477 as it stands, one level deep. Without this no ore would ever come out (*Constraints*).
- **The join.** The stock given to the program holds from the extraction runs only the marked materials, up to the count the list asks; stones, sticks, food and everything else those runs or their supplier brought are dropped. It is complete where both parts are; its number of runs is the sum; the report of the measurement names the maps of both parts. A part that is not complete leaves the stock incomplete, and the thing that lacks its ore is not made, as D-477 already says.
- Ingredients of an ore thing that are not marked come with the rest, so from the mage's sources. The whetstone has none. Task 13 may settle this otherwise for its things.
- In a measurement with the craftsman nothing changes: he draws on all solved maps before the measured one, so the gully gives the ore of the whetstone of „Zbocze — żleb II” by today's fed attempt. For that the reference program of the gully brings ore out.
- **Known limit.** Where a map of the mage is itself a candidate in a later map's stock and its best program takes a thing of ore, its stock runs go without that thing: its supplier is the map of the rest part, and what a fill must reach leaves the marked materials out, so that the fill can end. No program does this today; the task that brings such a program sees it as an incomplete stock and decides.
- **Cost in the instrument:** one new unit that splits and joins, one list of sources beside today's, and a line of the report. **Cost in run time:** none today, since no program of the mage names an ore thing. Once one does, each such list adds, for each extraction source, at most two attempts of the source within the present bound of 100 runs, the second with fills of up to 100 runs of the supplier each; the quick measurement shares equal ones between maps.
- Rejected: the whole ore map opened as a candidate — its berries and sticks would then count for the mage, against D-438, and the maps of the mage could measure easier; the ore map as a candidate supplied by a map of the mage — it rewrites the fed attempt of D-477 for every map and changes its shared counts; an ore map with no supplier — it brings out nothing; ore given with no runs — nothing would show that it can be had, against the rationale of D-477.
- Cost if wrong: the unit is one step before and one after the stock function, so another reading replaces it without touching the stocks of today's maps.

### 4. The mark „things of ore do not count here”

- An optional mark in the data of a map, that can only be set and has no „false”. It stands on Las — wataha, Las — matecznik, Las — jar and Martwa strefa. A rung takes it from the map that opens it, as it takes `measuredBy`, and the type of a rung's row forbids it. The game reads it nowhere; the balance instrument alone does.
- On a marked map the instrument removes, before any ingredient is opened, every marked material and every thing whose recipe holds one, directly or through other pieces, from the gear and the list of the program, an enchantment of such a thing with it.
- It removes the same things from the chest brought out as stock, because a map of the mage that stands before may bring them out or carry them back. This closes the roundabout way.
- It holds for whatever archetype measures the map. The maps the mark stands on are measured with the mage today, or may be measured with the craftsman beside him; one reading serves both.
- In the comparison of a map with its opener (D-448) both maps are played by one character, so the things are removed on both sides where either of the two maps carries the mark. The stock itself is not brought out anew for that.
- Rejected: a list of the four maps in the instrument — a rung added later would be forgotten; a mark with the opposite sense — every new map of the mage would need it, and D-438 names the four as the exception; removal from the list alone — the chest of a map before the marked one would still carry a thing the take list or the gear can pick up.
- Cost if wrong: one property of the data and one filter.

### 5. The count of extracted pieces extends the count of made pieces

- The solving condition gets a requirement of its own, of extracted pieces: a material and a number. It stands after the made pieces in the order of requirements. The bar, „Cel”, the lists of the catalogue and the warning take their own words from it: „Wydobyte tutaj: ruda {n}/{m}”, „Wydobyte tutaj: ruda” and „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”. The catalogue uses „do wydobycia” where an order says „do zrobienia”.
- The map run keeps one record of counted pieces, today's, which then also holds the ore. One set of rules works on it: a change or switch of the program and a new map run set it to zero, a piece that does not count leaves the backpack first, and the reader of a saved game accepts from 1 up to the number the backpack holds. It counts a material only on a map that asks for it.
- The warning rests on whether the character's predispositions, without the skills the map suppresses, open an action that takes that material by extraction.
- The count adds no field to the saved map run. The version rises to the next free one because of the new items, ordinary actions, skill and branches, and the generator of decision 2.
- Rejected: a second record beside the first — the rules of reset, of leaving and of reading would stand twice and could part; the made-pieces requirement stretched to ore — every sentence would then ask which of the two it speaks of, and the task gives extraction its own words; the record renamed in the saved game — a change of the save for a name alone.
- Cost if wrong: splitting the record later costs one save version.

### 6. What the rule panel says on a map with ore

On a map whose condition asks for extracted pieces the panel of the copy reads „Zmiana zeruje passę i licznik wydobycia.”. The sentences of the other maps stay. „Order map” in the glossary keeps its meaning, a map that asks for things made.

- A solving condition holds made pieces or extracted pieces, not both; the type or the check of the data refuses both. The task that first needs both settles its sentence.
- Rejected: „licznik zamówienia” with „order map” widened — the player reads „Wydobyte tutaj” in the bar and would look for an order that is nowhere on the screen; one neutral sentence for both kinds of map — it changes a text players of the order maps know, for no gain.
- Cost if wrong: one sentence and one entry.

### 7. When the player learns each thing

| What | When it enters the Understanding |
|---|---|
| Ore | with the revealed tile that holds it, as every resource |
| „Odłup” | in the same game minute, by exploration or by „Wyczuj” |
| The tree „Wydobycie” with its branches, and „Rozłup” | with „Odłup”, by the present rule of trees (D-195) |
| Pickaxe | with the first gathered stone, as the hatchet |
| Whetstone | with the first ore that enters the backpack, by „Odłup” or „Rozłup” |

- Ore that enters the backpack is, for the Understanding, the same event as a thing gathered, as D-121 already says of „Przywołaj”; so it also brings „Wytwórz” and „Mam co najmniej” where they are not yet held.
- The mage who reveals ore learns „Odłup” too and sees it greyed with „robi to rzemieślnik”, as with every action of the craftsman.
- A game saved before this change does not get the pickaxe by itself, though the player gathered stone long ago: D-548 supposes no event of play, and an item held proves none. The event comes again with the next stone gathered, on Zbocze among others, which the player must have solved to open the gully. The description of the merge request tells this to the human.
- Rejected: everything from the start of the game — it shows the player things of a map far ahead; the pickaxe with the ore — the gully lays no stone, so the player would learn on the map that he should have made the pickaxe at home; the pickaxe with the gully opened — a new kind of event for one item; a rule of carrying by which a held hatchet proves a gathered stone — it widens D-548 for a gap that one gathered stone closes.
- Cost if wrong: one row of data for each thing; what a player already learned stays.

### 8. The pickaxe and the whetstone as data

- **The pickaxe** is a tool whose place is the main hand. D-456 refused that place for the hatchet; the task chooses it for the pickaxe, with its costs, so the entry has to say why the two differ. Its shortening becomes optional among a tool's numbers: it has none, so no number is drawn, „Ostrzejsze narzędzia” does nothing to it, and the words of its piece name uses alone.
- **„Naostrz”** finds its target in the place the data of the target name, a pocket or the main hand. The uses given back stand at the target.
- **The whetstone** carries a mark of its own that says it stands in for the piece „Naostrz” would use up. „Naostrz” takes a stone from the backpack; only where the backpack holds none does it take a use of the whetstone that came there first; one at its last use breaks up. The refusal names the stone alone.
- Its number of sharpenings stands in the data as fixed. A fixed number is drawn by nothing and moved by neither the maker's level nor a branch; the balance instrument's piece gets the same number.
- Rejected: the whetstone as a tool that „Naostrz” serves with, as a flint does „Skrzesaj” — that relation means the action cannot be done without the tool, and a stone alone suffices here; an interval of width zero — the bonuses of level and branch would still raise it.
- **The price** shown beside an action: „Odłup” shows the uses it takes from the pickaxe, as „Skrzesaj” does from the flint, following the character's „Lekka ręka” in a map run; „Rozłup” shows one pickaxe; „Naostrz — Kilof” shows one stone. Rejected: no price, as at the hatchet — those uses are the plan of the whole map.
- Cost if wrong: data and their readers; the pieces in saved games keep their numbers.

### 9. The cycle's own measurements are not part of the instrument

The comparisons of *Acceptance criteria* and the trial of prices on a working „odkrywka” run in a script of the cycle that uses the functions of the game and of the instrument. The instrument gets no flag for them. The script, the data of the working map and the results stand in the cycle's record and in the description of the merge request. The criterion on things of ore for the mage, with and without the mark and by the roundabout way, is held by tests of the instrument on trial maps.

## Foundation entries

New decisions, numbers from D-953 on:

- Extraction (K1): a material the data mark is taken only by „Odłup” or „Rozłup” with a pickaxe in the main hand; time, chance and wear stand at the material, every attempt wears the pickaxe, only a success gives practice, the hit is drawn from a generator of its own; the reasons and their order.
- The tree „Wydobycie” (K4): its branches, effects and prices, and what „Rozłup” gives and asks.
- The whetstone (K5): the first thing of ore, a fixed number of sharpenings, used only where no stone is held.
- Sharpening counts on a map with ore (K7): against no sharpening and against new pickaxes, for the characters the task names, on the gully and its rung.

Changed decisions:

- D-136, second paragraph, and D-438, fifth paragraph: the sentences the task gives.
- D-982: the stock of a map without the mage gives the mage the marked materials alone; its supplier may be such a map too; a marked map takes no thing of ore by any route, the comparison with the opener included.
- D-477: the extracted part of a list is brought out apart and joined, and what the join keeps.
- D-131, D-484, D-474: the count and its rules hold for extracted pieces.
- D-133, D-327: the bar, „Cel” and the warning in the words of extraction.
- D-302: the sentence of decision 6.
- D-121: the five moments of decision 7.
- D-451, D-456, D-457: the pickaxe is used from the main hand though no weapon, is not taken from the backpack by „Odłup”, „Rozłup” or „Naostrz”, and the whetstone is used from the backpack.
- D-469, D-472: the whetstone and the pickaxe among the kinds kept piece by piece, a tool without a shortening, a number that is fixed and not drawn, which the entry's rule that every number is drawn has to except.
- D-561, D-562: „Naostrz” for the pickaxe, stone before whetstone, and which branches of making act on neither or one of the two.
- D-495, D-496: the twenty-second character skill, its curve and the tiers of its branches; what grows by the making of the pickaxe and the whetstone.
- D-145, D-467: the wear of the pickaxe, and where the player reads it and the whetstone's.
- D-290, D-363, D-380: the group and place of the two actions, their prices, their order of reasons.
- D-466: the two maps in the list of the order.
- D-540: the pickaxe in the hand on the scene.
- D-720, D-622: at „Odłup” and „Rozłup” the character goes to the prop of the ore and works there with the pickaxe, as at a gathering; that prop has a place of its own, which the layouts keep clear.

Changed invariant: `trip-plan-progress` — an edit of the trip plan alone leaves the count of extracted pieces too.

Not changed: the glossary, D-22 (its list of kinds is open), D-548, D-775, D-448, D-952.

## Left to the maker

- Names of the properties, kinds and files; whether the two map rows stand in the file of the orders or in one of their own, as literal data in either case.
- The cut into slices and the order of work, within the order of tuning the task gives.
- All numbers within the task's rules of tuning, and whether „Zbocze — żleb II” is left out by the task's own rule.
- The place of „Odłup” and „Rozłup” within the group „Zbieranie”, and the words of the texts the task gives no words for, by the style of the game.
- How the two changes of the instrument show in its report.
- The drawings that stand in until the human chooses, the layouts, and each map's time of day and weather among the free pairs.
- Which other entries' lists of examples need the new names, found when the foundation is edited.
