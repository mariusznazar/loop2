# Report — executor of slice 15 (the section of credits behind a collapser)

**Status:** done

**Commit:** `565b3de1ca4e85b33e6571a45acd3674d61ef683` on `task/wyglad-wspolny` (base `ddae9b06`), one commit, files staged by explicit paths.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/credits-section.tsx` | 35 | 11 |
| `src/browser/credits.css` | 35 | 45 |
| `tests/invariants/test_icon_credits.py` | 36 | 15 |
| `tests/view/icons.test.mjs` | 13 | 4 |
| `tests/view/account-screen.test.mjs` | 73 | 28 |
| `tests/view/headquarters-screen.test.mjs` | 78 | 12 |

## What was made

- `CreditsSection` is now `div.credits-section` holding `div.credits-row.collapser-row` (the shared `<ReactButton kind="collapser" label="Autorzy grafiki" expanded controls>` and `span.credits-caption` "Autorzy grafiki") and `ul.credits#<useId>` with `hidden` while folded. State: `useState(false)`; the one handler is on the row, the collapser's click bubbles to it (the collapser takes no `onClick`, so a click toggles once). No `details`/`summary` remains. The list stays in the document, so the static markup that `icon-credits` reads still holds every credit.
- `credits.css`: the section is `text-secondary` at `--font-size-detail` (13 px), no border, background, belt or card; `margin-top: var(--space-l)` on the section in `.account-card` and `.headquarters` (on Siedziba the gap of the cards 16 px + 16 px = 32 px above, as the mockup's `.foot` and the orchestrator's note of slice 7); the row has 4 px padding and the corners of a control; the list is indented 4 px to stand level with the collapser. The old `details`/`summary` rules and the phone block (the shared `.collapser-row` rule gives the 48 px target) are removed.
- Tests, written first (seen failing, then passing; see Checks): `test_icon_credits.py` reads the section as the collapser row (button of class `collapser`, `aria-label` and caption "Autorzy grafiki", `aria-expanded="false"`, list `hidden` and named by `aria-controls`, no `details`/`summary`), with the made-up control section rebuilt in the same shape; `icons.test.mjs` replaces the details case with the same reading of the real markup and keeps the count of credits while folded; `account-screen.test.mjs` replaces the four `details` reads with `creditsIn(root)`, the credits case now also clicks the caption, the collapser and the row, checks the same section element and open state across the card's states, and that the collapser is not locked while the card waits (D-381); `headquarters-screen.test.mjs` has the same click cases, the section last on the screen, the state kept over refreshes, and a new case through the real stylesheet (no card, no line, no belt, no background at rest, `text-secondary`, `font-size-detail`, `.collapser-row:hover` on `highlight`).
- Quotations: the D-44 quotation at `tests/view/account-screen.test.mjs` (case "a character in an earning loop …") is moved to the words of the entry now (the "main look outside a form" and „Restart” gone); the credits cases quote the new D-27 sentence "Each section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."; the old D-27 sentence that still stands in the entry stays quoted where it was.
- Existing cases changed because the collapser is a button that no lock holds: `lockOf` in `account-screen.test.mjs` leaves the credits' collapser out (four cases counted six/three/four controls), the Siedziba case "no button of Siedziba leads to the maps or sends" leaves it out, and the headquarters case "nothing on the screen sends a character" lists "Autorzy grafiki" among the buttons and excludes `.credits-section` instead of `details`. The cause lies in the requirement (the credits are a collapser button now).

## Checks (command, exit code)

Failing first:

