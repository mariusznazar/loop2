# Plan — loop2: brakujące warunki reguł — zaprzeczenie warunku, pełny plecak, zdrowie dostępne razem z opatrunkiem

- Task: `.runs/task-cycles/brakujace-warunki-regul/task.md`
- Spec: none
- Base: `a4ce2d949de5629a41ea07c4f17fba260478d573`

## Foundation entries

Slice 2 writes the entries of rows 1-7 and 9-15, Slice 3 those of rows 16 and 17, before any code; row 8 is data that Slices 7, 9 and 10 write. Every entry is a revision of one that stands; no new entry and no invariant is written.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-306 — the switch of the direction in the pick of a condition | decision, a sentence added | Settlements to record, row 1 | Slice 13 |
| D-491 — a single condition is reversed, not a bracket | decision, a sentence added | Settlements to record, row 2 | Slices 7, 8, 13 |
| D-376 — both directions of every number, nothing to ask about, „Zapas” and „Wolne miejsca w plecaku” | decision, sentences changed and added | Settlements to record, rows 3 and 4 | Slices 7, 8, 10, 19 |
| D-121 — what the first exploration, the first moss and the first full backpack bring | decision, sentences changed and added | Settlements to record, row 5 | Slices 10, 19, 20, 21 |
| D-128 — more than one event may reveal one thing, the first that happens | decision, a sentence added | Settlements to record, row 6 | Slice 20 |
| D-305 — the mark „!” at every condition and its opposite | decision, sentences changed and added | Settlements to record, row 7 | Slice 12 |
| D-423 — one condition „Zapas” starting with Patyk and 8 | decision, sentences changed | Settlements to record, row 8 | Slices 17, 19 |
| Names and directions of the conditions in `src/browser/sim/data/conditions.ts` | data, no entry | Settlements to record, row 9 | Slices 7, 9, 10 |
| D-151 — the opponent's health outside combat false in both directions | decision, sentences changed | the task's „Decisions in play” | Slices 7, 9 |
| D-143 — „Zdrowie” with the first attack only where no moss brought it | decision, sentences changed | the task's „Decisions in play” | Slice 20 |
| D-290 — the conditions of the four groups under their new names | decision, a sentence changed | the task's „Decisions in play” | Slices 9, 10, 19 |
| D-459 — „Miejsce wyposażenia” empty or taken | decision, sentences changed | the task's „Decisions in play” | Slices 7, 9 |
| D-345 — the example of a discovery's entry | decision, a sentence changed | the task's „Decisions in play” | Slice 9 |
| D-549 — a successor of a condition may carry a direction | decision, a sentence added | the task's „Decisions in play” | Slices 11, 19 |
| D-288 — the opened line of a condition holds the switch, and the names in its examples | decision, sentences changed | the task's „Decisions in play” | Slice 13 |
| D-289 and D-958 — „Zapas” where „Mam co najmniej” stood | decisions, sentences changed | the task's Context, the decisions with old names | Slices 17, 19, 21 |
| D-125, D-140, D-144, D-145, D-175, D-178, D-291, D-295, D-300, D-309, D-316, D-380, D-404, D-455, D-772 — new names only | decisions, names changed | the task's Context, the decisions with old names | none |

## Slices

### Slice 1 — room in `program.ts` and an editor that reads the data

- **Goal:** The functions `fittedPlaces` and `placeHasEmptySlot` stand in the new file `src/browser/sim/gear-places.ts`, each with its comment, and `program.ts`, `program-check.ts`, `condition-edits.ts` and `rule-picks.ts` import them from there. Behaviour does not change. `program.ts` neither re-exports them nor lends the new file any definition, types included. `program.ts` holds 797 of the 800 lines of code D-425 allows a file, and Slices 7 and 10 add about 14 to it, so this move comes first. In the two files of the view, which this slice opens anyway, the code that makes and offers a condition stops naming kinds one by one where the data tell enough: a condition that points at an item is handled by that, `itemBelow` and `itemAtLeast` unnamed, and a kind with a number and no target gets its default number, so that a later slice adds or removes a kind in the data and the simulation alone. The new file has its line in the table of files of `guidelines/coding-simulation-module.md`. In `program-check.ts`, a trust boundary, only the import changes. The proof by `sweep` that the guideline asks of a move is given for the whole change by Slice 23.
- **Change:** `src/browser/sim/program.ts` ·
  `src/browser/sim/gear-places.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-picks.ts` ·
  `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-simulation-module.md` ·
  `foundations/decisions.md:898-915` D-425 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/invariants.md:1487-1495` function-and-file-size ·
  `foundations/invariants.md:1287-1295` cross-part-imports ·
  `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/part_map.md:37-53` simulation ·
  `foundations/part_map.md:3-35` browser-view
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/gear-condition.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/view/gear-editor.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` in the background.
- **Depends on:** none

### Slice 2 — the entries whose content changes

