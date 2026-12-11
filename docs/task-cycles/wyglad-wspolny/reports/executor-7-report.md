# Report — executor of slice 7

**Status:** done with concerns

Siedziba and Wiedza stand in the new look and the walk passed in both layouts. The concerns are four places outside the slice's *Change* that now lag behind it (see "Left for the orchestrator").

## Commit and files

`1c89aaaeb58b84185df0722e889d0aac9c88a858` — feat: :art: draw the sections of Siedziba and Wiedza as cards with the shared section and group headings, and their titles in the title size (on a81d4fe8).

| File | Added | Removed |
|---|---|---|
| `src/browser/styles.css` | 80 | 3 |
| `src/browser/tokens.css` | 8 | 0 |
| `src/browser/headquarters.css` | 18 | 20 |
| `src/browser/knowledge-screen.css` | 14 | 12 |
| `src/browser/view/headquarters.tsx` | 11 | 11 |
| `src/browser/view/knowledge-screen.tsx` | 22 | 12 |
| `src/browser/view/knowledge-lines.ts` | 6 | 11 |
| `tests/view/headquarters-screen.test.mjs` | 57 | 6 |
| `tests/view/knowledge-screen.test.mjs` | 100 | 0 |
| `tests/view/knowledge-lines.test.mjs` | 7 | 9 |

Adaptation of the plan (small mismatch): `knowledge-lines.ts` and `knowledge-lines.test.mjs` stand outside the slice's *Change*. The count „· 18” takes another colour than the group's name, so `knownGroups` gives `name` and the things, and the screen writes the count. No trust boundary file was touched.

What later slices build on, all in `src/browser/styles.css`: `.card`, `.card-stack` (sets the gap alone; the place sets `display`), `.dense-place` (on the box of the cards or on a box above it: 16/16 px, phone 12/10 px), `.section-heading`, `.group-heading`, `.group-heading-count`. A section already in a block on `panel` takes `.section-heading` alone.

## Changed tests

