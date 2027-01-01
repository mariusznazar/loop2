FAIL a6243cade547ffea93bb1815dfb0d45d46163a7a

Range: `296e70fbe..a6243cade`, the commits of the return step. HEAD is the given head.

## Critical

none

## Important

### 1. D-1331 loses its pair for "follows what the character can do", while the card's warning still has no check of it (blocking, within the task)

- **Place:** `foundations/decisions.md:13684-13686`; `tests/sim/fed.test.mjs:390-418`; the card's sentence at `src/browser/view/send-lines.ts:187`.
- **What is wrong:** the base named this part as unchecked and gave it a pair whose violating example was "the code of the card naming the mage as the one to warn". The step removed both, as now held by the new case in `tests/sim/fed.test.mjs`. That case asks only the rule `couldEverFeed`, never the warning. The sentence of D-1331 is about the warning of the card. The code the removed example describes still passes every test that cites D-1331.
- **Why it matters:** *Verification* now says that only "sending stays allowed" is unchecked, so a later reviewer no longer compares a change of the card with this part, and no test does it instead. The task's third point is exactly that the card only calls the rule. By WAY-419 a part that the base gave a pair and the change leaves with no test and no pair is Important.
- **Evidence:** `reports/review-return-probe.sh`. In a copy, `cannotMakeSentence` returns the warning for `["elementalMage", "craftsman"]` on `forestUprooted` in place of calling `couldEverFeed`. The files `tests/sim/fed`, `tests/view/send-lines` and `tests/view/order-maker-warning`, which hold all the lines `decision: D-1331`: exit 0, 41 of 41 pass. No other test can tell the two apart: the only other test that changes an archetype's predispositions is `tests/sim/camp-pick.test.mjs`, about the camp.
- **A way to fix it:** make the same swap against the card's sentence too. The probe does it for the mage with `cannotMakeSentence`: exit 1 on the broken card, exit 0 on the real one. A short case of this kind in `tests/view/send-lines.test.mjs`, with its line `decision:`, makes the new *Verification* true. Otherwise put the part about the card, and its pair, back into *Verification*.

## Minor

### 2. The rule on `byDishEffect` stands where the author of a new screen place is not sent

- **Place:** `guidelines/coding-simulation-module.md:249-253`.
- **What is wrong:** the rule binds places that answer for each kind of effect. All three today are in `src/browser/view/` (`knowledge-facts.ts:153`, `body-row.ts:170`, `:428`). The file it stands in applies to `simulation` alone, and its *When to read* names only modules of `src/browser/sim/`. `guidelines/coding-browser-module.md`, which applies to `browser-view`, does not mention it.
- **Why it matters:** whoever adds a fourth place on a screen is not directed to the rule, and the compiler reports nothing for a place that skips the table. The author of a new dish effect does read the file, and the comment on `ByDishEffect` states the idea, so the consequence is small.
- **Evidence:** the heads of both files; `git grep byDishEffect`.

## Declined to judge

none

## What was verified and holds

- The new case of `fed.test.mjs` does hold the simulation rule: with `couldEverFeed` answering `archetype === "cook"`, the new file fails (18 pass, 1 fails) and the file of the base passes 19 of 19, as the author's report says. It restores the shared data in `finally`, at the same place of the list.
- The shortened quotation is verbatim, starts a sentence and leaves out only the part not checked, as the decisions template requires. "Sending stays allowed" is named as unchecked and has its pair; no binding sentence of D-1331 changed.
- The guideline's statements agree with `src/browser/sim/cooking.ts`, and the paragraph does not disturb the list the invariant test `new-mechanic-entries` reads. That a missing kind does not compile at the three places is held by `tests/quality/test_dish_effect_types.py`.
- D-443, written before this range, agrees with the author's list of parts. The repeated search for `animalFood`, `secondProperty`, `cannotFeed` and `dishStrengthening` in `src`, `tests`, `guidelines` and `foundations` found no stale statement.
- No invariant test changed in the range, no reserved choice is taken, no screenshot is committed. The step alters no behaviour a user sees, so no walk is due for it.

## Checks

| Command | Result |
| --- | --- |
| `node --test --test-concurrency=2` on `tests/sim/fed`, `tests/view/send-lines`, `tests/view/order-maker-warning` | 41 pass, 0 fail |
| The same three with the card naming archetypes (`reports/review-return-probe.sh`) | exit 0, 41 pass: finding 1 |
| `tests/sim/fed.test.mjs` with `couldEverFeed` naming the cook | new file 1 fails, base file 0 fail |
| `python -B tests/invariants/test_new_mechanic_entries.py` | OK, 1 test |
| `python -B tests/quality/test_dish_effect_types.py` | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 154 info |
| `npx prettier --check tests/sim/fed.test.mjs`; `git diff --check` on the range | clean |

Not run: the full gate and the whole directories of tests (CI on the request), and the `sweep` comparison, which the author's report leaves with the orchestrator; the range changes no product source. The built files in `dist/` were used as they stood, with no new build. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-443, D-1070, D-1313 whole, D-1023 and D-1091 in part, to compare the guideline and the list of parts.
- `src/browser/sim/cooking.ts`, `fed.ts`, `src/browser/view/send-lines.ts` and the tests of D-1331: the code the entries speak of.
- `.the-way/elements/decisions/template.md`, *Verification*, and `.the-way/product-guidelines/template.md`: the form of the changed texts.
- `guidelines/coding-browser-module.md`, its head and headings: finding 2.

## Working copies

`.runs/review-return/` (a copy of `dist`, `tests`, `src`, `assets`, no git worktree): removed. Kept: `reports/review-return-probe.sh`.

## Unread material

- `guidelines/testing.md`: read except some rows of the account-server permissions table in "Trust boundaries" and the ends of its longest lines (the integration-test recipe).
- `guidelines/coding-simulation-module.md`: read except the middle of its table of files. `guidelines/coding.md` was read whole.
- `.the-way/product-guidelines/template.md`: the first 120 lines; the templates of the disciplines were not opened.

## Searches not found or unclear

none
