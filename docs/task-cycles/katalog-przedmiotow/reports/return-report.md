# Report — return step of the task katalog-przedmiotow

## Status

**done**. One commit, `7cf6f1a02ad4a682fa7502c275886c791f1632dd`, on `task/katalog-przedmiotow`, on top of `9e4b3e1d`. Two files: `foundations/decisions.md` (+45 −48) and `tests/sim/catalog-loot-weapons.test.mjs` (+1 −1, one `decision:` line). No product code changed.

## What was compared

- The 36 decision entries the change writes or changes (`git diff 81bfa931..9e4b3e1d -- foundations/`), each read whole, against the product diff of `src/` and, where a *Verification* says that a test holds a part or that none does, against the tests.
- The 18 title facts of the new icons against the items' and resources' data, the credits, the icon files and `icon-credits`: 18 facts, 0 mismatches.
- Neighbouring entries found by a search of the binding sentences and *Verification* of the other decisions for the names and words the change's code adds, of the invariants by the same words, and the glossary and the part map read whole.
- The ten rows of *Settlements to record*.

## What no longer matched, and its correction

| Entry | What no longer matched | Correction |
|---|---|---|
| D-144 *Verification* | words of the cycle's steps („The tests of the slice that adds …”, N2); it also counted under `tests:` the comparisons of numbers that are D-478's, not a sentence of D-144 | rewritten as what the tests hold; the comparisons of numbers left to D-478 |
| D-145 *Verification* | „the slice that adds the spear and the knives” (N2); „the targets of „Napraw” … the club and not the stick”, while the spear is a target; „Odnów — Włócznia” stood in the pair but not in the list of the unheld parts; the data test of the mark of binding was named here, though it holds no sentence of D-145 | rewritten; the data test now holds a sentence of D-469 |
| D-318 *Verification* | „the stick, the only fuel, and the berry, the only food” is false (N1) | the unheld parts named: another fuel, another thing to light, another food, mushrooms and herbs as targets; the pair unchanged |
| D-340 *Verification* | held the path of a test file, which the template's `tests:` clause excludes; „so a change of either is left to review”; the pair's part „an entry for each piece of the loot” is held by the test of the three forms of the entry | path removed; the pair now covers only the unheld parts |
| D-310 *Verification* | the place of the backpack before the nature energy was given as unheld, while the case of `tests/sim/rule-signs.test.mjs` that this change added holds it with a target laid in the test | named under `tests:`; its part removed from the pair |
| D-454 *Verification* | „which no test lays”: tests of this change lay data with no item for the worn places (`tests/sim/unfitted-fixture.mjs`), none of them on the screen Postać | „which no test lays on the screen Postać” |
| D-469 | choice C16 (a data test refuses the mark of binding on a kind counted in pieces) binds after the merge and no entry stated it; the test quoted a sentence of D-469 that does not say it | a binding sentence in a paragraph of its own, its reason in *Rationale*, named under `tests:`; the test's `decision:` line now quotes it |

## Entries written or changed by this step

All are marked `the cycle's`. Binding sentences change in D-469 alone.

| Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| D-469 | row 4 until now; **the cycle's** with the added sentence | Clothing and shields are pieces, loot, food, fuel and poultices are counted, and the data mark for binding only a weapon kept piece by piece. | Odzież i tarcze są sztukami, łup, jedzenie, opał i okłady liczy się w sztukach, a znak wiązania dane dają tylko broni trzymanej sztuka po sztuce. |
| D-144 (*Verification*) | the cycle's | The tests hold the three new weapons as targets of „Uderz” and the shield's lowering of a blow; strikes and breaking of those weapons stay unheld. | Testy trzymają trzy nowe bronie jako cele „Uderz” i działanie tarczy; ciosy i pękanie tych broni pozostają bez testu. |
| D-145 (*Verification*) | the cycle's | The tests hold the spear as a target of repair and its marks; its repair threshold, its renewal, the wear of a knife and the binding's blows on the spear stay unheld. | Testy trzymają włócznię jako cel naprawy i jej znaki; próg naprawy, odnowienie, zużycie noża i ciosy z wiązania pozostają bez testu. |
| D-310 (*Verification*) | the cycle's | A test holds that the lack in the backpack is named before the lack of nature energy; the place of combat in the order stays unheld. | Test trzyma, że brak w plecaku stoi przed brakiem energii natury; miejsce walki w kolejności pozostaje bez testu. |
| D-318 (*Verification*) | the cycle's | The tests hold the mage's places for the stick and the berry; the other fuels, foods, things to light, mushrooms and herbs stay unheld. | Testy trzymają miejsca maga dla patyka i jagody; inny opał, jedzenie, rzeczy do zapalenia, grzyby i zioła pozostają bez testu. |
| D-340 (*Verification*) | the cycle's | The tests hold the entry of the loot; that the encounter's paragraph names no loot and that names are in lower case stay unheld. | Testy trzymają wpis łupu; to, że akapit starcia łupu nie wymienia i że nazwy są małą literą, pozostaje bez testu. |
| D-454 (*Verification*) | the cycle's | A slot that nothing fits is laid by no test of the screen Postać. | Miejsca, do którego nic nie pasuje, nie układa żaden test ekranu Postać. |

**Entries the foundation-step reports do not list**, since slices changed their *Verification* alone (binding sentences and prose as on the base); all `the cycle's`:

| Entry | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|
| D-293 (*Verification*) | A test holds that „Zjedz” shows the time at each food of its target and none at its cell. | Test trzyma, że „Zjedz” pokazuje czas przy każdym jedzeniu w wyborze celu, a nie w komórce czynności. |
| D-333 (*Verification*) | The minutes without fire on a map's card are counted for a body with nothing worn. | Minuty bez ognia na karcie mapy liczone są dla ciała bez odzieży. |
| D-337 (*Verification*) | The minutes under temperature are counted in the clothing worn. | Minuty pod temperaturą liczone są w noszonej odzieży. |
| D-450 (*Verification*) | The explanation of temperature gives the fall in the clothing worn. | Objaśnienie temperatury podaje spadek w noszonej odzieży. |

D-454 is the fifth such entry, in the first table.

### D-469, added text, word for word

> The data mark for binding (D-379) only a weapon kept piece by piece.

*Rationale*, added: „A weapon the data mark for binding is kept piece by piece, since „Mocne wiązanie” adds its blows to a piece at its making (D-473), so a weapon counted in pieces would carry the mark and get nothing from the branch.” *Verification*, added under `tests:`: „no row of the data carrying the mark of binding but that of a weapon kept piece by piece”. *Rejected* unchanged.

The passage of the accepted task that carries it (point 13): „broń liczona w sztukach, którą dane znaczą do wiązania, nie dostaje nic z „Mocnego wiązania” […], a żaden test danych nie zabrania takiej pary — dziś znak niesie tylko tłuk, trzymany egzemplarzami; gdy katalog doda broń wiązaną, cykl rozstrzyga, czy liczy się ją egzemplarzami, czy test danych zabrania pary”.

### Pairs of examples added or changed, word for word

D-340 (new wording):

- complies: the paragraph of an encounter with a beaten wolf giving its turns and its result and naming neither the skin nor the fang; a thing of the loot whose data begin its name with a capital letter written in lower case in the list of the entry
- violates: the loot named in the paragraph of the encounter; a name in a list of the loot written with the capital letter its data give it

D-310 (cut to the unheld part):

- complies: „Uderz — Patyk” outside combat with no stick reading „tylko w walce”; „Zbierz — Mech” on a tile with no moss in the minutes of an attack reading „trwa walka”
- violates: „brakuje 1 × patyk” beside „Uderz — Patyk” outside combat; „tu nie leży mech” beside „Zbierz — Mech” in the minutes of an attack

The pairs of D-144, D-145, D-318 and D-454 are unchanged.

## Settlements and their places

