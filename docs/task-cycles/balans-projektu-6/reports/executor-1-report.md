# Executor report — slice 1: move the candidates of a stock out of the progression file

**Status:** done

## Commits

- `0c71a964d` refactor: :recycle: move the candidates of a stock out of the progression file (base `97df8773c`)

## Files changed

| File | Change |
|---|---|
| `balance/stock-candidates.mjs` | new, 98 lines: opening comment, imports, and the four functions moved unchanged (`sourceOf`, `feedOf` private; `solvedOf`, `candidatesOf` exported) |
| `balance/progression.mjs` | 89 lines changed: 87 removed, 2 added (the four functions removed with their comments; imports pruned to what it uses; one import line added from `./stock-candidates.mjs`) |
| `guidelines/coding-balance-instrument.md` | 1 line added: row `balance/stock-candidates.mjs | copy | —` in the table of files, before `balance/stock.mjs` |

Totals of the commit: 3 files, 101 insertions, 87 deletions.

## Checks

Memory before the first test: 19.45 GB free.

| Check | Command | Exit | Result |
|---|---|---|---|
| Progression feed | `npm test -- tests/balance/progression-feed.test.mjs` | 0 | 26 tests, 26 pass, 0 fail |
| Progression archetype | `npm test -- tests/balance/progression-archetype.test.mjs` | 0 | 15 tests, 15 pass, 0 fail |
| Ore mark | `npm test -- tests/balance/ore-mark.test.mjs` | 0 | 8 tests, 8 pass, 0 fail |
| Quick progression | `npm test -- tests/balance/quick-progression.test.mjs` | 0 | 10 tests, 10 pass, 0 fail |
| Size rule (ran through `heavy.py`, in background, about 20 s) | `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | Ran 2 tests, OK |
| ESLint | `npx eslint balance` | 0 | no output |
| Prettier | `npx prettier --check balance guidelines/coding-balance-instrument.md` | 0 | all files use Prettier code style |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Nothing of the listed checks stayed unrun. No failing run, so no rerun pair to report. No test was written: the change is a move with no behaviour change, and the existing tests of the four files cover it. No invariant test was touched.

The check of the whole suite was not run (the handoff forbids it for this slice); the one command is not run by this slice.

## Own-work check (section 3)

- Requirement most likely unmet: `progression.mjs` still imports something it no longer uses, or the new file imports from `progression.mjs`.
- Check: the grep for the moved names in `progression.mjs` (`givenTo`, `programWithoutOre`, `thingsAmong`, `listWithoutExtracted`, `standingThings`, `sourceOf`, `feedOf`, `solvedOf`, `candidatesOf`) and the lint run. Result: only `candidatesOf` and `solvedOf` remain in `progression.mjs`, they are imported from `./stock-candidates.mjs`; `npx eslint balance` reported no unused import; the new file imports nothing from `progression.mjs`; the two files re-export nothing.

## Walkthrough

Not applicable: the change alters no behaviour a user sees (a pure move in the balance instrument).

## Other places that state what changed

Searched for the four names across the repository (excluding `.runs`). Found:
- `balance/extraction-stock.mjs:90, 99, 130`: `candidatesOf` is named in a comment and passed as a parameter (`candidatesOf` injected into `extractionSourcesOf`). It is not an import, so nothing changes there.
- `tests/balance/extraction-stock.test.mjs:472, 534`: stub objects named `candidatesOf`. Not an import; nothing changes there.
- `guidelines/coding-balance-instrument.md`: the table of files, changed as above.

No other place states the file list of the balance instrument.

## Unread material

- `foundations/decisions.md:904-921` (D-425): read as a range. Whole.
- `foundations/decisions.md:16318-16335` (D-982): read as a range; no conflict with a pure move.
- `foundations/invariants.md:1498-1507` (function-and-file-size): read as a range.
- `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `balance/progression.mjs`, `task-cycle/change/SKILL.md`, `task-cycle/change/slice.md`: read whole.
- Read the author's private rule on git (on the hook's request before the first commit attempt; that attempt was blocked and re-issued unchanged).

## Searches not found or unclear

None.

## Choices

- Exported only `solvedOf` and `candidatesOf` from the new file, because `progression.mjs` uses only those two. Rejected: exporting all four. Cost if wrong: none now; a later user of `sourceOf` or `feedOf` would export it then.
- Kept the moved functions' JSDoc comments and D-numbers as they were, so the move stays a pure move. Rejected: rewriting comments in English. Cost: the moved comments keep their Polish-free but shorthand wording; no behaviour impact.
- Table row status `copy`, decision `—`, matching the other non-exemplar files of the table.

## Working copies

None made. The slice worked in the worktree itself, so there is nothing to remove.

## Concerns

- The file-size rule passed, but I did not measure the exact code-line count of `progression.mjs` after the move; the rule's pass is the evidence. Slice 2 (adds an estimated 15 to 25 lines) can take the margin from there.
- A `PreToolUse` hook (`rules-on-demand`) blocked the first commit attempt until the git rule file was read; the commit was then re-issued with the same content.
