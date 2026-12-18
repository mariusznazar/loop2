done with concerns

# Slice 6 report — the look of the button „⋯” and its menu, on the page of every state

Base: `54ab91c8`. Commits: `1c68e07c` (test, written first) · `99b9da7d` (stylesheet + page of all states).

## Files changed

- `tests/view/run-controls-look.test.mjs` +139 −2 (4 new cases, first commit)
- `src/browser/styles.css` +46 (`.more-menu`, `.more-menu-block`, `.more-menu-line`, `.more-menu-line.warning`)
- `src/browser/kitchen-sink/run-control-samples.tsx` +~113 (four rows of „⋯”, doc comment, reasons)
- `src/browser/kitchen-sink/kitchen-sink.css` +13 — OUTSIDE the slice's *Change*, see Concerns

## Checks (command, exit code)

- `npm test -- tests/view/run-controls-look.test.mjs` — 0 (12 pass, 0 fail)
- `npm test -- tests/invariants/test_browser_view_token_values.py` — 0 (first run exit 1, see below; passes after rewording)
- `npm test -- tests/invariants/test_browser_view_focus_outline.py` — 0
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py` — 0
- `npx eslint src/browser/kitchen-sink/run-control-samples.tsx tests/view/run-controls-look.test.mjs` — 0
- `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/run-control-samples.tsx tests/view/run-controls-look.test.mjs` (kitchen-sink.css too) — 0
- `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors)
- Full gate (`npm test` with no file): not run, held back (WAY-160).

Failing runs seen: test written first, `npm test -- tests/view/run-controls-look.test.mjs` on the base styles — exit 1, 3 of 4 new cases failing (menu has no `position: relative` rule, warning line has no `warning` colour, ... ); of those, one failed on my wrong expectation of the button fill (`transparent`, not null), which I corrected; `jsdom` also writes `0` as `0px` and `currentColor` as `currentcolor`, expectations adjusted. The 4th case (closed „⋯” alike with and without the warning) passed on the base, since it states behaviour of Slice 3's component. After the rules: 12 pass.
`test_browser_view_token_values.py` failed once (exit 1) on my first page version: the word „menu” in a Polish text literal is read by that test as a deprecated system colour (`line 42: in a literal: the colour menu`, 9 findings). I reworded the page's texts to „lista czynności”; it passes now. Its result on the base: passes (the base has no such literals).

## Own-work check (WAY-164)

Requirement most likely not met: the open menu hangs under „⋯” with its right edge level, as wide as its longest item and no wider than the window, on `panel`/`text`/`accent` frame/`--radius-block`/no shadow, and „⋯” and its actions hold the 48 px target in the phone layout (To do 3). Check: the 4 test cases through the real stylesheet (above) and, in real Chromium, a measurement of the built page of all states: desktop 1280 — block top gap 0 under „⋯”, right gap 0, background `rgb(28, 24, 20)` (= `--panel` `#1c1814`), border 1px `rgb(232, 168, 56)` (= `--accent`), box-shadow `none`, radius 8px, warning line `rgb(254, 154, 0)` (= `--warning`), „Zakończ” `rgb(255, 100, 103)`; phone (360 × 740, touch, `phone: true`) — „⋯” 48 × 48 in all 8 samples, menu actions 84.3–91.1 × 48, menu `max-width` computed 328 px = 360 − 2·`--space-l`, block 328 px wide for the long warning. Showed what was expected.

## Walk (`walkthrough.md`)

Change alters what the page of all states shows (a developer page, built with `node scripts/kitchen-sink.mjs --build-only`, served by `python -m http.server` from `dist/kitchen-sink` on 127.0.0.1:8765, operated with Playwright CLI 0.1.22 (MCP not available)). The game itself does not show „⋯” yet (Slice 18, whose walk covers it; Slices 22–23 walk its place); the opening and closing, focus and Escape behaviour are Slice 3's, tested in `shared-controls.test.mjs`, not walked here.

| Case | By what | Verdict |
|---|---|---|
| The page draws „⋯” closed with the warning in its list and without, in default, hover, focus, with the reasons for disabled, error, empty, loading | browser, desktop 1280, page of all states | ok: closed samples look the same with and without; hover fill `highlight`, focus ring visible; four reasons shown |
| The page draws „⋯” open with the warning and without, level with „⋯”'s right edge, bordered in `accent`, no shadow | same, measured with `getComputedStyle`/`getBoundingClientRect` | ok (numbers above) |
| Phone layout: „⋯” and the actions ≥ 48 × 48, menu not wider than window minus 2·`--space-l` | browser, 360 × 740 with touch | ok (numbers above); the dev page itself is a wide table and scrolls sideways, as before |
| Side observation | — | a menu with a long warning is as wide as the warning sentence up to the limit (498 px on desktop), same as the menu „Konto” does; nothing else |

