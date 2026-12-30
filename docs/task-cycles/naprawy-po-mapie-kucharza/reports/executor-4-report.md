# Executor report — slice 4: long program name on the phone

**Status:** done

**Commits:** `1f642366f` fix: :bug: a long program name no longer widens the screens in the phone layout (on the task branch `task/naprawy-po-mapie-kucharza`, base `39ead79af`; nothing pushed).

**Files changed (2 files, +42 −2):**
- `src/browser/styles.css`: +3 −2. `.screen` `grid-template-columns: 1fr` → `minmax(0, 1fr)` (with a comment saying why); the phone block `@media (width < 1280px)` of `.screen.programs-screen` `1fr` → `minmax(0, 1fr)`.
- `tests/browser/screen-layout.test.mjs`: +39. A `longNamed` state (every program named by a long name with no space in its first word), a `withLong` player, and one new case: "a long program name fits the screens of a map run and of Programy in the phone layout". It measures the run screen and Programy with the shared measure `phone-measure.js`, and checks that `.run-header-clock` and `.run-header .more-menu` stay inside the window's width. Formatted with prettier (only the added lines changed).

## Checks

1. Red, before the style change: `npm test -- tests/browser/screen-layout.test.mjs` (through `heavy.py`), exit 1. 30 cases passed; the new case failed with `the page scrolls sideways: content 592 > window 360` on the run screen, phone layout. The other 30 passed, including all computer-layout cases.
2. Green, after the style change: same command, exit 0, `pass 31, fail 0`. Run again after prettier formatting, exit 0, `pass 31, fail 0`.
3. `npm test -- tests/invariants/test_browser_view_token_values.py`, exit 0, 4 tests OK. The new CSS has no px/rem/em value.
4. Prettier `--check` on both changed files: passes.
5. Not run: `tests/quality`, the full gate, the foundation check and the instruction check (the slice's Checks do not name them, and no decision sentence changed; the quoted D-396 sentence is the one existing tests already quote). Nothing run beyond the named checks.
6. Long-run note: each `npm test` file run took about 1–2 minutes in the queue; no check ran past 15 minutes.

## Own-work check (section 3)

- Requirement most likely unmet: with `minmax(0, 1fr)` the run screen's `706px` column in `run-screen.css` (computer layout, `.run-screen-areas`) or a phone-only track elsewhere could still overflow, and the clock or „⋯” could slip off the window.
- Check: the new case measures, at 360 px, scroll to the side, text over frame, and touch targets (the shared measure), plus the clock and „⋯” boxes against `innerWidth`.
- Result: passed, with no fault in either screen. The run screen's page width went from 592 px to within the window.

## Walk (walkthrough.md)

This change alters what a user sees on the phone layout with a long program name (the page width), so the walk applies.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| Run screen, phone layout 360 px, long program name: page does not scroll sideways | headless Chromium, touch emulation, real local game server via `withLocalGame`, `phone-measure.js` | pass (was 592 px) |
| Run screen: clock and „⋯” inside the window | same browser, bounding boxes against `innerWidth` (360) | pass |
| Run screen: no text over its frame, no control under 48 px | same measure | pass |
| Programy screen, phone layout, long name: no sideways scroll, no text over frame, no control under 48 px | same measure | pass |
| Computer layout unchanged (1280 × 720) | existing "fits the computer layout" cases, same file | pass |

Side observation: none noticed.

**What I did not check:** no separate manual walk through `npm run local` with `playwright-cli` and an account; the walk ran through the test harness, which starts the same local game and drives headless Chromium in the phone layout with touch emulation. No screenshot was taken or shown: the CSS change alters only layouts that overflowed, and the computer layout is covered by the measure. Firefox and a real Android Chrome were not checked. The new name is a made-up string; a real long name typed by a player was not tried. The sibling grid of the run screen (`src/browser/run-screen.css:43`, `706px minmax(0, 1fr)`) was not changed and was not separately reviewed beyond the measure.

## Reach beyond the dispatch

- Read `src/browser/AGENTS.md` only in part (first 80 lines), and `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` only by heading list plus the sections the styleguide and loop2-play skill pointed to. Reason: the change is a two-line CSS change and a test case in an existing file.
- Read `guidelines/styleguide-browser-view.md` in parts: "Two layouts and one threshold", "Nothing scrolls to the side in the phone layout", "Everything is done by touch", "A change is checked in both layouts", "The screen Programy", "The screen of a map run", and the rule on names typed by the player.
- Read `.claude/skills/loop2-play/SKILL.md` sections "Check the phone layout", "Show a screenshot to the human" and "End the check" (not the whole skill).
- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` whole.
- Read `a private note of the author` before the commit (the hook asked for it).

## Working copies

- `.runs/executor-4/` (in this worktree): held the captured red and green logs and a copy of the base test file. Removed with its full path. Logs are not kept; the command and exit codes are in this report.
- No worktree was made.

## Other places that state what changed

Searched: the grid of `.screen` and of `.screen.programs-screen`; occurrences of the column rule in `src/browser/*.css` (the `.screen` rule and the programs phone block are the only ones stating `1fr` for these screens). The decision D-396 and the styleguide do not state the column value. Changed: the two places in `styles.css` above. Named, not changed: `src/browser/run-screen.css:43` `706px minmax(0, 1fr)` (a separate grid of the run screen's areas, already `minmax(0, 1fr)`, not in this slice's Change).

**Searches not found or unclear:** none.

**Unread material:** `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` (headings only), `src/browser/AGENTS.md` (first 80 lines of ~?), `foundations/part_map.md` and D-396 read in whole only as the decision text the grep printed.

**Defects left uncorrected:** none found.

**Choices:** the fix is `minmax(0, 1fr)` in the two places the plan named, rather than `min-width: 0` on the list, because the plan says `min-width: 0` on the program list did not help on the sample page. Rejected: a fixed `max-width` on the program name, which would have hidden the name instead of letting it wrap. Cost if wrong: a computer-layout column could overflow when its content is wider than the track; the computer-layout cases pass, and that risk is the one a future wide element would show.
