Status: done

# Slice 18 report — the game view hands the mark to the saver

Commit: `a6f5a050` on branch `task/odrzucony-zapis-bez-utraty` (base `4fef4e57`). Working tree clean after the commit.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/game-view.ts` | 6 | 0 |
| `src/browser/view/state-store.ts` | 9 | 0 |
| `tests/view/state-store.test.mjs` | 40 | 1 |

What changed:

- `game-view.ts`: `GameViewOptions` gets the optional `afterRefusedLoad` with its doc; `createGameView` passes it to `createStateStore` as `options.afterRefusedLoad ?? false`, the same form as `afterConflict`. The option `afterRefusedSave` that the same file hands to `openJudgingCache` is untouched, as the slice says.
- `state-store.ts`: `StateStoreOptions` gets `afterRefusedLoad`, handed to `createGameSaver` as `afterRefusedLoad: options.afterRefusedLoad ?? false`. `KeptGame` gets a new required field `afterRefusedLoad: boolean`, set in `keep()` from `saver.marked()`. Name chosen to match the option name; the value is the pending mark, so a game built later from the kept state is marked until one of its saves is answered `saved`.
- `tests/view/state-store.test.mjs`: the test helper `onStore` takes an `afterRefusedLoad` option and passes it to the store; one new case, `keep carries the mark of the first save after a refused load while it is pending`, carries a `decision: D-206` line quoting the marking sentence of D-206 (the kept state is the unsaved page-memory state of D-211). The case asserts: an unmarked game keeps `false`; a marked game keeps `true` from the start; after `saveNow()` is answered `saved` (the saved request carried `afterRefusedLoad: true`), `keep()` reports `false`.

## Test first

The new case was written before the source change. First run, `npm test -- tests/view/state-store.test.mjs`: exit 1, the case fails at its first assertion with `a game built unmarked keeps no mark: expected false, got undefined` (no field on `keep()` yet), the other 12 cases pass. The failure is an assertion, not a missing module. The case has no `invariant:` line, so no invariant test was seen failing.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/state-store.test.mjs` (before the source change) | 1 | 12 pass, 1 fail (the new case, expected reason, see above) |
| `npm test -- tests/view/state-store.test.mjs` (after the change, after prettier) | 0 | 13 of 13 pass |
| `npm test -- tests/view/game-saver.test.mjs` | 0 | 31 of 31 pass |
| `npm test -- tests/view/account-screen.test.mjs` | 0 | 135 of 135 pass |
| `npm run typecheck` (`node scripts/build.mjs --check`) | 0 | passes |
| `npx prettier --check src/browser/view/state-store.ts src/browser/view/game-view.ts tests/view/state-store.test.mjs` | 1 first, 0 after fix | first run flagged only the three new `assert.equal` lines of my test; `npx prettier --write tests/view/state-store.test.mjs` reformatted exactly those lines (diff checked: no other line moved); re-check exit 0 |
| `npx eslint src/browser/view/state-store.ts src/browser/view/game-view.ts tests/view/state-store.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors`. Note: the handoff expected errors for D-399, D-386 and `over-limit-game-state`; this run reported none. Observed, not explained. |

Not run: the full `npm test` (held back by the handoff). The quality test with the size rules (`tests/quality/test_function_and_file_size.py`) was not run, see the size note below.

Own-work check (section 3):

- Requirement: the kept state carries the mark still pending (D-206, Slice 17's I-1 amendment), and the option reaches the saver through the store.
- Check: the new case above, which has a `true` and a `false` expectation, so a `keep()` that returns a constant fails it either way; a store that drops the option (not handed to the saver) fails the `true` assertion.
- Showed: after the change, 13 of 13 pass. The mutation runs in my head: a constant `false` fails the pending assertion; a constant `true` fails the unmarked assertion; a `keep()` that loses the mark after the saved answer fails the last assertion. No mutation was run in the worktree.
- Not covered: the hand-over from the game view to the store (choice 12 of the plan: no test of its own for a plain pass-through). Slice 19 holds the page-level case.

No check failed and passed on rerun.

## Size (D-425)

`createGameView` was about 179 lines before the change, now about 180; the threshold in `tests/quality/eslint-size-rules.mjs` is 200 for a function and 800 for a file. `createStateStore` is about 123 lines. No move was needed. The size rule itself was not run.

## Walk (walkthrough.md)

Not read. The slice changes no behaviour a player sees: the game view and the store do not yet receive the option from the page (that is Slice 19), and the kept state gains a field that only page memory reads. Nothing in the running game changes.

## reach beyond the dispatch

- `src/browser/view/game-saver.ts` lines 40–180: read to confirm the saver's `afterRefusedLoad` option and `marked()` (Slice 17 work).
- `src/browser/view/app.ts` around lines 260–290 and `src/browser/view/page-places.ts` line 97: read to see who consumes `keep()`. `app.ts:264` spreads the kept state into page memory, so the new field travels with it; no change needed there.
- `tests/view/account-screen.test.mjs` around line 2773 and `tests/view/end-question.test.mjs` lines 950–970: read; they compare fields of `keep()` one by one or compare a kept value with itself, so the new field does not break them (confirmed by the runs above).
- `foundations/decisions.md` D-206 (about lines 3946–3975): read the entry's text, not the whole file.

## Working copies

I made one working copy under `.runs/executor-18/` (logs of each run, and a copy of the test file as it stood at `HEAD`, used to check that prettier left the old lines alone). Removed with `rm -rf` before the report was written; the directory does not exist now.

## Other places that state what changed

Search: tracked files, excluding `.the-way`, with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `KeptGame`, `keep()`, `kept state`, `revision and`, `document and revision`. Hits:

- `src/browser/view/game-view.ts` lines 30, 33, 93, 120, 339 and `src/browser/view/state-store.ts` lines 23, 28, 111, 232: the type and its uses. Changed as part of the Change.
- `src/browser/view/page-places.ts` line 97 and `src/browser/view/app.ts` line 264: `KeptGame` consumers. They name the type, not its fields; the new field flows through. Not changed.
- `foundations/decisions.md` lines 716, 4241–4243, 4280: prose about the kept state in general (dropping, reloading), no list of fields. Not changed; no statement in them became false.
- `foundations/decisions.md` line 14177 (a rationale paragraph of a decision about remembered judgings, number not checked): mentions the unsaved game state in general terms and names no field of `KeptGame`. Not changed.
- None of the hits state the field list of `KeptGame`, so no other place states what changed.

## Unread material

- `guidelines/styleguide-browser-view.md` (1762 lines): not read. The change has no styling, no colour, no CSS, and the file's design-token rule (which the handoff's Read line implies) is about values in styles and TS strings; my diff contains none of those. Read: `src/browser/AGENTS.md` (its one section, Design tokens) and the rule headings of the other guideline files I read whole.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: not read. The handoff names it for row 7; I used the D-206 entry itself, which is where the sentence lives.
- `plan.md`: only my section, as the handoff directs. Slice 19 and the plan's other rows were not read.
- `reports/executor-17*` and `review-slice-17*`: not read; the handoff names them where my section reaches the load's refusals, which it does not.
- `ui_check.md`: not read; the change alters no screen.

## Searches not found or unclear

- The handoff expected the foundation check to report D-399, D-386 and `over-limit-game-state` errors on this base; the run reported `0 errors`. I did not find out why. If the later slices' owners expect those errors to stay until their slices, the orchestrator should check the run against the handoff.
- Searched for another tracked file that lists the fields of the kept state: none found (see the search above).