- **Goal:** The decisions of Foundation entries, rows 1-7 and Foundation entries, rows 9-15 say what the task settles, each through the method of the skill `record-decision`, as a revision of the entry that stands. What each says: D-306, the opened line of a condition also holds the switch of the direction, under the list of conditions and above the number and the target, a change of direction keeps both, and a condition freshly picked starts in today's direction, „Zapas” and „Wolne miejsca w plecaku” in „poniżej”; D-491, a single condition is reversed and a bracket is not; D-376, „co najmniej” holds from the number up for every condition with a number, both directions are false where there is nothing to ask about (the opponent's health outside combat, nature energy of a character that has none, the time to a possible attack during a fight), on a map with no attacks „Czas do możliwej napaści co najmniej N” holds, no burning campfire is 0 minutes, „Zapas” takes 0 to 50 from 8, and „Wolne miejsca w plecaku” takes 0 to 50 in steps of 1 from 1, below 1 being a full backpack; D-121 and D-143, the events of the task's points 4, 5 and 6; D-128, one thing may be revealed by more than one event, the first that happens; D-305, the first reason holds for every condition and its opposite, with different numbers too; D-423, the one condition „Zapas” with Patyk and 8 in both directions; D-151, D-290, D-459, D-345 and D-288 as the task's section „Decisions in play” says, D-459 adding that „zajęte” holds only when every slot of the place is taken; D-549, a successor of a condition may carry a direction. The names and directions are those of the table of the task's point 1: „Zapas poniżej” and „Mam co najmniej” are the one condition „Zapas”, „Zostało mniej niż — ognisko” is „Czas palenia ogniska”, „Z dala od — ognisko” is „Ognisko tutaj” in the direction „nie ma”, „Puste” is „Miejsce wyposażenia” in the direction „puste”, „Przeciwnik ma poniżej” is „Zdrowie przeciwnika”, „Napaść możliwa za mniej niż” is „Czas do możliwej napaści”; the others lose their direction word where the condition itself is meant, and keep it, as „Zapas poniżej 8 szt. · Patyk”, where a sentence of the game is quoted. Many tests quote these entries, a quotation being words from the beginning of a binding sentence on, so a sentence that stays true keeps its words to the letter, a sentence that gains something gains it at its end or in a new sentence after it, and only a sentence that names a condition by a name that goes is reworded. The foundation check then still reports quotations of old sentences in tests. Slice 4 puts right `tests/sim/attack-possible.test.mjs`, `tests/sim/combat.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/flint.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/gear-condition.test.mjs`; Slice 5 `tests/balance/craftsman-start.test.mjs`, `tests/sim/craftsman-run.test.mjs`, `tests/sim/judging.test.mjs`, `tests/sim/spells-actions.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/held-items.test.mjs`, `tests/sim/extraction.test.mjs`, `tests/sim/action-targets.test.mjs`; Slice 6 `tests/view/spells-pick.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/held-items-bar.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/world-goods.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/world-area.test.mjs`; Slice 14 `tests/sim/rule-conditions.test.mjs` and `tests/sim/rule-faults.test.mjs`; Slice 15 `tests/sim/rule-signs.test.mjs`; Slice 17 `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/item-at-least-editor.test.mjs`; Slice 20 `tests/sim/rule-pick-data.test.mjs`; Slice 21 `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/item-at-least.test.mjs` and `tests/sim/extraction-discovery.test.mjs`.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-73` To do ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:150-184` Decisions in play and Settlements to record ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` ·
  `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` ·
  `.the-way/elements/common/rules.md` ·
  `.the-way/elements/common/way_of_working.md` ·
  `foundations/decisions.md:11834-11855` D-306 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:9385-9443` D-128 ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:13775-13795` D-345 ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:11246-11308` D-288
- **Model:** same — fourteen entries that other entries and quotations rest on are reworded together
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, whose remaining errors are only quotations in the test files the Goal names.
- **Depends on:** Foundation entries, rows 1-7 · Foundation entries, rows 9-15

### Slice 3 — the entries that only carry old names

- **Goal:** The decisions of Foundation entries, rows 16 and 17 name the conditions by their new names in every part that says what the game does today, fields and rationale included; what they decide does not change, and in D-958 and D-289 the one condition „Zapas”, brought by the first finished exploration, stands where „Mam co najmniej” stood. *Rejected* passages that tell of a way once weighed keep the names of their time. The names and directions are those of the table of the task's point 1: „Zapas poniżej” and „Mam co najmniej” are the one condition „Zapas”, „Zostało mniej niż — ognisko” is „Czas palenia ogniska”, „Z dala od — ognisko” is „Ognisko tutaj” in the direction „nie ma”, „Puste” is „Miejsce wyposażenia” in the direction „puste”, „Przeciwnik ma poniżej” is „Zdrowie przeciwnika”, „Napaść możliwa za mniej niż” is „Czas do możliwej napaści”; the others lose their direction word where the condition itself is meant, and keep it, as „Zapas poniżej 8 szt. · Patyk”, where a sentence of the game is quoted. Many tests quote these entries, a quotation being words from the beginning of a binding sentence on, so a sentence that stays true keeps its words to the letter, a sentence that gains something gains it at its end or in a new sentence after it, and only a sentence that names a condition by a name that goes is reworded. The foundation check then still reports quotations of old sentences in tests. Slice 4 puts right `tests/sim/attack-possible.test.mjs`, `tests/sim/combat.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/flint.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/gear-condition.test.mjs`; Slice 5 `tests/balance/craftsman-start.test.mjs`, `tests/sim/craftsman-run.test.mjs`, `tests/sim/judging.test.mjs`, `tests/sim/spells-actions.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/held-items.test.mjs`, `tests/sim/extraction.test.mjs`, `tests/sim/action-targets.test.mjs`; Slice 6 `tests/view/spells-pick.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/held-items-bar.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/world-goods.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/world-area.test.mjs`; Slice 14 `tests/sim/rule-conditions.test.mjs` and `tests/sim/rule-faults.test.mjs`; Slice 15 `tests/sim/rule-signs.test.mjs`; Slice 17 `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/item-at-least-editor.test.mjs`; Slice 20 `tests/sim/rule-pick-data.test.mjs`; Slice 21 `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/item-at-least.test.mjs` and `tests/sim/extraction-discovery.test.mjs`.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:134-134` Context, the decisions with old names ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` ·
  `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` ·
  `.the-way/elements/common/rules.md` ·
  `.the-way/elements/common/way_of_working.md` ·
  `foundations/decisions.md:11684-11735` D-289 ·
  `foundations/decisions.md:9559-9572` D-958 ·
  `foundations/decisions.md:9357-9383` D-125 ·
  `foundations/decisions.md:7683-7758` D-140 ·
  `foundations/decisions.md:7849-7920` D-144 ·
  `foundations/decisions.md:7922-7947` D-145 ·
  `foundations/decisions.md:8235-8257` D-175 ·
  `foundations/decisions.md:8334-8369` D-178 ·
  `foundations/decisions.md:11764-11796` D-291 ·
  `foundations/decisions.md:11387-11411` D-295 ·
  `foundations/decisions.md:11466-11481` D-300 ·
  `foundations/decisions.md:11938-11986` D-309 ·
  `foundations/decisions.md:13925-13990` D-316 ·
  `foundations/decisions.md:9930-9951` D-380 ·
  `foundations/decisions.md:6716-6745` D-404 ·
  `foundations/decisions.md:15200-15215` D-455 ·
  `foundations/decisions.md:8929-8944` D-772
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, whose remaining errors are only quotations in the test files the Goal names; `git ls-files -z -- foundations | xargs -0 rg -U 'Mam\s+co\s+najmniej|Zostało\s+mniej\s+niż|Z\s+dala\s+od|Przeciwnik\s+ma\s+poniżej|Napaść\s+możliwa\s+za|„Puste'`, whose matches stand only in *Rejected* passages and, in D-376 or D-549, where an old name is told as old.
- **Depends on:** Slice 2 · Foundation entries, rows 16 and 17

### Slice 4 — quotations in the simulation's tests, first part

- **Goal:** Every line `decision:` of these files quotes a sentence that stands in its decision today, after Slices 2 and 3 reworded the entries for the new names of the conditions; no assertion and no input changes. Where the quoted sentence is gone, the line quotes the sentence that took its place and that the test really holds. Titles and comments that name a condition take its new name from the table of the task's point 1. The foundation check still reports quotations in the test files of later slices.
- **Change:** `tests/sim/attack-possible.test.mjs` ·
  `tests/sim/combat.test.mjs` ·
  `tests/sim/combat-discovery.test.mjs` ·
  `tests/sim/conditions.test.mjs` ·
  `tests/sim/encounters.test.mjs` ·
  `tests/sim/fox.test.mjs` ·
  `tests/sim/flint.test.mjs` ·
  `tests/sim/sense-renew.test.mjs` ·
  `tests/sim/tending.test.mjs` ·
  `tests/sim/gear-condition.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/testing.md` ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:7849-7920` D-144 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:15276-15289` D-459
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/attack-possible.test.mjs`, `tests/sim/combat.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/flint.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/gear-condition.test.mjs`.
- **Depends on:** Slice 2 · Slice 3

### Slice 5 — quotations in the simulation's tests, second part

