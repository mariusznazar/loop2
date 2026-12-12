# Report — slice 14 (executor), task `mapy`: „Co daje” and „Postęp” in the new look

**Status:** done with concerns (concerns: three errors outside the slice, named under "Errors outside the task's scope"; one choice about the icons, named under "Choices").

## Commits (on `task/mapy` after `04ec2616`)

- `7049b9ea` test: the rows of the lists Co daje and Postep in the new look … failing until the lists hold them
- `f16045b7` feat: the lists Co daje and Postep in the new look … and the view Dokad gone from the lines of the catalog

Files changed, `git diff --stat 04ec2616 HEAD`: `src/browser/maps-screen.css` +6 −2 (comment only), `src/browser/view/catalog-lines.ts` (net −110 lines: the view „Dokąd”, its region type, its folding inputs, `selected`, `CATALOG_VIEWS` and `KNOWN_FORMS` removed; `postepRegion` and `resourceRow` changed), `src/browser/view/map-catalog.tsx` (+35 −22), `tests/view/catalog-lines.test.mjs` (rewritten, 346 lines changed), `tests/view/map-catalog.test.mjs` (128 lines changed). Total 332 insertions, 389 deletions.

## What changed (in the words of the player)

- „Co daje”: a row of a map now holds under the name the line of the facts of the map (the same line the row of that map in „Postęp” holds, the record of D-440 included, warnings in `warning`), and under it the line of the numbers of the resource of its group („≈ {n} z {kafelki} · po {zapas} · +1 co {min} min” or „nie wraca” in `warning`); the icons of the attackers stand at the end of the first line, as in „Postęp”.
- „Postęp”: each region of the data stands with its heading, a region with no open map too, which holds empty places alone; while text is typed only the regions in which the search finds a map stand, with no empty places.
- The view „Dokąd” is gone from `catalog-lines.ts` (no consumer was left: the screen opens on „Krainy” since an earlier slice).

## Checks (command → exit code)

| Check | Result |
|---|---|
| failing cases first: `npm test -- tests/view/catalog-lines.test.mjs` on commit `7049b9ea` | exit 1, 8 of 17 fail (kept in `reports/executor-14-red-run.txt`) |
| failing cases first: `npm test -- tests/view/map-catalog.test.mjs` on commit `7049b9ea` | exit 1, 3 of 14 fail (same file) |
| `npm test -- tests/view/catalog-lines.test.mjs` after the code | exit 0, 17 pass |
| `npm test -- tests/view/map-catalog.test.mjs` after the code | exit 0, 14 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | exit 0, 5 tests OK |
| `npm run typecheck` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests OK |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 5 changed files | exit 0 |
| `node node_modules/eslint/bin/eslint.js` on the 4 changed `.ts`/`.tsx`/`.mjs` files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 143 errors in the whole repository, none in `tests/view/catalog-lines.test.mjs` or `tests/view/map-catalog.test.mjs`; on the base the check reported 157, of which 14 were lines `decision:` of `catalog-lines.test.mjs`. The 143 are other files'. |
| the walk of both tabs in both layouts, `.claude/skills/loop2-play/SKILL.md` | done, see below |

Not run: the full `npm test` (held back, as the handoff gives); no CI file run.

Tests failing after my change that are not the slice's, each measured on the slice's base `04ec2616` in a working copy of it (node_modules linked, `node scripts/build.mjs`, then `node --test <file>`):

- `tests/view/maps-record.test.mjs`: 7 fail after my change, 7 fail on the base too (`TypeError: Cannot read properties of undefined (reading 'querySelector')` at its `factsOf`: the file expects the rows of a list on opening, and the catalog opens on „Krainy”). Slice 26's, as the handoff says.
- `tests/view/account-screen.test.mjs`: 2 fail after my change (`a player with one character … goes from Siedziba through „Mapy”, the row of Skraj lasu and „Wejdź” …` and `a reload at #/mapy/forest stays on Mapy with Las picked …`), the same 2 fail on the base. Not mine; they expect a list of rows on opening, as the record file does.
- `tests/view/maps-screen.test.mjs`: 59 pass.

## Decision lines

