# Handoff — executor of slice 4

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `d31302c5`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-4-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-4/`. Other files of the record directory are not yours to read.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 4 — worn clothing with warmth warms the body at the start of a map run

- **Goal:** A worn piece of clothing whose `enchantment` (the field slice 2 brought) is `warmth` warms the body by 0.1 °C in each game minute of the body's step while the minute of the map run is at most its `value`: 60 minutes, or what the piece holds. The time counts from the start of the map run, so taking the piece off and putting it on renews nothing, and a piece enchanted in the 60th minute warms no more in that run. Two warm pieces do not add up: the one that lasts longest warms. Warmth does not add to Otulina: while Otulina warms, the clothing adds nothing, and Otulina's minutes pass as usual. The warmth of a fire adds as it does to Otulina. The minute in which the piece breaks still warms, as it still insulates. Minutes of a fight run no step of the body, and count in the minutes of the run. The number 0.1 stands in `src/browser/sim/data/enchanting.ts` since slice 2. `src/browser/sim/enchanting.ts` (slice 3 made it for the powers of weapons, with the one function that says which power a piece carries now) gives two things: the warmth of this minute, which `minuteBeforePick` in `src/browser/sim/run.ts` adds beside what `wrapMinute` gives, and the minutes of warmth left — to the end of `value` or to the break of that piece, whichever comes first, the longest of the warm pieces, null where none warms —, which slice 12 shows. Task 11 changes `run.ts` too, so the edit is one local addition. The failing test first, a new file: a body on a cold map with a warm tunic through minutes 59 to 61, the same with a tunic worn first in minute 30, with two warm pieces, with Otulina and with a tunic about to break. Besides, two rules the game already keeps get a test where none stands — the wear of the worn clothing passes in the body's step, before the ending action takes effect (look at `tests/sim/clothing.test.mjs`, the case of „Załóż”), and the loot of a beaten creature enters the backpack before the completion is checked, so that it can complete the map in that minute (`tests/sim/loot.test.mjs`); they change no code and carry no citation, since task 11 writes their sentence. The note and the frame of the temperature cell come in slice 12, which takes the walk over, `.runs/task-cycles/zaklinanie/task.md:81-82`.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/enchanting.ts` · `tests/sim/warm-clothing.test.mjs` · `tests/sim/loot.test.mjs` · `tests/sim/clothing.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/zaklinanie/task.md:63-64` To do, point 3 · `.runs/task-cycles/zaklinanie/task.md:101-101` To do, point 11 · Foundation entries, rows 8 and 9 · `foundations/decisions.md:6999-7026` D-58 · `foundations/decisions.md:6316-6331` D-71 · `foundations/decisions.md:8102-8141` D-480 · `foundations/decisions.md:15030-15085` D-481 · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:165-174` map-run-repeatability · `src/browser/sim/body.ts` · `src/browser/sim/worn.ts` · `src/browser/sim/spells.ts` · `src/browser/sim/pieces.ts` · `tests/sim/otulina.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/warm-clothing.test.mjs` · `npm test -- tests/sim/clothing.test.mjs` · `npm test -- tests/sim/loot.test.mjs` · `npm test -- tests/sim/otulina.test.mjs` · `npm test -- tests/sim/body.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 3 · Foundation entries, rows 8 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Noszone ubranie zaklęte ciepłem daje ciału 0,1 °C na minutę przez pierwsze 60 minut wyprawy, z „Dłuższym ciepłem” przez 90; dwa ubrania ani Otulina się z tym nie sumują. — D-58

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-58: warmth of worn enchanted clothing — D-58
- Foundation entries, row 9 — 9. D-71: warmth of clothing in the body's step — D-71

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-58: `foundations/decisions.md:7005-7037`
- D-71: `foundations/decisions.md:6318-6338`
- D-480: `foundations/decisions.md:8116-8156`
- D-481: `foundations/decisions.md:15109-15165`


## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in."