- **Goal:** Every line `decision:` of these files quotes a sentence that stands in its decision today, after Slices 2 and 3 reworded the entries for the new names of the conditions; no assertion and no input changes. Where the quoted sentence is gone, the line quotes the sentence that took its place and that the test really holds. Titles and comments that name a condition take its new name from the table of the task's point 1. The foundation check still reports quotations in the test files of later slices.
- **Change:** `tests/balance/craftsman-start.test.mjs` ·
  `tests/sim/craftsman-run.test.mjs` ·
  `tests/sim/judging.test.mjs` ·
  `tests/sim/spells-actions.test.mjs` ·
  `tests/sim/gear-combat-wear.test.mjs` ·
  `tests/sim/gear-combat.test.mjs` ·
  `tests/sim/gear-state.test.mjs` ·
  `tests/sim/held-items.test.mjs` ·
  `tests/sim/extraction.test.mjs` ·
  `tests/sim/action-targets.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/testing.md` ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `foundations/decisions.md:8235-8257` D-175 ·
  `foundations/decisions.md:11684-11735` D-289 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:15200-15215` D-455 ·
  `foundations/decisions.md:11526-11593` D-305
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/balance/craftsman-start.test.mjs`, `tests/sim/craftsman-run.test.mjs`, `tests/sim/judging.test.mjs`, `tests/sim/spells-actions.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/held-items.test.mjs`, `tests/sim/extraction.test.mjs`, `tests/sim/action-targets.test.mjs`.
- **Depends on:** Slice 2 · Slice 3

### Slice 6 — quotations in the view's tests

- **Goal:** Every line `decision:` of these files quotes a sentence that stands in its decision today, after Slices 2 and 3 reworded the entries for the new names of the conditions; no assertion and no input changes. Where the quoted sentence is gone, the line quotes the sentence that took its place and that the test really holds. Titles and comments that name a condition take its new name from the table of the task's point 1. The foundation check still reports quotations in the test files of later slices.
- **Change:** `tests/view/spells-pick.test.mjs` ·
  `tests/view/suppressed-pick.test.mjs` ·
  `tests/view/held-items-bar.test.mjs` ·
  `tests/view/item-badges.test.mjs` ·
  `tests/view/world-goods.test.mjs` ·
  `tests/view/body-row-cells.test.mjs` ·
  `tests/view/world-area.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `tests/view/world-area.test.mjs:750-770` D-125 ·
  `tests/view/world-area.test.mjs:1120-1135` D-125 ·
  `foundations/decisions.md:11684-11735` D-289 ·
  `foundations/decisions.md:15200-15215` D-455 ·
  `foundations/decisions.md:9357-9383` D-125
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/spells-pick.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/held-items-bar.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/world-goods.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/world-area.test.mjs`.
- **Depends on:** Slice 3

### Slice 7 — a condition can hold in its second direction

- **Goal:** The game reads the second direction of every condition of today but „Zawsze”: a condition carries the optional key `opposite`, whose only value is `true` and which stands for the direction opposite to today's; a condition without the key keeps today's direction, and the identifiers of the kinds (`healthBelow`, `emptyPlace`, `awayFromCampfire` and the others) stay as they are. The opposite holds exactly where today's direction does not, save where there is nothing to ask about, where both are false: `opponentHealthBelow` outside combat, `natureEnergyBelow` of a character without nature energy, `attackPossibleWithin` during a fight. On a map with no attacks the opposite of `attackPossibleWithin` holds. No burning campfire is 0 minutes, so the opposite of `campfireLeftBelow` with 20 does not hold there. The opposite of `emptyPlace` for „Kieszeń” holds only when all three pockets are taken. `itemAtLeast` stays as it is and takes no `opposite`; Slice 19 removes it. Each condition with two directions names them in its data in a new field `directions`: the words of today's direction and of the opposite, which of them the switch shows first, and the joint before the word where there is one — „poniżej” / „co najmniej”; for `hereBelow` „mniej niż” / „co najmniej”; for `emptyPlace` „puste” / „zajęte”; for `awayFromCampfire` today's „nie ma” and the opposite „jest”, „jest” shown first, joined to the name by a colon, „Ognisko tutaj: nie ma”. `conditionName` of `element-words.ts` can take a direction and sets it after the label and before the number. Labels and descriptions do not change and no caller passes a direction yet, so the product shows nothing of this. `tests/sim/data.test.mjs`, which states whole entries of the data, may fail on the new field and is left for Slice 21. The failing test written first is `tests/sim/condition-directions.test.mjs`, each kind in both directions at, below and above its number, and the cases above.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/attack-cooldown.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/element-words.ts` ·
  `tests/sim/condition-directions.test.mjs` ·
  `tests/sim/element-words.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-59` To do, points 1 to 3 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `tests/sim/conditions.test.mjs` ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:8235-8257` D-175 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:7790-7816` D-142 ·
  `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/invariants.md:236-245` content-identifiers ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — the rule of what is false in both directions has to hold for every kind
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-directions.test.mjs`, `tests/sim/element-words.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/attack-possible.test.mjs`, `tests/sim/simulation-inputs.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it.
- **Depends on:** Slice 1 · Slice 2

### Slice 8 — a program with a second direction is admitted, saved and loaded

