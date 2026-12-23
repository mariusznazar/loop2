# Author report: usterki-po-sprawdzeniu-w-grze

**Status:** done

Branch `task/usterki-po-sprawdzeniu-w-grze`, base `31fa7b98`, head `cf270113`. Committed, not pushed. main not merged.

## Commits

- `567a4f0b` reset window no higher than the screen
- `168d2d3a` no ring round the owner panel after „Spróbuj ponownie”
- `c8a9f77e` strip under the ring of joined buttons
- `f2fe308c` sentence of a loss light and closable beside a hint, with D-482, D-529, D-536
- `cf270113` styleguide

The commits were split after the work was finished; the tests ran on the whole change, not on each commit.

## Files changed (added / removed lines)

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 11 | 11 |
| `guidelines/styleguide-browser-view.md` | 14 | 6 |
| `src/browser/kitchen-sink/kitchen-sink.css` | 7 | 1 |
| `src/browser/programs-screen.css` | 22 | 2 |
| `src/browser/styles.css` | 23 | 7 |
| `src/browser/view/accounts-screen.tsx` | 6 | 1 |
| `src/browser/view/controls/react-tutorial-step.tsx` | 24 | 11 |
| `src/browser/view/controls/react-tutorial-window.tsx` | 32 | 15 |
| `src/browser/view/controls/tutorial-reach.ts` | 71 | 8 |
| `src/browser/view/start-anew-window.tsx` | 40 | 27 |
| `tests/view/accounts-screen.test.mjs` | 24 | 0 |
| `tests/view/shared-controls.test.mjs` | 29 | 0 |
| `tests/view/start-anew-window.test.mjs` | 63 | 0 |
| `tests/view/tutorial-step-reach.test.mjs` | 109 | 3 |
| `tests/view/tutorial-step.test.mjs` | 87 | 0 |
| `tests/view/tutorial-window.test.mjs` | 85 | 11 |

## Checks

Tests written first, failing on the old code, then after the change. Command `npm test -- tests/view/<name>.test.mjs`:

| Test file | Before the change | After |
|---|---|---|
| `start-anew-window` | exit 1, 3 failed | exit 0, 11 passed |
| `tutorial-step-reach` | exit 1, 3 failed | exit 0, 19 passed |
| `tutorial-window` | exit 1, 4 failed | exit 0, 13 passed |
| `tutorial-step` | exit 1, 3 failed | exit 0, 32 passed |
| `shared-controls` | exit 1, 1 failed | exit 0, 183 passed |
| `accounts-screen` | exit 1, 1 failed | exit 0, 27 passed |

