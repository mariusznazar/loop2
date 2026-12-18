done with concerns

# Slice 18 — report (executor), second pass

The orchestrator answered the questions of the first pass: (1) the four test files are added to my *Change* for their game-view helper only; (2) `scrollToRule` stays as it is. Both done below; then the walk.

## Commits and files

- `11579ffb` — the slice's own change (first pass).
  - `src/browser/view/run-entry.ts` +4 −1: imports `createPageLayout` and gives `createRunScreen` a layout store (one line); a comment says where the focus goes in the phone layout. `build` grew by one line (size test passes).
  - `src/browser/view/run-screen.tsx` +11 −1: `focusHeaderButton("Restart")` focuses „⋯” (`.run-header .more-menu > button`) where the header has the menu; the type's comment says so.
  - `tests/view/run-screen-phone-acts.test.mjs` +436 (new, written first; 8 cases).
- `8b6959e3` — **changed outside the plan's *Change* because the orchestrator sent me back**: `tests/view/end-question.test.mjs`, `tests/view/end-window-game.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/chronicle-game.test.mjs`. In each, the helper `onPage` sets the window's `innerWidth` to 1280 with a one-line comment, so the cases keep driving the computer layout; no expectation changed. Tree clean after the commits.

## Checks (command → exit)

- `npm test -- tests/view/run-screen-phone-acts.test.mjs` → before the code 1 (8 of 8 failed); now 0 (8 pass). The break `more.focus()` → `void more;` made the window-restart case fail (exit 1); restored.
- `npm test -- tests/view/run-screen-phone.test.mjs` → 0
- `npm test -- tests/view/run-screen.test.mjs` → 0
- `npm test -- tests/view/end-question.test.mjs` → 0 (after `8b6959e3`; before it 1, 31 `✖` lines; passes on the base and with the wiring taken out)
- `npm test -- tests/view/end-window-game.test.mjs` → 0 (before `8b6959e3`: 1); `account-screen` → 0 (was 1); `chronicle-game` → 0 (was 1). `descriptions-game`, `previous-save`, `screen-focus`, `judging-cache-page`, `login-card-focus`, `owner-panel`, `uncaught-failure` passed with the wiring in the first pass (exit 0).
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `npx eslint` on the three files of the plan and the four test files → 0
- `npx prettier --check` on the same seven files → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0, "0 errors" (the first run, 1, was four quotations of my decision lines that did not begin a sentence; fixed).
- The full gate was not run (held back).

## Own-work check (WAY-164)

As in the first pass: the requirement most likely unmet was the game giving the screen the layout and following the width; the first case of the new file builds the game at 1300, resizes to 360 and back and reads the bars and the header; passed. The walk below checked it in Chromium too.

## Walk

**What the change alters** (words of the user): a window narrower than 1280 px now shows the phone layout of the screen of a map run in the real game (before, only the screen's own tests did): the header with „⋯”, the tabs Program/Kronika/Plecak with counters, „Zakończ” and a click on „Teraz” pick „Program” first, after „Restart” from the window the focus goes to „⋯”. Shared code touched: `focusHeaderButton` (used by „✕”, Escape and the window's „Restart”), the layout store (one per screen of a run).

**Where**: Chromium (Playwright CLI 0.1.22) on Windows 11, `npm run local` of this worktree at `https://127.0.0.1:61429` (a second start of the base commit 13b1327b in a working copy at `https://127.0.0.1:62295`), phone config 360 × 740 with touch (taps by `page.tap`; some actions by DOM `click()` where a standing hint made Playwright refuse the tap, named below), and 1300 × 800 for the computer layout; made-up accounts at `example.test`. The only console error in any session was the 401 of `/api/account` before sign-in.

