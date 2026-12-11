# Report — executor of slice 8

**Status:** done with concerns

The concern is the first item of **Problems**: at a window 1280 px wide the outer gear tiles reach 7.8 px into the padding of the new card. Nothing crosses a frame and the page does not scroll.

## Files and commit

Commit `129e4c5b` on `task/wyglad-wspolny`, base `1c89aaae`: „feat: :art: draw the sections of Postać as cards with the shared section and group headings, and the name of the character in the title size”.

| File | + | − |
|---|---|---|
| `src/browser/character-screen.css` | 37 | 42 |
| `src/browser/view/character-gear.tsx` | 4 | 4 |
| `src/browser/view/character-screen.tsx` | 80 | 77 |
| `src/browser/view/character-trees.tsx` | 6 | 4 |
| `tests/view/character-screen.test.mjs` | 120 | 24 |
| `tests/view/character-gear.test.mjs` (outside my *Change*) | 6 | 1 |
| `tests/view/wearable-words.test.mjs` (outside my *Change*) | 1 | 1 |

What changed on the screen: the name of the character is 24 px; the left column is two cards (name, facts and frame; under it „Wyposażenie”) with no block round them; „Umiejętności” is a card; both section headings use `.section-heading`; „od poziomu {n}” uses `.group-heading`, and stays in `text-secondary` for a tier not reached; the gap of the cards is 16 px on the computer and 12 px on the phone, between the columns too. The links, buttons, gear cells and „▸”/„▾” are unchanged (Slices 19 and 20).

## Checks

- `npm ci` in the worktree: not run, `node_modules` was there.
- Written first, `npm test -- tests/view/character-screen.test.mjs` on the old code: exit 1, 24 of 30 passed, 6 failed. Five failed on assertions (`got null`, `var(--font-size-heading)`, `var(--text-label)`, the old class list); the case of the left column stopped on the missing `.character-left` element (TypeError).
- `npm test -- tests/view/character-screen.test.mjs` after the code: exit 0, 30/30; run again on the committed files: exit 0, 30/30.
- `npm test -- tests/view/character-gear.test.mjs`: exit 1, 14/15. `npm test -- tests/view/wearable-words.test.mjs`: exit 1, 8/9. Both on the base, in a working copy with its own `npm ci` (`node scripts/test-node-file.mjs <file>`): exit 0, 15/15 and 9/9. So the fault was my slice's: each lists the classes of the children of the gear section and expected an empty one for its `h3`. I moved that value to `section-heading`; both then exit 0, 15/15 and 9/9.
- `npm test -- tests/view/character-gear-pick.test.mjs`: exit 0, 12/12. `character-gear-pieces`: exit 0, 6/6. `account-screen`: exit 0, 135/135.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0. `test_browser_view_focus_outline.py`: exit 0. `tests/quality/test_function_and_file_size.py`: exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 12 errors, the same count and files as on my base before any change, none in a file of this slice: `account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `maps-screen.test.mjs:1272`, `:1348`, `:1567`, `program-list.test.mjs:109`, `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406` (all under `tests/view/`).
- Full `npm test`: not run (the handoff's limit). No command ran longer than 15 minutes.

## Own-work check

Requirement most at risk: the task, line 56, „karty obramowują części ekranu, a nie przestawiają ich”, together with no card inside a card. Check: the boxes of the cards read in the browser in both layouts, and the case that asserts no `.card` ancestor of a section card. Showed: on the computer the identity card and „Wyposażenie” stand in the left column and „Umiejętności” on the right; on the phone they stack in that order; no card holds another.

## Walk

The change alters what the player sees on the screen Postać. Checked on Windows 11, Chromium through `playwright-cli` 0.1.22 in the session `wyglad-s8`, against `npm run local` at `https://127.0.0.1:53770`; computer layout 1280 × 720, phone layout 360 × 740 with touch. Verdicts rest on computed styles and boxes read in the page.

| Case | By what | Verdict |
|---|---|---|
| New character, no known tree: two cards in the left column, no card on the right; name 24 px with no belt; „Wyposażenie” 18 px, `text-strong`, 4 px amber belt | account through the login card, screen `#/postac/1`, 1280 px | passed |
| Cards: `panel`, 1 px `divider`, 4 px corners, 20 px padding | computed styles, 1280 px | passed |
| Known trees: „Umiejętności” as a card with the same heading | composed state sent by the save request, 1280 px | passed |
| Tier headings 15 px `text-strong`, no belt; „od poziomu 6” in `text-secondary` with its dashed tile | tree opened, 1280 and 360 px | passed |
| Dressed character with five lines of wear and a pick open: nothing past a frame, no scroll sideways | tile of the main hand pressed, 1280 px | passed, with the reach into the padding named below |
| Phone: stack identity, gear, skills; gap 12 px, padding 14 px; nothing scrolls sideways; no control under 48 px | the measurement of `loop2-play`, 360 px; tree and tile opened by tap | passed; the two entries it lists are the figure's sprite sheet, clipped by its box |
| side observation | console of the session | only the expected 401 before sign-in; the gear reach below |

