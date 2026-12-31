# Report: executor-21 (Slice 21)

**Status:** done

**Commit:** `036f360c0` feat: tell the player of a carried game that the fight changed (base `f7d93ddf0`). Not pushed.

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/carried-notice.ts` | 4 | 0 |
| `tests/view/carried-notice.test.mjs` | 14 | 0 |
| `tests/view/page-carried-save.test.mjs` | 27 | 0 |

The sentence: „Czynności w walce zużywają siły, a część zwierząt broni się przed bronią: odpowiada na to warunek „Przeciwnik szykuje”.” It stands after the kept-program sentence and before the sentence of D-563, driven by `fightChanged`.

## Checks

- Written first, failing: `python .runs/heavy/heavy.py -- npm run build` (exit 0), then `node --test --test-concurrency=2 tests/view/carried-notice.test.mjs tests/view/page-carried-save.test.mjs` through the queue: 18 tests, 3 failed on their assertions (the two cases of the sentence in the unit file, the page case with a wolf: expected 1, got 0). The exit code of that run was not read, since the output went through `grep`.
- After the code: build, then `node --test --test-concurrency=2 tests/view/carried-notice.test.mjs tests/view/page-carried-save.test.mjs tests/view/page-restore.test.mjs` through the queue: 26 pass, 0 fail, exit 0.
- `npx prettier --write` on the three files: all unchanged. `npx eslint` on them: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (read by its last lines).
- At least 18 GB free before the builds, tests and browser runs.

## Own-work check

Requirement most likely unmet: the player reads the sentence once, and only one who knows a creature. Page test on `DOCUMENT_OF_46` with `creatures` `["wolf"]` (once) and `[]` (never); in the browser, after „Zamknij” and a reload, no sentence of the notice stands. Both passed.

## Walk

Change the player sees: one more sentence in the notice above a carried game. Shared code touched: `carriedNotice`, also used by the rescue and the restore of the previous save.

Where: Windows 11, Chromium of Playwright CLI 0.1.22, local start of this branch at `https://127.0.0.1:53148`; computer layout 1280 x 720, phone layout 360 x 740 with touch. The saves were put on fresh `@example.test` accounts by the API of the game: the document of version 46 of `tests/sim/carried-document-46.mjs` (copied from `main` at `089ac980d`; wolf known, a rule „Kopnij w łapę”), and the same with `creatures` emptied for the player who knows none.

| Case | By what | Verdict |
| --- | --- | --- |
| Wolf known, computer: the sentence stands once, last of the notice, order of the others kept | browser, text of `.page-notice-sentence` | pass |
| No creature, computer: no such sentence | browser | pass |
| Wolf known, phone: the sentence stands, wraps in its frame, nothing scrolls to the side | browser, `phone-measure.js`, screenshot | pass |
| No creature, phone: no such sentence, same measure | browser, `phone-measure.js` | pass |
| Read once: „Zamknij” by touch takes the notice, a reload does not bring it back | browser, phone | pass |
| Side observation | browser | the tutorial window „Kucharz” of a carried game opens under the long notice; in the phone layout its lower part, with „Rozumiem”, is below the window at first. A tap reached the button. Not of this change in kind, though the new sentence adds lines above the window |

`phone-measure.js` lists under `touchAreasSmallerThan48` controls that lie under the open tutorial window; `scrollsToTheSide` false, `framesThatScrollToTheSide` and `textOverItsFrame` empty. After the tap on „Rozumiem” a button „Rozumiem” still stood (a further hint window, by my guess; not looked at). Console: 0 errors, 0 warnings.

**Not checked:** a save made by running the build of `main` (the fixture document stands for it); a player with a fresh game of `main` who never met a creature (the emptied list stands for it, and its programs still hold the kick); the order against the sentence of D-563 in the browser, which needs a game older than version 27 (the unit test holds it); the programs screen after the carrying (Slice 20's behaviour).

## Screenshots

In the public screenshot repository, commit `33e7a8f70bfa34a98be1bc53e977f4d935e53273`, branch `loop2/walka-z-zapowiedzia` (made-up data only):

![Notice of a carried game with the sentence on the fight, computer layout](https://github.com/mariusznazar/screenshots/blob/33e7a8f70bfa34a98be1bc53e977f4d935e53273/loop2/walka-z-zapowiedzia/slice-21-notice-computer.png?raw=true)

![Notice of a carried game with the sentence on the fight, phone layout](https://github.com/mariusznazar/screenshots/blob/33e7a8f70bfa34a98be1bc53e977f4d935e53273/loop2/walka-z-zapowiedzia/slice-21-notice-phone.png?raw=true)

## Choices

- The name of the condition is read from `CONDITIONS.opponentPrepares.label`, not typed in the view; rejected: a literal, which a rename of the condition would leave behind. Cost if wrong: one import.
- Wording of the sentence, the second half after a colon; rejected: „…, a odpowiada na to…” as a third clause. Cost if wrong: one string and two test literals.

## Reaches

- D-1244 and D-96 whole (`foundations/decisions.md`), for the text the tests quote and the order of the notice.
- `.the-way/elements/decisions/template.md`, section Verification, for the line `decision:`.
- `src/browser/sim/data/conditions.ts`, for the label of the condition; `tests/sim/carried-save.test.mjs:160-197` and `tests/sim/carried-document-46.mjs` (by search), for the input of the page test and the walk.

## Working copies

`.runs/executor-21/` (edit scripts, walk scripts, screenshots, a clone of the screenshot repository): removed whole. The local start was stopped.

## Other places that state what changed

Searched `carriedNotice`, `programsPassedOver`, „Gra ma nową wersję” in `src` and `tests`. D-96 lists the sentences of the notice and D-1244 narrows it, so D-96 stays. `guidelines/coding-browser-module.md` names the notice without listing its sentences. One place is out of date, outside my *Change* and only named: the *Verification* of D-1244 in `foundations/decisions.md` says „No invariant and no test checks any part of this decision”, while tests carry `decision: D-1244` lines (from earlier slices in `tests/sim/carried-save.test.mjs`, `carried-versions.test.mjs`, `former-names.test.mjs`, and now in the two files of this slice).

## Unread material

`.claude/skills/loop2-play/SKILL.md`: read lines 1-200 and the section on screenshots, not the rest. `src/browser/sim/carried-save.ts`: lines 1-260 and 640-680.

## Searches not found or unclear

none

## Problems observed

A command of mine that searched the temporary directory of the session for the address of the local start did not end within 120 s; I stopped it and read the output file of the start instead.
