# Report — the one author, task trzy-bledy-ekranow

**Status:** done with concerns

The concerns, each argued further below: (1) the bar of item 1 is driven by the whole section „Kto idzie”, not its heading alone, so that both sentences of the answer hold; (2) the 401 at the opening of the page is left as it is, as the designed answer of the account route; (3) D-325 changed too, found by the search for the old-game-minimum principle, outside the five decisions the task lists; (4) D-327 carries a pair of examples I added, so it is marked `the cycle's`; (5) the empty icon of the page has no permanent test.

## Commits

On `task/trzy-bledy-ekranow`, base `37f98ad4`:

1. `a6f3e2d3` fix: the drop line takes the drag where it lies under the pointer and keeps the landing it shows (item 2)
2. `307966d2` feat: „Kopiuj” on Programy (item 3)
3. `a6b8776a` feat: „Wejdź — wybierz postać” in a bar pinned at the bottom, only while „Kto idzie” is out of the window (item 1)
4. `c9753915` fix: a step of space above the heading the bar scrolls to; the page names an empty icon, so no `/favicon.ico` 404 (items 1 and 5)
5. `93310ec2` docs: the decisions, the styleguide and the quotations of the tests (items 1, 3, 4)

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 48 | 34 |
| `guidelines/styleguide-browser-view.md` | 21 | 5 |
| `src/browser/index.html` | 3 | 0 |
| `src/browser/maps-screen.css` | 47 | 3 |
| `src/browser/program-panel.css` | 3 | 3 |
| `src/browser/sim/programs.ts` | 36 | 2 |
| `src/browser/view/map-card.tsx` | 3 | 13 |
| `src/browser/view/maps-choose-bar.tsx` (new) | 79 | 0 |
| `src/browser/view/maps-screen.tsx` | 10 | 5 |
| `src/browser/view/program-list.tsx` | 13 | 2 |
| `src/browser/view/programs-entry.ts` | 22 | 8 |
| `src/browser/view/rule-drag.ts` | 44 | 7 |
| `src/browser/view/rule-list.tsx` | 19 | 13 |
| `tests/sim/content-revision.test.mjs` | 4 | 4 |
| `tests/sim/judging-record.test.mjs` | 2 | 2 |
| `tests/sim/program-list.test.mjs` | 107 | 3 |
| `tests/view/account-screen.test.mjs` | 29 | 0 |
| `tests/view/hints-maps-screen.test.mjs` | 26 | 3 |
| `tests/view/maps-screen.test.mjs` | 117 | 11 |
| `tests/view/previous-save.test.mjs` | 8 | 8 |
| `tests/view/program-list.test.mjs` | 36 | 5 |
| `tests/view/program-panel.test.mjs` | 2 | 2 |
| `tests/view/rule-editor.test.mjs` | 66 | 0 |

No boundary file of a trust boundary changed: nothing under `src/server/**`, and none of the browser-view or simulation boundary files (`screen-address.ts`, `email-confirmation.ts`, `password-reset.ts`, `judging-cache.ts`, `saved-game.ts`, `previous-programs.ts`). Item 5 needed no reach into `account-server`.

## What each item became

