# Handoff — the return step

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** The return step, under `make-change` (a fresh agent of the planned route). Read `.the-way/task-cycle/change/SKILL.md` whole, `.the-way/task-cycle/skill/return_step.md` whole and `.the-way/task-cycle/skill/foundation_step.md` whole, and follow them; when you write an entry of an element, read that element's `SKILL.md` at the path `foundation_step.md` gives. You take no row of the method's table of variants.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`, head `7d58498ad6b3a1b0b81fc2f5a9914897f8717e83` (the reviewed head; your range starts there). Every file you edit lies inside this worktree: give each edit the worktree's full path. Commit by explicit paths only, with messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3).

**What changed.** The change is the range `a2d43a64288b79db883d339a860719c4d3988796..7d58498a`: read the full diff, with `git diff --stat` first. The frozen task is `docs/task-cycles/wyglad-wspolny/task.md` (read it whole); the plan is `docs/task-cycles/wyglad-wspolny/plan.md` (its *Foundation entries* table and *Goals*). The foundation step wrote rows 1–23 of that table in commit `0127dd4f` (report `docs/task-cycles/wyglad-wspolny/reports/foundation-report.md`); the styleguide rows 24–31 and `guidelines/coding-browser-module.md` were written by slices (reports `reports/executor-*-report.md`, each with a section "Other places that state what changed"; the reports of the review of the whole change are `reports/review-whole-report.md` and `reports/review-whole-fix-report.md`). Read those sections: they name the places that the code left untrue, and you compare each with the code.

**Places already known to be untrue, which you correct** (the rule of the step: what stands as holding today, in whatever file it stands; the *Rationale* and *Rejected* of decisions, quotations of old text, the records of earlier cycles and the pinned `.the-way` stay):
- `foundations/decisions.md`, D-272 and D-389: the *Verification* examples speak of „the band over the screen's panel and its heading” and „the band over the panel of Siedziba”; Siedziba has no panel, only its title and cards.
- D-421: its list of what `src/browser/styles.css` holds leaves out the shared card and the headings (`.card`, `.card-stack`, `.dense-place`, `.section-heading`, `.group-heading`, `.group-heading-count`), the variants of the shared button and the switch, the collapser and the bar of tabs.
- D-343: it binds „a row of filter buttons in the look of the pace buttons” and its *Verification* „the seven filter buttons in the look of the pace buttons and not as tabs”; since slice 10 the filters are rounded pills with 12 px text and the pace buttons are 36 px rectangles with 13 px text.
- D-331's *Rejected* names the picked program's bar „in `selected`”: leave it (a *Rejected* stays), and check its binding sentence and *Verification*.
- Also search the foundation and the product's guidelines and comments for the old names and looks the change removed: `hint` and `window-frame` as roles, „▸”/„▾” as a fold, a plain „Restart” as destructive, „Wejdź” and „Załóż” as plain, a `details` element for the credits.

**Verification clauses.** For each decision the change writes in whole or in part whose *Verification* holds a pair of examples and a test now holds part of its sentence, remove that part from the pair and name the test by the clause `tests:` (the rule is in `return_step.md`). The projected entries of the task say „tests: TODO — the tests … which the task that brings the common look writes” in several places: now the tests exist (`tests/view/shared-controls.test.mjs`, `tests/view/*.test.mjs`, the invariant tests in `tests/invariants/`); name them in those clauses.

**Do not** touch the product's code except where a comment states as holding what the change altered; write no invariant for behaviour merely because none covers it; write no entry for a choice that stays a row of the cycle's questions table.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Your checks are `python -B .the-way/elements/common/foundation_check.py` (it must report no error), `python -B .the-way/instruction-files/check_instructions.py` and, for a file of code or a test you touch, its focused run (`npm test -- <file>`). State each command with its exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/return-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). It names, as the record's item *Return step* gives it: the foundation compared with the code, the decisions, invariants, environment facts, glossary terms and part-map changes written or changed, the projected entries written whole or in part, and the rows of *Settlements to record* written, each with the place it went to. `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/return/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in.
