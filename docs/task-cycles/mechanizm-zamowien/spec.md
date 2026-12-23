# Spec — Mechanizm zamówień: gra liczy sztuki zrobione na mapie i nie wpuszcza na nią wymienionych rzeczy

- Task: `docs/task-cycles/mechanizm-zamowien/task.md`
- Open choice: how the game's data, the map run and the saved game state hold „pieces made on the map” and the list of items that do not go in; how that mark lives through the copies the game makes and ends with the map run; where uncounted pieces are taken first; from what the card says that a character cannot make a thing; how the tests lay a map.

## Intent

A map can ask for pieces of an item made on it in this map run, and can list items that do not go in from the chest. No map of the game does either yet. The change is a mechanism that task 9 switches on by data alone: a map with neither field must run, read and save exactly as today, apart from the version of the save.

„Order” below is the glossary term „zamówienie” this task writes: a map whose solving condition asks for pieces of an item made on it in this map run.

## Goals and non-goals

Goals:

- What a finished „Wytwórz” makes on an order counts while the character has it, in the backpack or the gear; a piece brought in, repaired, sharpened or patched never becomes a counted one.
- One place decides what is made, one place counts, one place ends the count. The view, the end of a map run and the tests read these and hold no rule of their own.
- The list of items works wherever a trip plan enters a map: manual map run, „Restart”, earning loop, judging, and the line „Wejdzie: …”.
- The missing test of the judging of a craftsman without nature energy (task, *To do* 7).

Non-goals:

- No game map, rung, item, skill, branch or reference program changes; no order in the game's data.
- No measurement of orders by the balance instrument (task 9), no count of extracted material (task 12), no „Rzuć” (task 11), no enchantment on a piece (task 8).
- No new entry of the chronicle, no change of the tint of the scene or of the end-of-run window beyond the warning beside „Restart”.
- No refusal of entry to a character that cannot make the thing.

## Constraints

- The wording of the entries and of every sentence the player reads is the task's (*To do* and *Decisions in play*); this spec repeats a sentence only where a choice depends on it.
- D-04, `simulation-inputs`: every function of the simulation returns a new value and changes nothing passed to it.
- D-18, `content-identifiers`: which counted item can be asked for stands in `src/browser/sim/data/`; no other file names the cord, the hatchet, an archetype or a map.
- D-206, D-213, `save-version`, `saved-game-reader`: the load refuses a badly formed document and repairs nothing; the reader starts no map run.
- D-464: a rung changes numbers alone.
- D-425, `function-and-file-size`: `landing.ts`, `run.ts`, `saved-game.ts` and `data/maps.ts` are already long, so the new rules stand in a module of their own.
- The parallel task „czary” merges first and touches `saved-game.ts`, the save tests, `data/maps.ts`, `combat.ts` and `types.ts`. In these files this task adds fields and single calls and moves nothing. It needs no change in `combat.ts`.
- The version of the save is the one of `main` just before the merge plus one; it is 27 at the base commit.

## Decisions

### 1. The requirement in the map's data

`SolvingDef` gets an optional field `madeHere`, after `backpackItem`. It holds `items`, a non-empty list of `{ item, count }` with a whole count of at least 1 and each item once, and, exactly when the list holds two or more items, `kit: { name, many }` — the word of the kit in the bar and in the row of a list („komplet”) and its plural genitive for the warning of the card („ubrań z włókna”). The type tells the two forms apart, so one item with a kit, or several without one, does not compile. The order of the list is the order of the bars in „Cel”.

The type of `item` is a type of its own in the items' data: every kind kept piece by piece, and of the counted items the cord alone. Which items of that type are counted is read from the mark of keeping of the item's row, not from the name.

- Rejected: one field for each item, or a list of requirements that replaces `SolvingDef` — the first cannot name a kit, the second rewrites every map and every reader for a need the order does not have. A mark on `backpackItem` („made here”) — it counts the backpack alone, and a map could not ask for both. An optional kit checked by a test only — a wrong row would be found later than by the compiler. A mark `orderable` in each row of the items' data — a second place to keep for one exception; the type says it where the kinds kept piece by piece already have theirs.
- Cost if wrong: low. No map uses the field yet; a change of its shape touches the type, the composition of rungs and the readers named below.

