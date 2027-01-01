# Handoff — slice 16 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 16.
- Worktree (work from its root and commit there, on its branch): .runs/slice-16
- Base of the slice: 680ec3bee03b7b1b0b930ac598b0f48df1a29296
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-16-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-16/.runs/executor-16/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 16 — The program panel shows the copy of a journey

- **Goal:** Given a shown journey, the program panel shows the copy of the journey with its own unsaved changes, its counts and its marks, and a start of a journey begins a new copy as a send does. The question and the copy's section say „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” with the rest of the sentence as today, and the lines of a function name the journey in the same way. The editing of a rule does not say that the change takes the streak. On Programy „Zmiany tutaj nie dotykają podróży.” stands while a journey stands, apart from the sentence of the map run when both stand; the panel of a function says that the journey uses it where the deletion is refused. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Where an ended journey alone holds a function, `deleteRefusal` gives `{ kind: "endedRun", journey: true }` (Slice 2), and the sentence of „Usuń” in `function-list.tsx` names the journey, not a map run. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/program-panel.tsx` ·
  `src/browser/view/program-head.tsx` ·
  `src/browser/view/end-question.tsx` ·
  `src/browser/view/function-save-lines.tsx` ·
  `src/browser/view/function-list.tsx` ·
  `src/browser/view/rule-editing.tsx` ·
  `tests/view/journey-program.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/program-panel.tsx:300-380` shownContent, startsNewCopy, canSwitchTo ·
  `src/browser/view/program-panel.tsx:380-560` ProgramPanelView ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  Foundation entries, rows 9 and 10
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-program.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/program-copy.test.mjs` ·
  `npm test -- tests/view/end-question.test.mjs` ·
  `npm test -- tests/view/function-save-lines.test.mjs` ·
  `npm test -- tests/view/function-list.test.mjs` ·
  `npm test -- tests/view/rule-editing.test.mjs`
- **Depends on:** Slices 2, 3 · rows 9, 10 (Slice 1)
- **Can run beside:** Slices 4–15, 17–21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey (entry)
- Settlements to record, row 10 — Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. — D-310, D-172, D-287 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey — D-171 — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey (entry)
- Foundation entries, row 10 — D-310, D-172, D-287 — D-310 — D-310, D-172, D-287 (entry)

## Passages of the task that your section names

task.md lines 55-62:

7. **Słowa w podróży.** Napisy, które na mapie mówią o mapie, wyprawie albo przejściu, w podróży mówią o krainie albo podróży, między innymi:
   - powód przy regule „wygaszone w tej krainie”;
   - uwaga przy wyborze rzeczy „leży w odkrytym świecie” albo „nie ma go w odkrytym świecie”;
   - „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” i dalsza część bez zmian;
   - na ekranie Programy „Zmiany tutaj nie dotykają podróży.”, osobno od zdania o przejściu mapy, gdy trwają obie rzeczy;
   - w zakładkach ekranu Postać „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” i „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”.

   Bez zmiany zostają nazwa „Plan wyprawy”, bo to część programu wspólna z mapami, i słowa o rozwiązaniu mapy w zdaniu o wskrzeszeniu.
task.md lines 63-63:

8. **Zmiana programu w podróży** działa jak w przejściu mapy i nie wpływa na łup ani na koniec podróży. Wolno ją robić zawsze, także gdy obok czeka niezakończone przejście mapy innej postaci: każdy ekran zmienia swoją wersję programu, z własnymi niezapisanymi zmianami i własnym pytaniem o nie przy „Zakończ”. Zapis z jednego ekranu drugi pokazuje tak, jak dziś zmianę programu z ekranu Programy.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-164: foundations/decisions.md:10462-10481
- D-171: foundations/decisions.md:10589-10615
- D-172: foundations/decisions.md:10617-10635
- D-287: foundations/decisions.md:13759-13824
- D-310: foundations/decisions.md:12924-12969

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
