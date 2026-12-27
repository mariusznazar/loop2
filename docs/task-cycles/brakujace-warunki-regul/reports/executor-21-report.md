# Executor report — slice 21

- **Status:** done
- **Commit:** `50d7ca37` test: :white_check_mark: state what the game reveals now in the tests of discovery and of the data (not pushed; worktree clean)

## Files changed (added / removed: 221 / 138 in total)

| File | Changed lines |
| --- | --- |
| `tests/sim/craft-and-tend.test.mjs` | 13 |
| `tests/sim/data.test.mjs` | 153 |
| `tests/sim/discovery.test.mjs` | 75 |
| `tests/sim/extraction-discovery.test.mjs` | 6 |
| `tests/sim/item-at-least.test.mjs` | 103 |
| `tests/sim/summon.test.mjs` | 9 |

(The numbers per file are the totals of `git show --stat`.)

## Checks

On the slice's base, before any edit, each through `python ../../heavy/heavy.py -- npm test -- <file>`:

| File | Base | After |
| --- | --- | --- |
| `tests/sim/discovery.test.mjs` | exit 1 (5 failed, 70 passed) | exit 0 (75 passed) |
| `tests/sim/craft-and-tend.test.mjs` | exit 1 (1 failed, 35 passed) | exit 0 (36 passed) |
| `tests/sim/summon.test.mjs` | exit 1 (1 failed, 14 passed) | exit 0 (15 passed) |
| `tests/sim/data.test.mjs` | exit 1 (7 failed, 74 passed) | exit 0 (82 passed) |
| `tests/sim/item-at-least.test.mjs` | exit 1 (6 failed, 1 passed) | exit 0 (7 passed) |
| `tests/sim/extraction-discovery.test.mjs` | exit 1 (2 failed, 3 passed) | exit 0 (5 passed) |

The base failures are the ones this slice repairs: the tests named what the game revealed before the earlier slices.

- `python -B .the-way/elements/common/foundation_check.py`: base exit 1, 49 errors, all quotations in the six files of this slice; after the edits 2 errors (two new quotations of mine that did not begin a sentence), corrected; final exit 0, 0 errors.
- `prettier --check` and `eslint` on the changed files: exit 0.
- Full suite: not run (the cycle's run / CI).

## Own-work check

Requirement most likely unmet: "Each line `decision:` quotes the sentence that stands in its decision" together with no check getting weaker. Check: the foundation check (0 errors) and a reading of the diff of removed assertions. What it showed:

- `item-at-least`: the old cases are kept in the direction `opposite: true`. Changed expectations follow the range of „Zapas” (D-376, 0 to 50, 8 at first; D-423): 0 is now accepted and holds with an empty backpack, the data row is the row of `itemBelow`, the description is the new one.
- The old positive assertions "the ingredient brings „Mam co najmniej”" became "brings „Wytwórz” and no condition" (the condition no longer exists). In `summon` the game now lacks `itemBelow` and the test asserts the summoned berry does not bring it (D-958: known from the first exploration).
- `data.test`: „Zdrowie” has two revealing events, so the "one row per condition" test asks for two rows for `healthBelow` by name and one for every other. „Wolne miejsca w plecaku” has no unit (task, table of names; D-376 gives places, not a unit), so the unit test excepts that one identifier and asserts that it has none. New test: name, group, direction words and first direction of every condition (D-290, D-306).

## Walk

The change alters no behaviour a user sees in the running product: it changes tests only.

## Plan against code

- The *Goal*'s case "the first attack brings „Zdrowie” only where no moss did" is already held by `tests/sim/condition-discovery.test.mjs` (lines 98–124, an earlier slice), so it is not repeated in `discovery.test.mjs`; `data.test.mjs` states both revealing events of the row.
- The file name `tests/sim/item-at-least.test.mjs` is kept, as the *Change* names it, though the condition of that name is gone.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-306 (directions and the first direction, for the new test in `data.test`), D-459 („zajęte”), D-423, current D-376 and D-958 passages; found by words, for quoting.
- `tests/sim/condition-discovery.test.mjs`, `tests/sim/free-places.test.mjs` (names of tests only) and the git history of the two latest commits: to see which cases earlier slices already hold.

## Working copies

`.runs/executor-21/` (edit scripts and test logs) and the logs of the base run, `.runs/executor-21-base-*.log` and `.runs/executor-21-fc-base.log` (these stood directly under `.runs/`, not in my directory). All removed. No worktree or clone was made.

## Other places that state what changed

Searched: the old condition names in the six files (none left, save D-144's own quoted „Zdrowie poniżej 8” in `data.test.mjs`, a current binding sentence); `itemAtLeast` over `src`, `tests`, `scripts`, `balance`; the *Verification* sentences of the decisions that say no test checks what these tests now check.

Named only, all outside my *Change*:

- `foundations/decisions.md:9161` (D-121, *Verification*): says no test checks „Zdrowie” brought by the first gathered moss or „Wolne miejsca w plecaku” brought by the first full backpack; `craft-and-tend`, `discovery`, `condition-discovery` and `free-places` now do.
- `foundations/decisions.md:9887` (D-376, *Verification*): says no test checks the direction „co najmniej” of the conditions with a number, nor „Wolne miejsca w plecaku”; `item-at-least` checks that direction for „Zapas”, and `free-places` checks the latter.
- `foundations/decisions.md`, D-423 *Verification*: says no test checks „Zapas” being one condition that starts with 8 in both directions; the data-row test of `item-at-least` now holds the one row with its 8.
- `foundations/decisions.md:7834` (D-143, *Verification*): says no test checks the attack bringing no „Zdrowie” that moss brought before; `condition-discovery` (earlier slice) does.
- `itemAtLeast` remains in `tests/sim/reference-programs.mjs` as the name of a helper that already builds `itemBelow` with `opposite: true` (and in `tests/balance/progression-archetype.test.mjs`, which imports it); in `tests/view/rule-picks.test.mjs:64`, `tests/view/program-editor.test.mjs:849` and `tests/view/item-at-least-editor.test.mjs:213` as a filter of a kind that no longer exists, so it filters nothing; `tests/sim/condition-direction-check.test.mjs`, `former-names` and the carried documents hold it on purpose as the former kind.

## Defects left uncorrected

Not applicable (not a fix or correction).

## Unread material

none

## Searches not found or unclear

none

## Choices

- Kept the helper shape in `item-at-least` under the name `stockFrom`; rejected importing the helper of `reference-programs.mjs`, since the test writes its inputs out itself. Cost if wrong: small.
- Excepted `backpackRoomBelow` from the unit rule by identifier, rather than dropping the rule; a new unitless condition will fail the test and be a deliberate decision.
