# Handoff — executor-37

You are the executor of slice 37 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 37 alone, commit it, and return.
- Slice base: 88ab3e0d5ddfef48645a8eca3d7180318774812b
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-37-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-37/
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

### Slice 37 — the last promised tests, and two sentences that became true

- **Goal:** Tests hold that a hatchet in a pocket of the belt changes neither the damage of a strike nor what a shield takes off a blow (D-456). The comment in the map data „Met before Zbocze — grań, which asks for his work (D-542).” and the sentence of D-542's *Rejected* „since the mage no longer makes clothing” are checked against the finished change: no skill of the mage grows the making of clothing. Where the comment is wrong it changes; a wrong sentence of the foundation goes to the orchestrator. The comments of `src/browser/sim/` that still say the mage makes or repairs a thing of the craftsman's are found by a search for „mage” beside making and changed in the two files named here; others are listed in the report. The whole of `tests/sim`, `tests/view` and `tests/balance` is run once, in the background; it is green except for the scene's drawing of the new actions, which slice 39 adds, if it shows at all. Besides (found by slice 19): two tests of `tests/balance/pieces.test.mjs` („a program measured after a stock starts each map run with the pieces of that stock in its backpack”, „the stock the mode progression brings out holds the pieces its manual runs made, with their numbers and wear, beside the counts”) are red since D-562, because their mage's program makes a club; this slice makes them prove the same with a maker the game has.
- **Change:** `tests/sim/gear-combat.test.mjs` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/items.ts` · `tests/balance/pieces.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:134-138` To do, point 16 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:120-120` To do, point 11 · `foundations/decisions.md:14615-14632` D-456 · `foundations/decisions.md:9285-9298` D-542 · Foundation entries, row 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gear-combat.test.mjs` · `npm test -- tests/sim/archetype-meeting.test.mjs` · `npm test -- tests/sim tests/view tests/balance` in the background · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 36 · Slice 35 · Foundation entries, row 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 26 — Decyzja o miejscach wyposażenia trzyma zasady, a przydział rzeczy do miejsc trzymają dane gry. — D-456

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 29 — D-456: the list of things out, the rules stay; its *Verification* names the test of the hatchet in a pocket — D-456

## Passages of the task your section reads (word for word)

### task.md lines 134-138

16. Dochodzą testy, których dziś brakuje:
   - toporek w kieszeni pasa nie zmienia siły ciosu ani tego, ile tarcza zdejmuje z ciosu (D-456);
   - w drzewie broni da się kupić każdy stopień „Mocnego wiązania”; dziś trzeci jest nieosiągalny, bo drzewo daje 3 punkty, a stopnie kosztują 4;
   - scena przejścia rysuje postać rzemieślnika jego plikami, a maga plikami maga: stanie, bieg, praca i śmierć (D-540);
   - reguła „Obchód” na nieodkrytą rzecz stoi poza repertuarem (`src/browser/sim/understanding.ts`, który to zadanie zmienia w punkcie 5).

### task.md lines 120-120

11. Fundament dostaje wpisy, które plan przypisuje temu zadaniu do wpisania (plan, *Projected entries*: D-438, D-479, „How does a character with no nature energy light a fire?”), zmiany decyzji z *Decisions in play*, część „Obecne decyzje, które zadanie zmienia”, fakty środowiska z tytułami nowych ikon (*Context*) i wpisy z wierszy *Settlements to record*. Skrócenie D-380 jest pierwszym krokiem cyklu, zanim dojdą nowe odmowy (punkt 14). Każdy warunek odmowy, który wychodzi z D-380, ma mieć test; gdy któryś go dziś nie ma, cykl dopisuje test, zanim usunie zdanie. Linie `decision:` testów, które cytują zdania usunięte albo zmienione, dostają brzmienie, które zostaje w decyzji, albo wychodzą. Cykl sprawdza też, że po zmianie jest prawdą zdanie *Rejected* D-542 „since the mage no longer makes clothing” i komentarz „grań, which asks for his work (D-542)” w `src/browser/sim/data/maps.ts`; dziś ubrania robi jeszcze mag.

