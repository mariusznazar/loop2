# Return step

**Status:** done with concerns

## Commits

- `dbf989cb` docs: :memo: record the direction in the name of a gone condition and carrying by one of several events
- `97645e49` test: :white_check_mark: quote the two added sentences of the condition decisions

## Foundation compared with code

The 26 decisions the change altered (binding sentences and fields), the decisions a search by the added words hit, the invariants that name conditions or revealing, the glossary and the part map. Three entries did not match the code and are corrected (D-547, D-548, D-128, below).

## Decisions written or changed (all revisions; mark `the cycle's`, save D-128)

| Entry | What | English | Polski |
|---|---|---|---|
| D-547 | new paragraph; `tests:` description replaced by the unchecked part (no revival of a gone element); line in *Rejected* | The name of a gone condition that still has two directions in the data holds the word of its direction. | Nazwa niedziałającego warunku, który ma w danych dwa kierunki, zawiera słowo kierunku. |
| D-548 | sentence added; derives from D-128; line in *Rejected* | Where more than one event reveals an entry, one that carrying takes as proof is enough. | Gdy wpis odsłania kilka zdarzeń, przy przenoszeniu zapisu wystarczy jedno, które je dowodzi. |
| D-128 | *Verification* only, no mark | A thing other than a condition revealed by several events is named as unchecked. | Rzecz inna niż warunek odsłaniana przez kilka zdarzeń jest nazwana jako niesprawdzana. |

Added pairs of examples: none. Quotation lines added: D-547 (`tests/sim/carried-programs.test.mjs`), D-548 (`tests/sim/completed-understanding.test.mjs`), D-376 first sentence (`tests/sim/condition-directions.test.mjs`), D-958 on „Zapas” (`tests/sim/discovery.test.mjs`; the ore half of that sentence is held by `extraction-discovery.test.mjs`). No assertion changed.

- **Invariants:** none written or changed; none taken away.
- **Environment facts:** none (the change rests on no new outside source).
- **Glossary terms:** none.
- **Part-map changes:** none (`gear-places.ts` falls under `src/browser/sim/**`).
- **Projected entries written:** none (the task has none).

## Settlements to record

Rows written by the foundation step, confirmed present: 1 D-306; 2 D-491; 3 D-376; 4 D-376; 5 D-121; 6 D-128; 7 D-305; 8 D-423; 9 `src/browser/sim/data/conditions.ts`. None missed.

## Concerns

1. **D-128 says more than the code does.** "One thing may be revealed by more than one such event" (row 6, "jedną rzecz") is true of conditions, and of any entry when a game is carried. In play, `src/browser/sim/understanding.ts` (`newlyRevealed`) and the types in `data/actions.ts`, `items.ts`, `skills.ts`, `archetypes.ts` take one event for everything else. I left the sentence (narrowing it would change the accepted row) and did not widen the code; the part is named in *Verification*. Recommendation: keep so, and widen the code when a second thing needs two events.
2. **Old `tests:` descriptions not removed from 41 entries.** The change edited tests carrying their `decision:` lines, mostly renames of the conditions and the new shape of „Mam co najmniej”; no `decision:` line of theirs changed. I judged these no touch of what the test holds, without opening each entry's tests against its description. A strict reading of "Verification" in the decisions template would require removing them: D-118, D-119, D-122, D-123, D-126, D-127, D-140, D-141, D-142, D-144, D-146, D-147, D-19, D-195, D-20, D-23, D-296, D-308, D-309, D-310, D-312, D-337, D-341, D-348, D-386, D-396, D-41, D-43, D-439, D-44, D-443, D-482, D-486, D-509, D-516, D-545, D-546, D-563, D-71, D-92, D-93.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `prettier --check` on the four edited test files: pass.
- `heavy.py -- npm test -- <file>`, exit 0 each: `carried-programs` (23 pass), `completed-understanding` (22), `discovery` (75), `condition-directions` (16).
- Not run: the full gate (CI).

Working copy: `.runs/return/` (helper scripts and logs), removed. Unread material: the decisions element's `SKILL.md` and its reading files; the template read by ranges; *Rationale* and *Rejected* of the altered decisions not reread whole. Other places that state what changed: searched "label, its number and its target" and the old condition names; hits are D-547's sentence (still true, the new paragraph adds the direction) and test titles that name a condition with its direction.

## Parts and their checks:

**D-548** — *Verification*: invariants: understanding-order. No invariant and no test checks what carrying adds for an archetype with an event of its own.
- "Where the data give an entry more than one revealing event (D-128), ..." — sim/completed-understanding.test.mjs

**D-549** — *Verification*: invariants: former-identifiers.
- "A successor of a condition may name a direction beside the identifier ..." — sim/carried-decisions.test.mjs sim/carried-programs.test.mjs sim/former-names.test.mjs

