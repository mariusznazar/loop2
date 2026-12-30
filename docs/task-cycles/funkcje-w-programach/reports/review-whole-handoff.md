# Handoff: reviewer of the whole change

Method: read .the-way/task-cycle/review/SKILL.md whole and follow it. You made none of this change and you write no code.

## Range
Head 851c75e48. The task's base was c5b4d6638; main has moved and is merged in (b86c3c01). The change of this task is `git diff b86c3c01..851c75e48`: review that diff whole. Commits that b86c3c01 holds (the cook's map, another cycle, already merged and reviewed there) are not this task's; the merges 53a70903f, 151967872 and a06456996 are, as far as their resolutions and what they changed beyond them. The pin of the-way did not move.

- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md
- Plan: .runs/task-cycles/funkcje-w-programach/plan.md (15 slices; 1 is the plan's Foundation entries). No spec.
- Select your own foundation entries and guidelines by the parts of the change.

## Slices, their ranges and their reviews
| Slice | Range | Own review | Report |
|---|---|---|---|
| 1 foundation entries | c5b4d6638..4bb560e8f | none | reports/foundation-report.md |
| 2 | 4bb560e8f..2e799e9fc | none | reports/executor-2-report.md |
| 3 | 2e799e9fc..8458ed089 | yes | reports/review-slice-3-report.md (walk: executor-3-report.md if it took one) |
| 4 | 8458ed089..b97ce3007 | none | reports/executor-4-report.md |
| 5 | b97ce3007..fbc3037db | none | reports/executor-5-report.md |
| 6 | fbc3037db..51b2f6025 | yes | reports/review-slice-6-report.md, executor-6-report.md |
| 7 | 51b2f6025..d7fbb3bc6 | none | reports/executor-7-report.md |
| 8 | d7fbb3bc6..08668e5bb | none | reports/executor-8-report.md |
| 9 | 08668e5bb..cb916eb46 | none | reports/executor-9-report.md |
| 10 | cb916eb46..da505253e | yes | reports/review-slice-10-report.md, executor-10-report.md |
| 11 | da505253e..d555acc89 | none | reports/executor-11-report.md |
| 12 | d555acc89..cf44c9c51 | none | reports/executor-12-report.md |
| merge of the cook's branch | cf44c9c51..151967872 | yes | reports/merge-report.md, review-merge-report.md |
| 13 | 151967872..d412e4412 | yes | reports/review-slice-13-report.md, executor-13-report.md |
| 14 and its fix | d412e4412..4330f7ef0 | yes, and of the fix | reports/executor-14-report.md, review-slice-14-report.md, fix-14-report.md, review-fix-14-report.md |
| merge of main | 4330f7ef0..a06456996 | none | one conflict in foundations/decisions.md, three Verification blocks |
| 15 | a06456996..851c75e48 | none | reports/executor-15-report.md |

(all report paths under .runs/task-cycles/funkcje-w-programach/)

Judge every slice that had no review of its own, and name for each blocking finding the slice it comes from, or none. Read the Minor and out-of-scope findings of the slice reviews and of the merge review in their reports, and the concerns and mismatches of the executors' reports (walks included): judge them as your own material, and list what is within the task with your own grade.

## Mismatches the mechanical checks passed on
- Slice 2 changed src/browser/view/rule-picks.ts outside its Change.
- Slice 3 changed gone-parts.ts, first-rule.ts, tutorial.ts outside its Change.
- Slice 8 wrote into a session scratch directory against its handoff (removed).
- Slice 14 added five lines to tests/sim/saved-game-documents.mjs outside its Change.
- Slice 15 corrected nine entries of the decision log beyond its list (D-93, D-166, D-281, D-290, D-292, D-310, D-440, D-1147, D-1148).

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

Further, settled by the orchestrator: a lost function is named in the „Przepadło” sentence as „funkcja {nazwa}”.

- Report path: .runs/task-cycles/funkcje-w-programach/reports/review-whole-report.md (write the file; if refused, return it whole). Your directory for working copies: .runs/review-whole/
- All tests of the head run on GitHub now (run 52686362438 of tests.yml); do not run whole test directories here.
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Another cycle merges into main first and raises the saved game's version; do not fetch, merge or push, and change no saved-game shape unless your slice says so.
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

