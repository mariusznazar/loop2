# Report — foundation entries of the task katalog-przedmiotow

## Status

**done with concerns**. Rows 1 to 18 are written and committed, and the foundation check passes on the head `92f95282` with 0 errors. Three things need the orchestrator:

1. **Row 1, one icon replaced.** `delapouite/wool` (bear's fur in Choice C5) shows a ball of yarn with knitting needles, not a fur. No fact is written for it. Proposed replacement from the same commit: **`lorc/paw`** ("Paw icon", Lorc, CC BY 3.0). Its fact `game-icons-paw-title` is written and named in `icon-credits`, alone in commit `fab5cbdb`. The file name of `bearFur` in Choice C5 and in Slices 13, 16 and 20 is the orchestrator's to change. Weak point of `lorc/paw`: it shows a clawed, furred paw, not a loose pelt. The other way is `delapouite/fox-tail` ("Fox tail icon", Delapouite; archived copy https://web.archive.org/web/20250418030439/https://game-icons.net/1x1/delapouite/fox-tail.html), which shows bushy fur, but of a fox, and the game has a fox that leaves no loot; no fact is written for it. By name, the only loose pelt found at that commit is `delapouite/animal-hide`, which C5 gives the wolf's skin. Pictures: a contact sheet of the planned icons, kept in the working record alone, a first sheet of icon candidates, kept in the working record alone, a second sheet of icon candidates, kept in the working record alone.
2. **`lucasms/shirt` will be refused by the test of `icon-credits`.** `tests/invariants/test_icon_credits.py` asks the credit's text to hold the name of the author folder of the icon's page. The folder is `lucasms`, the author the page and the licence file give is "Lucas". Probe: `python -B .runs/task-cycles/katalog-przedmiotow/reports/foundation-probe-lucas.py` from the worktree root, exit 0, printed `shirt.svg: the credit does not name the author of ['lucasms']`. From reading the code, not probed: once `AUTHORS` names "Lucas" for `shirt.svg`, the comparison `(AUTHORS[name].lower(), stem) not in pages_in(credit)` refuses it too. Recommendation: the slice that adds the icon lets the test read the author's folder apart from the author's name (a change of an invariant test, named in the request). Other way: replace the shirt icon by one whose folder is its author's name; I did not search for one.
3. **Changes outside the rows**, made because they stand in the files I wrote the rows in (method, section 1): D-23, D-183, D-193, D-387, D-459, D-471 and the fact `game-icons-licence` (see the entries below and *Choices*).

## Commits

| Commit | What |
|---|---|
| `b9c2e3c5` | the facts of 17 icons of C5, their names in *Rests on* of `icon-credits`, Lucas in `game-icons-licence` |
| `fab5cbdb` | the fact of the proposed replacement `lorc/paw` and its name in `icon-credits` |
| `393d5387` | the changed decisions, D-478 to D-481, and the quotation lines of the tests |
| `e7bc4dcc` | D-459 *Verification* |
| `92f95282` | D-183, a line of D-480's *Rationale*, and the quotation line of its test |

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 635 | 364 |
| `foundations/environment_facts.md` | 111 | 3 |
| `foundations/invariants.md` | 1 | 1 |
| 32 test files under `tests/sim/` and `tests/view/`, only lines `// decision:` | 102 | 102 |

The test files: `tests/sim/` — action-targets, actions, body, campfire, combat, craft-and-tend, data, discovery, encounters, gear-combat-wear, gear-combat, gear-state, gear-wear, piece-wear, pieces-transfer, pieces, pressure, previous-programs, rule-signs, saved-game-pieces, saved-game, sense-renew, skills, tending, weapon-wear-runs, weapon-wear; `tests/view/` — pressure-pick, program-editor, repair-pick, scene-otulina, spell-trees, spells-pick (each `.test.mjs`).

Invariant tests altered, by their quotation lines alone, for the request to name (WAY-03): `body` (nature-energy-range), `combat` (program-rule-pick), `discovery` (first-exploration-discovery), `encounters` (action-in-progress, minute-span-split), `previous-programs` (previous-save-programs-reader, save-version), `saved-game-pieces` (save-version), `saved-game` (save-version, solved-map-manual-run), `skills` (action-duration-minimum), `weapon-wear-runs` (catch-up-state), `weapon-wear` (save-version).

## Entries

"row N" is row N of the task's *Settlements to record*; the plan row stands in brackets. New decisions and their sections, for the request to name: D-478 in a **new section "Catalog of items"** (sentence: "What the items for food, fire, healing, fighting and wearing give over what their roles have without them."), D-479 in "Character skills and nature energy", D-480 in "Combat", D-481 in "Gear of a character".

| Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| 18 facts `game-icons-{berries-bowl, mushrooms, log, primitive-torch, herbs-bundle, arm-bandage, animal-hide, saber-tooth, paw, plain-dagger, stone-spear, bone-knife, winter-hat, shirt, leather-vest, fur-shirt, trousers, tribal-shield}-title` (plan 1) | the cycle's | Each icon's page names the icon by the heading quoted. | Strona każdej ikony nazywa ją cytowanym nagłówkiem. |
| `game-icons-licence` (changed) | the cycle's | The icon repository provides Lucas's icons under CC BY 3.0 too. | Repozytorium ikon udostępnia na CC BY 3.0 także ikony autora Lucas. |
| `icon-credits` (*Rests on*) (plan 1) | the cycle's | The credit invariant rests on the 18 new title facts as well. | Niezmiennik podziękowań opiera się także na 18 nowych faktach o tytułach. |
| D-23 | the cycle's | The simulation chooses which stick of the backpack burns, while the kind of fuel is the target the program names. | Symulacja wybiera, który patyk z plecaka spłonie, a rodzaj opału jest celem nazwanym w programie. |
| D-58 (plan 16) | the cycle's (row 2 plus the sum of percents, the cap and the formula of C11) | Worn clothing slows cooling: whole percents add up to a cap. | Noszona odzież spowalnia wychładzanie: całe procenty sumują się do limitu. |
| D-63 (plan 5) | the cycle's | Płomyk lights a campfire and every thing to light, for that piece and nature energy. | Płomyk zapala ognisko i każdą rzecz do zapalenia za tę sztukę i energię natury. |
| D-72 (plan 5) | the cycle's | Every thing to light is lit on a revealed tile alone. | Każdą rzecz do zapalenia zapala się tylko na odkrytym kafelku. |
| D-121 (plan 5, 11) | the cycle's | The rewritten actions are named „Zapal”, „Zasil”, „Zjedz”, and each new item has the event that reveals it. | Przepisane czynności nazywają się „Zapal”, „Zasil”, „Zjedz”, a każdy nowy przedmiot ma zdarzenie, które go odsłania. |
| D-128 (plan 5, 11) | the cycle's | The first beaten attack of a creature is a kind of revealing event, whether or not the loot fitted. | Pierwsza pobita napaść stworzenia jest rodzajem zdarzenia odsłaniającego, także gdy łup się nie zmieścił. |
| D-144 (plan 12, 18) | the cycle's (row 3 and more) | The knives and the spear are weapons of „Uderz”, and a shield lowers each blow by a fixed number after the dodge. | Noże i włócznia są bronią „Uderz”, a tarcza zmniejsza każdy cios o stałą liczbę po uniku. |
| D-145 (plan 7, 12) | the cycle's | Every weapon wears by strikes; the spear is repaired and renewed as the club, the knives are not. | Każda broń zużywa się ciosami; włócznię naprawia się i odnawia jak tłuk, noży nie. |
| D-175, D-177 (plan 7) | the cycle's | *Verification* names the lighting with a target as the game writes it. | *Verification* nazywa zapalanie z celem tak, jak pisze je gra. |
| D-183 | the cycle's | Loot of a beaten attack is among the carried items lost with a stopped map run. | Łup z pobitej napaści należy do niesionych przedmiotów, które przepadają z przerwanym przejściem. |
| D-193 | the cycle's | Eating any food has its effect when the food is eaten. | Jedzenie każdej żywności ma skutek, gdy zostaje zjedzona. |
| D-290 (plan 8) | the cycle's | „Zapal” and „Zasil” stand in Ogień, „Zjedz” first in Żywność i walka. | „Zapal” i „Zasil” stoją w grupie Ogień, „Zjedz” jako pierwsze w Żywność i walka. |
| D-310 (plan 2) | the cycle's | The examples of reasons use „brakuje 1 × jagoda” in place of „brak opału: patyk”. | Przykłady powodów mają „brakuje 1 × jagoda” zamiast „brak opału: patyk”. |
| D-318 (plan 8) | the cycle's | The mage goes to the campfire to feed any fuel and stays put when lighting or eating a thing or gathering mushrooms or herbs. | Mag idzie do ogniska zasilać każdym opałem, a przy zapalaniu, jedzeniu i zbieraniu grzybów lub ziół zostaje na miejscu. |
| D-340 (plan 7, 14) | the cycle's | The loot has its own chronicle entry in three forms, and the encounter's paragraph names none. | Łup ma własny wpis kroniki w trzech postaciach, a akapit starcia go nie wymienia. |
| D-363 (plan 2) | the cycle's | „Zjedz”, „Zasil” and „Zapal” show their price at each target. | „Zjedz”, „Zasil” i „Zapal” pokazują cenę przy każdym celu. |
| D-379 (plan 6) | the cycle's (row 9 and more) | „Szybki posiłek” and „Szybka ręka” act on every target and „Mocniejszy zwój” on every item that heals. | „Szybki posiłek” i „Szybka ręka” działają na każdy cel, a „Mocniejszy zwój” na każdy przedmiot leczący. |
| D-380 (plan 2) | the cycle's | The refusals of the three actions are the reason of state first, then „brakuje 1 × {rzecz}”. | Odmowy trzech czynności to najpierw powód stanu, potem „brakuje 1 × {rzecz}”. |
| D-387 | the cycle's | The cooling number is that of a body with no clothing, and the feeding and eating numbers are those of the stick and the berry. | Liczba wychładzania dotyczy ciała bez odzieży, a liczby zasilania i jedzenia patyka i jagody. |
| D-401 (plan 3) | row 7 | The reader translates the three former actions with the same item as target. | Czytnik przekłada trzy dawne czynności z tym samym przedmiotem jako celem. |
| D-443 (*Verification*) (plan 4) | row 10 | A previous save's program with one of the three former actions is read translated. | Program z poprzedniego zapisu z jedną z trzech dawnych czynności jest wczytany z przekładem. |
| D-455 (plan 7) | the cycle's | The gear is taken from by none of „Zasil”, „Zapal”, „Zjedz” and the others. | Z wyposażenia nie bierze żadna z czynności „Zasil”, „Zapal”, „Zjedz” i pozostałych. |
| D-456 (plan 12) | the cycle's | Each new item has its slot or none. | Każdy nowy przedmiot ma swoje miejsce wyposażenia albo żadnego. |
| D-459 (*Verification*) | the cycle's | The places that clothing and a shield fit become targets of „Puste”. | Miejsca, do których pasują odzież i tarcza, stają się celami „Puste”. |
| D-469 (plan 15) | row 4 | Clothing and shields are pieces; loot, food, fuel and poultices are counted. | Odzież i tarcze są sztukami; łup, jedzenie, opał i okłady liczy się w sztukach. |
| D-471 | the cycle's | The wear of a piece is blows or minutes. | Zużycie sztuki to ciosy albo minuty. |
| D-478 (new, plan 9) | the cycle's | Each item of the catalog gives a named gain over what its role had without it; other numbers are free. | Każdy przedmiot katalogu daje nazwany zysk wobec tego, co było w tej roli bez niego; pozostałe liczby są wolne. |
| D-479 (new, plan 10) | the cycle's (row 5 plus the second sentence on skills grown whatever the target) | Making and using an item grows the existing skill of its kind; no new tree. | Wytwarzanie i używanie przedmiotu rozwija istniejące drzewo jego rodzaju; bez nowego drzewa. |
| D-480 (new, plan 13) | the cycle's (row 1 plus the order of the creature's row) | A beaten attack leaves fixed loot into the backpack by itself; what does not fit is lost and the chronicle says so. | Pobita napaść sama zostawia stały łup w plecaku; to, co się nie mieści, przepada, a kronika to mówi. |
| D-481 (new, plan 17) | the cycle's (row 6 plus the minutes outside combat on every map, the shield's blows above 0, the piece's limit, and no event or entry at a break) | Clothing wears by minutes and a shield by blows taken; each breaks silently at its piece's limit. | Odzież zużywa się minutami, tarcza przyjętymi ciosami; każda pęka po cichu na granicy swojej sztuki. |

Plan rows 6 and 7 name D-192 among the decisions to rename: no change was made, since its *Verification* already reads „Zjedz”, the name the game writes for the verb after the change.

## Passages that give the outcome of the changes outside the rows (WAY-25)

- D-23 (its example „which fuel goes into a campfire” collided with a fuel as the program's target), task point 5: „Trzy dawne czynności — „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” — stają się czasownikami z celem, którego cele wynikają z właściwości przedmiotów w danych gry (D-443): jedzenia, opału i rzeczy do zapalenia”.
- D-387, task *Decisions in play*: „liczby patyka, jagody i chłodzenia bez odzieży zostają wymaganiem gry.”; point 1: „grzyby — zbierane, sycą mniej, je się je krócej”.
- D-193, point 1 as above and point 10: „jedzenie „Jedzenie””.
- D-471, point 7: „Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie”.
- D-183, point 8: „Pobita napaść zostawia łup, który przychodzi sam, przy pobiciu, bez nowej czynności (pytanie Q1), i trafia do plecaka”.
- D-459, point 7: „Odzież i tarcza pasują do swoich miejsc wyposażenia”.

## Added pairs of examples, word for word

Each is held in *Verification* until a test of a slice holds its part; the return step removes what a test then holds. Pairs that only had an action renamed (D-23, D-175, D-310) are not listed.

- D-58
  - complies: on a map that cools the body, a character in a cap whose piece insulates by 10 and leggings whose piece insulates by 15 cooling by three quarters of what it cools with nothing worn; worn pieces whose percents add up past the cap taking away the cap and no more
  - violates: each worn piece taking its percent from what the piece before it left; a piece of clothing carried in the backpack slowing the cooling
- D-63
  - complies: „Zapal — Pochodnia” of a mage taking the torch and 10 nature energy together as it finishes
  - violates: a torch lit for no nature energy; a thing to light of the data that „Zapal” does not take as its target
- D-72
  - complies: „Zapal — Pochodnia” passed over on the entrance not yet revealed and carried out once „Eksploruj” has revealed it
  - violates: a torch lit on a tile not yet revealed
- D-121
  - complies: the first gathered fibre bringing the rope, the torch and the three fibre garments in its game minute; a wolf beaten by a character with a full backpack bringing the skin, the fang, the fang knife, the leather tunic and the shield
  - violates: the stone knife brought by the first knife made; the fur tunic brought by the first attack of the bear, before it is beaten
- D-128
  - complies: the wolf's skin revealed by `{ kind: "beaten"; creature: "wolf" }` standing in its row of the data, and brought by a wolf beaten by a character whose backpack is full
  - violates: the skin revealed only by a piece of it taken into the backpack
- D-144
  - complies: „Uderz — Włócznia” dealing the damage of the spear piece in the main hand; a bite of 7 taken with a shield of reduction 3 dealing 4, and after a dodge that takes 5 dealing none
  - violates: a shield in the backpack lowering a blow; a blow lowered by a shield below zero; damage a shield takes away growing „Unik przed ciosem”
- D-145
  - complies: „Napraw — Włócznia” refused at a spear that has lost 9 blows and giving back 10 blows to one that has lost 10; „Odnów — Włócznia” renewing the spear of the main hand; a stone knife losing one blow with each of its strikes
  - violates: a mark of repair on a knife; „Napraw — Włócznia” waiting for another number of lost blows than „Napraw — Tłuk”
- D-177
  - complies: „Zapal — Pochodnia” passed over with 5 nature energy and carried out with 10
  - violates: a torch lit with 5 nature energy
- D-193
  - complies: a mushroom eaten at full satiety adding one practice to „Jedzenie”
  - violates: a dried berry eaten adding no practice
- D-290
  - complies: „Zjedz” one cell, the first of „Żywność i walka”, whose pick of its target holds every food of the data; the pick of the target of „Uderz” holding „Patyk”, „Tłuk”, „Kamienny nóż”, „Włócznia” and „Nóż z kła”
  - violates: a cell „Zjedz — Grzyb” in the pick of actions; the spear missing among the targets of „Uderz” in the pick
- D-318
  - complies: „Zasil — Szczapa” taking the mage to the place of the campfire; „Zbierz — Grzyb” leaving it where it stands
  - violates: „Zapal — Pochodnia” taking the mage to the campfire; a mage walking to a place of its own for „Zbierz — Zioło”
- D-340
  - complies: a wolf beaten by a character with room in the backpack giving „Bierze łup: skóra wilka, kieł wilka” after the paragraph of the encounter, and with room for one piece „Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka”
  - violates: an entry for each piece of the loot; the loot named in the paragraph of the encounter
- D-363
  - complies: „Zjedz”, „Zasil” and „Zapal” showing no price at their cells of the pick of actions, and „Zapal — Patyk (1 patyk, 10 energii natury)” as the action chosen in the panel with the stick
  - violates: the cell of „Zasil” in the pick of actions naming the first fuel of the data; „Zjedz — Grzyb” priced at one berry
- D-379
  - complies: „Mocne wiązanie” giving the spear 5 blows more for each rank, as it gives the club, and the knives none; „Sprawne ręce” making the stone knife, the spear, the fang knife, each garment and the shield 2 minutes sooner for each rank; „Szybki posiłek” shortening „Zjedz — Grzyb”, „Szybka ręka” shortening „Zapal — Pochodnia” and „Mocniejszy zwój” raising what the poultice gives back
  - violates: „Szybki posiłek” shortening „Zjedz — Jagoda” alone; „Mocne wiązanie” giving a knife blows more
- D-380
  - complies: „Zasil — Szczapa” at a burning campfire with no firewood in the backpack reading „brakuje 1 × szczapa”
  - violates: „brakuje 1 × szczapa” beside „Zasil — Szczapa” where no campfire burns; „brak opału: szczapa”
- D-401
  - complies: a program of a document of any version up to 15 holding „Zjedz — jagoda”, „Zasil — ognisko” or „Zapal — patyk” appended with „Zjedz — Jagoda”, „Zasil — Patyk” or „Zapal — Patyk” and with exactly its content otherwise
  - violates: a program of a document of version 16 holding one of these three former actions appended with it translated
- D-443
  - complies: a program of a previous save holding „Zjedz — jagoda”, „Zasil — ognisko” or „Zapal — patyk” read and appended with that action translated into „Zjedz — Jagoda”, „Zasil — Patyk” or „Zapal — Patyk”, the verb with that item as its target
  - violates: such a program skipped and named; „Zjedz — jagoda” kept as a kind of action of its own
- D-456
  - complies: „Załóż — Kaftan z futra” putting the tunic on „Tułów” and „Załóż — Okład z ziół” the poultice into a pocket
  - violates: a torch or a mushroom put on a slot of the gear
- D-459
  - complies: „Puste — Głowa”, „Puste — Tułów”, „Puste — Nogi” and „Puste — Druga ręka” offered once the data hold an item that fits each
  - violates: a list of the targets of „Puste” kept in the code at the main hand and the pocket
- D-469
  - complies: the club, the stone knife, the spear and the fang knife each kept piece by piece with its damage and its blows, each piece of clothing with its insulation and its minutes and the shield with its reduction and its blows, while the skin, the fang, the fur, the foods, the firewood, the torch, the herb and the poultice are counted
  - violates: a cap counted in pieces; a shield whose piece carries a damage or a number of minutes
- D-471
  - complies: the minutes a cap has been worn standing at that cap in the head, the backpack and the chest
  - violates: a count of minutes of wear that a character keeps for a kind of clothing
- D-478
  - complies: a mushroom eaten in 3 game minutes where the berry takes 5; a poultice that heals 40 where the bandage heals 25; a spear whose data give it more damage than the club's data give the club
  - violates: a dried berry that gives as much satiety as a berry does for its one place in the backpack; a fur tunic that slows the cooling no more than the leather one; a stone knife whose data give it no more blows than the club's
- D-479
  - complies: the making of dried berries growing „Jedzenie”, of the firewood and of the torch „Wytwarzanie ogniska”, of the poultice and „Opatrz” with it „Opatrywanie małych ran”, and the making of the two knives and the spear, of each garment and of the shield and the repair of the spear „Wytwarzanie prostych narzędzi”; a lighting of the torch growing „Rzucanie czaru Płomyk” and a gathering of mushrooms or herbs „Zbieranie małych przedmiotów”
  - violates: a character skill of sewing for the clothing; a making of the poultice that grows no character skill
- D-480
  - complies: a wolf beaten by a character with 14 pieces in a backpack of 15 putting the skin into the backpack and losing the fang, the chronicle naming both; the loot of the wolf and of the bear standing in their rows of the data
  - violates: loot taken by an action of the character; loot sent straight to the chest; loot left on the tile until the backpack has room; a creature that is not beaten leaving loot
- D-481
  - complies: a cap worn through 60 game minutes outside combat and the 5 minutes of an encounter having borne 60 minutes of wear, on a map that does not cool the body too; a shield bearing no wear from a blow a dodge brought to 0; a cap with one minute left breaking in that minute, the head empty and no entry of it
  - violates: clothing wearing between map runs; a shield wearing by the minutes it is held; the wear of a worn cap set back to nothing as it is taken off; an entry of the chronicle at the break of a shield

## What the slices inherit

- The 102 quotation lines now quote the new sentences, while the bodies of those tests still hold the old actions, words and items. Several quotations name items that exist only after later slices (D-456, D-145, D-290, D-318, D-379).
- `tests/sim/rule-signs.test.mjs`: three lines (the cases of the refusals, of a spell short of energy and of the order of reasons) quote the third sentence of D-380 up to „brakuje 1 × {rzecz}”; the combat case keeps its shorter beginning.
- The two quotations of the trimmed sentence of D-379 now read „„Mocne wiązanie” adds its blows to a piece at its making (D-473).”; both tests quote D-473 beside it.
- D-379 stands at 597 of its 600 words of binding sentences; any addition needs a trim.
- After the catalog, every place of the gear has an item that fits it. The clauses „a slot that no item of the data fits among them” (D-454 *Verification*) and „a place no item of the data fits not offered” (D-459 *Verification*) stay true only if the slice keeps those cases on data made for them.

## Checks

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` on the base, before any edit | 0 | 0 errors |
| `... foundation_check.py --skip-test-citations` after the decision edits, before the quotation lines | 1 | 101 errors, each "the quotation stands in no binding sentence" |
| the same after the quotation lines | 0 | 0 errors |
| `... foundation_check.py` (full), after `393d5387` and after `e7bc4dcc` | 0 | 0 errors |
| `... foundation_check.py` after the edit of D-183, before its quotation line | 1 | 1 error, `tests/sim/pieces-transfer.test.mjs:347` |
| `... foundation_check.py` after that line, the content of the head `92f95282` | 0 | 0 errors |
| `node --check` on each of the 31 test files changed in `393d5387`, and on `pieces-transfer.test.mjs` | 0 | no syntax failure |
| a filter of the test diff for changed lines other than `// decision:` lines, before `393d5387` | — | 0 such lines |
| the probe `foundation-probe-lucas.py` | 0 | prints the refusal of the credit naming Lucas |

Not run: `npm test` with no file (the limit of the cycle); the 32 changed test files (only comment lines changed, and the behaviour their bodies expect changes in the slices); `tests/invariants/test_icon_credits.py` (no icon file or credit changed); `check_instructions.py` (no instruction file changed). No test was written, so none was run failing first.

## Own-work check

Requirement most likely missed: every item of Choice C5 standing in the sentence of places (D-456) and in the revealing paragraph (D-121), and `icon-credits` resting on one title fact for each of eighteen icons, none for `wool`. Check: a script reading both paragraphs and the *Rests on* line for the 18 names — exit 0, "items 18 missing []", "icons 18 missing [] wool named False".

## Walk

The change alters no behaviour a user sees: it writes foundation entries and comment lines of tests.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Wrote the fact of the proposed replacement `lorc/paw`, in its own commit | Leaving 17 facts and waiting: no later step of the plan writes the 18th | Revert `fab5cbdb`, write the fact of the icon chosen |
| Lucas added to `game-icons-licence` | Leaving the fact at four contributors: `icon-credits` would claim CC BY 3.0 for an author no fact covers | One sentence of a fact |
| D-23's example reworded to the stick among sticks | Leaving it: it denies that the program chooses the fuel | Wording of one sentence and two quotation lines |
| D-387 names the body with no clothing, the stick and the berry | Leaving it: its numbers would read as those of every fuel, every food and a clothed body | Wording; quotation lines of `body.test.mjs` |
| D-379: the sentence on „Mocne wiązanie” cut to a reference to D-473, which holds the rest | Passing the limit of 600 words (the check refuses it), or cutting words of another rule | Wording; two quotation lines |
| D-72 gets a second sentence, the first left as it stands | Rewriting the first: its quotations would break for no change of meaning | Wording |
| D-340 and D-58 take the new rule as a paragraph of their own | Lengthening an existing paragraph | Layout of the entry |
| D-478 compares kinds by the numbers of the data, not by drawn pieces | A comparison of pieces, which the draw can reverse | A sentence of the rationale |
| D-478 reads the fang knife as "better in its numbers" than the stone knife, naming no number, as the task does | Fixing damage and blows both, which no source says | The slice picks the numbers; a later sentence |
| D-478 stands in a new section "Catalog of items" | Putting it under trip plan or pieces, neither its topic | Moving an entry |
| `shield` stands only in the examples of D-479, not in its binding sentence | Adding it to the sentence beyond row 5 | One word |
| *Rejected* of changed and new decisions takes only ways the task's questions or the task document keep; the plan's rejected ways stay out | Copying the *Way rejected* of the choices, which are no statement of the human | Added ways later |
| Names in *Rationale* and *Rejected* of changed decisions left as written (D-121, D-290, D-318, D-363, D-379), save D-145 *Rejected*, which row 7 names | Renaming prose that records the old state | Wording |

## Other places that state what changed

- Searched in the foundation files: the former action names and „brak opału”, „only the club”, „the stick and the club”, „the club alone”, "from a bandage", "one berry", "a berry", "lights a stick", "of a stick", "every slot", "no item of the game fits", "one item for each use", the status words of the former actions, "fuel", "eating", "cool", "slot", "grows", "loot"; and the index of the selected decisions.
- Changed, in `foundations/decisions.md`: every place of rows 1 to 18, and beside them D-23, D-183, D-193, D-387, D-459, D-471.
- Left on purpose: *Rationale* and *Rejected* naming the former actions (D-121, D-290, D-318, D-363) or the bandage (D-379); D-145 *Verification* „the club and not the stick” and D-456 *Verification* on the stick, the club and the bandage, which stay true.
- Named only: D-454 *Verification* and D-459 *Verification*, the clauses on a slot or place that nothing fits (see *What the slices inherit*).
- Outside my files, left to the slices: `src/browser/sim/data/actions.ts` and `src/browser/sim/program.ts` hold the former action names; the bodies, titles and comments of the tests. `git grep` for the former action names and „brak opału” outside `foundations/`, `tests/`, `src/` and `.the-way/` found nothing.

## Reaches beyond the dispatch

- Product code, read to check what the entries state: `src/browser/sim/data/items.ts`, `actions.ts`, `revelations.ts`, `resources.ts`, `creatures.ts`, `skills.ts` (its first part), `balance.ts`, `src/browser/sim/previous-programs.ts`; parts of `src/browser/view/credits.ts` and `credits-section.tsx` and `tests/invariants/test_icon_credits.py`, for the author of an icon; passages of `tests/sim/rule-signs.test.mjs`, `piece-wear.test.mjs` and `pieces.test.mjs`, for what their quotations hold.
- Decisions beyond the 22 named, for neighbours of the changes: D-23, D-26, D-27, D-59, D-64, D-71, D-120, D-141, D-142, D-146, D-147, D-183, D-189, D-190, D-193, D-195, D-311, D-316, D-333, D-334, D-337, D-338, D-344, D-348, D-386, D-387, D-423, D-439, D-444, D-449, D-450 to D-454, D-457, D-459 to D-461, D-463, D-466 to D-477, D-291; of several of them only the binding sentences. The index of the selection was read after the first three commits, and led to D-459 and D-183.
- Glossary entries: character skill, game minute, map run, beaten attack, combat turn, copy, practice, chronicle, previous save, gear. The pinned the-way's glossary was not read.
- Outside the repository, read only, with a generic client name and pauses: game-icons.net pages of the 18 icons and of `lorc/paw` and `delapouite/fox-tail`; at https://github.com/game-icons/icons commit `82d948812bfe3f269ef8f731dcdb07b08160edc4` the licence file, the source files of the 18 icons and of candidates, and the tree listing; the Internet Archive's CDX index and copies. The source files were checked to hold only `svg` and `path` elements and were drawn through `img` in a headless browser.
- Rules files a hook of the session delivered before a script and before a commit (the author's rules on scripts and on git).

## Working copies

All stood in `.runs/foundation/`: extracted passages of the foundation, copies of the decision log, the index of the selection, my scripts, the downloaded files, the contact sheets and the profile of the headless browser. No worktree or clone was made. The directory was removed; no remainder. Kept beside this report: `foundation-probe-lucas.py`, a contact sheet of the planned icons, kept in the working record alone, a first sheet of icon candidates, kept in the working record alone, a second sheet of icon candidates, kept in the working record alone.

## Unread material

none

## Searches not found or unclear

- Row 1 of the plan's *Foundation entries* says the writer writes no fact for an icon that does not show its thing and reports a replacement, and neither the row nor the handoff says who writes the replacement's fact; it was written in a commit of its own.
- No icon at the commit `82d948812bfe3f269ef8f731dcdb07b08160edc4` found by name shows a loose fur besides `delapouite/animal-hide`, which Choice C5 gives the wolf's skin.
- The word "loot" stands in D-187, D-189 and D-245 for what a completion brings to the chest and in D-340, D-480 for what a beaten attack leaves; the glossary of the product holds neither meaning, and no glossary entry was written, no row asking for one.
