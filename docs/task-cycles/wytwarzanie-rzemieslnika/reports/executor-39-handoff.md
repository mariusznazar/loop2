# Handoff — executor-39

You are the executor of slice 39 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 39 alone, commit it, and return.
- Slice base: e7940623cb1f6ddac471e9b28e9167bb0dc4e347
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-39-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-39/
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

### Slice 39 — the scene takes the four new actions where their like stand

- **Goal:** **Before this slice the orchestrator merges main into the branch.** With „Skrzesaj — ognisko” the character goes to the place of the campfire, as with „Zapal — ognisko”; with „Skrzesaj — {rzecz}”, „Naostrz” and „Załataj” it stays where it stands. The list of actions that take things from the backpack, `USES_BACKPACK`, gains „Napraw”, which it lacks today, „Skrzesaj — ognisko”, „Skrzesaj — {rzecz}”, „Naostrz” and „Załataj”, and its comment names them, so that a stone or a stick that leaves the backpack in the same reading of the game does not draw a wrong gathering. No new picture or effect comes: each action looks as today's like one; pictures of their own come in a later project. Tests: the place of each of the four; the gathering of a stone while „Naostrz” ends in the same reading; and what D-540 promises — the character of a map run drawn in the frames of standing, running, working and dying of its own archetype, the craftsman in the craftsman's files and the mage in the mage's. **Main is merged (commit 763d68d0) and holds the new three.js scene:** `goalOf` is in `src/browser/view/scene-actions.ts`, `USES_BACKPACK` in `src/browser/view/scene-gathering.ts`, and the frame tests are written for the new scene, in the test files that hold them today (`tests/view/scene-timeline*.test.mjs`, `tests/view/scene-pictures.test.mjs`); the old scene and its tests are gone. Until this slice the badge test of `tests/view/scene-picture.test.mjs`, which lists every action, is red. The four actions are then seen once in the running game.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-timeline.test.mjs` · `tests/view/scene-timeline-effects.test.mjs` · `tests/view/scene-pictures.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:133-133` To do, point 15 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:75-75` To do, point 5, the other places · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:137-137` To do, point 16, the frames · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:530-530` Settlements to record, row 22 · `foundations/decisions.md:13820-13866` D-318 · `foundations/decisions.md:14088-14099` D-367 · `foundations/decisions.md:14159-14172` D-540 · Foundation entries, row 27 · `.claude/skills/loop2-scene-art/SKILL.md` · `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/sim/data/scene.ts` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · the changed test files of the scene, one run at a time · `npm test -- tests/view` in the background · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 38 · main merged by the orchestrator · Foundation entries, row 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 22 — Przy każdej czynności, której decyzja nie daje miejsca na scenie, i w walce postać zostaje tam, gdzie stoi. — D-318

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 27 — D-318: „Skrzesaj — ognisko” at the campfire, and one general sentence in place of the list — D-318

## Passages of the task your section reads (word for word)

### task.md lines 133-133

15. Lista czynności, które biorą rzeczy z plecaka (`USES_BACKPACK` w `src/browser/view/scene-picture.ts`), dostaje brakujące dziś „Napraw” oraz „Skrzesaj — ognisko”, „Skrzesaj — {rzecz}”, „Naostrz” i „Załataj”; komentarz nad listą też je wymienia. Bez tego scena może źle pokazać efekt zbierania, gdy w tym samym odczycie gry skończy się zużycie zbieranej rzeczy, np. kamienia albo włókna (D-367).

### task.md lines 75-75

   - W pozostałych miejscach, które wymieniają czynności po nazwie, „Skrzesaj — ognisko” idzie za „Zapal — ognisko”, a „Skrzesaj — {rzecz}” za „Zapal — {rzecz}”: postać idzie do ogniska przy pierwszej i zostaje na miejscu przy drugiej (D-318); pod celem „Skrzesaj — {rzecz}” stoi uwaga „{n} w plecaku” albo „brak w plecaku — reguła poczeka” (D-306); „Skrzesaj — ognisko” należy do rozpalania ogniska, przy którym staje przywrócony krok samouczka „Ognisko” (D-482: „at an action of crafting, lighting or feeding the campfire”), a jego tekst nie wiąże rozpalania z „Zapal” ani z energią natury (`src/browser/sim/data/hints.ts`, `campfire`), więc rzemieślnikowi mówi prawdę, a jego zdanie „Każdy z tych kroków coś zużywa; co i ile, podaje edycja reguły przy czynności.” zostaje prawdziwe i bez zmiany, bo cena podaje też użycie krzesiwa (Q18 a); rzecz z wyposażenia nie jest rozpalana, a krzesiwo też bierze się tylko z plecaka (D-455).

### task.md lines 137-137

   - scena przejścia rysuje postać rzemieślnika jego plikami, a maga plikami maga: stanie, bieg, praca i śmierć (D-540);

### task.md lines 530-530

| 22 | Przy każdej czynności, której decyzja nie daje miejsca na scenie, i w walce postać zostaje tam, gdzie stoi. | sentence of D-318 | F-44; nie wybrano: zostawić listę i dopisać brakujące nazwy — lista pyta autora nowej czynności o miejsce, ale rośnie z każdym zadaniem | cykl dopisałby nowe czynności do listy, która już dziś jest niepełna |

