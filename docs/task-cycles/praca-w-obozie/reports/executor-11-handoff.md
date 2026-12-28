Handoff: executor of slice 11 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-11-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-11/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 11 — „Przeliczam zdarzenia” stands while a catch-up takes longer than half a second

- **Goal:** `catchUp()` of the clock passes parts of `catchUpPart(state, fromMs, nowMs, minutes)` (`loop.ts`, slice 8) one after another, each small enough to take a few hundredths of a second. For the first 0.5 s it goes on in one piece, so a short catch-up ends before the page draws, with no notice, as today. If it has not ended by then, the notice appears, and the parts go on, each from a timer, so that the page draws between them. Once shown, the notice stays at least 0.5 s, also where the catch-up ends sooner.
  - Until the last part is done the store holds the state from before the catch-up, untouched: no reading, no act, no result is taken. A save or a kept game made in that time (`moment` given to the saver, `keep`) is stamped with the save time the state came with, not with now, so no missed minute is lost. The end is one result, one moment of saving as today, and the clock goes on from the clock the last part gave.
  - The minutes to catch up are measured to the one reading made at the start; the time of the computing itself passes at the first reading after it.
  - A game disposed or halted meanwhile stops its parts and its timers and takes the notice away.
  - The notice: new `catching-up.tsx` and `src/browser/catching-up.css`, one line „Przeliczam zdarzenia” on a `panel` block over the game, roles and tokens only, read out by a screen reader; the game under it takes no click and no key while it stands, and the focus is given back after it.
  - Only the catch-up after a load shows it; a reading after a computer's sleep goes as today.

  Walk through it in a real browser in both layouts with a composed state of 12 characters and a save time 30 days back, slowed down where the computer is too fast.

  Foundation entries, row 11: these entries stand in the foundation already, written before slice 1. The cases of `catching-up.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/game-view.ts` · `src/browser/view/catching-up.tsx` · `src/browser/catching-up.css` · `src/browser/index.html` · `tests/view/catching-up.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:54-54` To do 12 · `foundations/decisions.md:10596-10603` D-240 · `foundations/decisions.md:10926-10940` D-247 · `src/browser/view/waiting-screen.tsx` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 11
- **Model:** strongest — a save or an act in the middle of a computation cut into parts can lose hours of the player's game
- **Risk:** none
- **Checks:** failing tests first, with a stood-in clock: ends within 0.5 s, just after it, long after it; a save, `keep`, an act and a disposal in the middle; `npm test -- ` on `tests/view/catching-up.test.mjs`, `tests/view/clock.test.mjs`, `tests/view/state-store.test.mjs`, `tests/view/standing-still.test.mjs`, `tests/view/page-saved-game.test.mjs`, `tests/view/page-restore.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — D-240, a long catch-up shows „Przeliczam zdarzenia” — D-240

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.
- `CAMP` of `data/camp.ts` holds `fuelFactor` 12 and `lightMinutes` 480 (a lighting gives 8 hours; do not multiply the map's 60 by 12). D-1007 was corrected to say so.
- The load takes any well-formed action as the action under way at the camp, also one no camp program may hold, combat actions included; the camp's work must bear it without throwing.
- A satiety or nature energy above its cap reads as full.
- `camp-pick.ts` of slice 5 stands (commit 8e4bfdea): the result of the pick is a union of `{ action, minutes }`, a `CampStop` and null, and the camp's shared things go in one `CampStore` object.
- Mutation ranges hold at most 25 mutants each, without exception.
- `camp-landing.ts` of slice 6 stands (commits 0006cb6e, e6db9e88): `campLanded` ends an action; an action no camp program holds ends in nothing with no reason and does not throw.
- `camp-minutes.ts` of slice 7 stands (commit 3835a648): its functions return the next frame and change none given (invariant `simulation-inputs`, `foundations/invariants.md`, which binds your code too): write `frame = campCharacterMinute(frame, index, counted)`; a forgotten assignment loses the minute with no error.
- Where you run Stryker, count the mutants of a range before you run it, so that no run holds more than 25.
- Slice 8 stands (commit b40b1456): `loop.ts` passes the camp and the loops together; `campFrameOver` carries the frame over a loop's end; every whole minute gives a new state where the team has a character, so the identity of `state.camp` does not tell that the camp changed. A character stopped or sent out keeps its camp entry and action under way until something clears it.
- Time: the slice-8 measurement of 12 characters in loops on Las gave 4.2 s and 5.9 s on a computer another session used (the base alone 5.2 s then); the camp working for 30 days was not measured. Measure on a quiet computer (no other job in the queue, note the processor load); where a layout is over 5 s, repeat it when the computer is quiet before you call it over.
- Slice 9 stands (b4dc3e54, a357f94b). The identity of `state.camp` changes every whole minute (slice 8), also where nothing changed, so the *Goal*'s "no longer the one" cannot be read as identity alone: D-207 asks for a save where the work at the camp changed the game state. Compare what the camp holds.
- Two cases of `tests/view/clock.test.mjs` fail since slice 8 (lines 741 and 820), as the plan expects.
- Slice 10 stands (2f107a3c, 672c4c2e, e43c3543): `state-store.ts` saves the camp's work every 5 minutes; view tests that start a clock now see the camp pass minutes.
- A browser: one at a time, only with at least 6 GB free, headless; another session uses this computer.

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me the short form your method gives and the report path.

## Entries of the rows named above, written before slice 1, with their ranges now

- Foundation entries, row 11: `foundations/decisions.md:10627-10654` D-240

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:10627-10654` D-240
- `foundations/decisions.md:10966-11011` D-247
