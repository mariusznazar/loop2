You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 24 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-24-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-24/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 24 — the entries say which tests check them

- **Goal:** The *Verification* parts of D-151, D-376 and D-459 say what the tests check today: `tests/sim/condition-directions.test.mjs` checks the second direction of the conditions and that both are false where there is nothing to ask about, so the sentences saying no test checks „co najmniej” or „zajęte” no longer hold. Nothing else of the entries changes. Also, where today's statement of a decision (not *Rejected*, not *Rationale* that tells of the past) still names a condition by an old name, it takes the new one: look at about lines 7844, 8092, 9896, 11445, 11507, 11511, 11555, 11584, 11733, 11750; a sentence of the game quoted with its direction stays as it is. The *Verification* of D-376 and of D-121 also no longer says that no test checks „Wolne miejsca w plecaku” where `tests/sim/free-places.test.mjs` checks it. The *Verification* of D-549 also no longer says that no test checks a successor with a direction, where `tests/sim/former-names.test.mjs` and `tests/sim/carried-programs.test.mjs` check it. The *Verification* of D-305 also no longer says that no test checks the mark for conditions other than „Zapas”, where `tests/sim/condition-contradictions.test.mjs` checks it. The *Verification* of D-306 also no longer says that no test checks the switch of the direction, where `tests/view/condition-direction-switch.test.mjs` checks it. In general: every *Verification* part of the decisions this change revised (D-121, D-128, D-143, D-151, D-305, D-306, D-376, D-423, D-459, D-491, D-549, D-288) that says no test checks something a test of this change now checks is put right, D-143 (no second „Zdrowie” after the moss, `tests/sim/condition-discovery.test.mjs`) and D-423 (one „Zapas” starting with 8, `tests/sim/item-at-least.test.mjs`) among them; open the tests to see what they check.
- **Change:** `foundations/decisions.md`
- **Read:** `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `tests/sim/condition-directions.test.mjs` ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `tests/sim/free-places.test.mjs` ·
  `foundations/decisions.md:9144-9215` D-121
- **Model:** same — a foundation entry
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, with no error.
- **Depends on:** Slice 23

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-151: `foundations/decisions.md:8082-8099`
- D-376: `foundations/decisions.md:9870-9897`
- D-459: `foundations/decisions.md:15251-15269`
- D-121: `foundations/decisions.md:9129-9198`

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
