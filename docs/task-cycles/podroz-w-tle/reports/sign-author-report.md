# Report of the sign author: task podroz-w-tle, the journey's link in the menu bar

## Status

done with concerns

The concerns:

- The strip of a waiting sign is 48 px high (the touch target), not the "about 44 px" of answer 1.
- A waiting sign stands in a row of its own under the menu bar on the computer too, not among the items.
- `src/browser/view/controls/react-tutorial-step.tsx` is changed, outside the files the handoff listed.
- The task document asks for screenshots of the stuck sign in the request; they are in my working directory and not yet published.

## Files changed and commits

Branch `task/podroz-w-tle-sign`, base `5e4e7628a`, not pushed. Worktree `.runs/sign-author/wt`.

- `315135fd1` feat: :sparkles: tell in the menu bar what the journey does and keep a waiting sign at the top
- `078a5a98f` style: :lipstick: centre the waiting journey's link in the phone layout

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/screen-address.ts` | 41 | 10 |
| `src/browser/view/menu-bar.tsx` | 72 | 4 |
| `src/browser/view/page-places.ts` | 5 | 2 |
| `src/browser/view/controls/react-tutorial-step.tsx` | 48 | 8 |
| `src/browser/styles.css` | 52 | 1 |
| `src/browser/knowledge-screen.css` | 4 | 1 |
| `src/browser/maps-screen.css` | 2 | 2 |
| `src/browser/program-panel.css` | 2 | 2 |
| `src/browser/run-screen.css` | 5 | 0 |
| `tests/view/journey-links.test.mjs` | 190 | 14 |
| `tests/view/tutorial-step.test.mjs` | 33 | 0 |

One existing test is removed, "an ended journey keeps its way back, with the minute it ended at". The cause is a requirement: point 5 of the task's note changes the link of an ended journey from the minute to "postać wróciła" or "postać zginęła". The new tests of the link's text per state hold the way back of an ended journey.

## Checks

| Command | Exit |
| --- | --- |
| `npm ci` (heavy queue) | 0 |
| `node --test --test-concurrency=2 tests/view/journey-links.test.mjs tests/view/tutorial-step.test.mjs`, first run with the code | 1: 48 pass, 2 fail (the old ended-journey test; a test expecting "0" where jsdom gives "0px") |
| the same, new tests with the source reverted (the tests written first) | 1: 49 tests, 45 pass, 4 fail: the link's text per state, the waiting link under the bar, what sticks stands under the sign, the tutorial step scrolling from under the row |
| the same, with the source back | 0: 49 pass |
| `node --test tests/view/journey-links.test.mjs` with the refocus line of `menu-bar.tsx` disabled (the focus test passes on the base, so it was proven this way) | 1: 9 pass, 1 fail, the focus test; 10 pass after restoring |
| view tests through the heavy queue: `journey-*`, `menu-*`, `screen-registry`, `screen-focus`, `tutorial-step*`, `tutorial-layer`, `tutorial-menu-wait`, `run-header-look`, `run-header-phone`, `run-controls-look`, `tabs-area`, `knowledge-view`, `knowledge-controls-look`, `maps-screen`, `send-card*`, `page-around-card`, `page-screens-by-address`, `page-saved-game`, `uncaught-failure`, `map-window` (before the centring commit) | 0: 531 pass |
| after the centring commit: `journey-links`, `tutorial-step`, `run-header-look`, `run-header-phone`, `run-controls-look`, `knowledge-controls-look` | 0: 89 pass |
| `python -B scripts/test.py <file>` (heavy queue) for `test_browser_view_token_values`, `test_design_token_contrast`, `test_browser_view_focus_outline`, `test_quality_invariants` | 0 each (before the centring commit) |
| `python -B -m unittest tests/quality/test_function_and_file_size.py tests/invariants/test_browser_view_token_values.py` | 1: wrong way of calling, the invariant module was not importable; the size tests passed |
| `npm test -- tests/quality/test_function_and_file_size.py` and `-- tests/invariants/test_browser_view_token_values.py`, after the centring commit | OK each |
| `python -B scripts/test.py tests/browser/<file>` | 1 for each: wrong way of calling, `KeyError: 'npm_execpath'`, no test ran |
| `npm test -- <file>` (heavy queue) for `tests/browser/journey`, `screen-layout`, `lost-answer`, `rule-row-heights`, `screen-acts` | 0 each: 6, 36, 4, 10, 6 pass |
| `npm run build`, `npm run typecheck`, `npx eslint` on the changed `.ts`/`.tsx`/`.mjs`, prettier check | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the whole test set, the whole `tests/view` and `tests/sim`, and the full gate (the handoff forbids them; CI runs them on the request); `.the-way/instruction-files/check_instructions.py` (no instruction file changed).

The limit of 5 GB free: I read memory and disk before the walk (12.9 GB memory, 49 GB disk; 12.2 GB before the phone session). I did not read them explicitly before the test batches.

## Own-work check

The requirement most likely unmet: the stuck sign covers nothing that already sticks at the top.

Check: a search of every `position: sticky` and `position: fixed` in `src/browser/*.css`. The tab bar, the send card, the knowledge card beside, the program editor's top rule panel and the run program place now start below `--journey-sign-cover`; the closed "⋯" of a map run's header is lowered while a sign stands. The sheet and the over-screen blocks are portalled to `document.body` at `z-index: 2` after the page, so they stay over the sign (read in code, not walked). In the browser on the phone, the stuck tab bar of the map run screen measured 48-100 px under a sign at 0-48 px, and the stuck tab bar of Mapy starts at 48 px.

## Walk

Where: local start `https://127.0.0.1:49215`, Chromium through playwright-cli 0.1.22, headless, one browser at a time, on this computer; computer 1280 x 720, phone 360 x 740 with touch. The local start is stopped and the browser closed. Console: 0 errors and 0 warnings where read.

States were composed with `.runs/sign-author/walk/compose.mjs` from the built simulation and sent with `PUT /api/saved-game`: a paused journey, one waiting after a discovery, one ended by death, one ended by return, each with a manual map run of a second character.

| Case | Layout | Verdict |
| --- | --- | --- |
| paused journey: "Wróć do podróży · Las · minuta 0 (pauza)" in `text-secondary`, scrolls away with the bar | both | as required |
| discovery: "Podróż: nowe odkrycie →", discovery colour, on Siedziba, Postać, Mapy, a map's page, Programy, Wiedza, a map run | both | as required |
| return: "Podróż: postać wróciła →", positive colour, same screens | both | as required |
| death: "Podróż: postać zginęła →", danger colour, same screens | both | as required |
| the sign after a reload of a loaded state | both | as required |
| the sign stuck at the top after scrolling (Mapy, map run, and others) | both | as required |
| the tab bar under the stuck sign | phone | as required |
| the open menu "Konto" over the sign | both | as required |
| the sign dimmed under a tutorial step and under a tutorial window | phone | as the menu bar (D-529) |
| phone measure (`phone-measure.js`) with no tutorial over the page | phone | no side scroll, no text over its frame, no small touch area |
| the waiting sign's place among the ways back | phone | fell wrong: left-aligned while each way back of the bar is centred; corrected in `078a5a98f`, looked at again; no test, a look only |

Not checked in the browser: a journey that is under way ("idzie"; a loaded journey comes back paused, jsdom covers it); the link changing while the player stands on another screen (today leaving the journey's screen pauses it, which the other agent removes); "Wznów", "Restart" and "Zakończ" clearing the sign (the text is read from the state, jsdom covers the states); keyboard focus in a real browser (jsdom only); the send card, the knowledge card beside and the program editor's rule panel under a stuck sign on the computer (CSS read and tested through the declarations, not looked at); Firefox and Edge.

Errors outside the task's scope: none seen.

Screenshots, in `.runs/sign-author/walk/shots/`: `stuck-mapy-phone.png`, `stuck-run-phone.png`, `stuck-mapy-computer.png`, `stuck-run-computer.png`, `top-phone.png`, `top-computer.png`, `menu-phone.png`, `menu-computer.png`. They show the state "postać wróciła".

## Foundation: what it should say that the task does not give

I wrote no entry.

- D-1472: the link's four texts and colours; a waiting link stands in a row of its own under the menu bar, in both layouts, 48 px high, that sticks to the top of the window; what else sticks stands under it; what the sign says when a discovery falls in the minute of a return or a death. Its sentence "on a phone two more rows while both stand" still holds.
- D-1193: the bar of tabs sticks under the waiting sign, not always at the window's top edge, and a tutorial step scrolls its element from under both.
- D-529: the waiting sign is treated as the menu bar is.
- `guidelines/styleguide-browser-view.md`, the rule of the bar (about line 900): it draws an item that is not the current place in `text-secondary` and gives each way back a row on the phone only; the waiting link is coloured and has its own row in both layouts. I did not change it. The kitchen-sink page is unchanged: it does not show the menu bar, and the sign is part of the bar, not a shared control.

## Reaches beyond the dispatch

- `src/browser/view/controls/react-tutorial-step.tsx`: the sign is one of the tutorial's zones, a step keeps off it and scrolls its element from under it. Without this the step does not behave at the sign as at the menu bar, and the scroll of a step lands under the sign.
- `src/browser/view/page-places.ts`: the sign's host is the first child of `main`, so that CSS `position: sticky` has a containing block as long as the page.
- `maps-screen.css`, `knowledge-screen.css`, `program-panel.css`, `run-screen.css`: the offsets of what already sticks there.

The other agent works in the same task; `react-tutorial-step.tsx` is near its tutorial work (the tracker), so read the merge of the two.

## Working copies

- `.runs/sign-author/wt`: stays, as the handoff says, with its branch.
- `.runs/sign-author/walk/`: scripts, composed states and screenshots of the walk; stays for the screenshots.

## Other places that state what changed

Searched: `git grep` for "Wróć do podróży", "way back" with "journey", `ReturnEntry` and `returnToJourneyEntry` over `src`, `foundations`, `guidelines`, `.claude/skills`, `.agents/skills`, `tests`.

- Changed: the comments of `ReturnEntry`, of the menu bar's header and of `page-places.ts`.
- Named, not changed, outside my files: `.claude/skills/loop2-play/SKILL.md:130` and its twin `.agents/skills/loop2-play/SKILL.md:130` ("The way back from another screen is „Wróć do podróży · …” in the menu bar"; a waiting journey reads "Podróż: ... →" in a row under the bar), the other agent's files; `guidelines/styleguide-browser-view.md:906` (above).
- Found and still true: `guidelines/coding-browser-module.md:369`, `src/browser/view/journey-strip.tsx:72` (the strip on Mapy keeps "Wróć do podróży →"), `screen-registry.ts:31`.

## Unread material

none

## Searches not found or unclear

- `python -B scripts/test.py <file>` fails for a Node test file with `KeyError: 'npm_execpath'`; the file test runs only through `npm test -- <file>`, as `guidelines/testing.md` says.

## Choices

| Choice | Rejected way | Cost if wrong |
| --- | --- | --- |
| A waiting link moves out of the bar's items into its own row, first in `main`, stuck by CSS | keep it in the bar and fix it by scroll detection in script | on the computer the sign stands on its own row, and the page's content moves down about 48 px when a discovery or an end arrives |
| The row is 48 px, the touch target, in both layouts | 44 px | 4 px more than answer 1 named |
| The row has `z-index: 2` and gives it up while the menu "Konto" is open | a higher layer | if a new hanging menu appears, it may pass under the sign |
| The closed "⋯" of a map run's header gives up its layer while a sign stands | raise the sign over it | the header look changes only while a sign stands |
| `scroll-padding-top` on `:root` while a sign stands | nothing | without it a focused or scrolled-to element lands under the sign |
| The sign is centred on the phone, left-aligned with the content on the computer | left-aligned in both | a look only |
