# Executor report — slice 16 (`make-change`, a slice), task `mapy`: the page of a map

**Status:** `done with concerns`. Concerns (details under *Concerns and choices*): hint 1's frame covers the heading and the first character in the narrow right column (a result of the layout, Slice 20 re-places the hint); the pieces of an item stand twice on Zbocze (a bar and a row), because the entry lists both and the mockup draws neither; three `decision:` lines of the old „Wejdź — wybierz postać” bar were removed since no sentence holds that bar now; three files outside the *Change* were touched (listed below).

## Commits (branch `task/mapy`, base `26a6a6d8`)

- `7d81f230` test: the page of a map under its address in place of the catalog … failing until the page is drawn — `tests/view/map-page.test.mjs` (new), `tests/view/maps-screen.test.mjs`.
- `cbb04a2c` feat: the page of a map in place of the card … — `src/browser/view/map-page.tsx` (new), `src/browser/view/map-card.tsx` (removed), `src/browser/view/maps-screen.tsx`, `src/browser/maps-screen.css`, `src/browser/view/map-lines.ts`, `src/browser/tokens.css`, `src/browser/view/region-strips.tsx`, `tests/view/map-lines.test.mjs`, `tests/view/map-page.test.mjs` (three expectations of my own first test corrected, below), `tests/view/maps-record.test.mjs`, `tests/view/account-screen.test.mjs`.
- `7d7ec823` fix: the bars of Cel in one column of words as wide as the longest … — `src/browser/maps-screen.css` (found in the walk).
- `50da7a14` test: the track of a bar of Cel in highlight — `tests/view/map-page.test.mjs`.

Whole slice against the base (`git diff 26a6a6d8..HEAD --stat`): 12 files, 1152 insertions, 1080 deletions. Per file (added / removed): `maps-screen.css` 188/112, `tokens.css` 3/1, `map-card.tsx` 0/243, `map-lines.ts` 18/79, `map-page.tsx` 224/0, `maps-screen.tsx` 60/59, `region-strips.tsx` 14/4, `account-screen.test.mjs` 1/1, `map-lines.test.mjs` 3/92, `map-page.test.mjs` 619/0, `maps-record.test.mjs` 3/3, `maps-screen.test.mjs` 19/486.

## Checks (command, exit code)

Failing run first (before `map-page.tsx` existed, on `7d81f230`): `npm test -- tests/view/map-page.test.mjs` exit 1, 13 of 13 failing at their assertions (`the page holds .map-page-hero: expected a true value, got null` and the like); `npm test -- tests/view/maps-screen.test.mjs` exit 1, 2 of 53 failing (the page stands in place of the catalog; the cards of the page in the stack). Both outputs are in `.runs/task-cycles/mapy/reports/executor-16-red-run.txt` (each ends `exit 1`). Three expectations of my own test were wrong, not the code, and I corrected them in `cbb04a2c`: a map named in the case was solved by my own helper (the tag read „✓ rozwiązana” where the case wanted „● czeka”, twice: the helper listed the map itself among the solved ones), and the stone's icon is `rock.svg` (checked in `assets/icons/` and `RESOURCES`), not `stone.svg`.

After the change, all at the head `50da7a14`:

