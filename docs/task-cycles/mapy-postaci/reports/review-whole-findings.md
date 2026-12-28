# Findings of the review of the whole change (the reviewer's words) — blocking first, then Minor findings within the task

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

Probes of the reviewer, beside this file: review-whole-probe-mutations-1.py, review-whole-probe-mutations-2.py, review-whole-probe-long-name.mjs; how to repeat them stands in review-whole-report.md, section "Working copies".