1. **The bar.** The card's heading holds no button. `src/browser/view/maps-choose-bar.tsx` draws, at the end of the screen Mapy (only while a card stands), a place ("dock") that is always there, and inside it, while the browser's `IntersectionObserver` reports that no part of the section `.maps-who` („Kto idzie”: heading and characters) lies in the window, a bar `position: fixed` at the bottom with the plain shared button „Wejdź — wybierz postać” at its right. The click scrolls the heading to the top (`scrollIntoView({ block: "start" })`, with `scroll-margin-top: var(--space-m)` on the heading) and gives it the focus (`preventScroll`). A window without `IntersectionObserver` draws no bar.
2. **The drop line.** Confirmed cause, then fixed: the line `.drop-line` had `pointer-events: none`, so once it came under a still pointer the browser handed the next drag event to the `ol` of the group, which places a rule at the group's end; the line moved there, the row came back under the pointer, and the line jumped back. Now the line takes the drag events itself (`overLine`, `dropOnLine` in `rule-drag.ts`, attached in `DropLine` of `rule-list.tsx`): a drag over it keeps the landing it shows, a drop on it lands there. The look of the line is unchanged (out of scope); only `pointer-events: none` left the stylesheet.
3. **„Kopiuj”.** `copyProgram` in `src/browser/sim/programs.ts` appends at the end of the list a program with the saved content of the program picked, the next program number, the content revision 0 and the name from the same `freeName` the pull uses („Las” → „Las (2)”, „Las (2)” → „Las (2) (2)”). Programy shows it between „Nowy program” and „Zmień nazwę”, inactive with no program picked; the entry opens the copy's address as „Nowy program” does (shared `addAndOpen` in `programs-entry.ts`). No line tells its result.
4. **The principle.** Removed from D-327, D-363, D-311, D-368, D-369, and from D-325 (see concern 3); what each took from the old game stays, its *Rationale* now calling the old game the model of the decision.
5. **The two console errors.** Reproduced at the first opening of the page in a fresh session of the local start (Playwright CLI 0.1.22, Chromium, `https://127.0.0.1:62468`), the console reading „2 errors” before any action, as the remark of the request #202 says. Word for word:
   - `[ERROR] Failed to load resource: the server responded with a status of 401 (Unauthorized) @ https://127.0.0.1:62468/api/account:0` — the page's first request asks the server whether this browser holds a session; with none, the server answers JSON 401 as D-109 and the trust-boundary table of `guidelines/testing.md` require, and Chromium writes every 4xx answer of a fetch into the console as a failed resource. The game writes no line of its own (no `uncaught`, no `saved-game-load`). Not changed: it is the designed answer, not an error of the game nor of anything outside it; answering 200 with no account instead would change the contract of `GET /api/account` on a trust boundary (D-109). Signed in, a reload shows no such line. For the request: describe it, no task.
   - `[ERROR] Failed to load resource: the server responded with a status of 404 (Not Found) @ https://127.0.0.1:62468/favicon.ico:0` — the page named no icon, so the browser asked for `/favicon.ico`, which the game does not have. A fault of the game's page: fixed in `src/browser/index.html` with `<link rel="icon" href="data:," />`, an empty icon that needs no request (the tab shows the same default icon as before). After the fix, the first opening of a fresh session shows one error, the 401 above (`https://127.0.0.1:57234`).
   Neither comes from a browser extension; the public test server was not opened.

## Foundation entries written

| Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| D-327 | row 1, row 4; `the cycle's` (the added pair of examples, below) | The card's heading has no button; „Wejdź — wybierz postać” stands in a bar pinned at the bottom of the screen, in every layout and window, only while no part of „Kto idzie” lies in the window, and its click brings that heading into sight with the focus, without moving anything on the screen; the old game is the card's model, not its floor. | Nagłówek karty nie ma przycisku; „Wejdź — wybierz postać” stoi w pasku przypiętym do dołu ekranu, w każdym układzie i oknie, tylko gdy żadnej części „Kto idzie” nie ma w oknie, a jego kliknięcie pokazuje nagłówek tej sekcji z fokusem, niczego na ekranie nie przesuwając; stara gra jest wzorem karty, a nie jej minimum. |
| D-167 | row 2 | The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń”; „Kopiuj” appends at the end a new program with the saved content of the picked one, named by D-169, and opens it, with no line of result. | Lista programów ma „Nowy program”, „Kopiuj”, „Zmień nazwę” i „Usuń”; „Kopiuj” dopisuje na koniec nowy program z zapisaną treścią wybranego, nazwany według D-169, i go otwiera, bez linii wyniku. |
| D-169 | row 3 | A program „Kopiuj” appends takes the copied program's name, a space and „(n)” for the smallest free n from 2. | Program dopisany przez „Kopiuj” dostaje nazwę kopiowanego, spację i „(n)” dla najmniejszego wolnego n od 2. |
| D-442 | row 5 | A program „Kopiuj” appends starts at the content revision 0, as every program made does. | Program dopisany przez „Kopiuj” startuje z licznikiem zmian treści 0, jak każdy nowy program. |
| D-363 | row 4 | Its rationale no longer says the game departs from the old loop only for the better. | Uzasadnienie nie mówi już, że gra odchodzi od starego Loopa tylko na lepsze. |
| D-311 | row 4 | The layout takes loop's division and solutions as its model, with no rule that makes them a minimum. | Układ bierze podział i rozwiązania loop jako wzór, bez zasady, która robi z nich minimum. |
| D-368 | row 4 | The window's sections, rows and buttons come from the end of the old Loop, its model, with no rule of a minimum. | Sekcje, wiersze i przyciski okna pochodzą z końca starego Loopa, jego wzoru, bez zasady minimum. |
| D-369 | row 4 | The same for the record a manual map run keeps for the window. | To samo dla zapisu, który przejście ręczne trzyma dla okna. |
| D-325 | row 4 (found by the search, not listed in the task) | The catalog of Mapy takes the predecessor's catalog as its model; „at least as legible” is gone from its rationale and *Rejected*. | Katalog Map bierze katalog starej gry jako wzór; „co najmniej tak czytelny” zniknęło z uzasadnienia i z *Rejected*. |

