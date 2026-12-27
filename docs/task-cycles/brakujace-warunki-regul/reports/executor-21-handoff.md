You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 21 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-21-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-21/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 21 — the tests of discovery and of the data say what the game reveals now

- **Goal:** The tests of this slice state what the game does since the earlier slices: the first finished exploration brings „Zapas”, whose kind is `itemBelow`, and the first piece of an ingredient brings „Wytwórz” with no condition; the first gathered moss brings „Zdrowie” with the bandage, and the first attack brings it only where no moss did; the first full backpack brings „Wolne miejsca w plecaku” (`backpackRoomBelow`) with „Wyrzuć”. `item-at-least.test.mjs` checks „Zapas” in its second direction, `itemBelow` with `opposite: true`, from 0 to 50 and from 8 at first. `data.test.mjs` names each condition by its new name, its words of direction and its group. Each line `decision:` quotes the sentence that stands in its decision since Slices 2 and 3.
- **Change:** `tests/sim/discovery.test.mjs` ·
  `tests/sim/craft-and-tend.test.mjs` ·
  `tests/sim/summon.test.mjs` ·
  `tests/sim/data.test.mjs` ·
  `tests/sim/item-at-least.test.mjs` ·
  `tests/sim/extraction-discovery.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-62` To do, points 1 to 6 ·
  `guidelines/coding.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/data/conditions.ts` ·
  `tests/sim/data.test.mjs:685-692` Wędruj ·
  `tests/sim/data.test.mjs:825-890` Czas do możliwej napaści, Wyrzuć ·
  `tests/sim/data.test.mjs:918-930` the wolf ·
  `tests/sim/data.test.mjs:968-1126` groups, labels, units and health ·
  `tests/sim/data.test.mjs:2255-2320` what an event brings ·
  `tests/sim/data.test.mjs:2475-2565` what reveals each thing ·
  `tests/sim/data.test.mjs:2625-2700` numbers ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:9559-9572` D-958
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/item-at-least.test.mjs`, `tests/sim/extraction-discovery.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, with no error.
- **Depends on:** Slice 3 · Slice 20

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-121: `foundations/decisions.md:9129-9198`
- D-143: `foundations/decisions.md:7821-7845`
- D-376: `foundations/decisions.md:9870-9897`
- D-290: `foundations/decisions.md:11708-11734`
- D-151: `foundations/decisions.md:8082-8099`
- D-958: `foundations/decisions.md:9530-9544`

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

## Note of the foundation step

Some sentences your files quote are gone, not only renamed (foundation step report): D-121 lost "The same event brings the condition „Mam co najmniej”."; D-423 has a new second paragraph on „Zapas”; D-376 says „co najmniej” with the range and first number of „Zapas” where it spoke of „Mam co najmniej”; D-289 lost its sentence on „Mam co najmniej” with no target. Quote the sentence that took the place and that the test really holds.