- `npm test -- tests/view/map-page.test.mjs`: exit 0, 13 pass.
- `npm test -- tests/view/maps-screen.test.mjs`: exit 0, 53 pass.
- `npm test -- tests/view/screen-address.test.mjs`: exit 0, 68 pass.
- `npm test -- tests/view/end-window-game.test.mjs`: exit 0, 27 pass.
- `npm test -- tests/view/map-lines.test.mjs`: exit 0, 18 pass.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK; also `test_design_token_sources.py` (2 OK) and `test_design_token_contrast.py` (5 OK) after the token edits.
- `npm run typecheck`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 OK.
- `node node_modules/prettier/bin/prettier.cjs --check` on the 11 changed files: exit 0 (it showed `map-page.test.mjs` unformatted once before I ran `--write`; the passing run is the one above). `node node_modules/eslint/bin/eslint.js` on the changed TS/JS files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 105 errors; **no error is about `tests/view/map-page.test.mjs` or `tests/view/map-lines.test.mjs`, and none about D-325, D-327, D-133, D-134, D-328 or D-333 in `tests/view/maps-screen.test.mjs`**. On the base (a working copy of `26a6a6d8`, same command): exit 1, 126 errors, of which 80 lines about `maps-screen.test.mjs` (59 now); the diff by quotation shows only the D-133 (2), D-134 (1), D-327 (14) and D-328 (4) reports gone, so the 59 left are D-329, D-489, D-490, D-170, D-180, D-217, D-243, D-244, D-274, D-287, D-440, D-441, D-188 and D-53 lines of the section „Kto idzie”, which the later slices re-point.
- Tests of the code I touched, each against the base measured in a working copy of `26a6a6d8`:
  - `tests/view/hints-maps-screen.test.mjs`: exit 1, 1 fail / 7 pass; base 8 pass. **Announced** by the *Goal* (hint 1 is looked up in `.maps-card-area`, which is gone); Slice 20 rewrites it.
  - `tests/view/maps-record.test.mjs`: exit 1, 7 fail / 3 pass; **the same 7 fail on the base** (not this slice's; the file reads the old catalog's rows). One of its three passing cases read the old card's part „Czyha”, so my change broke it, and I re-pointed the two helpers `part` and `cardRecord` (3 lines) to the page's classes; it passes again.
  - `tests/view/account-screen.test.mjs`: exit 1, 2 fail / 133 pass; **the same 2 fail on the base**. One passing case read `maps-card-name`; I changed that one selector to `map-page-name`.
  - exit 0: `catalog-lines`, `character-screen`, `chest-lines`, `chronicle-game`, `end-window`, `end-window-lines`, `headquarters-screen`, `icons`, `item-details`, `judging-lines`, `knowledge-facts`, `knowledge-screen`, `menu-bar`, `shared-controls`, `uncaught-failure`, `judging-cache-gear`, `judging-cache-page`, `screen-registry`, `screen-focus`, `maps-scroll`, `region-strips`, `map-catalog`.
- Not run: the full gate (`npm test` with no file argument), the CI, and the ruff/shellcheck quality checks of the venv (held back / not in the *Checks*). No command ran over 15 minutes.

## The page's design, in short

- `src/browser/view/map-page.tsx` draws the page from the pure lines of `map-lines.ts`; `MapPage` takes `{ mapId, solved, record, side }` and draws, in this order of the document: the picture (`regionPictureStyle`, a function I extracted from `region-strips.tsx` so the strip and the page share the file name and the 1344 × 200 size) with the labels over it, then `.map-page-columns` holding `.map-page-main` (Cel, the pair Teren + Co tu jest, Odbiera) and `.map-page-side` (the section „Kto idzie”, which `maps-screen.tsx` gives it, now a card of its own, `card maps-who`).
- The words come only from `map-lines.ts`; the page names no map, region, resource or creature. `stateTag` gives the tag and its role; the attacker's name, strength, odds and record are separate elements; the record of D-440 is drawn as the old card drew it (the tests of it are Slice 26's).
- `map-card.tsx` is removed; the old words of the card gone from `map-lines.ts`: `CardHeading`, `cardHeading`, `demandRows`, `AttackerLines.head`, `TableRow.icons`; `CardLine` renamed `PageLine`. The four old-card cases of `tests/view/map-lines.test.mjs` are removed with them.
- Tokens: `--map-hero-name-colour` (`#ffffff`), `--map-hero-region-colour` (`#e9e1d6`) and `--map-hero-shade-stop` (`50%`), each with its `Source:` (mockup M lines 99 and 101); `--font-size-map-card-title` removed, since nothing reads it any more (the name of the map takes `--font-size-title`). The dark shadow of the three labels reads the existing `--map-node-label-shadow`: the mockup draws none on the page's top and D-272 asks for the same dark shadow as on the labels of a strip.

## Own-work check

- **Requirement** most likely not met: task To do 9 and D-327, „a part the map lacks stands nowhere” and „each number comes from the map's data”, on every map of the game, not on the five of my cases.
- **Check:** a probe (`.runs/task-cycles/mapy/reports/executor-16-probe.test.mjs`, run from a directory two levels under the worktree root with `node --test`, since it imports `../../tests/view/page-document.mjs`; the copy I kept sits one directory deeper, so adjust the two relative imports) mounts the screen once and draws the page of every one of the 29 maps of the data with every map solved, and for each map compares with its data: the number of bars with the requirements of its solving condition, the row of the pieces with `backpackItem`, the number of resource rows and of attacker rows, „Odbiera” standing exactly where a cap or a suppressed skill stands, the name, the region and the tag.
- **Showed:** 29 pages checked of 29, no difference (`pages checked: 29 of 29`, exit 0).
- Mutations I considered and the cases that catch them: tag roles swapped (the tag case, the violation D-327 names); the picture of another region or at a fractional size (the picture case); „Odbiera” inside the pair or on a map that takes nothing (the Odbiera and the places cases); a wolf name not in `danger` (the „Co tu jest” case); a bar for a requirement the condition lacks or out of order (the Cel cases); the track not in `highlight` (added in `50da7a14`); a hold row with no icon or no sentence (the Zbocze case). Not caught by any test: the length of the right column (380 px) and the heights of the picture (180 / 120 px), which are values of the token file and the browser's to show (checked in the walk).

