# Handoff: the one author — testy-w-przegladarce

You make: **the whole change as the one author**, by `.the-way/task-cycle/change/SKILL.md`. Read it whole.

- Worktree (your root, work only here): the task worktree ; branch task/testy-w-przegladarce ; base 80866e7c ; the-way pin 49639a42 (`.the-way`).
- Frozen task, read whole: .runs/task-cycles/testy-w-przegladarce/task.md
- The person who requested the cycle delegated intermediate choices to the orchestrator. Your questions come back to me (return `questions`). No check of yours runs the full gate.
- Stage boundary: make the change with its foundation entries (`.the-way/task-cycle/skill/foundation_step.md`), commit, report. No push, no request, no review, no return step yet.
- Report: .runs/task-cycles/testy-w-przegladarce/reports/author-report.md . It is the input of the cycle's script `task-cycle/remarks_check.py`, so writing this file is required even if your tool notes that subagents should return findings as text.
- Your directory for working copies: .runs/author/
- cycle.md and other files of the record directory are not yours to read, save task.md and this handoff.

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

## Rules the requester set for this session (binding)

- Memory on this computer is short: **one browser at a time**, start one only with at least 6 GB of RAM free (measure first), close it at once, also after an error. Never close a browser or process you did not start (other sessions run their own).
- Node tests may run in the background without asking, **one run at a time**. Do not run the full `npm test` locally; CI on the pull request is the gate. Run the focused tests of what you touch, the new browser step, and the Python quality tests you change.
- Long runs go through run_in_background.
- Speed matters more than token cost.
- Numbers of new decisions: **D-690 to D-709**.
- Six other changes are being made in parallel; the decision log, the part map and guidelines/testing.md are shared. Keep your edits there tight and local so a later merge of main stays small.
- Speak no content of the game by name in the tests (task item 13).

## The 10 repeats on GitHub

The acceptance criterion of 10 green runs on GitHub is run by me after your work: I push a side branch with a temporary workflow. Do not put a temporary workflow into your commits. Make the browser step runnable alone by one command on a fresh GitHub Linux runner after the preparation steps of `.github/workflows/tests.yml` (the command downloads the browser itself if missing), and give that exact command, the preparation it needs, and how long the step took locally in your report. If the permanent `tests.yml` needs a preparation change (for example system libraries of Chromium), make it and say so.

Every measurement of position 4 and every scenario must be seen failing once on a deliberately broken game (acceptance criteria); state each break and the failure message in your report. Do not commit a break.

## What to read

- Guidelines, each whole: guidelines/testing.md, guidelines/coding.md, guidelines/coding-node-script.md, guidelines/coding-python-script.md ; others of coding.md's index where your work reaches them.
- guidelines/testing.md gets the new level through the skill `maintain-testing-guidelines`: read `.the-way/product-guidelines/testing/SKILL.md` as a file (you have no skill tool). The task's P6 skips the audit of today's tests (step 3). Where it would ask the human, ask me.
- Project skill: .claude/skills/loop2-play/SKILL.md (and its second copy) with `phone-measure.js` and `compose-state.mjs`.
- Decisions by identifier (foundations/decisions.md): D-75, D-88, D-81, D-83, D-405, D-417, D-396, D-276, D-331, D-209, D-211, D-399, D-400, D-410, D-413, D-49, D-77, D-84, D-255, D-554, D-87, D-33, D-432, D-73, D-89, D-264, D-28.
- Invariants (foundations/invariants.md): node-test-selection, focused-test-execution, mutation-test-selection, introduced-npm-vulnerabilities, application-package-layout, application-build-layout, application-build-output, preview-server-access, eslint-source-rules, ruff-source-rules, prettier-source-format, ruff-source-format.
- foundations/part_map.md: the parts build-tools, browser-view, agent-workflow, test-helpers (item 19).
