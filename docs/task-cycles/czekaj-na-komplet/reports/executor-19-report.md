# Report: executor of slice 19

## Status

done with concerns

## Commits and files

- `91a374ef6` feat(browser-view): say in the report how long a loop waited and save when it sets off
- `db3f71fa2` docs(browser-view): name the setting off among the moments a loop is saved (one comment in `state-store.ts`)
- `0e7bf2f63` docs(browser-view): name the setting off among the moments the saver is asked to save (comment only)

| File | Added | Removed |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 1 | 0 |
| `src/browser/view/game-saver.ts` (outside the *Change*, sent back to it by the orchestrator) | 4 | 3 |
| `src/browser/view/away-report.ts` | 56 | 29 |
| `src/browser/view/state-store.ts` | 7 | 5 |
| `src/browser/view/waiting-lines.ts` | 11 | 0 |
| `tests/view/state-store.test.mjs` | 47 | 0 |
| `tests/view/waiting-report.test.mjs` (new) | 126 | 0 |

`tests/view/state-store.test.mjs` is outside the slice's *Change*; it is one of its *Checks*. The case of the save at a setting off stands there, beside the other cases of the moments of saving, so that the store's harness is not copied into `waiting-report.test.mjs`.

## Concerns

1. The line of a loop that a death stopped says nothing of its waiting, though the line may hold `waited`. D-246 and the slice's *Goal* give the stopped line a fixed wording, and D-246 also says "The line of an earning loop that waited in the absence (D-179) says how long". I left the stopped line as it was. Cost if wrong: one part added to `stoppedText` and its expected texts.
2. A loop that sets off in the very last minute of the absence has `waited.minutes` equal to the line's minutes, since the minute of the setting off counts as waited. The sentence counts it as one that waited the whole absence, and its line has no „brakuje”. This follows the *Goal*'s definition word for word; it is visible only in that one-minute edge.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| red run, before the code: `node --test --test-concurrency=2 tests/view/waiting-report.test.mjs tests/view/state-store.test.mjs` | 1 | 14 pass, 5 fail. The four cases of `waiting-report` failed on the text (`'480 min · skrzynka: …'`, `'3 pętle chodziły…'`), the save case with `expected 1, got 0` |
| `node --test --test-concurrency=2` of `waiting-report`, `away-report`, `camp-report`, `page-headquarters-report`, `state-store`, `camp-saving` | 0 | 67 pass, 0 fail |
| the same for `headquarters-screen`, `waiting-card`, `waiting-character`, `clock` (tests of the code touched) | 0 | 106 pass, 0 fail |
| `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` through `heavy.py` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 1 | 2 errors: two quotations in `waiting-report.test.mjs` did not begin a sentence of D-246 |
| the same after the quotations were fixed | 0 | 0 errors |
| `npx eslint` and `npx prettier --check` on the changed TS and test files | 0 | |
| after the last comment edit of `state-store.ts`: `prettier --check` | 0 | the edit before it also passed `eslint`, the build, `state-store` and `camp-saving` (23 pass) and the foundation check; the last rewording of the comment was checked by Prettier only |
| `npx prettier --check` and `npx eslint` on `src/browser/view/game-saver.ts` | 0 | comment-only change; no build or test run after it |

