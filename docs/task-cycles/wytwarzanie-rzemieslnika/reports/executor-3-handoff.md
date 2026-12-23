# Handoff — executor-3

You are the executor of slice 3 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 3 alone, commit it, and return.
- Slice base: 01513a3b6a73cc60450ec3af9cd1432c4e1b1202
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-3-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-3/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 3 — the last quotations of D-380 follow the entry

- **Goal:** The lines `decision: D-380` of the four remaining test files quote sentences the shortened D-380 holds, or go where their condition left the entry; nothing else of a test changes. After this slice the foundation check passes with no switch.
- **Change:** `tests/sim/piece-wear.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/spells-actions.test.mjs` · `tests/view/rule-editor.test.mjs`
- **Read:** `guidelines/testing.md` · `foundations/decisions.md:9598-9619` D-380 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:455-455` Decisions in play, D-380 · `guidelines/styleguide-browser-view.md:1505-1531` Program editor and the editing of a rule
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/piece-wear.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/spells-actions.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs`
- **Depends on:** Slice 2

## Passages of the task your section reads (word for word)

### task.md lines 455-455

- D-380 — „A program rule whose condition holds and whose action the game's check refuses names the reason of its row, {rzecz} being the name of the thing in lower case: […]” i dalej słowa każdej odmowy; zdania wiążące mają 599 z 600 słów. Zmiana, pierwszy krok cyklu: spis słów wychodzi z wpisu i zostaje w kodzie i w testach, a we wpisie zostają tylko powody kolejności: powód o stanie rzeczy stoi przed brakiem w plecaku; „Napraw” mówi najpierw o ręce, potem o zużyciu, na końcu o sznurze; „Ucisk” przy pełnych kieszeniach mówi „kieszenie pełne”, a nie „brakuje”; „Załóż” drugiego toporka jest odmawiane; „zdrowie pełne” stoi przed „kieszenie pełne”. Razem ze słowami wychodzą warunki, w których odmowa pada; trzyma je kod z testami i te decyzje, które już je mówią. Kolejność świata, plecaka i energii natury daje D-310. *Verification* też traci słowa odmów i nazywa tylko sprawdzaną kolejność. Potem dochodzi kolejność nowych czynności: brak krzesiwa stoi tam, gdzie u „Zapal” brak energii natury, a „Naostrz” i „Załataj” idą jak „Napraw” — miejsce wyposażenia, zużycie, brak w plecaku. Same słowa nowych odmów stoją w punkcie 14 *To do*, nie we wpisie. Pytanie wpisu i zdania *Rationale* o ustaleniu tu słów każdej odmowy idą za tą zmianą.

