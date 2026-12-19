**Status:** done with concerns

# Executor 17 — slice 17, the shared control of the step

## Files and commits

- Commit `68f889c2` — "feat: :sparkles: the shared step of the tutorial lights its element on the dimmed page and stands beside it" (on `task/samouczek`, base `eed6ec84`, not pushed).
- `src/browser/view/controls/react-tutorial-step.tsx` — new, +338 / −0.
- `src/browser/styles.css` — +117 / −44.
- `tests/view/tutorial-step.test.mjs` — new, +656 / −0.

What the control is: `ReactTutorialStep({ element, keepClear?, heading, title, text: HintText, skip?, beside?, main })` and the pure placement `stepPlace({ element, size, area, keepClear, phone }) → { side: "under" | "above" | "stuck", left, top }`. It draws two parts into `document.body` through a portal: a fixed hole of the element's rectangle whose shadow (`0 0 0 100vmax var(--tutorial-step-dim)`) dims the rest of the window, and the frame (absolute, in the coordinates of the page; fixed while stuck). Both take their place anew at every scroll, captured at the document (the page or any inner frame), at a resize, at each drawing and, where the browser has it, at a ResizeObserver change of the element or the frame. When the step stands, `element.scrollIntoView({ block: "center" })` runs once per element; it is smooth through the stylesheet only (`@media (prefers-reduced-motion: no-preference) { :root:has(.tutorial-step), :root:has(.tutorial-step) * { scroll-behavior: smooth } }`), since D-04 lets the view read that setting in TypeScript for the scene only. The page's `header` is always kept clear, besides the zones the caller gives.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/tutorial-step.test.mjs` (written first, against an empty module that returned null) | 1 | 21 of 21 failed at their assertions — the failing run of the test written first |
| same, after the code (two runs fixing the test's reading of shorthand colours in jsdom, see Choices) | 1, 1 | 20 pass, 1 fail (`the frame holds the small heading …`: jsdom computes no colour from `background`/`border` shorthands with `var()`); the CSS took `background-color` and the test reads `border-color` from the rules, as `tests/view/body-row-cells.test.mjs` does |
| same, final (22 cases, one added after the mutation reading) | 0 | 22 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` (not in the slice's *Checks*; run because the new test carries `decision:` lines, method section 2) | 1 | 5 errors, the same 5 on the slice's base: `guidelines/styleguide-browser-view.md:1498` and `:1524` (D-517 withdrawn), `tests/view/tutorial-picture.test.mjs:43`, `:59` (D-389) and `:92` (D-421). Measured on the base in a detached worktree of `eed6ec84`: identical 5 errors, exit 1. My first run showed 12 more errors in my own `decision:` lines (quotations not beginning a sentence); I corrected them, and none is left |
| `npx eslint` on the two new files | 0 | — |
| `npx prettier --check` on the three files | 0 | — |
| `node tests/quality/eslint-size-rules.mjs` (the size rule, whole repository, output filtered for my files) | 0 | nothing reported for my files |

Not run: the full gate (`npm test` with no file) — the handoff gives it to the orchestrator or CI (D-77). No check ran longer than 15 minutes (each focused run ended well inside its 900-second timeout).

## Own-work check

- Requirement most likely unmet: "it never covers its element nor a zone it is told to keep clear … never makes the page scroll to the side". Check: a one-off sweep of `stepPlace` over 200 000 generated cases (both layouts, windows 360 × 560–900 and 1280–1920 × 600–1100, elements from far above to far below the window and taller than it, a header zone and a bottom bar zone at random), `.runs/executor-17/place-sweep.mjs`. Result: 0 cases where the frame shared area with its element or a zone while a clear side existed; 0 cases where it came closer than 8 px to a side edge; 1 604 cases where neither under nor above was clear (an element with zones both above and below it) — there the frame stands under its element, on the zone, since no place covers nothing.
- Mutations read in my head: a wrong gap or edge, the phone order, the stuck frame ignoring its element, the second pass to "above", the `top >= 0` of the window test (a case was added for it: "a frame that would cross the top edge of the window …"), the scroll offset, fixed vs absolute, the header default, `keepClear` ignored, `scrollIntoView` at every drawing — each fails a case. The ResizeObserver path has no case: jsdom has no ResizeObserver.

## Walk through the running product

This slice alters nothing a user sees: no screen draws a step yet, so there is no walk (walkthrough.md read). `ui_check.md` not read: no screen's look changes. Left to Slice 24, as the slice's *Goal* gives: To do, item 1, bullets 1, 4 and 5 (task lines 35, 39–40) and the acceptance criteria of overlap and of scrolling to the side, at 1280 × 720 and at 360 px. Not looked at in a browser at all: the look of the frame, the dimming, the smooth scroll, the stuck frame on a phone, and whether `:root:has(.tutorial-step) *` and the fixed hole lag a frame during a fast scroll; the kitchen-sink sample of slice 20 is not there yet.

## Choices, with the way rejected and its cost if wrong

1. Dimming as one fixed hole with a `100vmax` shadow, not an SVG mask with several holes nor four rectangles. Cost if wrong: one lit element per step only (the task gives one); the hole updates on scroll events, so in Chrome's threaded scrolling it may trail the element by a frame — Slice 24's walk will see it.
2. Frame in the coordinates of the page (absolute in the body), fixed only while stuck, rejected: fixed always. Reason: a frame that falls out of the window under a tall element must be reachable by scrolling (D-529 *Rationale*: "a player may scroll the lit element and the frame off the screen"); a fixed frame below the window could not be scrolled to at the end of the document.
3. Placement re-evaluated at every measure as a fixed preference order (under → stuck (phone) → above, each only in the window and covering nothing; then under or above out of the window, covering nothing; then under), rejected: deciding the side once when the step stands. Reason: the task's "pod elementem, a gdy pod nim nie ma miejsca — nad nim; na telefonie przykleja się do dołu" reads as a rule of every moment, and the stuck frame needs it. Cost: the frame may change sides while the player scrolls.
4. The page's `header` is kept clear by the control itself, besides the `keepClear` the caller gives, rejected: the caller passing it each time. Reason: the menu bar and the row of warnings stand in that one element on every page and the rule is unconditional (task line 40; D-529). Cost: the control reads `document.querySelector("header")`, a fact of the page's structure.
5. The row of warnings stays light by `body:has(> .tutorial-step-hole) header .save-line, … .failure-line { position: relative; z-index: 4 }`, rejected: cutting it out of the dimming. Reason: D-529 takes "only the text of a warning" out of the dimming. Cost: the rule depends on `:has()`.
6. Layers: the hole and the frame at z-index 3, over the blocks over the screen (z-index 2, `over-screen.css`) and over the account menu (z-index 1); the `.screen` `isolation` stays, its comment renamed.
7. Smooth scroll by CSS (`scroll-behavior`) scoped by `:root:has(.tutorial-step)`, rejected: `matchMedia` in TypeScript, which D-04 keeps to the scene. Cost: while a step stands, every programmatic scroll of the page and of its frames is smooth.
8. Buttons as props `skip` (secondary action, left), `beside` (plain button before the main) and `main` (`kind="main"`), rejected: taking `HintButtons` and an `onAct(HintAct)`. Reason: the control stays free of the acts; the layer (slice 23) maps `side.act === "skip"` to `skip` and `"showAgain"` to `beside`.
9. Values: gap 12 px and edge 8 px as constants in TypeScript (the mockup's `showPop`, the steps `--space-m`/`--space-s`; geometry of a place, as `over-screen.tsx` does); width `380px` with `max-width: calc(100% - 2 * var(--space-s))` (the mockup's `.pop`, a layout dimension D-43 leaves out); padding `--over-window-padding-block`/`-inline` (14/16 px, the same values the mockup gives `.pop`, but the token is named for the window beside its anchor); title at `--font-size-heading` (17 px) where the mockup draws 16 px, and the title's lower margin `--space-xs` (4 px) where it draws 6 px — no token holds 16 px or 6 px, and `src/browser/tokens.css` is outside my *Change*; hole corners `--radius-control` (the mockup's `.spot`, 6 px).
10. The frame is `role="dialog"` with `aria-labelledby` its title, no `aria-modal`, no focus taken: reach, keys and focus are slice 18's.
11. Not given yet, though the orchestrator's note names it: "the parts of the page to take out of reach" — slice 18, which adds the reach, adds that prop; an unused prop now would be dead code.