- `npm test -- tests/view/icons.test.mjs` before the code: exit 1, 1 failed ("the collapser names the list it folds" — the markup had no `aria-controls`).
- `npm test -- tests/view/headquarters-screen.test.mjs` before the code: exit 1, 3 failed (the two new/rewritten cases and the buttons list).
- `npm test -- tests/invariants/test_icon_credits.py` before the code: exit 1, `test_credits_section_credits_each_icon_file` failed (the invariant's test, seen failing once with the command that now shows it passing).
- `tests/view/account-screen.test.mjs` was not run before the code; after the code it first failed in 6 cases (the 6 counted above), fixed as described, then passed.

After the last change (all after the final CSS edit):

- `npm test -- tests/invariants/test_icon_credits.py` exit 0 (3 tests)
- `npm test -- tests/view/icons.test.mjs` exit 0 (47 pass)
- `npm test -- tests/view/account-screen.test.mjs` exit 0 (135 pass)
- `npm test -- tests/view/headquarters-screen.test.mjs` exit 0 (39 pass)
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0 (4 tests); `npm test -- tests/invariants/test_browser_view_focus_outline.py` exit 0 (3 tests, run earlier, before the last CSS edit; the edit adds no outline)
- `node node_modules/prettier/bin/prettier.cjs --check` on the 5 changed source/test files and the stylesheet: exit 0 (two test files needed `--write` once)
- `node node_modules/eslint/bin/eslint.js` on the 4 changed TS/JS files: exit 0
- `.runs/quality-venv/Scripts/ruff.exe check --config ruff.toml` and `format --config ruff.toml --check` on `tests/invariants/test_icon_credits.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error, not mine: `tests/view/end-question.test.mjs:259: the quotation stands in no binding sentence of D-44` (a file no slice of mine changes; it stood on my base too and the later slice for D-44 quotations in unchanged tests is the plan's last slice). The error at `tests/view/account-screen.test.mjs:2885` that stood there at the start is mine and is gone.
- The full gate (`npm test` with no file) was not run, as the handoff forbids it.

## Own-work check

Requirement most likely not met: "what the collapser unfolds is the section … the whole row folds on a click and takes `highlight` under the pointer … the list stays in the document, hidden while folded … no `details` element remains" (task To do 11, the click on the row beside the collapser and the one toggle). Checks: the jsdom cases press the caption, the collapser and the row in turn and read `aria-expanded` and `hidden` after each (a handler on the button too would toggle twice and fail), the markup test counts every credit while folded, and the browser walk below presses the same three places by mouse and by touch and reads the computed `hidden`, `display`, `aria-expanded`, the row's background under the pointer (`rgb(41, 34, 28)` = `highlight`) and the chevron's turn. All agreed.

Mutations thought through: list always visible (the `hidden` assertions fail), a second `onClick` on the button (double toggle fails), `aria-controls` not matching the list id (the pair test fails), the section remounted at a state change (same-element assertions fail), details restored (the `details` count assertions fail), a card or line added (the stylesheet case fails). A change of `margin-top` or the 4 px padding is a deliberate value no test holds.

## Walk (`walkthrough.md`)

The change alters what a user sees (the credits on the login card and on Siedziba), so a walk was made. Way to the product: `.claude/skills/loop2-play/SKILL.md`; `npm run local` over HTTPS on this computer, Playwright CLI 0.1.22 (Chromium), a made-up account at `example.test`; the phone layout with `.playwright/cli.phone.config.json` (360 × 740, touch, taps by `page.tap`); the computer layout at 1280 × 720 with the mouse. The game was started three times (the CSS changed in between); `npm run local:stop` ended each, the browser was closed.

| Case | By what | Verdict |
|---|---|---|
| Login card, computer layout: section last in the card, collapser folded (chevron right), caption beside it in `text-secondary` 13 px, no line, no belt, no card; list in the document and `display: none` (59 items) | the browser at https://127.0.0.1 (local start), computed styles by `eval` | right |
| Card, computer: a click on the caption unfolds (chevron turned a quarter, list shown, row on `highlight` under the pointer); a click on the collapser folds once; opening survives the switch to „Załóż konto” | the browser, `aria-expanded`, `hidden`, computed background | right |
| Card, computer: keyboard — Enter and Space on the focused collapser toggle it; the next Tab goes into the open list's first link | the browser | right |
| Card, phone: folded, row 48 px high across the card, collapser 40 × 40 in it, text level with „Nie pamiętam hasła”; taps on the caption, the collapser and the right end of the row toggle once each; measure: no sideways scroll, `contentWiderThanItsBox` empty, `outsideTheWindow` empty, `controlsSmallerThan48` only the 40 px collapser (its row holds the target by the styleguide) and, when open, the links inside the sentences (exempt by D-396) | the browser with touch, `phone-measure` of the skill | right |
| Siedziba after signing in, computer: section last child of `.headquarters`, folded, 32 px under the chest card (gap 16 + margin 16), collapser level with the cards' left edge; click on the caption and on the collapser; the opening kept after „Mapy” and back | the browser | right |
| Siedziba, phone: folded, same 48 px row, taps toggle once each; measure: nothing from the credits in the lists; the scene pictures of the camp stand on the lists as the skill says they do | the browser with touch | right |
| Console | `playwright-cli console error` | only the 401 of `/api/account` before sign-in, which the skill calls ordinary |
| Side observation | — | none beyond the above |

What fell wrong and was corrected during the walk: the first stylesheet gave the section a negative side margin of 4 px so the row's highlight would reach over the content; on the phone the lists `contentWiderThanItsBox` then named `div.headquarters` and its ancestors (348 > 344). Corrected by removing the negative margin (the row keeps its 4 px padding, the list is indented to the collapser); re-measured and the credits stand on no list. No test holds this (a measure of overflow in a real browser); the stylesheet case only holds that there is no line, belt or card.

What I did not check: the screen of a map run and the other screens (no change there); the kitchen-sink page (it shows no credits); a screenshot was looked at in `.runs/executor-15/` and none is shown to the human, so none was pushed to the screenshots repository; the card in the states „Nie pamiętam hasła” and the reset link in the browser (the jsdom cases hold the section's place there); Safari or Firefox (Chromium only).

Requirements left to a later slice: none named by my section; the quotations of D-44 in test files no slice of mine changes (`tests/view/end-question.test.mjs:259`) are the last slice's.

## Other places that state what changed (WAY-420 search)

Searched the files git lists, outside `.the-way`, for `Autorzy grafiki`, `.credits`, `credits-section`, `CreditsSection`, `details`, `summary`, with `\s+` between words:

- Changed: the docstring and quotation of `tests/invariants/test_icon_credits.py`, the stale comments of the four tests, `src/browser/credits.css` header and rules.
- Found and left (true as they stand): `README.md:78` and `:92` ("collapsed section "Autorzy grafiki" … on the login card and at the bottom of Siedziba"); `guidelines/styleguide-browser-view.md:437-441`, `:1229` (already say the caption is the label of the collapser's row); `guidelines/styleguide-browser-view.md:585-586` says the rules of the section "Autorzy grafiki" that name the login card and Siedziba belong to `src/browser/credits.css`; they still do (`.account-card .credits-section, .headquarters .credits-section`); `guidelines/styleguide-browser-view.md:2626` ("zwiniętym wierszem „Autorzy grafiki”") already speaks of the row. Outside my Change and unchanged.
- Other places: none.

## Reaches beyond the dispatch

- `.runs/ui-makiety/siedziba.html` lines 126–127 and 270–280 (the mockup the task names), read for the link at the foot of Siedziba: `margin-top: 32px`, `text2`, small size, no frame. It stands outside the worktree and the record directory; read only. Why: the task's passage points to it and the slice's space above the section comes from it.
- `guidelines/styleguide-browser-view.md` outside the handoff's ranges: only grep hits listed above, not read whole.
- `.the-way/task-cycle/change/ui_check.md` (the method names it when a screen changes).

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, the foundation rows D-44 (5185-5209), D-500 (5612-5628), D-27 (5011-5068), invariants 319-342 and 478-497, `part_map.md:3-33`, `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` (whole, in two pages), `src/browser/AGENTS.md`, the styleguide ranges 558-596 and 799-883, the four test ranges and `.claude/skills/loop2-play/SKILL.md`: read whole, as named.
- Line ranges: the handoff's section names styleguide ranges "465-503" and "689-765"; the handoff's current ranges "558-596" and "799-883" were read in their place.

## Searches not found or unclear

- None unfound. Unclear: the handoff's styleguide "Scrolling; touch" range 799-883 opens with the rule "Nothing scrolls to the side in the phone layout" and continues with the touch rule; both read.

## Choices (with the way rejected and the cost if wrong)

- The section is a `div` that wraps the row and the list, so that "the last part of the screen" stays one element. Rejected: a fragment of two siblings (the invariant's markup and the screens' `lastElementChild` would hold two parts). Cost if wrong: a wrapper removed and two selectors changed.
- State held in `CreditsSection` by `useState` (not lifted into the card or the screen). It keeps the opening over card states and game refreshes because the component stands in the same place of the tree; where a screen remounts it, it stands folded. Rejected: state in the card (a prop through two screens). Cost if wrong: one hook moved.
- `hidden` attribute on the list, not a class or a conditional render. Rejected: drawing the list only while open (it would empty the static markup of `icon-credits`, the plan's choice). Cost if wrong: one prop.
- The negative side margin of the first draft was dropped (see the walk). The row's highlight now stands 4 px inside the content on each side; the collapser stands 4 px right of the content edge. Rejected: negative margins (they overflow the screen box on the phone). Cost if wrong: one rule.
- `lockOf` and the Siedziba button list exclude `.credits-section` rather than count the collapser. Rejected: changing the expected counts (6 → 7 …), which would put the collapser among the controls the lock holds, against D-381. Cost if wrong: a helper line.
- A changed invariant test: `tests/invariants/test_icon_credits.py` (its reading of the section and its made-up control section), as the plan says.

## Problems as observed

- None outstanding. One error of the foundation check stands in a file not mine (above).

## Working copies

My directory `.runs/executor-15/` (screenshots, probe scripts, logs) and the stray files `.runs/executor-15-*` (edit scripts, test logs) in the worktree's `.runs/`, and `.playwright-cli/`, were removed before returning. The browser was closed and `npm run local:stop` was run. No worktree or clone was made.