**D-143** — *Verification*: No invariant and no test checks a later attack in a minute that discovers something else.
- "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and ..." — sim/combat-discovery.test.mjs sim/condition-discovery.test.mjs sim/data.test.mjs sim/encounters.test.mjs sim/fox.test.mjs
- "It brings the action „Załóż” and the condition „Miejsce wyposażenia” into the ..." — sim/combat-discovery.test.mjs sim/data.test.mjs
- "„Zdrowie” comes with the first attack only where no gathered moss brought ..." — sim/condition-discovery.test.mjs
- "With them come „Kopnij w łapę”, „Rzuć” and the condition „Czas do ..." — sim/combat-discovery.test.mjs

**D-151** — *Verification*: No invariant and no test checks the world conditions in combat.
- "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie ..." — sim/combat.test.mjs sim/condition-directions.test.mjs sim/conditions.test.mjs sim/data.test.mjs sim/rule-signs.test.mjs view/program-editor.test.mjs view/rule-editor.test.mjs
- "Outside combat the own-health condition still reads the character’s health and the ..." — sim/condition-directions.test.mjs sim/conditions.test.mjs

**D-175** — *Verification*: No invariant and no test checks a character of an archetype that the data give no nature energy beyond those they hold, or a number of the energy that a saved program holds beyond the range of the condition.
- "A character without nature energy has no spells and pays nothing for ..." — balance/craftsman-start.test.mjs sim/archetypes.test.mjs sim/craftsman-run.test.mjs sim/judging.test.mjs

**D-772** — *Verification*: No invariant and no test checks the place of the prices.
- "Each branch below is no number, has one rank at the price ..." — sim/branch-condition.test.mjs sim/data.test.mjs sim/dismantle.test.mjs sim/great-renewal.test.mjs sim/paw-kick.test.mjs sim/summon.test.mjs sim/throw.test.mjs sim/warm-meal.test.mjs

**D-121** — *Verification*: invariants: first-exploration-discovery · new-account-first-pass. No invariant and no test checks „Sytość” and the dried berry that a summoned berry brings, what reveals the mushroom and the herb, a bear beaten in a map run, „Wyrzuć” where the loot of a beaten attack fills the backpack or a character enters a map with it full, the hide carrier brought in a map run or the first flint crafted.
- "The first game minute in which a character is chilled brings „Wędruj” ..." — sim/data.test.mjs sim/discovery.test.mjs sim/encounters.test.mjs sim/sense-renew.test.mjs
- "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” ..." — sim/craft-and-tend.test.mjs sim/data.test.mjs sim/discovery.test.mjs sim/tending.test.mjs
- "The first beaten attack of a wolf (D-128) brings the hide carrier ..." — sim/data.test.mjs sim/discovery.test.mjs sim/free-places.test.mjs
- "The first finished „Skrzesaj”, of a campfire or of a thing to ..." — sim/discovery.test.mjs sim/flint.test.mjs
- "A piece that „Przywołaj” brings (D-775) brings into the Understanding what the ..." — sim/summon.test.mjs

**D-125** — *Verification*: No invariant and no test checks the drawing and the list of revealed tiles for a campfire or a burning item that the Understanding does not hold.
- "The body row, the backpack, the list of revealed tiles and the ..." — view/body-row-cells.test.mjs view/world-area.test.mjs

**D-128** — *Verification*: No invariant and no test checks the simulation reading what reveals a thing from the data, so that a thing revealed by a kind of revealing event the simulation already handles is added, or what reveals it changed, by a change of data alone, a thing other than a condition revealed by more than one event, a wolf beaten with no room in the backpack, or the discovery of a bear beaten in a map run.
- "One thing may be revealed by more than one such event, and ..." — sim/completed-understanding.test.mjs sim/condition-discovery.test.mjs

**D-958** — *Verification*: none
- "An ore that enters the backpack counts for the Understanding as a ..." — sim/discovery.test.mjs

**D-376** — *Verification*: No invariant and no test checks the number field of the rule panel taking the range and step of „Wolne miejsca w plecaku” and of „Czas do możliwej napaści”, or the number either of the two starts with in the program editor.
- "A condition that takes a number holds in one of two directions, ..." — sim/condition-directions.test.mjs
- "A condition that takes a number accepts it from a minimum to ..." — sim/condition-direction-check.test.mjs sim/condition-directions.test.mjs sim/conditions.test.mjs sim/data.test.mjs sim/former-names.test.mjs sim/item-at-least.test.mjs sim/program.test.mjs view/item-at-least-editor.test.mjs view/program-editor.test.mjs view/rule-editor.test.mjs
- "„Zdrowie” and „Zdrowie przeciwnika” take the numbers D-151 gives. ..." — sim/conditions.test.mjs sim/data.test.mjs view/rule-editor.test.mjs
- "„Czas do możliwej napaści” takes from 1 to 240 game minutes in ..." — sim/attack-possible.test.mjs
- "It goes on holding from then until an encounter, and it holds ..." — sim/attack-possible.test.mjs sim/condition-directions.test.mjs
- "Where there is nothing to ask about, both directions of a condition ..." — sim/condition-directions.test.mjs
- "No burning campfire is 0 minutes of burning, so „Czas palenia ogniska” ..." — sim/condition-directions.test.mjs
- "„Wolne miejsca w plecaku” reads how many more pieces the backpack takes ..." — sim/free-places.test.mjs
- "A full backpack is written as „Wolne miejsca w plecaku poniżej 1”, ..." — sim/free-places.test.mjs

