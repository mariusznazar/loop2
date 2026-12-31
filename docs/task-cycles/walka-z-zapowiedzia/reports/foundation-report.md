# Report: the plan's Foundation entries (Slice 1)

**Status:** questions

Commit `7d12103b9` "docs: :memo: say the fight with announced moves in the decisions".
File: `foundations/decisions.md` (+298 / -265). The entries of Slice 1 are written and committed.
One question stands (D-493); its answer adds one edit.

## Questions

### 1. D-493 collides with the removal of „Parowanie” and „Kop w łapę”

D-493: "The points that all the levels of a character skill give buy less than its whole tree."
After the removal (rows 10 and 16) the data give:

| Tree | Levels (points) | Cost of the whole tree |
|---|---|---|
| Walka bronią jednoręczną | 8 | 7 (Mocniejszy cios 4, Rzut bronią 3) |
| Kopanie | 6 | 5 (Cięższy kop 2, Podcięcie 3) |
| Unik przed ciosem | 6 | 7 (Kontra 4, Czujność 3), still holds |

`tests/sim/counter.test.mjs:215` quotes that sentence and checks it for every tree, so it fails from
Slice 4 on. Neither the task nor the plan says anything about the thresholds.

- **a (recommended):** „Walka bronią jednoręczną” and „Kopanie” lose the two added amounts of D-495
  (1270, 1760; 170, 260). D-495 names five skills with two more amounts, not seven, and its Rationale
  follows; Slice 4 removes the four numbers in `src/browser/sim/data/skills.ts`. D-493 and its test
  stay. Walka then gives 6 points for a tree of 7, Kopanie 4 for a tree of 5. Cost: a character far
  along in either skill has 2 points fewer than today, and the share is 80-86 %, above the aim of
  about two thirds.
- **b:** D-493 takes an exception for the two trees and its test changes. Curves and points stay.
  Cost: a trained character buys both trees whole with a point left over, so those trees hold no
  choice.

If nothing is done, D-493 is false on the branch after Slice 4 and its test stays red.
The D-495 Rationale says "Each of the seven trees has two thresholds more for its branch that is no
number"; I left it for this answer, under either way it needs a change for „Kopanie”.

## Entries

Rows are of the task's *Settlements to record* (`row`) and of the plan's table (`Foundation entries,
row`). An entry marked `the cycle's` adds something its row does not give, or has no row.
The pairs of examples in the new and changed *Verification* fields stand only until the tests of later
slices hold the sentences, so they alone make no entry `the cycle's`; their words are in the file.

