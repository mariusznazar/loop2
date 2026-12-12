# Handoff — the return step (`make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`, head `d91c1b1e`. Work from its root. No other agent writes in this worktree while you work. The task's base is `d88545cf`.
- Stage: the return step. Method, read whole: `.the-way/task-cycle/change/SKILL.md` (the section of the return step it gives), `.the-way/task-cycle/skill/return_step.md`, and `.the-way/task-cycle/skill/foundation_step.md`, since the return step writes as the foundation step writes; the element's `SKILL.md` of an entry you write, read as a file.
- Frozen task: `.runs/task-cycles/mapy/task.md` (its *Decisions in play* and *Settlements to record* in particular). Plan: `.runs/task-cycles/mapy/plan.md`. The change: `git diff d88545cf..d91c1b1e`, `git log d88545cf..d91c1b1e`.
- The reports of this cycle's authors and reviewers in `.runs/task-cycles/mapy/reports/` are yours to read for their *Other places that state what changed*, *Defects left uncorrected* and concerns; `cycle.md` and the handoffs are not.
- Trust boundary: yes for the cycle (`assets/sprites/**`, `assets/icons/**`, `screen-address.ts`, `judging-cache.ts`); you change none of these. Irreversible operation: no.
- Human decision inside this change: D-504's sentence on the hold of the card (way a of the review's finding B2), 2026-12-12; D-504 and D-506 and D-505 are the cycle's own new entries.

## Places the authors and reviewers named (your own search covers them; they are not an exhaustive list, and each is yours to compare with the code, not to obey)

- D-463's binding sentence still says „Program:” (the list of the card is labelled „Program” since this change); four comments still say „Program:” and three tests still say „card of a map” (the fix report's *Defects left uncorrected*).
- D-466's wording „the groups each of its views makes” (the catalog now has tabs); it is the approved projected wording.
- D-439 does not name D-506, which narrows it; D-504's first sentence reads unbounded when read alone and its *Relations* name D-329 twice; D-504's *Rejected* does not name way c (a lower picture or more compact tiles), which was offered to the human.
- `src/browser/maps-screen.css` around lines 300-305 („stands whole in it already (D-504)”, true only at the end of the scroll) and 530-533 („whatever the height of the left column”, unbounded); `src/browser/styles.css` around line 1127-1142 (the comment about the greyed tile stands above the wrong rule).
- D-500's *Verification* names a row of solved maps that this change removed (slice 2's report).

## Commits and report

- Commit by path, messages in English in the style of the log; never force-push. Where you commit nothing, say so.
- Your directory for working copies: `.runs/return-step/`. Report: `.runs/task-cycles/mapy/reports/return-step-report.md` (input of the cycle's scripts; name it exactly so): as `return_step.md` gives, the place each settlement went to, for each entry you write or correct its meaning in one English and one Polish sentence and its mark (`row <n>`, `projected`, `the cycle's`), the checks with commands and exit codes (`foundation_check.py`, `check_instructions.py`, the focused tests of files you changed, prettier on changed code), **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected**, the own-work check, and the working copies removed. Do not run the full gate (`npm test` with no file argument, CI). Return your status, commits, a one-line check result and the report path.

## Working copies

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
