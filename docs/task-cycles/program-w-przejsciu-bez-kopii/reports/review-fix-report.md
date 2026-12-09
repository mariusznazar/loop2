PASS b20bcb65cbd70e972c5a8b6d7d54858e9a6046bd

# Review of the fix of the Minor findings — program-w-przejsciu-bez-kopii

Range `78f2e831..b20bcb65`, one commit (`b20bcb65`) by a fresh author. `git rev-parse HEAD` in the
reviewed worktree is `b20bcb65cbd70e972c5a8b6d7d54858e9a6046bd`, the head given. Bounded by
`reports/fix-findings.md` (M1–M3, all Minor, within the task) and read with
`reports/author-fix-report.md`, as `.the-way/task-cycle/review/fix.md` gives.

Counts: blocking 0 · Minor 2 (M3 remains, N1 new; both within the task) · out of scope 0.

## Each finding

**M1 — fixed.** `showProgram` of a panel in mode `run` now resolves through `asPlayed`
(`src/browser/view/program-panel.tsx:1019-1025`), so asking for the played program's number shows
the copy, and its doc comment says so (`program-panel.tsx:183-188`). The panel of Programy keeps
`savedShown` alone (`mode !== "run"`). The new case „showProgram of the panel of a map run shows the
program the character plays as the copy, and another program as a saved one”
(`tests/view/program-panel.test.mjs:1702-1716`, the test opening at line 1704) checks both sides. The probe
`reports/review-fix-probe.mjs` removed `asPlayed` from `showProgram` in the built panel, and that
case failed, the only one to fail (`reports/review-fix-probe-result.txt`). The D-336 case
(`tests/view/run-screen.test.mjs:962-990`) now shows a second saved program, `showProgram(2)`, a
state a pick can reach, and its preconditions are unchanged; the author reports that removing the
`shown.kind !== "copy"` guard of `scrollToRule` fails it. I did not repeat that mutation.

**M2 — fixed.** The condition that could not be false is dropped from `canSwitchTo`
(`program-panel.tsx:337-352`), and the comment names `asPlayed` as what keeps the played program
from being shown as saved. I traced every writer of `shown` on the new head: the list's
`onChange` (only offered values), `update` → `nextShown` (last branch through `asPlayed`; the
other branches give the copy or run without a map run, where `canSwitchTo` is false),
`createProgram` (a fresh number), `switchProgram` and `addDiscoveredRule` (the copy), `showProgram`
(now through `asPlayed`). None can give the played program as saved, so the drop changes no
behaviour, and D-174's sentences remain true as written. The switch button's absence beside the
copy stays tested in „„Przełącz postać na ten program” stands beside another saved program only…”.

**M3 — remains; the author's contest is accepted as to the fix, not as to the defect.** The
author's evidence holds: every way to keep „Las — niezapisane zmiany” (a name the player typed)
apart from the marked „Las” changes the text *To do* 1 quotes or D-169's rule of names, so no fix
stays within the task's text. The defect still exists on the new head (`program-panel.tsx:213-254`,
unchanged), so I keep the finding as a Minor that remains, mandated by the task, for the request's
list of Minor findings; it blocks nothing (WAY-162).

## The fix diff

No new Critical or Important finding. No code made for a test's input, and no comparison changed
under a test.

**N1 — new, Minor, within the task — `tests/view/run-screen.test.mjs:966-974`.** The D-336 case
builds its second program by hand (`{ ...played, id: 2, name: "Drugi" }` and `nextProgramId: 3`
spread into the state), not through the simulation. The author says `createProgram` gives an empty
program, but the product has `copyProgram` (`src/browser/sim/programs.ts`, „Kopiuj”, D-167). That
function gives exactly a second program with the first one's content, and `tests/view/rule-signs.test.mjs`
already uses it for the same purpose in this change. A state assembled by hand can drift from what
the game makes, for example in a field a later change adds to a program. Today the case's
preconditions hold and it passes. Suggested: `copyProgram(diverged(), 1).state`.

## Checks run

| Check | Where | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | exit 0 — 0 error, 0 warn, 122 info |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | exit 0 — 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 78f2e831 b20bcb65` | reviewed worktree | 3 files, +27 lines; `program-panel.tsx` 1057 → 1060 |
| `npx eslint` and `npx prettier --check` on the three changed files | reviewed worktree | exit 0, exit 0 |
| `npm run build` | worktree of `b20bcb65` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | worktree of `b20bcb65` | exit 0 — 0 over a threshold in 475 files |
| Probe `reports/review-fix-probe.mjs`: `node --test` on `tests/view/program-panel`, `run-screen`, `account-screen`, `rule-signs` (`.test.mjs`), on the head as built and with `asPlayed` removed from `showProgram` (09:21–09:22) | worktree of `b20bcb65` | as built: exit 0, 231 of 231; mutated: exit 1, 1 failing (the new M1 case) — `reports/review-fix-probe-result.txt` |
| Manual: tracing every writer of `shown` on the new head | — | M2 above |

Not run: the full `npm test` (the handoff forbids it; CI on the request is the gate); `tests/sim`,
since no file of `simulation` changed. No command ran longer than 15 minutes.

## Declined to judge

none

## Reaches beyond the dispatch

- `tests/view/rule-signs.test.mjs` and `src/browser/sim/programs.ts` (`copyProgram`), to see whether
  a function of the product makes the second program the D-336 case needs (N1).

## Working copies

- `.runs/review-fix/head`, a worktree of `b20bcb65` whose `node_modules` and `.the-way` were
  junctions to the reviewed worktree's. I removed the junctions with `rmdir` and then the
  worktree with `git worktree remove --force` and `git worktree prune`. The reviewed worktree's
  `node_modules` and `.the-way` are intact, and its `git status --short` is empty.
- `.runs/review-fix/probe.mjs` and `probe-result.txt` were removed with the directory
  `.runs/review-fix`, which no longer exists. Kept in `reports/`: `review-fix-probe.mjs` (run from a
  head worktree as `node ../probe.mjs`) and `review-fix-probe-result.txt`.

## Unread material

none — the findings file, the fix report and the whole fix diff were read whole; no further
foundation entry or guideline was needed beyond those read for the review of the whole change.

## Searches not found or unclear

none
