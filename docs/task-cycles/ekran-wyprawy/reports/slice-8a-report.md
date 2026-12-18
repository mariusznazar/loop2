done

# Slice 8a report — the header: „Pauza” with its sign and the switch of the pace

The concern: after this slice 19 tests in four files outside my *Change* fail, because they find the header's „Pauza” / „Wznów” button by its exact text, and the text now begins with the sign. They pass on the base. Details and the answer I recommend are under "Questions".

## Commits (task branch `task/ekran-wyprawy`, base `e46f243b`)

- `86728dd6` test: the changed cases of `tests/view/run-header.test.mjs`, written first, failing until the header draws them (red run below).
- `360a9a30` feat: `src/browser/view/run-header.tsx`.

Tree clean after the commits.

## Files changed

- `src/browser/view/run-header.tsx` — +21 / −12 (the pause button carries its sign as text, the five pace buttons become one `ReactJoinedSwitch`).
- `tests/view/run-header.test.mjs` — +96 / −22 (before prettier; the file is formatted).

## What the code does

- „Pauza” stands as „❚❚ Pauza” (U+275A U+275A) and „Wznów” as „▶︎ Wznów” (U+25B6 U+FE0E), both as text in the shared main dense button; no file of `assets/icons/`. The words still come from `pauseLabel` (unchanged); only the sign is chosen by `state.paused`.
- The pace is `ReactJoinedSwitch` of Slice 2 (label „Tempo”, options from `BALANCE.paces`, value `state.pace`, a click calls `controls.setPace`), drawn right after the main button, not disabled in a pause, drawn only where `pauseLabel` is not null (so it goes with „Pauza” after a death and a completion).
- „Koniec przejścia”, „Restart”, the warning of a cut trip plan, „Zakończ” are untouched.

