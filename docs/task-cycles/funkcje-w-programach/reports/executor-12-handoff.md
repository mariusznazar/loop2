# Handoff: executor of Slice 12

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-12-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-12/
- Base of your slice: d555acc89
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
- `foundations/decisions.md:11657-11677` D-292
- `foundations/decisions.md:13363-13406` D-334
- `foundations/decisions.md:13407-13463` D-335
- `foundations/decisions.md:14197-14237` D-342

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
Slice 9 already made the chronicle entries of functions (`chronicle-entries.ts`: naming, and add, change, move, delete of a function's rules under the number of the first use) and the never-fired rules of a use in the end window (`end-window-lines.ts`); its walk saw the first and not the second again. Its walk also saw: at 360 px the run screen scrolls 5 px sideways (the run header's right edge at 361, the scene's badge at 491), not measured on the base. `program-functions.ts`: `innerRuleOf`, `expandedProgram`, `useJudgement`.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. Never reload the page once a function exists. Earlier walks made their games by PUT of a saved state through `/api/saved-game` before any function existed. End every server you start. Screenshots shown to the human go where `.the-way/task-cycle/change/ui_check.md` says.

## Your slice (word for word from the plan)

### Slice 12 — „Teraz”, „Potem”, the chronicle and the window of the end name the inner rule

- **Goal:** Wherever the game names the rule an action comes from, it gives the number and the action of the rule inside the function: 3.1.2, not 3.1. The rows „Teraz” and „Potem” read the place of a rule from the lookup of `src/browser/sim/program-functions.ts`. The window of the end names a rule of a function that fired no time by its own number, apart for each use. The chronicle of a map run gives an entry for each change of a function made in it as it does for a rule, „Dodano regułę 3.1.2: …”, „Usunięto regułę …”, „Zmieniono regułę …” and „Przesunięto regułę …”, once per change with the number of the first use where the function is used several times, and names the function where a rule uses one. „Zrób z tego funkcję” and „Rozwiń na reguły” give the entries of the rules and groups they change, as any edit does. `src/browser/view/tutorial-moments.ts` (`amberRules`) counts a use that cannot start again, and `src/browser/view/run-screen-state.ts` leads the rows of a reading of a pick, which carry composed numbers, to the row of the using rule or of the inner one. Slice 9 already gave the chronicle its entries of a function and the end window the rules of a use that never fired: check them and keep what holds. The run screen at 360 px scrolls 5 px sideways after Slice 9 (report of its walk: the run header's right edge at 361, the scene's badge at 491): measure it on the task's base too, and mend it only where this task made it. The walk plays a map run with a function used twice and compares the numbers in all three places with the rows of the program.
- **Change:** `src/browser/view/chronicle-entries.ts` · `src/browser/view/now-lines.ts` · `src/browser/view/now-rows.tsx` · `src/browser/view/end-window-lines.ts` · `src/browser/view/tutorial-moments.ts` · `src/browser/view/run-screen-state.ts` · `tests/view/function-words.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game with Playwright CLI · src/browser/sim/program-functions.ts, made in Slices 2 to 4 · `.runs/task-cycles/funkcje-w-programach/task.md:41-41` To do, item 12 · Foundation entries, row 17 · `foundations/decisions.md:13188-13241` D-334 · `foundations/decisions.md:13243-13303` D-335 · `foundations/decisions.md:14038-14077` D-342
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change (orchestrator, plan review)
- **Risk:** none
- **Checks:** written first, failing: `tests/view/function-words.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-words.test.mjs tests/view/now-lines.test.mjs tests/view/now-frame.test.mjs tests/view/chronicle.test.mjs tests/view/chronicle-entries.test.mjs tests/view/chronicle-game.test.mjs tests/view/end-window-lines.test.mjs tests/view/end-window.test.mjs tests/view/end-window-game.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game, in the computer layout and in the phone layout at a width of 360 px, on a game made in the walk and never reloaded, since a saved game holds functions only from Slice 13
- **Depends on:** Slice 9 · Foundation entries, row 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 17 — Reguły funkcji mają numery 3.1.1, 3.1.2 i dalej, a „Teraz”, „Potem” i kronika podają numer reguły ze środka funkcji. — D-292

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 17 — D-292, D-334 and D-335, the numbers 3.1.1, 3.1.2, and „Teraz”, „Potem”, the chronicle and the window of the end give the number of the rule inside the function — D-292