| Entry | Plan row | Mark | English | Polski | What goes beyond the row |
|---|---|---|---|---|---|
| D-1240 new | Foundation entries, row 1 | the cycle's (row 2) | A creature repeats one fixed sequence of moves from its first move in every fight, with no draw and no condition. | Zwierzę powtarza stały ciąg ruchów od pierwszego, bez losowania i warunków. | numbers of the three creatures, start from the first move, no condition (To do 2) |
| D-1241 new | Foundation entries, row 2 | the cycle's (row 4) | A strike, a throw and „Iskra” miss a guard, and a kick wounds and topples. | W osłonę nie trafiają broń, rzut i „Iskra”, a kopnięcie rani i przewraca. | „Rozbłysk”; what a miss costs; „Żar”, „Szron”, „Zawierucha” act (To do 4, 5, 7, 10) |
| D-1242 new | Foundation entries, row 3 | the cycle's (row 6) | The condition asks for the kind of the announced move. | Warunek pyta o rodzaj zapowiedzianego ruchu. | false outside a fight and in a lost turn (To do 11) |
| D-1243 new | Foundation entries, row 4 | the cycle's (row 9) | Pose, sign and chronicle show the announced move, and the sign stands at the condition. | Zapowiedź pokazują poza, znak i kronika, a znak stoi też przy warunku. | sign through the whole turn, coloured (To do 13) |
| D-1244 new | Foundation entries, row 14 | the cycle's (row 14) | The carried game says once that the fight changed and turns „Kopnij w łapę” into „Kopnij”. | Przeniesiona gra raz mówi o zmianie walki i zamienia „Kopnij w łapę” w „Kopnij”. | who reads it, its place (To do 16) |
| D-1245 new | Foundation entries, rows 28 and 29 | the cycle's | Where the game gives one blow of a creature, it is that of its strongest move. | Gdzie gra podaje jeden cios zwierzęcia, jest to cios najmocniejszego ruchu. | no row |
| D-140 | row 5 of the table | the cycle's (rows 1, 5) | A turn is announcement, action, move; lost turns are one effect that puts a move off. | Tura to zapowiedź, czynność, ruch; stracona tura odkłada ruch. | beaten creature makes no move; the move put off (To do 1, 6) |
| D-141 | row 6 | row 18 | A blow that missed counts against nothing. | Chybiony cios niczego nie zużywa. | - |
| D-143 | row 7 | the cycle's (row 7) | The first attack brings the new condition too. | Pierwsza napaść odkrywa też nowy warunek. | „Kopnij w łapę” leaves the list |
| D-144 | row 8 | the cycle's (row 3) | A dodge makes a strong blow miss whole and lowers no other. | Odskok unika całego mocnego ciosu i nie zmniejsza zwykłego. | wolf rules leave; „Kontra”; one sum of protection (To do 9, 10) |
| D-147 | row 9 | the cycle's (row 17) | The chronicle gives the whole sequence at the attack and each announcement and its outcome. | Kronika podaje cały ciąg ruchów, a w turze zapowiedź i jej skutek. | words of the outcome and „traci turę” (To do 14) |
| D-150 | row 10 | the cycle's | The sentence on „Kopnij w łapę” goes. | Znika zdanie o „Kopnij w łapę”. | no row |
| D-151 | row 11 | the cycle's | Only the character chooses by conditions. | Warunki sprawdza tylko postać. | no row |
| D-193 | row 12 | the cycle's | A dodge gives practice when a strong blow missed by it. | Wprawę daje odskok, po którym mocny cios chybił. | no row |
| D-309 | row 13 | the cycle's | The signs of the first turn read the first announced move. | Oznaczenia znają pierwszą zapowiedź. | no row |
| D-379 | row 15 | the cycle's | „Zwinny odskok” goes. | Znika „Zwinny odskok”. | no row |
| D-496 | row 16 | the cycle's (row 15) | „Kontra” opens at level 1. | „Kontra” otwiera się od poziomu 1. | two branches leave the tiers |
| D-498 | row 17 | the cycle's (rows 10, 11, 16) | Three branches are gone; „Podcięcie” has one rank for 3 points; „Kontra” needs a strong blow. | Znikają trzy gałęzie; „Podcięcie” ma jedną rangę za 3 punkty; „Kontra” wymaga mocnego ciosu. | two lost turns (To do 10) |
| D-581 | row 18 | the cycle's | „Dłuższy szron” is one more lost turn a rank; „Kruchy lód” acts at any lost turn. | „Dłuższy szron” to jedna stracona tura za rangę; „Kruchy lód” działa przy każdej. | no row in its column; ties row 11 |
| D-582 | row 19 | the cycle's | „Szron” takes one turn and is refused, as „Zawierucha” is, while turns are lost. | „Szron” zabiera turę; nie da się go rzucić, podobnie „Zawieruchy”, póki zwierzę traci tury. | no row |
| D-770 | row 20 | row 13 | „Kopanie” may hold branches with a number alone. | Drzewo „Kopanie” może mieć same gałęzie z liczbą. | - |
| D-772 | row 21 | the cycle's | The sentence on „Kop w łapę” goes; six trees. | Znika zdanie o „Kop w łapę”; sześć drzew. | no row |
| D-774 | row 22 | the cycle's (row 12) | A throw deals twice the damage and misses a guard. | Rzut zadaje dwa razy tyle i nie trafia w osłonę. | the guard (To do 4) |
| D-791 | row 23 | the cycle's | The frost takes one turn; no power acts at a guard. | Szron z broni zabiera turę; moc nie działa na osłonę. | no row |
| D-830 | row 24 | the cycle's (row 8) | A turn lasts 1.5 s at 1×. | Tura trwa 1,5 sekundy przy 1×. | clock, change of program, load (To do 15) |
| D-831 | row 25 | the cycle's | A turn opens on the announcement. | Tura zaczyna się od zapowiedzi. | no row |
| D-833 | row 26 | the cycle's | Every lost turn has the stars. | Każda stracona tura ma gwiazdki. | no row |
| D-21 | row 27 | the cycle's | The clock of a map run may pass slower in a fight. | W walce zegar wyprawy może zwolnić. | no row |
| D-290 | not in the table | the cycle's | „Kopnij w łapę” leaves the pick of actions; „Przeciwnik szykuje” stands in Inne. | Z wyboru czynności znika „Kopnij w łapę”; nowy warunek stoi w grupie Inne. | no row (plan, Slice 3) |

