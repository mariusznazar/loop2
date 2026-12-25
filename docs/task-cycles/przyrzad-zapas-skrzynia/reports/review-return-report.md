FAIL 0a339fccaa61a5fb76063387b0aae5803837a1ad

Review of the return step, range `42c24119cee064134e4a032b17d0bb55965baca2..0a339fccaa61a5fb76063387b0aae5803837a1ad`
(one commit: *Verification* of D-952 and the comment above one test). HEAD was the head given; the tree was clean.

## Critical

none

## Important

### 1. D-952 leaves one part of its closing-fill sentence neither tested nor named as unchecked

- **Place:** `foundations/decisions.md:15172`, *Verification* of D-952; the part is "at a density above 0" in
  "The closing fill of a fed attempt brings ... each own item of the candidate that the supplier's map lays
  at a density above 0, up to the count the list asks."
- **What is wrong:** the task's change wrote this sentence. No invariant and no test holds that condition for
  the closing fill, and *Verification*, which this step rewrote so that it lists the unchecked parts, does not
  name it. The author's report says so itself: "a density of exactly 0 is read from `lays`, not tested here".
  The break it gives for the row, `closing fill of every item`, concerns an item the map does not lay at all.
- **Evidence (by reading; no mutant was run, as the handoff forbids it):**
  - The one test with a line `decision:` for this sentence, "the closing fill brings back an item of the
    candidate's own that the supplier's map lays too" (`tests/balance/progression-feed.test.mjs:738`), uses
    Larder, which lays sticks and berries at density 1 and no stone at all.
  - The only map laid with a density of 0 in `tests/balance/` is Barren. It stands in one test (line 517),
    as the candidate and never as a supplier, and that test carries no line for D-952. It would probably catch
    the condition dropped inside the shared function `lays` (`balance/stock.mjs`), but not a closing fill
    that stops using it: replacing `lays(feed.mapId, entry.item)` in `fedAttempt` by a check that the
    resource is merely listed leaves every test I found unaffected.
- **Why it matters:** the entry reads as if this part were checked. D-464 makes a resource of density 0 a
  regular case of a map's rung. With the condition lost, a closing fill would ask such a supplier for an item
  it can never give and make its runs up to the bound of 100. WAY-419 grades a part of a sentence the
  change writes, with no invariant, no test and no mention, as Important whatever the form of the entry.
- **Repair, either one:** name the part in *Verification* (with a pair if its boundary is thought unclear), or
  add a case with a supplier whose map lays the candidate's own item at a density of 0, with its line
  `decision:` for D-952.

## Minor

### 2. "The list and what a fill brings the chest to count as their raw ingredients" has no test with its line

- **Place:** D-952, first paragraph, third part; `tests/balance/progression-feed.test.mjs:803`.
- The report gives the test at line 803 as the holder. That test does hold the half on the fill target, and
  "the list a stock is gathered for holds the raw ingredients of the things, and none of them on the
  meeting map" (`tests/balance/progression-character.test.mjs:468`) holds the half on the list. Neither
  carries a line `decision: D-952` quoting this sentence; a search of `tests/` for its opening words gives
  nothing. "Verification" of `.the-way/elements/decisions/template.md` says a test counts only by that line
  and a part without it reads as unchecked.
- Minor, because the behaviour is held and only the way to find its test is missing. Add the line to both tests.

### 3. The comment names a symptom the test does not show

- **Place:** `tests/balance/progression-feed.test.mjs:656-657`: "and first attempts cut to what the chest
  lacks, which would leave no chest full".
- The test asserts 20 runs. With cut first attempts the program of the candidate `sticks` would bring berries
  alone, up to five a run, and hold the list of 20 in about four runs, so the test fails because that attempt
  wins with fewer runs. No assertion looks at whether a chest is full. A reader who meets the failure is sent to the wrong
  cause. Better: "which would let the program with the sticks hold the list in fewer runs".

## What was checked and holds

- The removal of "the runs of a first attempt bring out all their program names" from *Verification* and from
  the pair is right: the test at line 660 now carries its line and, by the count above, fails on that break.
  No part that the pair held is left without a check.
- "each candidate whose chest came to be full gets one, and not one of them alone": no test has two such
  candidates for one list, so naming it unchecked is right, and its pair agrees with `emptyChestSteps`,
  which makes a second attempt for each.
- The two other unchecked parts (a chest not full; „Zabierz” counted as written) are rightly kept.
- The binding sentences of D-952 agree with `balance/stock.mjs`: `bringingLacked`, `stockAttempts`,
  `fedAttempt`, `emptyChestSteps`. The range alters no binding sentence of any decision and no invariant test.
- Rows 1 to 4 of *Settlements to record* stand in D-952, and D-477 names it in *Relations* and *Rationale*.
  The two copies of the balance skill and the comments of `balance/stock.mjs` say the same as D-952.
- No reserved choice, trust boundary, operation that cannot be undone, or user interface is touched; no code of
  the product changed, so no walk through the product is due for this range.

## Declined to judge

- The measurements of the task (stocks full on the seeds 1 to 500, the table of maps, processor time): out of
  scope of this range; the orchestrator is measuring them now.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | the same commit |
| Each part of D-952 against the code and the tests of the report's list, by reading | findings 1 and 2 |

Not run, as the handoff orders: every test, build, mutation and measurement. So the claims on what a mutant
breaks, the author's and mine, are read from the code and unverified by a run, and ESLint and Prettier did not
run on the changed comment.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `balance/stock.mjs`, whole: the code D-952 describes.
- `tests/balance/progression-feed.test.mjs`, the parts with the made-up maps and the stock tests;
  `tests/balance/progression-character.test.mjs:440-490`; `tests/sim/data.test.mjs:365-392` (D-464's use of
  density 0): to find the holders of the parts.
- D-477 and D-982 in `foundations/decisions.md`; the section on the stock in
  `.claude/skills/loop2-balance/SKILL.md`: to compare them with D-952.
- WAY-419, `elements/decisions/template.md` (section "Verification") and `task-cycle/skill/return_step.md` of
  the pinned the-way: the rules this step follows and the grade.

## Working copies

none made

## Unread material

- `guidelines/testing.md`: not read whole. Read: the rules on levels, expected values, inputs, changed tests,
  behaviour, AI, mutation and flaky tests, document imitation and test files in the gate. Not read: the table of trust
  boundaries, and the recipes, the list of what is not tested on purpose and the examples beyond their opening.
- `guidelines/coding-balance-instrument.md`: not read; the range changes no file of `balance/`.
- D-477: its *Rejected* was not read. D-464 was read only as the test's line quotes it.

## Searches not found or unclear

- No test that quotes "The list and what a fill brings the chest to count as their raw ingredients" (finding 2).
- No test with a supplier whose map lays an item at a density of 0 (finding 1).