- **Goal:** The program check takes a condition with a second direction and the saved game holds it: a condition carries the optional key `opposite`, whose only value is `true` and which stands for the direction opposite to today's; a condition without the key keeps today's direction, and the identifiers of the kinds (`healthBelow`, `emptyPlace`, `awayFromCampfire` and the others) stay as they are. `program-check.ts` keeps `opposite: true` on every kind of today but `always` and `itemAtLeast`, and refuses it there and refuses any other value of it, on an edit and on a stored program alike; the range and the step are the same in both directions. The shape of the saved game changes, so `SAVED_GAME_VERSION` goes from 33 to 34, the full document of the current version in `saved-game-fixture.mjs` holds conditions with `opposite` in a rule, in a bracket and in a group's condition, and its comment says that until the change that raises it reaches a server the document may be rewritten under version 34 without a further raise, which Slices 10, 14 and 19 rely on. The outgoing document of version 33 stands whole and unchanged in the new `tests/sim/carried-document-33.mjs`, as `carried-document-32.mjs` holds that of 32, and `carried-versions.test.mjs` and `carried-fields.test.mjs` take it in. The failing test written first is `tests/sim/condition-direction-check.test.mjs`: what is admitted, what is refused, and a program with second directions saved and loaded as it was. `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, which state the number 33, are left failing for Slice 11.
- **Change:** `src/browser/sim/program-check.ts` ·
  `src/browser/sim/saved-game.ts` ·
  `tests/sim/condition-direction-check.test.mjs` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/carried-document-33.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-fields.test.mjs` ·
  `tests/sim/saved-game.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:131-133` Context, saved games ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/types.ts:25-75` Condition ·
  `tests/sim/carried-document-32.mjs:1-12` the comment of a kept document ·
  `tests/sim/saved-game.test.mjs:200-300` the document of the current version ·
  `tests/sim/saved-game.test.mjs:745-760` another version ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/decisions.md:4594-4610` D-546 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/invariants.md:1077-1085` save-version ·
  `foundations/invariants.md:887-895` saved-program-edit ·
  `foundations/invariants.md:897-905` copy-save ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — a trust boundary and the version of the save
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` and `src/browser/sim/saved-game.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-direction-check.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-save.test.mjs`.
- **Depends on:** Slice 7

### Slice 9 — the player reads the new names

- **Goal:** The conditions carry the names of the table of the task's point 1 as their labels, and every sentence that names a condition reads name, direction, number, target: „Temperatura poniżej 36,5 °C”, „Czas palenia ogniska poniżej 20 min”, „Ognisko tutaj: nie ma”, „Miejsce wyposażenia puste — Kieszeń”, „Zapas co najmniej 3 szt. · Patyk”. The direction words stand in the field `directions` of each condition's data, which Slice 7 added with the optional key `opposite: true` of a condition, absent in today's direction; `conditionName` of `element-words.ts` takes the direction. This covers the lines of the program and the description of a creature's rules. The band of a discovery and its entry of the chronicle give the name alone, with no direction, number or unit. The descriptions assume no direction, word for word: Temperatura „Porównuje temperaturę ciała postaci z liczbą.”; Sytość „Porównuje sytość postaci z liczbą.”; Zdrowie „Porównuje zdrowie postaci z liczbą.”; Energia natury „Porównuje energię natury postaci z liczbą.”; Miejsce wyposażenia „Sprawdza, czy wybrane miejsce wyposażenia jest puste, czy zajęte.”; Zapas „Porównuje liczbę sztuk przedmiotu w plecaku z liczbą.”; Tu leży „Porównuje liczbę sztuk zasobu na kafelku postaci z liczbą.”; Czas palenia ogniska „Porównuje z liczbą, ile minut popali się jeszcze najbliższe ognisko.”; Ognisko tutaj „Sprawdza, czy ognisko stoi na kafelku postaci.”; Zdrowie przeciwnika „Porównuje w walce zdrowie stworzenia z liczbą.”; Czas do możliwej napaści „Porównuje z liczbą, za ile minut stworzenie będzie mogło napaść.”; Zawsze as today. The order in the groups stays. `itemAtLeast`, today's „Mam co najmniej”, keeps its label and its sentence until Slice 19 merges it into „Zapas”; `rule-sentence.ts` and `combat-line.ts` handle a condition with an item without naming that kind. The failing test written first is `tests/view/condition-lines.test.mjs`; in it and in `combat-line.test.mjs` `itemAtLeast` is written `itemBelow` with `opposite: true`. Left failing on old names: `tests/sim/condition-tree.test.mjs`, `tests/sim/joined-program.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/sim/suppression-reasons.test.mjs` for Slice 15; `tests/sim/carried-programs.test.mjs` for Slice 11; `tests/view/condition-window.test.mjs`, `tests/view/chronicle.test.mjs` and `tests/view/discovery-band.test.mjs` for Slice 16; `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs` and `tests/view/gear-rule-panel.test.mjs` for Slice 17; `tests/view/rule-pick-view.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/tutorial-bracket.test.mjs`, `tests/view/archetype-band.test.mjs` and `tests/view/status-row.test.mjs` for Slice 18; `tests/sim/data.test.mjs` for Slice 21.
- **Change:** `src/browser/sim/data/conditions.ts` ·
  `src/browser/view/rule-sentence.ts` ·
  `src/browser/view/combat-line.ts` ·
  `src/browser/view/status-row.ts` ·
  `tests/view/condition-lines.test.mjs` ·
  `tests/view/combat-line.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/element-words.ts` ·
  `foundations/decisions.md:13775-13795` D-345 ·
  `foundations/decisions.md:9493-9508` D-487 ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the words of every condition at once, with a walk
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/condition-lines.test.mjs`, `tests/view/combat-line.test.mjs`, `tests/sim/descriptions.test.mjs`; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of a program with conditions of each group and of a discovery.
- **Depends on:** Slice 7 · Slice 8

### Slice 10 — the condition „Wolne miejsca w plecaku”

