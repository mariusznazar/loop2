PASS d5bb31e63f1f2d8b8db3b53bbf90f9b726e5e04e

# Review - slice 10 (The menu bar leads back to the journey), range 6e0a56cf2..d5bb31e63

No blocking finding. Three Minor findings.

## Findings

### Minor 1 - the new test does not hold the redraw of the bar it says it holds

- Place: `tests/view/journey-links.test.mjs`, the case "the bar holds the journey's link after the map run's..." and its comment ("Catches a journey's link that the page does not hand to the bar or does not redraw"); the line it should hold is `a.journeyEntry === b.journeyEntry &&` in `sameBarProps`, `src/browser/view/page-places.ts`.
- What is wrong: the helper `show()` passes a new `screen` object each time, so `a.screen === b.screen` is false and the bar is redrawn whatever `journeyEntry` is.
- Why it matters: in the page the registry passes the same `current` screen object when only the state changes. Without the line the bar would keep an old minute or an old link, and this case would stay green.
- Evidence: probe in a detached worktree at the head - the line deleted, `npm test -- tests/view/journey-links.test.mjs` exit 0, 7 pass. The two other probes failed as they should (the journey text dropped from `samePlace`: 1 fail; the forced stacking dropped: 1 fail).
- Fix: keep one `screen` object across the calls of `show()`.

### Minor 2 - a comment in the bar's measure no longer holds

- Place: `src/browser/view/menu-bar.tsx`, the comment of `fitsOnOneLine`: "The items are measured by their links, whose widths do not change when the bar wraps, so the answer holds in both states of the bar."
- What is wrong: in the phone layout a `.menu-bar-way-back` link has `flex-basis: 100%` of the items container, whose width does differ between the two states. Behaviour is right today, because a bar with a way back is stacked whatever the measure says, and the measure runs again without those links when they go. The comment should say that the answer holds only for a bar with no way back.
- Evidence: the new rule in `src/browser/styles.css` and the condition `stacked || waysBack.length > 0`.

### Minor 3 - guideline and foundation sentences left behind by this change

- `guidelines/styleguide-browser-view.md:903-905`: name, items and „Konto" stand in one line where they fit; a bar with a way back now stacks in the phone layout even where they would fit (a consequence of To do 11's "a row of its own").
- `guidelines/coding-browser-module.md` near line 367: the page gives the bar „Wróć do przejścia" only.
- `foundations/decisions.md`, D-1472 *Verification*: "No invariant and no test checks any part of this decision", while three cases of the new test carry `decision:` lines of D-1472.
- All three are named in Slice 26 of the plan, hence Minor here. Note for the orchestrator: Slice 26 names `coding-browser-module.md` in its *Goal* but not in its *Change*.

## Checked and found in order

- „Wróć do podróży" after „Wróć do przejścia", left out on the journey's own screen, the map run's link kept there; the journey's link on the map run's screen.
- `ScreenPlace` keeps the shape of `returnEntry`; `journeyEntry` is absent with no journey.
- `returnToRunEntry` takes the run by `mapRun`.
- Trust boundary `screen-address.ts`: the reading of the address (`readScreenAddress`, `resolveScreen`) is unchanged; the new function builds its address from the character's number of the state and its text from the game's data. `tests/view/screen-address.test.mjs` passes.
- `.menu-bar-items` wraps (`flex-wrap: wrap`), so `flex-basis: 100%` gives each way back its own row as declared.
- Changed test `tests/view/menu-bar-look.test.mjs`: the fixture lost its way back for a requirement's reason (To do 11, own row); assertions unchanged; the form with a way back is asserted in the new file. No invariant test changed.
- The executor's walk judgment (a user sees the change, walk left to Slice 25) agrees with the change and the plan.

## Declined to judge

- The look of the two rows in a real phone layout: no browser here; the plan gives the walk to Slice 25. Unverified.
- The line of the character on a journey (D-1472 second paragraph, D-505): Slice 19.
- The minute expression repeated in `screen-address.ts` and `character-status.ts`: stood in both before this change.

## Checks run

All in a detached worktree at the head, `LOOP2_INVARIANT_PROCESSES=2`, each `npm test -- <file>` exit 0:

- `tests/view/journey-links.test.mjs` (7 pass), `menu-bar.test.mjs` (33), `menu-bar-look.test.mjs` (1), `screen-registry.test.mjs` (15), `screen-address.test.mjs` (76).
- Beyond the plan's *Checks*, for the callers of the bar: `page-around-card`, `page-screens-by-address`, `owner-panel`, `menu-hints`, `page-saved-game` - all pass.
- `npx prettier --check` on the seven changed files, `npx eslint` on the six that are not CSS, `node tests/quality/eslint-size-rules.mjs` (0 over a threshold): exit 0.
- `python -B <task worktree>/.the-way/elements/common/foundation_check.py` with the review worktree as the current directory: 0 errors (the worktree has no submodule of its own).
- Three mutation probes on `journey-links` (Minor 1); sources restored after each.

Not run: whole `npm test`, whole `tests/view`, `tests/sim`, browser tests (handoff). No StrykerJS (a slice review).

## Reaches beyond the dispatch

- `src/browser/sim/outing.ts` (`mapRun`), `src/browser/view/screen-address.ts` (address reading), the callers of the place (`page-game-acts.ts`, `app.ts`, `game-view.ts`), `src/browser/styles.css` around the bar and its phone blocks: to follow the reach of the change.
- `foundations/invariants.md`, `page-address-fragment`: the invariant of the named trust boundary.
- `task.md` whole, and the plan's Slices 25 and 26 and lines naming guidelines: to see where the walk and the stale sentences go.

## Working copies

`.runs/review-10/wt` (detached worktree with a `node_modules` junction) and its logs, in the task worktree: the junction removed with `rmdir`, then the worktree, logs and directory. Nothing remains.

## Unread material

none - `coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`, `src/browser/AGENTS.md`, D-280, D-447, D-505, D-1472 and To do 11 were read whole.

## Searches not found or unclear

- No row of the handoff's named tables was missing its words.
