# Report — executor 10 (slice 10, the tile of a character in the shared pick cell)

**Status:** done

## Commits (on `task/mapy`, after base `503aa955`)

- `3279d49a` test: the cases of the tile, failing until the cell holds it; the line `decision:` of the main button re-quoted (D-274).
- `2597045f` feat: the tile look of the pick cell, its stylesheet, the kitchen-sink samples.

## Files changed

| File | Added / removed |
|---|---|
| `src/browser/view/controls/react-pick-cell.tsx` | +80 / −31 (props as a union, a second branch of drawing) |
| `src/browser/styles.css` | +105 / −0 |
| `src/browser/kitchen-sink/control-samples.tsx` | +45 / −1 |
| `src/browser/kitchen-sink/kitchen-sink.css` | +20 / −0 — **outside the slice's *Change*** (see Choices) |
| `tests/view/shared-controls.test.mjs` | +345 / −2 |

## Checks (command → exit code)

- `npm test -- tests/view/shared-controls.test.mjs` on the tests alone (commit 1): exit 1, 8 of 152 fail, each on an assertion (`.runs/task-cycles/mapy/reports/executor-10-red-run.txt`: missing class `pick-tile`, missing parts `pick-cell-mark`, `pick-cell-line`, `pick-cell-tile-text`, `pick-cell-mark-dot`, no `--pick-cell-fill` on the tile, a greyed tile with the frame in `selected`). My first run stopped on a duplicate helper and then on `null` parts (TypeError); I fixed the tests (a `partOf` helper that asserts the part stands) before the recorded red run. The 4 other new cases (click, touch target, plain cell unchanged, and the greyed click) pass on the base by design: they guard what must not change.
- `npm test -- tests/view/shared-controls.test.mjs` after the code: exit 0, 152 of 152. One of my cases first failed on my own expectation (`"0"` against jsdom's `"0px"`); corrected, rerun exit 0 (both runs in `.runs/executor-10` were removed; the failing one is described here).
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0. `npm test -- tests/invariants/test_browser_view_focus_outline.py`: exit 0.
- Also run (the code I touched is used by the rule panel and the gear pick): `tests/invariants/test_application_build_kitchen_sink.py`, `tests/invariants/test_cross_part_imports.py`, `tests/view/character-gear-pick.test.mjs`, `tests/view/rule-window.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/view/gear-rule-panel.test.mjs`: all exit 0.
- `npm run typecheck`: exit 0. `node scripts/kitchen-sink.mjs --build-only` (compiles the page with its own tsconfig): exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the five changed files: exit 0. `node node_modules/eslint/bin/eslint.js` on the three TS/JS files: exit 0. `node tests/quality/eslint-size-rules.mjs`: 0 files or functions over a threshold (`control-samples.tsx` 701 → 735 lines of code, under 800).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 185 errors; **none names `tests/view/shared-controls.test.mjs`** (the base gave 186, one of them `shared-controls.test.mjs:134`, now re-quoted). The 185 others are those of the other test files, which later slices re-quote; not mine.
- Not run: `npm test` with no argument (held back), the foundation step's full gate.
- No check ran longer than 15 minutes (each `npm test -- <file>` took about 20 s).

## The own-work check

Requirement most likely not met: "its touch target holds the minimum in the phone layout … the name breaks in its line and is never cut" (jsdom resolves the cascade, not the layout, so the tests prove declarations, not geometry).
Check: the built kitchen-sink page in a real browser (Chromium of the Playwright server, `http://127.0.0.1:<port>/` served by `python -I -m http.server` from `dist/kitchen-sink`), at 1280 × 900 and at 360 × 740, with a 60-letter name without a space put in the first tile.
Showed: at 360 px the tile is 340 × 57.3 px with `min-height` and `min-width` 48 px, the page 345 px wide in a 360 px window (no scroll to the side); with the long name the name broke over three lines (63 px high), the round mark stayed inside the frame and `scrollWidth` equalled `clientWidth` (nothing cut, nothing over the frame).

Measured against mockup M:113–120 (computed values in the browser, 1280 px): tile row, padding 8 px 12 px, gap 12 px, corners 8 px, picture field 40 px, mark 18 px with a 2 px ring, name weight 500 in `text-strong`, dot 9.24 px (the mockup's gradient `radial-gradient(accent 45%, transparent 50%)` on 14 px gives a dot of about 8.9 to 9.9 px), tile 57.3 px high (mockup: 40 + 2 × 8 + the frame). Standing background `highlight` (rgb 41,34,28) at rest, under the pointer and chosen; frame `control-border` (rgb 122,107,88), `selected` (251,244,234) when chosen; dot `accent` (232,168,56). Taking no pick: text, frame and ring in `text-disabled` (94,83,72), picture `filter: brightness(0.5)`, opacity 1 on the tile. Not measured against the mockup: the size of the line under the name (13 px `--font-size-detail`, my choice; the mockup's line is outside the range I was given) and the picture's corner radius (the screen's part, not the cell's).

## Walk

The slice alters no behaviour a user sees in the running game: no screen draws the tile before Slice 18, and the pick cells of the rule panel and the gear pick keep their classes, structure and rules (cases "a pick cell with no tile look keeps its own layout, padding and fill" and the unchanged older cases). The slice's *Goal* asks for the kitchen-sink page in a real browser in both layouts instead; it is above. Screenshots (`tiles-1280.png`, `tiles-1280-right.png`) were looked at by me and kept nowhere: the handoff names no place to show them to the human (D-418 puts them in a repository of screenshots, which the handoff does not authorize), so they went with my directory.
What I saw (1280 px): rest, hover (same background and frame), focus (the outline), chosen (frame `selected`, dot in `accent`), takes no pick (dimmed tile, darker picture, all texts grey). 360 px: only measured (above), not screenshot.

## Choices (with the way rejected and the cost if wrong)

- Props: `tile: { picture: ReactNode; line: ReactNode }` chooses the look, and the type is a union that forbids `icon`, `description` and `reason` beside `tile`. Rejected: a flag `look="tile"` with the parts as separate props (three props that mean nothing without each other). Cost if wrong: Slice 18 reshapes one prop.
- "Takes no pick" reuses `greyed` (and `aria-disabled`, no `disabled`), so the keyboard still reaches the tile as for the greyed cell. Rejected: a new prop `takesPick`. Cost if wrong: a rename in Slice 18.
- The modifier class is `pick-tile`, not `tile`, because `.button.tile` is the tile of a slot of the gear (square, aspect ratio 1).
- The background is given through `--pick-cell-fill: var(--highlight)` on the tile, so the pointer's rule and the rule of a greyed cell both give `highlight`; one added line in the sticky-hover block keeps it on a device that cannot hover.
- The dim line: `.pick-cell-line` and everything inside it (`*`) in `text-disabled` where greyed, so a span the screen colours (`danger` at zero resurrections) is dimmed too (Settlements, row 15); the ring of the mark also goes to `text-disabled` (not in the task's words; the ring is `control-border` on a tile that takes a pick and "something clicked" would be false on a dimmed one). A chosen tile that takes no pick keeps a solid frame in `text-disabled` (defensive; the card never leaves one chosen).
- Corners: `--radius-character-card` (8 px, the corners of the card of a character) rather than `--radius-block` (a hint) or a new token; the slice's *Change* has no `tokens.css`. If the human wants the value named for the tile, it is one token in `tokens.css` with the source `mapy.html` line 114.
- The dot is an element (`pick-cell-mark-dot`, 66 % of the ring's inside, `accent`) and not the mockup's gradient, so a test can see it; the 66 % is geometry and has no test.
- Kitchen-sink picture: the page takes no sprite (D-273, `copySpriteFiles` is the application's alone), so the sample picture is a field in `text-label` of the tile's picture size; the darkening shows on it. Its two rules (`.sample-tile-place`, `.sample-character-picture`) stand in `src/browser/kitchen-sink/kitchen-sink.css`, as `src/browser/AGENTS.md` asks for a class of a sample; the slice's *Change* names no such file — small mismatch, adapted.
- Quotations (`decision:` lines): D-329 (first sentence of the card, and the sentence of the pick), D-499 (the dot), D-505 (the dimmed tile), D-40 (first sentence, `highlight` and `control-border`), D-396 (touch target; fit to the width). D-504 and D-274 apart from the re-quoted line at the main button are not quoted: nothing in this slice holds them. The old D-274 quotation at the case "a main button outside a form" now quotes the sentence of the page of a map; I changed that case's text from „Wejdź” to „Wejdź jako Ala →” to match it (the class asserted is unchanged).
- No invariant's test changed.

## Reach beyond the dispatch

- `guidelines/styleguide-browser-view.md:304` onward and the ranges `291-300`, `490-520`, `758-800`, `1174-1194` named in the *Read* did not match their headings in the worktree (e.g. `291-300` is the text of the contrast rule): I found the passages by heading: "States of shared controls" at 304, the pick cell at 511-539, "The kitchen-sink page" at 780-816, "A name typed by the player breaks in its row" at 1211-1230. Also read: "The screen Mapy" (`1402-1478`, the passages on the tile) — the plan's *Read* did not name it, but the tile's roles stand there (Slice 1 wrote it).
- Plan rows 35, 36, 38 read at `.runs/task-cycles/mapy/plan.md:64-67` (the table) and D-274 whole (`foundations/decisions.md:5544-5570`), D-329 (`11578-11601`), D-504 and D-505 (`11805-11833`), D-395, D-396 by search of their heading, `foundations/decisions.md` check script `foundation_check.py:60-110, 940-1000` to see what a "binding sentence" is.
- Tokens read by search in `src/browser/tokens.css`: `--character-tile-*`, `--character-mark-*`, `--radius-*`, `--space-*`, `--pick-*`.

## Other places that state what changed

Searched: `pick cell`, `komórka wyboru`, `ReactPickCell` (any whitespace) in every tracked file but `.the-way`, tests and the decisions log. Found and changed, in the files of my *Change*: the comment of the CONTROLS list in `src/browser/kitchen-sink/control-samples.tsx` (now names the tile look). Named, outside my *Change*, not changed:

- `guidelines/styleguide-browser-view.md:780-816` ("The kitchen-sink page"): lists the pick cell "także z opisem pod nazwą" and does not name the tile of a character among the samples; the page now shows it in each state (the passage at 511-539 states the tile look already).
- `guidelines/coding-browser-module.md:358` (example "Kontrolki i ich aktualizacja"): lists `ReactPickCell` without the tile look; Slice 24 writes this example.
- `foundations/decisions.md:5231` (D-44, "cell of a pick") and `src/browser/character-screen.css:594`, `src/browser/view/character-gear.tsx:31`: mention the pick cell of the rule panel and the gear only; still true.

## Unread material

- `.runs/task-cycles/mapy/task.md:246-246` (read), the rest of the task not read (not named).
- `guidelines/styleguide-browser-view.md`: I did not read the whole file, only the passages above; the ranges of the *Read* were stale (see Reach).
- `tests/view/shared-controls.test.mjs:1560-1580`, `1750-1770`: read; the file was not read whole (4000+ lines), only the head, the ranges named, the helpers I used and the neighbouring cases of the tile of a slot (`3960-4075`).
- `guidelines/testing.md`: read whole (the trust-boundary table is very long and I read it only as far as it bears on the part).
- Mockup M: only lines 113–120. `ustalenia_makiet_interfejsu_loop2.md` and the sample pictures: not read (the *Read* does not name them).
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`: read whole.

## Searches not found or unclear

- The *Read* ranges of `guidelines/styleguide-browser-view.md` (291-300, 490-520, 758-800, 1174-1194) are stale: they land in other rules. Found by heading (see Reach).
- The decision "the tile of a character in the card stands on `highlight` with a frame in `control-border` … under the pointer the same" stands in D-40 only in its first sentence ("always, this thing set apart on its card"), its Rationale and its *Verification* lists; no binding sentence names the tile of a character. I quoted the first sentence. The handoff said the D-40 sentences are unchanged.
- No place for the screenshots of a slice that shows nothing to the human: the handoff names none, so none was kept.
- The Playwright server saved screenshots by a relative path in the main checkout (`.runs/executor-10 of the main checkout`, `the main checkout of the repository`) instead of the worktree; I moved them into my directory and removed the originals and my four logs from `.playwright-mcp of the main checkout` (the other files there are not mine and stay).

## Problems seen

- The base's foundation check reports 186 errors on other test files (quotations of D-217, D-243, D-244, D-287, D-440, D-441 …): not mine; the later slices re-quote them.
- `src/browser/kitchen-sink/kitchen-sink.css` carries px widths (`width: 340px`) as the rest of that file does; D-43 leaves layout dimensions out and the token-values invariant passes.

## Working copies

- `.runs/executor-10` (logs, two screenshots, a line counter): removed before return.
- `dist/kitchen-sink`: the output of `npm run kitchen-sink --build-only` (ignored by git, the directory stood there already); left.
- The local web server (`python -I -m http.server`, port 51377) stopped; the Playwright browser closed.
