# Fix report of the return step's finding: porzadek-po-mapie-z-miesem

## Status

Done. Range of the fix: `a6243cade547ffea93bb1815dfb0d45d46163a7a..61ae411d1`, committed, not pushed. The tree was clean after the commit.

## Commit

`61ae411d1` test(view): :white_check_mark: hold that the card warns by what the character can do

| File | + | - |
| --- | --- | --- |
| tests/view/send-lines.test.mjs | 21 | 0 |

## Finding

D-1331 lost its pair for "follows what the character can do" while the card's warning had no check of it (Important, blocking): fixed by a test, the first of the two ways the finding gives. A new case in tests/view/send-lines.test.mjs gives dressing to the mage and takes it from the cook, and asks `cannotMakeSentence`: the mage gets no warning and the cook gets one. It carries the line `decision: D-1331 "The warning follows what the character can do and not the name of its archetype"`. The *Verification* of D-1331 is unchanged and now true: only "sending stays allowed" is unchecked.

## Checks

| Command | Result |
| --- | --- |
| `node --test --test-concurrency=2` on tests/sim/fed, tests/view/send-lines and order-maker-warning (shared queue) | exit 0, 42 of 42 pass |
| `prettier --check tests/view/send-lines.test.mjs` | pass, after one `--write` |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 154 info |

Break, as in the reviewer's probe: `cannotMakeSentence` in `dist/browser/view/send-lines.js` made to warn the mage and the craftsman by name in place of calling `couldEverFeed`; `node --test tests/view/send-lines.test.mjs` exit 1, 14 pass, 1 fails. The file was restored before the 42-test run.

Memory free before the runs: 16.3 GB. No build: no product source changed.

## Not run

The full gate (CI on the request) and the `sweep` comparison, which stays with the orchestrator.

## Working copies

`.runs/author/` (logs and a saved copy of one built file): removed. It was not a git worktree.

## Own-work check

The requirement most at risk was that the new case tells a card that asks the rule from a card that names whom to warn. The break above shows it does.

## Unread material

None.

## Searches not found or unclear

None.
