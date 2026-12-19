# Executor report — slice 24, task "edycja-reguly"

**Status:** done with concerns

**Commit:** `055b027a` on branch `task/edycja-reguly` (two files, by path)

**Concerns in one line each:**
- The case the Goal names at `tests/view/account-screen.test.mjs:4951` („Zamknij okno”) is not in the file; nothing to rewrite there (see Searches).
- The hints case's flakiness is not reproduced by me; the failure I saw is deterministic on the base and has the same mechanism (see Choices and Problems).

## Files changed

| File | Lines (numstat) | What |
|---|---|---|
| `tests/view/account-screen.test.mjs` | +9 −12 | nine presses of „+ dodaj grupę” now press „+ grupa” (one call re-wrapped by Prettier) |
| `tests/view/hints-program-panel.test.mjs` | +17 −4 | first case: count of tracker calls taken before the click, and the „stood” checks use it; the line-over-list text assertion and D-93 citation added; test title and two comments name the line by its new text |

## Checks (command, exit code, result)

Base (before my edits), run on the worktree at `a52bee30`:
- `npm test -- tests/view/account-screen.test.mjs` — exit 0; 135 pass, 0 fail.
- `npm test -- tests/view/hints-program-panel.test.mjs` — exit 1; 39 pass, 1 fail: the first case, at line 418, `campfire counts as shown: expected false, got true`.

After my change:
- `npm test -- tests/view/account-screen.test.mjs` — exit 1; 130 pass, 5 fail. All five fail on a press of the button „+ grupa”, which the product does not draw yet (`TypeError: ... reading 'ownerDocument'` in an `ACTS` case, and `what the case presses stands` in four others). Failing cases: "each act of the player that changes the game state is saved at once...", "a game built again after a conflict stays on the screen the address names... (sign-in form)", "the address picks the program on the list and in the panel...", "the program each panel shows stays its own...", "after „Zakończ” the bar's „Programy” shows the program the copy belonged to...".
- `npm test -- tests/view/hints-program-panel.test.mjs` — exit 1; 39 pass, 1 fail: the first case now passes its „counts as shown” checks and fails at the new assertion `the line over the list reads as D-93 words it`: expected „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, got „sprawdzane od góry” (`src/browser/view/rule-list.tsx:752`).
- `npx prettier --check tests/view/account-screen.test.mjs tests/view/hints-program-panel.test.mjs` — first run exit 1 on account-screen (one re-wrapped call); I ran `npx prettier --write` on account-screen, which changed only that call; second run exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 38 errors, none in my two files (`grep` for both names: no line). The new `decision: D-93` quote in the hints file passes. The 38 errors are in files I do not change (for example `tests/view/program-editor.test.mjs:2252`, `tests/sim/condition-marks.test.mjs`, several `program-editor`/`*-pick` tests, and `guidelines/styleguide-browser-view.md` rows on `D-511`); they are later slices' per the handoff.

Not run: the full `npm test` (held back by the cycle); `python -B .the-way/instruction-files/check_instructions.py` (not in a focused check of this slice).

## Own-work check (section 3)

- Requirement: after my change the two files must fail only in the cases of „+ grupa” and of the line over the list, and the first hints case must not depend on the first frame.
- Check: the two focused runs above, and a read of the first hints case's order of events: `from` is taken as the synchronous statement immediately before `click(...)`, so no frame can land between the capture and the click; any tracker call during the editing still counts.
- What it showed: the account-screen failures are all the „+ grupa” presses; the hints failure is the line-over-list assertion only. The first case's „not counted as shown while the editing stands” checks now pass on the same run that failed on the base.

## Choices made

1. **`from` taken right before the click, not after a frame wait.** Rejected: `framesDrawn(page.window)` before the capture, because that helper is declared further down the file; the synchronous capture already excludes the first frame's calls. Cost if wrong: a stale first-frame call could be counted, which would make the case fail, not pass; it has not happened in the run.
2. **Added a text assertion for the line over the list and a `decision: D-93` line to the hints case.** Rejected: leaving the case's `.rule-list-heading` lookup as the only check, since then the case would not fail until the product changes and the Goal says it must fail until Slice 27. Cost if wrong: the case reads the line's text, so a later change of the sentence touches it.
3. Test title and the two comments name the line by its new text, as the Goal asks. The file's other occurrence of the old text (the decision comment at its top) is replaced by the new text in the `decision: D-93` line.

