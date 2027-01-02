# Report: executor-7 — obraz-obozu, Slice 7

## Status

done with concerns

The camp picture with its close-up stands at the top of Siedziba in place of the band. The concerns: files outside my *Change* changed, and comments and the styleguide outside my *Change* still name the band. Three further points the orchestrator sent afterwards are done; see "Follow-up from the orchestrator", which replaces what the sections before it say about those points.

## Files and commits

Base `627fd1001`. One commit, not pushed: `d06345726` feat: stand the camp picture at the top of Siedziba in place of the band.

| File | + | - |
|---|---|---|
| `src/browser/view/headquarters.tsx` | 84 | 28 |
| `src/browser/view/headquarters-entry.ts` (comment only) | 3 | 2 |
| `src/browser/view/camp-figures.ts` | 11 | 5 |
| `tests/view/headquarters-screen.test.mjs` | 273 | 156 |
| `tests/view/page-document.mjs` | 13 | 0 |
| `tests/view/end-window-game.test.mjs` (outside *Change*) | 2 | 0 |
| `tests/view/page-saved-game.test.mjs` (outside *Change*) | 1 | 1 |

The line counts of `camp-figures.ts` are those of the commit, after the removal named under "Checks".

What it does:

- `headquarters.tsx` places `CampOverview`. The session gives `visit`: a new number at each entering, null after a leaving.
- The comparison that skips a drawing now also reads which fire stands and the action of each character at the camp.
- `camp-figures.ts` exports `isNewAction`, which now takes a new entry of an action with all its minutes left as started anew. Without that, the same work started again went unseen where the reading before it was taken at the start of the run before.

## Checks

- Tests first: `node --test --test-concurrency=2 tests/view/headquarters-screen.test.mjs`, before any product code — exit 1, 74 tests, 10 fail (the new and changed cases).
- First run after the code — exit 1, 3 fail. The causes were in my new cases: the camp picture paints the sheets of parts (`*-parts.png`), and I had expected the frame files. Corrected; exit 0, 74 of 74.
- One case was added after the code, "the camp picture is painted only while Siedziba shows" (see "Own-work check"). It was not seen failing before the code; it fails with its line removed (trial below).
- Trial breaks, each run with `--test-name-pattern` and restored after:
  - the restart line of `isNewAction` removed — exit 1;
  - `one.fire === other.fire` removed from `sameDrawn` — exit 1;
  - `!isNewAction(now, before)` replaced by `now === before` — exit 1;
  - `visit.set(null)` removed, against the case of the chosen character — exit 0, nothing caught it; against the new painting case — exit 1.
- The page tests that mount Siedziba, 57 files chosen by their imports, through the queue — 672 tests, 670 pass, 2 fail (`node --test` itself failed; the shell line ended in `echo $?`). Both failures came from Siedziba now holding the camp picture:
  - `end-window-game.test.mjs`, reduced motion: its fake `matchMedia` had no `addEventListener`. Added to the fake.
  - `page-saved-game.test.mjs`, "a catch-up that ended no map run...": `visibilitychange` fired outside `act`. Wrapped in `inAct`.
  - Then those two files, through the queue — exit 0, 48 of 48.
- After the look I removed one condition from `isNewAction` that no case needed (`now.minutes !== before.minutes`). The look and the 57 files ran with it. The checks below ran after the removal.
- `node --test --test-concurrency=2` on `headquarters-screen`, `waiting-character`, `camp-view`, `camp-figures` — exit 0, 115 of 115.
- `node scripts/build.mjs --check` and `node scripts/build.mjs` — exit 0.
- `npx eslint` on the changed files — exit 0. A first run failed with two `unbound-method` errors in my `held` helper, corrected. `prettier --check` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 12 errors, all quotations in `camp-picture.test.mjs`, `tutorial-picture.test.mjs` and `tutorial-skills-window.test.mjs`, as the plan expects. A run in between also named two quotations of mine that did not begin a sentence, corrected.

Not run: `npm test`, `tests/quality`, `tests/browser`, `tests/sim`, `tests/invariants`, and the `tests/view` files outside the 57. The handoff leaves the full run to CI.

No check ran longer than 15 minutes. No long measurement was left.

## Own-work check

Requirement judged most likely unmet: "a leaving drops the choice and stops the painter". The trial with `visit.set(null)` removed showed that no case caught it, because a new entering chooses anew anyway. I added the painting case, which counts the paintings while Siedziba shows, on Mapy, and back.

## Walk

