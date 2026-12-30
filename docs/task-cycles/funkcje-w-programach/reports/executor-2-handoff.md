# Handoff: executor of Slice 2

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-2-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-2/
- Base of your slice: 4bb560e8f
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
- `foundations/decisions.md:10464-10478` D-1140
- `foundations/glossary.md:71-76` glossary: function
- `foundations/decisions.md:9719-9761` D-23
- `foundations/decisions.md:9833-9852` D-90
- `foundations/decisions.md:9940-9968` D-126
- `foundations/decisions.md:898-916` D-425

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

## Your slice (word for word from the plan)

### Slice 2 — the program's types and the view are ready for a rule that uses a function

- **Goal:** Nothing the player sees or the game does changes, and no test changes. `src/browser/sim/types.ts` declares `FunctionUse`, the object `{ use: number }` a rule may hold in place of an action, extensible later with the values of blank places without a change of what stands in it; `ProgramFunction` with a number, a name, a kind and its rules with the counter of their numbers; `RuleAction`, an action, a gone part or a use of a function; and the optional fields `functions` and `nextFunctionId` of the game state and `functions` and `baseFunctions` of the copy, absent until the player has a first function, so that a game without functions keeps today's shape. The type of a rule's action is not widened yet: that is Slice 3. The new `src/browser/sim/program-functions.ts` holds the guard that tells a use from an action. The view functions that take a rule's action take `RuleAction` and pass over a use: it has no parts, time, targets or fault of its own, and its sentence is filled in Slice 7. `RulePanelView` of `src/browser/view/rule-panel.tsx`, at 195 of the 200 code lines a function may hold, first gives a part of its body to a function of its own in the same file, so that Slices 8 and 9 have room.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/program-functions.ts` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-fault.tsx` · `src/browser/view/program-editor.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-editing.tsx` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/types.ts:165-265` the program's types · `src/browser/sim/types.ts:899-980` GameState · `.runs/task-cycles/funkcje-w-programach/task.md:30-31` To do, items 1 to 2 · `.runs/task-cycles/funkcje-w-programach/task.md:46-46` To do, item 17 · Foundation entries, rows 1, 12 and 24 · `foundations/decisions.md:898-915` D-425
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change (orchestrator, plan review)
- **Risk:** none
- **Checks:** `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/rule-signs.test.mjs tests/view/rule-fault.test.mjs tests/view/rule-fault-both.test.mjs tests/view/rule-editing.test.mjs tests/view/rule-editor.test.mjs tests/view/rule-pick-view.test.mjs tests/view/rule-panel-descriptions.test.mjs tests/view/program-editor.test.mjs tests/view/gone-part-editing.test.mjs tests/view/gone-part-edits.test.mjs tests/sim/import-cycles.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`
- **Depends on:** Slice 1 · Foundation entries, rows 1, 12 and 24

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. — D-1140
- Settlements to record, row 19 — Funkcja to grupa reguł zapisana raz pod nazwą i używana w programach jak czynność. — glossary function

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty — D-1140
- Foundation entries, row 12 — glossary „function”: a rule group written once under a name and used in programs as an action — glossary function
- Foundation entries, row 24 — D-23, D-90 and D-126, the action of a rule may be a use of a function, rules stand in functions too, and the repertoire passes over a rule inside a function as over a plain one — D-23