- **Goal:** The closed list holds a new kind `backpackRoomBelow`, „Wolne miejsca w plecaku”, in the group Plecak right after „Zapas”, with no target and no unit: it reads `backpackRoom` of `character.ts`, how many more pieces the backpack takes with the item worn on the back, never below 0, in both directions, „poniżej” being today's and „co najmniej” the one the key `opposite: true` stands for, both words in the field `directions` of its data. Its number runs from 0 to 50 in steps of 1 and starts at 1. Its description is, word for word, „Porównuje liczbę wolnych miejsc w plecaku z liczbą. Poniżej 1: plecak jest pełny.” It is revealed by the event `backpackFull`, as „Wyrzuć” is. The program check admits it in both directions, and `rule-conditions.ts` reads 0 as its lowest value, as of the other counts, so „poniżej 0” is a condition no value fulfils. The version of the save stays 34, raised by Slice 8, and no save of it stands outside this change. The register of `former-names.test.mjs` and the closed list of `program-closed-lists.test.mjs` name the new kind. The editor makes the condition from the data since Slice 1. The failing test written first is `tests/sim/free-places.test.mjs`: the condition at, below and above the number, with and without a hide carrier on the back, with a backpack over its height, what the check refuses, and the first full backpack bringing it with „Wyrzuć”. `tests/sim/discovery.test.mjs` and `tests/sim/data.test.mjs` may fail on the new kind and are left for Slice 21, `tests/sim/rule-pick-data.test.mjs` for Slice 20, `tests/view/program-editor.test.mjs` for Slice 19 and `tests/view/rule-pick-view.test.mjs` for Slice 19. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `types.ts` at `Condition` (about lines 52-54), `rule-conditions.ts` (about line 38), `program-check.ts` (about line 113).
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/sim/rule-conditions.ts` ·
  `tests/sim/free-places.test.mjs` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/program-closed-lists.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:42-42` To do, point 1, Wolne miejsca w plecaku ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:60-60` To do, point 4 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/character.ts:55-75` backpackRoom ·
  `foundations/decisions.md:7420-7447` D-64 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:9493-9508` D-487 ·
  `foundations/invariants.md:236-245` content-identifiers ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `foundations/invariants.md:226-234` simulation-inputs ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/free-places.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/descriptions.test.mjs`, `tests/sim/simulation-inputs.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the condition in the pick and in a line of the program.
- **Depends on:** Slice 1 · Slice 9

### Slice 11 — a carried condition keeps its direction and its name

- **Goal:** The reader of older saves can give a condition that left the data a successor with a direction. An entry of `former-names.ts` that says what an identifier became may also say `opposite: true`; the answer of `formerIdentifier` then carries it, a chain of entries combining the directions it passes; `carried-programs.ts` gives the condition that direction, keeps an `opposite: true` the document itself holds (Slice 8 already made this part, outside its *Change*; keep it), and names a condition it cannot keep by name, direction, number and target, as the program's lines do since Slice 9 — the label, then the word from the field `directions` of the condition's data, by `conditionName` of `element-words.ts`. The table itself gains no entry here: Slice 19 adds the one for `itemAtLeast`, and this slice tests the mechanism with made-up tables. The tests `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` state the current version as 34, which Slice 8 raised. The failing test written first is a case of `tests/sim/former-names.test.mjs` with a successor that carries a direction.
- **Change:** `src/browser/sim/data/former-names.ts` ·
  `src/browser/sim/former-names-lookup.ts` ·
  `src/browser/sim/carried-programs.ts` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/carried-programs.test.mjs` ·
  `tests/sim/saved-game-pieces.test.mjs` ·
  `tests/sim/saved-game-spells.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/element-words.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:10007-10022` D-547 ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/former-names.test.mjs`, `tests/sim/carried-programs.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`.
- **Depends on:** Slice 8 · Slice 9 · Slice 10

### Slice 12 — the mark „!” knows every condition and its opposite

- **Goal:** A rule whose conditions, with those of its group, hold a condition and its opposite that no value fulfils together gets the mark, with a sentence that says so. A condition's opposite is the same kind with the key `opposite: true`, which Slice 7 gave every kind but `always`. Two conditions of one kind and one target contradict where one is below a and the other at least b with b not below a; without a number they contradict where they are the two directions, of one place for `emptyPlace`. `itemAtLeast`, which Slice 19 removes, counts as the opposite of `itemBelow` until then. Covering by a „Wędruj” above and a threshold of stock read directions too: an opposite with a lower or equal number holds whenever one with a higher does, and `itemBelow` with `opposite` asks for pieces as `itemAtLeast` does. Where something is uncertain there is no mark, as today. The save keeps only the kind of a mark, so its shape does not change. Sentences, each after „Ta reguła nigdy nie ruszy.”: „Zdrowie nie może być naraz poniżej 30 i co najmniej 50.” and so for Temperatura, Sytość, Energia natury, Zdrowie przeciwnika, Czas palenia ogniska and Czas do możliwej napaści; „Zapas patyków nie może być naraz poniżej 3 i co najmniej 5.” as today; „Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.” (the resource's name first, as written in the data, also after „W warunku jej grupy ”); „Wolnych miejsc w plecaku nie może być naraz poniżej 1 i co najmniej 3.”, for the condition `backpackRoomBelow` that Slice 10 added; „Kieszeń nie może być naraz pusta i zajęta.” with „pusty i zajęty” for Tułów and „nie mogą być naraz puste i zajęte” for Nogi and Plecy; „Ognisko nie może naraz tutaj być i nie być.” Both in the group's condition: „W warunku jej grupy ” and the same sentence with a small letter. One in each: for stock today's two sentences; for every other, „Jej grupa działa przy warunku „Zdrowie poniżej 30 pkt”, a reguła przy warunku „Zdrowie co najmniej 50 pkt”.”, each quoted by `conditionSentence`. The code that chooses the words has a default for a kind with a number, so a later kind compiles. The failing test written first is `tests/sim/condition-contradictions.test.mjs`. `tests/sim/rule-conditions.test.mjs` and `tests/sim/rule-faults.test.mjs`, which state today's shape of a contradiction, are left failing for Slice 14. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `rule-faults.ts` (about lines 66, 112, 301). In `rule-conditions.ts`, `fulfillable` and `implies` read today `kind` and `value` only: they read `opposite` too, so that „co najmniej 0” of a count is a condition every value fulfils and gets no mark.
- **Change:** `src/browser/sim/rule-conditions.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `src/browser/view/rule-fault-words.ts` ·
  `tests/sim/condition-contradictions.test.mjs` ·
  `tests/view/rule-fault-words.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:63-66` To do, point 7 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the logic of three reasons over two directions
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-contradictions.test.mjs`, `tests/view/rule-fault-words.test.mjs`, `tests/view/rule-fault.test.mjs`, `tests/view/rule-fault-both.test.mjs`, `tests/sim/fault-marks.test.mjs`, `tests/sim/fault-marks-kept.test.mjs`; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the marks of a rule with such a pair and of a rule and its group.
- **Depends on:** Slice 9 · Slice 10

### Slice 13 — the switch of the direction in the editing of a rule and of a group

- **Goal:** In the editing of a rule and of a rule group the pick of a condition holds a switch of its direction, under the list of conditions and above the number and the target, on the computer and on the phone, labelled „Kiedy spełniony” and absent for a condition with no directions. A condition's second direction is the key `opposite: true`, absent in today's direction, and the words and the order of the two buttons stand in the field `directions` of its data. A change of direction changes the rule at once and keeps the number and the target; the button in force changes nothing; a condition freshly picked starts in today's direction; a bracket has no switch. The switch is the shared `ReactJoinedSwitch` in the present `rule-panel-field`, with no new style; its choice goes through the present `onChoose` as a new value of `RuleField`, `conditionDirection`, so `RulePanelView`, at 196 of the 200 lines D-425 allows a function, does not grow. The edit is `withConditionDirection` in `condition-edits.ts`, beside `withConditionItem`. The failing test written first is `tests/view/condition-direction-switch.test.mjs`, for a rule and for a group. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `rule-pick.tsx` (about line 250), `condition-edits.ts` (about line 257), `program-editor.ts` (about line 137).
- **Change:** `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-pick.tsx` ·
  `src/browser/view/rule-panel.tsx` ·
  `src/browser/view/program-editor.ts` ·
  `tests/view/condition-direction-switch.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:54-57` To do, point 2 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:11834-11855` D-306 ·
  `foundations/invariants.md:247-261` program-rule-pick ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — a control of two screens near the limit of a function, with a walk
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/condition-direction-switch.test.mjs`, `tests/view/condition-edits.test.mjs`, `tests/view/rule-panel.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of point 2 of the task, with keyboard and focus.
- **Depends on:** Slice 9 · Slice 12

### Slice 14 — fixtures and reference programs write „Zapas co najmniej”

- **Goal:** The shared inputs of the tests hold no `itemAtLeast`: the condition is written `itemBelow` with `opposite: true` and the same item and number, which the game reads alike since Slices 7, 8 and 12. In `reference-programs.mjs` the helper `itemAtLeast` returns that shape and keeps its name and its uses, so the programs decide as before; Slice 23 proves it by `sweep`. In the document of `saved-game-fixture.mjs` the known conditions lose `itemAtLeast`, `itemBelow` being known there. `balance/describe.mjs` writes name, direction, number and target of a condition, the words from the field `directions` of its data. `rule-conditions.test.mjs` and `rule-faults.test.mjs` state the general shape of a contradiction that Slice 12 gave, and their lines `decision:` quote D-305 as Slice 2 reworded it.
- **Change:** `balance/describe.mjs` ·
  `tests/balance/progression-archetype.test.mjs` ·
  `tests/sim/reference-programs.mjs` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/saved-game.test.mjs` ·
  `tests/sim/fault-marks-fixture.mjs` ·
  `tests/sim/fault-marks-kept.test.mjs` ·
  `tests/sim/saved-game-suppression.test.mjs` ·
  `tests/sim/rule-conditions.test.mjs` ·
  `tests/sim/rule-faults.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:70-70` To do, point 9 ·
  `guidelines/coding.md` ·
  `guidelines/coding-balance-instrument.md` ·
  `guidelines/testing.md` ·
  `tests/sim/saved-game.test.mjs:205-300` the document of the current version ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `foundations/part_map.md:133-143` balance-tools
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/saved-game.test.mjs`, `tests/sim/fault-marks-kept.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`, `tests/sim/rule-conditions.test.mjs`, `tests/sim/rule-faults.test.mjs`, `tests/sim/rule-faults-reference.test.mjs`, `tests/balance/progression-archetype.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/agreement.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice.
- **Depends on:** Slice 11 · Slice 12

### Slice 15 — the example of the tutorial and the simulation's tests take the new names

- **Goal:** The example of a bracket in the tutorial reads „Zapas co najmniej 1 szt. · Patyk”, written in `hints.ts` as `itemBelow` with `opposite: true` and the number 1, with the same marks beside its conditions. In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. A reason such as „jeszcze nieodkryte: …” gives the name alone. `program-closed-lists.test.mjs` also refuses `opposite` on `always`. The failing test written first is `tests/sim/hints.test.mjs`. `tests/view/tutorial-bracket.test.mjs` is left failing for Slice 18.
- **Change:** `src/browser/sim/data/hints.ts` ·
  `tests/sim/hints.test.mjs` ·
  `tests/sim/condition-tree.test.mjs` ·
  `tests/sim/joined-program.test.mjs` ·
  `tests/sim/order-run.test.mjs` ·
  `tests/sim/gone-parts.test.mjs` ·
  `tests/sim/program-closed-lists.test.mjs` ·
  `tests/sim/simulation-inputs.test.mjs` ·
  `tests/sim/rule-signs.test.mjs` ·
  `tests/sim/suppression-reasons.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/testing.md` ·
  `guidelines/coding-content-data.md` ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/hints.test.mjs`, `tests/sim/condition-tree.test.mjs`, `tests/sim/joined-program.test.mjs`, `tests/sim/order-run.test.mjs`, `tests/sim/gone-parts.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/simulation-inputs.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/sim/suppression-reasons.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the window of the first bracket.
- **Depends on:** Slice 9 · Slice 11 · Slice 13

### Slice 16 — the view's tests take the new names, first part

- **Goal:** In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. The band of a discovery and its entry of the chronicle give the name alone. Since Slice 13 the pick of a condition also holds the label „Kiedy spełniony” with its switch, so the expected lists of labels in `condition-window.test.mjs` or `rule-pick-view.test.mjs` take it in.
- **Change:** `tests/view/condition-window.test.mjs` ·
  `tests/view/condition-frames.test.mjs` ·
  `tests/view/gone-part-edits.test.mjs` ·
  `tests/view/rule-picks.test.mjs` ·
  `tests/view/discovery-band.test.mjs` ·
  `tests/view/chronicle.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/view/chronicle.test.mjs:25-50` the band of a discovery ·
  `tests/view/chronicle.test.mjs:690-705` the entry of a discovery
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/condition-window.test.mjs`, `tests/view/condition-frames.test.mjs`, `tests/view/gone-part-edits.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/discovery-band.test.mjs`, `tests/view/chronicle.test.mjs`.
- **Depends on:** Slice 9 · Slice 13