## Problems observed (with evidence)

- The base run of the hints file failed on `campfire counts as shown: expected false, got true` (line 418 before my edit). The tracker's `stood` calls from the first frame are in `game.calls` before the click, and `told(game, name, id)` scanned from index 0, so they counted as shown during the editing. That is the mechanism the Goal describes; I confirmed the deterministic failure on the base, not the cold-start race itself.
- Flakiness: not reproduced in this session (one base run, one run after the edit). The statement that the case was flaky in 2 of 4 runs of Slice 21 is taken from the handoff and not checked by me.

## Cases the Goal names that are not in the file

- `tests/view/account-screen.test.mjs:4951` (Goal: „Zamknij okno”, Slice 16 left it failing). The file has no „Zamknij okno” text (`grep -n "Zamknij okno"` in the file: no hit; the repo's hits are `tests/view/end-window.test.mjs:252`, `tests/view/rule-editing.test.mjs:282`, `tests/view/run-screen.test.mjs:1187`). Line 4951 is now „on Programy the list and the editor are the two areas, and an open group draws its editing inside the program panel, in place of the list of rules”, which closes the editing with „← Program” and passes on the base. No change made for it.

## Walk

None: the slice has no walk (handoff), and the change alters no behaviour a user sees (tests only). `walkthrough.md` and `ui_check.md` were not read for that reason.

## Working copies

None made. No `.runs/executor-24/` directory was created; nothing to remove.

## Other places that state what changed

Search (mandated form: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` over `dodaj\s+grupę`, `sprawdzane\s+od\s+góry`, `sprawdzany\s+od\s+góry`):
- Changed by me: `tests/view/account-screen.test.mjs` (nine presses); `tests/view/hints-program-panel.test.mjs` (title, comments, assertion message, assertion, D-93 line).
- Named, not changed (outside my Change):
  - `guidelines/styleguide-browser-view.md:1113` „+ dodaj grupę”; `:1452` „sprawdzane od góry”.
  - `src/browser/view/rule-list.tsx:3`, `:735` (comments), `:752` (the heading text `sprawdzane od góry`), `:971` (button text `+ dodaj grupę`); `src/browser/view/rule-editing.tsx:170` (comment); `src/browser/program-panel.css:241` (comment). Product, Slice 27.
  - `tests/view/rule-editing.test.mjs:655` and `tests/view/program-panel.test.mjs:729`: press „+ dodaj grupę”; they will fail when the product changes, not in my Change.
  - `tests/view/program-editor.test.mjs:2252`: a `decision: D-93` quote that the foundation check reports as not binding (`the quotation stands in no binding sentence of D-93`).
  - Already in the new wording or asserting its absence, no change: `tests/view/rule-editor.test.mjs:160, 177, 179, 184, 735, 740`, `tests/view/rule-editing-place.test.mjs:325`, `tests/sim/loop.test.mjs:446`, `tests/view/program-panel.test.mjs:845, 1756`.
- Foundation entries (read-only for me): `foundations/decisions.md:9173-9221` (D-93, the Rejected line keeps the old heading, which is allowed), `:10848-10852` (D-304, names „+ dodaj grupę” as Rejected).

## Unread material

- `foundations/part_map.md` — not read. I read the browser-view styleguide anyway, since the handoff names it and the test files may belong to that part; I did not check which part the two test files are in.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` — not read (see Walk).
- The plan `.runs/task-cycles/edycja-reguly/plan.md` — not read (not named for my slice).
- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (1746 lines in three reads), `tests/view/account-screen.test.mjs` (7006 lines in six reads), `tests/view/hints-program-panel.test.mjs` (1626 lines). Read by range: frozen task lines 70–80, `foundations/decisions.md` 9171–9230 (D-93), 10758–10772 (D-297), 10836–10853 (D-304).

## Searches not found or unclear

- „Zamknij okno” in `tests/view/account-screen.test.mjs` — not found (see above).
- The flakiness of the hints case — not reproduced in this session.
- The old „+ dodaj grupę” press in `tests/view/rule-editing.test.mjs:655` and `tests/view/program-panel.test.mjs:729` — outside my Change; left for the slice that changes the button.

## Questions

None.
