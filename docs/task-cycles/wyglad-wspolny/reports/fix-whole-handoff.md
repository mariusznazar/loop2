# Handoff — the fix of the whole-change review's findings

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "the fix of a review's findings". Read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Findings M-4 and M-5 change entries of the foundation (`foundations/decisions.md`): read `.the-way/task-cycle/skill/foundation_step.md` whole and, when you write an entry of the decisions element, that element's `SKILL.md` at the path `foundation_step.md` gives.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`, head `f33d8fb1c5bf38f29609e2de9a0294c5034a4f15`: the commit the review judged; your range starts there. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Commit by explicit paths only, with messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3).

**Findings.** `docs/task-cycles/wyglad-wspolny/reports/whole-findings.md` — the file holds the review's words: the blocking finding I-1 and the Minor findings M-1 to M-5. Fix all six in one fix; answer with evidence a finding you hold wrong. The review of the whole change was made by an agent that did not make any part of the change; its report is `docs/task-cycles/wyglad-wspolny/reports/review-whole-report.md` (read it only for the reviewer's evidence of a finding).

**Frozen task and plan.** `docs/task-cycles/wyglad-wspolny/task.md` and `docs/task-cycles/wyglad-wspolny/plan.md`. Foundation entries as the worktree stands now:

- D-40 — `foundations/decisions.md:5113-5135`
- D-42 — `foundations/decisions.md:5151-5169`
- D-44 — `foundations/decisions.md:5185-5209`
- D-274 — `foundations/decisions.md:5460-5481`
- D-499 — `foundations/decisions.md:5593-5611`
- D-500 — `foundations/decisions.md:5612-5628`

**Notes on the findings.** I-1: the expected class of „Zapisz” in `tests/view/rule-editor.test.mjs` becomes the main small button, with D-274 as the cause (the rule „Changing an existing test” of `guidelines/testing.md`); run the whole of `tests/view/rule-editor.test.mjs` and the other files that name the program panel's buttons. M-1: the words of `guidelines/coding-browser-module.md` in the example „Kontrolki i ich aktualizacja”. M-2: compute the contrast ratios of the new values by the WCAG 2.2 formula with a script in your working directory, and write them, with the false clauses dropped, into the source comments of `src/browser/tokens.css`. M-3: the count of a region header on Mapy stands in `text-secondary`, as the rule of the styleguide says; this needs `src/browser/view/catalog-lines.ts` and its tests; keep the accessible name and the text of the header as they are. M-4 and M-5: the foundation entry D-40 stays within the limit of 600 words of binding sentences; the check is `python -B .the-way/elements/common/foundation_check.py`. Do not touch D-343, D-331, D-272, D-389 or D-421: the return step does them.

**Guidelines to read whole before you change code:** `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`; the styleguide by the ranges of the rules you touch (`guidelines/styleguide-browser-view.md`: „Section headings, group headings and cards”, „Every value with its source”), found by their headings. Also `foundations/part_map.md` (browser-view).

**Walk.** M-3 changes what a user sees on Mapy: walk the screen Mapy in both layouts as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game), with a region header whose counter shows.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the affected focused checks again and `foundation_check.py` and `check_instructions.py`; where `node_modules` is absent, run `npm ci`. State each command with its exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/fix-whole-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). It holds the section **Defects left uncorrected**. `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/fix-whole/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
