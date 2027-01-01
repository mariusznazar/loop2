# Return report: porzadek-po-mapie-z-miesem

## Status

Done. Range of the step: `296e70fbe..a6243cade`, committed, not pushed. The tree was clean after the commits.

## Commits

1. `eeb36d18c` docs(foundation): :memo: name as unchecked in D-1331 only that sending stays allowed
2. `a6243cade` docs(guidelines): :memo: answer each kind of effect of a dish through byDishEffect

| File | + | - |
| --- | --- | --- |
| foundations/decisions.md | 3 | 4 |
| guidelines/coding-simulation-module.md | 6 | 0 |
| tests/sim/fed.test.mjs | 15 | 1 |

## What was corrected, and where each settlement went

- D-1331, *Verification*: it said no test checks that the warning follows what the character can do, and the change added a test that cites that sentence. The test as it stood would also have passed with a rule naming the archetype, so it now gives dressing to the mage and takes it from the cook, and its quotation ends before "sending stays allowed", which it does not check. The field and its pair of examples now name only that last part. No binding sentence changed, so the entry takes no mark.
- Choice that binds after the merge, a place that answers something for each kind of dish effect does it through `byDishEffect`: a rule of how code is written, so it went to `guidelines/coding-simulation-module.md`, after the list under „Gdzie dochodzi nowa mechanika”, with its reason. The compiler catches a missing kind only at a place that goes through the table. No entry and no invariant.
- Choice, which actions a dish may strengthen: a single list in the product's code (`StrengthenedAction` in items.ts), with its comment and the type test. No entry.
- What „Nakarm” takes: already in D-443, written by the fix.
- *Settlements to record*: none. No environment fact, glossary term or part-map change: the change brings no outside source and no new term, and the new test file is claimed by `tests/quality/**` of the part build-tools.

Compared and left as they are: D-1023, D-1027, D-1040, D-1070, D-1091, D-1310.

## Parts and their checks:

D-443, the sentences the change wrote:

- „Idź — podopieczni” keeps a kind of its own: tests/sim/saved-game-fed.test.mjs, line `decision:`.
- „Nakarm” takes the items that hold the property of a food: the same test. That an item newly laid with that property becomes a target stays named as unchecked.
- „Nakarm” also takes what the data of those fed list as their food, and such a thing needs no property on its row: tests/sim/action-targets.test.mjs, the test of a thing put on the list of the lynxes, line `decision:`.

D-1331, no sentence altered; for the part whose check moved:

- The warning follows what the character can do and not the name of its archetype: tests/sim/fed.test.mjs, line `decision:`.
- Sending stays allowed: unchecked, named in *Verification*.

## Checks

| Command | Result |
| --- | --- |
| `node --test --test-concurrency=2` on tests/sim/fed, tests/view/order-maker-warning and send-lines (shared queue) | exit 0, 41 of 41 pass |
| `python -B tests/invariants/test_new_mechanic_entries.py` (it reads the list from the edited guideline) | exit 0, 1 test |
| `prettier --check tests/sim/fed.test.mjs` | pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 154 info |

Break: `couldEverFeed` in `dist/browser/sim/fed.js` made to answer `archetype === "cook"`: `node --test tests/sim/fed.test.mjs` exit 1, 18 pass, 1 fails. Restored: exit 0.

Memory free before the runs: 16.6 GB. No build: the step changes no product source.

## Not run

The full gate (CI on the request) and the `sweep` comparison, which stays with the orchestrator.

## Unread material

The entries were found by word search and by the names the task and the change give, not through `decision_index.py`, so decisions of parts simulation and browser-view that use none of those words were not read.

## Searches not found or unclear

None.

## Working copies

`.runs/author/` (an edit script, logs, a saved copy of one built file): removed. It was not a git worktree.
