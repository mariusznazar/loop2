# Report — the return step (zaklinanie)

**Status:** done with concerns. The concerns are all for the merge of `main`, which is not this step's.

## Commits

- `4193e145` docs: :memo: write into the styleguide the ellipsis of „Teraz” on a phone and name D-509 for the frame of the temperature cell (on top of `d7a70219`, not pushed). 3 files, `guidelines/styleguide-browser-view.md`, `src/browser/run-screen.css`, `src/browser/view/body-row-cells.tsx`.

## Comparison

I compared the binding sentences of D-790 to D-794 and of D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-327, D-337, D-379, D-380, D-450, D-467, D-470, D-471, D-477, D-495, D-496, D-497, D-509, D-548 and D-582 with the product code of `6f6a61a5..d7a70219`, and read the glossary term `enchantment`, the four environment facts and the line of `icon-credits`. I found no binding sentence that the code contradicts, and changed no entry.

- **D-128** (choice P1 of the cycle): no sentence added. Its list of kinds of revealing event is given by "such as", the crafting of any item of a list stands in D-121, and the event stands in the data beside the actions.
- **Also found by search and left as they are:** D-177, D-193, D-443, D-479 and D-334, D-335, D-336, D-396 (slice 20). The change makes none of their sentences untrue.
- **Verification fields:** I spot-checked D-71, D-120, D-791 and D-794 against the titles of the test cases and found nothing claimed that no test names. I did not read the test bodies again; `review-fix-whole-report.md` compared them.
- **Part map:** the new files fall under the existing patterns of `simulation` and `browser-view`; the foundation check reports no error.

## Settlements and the place each went to

Rows of *Settlements to record*, as the foundation step wrote them and as this step checked them:

| Row | Place |
|---|---|
| 1, 5, 7 (with D-144), 10, 11, 18, 19 | D-791 |
| 2, 3, 9 | D-792 |
| 4 | D-470 |
| 6 | D-120 |
| 8 | D-794, with a reference in D-477 |
| 12 | D-58 |
| 13 | D-495, D-496, D-497, D-793, D-379 |
| 14 | D-121 |
| 15 | D-467, D-327 |
| 16 | D-337, D-509, D-450 |
| 17 | glossary `enchantment` |
| 20 | **not written**, see below |
| 21 | D-548 |

Written by this step:

- **The ellipsis of „Teraz” on a phone** (slice 20, the day advisor's answer 1a of 09:35): a rule for the look alone, so it went to `guidelines/styleguide-browser-view.md`, section "The screen of a map run", with its reason in one sentence (it names D-334 and D-396). No entry of the log. The task document did not settle this meaning; the advisor did, so the request should name it to the human.
- **Comments and a styleguide line that named D-337 for the frame of the temperature cell**, whose sentence moved to D-509: `run-screen.css` (the comment over the frame, also rewrapped), `body-row-cells.tsx` (`cellParts`), and the styleguide's line on the `value-cell` button.

## For the merge of `main` (not done here)

`origin/main` stands at `5e6e31a2` (pull requests 255 and 257); task 11 is not on it.

1. **Invariant `scene-picture-coverage` on `main` (D-720, D-364 as `main` has it):** every action other than those of a fight, „Zbierz” and „Obchód” names in the data a movement and a held thing that no other action names. The four „Zaklnij” name neither, so after the merge they need four movements and four held things, or the test fails. This is new work beyond a conflict of lines.
2. The effects at the end of a gathering on `main` speak of "no action that takes pieces out of the backpack ended"; the four „Zaklnij” are in `USES_BACKPACK` of `scene-gathering.ts`, which the merge must keep.
3. **Row 20 and row 10 of the plan:** the cycle's choice H1 merges this task after task 11. Then D-71 gets the sentence on worn clothing slowing the cooling and wearing in the step of the body and on loot entering the backpack before the check of completion, with D-480 and D-481 deriving from D-71, only where task 11 left it out. Should this task merge first after all, the sentence is still to be written by this cycle.
4. Slice 20: the day advisor asked to check the row „Teraz” again after `main`, since pull request 255 changed its sentences after a fight.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (on the edited tree) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 132 info |
| `npx prettier --check` on the changed CSS and TSX | pass |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/world-look.test.mjs tests/view/body-row-cells.test.mjs` | 18 pass, 0 fail |

15.3 GB of memory was free before the run. Not run: `npm test` whole (the handoff forbids it), `tests/quality`, typecheck apart from the build, the full `progression` measurement. No test file changed.

## Own-work check

Requirement judged most likely unmet: no other place still states as today's what the change altered. Check: searches over the tracked files, without `.the-way`, for the frame and D-337, the amber frame beside Otulina, the lists of spells and of actions that take no note, the counts of character skills and of spell trees, the maps that suppress spells, the word „zaklęcie” outside the foundation and the tests, and the lists of decisions that give prices. It showed the three citations of D-337 above; after the edit they read D-509.

## Other places that state what changed

Searched and changed: see *Written by this step*. Left as they are: the older sentence of D-509 on `warming-frame`, which names fire and Otulina and is completed by the sentence on clothing that follows the change; the citations of D-337 that speak of the cell, the scale or the alarm; the *Verification* of D-379 that says "six spell trees", which this change did not alter.

**Defects left uncorrected:** that "six spell trees" in the *Verification* of D-379 (`foundations/decisions.md`), where the game holds eight, the comment in `src/browser/sim/data/skills.ts` saying eight.

**Unread material:** of `plan.md` only the headings and the table *Foundation entries*. Of the diff, the tests were not read beyond their titles. The reports of the other stages were read only for the foundation entries, the fix of the whole-change review, its review and slice 20.

**Searches not found or unclear:** none.

**Reaches beyond the dispatch:** `cycle.md` (by search, for the day advisor's answer on „Teraz”), `executor-20-report.md`, the styleguide skill of the-way (`product-guidelines/styleguide/SKILL.md`, its opening part) for who writes a rule into the styleguide.

**Working copies:** `.runs/return/` held two small scripts; it was removed.
