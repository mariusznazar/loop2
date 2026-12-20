PASS 8e55e6c7

# Review of the return step — task podzial-game-i-run

Range `02271471..8e55e6c7`, one commit, `8e55e6c7`; `git rev-parse HEAD` in the reviewed worktree gave
`8e55e6c7a22afb4022526551410a877e24ad1647`, the head given. Method: `.the-way/task-cycle/review/SKILL.md`, the return
step's commits reviewed as section 2 gives, against the task (`task-frozen.md`) and the foundation the return step
checks (here the glossary). Author's report: `reports/author-return-report.md`.

Counts: blocking 0; Minor 0; out of scope 1 note.

## Findings

None blocking, none Minor within the task.

Out-of-scope note: `src/browser/sim/run.ts:313` ("the cause is the body's own reading of chill and starvation after
the step") and the file name `src/browser/sim/pick-reading.ts` use the noun "reading" in a meaning other than the
glossary's. Both stood so at the base `0b061a54` (the comment of `streakLossEvents` is unchanged by the task), so they
are not this change's text; the author named `pick-reading.ts` itself. A later clean-up may rename them.

## What I checked

- **The rename is a rename.** `git diff -M --summary 02271471..8e55e6c7` gives
  `rename src/browser/sim/{run-readings.ts => run-readouts.ts} (100%)`, so the file's content, its header and code
  included, is unchanged.
- **Only import lines and the named text.** `git diff -M -U0` holds 21 removed and 21 added lines: 19 import lines
  (the simulation's `pick-reading.ts`, six files of `src/browser/view/`, nine of `tests/sim/`, three of
  `tests/view/`), each changing `run-readings.js` to `run-readouts.js` and nothing else in the line; the header line of
  `src/browser/sim/now-next.ts:3`; and the row of `guidelines/coding-simulation-module.md:46`. No test expectation, no
  check and no line of code beyond those imports changed, so no behaviour can change.
- **Complete.** `git grep -n "run-readings" -- . ':!.the-way'` finds nothing (exit 1); `run-readouts` stands in 21
  tracked files, the renamed file not counted, which is the 19 importers, the header and the table. No dynamic or
  namespace import named the old path: the 19 were all its importers at `02271471`, as the earlier review's search
  of importers showed.
- **The table** keeps alphabetical order (`run-end.ts`, `run-readouts.ts`, `run-record.ts`) and status `copy`.
- **The term against the glossary.** `foundations/glossary.md:253`, `## reading`: "A reading is one pass of the
  browser view in which it reads the browser's clock, passes the real time elapsed to the simulation … and draws the
  screen from the game state it then holds". The old name used "readings" for what the screen takes from the state,
  another meaning of a glossary noun, which the-way's WAY-99 asks not to keep. So the judgment to rename is right, and
  renaming is the right remedy rather than an entry, since the meaning the file needs is no term of its own. The new
  word "readout" has no glossary entry and collides with none (`git grep -niE "\breadouts?\b"` over `foundations/`
  and `guidelines/` finds only the new table row). It renders the task's own word „odczyty” (*To do* 1, "odczyty dla
  ekranów"). The remaining "reading" words in the change's files are the verb ("without reading `nowMs`",
  `game.ts:486`, `:514`; "reading the pick there", `run-readouts.ts:69`), not the noun of the glossary.
- **The author's report**, sections on decisions, invariants, part map and rows, agrees with what I found in the
  review of the whole change. Its claim "no `run-readings` left in tracked files" holds.

## Declined to judge

- The rename of `pick-reading.ts` and the wording at `run.ts:313`: outside the task's text, standing so before it
  (note above).

## Checks run

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` | `8e55e6c7…`, as given |
| Rename | `git diff -M --stat` / `--summary 02271471..8e55e6c7` | rename at 100% similarity; 22 files, +21 / −21 |
| Changed lines | `git diff -M -U0 02271471..8e55e6c7`, read whole | 19 imports, 1 header line, 1 table row |
| Old name left | `git grep -n "run-readings" -- . ':!.the-way'` | 1 (none) |
| New name | `git grep -c "run-readouts" -- . ':!.the-way'` | 21 files |
| Glossary | `foundations/glossary.md`, entry `reading`, read whole; `grep` for headings with read/odczyt and for "readout" | one entry `reading`; no `readout` |

Not run, as the dispatch gives: `npm test`, `progression`, Stryker. I ran no typecheck or tests of my own for a change
of import paths and two text lines; the author reports typecheck, build, ESLint, Prettier and 2062 tests passing, and
an import of a path that does not exist would fail its test file at load.

## Reaches beyond the dispatch

- `git show` of the base's `streakLossEvents` comment (in my earlier saved reading of base `run.ts`), to tell that
  `run.ts:313` predates the task.

## Working copies

None made; `.runs/review-whole/` was not created again.

## Unread material

none — the author's report, the commit's diff and the glossary entry were read whole; of the task, the passages
*To do* 1 and 7–8 bear on the rename and were read before, in the review of the whole change.

## Searches not found or unclear

none