### 2. A rung of an order

A row of a rung gives for `madeHere` only counts, each matched to an item of the opener by identifier. An item the row leaves out keeps the opener's count; the order and the kit come from the opener. A row that names an item the opener does not ask for, names one twice or gives `madeHere` where the opener has none is refused, as `solvingOf` refuses today a kind of condition the opener lacks. The row's type has no place for a kit.

The list of items that do not go in comes from the opener whole. The row's type forbids the field, as it forbids `suppresses`.

- Rejected: the row repeating the whole requirement — it could change the item or the kit, against D-464. A list of its own in a rung — the task gives the list to the map the rung grows from.
- Cost if wrong: low; one function and one type.

### 3. The list of items that do not go in

`MapDef` gets an optional field `keepsOut`, a non-empty list of item identifiers, each once; a map without a list has no field. Its order is the order in the sentence „Na tę mapę nie wniesiesz: …”. It says nothing of the solving condition, so a map that is no order can have it.

The take list is filtered where the working entries of the trip plan are read for an entry: in `sendTake`, before stock, cap and room are counted, and in the total `tripEntryCut` compares with the cap. `sendTake` already serves the manual start, „Restart”, the loop, the judging and „Wejdzie: …”, so no caller filters by itself. Gear is not in the take list and is not touched. „Wynieś” is not touched: the list is about entry.

- Rejected: a filter in each caller — five places, and one forgotten gives a judging that differs from the loop. A refusal in the trip plan's editor — the plan belongs to the program, which goes to many maps. A zero cap per item — a number where the need is yes or no.
- Cost if wrong: low.

### 4. The mark on a piece

`Piece` gets an optional key `madeHere` whose only value is `true`. It is present only on a piece that „Wytwórz” finished in this map run, of an item this map's condition asks for. On any other map, and for any other item, no piece ever has the key, so an existing run stays equal to today's in every value.

The mark lives by the copies the game already makes: `copyPiece` and the functions of wear, mending, sharpening, patching, strengthening and renewal copy a piece with all its keys, and „Załóż”, the refill of the hand and taking off move the piece itself. The combat result and its copy back into the run therefore keep it with no change of the combat. The maker adds no list of keys to any of these places; a test holds each of them (*Left to the maker*).

`samePiece` stays blind to the mark. It compares pieces outside a map run and the gear left by a run with the gear of the character, and in both the mark is not part of what the piece is. Its description says so.

- Rejected: a required boolean on every piece — every chest, every gear and every document grows by a key that means nothing there, and a chest could then claim a made piece. A list of indices or identities beside the pieces — each filter, wear and move would have to renumber it. A mark on every map — it would change the runs and saves of today's maps for no reader. The number of the map run on the piece instead of a mark — the reset at a change of the program would need a second number.
- Cost if wrong: medium. The key is in the saved shape, so another form costs one more raise of the version.

### 5. The count of a counted item

A map run, manual or in a loop, gets a required field `madeHereCounts`: for each counted item made here that still counts, its number, at least 1. A run starts with it empty, and an item whose number falls to 0 leaves it.

„Uncounted go first” is one rule: after an action has taken pieces, the number is the smaller of itself and the pieces of that item left in the backpack. The rule is applied once, where the end of an action lands (`finishUse`), so „Wyrzuć”, a recipe and every later action that takes the item obey it with nothing of their own. For „Wytwórz” the recipe's pieces go first, then the rule, then the made piece adds one, if the map asks for it. An action whose effect does not take hold still hands back the very value it got, as its caller expects today.

The number is lowered when the pieces go and not when the count is read. Read late, a character that made 2 cords, used both and received 2 others would show 2.

No action of combat takes the orderable counted item, which fits no slot. The description of the type of decision 1 says that a counted item that combat can take needs the same rule at the combat's result before it is added there.