Binding words of D-327 after the change: 300 + 19 + 211 + 68 = 598, under the limit of 600; its paragraph 1 stands unchanged at 300. To fit, the list of windows („a phone held upright or turned sideways, a tablet, a low window of a computer”) went from the binding sentence to the *Rationale*; the binding sentence says „in every layout and every window”.

**The pair of examples added to D-327** (a part no test holds: the bar as a real browser shows it), for the description to quote under the entry:

- complies: „…at a page area 360 px wide with the card of Las scrolled to its top, „Wejdź — wybierz postać” in a bar at the bottom of the window, the content standing where it stood before the bar came, and a tap on it bringing „Kto idzie” to the top of the window; in a window of 1280 × 720 px with a part of „Kto idzie” in sight, no bar”
- violates: „…„Wejdź — wybierz postać” in the heading of the card, or in the bar while the heading of „Kto idzie” or one of its characters is in the window; the content of the screen moving as the bar comes or goes; the end of the screen lying under the bar with no scroll that brings it out”

*Rejected* entries came from the task's *Not chosen* lists: D-327 takes the three ways of the button question; D-167 takes „no act that copies”, „the copy right under the program it copies” and the other order of the buttons; D-169 takes „{nazwa} — kopia”; D-442 takes „the copy takes the original's revision”.

The *Rationale* of D-327 and D-167 quotes Mariusz's remarks 1 and 3 of 2026-12-06 and his choice of 2026-12-08, as the task asks.

## Checks run

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/view/rule-editor.test.mjs` (new tests, before the fix) | 1 | 2 failing as expected: „a rule held at the border of two rows…” (the line moved: „the line stays in its place”) and „a group held at the border of two groups…” (the drag over the line not taken). The third case, the row and the end of a group, passed already before the fix, as the code then placed both at the group's end. |
| same, after the fix | 0 | 87 pass |
| `npm test -- tests/sim/program-list.test.mjs` with `copyProgram` a stub that returns the state | 1 | 4 failing |
| same, with `copyProgram` | 0 | 39 pass |
| `npm test -- tests/view/program-list.test.mjs` with the „Kopiuj” button taken out for a moment | 1 | 3 failing; button restored |
| `npm test -- tests/view/maps-screen.test.mjs` with `setOut(true)` in place of `setOut(!last.isIntersecting)` | 1 | 1 failing (the bar did not leave) |
| same with the dock taken out (bar as a bare fragment) | 1 | 1 failing (the place of the bar not there either way) |
| `npm test -- <file>` for each of `tests/view/rule-editor`, `program-panel`, `hints-program-panel`, `program-list`, `tests/sim/program-list`, `tests/view/account-screen`, `previous-save`, `tests/sim/content-revision`, `judging-record`, `tests/view/maps-screen`, `hints-maps-screen`, `map-lines`, `catalog-lines`, `map-catalog`, `program-editor`, `rule-window`, `judging-cache-page` (`.test.mjs`) | 0 each | 87, 60, 32, 24, 39, 135, 46, 39, 16, 55, 8, 18, 17, 15, 66, 11, 6 pass; none failed |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | OK, 4 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | OK, 3 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | OK, 5 |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | OK, 9 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK, 2 |
| `npm test -- tests/invariants/test_application_build_output.py` | 0 | OK, 7 (126 s) |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | OK, 8 (ESLint, Prettier, Ruff, ShellCheck, shfmt over the repository) |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | OK, 1 |
| `npx eslint <the 18 changed .ts/.tsx/.mjs files>` | 0 | clean |
| `npx prettier --check <changed files>` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` (after the decisions and the quotations) | 0 | 0 errors; the run before the quotations were brought in line showed the 23 quotations of D-167, D-169 and D-442 and one that began mid-sentence, all fixed |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run: the full gate `npm test` (the handoff forbids a full run on this computer; CI on the request is the gate). No check ran longer than 15 minutes. No check failed and passed on a second run.

