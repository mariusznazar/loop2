# Correction 1 report

**Status:** done

## Remarks, as made

| Remark | As made | How |
|---|---|---|
| 2(b) light frame round a whole screen after a screen is opened by its address | made | The registry of screens (`src/browser/view/screen-registry.ts`) moves the focus to the container of a screen through one function, `focusContainer`: `container.focus({ preventScroll: true, focusVisible: fromKeyboard })`, where `fromKeyboard` is whether the element that held the focus matches `:focus-visible` (jsdom and browsers: a body or a control clicked with the mouse does not, a control the keyboard reached does). Both places that moved the focus to a container, `focusShown` and `focusIfLost`, use it. The container keeps the focus; it draws no ring unless the keyboard moved it; the ring of a control reached by the keyboard is the one rule `:focus-visible`, unchanged. Commit `9f59856b`. |
| 2(d) width of the „✕” of a block over the screen | made | `.button.close` in `src/browser/styles.css` gets `min-width: var(--control-height)` (40 px) and the phone block `@media (width < 1280px)` gets `.button.close { min-width: var(--touch-target-min) }` (48 px). Commit `db663fdb`. |
| style guide sentences | made | Commit `27b921ab`: the rule „Visible focus” (a paragraph, and the Good and Bad lines), the rule „Focus does not fall to the page” (a paragraph naming how), the rule „Main button, secondary action and tab” (the line of the button of a sign alone in a block over the screen), and the three places that describe the „✕” (the hint frame in „States of shared controls”, „Hints of the tutorial”, „The end-of-run window”). |
| tests | made | `tests/view/screen-focus.test.mjs` (new, 2 cases); `tests/view/shared-controls.test.mjs` (the case of the variant `close` takes the width, and one new case of width in both layouts). |
| kitchen-sink case | the case already stood | `src/browser/kitchen-sink/control-samples.tsx:632` has the case „„✕” bloku nad ekranem” in the seven states (added by slice 10); it draws the shared button, so it shows the new size by the stylesheet it links. Measured on the running page: 40 × 40 px in four states at 1280 px and 48 × 48 at a page area 360 px; the stack of hints of the page also 40 × 40. I added no second case: it would draw the same shared button. The check of the size is the case in `shared-controls.test.mjs` on the real stylesheet, since the page has no test of its own beyond its build (`tests/invariants/test_application_build_kitchen_sink.py`, exit 0). |

## Commits

- `9f59856b` fix: move the focus to the container of a screen with focusVisible false unless the element that held the focus shows its ring — `src/browser/view/screen-registry.ts` (+20 −3), `tests/view/screen-focus.test.mjs` (new, +161).
- `db663fdb` fix: give the „✕” of a block over the screen a width at least its height — `src/browser/styles.css` (+13 −1), `src/browser/view/controls/react-button.tsx` (+1 −1), `tests/view/shared-controls.test.mjs` (+16 −1).
- `27b921ab` docs: the style guide — `guidelines/styleguide-browser-view.md` (+25 −8).

## Choices, with the way rejected

1. **2(b): the option `focusVisible` of `focus()`** in one function of the registry. Rejected: (a) narrowing the one rule to `:focus-visible:not([tabindex="-1"])`, and `outline: none` for the container — both change the prelude of the rule or declare `outline` in a second rule, which `browser-view-focus-outline` forbids (the test reads the prelude as exactly `:focus-visible` and flags every other rule with `outline`), so only a change of the invariant and D-47 would allow them; (b) a custom property of the container that zeroes the ring width — it turns the outline off by a side door, which D-47 names as found only by review, and it would kill the ring where the keyboard did move the focus; (c) leaving the focus on the menu bar — loses the start of a screen reader and the keyboard from the screen, which the remark keeps. Cost if wrong: `focusVisible` is a part of the platform in the current Chrome, Edge (checked: Chromium 158 here) and Firefox, the set of D-396; a browser that ignores it draws the ring as before, with no other harm. Reversal: delete `focusContainer` and put the two calls back, one function, one file.
2. **`fromKeyboard` reads `document.activeElement.matches(":focus-visible")`** and passes `true` in that case, so the browser's own heuristic for a focus the keyboard moved is kept; rejected: always `false` (the ring would never show on a container after a key press, against the remark's "unless the focus came from the keyboard").
3. **The two focus calls of the registry only.** The `focus()` of each screen (`character-screen.tsx:253`, `headquarters.tsx:287`, `knowledge-screen.tsx:275`, `maps-screen.tsx:710`, `run-screen.tsx:381`, `accounts-screen.tsx:384`) is called by tests, not by the game; left as they are (see Other places).
4. **2(d): a `min-width` in the computer layout and a repeat in the phone block**, in place of a `width`: `.button.close` has the higher specificity than the phone `.button`, so a `min-width` of 40 px alone would keep the phone ✕ at 40 px; the phone rule restores 48 px, and the test reads both layouts.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/screen-focus.test.mjs` | 0 (2 pass) |
| `npm test -- tests/view/screen-registry.test.mjs` | 0 (15) |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 (130) |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 (14) |
| `npm test -- tests/view/end-window.test.mjs` | 0 (16) |
| `npm test -- tests/view/end-window-game.test.mjs` | 0 (27) |
| `npm test -- tests/view/end-question.test.mjs` | 0 (17) |
| `npm test -- tests/view/chronicle-game.test.mjs`, `descriptions-game.test.mjs`, `login-card-focus.test.mjs` | 0 (4, 2, 6) |
| `npm test -- tests/view/previous-save.test.mjs` | 0 (46) |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx prettier --check` on the five changed code files | 0 |
| `npx eslint` on the four changed TypeScript and JavaScript files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of the new file) | 0 (`0 errors`) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (`0 error, 0 warn, 116 info`) |

