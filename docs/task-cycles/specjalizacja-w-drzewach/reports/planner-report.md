# Planner report — specjalizacja-w-drzewach

Status: done with concerns

- Plan: `.runs/task-cycles/specjalizacja-w-drzewach/plan.md` — 16 slices, 14 entries of the table of foundation entries (13 foundation entries and the skill text of Settlements row 7).
- Size report: `.runs/task-cycles/specjalizacja-w-drzewach/plan-size.md` — every slice fits; slices 1, 7, 8, 11, 12, 14 and 15 fit by ranges of one file.
- No test, gate or build was run. No open design choice and no reserved choice was found; version 21 of the saved game is what the worktree holds.

## Concerns

1. A `browser-view` slice cannot read the styleguide whole: with `guidelines/testing.md` it is over the limit of one agent before any code. The plan names ranges (Choice „styleguide by ranges”). `AGENTS.md` of the repository says to read the styleguide before changing a file of `browser-view`, and the part map puts `tests/view/**` there, so an executor of slices 1-5 who follows it literally reads about 96 000 tokens more than planned. Say in those handoffs which reading stands.
2. Slices 1, 5, 7, 12 and 14 stand between 137 000 and 147 000 estimated tokens, and walks add steps the script does not measure. Slice 5 (computation) and slice 14 (design and screenshots) are the likeliest to prove too large.
3. The foundation check reports broken quotations between the foundation step and the slice that moves them (slices 1, 7, 9, 11, 12, 13, 15). Choice „quoted passages” binds the writer of the foundation step: without it the quotations of some twenty test files move and no slice holds them.
4. The numbers of „Kontra” and „Zwinny odskok” go into the entries before they can be computed (`resolveCombat` has no „Kontra” yet). Slice 5 stops if the computation refutes them.
5. For the writer of the entries: the *Rationale* of D-144 and of D-379 says that with two ranks of the dodge branch the dodge takes the whole strike of the wolf; with one rank that is no longer so.
6. The table of trust boundaries in `guidelines/testing.md` names the cases of the saved game and of the judging cache by version and count; slices 8, 9 and 10 change it.
7. Between slices 7 and 10 some tests fail by design; each is named in the slice that leaves it and in the one that fixes it.

## Guidelines

- Read whole: `coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `styleguide-browser-view.md`, `testing.md`. `coding-balance-instrument.md` was not read: no slice changes code of `balance/`.
- Missing: none. Uncertain: the two points under Searches below. The styleguide holds no rule for tiles of branches or dots of ranks; slice 14 writes it into „The screen Postać”.
- Order against the styleguide's order-of-work example (environment, values at their source, one screen, its states; named there as an example and no rule): the plan puts the data and the simulation first, then „Cofnij” on today's list, the words of a tile, the new look, Wiedza and the measurement. The steps of environment and tokens have no work here: no new token, role or shared control is expected.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-425 whole (size of files, for the move rule); D-418 and D-419 in part (their first lines, for the screenshots of To do 11); D-142, D-143, D-148 and D-462 seen inside ranges read. D-213 only located, and named in the *Read* of slice 10.
- Product code and tests named by the slices, and `.claude/skills/loop2-balance/SKILL.md` and `loop2-play/SKILL.md` in parts, to cut the slices.
- `.the-way/task-cycle/slice_size.py`, the head of `remarks_check.py`, `product-guidelines/reading.md` and `change/ui_check.md`.
- The plan and size report of the cycle of `warunki-i-laczniki-regul` from commit 7dd27474, in part: another task's record, read for how this repository sizes the reading of the styleguide.

## Working copies

`.runs/planner/` held three short scripts that rewrote the plan (`renumber.py`, `edit.py`, `edit2.py`). Each was removed, and the directory with them. No worktree or screenshot was made.

## Open questions

None that blocks the plan.

**Unread material:** none

**Searches not found or unclear:**

- Unclear: `.the-way/product-guidelines/reading.md` gives each guideline file whole, and `task-cycle/slice_size.py` limits a slice to 150 000 tokens; for the styleguide of loop2 the two cannot both hold, and no rule says which yields.
- Unclear: whether a slice that only changes expectations in `tests/view/` reads the styleguide and the browser-module guidelines, since the part map puts those tests in `browser-view`.
- Unclear: whether a player profile in `balance/players/*.json` is a file of the kind `balance-instrument` in the index of `guidelines/coding.md`; taken as data.
- Not found: plans of earlier cycles under `.runs/task-cycles/` of the main checkout (it holds directories of reports alone); found in git history.
