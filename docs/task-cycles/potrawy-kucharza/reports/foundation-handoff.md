# Handoff — Foundation entries

Stage: the foundation step of the planned route: write the entries of the plan's *Foundation entries*, nothing else. No code, no tests of the product.
Agent directory for working copies: .runs/foundation/
Method: .the-way/task-cycle/change/SKILL.md, and .the-way/task-cycle/skill/foundation_step.md (read each whole; the SKILL.md of an element only when you write an entry of it, at the path foundation_step.md gives; a skill named by its name alone is read as a file).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Read: the frozen task .runs/task-cycles/potrawy-kucharza/task.md (whole; the words of its *Settlements to record* stand in its section of that name), and the plan .runs/task-cycles/potrawy-kucharza/plan.md: its *Foundation entries* below and, for what each entry's slices will do, its Slices and Choices.
Commit your entries by path with a message in English in the form of the repository's commits.
Report path: .runs/task-cycles/potrawy-kucharza/reports/foundation-report.md — the input of the cycle's scripts, so write it as a file. Give for each entry its row in the plan's table, its identifier and its meaning sentences, and name places outside the files of your entries that still state what you altered.

## From the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| „How does one dish differ from another?”: the two dishes, their numbers and the rule that only the dish eaten last works | decision, new | projected entry; Settlements to record, row 1 | Slices 2, 13, 16, 18, 19 |
| The fire of a cooking: it has to burn at the start of each cooking, with one try on embers for each lighting | decision, new | Settlements to record, row 2 | Slices 3, 4, 9, 14, 16 |
| Dishes are counted and hold no numbers of their own | decision, new | Settlements to record, row 3 | Slices 2, 6, 14 |
| D-376: every character has the condition „Działanie potrawy” | decision, changed | Settlements to record, row 4 | Slices 11, 15 |
| D-121 and D-1017: the meeting of the cook reveals the cooking, both dishes and the condition | decision, changed | Settlements to record, row 5 | Slices 2, 3, 11 |
| D-1005: a dish eaten at the camp does not go into a map run | decision, changed | To do, item 6 | Slices 10, 16 |
| D-1004: neither hunger nor a fire that went out stops a cooking as work; a character with no camp program eats a dish last | decision, changed | To do, item 6 | Slices 15, 16 |
| D-479 and D-495: the tree „Gotowanie” of the cook alone, its thresholds, tiers and prices | decision, changed | To do, item 7 | Slice 6 |
| D-496: the branches of „Gotowanie” | decision, changed | To do, item 7 | Slices 6, 14 |
| D-58: the brew under the cap of 70 %, the soup and the fall of satiety, the minutes of combat | decision, changed | To do, items 2 and 3 | Slices 13, 16 |
| D-289 and D-290: the two actions, the condition, their groups and places | decision, changed | To do, items 1 and 5 | Slices 3, 4, 11 |
| D-988: what „Działanie potrawy” and „Zapas” of a dish suggest | decision, changed | To do, item 5 | Slices 11, 20 |
| D-992: the closed lists of a camp program with the two actions and the condition; D-196: „Ugotuj garnek” by any character that bought the branch | decision, changed | To do, item 6 | Slices 15, 21 |
| D-337 and D-450: the second line under satiety and temperature, and the sentences of the explanations | decision, changed | To do, item 4 | Slice 18 |
| D-344: the entry of a dish that another one replaced | decision, changed | To do, item 4 | Slice 19 |
| D-447 and D-1009: the working dish on the card, and the portions cooked in the report | decision, changed | To do, item 6 | Slices 16, 23 |
| The titles of the icons `camp-cooking-pot`, `cauldron` and `teapot-leaves` on their pages | environment facts, three new | To do, item 9 | Slices 2, 3, 5 |
| `icon-credits`: „Rests on” gains the three facts of Foundation entries, row 17; check: `tests/view/icon-credits.test.mjs` | invariant, changed | To do, item 9 | Slice 5 |

The new decisions of the first three lines of the table go into the section "Gathering, campfire and backpack" of the log (`foundations/decisions.md:7331-7665`). D-22, D-68, D-69, D-126, D-193, D-206, D-438, D-477, D-493, D-711, D-720, D-770, D-982 and D-989 stay as they are; D-380 stays too, since „ognisko przed składnikami” is the order it already gives.