Failing runs first (the test written first, the code broken for a moment in the worktree and restored before the commit):
- `npm test -- tests/view/screen-focus.test.mjs` with `focusContainer` calling `focus({ preventScroll: true })` and no `focusVisible`: exit 1, both cases fail (2 fail), then exit 0 with the code restored.
- `npm test -- tests/view/shared-controls.test.mjs` with `src/browser/styles.css` at the head of the branch (no width of `.button.close`): exit 1, two cases fail (the case of the variant `close` and the new case of width), then exit 0 with the change (130 pass).

Not run: the full gate (`npm test` with no file), by the handoff's limit; CI runs it on the request. The Python tests of the quality kind beyond the size test and the instruction check beyond the script were not run.

## Own-work check (the requirement most likely not met)

Requirement: the container of a screen draws no ring after an entry by address, and the ring of a control reached by the keyboard stays. The check that could catch a failure is the walk in a real browser, since jsdom counts every focused element as `:focus-visible` and ignores `focusVisible`, so the test shows only what the view asks of the platform. The walk is below; it held.

## Walk (the running game, `npm run local`, Chromium 158 headless of Playwright CLI 0.1.22, Windows 11, `https://127.0.0.1:<port>`)

| Case | By what | Verdict |
|---|---|---|
| Computer 1280 × 720: after a reload at `#/mapy`, the address changed to `#/postac/1` and to `#/mapy` | `playwright-cli run-code` reading `document.activeElement`, its `:focus-visible` and computed `outline-style` (`reports/correction-1-probe-focus.js`, and an earlier probe of the same kind) | The container (`DIV.character-screen-host`, `DIV.maps-screen-host`, `tabindex=-1`) has the focus, `:focus-visible` false, `outline-style: none`. |
| The same, before the change, for comparison | one line in the same page: `host.focus({ preventScroll: true })` after a reload | `:focus-visible` true, `outline-style: solid` — the frame of finding B, reproduced. |
| Press Tab after that | the same probe | The active element is an input (and, at a page area 360 px, the link `character-screen-back`), `:focus-visible` true, `outline: solid 2px`: the ring of a control the keyboard reached is unchanged. |
| Keyboard: Tab to the menu link, Enter | the same probe | The link keeps the focus (it lies outside the registry's container), ring `solid 2px`; no container ring. The branch where the keyboard moved focus to a container is held by the second case of `screen-focus.test.mjs` and was not reproduced in the browser (no key path moves the focus to a container from a control in the game that I found). |
| Mouse click on a menu link | the same probe | The link has the focus, `:focus-visible` false, no ring. |
| Phone 360 × 740, touch: reload at `#/mapy`, then `#/postac/1`, then Tab | `reports/correction-1-probe-phone.js` | After the reload the body has the focus; after the address change the container has it with `:focus-visible` false and `outline-style: none`; after Tab the link `character-screen-back` has `solid 2px`. |
| „✕” of a hint, computer | `getBoundingClientRect` of `button.close` (`reports/correction-1-probe-closes.js`) | 40 × 40 px (screen Mapy and screen of a map run). |
| „✕” of the end-of-run window, computer | the same, after a map run of the character ended by cold (`reports/correction-1-probe-endwindow.js`) | 40 × 40 px, `aria-label` „Zamknij okno”. |
| „✕” of the end-of-run window and of a hint, phone | `getBoundingClientRect` | 48 × 48 px for both. |
| Page of all states: the case „„✕” bloku nad ekranem” and the stack of hints | `npm run kitchen-sink`, `getBoundingClientRect` | 40 × 40 px in the four samples and the five hints at 1280 px, 48 × 48 at a page area 360 px. |
| Side observation | screenshots of the end window (computer) and of the maps screen (phone), looked at, not shown | The end window's header with the larger „✕” shows no change of its layout; nothing else noticed. |

What I did not check: Firefox and Edge (the option is in both by their release notes, not tried here); the keyboard path that moves the focus to a container from a control that shows a ring, not reproduced in the browser (above); screen readers; the phone layout of the page of all states beyond the size of the „✕”. No screenshot is shown to the human; none was pushed to the screenshots repository.

Requirements left to a later slice: none.

## Other places that state what changed

Searched, over the files git lists (outside `.the-way`), with `\s+` between the words, for „bez bocznego odstępu”, „no side padding”, a „✕” with a width or a height, and `12 px` with a „✕”; and by the words `outline`, `focus-visible`, `tabindex`, `focusVisible` in the style guide, the invariants and the decisions. Found and changed: the three descriptions of the „✕” in `guidelines/styleguide-browser-view.md` (hint frame in „States of shared controls”, „Hints of the tutorial”, „The end-of-run window”), the comment of the variants of size in `src/browser/styles.css` and the comment of `ReactButtonVariant` in `src/browser/view/controls/react-button.tsx`. The foundation entries and rules I compared and found still true, none corrected: D-47 (the container, `tabindex=-1`, is no control by its sentence, since the keyboard does not reach it; the one rule and its prelude are unchanged; `focusVisible` sets no outline), `browser-view-focus-outline` (rule unchanged; the test passes), D-44 (the „✕” is a shared button; its verification names the hint's „✕” labelled „Zamknij podpowiedź”, true), D-396 (48 × 48 in the phone layout, now also true of the „✕”), D-370 (the window's „✕” and the focus at the window's root are untouched), D-482 (hints' „✕”), D-265 and D-395 (no new control, no screen imported by a control), `browser-view-token-values` (the change reads `var(--control-height)` and `var(--touch-target-min)`), `application-build-kitchen-sink` (the page untouched), the part map (the new test file lies under `tests/view/`, which the part map covers; the foundation check passes), the glossary (no new term). Style-guide rules compared: „Visible focus”, „Focus does not fall to the page”, „The menu bar stays in sight when the screen of a map run opens” (the focus is moved without scrolling, unchanged), „Main button, secondary action and tab”, „Everything is done by touch, and every control holds the touch target”, „The kitchen-sink page”, „Hints of the tutorial”, „The end-of-run window”. Named, not changed: the `focus()` methods of the screens listed under Choices 3, which the game never calls.

## Defects left uncorrected

- `src/browser/view/accounts-screen.tsx:326`, `:372` and `:384`: `focusHost` and the screen's own `element.focus()` move the focus to the container of the list of accounts after a row is removed, with the browser's own `:focus-visible` rule. After a keyboard action the ring of the container may show, after a mouse action it follows the browser; this is the same kind of ring as finding B, outside "a screen opened by its address", not checked in the browser here. Likewise the other screens' `element.focus()` listed under Choices 3 if a later change calls them.
- `src/browser/styles.css`: the collapser's phone rule writes `width: 40px; height: 40px; min-width: 40px; min-height: 40px` (a length in `px`, which `AGENTS.md` of `src/browser/` forbids outside the token file) — met in the search, not touched, and `browser-view-token-values` passes on it, so the test does not read it.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-425 (the thresholds of size, by `grep`) — read the sentence on the thresholds only, to see whether `screen-registry.ts` (311 lines) is near them; the size test passes.
- `tests/view/end-window-game.test.mjs` (the lines of the page and the fake address) — read to build the game view in the new test, as the handoff's "real entry code" needs.
- `.claude/skills/loop2-play/SKILL.md` section "Show a screenshot to the human" — read to decide whether to show a screenshot.

## Unread material

- `foundations/part_map.md`, `foundations/glossary.md`: not read whole; searched for the path of the new test and for the words „focus” and „ring” only.
- `guidelines/styleguide-browser-view.md`: read by the rules the handoff names and the rules around the lines I changed (`Visible focus`, `The kitchen-sink page`, `Everything is done by touch`, `Main button, secondary action and tab`, `Focus does not fall to the page`, the hint-frame lines of `States of shared controls`, `Hints of the tutorial` and `The end-of-run window` by ranges), not the 2,900 lines whole.
- `guidelines/testing.md`: read whole (the second page with `allow_large`); the long rows of the table of trust boundaries were skimmed.
- `.claude/skills/loop2-play/SKILL.md`: read to line 400 and the section on screenshots; the sections on composing a game state and the end of the start were not read.
- `foundations/decisions.md` entries D-47, D-44, D-265, D-395, D-396, D-370 and D-482 were read to their ends except the trailing part of D-482 (its *Rationale* and *Rejected*).

## Searches not found or unclear

- The handoff asks for "a case on the page of all states that shows the ✕ at that size, with a test": the case already existed and the page has no test of its own beyond its build; the size is held by `shared-controls.test.mjs`. Unclear whether a test of the page's case was meant; if so, a test would have to build the page with `npm run kitchen-sink -- --build-only`, which the quality gate does once in a temporary copy.
- The mockup's „✕” (`siedziba.html` lines 83 and 315): line 83 gives `.btn.ghost` with `padding: 0`, and `.x` is built in line 315; I did not find in them a width of 40 × 40 px, so the size is the remark's, not read from the mockup.
- No place settled for a screenshot of a correction was needed; none was shown.

## Working copies

`.runs/correction-1/` of the worktree held my probe scripts, two screenshots and logs; removed. The probes that show a finding were kept in `reports/`: `correction-1-probe-focus.js`, `correction-1-probe-phone.js`, `correction-1-probe-closes.js`, `correction-1-probe-endwindow.js`. The local game (`npm run local:stop`) and the page of all states (process stopped) were ended; the Playwright session was closed. Nothing stayed.