The change alters what a player sees. Checked on Windows 11, headless Chromium of `playwright-cli` 0.1.22, on a local start at `https://127.0.0.1`, computer layout 1280 × 720 and phone layout 360 × 740 with touch. The states with three characters were composed and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| New game: picture at the top, no band, campfire extinguished, close-up of the first character | computer, page state and screenshot | passed |
| A character at work shows its movement at its place; its close-up and line say so | both layouts | passed |
| A work that stands: exclamation mark, line „praca stoi: brakuje: patyk” | both layouts | passed; see "Problems observed" 1 |
| At a new action the character walks to the chest and back | computer, four frames of the canvas | passed |
| Choice by mouse; a click far from every figure changes nothing | computer | passed |
| Choice by keyboard: Enter, Space, Shift+Tab, „›”; focus ring alone on the picture | computer | passed |
| Choice by touch: a tap beside a figure takes it, a tap far keeps it, „›”, „✕” closes and the focus goes to the figure | phone | passed |
| Phone enters with the close-up closed; picture 336 px wide at 360; no side scroll | phone, `phone-measure.js` | passed; the three figure controls are 32 × 31 px, the exception of D-1691 |
| The choice stays on the tab „Skrzynka” | computer | passed |
| Mapy and back: first character chosen, same places, no console error | computer | passed |
| Reduced motion: the picture does not change, also at the start of an action that takes from the chest | computer, canvas compared | passed |
| Empty camp: „W obozie nie ma nikogo.” in the computer layout, nothing in the phone layout | both | passed |
| A character back from a map run („Zakończ”) stands on the picture again | computer | passed |
| Side observation | — | "Problems observed" 1 to 3 |

What I did not check in the browser:

- A change of gear at once, a character in an earning loop absent from the picture, places kept while the team changes on another screen, and the saved document unchanged: covered by the new cases only.
- The small flame of the last 60 minutes: covered by a case only.
- A character on a journey absent from the picture, and a hidden tab: neither walked nor covered by a case of this slice.
- 12 characters at 360 px, the whole list of the acceptance criteria, the whole measure and the screenshots: left to Slice 9, as the plan says. No screenshot was pushed.

Nothing fell wrong in the walk that I corrected.

## Reaches beyond the dispatch

- I read the whole `task.md`, not only the named lines.
- I listed the record directory and read `executor-6-report.md`.
- I edited `tests/view/end-window-game.test.mjs` and `tests/view/page-saved-game.test.mjs`, outside *Change*, for the two failures above.
- I wrote my first edit scripts and a file of new cases into the session's scratchpad, against the rule on working copies. Removed.

## Working copies

- The session scratchpad held `edit_test.py`, `camp_tests.mjs`, `edit_code.py` and `edit_parts.py`: removed.
- `.runs/executor-7/` of the worktree held scripts, logs, composed states and screenshots (a build log stood for one command in `.runs/` before it moved there): the directory is removed.
- `.playwright-cli/`: removed; the browser is closed and `npm run local:stop` ended the start. Its database stays under `.runs/local-start/`, as the skill `loop2-play` gives.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `foundations` with `rg -i "picture band|pas obozu|pasa obozu|pasie obozu|first image|camp\.tsx"`. The comments of `headquarters.tsx`, `headquarters-entry.ts` and `camp-figures.ts` are changed. Named, not changed, all outside my *Change*:

- `src/browser/view/camp.tsx` header, `src/browser/view/camp-picture.ts` line 20, `src/browser/view/tutorial-picture.tsx` line 3: still speak of the band of Siedziba; the band now stands in the tutorial's windows alone.
- `src/browser/headquarters.css`: the header, the comment above `.camp` ("at the top of Siedziba") and the one at line 173.
- `guidelines/styleguide-browser-view.md` lines 629, 636, 1163, 1165 and 1169: "pas obozu" on the screen Siedziba.
- `tests/view/camp-figures.test.mjs` line 341: the title "each movement shows its first image"; the painter draws the still image (D-317).
- `tests/view/camp-picture.test.mjs`, `tutorial-picture.test.mjs`, `tutorial-skills-window.test.mjs`: the quotations of D-389 that the foundation check names.

A repeat, merged since (see the follow-up): `fireOf` in `headquarters.tsx` repeated the rule by which `campfire()` of `src/browser/view/camp-scene.ts` picks full, small or extinguished. Both read `CAMP_PICTURE.fire.lowMinutes`. Not merged: `camp-scene.ts` is outside my *Change*.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1 to 1199; lines 1200 to 1459 not read.

## Searches not found or unclear

- The skill `loop2-play` does not say that a camp minute is 60 real seconds (`BALANCE.loopMinuteRealSeconds`), so a composed camp shows no work for the first minute after a load; I found it in the code after two looks that showed nothing.

