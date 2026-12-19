Status: done with concerns (slice 4: rules of the hint places under the header and under „Teraz” removed; one rule kept on purpose, see Concerns)

# Executor report — slice 4 (samouczek)

Worktree: `the worktree of the task (the repository root)`, branch `task/samouczek`, base `5bb697a1`, pinned the-way `0a0ec260`.

## Commits and files

- Commit `b03cb17d` — `refactor: :recycle: the rules of the hint places under the header and under Teraz go with their tests`
- `src/browser/run-screen.css`: 6 lines added, 35 removed (`git show --numstat`: 6 / 35).
  - Removed: the rule `.run-screen > .hint-place` with its comment, the rule `.run-screen > .hint-place + .run-screen-areas`, and the phone-layout `@media (width < 1280px)` block that held `.run-screen > .hint-place { max-width: none }`.
  - Removed: `.now-frame > .hint-place` from the selector list of `grid-row: 2`, and the whole rule `.now-frame > .hint-place { align-self: end }`.
  - Rewritten comments: the comment of the world area class (lines 55–59) no longer says the hints read the class; the comment of the frame „Teraz / Potem” no longer speaks of the stack of hints (D-482); the comment of „⋯” (around line 454–458) names the phone tabs at z-index 1 instead of the hints.
- `tests/view/world-look.test.mjs`: 22 lines removed — the case „a stack of hints under Teraz stands in the row of Teraz at its bottom edge, so no row of the frame is its own”, with its comment.
- `tests/view/run-header-look.test.mjs`: 15 lines removed (numstat 0 / 15) — the case „in the phone layout the container of „⋯” stands over the layers of the hints of the tutorial”, with its comment, and the trailing blank line it left.

## Checks

Each run as `npm test -- <file>` from the worktree root, after the edits, on the commit's tree:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/world-look.test.mjs` | 0 | 9 of 9 pass |
| `npm test -- tests/view/run-header-look.test.mjs` | 0 | 12 of 12 pass |
| `npm test -- tests/view/run-screen-phone-look.test.mjs` | 0 | 9 of 9 pass |
| `npx prettier --check tests/view/world-look.test.mjs tests/view/run-header-look.test.mjs` | 0 | all files use Prettier code style |

No test failed, so no failing test on the base is reported. The full gate (`npm test` without a file) was not run, as the handoff says. No check ran longer than about 10 seconds.

Test-first and invariant seen-failing: not applicable. The slice removes cases and rules; it adds no behaviour to test.

## Own-work check

- Requirement: no rule of the place of hints under the header or under „Teraz” remains in `src/browser/run-screen.css`, and no comment of that file speaks of those stacks.
- Check: `grep` for `run-screen > .hint-place` and `now-frame > .hint-place` in `src/browser/run-screen.css` finds nothing. The remaining `hint` matches are the two body-row rules (see Other places), which are not this slice's.
- Result: as required.
- Nothing a player sees changes: the removed selectors matched no drawn element. The only code that draws `.hint-place` is `ReactHints` in `src/browser/view/controls/react-hint.tsx`, called from `program-panel.tsx` (line 333) and `rule-editing.tsx` (line 308), inside the program column, not as a direct child of `.run-screen` and not inside `.now-frame`. `run-screen.tsx` does not pass `underNow`, so no stack under „Teraz” is drawn. I did not read `walkthrough.md` or `ui_check.md`: the change alters no behaviour a user sees, so the walk does not apply.

## Concerns (decision for the orchestrator)

1. **The rule `.run-header .more-menu { z-index: 3 }` is kept, and its test is removed.** The handoff's Goal names the menu's comment only, but the Read section says the case goes with the rules it tests. I did not remove the rule, because it still has a cause after the hints go: in the phone layout `.run-phone-tabs` stands at `z-index: 1` (`src/browser/run-screen.css`, the rule at line 2395 inside the `@media (width < 1280px)` block). An open „⋯” menu has to lie over that bar, and with `z-index: auto` the bar would paint over it. Removing the rule would change what the player sees, which contradicts the slice's Goal. Consequence: the rule has no test now. Options: (a) restore a case asserting the menu's `z-index` is greater than the phone tabs' `z-index` 1, not a hint; (b) leave it unguarded. I recommend (a). The removed case's assertion (`> 2`) referred to layer 2, which is the body-row hint rule (`.body-row > .hint-place`, line 2399), still in the file, so it would stay true only for that reason.
2. **`underNow` is still a prop with no caller in the product.** `src/browser/view/world-area.tsx` (lines 74, 95, 112) and `src/browser/view/now-rows.tsx` (lines 141, 147, 153, 175) keep the prop. Its only remaining caller was the removed case. It is outside this slice's Change; named for a later slice to remove.

