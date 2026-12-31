# Report of the one author — zakladka-mapa-na-telefonie

## Status

done

## Commits

- `4e42b2917` feat: give the drawing of the map its own tab on a phone (branch `task/zakladka-mapa-na-telefonie`, base `fb2698582`; not pushed)

## Files changed (added / removed lines)

- `.agents/skills/loop2-play/SKILL.md` 3/2, `.claude/skills/loop2-play/SKILL.md` 3/2
- `foundations/decisions.md` 28/9
- `guidelines/styleguide-browser-view.md` 2/2
- `src/browser/kitchen-sink/run-control-samples.tsx` 2/1
- `src/browser/run-screen.css` 3/2
- `src/browser/sim/data/hints.ts` 7/1
- `src/browser/view/chronicle.ts` 2/2, `map-card.tsx` 4/1, `run-screen.tsx` 8/4, `tabs-area.tsx` 6/5, `world-area.tsx` 17/10
- `tests/sim/hints.test.mjs` 1/1
- `tests/view/chronicle-picks.test.mjs` 7/0, `fed-row.test.mjs` 1/1, `run-screen-phone-acts.test.mjs` 3/3, `run-screen-phone-look.test.mjs` 12/11, `run-screen-phone.test.mjs` 55/16, `world-area.test.mjs` 5/1, `world-goods-look.test.mjs` 2/1, `world-goods.test.mjs` 2/1

## The tab's name

In product code the word of the tab is written once: `TERRAIN_TAB_NAME` in `src/browser/sim/data/hints.ts` (the simulation data cannot import from the view). The phone tab (`run-screen.tsx`), the computer tab (`tabs-area.tsx`), the kitchen-sink sample and the discovery hint take it from there. Changing the constant therefore renames the computer tab too.

A new name would also have to go into:

- Tests with the literal: `tests/sim/hints.test.mjs`; in `tests/view/`: `run-screen-phone.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs`, `run-screen.test.mjs`, `tabs-area.test.mjs`, `shared-controls.test.mjs`, `fed-row.test.mjs`, comments of `chronicle-picks.test.mjs`; the lines `decision:` that quote D-515 and D-1420 (and any other sentence that names the tab).
- `foundations/decisions.md`: D-1420, D-515, D-276, D-282 (Verification example), and the decisions of the computer tab D-19, D-311, D-346. Other „Teren” in the log (the card of the map page, the category of conditions) is a different thing.
- `guidelines/styleguide-browser-view.md` (the two lines of the phone layout and the passages on the computer tabs), both copies of the skill `loop2-play`.
- Code comments in `chronicle.ts`, `run-screen.tsx`, `tabs-area.tsx`, `world-area.tsx`, `run-screen.css`.

## Screenshots (360 x 740)