- `headquarters-screen.test.mjs`: three quotations of D-44 and one of D-42 moved to the entries' present words; one new case. The case of the picture band got a new name and comment ("over the title and the cards", no longer "over the panel"); its assertions are unchanged.
- `knowledge-screen.test.mjs`: two new cases.
- `knowledge-lines.test.mjs`: expects `name: "Czynności"` where it expected `heading: "Czynności · 2"`, by the requirement that the count stands in its own colour. The full heading text is asserted on the screen.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/headquarters-screen.test.mjs` before the code | 1 | 1 of 38, the new case, at the title size |
| `npm test -- tests/view/knowledge-screen.test.mjs` before the code | 1 | 2 of 12, the new cases |
| same, with the assertion of `nowrap` before its rule | 1 | 1 of 12, `expected "nowrap", got null` |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | 38 of 38 |
| `npm test -- tests/view/knowledge-screen.test.mjs` | 0 | 12 of 12 |
| `npm test -- tests/view/knowledge-lines.test.mjs` | 0 | |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | beyond the plan's list |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 | beyond the plan's list |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 | beyond the plan's list |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | beyond the plan's list |
| `node --test --test-concurrency=2 --test-reporter=spec <files>` | 0 | 925 of 925; the `tests/view/*.test.mjs` that name the game's stylesheets, Siedziba, Wiedza or `screen-area` (36 files) |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed files | 1, then 0 | three test files reformatted with `--write` |
| `node node_modules/eslint/bin/eslint.js` on the changed TS and test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 12 errors (15 on the base); none in a file of this slice |

The 12 broken quotations left for later slices: `account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `maps-screen.test.mjs:1272` (D-274), `:1348`, `:1567` (D-274), `program-list.test.mjs:109`, `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406`; D-44 where no other entry is named.

Not run: `npm ci` (`node_modules` is present); the full gate (forbidden by the handoff). No check ran longer than 15 minutes.

## Own-work check

The requirement most likely not met: the sizes of the cards in the phone layout and in the dense place, which no test reaches (jsdom leaves `@media` out) and, for the dense place, no screen uses yet. Checked in the built game by computed styles: a screen's card 20 px / gap 16 px at 1280 and 14 / 12 at 360; with `dense-place` set by hand, on the box of the cards and on its parent alike, 16 / 16 at 1280 and 12 / 10 at 360. It holds.

Not protected by a test: the phone values, the values of `.dense-place`, and `variant="dense"` (14 px) on the folds of Wiedza, which Slice 8 replaces with the collapser.

## Walk

Windows 11, Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:62764`; computer 1280 × 720 px, phone 360 × 740 px with touch. State: an account at `example.test`, a state made from a copy of `compose-state.mjs` (two characters, chest, a report line, items, a creature, two more trees), then a new game's state.

| Case | By what | Verdict |
|---|---|---|
| Siedziba, computer: title 24 px; „Drużyna” and „Skrzynka” cards on `panel`, 1 px `divider`, radius 4, padding 20, gap 16; headings 18 px `text-strong` with a 4 px amber belt; no block round them | browser, computed styles and screenshot | passed |
| Siedziba, report row „Bez ciebie …” with „Zamknij” stands over the cards, apart by the gap | browser | passed |
| Siedziba, phone: padding 14, gap 12, two tiles a row, no sideways scroll, no control under 48 px | browser, measurement and screenshot | passed |
| Siedziba, phone, new player: empty team with the open „+ postać”, „Skrzynka 0/60” | browser, screenshot | passed |
| Wiedza, computer: title 24 px; both areas cards, gap 16, padding 20; headings with belt; counters `text-secondary`; group headings 15 px `text-strong` with counts `text-secondary`, no belt; „od poziomu {n}” 15 px `text-strong`; folds with 14 px sides | browser, computed styles and screenshot | passed |
| Wiedza, phone: areas one under the other, gap 12, padding 14; nothing wider than its box, nothing outside the window, no control under 48 px | browser, measurement and screenshot | fell wrong once, corrected: „od poziomu / 2” split the number from its words; `.knowledge-branch-tier` has `white-space: nowrap`, held by an assertion; rechecked |
| Side observation | | the space above „Autorzy grafiki” on Siedziba grew from 16 to 32 px (below) |

What I did not check: Firefox and Edge; a real phone; the dense place on a screen that uses it (none yet); a screen other than these two (the new classes stand on no element of another).

The console held no error but the two 401 answers to the account request before sign-in; the files are `.runs/checks/wyglad-slice7-console.txt` and `wyglad-slice7-console-files.txt`. No screenshot was pushed to the screenshots repository, as in slice 4: later slices change these screens and the plan ends with a walk of every screen. I inspected the screenshots and removed them.

## Left for the orchestrator

1. **Space above „Autorzy grafiki”** on Siedziba: 32 px, since the flex gap (16) no longer collapses with the `margin-top` of `.headquarters details` in `src/browser/credits.css:13-14`, outside my *Change*. Slice 15 draws that row anew.
2. `src/browser/view/camp.tsx:2` still says the band lies "over the screen's panel".
3. `foundations/decisions.md`, *Verification* of D-272 (about line 5402, "the band over the screen's panel and its heading") and of D-389 (about line 11654, "the band over the panel of Siedziba"): Siedziba has no panel any more, only its title and cards.
4. D-421 (`foundations/decisions.md:4916-4930`) and the styleguide's rule "A stylesheet of its own for each screen and each shared part" (`guidelines/styleguide-browser-view.md:578-595`) list what `styles.css` holds; neither names the card and the headings, and D-421's "which today are" leaves them out. The plan places the classes there.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `.headquarters` is no `.screen-area` any more: the sections are the cards, with no block round them (styleguide rule "Section headings, group headings and cards") | keep the block and put cards inside it | one class |
| `.dense-place` sets `--dense-card-padding` and `--dense-card-gap`, read with a fallback by `.card` and `.card-stack` | a descendant selector for each rule and place | a rewrite of four rules |
| New tokens only for lengths off the spacing scale (20, 14, 10, radius 4, belt 4); 16 and 12 read `--space-l` and `--space-m` | a token for each of the eight sizes | renames in one file |
| Between the belt and the heading's text, and under a heading, `--space-s`; no passage gives the length | a new token from a mockup I do not have | one declaration |
| The report row stays outside the cards, on `page`: it is no section | a card of its own | one class |
| The counter of an area stays at the right end of the heading's row, as before ("the layout is not rebuilt") | move it next to the heading | one declaration |
| The fold of a tree takes `variant="dense"` for the 14 px sides | a rule of Wiedza's stylesheet | gone with Slice 8's collapser |
| `.card > :last-child` has no bottom margin | zero the margins of each last part | one rule |

## Other places that state what changed

Searched, line breaks included: "screen's panel", "panel of Siedziba / of the screen", "over the panel", "Siedziba holds/has/is", "names of the sections/areas", a section or heading in `text-label` (both orders), "block of Siedziba", `headquarters` or Siedziba near `screen-area`, "heading of Siedziba/Wiedza", `font-size-heading`, `knownGroups`.

Changed, inside my *Change*: the comments of `styles.css` (head, `.screen`), `headquarters.css` (head of the picture band, the card of a character, the touch block), `knowledge-screen.css`, `headquarters.tsx`, `knowledge-screen.tsx`; the case of the picture band in `headquarters-screen.test.mjs`; the doc comment of `KnownGroup` in `knowledge-lines.ts` (outside my *Change*, with the field).

Named only, outside my *Change*: items 2 to 4 of "Left for the orchestrator". Left as they are: `character-screen.css` (headings of Postać in `text-label`, Slice 8's), `maps-screen.css:73,384` and `run-screen.css:431` (later screens), `accounts-screen.css:11` (names the colour of Siedziba's title, still true), the *Rationale* of D-389.

## Reaches beyond the dispatch

- `reports/executor-4-report.md`, the first 150 lines: a file of the record directory the handoff does not open to me. I read it to learn what slice 4 left; I should not have.
- `plan.md`, the lines a search for „Siedzib”, „Wiedz”, „nagłów”, „kart” printed (parts of other slices' sections).
- The styleguide's rules "Section headings, group headings and cards" (1197-1243), "Every value with its source" (597-681), needed for the cards and for the new tokens, and "The picture band of Siedziba" (2533-2551), next to a dispatched range.
- D-40, D-42, D-44 for the words of quotations; D-272 and D-389 for item 3.
- `knowledge-lines.ts` and its tests, `react-button.tsx`, `react-hint.tsx` (it finds a hint's area by `.screen-area`; Siedziba draws no hint), `headquarters-entry.ts`, `credits.css`, `game-stylesheets.mjs`, `compose-state.mjs`.

## Working copies

`.runs/executor-7/` (edit scripts, logs, screenshots, a copy of `compose-state.mjs`) and `.playwright-cli/` of the worktree: removed. The local game was stopped with `npm run local:stop` and the browser closed.

**Unread material:** none.

**Searches not found or unclear:**

- The mockups `makiety_interfejsu/` are not among the files git tracks, so the sources of the new tokens are the files and lines the task names, not a reading of the mockups.
- No passage gives the distance between the belt and the text of a section heading.
