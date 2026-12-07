# Handoff: the fix of the findings of the review of the whole change (fix 1)

You fix the findings of one review in a task cycle of the-way (`make-change`, variant "the fix of a review's findings").
The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that person's approval.
Where a finding does not hold against your own reading, answer it with evidence instead of changing code.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`), head to fix from: `36fb460f`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), whole; your variant: "the fix of a review's findings". Read a file it names only when the step that names it comes.
- Findings: `.runs/task-cycles/stopnie-drabiny/reports/fix-1-findings.md` (one blocking finding, I-1, with `Contradiction: yes`; four Minor findings within the task, M-1 to M-4,
  which are fixed too). The review itself is `.runs/task-cycles/stopnie-drabiny/reports/review-whole-report.md` (read it for the places it names).
- Frozen task `.runs/task-cycles/stopnie-drabiny/task.md`; plan `.runs/task-cycles/stopnie-drabiny/plan.md`; no spec.
- Commit by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`), messages in English like the repository's. One commit for I-1 (decision) and others as you see fit.
- Run the affected checks again (focused tests; `python -B .the-way/elements/common/foundation_check.py`); no full gate (the orchestrator's). Your directory for working copies: `.runs/fix-1/`.
  Report: `.runs/task-cycles/stopnie-drabiny/reports/fix-1-report.md` (the file the cycle's scripts read), with your checks (command and exit code), **Unread material**,
  **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected**, and the own-work check.
- `cycle.md` and other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless named here.
- `rg` is not installed on this computer: use the Grep tool or `git grep`.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

## What to read

- Each guideline file and each file of the findings whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (use `offset` and `limit` until every line is read),
  `src/browser/AGENTS.md`.
- Foundation: D-466, D-465, D-464, D-485, D-448 whole in `foundations/decisions.md` (find each by its heading `### D-<n> —`). D-466 is changed through the project skill of decisions as
  `.the-way/task-cycle/skill/foundation_step.md` gives (entries state what holds now, with no account of how it was reached); its first sentence, which the task freezes, stays.
- The order of the rows of the data: `src/browser/sim/data/maps.ts` and the order test in `tests/sim/data.test.mjs` (they pass; take the order from them).

## Notes

- I-1: fix in words only: the second sentence of D-466 and its *Verification* complies example must say what the first sentence gives and what the data hold. Check the rest of D-466's
  rationale and *Rejected* for the same fault, and say in the report what you changed and what you left. The tests that quote a sentence of D-466 must still quote it as it stands (find them by a search for the sentence).
- M-1: the covered „✕” is `inert` and takes no disabled look (the kitchen-sink sentence is the true one); make the styleguide say the same, in its own words, without a look it never takes.
- M-2: the comment of `wastelandDen2` in `src/browser/sim/data/maps.ts` states what was measured (the margin of Zbocze — grań fell to 1 run of 500 with the second rung, which the cycle took as overturned);
  look for the same sentence on the comment of the line of Las — wyręb and fix it the same way.
- M-3: rename `everyMap` in `tests/view/map-catalog.test.mjs` to a name that says what it holds, or make it hold what it says; keep every assertion.
- M-4: the skill's timing: say the run with nothing beside it (22 min 27 s, 27 maps) and the narrowed runs of late maps that the cycle measured, as the finding names them; both copies byte for byte equal.
- The numbers of the data and the tests of the simulation do not change in this fix; if a fix would need to, stop and say so.
