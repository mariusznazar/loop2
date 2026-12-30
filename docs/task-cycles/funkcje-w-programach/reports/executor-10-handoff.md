# Handoff: executor of Slice 10

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-10-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-10/
- Base of your slice: cb916eb46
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
- `foundations/decisions.md:10528-10542` D-1144
- `foundations/decisions.md:10558-10572` D-1146
- `foundations/decisions.md:10590-10606` D-1148
- `foundations/decisions.md:10178-10194` D-165
- `foundations/decisions.md:10195-10216` D-166
- `foundations/decisions.md:10250-10270` D-169
- `foundations/decisions.md:4950-4991` D-281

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
Slice 8: `src/browser/view/function-editing.tsx` shows a function as a program of one group. Slice 9: `function-picks.ts`, the acts in `program-panel-acts.ts` and `program-panel.tsx` (`ProgramPanelView` stands near 192 of 200 code lines); chronicle entries of functions already exist. `function-acts.ts`: `renameFunction`, `deleteFunction`, `deleteRefusal(state, id)` ({kind: "programs", count} | {kind: "endedRun"}), `functionUsers`; the name field uses `programName(state.functions, text, ownId)`.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. Never reload the page once a function exists: a saved game cannot hold one before Slice 13. Slice 9's walk made its game by PUT of a saved state through `/api/saved-game` before any function existed. End every server you start. Screenshots shown to the human go where `.the-way/task-cycle/change/ui_check.md` says.

## Your slice (word for word from the plan)

### Slice 10 — the list „Funkcje” on Programy

- **Goal:** On Programy a list „Funkcje” stands under the list of programs once the player has a function, a camp function with the sign „obóz”. A picked function opens on the right as a program does, with its rules edited by the adapter of `src/browser/view/function-editing.tsx` (a function shown as a program of one group), without a trip plan and without buttons „Nowa funkcja” or „Kopiuj”, and with „Używają jej: …”, the programs that use it with the numbers of the rules. There its name is changed under the rules of the names of programs, and „Usuń” deletes it, or stands off beside „Nie usuniesz: używają jej 2 programy.” with the right number and form; where only an ended map run uses it, „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” stands there until then, since „Restart” keeps the copy (answer of the advisor). The function has the address `#/programy/funkcja/{n}`; an address of no existing function opens Programy. `createProgramsEntry` stands at 173 of 200 code lines, so the acts of functions stand in `src/browser/view/function-list.tsx`. The walk opens, renames, empties and deletes a function, tries to delete a used one and goes back with the browser's button.
- **Change:** `src/browser/view/program-panel.tsx` · `src/browser/view/function-list.tsx` · `src/browser/view/program-list.tsx` · `src/browser/view/programs-entry.ts` · `src/browser/view/program-head.tsx` · `src/browser/view/screen-address.ts` · `src/browser/program-functions.css` · `tests/view/function-list.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game with Playwright CLI · `src/browser/view/program-panel.tsx:118-335` the shown program · `src/browser/view/program-panel.tsx:545-674` createProgramPanel · `.runs/task-cycles/funkcje-w-programach/task.md:37-37` To do, item 8 · `.runs/task-cycles/funkcje-w-programach/task.md:39-39` To do, item 10 · `.runs/task-cycles/funkcje-w-programach/task.md:43-43` To do, item 14 · `.runs/task-cycles/funkcje-w-programach/task.md:50-50` To do, item 21 · Foundation entries, row 5, Foundation entries, row 7, Foundation entries, row 9 and Foundation entries, row 25
- **Model:** same — a screen gains a second kind of thing it opens, with its address
- **Risk:** trust boundary — `src/browser/view/screen-address.ts` reads the address of the page
- **Checks:** written first, failing: `tests/view/function-list.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-list.test.mjs tests/view/program-list.test.mjs tests/view/page-programs.test.mjs tests/view/screen-address.test.mjs tests/view/page-screens-by-address.test.mjs tests/view/program-panel.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; the walk of the Goal in the game, in the computer layout and in the phone layout at a width of 360 px, on a game made in the walk and never reloaded, since a saved game holds functions only from Slice 13
- **Depends on:** Slice 9 · Foundation entries, row 5, Foundation entries, row 7, Foundation entries, row 9 and Foundation entries, row 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Funkcji, której używa zapisany program albo trwające przejście, nie da się usunąć. — D-1144
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146
- Settlements to record, row 13 — Funkcje stoją na osobnej liście „Funkcje” pod programami na ekranie Programy, a w trakcie przejścia gracz zmienia je na miejscu w programie. — D-1148

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-1144, a function that a saved program or the map run uses is not deleted: „Usuń” stands off with „Nie usuniesz: używają jej 2 programy.”, an ended map run says its own sentence, an earning loop does not count — D-1144
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 9 — D-1148, the list „Funkcje” under the programs on Programy, the function opened on the right, and in a map run its change in place in the program — D-1148
- Foundation entries, row 25 — D-165, D-166, D-169 and D-281, the number of a function, the list „Funkcje” and the function on the right, its name against the names of functions, its address `#/programy/funkcja/{n}` — D-165

