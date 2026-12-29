# Handoff — the return step

Stage: step 11 of the task cycle, the return step. Read .the-way/task-cycle/skill/return_step.md and follow it, with .the-way/task-cycle/change/SKILL.md for how you commit and report.
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Do not merge main.
Task (frozen): .runs/task-cycles/potrawy-kucharza/task.md. Range of the change: `aa9dd939...HEAD` (main as last taken). Head now: e10c8c8a4.
Foundation entries are written only as .the-way/task-cycle/skill/foundation_step.md and the element skills give.
Report path: .runs/task-cycles/potrawy-kucharza/reports/return-step-report.md — write it as a file. Commit by path.

## Left to you by the reviews (read .runs/task-cycles/potrawy-kucharza/reports/review-whole-report.md, Minor 10, and .runs/task-cycles/potrawy-kucharza/reports/review-fix-whole-report.md)
- The *Verification* of D-1023 to D-1027, D-376, D-450, D-1004, D-290 and D-988 still says that no test checks parts which tests now check; look at the other entries the change writes the same way. The plan and slice 1 left temporary pairs of examples: remove what a test now holds.
- D-487 lists where a thing comes from without „Ugotuj”, which src/browser/view/knowledge-facts.ts now prints.

## The foundation entries the plan named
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
