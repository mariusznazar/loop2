# Author report — wybor-rzeczy-w-regule

**Status:** done with concerns

The concerns are at the end, under "Problems": one crash outside the task's scope found during the walk, and two things that need attention when the target branch is merged.

## Commits (base 7c87b2e14)

- 39415b879 refactor: move the grid of a pick and its group pills to a module of their own (no behaviour change)
- 842b19590 feat: pick a thing of a rule by its kind and find it by its name
- 2aab6609d docs: record the pick of a thing by kind and the search by name

## Files changed (added / removed)

- foundations/decisions.md 46/14; guidelines/styleguide-browser-view.md 3/2
- src/browser: index.html 1/0; maps-screen.css 2/26; program-panel.css 16/0; search-field.css 30/0 (new)
- src/browser/sim/data: item-groups.ts 14/0 (new); items.ts 36/0
- src/browser/view: catalog-lines.ts 6/5; credits.ts 1/1 (comment); map-catalog.tsx 8/15; name-search.ts 24/0 (new); pick-grid.tsx 179/0 (new, moved); region-strips.tsx 5/5; rule-panel.tsx 1/1 (comment); rule-pick.tsx 9/174; search-field.tsx 42/0 (new); thing-pick.tsx 96/0 (new)
- tests/sim: data.test.mjs 37/0; sword.test.mjs 2/1
- tests/view: thing-pick.test.mjs 360/0 (new); thing-kinds.mjs 32/0 (new helper); action-suggestion 6/2; catalog-lines 17/17; gear-rule-panel 30/18; item-verb-panel 5/0; map-catalog 6/8; region-strips 7/5; rule-pick-view 20/11

## Foundation entries (one sentence of meaning each)

- **D-1016 (new), "How does the pick of a thing in the rule panel group the things?"** — mark: projected, plus row 1.
  - EN: A pick of a thing with more than eight things sets them in kinds, named in a row with one kind shown, first the kind of the thing the rule holds; a shorter pick is one list, and each thing made keeps its own "Wytwórz" rule.
  - PL: Wybór rzeczy w panelu reguły dzieli je na rodzaje, gdy jest ich więcej niż 8, pokazuje najpierw rodzaj rzeczy z reguły, a każda wytwarzana rzecz dalej ma własną regułę.
- **D-299 (changed)** — mark: projected (first paragraph), rows 3, 4 and 6 (second paragraph).
  - EN: A pick of a thing with more than eight things has a search field that reads names only, over all kinds, takes Polish letters for plain ones, and after the text is deleted shows the kind of the rule's thing.
  - PL: Wybór rzeczy ma wyszukiwarkę, gdy rzeczy jest więcej niż 8; szuka po samej nazwie we wszystkich rodzajach, bez odróżniania polskich liter, a po skasowaniu tekstu pokazuje rodzaj rzeczy z reguły. Rzędu ostatnio wybranych dalej nie ma.
- **D-325 (sentence changed)** — mark: row 3.
  - EN: The search of the screen Mapy takes each Polish letter for the plain one, "ł" for "l".
  - PL: Szukanie na ekranie Mapy nie odróżnia polskich liter od zwykłych, także „ł” od „l”.
- **styleguide** (row 5, guidelines, no element): the field of the thing pick takes no cursor by itself; the no-result sentence of the pick; the Mapy line now says Polish letters are not told apart; D-1016 added to the section's decision list.
- **Data** (row 2): `group` of each item and `ITEM_GROUPS` in src/browser/sim/data.

