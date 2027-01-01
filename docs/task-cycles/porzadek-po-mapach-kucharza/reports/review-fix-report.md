PASS 2e7396ff3a52827b1a9b0c605ddd45d623dc3cfe

Review of the fix, range 3d52b1402..2e7396ff3.

## Findings of the findings file

1. Minor, D-1352 silent on a map that suppresses the dressing: **fixed**. The binding sentence now reads "… whose map has a creature that leaves such a carcass and does not suppress the dressing (D-120), brings that carcass out …", which is what `winsCarcass` (`balance/craftwork.mjs`) does. The paragraph on the supplier of a fed attempt points at "the same rule", and the code asks the same function for it, so it needs no words of its own. *Relations* names D-120.

## New findings

Critical: none. Important: none. Minor: none.

The altered part of the binding sentence is held by the test "on a map that suppresses the dressing, the cook's runs bring out no carcass", which now quotes the sentence. I saw that test fail with the old formula in the review of the whole change. The rest of the sentence keeps its tests, and *Verification* `none` stays right.

Other places that state the rule, searched again by `D-1352` and "such a carcass": the "Meat" bullet of `loop2-balance` in both copies and the head comment of `balance/stock.mjs` are changed and agree; the rewrapped text beside them lost and altered no other word. The remaining comments speak of the carcasses the runs "can win" and stay true. No place was left behind.

The author's report says the edit of D-1352 is no row of the task's settlements and that the request should put it before the human. I agree; the task document expects the entry to stand.

**Declined to judge:** none

## Checks run

- `git rev-parse HEAD`: the head given; the tree is clean.
- Lines of the `.mjs` files changed in the range other than comments: none.
- `cmp` of the two copies of `loop2-balance`: equal.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npx prettier --check` on the three changed `.mjs` files: exit 0.
- `node --test --test-concurrency=2 tests/balance/meat-stock.test.mjs`: all passed.

Not run: `tests/balance/craftwork.test.mjs`, in which one comment line changed (the author's run passed), and the whole test set, held back by the handoff for CI.

**Reaches beyond the dispatch:** `balance/stock.mjs`, `bringingCarcasses`, to see that the supplier follows the same rule.

**Working copies:** none made.

**Unread material:** none

**Searches not found or unclear:** none
