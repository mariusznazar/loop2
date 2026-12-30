# Handoff: executor of Slice 9

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-9-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-9/
- Base of your slice: 08668e5bb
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


## Foundation entries of your Read, at their present ranges (these hold over the plan's ranges)
- `foundations/decisions.md:10496-10512` D-1142
- `foundations/decisions.md:10513-10527` D-1143
- `foundations/decisions.md:10558-10572` D-1146
- `foundations/decisions.md:10607-10621` D-1149
- `foundations/decisions.md:12101-12134` D-290
- `foundations/decisions.md:11760-11776` D-296
- `foundations/decisions.md:11678-11705` D-293
- `foundations/decisions.md:10427-10444` D-990
- `foundations/decisions.md:10445-10463` D-991
- `foundations/decisions.md:10131-10154` D-992

Ranges of code and tests in the section below are those of the task's base; where an earlier slice changed a file, find the passage by its name.

## Answers that bind, given after the plan (the day's advisor deciding for the author, not confirmed by the author)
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

## Notes from earlier slices
Slice 8: `src/browser/view/function-editing.tsx` shows a function as a program of one group; `RulePanelView` takes `within` (number and condition of the use) and `within !== undefined` is where the pick leaves out the group „Funkcje”; it is not yet passed to `ActionPickView`. `groupHoldsGone` is in `sim/gone-parts.ts`. A click on a use row opens the editing, whose sentence at the top is yours to fill. Nothing of slices 7 and 8 was ever seen in a browser: your walk looks at the indentation of the inner rows and of „+ reguła”, the sentence „Używają jej” and its wrapping, and the drag inside a function, in both layouts.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. Never reload the page in it: a saved game cannot hold a function before Slice 13. End every server you start.

## Your slice (word for word from the plan)

### Slice 9 — „Zrób z tego funkcję”, „Rozwiń na reguły” and the group „Funkcje” of the pick

- **Goal:** The player makes, uses and unfolds functions. In the editing of a group „Zrób z tego funkcję” stands beside „Kopiuj z regułami” from the start of the game, on Programy and in a map run, in both layouts; it stands off with a sentence why where the group is empty, holds a use of a function already or holds an element that does not work in this version. In the editing of a rule with a function „Rozwiń na reguły” stands on both screens and stands off with a sentence why where the condition or the function holds such an element or the joined condition would be too deep. The reasons come from `src/browser/sim/function-acts.ts`. The pick of an action has the group „Funkcje”, last, with the functions of the kind of the program: those of the list, and in a map run those of the copy, the ones made in this map run too. It is absent while there is none to pick and in the editing of a function's rule. A function that holds a thing the map lacks can be picked; a condition never suggests a function; the sentence at the top of the editing names the picked function. A picked function has no target and no time. `src/browser/view/function-picks.ts` gives the cells and the group. The walk makes a function of a group in a map run, uses it a second time from the pick, unfolds one use and sees the other unchanged, then does the same on Programy. It also takes over the walks that Slices 7 and 8 leave to it: the row of a function, collapsed and unfolded, with its bar, its reason, its counter, its marks and the rules acting now and next while the action changes and in a fight, and a rule of a function changed, added, moved and deleted in place in a map run and on Programy, with the sentence „Używają jej: …”.
- **Change:** `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-editing.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/view/function-picks.ts` · `src/browser/view/program-panel-parts.ts` · `src/browser/view/program-panel-acts.ts` · `src/browser/program-functions.css` · `tests/view/function-make.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game with Playwright CLI · `src/browser/view/rule-picks.ts:82-100` RulePickGroup · `src/browser/view/rule-picks.ts:500-545` actionPickGroups · `.runs/task-cycles/funkcje-w-programach/task.md:34-38` To do, items 5 to 9 · `.runs/task-cycles/funkcje-w-programach/task.md:40-41` To do, items 11 to 12 · `.runs/task-cycles/funkcje-w-programach/task.md:43-43` To do, item 14 · `.runs/task-cycles/funkcje-w-programach/task.md:47-47` To do, item 18 · `.runs/task-cycles/funkcje-w-programach/task.md:51-51` To do, item 22 · `.runs/task-cycles/funkcje-w-programach/task.md:53-53` To do, item 24 · `.runs/task-cycles/funkcje-w-programach/task.md:60-61` Acceptance criteria · Foundation entries, rows 3-4, Foundation entries, row 7, Foundation entries, row 10, Foundation entries, row 27 and Foundation entries, row 29
- **Model:** same — two buttons with their reasons and a pick that depends on where the program stands
- **Risk:** none
- **Checks:** written first, failing: `tests/view/function-make.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-make.test.mjs tests/view/function-editing.test.mjs tests/view/rule-pick-view.test.mjs tests/view/rule-picks.test.mjs tests/view/rule-panel-descriptions.test.mjs tests/view/action-suggestion.test.mjs tests/view/camp-cooking-pick.test.mjs tests/view/rule-editor.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; the walk of the Goal in the game, in the computer layout and in the phone layout at a width of 360 px, on a game made in the walk and never reloaded, since a saved game holds functions only from Slice 13
- **Depends on:** Slice 8 · Foundation entries, rows 3-4, Foundation entries, row 7, Foundation entries, row 10, Foundation entries, row 27 and Foundation entries, row 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — „Zrób z tego funkcję” zamienia reguły grupy w funkcję, a grupa zostaje z warunkiem „Zawsze” i jedną regułą: dawny warunek → funkcja. — D-1142
- Settlements to record, row 5 — „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. — D-1143
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146
- Settlements to record, row 15 — „Zrób z tego funkcję” jest widoczne od początku gry. — D-1149

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-1142, „Zrób z tego funkcję”: the rules of the group become the function under the group's name or the first free „(n)”, the group stays with „Zawsze” and one rule, the old condition of the group → the function; when it stands off — D-1142
- Foundation entries, row 4 — D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included — D-1143
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 10 — D-1149, „Zrób z tego funkcję” is visible from the start of the game — D-1149
- Foundation entries, row 27 — D-290, D-296 and D-293, the group „Funkcje” of the pick, „Zrób z tego funkcję” beside „Kopiuj z regułami”, and no time beside a use of a function — D-290
- Foundation entries, row 29 — D-990, D-991 and D-992, a function with a thing the map lacks may be used and its rule is passed over; the kind of a function and the closed lists of the camp — D-990

