done with concerns

# Executor report, slice 14 — Postać: the tab „Wyposażenie” in two columns

Worktree: `the task's worktree`, branch `task/siedziba-i-postac`, base `fa67081d`. `.the-way` at `c81d2fa3`, checked.

## Commits

- `24e31a94` test: the cases of the layout, of the wear lines, of the pick block and of the tile variant, and the D-461 / D-467 quotations and the heading-free expectations. Test files only.
- `258c8353` feat: the layout in `character-gear.tsx`, `character-screen.css`, `tokens.css`.

Tree clean at return. Nothing under `.runs/` committed.

## Files changed (added / removed lines)

- `tests/view/character-gear.test.mjs` +153 / −28
- `tests/view/character-gear-pick.test.mjs` +4 / −4 (D-461 quotation only)
- `tests/view/character-gear-pieces.test.mjs` +6 / −4 (D-461 and D-467 quotations; wear text read from the words element)
- `tests/view/wearable-words.test.mjs` +9 / −4 — **outside the *Change* list, see Reach**
- `src/browser/view/character-gear.tsx` +47 / −26
- `src/browser/character-screen.css` +92 / −14
- `src/browser/tokens.css` +2 / −0 (`--gear-wear-icon-size: 18px`, `--gear-wear-padding-block: 5px`, sources `postac.html` lines 75–77)

## Checks (command, exit code)

Run after the final edits, in the worktree:

- `npm test -- tests/view/character-gear.test.mjs` → 0
- `npm test -- tests/view/character-gear-pick.test.mjs` → 0
- `npm test -- tests/view/character-gear-pieces.test.mjs` → 0
- `npm test -- tests/view/judging-cache-gear.test.mjs` → 0
- `npm test -- tests/view/character-screen.test.mjs` → 0
- `npm test -- tests/view/wearable-words.test.mjs` → 0 (not in *Checks*; run because I changed it)
- `npm test -- tests/invariants/test_browser_view_token_values.py` → 0
- `npm test -- tests/invariants/test_design_token_sources.py` → 0
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `node node_modules/prettier/bin/prettier.cjs --check` on the changed files → 0
- `node node_modules/eslint/bin/eslint.js` on the changed TS/JS test and view files → 0
- `python -B .the-way/elements/common/foundation_check.py` → 1: 6 errors, all in `tests/view/character-parts.test.mjs` (lines 114, 143, 169, 206, 230, 256), a file I did not touch. No report about the test files of *Change*.
- `npm ci`: not needed, `node_modules` was present.
- The full gate (`npm test` with no file): not run, per the cycle's rule.

## Failing tests on the slice's base (`fa67081d`)

Run of `tests/view/character-gear.test.mjs` on the base, 5 failing:

- "a counted item on „Plecy” gives no line of wear under the tiles, and beside a club in the main hand the club keeps the one line" — expected `["H3","DIV"]`, got `["DIV"]`: the heading of the tab is gone (D-287).
- "the club in the main hand gives „Tłuk — 14/20 ciosów, 12 obrażeń” in a line right under the tiles, …" — expected `["H3","DIV","P"]`.
- "a character with no weapon in its main hand and no piece in another slot has no line of wear…" — expected `["H3","DIV"]`.
- "a character in an earning loop has the tiles of the gear set for its next map run, under the heading …" — expected `["H3","P","DIV"]`.
- "the tiles of the character of a manual map run, going, paused or ended, …" — expected `["H3","P","DIV","P"]`.

Failing with the new cases before the code (first run after writing them): the two-column structure, the pick block's background, and the wear line's icon, slot name and divider. The tile-variant case failed on the base too (`Głowa` tile not `slot`).

On the final state all of these pass.

## Own-work check (WAY-164)

Requirement: the tab stands in two columns — figure with tiles in a column 360 px wide, 32 px beside it the rest; phone: one column, 8 px between parts, figure and tiles first; tiles 64 × 64; the sentence how to choose in `text-secondary`; the wear lines with an 18 px icon, slot name at 88 px column, words in `text`, divider lines.

Check: browser measurement (below) plus `character-gear.test.mjs` cases. What it showed: desktop columns `360px 856px`, column gap 32 px, figure box 128 × 136 centred in the body (body 272 px wide, at most 340), tiles 64 × 64 after the variant fix. Phone: body at top 514, side below at 802, `scrollWidth` 360, tiles 64 × 64.

## Walk (`walkthrough.md`, `loop2-play` skill)

Walk performed with `playwright-cli` 0.1.22 against `npm run local` (Chromium). A fresh account and character `Ala`, both layouts.

1. Desktop 1280 × 720, character with no gear: two columns (360 px and 856 px), tiles 64 px, sentence „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” at the top of the second column, figure centred in the first. **Pass** (own inspection of a screenshot; not shown to the human).
2. Desktop, click on „Ręka główna”: pick block on `highlight` in the second column below the sentence, heading „Ręka główna: nic”, empty sentence „W skrzynce nie ma nic, co tu pasuje.”, chosen tile framed. **Pass.**
3. Phone 360 × 740, touch: one column, body first, side below, no horizontal overflow, tiles 64 px. **Pass.**
4. Phone, tap on „Ręka główna”: pick below the tiles at the left edge of the page. **Pass.**
5. Phone, character on an unfinished manual map run „Skraj lasu”: sentence „Przejście na mapie Skraj lasu jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.” at the top, all nine tiles disabled, no „Kliknij” sentence, tap opens no pick. **Pass.**

