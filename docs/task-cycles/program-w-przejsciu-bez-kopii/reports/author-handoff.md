# Handoff — the one author

## Delegation and boundary

The person who requested this task cycle has delegated intermediate choices to the orchestrator.
Send your questions to the orchestrator, never to the human; return at your boundary and start no
next stage. Your stage: make **the whole change as the one author** (variant of `make-change`),
the foundation step included, and return before any review. Do not push and open no request.

- Worktree (your working directory, the repository root):
  `the repository root, the task's worktree`
- Branch: `task/program-w-przejsciu-bez-kopii`, base commit `f50dd9e3` (`origin/main`)
- Method, read whole: `.the-way/task-cycle/change/SKILL.md` (pinned the-way `1c4e3df4`)
- Foundation step, read whole: `.the-way/task-cycle/skill/foundation_step.md`; the `SKILL.md` of an
  element, at the path that file gives, when you write an entry of that element
- Frozen task, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/task.md`
  (original: the task document in the author's private notes, accepted 2026-12-08). No spec, no plan.
- Report path: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/author-report.md`. The
  report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/author/`

`cycle.md` and the other files of the cycle's record directory are not yours to read, save the
frozen task named above.

## Answers of the start

- Trust boundary: no.
- Irreversible operation: no.

## Checks and the full gate

Do **not** run the full `npm test`: the human requires that the full test gate on this computer
starts only on a signal of their advisor, and the final gate of this cycle is the CI run on the
request. Run focused checks only (the Node test files the change touches or that read what it
changes, ESLint, Prettier, `python -B .the-way/elements/common/foundation_check.py`,
`python -B .the-way/instruction-files/check_instructions.py`). A fresh worktree has no installed
dependencies; install them as the product's rules give.

## What to read

Foundation entries (`foundations/decisions.md`, each whole): D-96, D-164, D-166, D-168, D-171,
D-172, D-173, D-174, D-212, D-342, D-384, D-482. Invariants (`foundations/invariants.md`):
`saved-program-edit`, `copy-save`, `streak-program-change`, `function-and-file-size`,
`tracked-file-private-paths`, `tracked-file-private-names`. Glossary: entry "copy". Part map
(`foundations/part_map.md`): `browser-view`, `simulation`, `product-foundation`, `agent-workflow`.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`,
`guidelines/coding-content-data.md`, `guidelines/testing.md`,
`guidelines/styleguide-browser-view.md`. Also `src/browser/AGENTS.md`, and
`.claude/skills/loop2-play/SKILL.md` for the state check in a browser. The change touches a user
interface: read the styleguide's example of the order of work as an example.

## What the orchestrator found, to start from

- Entries of the decision log that quote an old string, found by a search of the log on the base:
  D-96, D-166, D-168, D-171, D-172, D-173, D-174, D-212, D-342 — the same nine the task names.
- Outside the log and the code and tests, one quote: `guidelines/styleguide-browser-view.md`
  (task, point 7).
- The related task „trzy błędy ekranów” is merged into the base (pull request #204): D-167, D-169
  and D-442 stand as it left them, and this task does not change them.
- Question settled by the orchestrator: today „Zmień nazwę” and „Usuń” are hidden while the panel
  shows the copy, so on the screen of a map run the player renames or deletes the character's
  program only through its saved position, which the task removes. Answer: the first position
  behaves "as today the choice of „Kopia w przejściu”" (task, *To do* 1), so neither button stands
  there; both stay on the screen Programy. Add no button. Name this consequence in your report.
- The task says the program the character plays does not stand on the list a second time. Check
  every way by which the panel of the map-run screen can come to show that program as a saved one,
  not only the list's options.

## Working copies (copied word for word from the skill of the cycle)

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