| Case | Where | Verdict |
|---|---|---|
| Header of the phone: „← Ala”, map, clock, bar of the condition, „Pauza” as a sign with name, tempo, „⋯” | 360 px | The parts stand and every button is 48 × 48 (measure `controlsSmallerThan48` empty after the header; the one entry, „Zwiń grupę” 40 × 40, is the collapser of a rule group, not this slice's). `scrollsToTheSide` false. The arrangement in rows (the look) follows in Slices 22/23, not judged. |
| Menu „⋯”: opens by tap; holds „Restart” and „Zakończ”; Escape, second tap and tap on „Pauza” close it; focus | 360 px | Passed: items „Restart”, „Zakończ”; Escape and second tap close it with focus on „⋯”; the block stands under „⋯” with its right edge at „⋯”'s (304), border in the amber `accent` colour (232,168,56), no shadow; the clock ran on with the menu open (27 → 29). A tap on a plain text outside the menu closes it and leaves the focus on the screen's own container (it takes focus on a click), not on „⋯” — as the browser gives a click on a non-focusable place; noted. |
| Tabs: counters, picks, content kept hidden | 360 px | Passed: counters „1 grupa”, „+1” → cleared on showing „Kronika”, „+3” again while „Program” stood, „0/15”; each content shown alone (program, chronicle, backpack cards+drawing+table), the others `hidden` in the page. |
| Band of a discovery above the tabs, under the body row | 360 px, „Plecak” picked | Passed: body row 601, band 1096, tabs 1299 (vertical position in the page). |
| „Teraz” names a rule, from „Kronika” and „Plecak” | 360 px | Passed: „Program” picked and the rule's row centred exactly (row centre 370 = half of the 740 px window). |
| „Teraz” with a rule group open for editing under „Kronika” | 360 px | Passed: „Program” picked, the edit window stays open and shown. |
| „Zakończ” (menu) with unsaved changes, from „Plecak” | 360 px | Passed: „Program” picked, the question in sight, focus on „Zapisz”; „Wróć” closes it. |
| „Restart” from the menu | 360 px, 1 session | Passed: focus on „⋯”, tab picked as it was (test and browser). |
| End of run: window covers header and tabs; „✕”; Escape; menu left open and the screen left and entered again; „Restart” of the window | 360 px | Passed: window opens, takes focus, header and tab bar hidden; „✕” → focus on „Koniec przejścia”, header holds „Koniec przejścia” and „⋯”; with the menu open and Mapy visited and the run's address reopened the window opens, and after Escape the menu is closed, focus on „Koniec przejścia”, „Plecak” still picked; „Restart” of the window → focus on „⋯”, „Plecak” still picked, clock „Minuta 10”. |
| Same „Restart” of the window in the computer layout | 1300 px | Passed: focus on header „Restart”, bar „Kronika”/„Teren”. |
| Width across 1280 px both ways in a run | 360 ↔ 1300, one run | Passed: phone `Program*` → computer `Kronika*`; pick `Teren`; back to phone: `Plecak*` as chosen there; computer again `Teren*`; „⋯” only in the phone, „Restart” in the header only in the computer. |
| Hints of „Program” | 360 px, new account | Passed: the discovery hint (in the column of „Program”) stood hidden under „Kronika” at the discovery and was not in the saved `hints.shown` (checked after many saves); after picking „Program” it stood and, after the next act, `shown` held `discovery`. Not shown by a case: the frame of hint 6 over the bar (tab buttons carried `inert` while it stood, as D-482 says). |
| After „Pokaż podpowiedzi od nowa”, „Restart” and a new send, hints 2 and 3 stand again? (Slice 17's report) | 360 px and 1300 px, main and base 13b1327b | **Same on the base: not new behaviour.** Fresh account, all hints closed, then: restore on the same screen → hints 2 („Passa…”) and 3 („Postać czeka…”) stand again; restore then „Restart” → none stands; restore, end the run, new send → only hint 2 stands (hint 3 not); restore then „Restart” twice → none. Main at 360, main at 1300, base at 360 and base at 1300 gave the same lists (for 1300 the first read had 1 hint in both). |
| Side observation | — | See "Errors outside the scope" and concerns. |

**What I did not check**: Enter and Space on „Teraz” in the browser (covered by the test and by Slice 17's); a real thumb on the tile of the drawing; the look (Slices 22/23: arrangement of the header rows, band, sticky bar); Firefox/Edge; a „Restart” from the menu with a cut trip-plan warning present (needs a trip plan; the test has no case with the line either); the order of the hints' own frames. No screenshot is shown: I looked at one for my own reading and kept none; no place was pushed to.

**What fell wrong and what I corrected**: nothing in my slice. Findings outside it:

1. **Content of „Plecak” stands above the band and the bar of tabs.** With „Plecak” picked, at 360 px: body row 601–732, goods (backpack, gear, drawing) 732–1060, band 1096–1299, bar 1299–1351, the table of revealed tiles 1387 (below the bar). D-515 says the band stands "above the tabs, under the body row" and „Plecak” holds the backpack, gear, drawing and the table under the tabs; the drawing and its table are 350 px apart, so a tap on a tile marks a row out of sight. The cause is the DOM from Slice 17 (the goods are inside the world area's card, the bar in the program's area); the look slices may or may not be able to reorder it by the stylesheet alone. Outside my *Change* (`world-area.tsx`, `tabs-area.tsx`, stylesheet).
2. **The bar of tabs does not stay at the top of the window**: at „Plecak” the sticky bar's top went 1236 → 636 → 545 as the page scrolled; its container (the program's area) is short, so `position: sticky` has nothing to stick within. To do 12 asks that the bar keeps the top of the window (D-276). Stylesheet, Slices 22/23; named so the request lists it.
3. A click on „Teraz” with a rule group open for editing: `scrollToRule` (unchanged, same as on the base, read) still scrolls to the rule's row; the task's words "przy edycji niczego nie przewija" and the code may differ in exactly this case (a rule group open for editing); the walk saw the edit stay open and „Program” picked. The orchestrator asked to list it.
4. Hints 2 and 3 after restore → „Restart” / new send do not stand again: old behaviour, same on the base (above).

**Requirements left to a later slice**: the look of the phone layout (Slices 22 and 23), including the arrangement of the header's rows, the sticky bar, and the order in item 1.

## Other places that state what changed

Searched (`git ls-files … | xargs rg -U` without `.the-way`) for `focusHeaderButton` and "header's „Restart”": `run-screen.tsx:147` (type comment, changed), `run-entry.ts:135` (comment, changed), `tests/view/end-window-game.test.mjs:805, 831` (names of cases about the header's „Restart”; true in the computer layout those cases now stand in explicitly; not changed). Code taken over: none. Searched for tests that build the game view (`rg -l "createGameView|startApp|createApp" tests`): the four changed files were the ones that failed; the others passed.

## Reaches beyond the dispatch

`react-more-menu.tsx` whole and `run-header.tsx` lines 60–243 (the header and „⋯”); `program-panel.tsx` `scrollToRule` and its version at 13b1327b; `hint-moments.ts` (the moment of hint 3), `hints.ts`; parts of `end-window-game`, `end-question`, `run-screen` tests and `page-document.mjs`; `.claude/skills/loop2-play/SKILL.md` lines 1–285, 404–475, 489–540, 599–625.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–320, 633–647, 833–1037, 1241–1270, 1357–1367, 1606–1618; the rest (rules of the look of controls and other screens) not read, no stylesheet changed.
- `loop2-play` SKILL.md lines 286–403 (console, saving the console and chronicle), 476–488 (frames), 542–598 (MCP fallback): not read; the CLI worked, and I did not save the console (the only entry was the expected 401).
- Other guidelines, `change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.

## Searches not found or unclear

- "Hints 2 and 3": the handoff does not name them; I took 2 = „Passa liczy…” (`streak`) and 3 = „Postać czeka…” (`noRule`) by their order in `hints.ts`; if another numbering is meant the comparison stands for the hints that stood.
- The first pass's "To do 12 scrolls nothing at edit vs code" is item 3 above.
- The plan's *Checks* named `end-question.test.mjs`, which needed the change of `8b6959e3`.

## Working copies

- `.runs/slice-18/base` — a git worktree of 13b1327b with a junction `node_modules` to this worktree's; the game of the base ran from it for the hints comparison. Removed: the junction by `rmdir` (the target `node_modules` of this worktree is intact), then `git worktree remove` / `prune`, the log file and the directory `.runs/slice-18`.
- `.playwright-cli/` (scripts, one screenshot, console log) — deleted. Both local starts stopped with `npm run local:stop`; all browser sessions closed. `.runs/local-main.log` deleted.