Every `decision:` line of the two test files that the foundation check had reported (14 lines in `catalog-lines.test.mjs`) is replaced by a quotation of a binding sentence the case holds: D-325 sentence of the lists (a row of either list … the short demand), D-325 sentence „A row of „Co daje” holds under the name …”, D-325 „A map whose data name a creature for the record …”, D-325 „The search finds the open maps …”, D-149 „In „Co daje” and „Postęp” such a map has no name and no row …”. The two lines that quoted dropped sentences of D-331 and D-327 went with the cases of the folding of „Dokąd” and the old facts order (the facts case now quotes D-325 alone: D-327's binding sentences hold no sentence about the facts of a row).

## Own-work check (section 3)

- Requirement most likely unmet: „Postęp shows each region of the data with its heading, a region with no open map included … an empty place with no name for each map not yet opened … none while text is typed” together with „a row of „Co daje” holds under the name the line of the facts and under it the numbers, in that order”. Check: the cases „„Postęp” gives every region of the data …”, „in „Postęp” each map not yet opened is an empty place … a region with no open map stands …” and „a row of „Co daje” holds under the name the line of the facts … and under it the line of the numbers …” (order of the three children of the row, facts text equal to the row of „Postęp”, record, warning role, icons, no numbers line in „Postęp”). Result: failed first for the expected reasons (red run kept), pass after the code; then the browser (below) agreed.
- Mutations I checked in my head: region filter `rows + empty > 0` removed → the case with the search that finds one map fails; `empty` not zeroed while typing → the search case fails; `…mapRow(context, id)` dropped from `resourceRow` → the relation case fails; the numbers line drawn in „Postęp” → the jsdom case fails; the record not asked for a map whose data name no creature → the existing „asked” case fails.

## The walk (`walkthrough.md`), plan of cases with verdicts

Where: the local game, `npm run local` of this worktree, Chromium through Playwright CLI 0.1.22, address `https://127.0.0.1:<port>` of that start, Windows 11; computer layout at 1280 × 720 (the CLI's ordinary setting) and phone layout at 360 × 740 with touch (`.playwright/cli.phone.config.json`). State composed with the built simulation (one character, solved maps Skraj lasu, Las, Las — głębiej, Las — wataha; a second state with Skraj lasu alone) and sent by the ordinary save request, as the skill gives. A judging of Las — matecznik was made on the page.

What I did not check: a map of data that gives a resource with density 0 (none in the data); the keyboard order of the rows (they are links, covered by the jsdom case of hrefs); another browser than Chromium; the real server with a real mail; the record after a judging of the second state (the lair is not open there).

| Case | By what | Verdict |
|---|---|---|
| „Postęp”, computer, no text: heading `Las · 4 z 15`, `Zbocze · 0 z 6`, `Pustkowie · 0 z 8`; facts under each name; icons at the end of the first line; 19 empty places as dashed `text-disabled` lines | browser, DOM read + screenshot | right |
| „Postęp”, a region with no open map (second state): `Zbocze · 0 z 6` and `Pustkowie · 0 z 8` stand with 0 rows and 6 and 8 places | browser, DOM read + screenshot (phone) | right |
| „Postęp”, text typed (`wataha`, `mech`): only `Las · 4 z 15` stands, the found rows only, 0 places; `xyz` gives „Nic nie pasuje do „xyz”.” in `rgb(184,169,150)` = `--text-secondary` | browser, DOM + computed style | right |
| „Co daje”, no text: 7 groups with icon, name and count; each row name, facts line, numbers line (`≈ 8 z 25 · po 15 · nie wraca` with „nie wraca” in warning orange, `≈ 10 z 25 · po 6 · +1 co 60 min`); circle filled for solved maps | browser, DOM + screenshot, both layouts | right |
| „Co daje”, text typed: `mech` keeps the one group, `Skraj` keeps `Skraj lasu` in `patyk` and `jagoda` (two groups), `xyz` gives the sentence | browser, DOM | right |
| the record of Las — matecznik after a judging (0 z 12): „niedźwiedź: 0 z 70” last of the facts line in both lists, in `text` (`#e7dccd`), and in no numbers line | browser, DOM + computed colour | right |
| phone layout, both tabs, three text states: rows ≥ 48 px high (`controlsSmallerThan48` empty), nothing outside the window, page does not scroll to the side | browser, measure of the skill | right for the rows; see the two items below |
| the console | browser | no `uncaught` or `saved-game-load` lines; the one error of the first load is the 401 of the account request before sign-in |
| side observation | | see "Errors outside the task's scope" |

Screenshots were looked at; no place for screenshots shown to the human is used (none was asked): they stood in the directory for working copies and were removed.

## Errors outside the task's scope

1. At a page area 360 px wide the tab bar „Krainy / Co daje / Postęp” holds 348 px of content in a 344 px box (`div.tab-bar content 348 > box 344`, and the same for its parents `div.maps-catalog`, `div.screen`, `div.maps-screen-host`, `main.app-main`), found by the measure of the skill; the page itself does not scroll to the side. The bar is the head of the screen (slices 13 and earlier); I did not touch it. Not measured on the base.
2. `span.maps-catalog-state` has content 13 > box 12 at 360 px (the glyph „●” or „○” is a pixel wider than its column); it spills into the gap beside it, invisible. Rule `.maps-catalog-state` and the column `var(--space-m)` are old; the same in the base.
3. `tests/view/maps-record.test.mjs` (7 cases) and 2 cases of `tests/view/account-screen.test.mjs` fail on the base; they expect rows of a list on opening of the catalog, which opens on „Krainy”.

## Choices made

- **Icons in a row of „Co daje”.** The *Goal* names the circle, the name and the two lines; the styleguide, „The screen Mapy”, gives for the row of a map in both lists the icons of the attackers at the end of the first line, so a row of „Co daje” holds them. Rejected: a row of „Co daje” with no icons. Cost if wrong: one `.maps-catalog-icons` span to remove and one assertion.
- **A region that holds no map in the data stands nowhere** in „Postęp” (the old case with the region `"Inne"` kept as „a region that holds no map in the data stands nowhere”). Rejected: a heading `Inne · 0 z 0` over nothing. Cost if wrong: one filter.
- **Removed from `catalog-lines.ts`:** the view „Dokąd”, `DokadRegion`, the inputs `unfolded`, `foldedInSearch`, `selected`, the row field `selected`, the export `CATALOG_VIEWS` and the constant `KNOWN_FORMS`. The only consumer outside the tests was `map-catalog.tsx`, which passed empty values. The test that the three views come in order is replaced by the test that importing the module touches no DOM.
- **A row of „Co daje” is the row of „Postęp” plus two fields** (`CatalogResourceRow = CatalogMapRow & {spread, renewal}`), so the facts, the icons and the record come from one function, `mapRow`; the component draws one `MapRowItem` for both lists and `ResourceNumbers` as the third line. Rejected: a second row type with its own facts, which could drift from „Postęp”.
- No CSS rule was added: the numbers line takes `.maps-catalog-facts` (display block, `text-secondary`, detail size); `.maps-catalog-numbers` is the hook of the tests. Only the comment above the row was updated.
- The `Co daje` record is asked once per row (a map under four resources asks four times); the answer is the same, the cost is a read of a cache.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md` (named by the method, not by the handoff) — read for the own-work check of a screen.
- `.the-way/elements/decisions/template.md`, sections "Binding sentences" and the line `decision:` — read to write the quotations (the form and the rule that the quotation begins at a sentence start).
- D-331, D-327, D-440 (their binding paragraphs, by `sed`) — to see whether the quotations of the old lines had a counterpart.
- `rg` for the other places (see below); `foundations/decisions.md` lines of D-416 not read.

## Other places that state what changed

Searched (`git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` with `\s+` where a phrase breaks): `Dokąd|dokad|Dokad|CATALOG_VIEWS|foldedInSearch|DokadRegion|ResourceRowItem`, `nic nie jest otwarte`, `stoi wcale`, `three views|trzy widoki|views of one list`, `selected row|picked row`, `catalog-lines|catalogLines`. Found: only the comments I rewrote in `catalog-lines.ts`, `map-catalog.tsx` and `maps-screen.css` (changed, all in my *Change*), the case `„Dokąd” is gone` in `tests/view/map-catalog.test.mjs:183` (correct as it stands: it asserts the tab is not there), and `guidelines/styleguide-browser-view.md:1448` (the record „nie stoi wcale” before a first judging, unrelated). The styleguide text of the lists (lines 1443–1448) already says what the code now does. `tests/view/maps-record.test.mjs:119–122, 168–173, 240–274` and `tests/view/account-screen.test.mjs:4362, 4651` read `.maps-catalog-name` / `.maps-catalog-facts` / `.maps-catalog-record` of the rows: outside my *Change*, Slice 26's and failing on the base as said; the selectors stay valid in the code. Changed outside my *Change*: none.

## Unread material

- The plan beyond my slice and the *Foundation entries* rows 1, 5, 7, 10, 11 and 44: the handoff names the rows but not their text, and I do not open the plan; I found the lines to change by the foundation check's reports (14 lines in `catalog-lines.test.mjs`).
- `guidelines/testing.md`: read whole in three parts (lines 1–165, 166–511).
- The mockup and the notes of the agreed look: my *Read* names no range of them (the slice says „no new mockup”), so I read none; I measured the look against the styleguide text (lines 1443–1448) and the existing row look, not against a mockup.
- Everything else named by the handoff and the slice was read whole (D-325, D-149, D-134, D-464, D-466, task passages 37–43, 250, 628, the styleguide range 1359–1558, `coding.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`, `walkthrough.md`, `slice.md`, `SKILL.md`, `ui_check.md`, `loop2-play/SKILL.md`).

## Searches not found or unclear

- The text of the *Foundation entries* rows 1, 5, 7, 10, 11 and 44 is not in the handoff: unclear which sentences those rows quote; I followed the foundation check's reports instead.
- No binding sentence in D-327 or D-331 holds the order of the facts of a row or a fold of solved maps; the old lines quoting such a sentence had no counterpart in the current entries and were dropped with the cases (the facts case quotes D-325).
- The slice's *Goal* does not say whether a row of „Co daje” holds the icons of the attackers; the styleguide does (both lists), so I added them (see Choices).
- In „Postęp”, a region of the list `regions` that holds no map in the data: the *Goal* says „each region of the data”, which does not say what a region with no map at all shows; I chose nothing.

## Working copies

- `.runs/executor-14/` (the base worktree of `04ec2616` with `node_modules` as a junction, the composed state files, the probe scripts, the screenshots): removed with `git worktree remove --force` and `git worktree prune` (the junction removed first with `rmdir`, so the main `node_modules` stands; checked), then `rm -rf` of the directory; `.playwright-cli/` removed; the red and green run files under `.runs/` removed. Remainder: none.
- `.runs/checks/slice14-console.txt` (the saved console of the browser, one line: 0 messages) stays for the cycle, as the skill gives. `reports/executor-14-red-run.txt` stays beside this report.