## Other places that state what changed

- Search: `rg`-style search of the repository for `hint-place`, `underNow`, `run-screen-areas` and the phrases „stack of hints” and „hints of the tutorial” (the ones this slice's comments carried).
- Changed in my Change: the three comments and the rules and cases listed above.
- Named, not changed (outside my Change):
  - `src/browser/run-screen.css` lines ~957–961 and ~2399: `.body-row > .hint-place`, its comment and its phone-layout rule (`z-index: 2`, `position: relative`). These are the stack under the body row, not under the header or „Teraz”, and the slice did not name them. `tests/view/run-screen-phone-look.test.mjs` lines 311–328 (case „the bar of the tabs stands over the program column … and a hint under the body row over the bar”) and the comment at ~2386 test or describe them.
  - `src/browser/styles.css` line ~2053 `.hint-place` (shared rule), `src/browser/program-panel.css` line 728 `.rule-panel > .hint-place`, `src/browser/kitchen-sink/kitchen-sink.css` lines 378–384: other places, unchanged.
  - `tests/view/hints-program-panel.test.mjs` line 589 and `tests/view/shared-controls.test.mjs` line 3415: they read `.hint-place`; unchanged.
  - `tests/view/end-question.test.mjs` lines 868–899: filter `hint-place` names; unchanged.
  - `underNow` as above.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: read lines 38–45 only (item 1's last bullet is line 42). The rest was not read, as the handoff names only that passage.
- `src/browser/run-screen.css`: read the named ranges (45–70, 112–151, 445–464, 696–760 at the time of reading), and not the whole file, as the handoff names those ranges.
- `tests/view/run-screen-phone-look.test.mjs`: read lines 305–355 only (the case that names the body-row hint, which is outside this slice).
- `tests/view/world-look.test.mjs` and `tests/view/run-header-look.test.mjs`: read the named cases and their neighbours; the removed cases and the edited areas were read whole.
- `walkthrough.md` and `ui_check.md`: not read, as explained under the own-work check.
- Guidelines read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (1748 lines, read in four pages), `src/browser/AGENTS.md`, and the method files `.the-way/task-cycle/change/SKILL.md` and `slice.md`. The `browser-view` part's file `foundations/part_map.md` was not opened; the part's style rules were taken from the styleguide.

## Searches not found or unclear

- none found in the slice's Change.
- Unclear: whether the handoff meant the `.run-header .more-menu` rule to go with its test (see Concerns 1). I kept the rule.

## Reach beyond the handoff

- Read `guidelines/styleguide-browser-view.md` whole, which the handoff names under *Read* only as the guideline the slice selection covers; the reach is the full read the guideline's own method requires.
- Read `tests/view/run-screen-phone-look.test.mjs` lines 305–355 to decide whether any case there depends on the removed `.run-screen > .hint-place` rules; none does.
- Grepped `src/browser/view/` for `ReactHints`, `underNow` and `hint-place` to confirm nothing draws the removed selectors on the map-run screen.

## Defects left uncorrected

- `underNow` prop with no caller (see Concerns 2).

## Working copies

- None made. Nothing to remove.
- Logs written under the worktree's ignored `.runs/` (`executor-4-world-look.log`, `executor-4-run-header-look.log`, `executor-4-run-screen-phone-look.log`) — ignored output of the checks, kept for the record.

## Verdict on the slice's requirements

- The rules of the hint places under the header and under „Teraz” are gone from `src/browser/run-screen.css`: yes.
- Their cases are gone from the two test files: yes (both cases).
- Comments that spoke of those stacks say no more of them: yes, in the three places (area class, frame, „⋯”). The body-row comments are not in the slice.
- The „⋯” z-index rule is kept, see Concerns 1.
- Nothing a player sees changes: yes, by the reasoning above.
- Follow-up from the coordinator: added the case „in the phone layout the container of „⋯” stands over the phone tabs of the map run, at z-index 3 over their 1” to `tests/view/run-header-look.test.mjs` (commit f8fd96c9; `npm test -- tests/view/run-header-look.test.mjs` exit 0, 13 of 13 pass; Prettier clean), so the z-index rule of Concerns 1 now has a test.
