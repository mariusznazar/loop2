# The one fix of the cycle

- **Status:** `done with concerns` — every finding of the file is fixed, none contested. The concern: F1 needed a new decision, D-1551, which narrows D-536 and which no row of the task carries. It is for the human to see in the request.
- **Commits:** `f6f4e001b` (code, tests, foundation, guidelines), `9a905815f` (loop2-play and its copy). Base of the fix: `19d2df14c`. Not pushed.
- **Files:** 12 changed, +206 / -90 lines; of product code only `src/browser/view/controls/react-tutorial-step.tsx`.

## Findings

| Finding | State | What was done and what shows it |
|---|---|---|
| I-1, D-1193 | fixed | `tests/view/tutorial-step.test.mjs`: the test of the row runs at 360 px and at 1280 px; the test of the bar of tabs also puts a row of 48 px above a bar of 52 px and expects a scroll of 90 px. The wrong `decision:` line is off the test of the bar. The reviewer's two broken versions (the row on a phone only; the larger height for the sum) now fail, exit 1 each |
| I-2, D-283 | fixed | `tests/view/journey-screen.test.mjs`: each case starts from a third state too, a journey at a discovery; after leaving it is still paused and its discovery stands. The broken version that counts a discovery as going on now fails, exit 1 |
| M-1 | fixed | `guidelines/coding-browser-module.md`: `createMenuBar` returns `sign` too, which `createPagePlaces` puts first in `main` |
| M-2, D-250 | fixed | *Verification* now says it speaks of the earning loops and the work at the camp |
| M-3, D-1472 | fixed | `tests/view/journey-links.test.mjs`: the sign after a return goes away at „Restart” and at „Zakończ” |
| M-4 | fixed | `loop2-play` and its copy: step 3 wrapped; „They” is „These three signs” |
| Red tests 1–3 | fixed | The tests were outdated, the code is right. Each now expects `var(--journey-sign-cover, 0px)`, the window's top while no journey waits. That the variable is set only while a row stands is held by `tests/view/journey-links.test.mjs`, "what sticks to the top of the window stands under the sign while one stands" |
| F1 | fixed | See below |
| Side observation | fixed | The sentence was not true of the code: `tutorial-layer.tsx` plays the pick through `playPickHeld`, which holds the outing. The layer is not touched by this change. `loop2-play`, step 2, now says that the step holds a journey whose program has two rules or more, where it was not shown yet |

M-5 was left, as ordered.

### F1

When the row comes or leaves while a step stands, and the frame stood whole in the window and would not any more, the page scrolls once more, by the same working out as when the step comes to stand. In every other case nothing is scrolled: a frame that stays whole, and one the player had scrolled away.

Checked in the running game, headless, 1280 x 720, with the walk's case (the step „Krainy i mapy” on Mapy, a discovery in the background): before the row the card at 0–268 px; after it the card whole at 451–719, its buttons at 664–704, the element at 197–439, the row at 0–48. This is the place the walk saw where the row was there first. At 360 x 740 the card stayed at 456–732 before and after.

The new test failed before the code (exit 1: expected a scroll to 281, got none). Two broken versions, one that scrolls after a player's own scroll and one that scrolls though the frame stays whole, fail it, exit 1 each.

## Foundation entries

- **D-1551, new, `the cycle's`.** EN: when the row of a waiting journey comes or leaves and takes the whole frame of a standing tutorial step partly or wholly out of the window, the page scrolls once more; otherwise it does not. PL: gdy wiersz czekającej podróży pojawia się albo znika i przez to ramka stojącego kroku samouczka, dotąd cała w oknie, z niego wychodzi, strona przewija się jeszcze raz; w innych wypadkach nie. Narrows D-536, whose text stands unchanged: „the step scrolls the page again only when it stands at another element”. It stands as an entry of its own because D-536 has no room under the limit of 600 words.
- **D-250, *Verification* only.** EN: what no test checks is that the loops and the camp go on while an outing stands. PL: bez testu jest tylko to, że pętle i obóz idą dalej, gdy wyprawa stoi. The meaning is unchanged, so no mark.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `tests/view/tutorial-*.test.mjs`, last code | exit 0, 247 pass |
| those and `run-screen-phone-look`, `shared-controls`, `rule-editing`, `journey-screen`, `journey-links`; before D-1551 was moved out of D-536 and a comment was added | exit 0, 503 pass |
| first run of the changed tests, before the code | exit 1, 2 fail: F1 as meant; the return of M-3 for a wrong fixture of mine, corrected |
| `foundation_check.py` | 0 errors; once 1 error before, D-536 over 600 words, which led to D-1551 |
| `check_instructions.py` | 0 errors, 0 warnings |
| ESLint and Prettier on the changed files | exit 0 |
| `test_function_and_file_size.py`, `test_styleguide_length.py`, through the queue | exit 0 |

Not run: the full gate, whole `tests/view` and `tests/sim`, `tests/browser`, `tests/invariants`.

## Choices made

- The step scrolls only where the frame stood whole before. A scroll at each coming of the row would take the page back from a player who scrolled the step away.
- The same rule holds when the row leaves, and for a step of a later moment.
- Known limit: where the row comes during the step's own smooth scroll, the frame may not stand whole yet, and then nothing is scrolled again. The player's wheel still brings it in.

## Defects left uncorrected

- M-5, outside the task.

## Other places that state what changed

Changed with the code: the head comment of `react-tutorial-step.tsx` and the list *Decision* of the tutorial's section in `guidelines/styleguide-browser-view.md`.

## Searches not found or unclear

- Tests in `tests/view` and `tests/browser` that read the top of a stuck element: beside the three named and `journey-links`, only `send-card.test.mjs:3049`, which matches a part of the value and holds. None found in `tests/browser`.

## Unread material

- `tests/browser` was searched, not read whole.

## Working copies

`.runs/author/` and `.playwright-cli/` removed; the browser closed, the local start stopped. `git status` is clean.
