# Report — executor of slice 19 (the collapser at the tree rows of Postać and Wiedza)

**Status:** done

## Commit and files

- `e55fbca41878a0a251ec808eb82a71525ec0538d` — feat: :art: fold the trees of Postać and Wiedza by the collapser at the start of each tree row (base `355da44b`)

| File | + | - |
|---|---|---|
| `src/browser/view/character-trees.tsx` | 14 | 10 |
| `src/browser/character-screen.css` | 9 | 9 |
| `src/browser/view/knowledge-screen.tsx` | 6 | 11 |
| `src/browser/knowledge-screen.css` | 5 | 6 |
| `tests/view/character-screen.test.mjs` | 43 | 5 |
| `tests/view/knowledge-screen.test.mjs` | 29 | 15 |

Each tree row now carries `collapser-row` and starts with `<ReactButton kind="collapser" label={tree name} expanded />`. The button takes no `onClick`; its click bubbles to the row.

Test changes, cause in the requirement (To do 10 and 11, D-500): the assertions of the text „▸” / „▾” on the folds are gone and the expected text of the buttons is empty; one new case on Postać and new assertions in the first Wiedza case hold the collapser, its row, the one keyboard stop and the absence of „▸” / „▾”. The quotations of D-199 and D-416 are extended to the entries' present words; quotations of D-500 are added.

## Checks

| Check | Result |
|---|---|
| `npm ci` (`node_modules` was absent) | exit 0 |
| first run, old code: `npm test -- tests/view/character-screen.test.mjs` | exit 1, 31 of 32; the new case fails on the missing `collapser-row` |
| first run, old code: `npm test -- tests/view/knowledge-screen.test.mjs` | exit 1, 11 of 12; fails on the button text „▸” |
| `npm test -- tests/view/character-screen.test.mjs` | exit 0, 32 of 32 |
| `npm test -- tests/view/knowledge-screen.test.mjs` | exit 0, 12 of 12 |
| `npm test -- tests/view/spell-trees.test.mjs` | exit 0, 7 of 7 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0, 4 tests |
| `npm test -- tests/view/account-screen.test.mjs` (added: it presses a tree button of Wiedza) | exit 0, 135 of 135 |
| `prettier --check` on the six changed files | exit 0 |
| `eslint` on the four changed `.tsx` and `.mjs` files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 12 errors; the same 12 stand on the base (run before any change), none in a file of this slice |

The 12 broken quotations: `tests/view/account-screen.test.mjs:2885` (D-44), `end-question.test.mjs:259` (D-44), `end-window.test.mjs:554` (D-44), `maps-screen.test.mjs:1272` (D-274), `:1348` (D-44), `:1567` (D-274), `program-list.test.mjs:109` and `:467` (D-44), `program-panel.test.mjs:1408` (D-44), `rule-editor.test.mjs:467` (D-44), `run-header.test.mjs:205` (D-44), `trip-plan.test.mjs:406` (D-44).

Not run: the full gate (`npm test` with no file), as the handoff says. No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: the whole row, not the square alone, takes `highlight` and folds by a click or a touch, while the keyboard stops at the collapser only. jsdom shows neither the highlight nor the layout, so it was checked in Chromium on both screens: pointer over a free part of the row gives `rgb(41, 34, 28)`; a click and a tap on a free part open the tree; Enter opens and Space folds on the collapser; Tab goes from one collapser to the next collapser. It holds.

## Walk

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:55247`, a made-up account at `example.test`, a composed state with five known trees. Computer layout 1280 × 720 without touch; phone layout 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Postać, computer: each row starts with a 32 px framed square, chevron right while folded, named by the tree | page reading, screenshot | pass (32 × 32, frame `control-border`, rows 882 × 40) |
| Postać, computer: row under the pointer takes `highlight`; click on a free part opens; chevron turns down | page reading | pass |
| Postać, computer: Enter, Space, Tab on the collapser; one stop per row | keyboard in the browser | pass |
| Wiedza, computer: the same three cases | page reading, keyboard, screenshot | pass. My first script read hover and click while the rows were scrolled out of view and got no change; the repeat with the row in view passed |
| No „▸” or „▾” on either screen, folded and open | `innerText` | pass |
| Postać, phone: square 40 px, row at least 48 px, tap on a free part and on the collapser opens | measurement, tap | pass (rows 314 × 56 and 314 × 72) |
| Wiedza, phone: the same | measurement, tap | pass (rows 314 × 56) |
| Phone: nothing scrolls to the side, no text crosses its frame, folded and open | measurement of `loop2-play` | pass on Wiedza (three lists empty); on Postać only the scene sheet of the figure stands on the lists, which this slice does not touch |
| Phone: controls under 48 px | measurement | the five collapsers, 40 × 40, are listed on each screen; expected, the row holds the target (D-396, D-500) |
| The blue-teal fill after a tap (from slice 20) | held touch, screenshot, computed style | see below |
| Side observation | all of the above | see below |

**The fill after a tap.** It is Chromium's own tap highlight, `-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4)` in the phone emulation. It flashes on the tapped row at release and is gone 1.5 s later. The same fill, with the same computed colour, flashes on the plain button „Konto”, so it is the browser's default on every tapped control of the game and not a property of the collapser rows. No code of the game declares it. The base was not built for a comparison; its tree rows had the same `cursor: pointer` and click handler (read in the code), so I expect the same flash there (a guess, not measured). Not changed. Probe, on a page opened with `.playwright/cli.phone.config.json`, signed in, on `#/postac/1`:

