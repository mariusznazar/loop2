Status: done with concerns (the slice's foundation check exits 1 on three errors that stand on the base too; none of them is in the slice's *Change*; see the foundation check below)

# Executor report — slice 11, the hint frame and its sample are deleted

Stage: make-change, variant "a slice, or the retry of a slice". Base `81c188ca`, branch `task/samouczek`, pinned the-way `0a0ec260` (checked with `git -C .the-way rev-parse HEAD`).

## Commits and files

- Commit `8d983afc` — `refactor: :recycle: the hint frame, its sample on the kitchen-sink page and its tests are deleted`.
- `src/browser/view/maps-screen.tsx` — 2 insertions, 3 deletions. The import of `focusClearOfHints` is removed; the two calls (the layout effect near line 179 and the judging's focus target near line 350) give the focus to the control itself with `.focus()`, as slice 10 did in `rule-list.tsx` and `open-rule.ts`.
- `src/browser/kitchen-sink/kitchen-sink.tsx` — 2 deletions: the import of `HintsSection` and the `<HintsSection />` line.
- `src/browser/view/controls/react-hint.tsx` — deleted, 367 lines.
- `src/browser/kitchen-sink/hint-samples.tsx` — deleted, 77 lines.
- `tests/view/hint-frame.test.mjs` — deleted, 456 lines.
- `tests/view/shared-controls.test.mjs` — 128 deletions: the section "the hint of the tutorial (D-482)" (old lines 3384–3511, with its D-44 and D-482 quotations), the blank line before "the collapser (D-500)" kept.
- Not touched, as the slice says: `.hint`, `.hint-place` and their comments in `src/browser/styles.css`; the `.hint-samples` rules in `src/browser/kitchen-sink/kitchen-sink.css`.

## Importers (search before deletion)

Search over `git ls-files` (excluding `.the-way`) for `focusClearOfHints|ReactHints|react-hint|HintText|hint-samples|HintsSection|hint-frame`, run before the deletion and again after it. Before: importers only in `maps-screen.tsx` (the focus calls), `kitchen-sink.tsx` and `hint-samples.tsx` (the page), and `tests/view/hint-frame.test.mjs` and `tests/view/shared-controls.test.mjs`. `send-card.tsx` holds no import of the frame (its `hint` prop is untouched). After: no importer of the frame in `src/`, `tests/` or `scripts/`. The only remaining hits are the names listed under *Other places that state what changed*.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Slice check 1 | `npm test -- tests/view/shared-controls.test.mjs` | 0 | 171 pass, 0 fail (log `.runs/executor-11/shared-controls.log`) |
| Slice check 2 | `npm test -- tests/view/rule-editor.test.mjs` | 0 | 51 pass, 0 fail (log `.runs/executor-11/rule-editor.log`) |
| Slice check 3 | `python -B .the-way/elements/common/foundation_check.py` (run after the three deletions and the three edits, before the commit) | 1 | 3 errors, listed below (log `.runs/executor-11/foundation.log`) |
| Own-work check | `npm test -- tests/view/maps-screen.test.mjs` | 0 | 5 pass, 0 fail (log `.runs/executor-11/maps-screen.log`) |

No check ran longer than about 20 seconds. No full gate was run (no `npm test` without a file).

Failing tests: none. No test failed after the change, so no test needed a result on the base.

### Foundation check, on the slice and on the base

On the base `81c188ca` (measured in a working copy at `.runs/executor-11/base`, now removed) the check reports 17 errors. On the slice it reports 3. All 14 errors that went away are in the deleted files or the deleted section (`react-hint.tsx:10` and `:32`; `tests/view/hint-frame.test.mjs` at lines 144, 169, 187, 206, 255, 278, 324, 399; `tests/view/shared-controls.test.mjs` at lines 3408, 3438, 3457, 3482). The 3 errors that remain stand on the base too:

- `guidelines/styleguide-browser-view.md:1498` — "`D-517` is withdrawn; name its successor"
- `guidelines/styleguide-browser-view.md:1524` — the same text
- `tests/sim/hints.test.mjs:70` — "the quotation stands in no binding sentence of `D-482`"

Mismatch with the handoff: the handoff expects that after this slice the check reports no quotation of the old tutorial's sentences. `tests/sim/hints.test.mjs:70` still quotes a D-482 sentence (`A hint says what is on the screen and how the game works there …`) that D-482 no longer binds. That file is outside this slice's *Change*, so I did not change it. The two styleguide errors concern the withdrawn D-517, also outside the *Change*. The orchestrator decides whether they go to a later slice or to a fix.

## Walk through the running product

The change alters no behaviour a user sees, so no walk was made. Reason: no file of the game renders the hint frame (`ReactHints` had no importer but the kitchen-sink sample), and `focusClearOfHints` redirected the focus only to a control that a frame had made `inert`; with no frame drawn, `.focus()` does what the call did. `ui_check.md` does not apply, since no screen changes what it shows.

## Other places that state what changed

Search: the names above, over the whole repository except `.the-way`. Found, not changed (outside the *Change*, named for the orchestrator):

- `guidelines/coding-browser-module.md:32` — file table row `src/browser/view/controls/react-hint.tsx | copy`.
- `guidelines/coding-browser-module.md:366` — list of shared controls, which includes `ReactHints`.
- `guidelines/styleguide-browser-view.md:655` — the state entry for `react-hint.tsx` (the frame of a tutorial hint) in "States of shared controls".
- `guidelines/styleguide-browser-view.md:1529` — "Hints of the tutorial", which names `react-hint.tsx` as its pattern.
- `guidelines/styleguide-browser-view.md:1607`, `:1652`, `:1674` — the screen rules for Mapy, Programy and the map run name `react-hint.tsx` among their files.
- `guidelines/styleguide-browser-view.md` — the kitchen-sink rule (around line 800) still lists the tutorial hint frame as a sample on the page.
- `guidelines/styleguide-browser-view.md:1498`, `:1524` — the D-517 errors above.
- `tests/sim/hints.test.mjs:70` — the D-482 quotation above.
- `src/browser/styles.css:2053–2093` (`.hint-place`, `.hint`, `.hint::before`, `.hint-text`, `.hint .button`) — kept for Slice 17, by the handoff.
- `src/browser/kitchen-sink/kitchen-sink.css:340–390` (`.hint-samples`, `.hint-figure`, `.hint-sample` and related) — kept for Slice 20, by the handoff.

Not in the search result: the foundation entries. `foundations/` holds no `react-hint` or `hint-samples` name; the D-44 and D-482 sentences the removed tests quoted are no longer binding, as the check shows.

## Reach beyond the handoff

- Read the whole of `guidelines/styleguide-browser-view.md` (1748 lines, read in three ranges) and `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, as the method and the handoff name them.
- Read `tests/view/shared-controls.test.mjs` lines 3380–3515 whole, and `.runs/task-cycles/samouczek/task-frozen.md` lines 38–45 (items 41–42 are the slice's passage).
- Read `react-hint.tsx` lines 1–130 and `hint-samples.tsx` lines 1–20 only (the rest was searched, not read, as the handoff allows).
- Read the slice-10 commit `81c188ca` to copy its focus pattern.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md` — read only lines 38–45, not the whole.
- `tests/view/hint-frame.test.mjs` — not read (deleted; searched only).
- `src/browser/view/controls/react-hint.tsx` — read lines 1–130 only; the deleted rest was searched.
- `src/browser/kitchen-sink/hint-samples.tsx` — read lines 1–20 only; the deleted rest was searched.
- `.claude/skills/loop2-play/SKILL.md` — not read; no walk was made.
- `fix.md` — not read; not this variant.
- `foundations/part_map.md` — not read; no file of a part was added or moved.

## Searches not found or unclear

- The source of the two D-517 errors (the styleguide's "withdrawn" note) is not in this slice's files; I did not trace which decision withdraws D-517 or where its successor is recorded.
- Whether `tests/sim/hints.test.mjs:70` was meant to be removed by a previous or later slice is not known from the handoff.

## Choices and adaptations

- The focus calls in `maps-screen.tsx` became `.focus()`, as the handoff asks. Where a frame had held a control out of reach, `focusClearOfHints` gave the focus to that frame's „✕”; since no frame is drawn now, no focus is redirected.
- The deletions were staged with `git rm`; the commit was made from the index, which holds only this slice's six paths (checked with `git status` and `git diff --cached --name-status` before the commit).

## Working copies

- `.runs/executor-11/base` (a worktree of `81c188ca` for the base measurement of the foundation check): removed with `git worktree remove --force` and `git worktree prune`; `git worktree list` no longer shows it.
- `.runs/executor-11/` also holds the check logs (`shared-controls.log`, `rule-editor.log`, `maps-screen.log`, `foundation.log`, `foundation-base.log`). These are logs, not working copies; they stay there for the orchestrator.