Sizes after the change (rule D-425, 200 lines a function, 800 a file, counted as the size run counts): `RuleListView` 198 (no line added: the calls of `DropLine` kept their line count), `ProgramListView` 192, `MapsView` 179, `createProgramsEntry` 155, `build` 144; files `programs.ts` 715, `rule-list.tsx` 645, `maps-screen.tsx` 554. No function or file stood over a threshold before, so no move came first.

## The own-work check

- Requirement most likely unmet: item 1, „Pojawienie się i zniknięcie paska nie przesuwa treści ekranu” and „w każdym oknie”, since jsdom cannot show layout. Check: in Chromium, in a computer window 1280 × 330 px, the top of the card's sentence of the demand read 92 px with no bar and 92 px with the bar standing; the bar 290–330 px, `position: fixed`, over the whole width; page height 894 px in both states. Phone 360 × 740 px: bar 675–740 px; phone turned sideways 740 × 360 px: bar 295–360 px; tablet 768 × 1024 px with the section in sight: no bar. Section 3 px in the window: no bar; at the edge and 3 px out: the bar. Held.
- Second: the acceptance criterion of item 2, with the pointer still at each border. Check: `reports/author-probe-drop-line.js` and `reports/author-probe-drop-line-sweep.js`, run with `playwright-cli --raw run-code --filename <file>` on Programy with a program of 4 rules and 2 groups. Before the fix (start at `https://127.0.0.1:62468`), a rule held at the top of row 3: the line read `before 3 | end of its group | before 3 | end of its group | …` for eight events with the pointer still, the element under the pointer alternating between the row and `rule-list-rules`. A group held at the top of group 1: the line stayed, but over the line the drop was refused (`drop allowed=false`, the event reaching a wrapping `DIV`). After the fix (start at `https://127.0.0.1:57234`): `before 3` for all eight events, the element under the pointer being `drop-line`; the group case `drop allowed=true` over the line. The sweep down the rows, 1 px at a time with three still events at each y: `none → before 3 → before 4 → end of group 1`, the change to `before 4` at the lower half of row 3, and 0 values of y where the three still events disagreed; the group sweep `line before 1 → none` at the half of group 1 (its own place), 0 disagreements. Held.
- The probe dispatches the browser's `DragEvent` objects at the element the browser hit-tests at each point (`document.elementFromPoint`), with the real layout and stylesheets. A drag by Playwright's mouse did start (`dragstart`, first `dragover`s) but delivered no further `dragover` while the probe held the pointer still in place, so the source of the events is synthetic; the hit-testing and layout that caused the blink are the browser's.

## The walk

The change alters what a user sees: the screen Mapy, the program editor's drag, Programy and the console at the opening.

