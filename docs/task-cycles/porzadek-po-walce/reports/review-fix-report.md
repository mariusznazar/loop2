PASS 625df20367b24764701e0791d2cd6dec5f76e64d

Review of the fix `558ce62c2..625df2036` (one commit, `foundations/decisions.md` and `tests/sim/data.test.mjs`) against `reports/review-whole-findings.md`.

## The findings of the file

1. D-213 *Verification*: **fixed.** The words "the agreement of fields of one document" are gone from the list of unchecked parts. Both binding sentences on agreement have tests with a line `decision:` quoting them: `tests/sim/saved-game-fight.test.mjs:555` (agreement that reads the data) and `:606`, `tests/sim/saved-game-archetypes.test.mjs:95`, `tests/sim/saved-game-spells-cast.test.mjs:348` (agreement that reads no game data). By the decision template such a part counts as checked. No binding sentence changed.
2. `strikesBackAt` outside `against`: **fixed.** The new test "a creature strikes back only at actions it defends against" in `tests/sim/data.test.mjs` goes over every creature with a counterattack. With the bear set to `against: ["strike"]`, `strikesBackAt: ["kick"]` the build still passes and the test fails with `bear: kick`; on the head it passes.

The author contests neither.

## Findings in the fix diff

Critical: none. Important: none.

### Minor

1. `foundations/decisions.md:737-739`, D-213 *Verification*, `complies:`. The example "a document whose minutes of the actions of a map run do not sum to the minute of that map run refused as of a shape the game does not admit" illustrates the agreement of fields, which the fix took off the list of unchecked parts just above it. The pair is introduced by "An agent compares a change with that part", and `.the-way/elements/decisions/template.md`, "Verification", lets a pair stand only for a part no invariant and no test checks. The example is true and misleads nobody about the code, so Minor; dropping that one clause would settle it. The author's report says no example pair changed, but gives no reason for keeping this one. Within the task.

Out of scope: none.

## Declined to judge

none

## Checks

On a checkout of 625df2036:

- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/saved-game-fight.test.mjs`: exit 0, 99 of 99.
- `npx eslint --max-warnings 0 tests/sim/data.test.mjs`: exit 0.
- `npx prettier --no-config --no-editorconfig --check tests/sim/data.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- Data broken on purpose as above: build exit 0, the new test alone fails, as meant.

Not run: `npm test`, the rest of `tests/quality`, `tests/invariants`, the server and script tests (held back for CI); mutation testing (`guidelines/testing.md` leaves it out of the review of a fix); the other simulation and view tests, since no product code changed.

Commands over 15 minutes: none. Reaches beyond the dispatch: none.

Working copies: a worktree at `.runs/review-whole/head` under the reviewed worktree, removed and pruned with its directory; the reviewed worktree is clean and on 625df2036.

**Unread material:** none

**Searches not found or unclear:** none