## Walk (`walkthrough.md`)

What the change alters, in the user's words: under a map's address the player sees, in place of the old card, the picture of the region with the name of the map, its state and the region on it, then „Cel” with a bar for each requirement, „Teren”, „Co tu jest” side by side, „Odbiera” under them where the map takes something, and the section „Kto idzie” in a column on the right (under the parts on a phone). Shared code touched: `regionPictureStyle` (the strip of each region), `.maps-who` (now a card), the card CSS the catalog's warnings used (`.maps-card-warning`, kept).

Where: the running game on this computer, `npm run local` (https, Chromium through Playwright CLI), a made-up account at `example.test`, 1280 × 720 (mouse) and 360 × 740 (the phone file, touch), on Windows 11. States composed with the game's own functions and sent by the page's save request (as `loop2-play` gives): two characters with Skraj lasu, Las, Las — głębiej, Las — wataha and Las — jar solved, and, for the completion, a map run of Las at streak 477 that the page resumed.

| Case | By what | Verdict |
|---|---|---|
| A circle opens the page at the top of the window, with the picture and the name in sight (row 8): from the catalog scrolled by 150 px, a click on the circle of Skraj lasu | 1280 and phone, `scrollY` before and after, `getBoundingClientRect` of the picture | passes: scroll 150 → 0 (120 → 0 on the phone); the picture's top at 108 px (204 px on the phone, under the wrapped bar), the whole picture inside the window |
| Skraj lasu: picture of Las at twice its pixels, name, tag, region; Cel with one bar; Teren; Co tu jest with two resources and no creature; no Odbiera | 1280, screenshot + computed style | passes: picture 180 px high, `background-size 1344px 200px`, `repeat-x`, position `0% 50%`; name 24 px; tag „✓ rozwiązana” in `positive` (Skraj lasu is solved in the composed state); the right column 380 px wide, the left 852 px |
| Las — głębiej (a creature, the opener): two bars in the order of the header, the wolf in `danger` with its numbers | 1280, screenshot | passes: „Passa 0 / 9 h”, „Pokonane napaści 0 / 2”; „wilk” in red with „24 zdrowia · cios 7” and the odds line |
| Zbocze (the stones): bar, row with the icon, the sentence of the same minute, a stone that does not renew | 1280 and phone, screenshot | passes; „● czeka” in `accent`; the stone's „nie odnawia się” in `warning`; „krok 8 min — drożej niż zwykle” |
| A map with „Odbiera”: Martwa strefa (six suppressed skills), Pustkowie (cap 10, streak in minutes), Las — matecznik (cap 0) | 1280 screenshot of Martwa strefa; page text of the two others | passes: Odbiera across the whole left column under the pair, each line in `warning`; „Passa 0 / 196 min” on Pustkowie; „wnosisz najwyżej 0” on Las — matecznik; no „bez ognia” row on Martwa strefa (37 °C) |
| The phone layout: one under another in the order Cel, Teren, Co tu jest, Odbiera, then „Kto idzie”; 24 px title; picture 120 px | 360 × 740 with touch, screenshots of Zbocze (two scroll places), the measure of `loop2-play` on Zbocze, Martwa strefa, Las — głębiej | passes: `scrollsToTheSide` false, no content wider than its box, nothing outside the window, no control under 48 px; computed title 24 px, picture 120 px |
| „Otwarte: {mapa} →” after a completion lands on the page (D-53, D-132) | 1280: resumed the composed run, it completed, clicked „Otwarte: Las — głębiej →” | passes: `#/mapy/forestDeep`, `scrollY` 0, the picture's top at 108 px, tag „● czeka”, no „Minuta” on the page |
| A map whose opener is unsolved still draws no page | 1280, `#/mapy/slope` with Las — głębiej unsolved | passes: no page and no catalog (the address reads as Siedziba, as `page-address-fragment` has it) |
| „← Mapy” from a page | 1280, click | passes: `#/mapy`, the catalog stands, no page |
| The console | `console debug` and the console files | no line `uncaught` or `saved-game-load`; no error but the account request's 401 before the sign-in |
| Side observation | — | the hint covers the heading, below (concern 1) |