- ![Zakładka „Teren” z zaznaczonym kafelkiem i tabelą, przy 12 grupach programu](https://github.com/mariusznazar/screenshots/blob/2809c710209b99308ecc1c681d38ec1b523b8248/loop2/zakladka-mapa-na-telefonie/telefon-zakladka-teren.png?raw=true)
- ![Zakładka „Plecak” bez rysunku i tabeli](https://github.com/mariusznazar/screenshots/blob/2809c710209b99308ecc1c681d38ec1b523b8248/loop2/zakladka-mapa-na-telefonie/telefon-zakladka-plecak.png?raw=true)

Both were looked at; they show the made-up character of a local start and no address. They match variants 1 a and 2 a of the mockups.

## Checks

First runs that failed:

- Tests written first, on the base code: `node --test` on `tests/sim/hints.test.mjs` and the phone view files: exit 1, 11 of 103 failed, each on an assertion or a missing „Teren” tab. `chronicle-picks` passed on the base, as expected: the memory already keeps any pick, so its new case protects behaviour and did not fail first.
- After the code: the same plus `map-window`, `run-screen`, `tabs-area`, `run-header-phone`: exit 1, 169/170. The new test of the mark ran before any tile was in the table; fixed in the test.
- That mark test was then run against the code broken on purpose (`setHovered(null)` left on „plecak”): failed, `expected 0, got 2`; restored.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one quotation of D-515 in `run-screen-phone-look.test.mjs` still had the old sentence; fixed.
- `npx prettier --check` on the changed files: exit 1, two test files; formatted.

Final runs:

- `node scripts/build.mjs`: exit 0.
- `node --test --test-concurrency=2` on `tests/sim/hints`, `tests/view/run-screen*`, `chronicle-picks`, `fed-row`, `world-*`, `map-window`, `tabs-area`, `run-header*`, `tutorial-moments`, `tutorial-band-chill`, `shared-controls`, `kitchen*`: exit 0, 444/444.
- `python -B scripts/test.py <file>`, each exit 0: `tests/quality/test_function_and_file_size.py`, `test_styleguide_length.py`, `test_quality_invariants.py`, `test_guideline_tables.py`, `tests/invariants/test_browser_view_token_values.py`, `test_cross_part_imports.py`, `test_application_build_kitchen_sink.py`, `test_simulation_isolation.py`, `test_simulation_type_check.py`. The shell command around them ended 1 only because its leading `git add` named the ignored `.runs`.
- `npx prettier --check` and `npx eslint` on the changed files: exit 0.
- `foundation_check.py`: exit 0, 0 errors. `check_instructions.py`: exit 0, 0 error, 0 warn.

Not run: the whole gate (the handoff leaves it to CI), and with it the browser tests of `tests/browser/` and the other invariant and quality tests. No command ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely unmet: at 360 px four tabs of equal width with no sideways scroll and no text outside its tab, also with a two-digit number of groups. Check in the running game with 12 rule groups: each tab 86 px with `scrollWidth` 86; the page 360 of 360; the scrolling element `.tabs` 352 of 352; `phone-measure.js` returned empty lists. The outer `.tab-bar` reports 348 over 344 because `.tabs` stands 4 px wider on each side by design and does not scroll.

## Walk through the running product

Windows 11, the headless Chromium of Playwright CLI 0.1.22, phone setting (360 x 740, touch), `https://127.0.0.1:58290` from `npm run local`.

| Case | By what | Verdict |
|---|---|---|
| The hint of the first discovery ends with „w zakładce „Teren”.” and names no „Plecak” | first map run with the tutorial | passed |
| Four tabs „Program”, „Kronika”, „Plecak”, „Teren”, equal width, nothing under „Teren” | the bar measured | passed |
| „Teren”: drawing with the line of a tile, table under it, no „Powiększ” | tab tapped, page read, screenshot | passed |
| „Plecak”: backpack, gear and sentences, no drawing and no table | tab tapped, page read, screenshot | passed |
| A tapped tile marks its row; leaving „Teren” takes the mark off | forced tap on the tile, then „Plecak” | passed (with touch a tap elsewhere clears the tapped mark anyway; the hover path is held by the jsdom test) |
| „Teren” holds after Siedziba and back, and after „Restart” | menu links and „⋯” | passed |
| „Program” after a reload and after a send | reload; new send of Ala, screenshot | passed |
| Phone and computer picks do not move each other | resize 360 / 1280 and picks in each | passed |
| Computer layout: both cards and the tabs „Kronika”, „Teren” as before, „Powiększ” present | 1280 px | passed |
| 12 rule groups: no scroll, no text outside a tab | composed program, measure | passed |
| Side observation | console | one `saved-game-rescue kind=shape` line, caused by my own composing of the 12 groups, which the game did not accept for the running map run and kept as a saved program |

The send case rests on a screenshot taken after the send, which shows „Program” picked, not on a reading of the page; the memory's reset at a send is also held by `chronicle-picks.test.mjs`.

What I did not check: a real phone; the end-of-run window on the phone in the browser (held by the view tests); the two sentences of a solved map and of the bring plan under „Plecak” in the browser (only the practice sentence stood); no case is left to a later slice; no error outside the task found.

## Reaches beyond the dispatch

- `.agents/skills/loop2-play/SKILL.md`: the identical copy of the skill the task names, changed with it.
- D-282: its Verification example listed the three phone tabs.
- D-276: its *Rationale* said „Four tabs do not fit the width of a phone”, which its binding sentence now contradicts; it names the four tabs of Wiedza.

## Working copies

- `.runs/author/` (edit scripts, test outputs, the clone of `mariusznazar/screenshots`): removed.
- `.playwright-cli/` (snapshots, console, screenshots, scripts of the walk): removed; the local start stopped and the browser closed.
- `.runs/checks/author-console.txt`: kept until the end of the cycle, as the skill `loop2-play` gives; it holds an account number of the local start and goes into no commit and no request.
- `node_modules` from `npm ci` and `dist` stay in the worktree.

## Other places that state what changed

Searched with `rg -U` over `git ls-files` without `.the-way`: „Plecak” near drawing, table or tile in both languages; „Kronika” and „Plecak” listed together; „three tabs” and „trzy zakładki”; „Plecak” and „phone … tabs”.

Changed: `guidelines/styleguide-browser-view.md` lines 566 and 613; both copies of `loop2-play`, the paragraph „Tap a tile of the drawing of a map”; `foundations/decisions.md` D-515, D-276, D-282, new D-1420; the comments of `world-area.tsx`, `tabs-area.tsx`, `chronicle.ts`, `run-screen.tsx`, `run-screen.css`; the quotations and expectations of the tests listed above.

Named only: D-396 and another rationale's „four tabs do not fit the width of a phone” speak of Wiedza and stay; the Rejected of D-346 that names „Plecak” describes a rejected way and stays; the „three tabs” of the map catalogue are another screen.

## Unread material

none

## Searches not found or unclear

none

## Choices

- `WorldGoods` takes `packHidden` and `mapHidden` in place of `hidden`, the element hidden when both are. Rejected: an optional prop naming the one card to show. Cost if wrong: a few lines in three test files and two components.
- The name constant lives in the hint data and serves both layouts. Rejected: a second literal for the computer tab. Cost if wrong: renaming the phone tab renames the computer tab; splitting it is one line.
- D-515 says of „Plecak” and „Teren” „what D-1420 gives them” in place of repeating their content. Rejected: the content stated in both entries. Cost if wrong: a reader of D-515 follows one reference.
- D-515 and D-276 lose the description `tests:` of their Verification, as the template asks of a change that touches an entry; each names its unchecked part instead. D-515: a pick holding through leaving the screen (checked in the walk).
- The screenshots show a program of 12 groups and the composed account, so one image also shows the acceptance case.

## Foundation entries

- `row 1` D-1420 (new). EN: on a phone the drawing of the map with the tile line and the table of revealed tiles have their own tab „Teren”, and „Plecak” holds only the backpack, the gear and the lines below. PL: na telefonie rysunek mapy z linią kafelka i tabelą odkrytych kafelków ma własną zakładkę „Teren”, a „Plecak” trzyma tylko plecak, wyposażenie i zdania pod nimi.
- `row 1` D-515 (changed). EN: the phone layout of a map run has four tabs, what „Plecak” and „Teren” hold is given by D-1420, and nothing stands under „Teren”; the accepted cost about the name „Plecak” is gone. PL: układ telefonu przejścia mapy ma cztery zakładki, zawartość „Plecaka” i „Terenu” podaje D-1420, a pod „Teren” nic nie stoi; znika przyjęty koszt o nazwie „Plecak”.
- `row 1` D-276 (changed). EN: the list of sections in tabs includes „Teren” of the phone layout of a map run. PL: lista sekcji w zakładkach obejmuje „Teren” w układzie telefonu przejścia mapy.
- `the cycle's` D-276, *Rationale*. EN: it is the four tabs of Wiedza that do not fit a phone's width. PL: to cztery zakładki Wiedzy nie mieszczą się na szerokości telefonu.
- `row 1` D-282 (Verification example only). EN: the example of the phone layout names four tabs. PL: przykład układu telefonu wymienia cztery zakładki.

## Problems observed

- A composed save that replaced the groups of every program copy was answered by the game with „Zapis był uszkodzony”, ending the map run. Caused by my input; the reason it was judged broken was not examined.