| Row | Place | Written by |
|---|---|---|
| 1 loot of a beaten attack | decision D-480 (and D-340) | foundation step |
| 2 worn clothing slows cooling | decision D-58 | foundation step |
| 3 shield lowers a blow | decision D-144 | foundation step |
| 4 clothing and shields are pieces | decision D-469 | foundation step |
| 5 existing trees grow | decision D-479 | foundation step |
| 6 wear of clothing and the shield | decision D-481 | foundation step |
| 7 translation of former actions | decision D-401 | foundation step |
| 8 wear seen on the screen Postać alone | `guidelines/styleguide-browser-view.md`, the rule of the screen Postać | slice 24 |
| 9 „Szybki posiłek” and „Szybka ręka” on every target | decision D-379 | foundation step |
| 10 check of the previous save's programs | decision D-443 *Verification* | foundation step and slices |

No row was missed. The task carries no projected entry of its own.

## Choices that bind after the merge

- Written by this step: **C16** into D-469.
- Already in the log: C3 (D-380), C2 (D-363, D-293), C6 (D-121), C7 (D-128), C8 (D-480), C9 (D-340), C11 (D-58, D-481), C12 (D-144, D-481), C15 (D-479), the mage's places of C18 (D-318), C19 (D-478), Q-3 (D-478), Q-28 (D-379).
- Placed outside the log by the template's questions: C13 and C14 in the styleguide; C5, C10 (names and order of the drawn numbers), the resource order of C18, C20, Q-7 (icons), Q-27 (insulation within 0 to 100: data case, load and comment at the value) and Q-33 (cap of 70) in the product's data and code with their tests; C21 in code and the simulation guideline's table.
- No entry: C1 beyond what D-121, D-63 and D-401 say; C4, C17 (the styleguide already says it), C22 and the other Q rows, which end with the work; Q-42 and Q-43 (the share of Zbocze solved is no requirement by D-449; its tuning is a question of the project plan).

## Sources, glossary, part map

- **Environment facts:** none added. The sources outside the product that the change rests on are the game-icons pages, written by the foundation step.
- **Glossary:** no entry. „loot” stands for what a completion brings out of a map (D-187, D-189, D-245) and for what a beaten attack leaves (D-340, D-480). A reader of the field of games gives the word both meanings, so WAY-95 gives it no entry, and the rule on renaming a second meaning, which turns on a meaning such a reader would not give, does not apply. A human may judge otherwise at the merge.
- **Part map:** no change. The new files lie under paths the parts `simulation` and `browser-view` already claim, and no dependency between parts is new.
- **Invariants:** none written or changed.

