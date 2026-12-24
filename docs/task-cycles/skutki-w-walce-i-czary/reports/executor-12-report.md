# Report — executor of slice 12

**Status:** done with concerns

The seven files of the slice are green. `tests/view/spells-pick.test.mjs` also holds a hand-written list of the group, is red on the base and after the slice, and is not in the slice's *Change*; the foundation check still shows its two quotations of D-290 and the two of `tests/view/repair-pick.test.mjs`.

## Commit and files

Worktree `.runs/worktrees/skutki-w-walce-i-czary-wpisy`, branch `task/skutki-w-walce-i-czary-slice-12`, base 8d514017.

- `cdf3afcc9562876c7fdcd8c729bb17052074ddcf` test: the hand-written lists of the group „Żywność i walka” hold „Żar” and „Szron” (slice 12, D-290)

| File | Added | Removed |
|---|---|---|
| `tests/sim/gear-wear.test.mjs` | 2 | 0 |
| `tests/sim/pressure.test.mjs` | 2 | 0 |
| `tests/view/gear-editor.test.mjs` | 2 | 0 |
| `tests/view/pressure-pick.test.mjs` | 3 | 1 (the quotation of D-290) |
| `tests/view/program-editor.test.mjs` | 4 | 0 (two lists) |
| `tests/view/rule-pick-view.test.mjs` | 2 | 0 |
| `tests/view/rule-picks.test.mjs` | 2 | 0 |

No product code changed. No list needed code. Every changed expectation has one cause, in the requirement: D-290 puts „Żar” and „Szron” after „Zawierucha” (data of slice 6).

## Checks

Each test file was run with `npm test -- <file>`, on the base (before the edit) and after it.

| File | Base exit (failures) | After exit (pass/fail) |
|---|---|---|
| `tests/view/rule-picks.test.mjs` | 1 (1) | 0 (15/0) |
| `tests/sim/pressure.test.mjs` | 1 (1) | 0 (17/0) |
| `tests/sim/gear-wear.test.mjs` | 1 (1) | 0 (18/0) |
| `tests/view/pressure-pick.test.mjs` | 1 (1) | 0 (7/0) |
| `tests/view/gear-editor.test.mjs` | 1 (1) | 0 (10/0) |
| `tests/view/rule-pick-view.test.mjs` | 1 (1) | 0 (17/0) |
| `tests/view/program-editor.test.mjs` | 1 (2) | 0 (61/0) |
| `tests/view/spells-pick.test.mjs` (not mine) | 1 (1) | 1 (9/1) |
| `tests/view/repair-pick.test.mjs` (not mine) | not run | 0 (5/0) |
| `tests/sim/spells-data.test.mjs` (not mine) | not run | 0 (15/0) |

- `npx prettier --check` on the seven files: exit 0.
- `npx eslint` on the seven files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 on the base (6 errors) and after (5 errors). The one that went is the quotation of `tests/view/pressure-pick.test.mjs:74`. Left, all on the base too:
  - `tests/view/repair-pick.test.mjs:75` and `:139`, `tests/view/spells-pick.test.mjs:83` and `:104`: a quotation in no binding sentence of D-290;
  - `foundations/invariants.md:1551`: `craftsman-first-maps` reads `test` and no test cites it.
- Not run: the full gate, the full `progression`, `tests/sim` and `tests/view` whole (the handoff forbids them).
- No check ran longer than 15 minutes.

## Own-work check

Requirement: each hand-written list of the group „Żywność i walka” holds the two spells after „Zawierucha” and before „Ucisk”.
Check: a multiline search over the tracked files, without `.the-way`, for `gale` followed by `pressure` and for „Zawierucha” followed by „Ucisk”.
Result: the requirement is not met in two files outside my *Change*:

- `tests/view/spells-pick.test.mjs:116-117` (list), `:83` and `:104` (quotations of the old sentence); the test at `:103` is red since before this slice;
- `tests/view/repair-pick.test.mjs:75` and `:139` (quotations of the old sentence only; its tests pass).

**Recommendation:** the orchestrator adds these two files to this slice or to another one before the full gate, unless slice 13 already owns them (I did not open the plan). The fix is the same as here: two entries in the list and „Żar”, „Szron” in four quotations.

## Walk

The slice alters no behaviour a user sees: it changes tests alone. The walk of the pick is left to slice 13 by the slice's *Goal*.

## Reaches beyond the dispatch

- `guidelines/testing.md` to the section *Trust boundaries*, and the head of `guidelines/coding.md` to its general rules: AGENTS.md requires them before changing tests.
- `.the-way/task-cycle/change/slice.md`: the method names it. `walkthrough.md`, its first lines: to judge whether a walk applies.
- `scripts/test.py`: `npm test` refused more than one file at a time.
- `tests/view/spells-pick.test.mjs`, `repair-pick.test.mjs`, `spells-data.test.mjs`: run and searched, not changed, to check the other lists.

## Working copies

No worktree or clone made; `.runs/executor-12/` was not used. Test output logs went by mistake to the session's scratch directory `the session's scratchpad` instead of `.runs/executor-12/`; all removed.

## Other places that state what changed

Searched: `gale` followed by `pressure`; „Zawierucha” followed by „Ucisk” or „i „Ucisk”, any whitespace between; „after „Odskocz” and before „Ucisk”” and its Polish form; „no test holds yet”.

- Changed, in my *Change*: the lists of the table above and the quotation in `tests/view/pressure-pick.test.mjs`.
- Named only, outside my *Change*: the places in `tests/view/spells-pick.test.mjs` and `tests/view/repair-pick.test.mjs` given above.
- Named only, outside my *Change*: the *Verification* of D-290 in `foundations/decisions.md` says of „the places of „Żar” and „Szron”, which no test holds yet”. Tests hold those places now (`tests/view/rule-picks.test.mjs`, and `tests/sim/spells-data.test.mjs:149`), so the words „and the places of „Żar” and „Szron”” and their part of the *complies* and *violates* cases are stale. The other hits of „no test holds yet” belong to other decisions.

Code taken over: none.

## Problems observed

- The handoff names `tests/view/repair-pick.test.mjs` as red from unfinished parts 37–39; on this branch after the slice it passed (5/0).
- The session's working directory was the task worktree `skutki-w-walce-i-czary`; the handoff names `skutki-w-walce-i-czary-wpisy`, where all work was done.

## Choices

- `spells-pick.test.mjs` and `repair-pick.test.mjs` left unchanged, since the slice's *Change* lists seven files. Way rejected: change them under the *Goal*'s words „each hand-written list”; cost of that: a conflict with a slice made at the same time. Cost if wrong: one short further dispatch.

## Unread material

`guidelines/coding.md`: read in part (the first 14 000 characters). `guidelines/testing.md`: read from the start into *Trust boundaries* (lines 1–160), which covers the range the handoff names.

## Searches not found or unclear

- The *Goal* says each hand-written list of the group holds the two spells, and its *Change* omits `tests/view/spells-pick.test.mjs`, which holds such a list and is red.
