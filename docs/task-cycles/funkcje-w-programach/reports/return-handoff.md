# Handoff: the return step

You are a fresh agent taking step 11 of the cycle, the return step. Read each whole: .the-way/task-cycle/skill/return_step.md and .the-way/task-cycle/skill/foundation_step.md; write as make-change (`.the-way/task-cycle/change/SKILL.md`) has the return step of a planned change write. Where you write an entry, read the element's SKILL.md at the path foundation_step.md gives.

- The change: `git diff b86c3c01..a283e651c` (main is merged in at b86c3c01; its own content is not this task's).
- Task: .runs/task-cycles/funkcje-w-programach/task.md · plan: .runs/task-cycles/funkcje-w-programach/plan.md (its *Settlements to record* and *Foundation entries*; the report reports/foundation-report.md gives what was written).
- Reports of the change: .runs/task-cycles/funkcje-w-programach/reports/ (executor-N-report.md, fix-14-report.md, fix-whole-report.md, merge-report.md, and the review reports). D-numbers for this task are D-1140 to D-1159; D-1140 to D-1150 are written.
- One Minor left by the last review, fix it with this step: comments in src/browser/view/rule-panel.tsx (about lines 26, 29, 144, 287, 413) and src/browser/view/rule-editing.tsx:212 still name only „← Program” for the button that now also reads „← Funkcja”. And the comment over DOCUMENT in tests/sim/saved-game-fixture.mjs (about lines 74-87) still lists what each version added, against the comment rule of guidelines/coding.md.
- Choices made in the cycle that may bind after the merge (decide where each belongs by the step's rule):
  1. Lines under a collapsed row of a function number the rule within the function („potem: 4.”).
  2. The „Używają jej” sentence: one user „Używa jej: A (reguła 1.1). Zmiana działa w tym programie.”, more than two „… we wszystkich.”.
  3. An amber rule inside an unfolded function, whose use can start, begins no hint step (D-527 has its sentence).
  4. The reader of the saved game checks only the form of a composed rule number for the action under way, a fight's turn and the rule starts.
  5. Names of functions are unique on the player's list, not in a map run's copy.
  6. A lost function is named in „Przepadło” as „funkcja {nazwa}”.
- The answers that bind are below.
- Run after what you change: the tests of what you change (through the shared queue), foundation_check.py, check_instructions.py. All tests of a283e651c passed on GitHub.
- Report path: .runs/task-cycles/funkcje-w-programach/reports/return-report.md (write the file; if refused, return it whole). Your directory for working copies: .runs/return/
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Machine limits: never run a whole tests/sim or tests/view directory or the full gate; run only the files your Checks name. Before tests or a build at least 5 GB of memory free, tests in 2 processes; npm ci, builds, tests/quality and larger test batches run in the background through: python .runs/heavy/heavy.py -- <command> ; wait for a result in a loop, not with a fixed sleep. Break code as a probe only together with the test that must catch it. A browser: one at a time, only with at least 6 GB free, headless. Dependencies are installed (npm ci done).
- Do not commit with git add -A or -a: add by path; commit messages in English in the repository's form, ending with the line "Co-Authored-By: Claude <noreply@anthropic.com>".

## Working copies (copied word for word from the cycle's skill)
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


## Answers that bind
1. „Rozwiń na reguły” stands off, with a sentence why, where the joined condition would be deeper than the program check takes (D-1143).
2. A function used several times and changed in a map run: the chronicle gives one entry, with the number of the first use.
3. The address of a function on Programy is `#/programy/funkcja/{n}`.
4. A function used only by an ended map run: „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — „Restart” keeps the copy.
5. Where the condition of a use holds and no rule of the function has a holding condition, or the function is empty, the collapsed row looks as a plain rule whose condition does not hold, with no reason.
6. The plaques „teraz” and „potem” stand on the collapsed row, and unfolded on the inner rule.
7. The sentences why a button stands off: „Grupa nie ma reguł.” · „Grupa używa już funkcji, a funkcja nie może używać innej.” · „Grupa ma element, który nie działa w tej wersji gry.” · „Warunek reguły ma element, który nie działa w tej wersji gry.” · „Funkcja ma element, który nie działa w tej wersji gry.” · „Połączony warunek byłby zbyt złożony.”
8. With one program: „Nie usuniesz: używa jej 1 program.”
9. The control that unfolds the row of a function is a small triangle button, as at the folding of a rule group.
(Answers 5-9 are the orchestrator's choices, sent to the advisor; they hold until the advisor changes one.)