Row 11 of the task ("Podcięcie, Kontra, Rozbłysk, Dłuższy szron, Kruchy lód act as To do 10") is
tied to D-498, D-581 and D-1241 (the last for „Rozbłysk”; its first action in a turn leaves D-140).

## Deviations from the plan's table

- **D-96, D-327 and D-441 are unchanged.** With the new sentences their binding text was 639, 614 and
  615 words, over the limit of 600. As "Binding sentences" of the decision template gives, the new
  part went into new decisions: D-96 to D-1244 (`narrows D-96`), D-327 and D-441 together to D-1245.
  The plan's "Foundation entries, row 14" now means D-1244, rows 28 and 29 mean D-1245. Later slices
  whose Read names D-96, D-327 or D-441 should name the new ones. D-1244 to D-1259 are within the
  range kept for the task; D-1244 and D-1245 are now taken.
- **D-290 changed**, found by the search for „Kopnij w łapę”; D-143 and others now name D-1242.
- D-21, D-141, D-193, D-498, D-581, D-582, D-791, D-830, D-833 lost their `tests:` descriptions,
  as the template asks of a change that touches an entry. I did not open every described test one by
  one; the unchecked part of each was set from the new sentences and the former unchecked part.
- D-1240 holds the start numbers. If Slice 9 corrects them, D-1240 changes with them.
- D-771 stays current; nothing but its own entry names it now.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 145 errors, every one "the
  quotation stands in no binding sentence" in a test file; no other finding.
- Quotes in files the Slice 1 Goal does **not** name. Each quotes a sentence that is now false, so no
  words could be given back; the slice that owns each file has to change the quote:
  - D-496 "Each of the seven branches ...": `tests/sim/branch-condition.test.mjs`,
    `dismantle.test.mjs`, `great-renewal.test.mjs`, `summon.test.mjs`, `warm-meal.test.mjs`
    (all under `tests/sim/`)
  - D-290, the sentence with „Kopnij w łapę”: `tests/sim/spells-data.test.mjs`,
    `tests/view/program-editor.test.mjs`
  - D-147, the first sentence: `tests/view/chronicle-game.test.mjs`, `chronicle.test.mjs`,
    `gear-words.test.mjs`, `tabs-area.test.mjs`, `world-area.test.mjs` (all under `tests/view/`)
- The plan's search for "acts first in every turn" and "takes the first, the third": two matches, both
  code comments (`src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts`, Slice 7); no
  sentence of a current decision.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- No tests run: the change is the decision log alone.

**Own-work check:** the requirement most likely unmet was "a sentence a test quotes and that stays
true keeps its words". I compared every file of the check's findings with the Goal's list and read
each quoted sentence in the files outside it (above): all are sentences that changed in meaning.

## Other places that state what changed

Searched: the Goal's phrases („Kopnij w łapę”, „Parowanie”, „Zwinny odskok”, „spowoln”, `slowing`,
`acts first`), and D-771, waiting reduction, Rozbłysk, rime/szron in the log. In the log all were
changed, apart from D-771 itself and ways kept in *Rejected*. Outside my *Change*, only named:

- `guidelines/coding-saved-game.md:230` „spowolnienie” in what a turn of the saved game holds
- `guidelines/styleguide-browser-view.md` (lines near 390, 493, 1313-1367, rime and the signs),
  Slice 33
