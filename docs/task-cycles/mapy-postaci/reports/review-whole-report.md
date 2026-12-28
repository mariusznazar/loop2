FAIL d22d69e568d834da979f88862319251aebacc5d0

Range `ed1ecbd5a871cae6af2008ef4e6f3a9137d4b830..d22d69e568d834da979f88862319251aebacc5d0`. Critical: 0. Important, blocking: 4. Minor: 2. Out of scope: 0. No plan, so no finding names a slice.

By reading, the code does what the task asks. Findings 1 to 3 are missing guards, not wrong behaviour. Finding 4 is a defect of the screen that shows only with a very long name.

## Blocking

### 1. Important: the fallback of the card's pick has no test and is not named as unchecked (D-1015)

- **Place:** `foundations/decisions.md`, D-1015, *Verification* „none”; `src/browser/view/card-pick.ts`; `tests/view/maps-who.test.mjs`.
- **What:** D-1015 binds „or, where it takes no pick, the first character of D-54 that takes one”. No test opens the page of a map with a picked character that is in an earning loop or in the manual map run, and the entry does not say so.
- **Evidence:** two breakages of `card-pick.js`, each run on its own, leave all 180 tests of eleven view files green: the card falling back to the pick held for the team, and the card opening with nobody picked.
- **Rule:** WAY-419.

### 2. Important: where and when a strip opens anew has no test and is not named as unchecked (D-1014)

- **Place:** `foundations/decisions.md`, D-1014, *Verification*; `src/browser/view/maps-screen.tsx` (`stripPlaces.clear()`), `src/browser/view/region-strips.tsx` (the key of the strip), `src/browser/view/strip-lines.ts` (`openingOf`).
- **What:** unguarded are „Each change of the pick of the switch, the return to „Cała drużyna” included, opens every strip anew” and „where none stands, where it opens with „Cała drużyna” picked”. *Verification* names only the roles of the circle and of „da wprawę”.
- **Evidence:** three breakages, each alone, leave all 180 tests green: `stripPlaces.clear()` removed; the picked character dropped from the key of the strip; no place given where the character has no map left. The control, a strip that ignores the character's first open map, fails 2 tests, so the probe does see breakages.
- **By reading only:** no test was found either for „the order of the rows as for the team”, or for „Rozwiązana” read at a map the picked character completed itself. Settle these in the same fix.
- **Rule:** WAY-419.

### 3. Important: half of the new counters' sentence has no test and is not named as unchecked (D-325)

- **Place:** `foundations/decisions.md`, D-325, the paragraph „With a character picked in the switch of D-1013 …”, *Verification* „invariants: design-token-contrast.”; `tests/view/maps-who.test.mjs`, lines 115 to 160.
- **What:** with a character picked, no test holds the bar of a region, the counter at a region in „Postęp”, the counters under the names of the tabs, or the counter of the resources of „Co daje”. The test cites the sentence with „the counter and the bar of a region”, but asserts the counter alone.
- **Evidence:** four breakages, each alone, leave all 180 tests green: the bar drawn from the team's share; the region's counter in „Postęp” counting the team with no name; the tab counters changing with the character; the counter of „Co daje” opening with the character's name.
- **Rule:** WAY-419.

### 4. Important: a long name in the counter over the list of „Postęp” widens the page on a phone

- **Place:** `src/browser/maps-screen.css:135` (`.maps-catalog-counter`) and `:191` (`.maps-catalog-region-count`).
- **What:** the change puts the character's name in both counters, and neither has `overflow-wrap`. The switch and the counter of a region in „Krainy” got it.
- **Evidence:** in Chromium, 360 px wide, tab „Postęp”, a character picked whose name is 60 letters with no space: the page is 532 px wide in a 360 px window, and the text of the counter runs from 8 to 531.9 px. The same page with „Cała drużyna” stays at 360 px, and so does „Krainy”. A name of 27 letters fits, and at 1280 px nothing runs over. The game sets no limit on the length of a name (`src/browser/sim/game.ts`, `characterName`, only trims).
- **Not measured apart:** the counter at a region (`:191`). It lacks the same line, so it is named by reading.
- **Rule:** `guidelines/styleguide-browser-view.md:806`, „A name typed by the player breaks in its row”; D-396, no scroll sideways in the phone layout.

## Minor

- **A list left untrue.** `guidelines/styleguide-browser-view.md:131`, rule „No value in place of a design token”, still lists three places of the character's picture. The button of the switch is a fourth whose sizes are tokens, and the author's search does not name this sentence.
- **Comments cite the wrong decision.** Comments on what D-1013 and D-1014 decide cite D-325 or D-331: `src/browser/view/maps-who.tsx:2`, `src/browser/view/region-strips.tsx:503`, `src/browser/maps-screen.css:103` and `:1277`.