## Choices, with the way rejected and its cost if wrong

- A drawing of Siedziba follows the fire and the starts of actions. Rejected: a drawing at every new state — the whole screen redrawn each camp minute. Cost: something new the picture shows has to be added to `Drawn`.
- `isNewAction` compares the entry's identity to see a restart. Rejected: feeding the memory every state outside React — it moves the memory out of the component of Slice 6. Cost: a catch-up that jumps from one run of a work into the middle of a later run of it is taken as the same action, so no walk starts there.
- The two failures were repaired in the test doubles. Rejected: guarding `page-watch.ts` against a media query list with no `addEventListener` — no browser has one. Cost: another such fake fails the same way.
- `visit` lives in the session beside the tab, through a small `held` helper. Rejected: a React state set from outside — the entry calls outside React.

## Problems observed

1. Corrected since (see the follow-up). The exclamation mark and the arrow of the right-hand character of a team of three sit over the drawing of the chest, some 9 px of the picture above its head, so the mark can read as the chest's. Seen in both layouts. The places and the painting are those of earlier slices, outside my *Change*. Worth a look in Slice 9.
2. At 1280 × 720 the first tutorial window of a new game scrolls the page so that the upper part of the camp picture is out of sight. Seen once, on a new game.
3. The controls of the characters stay at the place while a character walks (a choice of Slice 6), so a focus ring stands on an empty place for the walk.

## Follow-up from the orchestrator

Commit `4fe45dcc8` fix: keep the signs over a small team off the chest and share the rule of the campfire. Not pushed.

| File | + | - | |
|---|---|---|---|
| `src/browser/sim/data/camp-scene.ts` | 1 | 1 | outside *Change* |
| `src/browser/view/camp-scene.ts` | 10 | 4 | outside *Change* |
| `src/browser/view/headquarters.tsx` | 3 | 9 | |
| `tests/view/camp-figures.test.mjs` | 3 | 3 | outside *Change* |
| `tests/view/camp-scene.test.mjs` | 60 | 1 | outside *Change* |
| `tests/view/camp-view.test.mjs` | 1 | 1 | outside *Change* |

All files changed outside my *Change* over both commits: the five above, `tests/view/end-window-game.test.mjs` and `tests/view/page-saved-game.test.mjs`.

1. The repeat is merged: `camp-scene.ts` exports `campfireBurning(minutes)`, which its painting and `headquarters.tsx` both use; `fireOf` is gone.
2. The second place moved from (196, 142) to (184, 142), the 12 px the plan allows. It was the only one of the first six whose mark or arrow lay over a thing, the chest. The chest and `atChest` stay: the chest stands where the mockup `1-gdzie-stoi-oboz.png` has it, and moving it right would have put it under the mark of the fifth place. At x = 188 nothing overlapped, but the mark touched the chest's edge, so I took the full 12 px. The character now stands 12 px left of where the mockup has its right-hand one. D-1690 needs no change.
   - New case in `camp-scene.test.mjs`: the marks and arrows of the first six places, stopped or not, sitting or standing, against the seen pixels of the chest, the fire and the log. Before the move it failed (`node --test tests/view/camp-scene.test.mjs`, exit 1: "place 2: sprite over chest.png", "place 2: arrow over chest.png"). It tests overlap only, not the size of the gap.
   - The data test stays true without a change.
   - Looked at in the built game (Windows 11, headless Chromium, computer layout), teams of 3 and 6 with every work stopped and the second character chosen: `a picture of the check (not kept in the record), executor 7 places 3` and `a picture of the check (not kept in the record), executor 7 places 6`. No sign lies over or against the chest, the fire or the log. No console error.
3. The title in `camp-figures.test.mjs` now says that no time of a movement passes, so its still image is drawn.

Checks after the follow-up:

- `node --test --test-concurrency=2` on `tests/view/camp-*.test.mjs`, `tests/sim/camp-scene-data.test.mjs`, `headquarters-screen` and `waiting-character` — exit 0, 223 of 223. A run with x = 188 first failed 1 case, the expected place of the 18th character, which follows the moved place.
- The shared campfire rule broken on trial (the small flame taken out) — the campfire case of `camp-scene.test.mjs` and that of `headquarters-screen.test.mjs` fail; restored.
- `node scripts/build.mjs --check`, the build, `eslint` and `prettier --check` on the changed files — exit 0.
- `foundation_check.py` — exit 1, 12 errors, the same three test files.
- The 57 page test files were not run again.

Working copies: `.runs/executor-7/` was made again and is removed, as is `.playwright-cli/`; the browser is closed and the start stopped. The two pictures stay in `reports/`, as asked.