- `foundations/glossary.md` "combat turn": names no announcement; still true, left
- `src/browser/sim/combat.ts`, `combat-spells.ts`: the comments above, Slice 7
- `foundations/decisions.md` D-495 Rationale: question 1

## Reaches beyond the dispatch

- D-290, D-493, D-494, D-495, D-497, D-793, D-380, D-834 in the log: found by the search, to see
  whether they stay true.
- `src/browser/sim/data/skills.ts` (trees and thresholds) and `tests/sim/counter.test.mjs:215`: to
  confirm the D-493 collision.
- Plan passages of Slices 3, 4, 7, 12, 15-17, 21-25: where the new condition stands, timing of
  „Kontra”, what the scene holds at the start of a turn.
- `.the-way/elements/decisions/skill/read.md`.
- The first read of D-140 to D-151 was of the main checkout's `foundations/decisions.md` by mistake;
  nothing was written there, and every replaced passage matched in the worktree.

**Working copies:** `.runs/foundation/` in the worktree (edit scripts and outputs); removed.

**Unread material:** `elements/common/way_of_working.md` and `elements/common/rules.md`, which the
element's `SKILL.md` names; not read. The decisions of the plan's Read were read in their ranges.

**Searches not found or unclear:** `elements/decisions/template.md` asks to compare a removed
`tests:` description with the tests; how far for entries with very long descriptions is not said.
`prose.md` of the-way says it binds no product, though the slice's Read names it.

## After the first return (current status: done with concerns)

### Quote lines changed outside my Change (sent by the orchestrator)

Commit `1ae878b87`. Only the `decision:` lines changed, to the current words of D-496 and D-147:
`tests/sim/branch-condition.test.mjs`, `tests/sim/dismantle.test.mjs`,
`tests/sim/great-renewal.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/warm-meal.test.mjs`,
`tests/view/chronicle.test.mjs`, `tests/view/world-area.test.mjs`.
`python -B .the-way/elements/common/foundation_check.py`: exit 1, 134 errors, none in these seven
files. The tests themselves were not run.

### D-493 answered: way a

Commit `852e6852b`. Source: the day advisor deciding in the author's name, not confirmed by the
author. D-495 and the Rationale of D-772 are changed.

| Entry | Plan row | Mark | English | Polski |
|---|---|---|---|---|
| D-495 | not in the table | the cycle's | „Walka bronią jednoręczną” and „Kopanie” have no two amounts more; five skills have them. | „Walka bronią jednoręczną” i „Kopanie” tracą dwa dodatkowe progi; ma je pięć umiejętności. |
| D-772 | row 21 | the cycle's | Its Rationale no longer says the points buy 64 to 70 % of each of these trees. | Uzasadnienie nie mówi już, że w każdym z tych drzew punkty kupują 64-70 %. |

- „Unik przed ciosem” keeps its thresholds, and without „Zwinny odskok” its points buy 6 of 7.
  That is above the aim of about two thirds and still below the whole tree; both Rationales say so.
- D-493 and its test are unchanged.
- **D-545 unchanged: it already says what the advisor's condition asks.** A tree comes back empty
  with its points where its ranks cost more points than the practice has earned, or a bought branch
  is not in the data; points are earned from the thresholds of today's data, so none goes negative.
  It does not take practice: `src/browser/sim/carried-trees.ts` keeps `tree.practice`.
- **For Slice 4:** remove 1270, 1760 (`oneHandedCombat`) and 170, 260 (`kicking`) from
  `src/browser/sim/data/skills.ts`. Tests that assert these numbers: `tests/sim/skills.test.mjs`
  (lines 130-131, and the quote at 121, "Seven of these skills ...", which the check now reports),
  `tests/sim/throw.test.mjs:285`, `tests/sim/paw-kick.test.mjs:238`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 135 errors, all quotes in test
  files; the one added is `tests/sim/skills.test.mjs:121` (a Slice 13 file).

Working copy `.runs/foundation/` in the worktree was made again for these edits and removed.
