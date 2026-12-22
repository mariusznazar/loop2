PASS ba10d48dc978b95c56c391d206d9f4f7dd1fd28a

Review of the fix of slice 11's blocking findings, range 64fd4a13..ba10d48d. The range changes one file, `tests/sim/saved-game-archetypes.test.mjs`.

## The findings

### 1. The foundation check fails on the new test file — fixed

Both quotations are now whole binding sentences of D-213. `python -B .the-way/elements/common/foundation_check.py` in a clean worktree of ba10d48d gives `0 errors`, exit 0.

### 2. No test protects the refusal of an Understanding with no archetype — fixed

The first test now also refuses a new game with no character and an empty list; the second loads the same empty team with `["craftsman"]`. I repeated the removal in a separate worktree, rebuilding each time:

| `src/browser/sim/saved-game.ts` | Result of the archetype test file |
|---|---|
| as committed | 6 passed |
| ` \|\| known.archetypes.length === 0` removed | exit 1, fails at "no archetype in the Understanding, no character at all" |
| the check asking for every archetype of a new game instead (`!atStart.archetypes.every(...)`), which the task forbids | exit 1, fails in the test of the craftsman alone |

Neither finding was contested.

## New findings in the fix

- **Critical, Important:** none.
- **Minor:** none.

No code of the product changed, and no assertion was removed or weakened.

The Minor findings of the first review stand as they were; they were not in the findings file and block nothing.

## Declined to judge

None.

## Checks run

In a worktree of ba10d48d, after `npm ci` and `npm run build`:

- `python -B .the-way/elements/common/foundation_check.py` — exit 0.
- `node --test tests/sim/saved-game-archetypes.test.mjs` — exit 0, 6 passed; and with the two changes of the table above — exit 1 each.
- `node --test` on `previous-programs`, `saved-game`, `saved-game-pieces` and `saved-game-spells` in `tests/sim/` — exit 0 each.
- `npx eslint` and `npx prettier --check` on the changed file — exit 0 each.
- Not run: the full gate and a `progression` measurement, as the handoff forbids.
- No check ran longer than 15 minutes.

The fix report says `prettier --check` fails on the table of `guidelines/coding-saved-game.md`, at the base too. It blocks nothing: the rule of the formatter covers TS/JS, Python and Bash files, not Markdown.

## Reaches beyond the dispatch

- `guidelines/testing.md:38-94` — part of what the first review left unread.

## Working copies

- `.runs/review-slice-11/` held a worktree of ba10d48d (`wt`), a copy of the source and an output file. All of it was removed.

## Unread material

- `guidelines/testing.md` is still not read whole: some rules after the table of permissions and the ends of long table rows on the account server and deployment, which this fix does not reach.

## Searches not found or unclear

none
