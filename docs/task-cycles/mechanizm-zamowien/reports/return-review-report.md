PASS da5f7f8a9873f1a4c90923a6506677ec6031a636

# Review of the return step (4e51316c..da5f7f8a)

## Findings

Critical: none. Important: none.

### Minor

1. `foundations/decisions.md:9401-9404`, D-23, *Rationale* — still says without exception "Where the simulation chooses among pieces of one kind kept piece by piece, it takes the one that came first". The return step corrected the same statement in the binding sentences and left this one. The binding sentence prevails, so nobody builds wrongly from it. A clause such as "save at „Wyrzuć” on a map that asks for made pieces" is enough. Evidence: `dropped` in `src/browser/sim/landing.ts:43-60` takes an unmarked piece first.
2. `src/browser/sim/landing.ts:40` — "so that what counts on an order stays (D-474); with no marks that is the order of arrival". The bare "order" stands here for the map, right beside "order" as a sequence. By the rule the return step set itself, this is a use to change to `order map`; its report reads as if all such uses were changed. The meaning can still be worked out.
3. `tests/view/order-page.test.mjs:103` — the test "on a map that asks pieces in the backpack too their row carries the sentence and it is not written twice" is the one that holds the words this step added to D-327 ("where no row of pieces in the backpack carries it already"). It has no line `decision: D-327`; the line stands only at the test of line 45, whose map asks for no pieces in the backpack. The decision template says each test that holds a part of the sentences carries a line of its own. The behaviour is tested, only the link is missing.

## What was compared

- **D-327 with the code:** `orderSentence` (`src/browser/view/map-lines.ts:199`) gives no sentence where the map asks for pieces in the backpack, and `holdRow` carries it there. The new binding words, the *Verification* clause, spec decision 12 and `guidelines/styleguide-browser-view.md:1661` say the same. The words narrow the wording accepted in the task ("once under them") for a case the task does not speak of; "once" is kept. The report puts it before the human as `the cycle's`, which is right.
- **D-23 with the code and D-474:** the new sentence is true to `dropped`, and points to D-474 without restating its rule. The way in *Rejected* and its reason are those of Q15 b.
- **D-368:** the doubled reference is gone, with no change of meaning. This closes the one Minor finding of the fix's review.
- **`unknown` in the *Rejected* of D-327** is the form the template gives for a sentence the cycle writes on its own.
- **Comments, test names and both copies of `loop2-balance/SKILL.md`:** the new words are true to the code, and the copies are identical. In `src/` only comments changed. No assertion of a test changed.
- **Search repeated** for "came first", "entry cap", "take list", "beaten attacks", the sentence of the same minute and the bare "order": no other entry found that disagrees with the code; finding 1 and finding 2 come from it.
- **Version of the save:** `SAVED_GAME_VERSION` is 28, as the advisor settled. No entry or guideline names another number.
- **Reserved choice, trust boundary, operation that cannot be undone, invariant test changed:** none in the range.
- **The author's judgment that no behaviour a user sees changed** agrees with the diff.

## Declined to judge

- `craftsman-first-maps` (`foundations/invariants.md:1551`) with no citing test — it belongs to task 5 and stood before this range.
- D-474, first paragraph, lists „Wyrzuć” with no pointer to the exception in its last paragraph — it is the wording the task accepted, outside this diff, and the entry read whole is right.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` | the head given; the pinned commit |
| `git diff --check 4e51316c..da5f7f8a` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the one error of `craftsman-first-maps`, none from this range |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npm test -- <file>`, one at a time: `tests/sim/made-here-kept.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/order-run.test.mjs`, `tests/view/order-page.test.mjs`, `tests/agent_workflow/test_loop2_balance_skill.py`, `tests/invariants/test_simulation_type_check.py`, `tests/quality/test_quality_invariants.py`, `tests/quality/test_function_and_file_size.py` | exit 0 each |
| `npx prettier --check` on the six changed source and test files | exit 0 |
| `diff` of the two copies of `loop2-balance/SKILL.md` | identical |

Not run: the full gate, `progression` and a browser (limits of the handoff). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md` — the rules on *Rejected*, on limits of words and on the line `decision:`, to judge the edited entries.
- `foundations/decisions.md`, D-474, D-484 and the lines the search found; the glossary term `order map` — to compare them with the new sentences.
- `guidelines/styleguide-browser-view.md:1661` — the one line that states the rule changed in D-327.
- `reports/fix-review-report.md`, its first 40 lines — for the form of a report; it also holds the finding on D-368.

## Working copies

None made; `.runs/review-return/` was never created. The tests rebuilt the ignored `dist/`.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md` and the styleguide: not read whole; the dispatch names none of them, and the range changes no logic of code or test.

## Searches not found or unclear

- none
