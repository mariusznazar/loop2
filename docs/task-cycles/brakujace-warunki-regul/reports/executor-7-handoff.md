You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 7 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-7/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 7 — a condition can hold in its second direction

- **Goal:** The game reads the second direction of every condition of today but „Zawsze”: a condition carries the optional key `opposite`, whose only value is `true` and which stands for the direction opposite to today's; a condition without the key keeps today's direction, and the identifiers of the kinds (`healthBelow`, `emptyPlace`, `awayFromCampfire` and the others) stay as they are. The opposite holds exactly where today's direction does not, save where there is nothing to ask about, where both are false: `opponentHealthBelow` outside combat, `natureEnergyBelow` of a character without nature energy, `attackPossibleWithin` during a fight. On a map with no attacks the opposite of `attackPossibleWithin` holds. No burning campfire is 0 minutes, so the opposite of `campfireLeftBelow` with 20 does not hold there. The opposite of `emptyPlace` for „Kieszeń” holds only when all three pockets are taken. `itemAtLeast` stays as it is and takes no `opposite`; Slice 19 removes it. Each condition with two directions names them in its data in a new field `directions`: the words of today's direction and of the opposite, which of them the switch shows first, and the joint before the word where there is one — „poniżej” / „co najmniej”; for `hereBelow` „mniej niż” / „co najmniej”; for `emptyPlace` „puste” / „zajęte”; for `awayFromCampfire` today's „nie ma” and the opposite „jest”, „jest” shown first, joined to the name by a colon, „Ognisko tutaj: nie ma”. `conditionName` of `element-words.ts` can take a direction and sets it after the label and before the number. Labels and descriptions do not change and no caller passes a direction yet, so the product shows nothing of this. `tests/sim/data.test.mjs`, which states whole entries of the data, may fail on the new field and is left for Slice 21. The failing test written first is `tests/sim/condition-directions.test.mjs`, each kind in both directions at, below and above its number, and the cases above.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/attack-cooldown.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/element-words.ts` ·
  `tests/sim/condition-directions.test.mjs` ·
  `tests/sim/element-words.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-59` To do, points 1 to 3 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `tests/sim/conditions.test.mjs` ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:8235-8257` D-175 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:7790-7816` D-142 ·
  `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/invariants.md:236-245` content-identifiers ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — the rule of what is false in both directions has to hold for every kind
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-directions.test.mjs`, `tests/sim/element-words.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/attack-possible.test.mjs`, `tests/sim/simulation-inputs.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it.
- **Depends on:** Slice 1 · Slice 2

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-376: `foundations/decisions.md:9870-9897`
- D-151: `foundations/decisions.md:8082-8099`
- D-175: `foundations/decisions.md:8228-8250`
- D-459: `foundations/decisions.md:15251-15269`
- D-491: `foundations/decisions.md:9943-9971`
- D-142: `foundations/decisions.md:7793-7820`

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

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
