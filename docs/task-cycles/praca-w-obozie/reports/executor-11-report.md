# Report: executor of slice 11

**Status:** done

**Commits:** `f86f231f` (feat, the slice), `b084a178` (fix, a defect the browser walk showed), `478b8812` (docs, two guideline files, sent back by the orchestrator). Not pushed; tree clean.

**Files** (added / removed against `e43c3543`): `src/browser/catching-up.css` 32/0 · `src/browser/index.html` 1/0 · `src/browser/view/catching-up.tsx` 129/0 · `src/browser/view/clock.ts` 132/8 · `src/browser/view/game-view.ts` 11/1 · `src/browser/view/state-store.ts` 17/6 · `tests/view/catching-up.test.mjs` 409/0, all in *Change*. Outside *Change*, on the orchestrator's message: `guidelines/coding-browser-module.md` 3/1 and `guidelines/coding-simulation-module.md` 5/0.

## What stands now

- `clock.ts`: `passCatchUp` passes parts of `catchUpPart`, half a second in one piece, then each part from a timer. A part aims at 30 ms; its number of minutes follows the time the part before it took. The result reaches the store once, at the end.
- `Clock.saveTime()` replaces `moment()` as the stamp of the saver and of `keep`: the save time the loaded state came with, until its catch-up is done; the latest reading after that. `Clock.catchingUp()` makes the store refuse every result meanwhile.
- `catching-up.tsx`: the notice, a root of React of its own at the end of the body, with `role="dialog"`, `aria-modal`, named by its line. It holds the focus, the presses and the keys, and gives the focus back.

**Foundation, row 11:** D-240's *Verification* says no test checks "when „Przeliczam zdarzenia” shows and how long it stands". `tests/view/catching-up.test.mjs` now holds that part, in four cases with the `decision:` line. The other unchecked part, what a character finds at the campfire of the camp, is not held by this slice. No entry was changed.

## Checks

| Command | Exit code |
| --- | --- |
| `npm test -- tests/view/catching-up.test.mjs`, with `clock.ts`, `state-store.ts` and `game-view.ts` of the base | 1 (12 of 14 cases fail) |
| `npm test -- tests/view/catching-up.test.mjs`, final | 0 (15 cases) |
| `npm test -- tests/view/clock.test.mjs` | 0 (28) |
| `npm test -- tests/view/state-store.test.mjs` | 0 (14) |
| `npm test -- tests/view/standing-still.test.mjs` | 0 (6) |
| `npm test -- tests/view/page-saved-game.test.mjs` | 0 (19) |
| `npm test -- tests/view/page-restore.test.mjs` | 0 (8) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `npm run typecheck` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 reports |
| ESLint on `src/browser/view` and the new test, Prettier on the changed TypeScript and test files | clean |
| `python -B scripts/test.py` on `tests/invariants/test_browser_view_focus_outline.py`, `test_browser_view_framework.py`, `test_browser_view_token_values.py` | 0 each |

These ended with 0 before the second commit, which touches only `catching-up.tsx` and its test, and were not run again after it: the three invariant tests above and the view tests `camp-saving`, `game-saver`, `page-earning-loops`, `page-headquarters-report`, `knowledge-entering`, `tutorial-tracker`, `uncaught-failure`, `screen-focus`, `page-screens-by-address`.

- **Order of the tests, against the method:** I wrote the code first and the tests after it. The failing run above was made afterwards, by putting the three wired files of the base back under the finished test. Two cases pass on the base: the short catch-up, which is to stay as it was, and "the time the computing took passes at the first reading", which the base already did. The 15th case (scrolling keys) was written together with its correction and never run without it; the defect itself was seen in the browser.
- **The tests catch what they name:** four deliberate defects, one at a time, each failed the case meant for it: the save stamped with now; results taken during the catch-up; parts going on while the game is held still; parts not stopped at a disposal or a halt.
- **Not run:** the full `npm test`, by the human's limit; CI runs it. So `tests/browser/` and the rest of `tests/quality` did not run on this change. No Stryker: nothing of the simulation changed.
- **Memory limit:** I read the free memory twice, before the first test run (10.8 GB) and before the browser (11.2 GB), not before every run as the limit asks.
- No check ran longer than 15 minutes.
- The notes say two cases of `clock.test.mjs` fail since slice 8. All 28 pass now; I did not run that file on the base, so I do not know which slice mended them.

## Walk

Windows 11, headless browser of Playwright CLI, local start at `https://127.0.0.1:53161`, then `https://127.0.0.1:53232`. State: 12 characters in earning loops on Las, saved 30 days back, put in by a save request from the signed-in page. The whole catch-up took 4.2 and 5.1 s in Node, with the processor in other use too (43 % load read before the browser).

