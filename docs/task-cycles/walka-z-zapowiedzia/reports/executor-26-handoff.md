# Handoff: executor-26 (Slice 26)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-26-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-26/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 26 — the editor of a rule picks the announced move and a number of stamina

- **Goal:** A player picks in the editor of a rule what „Przeciwnik szykuje” asks for: the field „Cel warunku” offers „zwykły cios”, „mocny cios” and „obronę” in this order, each with its icon and with no plate, the picked one marked; a new condition starts with „zwykły cios”, and a pick changes the kind of the open condition alone, in a list and in a bracket too. The sentence of the condition reads „Przeciwnik szykuje: obronę” in the list of the program, the panel, the words of the faults and the chronicle, in one form taken from the data, and its description says that „obronę” covers a dodge and a counterattack. „Wytrzymałość” is offered from the first attack of any creature, for every character, right after „Energia natury” in the group „Ciało”, with its number and its direction as „Energia natury” has; neither is offered in a camp program. The walk writes a rule with each kind and one with „Wytrzymałość co najmniej 50” in both layouts and by keyboard, also inside a function; the sign beside the words comes with Slice 27. Version 45, not yet on `main`, brings variables to the same editor: only the branches of these two conditions change here, so that the merge meets few lines. The pick in a field now stands in `src/browser/view/rule-panel-edits.ts` (variables in functions, merged from `main`). `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version.
- **Change:** `src/browser/view/rule-panel.tsx` · `src/browser/view/condition-edits.ts` · `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-picks.ts` · `src/browser/view/rule-sentence.ts` · `tests/view/opponent-prepares-pick.test.mjs` · `src/browser/view/rule-panel-edits.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/view/rule-panel.tsx:155-245` a pick in a field · `src/browser/sim/new-condition.ts` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:69-71` To do, items 11 to 13 · Foundation entries, rows 8, 9 and 23
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/opponent-prepares-pick.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/opponent-prepares-pick.test.mjs tests/view/condition-edits.test.mjs tests/view/condition-lines.test.mjs tests/view/rule-panel-descriptions.test.mjs tests/view/shared-condition-words.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 37 · Slice 9 · Foundation entries, rows 8, 9 and 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu. — see the line of the Foundation entries row that names this row
- Settlements to record, row 11 — Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-1242, the third pick is „obronę”, true while the creature has the stamina to defend, and it can hold together with the kind of the blow; the announcement holds to the end of the round — D-1242
- Foundation entries, row 9 — D-1243, the sign of the blow and the sign of the defence stand side by side over the creature, one sign for a dodge and another for a counterattack, and a later defence gets no sign by itself; the condition keeps the shield and its description says it covers both — D-1243
- Foundation entries, row 23 — D-290, „Wytrzymałość” stands right after „Energia natury” in Ciało — D-290

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:69-71`

11. Program zostaje jedną listą reguł. W turze postaci gra bierze pierwszą wykonalną regułę z czynnością inną niż „Odskocz”, a w turze zwierzęcia pierwszą wykonalną regułę z „Odskocz”. Warunki w turze zwierzęcia czytają stan po turze postaci, a zapowiedź obowiązuje do końca rundy. Przy regule walki stoi podpis „Twoja tura” albo „tura zwierzęcia”.
12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.
13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