- Rejected: a count of the cords brought in, lowered first — it has to grow with every other source of cords, and a source forgotten shows as a made one. A rule in each action — „Załataj” or a later action forgets it. Splitting the backpack into two counts — every reader of the backpack changes.
- Cost if wrong: medium, for the same reason as decision 4.

### 6. „Wyrzuć” of a piece

„Wyrzuć” takes the first piece of the kind without the mark, and where all are marked the first. With no marks this is today's order, so there is no question about the map. „Załóż”, the refill of a slot and „Wynieś” keep taking the first that came.

- Rejected: asking the map before choosing — the mark already says it.
- Cost if wrong: low.

### 7. One module for what is made here

A new module of the simulation, `src/browser/sim/made-here.ts`, holds the rules below. Its row goes into the table of `guidelines/coding-simulation-module.md`.

| It answers | From | Unit |
| --- | --- | --- |
| which items a map asks for | the map's definition | list of items, empty where the map is no order |
| how many pieces of an item count now | the run's character and the run's counts | pieces: marked ones in backpack and gear for a kind kept piece by piece, the kept number for a counted item |
| the run with nothing counted | the run | the same run, its pieces unmarked in backpack and gear, its counts empty |
| the counts after pieces went | the counts and the backpack | pieces, by the rule of decision 5 |
| a piece as it stands outside a map run | the piece | the piece without the mark |

The landing of an action learns the asked items from its caller, which has the map; it does not look a map up.

- Rejected: the rules spread over `pieces.ts`, `landing.ts`, `programs.ts` and `solving.ts` — a rule in four files, two of them near the threshold of size.
- Cost if wrong: low.

### 8. When the count ends

- A change of the copy that sets the streak to zero, the discard of changes included, and every switch to another program give the run with nothing counted. These are the two places in `programs.ts` where the streak falls today, under the same condition: a run that has ended keeps its count. A change of the trip plan alone, a save of the copy, cold and hunger leave it.
- A „Wytwórz” under way at the change counts when it finishes after the change: the reset takes what was made before it (D-136).
- A piece that leaves the run is unmarked in the two functions through which every piece of a run reaches the team, not in their callers:
  - `movedToChest`, which puts every deposited piece into the chest without the mark. All deposits go through it: a completion of a manual run and of a run of a loop, and `closedOutings`, which puts the whole backpack of an unfinished manual run and of every loop into the chest at a reset with „Mapy” and without „Postacie”, and the gear of a character the team no longer lists.
  - `teamAtRunEnd`, in both its copies of a piece: to the gear of the character and, for a slot changed meanwhile, to the chest.
- The ended run itself keeps its marks and counts, so the bar still reads as at the last minute.
- The result of the last combat kept in the run is history. Its copies of pieces may keep a mark after a reset; nothing counts from it.

Rejected: unmarking in the settlement of a completion — the reset of the maps ends a live run with no completion, and marked pieces would reach the chest, count on the next order and make the load refuse the save. Unmarking at the start of the next map run — until then the chest and the gear of the character would hold marks, and the load would have to accept them there. Cost if wrong: low.

### 9. The requirement as the game reads it

