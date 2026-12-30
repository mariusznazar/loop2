# Handoff: the merge of the cook's branch into the task branch

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it for what you write; your stage is the reconciliation of this merge, none of its variant rows.
- Merge the local branch `task/pierwsza-mapa-kucharza` (head 54460ee1c; the parallel cycle of the cook's first map, saved game version 43, its main already merged; it merges into main first, after it gets the fixes of its own whole review) into task/funkcje-w-programach (head cf44c9c51) with a merge commit. Do not change that branch. Do not push.
- A preview shows conflicts in foundations/decisions.md, src/browser/sim/programs.ts, src/browser/view/rule-row.tsx, tests/view/icons.test.mjs. Keep both sides' meaning. Its new decisions are D-1090 to D-1098, ours D-1140 to D-1150.
- After the merge, go through the list „Do sprawdzenia z kodem” in the task (.runs/task-cycles/funkcje-w-programach/task.md, section Context) for what the merged code can show now: the cook's new actions and conditions work inside a map function and are refused inside a camp function; the counter of feeding the wanderers is zeroed by a change of a function in the map run as by any change that zeroes the streak; the running row that now gives no reason does so for a rule inside a function too; groups of the pick, taken icons and plate colours leave „Funkcje” and #1f5f66 free; decision numbers and wording quoted by our code still hold. Fix what belongs to the function change, with a test that fails first. What needs the saved game at version 44 (reader, carrying, order of the carrying steps with „Kopnij w łapę” to „Kopnij”) is left to Slices 13 and 14, whose plan text is in .runs/task-cycles/funkcje-w-programach/plan.md (sections Slice 13 and Slice 14): name in your report anything they miss.
- Run after: build, foundation check, the size test, the test files of the conflicting files and of what you change, tests/sim/program-functions*.test.mjs, tests/sim/function-*.test.mjs, tests/view/function-*.test.mjs, and the cook's own test files.
- Report path: .runs/task-cycles/funkcje-w-programach/reports/merge-report.md (write the file; if refused, return it whole). Your directory for working copies: .runs/merge/
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- The one merge this handoff names is yours; fetch and push nothing, and change no saved-game shape.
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