| Case | By what | Verdict |
|---|---|---|
| The console at the first opening, before | fresh Playwright CLI session, Chromium, local start | 2 errors: the 401 and the 404, as quoted above |
| The rule's line at the border of two rows does not blink; the group's line takes the drop | probes above on Programy, Chromium 1280 × 720 | blinked before; steady after; group drop allowed after |
| The line moves only at another half or row | sweep probe | held |
| Computer 1280 × 720 with „Kto idzie” in sight: no bar, no button in the heading | Chromium, `#/mapy/forestEdge` | held |
| Low computer window 1280 × 320/330: the bar stands, content does not move, the click brings the heading to the top with the focus, the bar leaves | same | held; heading at 12 px from the top after the click, focus on `maps-who-heading` |
| Phone 360 × 740 with touch: the bar, measurement, a tap | `.playwright/cli.phone.config.json`, `page.tap` | held; `scrollsToTheSide: false`, `contentWiderThanItsBox: []`, `outsideTheWindow: []`, `controlsSmallerThan48: []`; after the tap the heading at the top with the focus, no bar |
| Phone sideways 740 × 360, tablet 768 × 1024 | `resize` in the phone session | bar with the section out; no bar with it in sight |
| The section 3 px in / at the edge / 3 px out | phone session at 740 × 360 | none / bar / bar |
| „Kopiuj” on the phone: place, name, opening, no line, controls ≥ 48 | phone session on Programy | buttons `Nowy program, Kopiuj, Zmień nazwę, Usuń`; copy „Program (2)” with the original's 4 rules, opened at `#/programy/2`, no line; measurement clean |
| The copy apart from the original | delete the copy, copy again, rename the copy „Las nocą” | „Program” kept 4 rules and its name; the copy 4 rules |
| The console at the first opening, after | fresh session, rebuilt files | 1 error, the 401 |
| Side observation | — | nothing outside the task |

What I did not check: Firefox and Edge (D-396 leaves them to a person); a real phone; the bar with the section above the window in the computer layout with a catalog longer than the card — a new account has one open map, and composing a long catalog was not worth it, so the dock's height at the end of the page under a long catalog is checked only as the CSS gives it (`min-height` of 48 + 2 × 8 + 1 px, against a bar of 40 px in the computer layout and 65 px in the phone layout as measured); a drop by a real mouse drag (see the probe note).

Screenshots for the request (the made-up account of the local start only):

