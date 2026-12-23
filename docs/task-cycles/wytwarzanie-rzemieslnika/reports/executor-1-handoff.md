# Handoff — executor-1

You are the executor of slice 1 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 1 alone, commit it, and return.
- Slice base: f4565ab3b1d5318f5d971678f14ad53900d9a758
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-1-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-1/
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

### Slice 1 — each refusal condition of D-380 has a test

- **Goal:** Every condition under which D-380 says an action is refused, and every order of two reasons it gives, is held by a test, so that the next slice can take the words out of the entry. D-380's own *Verification* names two that no test holds: „Obchód — {rzecz}” with a full backpack, refused with „plecak pełny”, and „Zapal — ognisko” short of nature energy, refused with „brak energii natury: 7 z 10”. The slice goes through the binding sentences of D-380 one by one, finds the test of each condition and of each order, and writes the tests that are missing, beside the case list of the test „each refusal of an action gives the reason of its row in D-380”. The report holds the list: condition, test. No product code changes; the new tests pass as soon as they are written, and the slice shows for each that it goes red when the refusal is taken out of `src/browser/sim/program.ts`, a trial it takes back.
- **Change:** `tests/sim/rule-signs.test.mjs`
- **Read:** `guidelines/testing.md` · `foundations/decisions.md:9598-9619` D-380 · `foundations/decisions.md:11502-11541` D-309 · `foundations/decisions.md:11543-11588` D-310 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:120-120` To do, point 11 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:455-455` Decisions in play, D-380 · `src/browser/sim/program.ts:449-461` repairRefusal · `src/browser/sim/program.ts:518-527` renewRefusal · `src/browser/sim/program.ts:534-543` equipRefusal · `src/browser/sim/program.ts:591-682` worldRefusal · `src/browser/sim/program.ts:798-812` combatRefusal · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/rule-signs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

## Passages of the task your section reads (word for word)

### task.md lines 120-120

11. Fundament dostaje wpisy, które plan przypisuje temu zadaniu do wpisania (plan, *Projected entries*: D-438, D-479, „How does a character with no nature energy light a fire?”), zmiany decyzji z *Decisions in play*, część „Obecne decyzje, które zadanie zmienia”, fakty środowiska z tytułami nowych ikon (*Context*) i wpisy z wierszy *Settlements to record*. Skrócenie D-380 jest pierwszym krokiem cyklu, zanim dojdą nowe odmowy (punkt 14). Każdy warunek odmowy, który wychodzi z D-380, ma mieć test; gdy któryś go dziś nie ma, cykl dopisuje test, zanim usunie zdanie. Linie `decision:` testów, które cytują zdania usunięte albo zmienione, dostają brzmienie, które zostaje w decyzji, albo wychodzą. Cykl sprawdza też, że po zmianie jest prawdą zdanie *Rejected* D-542 „since the mage no longer makes clothing” i komentarz „grań, which asks for his work (D-542)” w `src/browser/sim/data/maps.ts`; dziś ubrania robi jeszcze mag.

### task.md lines 455-455

- D-380 — „A program rule whose condition holds and whose action the game's check refuses names the reason of its row, {rzecz} being the name of the thing in lower case: […]” i dalej słowa każdej odmowy; zdania wiążące mają 599 z 600 słów. Zmiana, pierwszy krok cyklu: spis słów wychodzi z wpisu i zostaje w kodzie i w testach, a we wpisie zostają tylko powody kolejności: powód o stanie rzeczy stoi przed brakiem w plecaku; „Napraw” mówi najpierw o ręce, potem o zużyciu, na końcu o sznurze; „Ucisk” przy pełnych kieszeniach mówi „kieszenie pełne”, a nie „brakuje”; „Załóż” drugiego toporka jest odmawiane; „zdrowie pełne” stoi przed „kieszenie pełne”. Razem ze słowami wychodzą warunki, w których odmowa pada; trzyma je kod z testami i te decyzje, które już je mówią. Kolejność świata, plecaka i energii natury daje D-310. *Verification* też traci słowa odmów i nazywa tylko sprawdzaną kolejność. Potem dochodzi kolejność nowych czynności: brak krzesiwa stoi tam, gdzie u „Zapal” brak energii natury, a „Naostrz” i „Załataj” idą jak „Napraw” — miejsce wyposażenia, zużycie, brak w plecaku. Same słowa nowych odmów stoją w punkcie 14 *To do*, nie we wpisie. Pytanie wpisu i zdania *Rationale* o ustaleniu tu słów każdej odmowy idą za tą zmianą.

