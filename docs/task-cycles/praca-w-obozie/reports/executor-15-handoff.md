Handoff: executor of slice 15 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-15-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-15/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 15 — „Zostaw co najmniej N” stands in the details of a thing of the chest

- **Goal:** New `chest-leave.tsx`: under the content of the details and above the controls that throw out stands a number field „Zostaw co najmniej”, for a counted thing and for a piece alike, one number for the kind, from 0 to the chest's capacity, at first 0, with one line in `text-secondary`: „Praca w obozie nie weźmie ostatnich sztuk. Wyprawy biorą bez tego ograniczenia.” It is the shared number field `react-number-field.tsx`, with its states of a wrong entry. A number it takes goes at once to `setLeaveAtLeast(state, item, count)` of `sim/chest-leave.ts` through a control of `headquarters-entry.ts`, by `store.act`, so the time before the change passes first; a wrong entry changes nothing. Closing and opening the details shows the number that stands. The card of Wiedza, which shares the content, does not get the field. `headquarters.tsx` hands the grid `camp.leaveAtLeast` and draws anew where it changes. The bar of the chest and its counter count all pieces. Walk through it in both layouts, by touch in the phone one: set, close, open, reload.

  Foundation entries, row 7 · Foundation entries, row 15: these entries stand in the foundation already, written before slice 1. The cases of `chest-leave.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/chest-leave.tsx` · `src/browser/view/chest-grid.tsx` · `src/browser/view/headquarters.tsx` · `src/browser/view/headquarters-entry.ts` · `src/browser/headquarters.css` · `tests/view/chest-leave.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `foundations/decisions.md:12323-12332` D-503 · `src/browser/view/controls/react-number-field.tsx` · `src/browser/view/chest-discard.tsx:1-75` CountedDiscard · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, row 7 · Foundation entries, row 15
- **Model:** same — a shared field joins a store act, a redraw and focus, and the walk through a real browser covers touch and a reload in two layouts
- **Risk:** none
- **Checks:** failing tests first; `npm test -- ` on `tests/view/chest-leave.test.mjs`, `tests/view/chest-discard.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/item-details.test.mjs`, `tests/view/over-screen.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; the measurements of the phone layout.
- **Depends on:** Slice 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — (new) What may work at the camp take from the chest? — D-1008
- Foundation entries, row 15 — D-503, „Zostaw co najmniej” in the details of an item of the chest — D-503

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
- Slice 11 stands (f86f231f, b084a178, 478b8812): a long catch-up runs in parts under the notice „Przeliczam zdarzenia” (`view/catching-up.tsx`, `clock.ts`).
- A new source file gets its row in the file table of its coding guideline (`guidelines/coding-*.md`); add it as part of your change.
- Slice 12 stands (b35cf337): `view/camp-lines.ts` gives the card's camp line; „Postacie jeszcze nie pracują w obozie…” (`view/team-lines.ts:32`) still stands on Postać.
- The doc comment of `src/browser/view/team-cards.tsx` near lines 60-62 says the card's line is „W obozie” alone, which no longer holds since slice 12: set it right if your *Change* holds that file.
- Slice 13 stands (542fcdf7, f94fd527): the sentence about no work at the camp is gone from both screens.
- A screenshot you show the human follows the section "Show a screenshot to the human" of the play skill; it may show only the made-up account.
- Slice 14 stands (e4b4d052, 7627faf2): `view/camp-report.ts` gives the camp's line of the report; `headquarters.tsx` also compares `camp.leaveAtLeast` when it decides whether to draw anew: the field of this slice changes that number.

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

- Foundation entries, row 7: `foundations/decisions.md:11206-11220` D-1008
- Foundation entries, row 15: `foundations/decisions.md:12461-12487` D-503

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:12461-12487` D-503
