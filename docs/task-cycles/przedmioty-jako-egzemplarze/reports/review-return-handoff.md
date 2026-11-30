# Handoff — the reviewer of the return step, task `przedmioty-jako-egzemplarze`

You review the commits of the return step of a task cycle of the-way, as an agent that made none of
them, dispatched by the orchestrator of `implement-task`, on the strongest class available. The person
who requested the cycle delegated every intermediate choice to the orchestrator; nothing you write is
that person's approval. You never ask the human; your questions go back to the orchestrator in your
report. You are read-only: you change no tracked file and make no commit.

## Where you work and what you review

- The task's worktree: `the task's worktree root`, branch
  `task/przedmioty-jako-egzemplarze`; `.the-way` there is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from the root as `.the-way/<path>`;
  `node_modules` is installed.
- Your stage: **the review of the return step's commits** (`review-change`). Read whole
  `.the-way/task-cycle/review/SKILL.md` (its section 2 gives how the return step's commits are reviewed:
  against the task and the foundation entries the return step writes or corrects), and whole
  `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, which say what
  the return step must do. You have no skill tool.
- The range: base `2a125608a3ae9196ba6282d5697678b3949c6b55`, head `9fa4002b…` — compute
  `git log 2a125608..HEAD` and `git diff 2a125608..HEAD` yourself and confirm `git rev-parse HEAD`
  is the head that `git log -1 --format=%H` shows with the subject „the Verification of 21 decisions …”
  (two commits: `7d4046a3` and `9fa4002b`; the head is the second; if the head is another, ask).
- What the return step had to do and what it reports: its handoff
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/return-step-handoff.md` and its report
  `reports/return-step-report.md` (a set of claims to verify, not evidence). Read both whole.
- The frozen task, whole (`task.md`), and the foundation entries the return step writes or corrects:
  the decisions D-469 to D-476 and D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457,
  D-458, D-461, D-467 of `foundations/decisions.md` (open whole each whose *Verification* it changed —
  `git diff 2a125608..HEAD -- foundations/decisions.md` lists them, 21 in all), the files
  `guidelines/coding-saved-game.md` and `guidelines/coding-simulation-module.md`, the part map
  `foundations/part_map.md` and the glossary `foundations/glossary.md`, **each guideline file whole**
  (the two named, and `guidelines/coding.md`), the glossary skill
  `.the-way/elements/glossary/skill/SKILL.md` and `.the-way/elements/decisions/template.md`.
- Judge in particular: (a) every *Verification* clause the return step rewrote is true of the code and of
  the tests at the head (open the tests it names by `tests:` and check that each holds the sentence it
  is named for, and that no pair of examples was removed whose part no test holds); (b) the false clauses
  the reviews found (D-145, D-467, D-451) are corrected and D-451's binding sentences, *Rationale* and
  *Rejected* are untouched; (c) the return step's decision to write **no glossary entry** for the word
  „piece”, against the whole-change review's finding 7 (read it: lines 36-40 of
  `reports/review-whole-addendum.md`) and the glossary skill's rule WAY-95 — is it right, and if the
  review finding holds, say what entry is owed; (d) the part map and `coding-simulation-module.md`; (e)
  the choices it says bind after the merge or not (the report's item for WAY-36), against
  `return_step.md`; (f) that every *Settlements to record* row 1–9 and both projected entries stand
  written, as the report says.
- You run **no full gate**; you may run the foundation check, the check of the instruction files and
  focused tests (one file per `npm test -- <file>`).
- Your directory for working copies: `.runs/review-return/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-return-report.md` (the first line
  `PASS <head sha>` or `FAIL <head sha>`; the checks you ran with command and exit code, graded findings
  — each blocking one with the mark of a contradiction with the settlements —, the reach beyond this
  handoff, **Unread material** and **Searches not found or unclear**, `none` where none). Where your
  harness refuses the write, return the report whole as your answer.
- `cycle.md` and other files of the record directory are not yours to read except those named here.

## Working copies (word for word from the cycle)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