### Slice 17 — the view's tests take the new names, second part

- **Goal:** In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. `item-at-least-editor.test.mjs` checks „Zapas” in its second direction: Patyk and 8 at first in both directions, the range from 0 to 50 and the items of the backpack the character knows as its targets. A test that lists the conditions of the pick or walks through every kind of condition leaves out `itemAtLeast`, which the pick still shows until Slice 19, and holds „Wolne miejsca w plecaku” after „Zapas”, which Slice 10 added; where it lists the whole pick, in `tests/view/program-editor.test.mjs`, it is left failing for that slice. The lines `decision:` of these files quote the sentences Slice 2 reworded.
- **Change:** `tests/view/program-editor.test.mjs` ·
  `tests/view/rule-editor.test.mjs` ·
  `tests/view/item-at-least-editor.test.mjs` ·
  `tests/view/gear-editor.test.mjs` ·
  `tests/view/gear-rule-panel.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/view/program-editor.test.mjs:165-200` the conditions of a group ·
  `tests/view/program-editor.test.mjs:828-870` the first item ·
  `tests/view/program-editor.test.mjs:940-955` every kind ·
  `tests/view/program-editor.test.mjs:1228-1295` the groups of the pick ·
  `tests/view/program-editor.test.mjs:2150-2190` the sentences ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:11737-11762` D-290
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/rule-editor.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice.
- **Depends on:** Slice 9 · Slice 13

### Slice 18 — the view's tests take the new names, third part

- **Goal:** In the tests of this slice `itemAtLeast` is written `itemBelow` with `opposite: true` and the same item and number, and its sentence reads „Zapas co najmniej 5 szt. · Patyk”; the expected names, directions and sentences come from the table of the task's point 1, and what a test checks does not get weaker. The band of a discovery gives the name alone, and a reader of the pick finds the switch „Kiedy spełniony” that Slice 13 added. The list of the backpack's conditions in `rule-pick-view.test.mjs` is „Zapas” and „Wolne miejsca w plecaku”, so that file is left failing for Slice 19, which takes „Mam co najmniej” off the pick. Since Slice 13 the pick of a condition also holds the label „Kiedy spełniony” with its switch, so the expected lists of labels in `condition-window.test.mjs` or `rule-pick-view.test.mjs` take it in.
- **Change:** `tests/view/rule-pick-view.test.mjs` ·
  `tests/view/rule-editing.test.mjs` ·
  `tests/view/rule-panel-descriptions.test.mjs` ·
  `tests/view/tutorial-bracket.test.mjs` ·
  `tests/view/condition-edits.test.mjs` ·
  `tests/view/archetype-band.test.mjs` ·
  `tests/view/status-row.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/view/rule-editing.test.mjs:335-372` the sentence of a rule
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/rule-editing.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/tutorial-bracket.test.mjs`, `tests/view/condition-edits.test.mjs`, `tests/view/archetype-band.test.mjs`, `tests/view/status-row.test.mjs`.
- **Depends on:** Slice 13 · Slice 15

### Slice 19 — „Mam co najmniej” becomes „Zapas”