`solvingRequirements` gives one more kind of requirement, `madeHere`, always the last and one for the whole order. It carries its parts (`item`, `count`, `required`, in the data's order) and the kit or none, beside `count` and `required` in pieces:

- one item: `count` is the real number, also above `required`;
- a kit: `count` is the sum over the parts of the smaller of count and required, `required` the sum of the required.

It is met when every part is met. The map run ends as today, when every requirement is met in one game minute, read after the minute's action, combat and loot.

- Rejected: one requirement for each item — the header and the row of a list, which show one, would have to join them again. Counting in the view — the end of a map run and the bar could then differ.
- Cost if wrong: low.

### 10. The saved game state

- The version rises by one.
- The mark is read only on the pieces of a map run, manual and in a loop: its backpack, its gear and the same two of its last combat's result. There the key is absent or `true`; `false` and every other value refuse the document. On a piece of the chest or of a character's gear the key is a foreign one and refuses it.
- `madeHereCounts` is a required key of a map run. Its keys are counted items of the game's data, its values whole numbers from 1 up to the number of that item in the backpack of the same run. More than the backpack holds is a document at odds with itself and is refused as a shape the game does not admit (D-213). A key of a kind kept piece by piece is refused, as in the counts of blows.
- The load does not ask whether the map asks for the item: a map's data may change under a save, and such a document loads as it stands. A count or a mark the condition does not ask for is read by nobody.
- The reader of older and damaged documents passes over both. It already builds a piece from its own fields and starts no run, so it gains no code; both fields are named as passed over, for the manual run and for the loop, in the backpack, the gear and the counts. This answers the task's question: the run is not passed over whole, since its pieces are carried, so the two rows are needed.

- Rejected: the marked pieces saved as a list beside the pieces — two shapes for one thing, and an index out of range to check. The mark accepted on every piece — the load would admit a chest the game never makes and must never count. The counts omitted where empty — a missing key and an empty one would mean the same.
- Cost if wrong: one more raise of the version, which ends the runs of every player.

### 11. Whether a character can make a thing

A function of the Understanding's module says of an item, an archetype's predispositions and a map whether the character could ever make the item there: the pair of „Wytwórz” and the item is open to the predispositions without the skills the map suppresses. It is the reading of D-120 the game already uses for the repertoire, so the two cannot differ. It looks at no discovery, material or bought branch. An item whose making grows no skill is open to everyone.

The card gives the sentence where the function says no to any item of the order. The subject is the word of the archetype from its data with a capital letter. The thing is `plural.many` of the item, or `kit.many` for a kit, also where only one part is out of reach.

- Rejected: asking whether „Wytwórz” is in the repertoire — an action not yet discovered would then give the sentence. A list of makers in the data of the item — a second place for what the skills say.
- Cost if wrong: low.

### 12. The view

- **Header.** One bar for the order after the others, from the requirement: „Zrobione tutaj: {przedmiot}” with the item's name in small letters, or the kit's name. Share and colour of a met one are those of the pieces in the backpack. The bar over the end is the same bar.
- **„Cel”.** A bar at zero for each part, „Zrobione tutaj: {przedmiot}”, each with the item's icon as a mask in the colour of its text. Under the bars of the order the sentence „w tej samej minucie, …” stands once, without the row „{n} × … w plecaku”. Where a map also asks for pieces in the backpack, their row carries the sentence already, and it is not written twice.
- **„Odbiera”.** The section stands also for a map with a list alone. The line of the list stands after the caps and before the lines „gasi:”, in `warning`.
- **Warnings of an entry.** What the trip plan loses at an entry becomes a list of sentences in place of one or none: the clipped plan, then the list of items. The card, the header, the menu „⋯” and the end-of-run window draw them in that order, each as a line of its own. The second stands where a working entry of the take list names a listed item, whatever the chest holds. It names the whole list. In the card the sentence of decision 11 follows them.
- **Rule panel.** The bottom of the editing of a copy gets, beside the fact that it is a copy, whether the map of the run is an order, and picks one of the two sentences. A saved program still has none.
- **Row of a map in the lists.** One fact after the pieces in the backpack: „{n} × {Przedmiot} do zrobienia” with a capital letter, or „{komplet} do zrobienia”. The list of items is not in the row.

Item names in the sentence of the list are the items' names from the data, joined by „, ”.

- Rejected: one joined sentence for both warnings — it breaks badly on a phone, and the tests and D-188 name them apart. A bar of the kit in „Cel” — the task gives its parts there.
- Cost if wrong: low; text and layout only.

### 13. Maps in the tests

One helper for the tests replaces the definition of a named map of the game's data for the time of a callback, synchronous or not, and puts the old one back also when the callback throws. Tests that need a rung compose it with the function the game composes rungs with and lay the result the same way. The helper takes the changed fields from the test, so each test writes its own order. Existing tests with their own way stay as they are.

- Rejected: a parameter for the catalogue of maps through the simulation — a seam in the product for the tests alone, through dozens of functions. An order hidden in the game's data — the player's catalogue counts every map of the data. A copy of the replacement in every test file — a forgotten restore breaks a later test in the same file.
- Cost if wrong: low.

## Foundation entries

Wording from the task's *Decisions in play*, compared once more with the entry as it stands on the branch at the time of the change. Each decision's *Verification*, and *Meaning (pl)* where it says something else, follows its new sentences.

Changed decisions:

- D-131 — each edit, discard and switch that ends the streak ends the count of pieces made on the map; cold and hunger do not.
- D-133 — the header shows the order in one bar after the others.
- D-136 — work a condition asks for counts only where done on that map in that run; written whole from the definition, except the two pieces the task leaves to tasks 9 and 12, with this task's tests in *Verification*. Task 9 stays its author in the plan.
- D-179 — what the map's list keeps out does not go into the backpack.
- D-187 — a map can list items that do not go in, which take no place in the cap or the backpack, gear excepted; *Rationale* and *Rejected* corrected about the entry cap.
- D-188 — the clipped plan is counted without the listed items, and the sentence of the list stands in „Odbiera”, in the card and beside „Restart”.
- D-302 — on an order the rule panel names the count too.
- D-327 — „Cel” holds a bar for each item and the sentence once, „Odbiera” the list, and the card says when the character cannot make the thing.
- D-329 — the card holds the warnings of D-188 and D-327.
- D-439 — a judging's take list is cut by the list of items too.
- D-448 — work done on the map is a new rule of a solving condition, as combat is; this one clause only.
- D-469 — a map run on an order keeps, beside the count of a counted item, how many were made there.
- D-474 — „Wyrzuć” on an order takes a piece that does not count first.
- D-484 — the same for „Wyrzuć”, and for every action that takes a counted item.

Changed invariants: `trip-transfer` — the take list passes over the items the map keeps out; `trip-plan-progress` — a change of the trip plan alone leaves the count of made pieces too.

New glossary term: „zamówienie” — a map whose solving condition asks for pieces of an item made on it in this map run.

Guidelines: the row „Wiersz mapy w listach” of the styleguide gets the new fact; its points on „Cel”, on „Odbiera” and on the sentence of the rule panel, and the point on the warning beside „Restart”, are brought to the new text where they would otherwise be untrue; the table of simulation modules gets the new module.

No new decision is needed: what binds later tasks stands in the entries above, and the shape of the data and the save in the code. Where D-327 or D-329 passes 600 words, it is split with no change of meaning; the part split off takes the first free number from D-730.

D-464, D-455, D-376, D-206, D-213, D-120, D-175, D-316, D-135, D-341, D-368 stay as they are.

## Left to the maker

- Names inside the module and the helper, the split into functions and files, and the order of the slices. The names `madeHere`, `madeHereCounts` and `keepsOut` are the contract of the data and the save; change one only everywhere.
- Which existing test files take the new cases. The tests must show at least:
  - every criterion of the task on laid maps, for a kind kept piece by piece, for cords partly brought and partly made, and for a kit partly worn;
  - the mark living through each copy: a combat with and without a loss, wear, „Załóż” and taking off, repair, sharpening and patching; and none of these marking a piece brought in;
  - the mark gone from the chest and from the gear of the character after a completion and at each other end of a run with gear, while the ended run keeps it, and a next run starting at zero;
  - a reset with „Mapy” and without „Postacie” while an unfinished manual run and a loop on an order hold marked pieces in the backpack and the gear: no mark in the chest or on a character, the saved document of the state loading, and a next run on the order that takes those pieces starting at zero;
  - the count of cords after a recipe that takes cords, after „Wyrzuć”, and not growing when other cords come later;
  - each refusal of decision 10, the load of a marked and counted manual run and loop, and an older version ending both runs with the pieces going to the chest unmarked;
  - a run on a map that is no order holding no mark and an empty count;
  - the data: every map's order and list well formed, and each rung's equal to its opener's but for the counts;
  - the judging of a craftsman with „Energia natury poniżej”, whose result would differ if the character had nature energy.
- The full document of the current version with a marked piece and counted cords in the manual run and in the loop, and the document of the version that stops being current kept whole. The version's number and these documents are settled again after `main` with „czary” is merged in.
- The exact markup of two warnings in a row in the header and the menu, within the styleguide.
