# Handoff — executor-36

You are the executor of slice 36 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 36 alone, commit it, and return.
- Slice base: 552d99e555ac8ed287603b8d0f120e9c0dc38ab4
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-36-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-36/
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
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- Memory is short: one test run at a time; Node tests with at most 3 processes (`--test-concurrency=3` for every `node --test` run), the same tests as otherwise; before a full set of tests check the free memory and under 6 GB wait in the background, checking every minute; a background command killed for lack of memory is not a failed test: run it again later. A browser may be opened, one at a time, only while at least 6 GB is free; say in the report what that left unchecked.
- Every file you read or edit for this slice lies under  ; a path under src or tests is the main checkout and must never be edited.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 36 — a craftsman passes Skraj lasu and Las with a flint of its own

- **Goal:** The acceptance criterion holds in a test that is also the check of the new invariant, Foundation entries, row 33. The test builds a game with functions of the simulation (D-255): a craftsman with 1 stone in its trip plan, and on Skraj lasu and on Las the reference program `forestBest` with „Skrzesaj — ognisko” in the place of „Zapal — ognisko” (the rule `lightFire`) and one rule „Wytwórz — krzesiwo” where the backpack holds fewer than 1 flint. On the seeds of the judging, 1 to 12, each of the two maps is solved on at least one seed, and in that map run every fire was struck with „Skrzesaj” by a flint made in that run and no action paid with nature energy was carried out. The derived program stands in the test, and `tests/sim/reference-programs.mjs` does not change. The report gives, for the merge request, on how many of the 12 seeds the craftsman solves each map with this program and on how many the mage does with `forestBest`. Where the craftsman solves a map on no seed, the slice changes no number and returns the runs. The time of the two sets of runs is told in the report; where they are long, the test stops at the first solved seed.
- **Change:** `tests/sim/craftsman-first-maps.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:142-142` Acceptance criteria · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:521-521` Settlements to record, row 13 · `foundations/decisions.md:1350-1416` D-255 · `foundations/decisions.md:14385-14422` D-439 · Foundation entries, row 33 · `tests/sim/craftsman-run.test.mjs` · `tests/sim/reference-programs.mjs:1-80` the building of rules and lightFire · `tests/sim/reference-programs.mjs:331-406` forestBest
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/craftsman-first-maps.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 30 · Slice 31 · Foundation entries, row 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 13 — Rzemieślnik przechodzi Skraj lasu i Las umiejętnościami przetrwania maga bez czarów, rozpalając ogień krzesiwem, które sam zrobił; trzyma to test symulacji z *Acceptance criteria*. — craftsman-first-maps

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 33 — new invariant — a craftsman passes Skraj lasu and Las with the mage's survival skills, no spell, and a flint of its own; method `test`, check `tests/sim/craftsman-first-maps.test.mjs` — craftsman-first-maps

## Passages of the task your section reads (word for word)

### task.md lines 142-142

- Rzemieślnik przechodzi Skraj lasu i Las umiejętnościami przetrwania maga bez czarów, rozpalając ognisko „Skrzesaj — ognisko” (umiejętność „Krzesanie ognia”) krzesiwem, które sam zrobił w tym przejściu, bez żadnego czaru (cel planu; krytyka zmiany planu, `critique-plan-change-projekt-3-t4-q1.md`, obserwacje 4 i 5). Sposób sprawdzenia: test symulacji w repozytorium, który z funkcji symulacji (D-255) składa stan gry z rzemieślnikiem i z 1 kamieniem w jego planie wyprawy, puszcza na każdej z tych dwóch map program wzorcowy `forestBest` (`tests/sim/reference-programs.mjs`) z „Skrzesaj — ognisko” w miejsce „Zapal — ognisko” (`lightFire`) i z regułą „Wytwórz — krzesiwo”, gdy krzesiwa w plecaku jest mniej niż 1, na ziarnach oceny 1–12 (D-439), i sprawdza, że na co najmniej jednym ziarnie każda z tych map jest rozwiązana, a w tym przejściu postać rozpaliła ogień tylko przez „Skrzesaj” krzesiwem wytworzonym w tym przejściu i nie wykonała żadnej czynności płaconej energią natury. Opis prośby o scalenie podaje, na ilu z tych 12 ziaren rozwiązuje każdą mapę rzemieślnik z tym programem, a na ilu mag z `forestBest`.

### task.md lines 521-521

| 13 | Rzemieślnik przechodzi Skraj lasu i Las umiejętnościami przetrwania maga bez czarów, rozpalając ogień krzesiwem, które sam zrobił; trzyma to test symulacji z *Acceptance criteria*. | invariant | cel wiersza 5 planu i *Acceptance criteria*; wyprowadził agent doprecyzowujący, przyjął człowiek — doradca dnia w imieniu Mariusza, 2026-12-10 wieczorem: „wiersz 13 przyjęty” | późniejsza zmiana stygnięcia, przepisu krzesiwa, liczby jego użyć albo czasu „Skrzesaj” mogłaby po cichu sprawić, że rzemieślnik ginie na pierwszych mapach, a test z tego zadania dałoby się zmienić albo usunąć bez powodu zapisanego w fundamencie |

