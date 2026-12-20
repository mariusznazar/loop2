# Executor report — slice 17 (new view of Wiedza, not yet drawn by the screen)

**Status:** done with concerns

**Commit:** `2cece7d1` on `task/wiedza` (base `ed900c12`), one commit, six paths staged by path.

**Files changed (added lines, removed 0):**
- `src/browser/view/knowledge-view.tsx`: 148 (new) — frame: title „Wiedza”, sentence, `ReactTabBar`, content of the tab picked; `createKnowledgeView` boundary.
- `src/browser/view/knowledge-kind-tab.tsx`: 74 (new) — grid of `thing-tile` buttons; `createKnowledgeKindTab` boundary.
- `src/browser/knowledge-screen.css`: 25 — `.knowledge-sentence`, `.knowledge-grid` (auto-fill of `minmax(var(--knowledge-tile-min), 1fr)`), phone block `@media (width < 1280px)` with three columns.
- `src/browser/tokens.css`: 1 — `--knowledge-tile-min: 118px` with a `Source:` comment.
- `tests/view/knowledge-view.test.mjs`: 246 (new), 9 cases.
- `tests/view/knowledge-kind-tab.test.mjs`: 75 (new), 2 cases.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Kind-tab test | `npm test -- tests/view/knowledge-kind-tab.test.mjs` | 0 | 2 pass, 0 fail |
| View test | `npm test -- tests/view/knowledge-view.test.mjs` | 0 | 9 pass, 0 fail |
| Token values | `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 pass |
| Foundation | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 | 6 errors, all the expected "quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs` (lines 68, 110) and `tests/view/knowledge-screen.test.mjs` (lines 153, 176, 177, 268); no other error |
| Extra (not in Checks): existing view tests | `npm test -- tests/view/knowledge-screen.test.mjs`, `…knowledge-controls-look.test.mjs` | 0, 0 | 7 and 6 pass |
| Extra: token invariants | `npm test -- tests/invariants/test_design_token_sources.py`, `…test_design_token_contrast.py` | 0, 0 | pass |

Full gate (`npm test` with no file) not run, as held back. The `prettier --check` on the six files passes after `prettier --write`.

**Test-first:** the two test files were written before the component files, but I did not run them in a failing state before writing the components, so no failing run is recorded for them. The first run of each was already green. The tests were then adjusted twice for my own wrong expectations (counter text with spaces, a dot on a tab that should not have one, a non-sentence quote); the checks above are the final runs.

## Decisions quoted by the tests

- D-416: the first sentence of the decision (title, sentence, tabs, nowhere for an empty tab, no level/buying); the counters sentence („Under the name of each tab…”); the tile sentence („In the tab of a kind each thing stands as a tile…”); the plaque sentence („A thing the Understanding gained…”); the trees paragraph sentence („The tab „Umiejętności” holds the trees…”).
- D-534: „At each entering of the screen the tab that stands is the first…”.
- D-535: quoted only in the sense of the plaque via D-416; the D-535 line was replaced because its quote did not begin a sentence.
- D-531: „At each entering of the screen Wiedza the browser view passes that entering…”.

## What the slice does and does not do

- Done: title and sentence; bar of four tabs with counters and the `fresh` dot (`tab-dot`, „Coś nowego”); the tab at entering (first tab with something new, else „Czynności”); counts and open trees kept in the view's own state across tab changes and redraws; plaques „nowe” for things beyond the counts held at the entering; a thing gained while the view stands shows as new on redraw; grid in order with icons and names; no level, practice, points, „Kup”; game state unchanged (the view is given the state and only reads it); a click on a tile changes nothing.
- Not done in this slice (the page still draws `knowledge-screen.tsx`, the view is not placed; Slice 18 does that): the page wiring; the phone-layout walk.

## Walkthrough

No walk performed, with the reason: the change alters no behaviour a user sees, since the view is not drawn by the page yet (the handoff says the screen does not draw it until Slice 18). The task requirements left to Slice 18's walk: To do items 1, 2, 3, 6 and 8, and the walk of both layouts. The one-sentence reason: the change only adds components and a stylesheet rule that no page element uses.

## Own-work check