Found by the walk and corrected:

- The tiles were 73 px, not 64 px: `character-gear.tsx` did not pass `variant="slot"` to the tile button. Corrected in `258c8353`; test `every tile of a slot of the gear is the variant slot…` in `24e31a94`.
- In the phone layout the grid kept `360px 0px`: the phone override came before the base rule in `character-screen.css`, so the base won. Corrected by moving the override after the base rule. jsdom does not resolve media queries, so no unit case guards this; the browser measurement does.

Not walked (left unchecked, reason given):

- The wear line with icon, slot name and words in the running product, and the open pick of a hand holding a club, in both layouts: no club or piece is reachable on a new character without a map run. The structure, icon and colour are checked by the cases of `character-gear.test.mjs`.
- A character in an earning loop: not reached in this walk; the sentence and the tiles of the next map run are checked by `character-gear.test.mjs` only.

Side observation: the body is 272 px wide, not 340, because its width is set by its content (64 + 128 + 64 + gaps). The spec says "at most 340 px", so this is within it.

## Choices (with the way rejected)

- The second column is a new element `div.character-gear-side` holding the sentence, the lines and the pick. Rejected: keeping the children flat, since the sentence needs a home in the second column and a flat list would put it between the figure and the lines in phone order.
- The sentence „Kliknij miejsce…” is shown only while the tiles can be chosen. Rejected: always showing it as the mockup does, because on a locked tab it names an act the player cannot do.
- The gap inside a wear line is `--space-s` (8 px). Rejected: 10 px as the mockup draws it, since 10 px is off the spacing scale.
- The wear line's slot-name column is 88 px wide, as a layout minimum (exempt in D-43). The 360 px column and the 64 px grid tracks are literals for the same reason; the tile size is `var(--slot-tile-size)`.
- Pick block: `background-color: var(--highlight)`, `padding: var(--space-m)`, `border-radius: var(--radius-control)`. The padding is a shorthand, which jsdom does not resolve, so the padding is not asserted in a unit case; the browser measurement is the guard.
- Two new tokens with sources in `postac.html` lines 75–77.

## Reach beyond the handoff

- `tests/view/wearable-words.test.mjs`, outside the *Change* list: the children check now expects `character-gear-explain`, the lines and the pick inside `.character-gear-side`; the wear text read from `.character-gear-wear-words`. Forced by the new structure (To do 10).
- The reads listed under **Unread material** were done selectively. I read `guidelines/testing.md` whole, read the decisions D-40, D-44, D-461, D-462, D-467 whole, and read `tokens.css` whole.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 793–982 and 1619–1857: only grepped. The grep found that the styleguide already states the two columns (around lines 1685 and 858), so no change is needed there.
- `foundations/invariants.md` 478–516 (`browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`) and 1478–1486 (`judging-cache-reading`): not read; the tests of those invariants pass.
- `foundations/decisions.md`: D-445 read only as far as the preview; D-471 read to its verification, not its end; D-39, D-42 partly; D-184, D-199, D-201, D-246, D-274, D-276, D-27, D-217, D-272, D-280, D-282, D-330, D-389, D-447, D-475, D-499, D-474 not read. The rows of the *Settlements* of slice 14 were not needed for the change.
- `src/browser/view/gear-lines.ts`: not read; used only through its exports `mainHandWords` and `pieceWords`.
- `tests/view/character-gear-pick.test.mjs` 1–60, 110–280, 475–590 and the pieces file 265–300: not read beyond the D-461 quotation lines I changed.
- `.claude/skills/loop2-play/SKILL.md` lines 141–616: not read (the screenshot-to-human section and the console and chronicle section). No screenshot was shown to the human, so none was kept.

## Searches not found or unclear

- The walk's "earning loop" state: the way to start one from the map screen was not found in the skill's first 140 lines; not performed.
- The foundation check's six errors in `tests/view/character-parts.test.mjs` (`decision:` format and quotations of D-217): the file is not in *Change* and I did not change it; I did not verify on the base that they are older than my commits, though the file is untouched by my diff.

## Other places that state what changed

- `src/browser/character-screen.css` and `src/browser/view/character-gear.tsx`: the comments that said „right under the tiles” are changed (the *Added at the foundation step* item).
- `tests/view/character-gear.test.mjs` line 717 message and the titles of `character-gear.test.mjs` line 539 („a line of wear under the tiles stands in text”), `character-gear-pieces.test.mjs` lines 272 and 274 („under the tiles”), and `wearable-words.test.mjs` lines 169 and 215: they still say „under the tiles”; the layout now puts them beside the tiles in the computer layout. I left the titles of the files outside *Change* and named them here.
- `guidelines/styleguide-browser-view.md`: already states the two columns (see Unread material); nothing changed there.
- The tab's counter and the sentences at the top of the tab were not changed.

## Defects left uncorrected

- `tests/view/character-parts.test.mjs` lines 114, 143, 169, 206, 230, 256 — the six foundation-check errors above, in a file outside this slice.

## Working copies

- `.runs/executor-14/` (check logs, two walk screenshots, build log): removed before return. The screenshots were for my own inspection only; none was shown to the human.
- `.playwright-cli/` in the worktree (Playwright session files): removed.
- The local game (`npm run local`) was stopped (`npm run local:stop`), and the browser session was closed.
