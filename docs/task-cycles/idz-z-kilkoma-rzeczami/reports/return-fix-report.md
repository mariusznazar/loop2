# Fix of the finding of the review of the return step

**Status:** done

**Commit:** `442700e93e2827215b0158f5c336bd82f572314b`, on `f424de47e`. Not pushed.

Files changed (added, removed): 31	0	tests/view/walk-fields.test.mjs

## Finding 1, D-1231 and the pick on the screen: fixed

The finding was right. I had taken the pair of examples away on the strength of a test that reads the check of a program and the load of a save only.

`tests/view/walk-fields.test.mjs` has a new case with the line `decision: D-1231`: „no other action with a target has a field or „+ jeszcze jedna rzecz” over its targets”. It opens the pick at every action of the data that takes a target, „Wyczuj” among them, and finds no field and no button. It has two preconditions: the list of targets stands open with the target of the rule chosen, and „Wyczuj”, „Zbierz”, „Obchód”, „Zjedz” and „Wytwórz” are among the actions opened. An action added to the data later is opened too.

With it *Verification* `none` of D-1231 is true, so the entry stays as it is. The test of the simulation holds what the game takes, and this one holds what the screen offers.

## Checks

| Command | Exit |
|---|---|
| `npm run -s build` | 0 |
| `node --test tests/view/walk-fields.test.mjs` (14 pass) | 0 |
| the same with the reviewer's break in the built `rule-pick.js` („Wyczuj” given the fields): the new case alone fails | 1 |
| the same with the file restored (14 pass) | 0 |
| `npx eslint` and `npx prettier --check` on the file | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |

Not run: the whole `npm test`, left to CI. No product file changed, so the other test files were not run again. Check commands over 15 minutes: none.

Own-work check: the requirement most likely missed was that the case fails for the very break of the finding; the third row shows that it does.

Reaches beyond the dispatch: none.

Working copies: `.runs/author/` held an edit script, the output of the tests and a copy of one built file; removed.

**Other places that state what changed:** none; the fix alters no behaviour and no text of the foundation.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none
