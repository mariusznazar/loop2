FAIL da41754835efaaf89265f4b311a0385424f5c30b

Range read: `git diff db5808ee2 da4175483` (one commit, 6 files). One blocking finding, in the text of a foundation entry; its mending is a few words.

## Findings

### Critical

None.

### Important

1. **D-388, *Rationale*, `foundations/decisions.md`: a measured share stands under a condition it was not measured under.** The new text says that with the sticks of Las the measurement gave "95.6% of solved map runs at −6 °C and 94.2% at −9 °C", and names the third beaten attack as a separate trial afterwards. The 94.2 % comes from a run that had three beaten attacks.
   - Evidence, `reports/progression-runs.md`: run a1 sets `forestDeep.s=540 forestDeep.a=3`; `set.py` writes into the files, so the setting stays; a2 sets only −7 °C, a3 only −9 °C and gives 94.2 % with a median of 827 minutes, the median of a1; a4 is the first to set `forestDeep.a=2` again.
   - The −9 °C run with the map's two beaten attacks is o1: 95 %, median 651.
   - Why it matters: this step wrote the paragraph to record a measurement, and the decisions template lets one stand only "with what was measured and under which conditions". The record is not open to a reader of the repository, so nobody can correct it later. It makes three degrees of frost look worth 1.4 points where they are worth 0.6. The conclusion, that frost alone leaves the map easier than Las at 93.6 %, holds and is stronger with the right number.
   - Mending: "95% at −9 °C". The other numbers agree with the record: 95.6 % at −6 (r1), 92.2 % with fewer sticks (a4), 93.6 % on Las, 95.6 % at a streak of 600 (o2), 95.2 % with a third beaten attack (a1).
   - Within the task.

### Minor

1. The same paragraph gives no date and no moment of the game, while D-448, its nearest pattern, says "of 2026-11-25". The shares go stale with the next change of the game.
2. Places that still call Zbocze — grań a wall that asks for clothing, which the corrected comment above `slopeRidge` no longer says: `src/browser/sim/data/maps.ts:585` ("Zbocze — grań, which asks for his work") and `:618` ("as the wall does"); `tests/sim/reference-programs.mjs:1404`, which the author names; the comment at `tests/view/map-catalog.test.mjs:764-765`, which finds the walls as "the maps whose comments in maps.ts open with „The wall of”" and lists Zbocze — grań among them, though this commit changed that opening to "The map of clothing". The *Verification* of D-542 names the map as a wall too. They wait for the human's answer below: at −26 °C they are true, at −22 °C they are to be changed.

## For the human, before the merge: Zbocze — grań no longer needs clothing

The author's finding is right, and the review of the whole change missed it. It lies in the task's change, not in this range. I do not count it as blocking: −22 °C is a number of the list the human accepted, and every acceptance criterion is met. But the task itself says that grań is to teach clothing and names it as one of the first places to check, so it needs an answer.

- Checked: at −22 °C a bare body loses 0.08736 °C a minute and „Otul” gives 0.1; at −28 and −31 °C it loses 0.11136 and 0.12444, and with „kaftan ze skóry” (26 %) 0.0824 and 0.0921. So the new comment above `slopeRidge` is true. `wall-of-clothing.md` shows 500 of 500 map runs solved without the coat and with it.
- The author recommends −26 °C. It lies in the bounds of *To do* 4 and milder than grań II, but the reason for it would be the difficulty of the map. D-1029, which this task writes, says that a temperature fits the place "and not the difficulty the map needs", and that a map too easy is made harder by another of its numbers. The human should see this beside the recommendation. The ways are:
  - leave −22 °C: the need for clothing comes one map later, on grań II;
  - −26 °C, with a reason of the place, such as the height, and a new measurement;
  - −22 °C with another number changed, such as fewer sticks or a longer streak; nobody has measured whether that makes clothing needed.

## What was checked

- **D-1029, *Verification*:** the description of the test is gone, as the template asks. The unchecked parts it names are those no test holds. The part a test holds, the snow, carries the line `decision: D-1029` at `tests/sim/map-landscapes.test.mjs:159`. The pair of examples speaks only of unchecked parts.
- **D-388, binding sentences:** unchanged, and they agree with `forestDeep` in `maps.ts`: −6 °C, sticks 0.6, a streak of 540, two beaten attacks. *Rejected* no longer calls measured trials weighed ways.
- **D-429 and the numbers in D-388:** no file of results enters the repository, and D-448 already holds shares in the same form.
- **Parts and their checks of the author's report:** the `decision:` lines for D-58, D-387, D-388, D-398 and D-509 stand in the tests it names.
- **Test comments:** the seven now name Skraj lasu, and the tests run on `forestEdge`.
- **The commit:** `slopeRidge` stands at −22 °C in it. The passing −26 °C in the worktree left nothing behind; the tree is clean.
- **Eighteen decisions with an old `tests:` clause:** the author's reading, that a test moved to another map checks the same thing, fits the template. No finding.

- **The head:** it was `da4175483` when the range was read; the branch moved to `571cf5559` while this review ran. That commit is outside the range and was not reviewed.

**Changed invariant tests:** none.

**Declined to judge:** which temperature Zbocze — grań should have; it is the human's.

## Checks

Run in a worktree of `da4175483`, the installs, builds and tests through the queue `heavy.py` with 5 GB kept free.

| Command | Result |
|---|---|
| `npm ci`, `npm run build` | exit 0, exit 0 |
| `node --test --test-concurrency=2 tests/sim/{cooling,data,map-landscapes,archetype-meeting}.test.mjs tests/view/{body-row-cells,body-row-dish,body-row-explanation,breastplate-words}.test.mjs` | 147 pass, 0 fail, exit 0 |
| `npx prettier --check` and `npx eslint` of the five code files | exit 0, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, exit 0 |
| `mapCooling` of the built game on the three maps of grań, by `node --input-type=module -e` | the numbers above |

Not run: the full gate `npm test`, by the human's rule, left to CI; the balance measurements, read from the author's tables. No check took more than 15 minutes.

**Reaches beyond the dispatch:** D-429, D-448 and D-542 in `foundations/decisions.md`, the section *Verification* of `.the-way/elements/decisions/template.md` and `.the-way/task-cycle/skill/return_step.md`, to judge the measured numbers, the word wall and the form of the entries.

**Working copies:** a worktree at `.runs\review-whole\ret`, removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs\review-whole` is removed too.

**Unread material:** none

**Searches not found or unclear:** none