**D-491** — *Verification*: invariants: program-rule-pick · program-closed-lists. No invariant and no test checks the player building a condition in the program editor without typing it, or the editor offering no element that does not work in this version.
- "A single condition of the closed list that has two directions is ..." — view/condition-direction-switch.test.mjs

**D-547** — *Verification*: No invariant and no test checks that a later version that brings the thing back does not revive it.
- "The name of a condition to which the data give two directions ..." — sim/carried-programs.test.mjs

**D-288** — *Verification*: No invariant and no test checks the editing of a rule group taking the form of that of a rule, the `selected` of the open row, of the line left of its pick, of the chosen group and cell, the frames setting no text apart, the cells of actions and targets reached by the keyboard, or the phone layout.
- "A condition’s open row, holding its direction’s switch (D-306), the line left ..." — unchecked (the `selected` of the open row, named in Verification)

**D-305** — *Verification*: No invariant and no test checks that no style draws an amber „0×”.
- "The explanation names one reason, the first that holds of these three: ..." — sim/extraction.test.mjs sim/rule-conditions.test.mjs sim/rule-faults.test.mjs
- "Conditions can never hold together also where a condition stands with its ..." — sim/condition-contradictions.test.mjs view/rule-fault-words.test.mjs

**D-423** — *Verification*: No invariant and no test checks the item kept when the data gain an item.
- "A new condition „Zapas” starts with the item the game's data names ..." — sim/item-at-least.test.mjs view/item-at-least-editor.test.mjs view/program-editor.test.mjs
- "„Zapas” is one condition with the directions „poniżej” and „co najmniej”, known ..." — sim/item-at-least.test.mjs view/item-at-least-editor.test.mjs
- "Its targets are the items of the backpack that the character knows. ..." — view/item-at-least-editor.test.mjs

**D-289** — *Verification*: No invariant and no test checks the words by which „Otul” and the items of the craftsman stand greyed for another archetype on a map that suppresses a skill, outside a map run and before the craftsman is met, or that „Odłup” and „Rozłup” with no known target stand greyed with „nie znasz jeszcze celu”.
- "The pick of the rule panel holds nothing undiscovered, and what is ..." — sim/suppression-reasons.test.mjs view/item-at-least-editor.test.mjs view/pressure-pick.test.mjs view/program-editor.test.mjs view/rule-editor.test.mjs view/rule-pick-view.test.mjs view/shared-controls.test.mjs view/spells-pick.test.mjs view/suppressed-pick.test.mjs
- "A thing that lies on no map, such as the bandage, is ..." — sim/action-targets.test.mjs sim/spells-actions.test.mjs view/spells-pick.test.mjs

**D-290** — *Verification*: No invariant and no test checks the columns of the cells of a pick.
- "The pick of a condition sets the conditions in four named groups: ..." — sim/data.test.mjs sim/item-at-least.test.mjs sim/rule-pick-data.test.mjs view/item-at-least-editor.test.mjs view/program-editor.test.mjs view/rule-picks.test.mjs
- "„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” and ..." — sim/data.test.mjs sim/spells-data.test.mjs view/program-editor.test.mjs

**D-306** — *Verification*: No invariant and no test checks the number confirmed by leaving its field or the tap of a real phone.
- "The name of a condition holds no direction. ..." — view/combat-line.test.mjs view/condition-lines.test.mjs
- "Where a condition has two directions, „poniżej” and „co najmniej” or a ..." — sim/data.test.mjs view/condition-direction-switch.test.mjs view/item-at-least-editor.test.mjs
- "A condition freshly picked stands in the direction „poniżej” where it takes ..." — sim/data.test.mjs view/condition-direction-switch.test.mjs view/item-at-least-editor.test.mjs

**D-345** — *Verification*: none
- "W regułach można teraz sprawdzić: Tu leży, Zapas.” or, at the meeting ..." — the tests quoting the first sentence of D-345 (this is its tail: the example inside the quotation)

**D-455** — *Verification*: No invariant and no test checks „Wyrzuć — {rzecz}” with its thing in a pocket, or „Skrzesaj — Patyk” with a stick in the main hand alone.
- "The gear is no backpack: a piece in the gear takes no ..." — sim/gear-combat.test.mjs sim/gear-state.test.mjs sim/held-items.test.mjs view/held-items-bar.test.mjs view/item-badges.test.mjs view/world-goods.test.mjs

**D-459** — *Verification*: No invariant and no test checks the rule that fills the pockets as a whole or a stored place no item fits, which today's data, fitting an item to every place, cannot make.
- "The condition „Miejsce wyposażenia puste — {miejsce}” holds when the place it ..." — sim/gear-combat-wear.test.mjs sim/gear-condition.test.mjs view/gear-editor.test.mjs view/gear-rule-panel.test.mjs
- "A place that a stored program already names is read by the ..." — no quotation line; its unchecked part, a stored place no item fits, is named in Verification (the sentence changed by the condition's name alone)
- "In the direction „zajęte” the condition is the exact opposite: „Miejsce wyposażenia ..." — sim/condition-directions.test.mjs