Between the two, one run of `tutorial-step-reach` and one of `shared-controls` failed on one case each (exit 1). Both were faults of the new tests (order of an assertion on the focus event; a line break inside the shadow's value) and were corrected in the tests.

On the finished change:

- `npm run build`: 0
- `node --test tests/view/*.test.mjs`: 0, 3122 passed (78 s)
- `npm test -- tests/invariants/<name>.py` for `test_browser_view_focus_outline`, `test_browser_view_token_values`, `test_browser_view_framework`, `test_application_build_kitchen_sink`, `test_design_token_contrast`: 0 each
- `npm test -- tests/quality/<name>.py` for `test_function_and_file_size`, `test_quality_invariants`, `test_source_tool_scope`: 0 each
- `npx eslint src/browser tests/view`: 0
- `npx prettier --check src/browser tests/view guidelines/styleguide-browser-view.md`: all files pass. Other files of `guidelines` do not, and this change does not touch them.
- `npm run typecheck`: 0
- `python -B .the-way/elements/common/foundation_check.py`: 0. An earlier run gave 1 error, D-482 at 607 words of 600; shortened.
- `python -B .the-way/instruction-files/check_instructions.py`: 0

Not run: the whole gate (`npm test` without a path), which the handoff forbids; the tests outside `tests/view` and the invariant and quality tests not named above, `tests/sim` and the server's among them, for the same reason. No new or changed invariant test. No check took over 15 minutes.

## Own-work check

Requirement most likely unmet: „Zamknij” reachable by keyboard at a hint. The hint is drawn at the end of the body, so the browser's own Tab never came to „Zamknij”: on the base it went hint buttons, BODY, frame. After the change, in Chromium at both sizes, Tab goes „Pomiń”, „Dalej”, „Zamknij” and round again, Shift+Tab the other way, also with a loss sentence 913 px high at 360 × 740, where Tab scrolls „Zamknij” into view.

## Walk

Where: Chromium through Playwright, local start `https://127.0.0.1:53472`, made-up accounts at `example.test`, 1280 × 720 and 360 × 740 (the phone with touch). Not checked: other browsers, a real phone, a screen reader.

| Case | By what | Verdict |
|---|---|---|
| Reset window: buttons in sight at opening, „Mapy”, „Mapy” + „Odkrycia”, „Wszystko” | position of window and buttons, both sizes | Pass. Window 704 px of 720 and 724 px of 740; buttons at 659–699 and 671–719 in every set. Before: 828–903 and 875–950 px, buttons out of view. |
| Reset window: one whole field beside the sentences on the phone (Q1, Q5) | worst set measured | Pass, see Q5 below |
| Loss sentence at a step of a first visit | mouse, touch, Tab, Shift+Tab, Enter | Pass. „Zamknij” closes only the sentence, focus goes to the step; a click on the dimmed „Wybierz mapę” does nothing |
| Loss sentence at a tutorial window | as above, page scrolled too | Pass. The window stands below the sentence, grows as the page scrolls, is centred again after closing |
| Very long loss sentence, 360 × 740 | 40 lost programs, sentence 913 px | Pass. „Zamknij” and the hint's buttons are both reached |
| Loss sentence at a step of a later moment | mouse, open menu „Konto” | Pass. The step stays, no ring; the menu lies over the sentence, its 4 items clickable |
| Ring on the pace switch | keyboard, both sizes | Pass, strip seen at both sides of the ring |
| Ring on the connector „wszystkie / którykolwiek” | keyboard, rule editing, 1280 × 720 | Pass, not clipped |
| Ring in the kitchen-sink sample | page built and looked at | Pass, same strip |
| „Spróbuj ponownie” in the owner panel | keyboard, request failed on purpose | Pass. Focus on the screen, no ring, next Tab on „Zablokuj” of the first account |
| Side observation | whole walk | Keyboard entry from content draws the ring round the whole screen (below). Console: 401, 404 and failed requests at places the walk provoked, and `saved-game-rescue` from the damaged saves I sent; no other error |

What fell wrong in the walk and needed a correction: nothing.

### Q5, measurement at 360 × 740

Worst set: „Mapy” alone with an unsaved program copy, three red sentences, 176 px. The scrolling part keeps 416 px; the tallest field with its explanation takes 143 px. „Wszystko” with an unsaved copy: sentences 155 px, scrolling part 437 px. A whole field fits, so the red sentences stay in place on the phone as on the computer, in one layout.

### Look and record: ring round the whole screen on keyboard entry

- From the menu bar (Mapy, Wiedza, Enter): the focus stays on the menu item with its own ring; no ring round the screen.
- From content (Siedziba „Wybierz mapę →” to Mapy; the link „Agent” to Postać): **the ring round the whole screen appears**, 1248 × 894 and 1248 × 550.

Not corrected, as the task says.

### Look and record: behaviours of #235, item 1

| Behaviour | Result |
|---|---|
| „Zakłada włócznię” in „Teraz” and in the chronicle | seen in both (minute 20) |
| „Włócznia pękła” in the chronicle | seen (minute 190) |
| „Bierze włócznię z plecaka do ręki” | seen in the chronicle (minute 190) |
| Taken-off things enter the chest before the loot after a loop | seen: chest 59 of 60, spear taken off, after the pass the chest holds the spear and not the looted stick |
| „Zdejmij” in a loop at a full chest | seen: disabled, with „skrzynka pełna” |
| „Za dużo prób. Spróbuj ponownie za kilka minut.” | seen at the 6th wrong login; the first five gave „Nieprawidłowy adres e-mail lub hasło.” |
| Menu „Konto” over Siedziba and Mapy | seen at both sizes, all 4 items clickable |

No defect found among them.

### Screenshots

- Reset window, computer: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-reset-computer.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-reset-computer.png?raw=true)
- Reset window, phone: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-reset-phone.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-reset-phone.png?raw=true), [after, most sentences](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-reset-phone-most-sentences.png?raw=true)
- Loss sentence at a step, computer: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-step-loss-computer.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-step-loss-computer.png?raw=true)
- Loss sentence at a step, phone: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-step-loss-phone.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-step-loss-phone.png?raw=true)
- Loss sentence at the window, phone: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-window-loss-phone.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-window-loss-phone.png?raw=true)
- Ring on the pace: [before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-pace-neighbour.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-pace-neighbour.png?raw=true). **This „before” was made on the new code with the strip switched off in the browser**, to show the same button in both; every other „before” comes from the base code.