| Case | Verdict |
| --- | --- |
| 1280 × 720, processor slowed 4×, Siedziba | Notice stood 28.9 s. The page drew meanwhile: median frame 6 ms, 95 % within 37 ms, longest 212 ms |
| 1280 × 720, not slowed, reload at Siedziba and at Wiedza | Notice stood 3.5 s and 3.1 s, longest frame 49 ms and 61 ms; focus back on the screen |
| 360 × 740 with touch, slowed 4× and 2× | Notice stood 28.3 s and 10.0 s, longest frame 152 ms and 97 ms |
| Click or tap at „Mapy”, then Tab, Enter, Escape, Space under the notice | Address unchanged, no `click` or `keydown` reached the document, focus stayed on the notice |
| After the notice | Focus on the screen that shows, „Mapy” answers, „Bez ciebie 12 pętli chodziło bez przeszkód.” stands at Siedziba, one save, sent at the end |
| 12 characters at the camp only, 30 days | No notice |
| Look, from screenshots in both layouts | One line on a framed block in the middle of the window, readable |
| `phone-measure.js` while the notice stood (on the screen Mapy) | No scroll to the side of the page, no text over its frame. Every control is listed as taking no touch, which is the purpose of the layer |

- **Fell wrong and corrected:** in the phone layout the page stood scrolled down after the notice; the space bar pressed under it is what scrolls a page so. `b084a178` stops the keys with which the browser moves the page or the focus; shortcuts such as F5 and Ctrl+Tab stay. Case "under the notice a key does not scroll the page…"; in the repeated walk the page stayed at its top.
- **Not checked in a browser:** a real screen reader (only the role and the accessible name were read); a save, a kept game, a swap, a halt or a disposal in the middle (jsdom tests hold them); a tab in the background, where a browser slows timers, so the catch-up should take longer; the rule of at least half a second where the catch-up ends just after the notice comes (tests hold it).
- **Not stopped, not tried:** the mouse wheel and a finger's drag can probably still scroll the page under the notice. The slice names only clicks and keys.
- Errors outside the task's scope: none met. The console held only the expected 401 before sign-in.

## Choices

- **The old stamp holds before the catch-up starts too.** A reload at `#/wiedza` can save while the view is still being built, before `catchUp()` is called; on the base that save was stamped with now, as the failing run shows. Rejected: covering only the time of the parts. Cost if wrong: the same minutes are caught up again.
- **A game disposed or halted in the middle keeps the old save time** in `keep` and any later save. Rejected: stamping now, which loses the absence.
- **A game held still for a swap** makes the parts wait and try again every 200 ms. Rejected: finishing, since the store would refuse the result and the absence would be lost.
- **Size of a part by measured time,** 60 minutes first, at most doubling. Rejected: a fixed number of minutes, too long on a slow computer.
- **The result is applied as soon as it is ready,** and the notice stays over the finished game for the rest of its half second. Rejected: holding the result back.
- **Guards on the window instead of `inert`:** the tutorial's hints and the key handlers on the window lie outside any one element that could be made inert. Cost: a handler registered on the window, in capture, before the notice came would still hear keys.
- **An act during the catch-up is dropped without a word;** the notice keeps the player from making one.

## Reaches beyond the dispatch

Read only: `app.ts`, `page-places.ts`, `page-swap-acts.ts`, `screen-registry.ts`, `knowledge-entry.ts`, `game-saver.ts`, the `tutorial-tracker`, `-layer`, `-reach` and `-window` files, `header-rows.tsx`, `over-screen.tsx`, `over-screen.css`, `styles.css`, `sim/loop.ts`, `sim/game.ts`, `sim/knowledge-seen.ts` and the test helpers, to find every way a save, an act, a key or the focus can come in the middle. The notice calls `holdOutOfReach` of `controls/tutorial-reach.ts` and `focusContainer` of `screen-registry.ts`, both unchanged.

## Other places that state what changed

Searched `src`, `balance`, `scripts` for `catchUp`, `src/browser` for "catch-up", and the guidelines, foundations and skills for `waiting-screen`, whose shape the notice follows.

- Changed: the comments of `clock.ts`, `state-store.ts` and `game-view.ts`.
- Changed outside my *Change*, because the orchestrator sent me back to them (`478b8812`):
  - `guidelines/coding-browser-module.md`: the notice named in the passage that lists the roots of React outside the game's screens, and a row for `catching-up.tsx` in "Files of this kind".
  - `guidelines/coding-simulation-module.md`: rows for `camp-landing.ts`, `camp-minutes.ts`, `camp-pick.ts`, `camp-state.ts` and `chest-leave.ts` in "Files of this kind".
  - The table has no column for a description, so each row holds the file, the status `copy` and no decision, as almost every row there. I chose `copy` from the heads of the five modules of the camp, without reviewing their code; if one is no model to follow, its row should say `do not copy`.
  - `python -B .the-way/elements/common/foundation_check.py` after it: exit code 0. No test was run again, since only these two documents changed.
- `catchUp` of `src/browser/sim/loop.ts:692` is no longer called by the page, only by tests and the balance instrument. The new tests compare the parts with it.
- Repeats: none; no code was taken over.

**Unread material:** none of the files *Read* names. Of the files reached beyond it, `over-screen.tsx`, `tutorial-tracker.ts` and `styles.css` were read in part.

**Searches not found or unclear:** none.

## Working copies

`.runs/executor-11/` (scripts, composed states, screenshots, logs) and `.playwright-cli/` (made by the browser session) are removed, so no screenshot is kept. The local start and the browser are stopped. `.runs/local-start/` stays: the play skill calls its database no leftover.