- ![The card of Skraj lasu in a computer window 1280 × 330 px, „Kto idzie” below the window, the bar with „Wejdź — wybierz postać” at the bottom](https://github.com/mariusznazar/screenshots/blob/77a61f6f801a62be5b0851c33d20d66a125d0cdb/loop2/trzy-bledy-ekranow/maps-bar-computer-low-window.png?raw=true)
- ![The card of Skraj lasu on a phone 360 × 740 px, the bar with „Wejdź — wybierz postać” at the bottom](https://github.com/mariusznazar/screenshots/blob/77a61f6f801a62be5b0851c33d20d66a125d0cdb/loop2/trzy-bledy-ekranow/maps-bar-phone.png?raw=true)

## Choices, with the way rejected and the cost if wrong

1. **The bar follows the whole section „Kto idzie”, not its heading alone.** Item 1 of *To do* says the bar stands only while the heading is wholly out of the window and never while it is partly in sight; the answer of the first question adds „gdy listę widać, przycisku nie ma”. Watching the heading alone would show the bar while the player is among the characters with the heading scrolled above — the case the answer rules out, and a button that only takes the player back up. Watching the section meets both: the heading in sight means the section in sight. Rejected: the heading alone. Cost if wrong: one line (`section` → `heading` in `MapsView`) and the D-327 sentence. This is the concern I most want the orchestrator to weigh, since D-327 now says „no part of the section”, a reading of row 1.
2. **The line holds its own landing.** Rejected: taking the line out of the flow (an overlay) — it changes how the line stands among the rows, which the task keeps out of scope; and computing the landing from positions without the line — more code, and the line still has to take the drop to avoid the group's dead zone. Cost if wrong: the two handlers and one CSS declaration.
3. **`IntersectionObserver`, and no bar without it.** Rejected: measuring on scroll and resize — more code, run at every scroll. Every browser of D-396 has the observer. Cost if wrong: small.
4. **A place for the bar always at the end of the screen** (`.maps-choose-dock`, 65 px from tokens: `--touch-target-min` + 2 × `--space-s` + `--frame-width`), so the bar never hides the last of the screen and its coming moves nothing. Rejected: padding added only while the bar stands — removing it at the bottom of the page would make the page jump. Cost: an empty strip at the end of Mapy, named in D-327 as accepted.
5. **The click scrolls the heading to the top** with `scroll-margin-top: var(--space-m)`, then focuses it with no further scroll. Rejected: `focus()` alone, as before — the browser would bring the heading to the bottom edge, with the characters still below the window. The task says „przewija do nagłówka … i przenosi na niego fokus, jak dziś”; the focus is as before, the scroll goes further.
6. **The button at the right of the bar**, where it stood at the right of the card's heading, the row as wide as the content under the menu bar (`max-width: 1344px`, a layout dimension, as `.app-main` has it). No new token value; no changed value.
7. **An empty icon `data:,`** rather than an icon of the game (a choice of look that is not mine) or a 204 for `/favicon.ico` on the server (a change on a trust boundary). No permanent test: the behaviour is a request the browser makes, which only a browser shows, and the test of the page's markup would test text; a regression brings back one console line. Cost if wrong: one line of a test to add.
8. **The 401 left** (item 5 above).
9. **The copy shares the content object** of the original, as the copy saved as a new program does; every act on a program makes a new object, and the tests show the two apart. Rejected: a deep copy — the simulation takes no host API (`structuredClone`), and nothing needs it.
10. **`addAndOpen`** in `programs-entry.ts` holds what „Nowy program” did, now shared with „Kopiuj”; no change of behaviour of „Nowy program” (its page test passes).
11. **A module of its own for the bar**, `maps-choose-bar.tsx`, so that `MapsView` grows by 3 lines; it imports only the shared button.
12. **D-325** reworded (concern 3): its rationale said the screen „is to be at least as legible as the predecessor's” and its *Rejected* „„at least as legible” could come out against this game”, the same principle as a reason, which row 4 says no decision gives. I reworded both to the predecessor's screen as the model and the side-by-side as the comparison. D-334 („which is worse than loop gave”) and D-344 („worse than loop's, which had one”) compare with loop as a reason but state no rule of a minimum; left as they are, named here for the orchestrator.
13. **Tests changed** (to be named in the request):
    - `tests/view/maps-screen.test.mjs`: the test „„Wejdź — wybierz postać” at the top of the card moves the focus to the heading of „Kto idzie”…” (with `decision: D-327`) is replaced by two tests of the bar; the test of the card of Skraj lasu now expects no button on the card. Cause: the task moves the button (item 1).
    - `tests/view/hints-maps-screen.test.mjs`: „with hint 1 over the heading Kto idzie, „Wejdź — wybierz postać” still gives that heading the focus” now presses the bar's button, after a stand-in observer reports the section out of the window. Cause: the same.
    - `tests/view/program-list.test.mjs`: two expected lists of buttons gain „Kopiuj”. Cause: item 3.
    - Lines `decision:` of D-167 (14 lines in `previous-save`, `program-list` view and simulation, `program-panel`), of D-442 (6 lines in `content-revision`, `judging-record`) and the new lines of D-169 and D-327 follow the new wording; no assertion changed with them.

## Reaches beyond the handoff

- D-133, D-402 and D-44 (`foundations/decisions.md`), read whole: tests I altered cite them (the card test of Skraj lasu cites D-133; the reset test of `program-list.test.mjs` cites D-402 and D-44).
- D-328 and D-329 read whole beside D-327 (same region; D-328 cited by the card test).
- D-425 read whole, for the thresholds of the size rule.
- D-334 and D-344: the passages the principle search found, read in part (around the hit).
- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `examples.md` with WAY-03, `.the-way/elements/common/way_of_working.md`, `rules.md`, `reaching_another_skill.md`: the files the foundation step sends to, read whole.
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`: as the method gives.
- `.the-way/product-guidelines/styleguide/SKILL.md`, lines 1–60: to see whether an edit of the styleguide's text inside a change needs that skill; it serves a styleguide task's refinement, so the edit follows the change.
- `gh pr view 202` (body and comments): to read point 4 of the remarks that is the source of item 5.

## Working copies

- `.runs/author/` (logs, `sizes.mjs`, `edit_decisions.py`, kept copies during mutations): removed.
- `.playwright-cli/` in the worktree (the probes, screenshots and console logs of Playwright CLI): removed; the three probes are kept as `reports/author-probe-drop-line.js`, `reports/author-probe-drop-line-sweep.js`, `reports/author-probe-bar.js`.
- `.runs/screenshots/` (clone of the screenshots repository, branch `loop2/trzy-bledy-ekranow`, commit `77a61f6f`): removed after the push.
- The browser sessions closed; both local starts stopped with `npm run local:stop`. Their databases under `.runs/local-start/` are the product's tool's own and stay.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` and `\s+` between words:

- The principle: `never\s+worse`, `only\s+where\s+the\s+result\s+is\s+better`, `only\s+if\s+it\s+comes\s+out\s+better`, `the\s+floor`, `at\s+least\s+as\s+legible`, `minimum\s+of\s+the\s+views`, `minimum\s+that\s+the\s+screens`, `nie\s+gorzej`, `tylko\s+na\s+lepsze`, `nigdy\s+na\s+gorsze`, `stara\s+gra\s+jako`, `not\s+worse\s+than`, `worse\s+than\s+(the\s+)?(old|predecessor|loop)`, and in the guidelines and instruction files `gorsz`, `worse`, `punkt\s+wyj[sś]cia`. Found and changed: D-327 (three passages, and „where a departure is allowed only if it comes out better” in *Rejected*, which the task's list did not quote), D-363, D-311, D-368, D-369, D-325 (outside the task's list). Found and left: D-334 and D-344 (choice 12); the floor of one minute (D-374, D-379, D-387, tests) and the 2:1 floor of D-42, other meanings.
- The button: `Wejdź\s+—\s+wybierz\s+postać`, `wybierz\s+postać`. Changed: the styleguide rule „The screen Mapy” (its *Good*, its *Bad*, the card's point and a new point for the bar; the point of „Kto idzie” still says its heading takes the focus from the button, which stays true), the comments in `maps-screen.css`, `map-card.tsx`, `maps-screen.tsx`, D-327, the tests.
- The list's acts: `duplicat`, `copies\s+a\s+program`, `Nowy\s+program”,\s+„Zmień`, `variant\s+of\s+(a\s+)?program`, `wariant\s+programu`. Changed: D-167 and the lines `decision:` that quote it. Nothing else states the list's buttons.
- The programs that start at 0: `program\s+created,\s+a\s+copy\s+saved`. Changed: D-442 and its quoting lines; D-401's „starts at the content revision 0, as every program made does” stays true.
- The drop line letting the pointer through: `pointer-events`, `lets\s+the\s+pointer\s+through`, `tu\s+wyląduje`. Changed: the comment and rule in `program-panel.css`. The styleguide and D-288 say nothing of it.
- The favicon: nothing states it.

## Unread material

none — every file, entry and passage the handoff names was read whole (`guidelines/testing.md` and `guidelines/styleguide-browser-view.md` in consecutive ranges to their ends).

## Searches not found or unclear

- The skill of decisions asks, at its step 1, for a selection of the log by `elements/common/decision_index.py`; I did not run the script, taking the handoff's list of decisions for the selection and searching the log by phrases for the rest. Unclear whether the one author in a cycle runs the index when the handoff already selects.
- Item 1 of *To do* names the heading of „Kto idzie” as what decides the bar, and the answer adds „gdy listę widać, przycisku nie ma”; the two disagree where the heading is above the window and the characters in it (choice 1).
- The handoff says to read the account-server guidelines only where item 5 leads there; it did not, so none were read.
