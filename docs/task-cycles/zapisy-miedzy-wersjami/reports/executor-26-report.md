# Report — executor of slice 26

**Status:** done with concerns

## Commits and files

Commit `42b304a9` — `feat: :sparkles: save the present game before a reset and reset a part of it` (not pushed).

| File | + | - |
|---|---|---|
| `src/browser/view/page-swap-acts.ts` (new) | 169 | 0 |
| `src/browser/view/previous-save-access.ts` (new) | 10 | 0 |
| `src/browser/view/page-game-acts.ts` | 5 | 59 |
| `src/browser/view/app.ts` | 14 | 10 |
| `src/browser/view/previous-save-lines.ts` | 14 | 3 |
| `tests/view/page-reset-scope.test.mjs` (new) | 309 | 0 |
| `tests/view/previous-save.test.mjs` | 60 | 89 |
| `tests/view/uncaught-failure.test.mjs` (outside *Change*) | 1 | 0 |

## Concerns

1. The foundation check exits 1 with 20 errors, none in a file of this slice's *Change*. Among them `tests/view/saved-game-controls.test.mjs:63, 77, 79, 106, 131` quote sentences of D-402 and D-507 that no longer stand (line 131 quotes "sends no save of its own", which this slice makes false in code). That file is not in this slice's *Change*.
2. `guidelines/coding-browser-module.md` (lines 399-403) still says that `page-game-acts.ts` holds the reset of the game. It now stands in `page-swap-acts.ts`. Named, not changed (outside *Change*).

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/page-reset-scope.test.mjs` | first run exit 1 (5 of 5 failed, "not wrapped in act(...)": fault of the test harness); after wrapping in act, exit 0, 5 pass |
| `npm test -- tests/view/previous-save.test.mjs` | exit 0, 21 pass |
| `npm test -- tests/view/uncaught-failure.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/view/page-session-and-forms.test.mjs` | exit 0, 18 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `npm run typecheck` | run before the tests were written; no error printed |
| `npx prettier --check`, `npx eslint` on the changed files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, see concern 1. Before this slice's change it also exited 1, with 10 errors in `previous-save.test.mjs` (now gone) |

Not run: the whole gate (handoff). The new tests were not seen failing against the old code: the act they call (`page-swap-acts.ts`) did not exist. No new invariant test.

## Own-work check

Requirement read as most at risk: "On any failure [the clock and saver] start again" — a whole reset that the server refuses after the save must leave a game that saves. Check: `previous-save.test.mjs`, the three `FAILED_RESETS` cases press „Nowy program” after the failure and require one save on revision 4. They pass; without `goOn` the saver stands still and sends nothing.

Not covered by a test: an error nothing handled during a **partial** reset (the page then builds no game). It rests on the page's `showGame`, which reads `memory.failed`; the harness of the new test replaces `showGame`, and the screen cannot ask for a part before Slice 29.

## Changed tests and their cause

The cause in each is D-402 as it now stands: the page saves the present game first.

- `previous-save.test.mjs`: the reset cases answer that save before the reset request; the revision after a failed reset is 4, not 3.
- Removed: "... of the old saver during the reset is dropped when the reset succeeds" (two cases) and "a conflict that the old saver gets after the reset is not acted on". The reset request now leaves only after every save is answered, and the saver then stands still, so no such outcome can arise. "... waits, and a failed reset acts on it" became "... of a save on its way when the reset is confirmed ends the act, with no reset".
- The logout cases confirm the reset after the logout's own save is answered. The conflict variant of "a logout that fails after the reset built the new game" is gone: after a conflict the saver is stopped and the reset ends with its sentence, so no new game is built.
- `decision:` lines of D-402 quote its present sentences.
- `uncaught-failure.test.mjs`: one added answer to the save of the present game.

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:55714`, a made-up account at `example.test`, the privilege granted with `account-previous-save` on the start's database.

| Case | By what | Verdict |
|---|---|---|
| The save of the present game fails: nothing reset, one sentence, the game stays | browser, `PUT /api/saved-game` aborted, screenshot | pass: no reset request, „Nie udało się zacząć gry od zera. Gra zostaje bez zmian.”, both programs stay, control at rest; the saver's own line „Nie udało się zapisać postępu. Gra spróbuje ponownie.” stands too |
| While the save waits, the control and „Wyloguj” cannot be pressed | browser, the PUT held | pass, both disabled, only the PUT sent |
| A whole reset saves first, then asks for the reset | requests of the page | pass: `PUT` basedOn 3 without mark, then `POST /api/saved-game-reset` |
| The new game and its sentence, no save at once; first act saves on 0 | page and `GET /api/saved-game` | pass |
| The previous save holds the game as it stood at the confirmation | `GET /api/previous-saved-game` | pass: programs „Program”, „Program 2”, character „Ala” |
| An account without the privilege has no control | privilege revoked, reload | pass |
| Side observation | browser console errors after the last reload | none |

