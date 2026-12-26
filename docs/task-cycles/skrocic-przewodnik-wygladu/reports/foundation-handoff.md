# Handoff — foundation entries of the plan

You write the foundation entries the plan lists, before any slice. Your questions go to me (the orchestrator), never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`; your stage is the plan's *Foundation entries*. Read `.the-way/task-cycle/skill/foundation_step.md` whole, and the element's skill it names when you write the entry.
- Stage and boundary: write the entry below, commit it on the current branch, stop. Nothing else, no push.
- Base: 238c6ce5657765d2bdbc53707fd464b41335db56. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` — read lines 31-47, 72-84 and 115-126. Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md`.
- The entry, plan row 1: D-931 — the limit on the length of the whole styleguide `guidelines/styleguide-browser-view.md`: 170 000 characters (Unicode characters, an end of line counted as one), or the length after the shortening plus 7000 where less than 7000 is left; raised only by a change of the decision, with a reason, when no repetition is left; no rule moved out of the repository. Source: Settlements to record, row 1. Write it with 170 000 and with a pair of examples in *Verification* (complies, violates), since no test holds it until slice 11 brings one.
- Read also: `foundations/decisions.md` — the section "Look of the browser view" (starts at line 5331; D-38 and D-45 lie in it) and D-425 (lines 919-936) as the precedent of a limit; the part map `foundations/part_map.md`, parts browser-view and build-tools.
- Your directory for working copies: `.runs/foundation/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/foundation-report.md`, written as a file: it is an input of the cycle's scripts. Do not read `cycle.md` or other agents' files.
- Git: add by path; commit message in English in the repository's form, ending with `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.
- Limits: run no tests.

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