Not checked: the click/keyboard/Escape/focus behaviour in a real browser (Slice 3's, covered by its test and left to Slice 18's walk); the menu in the running game (Slice 18); the menu hung from a „⋯” near the window's edge in the header (Slices 22–23); Firefox/Edge. Screenshot: looked at (desktop, 1280 × 1400) and none kept — no shown screenshot, no place pushed; the file was in my directory and removed.

## Choices

1. **Warning line class.** The component (Slice 3, not in my *Change*) draws the warning as `<p class="more-menu-line warning">`, not `trip-warning`. I wrote `.more-menu-line.warning { color: var(--warning); }` plus `.more-menu-line { min-width:0; overflow-wrap:anywhere; margin:0 }` rather than adding the selector to the shared `.trip-warning` rule (D-421 keeps that rule whole and names it a sentence of two screens). Rejected: adding `.more-menu-line.warning` to `.trip-warning`'s list — changes the shared rule and its comment. Cost if wrong: one more rule to keep in step with `.trip-warning`'s colour (both `--warning`).
2. **Open samples are drawn from the shared button with the component's classes, not from `ReactMoreMenu`.** The component has no prop to stand open, and it closes on a click outside it, so two open menus on the page would close each other and a menu opened by a script would be closed by the next click. Precedent: `MenuSample` of the menu „Konto” on the same page. Closed samples (default, hover, focus) are drawn from the real `ReactMoreMenu`. Rejected: a `useEffect` that clicks „⋯” (an Effect handling a user event, D-267; and the mutual closing); an `open` prop on the component (outside this slice's *Change*). Cost if wrong: the open sample repeats the component's three class names and its markup, so a change to the component's markup does not reach it; no test compares them.
3. **Page texts avoid the word „menu”.** The invariant `browser-view-token-values` reads the whole word `menu` in a literal as a system colour; the page says „lista czynności”, as D-501 says „menu”. A mismatch of wording only on the page.
4. **Disabled / error / empty / loading reasons** are my wording, justified by the component's props (it has no `disabled`, no entry, no list of its own, no server wait). The „disabled” reason says the screen does not disable „⋯”; true of the component today (`shut` only stops it opening and leaves the button looking as usual).

## Concerns / questions for the orchestrator

- **`src/browser/kitchen-sink/kitchen-sink.css` changed (+13) though not in the slice's *Change*.** The open menu hangs out of the flow, so the sample needs room under the button and the button at the right of its cell; `src/browser/AGENTS.md` puts such a rule only in `kitchen-sink.css`, not in `styles.css`. Small adaptation (slice.md), reported. The class is `.sample-more-open` (`min-width: 280px`, `min-height: 200px`, flex end).
- `src/browser/kitchen-sink/kitchen-sink.tsx:4` doc comment says the page shows „the switch of joined buttons and the badge of an item” — it lacks the button „⋯” now (outside my *Change*, not changed). Same for the styleguide rule „The kitchen-sink page” (`guidelines/styleguide-browser-view.md:743-769`) which does not name the three new controls yet, and the sentence of „States of shared controls” about the button selected in a group (`:388-390`, „ten wygląd zachowują przyciski tempa”) — foundation/guideline work of other slices, named only.
- The plan says the „⋯” container should be drawn as a plain shared button *at least `--touch-target-min`*: this already comes from `.button` in the phone `@media` block (no new rule written; the test holds it).

## Other places that state what changed

Searched (rg with `\s+` across the files git lists, `.the-way` left out): the old section title „Przełącznik złączonych przycisków i plakietka przedmiotu w stanach” — found only where I changed it; the phrase „switch of joined buttons and the badge of an item” — found in `src/browser/kitchen-sink/kitchen-sink.tsx:4` (named above, outside my *Change*); `more-menu` — only the component, my rules, my samples and the tests. Code taken over: none (the open sample repeats the component's markup on purpose, choice 2).

## Unread material

- `guidelines/styleguide-browser-view.md` read by the ranges of the rules this slice touches (lines 1–660, 733–1030, 1187–1370 whole; not read: 660–733 „Every value with its source”, 1030–1187 „Main button, secondary action and tab”, 1370–1658 the screens' sections and the end), not whole — 1658 lines; I judged the unread rules not to bear on a stylesheet rule for a block over the screen and the page of all states.
- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` read whole.
- `src/browser/styles.css` read by the three ranges named (129–200, 415–474, 1415–1614) and by search; not whole.
- D-40, D-45, D-501 read whole as the handoff's ranges give.

## Searches not found or unclear

- „the shared sentence `trip-warning`” (plan *Goal*): the component draws the warning as `more-menu-line warning`, not as `trip-warning`; unclear whether the plan meant the same class (see choice 1).
- `foundations/decisions.md:5262-5275` D-45 (plan range) vs `5263-5277` (handoff's current range): used the handoff's.

## Working copies

`.runs/slice-6/` (probe scripts, the built page's server log, a desktop screenshot), `.playwright-cli/` (browser files), and three `.runs/slice-6-*.txt` outputs stood in the worktree; all removed. The built `dist/kitchen-sink/` (ignored build output) stays. The local `python -m http.server` on 127.0.0.1:8765 was stopped; the browser closed.
