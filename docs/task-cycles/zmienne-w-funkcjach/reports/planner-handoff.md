# Handoff — planner

You are the planner of this task's cycle. The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/plan/SKILL.md
- Frozen task (read whole): .runs/task-cycles/zmienne-w-funkcjach/task.md
- Spec: none. Base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6
- Plan path: .runs/task-cycles/zmienne-w-funkcjach/plan.md ; size report: .runs/task-cycles/zmienne-w-funkcjach/plan-size.md ; your report: .runs/task-cycles/zmienne-w-funkcjach/reports/planner-report.md (the report file is the input of the cycle's scripts — write it as a file)
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md or other agents' handoffs and reports.
- Trust boundary: yes — the saved game and program-check.ts take in files from outside; reviews check crafted input there. Irreversible operation: none.
- Your directory for working copies: .runs/planner/
- New decisions of this task take numbers D-1200 to D-1219. The saved game goes to version 45.
- Foundation to read, by identifier: decisions D-93 D-126 D-131 D-164 D-206 D-289 D-306 D-310 D-376 D-440 D-442 D-547 D-987 D-988 D-990 D-992 D-1018 D-1140 D-1141 D-1142 D-1143 D-1144 D-1145 D-1146 D-1147 D-1148 D-1149 D-1150; an index of those and of the topical sections of programs and the editor is at .runs/orchestrator/index.md (open whole only what the change alters or what leaves open what to do). Invariants: program-functions-as-rules program-rule-pick program-closed-lists program-world-reference streak-program-change saved-program-edit saved-game-reader former-identifiers save-version simulation-isolation simulation-inputs function-and-file-size. Glossary: the entries program, program rule, rule group, function, editing of a rule, camp program. Part map: browser-view, simulation, test-helpers, product-foundation.
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-saved-game.md, guidelines/coding-content-data.md, guidelines/coding-browser-module.md, guidelines/styleguide-browser-view.md, guidelines/testing.md.
- Mockups (untracked, outside this worktree): .runs/refine/puste-miejsca/ — m1a-wiersz.png, m1a-telefon.png, m2b-poprawiona.png, m2b-poprawiona-telefon.png, m3a-w-funkcji.png, m4-wypelnianie.png. They show a limit of three; the limit is ten.
- Another task, returning from the editing of a rule (decisions D-1220 to D-1229), changes src/browser/view/open-rule.ts and rule-editing.tsx in parallel; whichever merges second merges main first. Keep your changes to those files narrow.
- The task's Context names a tutorial hint of another task; check only, change nothing outside this task.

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

## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.
