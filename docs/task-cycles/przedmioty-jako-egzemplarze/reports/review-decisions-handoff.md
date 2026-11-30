# Handoff — the correction 1: a fresh reviewer reads whole the decisions this change concerns

You are a fresh reviewer, dispatched by the orchestrator of `implement-task` for a correction after the
human's remarks on the open request of a task cycle of the-way, on the strongest class available. You did
not make the change and did not write the earlier review of it. The person who requested the cycle
delegated every intermediate choice to the orchestrator; nothing you write is that person's approval. You
never ask the human; your questions go back to the orchestrator in your report. You are read-only: you
change no tracked file and make no commit.

## What the human asked

The human's remarks bind; they are copied word for word in
`.runs/task-cycles/przedmioty-jako-egzemplarze/reports/correction-1-remarks.md` — read it whole. The one remark that
is yours: the answer to the item about the incomplete reading of the review of the whole change, „Do poprawy w
tej prośbie”, item 3: **a fresh reviewer reads whole the decisions this change concerns — the eight new ones
(D-469 to D-476), the thirteen changed ones, and the unchanged ones the task names under its *Decisions in
play* — and looks for contradictions between them and the change, not the whole index of 436 decisions.** The
reason the human gives: the next tasks in the queue (a mage's spells with a „Odnów” repair on the wear of a
piece, the catalogue of items, the first tool) touch the same decisions about pieces and wear, so a
contradiction hidden now would show only in them.

## Where you work and what you review

- The task's worktree: `the task's worktree root` (branch
  `task/przedmioty-jako-egzemplarze`), head `95fcda62a4aba9af09ac200e0dd1428d288a4637`; compute
  `git rev-parse HEAD` and confirm it. `.the-way` is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
  scripts run from the root as `.the-way/<path>`; `node_modules` is installed. The task's base is
  `3c6082520d005283aaf40288ee8897cdc3d1dccd`; the change is `git diff 3c608252..HEAD` (the decision log's part of it
  is `git diff 3c608252..HEAD -- foundations/decisions.md`; the record's commits add and remove a copy of the cycle's
  record under `docs/task-cycles/` and are no part of the change).
- Your stage: **a review by `review-change`** (`.the-way/task-cycle/review/SKILL.md`, whole: its section 2, 3 and
  the report form), where the remarks stand in the place of a findings file. Read also
  `.the-way/task-cycle/review/fix.md` only if you need how a review bounded by remarks reads. You have no skill
  tool.
- **Read whole, in `foundations/decisions.md`, each decision of this list, from its heading to the next heading,
  with its *Rationale*, *Rejected*, *Relations*, *Based on* and *Verification*:**
  - the eight new: D-469, D-470, D-471, D-472, D-473, D-474, D-475, D-476;
  - the thirteen changed: D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467;
  - the unchanged ones the task names under its *Decisions in play* (`.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`,
    its section of that name, whole): D-64, D-50, D-181, D-183, D-462, D-184, D-185, D-439, D-463, D-206, D-200, D-18,
    D-26, D-438, D-448, D-449; and the ones its *To do* names besides: D-190, D-401, D-340, D-386, D-452, D-453,
    D-455, D-456, D-460.
  Count them in your report: how many of the list you read whole, and name any you did not.
- **What to look for:** contradictions between those decisions and the change — between a decision and the code
  and tests at the head; between two decisions of the list (a binding sentence against another's, a *Rejected* of
  one against what another now says); between a decision's *Verification* and the tests it names; between the
  decisions and the guidelines the change wrote (`guidelines/coding-saved-game.md`,
  `guidelines/coding-simulation-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`);
  and, for the human's reason, what the next tasks would meet: a repair that gives blows back to a piece of a
  weapon not in the hand („Odnów” on the wear of a piece), items kept piece by piece other than the club (a
  second kind, one with no damage number), a piece won and not made, a tool piece whose wear a gathering or a
  making action takes. Grade each as `review-change` section 3 gives; mark each blocking finding with the
  contradiction mark that skill gives.
- Earlier reviews found and left (do not grade these again unless the head shows them worse): the Minor findings
  listed in the request's *Minor findings* (the damage noun of D-467 is not declined, the example of D-467's first
  sentence, the test comment at `tests/sim/weapon-wear.test.mjs:184-200`, the `tests:` clauses naming parts held by
  tests that carry another decision's line, the row of `pieces.ts` in the simulation guidelines, the name of a test
  at `tests/view/character-gear.test.mjs:314`, the glossary decision for the word „piece”).
- You run **no full gate**; you may run the foundation check, the check of the instruction files and focused tests
  (one file per `npm test -- <file>`).
- Your directory for working copies: `.runs/review-decisions/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-report.md`; the first line `PASS <head sha>`
  or `FAIL <head sha>` (or `questions`); the report holds the graded findings (each Minor finding with its place and
  its own words), the checks you ran with command and exit code, the reach beyond this handoff, **Unread material**
  (the decisions of the list you did not read whole, each named, or `none`) and **Searches not found or unclear**
  (`none` where none). Where your harness refuses the write, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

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
