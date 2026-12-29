PASS 8a700b9c5c83dba22da903f17a564664a9637dd0

Supplement to `review-whole-report.md`, range `aa9dd939f..8a700b9c5`. It closes the gap named there under "Unread material". The verdict does not change and there is no new finding.

## What was read

- All 296 headings listed by heading alone.
- A second gap I found while doing this: my first index named the part `simulation` only, though the change also touches `build-tools` (README), `agent-workflow` (`guidelines/testing.md`) and `product-foundation` (`foundations/`), and D-94 names `browser-view`. I ran the index again with these four parts and read every further heading it gave.

## Decisions opened

| Decision | Why | Outcome |
| --- | --- | --- |
| D-362 | The rationale of D-94 rests on measurements kept outside the repository | Kept: D-94 gives the numbers itself, names no private place and says the record is not open to a reader |
| D-29, D-32 | They bind the changed test files | Kept: ESLint and Prettier were clean on the files in the two earlier reviews; the last commit adds comment lines only |
| D-393 | It names the checks of the simulation's sources | Not touched |
| D-243, D-474 | The whole set in a judging and the order of pieces, behind the judging test | Agree with the test |
| D-484, D-560, D-63, D-64 | Throwing away, lighting with a flint and the height of the backpack: the premises of the judging test | Agree: one piece for each „Wyrzuć”, a craftsman lights only with a flint from the backpack, 14 pieces fit in 15 |
| D-452, D-460 | The gear of the character at „Restart” | Agree with the new case of `whole-take.test.mjs` |
| D-992, D-1004, D-1008 | What a camp program holds and takes from the chest | Agree with the two new cases of `waited-things.test.mjs` |

D-931 and D-932 (length of the styleguide, tables of the guidelines) and D-412 (search for secrets) were opened by their binding sentences: the change touches none of what they bind. No other heading points to a bearing on this change.

The *Rejected* of the decisions on the game was not read, since the change answers none of them otherwise.

## The commit since the last review, `8a700b9c5`

- *Verification* of D-94 now names, too, how often the tool runs and what a run that does not fit leaves out, reports and breaks by hand. This agrees with the binding sentences and settles the one part my first report argued needed no mention.
- Three new lines `decision:` quote D-244 (twice) and D-179. Each quotation stands word for word in its decision, and each test holds the sentence it quotes.
- No finding.

## Findings

- Critical, Important, Minor, out of scope: none new. Minor 1 of the first review stays fixed.

## Declined to judge

none

## Checks run

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Search of the quoted sentences in `foundations/decisions.md`: each found.
- No test was run, as the dispatch says.

## Working copies

`.runs/review-whole/` held the indexes. Removed.

## Unread material

none of the headings. Of the decisions that only the second index listed, I read the binding sentences of those in the table and beside it, chosen by their headings, and not of the others.

## Searches not found or unclear

none
