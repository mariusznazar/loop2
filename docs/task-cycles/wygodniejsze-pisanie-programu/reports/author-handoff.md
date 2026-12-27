# Handoff: the one author

The human who started this cycle delegated intermediate choices to the orchestrator; no choice of yours or of the orchestrator is the human's approval. The one human contact is the pull request.

- **Worktree (your working directory, work only here):** `the root of the task worktree`. Branch `task/wygodniejsze-pisanie-programu`, base commit `7f5d665880ca9d8818600aa72b07c5dc7f5e9719`. `npm ci` is done. `.the-way` is at the pinned commit.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole; read a file it names only when the step or variant that names it comes.
- **Stage and boundary:** make the whole change of the task with its foundation entries (the foundation step: `.the-way/task-cycle/skill/foundation_step.md`, read it whole), commit, and return before review. Do not push, open a request or run the product's full gate.
- **Task (frozen copy, read whole):** `docs/task-cycles/wygodniejsze-pisanie-programu/task.md`. No spec and no plan: the task leaves no open design choice.
- **Start answers:** no trust boundary is meant to be touched (if your change must touch a file the part map names as one, `src/browser/sim/program-check.ts` for instance, say so in your report); no irreversible operation.
- **Foundation selection** (read by identifier from `foundations/`, not the whole log): decisions D-91, D-123, D-124, D-167, D-169, D-288, D-289, D-290, D-296, D-297, D-299, D-302, D-306, D-342, D-547; invariants `program-rule-pick`, `program-closed-lists`, `saved-program-edit`, `copy-save`, `rule-state-from-pick`, `content-identifiers`, `former-identifiers`, `saved-game-reader`, `save-version`, `streak-program-change`, `function-and-file-size`, `browser-view-framework`, `browser-view-token-values`, `browser-view-focus-outline`, `simulation-isolation`, `simulation-inputs`, `tracked-file-private-paths`, `tracked-file-private-names`; the entries of `browser-view` and `simulation` in `foundations/part_map.md`; `foundations/glossary.md` where a word needs it.
- **Guidelines (each whole):** `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `src/browser/AGENTS.md`.
- **Running the game and the UI check:** `.claude/skills/loop2-play/SKILL.md`. Its section "Compose a game state" reads the group name „Żywność i walka”; update what the split makes false. Before you return, look at the rule and group editors in the running game at a computer width and at a phone width (`.the-way/task-cycle/change/ui_check.md`): copy buttons, the disabled state with its sentence, the seven action groups, the hints.
- **Mockups** the human chose lie outside your worktree in `the refinement's mockup directory in the main checkout` (`kopiowanie.png` for the copy buttons, `grupy.png` for the action groups). Read them; never delete or change anything there.
- **Directory for working copies:** `.runs/author/`.
- **Report path:** `docs/task-cycles/wygodniejsze-pisanie-programu/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. `cycle.md` and the other files of the record directory are not yours to read, except the files this handoff names.

## Working copies (word for word from the method of the cycle)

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

## Limits of this computer (the human's words, binding)

- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 6 processes when at least 10 GB is free (queue with `--free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test packages always go in the background through the shared queue: `python the computer's shared queue script in the main checkout -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate locally; CI on the pull request is enough.
- One browser at a time, only with at least 6 GB free, headless (no window). Close it when done.