Not checked in the browser: a running loop standing still during the act (covered by `tests/view/standing-still.test.mjs`); the phone layout (no element or style changed).

Left to Slice 29: the partial resets (`task.md:49-56`), their sentence on the screen included.

Screenshot: looked at, not shown to the human (it shows existing controls with an existing sentence); removed with the working directory.

## Choices

- **A reset confirmed while the save before a logout waits** sends nothing and shows `RESET_FAILED`. Reason: the saver would answer `saveAndStandStill` with the logout's save and hold nothing still. Rejected: a change of `game-saver.ts` (outside *Change*). Cost if wrong: the player presses again. While the logout's request itself waits, the reset goes on as before.
- **Sentence of a partial reset**, not given by the task: „Poprzednia gra czeka jako poprzedni zapis.”, and with a kept program „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z wyprawy zapisano jako program „{name}”.” Rejected: `GAME_STARTS_ANEW` for a part, which would say the game starts anew. Cost if wrong: one string.
- **The state for a partial reset** is `view.keep().document.game`, read while the game stands still. Rejected: a new method of the game view (`game-view.ts` is outside *Change*).
- **The new test calls `resetGame` itself** with the real page places and game view and its own `showGame`, since the screen asks only for the whole game. Cost: the page's own `showGame` is not run for a partial reset until Slice 29.
- The browser function is named `mayRestoreAndStartAnew`, as the server's; `app.ts` gives both the control's flag and the act from it.
- Items that do not fit in the chest at „Mapy” (`lost` of `resetByScope`) are not named after the reset: D-402 has the window say so before.

## Reaches beyond the dispatch

`game-view.ts`, `game-saver.ts`, `state-store.ts`, `clock.ts` (part), `opened-save.ts`, `reset-scope.ts`, `kept-copy.ts`, `carried-notice.ts`, `programs-reset.ts`, `page-places.ts` — to call the act of Slice 25 and the reset of Slice 23 as they are. `tests/view/standing-still.test.mjs`, `tests/sim/reset-scope.test.mjs` (part), `tests/view/page-document.mjs` — test fixtures.

## Other places that state what changed

Searched with `rg -U` for `page-game-acts`, `resetowi\s+gry`, `reset\s+gry`, `sends\s+no\s+save`, `no\s+save\s+of\s+its\s+own`.

- Changed: header comments of `page-game-acts.ts`, `previous-save-lines.ts`, `app.ts` (two places).
- Named only, outside *Change*: `guidelines/coding-browser-module.md:399-403` (concern 2); `tests/view/saved-game-controls.test.mjs:131` (concern 1).
- Stays true: `programs-reset.ts:54` ("The game sends no save and no request for the reset of its own": the page does both).

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-905 of 1765; the rest (rules of single screens and further general rules) not read. No screen element or style changed.

## Searches not found or unclear

none

## Working copies

`.runs/executor-26/` (walk scripts, server log, screenshot), `.runs/executor-26-fc-base.txt`, `.runs/executor-26-fc.txt` and `.playwright-cli/`: removed. The local start was ended with `npm run local:stop` and the browser closed; its database stays under `.runs/local-start/` as the tool leaves it.

## Problems observed

- One background command of mine hung: a `python -` with a heredoc, against the handoff. Stopped with TaskStop; no `python -` process remained.

## Fix of the review's finding I1

**Status:** done. The Minor findings M1 and M2 are left, as the orchestrator said.

- `src/browser/styles.css`: `.confirmation-notice` got `overflow-wrap: anywhere`, and its comment says why.
- `tests/view/page-reset-scope.test.mjs`: the case of the kept program now also requires that the stylesheets give its sentence `overflow-wrap: anywhere`. It reads the rules, not a layout.

Checks: `npm test -- tests/view/page-reset-scope.test.mjs` exit 1 before the CSS change (that case: expected "anywhere", got undefined), exit 0 after (5 pass); `npm test -- tests/view/login-card.test.mjs` (the other user of the class) no failure shown; `npx prettier --check` on both files and `npx eslint` on the test exit 0. Both layouts, in Chromium with `reports/review-26-width-probe.js` changed to measure the class at 360 and at 1280 px: scroll width 360 of 360 and 1280 of 1280. The probe builds the paragraph itself; the whole game cannot ask for a partial reset before Slice 29.

Working copies: the changed copy of the probe in `.runs/executor-26/` and `.playwright-cli/`, removed; the browser closed.