## Checks

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, after the last edit (the content of `7cf6f1a0`) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npx prettier --check tests/sim/catalog-loot-weapons.test.mjs` | 0 | in format |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (builds, then runs) | 0 | 10 pass |
| `node scripts/test-node-file.mjs`, one file at a time: `tests/sim/rule-signs`, `tests/sim/shield`, `tests/sim/actions`, `tests/view/chronicle-loot`, `tests/view/scene-picture`, `tests/view/character-gear` (`.test.mjs`) | 0 each | 41, 11, 35, 9, 79, 12 pass |
| a one-time script comparing the 18 title facts with the data, the credits, the icon files and `icon-credits` | 0 | 0 mismatches |

Not run: `npm test` with no file (the limit of the cycle); the other test files; ESLint and the type check (the one changed line of code is a comment). No test was written, so none was run failing first.

## Walk

The step alters no behaviour a user sees: it writes the foundation and one comment line of a test.

## Own-work check

Requirement most likely missed: a *Verification* of a changed entry still naming a step of the cycle, a test file or the former state of the data. Check: a search of the changed entries for „slice”, „cycle”, `tests/` and `.mjs` before the edits (hits in D-144, D-145 and D-340; the two hits of „cycle” are prose about the game and a rejected way), and after them a search of the tracked files, without `.the-way`, for „slice that adds”, „the only fuel”, „which no test lays” and `chronicle-loot`: no hit in the foundation of the first two or the last, and „which no test lays” only in its narrowed form in D-454.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C16 written as a sentence of D-469, which the data test already quoted | no entry, the test and D-473 alone — the rule would stand in no decision and the test would quote a sentence that does not say it; a sentence of D-473, which answers when a branch acts, not which items are pieces | a sentence, a line of *Rationale* and a test's comment to withdraw |
| D-469 *Rejected* left as it was | adding the way not chosen: an entry of the cycle takes no way of the writer's own | one clause |
| D-71 (order of a game minute) left | adding the wear of clothing and the loot to it: nothing in it is false, and D-480 and D-481 say where each falls | a reader of D-71 alone does not learn of either |
| D-448 *Verification* example „Las — wataha … differing from it by its numbers alone” left, though Las — wataha now holds two resources its opener lacks | rewording the example: D-464 *Rationale* counts a map that brings resources its opener lacks as differing by numbers alone | an example read as untrue |
| No glossary entry for „loot” | an entry or a renaming | one word to rename later |

## Other places that state what changed

- Searched the tracked files, without `.the-way` and the cycle records, for „mark of binding”, „znak wiązania”, `binding: true`, „slice that adds”, „the only fuel”, „which no test lays”, `chronicle-loot` and „nothing fits (”.
- Found right: the comments on the mark of binding in `src/browser/sim/data/items.ts`, `data/skills.ts` and `sim/skills.ts`; the laid rows of `tests/sim/skills.test.mjs` and `pieces.test.mjs`, which mark items that are no weapon on data made for the case, as D-379 *Verification* gives.
- Named, not changed (a test's comment, outside what this step may change): `tests/view/character-gear.test.mjs:163`, „a slot that nothing fits (the second hand, the head, the torso, the legs) standing only once an item for it exists” — the data now give each of those places an item.

## Problems observed

- `tests/sim/catalog-loot-weapons.test.mjs:172-174`: the last three lines of the case of the mark of binding build `{ ...ITEMS.wolfHide, binding: true }` and assert its own two fields; they can fail on no rule of the product.
- `tests/sim/shield.test.mjs:104`: the case is named „the dodge of 7 from a rank of „Zwinny odskok” …” and lays two ranks.

## Reaches beyond the dispatch

- Decisions beyond the changed ones, found by the search: D-27, D-64, D-71, D-120, D-143 (its first paragraph), D-146, D-147, D-192, D-195, D-206, D-289, D-291, D-309, D-311, D-313, D-338 to D-345, D-348, D-382, D-383, D-388, D-398, D-444, D-448, D-449, D-461, D-464, D-466, D-467, D-470, D-472 to D-476 (several by their binding sentences, some with *Verification*, alone); further hits of the search, D-187, D-189 and D-245 among them, by the passage found alone; of the-way WAY-11, WAY-36, WAY-95, WAY-97.
- Of the pinned the-way: the decisions `SKILL.md` with `read.md` and `decide_entry.md`, `way_of_working.md`, `rules.md`, the decisions template, the glossary `SKILL.md` and template.
- Tests, to see what they hold: passages of `rule-signs`, `shield`, `combat`, `actions`, `catalog-food-fire`, `catalog-loot-weapons`, `eating-time`, `loot`, `discovery`, `data`, `gear-state`, `catalog-wearables`, `pressure`, `skills`, `pieces`, `unfitted-fixture`, `character-gear`, `gear-editor`, `item-verb-panel`, `program-editor`, and the names of the cases of further files.
- Product code beyond the diff: passages of `understanding.ts`, `maps.ts` and `scene-picture.ts`.
- Two rules files of the author, delivered by a hook of this computer before a script and before the commit (scripts, git).

## Working copies

`.runs/return/` held extracts of the decision log, search scripts and check output. No worktree or clone was made. The directory was removed; no remainder. The report needs none of its files.

## Unread material

- `guidelines/testing.md`: lines 1 to 155 and the list of its headings, with a search for `decision:`; the rest not read.
- `guidelines/styleguide-browser-view.md`: searched only, for the places of row 8 and of C14.
- The decisions template: lines 1 to 320; the rest, on origin and recovered decisions, not read.
- `foundations/environment_facts.md` and `invariants.md`: the new facts compared by the script and read through the foundation reports; the invariants searched by words, not read whole.
- `plan.md`: its head, *Foundation entries*, *Coverage* and *Choices*, as the handoff names.
- The index script of the decisions was not run; the neighbours were selected by searches of the log.

## Searches not found or unclear

- D-289 names „Wytwórz” and „Opatrz” alone among the verbs greyed with no known target, and none of the later verbs with a target; nothing in it is false, and it was left.
