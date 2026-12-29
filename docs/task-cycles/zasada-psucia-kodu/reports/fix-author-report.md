# Fix report — zasada-psucia-kodu, review of the whole change

**Status:** done

## Findings

### Minor 1 (`tests/sim/judging-whole-take.test.mjs`, the judging case without a precondition) — fixed

- Fix: a `precondition` assertion that these runs tell a flint apart. The take list gains `moss` 2; the same program dropping the moss instead of the flints takes as long, keeps the flints, and must judge differently.
- The repair the finding proposes (three flints on the list against two) was not used: the program drops every flint it holds, so both judgings would end with none and be equal.
- Commit `8538673b7`; one file, 16 lines added, 12 removed by the diff's shape (the rules became a function of the dropped item). No product code changed.

## Checks

| Command | Result |
| --- | --- |
| `python .runs/author/probe.py` (kept as `reports/fix-author-probe.py`, output `reports/fix-author-probe.txt`; run from the worktree root) | clean code: exit 0, 5 pass; `count + moved`: exit 1, the case fails; `entry("stick", 1)` on clean and on broken code: exit 1 at `precondition` |
| `node --test tests/sim/judging-whole-take.test.mjs` | 0, 5 pass |
| Prettier `--check` and ESLint on the file | 0 |
| `foundation_check.py` | 0 errors |

The source file the probe broke is restored and the game rebuilt. Not run: the full gate, and the mutation tool (the hand break shows the same fault).

## Walk

None: a fix of a review's findings reports no walk.

## Other places that state what changed

`none`: the change alters a test's precondition only. No repeat of code added.

## Defects left uncorrected

none

## Choices

- Moss as the second dropped thing: it is counted, fits the backpack beside the rest (14 of 15) and takes no part in lighting. Cost if wrong: a later change of the data makes the precondition fail loudly, which is what it is for.

## Working copies

`.runs/author/` in the worktree (the probe): removed by its full path; its script is kept in `reports/`.

## Unread material

none

## Searches not found or unclear

none