No pair of examples was added. D-299 keeps its old pair, trimmed to the part still unchecked (the violating example lost "a search field above the cells of the actions;", now held by a test). No new word of meaning in the pairs.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm run typecheck` (first run after implementation) | 1 | missing imports and `.kind` on a gone part; fixed |
| `npm run typecheck` (final) | 0 | |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/view/thing-pick.test.mjs` (after the failed build) | 1 | module not built |
| same, after the fix | 0 | 10 of 10 |
| red run: `replaceAll("ł","l")` removed, build, `node --test ... thing-pick.test.mjs catalog-lines.test.mjs` | 1 | 3 assertion failures ("wlocz", the results case, the Mapy "glebiej" case); restored |
| red run: one `group: "weapons"` line removed, `npm run typecheck` | 1 | TS2322 at items.ts: a thing without a kind does not pass; restored |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | fail | 7745 pass, 14 fail: item rows without `group` in the expected values, and picks that now show one kind; tests adapted. Ran 1093 s (over 15 min); it ran in 2 processes by the handoff's limit, so more processes would shorten it |
| the ten files touched after that, `node --test` | 1 then 0 | one failure left in gear-rule-panel (Patyk stands alone in its kind); fixed, rerun 4 of 4 |
| `heavy.py -- python -B -m unittest discover -s tests/quality` | 0 | 127 tests, on HEAD |
| nine invariant files of the browser view, tokens, isolation, imports and build, `unittest discover -p` | 0 | on HEAD; my first call used module names and failed to import (exit 1) |
| `npx eslint` on changed code | 1 then 0 | unused type import and a needless `!` |
| `npx prettier --check` on changed code | 0 | decisions.md is not Prettier-formatted on the base either |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 1 then 0 | first run: my script cut D-302 out, and D-325 stood at 602 words; restored and reworded; final 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