Each picture was looked at. In the „before” of the step on the computer the frame of the step carries the focus ring and in the „after” it does not: this change does not touch when that ring is drawn; my guess, not verified, is that the last input before the picture differed (keyboard and mouse). Every account in the walk was made up at `example.test`.

## Foundation entries

- **D-482**, `row 2`. EN: while a hint of a first visit or a window stands, everything under it is out of reach save its own buttons and what D-529 excepts. PL: gdy stoi podpowiedź pierwszej wizyty albo okno, poza jej przyciskami działa tylko to, co wyłącza D-529.
- **D-529**, `row 2`. EN: a sentence of a loss stays light and its „Zamknij” works by mouse, touch and keyboard; a window stands below it, and Tab goes round the hint's buttons and „Zamknij”. PL: zdanie o stracie zostaje jasne, a jego „Zamknij” działa myszą, dotykiem i klawiaturą; okno stoi pod nim, a Tab krąży między przyciskami podpowiedzi i „Zamknij”.
- **D-536**, `row 2`. EN: the frame of a step keeps off each sentence of a loss that stands. PL: ramka kroku nie leży na zdaniu o stracie, póki ono stoi.

No new decision, no pair of examples added. *Relations* of D-529 gained `derives from D-286`.

Settlements: row 1, 3 and 4 in `guidelines/styleguide-browser-view.md` (The screen Programy; the switch of joined buttons; Visible focus and Focus does not fall to the page); row 2 in the three decisions and in Hints of the tutorial of the styleguide.

## Reaches beyond the dispatch

- `src/browser/kitchen-sink/kitchen-sink.css`: the page draws the focused state by its own rules, so without the strip its sample would show the old look.
- `src/browser/styles.css`: the open menu „Konto” raised one layer (4 to 5), since the sentence of a loss now lies at 4 and would cover it.

**Other places that state what changed:** searched `foundations`, `guidelines`, `src`, `.claude` and `README.md` for the row of warnings, out of reach, own buttons, „Zamknij”, z-index, `page-loss`, `tutorial-window`, `joined-switch`, `start-anew`. Changed: the module comments of `tutorial-reach.ts`, `react-tutorial-step.tsx`, `react-tutorial-window.tsx`, `start-anew-window.tsx`, the comments of `styles.css` and `programs-screen.css`, and the kitchen-sink rule above. Only named: `src/browser/view/tutorial-layer.tsx:12` speaks of the row of warnings alone and stays true. No repeat of code taken over.

**Unread material:** the other files of the cycle's directory, which the handoff keeps from me; nothing else known.

**Searches not found or unclear:** none

## Choices

- Tab is moved by the page only while a sentence of a loss stands. Rejected: always, which would change the keyboard at every hint. Cost if wrong: one condition.
- The window stands below the sentence and shrinks. Rejected: covering the sentence, against row 2. Cost: with a very long sentence the window is small until the page is scrolled or the sentence closed.
- The strip is a shadow. Rejected: a second outline, which D-47 excludes. Cost: it covers a few pixels of the neighbour, as Q3 accepted.
- The reset window scrolls itself into view at opening and after a tick. Rejected: moving it to the middle of the screen (Q1 c).

## Working copies

Removed: `.runs/author/` (scripts, test outputs, patches), `.runs/screenshots/` (clone; its branch is pushed), `.playwright-cli/`, `.runs/local-start/55164-53472-d948029acf4b0f5b/`, `.runs/local.log`, all under this worktree. Browsers and the local start are ended.

Left: `.runs/checks/console.txt`, which the play skill keeps until the end of the task; `.runs/pre/`, which stood there and is not mine.

## Problems

None open.