What I did not check: „← Mapy” returning to the catalog's place in the vertical (the place is kept by `useVerticalPlace`, which I left as it was; `tests/view/maps-scroll.test.mjs` passes); the dimmed circle and the strips (other slices); the card „Wyślij na wyprawę” (Slice 18); the record of D-440 on the page in the browser (Slice 26's) — the page draws it as the old card did and no case of mine reads it; the page at a width between 360 and 1280 px beyond the 1100-px window of the measure I did not take; mouse hover on the page (it has no control of its own).

What fell wrong: the bars of „Cel” stood in a column half as wide as the card, so the tracks began far from their words; corrected in `7d7ec823` (the column is as wide as the longest words, the words keep the 120 px of the token as their least width), re-measured: words 161 px, tracks begin at the same left edge in both rows, test: the track's role (`50da7a14`); the width is a thing the browser shows and no jsdom case reads. Requirements left to later slices: the card „Wyślij na wyprawę” and the bar of the phone (Slices 18, 21), hint 1 on the card (Slice 20), the record on the page (Slice 26). Errors outside the task's scope: none found.

Screenshots, in the public repository `mariusznazar/screenshots`, branch `loop2/mapy`, commit `c923302ecdb165901c4171ec291bf54f3eafc4ef` (I looked at each; they show only the made-up account's game, no address or password):

- ![Las — głębiej at 1280 px: the picture, two bars, the wolf in danger](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-forestDeep-wide.png?raw=true)
- ![Martwa strefa at 1280 px: Odbiera across the left column under the pair](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-deadZone-wide.png?raw=true)
- ![Zbocze at 1280 px: the bar and the row of the stones](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-slope-wide.png?raw=true)
- ![Zbocze at 360 px: the top](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-slope-phone.png?raw=true)
- ![Zbocze at 360 px: Teren and Co tu jest one under the other](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-slope-phone-2.png?raw=true)
- ![Las — głębiej after „Otwarte: Las — głębiej →”, at the top of the window](https://github.com/mariusznazar/screenshots/blob/c923302ecdb165901c4171ec291bf54f3eafc4ef/loop2/mapy/slice16-page-after-completion-wide.png?raw=true)

The mockup measured against the game (values in the mockup → in the game): picture 180 px → 180 px, phone 120 px → 120 px; right column 380 px → 380 px; the page's title 24 px → 24 px at both sizes (the mockup's phone gives 22 px, which the task's To do 8 replaces by 24 px); the gradient to `rgba(0,0,0,.85)` at 50 % → the same, from tokens; the text colours `#fff` and `#e9e1d6` → tokens of the same values. The picture is a real region picture at twice its pixels, not the mockup's CSS filter. Console files saved to `.runs/checks/slice16-console.txt` and `.runs/checks/slice16-console-files.txt`.

## Concerns and choices

1. **Hint 1 covers the heading „Kto idzie” and the first character in the right column** (side observation of the walk, 1280 px, both sizes of the hint's frame: three lines of text at 380 px). The frame grows upward from the list „Program:” and in the narrow column reaches the heading and the character's name and line; the player must close it to read them. Not corrected: the hint belongs to Slice 20 (its test is announced failing, and the card replaces the section). Cost if left: until Slice 20, a new player's first page of a map has the heading hidden behind the hint.
2. **The pieces of an item stand twice on Zbocze** — the bar „Kamień w plecaku 0 / 10” and the row „10 × kamień w plecaku” with the icon and the sentence. Mockup M (305–321) draws neither the bar nor the row of pieces: its „Cel” holds the goal and the bars of a streak and of wolves only, so your rule „where it draws both, both; where one, one” leaves the question open. I followed the entry: D-327 says „a bar for each requirement … the pieces of an item with the item's icon and …” and its *Verification* lists „a bar at zero for each requirement” and „the row of the pieces” apart, and the styleguide's *Good* example holds the row under the bars. Rejected: bar only (drops the icon and the sentence the entry requires), row only (D-327 gives a bar for each requirement). Cost if wrong: one line of `goalBars` or one block of `Goal` in `map-page.tsx`.
3. **Three `decision:` lines removed from `tests/view/maps-screen.test.mjs`** (the cases of the bar „Wejdź — wybierz postać”, lines quoting the removed D-327 sentence „… stands in a bar pinned at the bottom of the screen …”): D-327 no longer holds that bar (the phone bar of D-329 is another thing) and no other sentence does, so the three cases hold no sentence now; I kept the cases and rewrote their comments to say what they catch. They go with the bar (Slice 18/21).
4. **The tag is a label with a shadow, not the mockup's chip.** The mockup draws „✓ rozwiązana” / „● czeka” as a chip with a frame and the background `highlight`; D-272 gives the tag as a short label „in its own colour” with a dark shadow on the dark layer, and I followed the decision. Cost if wrong: a few lines of the sheet.
5. **Files touched outside the *Change*:** `src/browser/view/region-strips.tsx` (`regionPictureStyle` extracted and used by the strip, 14/4 lines; the alternative was to copy the 672 × 100 size and the file path into the page), `tests/view/maps-record.test.mjs` (two helpers, 3/3 lines) and `tests/view/account-screen.test.mjs` (one selector, 1/1), the two tests so that cases that passed on the base keep passing. Rejected for them: leaving them red (a slice must not break a passing test no *Goal* announces).
6. `.maps-card-warning` stays in the sheet beside `.map-page-warning`, because `map-catalog.tsx` writes it on the warning facts of a row and `map-catalog.test.mjs:518` reads it; renaming it is that file's.
7. Right column: „Kto idzie” now stands in a card of its own (`card maps-who`) and the old rules of its top border and margin are gone.

## Reaches beyond the dispatch

- `src/browser/view/region-strips.tsx` (lines 1–150 and 240–360), to take out the picture's style (why: the page's picture and the strip's are one thing).
- `src/browser/view/maps-choose-bar.tsx` (80 lines), `src/browser/styles.css:225–400`, `src/browser/view/map-catalog.tsx:1–110`, `tests/view/maps-scroll.test.mjs:1–120`, `tests/view/map-catalog.test.mjs` (a grep), `tests/view/hints-maps-screen.test.mjs:105–135`, `tests/view/maps-record.test.mjs:105–135, 258–298` and `tests/view/account-screen.test.mjs:4330–4440, 4640–4660`: to see what read the card's classes and which of those tests passed on the base.
- `src/browser/sim/data/maps.ts`, `items.ts`, `skills.ts`, `creatures.ts` (greps and a probe): the expected values of the cases are written from the data by hand (§ „Unread material”).
- `.the-way/elements/common/foundation_check.py:55–120`, the rule of a quotation; `.the-way/task-cycle/change/ui_check.md`; `.claude/skills/loop2-play/SKILL.md` (whole); the rules the hooks of the session gave me (`scripts.md`, `git.md`).
- `tests/view/end-window-game.test.mjs:224–290` and `tests/sim/program-fixture.mjs`, to build the state of the completion in the walk.

## Other places that state what changed

Searched, from the repository's root in Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` with `\s+` between the words, for `map-card.tsx`, `MapCard`, `maps-card-area`, `card of (a|the|each|every) (open )?map`, `map card`, `cardHeading`, `demandRows`, `maps-card-(name|part|state|heading|row|entry|column|goal|table)`, and by their single words „Żąda”, „Czyha”, „Leży tu” and `font-size-map-card-title` over `src` and the guidelines.

- **Changed, in my files:** `src/browser/view/maps-screen.tsx` (the header comment and four comments that said „card”, `cardMap` renamed `pageMap`), `src/browser/maps-screen.css` (the header, the comments of the screen, the page, „Kto idzie” and the phone block; the bar's comment, which described the bar „as it stood at the right of the card's heading”), `src/browser/view/map-lines.ts` (the comments of `solvingSentence`, `goalSentence`, the resource and attacker types, `holdRow`, the two functions of „Co tu jest”: they named „Żąda”, „Leży tu” and „Czyha”), `src/browser/tokens.css` (the token of the card's title removed).
- **Named, not changed (outside my *Change*; each states the old card as what holds today):**
  - `src/browser/sim/data/maps.ts:80` — „the card of the map shows it in its part „Żąda” (D-133)”: it is „Cel” of the page now.
  - `src/browser/view/end-window.tsx:47`, `src/browser/view/run-screen.tsx:75`, `src/browser/view/run-entry.ts:152`, `tests/view/end-window-game.test.mjs:938` — „opens the card of the map named”: the page.
  - `src/browser/styles.css:236` — „the list of maps and the card of the map picked” (the description of Mapy's two columns, already stale before this slice).
  - `src/browser/knowledge-screen.css:90`, `src/browser/kitchen-sink/control-samples.tsx:622` — „on the card of a map”.
  - `src/browser/sim/game.ts:535`, `src/browser/sim/programs.ts:499,772`, `src/browser/sim/types.ts:690` — „„Kto idzie” on the card of a map”: „Kto idzie” stands on the page of a map, in its right column; the card „Wyślij na wyprawę” replaces it in Slice 18.
  - `src/browser/sim/data/hints.ts:18`, `src/browser/view/hint-moments.ts:40,67`, `src/browser/view/hint-tracker.ts:285`, `tests/view/state-store.test.mjs:452–454` — „the card of a map” as the moment of hint 1 (the moment's identifier is `mapCard`).
  - `tests/view/account-screen.test.mjs:4359,4655` (`maps-card-name`, in two cases that fail on the base too), `tests/view/maps-record.test.mjs:178–194` (`maps-card-attacker`, `maps-card-entry-head`, in a case that fails on the base too), `tests/view/hints-maps-screen.test.mjs:126` (`.maps-card-area`, announced).
  - Many `decision:` lines of `tests/view/*.test.mjs` quote sentences of D-170, D-217, D-243, D-244, D-287, D-329 and D-489/D-490 that name „the card of a map”; they are the quotations of the later slices.
  - `guidelines/coding-browser-module.md` lists neither `map-card.tsx` nor `map-page.tsx` (the table of files was audited before `map-catalog.tsx` and `region-strips.tsx` too); I added no row.

## Unread material

- `guidelines/testing.md`: read whole, in three reads (lines 1–165, 166–511).
- `tests/view/maps-screen.test.mjs`: read 1–1150 (the ranges named, and to the end of the first case of „Kto idzie”); lines 1150–3111 (the cases of the characters and the judging) not read, only listed by their titles and searched by selectors.
- `tests/view/map-lines.test.mjs`: read by greps and the ranges 1–40, 395–420 and 535–553; the other cases not read whole.
- `src/browser/view/region-strips.tsx`: read 1–150 and 240–360 of 410 lines; `src/browser/tokens.css`: read 1–30 and the greps of the values of Mapy.
- `tests/view/maps-record.test.mjs` and `tests/view/account-screen.test.mjs`: read only the ranges under *Reaches*.
- `foundations/decisions.md`: D-325, D-327, D-133, D-134, D-328, D-333, D-272 whole; the entries D-329, D-499, D-40 and D-149 were not read (the quotations of D-499 and D-40 kept from the old case, which the foundation check accepts; the tag's role and the card come from D-327).
- `.runs/task-cycles/mapy/plan.md`: the *Foundation entries* table (lines 1–80) and my slice as the handoff gives it; the rest not read. `.runs/task-cycles/mapy/task.md`: lines 40–50 and 612–622; the rest not read.
- `guidelines/styleguide-browser-view.md`: 1359–1558 whole; the rules it points to (Roles, Contrast, „Every value with its source”) not read.

## Searches not found or unclear

- The orchestrator's rule for the pieces of an item („where the mockup draws both, both; where one, one”) names no case where the mockup draws none; D-327 gives a bar and a row (concern 2).
- No sentence of the foundation holds the old bar „Wejdź — wybierz postać” of the page any more (concern 3).
- The mockup's „tag” is a chip and D-272's is a label with a shadow (concern 4).
- Where the foundation says whether „Teren” and „Co tu jest” stand at equal heights in the pair: it says nothing; they stretch to the taller one, as the mockup's grid does (`.facts`, no `align-items`).
- Whether the hint's frame is to stand off the heading in the narrow column (concern 1): no sentence says; D-482 says the frame „moves nothing and covers a part of what lies under it”.

## Working copies

- `.runs/executor-16/base` — a worktree of `26a6a6d8` with junctions to this worktree's `node_modules` and `.the-way`, made to measure `hints-maps-screen`, `maps-record`, `account-screen` and the foundation check on the base; both junctions taken off with `rmdir` (targets checked still there), then `git worktree remove --force` and `git worktree prune`; removed.
- `.runs/executor-16/` (probe, composing scripts, red-run copies, final outputs) removed; the red runs are kept in `reports/executor-16-red-run.txt` and the probe in `reports/executor-16-probe.test.mjs`.
- `.playwright-cli/` (screenshots and session files, the original files moved to the screenshots clone first) and `.runs/screenshots/` (the clone of the screenshots repository) removed; the browser was closed with `playwright-cli close` and the game stopped with `npm run local:stop` (1 start). `.runs/checks/slice16-console*.txt` stay by the rule of `loop2-play`.