## Problems and concerns

- The phone rule "sticks to the bottom of the window where there is no room under" meets "never covers its element": with the frame almost as wide as the window (344 of 360 px), a frame stuck at the bottom covers nothing only where the element stands wholly above that place (a band of 4 px past the "no room under" line) or below the window. So in practice the phone frame stands under or above its element, sticks to the bottom while the element is scrolled out below the window, and, for an element taller than the window (the program list on a phone), stands out of the window under it — the player scrolls to reach „Dalej” after the scroll to the middle. Evidence: the cases of `stepPlace` in the test and the sweep. A guess, not verified: Slice 24's walk on a phone may find the frame out of sight at a tall element; the plan's choice of the middle of the window for the scroll is what puts it there.
- The mockup values with no token (16 px title, 6 px margin) are approximated, as choice 9 says; the first acceptance criterion compares screenshots with the mockups.

## Reaches beyond the handoff

- The mockups `makiety_interfejsu/samouczek.html` lines 160–190 (`.spot`, `.pop`, `.modal`) and 300–345 (`showPop`, the placement and `scrollIntoView({ block: 'center' })`), and `siedziba.html` lines 185–195, in the author's notes (folder from the key `projects` of `~/.the-way/locations.json`): the task's To do item 1 (lines 35, 38) cites them, and the slice needed the frame's width, padding, gap and edge.
- D-04 (whole): whether the view may read the reduced-motion setting in TypeScript (it may not, outside the scene). D-482, D-529, D-501, D-40, D-274, D-275 and D-499 read by heading; D-42's paragraph on what lies dimmed (by search).
- Code read to fit the control: `src/browser/view/over-screen.tsx` (placement precedent, `phoneLayout`, imported), `src/browser/over-screen.css` (layers), `src/browser/maps-screen.css:855–875` (phone bar layer), `src/browser/run-screen.css:425–445`, `src/browser/view/controls/react-button.tsx`, `react-more-menu.tsx`, `src/browser/sim/data/hints.ts:1–180` and `:520–554` (the types `HintText`, `HintButtons`), `src/browser/tokens.css` (whole), `src/browser/view/page-places.ts` (the `header`), `tests/view/page-document.mjs`, `game-stylesheets.mjs`, `over-screen.test.mjs`, `body-row-cells.test.mjs:95–156`, `rule-editing.test.mjs:185–205`, the header of `tests/invariants/test_browser_view_token_values.py`, `tests/quality/eslint-size-rules.mjs`, `foundations/part_map.md` (patterns).

