# Handoff: executor of Slice 7

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-7-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-7/
- Base of your slice: 51b2f6025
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
- `foundations/decisions.md:10573-10589` D-1147
- `foundations/decisions.md:9890-9939` D-93
- `foundations/decisions.md:9868-9889` D-92
- `foundations/decisions.md:11657-11677` D-292
- `foundations/decisions.md:13363-13406` D-334
- `foundations/decisions.md:13407-13463` D-335
- `foundations/decisions.md:10590-10606` D-1148
- `foundations/decisions.md:12362-12402` D-310
- `foundations/decisions.md:12251-12319` D-308
- `foundations/decisions.md:12320-12361` D-309
- `foundations/decisions.md:12101-12134` D-290
- `foundations/decisions.md:11760-11776` D-296
- `foundations/decisions.md:11678-11705` D-293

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
`PROGRAM_FUNCTIONS` (name „Funkcje”, icon, description) in `src/browser/sim/data/program-functions.ts`; `functionLook()` in `view/icon-look.ts`; the class `.plate-function` and the stylesheet `src/browser/program-functions.css` exist. View readers of a rule by its number still take the written program's numbers, while marks, signs, „Teraz”, „Potem” and counters hold composed ones: `view/rule-row.tsx` (a use row has no bar), `view/rule-fault.tsx`, `view/rule-list.tsx` (plaques), `view/run-screen-state.ts` (Slice 12). `program-functions.ts`: `useJudgement`, `useCount`, `innerRuleOf`, `expandedProgram`, `functionsOfCopy`; `function-copy.ts`: `usableInCopy(copy, state.functions)`; `function-acts.ts`: `functionUsers`, refusals as codes.

## Your slice (word for word from the plan)

### Slice 7 — the row of a rule with a function, collapsed and unfolded

- **Goal:** In the list of rules a rule with a function is one collapsed row with the icon of a function, its name, the number of its rules in the right Polish form („5 reguł”, not „5 reguły”) and no time. In a map run it shows under it the rule of the function that acts now and the one that will be next, only where they belong to this function; its bar is green where some rule can go, amber where the condition of the use holds and none can, with the reason of the first rule from the top whose condition holds; „Wykonano” is the sum of the rules of this use, so it never reads „0×” where a rule inside reads „1×”; the mark of a rule inside that surely will not start stands on the row too. A button unfolds it into all rules with the numbers 3.1.1, 3.1.2 and on and the signs of a plain rule; it stays unfolded until the player folds it, through every change of the action, and on the phone the row keeps what a plain row has for being moved. A scroll to the rule that acts leads to the inner row, or to the collapsed one. The same row unfolds on Programy without the signs of a map run. The mockups named in the read passage show the look, without their three errors. The rules inside are only read here; Slice 8 edits them. A rule of a function has the composed number of `src/browser/sim/program-functions.ts` in the marks, the signs, „Teraz”, „Potem” and the counters, not a number of the written program: the row, its plaques, its mark and `src/browser/view/rule-list.tsx` find it by `useJudgement`, `useCount` and `innerRuleOf`. A use whose own condition holds a gone part reads there as not met with no reason, so the collapsed row takes `goneRuleReason` of the using rule first, as `rule-row.tsx` does for a plain one. The comment of `src/browser/view/rule-fault.tsx` that calls the mark a row's only button, and the case of `tests/view/rule-fault.test.mjs` that says so, hold for a plain row only once the row of a function has its unfold button: change them with it. No player and no saved game can hold a function before Slice 9, so nothing of this is visible yet and the walk of To do, items 11 and 12, is left to Slice 9.
- **Change:** `src/browser/view/program-panel.tsx` · `src/browser/view/function-rows.tsx` · `src/browser/program-functions.css` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-list.tsx` · `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-fault.tsx` · `tests/view/rule-fault.test.mjs` · `tests/view/function-rows.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/program-panel.tsx:118-160` Folding · `src/browser/view/program-panel.tsx:320-545` ProgramPanelView · `src/browser/view/program-panel.tsx:640-674` scrollToRule · `.runs/task-cycles/funkcje-w-programach/task.md:40-41` To do, items 11 to 12 · `.runs/task-cycles/funkcje-w-programach/task.md:139-139` the mockups and their errors · Foundation entries, row 8, Foundation entries, rows 16-19 and Foundation entries, row 27 · `foundations/decisions.md:11466-11481` D-292
- **Model:** same — many states of one row in two layouts
- **Risk:** none
- **Checks:** written first, failing: `tests/view/function-rows.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-rows.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-plaques.test.mjs tests/view/rule-fault.test.mjs tests/view/rule-drag.test.mjs tests/view/program-panel.test.mjs tests/view/pick-animation.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`
- **Depends on:** Slice 4 · Slice 5 · Slice 6 · Foundation entries, row 8, Foundation entries, rows 16-19 and Foundation entries, row 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — W przejściu reguła z funkcją jest jednym zwiniętym wierszem z działającą i następną regułą; gracz może ją rozwinąć i zobaczyć wszystkie reguły z tymi samymi oznaczeniami, a rozwinięcie zostaje, dopóki sam nie zwinie. — D-1147
- Settlements to record, row 16 — „Wykonano” przy regule z funkcją to suma wykonań jej reguł w tym użyciu; każde użycie liczy osobno. — D-93
- Settlements to record, row 17 — Reguły funkcji mają numery 3.1.1, 3.1.2 i dalej, a „Teraz”, „Potem” i kronika podają numer reguły ze środka funkcji. — D-292
- Settlements to record, row 21 — Regułę z funkcją można rozwinąć i poprawić na miejscu także na ekranie Programy. — D-1148
- Settlements to record, row 22 — Gdy żadna reguła funkcji nie może ruszyć, zwinięty wiersz podaje powód pierwszej od góry reguły, której warunek jest spełniony. — D-310

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-1147, the row of a rule with a function: one collapsed row with the rule of the function that acts now and the next one, unfolded by the player into all rules with the signs of a plain rule, and it stays unfolded until the player folds it; the colour of its bar — D-1147
- Foundation entries, row 16 — D-93 and D-92, „Wykonano” of a rule with a function is the sum of its rules in that use, and each use counts apart — D-93
- Foundation entries, row 17 — D-292, D-334 and D-335, the numbers 3.1.1, 3.1.2, and „Teraz”, „Potem”, the chronicle and the window of the end give the number of the rule inside the function — D-292
- Foundation entries, row 18 — D-288, a rule with a function can be unfolded and its rules corrected in place on Programy too — D-288
- Foundation entries, row 19 — D-310, D-308, D-309 and D-305, the collapsed row gives the reason of the first rule from the top whose condition holds; the rules inside a function carry the signs and the fault mark of a plain rule, judged with the condition of the use, and the mark stands on the collapsed row too — D-310
- Foundation entries, row 27 — D-290, D-296 and D-293, the group „Funkcje” of the pick, „Zrób z tego funkcję” beside „Kopiuj z regułami”, and no time beside a use of a function — D-290