## Declined to judge

- How the dashed circle, the grey „✓” and the switch look to a player: a matter of the person's eye. Two of the author's screenshots, `phone-kuba` and `desk-kuba`, show what the decisions describe.

## Parts neither checked nor named:

- D-1015: „where it takes no pick, the first character of D-54 that takes one” (finding 1).
- D-1014: opening every strip anew at a change of the pick; the opening place where the character has no map left (finding 2). By reading only: the order of the rows; „Rozwiązana” at the character's own map.
- D-325: with a character picked, the bar of a region, the counter at a region in „Postęp”, the tab counters, the counter of „Co daje” (finding 3).

## Checks the product gives this review:

- StrykerJS mutation run: not run. `guidelines/testing.md` gives it to this review for `simulation`, and the change touches no file of it. Breakages of the view were made by hand instead.
- `phone-measure`: run on the catalog at 360 and 1280 px, tabs „Krainy” and „Postęp”, team and character, with names of 4, 27 and 60 letters. Rendered statically from the built view with the real CSS, not in the running game. „Co daje” and the page of a map were not measured.
- Kitchen sink: the sample of the button with a picture was read in the diff, not opened in a browser.
- Changed invariant: `design-token-contrast` now covers `text-secondary` among the dimmed roles, which fits D-1014.

## Structure

`change_file_sizes.py`: 30661 lines before, 31401 after, +740. New files: `card-pick.ts` 49, `viewer-lines.ts` 34, `maps-who.tsx` 51, `maps-who.test.mjs` 250. Largest growth in the view: `maps-screen.css` 1307 to 1389, `strip-lines.ts` 211 to 247, `map-catalog.tsx` 335 to 370, `catalog-lines.ts` 393 to 427. The size rule names nothing at head, so base was not run. No finding on structure.

## Checks run

- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. `.the-way` stands at the pinned commit.
- Build in the copy: exit 0, the same output as the worktree's `dist/browser`.
- Eight view test files on the unchanged head: 339 pass, 0 fail.
- `tests/invariants`: design_token_contrast, design_token_sources, browser_view_token_values, browser_view_focus_outline: pass.
- `tests/quality`: function_and_file_size, styleguide_length: pass, run in the worktree of head.
- Breakages: ten behaviours broken one at a time, nine unseen by the tests, plus the control, which was seen. A first version of the bar's breakage also rounded the number and failed 3 tests for the rounding alone; the exact version fails none.
- **Not run:** `npm test` whole and the browser tests of `tests/browser`. The handoff forbids the full gate here; CI on the request runs it.

## Departures from the handoff and reaches beyond it

- The two `tests/quality` files and the breakage runs did not go through the shared queue, and the quality files ran in the foreground, against the handoff's machine limits. Tests ran in 2 processes. Free memory was checked once, 14.5 GB, and not again before each later run.
- The author's three screenshots were downloaded from the public address in the author's report; two were looked at.

## Working copies

- All stood in `.runs/review-whole` (`copy/` with a junction to `node_modules`, scripts, notes, screenshots). The junction was removed first, then the directory; both are gone, `node_modules` is intact and `git status` is clean.
- Kept beside this report: `review-whole-probe-mutations-1.py`, `review-whole-probe-mutations-2.py`, `review-whole-probe-long-name.mjs`.
- To repeat: copy the worktree into a directory two levels under its `.runs`, build, and run from the copy. The mutation scripts run as `python ../<script>`; the second needs `const viewer = who` in `dist/browser/view/map-catalog.js` changed to `const viewer = globalThis.__viewer = who`. The name probe runs as `node names.mjs <name>` from the copy's root, after `useSyncExternalStore` in `dist/browser/view/standing-figure.js` is given its second argument again as a third.

## Unread material:

- Decisions read whole: 12 (D-39, D-134, D-272, D-280, D-325, D-329, D-330, D-331, D-499, D-1013, D-1014, D-1015).
- Read in part: D-54, D-149, D-327, D-489 without their *Verification*; D-287, D-440, D-482, D-520, D-521 without their rationale. Of the rest, 335 were seen by heading only, and the binding sentences of the listed Siedziba decisions after D-333 were not all seen.
- Guidelines `testing.md`, `coding.md`, `coding-browser-module.md`, `styleguide-browser-view.md` were read whole. Of the glossary only the terms of a map run, completion, solved map and the page of a map; of the invariants only `design-token-contrast`; of the part map only `browser-view`.

## Searches not found or unclear:

- None beyond the parts named above.
