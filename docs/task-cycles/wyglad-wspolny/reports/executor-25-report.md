# Report of the executor of slice 25

**Status:** done

## Commits (base 027d4f5b)

- `f5f62359` fix: wrap the sentence of the row „Potem” in the phone layout (`src/browser/run-screen.css`, `tests/view/run-screen.test.mjs`)
- `f33d8fb1` fix: let the sample of the two stacked hints take the height of its stack (`src/browser/kitchen-sink/kitchen-sink.css`)

## Files changed

| File | Added / removed |
|---|---|
| `src/browser/run-screen.css` | +5 / -1 |
| `src/browser/kitchen-sink/kitchen-sink.css` | +21 / -0 |
| `tests/view/run-screen.test.mjs` | +53 / -0 |

## What was made

- **(A)** In the phone block of `run-screen.css` the selector of the `white-space: normal` rule is now `.now-row .now-text, .next-row .now-text`; no other rule of the rows changed. The comment of the block says why „Potem” wraps too.
- **(B)** `.hint-sample` is a grid; its stack (`.hint-place`, which `styles.css` gives height 0) and its line of text (`.hint-sample-under`) lie in one cell, the stack with `height: auto`. The box is as high as the taller of the two, whatever the number of hints and however their text breaks, and the frames still lie over the line of text as before. No px value and no colour was written (nothing for the token-values invariant to read).

## Checks (command, exit code)

| Check | Result |
|---|---|
| `npm test -- tests/view/run-screen.test.mjs`, case written first, before the CSS | exit 1: `expected ["normal"], got []` at the assertion, 24 pass and 1 fail |
| the same after the CSS | exit 0, 25 pass |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | exit 0 (3 tests) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0 (4 tests) |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | exit 0 (3 tests) |
| `node node_modules/prettier/bin/prettier.cjs --check` on the three files | first run exit 1 (my test file); `--write`, then exit 0 |
| `node node_modules/eslint/bin/eslint.js tests/view/run-screen.test.mjs` | exit 0 (ESLint reads no CSS) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors` |

Not run: the full gate (`npm test` with no file), by the handoff's limit; `npm ci` (`node_modules` was present).

## Test

`in the phone layout the sentence of Potem with no winning rule wraps, as that of Teraz does` in `tests/view/run-screen.test.mjs`, with its helper `phoneDeclared` (reads the blocks of `(width < 1280px)` of the sheet, as jsdom applies none). Break it catches: the phone rule for `.next-row .now-text` gone or its selector dropped (the sentence is cut with an ellipsis again), which is a bug against D-396 ("no text over the border of its frame"). It also asserts, as a precondition, that „Teraz” wraps. The `decision:` line quotes D-396's first sentence of its second paragraph, word for word. The test reads a declared value, not a rendered layout; the rendering is the walk's.

## Own-work check (WAY-164)

Requirement most likely not met: the sentence of „Potem” is read whole at 360 px with touch, and the row does not grow beyond the area. Check: the walk below, `getComputedStyle` and box measures on the real page. It showed: `white-space: normal`, the text 42 px high (two lines of 21 px), `scrollWidth` equal to `clientWidth`, the row 48 px.

## Walk (the change alters what a screen shows)

Where: Chromium via Playwright CLI 0.1.22 on Windows 11, `npm run local` over HTTPS (`https://127.0.0.1:57855`), phone configuration `.playwright/cli.phone.config.json` (360 × 740, touch); kitchen-sink page built with `node scripts/kitchen-sink.mjs --build-only` and served from `dist/kitchen-sink/` on `127.0.0.1:8765` by a one-off static server, at 1280 × 720 (and once at 360 for the sample).

