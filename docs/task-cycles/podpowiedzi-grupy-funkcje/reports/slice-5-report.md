# Slice 5 report — room in the view for the new hints

**Status:** done
**Commit:** `6a4c2a337` on `task/podpowiedzi-grupy-funkcje` (base `b27ea41c5`); one commit, the slice's only change.

## Files changed

| File | Change |
|---|---|
| `src/browser/view/program-advice-report.ts` | new file, +66 |
| `src/browser/view/program-panel.tsx` | +7 / −52 (the advice effects leave for the hook; their imports go) |
| `src/browser/view/tutorial-tracker.ts` | +23 / −5 (`pathAfter` added, `goOn` uses it, the `default` of `momentLasts` split) |
| `src/browser/view/tutorial-moments.ts` | +3 (`default: return null` in `stateMomentLasts`) |
| `src/browser/view/tutorial-layer.tsx` | +3 (`default: return null` in `partOf`) |

Total: 5 files, 106 insertions, 39 deletions. No test file changed.

## What the slice did

- **P-5, the hook.** The effects that report the panel's advice (two `useEffect`, one `useLayoutEffect`, the `wasEditing` ref and the mark of the sentence) moved from `ProgramPanelView` into `useAdviceReport` in `program-advice-report.ts`, with the same dependency lists. The panel now calls the hook once with what it shows. The hook does not import from `program-panel.tsx` or `tutorial-tracker.ts`: its `hints` parameter is typed structurally, so the two moved pieces use no definitions of each other.
- **P-5, the path progress.** The advance rule of a path of steps (`goOn`) moved its logic into the module-level function `pathAfter` in `tutorial-tracker.ts`. It is pure: it returns the new `Going` or `null` where the path is over (a skip, or past the last step that still stands).
- **P-11, the pass-over.** A moment whose kind the game state does not hold is held by none (`stateMomentLasts` `default: return null`). The tracker gives such a moment no case, so it never lasts (`momentLasts` now has an explicit `firstMapRun` case and `default: return false`). The layer's `partOf` returns `null` for a kind it has no case for, so it draws nothing. None of the existing data has a kind outside these cases today, so behaviour is unchanged.

## Checks (command → exit code)

| Check | Command | Exit | Result |
|---|---|---|---|
| Typecheck | `npm run typecheck` | 0 | clean |
| Lint of the five changed files | `npx eslint <the five files>` | 0 | clean |
| Formatting, first run | `npx prettier --check <the five files>` | 1 | `program-advice-report.ts` needed one line wrap |
| Formatting, after fix | `npx prettier --write src/browser/view/program-advice-report.ts`, then `npx prettier --check <the five files>` | 0 | clean (the diff was the one wrap of `hints:`) |
| Focused view test | `npm test -- tests/view/program-panel-advice.test.mjs` | 0 | 5 of 5 pass |
| Focused view test | `npm test -- tests/view/program-panel.test.mjs` | 0 | 62 of 62 pass |
| Focused view test | `npm test -- tests/view/camp-programs.test.mjs` | 0 | 17 of 17 pass |
| Focused view test | `npm test -- tests/view/tutorial-tracker.test.mjs` | 0 | 16 of 16 pass |
| Focused view test | `npm test -- tests/view/tutorial-moments.test.mjs` | 0 | 9 of 9 pass |
| Focused view test | `npm test -- tests/view/tutorial-paths.test.mjs` | 0 | 11 of 11 pass |
| Focused view test | `npm test -- tests/view/tutorial-first-run-steps.test.mjs` | 0 | 5 of 5 pass |
| Focused view test | `npm test -- tests/view/tutorial-shared-condition.test.mjs` | 0 | 7 of 7 pass |
| Focused view test | `npm test -- tests/view/tutorial-layer.test.mjs` | 0 | 17 of 17 pass |
| Size rule (invariant `function-and-file-size`) | `python <the shared queue script of the author's machine> -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | `OK` |

Logs of these runs are in `a directory of the session outside the repository` (`typecheck.log`, `views.log`, `size.log`, `t-<file>.log` per view test). They are output logs, not working copies.

Free memory before the runs: 12.96 GB. At most two processes ran at once: the size test through the queue and the view tests in sequence.

Not run: the foundation check (not in this slice's *Checks*); the full suite (the cycle's run, per the handoff and the method).

## Own-work check (section 3)

- **Requirement:** P-5 — the moved code reports the same advice at the same moments, and the progress of a path goes on as before.
- **Check:** the nine focused view tests above, which cover the panel's advice reports, the tracker's paths and steps, the moments, and the layer.
- **Result:** all pass, 0 failures.
- **Requirement:** P-11 — a kind the view has no case for passes over.
- **Check:** none run. The slice forbids test changes, and no kind outside the current cases exists in the data yet, so no existing test reaches the new `default` branches. The branch is therefore unprotected until slice 6 adds the new kinds and their test. This is a gap I name, not a pass.

## Choices made

1. **The hook's `hints` type is structural** (`{ report(report: { shared: SharedReport }): void }`), not the tracker's `TutorialTracker` type. Rejected: importing `TutorialTracker`, which would make the hook file depend on the tracker file the slice keeps apart. Cost if wrong: none found; the typecheck accepts it.
2. **"The progress of a path of steps" read as the advance rule (`goOn`).** The start of a path (the progress set in `standingAt`) stayed in `createTutorialTracker`. Rejected: moving the start too; the slice names the progress, and the start is short. Cost if wrong: one more small move in slice 8, if the orchestrator wants it.
3. **P-11 defaults:** `stateMomentLasts` returns `null`, the tracker returns `false`, `partOf` returns `null`. Rejected: keeping the old tracker default (`memory.firstRun && mapRunGoesOn(state)`), which would let an unknown kind last during a map run, which P-11 forbids. Cost if wrong: a new kind must get its own case in slice 6 or 7; slice 6 and 7 are the place to add those.

## Other places that state what changed

None. The slice moves code and adds defaults; it alters no count, name, list or path that a file states. Searches not made beyond this: none needed.

## Defects left uncorrected

None seen in the moved code.

## Unread material

None of the dispatch's *Read* was left unread. Read whole: `slice.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` (two parts), `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/tutorial-shared.ts`, `foundations/part_map.md` (lines 1–59, the whole file), `foundations/decisions.md:898-916` and `:17010-17055`, `foundations/invariants.md:35-44`, `:1298-1307`, `:1498-1507`, and the four code files of the change. `guidelines/testing.md` was not read because no test was written or changed.

## Searches not found or unclear

None.

## Reach beyond the dispatch

`a place in the author's private notes` and `.ai/rules/scripts.md`, read for the commit and for the hook's rule display. Not a part of the slice's reading.

## Working copies

None made in the worktree. One copy of the new file, taken before the formatter ran, was made in the scratchpad and removed. The commit was made in the task's own worktree.

## Problems as observed

- The `rules-on-demand` hook blocked two Bash calls (a read of `package.json` and the commit), each time with a rules file, and asked for a repeat. I repeated each call unchanged; the second repeat committed.
- The commit's author address is `mariusznn@gmail.com`, from the conditional entry for the `mariusznazar` remote, as the git rules say; expected here.
