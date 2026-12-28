Handoff: executor of slice 13 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-13-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-13/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 13 — The sentence that nobody works at the camp yet goes

- **Goal:** `CAMP_NOT_YET_SENTENCE` leaves the code. Above the editor of a camp program on Programy stands no sentence, also not the one about a waiting map run; under the list „Program w obozie” on Postać stands nothing. Styles used by that sentence alone go. Two sentences of the styleguide that describe it go: in the rule of the screen Postać the words on the sentence under „Program w obozie”, and in that of Programy the point on the sentence above the editor of a camp program. In `camp-programs.test.mjs` the cases of the sentence now hold that it stands nowhere on the screen; their lines quoting D-166 and D-446 were already set right with the entries. Look at both screens in both layouts.

  Foundation entries, row 18: these entries stand in the foundation already, written before slice 1. The cases of `camp-programs.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/team-lines.ts` · `src/browser/view/program-head.tsx` · `src/browser/view/character-programs.tsx` · `src/browser/character-screen.css` · `guidelines/styleguide-browser-view.md` · `tests/view/camp-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:28-28` To do 2 · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game · Foundation entries, row 18
- **Model:** cheaper
- **Risk:** none
- **Checks:** the changed cases fail first; `npm test -- ` on `tests/view/camp-programs.test.mjs`, `tests/view/team-lines.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/view/character-screen.test.mjs`; `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U 'jeszcze\s+nie\s+pracują'` finds only the test that holds its absence, and the same with `'do\s+not\s+work\s+at\s+the\s+camp\s+yet'` finds nothing; `python -B .the-way/elements/common/foundation_check.py`; `npm run typecheck`.
- **Depends on:** Slice 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 18 — D-166 and D-446, the sentence that nobody works at the camp yet goes — D-166 — D-166, D-446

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

- Foundation entries, row 18: `foundations/decisions.md:10013-10033` D-166; `foundations/decisions.md:5202-5222` D-446