**Not run:** `npm test` (the handoff: CI on the request is the gate), `tests/browser/` (in the gate; its pick scenario reads only the action pick's container, and I ran the phone measure by hand), and the other invariant tests (containers, account server, balance, sprites), which this change does not reach.

**Test order:** thing-pick.test.mjs was written before the first build of the implementation but not run red before the code; the red runs above are the proof that it catches the breaks.

## Own-work check

Requirement most likely unmet: "wlocz" finds „Włócznia” (ł does not decompose). Check: the red run without the ł replacement (fails) and the green run (passes), then the same in the browser (passes).

## Walk

The change alters what a user sees. Where: Windows 11, Playwright CLI 0.1.22 with its headless Chromium, `npm run local` at https://127.0.0.1:58318, computer 1280×720 and phone 360×740 with touch, a composed state with everything known.

| Case | By what | Verdict |
|---|---|---|
| Condition „Zapas”: field, six kinds, kind of the held thing, no cursor in the field | map run, computer and phone | pass |
| „wlocz” and „  KAMIE ” find by name, no kind selected; „smok” gives the sentence | computer, phone | pass |
| Click on a kind clears the field and shows the kind, the rule unchanged | computer, phone | pass |
| Pick from the results changes the rule, text stays; deleting it shows the new thing's kind | computer | pass |
| „Wytwórz” and „Wyrzuć” picks: kinds; greyed results keep their reason | map run, computer | pass |
| Short picks („Zjedz”) have no field | computer | pass |
| Arrow keys among the cells of a kind; Tab goes field, kinds, one cell, „Gotowe” | computer | pass |
| Camp program: „Zapas” in the chest and „Wytwórz” | Programy, phone | pass |
| Mapy: „wlokno” finds by the resource „włókno” in Krainy and Co daje | phone | pass |
| Phone measure (side scroll, text over frames, touch targets) on the rule pick and Mapy | phone-measure.js | pass, all lists empty |
| Side observation | | one crash, see Problems |

**Not checked:** a real phone and its keyboard; Firefox and Safari; the Postęp list with a Polish query in the browser (held by unit tests); „Polish letter typed finds a plain one” in the browser.

Screenshots (made-up account only), pushed to the public screenshot repository:

- ![pick by kinds, phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-phone.png?raw=true)
- ![search „wlocz”, phone](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/search-phone.png?raw=true)
- ![„Wytwórz” pick by kinds, computer](https://github.com/mariusznazar/screenshots/blob/c02f981a92eeda89365cc5c09065353dcb43cbbd/loop2/wybor-rzeczy-w-regule/pick-computer.png?raw=true)

## Reaches beyond the dispatch

- The push of three screenshots to the branch `loop2/wybor-rzeczy-w-regule` of `mariusznazar/screenshots`, as `loop2-play` settles.
- The Mapy search field moved into a shared component (search-field.tsx, search-field.css), since the pick draws the same field.

## Working copies

All under the worktree: `.runs/author/` (scripts, logs, backups), `.playwright-cli/` (browser files, screenshots), `.runs/screenshots/` (clone). Removed. Kept: `.runs/checks/wybor-console.txt`, as `loop2-play` gives, until the end of the cycle. The local start is stopped and the browser closed.

## Other places that state what changed

Searched tracked files outside `.the-way` for: search field, „no search”, wyszukiwarka, pole szukania, Polish letters / polskich liter, D-299, row of recent / ostatnio, kind of thing.

- Changed: D-299, D-325; styleguide „The screen Mapy” and „Program editor”; the comment of `foundBySearch` in region-strips.tsx; the comment of SEARCH_ICON in credits.ts; the header of rule-panel.tsx; the tests that quoted D-299 or D-325 or held the unfolded Polish letters (catalog-lines, region-strips, rule-pick-view, map-catalog).
- Named only: the credit name „szukanie mapy albo zasobu” of the magnifying glass (credits.ts, held by icons.test.mjs) is player-facing and now also stands for the search of things; not changed. D-290 says „Each pick shows the names of its groups” about the picks of actions and conditions; D-1016 answers for the thing picks, D-290 not changed.

Repeats taken over: the name match of the two Mapy searches (catalog-lines.ts, region-strips.tsx) and the new one are merged in name-search.ts; the search field with its glass (map-catalog.tsx) is merged in search-field.tsx. No drifted difference.

## Choices (rejected way; cost if wrong)

- Item data field named `group` with `ITEM_GROUPS` in its own file (rejected: `kind`, which the code already uses for an item's identifier, and the list inside items.ts, which is near its size limit). Cost: a rename.
- A spaces-only text counts as no search, so the kind stays shown (rejected: no kind and every thing). Cost: one condition.
- The pick of gear places never gets a field, whatever its length (they are no things). Cost: none today (7 places).
- Grid of the pick moved to pick-grid.tsx first (rejected: a cycle of imports with thing-pick.tsx).
- Letter case and outer spaces are held by tests and the styleguide, not written into D-299 or D-325 (no settlement row asks). Cost: one clause if wanted in a decision.
- D-325's sentence worded „each Polish letter taken for plain, „ł” for „l”” to stay within 600 words.
- Changed tests of earlier behaviour: full-row data tests leave `group` out of the compared row and a new case holds the table; view tests show the kind before they press a cell (thing-kinds.mjs); gear-rule-panel now expects the „Załóż” targets kind by kind.

## Problems

1. **Crash outside the task's scope (seen in the walk).** In a just-added rule whose condition is „Zapas” of an item that is no resource (here „Włócznia”), clicking the action „Idź” in the group „Ruch” shows „Coś w grze się zepsuło”: `Error: program: resource spear is not a resource of the map`. Cause, from reading the code, not reproduced on a base build: `actionOn` in `src/browser/view/action-suggestion.ts` passes the condition's thing to `targetableResources`, which returns it unchanged for a kind whose data list no resource targets. That file is not changed here; D-988 is its decision. The new search makes such a condition no more likely, only quicker to set.
2. **Merge with the parallel sessions.** `items.ts` now holds about 775 counted lines of 800 (D-425). Their new items (iron pickaxe, breastplate, lantern), each needing a `group`, may push it over; then the rows need a move to a second file. The typecheck fails for each new item until it has a `group`; the task puts the iron pickaxe and the lantern under `tools`, the breastplate under `clothing`. The number D-1016 may also be taken.
3. A thing added later is not in the table of the new data test, which lists the items of this base only (the type still asks a kind of it).

## Unread material

Glossary: read the entries program, camp program, program rule, rule group, phone layout, computer layout, editing of a rule; the others not read. Otherwise none.

## Searches not found or unclear

- The invariant tests under tests/invariants do not import as modules (`python -m unittest tests.invariants.…`); they run with `unittest discover -p`.