| Case | By what | Verdict |
|---|---|---|
| Screen of a map run at 360 px with touch (account made through the card, character „Ala”, map „Skraj lasu”, no rule wins): the sentence in „Potem” (`span.now-text.warning`, „żadna reguła nie pasuje — postać stanie …”) is whole, not cut | the page: `getComputedStyle`, `scrollWidth` against `clientWidth`, box heights; a screenshot read with the tool | right: `white-space: normal`, two lines, 42 px in a 48 px row, nothing cut |
| The same screen at 360: nothing scrolls to the side | `phone-measure` of `loop2-play` (a shortened copy in `reports/executor-25-probes/`) | `scrollsToTheSide` false, `outsideTheWindow` empty; `contentWiderThanItsBox` lists `div.world-area` 330 > 318 (the scene's picture, named by the skill as expected), `div.scene-sheet` 256 > 64 and `button "Zwiń grupę"` 43 > 38 (see the side observations) |
| Kitchen-sink page at 1280 px: the sample „Dwie podpowiedzi w jednym stosie” ends below its second hint, nothing over the caption | `getBoundingClientRect` of box, stack, last hint and caption; a screenshot of the group read with the tool | right: box 8389.2–8559.2, stack to 8546.2, caption from 8559.2 (the box ends 13 px under the stack); the other three samples unchanged at 146 px |
| The same sample at 360 px (the page is for 1280 px; extra) | the same measure | the box still ends 13 px under its stack, whatever the width |
| Side observation | — | see below |

**What I did not check:** the real phone (Chrome on Android); Firefox and Edge; the other states of the rows („Czeka”, a fight, a death) at 360 beyond the one run showed; the kitchen-sink page at widths under 1280 beyond the sample's box.

**Side observations (outside the task, not corrected):**
- At 360 px on the screen of a map run `button "Zwiń grupę"` has content 43 > box 38 in `phone-measure` (a collapser in the program), and `div.scene-sheet` content 256 > box 64; neither is touched by this slice. The collapser reading may be the sign the styleguide says is not a verdict; I did not look at it with a screenshot.
- On the kitchen-sink page at 1280 the paragraph of reasons of the hint group (`.hint-reasons`) is as narrow as one hint sample (a column of text beside the samples) while `flex-basis: 100%` is declared for it; it stands in the wrapped flex row under the first sample only. Not part of the task.
- On the kitchen-sink page the line „Tekst pod ramką…” of each sample lies wholly under the frame (the frame is 72 px high, the line 42 px), so it is never seen; this was so before the change (frame 72 px over a line 42 px) and I kept it.

## Working copies

- `.runs/executor-25/` (static server script, probe scripts, two screenshots, logs) stood in the worktree and was removed; `.playwright-cli/` was removed; the browser was closed with `playwright-cli close`; `npm run local:stop` ended the local start (1 stopped); the static server on port 8765 had already ended when the command that started it ended (checked: no answer on the port).
- Kept in `reports/executor-25-probes/`: `enter.js` (the way into the map run), `measure-hints.js` (the boxes of the hint samples), `phone-measure.js` (the shortened measurement).
- `dist/` of the worktree holds a build, as the gate builds it; ignored by git.
- No screenshot was shown to the human and none was pushed (the slice's section asks only for the walk).

## Other places that state what changed

Searched (any whitespace between words, over the files git lists, `.the-way` left out) for „Potem” near wrap/ellipsis words in each of the two languages, and for `hint-place` in guidelines and foundation. Found: nothing that states the old behaviour; the styleguide rule "Nothing scrolls to the side…" and the comment of the rows already say that „Teraz” wraps in the phone layout and nothing of „Potem”; the comment of the block of `run-screen.css` is the one place that now says „Potem” wraps too. None changed outside my *Change*.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`, which `SKILL.md` section 3 names for a change that alters a screen; `.claude/skills/loop2-play/SKILL.md` was in the handoff.
- `a note in the author's private notes` (global instruction, before the commit).
- Read of `src/browser/view/controls/react-hint.tsx` and `src/browser/view/now-rows.tsx`, `src/browser/styles.css:1555-1618` and `:262-302`, `src/browser/kitchen-sink/hint-samples.tsx`, `tests/view/run-screen.test.mjs:1-330, 715-770, 770-948` and `tests/view/shared-controls.test.mjs`, `condition-window.test.mjs` for the helpers that read `@media` blocks (the same pattern as `phoneValues`), to write the case and see how the hint stack lays out; none a gap of the selection but needed to understand the fault.

## Unread material

- `guidelines/testing.md` was read whole (the page cap needed a second read). `guidelines/styleguide-browser-view.md` was read only at lines 683-724 and 800-825, as the handoff gives. `.claude/skills/loop2-play/SKILL.md` was read whole. Nothing else unread.

## Searches not found or unclear

none

## Choices

- **Grid for the sample (B)** instead of a fixed `min-height` on `.hint-sample`: a fixed height would be right for one width and one text only (the hints grow as the sample narrows). Cost if wrong: the sample's cell holds two overlapping items, so a later change that gives the line of text more height than the stack changes the box; a one-rule change.
- **One selector list (A)** and no new rule, so the phone block has one rule for the text of both rows. Cost if wrong: none.
- **Two commits**, one per fault.

## Concerns

none
