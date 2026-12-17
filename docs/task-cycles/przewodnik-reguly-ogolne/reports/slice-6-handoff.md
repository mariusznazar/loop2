# Handoff

The person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. You ask questions of the orchestrator only through your report (status `questions`); you do not ask the human.

- Worktree (work only here): ``, branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`. Run the-way's scripts from that root as `.the-way/<path>`.
- Method: read `.the-way/task-cycle/change/SKILL.md` (`make-change`) whole, in the variant named below, and a file it names only when the step or variant that names the file comes. The product's `AGENTS.md` (loaded in your context) rules apply: read `guidelines/coding.md` before changing product code, `guidelines/testing.md` before changing a test, `guidelines/styleguide-browser-view.md` before changing a file of `browser-view` (a slice's *Read* says in which ranges), `src/browser/AGENTS.md` for `src/browser/`.
- Frozen task: `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (Polish; sha256 86445e30426f). Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`. No spec. Read of the task and plan: only what your *Read* names.
- Answers of step 4: trust boundary: no; irreversible operation: no. No screen changes look or behaviour; no walk through the running product is needed.
- **Held back by the human's launch message: the full gate.** Run no `npm test` without a file and no other full gate until the orchestrator tells you the start signal has come. Focused checks named in your *Checks* are yours to run. A check that needs `npm ci` — run it once in the worktree, as the product's rules give, only where your *Checks* name it.
- Commit your work in the worktree, by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), messages in English in the style of the repository's history (`git log --oneline -10`). Never force-push; do not push.
- `cycle.md` and the other files of `.runs/task-cycles/przewodnik-reguly-ogolne/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository.

Remove each copy before you return (`git worktree remove --force`, then `git worktree prune`, for a worktree; a directory by its full path written out, never through a shell variable), keep in `reports/` beside your report what it needs, and state in the report where each copy stood and that it was removed; name any remainder with its full path and reason.

The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it in full to the path below. Its sections include **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), and, under `make-change`, your own-work check, **Other places that state what changed** and, for a fix, **Defects left uncorrected**. Return: status, commits, a one-line check result naming what failed or did not run, and the report's path.

## This dispatch

Stage: the executor of slice 6 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-6/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-6-report.md`. Base of the slice: `26e18f7d`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 6 — the required rules, „Sections of screens” and the table of roles

- **Goal:** In `guidelines/styleguide-browser-view.md` a new rule „Sections of screens” stands right
  after „The kitchen-sink page”, with *Decision* D-38 and *Invariant* `none`, *Good* and *Bad* each in
  one line, and its text, in Polish as the file's rules are, tells what the section of a screen holds
  and when it changes, as the item „Sections of screens” of
  `.the-way/product-guidelines/styleguide/template.md` gives. The rule „A stylesheet of its own for
  each screen and each shared part” moves from between „A fault of one screen is fixed in its
  component” and „Every value with its source” to right after „Sections of screens”. D-38's
  *Verification* example `complies` says „ten required rules” in place of „nine”; its binding
  sentence, *Rationale* and *Rejected* stay. The table `## Roles` follows the split of D-39, D-40 and
  D-44 that Slices 1–5 made: only a row of a role whose sentence moved changes; in it *Decision*
  names first the decision carrying the role's meaning and after it, joined by „ · ”, the decisions of
  places its sentences moved to, and *Meaning for the user* holds one sentence of what the player
  understands on seeing the role, with no place and no threshold; `warming-frame`, `chill-zone`,
  `safe-zone` and `scale-marker` name first the decision of the body row Slice 1 wrote, and
  `satiety-fill` names first D-39 and then that decision. The *Decision* of „Each role in its meaning”
  and of „Contrast of every pair” names every decision the table names. A row that no moved sentence
  touches stays as it is.
- **Change:** `guidelines/styleguide-browser-view.md` · `foundations/decisions.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-67` Roles, Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:206-215` Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:634-822` A fault of one screen … The kitchen-sink page ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:27-27` To do, item 1 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:53-53` To do, item 8 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:55-55` To do, item 10 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:124-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `foundations/decisions.md:5112-5126` D-38 · `foundations/decisions.md:5127-5155` D-39 ·
  `foundations/decisions.md:5156-5178` D-40 · `foundations/decisions.md:5194-5214` D-42 ·
  `foundations/decisions.md:13613-13659` D-320 · `foundations/decisions.md:13767-13781` D-365 ·
  `foundations/decisions.md:6112-6151` D-133 · `foundations/decisions.md:13681-13751` D-322 ·
  `foundations/decisions.md:11631-11647` D-331 · `foundations/decisions.md:5005-5031` D-447
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` or at D-38, and no error but the lines `decision:`
  earlier slices left · `rg -n '^### ' guidelines/styleguide-browser-view.md` — reading the
  headings: „The kitchen-sink page”, „Sections of screens”, „A stylesheet of its own for each screen
  and each shared part” in this order ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'holding\s+the\s+nine\s+required\s+rules'`
  — no match
- **Depends on:** Slice 5


## Orchestrator's notes for this slice

- The decisions stage is done (commits `87f0cb48`, `ef4be9f1`, `e0b3f980`, `b1d7af23`, `75020707`, `26e18f7d`): new decisions D-507 to D-514 stand in `foundations/decisions.md`; D-39, D-40, D-44 and others changed. Slice 6 starts from base `26e18f7d`. Find the decisions by heading (`### D-<n>`); to see which sentence went where, `git log --oneline 27e72a9e..HEAD` and `git show <commit> -- foundations/decisions.md`. The table `## Roles` follows the split (task item 8): for each role whose sentences moved, find the row by its decision identifier and name the decision that carries the role's meaning first, then the receiving decisions after " · ", as the task's item 8 and the template's `## Roles` entry give.
- You read `guidelines/styleguide-browser-view.md` in the ranges your *Read* names, not whole; `guidelines/testing.md` and `guidelines/coding.md` as the product's rules ask for a change of a guideline file only as far as your *Read* names.
- The foundation check (`python -B .the-way/elements/common/foundation_check.py`) is red from earlier slices on lines `decision:` of tests; your *Checks* name which errors you may leave. Report any error of the check about the styleguide, the table `## Roles`, or the *Decision* of a rule: those are yours.