- **Goal:** The kind `itemAtLeast` is gone from the closed list, and `former-names.ts` says it became `itemBelow` with `opposite: true`, so the reader of older saves, which Slice 11 taught to carry a direction, turns a program's „Mam co najmniej 5 szt. · Patyk” into „Zapas co najmniej 5 szt. · Patyk”. A player who knew „Zapas poniżej” or „Mam co najmniej” knows „Zapas”, once. A document of version 34 that names `itemAtLeast` is refused, as any kind off the list; the version stays 34, since no save of it stands outside this change. „Zapas” is revealed by the first finished exploration in both directions, and the first piece of an ingredient brings no condition. No file of `src/` or `balance/` names `itemAtLeast` but `former-names.ts`; the view names it nowhere since Slices 1 and 9. `program-closed-lists.test.mjs` leaves the kind out. The failing test written first is a case of `tests/sim/former-names.test.mjs`. Left failing: `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/item-at-least.test.mjs`, `tests/sim/extraction-discovery.test.mjs` and `tests/sim/data.test.mjs` for Slice 21, `tests/sim/rule-pick-data.test.mjs` for Slice 20, and `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-fields.test.mjs`, whose kept documents hold the old kind, for Slice 22. The comment in `types.ts` at about line 48, which names a condition by an old name, takes the new one. Comments in `rule-conditions.ts` (about lines 35 and 148) and `data/conditions.ts` (about lines 98 and 195) that name a condition by an old name take the new one.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/data/former-names.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/sim/understanding.ts` ·
  `src/browser/sim/rule-conditions.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/program-closed-lists.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:41-41` To do, point 1, Zapas ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:50-51` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:62-62` To do, point 6 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — a trust boundary and a kind that leaves the closed list
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/rule-conditions.test.mjs`, `tests/sim/rule-faults.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/balance/agreement.test.mjs`; `git grep -n itemAtLeast -- src balance`, whose matches stand in `former-names.ts` alone; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the pick of a condition of the backpack.
- **Depends on:** Slice 11 · Slice 14 · Slice 15 · Slice 17 · Slice 18

### Slice 20 — „Zdrowie” comes with the first moss or the first attack

- **Goal:** What reveals one thing may be a list of events in its data, the first that happens revealing it: `revealedBy` of a condition takes one event or a list. „Zdrowie” is revealed by the first gathered moss or by the first attack of any creature, and an attack after the moss does not bring it again. Every reader of `revealedBy` of a condition reads both forms: what a game minute reveals, the note of the first chill, and the completing of the Understanding of a carried game, where any event of the list that a held thing proves is enough. A thing with one event keeps its form. The failing test written first is `tests/sim/condition-discovery.test.mjs`: moss first, attack first, each once, and an older save whose player did not know the condition getting it at the next such event. `rule-pick-data.test.mjs` names the groups of today's conditions, „Zapas” and „Wolne miejsca w plecaku” in Plecak, and its line `decision:` quotes D-290 as Slice 2 reworded it. `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs` and `tests/sim/data.test.mjs` are left failing for Slice 21.
- **Change:** `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/understanding.ts` ·
  `src/browser/sim/completed-understanding.ts` ·
  `tests/sim/condition-discovery.test.mjs` ·
  `tests/sim/completed-understanding.test.mjs` ·
  `tests/sim/rule-pick-data.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:61-61` To do, point 5 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:129-131` Context, moss and discovery ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/revealing-events.ts` ·
  `src/browser/sim/data/revelations.ts` ·
  `foundations/decisions.md:9385-9443` D-128 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:4612-4632` D-548 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/invariants.md:1217-1225` understanding-order ·
  `foundations/invariants.md:1447-1455` first-exploration-discovery ·
  `foundations/invariants.md:1207-1215` loop-run-knowledge ·
  `foundations/invariants.md:1457-1465` new-account-first-pass ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — every reader of what reveals a thing
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-discovery.test.mjs`, `tests/sim/completed-understanding.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/carried-save.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the band and the chronicle at the first moss.
- **Depends on:** Slice 19 · Slice 10

### Slice 21 — the tests of discovery and of the data say what the game reveals now

- **Goal:** The tests of this slice state what the game does since the earlier slices: the first finished exploration brings „Zapas”, whose kind is `itemBelow`, and the first piece of an ingredient brings „Wytwórz” with no condition; the first gathered moss brings „Zdrowie” with the bandage, and the first attack brings it only where no moss did; the first full backpack brings „Wolne miejsca w plecaku” (`backpackRoomBelow`) with „Wyrzuć”. `item-at-least.test.mjs` checks „Zapas” in its second direction, `itemBelow` with `opposite: true`, from 0 to 50 and from 8 at first. `data.test.mjs` names each condition by its new name, its words of direction and its group. Each line `decision:` quotes the sentence that stands in its decision since Slices 2 and 3.
- **Change:** `tests/sim/discovery.test.mjs` ·
  `tests/sim/craft-and-tend.test.mjs` ·
  `tests/sim/summon.test.mjs` ·
  `tests/sim/data.test.mjs` ·
  `tests/sim/item-at-least.test.mjs` ·
  `tests/sim/extraction-discovery.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-62` To do, points 1 to 6 ·
  `guidelines/coding.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/data/conditions.ts` ·
  `tests/sim/data.test.mjs:685-692` Wędruj ·
  `tests/sim/data.test.mjs:825-890` Czas do możliwej napaści, Wyrzuć ·
  `tests/sim/data.test.mjs:918-930` the wolf ·
  `tests/sim/data.test.mjs:968-1126` groups, labels, units and health ·
  `tests/sim/data.test.mjs:2255-2320` what an event brings ·
  `tests/sim/data.test.mjs:2475-2565` what reveals each thing ·
  `tests/sim/data.test.mjs:2625-2700` numbers ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:9559-9572` D-958
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/item-at-least.test.mjs`, `tests/sim/extraction-discovery.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, with no error.
- **Depends on:** Slice 3 · Slice 20

### Slice 22 — proof that carried programs decide as before

- **Goal:** A program of a save of version 33 with every kind of condition of that version, in a rule, in a bracket and in a group's condition, decides after the carrying as it did before, in a manual map run and in an earning loop started with it after the carrying, since a carried game ends the run and the loops under way (D-546). The expected decisions are worked out from the old meaning of each kind, written in the test — below the number, at least the number for `itemAtLeast`, no campfire on the tile, an empty place — and not read from the new code; they may be confirmed on a worktree of the base. A player of the older save who knew only „Zapas poniżej”, only „Mam co najmniej” or both knows „Zapas” once, and every other known condition stays known. A document kept whole in the tests of the carried versions holds `itemAtLeast`, which the reader now gives as `itemBelow` with `opposite: true`; `carried-versions.test.mjs` and `carried-fields.test.mjs` expect that, and no kept document changes. The test is `tests/sim/carried-decisions.test.mjs`. Where it shows a fault of the reader, the fault is mended in `carried-programs.ts`.
- **Change:** `src/browser/sim/carried-programs.ts` ·
  `tests/sim/carried-decisions.test.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-fields.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:133-133` Context, what a carried game ends ·
  `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/carried-save.ts:520-610` what stays known ·
  `tests/sim/program-fixture.mjs` ·
  `src/browser/sim/data/former-names.ts` ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/decisions.md:4594-4610` D-546 ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/invariants.md:1207-1215` loop-run-knowledge
- **Model:** same — the promise to the players' saved programs
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/carried-decisions.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-programs.test.mjs`, `tests/sim/carried-combat-set.test.mjs`, `tests/view/page-carried-save.test.mjs`.
- **Depends on:** Slice 19 · Slice 20

### Slice 23 — the reference programs give the same results as before

- **Goal:** Every reference program, played on its own map on the seeds 1-500 with the same flags, gives with this change the file of results it gave on the base `a4ce2d949de5629a41ea07c4f17fba260478d573`, byte for byte. The side before is measured in a worktree of the base in this slice's own directory for working copies, with its `.the-way` populated and `npm ci` run through the shared queue; the side after on the finished change. The list of commands, one for each program of `REFERENCE_PROGRAM_MAPS`, is made once and used for both sides, with the overlay for `slopeFlintCamp`; the result holds the name of a program and not its conditions, so files may be compared whole. The report gives the commands, the number of programs compared and each difference. A difference is a fault of the change: it is reported with the program, the seed and the first diverging decision and goes back to the orchestrator, and no number of the game is changed to hide it. The three test files take the new names of the conditions in comments and titles only.
- **Change:** `tests/sim/branch-condition.test.mjs` ·
  `tests/sim/pick-reading.test.mjs` ·
  `tests/sim/pressure.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:70-70` To do, point 9 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `.claude/skills/loop2-balance/SKILL.md:710-760` A rebuild of the simulation ·
  `tests/sim/reference-programs.mjs:1995-2100` REFERENCE_PROGRAM_MAPS ·
  `foundations/invariants.md:1497-1505` instrument-game-agreement
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each side of the `sweep` as the section „A rebuild of the simulation” gives it, in the background through `python ../../heavy/heavy.py -- <command>`, expected to take several to a dozen or so minutes a side, an estimate of that section and not a measurement, with `npm ci` for the base besides; `cmp` of each pair of files; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/branch-condition.test.mjs`, `tests/sim/pick-reading.test.mjs`, `tests/sim/pressure.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, with no error.
- **Depends on:** Slice 21 · Slice 22

### Slice 24 — the entries say which tests check them

- **Goal:** The *Verification* parts of D-151, D-376 and D-459 say what the tests check today: `tests/sim/condition-directions.test.mjs` checks the second direction of the conditions and that both are false where there is nothing to ask about, so the sentences saying no test checks „co najmniej” or „zajęte” no longer hold. Nothing else of the entries changes. Also, where today's statement of a decision (not *Rejected*, not *Rationale* that tells of the past) still names a condition by an old name, it takes the new one: look at about lines 7844, 8092, 9896, 11445, 11507, 11511, 11555, 11584, 11733, 11750; a sentence of the game quoted with its direction stays as it is. The *Verification* of D-376 and of D-121 also no longer says that no test checks „Wolne miejsca w plecaku” where `tests/sim/free-places.test.mjs` checks it. The *Verification* of D-549 also no longer says that no test checks a successor with a direction, where `tests/sim/former-names.test.mjs` and `tests/sim/carried-programs.test.mjs` check it. The *Verification* of D-305 also no longer says that no test checks the mark for conditions other than „Zapas”, where `tests/sim/condition-contradictions.test.mjs` checks it. The *Verification* of D-306 also no longer says that no test checks the switch of the direction, where `tests/view/condition-direction-switch.test.mjs` checks it. In general: every *Verification* part of the decisions this change revised (D-121, D-128, D-143, D-151, D-305, D-306, D-376, D-423, D-459, D-491, D-549, D-288) that says no test checks something a test of this change now checks is put right, D-143 (no second „Zdrowie” after the moss, `tests/sim/condition-discovery.test.mjs`) and D-423 (one „Zapas” starting with 8, `tests/sim/item-at-least.test.mjs`) among them; open the tests to see what they check.
- **Change:** `foundations/decisions.md`
- **Read:** `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `tests/sim/condition-directions.test.mjs` ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `tests/sim/free-places.test.mjs` ·
  `foundations/decisions.md:9144-9215` D-121