Not run: the full suite (the cycle's run).

## Own-work check

The requirement I judged most likely unmet: „Kolejny powrót przed „Zamknij” dodaje czas czekania do tego samego wiersza”, with the count of the whole absence still right over two returns. Checked in the browser with a second return of 2 hours before „Zamknij”: the lines went from „480 min · czekała na komplet 8 godz.” to „600 min · czekała na komplet 10 godz.”, one line each, and the sentence still counted 1 loop that waited. It held.

## Walk

Where: Windows 11, `npm run local` at `https://127.0.0.1:55606`, Playwright CLI (headless Chromium), computer layout 1280 px and phone layout 360 x 740 with touch. Composed state saved 8 hours back: Ala waits for flint that nobody has, Ola goes, Ela waits for a stick that lies in the chest (sets off in minute 1).

| Case | By what | Verdict |
|---|---|---|
| Line of a loop that waited to the end: time in hours and „brakuje: krzesiwo 1” | screen | pass: „480 min · czekała na komplet 8 godz., brakuje: krzesiwo 1” |
| Line of a loop that set off, came back and waits again; the chest holds what it took | screen | pass: „480 min · czekała na komplet 3 godz., brakuje: patyk 1 · skrzynka: patyk −1” |
| Line of a loop that did not wait stays as before | screen | pass: „480 min” |
| Sentence counts apart the loop that waited all the time, in `positive` | screen, DOM class and colour | pass: „Bez ciebie 1 pętla czekała na komplet, 2 chodziły bez przeszkód.” |
| Line of the camp stands under the line of the loop | screen, with a camp program for Ala | pass: „W obozie: nic nie zrobione” under Ala's loop line |
| Reload of a waiting loop keeps the wait and its moment (point 14) | screen | pass: the same „czeka na komplet od 8 godz.” and report after a reload |
| A further return before „Zamknij” adds to the same line (point 13) | screen | pass, see the own-work check |
| The game saves after a catch-up with a setting off | requests of the page | a PUT followed the load; map runs of earning loops ended in the same catch-up, so the browser does not isolate the setting off. The test in `state-store.test.mjs` does |
| Phone layout | `phone-measure.js`, screenshot | pass: no sideways scroll, no text over its frame, no small touch area |
| side observation | console, screen | no console errors on the report; a first composed document of mine with a camp program lacked `nextProgramId` and was refused and carried, which is my composing error |

Not checked in the browser: a setting off in the open game alone (it needs a maker or bringer to finish during live minutes; the test covers the store, both paths go through the same `take`); the report of a loop a death stopped beside waiting ones (covered by the tests of the sentence).

The requirements of the walk left to this slice (points 13 and 14) are walked; none is left to a later slice.

Screenshot, looked at before the push (made-up names only, no address):
![The report after an absence with one loop that waited](https://github.com/mariusznazar/screenshots/blob/44eb9d38580ac16e4c7d8d78a45005732aacf2a8/loop2/czekaj-na-komplet/report-after-waiting.png?raw=true)

## Choices

- The words „czekała na komplet …” are `reportWaitedText` in `waiting-lines.ts`, which holds the words of waiting; rejected: composing them in `away-report.ts`.
- The sentence is built from one list of the three kinds of loops with one declining helper (`countedLoops`); rejected: a third hand-written branch beside the two there were. Cost if wrong: none seen; the tests of the old sentence pass unchanged.
- In `state-store.ts`, `loopEnded` became `loopMoved`, true for `loopRunEnded` or `loopSetOff`, so one result gives one save.
- The styleguide gains one rule line under "The screen Siedziba".

## Reaches beyond the dispatch

- `src/browser/sim/loop.ts` (`passTogether`, `catchUpPart`), `waiting-loop.ts` (`waitedInReport`), `run.ts` (the event), `view/clock.ts`: what `waited` holds and where `loopSetOff` comes from.
- `view/counted-name.ts`, `view/trip-lines.ts` (`itemList`): the helpers used.
- `tests/view/state-store.test.mjs`, `away-report.test.mjs`, `tests/sim/waiting-minutes.test.mjs`: harness and fixtures.
- `sim/saved-game.ts`, `view/camp-report.ts`, `sim/camp-minutes.ts`: to compose a state whose camp line shows.
- `.claude/skills/loop2-play/SKILL.md:141-240` and `646-770`: phone measure, screenshot and end of the check.
- `foundations/decisions.md` D-207, found by identifier: the sentence of the save that the test quotes. D-1009 also by identifier, since the lines of the dispatch had moved.

## Working copies

All under the worktree: `.runs/executor-19/` (logs, compose script, composed state, screenshots), `.playwright-cli/` (CLI files and run-code scripts), `.runs/screenshots/` (clone for the push). All three removed. The browser session `ex19` is closed and the local start stopped (`npm run local:stop`: 1).

## Other places that state what changed

Searched over `src`, `guidelines`, `.claude`, the glossary and the part map, and first over all tracked files: the wording of the sentence („bez przeszkód”, „loops that went on”, „chodził”, „czekała na komplet”) and the moments of saving (`loopRunEnded`, "moment of saving", "loops are saved").

- Changed: the doc comments of `goingText` and `reportSummary` in `away-report.ts`, the comments of the save in `state-store.ts`, the styleguide line.
- Changed outside the *Change*, where the orchestrator sent me back to it: the comment of `runPasses` in `src/browser/view/game-saver.ts:49-53`, which now names the setting off (`0e7bf2f63`). No slice of the plan holds the file.
- Left as they are: D-246 and D-207 in `foundations/decisions.md` already say the new rule; the old expected sentences in `away-report`, `camp-report`, `headquarters-screen` and `page-headquarters-report` tests stay true, since no loop there waited.

No repeat of code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-260 (roles and general rules up to the states of shared controls), the section "The screen Siedziba" whole, the head of "The screen Postać", and every line a search for „raport” found; the rest (other screens and controls) not read.
- `guidelines/testing.md`: the section "Trust boundaries" and "AI in tests" (about lines 158-300) not read, the output being cut; the rest read.
- `.runs/task-cycles/czekaj-na-komplet/task.md`: lines 40-75, which hold the named 56-57.

## Searches not found or unclear

none