## Checks (each with command and exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/run-header.test.mjs` on `86728dd6` code (src still old) — red: 20 pass, 6 fail (order of the header; the clock and the sign of „Wznów”; the sign as text; classes of the header's buttons; the switch of the pace; after a completion) | 1 |
| `npm test -- tests/view/run-header.test.mjs` after the change (26 pass, 0 fail) | 0 |
| `npm test -- tests/view/run-screen.test.mjs` (25 pass) | 0 |
| `npm test -- tests/view/end-window.test.mjs` (16 pass) | 0 |
| `npx eslint src/browser/view/run-header.tsx tests/view/run-header.test.mjs` | 0 |
| `npx prettier --check src/browser/view/run-header.tsx tests/view/run-header.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of the two files) — 0 errors | 0 |

Not run: `npm test` with no file (held back, WAY-160). The plan's *Checks* name no full run, so there is no mismatch to report there.

Other test files I ran to see what my change touches (not in my *Checks*):

| File | After my change | On the base (`e46f243b`, src reverted for the run) |
|---|---|---|
| `tests/view/hints-run-screen.test.mjs` | 8 pass, exit 0 | not run (passes) |
| `tests/view/discovery-band.test.mjs`, `run-controls-look`, `hint-moments`, `hint-tracker`, `run-screen-state`, `scene`, `state-store`, `tabs-area`, `status-row` | all exit 0 | not run (pass) |
| `tests/view/account-screen.test.mjs` | exit 1: 126 pass, 9 fail | exit 0: 135 pass |
| `tests/view/end-window-game.test.mjs` | exit 1: 25 pass, 2 fail | exit 0: 27 pass |
| `tests/view/end-question.test.mjs` | exit 1: 13 pass, 4 fail | exit 0: 17 pass |
| `tests/view/uncaught-failure.test.mjs` | exit 1: 15 pass, 4 fail | exit 0: 19 pass |

The 19 failing tests (all pass on the base, all fail after my change, all for the same cause — a helper `buttonNamed(root, "Wznów")` / `headerButton(root, "Pauza")` compares `textContent === "Wznów"` / `"Pauza"`, and the header's button now reads `▶︎ Wznów` / `❚❚ Pauza`):

- `tests/view/account-screen.test.mjs` (helper `buttonNamed`, line 180): „a 401 on a save keeps the state, and a sign-in to the same account sends it and returns to the game from it”; „a conflict drops the game, asks for the server's save and builds from it with its sentence in the header until a save succeeds; a refused one there starts anew”; „a game minute that ends the map run in a death is saved at once, settled”; „a save builds the game the load gives: a map run that went on comes back paused at its pace, an ended one on its screen after the end”; „an error of the code in the load of a downloaded save keeps the save, builds no game, and the retry loads it”; „each act of the player that changes the game state is saved at once, and one that changes nothing sends nothing”; „leaving the screen of a map run that goes on pauses it as „Pauza” does and saves at once; a return resumes nothing, …”; „„Wyloguj” on the screen of a map run going on saves it as it goes and pauses nothing, …”; „„← {name}” in the header of a map run that goes on opens the character's screen Postać with the map run paused, …”.
- `tests/view/end-window-game.test.mjs` (helper `headerButton`): „the header has no „Koniec przejścia” while the map run goes on or is paused”; „„Restart” of the window closes it and starts the map run again from game minute zero on the same seed, with the header's „Restart” focused”.
- `tests/view/end-question.test.mjs` (helper `headerButton`, line 168): „the buttons of the panel work while the question stands, …”; „the question lives in the page alone: …”; „„Wróć” closes the question and puts the map run back as it was: …”; „„Wznów” of the header and of the band and „Restart” close the question and do their own act; the pace buttons and a second „Zakończ” leave it”.
- `tests/view/uncaught-failure.test.mjs` (helper `buttonNamed`, line 142): „after an error nothing handled no game is built: …”; „after an error nothing handled, an act of the player changes no state and starts no save”; „after an error nothing handled, in the clock's own reading, the game state stays as it was and every save sends the state from before the error”; „on a game screen the sentence stands once in the row under the menu bar, in warning, beside the sentence of a failed save and not instead of it”.

Whether other test files outside `tests/view/` fail for the same reason I did not search beyond a grep for `Pauza`/`Wznów` over `tests/` and `src/`, which found only the files above, plus `tests/view/discovery-band.test.mjs` and `tests/view/hint-*` (their „Wznów” is the band's own button or a name in a title; they pass).

## Own-work check (WAY-164)

The requirement my work most likely does not meet: To do 1 — the sign stands as text, „▶” with U+FE0E, no file of `assets/icons/`, and the point 2 requirement that the switch stands right after „Pauza” with the pace in force filled in `selected` and its text in `on-accent`, also on the real stylesheet and in a pause.

- Check in the tests: `tests/view/run-header.test.mjs`, the case „the sign of „Pauza” and of „Wznów” is text before its word, „▶” followed by U+FE0E, and a reader of the screen reads the word alone” (exact text with code points U+25B6, U+FE0E, no `img`/`svg`/`.icon-mask`), the order case (the group is the item right after the main button, `role="group"`, `aria-label="Tempo"`), the click case (a click in a pause asks for its pace alone, no button disabled). Break each catches: a sign drawn by a mask, a „▶” without U+FE0E, a switch not right after „Pauza”, a switch disabled in a pause.
- Check in the running game (Chromium 1280 × 720 page area, `https://127.0.0.1:61369`, below): the selected pace button has `background-color: rgb(251, 244, 234)` (= `selected` #fbf4ea) and `color: rgb(26, 18, 8)` (= `on-accent` #1a1208); the main button reads `❚❚ Pauza` with `color: rgb(26, 18, 8)` on `rgb(232, 168, 56)`. It showed what the task says.

## The walk (`walkthrough.md`)

The change alters what a user sees in the running product (the header of the screen of a map run), so the walk was made.

**Where:** Windows 11, Chromium through Playwright CLI 0.1.22 (the Playwright MCP did not connect at the start; the CLI was used as `loop2-play` gives), page area 1280 × 720 px (`innerWidth` 1280, `clientWidth` 1280, no horizontal scroll: `scrollWidth` 1280), the game started with `npm run local` at `https://127.0.0.1:61369`, a made-up account at `example.test`, no touch.

**What the change alters, in the user's words:** „Pauza” and „Wznów” now carry a sign before the word; the five pace buttons stand joined in one framed switch right after it, with the pace in force filled with the light `selected` colour and dark text. Shared code touched: `ReactJoinedSwitch` and `ReactButton` (not changed by me); the pause and pace controls of the screen of a map run (unchanged), and every test that finds the header's button by text (see the failing tests above).

**Scope:** the tests cover the order, the texts, the classes, the clicks and the focus in jsdom. The walk takes what jsdom does not show: the real stylesheet's colours and gaps, the real focus ring, the run really passing time at the picked pace, the header at a real discovery, a real death and a completion.

**Plan of cases and verdicts**