- Requirement: the grid of tiles is in the order of discovery with plaques on new things only (task To do item 3, D-416, D-535). Check: `knowledge-kind-tab.test.mjs` case 1 and `knowledge-view.test.mjs` plaque cases. Showed: order Patyk, Jagoda, Wilk; plaque only on the new one; the view's tiles plaque on new items beyond seen counts only. Pass.
- Requirement: the tab that stands at entering (D-534). Check: entering-tab case with two seen-count variants. Showed: Przedmioty when items are new, Czynności when only actions are old. Pass. A mutation to always `"actions"` would fail the first variant.
- Requirement: no level/practice/points/„Kup” and no game state change (D-416, D-531). Check: case with a JSON snapshot and a text scan. Showed: none of the words, state unchanged. Pass.
- Requirement: trees' state kept through a tab change (handoff). Check: open-tree case. Showed: `aria-expanded` stays true. Pass.
- Not verified: the text-label colour of the counters and the dot colour (CSS, browser check only); the grid's real columns at 118 px and the three-column phone layout (CSS only, jsdom does not apply `@media`); the `fresh` dot's look.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1346 and 927–1346 again; NOT read lines 1347–1748, which include the section „### The screen Wiedza” (around line 1656) and the rules after the bar of tabs. The handoff's Read list does not name that section, but the styleguide's "read whole" rule applies. Unread-in-part.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/controls/react-tab-bar.tsx`: read whole.
- `.runs/task-cycles/wiedza/task.md`: read lines 27–29, 32, 34, 174–193 only (as the Read list names).
- `foundations/decisions.md`: read the binding part of D-416, D-531, D-534, D-535 only; not D-499, D-500, D-508 (quoted via the plan), nor the foundation rows 6 and 12 (named in *Read*, not read).
- `foundations/invariants.md` `understanding-order`: not read.
- `knowledge-lines.ts`: read lines 250–331 and the signatures from grep; the rest not read.
- `knowledge-trees.tsx`: read lines 28–45 only; `knowledge-screen.tsx`: read whole; `knowledge-card.tsx`, `knowledge-entry.ts` (read whole); `react-button.tsx`: read only the parts that define `thing-tile`, `ThingTileParts`, `IconMask`, tab counter.
- `knowledge-screen.css`: read the head and tail only; `tests/view/knowledge-screen.test.mjs`: lines 1–90.
- `tests/view/page-document.mjs`: read only the export list and `withPage`/`inAct`; `tests/view/game-stylesheets.mjs`: the one function.
- `.the-way/task-cycle/change/ui_check.md`: NOT read — the change alters no screen a user sees; the rule that triggers it does not apply. Stated here so the orchestrator sees the choice.
- `.claude/skills/loop2-play/SKILL.md`: NOT read — no product run, see the walkthrough section.
- `project-level/technology/reserved_choices.md`: NOT read — the change uses only React and the existing shared control; no new language, library, store or place to run.
- `.ai/rules/*` hook rules: read `scripts.md` and `git.md` when the hook asked (they applied to my Node edit and to the commit).

## Searches not found or unclear

- Tree-row plaque „nowe” (D-534, Settlements row 1): not present in `src/browser/view/knowledge-trees.tsx` — `KnownTrees` takes no `isNew`. Not in this slice's Checks, so not built; left for the slice that places trees with plaques (unclear which slice; the plan's row 1 is not tied to slice 17's list).
- Solved maps: the handoff says the frame takes "the Understanding, the solved maps and the counts". I did not find a use for solved maps in the view's section of the plan; the view takes `state` (which carries the solved maps) and uses only its Understanding. Unclear whether the frame needs the maps for slice 17; no test requires it.
- Mockup file `makiety_interfejsu/wiedza.html`, lines 66–67: cited from the plan's text; I did not open the mockup to confirm the line numbers or that the file exists. The token `--knowledge-tile-min: 118px` has its source comment citing that file on the basis of the plan, and whether Mariusz chose it in the 2026-12-11 review is not verified — a human check is needed for that source.
- Full-repo prose search for the sentence „Wszystko, co poznano na wyprawach…”: not run. The change adds the sentence in `knowledge-view.tsx` only, and changes no existing statement.

## Other places that state what changed

- `src/browser/tokens.css` new token `--knowledge-tile-min` is consumed only by `knowledge-screen.css`. The token-source invariant passes.
- No other place states the changed behaviour: the old screen `knowledge-screen.tsx` and its tests are untouched; the styleguide and decisions are unchanged (the slice writes no decision).
- The D-416 binding sentences the tests quote are foundation text; nothing in the foundation was changed.
- `Defects left uncorrected`: none in this slice's files. The six foundation errors above are the expected ones for Slices 18 and 21.

## Questions

None blocking. Recommendations for the orchestrator:
1. Confirm the `--knowledge-tile-min` source (mockup `wiedza.html` 66–67, 2026-12-11 review) with Mariusz before merge.
2. Decide whether the tree plaque „nowe” (D-534 row 1) belongs to slice 18 or a later slice; it is not in slice 17.
3. Decide whether the frame needs the solved maps (handoff says yes; not used here).

## Working copies

None made by me besides a scratch directory under `.runs/executor-17/` (run logs and a one-off edit script), removed before the report. No worktree or clone was made.
