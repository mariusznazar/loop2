# Handoff: the writer of the plan's Foundation entries (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Your stage: the foundation step. Read .the-way/task-cycle/skill/foundation_step.md whole and follow it; .the-way/task-cycle/change/SKILL.md gives commits and the report. An element's skill that it names you read at the path it gives.
Write the entries of the table below and nothing else; they are all changes of current entries. Commit them on the task branch.

Your sources: .runs/task-cycles/ubrania-na-postaci/task.md — the sections *Decisions in play* (the sentences of the approved project definition, each with what part of it this task writes), *Settlements to record* and *Questions to settle*; .runs/task-cycles/ubrania-na-postaci/spec.md — whole (read its *Foundation entries* and decisions 4, 5a and 6). The words of the task's sentences on D-389: the clearing keeps today's wording; the campfire is the new campfire 1 and the forest the present one, so what D-389 says of them stays true.
Sentences that tasks 3, 6, 7, 8 and 15 already wrote into these entries stay; add to the current wording.
The entries D-446 and D-322 come from the spec, so they take the mark the cycle's where they go beyond a row or a projected entry.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/foundation-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/foundation/

Guidelines: guidelines/testing.md (the rule on changing an existing test) — only for the quotations you bring up in tests.

## The plan's table, word for word

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves | decision, changed | projected entry of the task, in part (no weapon in the hand); row 2 of *Settlements to record*; the spec | Slices 4, 6, 11, 12, 13, 14, 16, 17, 18, 19 |
| 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another | decision, changed | projected entry of the task, in part; row 1 of *Settlements to record*; the spec | Slices 2, 3, 7, 8, 9, 21 |
| 3. D-389 | decision, changed | projected entry of the task, in part (its clearing keeps today's wording) | Slice 16 |
| 4. D-445 | decision, changed | projected entry of the task, in part (the five places) | Slice 18 |
| 5. D-446 | decision, changed | the spec | Slices 17, 18, 19 |
| 6. D-322 | decision, changed | the spec | Slices 12, 13 |
| 7. D-271 | decision, changed | projected entry of the task, in part (what they wear) | Slices 7, 8, 9 |
| 8. D-550 | decision, changed | projected entry of the task, in part (and what it wears) | Slices 15, 16, 17, 18, 19 |
| 9. D-720 | decision, changed | projected entry of the task, in part (each item worn at the five places) | Slices 4, 9 |
| 10. scene-picture-coverage | invariant, changed; its check is the test of Slice 9 | projected entry of the task, in part (the five places) | Slice 9 |

The agent of this step also brings the quotation of each line `decision:` in `tests/` that cites a
sentence it rewords to the new words, touching nothing else in the test, so that the foundation check
is clean from the first slice on. The quotations at risk stand in `tests/mage-sprites.test.mjs` and
`tests/craftsman-sprites.test.mjs` (D-539), `tests/view/character-parts.test.mjs` (D-446),
`tests/view/character-screen.test.mjs` (D-446, D-445, D-550), `tests/view/fight-coverage.test.mjs`
(D-720) and `tests/view/camp-picture.test.mjs` and `tests/view/tutorial-picture.test.mjs` (D-389,
D-271). What such a test asserts changes in the slice that changes the code.