## Working copies

- `.runs/executor-17/` — the logs of the runs and `place-sweep.mjs`; removed before return.
- `.runs/executor-17/base` — a detached worktree of `eed6ec84` to run the foundation check on the base; removed with `git worktree remove --force` and `git worktree prune`.

## Other places that state what changed

Searched (over the files git lists, `.the-way` left out, `rg -U`): `hint-place`, `.hint`, `hint-text`, `react-hint`, `ReactHints?`, `hint frame`, `ramk… podpowiedzi`, `frames of (its|the) hints`, `under nothing the game draws`, and `hint` in every stylesheet and view module. Changed inside my *Change*: `src/browser/styles.css` — the `.screen` comment on its layers (line 247) and the „✕” comment (line 1314), which named the hint frame. Named only, all outside my *Change*:

- `guidelines/styleguide-browser-view.md`: line 259–267 (rule "Contrast of every pair": "ramki podpowiedzi samouczka" among the blocks over the screen), 317 (rule "States of shared controls", *Good*: „✕” ramki podpowiedzi), 655–670 (the entry of `react-hint.tsx`, a file that no longer exists; no entry for the step), 800–802 (rule "The kitchen-sink page": the hint frame sample), 1172 („✕” of "ramki podpowiedzi"), 1252–1253 (the hint frame as a block's frame), 1526–1529 (section "Hints of the tutorial": the pattern `react-hint.tsx`), 1607, 1652, 1674 ("podpowiedź … react-hint.tsx" in the sections of Mapy, Programy and the map run), 1641 ("Pasek telefonu leży nad ekranem i jego warstwami, ramkami podpowiedzi też" — the step's dimming now lies over the bar, which stays clear of the frame only where the caller passes it in `keepClear`). The task's item 13 gives these to `the-way-maintain-styleguide`.
- `guidelines/coding-browser-module.md:32` (the row of `react-hint.tsx`, gone) and `:366` (`ReactHints` in the list of shared controls; `ReactTutorialStep` missing). The task's item 14 gives this to `the-way-maintain-coding-guidelines`.
- `src/browser/over-screen.css:13` — "Over the screen and over the menu bar and its menu „Konto” (z-index 1), under nothing the game draws." The step at z-index 3 now lies over the blocks.
- `src/browser/maps-screen.css:862–863` — the phone bar "lies over the screen and its layers, the frames of hints among them (styles.css, `.screen`, `isolation`)": no hint frame stands in the screen any more.
- `src/browser/kitchen-sink/kitchen-sink.css:335–387` — the rules of the hint samples, naming the removed `.hint-place`; no module draws `.hint-sample` (slice 20's page).
- `src/browser/tokens.css:152` — the source comment of `--radius-block` names "the frame of a hint of the tutorial"; the step's frame takes the same radius.
- `src/browser/view/program-head.tsx:5, 117–118, 139, 150, 304–305` (`hintStack`, "the stack of the hints of the column"), `src/browser/view/body-row-cells.tsx:9` and `src/browser/view/world-area.tsx:21` ("its hints" under the cells) — places of the old hint stack.

Repeats: `stepPlace` is like `windowPlace` of `src/browser/view/over-screen.tsx` (a block under its anchor, or above it), and deliberately different — 12 px not 8 px, the stuck side of the phone, the zones kept clear, the left edge of 8 px, and the rule never to cover — so the two stay apart. `phoneLayout` is imported, not copied. The frame's rules repeat the look of `.over-screen` (`panel`, `accent` frame) with a shadow and padding of their own; no rule merged.

## Defects left uncorrected

Not applicable (a slice, not a fix); the places above are named under **Other places that state what changed**.

## Unread material

- "Foundation entries, rows 4, 5, 6, 7, 8, 9, 19, 23, 24" (in *Read*, *Goal* and *Depends on*): the plan's table of foundation entries; the handoff does not copy it and I may not open the plan. Not read. In its place I read the entries the *Goal*'s words point to: D-501, D-40, D-274, D-275, D-499, D-482 and D-529; which entries rows 6, 7, 23 and 24 are I do not know.
- `foundations/decisions.md:5759-5774` (D-501): the range holds the end of D-499; D-501 read whole at 5786–5806 by its heading.
- Everything else named under *Read*: read whole (`guidelines/styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/styles.css` whole, task-frozen lines 34–42, 66 and 272, and more of the task).

## Searches not found or unclear

- The table "Foundation entries" that the slice's *Read*, *Goal* and *Depends on* name by row numbers stands neither in the handoff nor in the frozen task; the rows could not be resolved to entries.
- The handoff's range `foundations/decisions.md:5759-5774` for D-501 points at the text of D-499; D-501 begins at line 5786.
- The handoff's range `src/browser/styles.css:2035-2097` for the rules of the hint frame began with the keyframes `scene-frames`; the hint rules stood at 2041–2097.
- No design token holds the mockup's step title size (16 px) or its margin under the title (6 px), and none is named for the padding of a step (14 px / 16 px), the token file being outside the slice's *Change*.
- The phone rule of the task's To do item 1 (line 35), "na telefonie przykleja się do dołu ekranu, gdy pod elementem nie ma miejsca", is unclear beside "Krok nigdy nie zakrywa elementu" (line 39): a frame stuck to the bottom covers the element in nearly every case where there is no room under it; I kept never-covering above sticking.
