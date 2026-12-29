PASS 163f941c87f39f2699531f240576decdf4061bd7

Review of the fix, range f7a6c301d..163f941c8, against `review-whole-findings.md`. The commit touches no product code.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **One test name still describes the old look** (within the task, does not block; the same kind of fault as finding 8, in a place its list did not name). `tests/view/region-strips.test.mjs:452`: "a waiting circle is a link on panel with its frame and the icon of its attacker in accent, or „●” where none attacks". The body checks the opposite: the icon has its own colours and only its outline stands in `accent`, as D-331 now says. The comment above it was reworded in this fix, the name was not. When the test fails, its name tells the reader to look for an icon in `accent`. A name such as "… with its frame and the outline of its attacker's icon in accent" closes it.

## The findings of the findings file

| # | State | Evidence |
|---|---|---|
| 1, blocking | fixed | The new case of `iconPlaces` has places of 16.8, 16, 31.9, 32 and 15.9 px and cites D-512; I recomputed the written numbers from the sentence of D-512. Three breaks in `dist/` each fail it: `whole` always false, no rounding of the corners, and one multiple of 16 px whatever the place. |
| 2 | fixed | *Verification* of D-1060 names the reserved pictures given in words. |
| 3 | fixed | Both copies of `reserved_icons.md` are identical and tell the two shields apart. |
| 4 | fixed | The example of D-331 agrees with its binding sentence. |
| 5 | fixed | The five pairs stand in D-42, D-322, the invariant and its test with a control. A lighter `plate-move` fails the test at 2.259:1, a lighter `plate-spells` at 2.235:1. |
| 6 | fixed | *Bad* speaks of an unavailable action, the repeated sentence is gone, D-291 and D-325 are in the list. |
| 7 | fixed | The pinned values are gone. The new test holds D-40: with `plate-fire` given the colour of `plate-move` it fails. The source of the check of one module is named. |
| 8 | fixed | All seven places reworded, and two more the author found. One place outside that list remains, Minor 1. |

None was contested. The fix broke nothing I found: no check of a test was loosened but those finding 7 asked to remove. The width of a large icon is still checked in `shared-controls`, and that of a small one in `character-gear` and `run-controls-look`.

## Declined to judge

- How far the plate goes beyond the drawing (2 and 3 px) and its corners (4 px) now stand in no test. No decision states them, so nothing binding lost its check.

## Checks run

In a worktree of the head with its own `npm ci` (exit 0), except where said.

| Check | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node --test --test-concurrency=2` on the 12 files `terrain-picture`, `game-icon`, `map-page`, `order-page`, `region-strips`, `shared-controls`, `spells-pick`, `trip-plan`, `world-area`, `character-gear`, `character-screen` and `tests/sim/archetypes` | 0 | all pass |
| `python -B tests/invariants/test_design_token_contrast.py` | 0 | 5 tests |
| Three breaks of `iconPlaces` in `dist/`, with `terrain-picture.test.mjs` | 1 each | detected |
| Two lighter plates in `tokens.css`, with the test of contrast | 1 each | detected |
| Two plates of one colour, with `game-icon.test.mjs` | 1 | detected |
| `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree | 0 | 0 error, 0 warn |

Not run: the full suite and Docker's `loop2-container-icons`, which CI runs; `tests/quality`, on whose result I rely on the author's report; a browser, since no product code changed. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `iconPlaces` in `src/browser/view/terrain-picture.ts`, to recompute the numbers of the new test.
- A search of the names of tests in `tests/view` and `tests/sim` for the old wording, which gave Minor 1.

## Working copies

- `.runs/review-whole/`, with a worktree of the head in `head/` and logs: removed, the worktree with `git worktree remove --force` and `git worktree prune`.

## Unread material

none

## Searches not found or unclear

none
