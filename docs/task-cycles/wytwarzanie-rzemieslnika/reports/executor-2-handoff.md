# Handoff — executor-2

You are the executor of slice 2 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 2 alone, commit it, and return.
- Slice base: 4aa41316cf17cde81b583a7acb3d952c4b6e90c9
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-2-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-2/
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

### Slice 2 — D-380 keeps only the reasons of the order

- **Goal:** The first step of the change to the foundation (*Settlements to record*, row 20; Foundation entries, row 1): the list of words and the conditions leave D-380 and stay in the code and the tests; the entry keeps why one reason stands before another: a reason about the state of things before a lack in the backpack; „Napraw” names the hand, then the wear, then the rope; „Ucisk” with full pockets reads „kieszenie pełne” and not „brakuje”; „Załóż” of a second hatchet is refused; „zdrowie pełne” stands before „kieszenie pełne”. The order of the world, the backpack and the nature energy is D-310's. Its question, *Verification* and *Rationale* follow. It is written by the method of the skill `the-way-record-decision`. The order of the four new actions is not written here; the foundation agent adds it later (Foundation entries, row 20). The lines `decision: D-380` of the nine test files below that quote a sentence that left or changed get the wording that stays in the entry, or go; nothing else of a test changes. The quotations of the four other files follow in slice 3, so until then the foundation check reports exactly those four files: `tests/sim/piece-wear.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/spells-actions.test.mjs` and `tests/view/rule-editor.test.mjs`. Where a quotation of these four can only be taken out because its condition left the entry, its test keeps its name and body.
- **Change:** `foundations/decisions.md` · `tests/sim/actions.test.mjs` · `tests/sim/combat.test.mjs` · `tests/sim/craft-and-tend.test.mjs` · `tests/sim/drop.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/otulina.test.mjs` · `tests/sim/rule-signs.test.mjs`
- **Read:** `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:120-120` To do, point 11 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:455-455` Decisions in play, D-380 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:528-528` Settlements to record, row 20 · `foundations/decisions.md:9598-9619` D-380 · `foundations/decisions.md:11543-11588` D-310 · `foundations/decisions.md:11502-11541` D-309 · `.claude/skills/the-way-record-decision/SKILL.md` · `.the-way/elements/decisions/skill/SKILL.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-562` from AI in tests to the end
- **Model:** same — what stays in the entry is a judgement about its meaning, and thirteen test files lean on its words
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `python -B .the-way/elements/common/foundation_check.py` names only the four files above · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/gear-wear.test.mjs`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 20 — W D-380 zostają tylko powody kolejności odmów, a słowa każdej odmowy trzyma kod z testami. — D-380

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-380 shortened to the reasons of the order, its question, *Verification* and *Rationale* too — D-380
- Foundation entries, row 20 — D-380 again, after slice 3: the order of the four new actions — D-380

## Passages of the task your section reads (word for word)

### task.md lines 120-120

11. Fundament dostaje wpisy, które plan przypisuje temu zadaniu do wpisania (plan, *Projected entries*: D-438, D-479, „How does a character with no nature energy light a fire?”), zmiany decyzji z *Decisions in play*, część „Obecne decyzje, które zadanie zmienia”, fakty środowiska z tytułami nowych ikon (*Context*) i wpisy z wierszy *Settlements to record*. Skrócenie D-380 jest pierwszym krokiem cyklu, zanim dojdą nowe odmowy (punkt 14). Każdy warunek odmowy, który wychodzi z D-380, ma mieć test; gdy któryś go dziś nie ma, cykl dopisuje test, zanim usunie zdanie. Linie `decision:` testów, które cytują zdania usunięte albo zmienione, dostają brzmienie, które zostaje w decyzji, albo wychodzą. Cykl sprawdza też, że po zmianie jest prawdą zdanie *Rejected* D-542 „since the mage no longer makes clothing” i komentarz „grań, which asks for his work (D-542)” w `src/browser/sim/data/maps.ts`; dziś ubrania robi jeszcze mag.

### task.md lines 455-455

- D-380 — „A program rule whose condition holds and whose action the game's check refuses names the reason of its row, {rzecz} being the name of the thing in lower case: […]” i dalej słowa każdej odmowy; zdania wiążące mają 599 z 600 słów. Zmiana, pierwszy krok cyklu: spis słów wychodzi z wpisu i zostaje w kodzie i w testach, a we wpisie zostają tylko powody kolejności: powód o stanie rzeczy stoi przed brakiem w plecaku; „Napraw” mówi najpierw o ręce, potem o zużyciu, na końcu o sznurze; „Ucisk” przy pełnych kieszeniach mówi „kieszenie pełne”, a nie „brakuje”; „Załóż” drugiego toporka jest odmawiane; „zdrowie pełne” stoi przed „kieszenie pełne”. Razem ze słowami wychodzą warunki, w których odmowa pada; trzyma je kod z testami i te decyzje, które już je mówią. Kolejność świata, plecaka i energii natury daje D-310. *Verification* też traci słowa odmów i nazywa tylko sprawdzaną kolejność. Potem dochodzi kolejność nowych czynności: brak krzesiwa stoi tam, gdzie u „Zapal” brak energii natury, a „Naostrz” i „Załataj” idą jak „Napraw” — miejsce wyposażenia, zużycie, brak w plecaku. Same słowa nowych odmów stoją w punkcie 14 *To do*, nie we wpisie. Pytanie wpisu i zdania *Rationale* o ustaleniu tu słów każdej odmowy idą za tą zmianą.

### task.md lines 528-528

| 20 | W D-380 zostają tylko powody kolejności odmów, a słowa każdej odmowy trzyma kod z testami. | sentence of D-380 | F-42; nie wybrano: podzielić wpis na dwa, świat i ognisko osobno, przedmioty, wyposażenie i czary osobno — taniej, ale spis dalej rośnie z każdą czynnością | cykl dopisałby odmowy do wpisu, który ma 599 z 600 słów, albo podzielił go po swojemu |