| Case | By what | Verdict |
|---|---|---|
| 1. A map run going on: the header reads „← Ala”, map name, clock, bar „Passa …/480”, `❚❚ Pauza` (main look, 40 px high, text on `accent`), the switch 1× 2× 4× 8× 16× right after it (8 px gap, 36 px high, 1× in `selected`), then „Restart”, „Zakończ” (in `danger`); everything inside 1280 px | Browser: measured `getBoundingClientRect`, `getComputedStyle` and `outerHTML` of the header | Right. Main button x 802–892, switch x 900–1081, „Restart” x 1089 (8 px gaps). Selected button 1×: bg rgb(251, 244, 234), text rgb(26, 18, 8); the others: text rgb(231, 220, 205) on transparent, frame rgb(122, 107, 88). „Zakończ” text and frame rgb(255, 100, 103). Order of the header's children as the plan. |
| 2. A click on 8× selects it alone and the run goes at that pace | Browser: click, read `aria-pressed`, the clock after 1.2 s | Right: after the click `ffftf`, the clock went 71 → 80 in 1.2 s (about 8 game minutes per second). |
| 3. „Pauza” pauses: the word and sign change to `▶︎ Wznów`, the clock reads „(pauza)”, the switch stays and is enabled; a click on 4× in a pause changes the pace and the run stays paused | Browser | Right: `▶︎ Wznów`, „Minuta 81 (pauza)”, no switch button disabled; after the click on 4× `fftff` and the clock still 81 after 1.5 s. |
| 4. „Wznów” resumes the run at the pace picked in the pause | Browser | Right: the run went on at 4× from minute 81 and stopped again at minute 84 at a discovery (see 5). |
| 5. At a discovery: the run stops by itself; the header reads `▶︎ Wznów` as the main button with the switch standing, and the band has its own plain „Wznów” | Browser: a real discovery at minute 84 of the first run | Right: two buttons with „Wznów”: the header's `button main dense` with the sign and the band's `button dense` without; the switch stands with 4× selected. The sign draws as the dark text triangle, not as a coloured emoji (seen on the screenshot; not checked on a phone). |
| 6. A button of the switch keeps the focus across updates and shows the ring; a click in a pause keeps it | Browser: Tab from 2× to 4×, 2.2 s of ticks (clock 84 → 92), then Enter; then 16× focused in a pause | Right: `document.activeElement` stayed on the 4× button through the ticks, outline `solid 2px rgb(251, 244, 234)` with `:focus-visible` true; focused 16× stayed in a pause. |
| 7. After a death (of cold, minute 243 at 16×): the end window opens over the screen and the header is hidden (`hidden`); with the window closed („Zamknij okno”) the header reads „Minuta 243”, „Passa 0/480”, „Koniec przejścia”, „Restart”, „Zakończ”, with no „Pauza” and no switch | Browser: a real death; `.run-header.hidden`, the buttons of the header | Right. Window open: header hidden. Closed: buttons `Koniec przejścia, Restart, Zakończ`, no `.joined-switch`. |
| 8. After a completion (minute 691, composed state loaded through the save request; see below): the same | Browser: a state composed with the functions of the simulation (map „Skraj lasu” on seed 13), sent by `PUT /api/saved-game`, reloaded | Right: window open → header hidden; closed → `Koniec przejścia, Restart, Zakończ`, no switch, the bar „Passa 480/480” in the class `positive`. |
| 9. The pause button does not make the switch jump when its word changes | Browser: the x of the switch in running and in pause | Right: the switch stayed at x 900; „Wznów” is 98 px wide against 90 px for „Pauza”, so the main button grows to the left (the header's items stand at the right edge). See side observation. |
| 10. Side observation | — | The mock-up (`przejscie.html:194`) gives the main button `min-width:96px`; „Pauza” is 90 px wide, „Wznów” 98 px: the main button changes width by 8 px when its word changes (the switch does not move). Not in the task; named only. |

**What I did not check:** the phone layout (the Goal names 1280 × 720 only); „Wznów” and the sign in a browser of a phone (the task leaves Chrome on Android to the cycle); „Restart” and „Zakończ” acts in this walk (unchanged code); the header of a map run after a reload (comes back paused; covered by the tests of the other files); the screen of a map run of the earning loop (no header); other areas of the page.

**What fell wrong and what I corrected:** nothing in the walk fell wrong. The 19 failing tests above came from the change itself and were found by running other test files, not by the walk.

**Requirements left to a later slice:** none named by my section.

**Errors outside the task's scope:** none seen.

**The composed state:** built with `dist/browser/sim/game.js` and `tests/sim/reference-programs.mjs` (`forestBest`) in a one-off script, checked with `loadSavedGame`, sent by the ordinary save request; it holds no account and writes no database.

**Console:** `playwright-cli console debug` had 0 messages after the last load; the console file holds the ordinary `401 (Unauthorized)` for `/api/account` before sign-in and my reload mark. No line beginning `uncaught` or `saved-game-load`. Saved to `.runs/checks/slice-8a-console.txt` and `.runs/checks/console-2026-12-17T21-33-35-946Z.log` (ignored by git, they stay until the end of the cycle).

**Screenshots** (made-up account only, no address on them), pushed to `mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `9a5086687e58c2308028e70e6f34d4b096f45647`:

- ![The header of the screen of a map run while it goes on: „❚❚ Pauza” and the switch of the pace with 1× selected](https://github.com/mariusznazar/screenshots/blob/9a5086687e58c2308028e70e6f34d4b096f45647/loop2/ekran-wyprawy/slice-8a-header-running.png?raw=true)
- ![The header at a discovery: „▶︎ Wznów” and the switch of the pace with 4× selected](https://github.com/mariusznazar/screenshots/blob/9a5086687e58c2308028e70e6f34d4b096f45647/loop2/ekran-wyprawy/slice-8a-header-discovery.png?raw=true)
- ![The header after a death with the end window closed: „Koniec przejścia”, „Restart”, „Zakończ”, no „Pauza” and no switch](https://github.com/mariusznazar/screenshots/blob/9a5086687e58c2308028e70e6f34d4b096f45647/loop2/ekran-wyprawy/slice-8a-header-death.png?raw=true)

I looked at each before pushing. (The screenshot for a completion was not pushed; the case is verdicted from the page state.)

## Other places that state what changed

Searched (from the root, over the files git lists, without `.the-way`, with `\s+` between words): `pace\s+buttons?`, `przyciski\s+tempa`, `five\s+pace`, `the\s+paces\s+go`, `paces\s+and\s+„Pauza”`, `„Pauza”\s+and\s+the\s+paces`; and a grep of `Pauza|Wznów` over `src/` and `tests/`.

Changed (inside my *Change*): the file comment and the doc comment of `RunHeader` in `src/browser/view/run-header.tsx`; the names and the helpers of the cases of `tests/view/run-header.test.mjs`.

Named, outside my *Change*, not changed:
- `guidelines/styleguide-browser-view.md:389-390`, `:1108`, `:1138`, `:1167-1168` — „przyciski tempa” as buttons selected in a group, 36 px, 48 px in the phone layout; the switch of joined buttons is not named there as the form of the pace. (The lines of the rule "Main button, secondary action and tab" that list „Pauza” as a main button do not mention a sign.)
- `src/browser/view/status-row.ts:122` — comment „A pace button: …” on `StatusRowControls.setPace`.
- `src/browser/kitchen-sink/control-samples.tsx:732` — the sample `buttonSample("Pauza", { variant: "dense" }, …)` shows a „Pauza” button without the sign.
- Tests that find the header's button by its old exact text: the 19 above, in `tests/view/account-screen.test.mjs`, `tests/view/end-window-game.test.mjs`, `tests/view/end-question.test.mjs`, `tests/view/uncaught-failure.test.mjs`.
- `foundations/decisions.md:6048`, `:6052` — D-130 *Verification* and *Rationale* say „five pace buttons standing apart” as the violating example; they match the new code (not a stale statement).

Repeats of code: none taken over (the switch is the shared `ReactJoinedSwitch`; the signs are constants of the header).

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, whole sections "Start the game", "Operate the game with Playwright CLI", "Check the phone layout" (first part, to learn the viewport), "Read the console", "Save the console and the chronicle", "Compose a game state", "Show a screenshot to the human", "End the check" and the others up to line 625 — the handoff said to read only what is needed; I did read those.
- `foundations/decisions.md` D-132 (`:6099-6161`, whole, named in the handoff's list but not in the *Read* of the section; read).
- `.claude/skills/loop2-play/compose-state.mjs` (first 80 lines), `tests/sim/reference-programs.mjs` (parts), `tests/sim/understanding-fixture.mjs` (parts) — to compose the states of the walk.
- `src/browser/styles.css:1195-1285` and `src/browser/run-screen.css:225-375` — to see what the header and the switch draw; no change there.
- The mock-up `przejscie.html:186-197`.
- `src/browser/view/controls/react-button.tsx` whole (to find how a button's text and `label` are drawn).

## Unread material

- The whole `src/browser/view/status-row.ts`: read only `:55-104` (the range the handoff names).
- `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- `foundations/decisions.md` D-21, D-130, D-132, D-62: read in the ranges the handoff names, whole.
- `.claude/skills/loop2-play/SKILL.md`: not the part of "Check the phone layout" after line 160 (the measurement scripts, lines 160-282) and the section "Read motion from a stream of frames" beyond its first lines, and the last section ("What this start cannot check") beyond its first lines: not needed for a 1280 × 720 walk.
- `tests/view/shared-controls.test.mjs` (the cases of the joined switch): not read; its existence was seen by grep only.

## Searches not found or unclear

- The aria-label of the switch: the plan and the task do not name it. I used „Tempo”, as `src/browser/kitchen-sink/run-control-samples.tsx` already does for the switch of the pace; no source for the word in the task or in the foundation (I looked for it in `foundations/decisions.md` by `Tempo` only through D-130/D-21, which do not give one).
- The accessible name of the pause button: the task gives none either; the mock-up gives `aria-label="Pauza"` (`przejscie.html:194`); I gave the button `label={pause}` („Pauza” / „Wznów”) so that a reader does not read the signs.
- `guidelines/coding-browser-module.md` does not list `src/browser/view/controls/react-joined-switch.tsx` in its table "Files of this kind" (it lists the controls up to `react-text-field.tsx` and does not name the switch of joined buttons, `react-more-menu.tsx`, `react-item-badge.tsx`), and its text on the shared controls does not name the switch of joined buttons among them (it names `ReactSwitch`, the setting's switch, but not `ReactJoinedSwitch`). Probably for the foundation step or a later slice; not in my files.
- Playwright MCP did not connect at the start (CONNECT_TIMEOUT); the CLI was used.

## Choices

- Sign chosen by `state.paused`, word taken from `pauseLabel` (rejected: a map from the word to the sign — it would repeat the words as keys; rejected: changing `pauseLabel` to return the signed text — `status-row.ts` is outside my *Change* and `tests/view/status-row.test.mjs` holds its text).
- `label={pause}` on the main button so that the accessible name is the word alone (rejected: no label — a reader says „heavy vertical bar” twice; cost if wrong: none for tests, which read `textContent`).
- The switch's label „Tempo” (rejected: no better source).
- Two commits (test, then code) in the repository's style, with the first one's code old, so the red run is the first commit's own.

## Questions

1. The 19 tests above in `account-screen`, `end-window-game`, `end-question` and `uncaught-failure` pass on the base and fail after my change, because the sign is part of the button's text, as the task requires (To do 1: the signs stand as text like „✕”). They stand outside my *Change*, so I did not touch them. Recommended answer: send me back (or another executor) to change the four helpers `buttonNamed` / `headerButton` so that they find the header's pause button by its word with the sign, for example by `aria-label` (the button now has `aria-label="Pauza"` / `"Wznów"`) or by a text that ends with the word — a change of the helper only, not of the expectations — and rerun the four files plus `run-header`. Cost if left: the full `npm test` fails on these 19 until then. A different answer — the sign drawn outside the text by CSS — would go against To do 1.

## Repair after the orchestrator's answer to the question (added)

The orchestrator sent me back to the four files (changed outside my *Change* because it sent me back): `tests/view/account-screen.test.mjs`, `tests/view/end-window-game.test.mjs`, `tests/view/end-question.test.mjs`, `tests/view/uncaught-failure.test.mjs`. In each, the one helper that finds a button by text (`buttonNamed` / `buttonIn`) now matches `textContent === text` or `aria-label === text`. No assertion changed. Commit: see the last commit of the branch (message "test: the helpers that find a button by its text find the header's „Pauza” and „Wznów” by their accessible name too…"), after `360a9a30`. Each file has +4/−1 lines of the helper (prettier-formatted).

Not read whole: these four test files (account-screen is about 5000 lines); I read the helper and its neighbours and changed the one predicate.

Checks after the repair (command, exit):
- `npm test -- tests/view/account-screen.test.mjs` 0 (135 pass); `end-window-game` 0 (27 pass); `end-question` 0 (17 pass); `uncaught-failure` 0 (19 pass); `run-header` 0 (26 pass); `run-screen` 0 (25 pass); `end-window` 0 (16 pass).
- `npx eslint` on the four files plus `run-header.tsx` and its test: 0. `npx prettier --check` on the four files: 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.

Question 1 is answered and closed. Recorded autonomous choices (kept as asked): the `aria-label` of the pause button equal to its word, and the label „Tempo” of the switch; neither has a source in the task.