```js
async (page) => { const row = page.locator('.character-tree-row').nth(0); const box = await row.boundingBox(); const s = await page.context().newCDPSession(page); await s.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width * 0.7, y: box.y + box.height / 2 }] }); await page.waitForTimeout(300); await s.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(100); await page.screenshot({ path: '.playwright-cli/released.png' }); return row.evaluate((e) => getComputedStyle(e).webkitTapHighlightColor); }
```

**What I did not check:** Firefox, Edge and a real Android phone (the agent's check is Chromium, D-396); the turn of the chevron as motion and under reduced motion (its rules are slice 5's and held by `tests/view/shared-controls.test.mjs`); a row with „+{n} pkt czeka w pętli” or „{k} pkt” in the browser (no earning loop and no unspent point in the composed state; the cells did not change and the jsdom cases pass).

**Side observation:** a tree row has no side padding, so the `highlight` of a hovered row ends flush with the collapser's frame at the left and, on Wiedza, with „{n} gałęzi” at the right. The padding is the one the rows had; no rule I read asks for another.

Requirements left to a later slice: none of this slice's goal; the other folds of To do 11 belong to other slices.

Errors outside the task's scope: none seen.

**Screenshots** (pushed to `mariusznazar/screenshots`, branch `loop2/wyglad-wspolny`):

![Postać at 1280 px: tree rows with collapsers, one hovered, one open](https://github.com/mariusznazar/screenshots/blob/2dcf186d8a9277646daa36aba632f486ab38b388/loop2/wyglad-wspolny/slice19-postac-desktop.png?raw=true)

![Postać at 360 px: tree rows with collapsers, folded and open](https://github.com/mariusznazar/screenshots/blob/2dcf186d8a9277646daa36aba632f486ab38b388/loop2/wyglad-wspolny/slice19-postac-phone.png?raw=true)

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The screen's row takes `collapser-row` beside its own class; its grid and gap override the shared flex row by the order of the stylesheets | a wrapper of `collapser-row` round the grid | one element and a rule more per screen |
| `cursor: pointer` removed from the two screen rules, the shared row gives it | keeping it twice | one declaration |
| The grid area `fold` of the phone row renamed `collapser` | keeping the old name | none |
| The browser's tap highlight left as it is | `-webkit-tap-highlight-color: transparent` on `.collapser-row` or for every control in `src/browser/styles.css` (outside this slice's *Change*, and a look no part of the task settles) | one declaration |

No invariant test changed. No adaptation of the plan.

## Reaches beyond the dispatch

- `src/browser/styles.css` lines 1–60, 960–1050 and 1160–1279: the phone-layout rules of the collapser row and the `hover: none` block.
- `tests/view/character-screen.test.mjs` lines 1–420 and 1214–1300, and `tests/view/knowledge-screen.test.mjs` whole: helpers and the files I change.
- `.claude/skills/loop2-play/compose-state.mjs` and a search of the tree identifiers in `src/browser/sim/data/skills.ts`: to compose the state of the walk.
- The files `.ai/rules/scripts.md` and `.ai/rules/git.md` of the user's vault, shown by a hook of the user's before a script and a commit.

## Working copies

`.runs/executor-19/` (a copy of `compose-state.mjs`, the state document, a walk script), the clone `.runs/screenshots/` and `.playwright-cli/` were removed. The local start was stopped. The console files `.runs/checks/slice19-*.txt` stay until the end of the cycle, as `loop2-play` gives.

**Other places that state what changed:** searched the repository outside `.the-way` and `foundations/` for „▸”, „▾”, "the fold, a shared", "folds of the trees", „zwijanie drzew” and „zwijak wiersza drzew”. Changed: the comments of the four source files of this slice and of the two test files. Named only, all outside this slice's *Change*, none states the old fold of a tree row: `src/browser/view/map-catalog.tsx:169` and `tests/view/map-catalog.test.mjs:226,229`, `tests/view/maps-screen.test.mjs:266,274` (the fold of solved maps); `src/browser/view/rule-list.tsx:578`, `src/browser/program-panel.css:857-925`, `tests/view/rule-editor.test.mjs:379,413,779,784` (the fold of a rule group). `guidelines/styleguide-browser-view.md:437-439` states the new rule.

**Unread material:** none

**Searches not found or unclear:** none
