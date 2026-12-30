# Handoff: executor of Slice 8

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-8-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-8/
- Base of your slice: d7fbb3bc6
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
- `foundations/decisions.md:10590-10606` D-1148
- `foundations/decisions.md:10159-10177` D-164
- `foundations/decisions.md:11657-11677` D-292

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
Slice 7: `src/browser/view/function-rows.tsx` draws the rows; which functions stand unfolded is held in the folding memory of the page per program; `rule-list.tsx` has the hook `useOpened`. A click on a use row opens today's editing, which reads an empty sentence for a use (Slice 9 names the picked function; take care yours does not make it worse). `function-acts.ts`: `editFunction`, `functionUsers` (places as `groupIndex`, `ruleIndex`; `ruleNumber` of the view takes them); `function-copy.ts`: `usableInCopy`; `function-acts.ts`: `editFunctionInCopy`. `rule-panel.tsx` `RulePanelView` has 24 code lines left under the limit.

## Your slice (word for word from the plan)

### Slice 8 — the rules of a function are changed in place

- **Goal:** In the unfolded row of a rule with a function the player changes, adds, moves and deletes the rules of the function as plain rules of the program, on the screen of a map run and on Programy, in both layouts. The view shows a function to the parts that draw and edit a program as a program of one group with „Zawsze”, whose name is the function's and whose rules are its rules, so the list, the editing, the pick and the drag are the ones of today; `src/browser/view/function-editing.tsx` holds this adapter and turns the edited group back into the function's rules. The drag of a rule stays within its function, and the pick inside a function has no group „Funkcje”. In a map run a change goes through the act of the copy (`src/browser/sim/function-copy.ts`), shows in every use at once, acts from the next choice, is an unsaved change and zeroes progress; on Programy it goes through the act of the list (`src/browser/sim/function-acts.ts`), acts at once in all programs, and beside the unfolded rule stands „Używają jej: Podstawowy mag (reguła 3.1), Eksperymenty (reguła 2.4). Zmiana działa w obu.”, worded for one user and for more than two too. The breadcrumb names the function and the number of the inner rule. `groupHoldsGone` of `src/browser/view/program-editor.ts` and the last test of `makeRefusal` in `src/browser/sim/function-acts.ts` are one test written twice: keep one. No player can have a function before Slice 9, so nothing of this is visible yet and the walk of To do, items 8 and 18, is left to Slice 9.
- **Change:** `src/browser/view/program-panel.tsx` · `src/browser/view/function-editing.tsx` · `src/browser/view/function-rows.tsx` · `src/browser/view/program-panel-parts.ts` · `src/browser/view/program-panel-acts.ts` · `src/browser/view/open-rule.ts` · `src/browser/view/program-editor.ts` · `src/browser/sim/function-acts.ts` · `src/browser/program-functions.css` · `tests/view/function-editing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/program-panel.tsx:75-160` ProgramPanelControls, Folding · `src/browser/view/program-panel.tsx:320-545` ProgramPanelView · `src/browser/view/rule-panel.tsx:1-130` head and props · `src/browser/view/rule-drag.ts:395-425` useRuleDrag · `.runs/task-cycles/funkcje-w-programach/task.md:37-37` To do, item 8 · `.runs/task-cycles/funkcje-w-programach/task.md:47-47` To do, item 18 · `.runs/task-cycles/funkcje-w-programach/task.md:61-61` Acceptance criteria · Foundation entries, row 9, Foundation entries, row 13 and Foundation entries, row 18 · `foundations/decisions.md:11466-11481` D-292
- **Model:** same — one editor serves two owners of the edited rules, and a commit to the wrong one changes other programs
- **Risk:** none
- **Checks:** written first, failing: `tests/view/function-editing.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-editing.test.mjs tests/view/function-rows.test.mjs tests/view/rule-editing.test.mjs tests/view/rule-editing-place.test.mjs tests/view/rule-editor.test.mjs tests/view/rule-drag.test.mjs tests/view/program-panel.test.mjs tests/view/program-copy.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`
- **Depends on:** Slice 7 · Foundation entries, row 9, Foundation entries, row 13 and Foundation entries, row 18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. — D-164
- Settlements to record, row 13 — Funkcje stoją na osobnej liście „Funkcje” pod programami na ekranie Programy, a w trakcie przejścia gracz zmienia je na miejscu w programie. — D-1148
- Settlements to record, row 20 — Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. — D-164
- Settlements to record, row 21 — Regułę z funkcją można rozwinąć i poprawić na miejscu także na ekranie Programy. — D-1148

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-1148, the list „Funkcje” under the programs on Programy, the function opened on the right, and in a map run its change in place in the program — D-1148
- Foundation entries, row 13 — D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so — D-164
- Foundation entries, row 18 — D-288, a rule with a function can be unfolded and its rules corrected in place on Programy too — D-288