- **Model:** same — a foundation entry
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, with no error.
- **Depends on:** Slice 23

### Slice 25 — the comments that keep old names and one list of a test

- **Goal:** The comments of `element-words.ts` (about line 43), `gear-places.ts` (about line 16) and `rule-picks.ts` (about lines 345 and 362) that name a condition use its new name from the table of the task's point 1. `tests/sim/condition-direction-check.test.mjs` says its list `REVERSIBLE` holds one condition of each kind that has a second direction: it holds `backpackRoomBelow` too, which Slice 10 added. The piece „the word of the direction with its joint, taken from `directions`” stands twice, as `directionPiece` in `src/browser/view/rule-sentence.ts` and inside `conditionWords` of `src/browser/sim/carried-programs.ts`: it stands once, in the simulation, and both use it, with no change of what either writes. `guidelines/coding-content-data.md` (about lines 69-74) says what a `became` row of the former names gives: it says too that a row of a condition may name a direction. The comment of `rule-sentence.ts` at about line 104 that names a condition by an old name takes the new one. `guidelines/styleguide-browser-view.md` (about line 989) lists what an open row of a condition unfolds as the pick of the condition, the number and the target: it names the switch of the direction too, between the pick and the number.
- **Change:** `src/browser/sim/element-words.ts` ·
  `src/browser/sim/gear-places.ts` ·
  `src/browser/view/rule-picks.ts` ·
  `tests/sim/condition-direction-check.test.mjs` ·
  `src/browser/view/rule-sentence.ts` ·
  `src/browser/sim/carried-programs.ts` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md`
- **Model:** same — kept with the cycle's class
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; `python ../../heavy/heavy.py -- npm test -- tests/sim/condition-direction-check.test.mjs`, and likewise `tests/sim/carried-programs.test.mjs` and `tests/view/condition-lines.test.mjs`.
- **Depends on:** Slice 23

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: names, directions, descriptions, order, exact opposites | Slices 7, 9, 10, 19; their tests in Slices 15-18 and 21 |
| To do 2: the switch in the editing of a rule and of a group | Slice 13; Foundation entries, rows 1, 2 and 15 |
| To do 3: both directions false where there is nothing to ask about | Slice 7; Foundation entries, rows 3 and 9 |
| To do 4: „Wolne miejsca w plecaku” | Slice 10; Foundation entries, rows 3 and 4 |
| To do 5: „Zdrowie” with the first moss or the first attack | Slice 20; Foundation entries, rows 4, 5 and 10 |
| To do 6: „Zapas” with the first finished exploration | Slices 19 and 21; Foundation entries, rows 4 and 7 |
| To do 7: the mark „!” and its sentences | Slice 12; Foundation entries, row 6 |
| To do 8: saved programs carried and deciding as before, what the player knows | Slices 8, 11, 19 and 22; Foundation entries, row 14 |
| To do 9: the reference programs in the new conditions, the same `sweep` | written in Slice 14, proved in Slice 23 |
| To do 10: the band of a discovery, the chronicle, a creature's rules, the mark „!”, the tutorial | Slice 9; Slice 12 for the mark; Slice 15 for the tutorial; Slices 16 and 18 for their tests |
| Settlements to record, rows 1-8 | Foundation entries, rows 1-7 |
| Settlements to record, row 9 | Foundation entries, row 8, made by Slices 7, 9 and 10 |
| Old names in 28 decisions | Slices 2 and 3; their quotations in the tests in Slices 4-6, 14, 15, 17, 20 and 21 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The second direction is an optional key `opposite: true` on a condition, absent in today's direction, and the identifiers of the kinds stay | New neutral identifiers with a field of direction on every condition: about 130 test files, every kept document and an entry of former names for each kind | The identifiers go on saying „Below” under neutral names; a later rename goes through the former names and a raise of the version |
| `itemAtLeast` leaves the data and becomes `itemBelow` with `opposite`; `backpackRoomBelow` is the new kind | „Zapas” kept as two kinds under one name: two entries of the data for one line of the pick | A kind that left is never used again for something else |
| The words of both directions, which button stands first and the joint stand in each condition's data | A table in the view: the reader of older saves and the balance instrument could not name a direction | The words move, with four readers |
| `fittedPlaces` and `placeHasEmptySlot` leave `program.ts` (797 of 800 lines of code) before about 14 lines are added: 10 for the second direction, 4 for the free places | The number of a condition moved out: eleven files, over the limit of a slice | One more small file |
| The editor stops naming kinds of condition with an item or a number one by one in Slice 1, so the kind that comes and the kind that goes need no file of the view | The same two files opened again in Slices 10 and 19, each then over the reading limit with the styleguide | The editor offers a later kind it was not looked at for |
| The version of the save goes up once, to 34, with the first slice that admits `opposite`, and stays through the later slices | A raise with each slice: kept documents of versions no player ever had | A save made by an unmerged build of this branch is refused |
| Entries first, in two slices, and the quotations in the tests put right in the slices that open those files; the foundation check reports only named quotations until Slice 21 | Each decision in one slice with all its quoting tests: at least two slices more, and D-151 and D-376 do not fit one slice even so | A wrong quotation is seen first at Slice 21 |
| Sentences the task gives no pattern for: resources on the tile, free places, places of a masculine or plural name, one condition in the rule and one in its group | The one pattern for all: „Wolne miejsca w plecaku nie może być” is no Polish sentence | Words in one file of the view and its test |
| The descriptions of the conditions are those of the mock-up the person saw, `telefon.png`; „Ognisko tutaj” keeps the description the mock-up gave to „Ognisko” | New descriptions | A change of data alone |
| The switch goes through the present choice of a field of the rule panel, with no new style | A new call through `RulePanelView`, 196 of 200 lines | A slice of its own that splits that function |
| The proof by `sweep`, both sides, stands in the last slice, the side before in a worktree of the base | The side before measured at the start: the commands and flags would be worked out twice | A difference is found late; it names the program and the seed, and the slices are separate commits |