**What I did not check:** a character in an earning loop, in a map run and the line of a stopped loop in the browser (their frame is unchanged code; the cases of the test file cover it); Firefox, Edge and a real phone; the layout between 360 and 1280 px. Left to later slices: „← Siedziba” is still `text-label` where the styleguide says `text-secondary`, „Wybierz mapę →” has not the look of the main button, and the gear cells and buttons keep their sizes (Slice 20); „▸” and „▾” stand (Slice 19).

Screenshots, in the public repository of screenshots (only the made-up character, no address):

- `![Postać on the computer, 1280 px](https://github.com/mariusznazar/screenshots/blob/7b5b44def81fdcd59600b69a762b8f4dd3dbf1df/loop2/wyglad-wspolny/s8-computer-1280.png?raw=true)`
- `![Postać on the phone, 360 px](https://github.com/mariusznazar/screenshots/blob/7b5b44def81fdcd59600b69a762b8f4dd3dbf1df/loop2/wyglad-wspolny/s8-phone-360.png?raw=true)`

## Reaches beyond the dispatch

- `postac.html` of the mockups, in the author's notes (`Notes/Projects/(P) Loop/makiety_interfejsu/`), lines 1-175 and its layout lines: whether the block with the name is a card. Variant P-B, „jak dziś”, draws it as `.card`, with `--gap` between the cards and the columns.
- `src/browser/styles.css` around the shared classes and the tile, `src/browser/tokens.css` values: the rules the slice builds on.
- D-199 whole: the Goal's note on its quotations.
- The diff of Slice 7 (`1c89aaae`), `tests/view/headquarters-screen.test.mjs` and `knowledge-screen.tsx` classes: the pattern of cards and the reading of a declared belt.
- `tests/view/wearable-words.test.mjs` fixtures, `.claude/skills/loop2-play/compose-state.mjs`: the state of the walk.

## Working copies

- `.runs/executor-8/` (scripts, outputs, composed state, clone of the screenshots repository): removed.
- `.runs/executor-8/base` (worktree of `1c89aaae`): removed with `git worktree remove --force` and pruned.
- `.playwright-cli/`: removed. The browser is closed and the local game stopped.
- Kept: `reports/executor-8-gear-probe.js`; `.runs/checks/executor-8-console.txt` (until the end of the cycle).

**Other places that state what changed:** searched `git ls-files` without `.the-way` for „name of a section”, „names of sections”, „nazw… sekcji”, „two areas”, „dwa obszary”, „bloku `screen-area`”, „od poziomu … text-label”, „Wyposażenie/Umiejętności … text-label” and `character-identity`. Changed, in my *Change*: the header comments of `character-screen.tsx`, `character-gear.tsx`, `character-trees.tsx` and `character-screen.css`. Only named, outside my *Change*: `guidelines/styleguide-browser-view.md:1532-1533`, „Ekran Postać … ma dwa obszary … i każdy stoi w bloku `screen-area`” — the left area is now a column of two cards with no block of its own; the same rule goes on to say that „Wyposażenie” stands in its own card under the block with the name, which holds.

**Unread material:** none

**Searches not found or unclear:**

- The record holds `executor-8-attempt-1-handoff.md` and `executor-8-attempt-1-report.md`, while my handoff does not say that this is a retry and names neither; I read neither and worked from the clean base `1c89aaae`.
- The styleguide does not say whether the block with the name and the frame takes the look of a card; I settled it by the mockup (Choices, first item).

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The block with the name carries `card` beside `screen-area`, as the areas of Wiedza do and the mockup draws it | a plain `screen-area`: square corners and 12/16 px padding over a rounded card with 20 px | one class and one expected class list |
| The grid carries `card-stack`, so the columns stand 16 px apart (12 px stacked), the mockup's `--gap` | keeping `--space-xl`, 24 px, between the columns | one class |
| A wrapper `.character-left` with `card-stack` is the left area of the grid | placing the two cards as separate grid items, which breaks the two areas of D-282 | one element and its CSS rule |
| The tile size stays; the comment of the gear grid now says that a wider tile reaches into the padding | shrinking the tile here, which is a shared control and Slice 20's; or a smaller card padding on this column, against the card rule | see Problems |

Changed expectations of existing cases, each for the requirement: the heading of „Wyposażenie” and of a reached tier from `text-label` to `text-strong` (D-499, D-40); the children of the identity block and of the two areas (the styleguide: „Wyposażenie” in its own card, not inside the block); the class of the gear heading in the two files outside my *Change*. No invariant test changed.

## Problems

- **Gear tiles and the padding of the card, for Slice 20.** At 1280 × 720 the content box of „Wyposażenie” is 266 px, each outer column of its grid 65 px, and a tile 72.8 px (`4lh`), so each outer tile reaches 7.8 px into the padding: 12 px stay to the frame, symmetric on both sides; `.character-gear-body` measures 274 > 266. By calculation, not measured, the base had 4.8 px (columns of 68 px), since the text size of Slice 1 grew the tile; the card's padding adds the rest. The mockup draws a 64 px cell, which fits the 65 px column. Probe: `reports/executor-8-gear-probe.js`, run with `playwright-cli --raw run-code --filename` on the open screen Postać of any character at 1280 px. At 360 px the grid fits (314 of 314 px).
