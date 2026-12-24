# Handoff — review of slice 5

You are the reviewer of one slice of a the-way task cycle, an agent that did not make the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a slice. Read it whole, and a file it names only when its step comes.
- Range to review: `18d8cb51..4dee7ef8`, slice 5 of `.runs/task-cycles/zaklinanie/plan.md`.
- The author's report: `.runs/task-cycles/zaklinanie/reports/executor-5-report.md`. The frozen task: `.runs/task-cycles/zaklinanie/task.md`.
- A junction you make to `node_modules` is removed (the junction alone) before you remove a worktree.
- Trust boundary: yes. Check crafted input at the boundary the slice touches (a saved game read from outside).
- Report: `.runs/task-cycles/zaklinanie/reports/review-slice-5-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`. That file is the input of the cycle's scripts, so write it, with **Unread material** and **Searches not found or unclear**. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-slice-5/`. Other files of the record directory are not yours to read.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. `npm run build` and `npm run typecheck` run directly once 5 GB is free; `tests/quality`, `npm ci`, Stryker and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly.

## The executor's selection (what its handoff named)

## Your slice (copied word for word from the plan)

### Slice 5 — an event of the data can be the crafting of any thing of a list, and a carried game proves a crafting

- **Goal:** The revealing events in `src/browser/sim/data/revelations.ts` gain a kind beside `crafted`, which names one item: `craftedAny`, the first piece crafted of any item whose data hold a named property. The items gain that property for weapons: `enchantable` on the club, the stone knife, the spear and the fang knife — a mark in `TargetProperty`, on the model of the marks of repair and patching; the stick, the hatchet, the flint, the carrier, the rope and the shield have none —, while for clothing the standing property `clothing` joins `TargetProperty`. No entry of the data uses the new kind yet, and the Understanding in play does not read it, `src/browser/sim/understanding.ts` changing only as far as its types ask: slice 6 lays it at two actions and slice 7 makes it happen at „Wytwórz”. This slice brings the shape and the reader of older saves. `completedUnderstanding` in `src/browser/sim/completed-understanding.ts` gains one case: a held action whose event is the crafting of one named item proves that this item was crafted, and with it every event that crafting satisfies — `crafted` of that item and `craftedAny` of a list that holds it. The proof goes one way: an action revealed by any thing of a list proves no named thing, and a held item proves no crafting. The failing tests first, on made-up data as the standing cases of the file do: a held action of a named crafting brings the entries of that crafting and those of a list with the item, not those of a list without it; an action of a list held alone brings nothing of a named crafting. A guard on today's data: the actions the data reveal by a named crafting are exactly „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}” by the flint, „Opatrz” by the bandage and „Odnów” by the club, each with that one event; its comment tells the author who changes one, or gives such an action a second way in, to decide whether the action still proves the crafting, and to change D-548 where it does not. The description of the fang in `src/browser/sim/data/items.ts` becomes „Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.”; a test that holds the old words follows — `tests/sim/data.test.mjs`, where it does, is left red for slice 14.
- **Change:** `src/browser/sim/data/revelations.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/testing.md:207-207` Trust boundaries, src/browser/sim/completed-understanding.ts · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `.runs/task-cycles/zaklinanie/task.md:33-33` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:52-54` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:87-88` To do, point 7 · `.runs/task-cycles/zaklinanie/task.md:189-197` Q14 · Foundation entries, rows 12 and 13 · `foundations/decisions.md:4607-4630` D-548 · `foundations/decisions.md:9035-9150` D-121 · `foundations/decisions.md:9320-9378` D-128 · `foundations/decisions.md:8406-8418` D-195 · `foundations/decisions.md:9428-9443` D-487 · `foundations/invariants.md:1207-1215` understanding-order · `foundations/invariants.md:1417-1425` saved-game-reader · `tests/sim/carried-combat-set.test.mjs` · `src/browser/sim/data/actions.ts:240-330` the actions of the flint and of the bandage · `src/browser/sim/data/actions.ts:535-556` „Odnów”
- **Model:** same — an inference about what a player did, in the reader of older saves
- **Risk:** trust boundary — `src/browser/sim/completed-understanding.ts`
- **Checks:** `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/carried-combat-set.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `npm test -- tests/sim/descriptions.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 4 · Foundation entries, rows 12 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 14 — „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. — D-121
- Settlements to record, row 21 — Przeniesienie zapisu uznaje, że gracz wytworzył rzecz, gdy zna czynność, którą odkrywa wytworzenie tej jednej, nazwanej rzeczy, i dopisuje też to, co odkrywa to samo wytworzenie; czynność odkrywana dowolną rzeczą z listy nie dowodzi żadnej konkretnej. — D-548

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. D-121: what reveals the four actions — D-121
- Foundation entries, row 13 — 13. D-548: a held action that crafting one named thing reveals proves that crafting — D-548

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-548: `foundations/decisions.md:4607-4633`
- D-121: `foundations/decisions.md:9095-9213`
- D-128: `foundations/decisions.md:9382-9441`
- D-195: `foundations/decisions.md:8424-8437`
- D-487: `foundations/decisions.md:9490-9506`

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
